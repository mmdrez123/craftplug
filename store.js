(() => {
  'use strict';
  const base='https://super-mouse-3628.sonic222390.workers.dev/api/';
  const get=id=>document.getElementById(id);
  const number=n=>Number(n).toLocaleString('fa-IR');
  const date=t=>new Date(t*1000).toLocaleDateString('fa-IR',{timeZone:'Asia/Tehran'});
  const price=n=>number(n)+' تومان';
  const labels={requested:'درخواست ثبت شد • پرداخت نشده',cancelled:'لغو شد',paid:'پرداخت تأیید شد',pending:'در انتظار تأیید',published:'منتشر شد',rejected:'تأیید نشد'};
  const platforms=['paper','spigot','purpur','folia','bukkit','velocity','bungeecord','waterfall'];
  const user=()=>currentUser();
  const home=!!get('cards');
  const read=(key,fallback)=>cpReadLocal(key,fallback);
  const write=(key,value)=>cpWriteLocal(key,value);
  const profileKey=()=> 'cp-fit-'+(user()?.id||'guest');
  const errors={coupon:'کد معتبر نیست یا مهلتش تمام شده.',unavailable:'یکی از محصولات دیگر موجود نیست.',login:'دوباره وارد حساب شو.',stale:'اطلاعات تغییر کرده، دوباره بررسی کن.',busy:'کمی صبر کن و دوباره تلاش کن.',invalid:'اطلاعات فرم را بررسی کن.',forbidden:'دسترسی مجاز نیست.',file:'فایل فعلاً در دسترس نیست. به پشتیبانی پیام بده.',gateway:'درگاه پاسخ نداد. وضعیت سفارش رو در پنل ببین.'};
  async function api(route,body,download=false){
    const headers={},token=accountToken;
    if(token)headers.Authorization='Bearer '+token;
    if(body)headers['Content-Type']='application/json';
    const endpoint=route==='admin/products'?route:'store/'+route;
    let r;
    try{
      r=await fetch(base+endpoint,{method:body?'POST':'GET',headers,body:body?JSON.stringify(body):undefined,cache:'no-store',signal:AbortSignal.timeout(download?120000:18000)});
    }catch{throw Error('ارتباط برقرار نشد. دوباره تلاش کن.')}
    if(token!==accountToken)throw Error('حساب تغییر کرد.');
    if(r.ok&&download)return r.blob();
    const res=await r.json();
    if(!r.ok)throw Error(errors[res.error]||'سرویس فعلاً در دسترس نیست.');
    return res;
  }
  function el(tag,text,cls){
    const n=document.createElement(tag);
    if(text!=null)n.textContent=text;
    if(cls)n.className=cls;
    return n;
  }
  function status(){
    const n=el('small');n.setAttribute('role','status');return n;
  }
  function button(name,run,note){
    const b=el('button',name);b.type='button';
    b.onclick=async()=>{
      b.disabled=true;
      try{await run()}catch(e){if(note)note.textContent=e.message}
      finally{b.disabled=false}
    };
    return b;
  }
  function options(values){
    const select=el('select');
    for(const v of values)select.add(new Option(v,v));
    return select;
  }
  function field(parent,name,input){
    const label=el('label',name);label.append(input);parent.append(label);return input;
  }
  function askLogin(){
    get('detailDialog')?.close();
    if(home)closeCart();
    get('accountOpen').click();
  }
  function loginRequired(){
    if(user())return false;
    askLogin();return true;
  }
  if(home){
    const loader=get('loader'),version=get('mcVersion'),library=window.cpReleases||{};
    const versions=[...new Set(Object.values(library).flatMap(p=>Object.values(p).flat()))]
      .sort((a,b)=>b.localeCompare(a,'en',{numeric:true}));
    for(const v of versions)version.add(new Option(v,v));
    for(const p of platforms)loader.add(new Option(p[0].toUpperCase()+p.slice(1),p));
    function fits(id,l,v){
      return (!l&&!v)||Object.entries(library[id]||{}).some(([k,list])=>(!l||k===l)&&(!v||list.includes(v)));
    }
    window.matchesServer=id=>fits(id,loader.value,version.value);
    loader.onchange=version.onchange=()=>render();
    get('clearFit').onclick=()=>get('resetCatalog').click();
    const prefs=button('تنظیمات من',()=>{
      const saved=read(profileKey(),null);
      if(!saved){location.href='dashboard.html#profile';return}
      loader.value=saved.platform;
      version.value=saved.version;
      render();
      if(!version.value)notify2('این نسخه در فهرست ثبت نشده. فقط نرم‌افزار سرور اعمال شد.');
    });
    get('clearFit').before(prefs);
    const originalRender=render;
    render=function(){
      originalRender();
      const selected=loader.value||version.value;
      get('fitNote').textContent=selected?'نتایج بر اساس انتشارهای پایدار Modrinth است. قبل از نصب، نسخهٔ فایل را دوباره بررسی کن.':'با انتخاب نسخه یا سرور، فقط پلاگین‌های دارای انتشار پایدار ثبت‌شده در Modrinth نمایش داده می‌شن.';
      for(const card of get('cards').children){
        if(selected)card.querySelector('.chips')?.append(el('span','✓ '+[loader.value,version.value].filter(Boolean).join(' • '),'compatible'));
      }
    };
    render();
    window.fitAnswer=raw=>{
      const q=raw.toLowerCase().replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632);
      const saved=read(profileKey(),{});
      const explicit=platforms.find(k=>q.includes(k))||Object.entries({'پیپر':'paper','اسپیگات':'spigot','فولیا':'folia','پورپور':'purpur'}).find(([s])=>q.includes(s))?.[1];
      const requested=q.match(/\b\d{1,2}\.\d{1,2}(?:\.\d{1,2})?\b/)?.[0];
      if(!/سازگار|ساپورت|پشتیبانی می|compatible|روی سرور من/.test(q)&&!(explicit&&requested))return false;
      const l=explicit||loader.value||saved.platform;
      const v=requested||version.value||get('aiMC').value||saved.version;
      if(!l&&!v){aiMessage('نرم‌افزار و نسخهٔ سرورت رو بنویس. مثلاً WorldEdit روی Paper 1.21.4 سازگاره؟');return true}
      const found=aiFind(aiNorm(q)),pool=found.length?found:data;
      const ok=pool.filter(p=>!p.archived&&fits(p.id,l,v));
      const context=[l,v].filter(Boolean).join(' ');
      const missing=found.filter(p=>!ok.includes(p)).map(p=>p.name);
      const lines=[ok.length?'انتشار پایدار برای '+context+' در Modrinth ثبت شده\n'+ok.map(p=>'• '+p.name).join('\n'):'برای '+context+' انتشار پایدار ثبت‌شده پیدا نکردم.'];
      if(missing.length)lines.push('برای '+missing.join('، ')+' اطلاعات کافی ندارم. منبع رسمی را بررسی کن.');
      if(ok.some(p=>p.id==='worldguard'))lines.push('برای WorldGuard اول نسخهٔ سازگار WorldEdit را نصب کن.');
      if(ok.length)lines.push('در کارت پلاگین، انتخاب نسخه را بزن و نسخهٔ فایل را بررسی کن.');
      aiMessage(lines.join('\n'),false,ok);return true;
    };
    const detail=el('section',null,'cp2 opinions');get('detailDialog').append(detail);
    let reviewSerial=0;
    window.addEventListener('cpDetail',async e=>{
      const product=e.detail,serial=++reviewSerial;
      const title=el('h4','امتیاز و نظر کاربران'),list=el('div'),form=el('form'),note=status();
      const rating=field(form,'امتیاز',options([]));
      rating.add(new Option('انتخاب کن',''));
      for(let i=5;i>=1;i--)rating.add(new Option('★'.repeat(i)+'  '+number(i),i));
      rating.required=true;
      const comment=field(form,'تجربهٔ استفاده',el('textarea'));
      comment.maxLength=600;comment.required=true;comment.rows=3;
      comment.placeholder='نسخه و تجربه‌ات رو بنویس. اطلاعات شخصی وارد نکن.';
      const submit=el('button',user()?'ثبت نظر':'ورود برای ثبت نظر');
      submit.formNoValidate=!user();
      form.append(el('small','هر حساب یک نظر دارد. ثبت دوباره جایگزین نظر قبلی می‌شود. انتشار بدون نام و پس از تأیید مدیر است.'),submit,note);
      form.onsubmit=async ev=>{
        ev.preventDefault();if(loginRequired())return;
        submit.disabled=true;
        try{await api('review',{product,comment:comment.value,rating:+rating.value});form.reset();note.textContent='ثبت شد. نتیجهٔ بررسی در اعلان‌های پنل میاد.'}
        catch(e){note.textContent=e.message}finally{submit.disabled=false}
      };
      detail.replaceChildren(title,list,form);
      get('detailDialog').scrollTop=0;
      try{
        const r=await api('reviews?product='+encodeURIComponent(product));
        if(serial!==reviewSerial)return;
        title.textContent=r.count?'★ '+number(+r.average.toFixed(1))+' از ۵ • '+number(r.count)+' نظر':'اولین نفر باش که نظر می‌ده';
        for(const row of r.rows){
          const entry=el('article');
          entry.append(el('b','★ '+number(row.rating)+' · '+date(row.updated)),el('p',row.comment));
          list.append(entry);
        }
      }catch{list.textContent='دریافت نظرها ممکن نشد.'}
    });
    const checkout=get('checkout'),coupon=get('couponCode'),note=get('orderStatus'),apply=get('applyCoupon');
    let quote=null,serial=0,busy=false;
    const ids=()=>[...data,plusCartItem].filter(p=>(p.paid||p===plusCartItem)&&cart[p.id]).map(p=>p.id);
    function reset(){
      serial++;quote=null;
      note.textContent='درخواست بدون پرداخت ثبت می‌شود. قیمت نهایی را قبل از ثبت بررسی کن.';
      checkout.textContent='بررسی سفارش';
      checkout.disabled=busy||!ids().length;
      apply.disabled=busy||!ids().length;
    }
    window.addEventListener('cpCart',reset);
    window.addEventListener('cpIdentity',reset);
    coupon.oninput=reset;reset();
    async function order(confirm){
      if(busy||loginRequired())return;
      const mark=++serial;
      busy=true;checkout.disabled=apply.disabled=coupon.disabled=true;
      note.textContent='در حال بررسی…';
      try{
        if(!confirm||!quote){
          const payload={ids:ids(),code:coupon.value.trim()};
          const result=await api('quote',payload);
          if(mark!==serial)return;
          quote={...payload,total:result.total,payable:result.payable,nonce:crypto.randomUUID()};
          note.textContent=(result.subtotal>result.total?'تخفیف '+price(result.subtotal-result.total)+' • ':'')+'مبلغ نهایی '+price(result.total)+(result.payable?'':' • فعلاً پرداخت و تحویل انجام نمی‌شود.');
          checkout.textContent=result.payable?'ادامه به درگاه':'ثبت درخواست بدون پرداخت';
          return;
        }
        const payload=quote,owner=user()?.id;
        const result=await api('order',payload);
        if(owner!==user()?.id)return;
        if(result.payment&&/^https:\/\/www\.zarinpal\.com\/pg\/StartPay\/A[a-z0-9]{35}$/i.test(result.payment)){location.assign(result.payment);return}
        for(const id of payload.ids)delete cart[id];
        coupon.value='';drawCart();
        note.textContent='شمارهٔ پیگیری '+result.id+' • وضعیت را در پنل ببین.';
      }catch(e){if(mark===serial){note.textContent=e.message;checkout.textContent=quote?'تلاش دوباره':'بررسی سفارش'}}
      finally{busy=false;coupon.disabled=false;checkout.disabled=apply.disabled=!ids().length}
    }
    checkout.onclick=()=>order(true);apply.onclick=()=>order(false);
    return;
  }
  // Account panels. Reset personal content immediately when the session changes.
  const profile=get('profile'),inbox=get('inbox'),orders=get('orders'),admin=get('admin');
  let revision=0,active,feed=[];
  function drawProfile(saved){
    const u=user(),note=status(),form=el('form',null,'preferences');
    const platform=field(form,'نرم‌افزار',options(platforms));
    const version=field(form,'نسخه ماینکرفت',el('input'));
    const mode=field(form,'سبک بازی',options(['Survival','Roleplay','SkyBlock','RPG','Lobby']));
    platform.value=saved?.platform||'paper';
    mode.value=saved?.mode||'Survival';
    version.value=saved?.version||'1.21.4';version.maxLength=10;version.dir='ltr';
    const submit=el('button',u?'ذخیره پروفایل':'ذخیره در مرورگر');
    form.append(submit);
    const heading=el('div',null,'person');
    heading.append(el('span',u?.username?.slice(0,1)||'CP'),el('h2',u?u.username+' • سرور من':'پروفایل سرور'));
    profile.replaceChildren(heading,el('small','برای پیشنهادهای CraftAI و فیلتر «تنظیمات من» در فروشگاه'),form,note);
    if(!u)profile.append(button('ورود به حساب',askLogin));
    form.onsubmit=async e=>{
      e.preventDefault();
      const p={platform:platform.value,version:version.value.trim().replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776),mode:mode.value};
      if(!/^\d{1,2}\.\d{1,2}(\.\d{1,2})?$/.test(p.version)){note.textContent='نسخه را مانند 1.21.4 وارد کن.';return}
      submit.disabled=true;
      try{
        if(u)await api('profile',p);
        if(u?.id!==user()?.id)return;
        const saved=write(profileKey(),p);
        note.textContent=u?'پروفایل سرور ذخیره شد.':saved?'تنظیمات در همین مرورگر ذخیره شد.':'مرورگر اجازهٔ ذخیره نداد.';
      }catch(e){note.textContent=e.message}finally{submit.disabled=false}
    };
  }
  function showOrders(parent,rows,manage=false){
    if(!rows.length)parent.append(el('p','هنوز سفارشی ثبت نشده.'));
    for(const o of rows){
      const item=el('article'),note=status();
      const line=el('div',null,'split');
      line.append(el('strong',labels[o.state]),el('b',price(o.total)));
      item.append(line,el('p',o.items.map(x=>x.title).join(' + ')),el('small',date(o.created)+' • '+o.id+(o.coupon?' • '+o.coupon:'')+(o.receipt?' • رسید '+o.receipt:'')));
      if(o.state==='requested')item.append(button('لغو درخواست',async()=>{
        if(!confirm('درخواست لغو شود؟'))return;
        await api('cancel',{id:o.id});refresh();
      },note));
      if(o.state==='pending')item.append(button('بررسی پرداخت',async()=>{await api('verify',{id:o.id});refresh()},note));
      if(!manage&&o.state==='paid')for(const p of o.items.filter(x=>x.etag)){
        item.append(button('دانلود '+p.title,async()=>{
          const blob=await api('download?order='+o.id+'&product='+encodeURIComponent(p.id),undefined,true);
          const a=el('a');a.href=URL.createObjectURL(blob);a.download=p.id+'.zip';a.click();
          setTimeout(()=>URL.revokeObjectURL(a.href),60000);
        },note));
      }
      item.append(note);parent.append(item);
    }
  }
  function notifications(){
    const uid=user()?.id,key='cp-read-'+uid,seen=new Set(read(key,[]));
    const unread=feed.filter(x=>!seen.has(x.id));
    get('unread').textContent=unread.length?number(unread.length):'';
    const top=el('div',null,'split');
    top.append(el('h2','اعلان‌ها'),button('خواندم',()=>{
      if(write(key,feed.map(x=>x.id)))notifications();
    }));
    inbox.replaceChildren(top);
    if(!feed.length)inbox.append(el('small','تغییر وضعیت سفارش، نظر و پاسخ پشتیبانی اینجا نمایش داده می‌شه.'));
    for(const n of feed.slice(0,20)){
      const a=el('a',n.text+(n.at?' • '+date(n.at):''),seen.has(n.id)?'seen':'fresh');
      a.href=n.link;inbox.append(a);
    }
  }
  async function drawAdmin(mark,before=''){
    const [catalog,summary]=await Promise.all([api('admin/products'),api('admin/overview?before='+before)]);
    if(mark!==revision)return;
    const title=el('h2','مدیریت فروشگاه'),note=status();
    const products=el('details'),discounts=el('details'),moderation=el('details'),sales=el('details');
    admin.replaceChildren(title,products,sales,moderation,discounts);
    products.append(el('summary','محصولات • '+number(catalog.products.length)));
    const form=el('form',null,'productEditor');
    const list=field(form,'انتخاب محصول',options([]));
    list.add(new Option('＋ محصول جدید',''));
    for(const p of catalog.products)list.add(new Option(p.title,p.id));
    const id=field(form,'شناسه انگلیسی',el('input')),name=field(form,'نام محصول',el('input'));
    const amount=field(form,'قیمت به تومان',el('input')),state=field(form,'وضعیت',options([]));
    const desc=field(form,'توضیحات',el('textarea'));
    for(const [key,value] of Object.entries({draft:'پیش‌نویس',published:'منتشرشده',archived:'بایگانی'}))state.add(new Option(value,key));
    id.dir='ltr';id.pattern='[a-z0-9][a-z0-9\\-]{0,79}';name.maxLength=160;desc.maxLength=4000;
    id.required=name.required=amount.required=desc.required=true;
    amount.type='number';amount.min=1;amount.max=1000000000;
    const save=el('button','ذخیره تغییرات');form.append(save,note);products.append(form);
    list.onchange=()=>{
      const p=catalog.products.find(x=>x.id===list.value);
      id.readOnly=!!p;id.value=p?.id||'';name.value=p?.title||'';desc.value=p?.description||'';
      amount.value=p?.price_toman??'';state.value=p?.status||'draft';
    };
    form.onsubmit=async e=>{
      e.preventDefault();
      if(!list.value&&catalog.products.some(p=>p.id===id.value)){note.textContent='این شناسه ثبت شده. محصول را از فهرست انتخاب کن.';return}
      save.disabled=true;
      try{
        await api('admin/products',{id:id.value,title:name.value,price_toman:+amount.value,status:state.value,description:desc.value,kind:catalog.products.find(x=>x.id===list.value)?.kind||'plugin'});
        await drawAdmin(mark);admin.querySelector('details').open=true;
        admin.querySelector('form small').textContent='محصول ذخیره شد.';
      }catch(e){note.textContent=e.message}finally{save.disabled=false}
    };
    sales.append(el('summary','سفارش‌ها'));
    showOrders(sales,summary.orders,true);
    if(summary.orders.length===50||before)sales.append(button(before?'جدیدترین سفارش‌ها':'سفارش‌های قبلی',async()=>{
      await drawAdmin(mark,before?'':summary.orders.at(-1).cursor);admin.querySelectorAll('details')[1].open=true;
    }));
    moderation.append(el('summary','بررسی نظرها • '+number(summary.reviews.length)));
    for(const r of summary.reviews){
      const box=el('article'),msg=status();
      box.append(el('b',r.product+' • ★ '+number(r.rating)),el('p',r.comment));
      for(const [s,label] of [['published','انتشار'],['rejected','رد نظر']])box.append(button(label,async()=>{
        await api('admin/moderate',{...r,state:s});box.replaceChildren(el('small',labels[s]));
      },msg));
      box.append(msg);moderation.append(box);
    }
    const voucher=el('form',null,'preferences'),info=status();
    discounts.append(el('summary','کدهای تخفیف'),el('small','کد تا تاریخ انقضا برای همه قابل استفاده است. ذخیره با نام تکراری، کد را به‌روز می‌کند.'),voucher,info);
    const code=field(voucher,'کد',el('input')),percent=field(voucher,'درصد',el('input')),days=field(voucher,'اعتبار به روز',el('input'));
    code.dir='ltr';code.pattern='[A-Za-z0-9_\\-]{3,24}';code.placeholder='CRAFT10';
    percent.type=days.type='number';percent.min=days.min=1;percent.max=90;days.max=365;
    for(const input of [code,percent,days])input.required=true;
    voucher.append(el('button','ذخیره کد'));
    async function setCoupon(payload){
      await api('admin/coupon',payload);
      await drawAdmin(mark);admin.querySelectorAll('details')[3].open=true;
    }
    voucher.onsubmit=async e=>{
      e.preventDefault();
      try{await setCoupon({code:code.value.trim().toUpperCase(),percent:+percent.value,expires:Math.floor(Date.now()/1000)+86400*Number(days.value)})}catch(e){info.textContent=e.message}
    };
    for(const c of summary.coupons.filter(x=>x.expires>Date.now()/1000)){
      const box=el('article',c.code+' • '+number(c.percent)+'٪ • تا '+date(c.expires)+' ');
      box.append(button('غیرفعال‌سازی',()=>setCoupon({...c,expires:0}),info));discounts.append(box);
    }
  }
  async function refresh(){
    const mark=++revision,u=user();active=u?.id||'';
    admin.hidden=get('adminLink').hidden=true;admin.replaceChildren();
    feed=[];get('unread').textContent='';
    drawProfile(read(profileKey(),null));
    orders.replaceChildren(el('h2','سفارش‌های من'));
    inbox.replaceChildren(el('h2','اعلان‌ها'));
    if(!u){
      inbox.append(el('small','برای دیدن اعلان‌ها وارد شو.'));
      orders.append(button('ورود برای پیگیری سفارش',askLogin));return;
    }
    const note=status();orders.append(note,button('تازه‌سازی',refresh,note));note.textContent='در حال دریافت…';
    try{
      const data=await api('account');
      if(mark!==revision)return;
      if(data.profile){write(profileKey(),data.profile);drawProfile(data.profile)}
      if(data.plusUntil>Date.now()/1000)profile.append(el('strong','Plus تا '+date(data.plusUntil)));
      note.textContent='';showOrders(orders,data.orders);
      feed=data.orders.map(o=>({id:o.id+o.state,text:o.items.map(i=>i.title).join(' + ')+' • '+labels[o.state],at:o.updated,link:'#orders'}));
      for(const r of data.reviews)feed.push({id:r.product+r.updated+r.state,text:'نظر '+r.product+' • '+labels[r.state],at:r.updated,link:'./#products'});
      notifications();
    }catch(e){note.textContent=e.message}
    if(mark!==revision)return;
    if(u.role==='admin'){
      admin.hidden=get('adminLink').hidden=false;
      drawAdmin(mark).catch(e=>{if(mark===revision)admin.textContent=e.message});
    }
    try{
      const tickets=await accountRequest('tickets',undefined,accountToken);
      if(mark!==revision)return;
      for(const t of tickets.rows.filter(x=>x.mine&&x.state==='answered'))feed.push({id:'ticket'+t.id+'-'+t.updated,text:'پاسخ پشتیبانی • '+t.subject,at:t.updated,link:'./#support'});
      feed.sort((a,b)=>b.at-a.at);notifications();
    }catch{if(mark===revision)inbox.append(el('small','اعلان‌های پشتیبانی دریافت نشد.'))}
  }
  window.addEventListener('cpIdentity',()=>{if((user()?.id||'')!==active)refresh()});
  window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
  refresh();
})();
