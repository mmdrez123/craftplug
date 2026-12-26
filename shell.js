(()=>{
 const paths={
 home:'M3 10 12 3l9 7v10H15v-7H9v7H3z',
 cube:'m12 2 9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10',
 layers:'m2 8 10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',
 tools:'M14 6a5 5 0 0 0-5 7l-6 6 2 2 6-6a5 5 0 0 0 7-5l-3 3-4-4z',
 book:'M12 6C8 3 6 4 2 4v15c4 0 6-1 10 2 4-3 6-2 10-2V4c-4 0-6-1-10 2v15',
 bag:'M4 8h16l1 13H3z M8 10V7a4 4 0 0 1 8 0v3',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21a8 7 0 0 1 16 0',
 heart:'M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6z',
 arrow:'M20 12H4m7-7-7 7 7 7',
 down:'M12 4v16m-7-7 7 7 7-7',
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 menu:'M3 6h18M3 12h13M3 18h18',
 volume:'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8M19 5q7 7 0 14',
 mute:'M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6-6 6',
 chat:'M3 4h18v13H9l-6 4z M7 9h10M7 13h6',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 moon:'M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12z',
 star:'m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z'
 };
 window.cpIcon=k=>'<svg class="cpGlyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
})();
// Shared navigation, account, cart, support and dialogs for every document.
(()=>{
 const page=document.body.dataset.page;
 const oldRoutes={"home": "index.html", "categories": "categories.html", "products": "plugins.html", "packs": "resource-packs.html", "builder": "builder.html", "fitting": "fitting.html", "craftlab": "tools.html", "marketplace": "marketplace.html", "creator": "creator.html", "how": "guide.html", "faq": "guide.html#faq", "craftai": "tools.html#craftai", "club-favorites": "library.html?view=favorites"};
 const alias=oldRoutes[location.hash.slice(1)];
 if(page==='index'&&alias){
  const next=new URL(alias,location.href);
  new URL(location.href).searchParams.forEach((v,k)=>next.searchParams.set(k,v));
  location.replace(next.href);
 }
 document.body.insertAdjacentHTML('afterbegin',`
<dialog id="helpDesk" aria-label="مرکز پشتیبانی کرفت پلاگ"><div class="hdWrap">
<div class="hdBar"><span class="hdLogo" aria-hidden="true">CP</span><h2>مرکز پشتیبانی</h2><button class="hdPush" id="hdExit">بازگشت به سایت ×</button></div>
<div class="hdBar" style="margin-top:14px"><button class="hdHot" id="hdNew">＋ درخواست جدید</button><button id="hdTeam" hidden>مدیریت پشتیبان‌ها</button><button id="hdReload">تازه‌سازی ↻</button><small id="hdRole" class="hdPush"></small></div>
<div style="margin:12px 0"><a href="https://eitaa.com/thesonic" target="_blank" rel="noopener noreferrer">پشتیبانی مستقیم در ایتا ↗</a></div><div id="hdStats"></div><div id="hdNote" role="status"></div>
<div class="hdGrid"><div id="hdAside"><input id="hdSearch" type="search" aria-label="جست‌وجو در درخواست‌ها" placeholder="موضوع، نام کاربر یا شماره پیگیری"><div class="hdBar" style="margin-top:9px"><select id="hdKind" aria-label="دسته"></select><select id="hdScope" aria-label="نمایش"><option value="">همه</option><option value="hot">اولویت بالا</option><option value="own">درخواست‌های من</option><option value="assigned">واگذار شده به من</option><option value="free">بدون مسئول</option></select></div><div id="hdRows"></div></div>
<div id="hdMain"><button id="hdBack" style="align-self:start">→ فهرست درخواست‌ها</button><div id="hdView" style="display:contents"></div></div></div></div></dialog>
<div class="top"><i class="dot"></i> فروشگاه تخصصی پلاگین‌های سرور ماینکرفت <span>•</span> بازار ایران<button type="button" id="themeSwitch" aria-label="تغییر تم"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g><path class="moon" d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z"/></svg></button></div>
<header><div class="wrap nav">
<button id="cpHomeMenu" aria-label="باز کردن میان‌برها" aria-controls="siteRail" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h18M3 12h18M3 19h18"/></svg></button><a class="brand" href="index.html" aria-label="CraftPlug"><img class="brandlogo" src="art/cp-island.svg" alt="" width="58" height="52"><span>Craft<b>Plug</b></span></a>
</div></header>
<dialog id="siteRail" aria-label="میان‌برهای سایت">
<div class="rail-head"><a class="brand" href="index.html" aria-label="CraftPlug"><img class="brandlogo" src="art/cp-island.svg" alt="" width="58" height="52"><span>Craft<b>Plug</b></span></a><button type="button" class="rail-close" aria-label="بستن میان‌برها">×</button></div>
<div class="rail-actions"><button class="accountbtn" id="accountOpen" aria-label="ورود و ثبت نام"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></svg><span>ورود / ثبت‌نام</span></button><button class="favtop" id="favTop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21L4 13C-3 5 7-1 12 6C17-1 27 5 20 13Z"/></svg>علاقه‌مندی‌ها</button><button class="cartbtn" id="cartopen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h3l3 13h11l3-9H6M9 20h1m8 0h1"/></svg>سبد خرید <b id="count">۰</b></button></div>
<nav class="rail-links" id="navlinks" aria-label="میان‌برهای سایت"><a href="index.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10L12 3L21 10V21H15V14H9V21H3Z"/></svg>خانه</a><a href="categories.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/></svg>دسته‌بندی‌ها</a><a href="plugins.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3v5M16 3v5M5 8h14v4a7 7 0 0 1-14 0zM12 19v3"/></svg>پلاگین‌ها</a><a href="resource-packs.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6l9-4 9 4-9 5zM3 6v12l9 4 9-4V6M12 11v11"/></svg>ریسورس‌پک</a><a href="premium.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9l5-6h10l5 6-10 12zM2 9h20M12 21L8 9l4-6 4 6-4 12"/></svg>محصولات اختصاصی</a><a href="builder.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 7l9-5 9 5-9 5zM3 7v10l9 5 9-5V7M12 12v10"/></svg>سرورساز</a><a href="fitting.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h20v16H2zM12 4v16M3 16l5-6 4 5m1-1 4-5 5 7"/></svg>اتاق پروی پک‌ها</a><a href="tools.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 6a5 5 0 0 0-5 7l-6 6 2 2 7-6a5 5 0 0 0 6-7l-3 3-3-3z"/></svg>ابزارهای سرور</a><a href="marketplace.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10l2-7h14l2 7H3zM5 10v11h14V10M10 21v-6h4v6"/></svg>مارکت</a><a href="creator.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4"/></svg>سازندگان</a><a href="dashboard.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h18v16H3zM9 4v16M9 10h12"/></svg>پنل کاربری</a><a href="#support" data-cphelp><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14v-2a9 9 0 0 1 18 0v5h-4v-6h4M3 11h4v6H3zM20 17q0 4-8 4"/></svg>پشتیبانی</a></nav>
<button id="recentOpen" type="button"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11a9 9 0 1 1 2 7M3 5v6h6M12 6v6l4 2"/></svg>آخرین بازدیدها</button><details><summary>امکانات حساب</summary><nav><a href="dashboard.html#cpWallet">کیف پول و امتیاز</a><a href="dashboard.html#cpSpinCard">گردونه شانس</a><a href="dashboard.html#cpMembership">اشتراک Plus</a></nav></details>
</dialog>


`);
 document.body.insertAdjacentHTML('beforeend',`
<style>#cpEitaaSupport{position:fixed;right:16px;bottom:20px;z-index:90;display:flex;align-items:center;gap:8px;padding:12px 16px;border-radius:14px;background:#f28c28;color:#172033!important;font-weight:800;text-decoration:none;box-shadow:0 4px 18px #0003}#cpEitaaSupport:hover{background:#ffad55}#cpEitaaSupport:focus-visible{outline:3px solid currentColor;outline-offset:3px}@media(max-width:768px){#cpEitaaSupport{bottom:calc(82px + env(safe-area-inset-bottom,0px));right:12px}}</style><a id="cpEitaaSupport" href="https://eitaa.com/thesonic" target="_blank" rel="noopener noreferrer" aria-label="پشتیبانی کرفت پلاگ در ایتا"><span aria-hidden="true">✉</span> پشتیبانی ایتا</a><footer><div class="wrap"><div class="footgrid"><div><a class="brand" href="index.html" aria-label="CraftPlug"><img class="brandlogo" src="art/cp-island.svg" alt="" width="58" height="52"><span>Craft<b>Plug</b></span></a><p>ابزارهای بهتر برای سرورهای بهتر.<br>بازار تخصصی پلاگین‌های ماینکرفت.</p></div><div><strong>دسترسی سریع</strong><a href="plugins.html">پلاگین‌ها</a><a href="resource-packs.html">ریسورس‌پک</a><a href="premium.html">محصولات اختصاصی</a><a href="categories.html">دسته‌بندی‌ها</a><a href="guide.html">راهنمای خرید</a></div><div><strong>راهنما</strong><a href="guide.html#faq">سوالات متداول</a><a href="guide.html#faq">قوانین و شرایط</a></div><div><strong>پشتیبانی</strong><a href="https://eitaa.com/thesonic" target="_blank" rel="noopener noreferrer">پشتیبانی مستقیم در ایتا ↗</a><a href="https://eitaa.com/joinchat/3927246709C972de1e803" target="_blank" rel="noopener noreferrer">کانال کرفت پلاگ در ایتا ↗</a><a href="guide.html#faq">راهنمای خرید و نصب</a><p><a href="#support" data-cphelp style="display:none">گفتگو با پشتیبانی</a></p></div></div><div class="footbottom"><span>© <span id="year"></span> CraftPlug — تمامی حقوق محفوظ است.</span><span>فروشگاه مستقل؛ بدون وابستگی رسمی به Minecraft / Mojang / Microsoft.</span></div></div></footer>
<div class="drawerbg" id="drawerbg"></div><aside class="drawer" id="drawer"><div class="drawerhead"><h3>سبد خرید</h3><button id="close">×</button></div><div class="items" id="items"><div class="cartempty">سبد خرید خالی است.</div></div><div class="drawerfoot"><div class="total"><span>جمع سفارش</span><b id="total">۰ تومان</b></div><button class="btn primary full" id="checkout" disabled>ثبت سفارش بدون پرداخت</button><p class="note">پیگیری درخواست در پنل کاربری انجام می‌شود. هیچ مبلغی دریافت نمی‌شود.</p></div></aside>
<div class="modalbg" id="modal"><div class="modal"><h3>ثبت سفارش هنوز فعال نشده</h3><p>درگاه بانکی آنلاین هنوز متصل نشده است. در حال حاضر هیچ پرداخت یا سفارشی ارسال نمی‌شود.</p><button class="btn primary" id="ok">متوجه شدم</button></div></div>
<dialog class="download-dialog" id="downloadDialog"><button class="close-download" id="downloadClose" aria-label="بستن">×</button><h3 id="downloadTitle"></h3><p id="downloadStatus" role="status"></p><div id="downloadOptions" hidden><label for="downloadPlatform">نوع سرور</label><select id="downloadPlatform"></select><label for="gameVersion">نسخه ماینکرفت</label><select id="gameVersion"></select><label for="pluginVersion">نسخه پلاگین</label><select id="pluginVersion"></select><p id="downloadInfo"></p><a id="downloadLink" class="btn primary" target="_blank" rel="noopener noreferrer">دانلود فایل JAR ↓</a></div><div id="downloadAlternatives" class="actions"></div><p><a id="officialDownload" class="btn outline" target="_blank" rel="noopener noreferrer">صفحه رسمی دانلود ↗</a></p><p>فایل از منبع انتشار اصلی دریافت می‌شود. قبل از نصب، نسخه و پیش‌نیازهای محصول را بررسی کنید.</p></dialog><dialog id="accountDialog" class="download-dialog account-dialog"><button class="close-download" id="accountClose" aria-label="بستن">×</button><div class="account-heading"><div class="account-symbol">CP</div><h2 id="accountTitle">ورود به CraftPlug</h2><p>حساب کاربری آزمایشی</p></div><div class="account-tabs"><button id="loginTab" class="active">ورود</button><button id="signupTab">ثبت‌نام</button></div><form id="accountForm"><label id="nameLabel" hidden>نام کاربری<input id="accountName" maxlength="40" autocomplete="username" placeholder="نام کاربری"></label><label>ایمیل<input type="email" id="accountEmail" required maxlength="254" autocomplete="email" placeholder="you@example.com"></label><label id="passwordLabel">رمز عبور<input type="password" id="accountPassword" required minlength="12" maxlength="128" autocomplete="current-password" placeholder="رمز عبور"></label><div id="newFields" hidden><label>رمز جدید<input id="newPass" type="password" minlength="12" maxlength="128" autocomplete="new-password" placeholder="حداقل ۱۲ کاراکتر"></label><label>تکرار رمز جدید<input id="againPass" type="password" minlength="12" maxlength="128" autocomplete="new-password"></label></div><button type="button" class="reset-link" id="changeTab">تغییر رمز عبور</button><button type="button" class="reset-link" id="resetTab">راهنمای بازیابی رمز</button><button type="submit" class="btn primary full" id="accountSubmit">ورود به حساب</button></form><div id="accountProfile" hidden><button type="button" class="btn primary" data-cphelp style="display:none">پشتیبانی</button><button class="btn primary full" id="cpDashboard" type="button">پنل کاربری، گردونه و اشتراک</button><p id="profileName"></p><p id="profileEmail"></p><button class="btn outline full" id="accountLogout">خروج از حساب</button></div><p class="account-notice" id="accountNotice" role="status">حساب آنلاین؛ تأیید ایمیل و بازیابی رمز هنوز فعال نیست.</p></dialog><dialog class="download-dialog detail-dialog" id="detailDialog"><button class="close-download" id="detailClose" aria-label="بستن">×</button><h3 id="detailTitle"></h3><button id="shareProduct">کپی لینک محصول</button><input id="shareAddress" readonly hidden dir="ltr" aria-label="لینک محصول"><div class="detail-cover" id="detailCover"></div><p id="detailDesc"></p><div id="guideBody"></div><h4>نصب و پیش‌نیازها</h4><p class="detail-text" id="detailInstall"></p><h4>دستورات و رفع مشکل</h4><p class="detail-text" id="detailHelp"></p><div id="guideLinks"></div><div class="actions" id="detailActions"></div></dialog><div class="toast2" id="toast2" role="status" hidden></div><nav class="mobilebar" aria-label="منوی موبایل"><a href="index.html"><b>⌂</b>خانه</a><a href="plugins.html"><b>⌕</b>پلاگین‌ها</a><button id="mobileFav"><b>♡</b>علاقه‌مندی</button><button id="mobileCart"><b>▣</b>سبد خرید</button><button id="mobileAccount"><b>◎</b>حساب</button></nav><dialog class="download-dialog" id="cpCompareDialog"><button class="close-download" id="cpCompareClose" aria-label="بستن">×</button><h3>مقایسه محصولات</h3><div class="cp-table" id="cpCompareTable"></div></dialog>`);
})();

