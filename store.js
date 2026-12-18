const pageName=document.body.dataset.page;
const params=new URLSearchParams(location.search);
const data=[{"id":"aibuilder","name":"AIBuilder","cat":"gameplay","label":"پلاگین ویژه","desc":"پلاگین ساخت‌وساز هوشمند برای سرور ماینکرفت؛ نسخه 1.0.4.","tags":["v1.0.4","API 1.20","JAR"],"glyph":"✦","url":null,"paid":true,"price":149000},{"id":"roleplay-pack","name":"Roleplay Pack","cat":"gameplay","label":"پکیج رول‌پلی","desc":"سه پلاگین موبایل، تاکسی و آگهی دیوار در یک پکیج رول‌پلی فارسی.","tags":["RPPhone 1.3.9","GolabiTaxi 1.1.0-beta","GolabiDivar 1.1.0","ZIP"],"glyph":"▣","url":null,"paid":true,"price":299000},{"id":"luckperms","name":"LuckPerms","cat":"management","label":"مدیریت سرور","desc":"مدیریت رنک‌ها، گروه‌ها و دسترسی بازیکنان.","tags":["Permissions","Ranks"],"glyph":"♜","url":"https://luckperms.net/download"},{"id":"essentialsx","name":"EssentialsX","cat":"management","label":"مدیریت سرور","desc":"دستورات کاربردی خانه، وارپ و مدیریت بازیکنان.","tags":["Commands","Survival"],"glyph":"⌘","url":"https://essentialsx.net/downloads.html"},{"id":"worldedit","name":"WorldEdit","cat":"gameplay","label":"ساخت‌وساز","desc":"ویرایش سریع زمین و ساخت سازه‌های بزرگ.","tags":["Building","Editing"],"glyph":"⬡","url":"https://modrinth.com/plugin/worldedit/versions"},{"id":"worldguard","name":"WorldGuard","cat":"security","label":"امنیت","desc":"محافظت از مناطق و کنترل قوانین هر منطقه.","tags":["Protection","Regions"],"glyph":"⛨","url":"https://modrinth.com/plugin/worldguard/versions"},{"id":"coreprotect","name":"CoreProtect","cat":"security","label":"امنیت","desc":"ثبت تغییرات بلوک‌ها و بازیابی خرابی‌ها.","tags":["Logs","Rollback"],"glyph":"↶","url":"https://modrinth.com/plugin/coreprotect/versions"},{"id":"vault","name":"Vault","cat":"economy","label":"اقتصاد","desc":"رابط ارتباطی پلاگین‌های اقتصاد و دسترسی.","tags":["Economy","API"],"glyph":"◈","url":"https://github.com/MilkBowl/Vault/releases"},{"id":"viaversion","name":"ViaVersion","cat":"management","label":"مدیریت سرور","desc":"امکان اتصال کلاینت‌های جدیدتر به نسخه‌های پشتیبانی‌شده سرور.","tags":["Compatibility"],"glyph":"⇄","url":"https://modrinth.com/plugin/viaversion/versions"},{"id":"geyser","name":"Geyser","cat":"management","label":"مدیریت سرور","desc":"امکان اتصال بازیکنان Bedrock به سرور Java.","tags":["Crossplay"],"glyph":"◇","url":"https://geysermc.org/download"},{"id":"placeholderapi","name":"PlaceholderAPI","cat":"management","label":"مدیریت سرور","desc":"نمایش داده‌های پویا در چت و رابط پلاگین‌ها.","tags":["API","Placeholders"],"glyph":"{ }","url":"https://github.com/PlaceholderAPI/PlaceholderAPI/releases"},{"id":"mythicmobs","name":"MythicMobs","cat":"gameplay","label":"گیم‌پلی","desc":"ساخت موجودات و باس‌های سفارشی.","tags":["RPG","Mobs"],"glyph":"⚔","url":"https://www.spigotmc.org/resources/mythicmobs.5702/"},{"id":"shopgui","name":"ShopGUI+","cat":"economy","label":"اقتصاد و فروشگاه","desc":"فروشگاه گرافیکی قابل تنظیم برای سرور.","tags":["Shop","GUI"],"glyph":"▦","url":"https://www.spigotmc.org/resources/shopgui.6515/"},{"id":"chestshop","name":"ChestShop","cat":"economy","label":"اقتصاد و فروشگاه","desc":"ساخت فروشگاه بازیکنان با صندوق و تابلو.","tags":["Shop","Economy"],"glyph":"▣","url":"https://www.spigotmc.org/resources/chestshop.51856/"},{"id":"tab","name":"TAB","cat":"management","label":"مدیریت سرور","desc":"سفارشی‌سازی لیست بازیکنان و نمایش اطلاعات.","tags":["Tablist","UI"],"glyph":"☷","url":"https://github.com/NEZNAMY/TAB/releases"},{"id":"discordsrv","name":"DiscordSRV","cat":"management","label":"اتصال به دیسکورد","desc":"اتصال چت و رویدادهای سرور ماینکرفت به Discord و همگام‌سازی نقش‌ها.","tags":["Discord","Chat Bridge","GPL-3.0"],"glyph":"◉","url":"https://modrinth.com/plugin/discordsrv/versions"},{"id":"decentholograms","name":"DecentHolograms","cat":"gameplay","label":"هولوگرام و نمایش","desc":"ساخت متن‌ها و نمایشگرهای شناور برای لابی، راهنما و معرفی فروشگاه.","tags":["Holograms","Lobby","GPL-3.0"],"glyph":"✧","url":"https://modrinth.com/plugin/decentholograms/versions"},{"id":"gsit","name":"GSit","cat":"gameplay","label":"تعامل بازیکنان","desc":"امکان نشستن، درازکشیدن و خزیدن در محیط بازی.","tags":["Sit","Lay","Folia / Paper"],"glyph":"⌁","url":"https://modrinth.com/plugin/GSit/versions"},{"id":"spark","name":"spark","cat":"management","label":"مانیتورینگ سرور","desc":"پروفایل‌گیری عملکرد برای بررسی TPS، مصرف CPU و زمان تیک‌ها؛ در Paper 1.21+ معمولاً از قبل وجود دارد.","tags":["Profiler","TPS","Paper"],"glyph":"⌁","url":"https://spark.lucko.me/download"},{"id":"betterrtp","name":"BetterRTP","cat":"gameplay","label":"تلپورت تصادفی","desc":"انتقال تصادفی بازیکنان به نقاط امن در محدوده تعیین‌شده جهان.","tags":["Random Teleport","Paper","Spigot"],"glyph":"↗","url":"https://www.spigotmc.org/resources/betterrtp-random-wild-teleport.36081/"}].concat(additions);
const coverArt=Object.fromEntries(data.map(p=>[p.id,pluginImage(p)]));
const downloadProjects={"luckperms":"luckperms","essentialsx":"essentialsx","worldedit":"worldedit","worldguard":"worldguard","coreprotect":"coreprotect","viaversion":"viaversion","placeholderapi":"placeholderapi","tab":"tab-was-taken","discordsrv":"discordsrv","decentholograms":"decentholograms","gsit":"GSit"};for(const p of additions)downloadProjects[p.id]=p.id;
const plusCartItem={id:"craftplug-plus-monthly",name:"اشتراک ماهانه CraftPlug Plus",price:99000};
const initialCart=cpReadLocal('craftplug-cart',{})||{};
let filter='all',query='',cart={};try{const saved=JSON.parse(localStorage.getItem('craftplug-cart')||'{}');for(const p of [...data.filter(p=>p.paid),plusCartItem])if(saved[p.id])cart[p.id]=1}catch(e){}const $=id=>document.getElementById(id),fa=n=>Number(n||0).toLocaleString('fa-IR');function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function searchKey(value) {
  return value.normalize('NFKC').toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک')
    .replace(/[۰-۹]/g,d=>d.charCodeAt(0)-1776).replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632)
    .replace(/[\s\u200c\u0640\u064b-\u065f]+/g,'');
}
const releases=typeof releaseIndex==='undefined'?{}:releaseIndex;
const gameFilter=$('gameFilter')||{value:''},serverFilter=$('serverFilter')||{value:''};
const seenKey='craftplug-recent-v1';
let recent=[];
try{
 const saved=JSON.parse(localStorage.getItem(seenKey)||'[]');
 if(Array.isArray(saved))recent=saved.filter(id=>data.some(p=>p.id===id)).slice(0,12);
}catch{}
function remember(id){
 recent=[id,...recent.filter(x=>x!==id)].slice(0,12);
 try{localStorage.setItem(seenKey,JSON.stringify(recent))}catch{}
}
function productLink(p){
 const url=new URL(p.cat==='packs'?'resource-packs.html':'plugins.html',location.href);
 url.searchParams.set('item',p.id);
 $('shareAddress').hidden=true;
 const copy=$('shareProduct');
 copy.textContent='کپی لینک محصول';
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(url.href);copy.textContent='لینک کپی شد ✓'}
  catch{
   const field=$('shareAddress');field.value=url.href;field.hidden=false;field.select();
   copy.textContent='لینک را کپی کن';
  }
 };
}

