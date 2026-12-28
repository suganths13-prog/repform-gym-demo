const $=s=>document.querySelector(s), main=$('main'),panel=$('#panel');
const iconPaths={
 bag:'<path d="M4 7h16l1 14H3L4 7Z M8 9V6a4 4 0 0 1 8 0v3"/>',
 heart:'<path d="M12 21 3.5 12.4C-2 6.4 6 0 12 6.3 18 0 26 6.4 20.5 12.4Z"/>',
 search:'<circle cx="10" cy="10" r="7.5"/><path d="m16 16 6 6"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
 ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r=".7"/>',
 truck:'<path d="M3 17H1V5h13v12H8m6-9h5l4 5v4h-2m-5 0h-2"/><circle cx="5.5" cy="17.5" r="2.5"/><circle cx="18.5" cy="17.5" r="2.5"/>',
 left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',menu:'<path d="M2 5h20M2 12h20M2 19h20"/>',x:'<path d="M5 5l14 14M5 19 19 5"/>',
 phone:'<path d="m8 3 2 5-3 2q2 5 7 7l2-3 5 2v4q-1 2-5 1Q5 17 3 7 2 2 8 3Z"/>'
};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${iconPaths[k]}</svg>`;
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const get=id=>products.find(p=>p.id===id);
function read(k){try{let v=JSON.parse(localStorage.getItem('zenso.v1.'+k));return Array.isArray(v)?v:[]}catch{return []}}
let bag=read('bag').filter(r=>r&&get(r.id)?.sizes.includes(r.size)&&Number.isInteger(r.qty)&&r.qty>0&&r.qty<=20);
let saved=read('saved').filter(get), address={}, slide=0, timer, selected='', query='', sizeFilter='', sort='featured';
const count=()=>bag.reduce((a,r)=>a+r.qty,0);
const logo=`<a href="#home" aria-label="Zenso home" class="logo"><svg viewBox="0 0 147 35" aria-hidden="true"><path fill="currentColor" stroke="none" d="M4 3H36L11 27H30L26 32H-1L23 8H0Z"/><text x="31" y="32" font-family="Arial,sans-serif" font-size="39" font-weight="900" letter-spacing=".1" fill="currentColor" stroke="currentColor" stroke-width="1">ENSO</text></svg></a>`;
const cats=Object.fromEntries(categories.map(([k,v])=>[k,v]));
const labels={all:'Shop all',new:'Featured',...cats,racing:'The motorsport edit',wash:'Acid wash',denim:'Denim',saved:'Wishlist',search:'Search'};
const nav=['all',...Object.keys(cats)];
const links=keys=>keys.map(k=>`<a href="#shop/${k}">${labels[k]}</a>`).join('');
const wa=(msg)=>'https://wa.me/'+store.phone+'?text='+encodeURIComponent(msg);
const social=`<a href="${store.instagram}" target="_blank" rel="noopener">${icon('ig')} @zenso_ofcl</a>`;
$('#utility').innerHTML=`<div class="wrap"><a href="#store">${icon('pin')} Somanur, Coimbatore</a><span>${icon('truck')} Shipping across India</span>${social}</div>`;
function header(){
 $('header').innerHTML=`<div class="wrap head"><button aria-label="Open navigation" data-action="menu" class="menuBtn">${icon('menu')}</button>${logo}<nav>${links(nav)}<a href="#looks">Looks</a></nav><div class="tools"><button data-action="search" aria-label="Search">${icon('search')}</button><a href="#shop/saved" aria-label="Wishlist, ${saved.length} saved">${icon('heart')}${saved.length?'<b>'+saved.length+'</b>':''}</a><button data-action="bag" aria-label="Shopping bag, ${count()} items">${icon('bag')}${count()?'<b>'+count()+'</b>':''}</button></div></div>`;
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash===location.hash)a.setAttribute('aria-current','page')})
}
$('footer').innerHTML=`<div class="wrap foot"><div>${logo}<p>Men’s wear from Somanur, Coimbatore.</p>${social}</div><div><h3>Collections</h3>${links(['new','racing','denim','wash'])}<a href="#looks">Shop the look</a></div><div><h3>Shopping</h3>${links(['all','saved'])}<button data-action="bag">Shopping bag</button><a href="#help">Orders & delivery</a></div><div><h3>Visit Zenso</h3><a href="#store">${store.address}</a><a href="tel:+${store.phone}">+91 97873 20707</a></div></div><div class="wrap credits">© Zenso Men’s Wear <span>AI images and 3D previews are illustrative. Confirm current colours, prices and stock with the store.</span></div>`;
function persist(){
 try{localStorage.setItem('zenso.v1.bag',JSON.stringify(bag));localStorage.setItem('zenso.v1.saved',JSON.stringify(saved))}catch{}
 if(!bag.length)address={};header()
}
function toast(t){clearTimeout(timer);$('#toast').textContent=t;$('#toast').classList.add('on');timer=setTimeout(()=>$('#toast').classList.remove('on'),2100)}
function dialog(title,html){
 panel.innerHTML=`<div class="panelHead"><h2>${title}</h2><button aria-label="Close" data-action="close">${icon('x')}</button></div>${html}`;
 if(!panel.open)panel.showModal();panel.scrollTop=0
}
const photo=(id,name)=>`<img loading="lazy" width="376" height="504" alt="${esc(name)}" src="media/${id}.webp">`;
const heart=p=>`<button class="heart" aria-pressed="${saved.includes(p.id)}" data-heart="${p.id}" aria-label="Save ${p.name}">${icon('heart')}</button>`;
function cards(items){return `<div class="cards">${items.map(p=>`<article><a href="#item/${p.id}"><div class="photo">${photo(p.id,"")}</div><h3>${p.name}</h3><span>${p.color}</span></a>${heart(p)}</article>`).join('')}</div>`}
const exhibits=[
 ['a2','The motorsport edit','Off the <i>Track</i>','Shop jackets','jackets'],
 ['a7','The graphic edit','Tidal <i>Wave</i>','Shop T-shirts','tees'],
 ['c0','The shirting edit','Fine <i>Lines</i>','Shop shirts','shirts']
];
let disposeModel=null;
function unmount(){if(disposeModel)disposeModel();disposeModel=null}
function studio(p){
 return `<div class="studio">
 <div class="ground"></div>
 <canvas role="img" tabindex="0" aria-label="3D illustration of ${p.name}. Drag or use the left and right arrows to rotate. Space pauses motion."></canvas>
 <div class="spinHint"><svg viewBox="0 0 36 24" aria-hidden="true"><path d="M8 6c-3 1-6 3-6 6 0 4 7 7 16 7s16-3 16-7-7-7-16-7h-5m5-4-5 4 5 4"/></svg>Drag to rotate</div><button class="flip" aria-label="Turn garment 180 degrees" title="Turn garment 180 degrees">180°</button><button class="motion" aria-label="Pause rotation"></button></div>`
}
function banner(){
 unmount();
 const [id,tag,title,cta,key]=exhibits[slide],p=get(id);
 $('#hero').innerHTML=`<div class="set set${slide}"><div class="copy"><div class="eyebrow">${tag}</div><h1>${title}</h1><div class="heroActions"><a class="btn" href="#shop/${key}">${cta}</a><a class="under" href="#item/${p.id}">View style</a></div></div>
 ${studio(p)}
 <div class="heroFoot"><div class="ticks">${exhibits.map(([k],i)=>`<button data-slide="${i}" title="${get(k).name}" aria-label="Show ${get(k).name}" aria-pressed="${i===slide}">${photo(k,'')}</button>`).join('')}</div></div></div>`;
 disposeModel=ZensoStudio.mount($('.studio'),slide)
}
function home(){
 main.innerHTML=`<section id="hero" aria-label="Featured collections" aria-roledescription="carousel"></section>
 <section class="wrap categories"><h2>Shop by Category</h2><div class="tiles">${categories.map(([k,v,id])=>`<a href="#shop/${k}"><div class="photo">${photo(id,"")}</div><span>${v}</span><small>${products.filter(p=>p.cat===k).length} styles</small></a>`).join('')}</div></section>
 <section class="wrap block"><div class="bar"><h2>Featured Styles</h2><a class="under" href="#shop/new">View all</a></div>${cards(['h2','a2','h3','f4'].map(get))}</section>
 <section class="feature"><img src="media/linen.webp" loading="lazy" alt="Relaxed shirt in olive"><div><h2>The Shirt Edit</h2><a class="btn white" href="#shop/shirts">Explore shirts</a></div></section>
 <section class="wrap block"><div class="bar"><h2>Shop the Look</h2><a class="under" href="#looks">All six looks</a></div>${lookGrid(looks.slice(0,3))}</section>
 <section class="wrap block"><div class="bar"><h2>Off Duty</h2><a href="#shop/all" class="under">Shop all</a></div>${cards(['f2','g7','a3','h6'].map(get))}</section>`;
 banner();
}
const trail=t=>`<div class="trail"><a href="#home">Home</a> / ${t}</div>`;
const lookGrid=list=>`<div class="lookGrid">${list.map(([name,top,bottom,desc])=>`<div class="outfit"><div>${[top,bottom].map(id=>`<a href="#item/${id}"><div class="photo">${photo(id,'')}</div><span>${get(id).name}</span></a>`).join('')}</div><h3>${name}</h3><p>${desc}</p></div>`).join('')}</div>`;
function outfitPage(){
 main.innerHTML=`<section class="wrap page">${trail('Shop the look')}<h1>Shop the Look</h1><p class="intro">Six pairings inspired by Zenso’s collection. Choose either piece to select your size.</p>${lookGrid(looks)}</section>`;
}
const cleanText=s=>s.toLowerCase().replace(/\bt[ -]?shirts?\b/g,'tee').replace(/trackpants?/g,'track pants').replace(/[-–]/g,' ').replace(/\s+/g,' ').trim();
const tagsFor=p=>facets[p.cat].filter(([,ids])=>ids.split(' ').includes(p.id)).map(([name])=>name);
const tokens=p=>cleanText([p.name,p.color,cats[p.cat],p.edit,p.desc,aliases[p.id]||'',...tagsFor(p),p.cat==='bottoms'?'pants':'',p.cat==='tees'?'tees':'',p.edit==='embroidery'?'embroidered':''].join(' '));
function catalogue(key){
 const groups=facets[key]||[];
 let active=-1;
 const categoryLinks=['all',...Object.keys(cats)].map(k=>`<a href="#shop/${k}" ${key===k?'aria-current="page"':''}>${labels[k]}</a>`).join('');
 const list=products.filter(p=>key==='saved'?saved.includes(p.id):key==='new'?p.fresh:key==='all'||key==='search'||key===p.cat||key===p.edit);
 const avail=[...new Set(list.flatMap(p=>p.sizes))].sort((a,b)=>'S M L XL XXL 28 30 32 34 36'.split(' ').indexOf(a)-'S M L XL XXL 28 30 32 34 36'.split(' ').indexOf(b));
 main.innerHTML=`<section class="wrap page">${trail(labels[key])}<h1>${labels[key]}</h1><div class="chiprow">${categoryLinks}<a href="#looks">Shop the look</a></div>
 ${groups.length?`<div class="facets" role="group" aria-label="Filter by style">${[['All'],...groups].map(([name],i)=>`<button data-facet="${i-1}" aria-pressed="${i===0}">${name}</button>`).join('')}</div>`:''}<div class="filters"><label class="search">${icon('search')}<input type="search" id="q" aria-label="Search styles" placeholder="Search styles, fabrics or colours" value="${esc(query)}"></label><select aria-label="Filter size" id="sizes"><option value="">All sizes</option>${avail.map(s=>'<option>'+s+'</option>').join('')}</select><select aria-label="Sort" id="sort"><option value="featured">Featured</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option></select></div>
 <div id="results"></div></section>`;
 const update=()=>{
  const words=cleanText(query).split(' ');
  let found=list.filter(p=>(active===-1||groups[active][1].split(' ').includes(p.id))&&(!sizeFilter||p.sizes.includes(sizeFilter))&&words.every(word=>tokens(p).includes(word)));
  if(sort!=='featured')found.sort((a,b)=>a.name.localeCompare(b.name)*(sort==='az'?1:-1));
  $('#results').innerHTML=`<div class="bar summary"><p class="meta" role="status">${found.length} style${found.length===1?'':'s'} · Prices on request</p>${(active>=0||sizeFilter||query)?'<button class="under" data-action="clear">Clear filters</button>':''}</div>`+(found.length?cards(found):`<div class="empty">${list.length?'No matching styles. Try another size or style.':'Tap the heart on a style to save it here.<br><a class="btn" href="#shop/all">Browse styles</a>'}</div>`)
 };
 if(groups.length)$('.facets').onclick=e=>{let btn=e.target.closest('[data-facet]');if(!btn)return;active=+btn.dataset.facet;document.querySelectorAll('[data-facet]').forEach(b=>b.setAttribute('aria-pressed',b===btn));update()};
 $('#q').oninput=e=>{query=e.target.value;update()};$('#sizes').onchange=e=>{sizeFilter=e.target.value;update()};$('#sort').onchange=e=>{sort=e.target.value;update()};$('#sizes').value=sizeFilter;$('#sort').value=sort;update();
 if(key==='search')$('#q').focus({preventScroll:true})
}
function item(p){
 selected='';const paired=looks.find(([,a,b])=>p.id===a||p.id===b);
 const match=paired&&get(paired[1]===p.id?paired[2]:paired[1]);
 let related=products.filter(v=>v.id!==p.id).sort((a,b)=>(b.cat===p.cat)*2+(b.edit===p.edit)-(a.cat===p.cat)*2-(a.edit===p.edit)).slice(0,4);
 main.innerHTML=`<section class="wrap page">${trail(`<a href="#shop/${p.cat}">${cats[p.cat]}</a> / ${p.name}`)}
 <div class="detail"><div class="productPic">${photo(p.id,p.name)}${heart(p)}${exhibits.some(([k])=>p.id===k)?'<button class="mode" data-view="3d">View in 3D</button>':''}</div><div class="details">
 <div class="eyebrow">${cats[p.cat]}</div><h1>${p.name}</h1><p>${p.desc}</p><p><b>Shown in ${p.color.toLowerCase()}</b></p>
 <div class="bar"><b>${p.fit==='waist'?'Waist (inches)':'Select size'}</b><button class="under" data-action="fit">Size help</button></div>
 <div class="sizes">${p.sizes.map(s=>`<button data-size="${s}" aria-pressed="false">${s}</button>`).join('')}</div>
 <div id="warning" role="alert"></div><button data-add="${p.id}" class="btn fill">Add to bag</button>
 <a class="btn outline fill" href="${wa('Hello Zenso, could you share the current price, actual photos and available sizes for '+p.name+' ('+p.color+')?')}" target="_blank" rel="noopener">Ask for price on WhatsApp</a>
 <p class="meta">Illustrative styling only. Zenso confirms the exact design, available sizes, price and shipping fee before you pay.</p>
 ${match?`<a class="pair" href="#item/${match.id}">${photo(match.id,match.name)}<div><span class="eyebrow">Wear with</span><br>${match.name}</div>${icon('right')}</a>`:''}
 <details><summary>Parcel delivery across India</summary><p>Add your address in the bag and review your request. Send it on WhatsApp for the shop to confirm stock, total cost and dispatch date.</p></details>
 </div></div><div class="block"><h2>You may also like</h2>${cards(related)}</div></section>`
}
function showBag(){
 dialog('Shopping bag ('+count()+')',bag.length?`<div class="lines">${bag.map(({id,size,qty},i)=>{let p=get(id);return `<div class="line">${photo(id,p.name)}<div><a href="#item/${id}"><strong>${p.name}</strong></a><p>${p.color} · Size ${size}</p><div class="qty"><button data-qty="-1" data-i="${i}" aria-label="Decrease quantity" ${qty===1?'disabled':''}>−</button>${qty}<button data-qty="1" data-i="${i}" aria-label="Increase quantity" ${qty>=20?'disabled':''}>+</button></div></div><button data-remove="${i}" aria-label="Remove ${p.name}">${icon('x')}</button></div>`}).join('')}</div>
 <p>Price and parcel charges will be confirmed by Zenso on WhatsApp.</p><button class="btn fill" data-action="address">${address.full?'Review delivery address':'Add delivery address'}</button><button class="btn fill outline" data-action="close">Continue shopping</button>`:`<div class="empty">Your bag is empty.<br><a class="btn" href="#shop/all">Browse styles</a></div>`)
}
const states='Andaman and Nicobar Islands|Andhra Pradesh|Arunachal Pradesh|Assam|Bihar|Chandigarh|Chhattisgarh|Dadra and Nagar Haveli and Daman and Diu|Delhi|Goa|Gujarat|Haryana|Himachal Pradesh|Jammu and Kashmir|Jharkhand|Karnataka|Kerala|Ladakh|Lakshadweep|Madhya Pradesh|Maharashtra|Manipur|Meghalaya|Mizoram|Nagaland|Odisha|Puducherry|Punjab|Rajasthan|Sikkim|Tamil Nadu|Telangana|Tripura|Uttar Pradesh|Uttarakhand|West Bengal'.split('|');
function shipping(){
 if(!bag.length)return showBag();
 const field=(k,label,auto,attr='',optional=false)=>`<label>${label}<input name="${k}" autocomplete="${auto}" value="${esc(address[k])}" ${attr||'maxlength="90"'} ${optional?'':'required'}></label>`;
 dialog('Delivery address',`<div class="steps"><button data-action="bag">Bag</button> / <b>Address</b> / Review</div><form id="delivery">
 ${field('full','Full name','name','maxlength="60" minlength="2"')}
 ${field('phone','Mobile number (+91)','tel-national','type="tel" inputmode="numeric" pattern="[6-9][0-9]{9}" maxlength="10" placeholder="10-digit mobile number" title="Enter a 10-digit Indian mobile number without +91"')}
 ${field('street','House or flat number, street','address-line1')}
 ${field('area','Area or locality','address-line2')}
 ${field('landmark','Landmark (optional)','address-line3','',true)}
 <div class="two">${field('city','Town or city','address-level2')}${field('pin','PIN code','postal-code','inputmode="numeric" pattern="[1-9][0-9]{5}" placeholder="6 digits" maxlength="6" title="Enter a six-digit PIN beginning with 1–9"')}</div>
 <label>State or union territory<select required name="state" autocomplete="address-level1"><option value="">Select state</option>${states.map(s=>`<option ${address.state===s?'selected':''}>${s}</option>`).join('')}</select></label>
 <p class="meta">India only. Your address stays on this page until you choose to share it with WhatsApp.</p>
 <button type="submit" class="btn fill">Review parcel request</button></form>`);
 const f=$('#delivery');
 f.oninput=e=>e.target.setCustomValidity('');
 f.onsubmit=e=>{e.preventDefault();for(const el of f.querySelectorAll('input')){el.value=el.value.trim();if(el.required&&el.value.length<Math.max(1,el.minLength)){el.setCustomValidity('Please complete this field.');el.reportValidity();return}}
 address=Object.fromEntries(new FormData(f));review()}
}
function review(){
 if(!bag.length||!address.full)return showBag();
 const a=address,lines=bag.map(({id,size,qty})=>{let p=get(id);return qty+' × '+p.name+' · '+p.color+' · Size '+size});
 const destination=[a.full,'+91 '+a.phone,a.street,a.area,a.landmark?'Near '+a.landmark:'',a.city+', '+a.state+' – '+a.pin,'India'].filter(Boolean);
 const message=['Hello Zenso, I would like to request a parcel.','',...lines,'','Delivery address',...destination,'','Please confirm the actual designs, availability, total price including shipping and dispatch date before booking.'].join('\n');
 dialog('Review your request',`<div class="steps"><button data-action="bag">Bag</button> / <button data-action="address">Address</button> / <b>Review</b></div>
 <div class="bar"><b>Items (${count()})</b><button class="under" data-action="bag">Edit bag</button></div>
 ${lines.map(l=>'<p>'+esc(l)+'</p>').join('')}<hr><div class="bar"><b>Deliver to</b><button class="under" data-action="address">Edit address</button></div>
 <p>${destination.map(esc).join('<br>')}</p><hr><p>Opening WhatsApp shares these details with WhatsApp. Tap Send there to request a quote from Zenso at +91 97873 20707.</p>
 <p class="meta">The shop confirms availability and parcel charges by reply. No payment or shipment is made here.</p>
 <button class="btn fill" data-action="send">Continue to WhatsApp</button>
 <button class="btn fill outline" data-action="copy">Copy request</button><button class="under clear" data-action="forget">Clear delivery address</button><div id="result" role="status"></div>`);
 const result=$('#result');
 $('[data-action="copy"]').onclick=async()=>{try{await navigator.clipboard.writeText(message);result.textContent='Copied. Paste into your chat with Zenso.'}catch{result.innerHTML='<textarea aria-label="Request text" rows="7" readonly>'+esc(message)+'</textarea>';result.querySelector('textarea').select()}};
 $('[data-action="send"]').onclick=()=>{if(wa(message).length>3800){result.textContent='This request is long. Copy it and paste it in the chat.';window.open('https://wa.me/'+store.phone,'_blank','noopener,noreferrer')}else{window.open(wa(message),'_blank','noopener,noreferrer');result.textContent='If WhatsApp did not open, copy this request and send it to +91 97873 20707.'}}
}
function info(storePage){
 const title=storePage?'Visit Zenso':'Orders & delivery';
 main.innerHTML=`<section class="wrap page">${trail(title)}<div class="info"><div><h1>${title}</h1>${storePage?`<h3>Zenso Men’s Wear</h3><p>${store.address}</p><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Zenso Mens Wear '+store.address)}">Open Google Maps</a><p><a href="tel:+${store.phone}">+91 97873 20707</a></p>${social}`:`<h3>How do I place an order?</h3><p>Choose a style and size. In your bag, add the parcel address and review the details. Open WhatsApp and tap Send in your chat with Zenso.</p><h3>How much will I pay?</h3><p>Ask the shop for today’s price, the actual garment photo and shipping charges before confirming. Past sale prices may no longer apply.</p><h3>Where do you ship?</h3><p>Shipping is available across India. Confirm your PIN code, delivery time, tracking and exchange terms directly with Zenso.</p><a class="btn" href="${wa('Hi Zenso, I have a question about parcel delivery.')}" rel="noopener" target="_blank">Contact on WhatsApp</a>`}</div>${photo(storePage?'d1':'d2','Zenso shirts')}</div></section>`
}
function render(){
 unmount();
 if(panel.open)panel.close();
 let [route,key]=location.hash.slice(1).split('/');let title='Men’s Wear';header();query='';sizeFilter='';sort='featured';
 if(route==='shop'&&Object.hasOwn(labels,key)){catalogue(key);title=labels[key]}
 else if(route==='looks'){outfitPage();title='Shop the Look'}
 else if(route==='item'&&get(key)){item(get(key));title=get(key).name}
 else if(route==='store'||route==='help'){info(route==='store');title=route==='store'?'Visit Zenso':'Orders & delivery'}
 else home();
 document.title=title+' | ZENSO';window.scrollTo(0,0)
}
window.onhashchange=render;
panel.onclick=e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close()};
document.addEventListener('click',e=>{
 const link=e.target.closest('a');if(link?.hash&&link.hash===location.hash){if(panel.open)panel.close();if(link.hash.startsWith('#shop/'))render();return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.view){
  const p=get(location.hash.split('/')[1]),i=exhibits.findIndex(([id])=>id===p.id),box=$('.productPic');
  if(i<0||!box)return;
  unmount();
  if(d.view==='3d'){
    box.innerHTML=studio(p)+heart(p)+'<button class="mode" data-view="photo">View photo</button>';
    disposeModel=ZensoStudio.mount(box.querySelector('.studio'),i);
  }else box.innerHTML=photo(p.id,p.name)+heart(p)+'<button class="mode" data-view="3d">View in 3D</button>';
  box.querySelector('.mode').focus({preventScroll:true});return
 }
 if(d.heart){let adding=!saved.includes(d.heart);saved=adding?[...saved,d.heart]:saved.filter(k=>k!==d.heart);persist();b.setAttribute('aria-pressed',adding);if(location.hash==='#shop/saved')catalogue('saved');toast(adding?'Saved to wishlist':'Removed from wishlist');return}
 if(d.size){selected=d.size;$('.sizes [aria-pressed=true]')?.setAttribute('aria-pressed',false);b.setAttribute('aria-pressed',true);$('#warning').textContent='';return}
 if(d.add){
  if(!selected){$('#warning').textContent='Select a size to continue.';$('.sizes button').focus();return}
  let r=bag.find(r=>r.id===d.add&&r.size===selected);if(r)r.qty=Math.min(20,r.qty+1);else bag.push({id:d.add,size:selected,qty:1});persist();showBag();return
 }
 if(d.qty||d.remove!==undefined){if(d.qty)bag[d.i].qty=Math.max(1,Math.min(20,bag[d.i].qty+Number(d.qty)));else bag.splice(Number(d.remove),1);const sy=panel.scrollTop;persist();showBag();panel.scrollTop=sy;return}
 if(d.slide!==undefined){slide=+d.slide;banner();if(!e.detail)$('[data-slide="'+slide+'"]').focus({preventScroll:true});return}
 switch(d.action){
  case 'menu':dialog('Zenso',`<nav class="mobile">${links(nav)}<a href="#looks">Shop the look</a><a href="#store">Visit Zenso</a><a href="#help">Orders & delivery</a></nav>`);break;
  case 'search':if(location.hash==='#shop/search')$('#q').focus();else location.hash='shop/search';break;
  case 'prev':case 'next':slide=(slide+(d.action==='next'?1:2))%3;banner();break;
  case 'bag':showBag();break;
  case 'fit':dialog('Size help','<p>For tops, measure a favourite shirt flat across the chest, from one underarm to the other. For trousers, measure the waistband flat and double it to get your waist in inches.</p><p>Sizes vary by cut. Send your measurements to Zenso and confirm the fit before ordering.</p><a class="btn fill" target="_blank" rel="noopener" href="'+wa('Hello Zenso, can you check measurements for '+get(location.hash.split('/')[1]).name+'?')+'">Ask about fit</a>');break;
  case 'address':shipping();break;
  case 'close':panel.close();break;
  case 'forget':address={};showBag();break;
  case 'clear':render();break
 }
});
render();