/* Original block-game-inspired UI effects, generated locally with Web Audio. */
(()=>{
 const key='cp-ui-sound';let enabled=true,ctx;
 try{enabled=localStorage.getItem(key)!=='off'}catch(e){}
 const toggle=document.createElement('button');toggle.type='button';toggle.id='cpSoundToggle';toggle.style.cssText='margin-inline-start:8px;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor;border-radius:8px;padding:4px 8px';
 function label(){toggle.innerHTML=window.cpIcon(enabled?'volume':'mute');toggle.setAttribute('aria-pressed',String(enabled));toggle.setAttribute('aria-label',enabled?'خاموش کردن افکت صوتی':'روشن کردن افکت صوتی');toggle.title=toggle.getAttribute('aria-label')}
 document.getElementById('themeSwitch')?.after(toggle);label();
 async function play(kind){
  if(!enabled)return;
  try{
   const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
   ctx=ctx||new AC();if(ctx.state!=='running')await ctx.resume();if(ctx.state!=='running')return;
   const notes=kind==='download'?[[440,0,.065],[660,.065,.09]]:kind==='menu'?[[145,0,.055],[220,.045,.045]]:[[310,0,.035],[175,.025,.035]];
   for(const [hz,delay,duration] of notes){const t=ctx.currentTime+.012+delay,o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz*.75,t+duration);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+duration+.01)}
  }catch(e){}
 }
 toggle.addEventListener('click',()=>{enabled=!enabled;try{localStorage.setItem(key,enabled?'on':'off')}catch(e){}label();if(enabled)play('click')});
 document.addEventListener('click',e=>{const el=e.target.closest?.('button,a[href],[role="button"],input[type="button"],input[type="submit"]');if(!el||el===toggle||el.disabled||el.getAttribute('aria-disabled')==='true')return;const id=el.id||'';play(/downloadLink|officialDownload/i.test(id)?'download':/cpHomeMenu|rail-close|cartopen|mobileCart/i.test(id+' '+el.className)?'menu':'click')},true);
})();

