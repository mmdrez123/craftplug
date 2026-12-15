/* CraftPlug voice introduction — browser Persian speech, user initiated */
(()=>{
 const play=document.getElementById('cpVoicePlay'),mute=document.getElementById('cpVoiceMute'),status=document.getElementById('cpVoiceStatus');
 if(!play||!mute||!status)return;
 const intro='به CraftPlug خوش آمدی. اینجا می‌توانی پلاگین‌های کاربردی ماینکرفت را بر اساس امنیت، مدیریت، اقتصاد و گیم‌پلی پیدا کنی. مشخصات پلاگین‌ها را بررسی کن، آن‌ها را با هم مقایسه کن و برای انتخاب و نصب از راهنمای CraftAI کمک بگیر. پلاگین‌های رایگان از منابع اصلی سازندگان دریافت می‌شوند. محصولات اختصاصی و پرداخت آنلاین هنوز در حال آماده‌سازی هستند. امیدواریم با ابزارهای بهتر، سرور حرفه‌ای‌تری بسازی.';
 let muted=false;
 const supported=()=>('speechSynthesis' in window)&&('SpeechSynthesisUtterance' in window);
 function sayStatus(message){status.textContent=message;status.classList.add('show');}
 function resetPlay(){play.textContent='▶';play.setAttribute('aria-label','پخش معرفی سایت');}
 play.addEventListener('click',()=>{
  if(!supported()){sayStatus('پخش گفتار در این مرورگر پشتیبانی نمی‌شود.');return}
  if(window.speechSynthesis.speaking||window.speechSynthesis.pending){window.speechSynthesis.cancel();resetPlay();sayStatus('پخش معرفی متوقف شد.');return}
  if(muted){sayStatus('ابتدا صدا را از حالت بی‌صدا خارج کن.');return}
  const utterance=new SpeechSynthesisUtterance(intro);
  utterance.lang='fa-IR';utterance.rate=.92;utterance.pitch=1;utterance.volume=1;
  const voices=window.speechSynthesis.getVoices();
  const faVoice=voices.find(v=>/^fa([-_]|$)/i.test(v.lang))||voices.find(v=>/persian|farsi/i.test(v.name));
  if(faVoice)utterance.voice=faVoice;
  utterance.onstart=()=>{play.textContent='Ⅱ';play.setAttribute('aria-label','توقف معرفی');sayStatus('در حال معرفی CraftPlug…')};
  utterance.onend=()=>{resetPlay();sayStatus('معرفی به پایان رسید.')};
  utterance.onerror=()=>{resetPlay();sayStatus('صدای فارسی روی این دستگاه در دسترس نیست یا پخش متوقف شد.')};
  window.speechSynthesis.cancel();window.speechSynthesis.speak(utterance);
 });
 mute.addEventListener('click',()=>{
  muted=!muted;mute.setAttribute('aria-pressed',String(muted));mute.textContent=muted?'🔇':'🔊';mute.setAttribute('aria-label',muted?'وصل کردن صدا':'قطع صدا');
  if(muted&&supported()){window.speechSynthesis.cancel();resetPlay();sayStatus('صدا قطع شد.')}
  else sayStatus('صدا وصل شد؛ برای شنیدن معرفی، پخش را بزن.');
 });
})();
