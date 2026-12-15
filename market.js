/* CraftPlug marketplace v6: static preview, no checkout or remote submission */
const cpMarketTypes=['همه','پلاگین','مپ و لابی','سرور آماده','کانفیگ','ریسورس پک'];
const cpFutureItems=[['مپ و لابی','SPAWN','مپ و لابی آماده','محل عرضه مپ‌های سازندگان'],['سرور آماده','RP','سرور Roleplay','پکیج کامل سرور رول‌پلی'],['سرور آماده','SMP','سرور Survival','پکیج سرور بقا'],['سرور آماده','SKY','سرور SkyBlock','پکیج جزیره و چالش'],['کانفیگ','YML','کانفیگ پلاگین','تنظیمات آماده و راهنمای نصب']];
function cpMarketDraw(kind){for(const b of $('cpMarketCatalog').children)b.setAttribute('aria-pressed',String(b.dataset.kind===kind));let cards=[];if(kind==='همه'||kind==='پلاگین'){cards.push(...data.filter(p=>p.paid).map(p=>'<article class="cp-marketcard"><div class="cp-marketart">'+coverArt[p.id]+'</div><small>محصول اختصاصی CraftPlug</small><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p><strong>'+fa(p.price)+' تومان</strong><button class="cp-secondary" data-market-detail="'+esc(p.id)+'">جزئیات محصول</button></article>'))}if(kind==='ریسورس پک'||kind==='همه'){
 const packs=data.filter(p=>p.cat==='packs');
 for(const p of (kind==='همه'?packs.slice(0,3):packs))cards.push('<article class="cp-marketcard"><div class="cp-marketart">'+coverArt[p.id]+'</div><small>ریسورس‌پک • '+p.tags[0]+'</small><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p><button class="cp-secondary" data-market-detail="'+p.id+'">مشاهده و دانلود</button></article>');
}cards.push(...cpFutureItems.filter(p=>kind==='همه'||p[0]===kind).map(p=>'<article class="cp-marketcard"><div class="cp-marketart">'+esc(p[1])+'</div><small>'+esc(p[0])+' • به‌زودی</small><h3>'+esc(p[2])+'</h3><p>'+esc(p[3])+'</p><a class="btn outline" href="creator.html">همکاری برای عرضه</a></article>'));$('cpMarketCards').innerHTML=cards.join('')}
for(const kind of cpMarketTypes){const b=document.createElement('button');b.type='button';b.dataset.kind=kind;b.textContent=kind;b.onclick=()=>cpMarketDraw(kind);$('cpMarketCatalog').append(b)}
$('cpMarketCards').onclick=e=>{const b=e.target.closest('[data-market-detail]');if(b)showDetail(b.dataset.marketDetail)};cpMarketDraw('همه');
/* CraftPlug API phase 1 — live data for the two existing premium products */
const cpApiBase='https://super-mouse-3628.sonic222390.workers.dev';
let cpApiBusy=false;
async function cpApiRefresh(){
 if(cpApiBusy)return;
 cpApiBusy=true;$('cpApiRefresh').disabled=true;$('cpApiStatus').textContent='در حال دریافت اطلاعات از دیتابیس…';
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),12000);
 try{
  const response=await fetch(cpApiBase+'/api/products',{signal:controller.signal,cache:'no-store'});
  if(!response.ok)throw Error('HTTP '+response.status);
  const payload=await response.json();if(!Array.isArray(payload.products))throw Error('invalid response');
  const ids=['aibuilder','roleplay-pack'];
  const updates=ids.map(id=>{
   const p=data.find(x=>x.id===id), row=payload.products.find(x=>x.id===id);
   if(!p||!row||row.kind!=='plugin'||typeof row.title!=='string'||!row.title.trim()||row.title.length>100||typeof row.description!=='string'||row.description.length>2000||!Number.isSafeInteger(row.price_toman)||row.price_toman<0)throw Error('invalid product');
   return {p,row};
  });
  for(const {p,row} of updates){p.name=row.title;p.desc=row.description;p.price=row.price_toman}
  drawCart();
  const active=$('cpMarketCatalog').querySelector('[aria-pressed="true"]');cpMarketDraw(active?.dataset.kind||'همه');
  $('cpApiStatus').textContent='● اطلاعات دو محصول اختصاصی از دیتابیس دریافت شد.';
 }catch(error){$('cpApiStatus').textContent='اتصال به دیتابیس یا دریافت اطلاعات کامل ممکن نیست؛ آخرین اطلاعات موجود نمایش داده می‌شود. پرداخت غیرفعال است.';console.warn('CraftPlug catalog sync',error)}
 finally{clearTimeout(timer);cpApiBusy=false;$('cpApiRefresh').disabled=false}
}
$('cpApiRefresh').onclick=cpApiRefresh;cpApiRefresh();
