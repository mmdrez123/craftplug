(()=>{'use strict';
const API='https://super-mouse-3628.sonic222390.workers.dev/api/';
const SESSION='cp-session-v1',el=id=>document.getElementById(id),copy=o=>JSON.parse(JSON.stringify(o));
const labels={home:'معرفی اصلی سایت',trust:'ویژگی‌ها و مزیت‌ها',craftAI:'سرورساز هوشمند',cpVideos:'ویدیوها'};
let token=null,state=null,revision=0,dirty=false,busy=false,editing=null,tab='home';
const setStatus=(s,error=false)=>{el('status').textContent=s;el('status').dataset.error=String(error)};
const loginStatus=(s,error=false)=>{el('loginStatus').textContent=s;el('loginStatus').dataset.error=String(error)};
async function request(path,body,auth=true){
 const headers={Accept:'application/json'};if(body!==undefined)headers['Content-Type']='application/json';
 if(auth&&token)headers.Authorization='Bearer '+token;
 const r=await fetch(API+path,{method:body===undefined?'GET':'POST',headers,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(20000),credentials:'omit'});
 let payload;try{payload=await r.json()}catch{payload={}}
 if(!r.ok)throw Object.assign(new Error(payload.error||'request_failed'),{status:r.status});
 return payload;
}
function savedToken(){for(const s of ['localStorage','sessionStorage'])try{const v=window[s].getItem(SESSION);if(/^[a-f0-9]{64}$/.test(v||''))return v}catch{}return null}
function clearSaved(t){for(const s of ['localStorage','sessionStorage'])try{if(window[s].getItem(SESSION)===t)window[s].removeItem(SESSION)}catch{}}
function button(label,fn,classes='small subtle'){const b=document.createElement('button');b.type='button';b.textContent=label;b.className=classes;b.onclick=fn;return b}
function markDirty(){dirty=true;updateButtons();setStatus('تغییرات ذخیره نشده‌اند. برای نمایش عمومی، انتشار تغییرات را بزن.')}
function updateButtons(){el('publish').disabled=!state||busy||!dirty||editing!==null;el('reload').disabled=busy;el('logout').disabled=busy;el('sections').inert=busy}
function switchTab(name){tab=name;document.querySelectorAll('.tab').forEach(x=>x.hidden=x.id!=='tab-'+name);document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('selected',x.dataset.tab===name))}
function render(){
 for(const id of ['homeTitle','homeSubtitle','guideTitle','guideSubtitle'])el(id).value=state[id]||'';
 renderLayout();renderArticles();switchTab(tab);updateButtons();
}
function renderLayout(){
 const box=el('layoutRows');box.replaceChildren();
 state.homeOrder.forEach((id,i)=>{
  const row=document.createElement('div');row.className='item';
  const label=document.createElement('strong');label.textContent=labels[id]||id;row.append(label);
  const move=direction=>{const idx=state.homeOrder.indexOf(id),to=idx+direction;if(to<0||to>=state.homeOrder.length)return;[state.homeOrder[idx],state.homeOrder[to]]=[state.homeOrder[to],state.homeOrder[idx]];renderLayout();markDirty()};
  const up=button('↑ بالا',()=>move(-1)),down=button('↓ پایین',()=>move(1));up.disabled=i===0;down.disabled=i===state.homeOrder.length-1;row.append(up,down);
  if(id!=='home'){const check=document.createElement('label');check.className='check';const input=document.createElement('input');input.type='checkbox';input.checked=!state.hiddenSections.includes(id);input.onchange=()=>{state.hiddenSections=state.hiddenSections.filter(x=>x!==id);if(!input.checked)state.hiddenSections.push(id);markDirty()};check.append(input,document.createTextNode('نمایش'));row.append(check)}
  box.append(row);
 });
}
function renderArticles(){
 const box=el('articleRows');box.replaceChildren();
 if(!state.articles.length){const p=document.createElement('p');p.textContent='هنوز مقاله‌ای ثبت نشده است.';box.append(p)}
 for(const [i,a] of state.articles.entries()){
 const row=document.createElement('div');row.className='item';const title=document.createElement('strong');title.textContent=a.title;const status=document.createElement('span');status.className='article-status';status.textContent=a.published?'آماده انتشار':'پیش‌نویس';
 const move=direction=>{if(editing!==null)return;const j=state.articles.findIndex(x=>x.id===a.id),to=j+direction;if(to<0||to>=state.articles.length)return;[state.articles[j],state.articles[to]]=[state.articles[to],state.articles[j]];renderArticles();markDirty()};
 const up=button('↑',()=>move(-1)),down=button('↓',()=>move(1));up.disabled=i===0;down.disabled=i===state.articles.length-1;
 row.append(title,status,up,down,button('ویرایش',()=>openArticle(a.id)),button('حذف',()=>{if(editing!==null){setStatus('ابتدا ویرایش جاری را ببند.',true);return}if(!confirm('این مقاله از محتوای پنل حذف شود؟ پس از انتشار، حذف عمومی می‌شود.'))return;state.articles=state.articles.filter(x=>x.id!==a.id);renderArticles();markDirty()},'small danger'));
 box.append(row);
 }
}
function openArticle(id){
 if(editing!==null){setStatus('ابتدا ویرایش جاری را ثبت یا لغو کن.',true);return}
 const a=id?state.articles.find(x=>x.id===id):null;if(!a&&state.articles.length>=30){setStatus('حداکثر ۳۰ مقاله قابل ذخیره است.',true);return}
 editing=id||crypto.randomUUID();el('articleTitle').value=a?.title||'';el('articleBody').value=a?.body||'';el('articlePublished').checked=a?.published||false;el('articleEditor').hidden=false;el('articleTitle').focus();updateButtons();
}
function closeArticle(){editing=null;el('articleEditor').hidden=true;updateButtons()}
async function loadContent(confirmDirty=true){
 if(busy)return;if(confirmDirty&&(dirty||editing!==null)&&!confirm('تغییرات منتشرنشده کنار گذاشته شود؟'))return;
 busy=true;updateButtons();setStatus('در حال دریافت محتوا…');
 try{const r=await request('admin/content');if(!Number.isSafeInteger(r.revision)||!r.content||!Array.isArray(r.content.articles))throw Error('invalid_response');state=copy(r.content);revision=r.revision;dirty=false;closeArticle();el('sections').hidden=false;render();setStatus('اتصال به سامانه محتوا برقرار است. نسخه '+revision.toLocaleString('fa-IR'))}
 catch(e){setStatus(e.status===404?'پنل آماده است؛ برای فعال شدن انتشار، Worker باید به نسخه جدید مخزن به‌روزرسانی شود.':e.status===403||e.status===401?'دسترسی مدیر تأیید نشد. دوباره وارد شو.':'دریافت محتوا ممکن نشد. دوباره تلاش کن.',true)}
 finally{busy=false;updateButtons()}
}
async function enter(t){token=t;const {user}=await request('auth/me');if(user?.role!=='admin'){token=null;throw Object.assign(Error('forbidden'),{status:403})}
 el('identity').textContent='مدیر: '+user.username;el('login').hidden=true;el('workspace').hidden=false;await loadContent(false)}
el('loginForm').onsubmit=async ev=>{ev.preventDefault();const btn=ev.target.querySelector('button');btn.disabled=true;loginStatus('در حال بررسی حساب…');
 try{const r=await request('auth/login',{email:el('email').value.trim().toLowerCase(),password:el('password').value},false);if(!r.token||r.user?.role!=='admin'){if(r.token){token=r.token;await request('auth/logout',{}).catch(()=>{});token=null}throw Object.assign(Error('forbidden'),{status:403})}await enter(r.token)}
 catch(e){token=null;loginStatus(e.status===403?'این حساب مدیر نیست.':e.status===401?'ایمیل یا رمز عبور اشتباه است.':e.status===429?'تلاش‌های زیاد؛ یک دقیقه بعد دوباره امتحان کن.':'ورود انجام نشد. اتصال را بررسی کن.',true)}
 finally{el('password').value='';btn.disabled=false}
};
el('logout').onclick=async()=>{if((dirty||editing!==null)&&!confirm('تغییرات منتشرنشده از بین می‌رود. خارج شوی؟'))return;
 try{await request('auth/logout',{});clearSaved(token)}catch{setStatus('خروج از سرور ناموفق بود. دوباره تلاش کن.',true);return}
 token=null;state=null;dirty=false;editing=null;el('workspace').hidden=true;el('sections').hidden=true;el('login').hidden=false;loginStatus('از پنل خارج شدی.');updateButtons()
};
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
for(const id of ['homeTitle','homeSubtitle','guideTitle','guideSubtitle'])el(id).oninput=()=>{if(state){state[id]=el(id).value;markDirty()}};
el('addArticle').onclick=()=>openArticle(null);
el('cancelArticle').onclick=()=>{if(confirm('ویرایش جاری لغو شود؟'))closeArticle()};
el('saveArticle').onclick=()=>{if(!state||editing===null)return;const title=el('articleTitle').value.trim(),body=el('articleBody').value.trim();if(!title||!body){setStatus('عنوان و متن مقاله را کامل کن.',true);return}const a={id:editing,title,body,published:el('articlePublished').checked};const idx=state.articles.findIndex(x=>x.id===editing);if(idx<0)state.articles.push(a);else state.articles[idx]=a;closeArticle();renderArticles();markDirty()};
el('publish').onclick=async()=>{if(!dirty||busy||editing!==null||!state)return;if(!confirm('تغییرات در سایت برای همه بازدیدکنندگان منتشر شود؟'))return;
 busy=true;updateButtons();setStatus('در حال انتشار…');
 try{const r=await request('admin/content',{revision,content:state});revision=r.revision;dirty=false;setStatus('با موفقیت منتشر شد. نسخه '+revision.toLocaleString('fa-IR'))}
 catch(e){setStatus(e.status===409?'نسخه سایت تغییر کرده است. قبل از انتشار دوباره، از پیش‌نویس پشتیبان بگیر و بازخوانی کن.':e.status===403||e.status===401?'نشست یا دسترسی مدیر معتبر نیست.':'انتشار ناموفق بود. پیش‌نویس هنوز در پنل است.',true)}
 finally{busy=false;updateButtons()}
};
el('reload').onclick=()=>loadContent();
el('download').onclick=()=>{if(!state)return;const url=URL.createObjectURL(new Blob([JSON.stringify({revision,content:state},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='craftplug-content-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)};
window.addEventListener('beforeunload',event=>{if(dirty||editing!==null){event.preventDefault();event.returnValue=''}});
const active=savedToken();if(active){loginStatus('بررسی نشست موجود…');enter(active).catch(e=>{token=null;loginStatus(e.status===403?'حساب فعلی مدیر نیست؛ با حساب مدیر وارد شو.':'ورود مجدد لازم است.',true)})}
})();