const find=document.querySelector('dialog'),btn=document.querySelector('header button'),input=find.querySelector('input'),menus=[...document.querySelectorAll('nav details')];
function closeOthers(except){menus.forEach(d=>{if(d!==except)d.open=false})}
menus.forEach(d=>d.ontoggle=()=>{if(d.open)closeOthers(d)});
document.addEventListener('click',ev=>{if(!ev.target.closest('nav details'))closeOthers()});
document.addEventListener('focusin',ev=>closeOthers(ev.target.closest('nav details')));
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){menus.find(d=>d.open)?.querySelector('summary').focus();closeOthers()}});
btn.hidden=false;
btn.onclick=()=>{find.showModal();input.focus()};
input.oninput=()=>{let hits=0;find.querySelectorAll('div').forEach(item=>{item.hidden=!item.textContent.toLowerCase().includes(input.value.trim().toLowerCase());if(!item.hidden)hits++});find.querySelector('p').hidden=!!hits};
let toc=document.querySelector('aside details');
if(toc&&matchMedia('(max-width:850px)').matches){toc.open=false;toc.onclick=ev=>{if(ev.target.closest('a'))toc.open=false}}
