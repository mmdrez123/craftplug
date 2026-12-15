import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import worker from '../backend/worker-auth.js';
const db=new DatabaseSync(':memory:');
for(const f of ['schema','auth-schema','store','store'])db.exec(readFileSync(new URL('../backend/'+f+'.sql',import.meta.url),'utf8'));
const env={AUTH_PEPPER:'x'.repeat(40),DB:{prepare(sql){
 const query=db.prepare(sql);let params=[];
 return {bind(...data){params=data;return this},first(){return query.get(...params)},all(){return {results:query.all(...params)}},run(){return {meta:query.run(...params)}}}
}}};
for(const id of ['a','b','c']){
 const token=Buffer.from(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id.repeat(64)))).toString('hex');
 db.prepare("INSERT INTO users VALUES(?,?,?,'hash','salt',?,CURRENT_TIMESTAMP)").run(id,id,id+'@example.com',id==='c'?'admin':'user');
 db.prepare('INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,?)').run(token,id,4102444800);
}
async function call(route,body,user='a',status=200){
 const req=new Request('https://test.example/api/store/'+route,{headers:{Authorization:'Bearer '+user.repeat(64)},method:body?'POST':'GET',body:body&&JSON.stringify(body)});
 const r=await worker.fetch(req,env);
 assert.equal(r.status,status,route);
 return r.status===303||r.headers.get('Content-Type').includes('zip')?r:r.json();
}
test('profile, moderation, roles and review visibility',async()=>{
 await call('account',null,'d',401);
 await call('profile',{platform:'paper',version:'1.21.4',mode:'Survival'});
 assert.equal((await call('account')).profile.platform,'paper');
 await call('review',{rating:5,comment:'خوبه',product:'worldedit'});
 const list=()=>call('reviews?product=worldedit');
 assert.equal((await list()).count,0);
 await call('admin/overview',null,'b',403);
 const {reviews}=await call('admin/overview',null,'c');
 await call('admin/moderate',{...reviews[0],state:'published'},'c');
 assert.equal((await list()).average,5);
});
test('orders use server prices, expire coupons, suppress retries and enforce ownership',async()=>{
 const order={ids:['aibuilder'],code:'SAVE',nonce:crypto.randomUUID()};
 await call('quote',order,'a',400);
 await call('admin/coupon',{code:'SAVE',percent:20,expires:4102444800},'c');
 const quote=await call('quote',order);
 assert.equal(quote.total,119200);assert.equal(quote.payable,false);
 await call('order',{...order,...quote,total:1},'a',409);
 const submit=()=>call('order',{...order,...quote});
 const {id}=await submit();
 assert.equal((await submit()).id,id);
 assert.equal((await call('account',null,'b')).orders.length,0);
 await call('download?product=aibuilder&order='+id,null,'a',403);
 await call('cancel',{id},'b',404);
 await call('cancel',{id});
 await call('admin/coupon',{code:'SAVE',percent:20,expires:0},'c');
 await call('quote',order,'a',400);
});
test('sandbox doubles: only verified receipts unlock the matching private ZIP',async t=>{
 const authority='A'+'1'.repeat(35);
 env.CHECKOUT_ENABLED='yes';env.ZARINPAL_MERCHANT='test';
 env.FILES={head:()=>({size:1,etag:'v1'}),get:(key,opts)=>key==='releases/aibuilder.zip'&&opts.onlyIf.etagMatches==='v1'?{body:'zip'}:null};
 let paid=false;
 t.mock.method(globalThis,'fetch',async(url,init)=>{
   assert.equal(JSON.parse(init.body).amount,1490000);
   return Response.json({data:url.includes('/request.')?{authority,code:100}:{ref_id:1234,code:paid?100:-1}});
 });
 const {id}=await call('order',{ids:['aibuilder'],total:149000,payable:true,nonce:crypto.randomUUID()});
 const back=()=>call('return?Status=OK&Authority='+authority,null,'d',303);
 const url='download?product=aibuilder&order='+id;
 await back();await call(url,null,'a',403);
 paid=true;await back();await back();
 await call(url,null,'b',403);
 assert.equal(await (await call(url)).text(),'zip');
});