/* First-visit interactive guide; no account or tracking required. */
(()=>{
 const key='cp-tour-v1';let seen=false;try{seen=localStorage.getItem(key)==='done'}catch(e){}
 const steps=[
 ['به CraftPlug خوش اومدی!','اینجا می‌تونی ابزارهای سرور ماینکرفت رو کشف کنی. با چند مرحله کوتاه آماده ماجراجویی شو.','⌂','index.html','خانه'],
 ['فروشگاه پلاگین‌ها','پلاگین‌ها رو بر اساس نیاز سرورت پیدا کن و مشخصات و نسخه‌های سازگار رو بررسی کن.','▣','plugins.html','پلاگین‌ها'],
 ['ریسورس‌پک‌ها','ظاهر بازی رو با ریسورس‌پک‌های مختلف تغییر بده.','◇','resource-packs.html','ریسورس‌پک'],
 ['از CraftAI بپرس','نسخهٔ بازی، نوع سرور و کاری که می‌خوای انجام بدی رو بنویس تا راهنمایی دقیق‌تری بگیری.','✦','index.html#craftAI','CraftAI'],
 ['راهنمای راه‌اندازی','برای نصب و تنظیم سرور، راهنما رو باز کن. مقاله‌های منتشرشده رو هم در صفحهٔ اصلی می‌بینی.','▤','guide.html','راهنما'],
 ['حساب و امتیازها','وارد حسابت شو و در پنل کاربری هر روز یک بار گردونه رو بچرخون. جدول رتبه‌بندی در صفحهٔ اصلیه.','◎','dashboard.html','پنل کاربری'],
 ['پیگیری سفارش','محصول رو به سبد اضافه کن و سفارش رو بدون پرداخت ثبت کن. کد و وضعیتش در «سفارش‌های من» ذخیره می‌شه.','▣','dashboard.html#cpOrders','سفارش‌ها'],
 ['گفت‌وگو با پشتیبانی','از منوی پشتیبانی پیام بفرست. برای پیگیری سفارش، کد سفارش رو هم بنویس و پاسخ رو در همون گفت‌وگو ببین.','✉','dashboard.html#support','پشتیبانی']
 ];
 const style=document.createElement('style');style.textContent='#cpTourDialog{width:min(440px,calc(100% - 24px));max-height:90dvh;overflow:auto;box-sizing:border-box;border:3px solid #78ad4a;border-radius:12px;background:#172b20;color:#fff;padding:22px;direction:rtl;text-align:center;box-shadow:0 12px 0 #0b1b10,0 20px 70px #0008;z-index:9999}#cpTourDialog::backdrop{background:#07120bd9}#cpTourDialog button,#cpTourDialog a{font:inherit;cursor:pointer;border:1px solid #8bc65a;border-radius:5px;padding:9px 13px;color:white;background:#34552b;text-decoration:none}#cpTourDialog #cpTourNext{background:#50852e;font-weight:bold}#cpTourDialog button:disabled{opacity:.4;cursor:default}#cpTourDialog h2{color:#b4ed78;margin:12px 0}#cpTourDialog p{line-height:1.9}#cpTourDialog .cpTourActions{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:18px}#cpTourDialog .cpTourMock{display:flex;justify-content:center;gap:7px;flex-wrap:wrap;margin:15px 0}#cpTourDialog .cpTourMock span{padding:7px 10px;border:1px solid #657763;border-radius:4px;opacity:.45}#cpTourDialog .cpTourMock .active{opacity:1;border:2px solid #b4ed78;background:#34552b;box-shadow:0 0 12px #80c74a66}#cpTourDialog progress{width:100%;accent-color:#8bc65a}';document.head.append(style);
 const d=document.createElement('dialog');d.id='cpTourDialog';d.setAttribute('aria-labelledby','cpTourTitle');d.innerHTML='<div id="cpTourCount" aria-live="polite"></div><progress id="cpTourProgress" max="8" value="1"></progress><div id="cpTourIcon" aria-hidden="true" style="font-size:48px;color:#b4ed78"></div><h2 id="cpTourTitle"></h2><p id="cpTourText"></p><div class="cpTourMock" id="cpTourMock"></div><a id="cpTourLink" hidden>مشاهده این بخش ↗</a><div class="cpTourActions"><button type="button" id="cpTourPrev">قبلی</button><button type="button" id="cpTourNext">بعدی</button><button type="button" id="cpTourSkip">رد کردن</button></div>';document.body.append(d);
 const get=id=>document.getElementById(id);let i=0;
 function render(){const [title,desc,icon,url,nav]=steps[i];get('cpTourCount').textContent='مرحله '+ (i+1).toLocaleString('fa-IR')+' از '+steps.length.toLocaleString('fa-IR');get('cpTourProgress').max=steps.length;get('cpTourProgress').value=i+1;get('cpTourTitle').textContent=title;get('cpTourText').textContent=desc;get('cpTourIcon').textContent=icon;get('cpTourPrev').disabled=i===0;get('cpTourNext').textContent=i===0?'شروع ماجراجویی':i===steps.length-1?'پایان آموزش':'بعدی';const link=get('cpTourLink');link.hidden=!url||i===0;if(url){link.href=url;link.target='_blank';link.rel='noopener noreferrer'}else link.removeAttribute('href');const mock=get('cpTourMock');mock.replaceChildren();for(const n of [steps[Math.max(0,i-1)][4],nav,steps[Math.min(steps.length-1,i+1)][4]].filter((n,j,a)=>a.indexOf(n)===j)){const el=document.createElement('span');el.textContent=n;if(n===nav)el.className='active';mock.append(el)}}
 function finish(){seen=true;try{localStorage.setItem(key,'done')}catch(e){}if(d.open)d.close()}
 function start(){i=0;render();const rail=get('siteRail');if(rail?.matches(':modal'))rail.close();if(!d.open)d.showModal()}
 get('cpTourPrev').onclick=()=>{if(i>0){i--;render()}};get('cpTourNext').onclick=()=>{if(i===steps.length-1)finish();else{i++;render()}};get('cpTourSkip').onclick=finish;d.addEventListener('cancel',e=>{e.preventDefault();finish()});
 const replay=document.createElement('button');replay.type='button';replay.textContent='✦ راهنمای شروع';replay.style.cssText='font:inherit;cursor:pointer;padding:9px;border-radius:6px;border:1px solid currentColor;background:transparent;color:inherit';replay.onclick=start;get('navlinks')?.append(replay);
 if(!seen&&document.body.dataset.page!=='index'){const launch=()=>{if(!document.querySelector('dialog[open]:not(#siteRail)')&&!get('siteRail')?.matches(':modal')&&location.hash!=='#support')start()};if(document.readyState!=='loading')setTimeout(launch,500);else document.addEventListener('DOMContentLoaded',()=>setTimeout(launch,500),{once:true})}
})();

