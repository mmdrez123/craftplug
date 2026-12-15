const packPage=pageName==='resource-packs',pluginPage=pageName==='plugins';
const subset=data.filter(p=>packPage?p.cat==='packs':pluginPage?p.cat!=='packs':true);
function matchesRelease(p){
 if(!gameFilter.value&&!serverFilter.value)return true;
 return Object.entries(releases[p.id]||{}).some(([loader,games])=>
  (!serverFilter.value||loader===serverFilter.value)&&(!gameFilter.value||games.includes(gameFilter.value)));
}
function refreshGames(){
 const old=gameFilter.value;
 const values=new Set();
 for(const entries of subset.map(p=>releases[p.id]).filter(Boolean)){
  for(const [loader,games] of Object.entries(entries)){
   if(serverFilter.value&&loader!==serverFilter.value)continue;
   if((packPage||filter==='packs')&&loader!=='minecraft'||(pluginPage||filter==='plugins')&&loader==='minecraft')continue;
   games.forEach(g=>values.add(g));
  }
 }
 gameFilter.replaceChildren(new Option('همهٔ نسخه‌ها',''),...[...values].sort((a,b)=>b.localeCompare(a,'en',{numeric:true})).map(g=>new Option(g,g)));
 if(old&&!values.has(old))gameFilter.add(new Option(old,old));
 gameFilter.value=old;
}
function clearRelease(){
 serverFilter.value='';gameFilter.value='';refreshGames();
}
function updateReleaseUI(){
 const active=!!(gameFilter.value||serverFilter.value);
 $('releaseInfo').hidden=!active;
 $('releaseInfo').textContent=active?'فقط انتشارهای پایدار ثبت‌شده در Modrinth نمایش داده می‌شن. '+fa(subset.filter(p=>!releases[p.id]).length)+' محصول بدون اطلاعات نسخه کنار گذاشته شدن.':'';
 $('releaseReset').hidden=!active;
 $('recentInfo').hidden=filter!=='recent';
 $('clearRecent').hidden=!recent.length;
 serverFilter.hidden=packPage||filter==='packs';
 serverFilter.disabled=packPage||filter==='packs';
 $('recentOpen').setAttribute('aria-pressed',String(filter==='recent'));
}
const platformNames={paper:'Paper',spigot:'Spigot',bukkit:'Bukkit',purpur:'Purpur',folia:'Folia',velocity:'Velocity',bungeecord:'BungeeCord',waterfall:'Waterfall'};
for(const [id,label] of Object.entries(platformNames))serverFilter.add(new Option(label,id));
if(!Object.keys(releases).length)$('releaseControls').hidden=true;
refreshGames();
serverFilter.onchange=()=>{

 refreshGames();render();
};
gameFilter.onchange=()=>render();
$('releaseReset').onclick=()=>{clearRelease();render()};
$('clearRecent').onclick=()=>{
 recent=[];
 try{localStorage.removeItem(seenKey)}catch{}
 render();
};
const group=$('packGroup');
for(const tag of new Set(data.filter(p=>p.cat==='packs').map(p=>p.tags[0])))group.add(new Option(tag,tag));
group.onchange=()=>render();
function render(){
 updateReleaseUI();
 $('packs').hidden=!packPage&&filter!=='packs';
 let rows=subset.filter(p=>matchesRelease(p)&&((!packPage&&filter!=='packs')||!group.value||p.tags[0]===group.value)&&(filter==='all'||(filter==='recent'&&recent.includes(p.id))||(filter==='plugins'&&p.cat!=='packs')||(filter==='paid'?p.paid:p.cat===filter))&&[p.name,p.id,p.desc,p.label,...p.tags].some(field=>searchKey(String(field)).includes(query)));
 if(filter==='recent')rows.sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id));
 $('cards').innerHTML=rows.map(p=>{
 const id=esc(p.id),name=esc(p.name);
 const cost=p.paid?(p.price?fa(p.price)+' تومان':'قیمت به‌زودی'):p.id==='shopgui'?'پولی':p.id==='mythicmobs'?'رایگان / پریمیوم':'رایگان';
 const action=p.paid?'افزودن به سبد':p.id==='shopgui'?'سایت سازنده':p.url?'دانلود':'به‌زودی';
 return `<article class="card" data-category="${p.cat}" data-id="${id}">
   <div class="visual">
     <button class="cover-art" data-detail="${id}" aria-label="مشخصات ${name}">${coverArt[p.id]}</button>
     <button class="cp-compare-btn" data-cp-compare="${id}" title="مقایسه" aria-label="مقایسه ${name}">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h17l-5-5m6 15H4l5 5"/></svg>
     </button>
   </div>
   <div class="body">
    <div class="mini-meta"><span>${esc(p.label)}</span><b class="price">${cost}</b></div>
    <h3>${name}</h3>
    <p class="desc">${esc(p.desc)}</p>
    <div class="mini-actions">
     <button class="detailbtn" data-detail="${id}" aria-label="جزئیات و راهنمای نصب ${name}">جزئیات</button>
     <button class="add" ${p.paid?'data-buy':p.url?'data-download':'disabled'}="${id}">${action}</button>
    </div>
   </div>
 </article>`;
}).join('');$('empty').classList.toggle('hidden',rows.length>0)}
$('search').addEventListener('input',e=>{query=searchKey(e.target.value);render()});
$('cards').addEventListener('click',e=>{const b=e.target.closest('[data-download]');if(b)openDownload(b.dataset.download);const buy=e.target.closest('[data-buy]');if(buy&&data.some(p=>p.id===buy.dataset.buy&&p.paid)){cart[buy.dataset.buy]=1;drawCart();openCart()}});
const oldRender=render;
render=function(){const actual=filter;if(actual==='free'||actual==='favorites')filter='all';oldRender();filter=actual;const cards=[...$('cards').children];for(const card of cards){const name=card.querySelector('h3').textContent,p=data.find(x=>x.name===name);if(!p)continue;if((actual==='favorites'&&!favorites.has(p.id))||(actual==='free'&&(p.paid||p.id==='shopgui'))){card.remove();continue}card.dataset.id=p.id;const fav=document.createElement('button');fav.className='favbtn'+(favorites.has(p.id)?' on':'');fav.textContent=favorites.has(p.id)?'♥':'♡';fav.setAttribute('aria-label','علاقه‌مندی '+p.name);fav.setAttribute('aria-pressed',String(favorites.has(p.id)));fav.dataset.fav=p.id;card.querySelector('.visual').append(fav);}
const sort=$('sortProducts').value,rows=[...$('cards').children];if(sort==='name')rows.sort((a,b)=>a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent));if(sort==='paid')rows.sort((a,b)=>Number(!!data.find(p=>p.id===b.dataset.id)?.paid)-Number(!!data.find(p=>p.id===a.dataset.id)?.paid));for(const row of rows)$('cards').append(row);$('resultCount').textContent=fa(rows.length)+' مورد';$('empty').classList.toggle('hidden',rows.length>0);$('resetCatalog').hidden=rows.length>0;$('empty').textContent=actual==='recent'&&!recent.length?'با باز کردن جزئیات محصول، آن را اینجا می‌بینی.':actual==='favorites'?'هنوز موردی در علاقه‌مندی‌ها پیدا نشد.':'محصولی با این مشخصات پیدا نشد.'}
$('cards').addEventListener('click',e=>{const f=e.target.closest('[data-fav]'),d=e.target.closest('[data-detail]');if(f){const id=f.dataset.fav;if(favorites.has(id)){favorites.delete(id);notify2('از علاقه‌مندی‌ها حذف شد')}else{favorites.add(id);notify2('به علاقه‌مندی‌ها اضافه شد')}try{localStorage.setItem('craftplug-favorites-v2',JSON.stringify([...favorites]))}catch(e){}render()}if(d)showDetail(d.dataset.detail)});
/* CraftPlug discovery v5 */
const cpSelected=new Set();
function cpSync(){
 $('cpCompareBar').hidden=cpSelected.size===0;
 $('cpCompareCount').textContent='مقایسه: '+fa(cpSelected.size)+' از ۳';$('cpCompareOpen').disabled=cpSelected.size<2;for(const b of document.querySelectorAll('[data-cp-compare]')){const on=cpSelected.has(b.dataset.cpCompare);b.setAttribute('aria-pressed',String(on));b.title=on?'حذف از مقایسه':'مقایسه'}}