function drawCart(){const selected=data.filter(p=>p.paid&&cart[p.id]);if(cart[plusCartItem.id])selected.push(plusCartItem);$('count').textContent=fa(selected.length);$('items').innerHTML=selected.length?selected.map(p=>'<div class="order-row"><div><strong>'+esc(p.name)+'</strong><p>'+ (p.price?fa(p.price)+' تومان':'قیمت در انتظار تعیین')+'</p></div><button data-remove="'+esc(p.id)+'" aria-label="حذف محصول">×</button></div>').join(''):'<div class="cartempty">سبد خرید خالی است.</div>';$('total').textContent=selected.length?(selected.every(p=>p.price)?fa(selected.reduce((n,p)=>n+p.price,0))+' تومان':'در انتظار قیمت'):'۰ تومان';$('checkout').disabled=!selected.length||selected.some(p=>!p.price);try{localStorage.setItem('craftplug-cart',JSON.stringify(cart))}catch(e){}}
$('items').addEventListener('click',e=>{const b=e.target.closest('[data-remove]');if(b){delete cart[b.dataset.remove];drawCart()}});
function openCart(){ $('drawer').classList.add('open');$('drawerbg').classList.add('show') }function closeCart(){ $('drawer').classList.remove('open');$('drawerbg').classList.remove('show') }$('cartopen').onclick=openCart;$('close').onclick=closeCart;$('drawerbg').onclick=closeCart;$('checkout').onclick=()=>$('modal').classList.add('show');$('ok').onclick=()=>$('modal').classList.remove('show');$('navlinks').querySelectorAll('a').forEach(a=>a.onclick=()=>$('navlinks').classList.remove('open'));$('year').textContent=new Date().getFullYear().toLocaleString('fa-IR');drawCart();
let availableVersions=[],requestSerial=0;
const dialog=$('downloadDialog'), game=$('gameVersion'), plugin=$('pluginVersion'), dl=$('downloadLink');
function downloadFile(v){
 if(v.loaders.includes('minecraft')){
   const files=v.files.filter(f=>/\.zip$/i.test(f.filename));
   return files.find(f=>f.primary)||files[0];
 }
const files=(v.files||[]).filter(f=>/\.jar$/i.test(f.filename)&&!/(sources|javadoc)\.jar$/i.test(f.filename));return files.find(f=>f.primary)||files[0]}
function fillPluginVersions(){const versions=availableVersions.filter(v=>v.game_versions.includes(game.value)&&v.loaders.includes($('downloadPlatform').value));plugin.replaceChildren(...versions.map(v=>new Option(v.version_number+' — '+v.loaders.join(', '),v.id)));setDownload()}
function setDownload(){const v=availableVersions.find(v=>v.id===plugin.value),f=v&&downloadFile(v);if(!f){dl.hidden=true;return}const url=new URL(f.url);if(url.protocol!=='https:'||url.hostname!=='cdn.modrinth.com'){dl.hidden=true;return}dl.href=url.href;dl.removeAttribute('download');dl.hidden=false;$('downloadInfo').textContent=f.filename+' | '+(f.size/1048576).toFixed(2)+' MB'}
async function openDownload(id,preference){const p=data.find(x=>x.id===id),slug=downloadProjects[id];if(!p||!slug)return;$('officialDownload').href=p.url;const serial=++requestSerial;
const pack=p.cat==='packs';
dialog.querySelector('label[for=downloadPlatform]').textContent=pack?'بازی':'نوع سرور';
dialog.querySelector('label[for=pluginVersion]').textContent=pack?'نسخهٔ ریسورس‌پک':'نسخهٔ پلاگین';
dl.textContent=pack?'دانلود فایل ZIP ↓':'دانلود فایل JAR ↓';
$('downloadTitle').textContent=p.name;$('downloadStatus').textContent='در حال دریافت نسخه‌های منتشرشده…';$('downloadOptions').hidden=true;dl.removeAttribute('href');if(!dialog.open)dialog.showModal();try{const res=await fetch('https://api.modrinth.com/v2/project/'+encodeURIComponent(slug)+'/version',{signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(12000):undefined});if(!res.ok)throw Error('HTTP '+res.status);const versions=await res.json();if(serial!==requestSerial)return;const allowed=p.cat==='packs'?['minecraft']:['paper','spigot','bukkit','purpur','folia','velocity','bungeecord','waterfall'];availableVersions=versions.filter(v=>v.version_type==='release'&&v.loaders.some(l=>allowed.includes(l))&&downloadFile(v));if(!availableVersions.length)throw Error('no versions');const platforms=[...new Set(availableVersions.flatMap(v=>v.loaders))].filter(l=>allowed.includes(l));$('downloadPlatform').replaceChildren(...platforms.map(l=>new Option(l==='minecraft'?'Minecraft Java':l,l)));const wantedGame=preference?.game??gameFilter.value,wantedServer=pack?'':(preference?.server??serverFilter.value);
const compatible=platforms.filter(l=>(!wantedServer||wantedServer===l)&&availableVersions.some(v=>v.loaders.includes(l)&&(!wantedGame||v.game_versions.includes(wantedGame))));
if(!compatible.length){
 $('downloadStatus').textContent='برای این ترکیب فایل فعالی پیدا نشد. نسخهٔ دیگری را انتخاب کن یا منبع رسمی را ببین.';
 return;
}
$('downloadPlatform').value=compatible.includes('paper')?'paper':compatible[0];
refreshDownloadGames(wantedGame);$('downloadStatus').textContent=pack?'نسخهٔ بازی را انتخاب کن. فایل ZIP را بدون استخراج در resourcepacks بگذار.':'نسخه مناسب سرور خود را انتخاب کنید.';$('downloadOptions').hidden=false}catch(e){if(serial===requestSerial)$('downloadStatus').textContent='دریافت خودکار نسخه‌ها ممکن نشد. از دکمه صفحه رسمی دانلود استفاده کنید.'}}
function refreshDownloadGames(preferred=gameFilter.value){const games=[...new Set(availableVersions.filter(v=>v.loaders.includes($('downloadPlatform').value)).flatMap(v=>v.game_versions))].sort((a,b)=>Number(/^\d+\.\d+(\.\d+)?$/.test(b))-Number(/^\d+\.\d+(\.\d+)?$/.test(a))||b.localeCompare(a,undefined,{numeric:true}));game.replaceChildren(...games.map(g=>new Option(g,g)));if(games.includes(preferred))game.value=preferred;fillPluginVersions()}$('downloadPlatform').onchange=()=>refreshDownloadGames(game.value);game.onchange=fillPluginVersions;plugin.onchange=setDownload;$('downloadClose').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{if(!dialog.open)requestSerial++});
const accountDialog=$('accountDialog'),demoNotice='حساب آنلاین CraftPlug؛ تأیید ایمیل و بازیابی رمز هنوز فعال نیست. برای آزمایش از رمز اختصاصی استفاده کنید.';
function setupDesk(){
 const el=id=>document.getElementById(id),desk=el('helpDesk'),view=el('hdView'),note=el('hdNote'),search=el('hdSearch'),scope=el('hdScope'),category=el('hdKind');
 const kinds=['عمومی','نصب و تنظیمات','حساب کاربری','سفارش','استودیو','گزارش خطا'];
 const titles={all:'کل درخواست‌ها',open:'منتظر پشتیبان',working:'در حال بررسی',answered:'پاسخ داده شده',closed:'بسته شده'},colors={all:'#5edaff',open:'#ffc174',working:'#b2a1ff',answered:'#67e7bf',closed:'#aabfd7'};
 const h=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),num=n=>Number(n).toLocaleString('fa-IR',{useGrouping:false}),date=n=>new Date(n*1000).toLocaleString('fa-IR',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}),norm=s=>s.toLowerCase().replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace('#','').trim();
 const opts=kinds.map(k=>'<option>'+k+'</option>').join('');
 category.innerHTML='<option value="">همه دسته‌ها</option>'+opts;
 let data={rows:[]},id=0,mode='list',filter='all',seq=0,timer,busy=false,pending=false,owner='',drafts={},creation=null;
 const row=()=>data.rows.find(r=>r.id===id);
 const status=t=>'<span class="hdState" style="--c:'+colors[t.state]+'">'+titles[t.state]+'</span>';
 function list(){
 const rows=data.rows;
 el('hdStats').innerHTML=['all','open','answered','closed'].map(k=>'<button data-filter="'+k+'" class="'+(filter===k?'hdOn':'')+'"><i class="hdDot" style="--c:'+colors[k]+'"></i>'+(k==='open'?'در انتظار و بررسی':titles[k])+'<b>'+num(rows.filter(r=>k==='all'||(k==='open'?['open','working'].includes(r.state):r.state===k)).length)+'</b></button>').join('');
 let shown=rows.filter(r=>(filter==='all'||r.state===filter||filter==='open'&&r.state==='working')&&(!category.value||r.kind===category.value)&&(!scope.value||({own:r.mine,assigned:r.assigned,free:!r.agent,hot:r.priority})[scope.value])&&norm(r.subject+' '+r.username+' '+r.id).includes(norm(search.value)));
 el('hdRows').innerHTML=shown.map(r=>'<button data-ticket="'+r.id+'" class="'+(id===r.id?'hdOn':'')+'"><div class="hdBar"><small>#'+num(r.id)+'</small>'+status(r)+(r.priority?' <span class="hdWarn">فوری</span>':'')+'</div><strong>'+h(r.subject)+'</strong><div class="hdBar"><small>'+h(data.staff?r.username:r.kind)+'</small><small class="hdPush">'+date(r.updated)+'</small></div></button>').join('')||'<p style="padding:18px 0">'+(rows.length?'درخواستی با این مشخصات پیدا نشد.':'هنوز درخواستی ثبت نشده.')+'</p>';
 }
 function save(){
 if(el('hdReply'))drafts[id]=el('hdReply').value;
 if(el('hdCreate'))creation=Object.fromEntries(new FormData(el('hdCreate')));
 }
 function render(){
 list();el('hdTeam').hidden=!data.admin;el('hdRole').textContent=data.admin?'مدیر سایت':data.staff?'پنل پشتیبان':'درخواست‌های من';
 for(const o of scope.options)o.hidden=!data.staff&&['assigned','free','own'].includes(o.value);
 const t=row();
 if(mode==='new'){
 view.innerHTML='<form class="hdForm" id="hdCreate"><h3>ثبت درخواست جدید</h3><label>موضوع<input required maxlength="100" name="subject" placeholder="مثلاً خطا هنگام نصب پلاگین"></label><div class="hdBar"><label>دسته<select name="kind">'+opts+'</select></label><label>اولویت<select name="priority"><option value="0">عادی</option><option value="1">فوری</option></select></label></div><label>شرح درخواست<textarea name="body" maxlength="2200" rows="6" required placeholder="نسخه سرور، نام پلاگین و متن خطا رو بنویس."></textarea></label><small>رمز، کد ورود و اطلاعات خصوصی سرور رو نفرست.</small><button class="hdHot">ثبت و دریافت شماره پیگیری</button></form>';
 if(creation)for(const [k,v] of Object.entries(creation))el('hdCreate').elements.namedItem(k).value=v;return
 }
 if(mode==='team'&&data.admin){
 view.innerHTML='<form id="hdGrant" class="hdForm"><h3>مدیریت پشتیبان‌ها</h3><p>پشتیبان به همهٔ درخواست‌ها و پیام‌های کاربران دسترسی داره. فقط حسابی رو اضافه کن که هویتش رو تأیید کردی.</p><input type="email" required name="email" aria-label="ایمیل حساب" placeholder="ایمیل حساب ثبت‌شده"><button class="hdHot">افزودن پشتیبان</button>'+data.agents.map((a,i)=>'<div class="hdBar"><bdi>'+h(a.email)+'</bdi><button class="hdPush" type="button" data-remove="'+i+'">حذف دسترسی</button></div>').join('')+'</form>';return
 }
 if(!t){view.innerHTML='<div class="hdEmpty"><svg viewBox="0 0 110 92" fill="none" aria-hidden="true"><path d="M37 29h63v44H86v13L67 73H37Z" fill="#163a55" stroke="#487493" stroke-width="3"/><path d="M8 8h70v48H42L23 70V56H8Z" fill="#0b2338" stroke="#51d5ff" stroke-width="4"/><path stroke="#51d5ff" stroke-width="6" stroke-dasharray="7 7" d="M26 32H65"/></svg><h3>'+(data.rows.length?'یک درخواست رو انتخاب کن':'چطور می‌تونیم کمک کنیم؟')+'</h3><small>پیام‌ها و پاسخ‌های هر درخواست رو با شماره پیگیریش اینجا می‌بینی.</small><button class="hdHot" data-new>ثبت درخواست</button></div>';return}
 const closed=t.state==='closed',staff=data.staff&&!t.mine;
 view.innerHTML='<div class="hdRule"><div class="hdBar"><small>#'+num(id)+' · '+h(t.kind)+'</small>'+status(t)+(t.priority?' <span class="hdWarn">فوری</span>':'')+'</div><h3>'+h(t.subject)+'</h3><small>'+h(t.username)+' · پشتیبان: '+h(t.handler||'تعیین نشده')+'</small></div><div class="hdBar">'+(data.staff&&!closed?'<select id="hdAssign" aria-label="انتخاب پشتیبان"><option value="">بدون مسئول</option>'+data.team.map(a=>'<option value="'+h(a.id)+'" '+(a.id===t.agent?'selected':'')+'>'+h(a.username)+' · '+h(a.id.slice(0,6))+'</option>').join('')+'</select><button data-state="working">در حال بررسی</button>':'')+'<button class="hdPush" data-state="'+(closed?'open':'closed')+'">'+(closed?'بازگشایی':'بستن درخواست')+'</button></div><div id="hdLog">'+data.messages.map(m=>'<article class="'+(m.staff?'staff':'')+'"><small>'+h(m.username)+(m.staff?' · پشتیبان':'')+' · '+date(m.at)+'</small><p dir="auto">'+h(m.body)+'</p></article>').join('')+'</div>'+(closed?'<div class="hdBar">'+(t.rating?'امتیاز '+num(t.rating)+' از ۵':t.mine?'امتیاز به پشتیبانی':'درخواست بسته شده')+(t.mine?[1,2,3,4,5].map(i=>'<button data-rating="'+i+'" class="'+(i===t.rating?'hdOn':'')+'">'+num(i)+' ★</button>').join(''):'')+'</div>':'<form id="hdAnswer">'+(staff?'<div class="hdBar"><small>پاسخ آماده</small><button type="button" data-quick="0">دریافت شد</button><button type="button" data-quick="1">اطلاعات بیشتر</button></div>':'')+'<textarea id="hdReply" maxlength="2200" required aria-label="پاسخ" placeholder="پاسخت رو بنویس…"></textarea><button class="hdHot">ارسال پاسخ</button></form>');
 if(el('hdReply'))el('hdReply').value=drafts[id]||'';
 const log=el('hdLog');log.scrollTop=log.scrollHeight
 }
 function reset(){scope.value=category.value=search.value='';filter='all'}
 function change(next,n=0){if(busy)return;save();seq++;mode=next;id=n;desk.classList.toggle('hdDetail',next!=='list');note.textContent='';if(id){view.textContent='در حال دریافت…';loadDesk()}else render()}
 async function loadDesk(action,quiet=false){
 if(!desk.open||busy)return;
 if(!currentUser()||currentUser().id!==owner){desk.close();return}
 if(quiet&&(busy||document.hidden||mode==='new'||mode==='team'||desk.contains(document.activeElement)&&['TEXTAREA','INPUT','SELECT'].includes(document.activeElement.tagName)))return;
 const mark=++seq,tok=accountToken;let ok=false;
 if(action){busy=true;desk.querySelector('.hdGrid').inert=true;note.textContent='در حال ثبت…'}
 try{
 if(action){const roles=['grant','remove'].includes(action.action);const res=await accountRequest(roles?'support':'tickets',action,tok);if(mark!==seq)return;ok=true;
 if(action.action==='create'){creation=null;id=res.id;mode='thread';desk.classList.add('hdDetail');reset()}
 if(action.action==='reply')delete drafts[id];
 note.textContent=action.action==='create'?'ثبت شد. شماره پیگیری '+num(id):'تغییرات ثبت شد.';view.replaceChildren()}
 const fresh=await accountRequest('tickets?id='+id,undefined,tok);
 if(mark!==seq||!desk.open||tok!==accountToken)return;
 if(quiet&&JSON.stringify(fresh)===JSON.stringify(data))return;
 if(quiet&&['TEXTAREA','INPUT','SELECT'].includes(document.activeElement?.tagName))return;
 if(!action)save();data=fresh;render();
 if(quiet)note.textContent='صندوق به‌روز شد.';
 }catch(e){if(mark!==seq)return;if(e.status===401||e.status===403){desk.close();return}
 note.textContent=ok?'ثبت شد. برای دیدن نتیجه تازه‌سازی کن.':e.status===429?'لطفاً کمی بعد دوباره تلاش کن.':'ارتباط برقرار نشد. دوباره تازه‌سازی کن.';if(el('hdAssign')&&row())el('hdAssign').value=row().agent||''}
 finally{if(mark===seq){busy=false;desk.querySelector('.hdGrid').inert=false}}
 }
 desk.addEventListener('cancel',e=>{if(busy)e.preventDefault()});
 desk.onclose=()=>{seq++;clearInterval(timer);view.replaceChildren();el('hdRows').replaceChildren();data={rows:[]};creation=null;drafts={};busy=false;desk.querySelector('.hdGrid').inert=false;if(location.hash==='#support')history.replaceState(null,'',location.pathname+location.search)};
 desk.onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;const x=b.dataset;
 if(b.id==='hdExit')desk.close();else if(b.id==='hdBack')change('list');else if(b.id==='hdNew'||'new'in x)change('new');else if(b.id==='hdTeam')change('team');else if(b.id==='hdReload'){save();note.textContent='';loadDesk()}
 else if(x.filter){filter=x.filter;list()}else if(x.ticket)change('thread',+x.ticket);
 else if(x.state){save();loadDesk({action:'state',state:x.state,id})}
 else if(x.rating)loadDesk({action:'rate',rating:+x.rating,id});
 else if(x.quick)el('hdReply').value=['سلام، درخواستت رو دریافت کردیم و داریم بررسی می‌کنیم.','لطفاً نسخهٔ سرور، نام پلاگین و متن خطا رو بدون اطلاعات خصوصی بفرست.'][+x.quick];
 else if(x.remove&&confirm('دسترسی این پشتیبان حذف بشه؟'))loadDesk({action:'remove',email:data.agents[+x.remove].email})
 };
 search.oninput=category.onchange=scope.onchange=list;
 desk.onchange=e=>{if(e.target.id==='hdAssign'){save();loadDesk({action:'assign',agent:e.target.value||null,id})}};
 desk.onsubmit=e=>{e.preventDefault();if(busy)return;const f=e.target,v=Object.fromEntries(new FormData(f));
 if(f.id==='hdGrant'){if(confirm('دسترسی همهٔ تیکت‌ها برای '+v.email+' فعال بشه؟'))loadDesk({action:'grant',email:v.email});return}
 const create=f.id==='hdCreate',body=(create?v.body:el('hdReply').value).trim();
 if(!body||(create&&!v.subject.trim())){note.textContent='متن و موضوع رو کامل کن.';return}
 const payload=create?{...v,priority:+v.priority,body,action:'create'}:{action:'reply',id,body};
 if(f.dataset.signature!==JSON.stringify(payload)){f.dataset.signature=JSON.stringify(payload);f.dataset.nonce=crypto.randomUUID()}
 loadDesk({...payload,nonce:f.dataset.nonce})
 };
 function openDesk(){
 if(desk.open)return;
 if(accountRestore&&!currentUser()){pending=true;return;}
 if(!currentUser()){pending=true;el('accountOpen').click();if(!accountToken)el('accountNotice').textContent='برای دیدن درخواست‌ها وارد حساب شو.';return}
 pending=false;owner=currentUser().id;accountDialog.close();reset();mode='list';id=0;desk.classList.remove('hdDetail');el('hdTeam').hidden=true;el('hdRole').textContent='';el('hdStats').replaceChildren();note.textContent='';view.textContent='در حال دریافت درخواست‌ها…';desk.showModal();history.replaceState(null,'','#support');loadDesk();timer=setInterval(()=>loadDesk(null,true),30000)
 }
 document.querySelectorAll('[data-cphelp]').forEach(a=>{a.style.removeProperty('display');a.onclick=e=>{e.preventDefault();openDesk()}});
 window.addEventListener('hashchange',()=>{if(location.hash==='#support')openDesk();else if(desk.open)desk.close()});
 window.addEventListener('cpSessionChecked',()=>{
  if(currentUser()||!pending)return;
  pending=false;
  showAccountDialog();
 });
 window.addEventListener('cpSigned',()=>{if(pending||location.hash==='#support')openDesk()});
 if(location.hash==='#support')setTimeout(()=>{if(!desk.open&&!accountDialog.open)openDesk()},1600);
}
let accountState='login',accountUser=null,accountToken=null,accountBusy=false,accountExpiry=0;
function currentUser(){return Date.now()<accountExpiry?accountUser:null}
let accountRestore=null, restoringToken=null;
const sessionKey='cp-session-v1';
function readSession(){
 try{return localStorage.getItem(sessionKey)||sessionStorage.getItem(sessionKey)}catch{
  try{return sessionStorage.getItem(sessionKey)}catch{return null}
 }
}
function rememberSession(token){
 try{localStorage.setItem(sessionKey,token);sessionStorage.removeItem(sessionKey)}catch{
  try{sessionStorage.setItem(sessionKey,token)}catch{}
 }
}
function forgetSession(token){
 if(!token)return;
 for(const storageName of ['localStorage','sessionStorage']){
  try{const storage=window[storageName];if(storage.getItem(sessionKey)===token)storage.removeItem(sessionKey)}catch{}
 }
}
function restoreSavedSession(){
 const saved=readSession();
 const token=/^[a-f0-9]{64}$/.test(saved??'')?saved:null;
 if(token!==accountToken){
  accountToken=token;accountUser=null;accountExpiry=0;
 }
 if(token&&!currentUser()){
  rememberSession(token);
  refreshLogin(token);
 }
 syncAccount();
}
function refreshLogin(token){
 if(!token||accountBusy)return Promise.resolve();
 if(accountRestore&&restoringToken===token)return accountRestore;
 restoringToken=token;
 const request=(async()=>{
  try{
   const r=await accountRequest('me',undefined,token);
   if(accountBusy||!r.user||accountToken!==token)return;
   accountUser=r.user;
   const ttl=Number(r.expires_in);
   accountExpiry=Date.now()+(ttl>0?Math.min(ttl,604800):3600)*1000;
   syncAccount();
   window.dispatchEvent(new Event('cpSigned'));
   if(accountDialog.open&&(accountState==='verify'||(accountState==='login'&&!$('accountEmail').value)))accountMode('profile');
  }catch(error){
   if(accountBusy||accountToken!==token)return;
   if(error.status===401){
    forgetSession(token);
    accountToken=accountUser=null;
    accountExpiry=0;
    $('helpDesk').close();
   }
   if(accountDialog.open&&!currentUser())accountMode(accountToken?'verify':'login');
  }
 })().finally(()=>{
  if(accountRestore!==request)return;
  accountRestore=null;restoringToken=null;syncAccount();window.dispatchEvent(new Event('cpSessionChecked'));
 });
 accountRestore=request;
 return request;
}
function syncAccount(){
 const user=currentUser(),button=$('accountOpen');
 const label=user?user.username:accountToken?'حساب کاربری':'ورود / ثبت‌نام';
 button.querySelector('span').textContent=label;
 button.setAttribute('aria-label',accountToken?'حساب کاربری':label);
 queueMicrotask(()=>window.dispatchEvent(new Event('cpAccountChanged')));
}
function clearNewFields(){for(const id of ['newPass','againPass'])$(id).value=''}
accountDialog.addEventListener('close',clearNewFields);
$('changeTab').onclick=()=>{if(!accountBusy)accountMode('change')};
function accountMode(mode){const changing=mode==='change';clearNewFields();$('changeTab').hidden=mode!=='login';$('newFields').hidden=!changing;for(const id of ['newPass','againPass'])$(id).required=changing;accountState=mode;const u=currentUser(),profile=mode==='profile'&&!!u,pending=mode==='verify';$('accountForm').hidden=profile||pending;$('accountProfile').hidden=!profile;document.querySelector('.account-tabs').hidden=profile||pending;$('accountTitle').textContent=profile||pending?'حساب کاربری':mode==='signup'?'ساخت حساب کاربری':'ورود به CraftPlug';$('loginTab').classList.toggle('active',mode==='login');$('signupTab').classList.toggle('active',mode==='signup');$('nameLabel').hidden=mode!=='signup';$('accountName').required=mode==='signup';$('passwordLabel').hidden=false;$('resetTab').hidden=mode!=='login';$('accountSubmit').textContent=mode==='signup'?'ساخت حساب':'ورود به حساب';$('accountPassword').autocomplete=mode==='signup'?'new-password':'current-password';$('accountPassword').value='';$('accountNotice').textContent=pending?'نشست ورود ذخیره است. برای بررسی دوباره، پنجره رو ببند و حساب کاربری رو باز کن.':demoNotice;if(changing){$('accountTitle').textContent='تغییر رمز عبور';$('accountSubmit').textContent='ذخیره رمز جدید';$('accountNotice').textContent='رمز فعلی را در کادر اول رمز وارد کن. پس از تغییر، همه دستگاه‌ها از حساب خارج می‌شوند.'}$('passwordLabel').firstChild.textContent=changing?'رمز فعلی':'رمز عبور';if(profile){$('profileName').textContent=u.username;$('profileEmail').textContent=u.email}}
async function accountRequest(path,body,token){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);try{const headers={};if(body!==undefined)headers['Content-Type']='application/json';if(token)headers.Authorization='Bearer '+token;const response=await fetch('https://super-mouse-3628.sonic222390.workers.dev/api/auth/'+path,{method:body===undefined?'GET':'POST',headers,body:body===undefined?undefined:JSON.stringify(body),signal:controller.signal,cache:'no-store'});const result=await response.json();if(!response.ok){const errors={unknown:'حساب کاربری پیدا نشد.',limit:'کمی بعد دوباره امتحان کن.',invalid_input:'اطلاعات نامعتبر است؛ رمز حداقل ۱۲ کاراکتر باشد.',invalid_credentials:'ایمیل یا رمز عبور اشتباه است.',too_many_attempts:'تلاش‌های زیاد؛ یک دقیقه بعد دوباره امتحان کنید.',unauthorized:'نشست منقضی شده است.'};throw Object.assign(Error(errors[result.error]||'سرویس حساب در دسترس نیست.'),{status:response.status})}return result}finally{clearTimeout(timer)}}
function showAccountDialog(){
 if(accountDialog.open)return;
 syncAccount();
 accountMode(currentUser()?'profile':accountToken?'verify':'login');
 accountDialog.showModal();
}
$('accountOpen').onclick=async()=>{
 if(accountToken&&!currentUser())await refreshLogin(accountToken);
 showAccountDialog();
};
$('accountClose').onclick=()=>{if(!accountBusy)accountDialog.close()};accountDialog.addEventListener('cancel',e=>{if(accountBusy)e.preventDefault()});accountDialog.addEventListener('close',()=>{$('accountPassword').value=''});$('loginTab').onclick=()=>{if(!accountBusy)accountMode('login')};$('signupTab').onclick=()=>{if(!accountBusy)accountMode('signup')};$('resetTab').onclick=()=>{$('accountNotice').textContent='بازیابی رمز از طریق ایمیل هنوز فعال نیست.'};$('accountLogout').onclick=async()=>{if(accountBusy)return;accountBusy=true;try{const token=accountToken;if(token)await accountRequest('logout',{},token);forgetSession(token);accountToken=null;accountUser=null;accountExpiry=0;syncAccount();accountMode('login')}catch(e){$('accountNotice').textContent='خروج از سرور ناموفق بود؛ دوباره تلاش کنید.'}finally{accountBusy=false}};
$('accountForm').onsubmit=async e=>{e.preventDefault();if(accountBusy)return;accountBusy=true;const mode=accountState,email=$('accountEmail').value.trim().toLowerCase(),username=$('accountName').value.trim(),password=$('accountPassword').value;const btn=$('accountSubmit');btn.disabled=true;try{if(mode==='change'){const newPassword=$('newPass').value;if(newPassword!==$('againPass').value)throw Error('تکرار رمز با رمز جدید یکی نیست.');if(newPassword===password)throw Error('رمز جدید باید با رمز فعلی فرق داشته باشد.');await accountRequest('change-password',{email,password,newPassword});forgetSession(accountToken);accountToken=accountUser=null;accountExpiry=0;syncAccount();accountMode('login');$('accountNotice').textContent='رمز تغییر کرد. با رمز جدید وارد شو.'}else if(mode==='signup'){await accountRequest('register',{username,email,password});accountMode('login');$('accountNotice').textContent='درخواست ثبت‌نام ارسال شد. اکنون با ایمیل و رمز خود وارد شوید.'}else{const result=await accountRequest('login',{email,password});if(!result.user||typeof result.user.username!=='string'||!(/^[a-f0-9]{64}$/).test(result.token)||!Number.isFinite(result.expires_in))throw Error('پاسخ ورود نامعتبر است.');accountToken=result.token;rememberSession(accountToken);accountUser=result.user;accountExpiry=Date.now()+Math.min(result.expires_in,604800)*1000;syncAccount();accountMode('profile');$('accountNotice').textContent='وارد شدی. نشست ورود در همین مرورگر ذخیره شد.';window.dispatchEvent(new Event('cpSigned'))}}catch(err){$('accountNotice').textContent=err.message==='Failed to fetch'||err.name==='AbortError'?'اتصال به سرور برقرار نشد.':err.message||'خطا در اتصال.'}finally{accountBusy=false;btn.disabled=false;clearNewFields();$('accountPassword').value=''}};setupDesk();
restoreSavedSession();
window.addEventListener('storage',event=>{
 if(event.key===sessionKey&&!accountBusy)restoreSavedSession();
});
window.addEventListener('pageshow',event=>{
 if(event.persisted&&!accountBusy)restoreSavedSession();
});
let lastTouch=0;function touchLogin(){if(accountToken&&!accountBusy&&(!currentUser()||Date.now()-lastTouch>900000)){lastTouch=Date.now();refreshLogin(accountToken)}}
for(const ev of ['pointerdown','keydown','focus','online','pageshow'])window.addEventListener(ev,touchLogin);