// Load the optional CMS after page scripts; the normal site works if the API is offline.
(()=>{const run=()=>{const s=document.createElement('script');s.src='cms.js';s.async=true;document.head.append(s)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run()})();

// Shared floating navigation. The full tools drawer remains keyboard accessible.
(()=>{
 const bar=document.querySelector('body>header .nav'),drawer=document.getElementById('siteRail');
 if(!bar||!drawer)return;
 const css=document.createElement('style');
 css.textContent=`
 body>div.top{display:none!important}
 body>header:has(.cpDock){display:block!important;position:sticky;top:0;z-index:75;background:color-mix(in srgb,var(--bg) 83%,transparent)!important;backdrop-filter:blur(16px);border:0}
 body[data-page=index]>header:has(.cpDock){position:fixed;inset:0 0 auto;background:linear-gradient(var(--bg),transparent)!important;backdrop-filter:none}
 body>header .nav.wrap:has(.cpDock){width:100%;max-width:none;padding:0 clamp(14px,3vw,54px);height:90px;display:grid;grid-template-columns:1fr auto 1fr;gap:14px;align-items:center}
 body>header .nav .brand{justify-self:start;display:flex;align-items:center;gap:7px;letter-spacing:-.7px;font-size:21px}
 .cpDock,.cpTools,.cpDock a,.cpTools button{display:flex;align-items:center}
 .cpDock,.cpTools button,#themeSwitch{border:1px solid var(--line)!important;background:color-mix(in srgb,var(--panel) 70%,transparent)!important;border-radius:60px!important;backdrop-filter:blur(16px);color:var(--txt)!important}
 .cpDock{gap:2px;padding:5px;font:600 13px Vazirmatn,Tahoma,sans-serif}
 .cpDock a{padding:9px 16px;border-radius:40px;white-space:nowrap;transition:.2s}
 .cpDock a:hover,.cpDock a[aria-current]{background:color-mix(in srgb,var(--txt) 9%,transparent)}
 .cpDock>a:nth-child(6){background:color-mix(in srgb,var(--shine,var(--lime)) 14%,transparent);color:var(--shine,var(--lime))}
 .cpTools{justify-self:end;gap:9px;white-space:nowrap}
 .cpTools button,.cpTools #cpHomeMenu,.cpTools #themeSwitch{height:42px;width:auto;min-width:42px;padding:0 11px;font:600 13px Vazirmatn,Tahoma,sans-serif;justify-content:center;cursor:pointer}
 .cpTools #themeSwitch{width:77px;padding:0 7px;margin:0!important}
 .cpTools option{background:var(--bg);color:var(--txt)}
 .cpTools svg{width:19px;height:19px}
 .cpTools .cpBasket{box-shadow:0 0 18px var(--mist);border-color:var(--shine,var(--lime))!important}
 .cpTools button:hover{border-color:var(--lime)!important}
 body.rail-visible:has(.cpDock){padding-inline-start:0}
 #siteRail[open]{z-index:150}
 @media(max-width:1190px){.cpDock a{padding:9px 10px}.cpTools{gap:5px}}
 @media(max-width:1080px){body>header .nav.wrap:has(.cpDock){grid-template-columns:auto 1fr;height:74px}.cpDock{display:none}}
 @media(max-width:650px){body>header .nav.wrap:has(.cpDock){height:66px;gap:5px;padding:0 12px}.cpTools .cpBasket,.cpTools #cpSoundToggle{display:none}.cpTools button,.cpTools #cpHomeMenu,.cpTools #themeSwitch{height:35px;min-width:32px;padding:0 8px;font-size:12px}.cpTools #themeSwitch{width:66px}body>header .nav .brand{font-size:16px;gap:3px}body>header .brandlogo{width:35px;height:35px}}
 @media(max-width:345px){body>header .brand span{display:none}}
 `;
 document.head.append(css);
 const links=[['index','خانه'],['plugins','پلاگین‌ها'],['resource-packs','ریسورس‌پک'],['tools','ابزارها'],['guide','آموزش'],['marketplace','✦ فروشگاه']];
 bar.insertAdjacentHTML('beforeend','<nav class="cpDock" aria-label="صفحات اصلی">'+links.map(([key,title])=>'<a href="'+key+'.html" '+(document.body.dataset.page===key?'aria-current="page"':'')+'>'+title+'</a>').join('')+'</nav><div class="cpTools"><button class="cpBasket" aria-label="سبد خرید"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 3h3l3 13h11l3-10H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg></button><button class="cpProfile">ورود ↗</button></div>');
 const box=bar.querySelector('.cpTools');
 box.prepend(document.getElementById('cpSoundToggle'));box.prepend(document.getElementById('cpHomeMenu'));
 box.querySelector('.cpProfile').before(document.getElementById('themeSwitch'));
 box.querySelector('.cpBasket').onclick=()=>document.getElementById('cartopen').click();
 box.querySelector('.cpProfile').onclick=()=>document.getElementById('accountOpen').click();
 const wide=matchMedia('(min-width:1001px)');
 const fold=()=>{if(wide.matches&&drawer.open){drawer.close();document.body.classList.remove('rail-visible');document.getElementById('cpHomeMenu').setAttribute('aria-expanded','false')}};
 document.addEventListener('DOMContentLoaded',()=>{fold();wide.addEventListener('change',fold)});
 document.addEventListener('click',e=>{if(wide.matches&&drawer.open&&!drawer.contains(e.target)&&!e.target.closest('#cpHomeMenu'))fold()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')fold()});
})();
(()=>{
 const $q=s=>document.querySelector(s), icon=window.cpIcon;
 const dock=$q('.cpDock'),box=$q('.cpTools');
 if(!dock||!box)return;
 const style=document.createElement('style');
 style.textContent=`
 .cpGlyph{width:19px;height:19px;vertical-align:middle;flex-shrink:0}
 .cpDock{padding:5px;gap:3px;box-shadow:0 10px 32px #071e3910,inset 0 1px 0 #ffffff17}
 .cpDock a{gap:7px;line-height:20px;padding:10px 14px;position:relative;font-size:13px;font-weight:650}
 .cpDock .cpGlyph{width:17px;height:17px;opacity:.78}
 .cpDock a[aria-current] svg,.cpDock a:hover svg{color:var(--shine,var(--lime));opacity:1}
 .cpTools .cpProfile{gap:7px;padding-inline:16px}
 .cpTools #cpSoundToggle{margin:0!important}
 .cpTools button{transition:background .22s,transform .22s}
 .cpTools button:hover{background:var(--panel)!important;transform:translateY(-2px)}
 .cpTools .cpTheme{position:relative;display:grid;place-items:center;min-width:42px;height:42px;background:var(--panel);border-radius:100%;border:1px solid var(--line)}
 .cpTools .cpTheme #themeSwitch{position:absolute;inset:0;width:100%;height:100%;opacity:0}
 .cpTheme:focus-within{outline:2px solid var(--shine,var(--lime))}
 .cpTools .cpAdminShortcut{border-radius:50%;color:var(--shine,var(--lime));padding:6px}
 .mobilebar b{display:grid;place-items:center;height:25px}
 .mobilebar .cpGlyph{width:21px;height:21px}
 #siteRail .rail-head,#siteRail nav a,#siteRail .rail-actions button{border-radius:13px}
 #siteRail .rail-head{border-radius:0}
 #siteRail nav a{padding:10px 12px}
 #siteRail #navlinks a svg{color:var(--shine,var(--lime))}
 #cpEitaaSupport{background:var(--panel)!important;color:var(--txt)!important;border:1px solid var(--line)!important;border-radius:28px!important;font-size:13px!important;box-shadow:0 8px 25px #0002!important}
 #cpEitaaSupport svg{color:var(--shine,var(--lime))}
 .cpLink b{display:grid;place-items:center}
 @media(max-width:1300px){.cpDock a{padding-inline:10px}.cpTools{gap:5px}.cpTools .cpProfile{padding-inline:10px}}
 @media(max-width:1190px){.cpDock a{padding-inline:8px}.cpDock a:not([aria-current]):not(:last-child) svg{display:none}.cpTools #cpSoundToggle{display:none}}
 @media(max-width:650px){.cpTools .cpTheme{height:36px;min-width:36px}.cpTools .cpProfile{padding:0 10px}.cpTools .cpProfile svg{width:16px}#cpEitaaSupport{font-size:0!important;gap:0!important;width:44px;height:44px;justify-content:center;padding:0!important}}
 @media(max-width:410px){.cpProfile span{display:none}}
 `;
 document.head.append(style);
 [...dock.children].forEach((a,i)=>{a.textContent=a.textContent.replace('✦ ','');a.insertAdjacentHTML('afterbegin',icon(['home','cube','layers','tools','book','bag'][i]))});
 document.querySelectorAll('.mobilebar b').forEach((b,i)=>b.innerHTML=icon(['home','cube','heart','bag','user'][i]));
 $q('#cpHomeMenu').innerHTML=icon('menu');
 $q('.cpBasket').innerHTML=icon('bag');
 const help=$q('#cpEitaaSupport');
 if(help){help.innerHTML=icon('chat')+'پشتیبانی ایتا';help.setAttribute('aria-label','پشتیبانی ایتا')}
 document.querySelectorAll('.cpLink b').forEach(b=>b.innerHTML=icon(b.textContent==='↓'?'down':'arrow'));
 document.querySelectorAll('.cpThree small').forEach((a,i)=>{if(i>=3)a.innerHTML=icon(['star','bag','cube'][i-3])});
 const profile=box.querySelector('.cpProfile');
 function sync(){
  const user=typeof currentUser==='function'?currentUser():null;
  profile.innerHTML=icon('user')+'<span>'+(user?'حساب':'ورود')+'</span>';
  profile.setAttribute('aria-label',user?'حساب کاربری':'ورود به حساب');
  profile.onclick=()=>user?location.assign('dashboard.html'):$q('#accountOpen').click();
  box.querySelector('.cpAdminShortcut')?.remove();
  if(user?.role==='admin'||(user&&window.cpOfficeAdminId===user.id)){
   const a=document.createElement('a');a.href='dashboard.html#cpOffice';a.className='cpAdminShortcut';a.title='پنل مدیریت';a.setAttribute('aria-label',a.title);a.innerHTML=icon('grid');box.append(a)
  }
 }
 profile.innerHTML=icon('user')+'<span>ورود</span>';
 document.addEventListener('DOMContentLoaded',()=>{
  sync();
  const theme=$q('#themeSwitch'),wrap=document.createElement('div');
  wrap.className='cpTheme';theme.before(wrap);wrap.append(theme);
  for(const opt of theme.options||[])opt.textContent=opt.textContent.split(' ').pop();
  const draw=()=>{wrap.querySelector('svg')?.remove();wrap.insertAdjacentHTML('afterbegin',icon(({light:'sun',dark:'moon',nether:'cube',end:'star'})[document.documentElement.dataset.realm]||'moon'))};
  draw();new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-realm']});
 });
 for(const evt of ['cpSessionChecked','cpAccountChanged','cpSigned','cpAdminReady'])window.addEventListener(evt,sync);
})();

// Keyboard-accessible category shortcuts below the primary navigation.
(()=>{
 const dock=document.querySelector('.cpDock');
 if(!dock)return;
 const items=[
  [1,[['cube','همهٔ پلاگین‌ها','plugins.html'],['layers','دسته‌بندی‌ها','categories.html'],['star','محصولات اختصاصی','premium.html']]],
  [3,[['tools','ابزارهای سرور','tools.html'],['cube','سرورساز','builder.html'],['star','سرورساز هوشمند','index.html#craftAI']]],
  [4,[['book','راهنمای نصب','guide.html'],['layers','مقاله‌ها','articles.html'],['chat','سوالات متداول','guide.html#faq']]],
  [5,[['bag','فروشگاه','marketplace.html'],['user','سازندگان','creator.html'],['grid','پیگیری سفارش‌ها','dashboard.html#cpOrders']]]
 ];
 const css=document.createElement('style');css.textContent=`
 .cpDock{position:relative}
 .cpDock a{position:relative}
 .cpDrop{position:absolute;top:calc(100% + 10px);min-width:220px;padding:8px;background:var(--panel);color:var(--txt);border:1px solid var(--line);border-radius:20px;box-shadow:0 20px 55px #020e242b}
 .cpDrop:before{content:"";position:absolute;bottom:100%;height:14px;left:0;right:0}
 .cpDock .cpDrop a{display:flex;justify-content:start;padding:12px;gap:12px;color:var(--txt);background:none;border-radius:13px;font-size:13px}
 .cpDock .cpDrop a:is(:hover,:focus-visible){background:var(--mist)}
 .cpDock .cpDrop a .cpGlyph{display:block;color:var(--shine,var(--lime))}
 .cpDock .cpDrop a:focus-visible{outline:2px solid currentColor}
 .cpDock .cpHas:after{content:"";width:5px;height:5px;border-right:1.5px solid;border-bottom:1.5px solid;transform:rotate(45deg);margin:0 1px 3px 0;opacity:.65}
 .cpDock .cpHas[aria-expanded=true]:after{transform:rotate(225deg);margin-bottom:-2px}
 @media(max-width:1250px){.cpDock .cpHas:after{display:none}}
 `;document.head.append(css);
 const panel=document.createElement('div');panel.className='cpDrop';panel.hidden=true;panel.id='cpSubNav';dock.append(panel);
 let active;
 function close(){active?.setAttribute('aria-expanded','false');panel.hidden=true;active=null}
 for(const [index,links] of items){
  const a=dock.children[index];a.classList.add('cpHas');a.setAttribute('aria-controls',panel.id);a.setAttribute('aria-expanded','false');
  function open(){
   close();active=a;a.setAttribute('aria-expanded','true');
   panel.innerHTML=links.map(([i,t,url])=>'<a href="'+url+'">'+window.cpIcon(i)+t+'</a>').join('');
   panel.hidden=false;
   panel.style.left=Math.max(-28,Math.min(dock.clientWidth-panel.offsetWidth+28,a.offsetLeft+a.offsetWidth/2-panel.offsetWidth/2))+'px';
  }
  a.addEventListener('mouseenter',open);
  a.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();open();panel.firstElementChild.focus()}});
 }
 for(const a of dock.querySelectorAll(':scope>a:not(.cpHas)'))a.addEventListener('mouseenter',close);
 dock.addEventListener('mouseleave',()=>{if(!panel.contains(document.activeElement))close()});
 dock.addEventListener('focusout',e=>{if(!dock.contains(e.relatedTarget))close()});
 dock.addEventListener('keydown',e=>{if(e.key==='Escape'){active?.focus();close()}});
})();