const cpPreviousRender=render;render=function(){cpPreviousRender();cpSync()};
$('cards').addEventListener('click',e=>{const b=e.target.closest('[data-cp-compare]');if(!b)return;const id=b.dataset.cpCompare;if(cpSelected.has(id))cpSelected.delete(id);else if(cpSelected.size<3)cpSelected.add(id);else notify2('حداکثر سه محصول برای مقایسه');cpSync()});
$('cpCompareClear').onclick=()=>{cpSelected.clear();cpSync()};$('cpCompareClose').onclick=()=>$('cpCompareDialog').close();
$('cpCompareOpen').onclick=()=>{const ps=data.filter(p=>cpSelected.has(p.id));if(ps.length<2)return;const rows=[['کاربرد',p=>p.desc],['هزینه',p=>p.paid?fa(p.price)+' تومان':p.id==='shopgui'?'پولی در منبع رسمی':'شرایط منبع رسمی'],['پیش‌نیاز',p=>aiKnowledge[p.id]?.[3]||'بررسی منبع رسمی'],['نصب',p=>aiKnowledge[p.id]?.[0]||'بررسی منبع رسمی']];$('cpCompareTable').innerHTML='<table><thead><tr><th>ویژگی</th>'+ps.map(p=>'<th>'+esc(p.name)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(([label,fn])=>'<tr><th>'+label+'</th>'+ps.map(p=>'<td>'+esc(fn(p))+'</td>').join('')+'</tr>').join('')+'</tbody></table>';$('cpCompareDialog').showModal()};
const view=pageName==='library'&&['recent','favorites'].includes(params.get('view'))?params.get('view'):'';
const libraryTitle=$('products').querySelector('h2');
if(view){
 libraryTitle.textContent=view==='recent'?'آخرین بازدیدها':'علاقه‌مندی‌ها';
 document.title=libraryTitle.textContent+' | CraftPlug';
 $('filters').hidden=true;
}
function chooseCategory(value){
 filter=view||value;
 group.value='';
 if(filter==='packs')serverFilter.value='';
 for(const button of $('filters').children)button.classList.toggle('active',button.dataset.filter===filter);
 refreshGames();render();
}
for(const button of $('filters').children)button.onclick=()=>chooseCategory(button.dataset.filter);
$('sortProducts').onchange=()=>render();
$('resetCatalog').onclick=()=>{
 if(view){location.assign('library.html');return}
 clearRelease();$('sortProducts').value='default';$('search').value=query='';
 chooseCategory('all');$('search').focus();
};
if(view)$('resetCatalog').textContent='مشاهدهٔ همهٔ محصولات';
const category=params.get('category');
chooseCategory(pluginPage&&['security','management','economy','gameplay'].includes(category)?category:'all');
if(params.has('focus'))$('search').focus();
window.addEventListener('pageshow',event=>{
 if(!event.persisted)return;
 try{
  favorites=new Set(JSON.parse(localStorage.getItem('craftplug-favorites-v2')||'[]'));
  recent=JSON.parse(localStorage.getItem(seenKey)||'[]');
 }catch{}
 render();
});
