// CraftPlug API phase 1: public read-only catalog, no payments or private files.
const origins = new Set(['https://mmdrez123.github.io']);
export default {
 async fetch(request, env) {
  const origin=request.headers.get('Origin');
  const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Origin'};
  if(origins.has(origin))headers['Access-Control-Allow-Origin']=origin;
  const json=(body,status=200)=>new Response(JSON.stringify(body),{status,headers});
  if(request.method==='OPTIONS'){
   if(!origins.has(origin))return json({error:'origin_not_allowed'},403);
   return new Response(null,{status:204,headers:{...headers,'Access-Control-Allow-Methods':'GET, OPTIONS','Access-Control-Allow-Headers':'Content-Type'}});
  }
  if(request.method!=='GET')return json({error:'method_not_allowed'},405);
  const path=new URL(request.url).pathname.replace(/\/$/,'');
  try {
   if(path==='/api/health'){
    await env.DB.prepare('SELECT 1 AS ok').first();
    return json({ok:true,service:'craftplug',phase:1});
   }
   if(path==='/api/products'){
    const {results}=await env.DB.prepare("SELECT id,title,kind,description,price_toman FROM products WHERE status='published' ORDER BY created_at DESC LIMIT 100").all();
    return json({products:results});
   }
   return json({error:'not_found'},404);
  }catch(error){console.error('CraftPlug API database error');return json({error:'service_unavailable'},503);}
 }
};
