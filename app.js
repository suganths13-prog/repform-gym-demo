// Set the club's WhatsApp number with country code and digits only to enable enquiries.
const whatsapp = "";
const programs=[
 ['Strength','Learn the big lifts and build a steady barbell routine.','Maya Rao','Squats, presses and first-time lifters.',60],
 ['Conditioning','Alternate short sprints with circuits that build endurance.','Arjun Dev','Running technique and interval training.',45],
 ['Mobility','Work through guided stretches for your hips, back and shoulders.','Tara Sen','Active recovery and controlled movement.',45]
];
const plans=[['Base',1499,'Open gym access','Equipment induction','Locker room access'],['Club',2499,'Everything in Base','Unlimited group classes','Monthly coach review'],['Elite',4999,'Everything in Club','4 private sessions / month','Personal training plan']];
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Kolkata'});
const weekday=d=>(new Date(d+'T12:00:00Z').getUTCDay()+6)%7;
const shift=(d,n)=>new Date(Date.parse(d+'T12:00:00Z')+86400000*n).toISOString().slice(0,10);
const weekdays=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const schedule=d=>(d===6?['08:00','10:00','16:00']:d===5?['07:00','10:00','17:00']:['06:30','08:00','18:30']).map((time,i)=>({time,p:(d+i)%3}));
let photo=0;
function slide(step){
 photo=(photo+step+4)%4;
 $('.hero').style.setProperty('--photo','url('+(photo?'p'+(photo-1):'hero')+'.webp)');
 $('#number').textContent='0'+(photo+1);
}
if($('#next'))$('#next').onclick=()=>slide(1);if($('#prev'))$('#prev').onclick=()=>slide(-1);
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
$('header').addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
programs.forEach(([title,desc,name,bio,min],i)=>{
 if($('#cards'))$('#cards').innerHTML+='<article class="card" style="--bg:url(p'+i+'.webp)"><div class="kicker">0'+(i+1)+' / '+min+' min</div><h3>'+title+'</h3><p>'+desc+'</p><button data-program="'+i+'">Try this class <span>↗</span></button></article>';
 if($('#team'))$('#team').innerHTML+='<article class="coach"><div class="kicker">'+title+'</div><h3>'+name+'</h3><p>'+bio+'</p></article>';
});
function prices(annual){
 all('#billing button').forEach((b,i)=>b.setAttribute('aria-pressed',i===annual));
 $('#prices').innerHTML=plans.map(([name,cost,...items],i)=>'<article class="plan"><div class="kicker">'+(i===1?'Most popular':'Plan 0'+(i+1))+'</div><h3>'+name+'</h3><strong>₹'+Math.round(cost*(annual?9.6:1)).toLocaleString('en-IN')+'</strong> / '+(annual?'year':'month')+'<ul>'+items.map(t=>'<li>'+t+'</li>').join('')+'</ul><button data-plan="'+(i+1)+'" class="'+(i===1?'':'outline')+'">Try '+name+' ↗</button></article>').join('');
}
all('#billing button').forEach((b,i)=>b.onclick=()=>prices(i));if($('#prices'))prices(0);
if($('#days'))$('#days').innerHTML=weekdays.map(d=>'<button>'+d+'</button>').join('');
function sessions(d){
 all('#days button').forEach((b,i)=>b.setAttribute('aria-pressed',i===d));
 $('#sessions').innerHTML=schedule(d).map(({time,p})=>'<div class="line"><strong>'+time+' · '+programs[p][4]+' min</strong><b>'+programs[p][0]+'</b><span>'+programs[p][2]+'</span><button data-day="'+d+'" data-program="'+p+'">Plan visit ↗</button></div>').join('');
}
all('#days button').forEach((b,i)=>b.onclick=()=>sessions(i));if($('#days'))sessions(weekday(today));

