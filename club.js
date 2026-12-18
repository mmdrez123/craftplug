const cpPlusKey='craftplug-plus-interest-v1';function cpPlusDraw(){const on=cpReadLocal(cpPlusKey,false)===true;$('cpPlusInterest').textContent=on?'حذف علاقه‌مندی':'ذخیره علاقه‌مندی به Plus';$('cpPlusInterest').setAttribute('aria-pressed',String(on));$('cpPlusStatus').textContent=on?'علاقه‌مندی محلی ذخیره شده؛ اشتراک فعال نیست.':'علاقه‌مندی فقط در همین مرورگر ذخیره می‌شود.'}
$('cpPlusInterest').onclick=()=>{if(cpWriteLocal(cpPlusKey,!cpReadLocal(cpPlusKey,false)))cpPlusDraw();else $('cpPlusStatus').textContent='ذخیره محلی ممکن نیست.'};cpPlusDraw();

(()=>{
const get=id=>document.getElementById(id), num=n=>Number(n).toLocaleString('fa-IR'),
prizes=[10,40,15,75,20,50,25,100],colors=[['نعنایی',0,'#52e0bf'],['طلایی',10,'#ffcb65'],['یاسی',50,'#ceacff'],['صورتی',100,'#ff9bce']],
day=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Tehran'}),
key=()=>{const u=currentUser();return u?'cp-club-v1:'+(u.id??u.email??u.username):null},
read=k=>k?cpReadLocal(k,{xp:0,log:[]}):{xp:0,log:[]},
spin=get('cpSpin'),result=get('cpResult'),status=get('cpJoinStatus');
let running='',turn=0,prev='';
prizes.forEach((v,i)=>{const b=document.createElement('b');b.style.transform='rotate('+i*45+'deg)';b.textContent=num(v);get('cpDisc').append(b)});
function paint(){
 const u=currentUser(),k=key(),a=read(k),done=a.day===day(),busy=!!running;
 prev=JSON.stringify([k,day()]);get('cpWho').textContent=u?'سلام، '+u.username:'پنل کاربری';
 get('cpBalance').textContent=k?num(a.xp)+' XP':'—';
 get('cpLevel').textContent=k?num(1+Math.floor(a.xp/100)):'—';
 get('cpTier').textContent=u?'سطح '+num(1+Math.floor(a.xp/100))+' • '+num(a.xp)+' امتیاز • '+num(100-a.xp%100)+' تا سطح بعدی':accountRestore?'در حال بررسی ورود…':'برای گرفتن جایزه وارد شو.';
 get('cpBar').value=a.xp%100;
 get('plus').style.setProperty('--glow',(colors[a.color]||colors[0])[2]);
 get('cpColors').replaceChildren();
 colors.forEach(([label,min,hex],i)=>{const b=document.createElement('button');b.textContent=label+(min>a.xp?' · '+num(min)+' XP':'');b.disabled=!k||min>a.xp||busy;b.setAttribute('aria-pressed',String((a.color||0)===i));b.onclick=()=>{if(k!==key())return paint();const v=read(k);if(v.xp>=min&&cpWriteLocal(k,{...v,color:i}))paint()};get('cpColors').append(b)});
 get('cpHistory').replaceChildren();for(const item of a.log){const li=document.createElement('li');li.textContent=item.date+' — '+num(item.points)+' امتیاز';get('cpHistory').append(li)}
 if(!a.log.length)get('cpHistory').textContent='هنوز جایزه‌ای نگرفتی.';
 spin.disabled=busy||done||(!u&&!!accountRestore);spin.textContent=busy?'در حال چرخش…':done?'فردا دوباره بیا':u?'گردونه رو بچرخون':'ورود برای چرخاندن';
 result.textContent=done?'جایزه امروزت '+num(a.log[0]?.points||0)+' امتیازه. نوبت بعدی نیمه‌شب به وقت تهران.':'جایزه امروز بین ۱۰ تا ۱۰۰ امتیازه.';
 status.textContent=a.ticket?'درخواست قبلی • کد پیگیری '+num(a.ticket):'پرداخت آنلاین فعلاً غیرفعاله.';
}
function applyScore(score){
 const k=key();if(!k)return
 const prev=read(k),log=prev.log||[]
 if(score.day&&score.day!==prev.day)log.unshift({date:score.day,points:score.prize})
 if(score.day&&!log.length)log.push({date:score.day,points:score.prize})
 cpWriteLocal(k,{...prev,xp:score.xp,day:score.day,log:log.slice(0,12)})
 paint()
}
window.addEventListener('cpScore',event=>applyScore(event.detail))
spin.onclick=async()=>{
 const k=key();if(!k)return get('accountOpen').click();if(running)return;
 const play=async()=>{if(key()!==k)return paint();const a=read(k);if(a.day===day())return paint();
 spin.disabled=true;
 let response
 try{response=await window.cpOfficeAPI.call('/spin',{})}
 catch(err){paint();result.textContent=err.message;return}
 if(key()!==k)return paint()
 const {i,score}=response,points=score.prize
 applyScore(score)
 running=k;spin.disabled=true;spin.textContent='در حال چرخش…';result.textContent='';get('cpColors').querySelectorAll('button').forEach(b=>b.disabled=true);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 turn+=1800+(360-i*45-turn%360)%360;get('cpDisc').style.transitionDuration=reduce?'0s':'3s';get('cpDisc').style.transform='rotate('+turn+'deg)';
 setTimeout(()=>{running='';paint();const box=document.createElement('div');box.className='reward-box';box.innerHTML='<i></i><strong>+'+num(points)+'</strong>';box.setAttribute('aria-hidden','true');result.before(box);setTimeout(()=>box.remove(),4200)},reduce?0:3040)};
 if(navigator.locks)await navigator.locks.request(k,play);else play()
};
window.addEventListener('cpSigned',paint);window.addEventListener('cpSessionChecked',paint);window.addEventListener('storage',e=>{if(e.key===key())paint()});
setInterval(()=>{if(prev!==JSON.stringify([key(),day()]))paint()},1500);paint()
})();
