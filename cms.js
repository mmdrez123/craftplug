(()=>{'use strict';
const API='https://super-mouse-3628.sonic222390.workers.dev/api/content';
const page=document.body.dataset.page;
const nav=document.getElementById('navlinks');
function addArticlesLink(){if(nav&&!document.getElementById('cpArticlesNav')){const a=document.createElement('a');a.id='cpArticlesNav';a.href='articles.html';a.textContent='✎ مقاله‌ها';nav.append(a)}}
function refreshAdminLink(){
 if(!nav)return;let isAdmin=false;try{isAdmin=typeof currentUser==='function'&&currentUser()?.role==='admin'}catch{}
 const current=document.getElementById('cpAdminNav');if(isAdmin&&!current){const a=document.createElement('a');a.id='cpAdminNav';a.href='admin.html';a.textContent='⚙ پنل مدیریت';nav.append(a)}else if(!isAdmin&&current)current.remove();
}
refreshAdminLink();for(const evt of ['cpSigned','cpSessionChecked','storage','focus'])window.addEventListener(evt,refreshAdminLink);
document.getElementById('accountLogout')?.addEventListener('click',()=>setTimeout(refreshAdminLink,1200));
function setText(selector,value){const node=document.querySelector(selector);if(node&&typeof value==='string'&&value.trim())node.textContent=value}
function apply(content){
 if(!content||typeof content!=='object')return;
 if(page==='index'){
  setText('#home h1',content.homeTitle);setText('#home .heroinside > div:first-child > p',content.homeSubtitle);
  const main=document.querySelector('main'),map={home:document.getElementById('home'),trust:document.querySelector('main > .trust'),craftAI:document.getElementById('craftAI'),cpVideos:document.getElementById('cpVideos')};
  if(main&&Array.isArray(content.homeOrder)&&content.homeOrder.join(',')!=='home,trust,craftAI,cpVideos'&&Object.keys(map).length===content.homeOrder.length&&new Set(content.homeOrder).size===4&&content.homeOrder.every(id=>Object.hasOwn(map,id)&&map[id]?.parentNode===main)){for(const id of content.homeOrder)main.append(map[id])}
  const hidden=Array.isArray(content.hiddenSections)?content.hiddenSections:[];
  for(const id of ['trust','craftAI','cpVideos'])if(map[id]&&hidden.includes(id)){map[id].hidden=true;map[id].style.display='none'}
 }
 if(page==='guide'){setText('#how h2',content.guideTitle);setText('#how .head > p',content.guideSubtitle)}
 if(page==='articles'){
  const box=document.getElementById('cpArticleList');if(!box)return;box.replaceChildren();
  const published=Array.isArray(content.articles)?content.articles.filter(a=>a&&a.published===true&&typeof a.title==='string'&&typeof a.body==='string'):[];
  if(!published.length){const p=document.createElement('p');p.className='note';p.textContent='هنوز مقاله‌ای منتشر نشده است.';box.append(p)}
  for(const a of published){const article=document.createElement('article');article.className='cp-article';article.id='article-'+a.id;const h=document.createElement('h2');h.textContent=a.title;const b=document.createElement('p');b.textContent=a.body;article.append(h,b);box.append(article)}
 }
}
fetch(API,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(8000)}).then(r=>{if(!r.ok)throw Error('offline');return r.json()}).then(r=>{if(r.content){addArticlesLink();apply(r.content)}}).catch(()=>{if(page==='articles'){const box=document.getElementById('cpArticleList');if(box)box.textContent='مقاله‌ها در حال حاضر در دسترس نیستند. کمی بعد دوباره امتحان کنید.'}});
})();