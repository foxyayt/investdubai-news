(()=>{
const all=(selector,base=document)=>[...base.querySelectorAll(selector)];
for(const box of all('.fastcalc')){
 const recalc=()=>{
 const fields=all('input',box), out=box.querySelector('output');
 if(fields.some(x=>!x.value||!x.validity.valid)){out.textContent='Check the amounts above';return}
 const [a,b,c,d,e]=fields.map(x=>Number(x.value)),cash=x=>new Intl.NumberFormat('en-GB',{style:'currency',currency:box.dataset.currency,minimumFractionDigits:0,maximumFractionDigits:2}).format(x);
 const diff=(n,x,y)=>n===0?'Same total':(n>0?x:y)+' saves '+cash(Math.abs(n));
 switch(box.dataset.calc){
 case 'trip':out.textContent=cash((a*c+d)*b);break;
 case 'visit':out.textContent=cash(a+b*c+d+e);break;
 case 'stay':out.textContent=diff((d-b)*a+e-c,'Stay A','Stay B');break;
 case 'pass':out.textContent=diff(b-a-c,'Pass','Single tickets');break;
 case 'return':out.textContent=cash(b*(12-c)/12-d)+' / year'+(a+e>0?' · '+((b*(12-c)/12-d)*100/(a+e)).toFixed(2)+'%':'');break;
 case 'leave':{let left=a*60+b-c-d;out.textContent=String(Math.floor((left%1440+1440)%1440/60)).padStart(2,'0')+':'+String((left%60+60)%60).padStart(2,'0')+(left<0?' the previous day':'');break}
 }
 };box.addEventListener('input',recalc);recalc()
}
for(const list of all('.checklist')){
 function update(){list.querySelector('output').textContent=all('input:checked',list).length+' of '+all('input',list).length+' complete'}
 list.addEventListener('change',update);update()
}
for(const button of all('button[data-embed]')){const original=button.textContent;const openSearch=()=>{
 const slot=button.closest('.travelpartner').querySelector('.mount'),script=document.createElement('script'),msg=document.createElement('p');
 msg.textContent='Loading partner search…';slot.replaceChildren(msg);button.disabled=true;
 script.async=true;script.src=button.dataset.embed;script.referrerPolicy='no-referrer';script.charset='utf-8';
 script.onerror=()=>{msg.textContent='Search unavailable. Try the partner link above.';button.disabled=false};
 script.onload=()=>{msg.remove();button.textContent='Close search';button.disabled=false;button.onclick=()=>{slot.replaceChildren();button.textContent=original;button.onclick=openSearch}};
 slot.append(script)
};
button.onclick=openSearch}
})();