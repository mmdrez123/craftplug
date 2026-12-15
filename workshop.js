(()=>{
 const byId=new Map(data.map(p=>[p.id,p]));
 const profiles={
  survival:['griefprevention','coreprotect','chunky','huskhomes'],
  roleplay:['gsit','simple-voice-chat','skinsrestorer','axtrade'],
  build:['worldguard','coreprotect','bluemap'],
  lobby:['tab','minimotd','decentholograms','multiverse-portals'],
  skyblock:['inventoryrollbackplus','axtrade','decentholograms'],
  rpg:['axgraves','decentholograms','inventoryrollbackplus','simple-voice-chat']
 };
 const needs={worldguard:'worldedit',viabackwards:'viaversion','multiverse-portals':'multiverse-core',chunkyborder:'chunky'};
 const extras={worldguard:'محافظت منطقه',viabackwards:'ورود نسخه‌های قدیمی',chunkyborder:'مرز دنیا','multiverse-portals':'دروازه بین دنیاها','simple-voice-chat':'چت صوتی',plan:'آمار بازیکنان'};
 const style=$('kitStyle'),platform=$('kitServer'),gameChoice=$('kitGame'),extraBox=$('kitExtras');
 const choices=Object.keys(extras);
 let plan=[];
 const key='craftplug-kit-v1';
 let saved={};
 try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
 function select(el,value){
  if([...el.options].some(o=>o.value===value))el.value=value;
 }
 select(style,saved.style);
 select(platform,saved.server||serverFilter.value);
 function loadGames(preferred){
  const games=new Set(Object.values(releases).flatMap(entry=>entry[platform.value]||[]));
  gameChoice.replaceChildren(...[...games].sort((a,b)=>b.localeCompare(a,'en',{numeric:true})).map(x=>new Option(x,x)));
  select(gameChoice,'1.21.4');
  select(gameChoice,preferred);
 }
 loadGames(saved.game||gameFilter.value);
 extraBox.innerHTML=choices.map(id=>'<label><input type="checkbox" value="'+id+'">'+extras[id]+'</label>').join('');
 for(const box of extraBox.children)box.firstChild.checked=Array.isArray(saved.extra)&&saved.extra.includes(box.firstChild.value);
 const supported=id=>releases[id]?.[platform.value]?.includes(gameChoice.value);
 function compose(){
  const extra=[...extraBox.querySelectorAll(':checked')].map(e=>e.value);
  const primary=profiles[style.value];
  const missing=[],notes=[],selected=new Set();
  for(const label of extraBox.children){
   label.hidden=primary.includes(label.firstChild.value);
  }
  for(const id of new Set(['luckperms',...primary,...extra])){
   const dep=needs[id];
   if(!supported(id)||dep&&!supported(dep)){
    missing.push(byId.get(id).name+(dep&&!supported(dep)?' (نیازمند '+byId.get(dep).name+')':''));
    continue;
   }
   if(dep)selected.add(dep);
   selected.add(id);
  }
  if(missing.length)notes.push('برای این ترکیب انتشار تأییدشده پیدا نشد — '+missing.join('، '));
  if(style.value==='skyblock')notes.push('هستهٔ ساخت جزیرهٔ SkyBlock جداگانه لازم است.');
  if(style.value==='rpg')notes.push('سیستم مأموریت و داستان را جداگانه تنظیم کن.');
  if(selected.has('simple-voice-chat'))notes.push('برای چت صوتی، مود کلاینت و پورت UDP لازم است.');
  plan=[...selected].map(id=>byId.get(id));
  $('kitCount').textContent=fa(plan.length)+' پلاگین به ترتیب نصب';
  $('kitWarning').textContent=notes.join('\n');
  $('kitExport').disabled=!plan.length;
  $('kitList').innerHTML=plan.map((p,i)=>{
   const children=plan.filter(c=>needs[c.id]===p.id);
   const desc=children.length?'پیش‌نیاز '+children.map(c=>c.name).join('، '):p.desc;
   return `<article><img src="${artwork[p.id].icon}" alt=""><div><strong dir="ltr">${esc(p.name)}</strong><small>${esc(desc)}</small></div>
    <button data-install="${p.id}" aria-label="دانلود ${esc(p.name)}">دانلود ↓</button><span>${fa(i+1)}</span></article>`;
  }).join('');
  try{localStorage.setItem(key,JSON.stringify({style:style.value,server:platform.value,game:gameChoice.value,extra}))}catch{}
 }
 platform.onchange=()=>{loadGames(gameChoice.value);compose()};
 style.onchange=gameChoice.onchange=extraBox.onchange=compose;
 $('kitList').onclick=e=>{
  const b=e.target.closest('[data-install]');
  if(b)openDownload(b.dataset.install,{game:gameChoice.value,server:platform.value});
 };
 $('kitExport').onclick=()=>{
  const header=['CraftPlug',style.selectedOptions[0].text,platform.selectedOptions[0].text,gameChoice.value].join(' • ');
  const lines=plan.map((p,i)=>[i+1+'. '+p.name,p.desc,p.url].join('\n'));
  const contents=[header,...lines,$('kitWarning').textContent,'قبل از نصب از سرور پشتیبان بگیر و وابستگی‌های هر انتشار را بررسی کن.'].join('\n\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:'text/plain;charset=utf-8'}));
  a.download='CraftPlug-'+style.value+'-'+platform.value+'-'+gameChoice.value+'.txt';
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 };
 compose();

 if(!Object.keys(releases).length)$('kitWarning').textContent='اطلاعات نسخه‌ها بارگیری نشد. صفحه را دوباره باز کن.';
 const packs=data.filter(p=>p.cat==='packs'&&artwork[p.id].preview);
 const room=$('fitting'),pair=$('fitPair'),zoom=$('fitZoom');
 const panels=['اول','دوم'].map((label,i)=>{
  const panel=document.createElement('section');
  panel.innerHTML=`<select dir="ltr" aria-label="پک ${label}"></select>
   <div class="fit-photo" tabindex="0" aria-label="تصویر ${label}"><img draggable="false" alt=""></div>
   <div class="fit-caption"><small></small><button>جزئیات و دانلود</button></div>`;
  pair.append(panel);
  const picker=panel.querySelector('select'),frame=panel.querySelector('.fit-photo'),img=frame.firstChild;
  for(const p of packs)picker.add(new Option(p.name,p.id));
  const state={picker,frame,img,x:0,y:0};
  picker.onchange=()=>{
   const other=panels[1-i];
   if(picker.value===other.picker.value)other.picker.value=state.id;
   displayPair();
  };
  panel.querySelector('button').onclick=()=>showDetail(picker.value);
  let drag;
  frame.onpointerdown=e=>{
   if(zoom.valueAsNumber===100)return;
   frame.setPointerCapture(e.pointerId);
   drag=[e.clientX-state.x,e.clientY-state.y];
  };
  frame.onpointermove=e=>{
   if(!drag||!frame.hasPointerCapture(e.pointerId))return;
   state.x=e.clientX-drag[0];state.y=e.clientY-drag[1];paint(state);
  };
  frame.onlostpointercapture=()=>drag=null;
  frame.onkeydown=e=>{
   const vector={ArrowLeft:[32,0],ArrowRight:[-32,0],ArrowUp:[0,32],ArrowDown:[0,-32]}[e.key];
   if(!vector)return;
   e.preventDefault();state.x+=vector[0];state.y+=vector[1];paint(state);
  };
  img.onload=()=>paint(state);
  return state;
 });
 function paint(s){
  const factor=zoom.valueAsNumber/100;
  const bound=(v,size)=>Math.max(-size,Math.min(v,size));
  const w=s.frame.clientWidth,h=s.frame.clientHeight;
  const iw=s.img.naturalWidth||w,ih=s.img.naturalHeight||h;
  const scale=Math.min(w/iw,h/ih)*factor;
  s.x=bound(s.x,Math.max(0,(iw*scale-w)/2));
  s.y=bound(s.y,Math.max(0,(ih*scale-h)/2));
  s.frame.classList.toggle('magnified',factor>1);
  s.img.style.transform='translate('+s.x+'px,'+s.y+'px) scale('+factor+')';
 }
 zoom.oninput=()=>{ $('fitScale').textContent=fa(zoom.value)+'٪';panels.forEach(paint) };
 $('fitReset').onclick=()=>{zoom.value=100;zoom.oninput()};
 function displayPair(){
  for(const s of panels){
   const p=byId.get(s.picker.value);
   s.id=p.id;s.img.src=artwork[p.id].preview;s.img.alt=p.name;
   s.frame.parentElement.querySelector('small').textContent=p.tags[0];
  }
  $('fitReset').click();
 }
 function choose(a,b){
  panels[0].picker.value=a;panels[1].picker.value=b;displayPair();
 }
 $('fitShuffle').onclick=()=>{
  const candidates=packs.filter(p=>!panels.some(s=>s.id===p.id)&&packs.some(x=>x!==p&&x.tags[0]===p.tags[0]));
  const random=list=>list[Math.floor(Math.random()*list.length)];
  const first=random(candidates),second=random(packs.filter(p=>p!==first&&p.tags[0]===first.tags[0]));
  choose(first.id,second.id);
 };
 function openRoom(){
  if(!room.open)room.showModal();
  room.scrollTop=0;
  if(!panels[0].id)choose('bare-bones','faithful-32x');
  else panels.forEach(paint);
 }
 $('fitClose').onclick=()=>room.close();
 room.onclose=()=>{
  if(location.hash==='#fitting')history.replaceState(null,'',location.pathname+location.search);
  markSection(location.hash);
 };
 window.addEventListener('hashchange',()=>{if(location.hash==='#fitting')openRoom();else if(room.open)room.close()});
 window.addEventListener('resize',()=>{if(room.open)panels.forEach(paint)});
 if(location.hash==='#fitting')openRoom();
})();
