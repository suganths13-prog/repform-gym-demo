const toggle=document.querySelector('#toggle');
const groups=[...document.querySelectorAll('.drop button')];
function shut(){groups.forEach(b=>b.setAttribute('aria-expanded','false'))}
function flip(b){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')}
toggle.onclick=()=>{shut();flip(toggle)};
groups.forEach(b=>b.onclick=()=>{
 const open=b.getAttribute('aria-expanded')==='true';
 shut();
 if(!open)flip(b);
});
function dismiss(e){
 if(!e.target.closest('.drop'))shut();
 if(!e.target.closest('nav,#toggle'))toggle.setAttribute('aria-expanded','false');
}
document.addEventListener('click',dismiss);
document.addEventListener('focusin',dismiss);
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 const opened=groups.find(b=>b.getAttribute('aria-expanded')==='true');
 if(opened){shut();opened.focus()}
 else if(toggle.getAttribute('aria-expanded')==='true'){flip(toggle);toggle.focus()}
});
const search=document.querySelector('#search');
if(search)search.oninput=()=>{
 const q=search.value.toLowerCase().trim();
 let matches=0;
 document.querySelectorAll('.board').forEach(board=>{
  let visible=false;
  board.querySelectorAll('.item').forEach(item=>{
   item.hidden=!(board.querySelector('h2').textContent+' '+item.textContent).toLowerCase().includes(q);
   if(!item.hidden){visible=true;matches++}
  });
  board.hidden=!visible;
 });
 document.querySelector('#empty').hidden=matches>0;
};
const dialog=document.querySelector('dialog:not(#bag)');
if(dialog){
 document.querySelectorAll('.zoom').forEach(b=>b.onclick=()=>{
  document.querySelector('#view').replaceChildren(b.firstElementChild.cloneNode(true));
  dialog.showModal();
 });
 dialog.onclick=e=>{if(e.target===dialog||e.target.id==='close')dialog.close()};
}