const aiInfo={luckperms:'برای تعیین رنک و مجوز بازیکنان؛ مثال: دسترسی VIP به دستورهای خاص.',essentialsx:'برای دستورهای عمومی مثل /home و /spawn و /warp؛ بعضی امکانات به ماژول‌های جدا نیاز دارند.',worldedit:'برای ساخت سریع و ویرایش انبوه بلوک‌ها؛ انتخاب ناحیه با //wand و تغییر با //set.',worldguard:'برای محافظت از مناطق، جلوگیری از تخریب و تنظیم قوانین منطقه؛ به WorldEdit نیاز دارد.',coreprotect:'برای ثبت تغییرات و بررسی یا بازگرداندن تخریب‌ها؛ قبل از rollback نسخه پشتیبان بگیر.',vault:'رابط بین پلاگین‌های اقتصاد و مجوزهاست؛ خودش سیستم پول مستقل نیست.',viaversion:'به کلاینت‌های جدیدتر اجازه اتصال به سرورهای پشتیبانی‌شده را می‌دهد؛ برای نسخه‌های قدیمی‌تر ممکن است ViaBackwards لازم باشد.',geyser:'برای اتصال بازیکنان Bedrock به سرور Java؛ تنظیم احراز هویت و شبکه لازم است.',placeholderapi:'برای نمایش متغیرهایی مانند نام بازیکن و اطلاعات رنک در پلاگین‌های سازگار.',mythicmobs:'برای ساخت باس‌ها و موجودات سفارشی با مهارت و آیتم؛ نسخه رایگان و امکانات پریمیوم دارد.',shopgui:'برای فروشگاه گرافیکی خرید و فروش آیتم؛ محصول پولی سازنده است.',chestshop:'برای ساخت فروشگاه بازیکنان با صندوق و تابلو؛ پیش‌نیازهای اقتصادی نسخه را بررسی کن.',tab:'برای شخصی‌سازی لیست TAB، نام‌ها و نمایش اطلاعات بازیکنان.',aibuilder:'ابزار ساخت‌وساز هوشمند اختصاصی فروشگاه؛ نسخه ثبت‌شده 1.0.4 با API 1.20 است. سازگاری دقیق نیازمند تست است.','roleplay-pack':'پکیج موبایل RPPhone، تاکسی GolabiTaxi و آگهی GolabiDivar؛ تاکسی به Vault و دیوار به RPPhone وابسته است. سازگاری کامل باید تست شود.',"discordsrv":"برای اتصال گفت‌وگوی ماینکرفت به Discord، ارسال رویدادها و همگام‌سازی نقش‌ها؛ توکن بات باید محرمانه بماند.", "decentholograms":"برای نمایش متن و آیتم شناور در لابی، راهنماها و نقاط مهم سرور.", "gsit":"برای نشستن روی بلوک‌ها، درازکشیدن و خزیدن بازیکنان.", "spark":"برای تحلیل عملکرد سرور و بررسی TPS، CPU و زمان پردازش تیک‌ها؛ در Paper 1.21+ از قبل موجود است.", "betterrtp":"برای انتقال تصادفی بازیکنان به نقاط امن جهان با محدوده و تنظیمات قابل کنترل."};
const aiAliases={luckperms:['لاک پرمز','لاک پرمس','لاکی پرمز','luck perms'],essentialsx:['essentials','اسنشیال','اسنشال'],worldedit:['ورلد ادیت','world edit'],worldguard:['ورلد گارد','world guard'],coreprotect:['کور پروتکت','core protect'],vault:['والت','ولت'],viaversion:['ویا ورژن','via version'],geyser:['گیزر','گایزر'],placeholderapi:['placeholder','پلیس هولدر'],mythicmobs:['mythic mobs','میتیک'],shopgui:['shopgui','شاپ جی یو آی'],chestshop:['chest shop','چست شاپ'],tab:['تب','tab'],aibuilder:['ai builder','ای آی بیلدر'], 'roleplay-pack':['rpphone','golabitaxi','golabidivar','رول پلی','رولپلی','رول پلی','تاکسی','موبایل','دیوار'],discordsrv:['discord srv','دیسکورد اس آر وی','اتصال دیسکورد','دیسکورد'],decentholograms:['decent holograms','هولوگرام','هولوگرام شناور'],gsit:['جی سیت','نشستن','دراز کشیدن','خزیدن'],spark:['اسپارک','پروفایلر','لگ سرور','بررسی لگ'],betterrtp:['better rtp','بترب تی پی','تلپورت تصادفی','آر تی پی']};
const aiKnowledge={"luckperms":["فایل مناسب پلتفرم را نصب کن؛ با /lp editor ویرایشگر مجوزها را باز کن.","/lp creategroup vip ؛ /lp user NAME parent add vip","اگر مجوز اعمال نمی‌شود، گروه و context را در ویرایشگر بررسی کن.","نسخه مخصوص Paper یا پراکسی را انتخاب کن."],"essentialsx":["فایل EssentialsX را نصب کن؛ برای spawn یا chat ماژول سازگار لازم است. config.yml را پس از اجرای اولیه تنظیم کن.","/sethome ، /home ، /setwarp ، /warp","اگر دستور کار نمی‌کند مجوز LuckPerms و تداخل نام دستور را بررسی کن.","برای اقتصاد مشترک ممکن است Vault لازم باشد."],"worldedit":["نسخه متناسب با سرور را نصب کن و مجوزها را محدود کن.","//wand ، //set stone ، //undo","اگر انتخاب ناحیه کار نمی‌کند مجوز و سازگاری نسخه را بررسی کن؛ عملیات بزرگ ممکن است لگ ایجاد کند.","نسخه Bukkit/Paper با نسخه مود متفاوت است."],"worldguard":["ابتدا WorldEdit سازگار را نصب کن؛ ناحیه را انتخاب و تعریف کن.","/rg define NAME ، /rg flag NAME pvp deny","اگر محافظت اعمال نمی‌شود اولویت مناطق، پرچم‌ها و مجوز bypass را بررسی کن.","WorldEdit سازگار لازم است."],"coreprotect":["پس از نصب، تنظیمات ذخیره‌سازی و فضای دیسک را بررسی کن.","/co inspect ، /co lookup","برای خطای پایگاه داده لاگ و تنظیمات اتصال را بررسی کن. قبل از rollback بکاپ بگیر.","سازگاری نسخه و شرایط انتشار را در منبع رسمی بررسی کن."],"vault":["Vault را همراه پلاگین اقتصاد یا مجوز سازگار نصب کن.","Vault معمولاً رابط API است و دستور مدیریت پول مستقل ندارد.","اگر economy provider پیدا نمی‌شود، پلاگین اقتصاد سازگار و ترتیب بارگذاری را بررسی کن.","وجود Vault به تنهایی اقتصاد ایجاد نمی‌کند."],"viaversion":["نسخه مناسب سرور یا پراکسی را نصب کن؛ برای کلاینت قدیمی‌تر ViaBackwards را بررسی کن.","/viaversion dump (برای عیب‌یابی در نسخه‌های پشتیبانی‌شده)","اگر اتصال رد می‌شود نسخه کلاینت، سرور و پراکسی و لاگ را بررسی کن.","پشتیبانی پروتکل‌ها به نسخه انتشار بستگی دارد."],"geyser":["نسخه مناسب Paper یا پراکسی را نصب کن و تنظیمات Bedrock و پورت UDP را بررسی کن.","/geyser help","اگر Bedrock وصل نمی‌شود پورت UDP، فایروال و نوع احراز هویت را بررسی کن.","Floodgate برای برخی سناریوهای ورود بدون حساب Java لازم است."],"placeholderapi":["پلاگین را نصب و expansion مورد نیاز را از eCloud دریافت کن.","/papi ecloud download PLAYER ؛ /papi reload ؛ /papi parse me %player_name%","اگر متغیر خام نمایش داده می‌شود expansion و پشتیبانی پلاگین مقصد را بررسی کن.","پلاگین مقصد باید از PlaceholderAPI پشتیبانی کند."],"mythicmobs":["پس از نصب، فایل‌های تعریف mobs و skills را مطابق مستندات نسخه تنظیم کن.","/mm mobs list ؛ /mm reload (بسته به نسخه و مجوز)","اگر mob ظاهر نمی‌شود خطای YAML، نام داخلی و لاگ بارگذاری را بررسی کن.","امکانات نسخه رایگان و پولی متفاوت‌اند."],"shopgui":["نسخه خریداری‌شده را از سازنده بگیر و پیش‌نیازهای اقتصاد را طبق مستندات نصب کن.","/shop (در تنظیمات معمول)","اگر منو یا قیمت‌ها مشکل دارند فایل تنظیمات، مجوز و economy provider را بررسی کن.","پولی است؛ فایل غیرمجاز ارائه نمی‌شود."],"chestshop":["نسخه سازگار و سیستم اقتصاد مورد نیاز را نصب کن؛ قالب تابلو را طبق مستندات همان نسخه بساز.","قالب تابلو و دستورات به نسخه وابسته‌اند؛ مستندات را بررسی کن.","اگر معامله انجام نمی‌شود مجوز، موجودی صندوق و اتصال اقتصاد را بررسی کن.","پیش‌نیازهای نسخه انتشار را بررسی کن."],"tab":["نسخه مناسب پلتفرم را نصب کن؛ تنظیمات گروه‌ها و نمایش نام را در فایل‌های تولیدشده تغییر بده.","/tab reload (در نسخه‌های پشتیبانی‌شده)","اگر نام یا رنک نمایش داده نمی‌شود تنظیمات گروه، placeholder و تداخل scoreboard را بررسی کن.","نسخه پلتفرم و سازگاری افزونه‌ها را بررسی کن."],"aibuilder":["فایل اختصاصی پس از فعال شدن خرید ارائه می‌شود؛ ابتدا روی سرور آزمایشی سازگار با API 1.20 بررسی کن.","دستورات دقیق هنوز از مستندات سازنده تأیید نشده‌اند.","لاگ کنسول و نسخه Java و سرور را بررسی کن؛ خطای دقیق را برای پشتیبانی نگه دار.","API 1.20 به معنی تضمین سازگاری همه نسخه‌های 1.20 نیست."],"roleplay-pack":["RPPhone را قبل از GolabiDivar و Vault را برای GolabiTaxi نصب کن؛ ابتدا در سرور آزمایشی تست کن.","دستورات دقیق هر سه پلاگین هنوز تأیید نشده‌اند.","اگر پلاگین فعال نمی‌شود لاگ و وابستگی‌های RPPhone و Vault را بررسی کن.","RPPhone دارای API 1.21 است؛ سازگاری کل پکیج هنوز تست نشده."],"discordsrv":["فایل مناسب Paper یا Spigot را نصب کن؛ برای اتصال، یک Bot در Discord Developer Portal بساز و تنظیمات را طبق راهنمای رسمی انجام بده. توکن بات را در اختیار دیگران قرار نده.","/discordsrv reload ؛ /discord linked","مجوزهای بات، شناسه کانال و دسترسی ارسال پیام را بررسی کن؛ توکن را در چت یا کد عمومی قرار نده.","به سرور Discord و تنظیمات امن Bot نیاز دارد."],"decentholograms":["فایل JAR سازگار را در پوشه plugins قرار بده و سرور را راه‌اندازی مجدد کن؛ برای ساخت هولوگرام از راهنمای رسمی نسخه استفاده کن.","/dh help ؛ /dh reload","اگر هولوگرام دیده نمی‌شود، نسخه سرور، مجوزها و خطاهای کنسول را بررسی کن.","با Paper و Spigot و نسخه‌های متعدد ماینکرفت منتشر شده؛ نسخه دقیق را از صفحه انتشار بررسی کن."],"gsit":["فایل سازگار را در پوشه plugins قرار بده و سرور را دوباره راه‌اندازی کن.","/sit ؛ /lay ؛ /crawl ؛ /spin","اگر دستور اجرا نمی‌شود، مجوزهای GSit و نسخه سرور را بررسی کن.","از Bukkit، Spigot، Paper، Purpur و Folia پشتیبانی اعلام شده؛ برخی قابلیت‌ها به نسخه ماینکرفت وابسته‌اند."],"spark":["اگر Paper 1.21 یا جدیدتر داری، spark معمولاً از قبل همراه Paper است؛ در غیر این صورت فایل Bukkit مناسب را از صفحه رسمی بگیر و نصب کن.","/spark","برای بررسی افت TPS، پروفایل بگیر و نتیجه را با مستندات رسمی تفسیر کن؛ قبل از تغییر تنظیمات بکاپ داشته باش.","برای Paper 1.21+ معمولاً نیاز به نصب جداگانه نیست؛ نسخه‌های دیگر را در صفحه دانلود بررسی کن."],"betterrtp":["نسخه مناسب سرور را از صفحه رسمی بگیر، در پوشه plugins قرار بده و پس از خاموش‌کردن سرور نصب کن.","/rtp","اگر انتقال انجام نمی‌شود، محدوده جهان، نقاط امن، محدودیت‌ها و اتصال با پلاگین‌های محافظت منطقه را بررسی کن.","نسخه و سازگاری Paper/Spigot/Folia را در صفحه سازنده بررسی کن."]};let aiLast=[];function aiAnswer(raw){const q=raw.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[‌-]/g,' ').trim();const has=t=>q.includes(t);let found=data.filter(p=>[p.name.toLowerCase(),...(aiAliases[p.id]||[])].some(a=>a==='tab'||a==='تب'?q.split(/[^a-zآ-ی]+/).includes(a):has(a)));const install=['نصب','install','راه اندازی','تنظیم','config'].some(has);const commands=['دستور','کامند','command'].some(has),errors=['خطا','ارور','error','کار نمی','مشکل','رفع'].some(has),deps=['پیش نیاز','وابستگی','dependency','نیاز داره'].some(has),pricing=['قیمت','پولی','رایگان','price'].some(has);if(!found.length&&aiLast.length&&(install||commands||errors||deps||pricing||has('دانلود')||has('نسخه')))found=aiLast;const version=/1\.\d+(?:\.\d+)?/.test(q);if(found.length){aiLast=found;let msg=found.map(p=>p.name+': '+aiInfo[p.id]+(p.paid?' قیمت: '+fa(p.price)+' تومان؛ پرداخت هنوز فعال نیست.':'')).join('\n\n');for(const p of found){const k=aiKnowledge[p.id];if(!k)continue;const parts=[];if(install)parts.push('نصب و تنظیم: '+k[0]);if(commands)parts.push('دستورات: '+k[1]);if(errors)parts.push('رفع مشکل: '+k[2]);if(deps||version)parts.push('سازگاری و پیش‌نیاز: '+k[3]);if(pricing&&!p.paid)parts.push(p.id==='shopgui'?'محصول پولی سازنده؛ قیمت در سایت رسمی.':p.id==='mythicmobs'||p.id==='coreprotect'?'شرایط نسخه رایگان یا پولی را در منبع انتشار بررسی کن.':'نسخه رایگان از منبع رسمی قابل دریافت است؛ شرایط انتشار را بررسی کن.');if(parts.length)msg+='\n\n'+p.name+'\n'+parts.join('\n')}if(install)msg+='\n\nبرای پلاگین Bukkit/Paper سازگار: سرور را خاموش کن، JAR را در plugins قرار بده، پیش‌نیازها را نصب کن و سرور را روشن کن. برای پراکسی یا پلتفرم دیگر مستندات سازنده را ببین.';if(version)msg+='\nسازگاری این نسخه را نمی‌توانم بدون بررسی فایل انتشار تضمین کنم؛ صفحه دانلود را بررسی کن.';return aiMessage(msg,false,found)}let ids=[];if(['امنیت','تخریب','محافظت','گریفر'].some(has))ids=['worldguard','coreprotect'];else if(['اقتصاد','فروشگاه','پول','shop'].some(has))ids=['vault','chestshop','shopgui'];else if(['رنک','دسترسی','مدیریت','سروایول','survival'].some(has))ids=['luckperms','essentialsx','coreprotect'];else if(['ساخت','بیلد','building'].some(has))ids=['worldedit','aibuilder'];else if(['بدراک','bedrock','کراس پلی'].some(has))ids=['geyser'];if(ids.length){aiLast=data.filter(p=>ids.includes(p.id));return aiMessage('این گزینه‌ها را بررسی کن:\n'+ids.map(id=>data.find(p=>p.id===id).name+': '+aiInfo[id]).join('\n'),false,data.filter(p=>ids.includes(p.id)))}if(install)return aiMessage('برای Paper/Spigot: فایل JAR سازگار و پیش‌نیازها را دریافت کن، سرور را خاموش کن، فایل را در پوشه plugins بگذار و سرور را روشن کن. نام پلاگین را بگو تا دقیق‌تر راهنمایی کنم.');if(['دانلود','download','رایگان'].some(has))return aiMessage('نام پلاگین را بگو تا لینک رسمی یا انتخاب نسخه را نمایش بدهم. فایل‌های پولی فروشگاه هنوز قابل خرید نیستند.');if(['سلام','درود'].some(has))return aiMessage('سلام! درباره کاربرد، نصب یا دانلود پلاگین‌های CraftPlug بپرس.');aiMessage('برای این سؤال پاسخ آماده ندارم. نام پلاگین، نوع سرور یا کاربرد موردنظرت را بنویس. من دستیار آفلاین هستم و اطلاعات زنده نسخه‌ها را ندارم.')}
for(const p of additions){
 aiKnowledge[p.id]=p.guide;
 aiInfo[p.id]=p.usage;
 aiAliases[p.id]=[p.tags[0],p.id];
}
let favorites=new Set();try{const f=JSON.parse(localStorage.getItem('craftplug-favorites-v2')||'[]');if(Array.isArray(f))favorites=new Set(f.filter(id=>data.some(p=>p.id===id)))}catch(e){}
function notify2(msg){$('toast2').textContent=msg;$('toast2').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast2').hidden=true,2400)}
function showDetail(id){const p=data.find(x=>x.id===id);if(!p)return;const k=aiKnowledge[id]||[];
$('detailHelp').previousElementSibling.textContent=p.cat==='packs'?'مسیر پوشه و رفع مشکل':'دستورات و رفع مشکل';
$('detailTitle').textContent=p.name;$('detailCover').innerHTML=coverArt[id]||('<div class="new-plugin-glyph">'+esc(p.glyph)+'</div>');$('detailDesc').textContent=p.desc;$('detailInstall').textContent=[k[0],k[3]].filter(Boolean).join('\n');$('detailHelp').textContent=[k[1],k[2]].filter(Boolean).join('\n');const a=$('detailActions');a.replaceChildren();if(p.paid){const b=document.createElement('button');b.className='btn primary';b.textContent='افزودن به سبد • '+fa(p.price)+' تومان';b.onclick=()=>{cart[id]=1;drawCart();$('detailDialog').close();openCart()};a.append(b)}else{if(downloadProjects[id]){const b=document.createElement('button');b.className='btn primary';b.textContent='انتخاب نسخه و دانلود';b.onclick=()=>{$('detailDialog').close();openDownload(id)};a.append(b)}if(p.url){const l=document.createElement('a');l.className='btn outline';l.href=p.url;l.target='_blank';l.rel='noopener noreferrer';l.textContent='منبع رسمی ↗';a.append(l)}}remember(id);productLink(p);showGuide(p);$('detailDialog').showModal();$('detailDialog').scrollTop=0}
$('detailClose').onclick=()=>$('detailDialog').close();
$('favTop').onclick=openFavorites;$('mobileFav').onclick=openFavorites;$('mobileCart').onclick=openCart;$('mobileAccount').onclick=()=>$('accountOpen').click();
const downloadMirrors={luckperms:[['Modrinth','https://modrinth.com/plugin/luckperms/versions']],essentialsx:[['GitHub Releases','https://github.com/EssentialsX/Essentials/releases'],['Modrinth','https://modrinth.com/plugin/essentialsx/versions']],worldedit:[['Bukkit','https://dev.bukkit.org/projects/worldedit/files']],worldguard:[['Bukkit','https://dev.bukkit.org/projects/worldguard/files']],coreprotect:[['سایت سازنده','https://coreprotect.net/latest'],['CurseForge','https://www.curseforge.com/minecraft/bukkit-plugins/coreprotect']],vault:[['Spigot','https://www.spigotmc.org/resources/vault.34315/']],viaversion:[['Modrinth','https://modrinth.com/plugin/viaversion/versions']],geyser:[['Modrinth','https://modrinth.com/plugin/geyser/versions'],['Geyser-Spigot JAR (آخرین بیلد)','https://download.geysermc.org/v2/projects/geyser/versions/latest/builds/latest/downloads/spigot']],placeholderapi:[['Spigot','https://www.spigotmc.org/resources/placeholderapi.6245/']],tab:[['Modrinth','https://modrinth.com/plugin/tab-was-taken/versions']],discordsrv:[["Modrinth","https://modrinth.com/plugin/discordsrv/versions"],["GitHub Releases","https://github.com/DiscordSRV/DiscordSRV/releases"]],decentholograms:[["Modrinth","https://modrinth.com/plugin/decentholograms/versions"],["SpigotMC","https://www.spigotmc.org/resources/decent-holograms.96927/"],["GitHub","https://github.com/DecentSoftware-eu/DecentHolograms"]],gsit:[["Modrinth","https://modrinth.com/plugin/GSit/versions"]],spark:[["صفحه دانلود رسمی","https://spark.lucko.me/download"],["راهنمای نصب","https://spark.lucko.me/docs/Installation"]],betterrtp:[["SpigotMC","https://www.spigotmc.org/resources/betterrtp-random-wild-teleport.36081/"],["GitHub","https://github.com/RonanPlugins/BetterRTP"]]};
const priorDownload=openDownload;openDownload=function(id,preference){const p=data.find(x=>x.id===id);if(!p||p.paid||!p.url)return;remember(id);const alt=$('downloadAlternatives');alt.replaceChildren();for(const [name,url] of downloadMirrors[id]||[]){const a=document.createElement('a');a.className='btn outline';a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=name+' ↗';alt.append(a)}if(downloadProjects[id])return priorDownload(id,preference);++requestSerial;$('downloadTitle').textContent=p.name;$('downloadStatus').textContent=p.id==='shopgui'?'این پلاگین پولی است؛ از صفحه سازنده تهیه کنید.':'نسخه مناسب سرور را از یکی از منابع انتشار انتخاب کنید.';$('downloadOptions').hidden=true;$('officialDownload').href=p.url;if(!dialog.open)dialog.showModal()};
function cpReadLocal(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch(e){return fallback}}
function cpWriteLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(e){return false}}
document.getElementById('cpDashboard').onclick=()=>location.assign('dashboard.html');
function openStoreAccount(){
 if(accountToken&&pageName!=='dashboard'&&!$('helpDesk').open)location.assign('dashboard.html');
 else if(!$('helpDesk').open)showAccountDialog();
}
$('accountOpen').onclick=event=>event?.isTrusted?openStoreAccount():showAccountDialog();
$('mobileAccount').onclick=openStoreAccount;
let railCollapsed=false;
try{railCollapsed=sessionStorage.getItem('rail-closed')==='yes'}catch{}
function saveRail(value){
 railCollapsed=value;
 try{sessionStorage.setItem('rail-closed',value?'yes':'no')}catch{}
}
const homeMenu=$('cpHomeMenu'),rail=$('siteRail'),wideRail=matchMedia('(min-width:1001px)');
function syncRail(){
 document.body.classList.toggle('rail-visible',rail.open);
 homeMenu.setAttribute('aria-expanded',String(rail.open));
}
function closeRail(){
 rail.close();
 syncRail();
}
function setRailMode(){
 if(rail.open)rail.close();
 if(wideRail.matches&&!railCollapsed)rail.setAttribute('open','');
 syncRail();
}
wideRail.addEventListener('change',setRailMode);
setRailMode();
homeMenu.onclick=()=>{
 if(wideRail.matches)saveRail(false);
 if(wideRail.matches)rail.setAttribute('open','');
 else rail.showModal();
 syncRail();
 rail.querySelector('.rail-close').focus({preventScroll:true});
};
rail.querySelector('.rail-close').onclick=()=>{if(wideRail.matches)saveRail(true);closeRail();homeMenu.focus({preventScroll:true})};
rail.addEventListener('close',syncRail);
rail.addEventListener('click',event=>{
 if(wideRail.matches)return;
 if(event.target.closest('a,.rail-actions button,#recentOpen')||event.clientX<rail.getBoundingClientRect().left)closeRail();
},true);
let toastTimer;
function openFavorites(){location.assign('library.html?view=favorites')}
$('recentOpen').onclick=()=>location.assign('library.html?view=recent');
const activePage=['aibuilder','roleplay-pack'].includes(pageName)?'premium':pageName;
for(const a of $('navlinks').children){
 if(a.getAttribute('href')===activePage+'.html')a.setAttribute('aria-current','page');
}
if(params.get('view')==='favorites')$('favTop').setAttribute('aria-current','page');
if(params.get('view')==='recent')$('recentOpen').setAttribute('aria-pressed','true');
if($('cats'))$('cats').onclick=e=>{
 const b=e.target.closest('[data-cat]');
 if(b)location.assign('plugins.html?category='+encodeURIComponent(b.dataset.cat));
};
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
  e.preventDefault();
  if($('search'))$('search').focus();
  else location.assign('library.html?focus=1');
 }
});
try{
 rail.querySelector('details').open=sessionStorage.getItem('rail-more')==='yes';
 rail.scrollTop=Number(sessionStorage.getItem('rail-position'))||0;
}catch{}
window.addEventListener('pagehide',()=>{
 try{
  sessionStorage.setItem('rail-position',String(rail.scrollTop));
  sessionStorage.setItem('rail-more',rail.querySelector('details').open?'yes':'no');
 }catch{}
});
const linkedItem=new URL(location.href).searchParams.get('item');
if(linkedItem&&data.some(p=>p.id===linkedItem)){

 $('detailDialog').addEventListener('close',()=>{
  const clean=new URL(location.href);
  clean.searchParams.delete('item');
  history.replaceState(history.state,'',clean);
 },{once:true});
}
const cartEntryUrl=new URL(location.href);
if(cartEntryUrl.searchParams.get('add')===plusCartItem.id){
 cart[plusCartItem.id]=1;
 cartEntryUrl.searchParams.delete('add');
 history.replaceState(null,'',cartEntryUrl);
 drawCart();
}
if(location.hash==='#club-cart')openCart();
window.addEventListener('hashchange',()=>{if(location.hash==='#club-cart')openCart()});
window.addEventListener('pageshow',event=>{if(event.persisted){try{cart=JSON.parse(localStorage.getItem('craftplug-cart')||'{}')}catch{}drawCart()}});
(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting);
    visible.forEach(({target}, index) => {
      observer.unobserve(target);
      if (reducedMotion.matches || target.contains(document.activeElement)) return;
      target.style.setProperty('--cp-motion-delay', Math.min(3, index) * 55 + 'ms');
      target.classList.add('cp-motion-in');
      target.addEventListener('animationend', () => {
        target.classList.remove('cp-motion-in');
        target.style.removeProperty('--cp-motion-delay');
      }, {once: true});
    });
  }, {threshold: 0.12});

  const targets = '.cp-markethero,.cp-command,.cp-tool,.featuretile,.cp-plan,.club-card,.cp-studiobox,.catalogmeta';
  document.querySelectorAll(targets).forEach(target => {
    if (target.getBoundingClientRect().top >= window.innerHeight) observer.observe(target);
  });
})();
