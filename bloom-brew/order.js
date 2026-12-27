(()=>{
const by=id=>document.getElementById(id), bag=by('bag'), products=Object.values(catalog).flat();
const local=location.protocol==='file:',key='bloom-bag:'+location.pathname.split('/').slice(0,-1).join('/');
let qty=[];
function read(){
 let raw;
 try{raw=JSON.parse(local?new URLSearchParams(location.search).get('bag'):localStorage.getItem(key))}catch{}
 qty=products.map((_,i)=>Number.isInteger(raw?.[i])&&raw[i]>0&&raw[i]<=99?raw[i]:0);
}
const cards=[];
document.querySelectorAll('.board').forEach(board=>{
 const category=board.querySelector('h2').textContent;
 board.querySelectorAll('.item').forEach((item,j)=>{
  const product=catalog[category][j], i=products.indexOf(product);
  item.querySelector('strong').textContent=product[0];
  item.querySelector('.heading span').textContent='₹'+product[1];
  item.querySelector('p').textContent=product[2];
  const box=document.createElement('div');
  box.className='controls';item.append(box);cards.push([box,i]);
 });
});
function adjust(i,d){
 qty[i]=Math.min(99,Math.max(0,qty[i]+d));
 try{
 if(local)history.replaceState(null,'','?bag='+encodeURIComponent(JSON.stringify(qty))+location.hash);
 else localStorage.setItem(key,JSON.stringify(qty));
 }catch{}
 paint();
}
function controls(box,i){
 box.replaceChildren();
 function button(text,label,d){
 const b=document.createElement('button');b.type='button';b.textContent=text;
 b.setAttribute('aria-label',label+' '+products[i][0]);b.disabled=d>0&&qty[i]>=99;
 b.onclick=()=>{adjust(i,d);if(box.isConnected)box.querySelector(d>0?'button:last-child':'button')?.focus({preventScroll:true})};
 box.append(b);
 }
 if(!qty[i])button('+ Add','Add',1);
 else{button('−','Decrease',-1);box.append(String(qty[i]));button('+','Increase',1)}
}
let total;
function paint(){
 if(local)document.querySelectorAll('a[href*=".html"]').forEach(a=>{
 const url=new URL(a.href);url.searchParams.set('bag',JSON.stringify(qty));a.href=url.href;
 });
 const count=qty.reduce((a,b)=>a+b,0);
 by('count').textContent=count;
 by('blank').hidden=!!count;by('checkout').hidden=!count;
 cards.forEach(([box,i])=>controls(box,i));
 total=0;by('lines').replaceChildren();
 products.forEach(([name,price],i)=>{
 if(!qty[i])return;
 total+=price*qty[i];
 const line=document.createElement('div');line.className='orderLine';
 const title=document.createElement('strong');title.textContent=name;
 const box=document.createElement('div');box.className='controls';controls(box,i);
 const cost=document.createElement('span');cost.textContent='₹'+price*qty[i];
 line.append(title,box,cost);by('lines').append(line);
 });
 by('amount').textContent='₹'+total;
}
read();paint();
window.addEventListener('pageshow',()=>{read();paint()});
window.addEventListener('storage',e=>{if(e.key===key){read();paint()}});
document.querySelector('.cart').onclick=()=>{bag.showModal();bag.scrollTop=0};
by('exitBag').onclick=()=>bag.close();
by('more').onclick=()=>{bag.close();if(!by('search'))by('blank').querySelector('a').click()};
bag.onclick=e=>{if(e.target===bag)bag.close()};
by('checkout').onsubmit=e=>{
 e.preventDefault();
 if(!total)return;
 const message=['Bloom Brew | Pickup request','Name: '+by('guest').value.trim(),'Preferred pickup: '+by('time').value,'',...products.map(([n,p],i)=>qty[i]?qty[i]+' × '+n+' — ₹'+qty[i]*p:'').filter(Boolean),'Total: ₹'+total,'Payment: At counter'];
 if(by('notes').value.trim())message.push('Notes: '+by('notes').value.trim());
 message.push('Please confirm availability and pickup time.');
 window.open('https://wa.me/'+cafeNumber+'?text='+encodeURIComponent(message.join('\n')),'_blank','noopener,noreferrer');
};
})();
