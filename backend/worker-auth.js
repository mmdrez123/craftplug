const ORIGIN='https://mmdrez123.github.io';
const enc=new TextEncoder();
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const random=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
async function digest(s){return hex(await crypto.subtle.digest('SHA-256',enc.encode(s)))}
async function hashPassword(password,salt,pepper){
 const key=await crypto.subtle.importKey('raw',enc.encode(password+'\u0000'+pepper),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations:100000},key,256));
}
function equal(a,b){if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0}
async function limit(db,key,max,now){
 const window=Math.floor(now/60);
 const bucket=await digest(key+':'+window);
 const row=await db.prepare('INSERT INTO auth_limits(bucket,attempts,expires_at) VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET attempts=attempts+1 RETURNING attempts').bind(bucket,(window+1)*60).first();
 return row.attempts<=max;
}
export default {async fetch(request,env){
 const origin=request.headers.get('Origin');
 const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Origin'};
 if(origin===ORIGIN)headers['Access-Control-Allow-Origin']=ORIGIN;
 const json=(body,status=200)=>new Response(JSON.stringify(body),{status,headers});
 if(request.method==='OPTIONS')return origin===ORIGIN?new Response(null,{status:204,headers:{...headers,'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type, Authorization'}}):json({error:'forbidden'},403);
 const path=new URL(request.url).pathname,method=request.method;
 const now=Math.floor(Date.now()/1000);
 try{
 if(method==='GET'&&path==='/api/health'){await env.DB.prepare('SELECT 1').first();const {results}=await env.DB.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name IN ('products','users','sessions','auth_limits')").all();const names=new Set(results.map(r=>r.name));return json({ok:true,service:'CraftPlug API',creatorReady:true,passwordChangeReady:true,supportReady:true,authConfigured:typeof env.AUTH_PEPPER==='string'&&env.AUTH_PEPPER.length>=32,authSchemaReady:['users','sessions','auth_limits'].every(n=>names.has(n)),productsReady:names.has('products')})}
 if(method==='GET'&&path==='/api/products'){const {results}=await env.DB.prepare("SELECT id,title,kind,description,price_toman FROM products WHERE status='published' LIMIT 100").all();return json({products:results})}
 if(path.startsWith('/api/store/')){
  if(origin&&origin!==ORIGIN&&path!=='/api/store/return')return json({error:'forbidden'},403);
  return await shop(request,env,json,now);
 }
 if(!path.startsWith('/api/auth/')&&!path.startsWith('/api/admin/'))return json({error:'not_found'},404);
 if(origin&&origin!==ORIGIN)return json({error:'forbidden'},403);
 if(typeof env.AUTH_PEPPER!=='string'||env.AUTH_PEPPER.length<32)return json({error:'auth_not_configured'},503);
 if(method==='POST'&&(path==='/api/auth/register'||path==='/api/auth/change-password'||path==='/api/auth/login')){
 const ip=request.headers.get('CF-Connecting-IP')||'unknown';
 if(!await limit(env.DB,'ip:'+ip,20,now))return json({error:'too_many_attempts'},429);
 const reader=request.body?.getReader();if(!reader)return json({error:'invalid_input'},400);
 let size=0;const chunks=[];while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>4096){await reader.cancel();return json({error:'invalid_input'},413)}chunks.push(value)}
 let input;try{const bytes=new Uint8Array(size);let offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.length}input=JSON.parse(new TextDecoder().decode(bytes))}catch{return json({error:'invalid_input'},400)}
 const email=typeof input?.email==='string'?input.email.trim().toLowerCase():'',password=input?.password;
 if(email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||typeof password!=='string'||password.length<12||password.length>128)return json({error:'invalid_input'},400);
 if(!await limit(env.DB,'email:'+email,8,now))return json({error:'too_many_attempts'},429);
 if(Math.random()<0.05){await env.DB.prepare('DELETE FROM auth_limits WHERE expires_at<=?').bind(now).run();await env.DB.prepare('DELETE FROM sessions WHERE expires_at<=?').bind(now).run()}
 if(path.endsWith('/register')){
 const username=typeof input.username==='string'?input.username.trim():'';
 if(username.length<2||username.length>60)return json({error:'invalid_input'},400);
 const salt=random(16),hash=await hashPassword(password,salt,env.AUTH_PEPPER);
 const result=await env.DB.prepare("INSERT INTO users(id,username,email,password_hash,password_salt,role) VALUES(?,?,?,?,?,'user') ON CONFLICT(email) DO NOTHING").bind(crypto.randomUUID(),username,email,hash,salt).run();
 return json({ok:true,message:'If registration succeeded, you can now log in.'},200);
 }
 const user=await env.DB.prepare('SELECT id,username,email,password_hash,password_salt,role FROM users WHERE email=?').bind(email).first();
 const hash=await hashPassword(password,user?.password_salt||'00000000000000000000000000000000',env.AUTH_PEPPER);
 if(!user||!equal(hash,user.password_hash))return json({error:'invalid_credentials'},401);
 if(path.endsWith('/change-password')){
 const next=input.newPassword;
 if(typeof next!=='string'||next.length<12||next.length>128||next===password)return json({error:'invalid_new_password'},400);
 const salt=random(16),newHash=await hashPassword(next,salt,env.AUTH_PEPPER);
 const [updated]=await env.DB.batch([
 env.DB.prepare('UPDATE users SET password_hash=?,password_salt=? WHERE id=? AND password_hash=?').bind(newHash,salt,user.id,hash),
 env.DB.prepare('DELETE FROM sessions WHERE user_id=? AND EXISTS(SELECT 1 FROM users WHERE id=? AND password_hash=?)').bind(user.id,user.id,newHash)
 ]);
 return updated.meta.changes===1?json({ok:true}):json({error:'invalid_credentials'},401);
 }
 const token=random(32);await env.DB.prepare('INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,?)').bind(await digest(token),user.id,now+604800).run();
 return json({token,expires_in:604800,user:{id:user.id,username:user.username,email:user.email,role:user.role}});
 }
 const token=request.headers.get('Authorization')?.match(/^Bearer ([a-f0-9]{64})$/)?.[1];
 if(!token)return json({error:'unauthorized'},401);
 const tokenHash=await digest(token);
 if(path==='/api/auth/support'||path==='/api/auth/tickets'){
 const db=env.DB;
 const q=(sql,...args)=>args.length?db.prepare(sql).bind(...args):db.prepare(sql);
 const me=await q('SELECT u.id,u.role FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?',tokenHash,now).first();
 if(!me)return json({error:'unauthorized'},401);
 await q('CREATE TABLE IF NOT EXISTS cp_agents(uid TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE)').run();
 await q('CREATE TABLE IF NOT EXISTS cp_messages(id INTEGER PRIMARY KEY,uid TEXT NOT NULL REFERENCES users(id),sender TEXT NOT NULL REFERENCES users(id),body TEXT NOT NULL,at INTEGER NOT NULL)').run();
 await q('CREATE INDEX IF NOT EXISTS cp_thread ON cp_messages(uid,id)').run();
 const admin=me.role==='admin',staff=admin||!!await q('SELECT uid FROM cp_agents WHERE uid=?',me.id).first();
 if(path.endsWith('/tickets')){
 const all=async(sql,...a)=>(await q(sql,...a).all()).results;
 if(!await q("SELECT name FROM sqlite_master WHERE type='index' AND name='cp_ticket_ready1'").first()){
 await db.batch([
 q("CREATE TABLE IF NOT EXISTS cp_tickets(id INTEGER PRIMARY KEY AUTOINCREMENT,uid TEXT NOT NULL REFERENCES users(id),subject TEXT NOT NULL,kind TEXT,priority INTEGER DEFAULT 0,state TEXT DEFAULT 'open',agent TEXT,rating INTEGER,updated INTEGER,legacy TEXT UNIQUE,nonce TEXT UNIQUE)"),
 q("CREATE TABLE IF NOT EXISTS cp_posts(id INTEGER PRIMARY KEY AUTOINCREMENT,ticket INTEGER NOT NULL REFERENCES cp_tickets(id),sender TEXT NOT NULL REFERENCES users(id),body TEXT NOT NULL,at INTEGER,staff INTEGER,nonce TEXT UNIQUE)")]);await db.batch([q("CREATE INDEX IF NOT EXISTS cp_posts_ticket ON cp_posts(ticket,id)"),
 q("CREATE INDEX IF NOT EXISTS cp_ticket_ready1 ON cp_tickets(uid,updated)")]);
 }
 await q("INSERT OR IGNORE INTO cp_tickets(uid,subject,kind,updated,legacy,state) SELECT m.uid,'گفت‌وگوی قبلی','عمومی',m.at,m.uid,CASE WHEN m.sender=m.uid THEN 'open' ELSE 'answered' END FROM cp_messages m WHERE m.id IN (SELECT MAX(id) FROM cp_messages GROUP BY uid) AND NOT EXISTS(SELECT 1 FROM cp_tickets t WHERE t.legacy=m.uid)").run();
 const denied=()=>json({error:'forbidden'},403),bad=()=>json({error:'invalid_input'},400);
 const team=staff?await all("SELECT u.id,u.username FROM users u WHERE role='admin' OR EXISTS(SELECT 1 FROM cp_agents a WHERE a.uid=u.id)"):[];
 const agents=admin?await all('SELECT u.email FROM cp_agents a JOIN users u ON a.uid=u.id WHERE u.role=?','user'):[];
 const params=new URL(request.url).searchParams;
 if(method==='GET'){
 const rows=await all("SELECT t.id,t.subject,t.kind,t.state,t.updated,t.priority,t.rating,t.agent,t.uid=? AS mine,t.agent=? AS assigned,u.username,a.username AS handler FROM cp_tickets t JOIN users u ON u.id=t.uid LEFT JOIN users a ON a.id=t.agent "+(staff?'':'WHERE t.uid=? ')+"ORDER BY t.updated DESC,t.id DESC",me.id,me.id,...(staff?[]:[me.id]));
 const selected=Number(params.get('id'));
 const messages=selected&&rows.some(r=>r.id===selected)?await all("SELECT p.body,p.at,p.staff,u.username FROM (SELECT id,sender,body,at,staff,1 AS phase FROM cp_posts WHERE ticket=? UNION ALL SELECT m.id,m.sender,m.body,m.at,m.sender<>m.uid,0 FROM cp_messages m JOIN cp_tickets t ON m.uid=t.legacy WHERE t.id=?) p JOIN users u ON u.id=p.sender ORDER BY p.at,p.phase,p.id",selected,selected):[];
 return json({staff,admin,team,agents,rows,messages});
 }
 if(method!=='POST'||!await limit(db,'tickets:'+me.id,30,now))return json({error:'too_many_attempts'},429);
 const raw=await request.text();if(raw.length>16000)return bad();
 let b;try{b=JSON.parse(raw)}catch{return bad()}
 if(!b)return bad();
 const body=typeof b.body==='string'?b.body.trim():'';
 if(['create','reply'].includes(b.action)){
 if(!body||body.length>2200||!/^[a-f0-9-]{36}$/.test(b.nonce))return bad();
 const key=me.id+':'+b.nonce;
 if(b.action==='create'){
 if(typeof b.subject!=='string'||!b.subject.trim()||b.subject.length>100||!['عمومی','نصب و تنظیمات','حساب کاربری','سفارش','استودیو','گزارش خطا'].includes(b.kind))return bad();
 await db.batch([q('INSERT OR IGNORE INTO cp_tickets(uid,subject,kind,priority,updated,nonce) VALUES(?,?,?,?,?,?)',me.id,b.subject.trim(),b.kind,b.priority===1?1:0,now,key),
 q('INSERT OR IGNORE INTO cp_posts(ticket,sender,body,at,staff,nonce) SELECT id,?,?,?,0,? FROM cp_tickets WHERE nonce=?',me.id,body,now,key,key)]);
 const ticket=await q('SELECT id FROM cp_tickets WHERE nonce=?',key).first();return json({ok:true,id:ticket.id});
 }
 }
 if(!Number.isSafeInteger(b.id))return bad();
 const t=await q('SELECT * FROM cp_tickets WHERE id=?',b.id).first();
 if(!t||(!staff&&t.uid!==me.id))return denied();
 const operator=staff&&t.uid!==me.id;
 if(b.action==='reply'){
 const key=me.id+':r:'+b.nonce;
 await db.batch([q("INSERT OR IGNORE INTO cp_posts(ticket,sender,body,at,staff,nonce) SELECT id,?,?,?,?,? FROM cp_tickets WHERE id=? AND state<>'closed'",me.id,body,now,+operator,key,b.id),
 q("UPDATE cp_tickets SET state=?,updated=?,agent=COALESCE(agent,?) WHERE id=? AND changes()=1",operator?'answered':'open',now,operator?me.id:null,b.id)]);
 if(!await q('SELECT id FROM cp_posts WHERE nonce=? AND ticket=?',key,b.id).first())return bad();
 }else if(b.action==='assign'&&staff&&(b.agent===null||team.some(a=>a.id===b.agent))){
 await q("UPDATE cp_tickets SET agent=?,updated=? WHERE id=?",b.agent,now,b.id).run();
 }else if(b.action==='rate'&&t.uid===me.id&&t.state==='closed'&&[1,2,3,4,5].includes(b.rating)){
 await q("UPDATE cp_tickets SET rating=? WHERE id=? AND state='closed'",b.rating,b.id).run();
 }else if(b.action==='state'&&(['closed','open'].includes(b.state)||(staff&&b.state==='working'))){
 await q("UPDATE cp_tickets SET state=?,updated=?,rating=NULL WHERE id=? AND state<>?",b.state,now,b.id,b.state).run();
 }else return denied();
 return json({ok:true,id:b.id});
 }
 if(method==='POST'){
 if(!await limit(db,'support:'+me.id,60,now))return json({error:'limit'},429);
 const raw=await request.text();if(raw.length>14000)return json({error:'size'},413);
 let b;try{b=JSON.parse(raw)}catch{return json({error:'invalid'},400)}
 if(b?.action==='grant'||b?.action==='remove'){
 if(!admin)return json({error:'forbidden'},403);
 const target=await q("SELECT id FROM users WHERE email=? AND role='user'",String(b.email).trim().toLowerCase()).first();
 if(!target)return json({error:'unknown'},404);
 await q(b.action==='grant'?'INSERT OR IGNORE INTO cp_agents(uid) VALUES(?)':'DELETE FROM cp_agents WHERE uid=?',target.id).run();
 return json({ok:true});
 }
 if(typeof b?.body!=='string'||!b.body.trim()||b.body.length>2200)return json({error:'invalid'},400);
 const uid=b.uid||me.id;
 if(uid!==me.id&&(!staff||!await q('SELECT id FROM cp_messages WHERE uid=? LIMIT 1',uid).first()))return json({error:'forbidden'},403);
 await q('INSERT INTO cp_messages(uid,sender,body,at) VALUES(?,?,?,?)',uid,me.id,b.body.trim(),now).run();
 return json({ok:true});
 }
 if(method!=='GET')return json({error:'method'},405);
 const uid=new URL(request.url).searchParams.get('uid')||me.id;
 if(uid!==me.id&&!staff)return json({error:'forbidden'},403);
 const threads=staff?(await q('SELECT m.uid,u.username,m.sender=m.uid AS waiting FROM cp_messages m JOIN users u ON u.id=m.uid WHERE m.id IN (SELECT MAX(id) FROM cp_messages GROUP BY uid) ORDER BY m.id DESC').all()).results:[];
 const agents=admin?(await q('SELECT u.email FROM cp_agents a JOIN users u ON u.id=a.uid').all()).results:[];
 const messages=(await q('SELECT m.body,m.at,m.sender=m.uid AS customer,u.username FROM cp_messages m JOIN users u ON u.id=m.sender WHERE m.uid=? ORDER BY m.id DESC LIMIT 100',uid).all()).results.reverse();
 return json({uid,admin,staff,threads,agents,messages});
 }

 if(path.startsWith('/api/admin/')){
 const admin=await env.DB.prepare("SELECT u.id FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>? AND u.role='admin'").bind(tokenHash,now).first();
 if(!admin)return json({error:'forbidden'},403);
 if(method==='GET'&&path==='/api/admin/products'){
 const {results}=await env.DB.prepare('SELECT id,title,kind,description,price_toman,status FROM products ORDER BY created_at DESC LIMIT 100').all();
 return json({products:results});
 }
 if(method==='POST'&&path==='/api/admin/products'){
 const reader=request.body?.getReader();if(!reader)return json({error:'invalid_input'},400);
 let size=0;const chunks=[];while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>16384){await reader.cancel();return json({error:'invalid_input'},413)}chunks.push(value)}
 let input;try{const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length}input=JSON.parse(new TextDecoder().decode(bytes))}catch{return json({error:'invalid_input'},400)}
 const {id,title,kind,description,price_toman,status}=input||{};
 if(typeof id!=='string'||!/^[a-z0-9][a-z0-9-]{0,79}$/.test(id)||typeof title!=='string'||!title.trim()||title.length>160||typeof kind!=='string'||!kind.trim()||kind.length>40||typeof description!=='string'||description.length>4000||!Number.isSafeInteger(price_toman)||price_toman<0||!['draft','published','archived'].includes(status))return json({error:'invalid_input'},400);
 await env.DB.prepare('INSERT INTO products(id,title,kind,description,price_toman,status) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET title=excluded.title,kind=excluded.kind,description=excluded.description,price_toman=excluded.price_toman,status=excluded.status').bind(id,title.trim(),kind.trim(),description,price_toman,status).run();
 return json({ok:true,id});
 }
 return json({error:'not_found'},404);
 }

 if(method==='POST'&&path==='/api/auth/logout'){await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(tokenHash).run();return json({ok:true})}
 if(method==='GET'&&path==='/api/auth/me'){
 const user=await env.DB.prepare('SELECT u.id,u.username,u.email,u.role FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?').bind(tokenHash,now).first();
 if(!user)return json({error:'unauthorized'},401);
 await env.DB.prepare('UPDATE sessions SET expires_at=? WHERE token_hash=? AND expires_at>?').bind(now+604800,tokenHash,now).run();
 return json({user,expires_in:604800});
 }
 return json({error:'not_found'},404);
 }catch(e){console.error('CraftPlug API failure');return json({error:'service_unavailable'},503)}
}};