const params=new URLSearchParams(location.search);
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-program],[data-plan]');if(!b)return;
 const q=new URLSearchParams(b.dataset);
 if(params.has('club'))q.set('club',params.get('club'));
 location.href='trial.html?'+q;
});
if($('#trial')){
const date=$('#date'),slot=$('#slot'),interest=$('#interest');
date.min=shift(today,1);
function slots(){
 slot.replaceChildren();
 if(date.value&&date.validity.valid)schedule(weekday(date.value)).forEach(({time,p})=>slot.add(new Option(time+' · '+programs[p][0],p)));
 slot.required=true;
}
date.oninput=slots;

const branch=$('#branch');
if([...branch.options].some(o=>o.value===params.get('club')))branch.value=params.get('club');
const name=()=>branch.selectedOptions[0].text;
const plan=Number(params.get('plan')),day=Number(params.get('day'));
if(interest.options[plan])interest.selectedIndex=plan;
date.value=params.has('day')&&Number.isInteger(day)&&day>=0&&day<=6?shift(today,(day-weekday(today)+7)%7||7):date.min;
slots();
if(['0','1','2'].includes(params.get('program')))slot.value=params.get('program');
$('form').oninput=()=>{$('output').textContent=''};
function info(){
 const p=+slot.value,time=schedule(weekday(date.value)).find(s=>s.p===p).time;
 return {start:new Date(date.value+'T'+time+':00+05:30'),title:programs[p][0],duration:programs[p][4],time};
}
if(/^\d{8,15}$/.test(whatsapp)){
 $('#notice').textContent='Ask the club to confirm availability on WhatsApp. A calendar reminder alone does not reserve a place.';
 $('#send').hidden=false;$('#send').href='#';
 $('#send').onclick=e=>{e.preventDefault();if(!$('form').reportValidity())return;
 const {title,time}=info();window.open('https://wa.me/'+whatsapp+'?text='+encodeURIComponent('Hi Repform '+name()+', is a '+title+' trial available on '+date.value+' at '+time+' IST? My interest is '+interest.value+'.'),'_blank','noopener')};
}
$('form').onsubmit=e=>{
 e.preventDefault();
 const {start,title,duration}=info(),stamp=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
 const calendar=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Repform//Visit//EN','BEGIN:VEVENT','UID:'+stamp(start)+branch.value+'@repform.example','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(start),'DTEND:'+stamp(new Date(+start+60000*duration)),'LOCATION:'+name().replace(',',' -'),'SUMMARY:Repform '+title+' trial (unconfirmed)','DESCRIPTION:Personal reminder only. Interest - '+interest.value,'STATUS:TENTATIVE','END:VEVENT','END:VCALENDAR',''].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([calendar],{type:'text/calendar'}));a.download='Repform-trial.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 $('output').textContent='Open the .ics file in your calendar. This is a reminder only.';
};
}
if($('#search')){
 let city='All cities';
 const query=$('#query'),filters=all('#filters button');
 function update(){
  const words=query.value.trim().toLowerCase().replace(/bangalore/g,'bengaluru').split(/[ ,]+/);
  let count=0;
  for(const card of all('.place')){
   card.hidden=!(city==='All cities'||city===card.dataset.city)||!words.every(w=>card.dataset.search.toLowerCase().includes(w));
   if(!card.hidden)count++;
  }
  $('#count').textContent=count?count+(count===1?' club':' clubs'):'No clubs found. Try another city or clear your search.';
  $('#reset').hidden=count===4;
  filters.forEach(b=>b.setAttribute('aria-pressed',b.textContent===city));
 }
 filters.forEach(b=>b.onclick=()=>{city=b.textContent;query.value='';update()});
 query.oninput=update;
 $('#search').onsubmit=e=>{e.preventDefault();update()};
 $('#reset').onclick=()=>{filters[0].click();query.focus()};
 update();
}
if($('#partner'))$('#partner').onsubmit=e=>{
 e.preventDefault();
 const city=$('#partner input').value.trim();
 if(!city)return $('#partner input').focus();
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob(['Repform club proposal — discussion draft\nCity: '+city+'\nProperty: '+$('#partner select').value+'\n\nPrepare for your meeting\n1. Proposed neighbourhood and nearby transport\n2. Floor plan and lease terms\n3. Training equipment and staffing needs\n4. Proposed opening timeline\n\nSample only. No application has been submitted.'],{type:'text/plain'}));
 a.download='Club-proposal.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
};
