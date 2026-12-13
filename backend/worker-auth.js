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
 const window=Math.floor(now/900);
 const bucket=await digest(key+':'+window);
 const row=await db.prepare('INSERT INTO auth_limits(bucket,attempts,expires_at) VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET attempts=attempts+1 RETURNING attempts').bind(bucket,(window+1)*900).first();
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
 if(path==='/api/auth/support'){
 const db=env.DB;
 const q=(sql,...args)=>args.length?db.prepare(sql).bind(...args):db.prepare(sql);
 const me=await q('SELECT u.id,u.role FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?',tokenHash,now).first();
 if(!me)return json({error:'unauthorized'},401);
 await q('CREATE TABLE IF NOT EXISTS cp_agents(uid TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE)').run();
 await q('CREATE TABLE IF NOT EXISTS cp_messages(id INTEGER PRIMARY KEY,uid TEXT NOT NULL REFERENCES users(id),sender TEXT NOT NULL REFERENCES users(id),body TEXT NOT NULL,at INTEGER NOT NULL)').run();
 await q('CREATE INDEX IF NOT EXISTS cp_thread ON cp_messages(uid,id)').run();
 const admin=me.role==='admin',staff=admin||!!await q('SELECT uid FROM cp_agents WHERE uid=?',me.id).first();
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