// Store v2. Price, ownership and fulfillment decisions stay on the Worker.
const plusId='craftplug-plus-monthly';
const knownPlugins=new Set('luckperms essentialsx worldedit worldguard coreprotect vault viaversion geyser placeholderapi mythicmobs shopgui chestshop tab discordsrv decentholograms gsit spark betterrtp'.split(' '));
const fileKey=id=>'releases/'+id+'.zip';
const canPay=env=>!!(env.FILES && env.ZARINPAL_MERCHANT && env.CHECKOUT_ENABLED==='yes');
async function gateway(env,action,input){
 const response=await fetch('https://api.zarinpal.com/pg/v4/payment/'+action+'.json',{
  method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
  body:JSON.stringify({merchant_id:env.ZARINPAL_MERCHANT,...input}),signal:AbortSignal.timeout(12000)
 });
 if(!response.ok)throw Error('gateway');
 return (await response.json()).data;
}
async function shop(request,env,json,now){
 const url=new URL(request.url),route=url.pathname.slice('/api/store/'.length);
 const post=request.method==='POST',get=request.method==='GET';
 const q=(sql,...args)=>args.length?env.DB.prepare(sql).bind(...args):env.DB.prepare(sql);
 const rows=async(...args)=>(await q(...args).all()).results;
 const error=(name='invalid',status=400)=>json({error:name},status);
 const product=url.searchParams.get('product');
 if(route==='status'&&get){
  await q('SELECT id FROM cp_orders LIMIT 1').first();
  return json({version:2,checkout:canPay(env)});
 }
 if(route==='reviews'&&get){
  const summary=await q("SELECT count(*) AS count,avg(rating) AS average FROM cp_reviews WHERE product=? AND state='published'",product).first();
  return json({...summary,rows:await rows("SELECT rating,comment,updated FROM cp_reviews WHERE product=? AND state='published' ORDER BY updated DESC LIMIT 20",product)});
 }
 if(route==='return'&&get){
  const authority=url.searchParams.get('Authority');
  const order=await q('SELECT id,total,state FROM cp_orders WHERE authority=?',authority).first();
  if(!order)return error();
  if(order.state==='pending'&&url.searchParams.get('Status')==='OK'&&env.ZARINPAL_MERCHANT){
   await settle(order,authority);
  }
  return Response.redirect(ORIGIN+'/craftplug/dashboard.html#orders',303);
 }
 async function settle(order,authority){
  const result=await gateway(env,'verify',{amount:order.total*10,authority});
  if([100,101].includes(result?.code)&&result.ref_id){
   await q("UPDATE cp_orders SET state='paid',receipt=?,updated=? WHERE id=? AND authority=? AND state='pending'",String(result.ref_id),now,order.id,authority).run();
  }
 }
 const token=request.headers.get('Authorization')?.match(/^Bearer ([a-f0-9]{64})$/)?.[1];
 const me=token&&await q('SELECT u.id,u.role FROM users u JOIN sessions s ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?',await digest(token),now).first();
 if(!me)return error('login',401);
 const admin=me.role==='admin',uid=me.id;
 if(route.startsWith('admin/')&&!admin)return error('forbidden',403);
 const fields='id,items,total,coupon,state,created,updated,receipt';
 const unpack=order=>({...order,items:JSON.parse(order.items)});
 if(route==='account'&&get){
  const orders=(await rows('SELECT '+fields+' FROM cp_orders WHERE uid=? ORDER BY created DESC LIMIT 100',uid)).map(unpack);
  const profile=await q('SELECT platform,version,mode FROM cp_profiles WHERE uid=?',uid).first();
  const reviews=await rows('SELECT product,state,updated,rating FROM cp_reviews WHERE uid=? ORDER BY updated DESC',uid);
  const plus=await rows("SELECT updated FROM cp_orders WHERE uid=? AND state='paid' AND EXISTS (SELECT 1 FROM json_each(items) WHERE json_extract(value,'$.id')=?) ORDER BY updated",uid,plusId);
  return json({orders,profile,reviews,plusUntil:plus.reduce((t,o)=>Math.max(t,o.updated)+30*86400,0)});
 }
 if(route==='download'&&get){
  const order=await q("SELECT items FROM cp_orders WHERE id=? AND uid=? AND state='paid'",url.searchParams.get('order'),uid).first();
  const item=order&&JSON.parse(order.items).find(x=>x.id===product);
  if(!item||!item.etag)return error('forbidden',403);
  const file=await env.FILES?.get(fileKey(product),{onlyIf:{etagMatches:item.etag}});
  if(!file?.body)return error('file',409);
  return new Response(file.body,{headers:{'Content-Type':'application/zip','Content-Disposition':'attachment; filename="'+product+'.zip"','Cache-Control':'private, no-store','Access-Control-Allow-Origin':ORIGIN}});
 }
 if(route==='admin/overview'&&get){
  const before=Number(url.searchParams.get('before'))||Number.MAX_SAFE_INTEGER;
  return json({
   orders:(await rows('SELECT rowid AS cursor,uid,'+fields+' FROM cp_orders WHERE rowid<? ORDER BY rowid DESC LIMIT 50',before)).map(unpack),
   coupons:await rows('SELECT * FROM cp_coupons ORDER BY expires DESC LIMIT 100'),
   reviews:await rows("SELECT * FROM cp_reviews WHERE state='pending' ORDER BY updated LIMIT 100")
  });
 }
 if(!post)return error('not_found',404);
 if(!await limit(env.DB,'store:'+uid,36,now))return error('busy',429);
 if(Number(request.headers.get('Content-Length')||0)>8192)return error();
 const raw=await request.text();
 if(raw.length>4096)return error();
 let b;try{b=JSON.parse(raw)}catch{return error()}
 if(!b||typeof b!=='object')return error();
 if(route==='profile'){
  if(!['paper','spigot','bukkit','purpur','folia','velocity','bungeecord','waterfall'].includes(b.platform)||
    !['Survival','Roleplay','SkyBlock','RPG','Lobby'].includes(b.mode)||typeof b.version!=='string'||!/^\d{1,2}\.\d{1,2}(\.\d{1,2})?$/.test(b.version))return error();
  await q('INSERT OR REPLACE INTO cp_profiles(uid,platform,version,mode) VALUES(?,?,?,?)',uid,b.platform,b.version,b.mode).run();
  return json({ok:true});
 }
 if(route==='review'){
  if(typeof b.product!=='string'||typeof b.comment!=='string'||!b.comment.trim()||b.comment.length>600||
    !Number.isInteger(b.rating)||b.rating<1||b.rating>5)return error();
  if(!knownPlugins.has(b.product)&&!await q("SELECT id FROM products WHERE id=? AND status='published'",b.product).first())return error();
  await q("INSERT OR REPLACE INTO cp_reviews VALUES(?,?,?,?,'pending',?)",uid,b.product,b.rating,b.comment.trim(),now).run();
  return json({ok:true});
 }
 if(route==='admin/moderate'){
  if(!['published','rejected'].includes(b.state))return error();
  const result=await q("UPDATE cp_reviews SET state=? WHERE uid=? AND product=? AND updated=? AND comment=? AND rating=? AND state='pending'",b.state,b.uid,b.product,b.updated,b.comment,b.rating).run();
  return result.meta.changes?json({ok:true}):error('stale',409);
 }
 if(route==='admin/coupon'){
  if(typeof b.code!=='string'||!/^[A-Z0-9_-]{3,24}$/.test(b.code)||!Number.isInteger(b.percent)||b.percent<1||b.percent>90||!Number.isSafeInteger(b.expires)||b.expires<0)return error();
  await q('INSERT OR REPLACE INTO cp_coupons VALUES(?,?,?)',b.code,b.percent,b.expires).run();
  return json({ok:true});
 }
 if(route==='cancel'||route==='verify'){
  const order=await q('SELECT * FROM cp_orders WHERE id=? AND (uid=? OR ?=1)',b.id,uid,admin?1:0).first();
  if(!order)return error('missing',404);
  if(route==='cancel'){
   const result=await q("UPDATE cp_orders SET state='cancelled',updated=? WHERE id=? AND state='requested'",now,b.id).run();
   if(!result.meta.changes)return error('stale',409);
  }else if(order.state==='pending'&&order.authority)await settle(order,order.authority);
  return json({ok:true});
 }
 if(route!=='quote'&&route!=='order')return error('not_found',404);
 if(!Array.isArray(b.ids)||!b.ids.length||b.ids.length>20||new Set(b.ids).size!==b.ids.length||
  b.ids.some(id=>typeof id!=='string'||!/^[a-z0-9-]{1,80}$/.test(id)))return error();
 const items=await rows("SELECT id,title,price_toman AS price FROM products WHERE status='published' AND id IN (SELECT value FROM json_each(?)) ORDER BY id",JSON.stringify(b.ids.filter(id=>id!==plusId)));
 if(b.ids.includes(plusId))items.push({id:plusId,title:'CraftPlug Plus',price:99000});
 if(items.length!==b.ids.length||items.some(x=>x.price<1))return error('unavailable',409);
 const code=String(b.code||'').trim().toUpperCase();
 const coupon=code&&await q('SELECT percent FROM cp_coupons WHERE code=? AND expires>?',code,now).first();
 if(code&&!coupon)return error('coupon');
 const subtotal=items.reduce((sum,x)=>sum+x.price,0);
 const total=subtotal-Math.floor(subtotal*(coupon?.percent||0)/100);
 if(!Number.isSafeInteger(total)||total>1e9)return error();
 let payable=canPay(env)&&!b.ids.includes(plusId);
 if(payable)for(const item of items){
  const file=await env.FILES.head(fileKey(item.id));
  if(!file?.size){payable=false;break}
  item.etag=file.etag;
 }
 if(route==='quote')return json({total,subtotal,payable});
 if(total!==b.total||payable!==b.payable)return error('stale',409);
 if(typeof b.nonce!=='string'||!/^[a-f0-9-]{36}$/.test(b.nonce))return error();
 const id=crypto.randomUUID();
 const created=await q('INSERT OR IGNORE INTO cp_orders(id,uid,nonce,items,total,coupon,created,updated) VALUES(?,?,?,?,?,?,?,?)',id,uid,b.nonce,JSON.stringify(items),total,code,now,now).run();
 if(!created.meta.changes){
  const old=await q('SELECT id,state FROM cp_orders WHERE uid=? AND nonce=?',uid,b.nonce).first();
  return json(old);
 }
 if(payable){
  const result=await gateway(env,'request',{amount:total*10,currency:'IRR',description:'CraftPlug '+id,callback_url:url.origin+'/api/store/return'});
  if(result?.code!==100||!/^A[0-9A-Za-z]{35}$/.test(result.authority))return error('gateway',503);
  const change=await q("UPDATE cp_orders SET authority=?,state='pending' WHERE id=? AND state='requested'",result.authority,id).run();
  if(!change.meta.changes)return error('stale',409);
  return json({id,payment:'https://www.zarinpal.com/pg/StartPay/'+result.authority});
 }
 return json({id,state:'requested'});
}
