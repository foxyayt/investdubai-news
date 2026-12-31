(()=>{
const all=(s,r=document)=>Array.from(r.querySelectorAll(s));
const el=(s,r=document)=>r.querySelector(s);
for(const group of all('.switcher')){
 const tabs=all('[role="tab"]',group);
 for(const [i,t] of tabs.entries()){
  t.onclick=()=>{for(const b of tabs){
   b.tabIndex=b===t?0:-1;
   b.setAttribute('aria-selected',String(b===t));
   document.getElementById(b.getAttribute('aria-controls')).hidden=b!==t
  }}
  t.onkeydown=e=>{
   const j={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];
   if(j===undefined)return;
   e.preventDefault();const b=tabs[(j+tabs.length)%tabs.length];b.click();b.focus()
  }
 }
}
for(const box of all('.tickset')){
 const refresh=()=>{el('output',box).textContent=all('input:checked',box).length+' of '+all('input',box).length+' checked'};
 box.addEventListener('change',refresh);
 el('button',box).onclick=()=>{all('input',box).forEach(x=>x.checked=false);refresh()};
 refresh()
}
for(const b of all('.paper'))b.onclick=()=>window.print();
for(const box of all('.mathbox')){
 const fields=all('input',box),out=el('output',box);
 const cash=x=>new Intl.NumberFormat('en-GB',{style:'currency',currency:box.dataset.unit,maximumFractionDigits:2,minimumFractionDigits:0}).format(x);
 const tile=(title,result)=>{
  const cell=document.createElement('span'),v=document.createElement('b');
  v.textContent=result;cell.append(title,v);out.append(cell)
 };
 const refresh=()=>{
  out.replaceChildren();
  if(fields.some(x=>!x.validity.valid)){out.textContent='Check the values above. Fill in every field and use zero for unused costs.';return}
  const [a,b,c,d,e,f]=fields.map(x=>x.valueAsNumber);
  switch(box.dataset.math){
  case 'rail':{
   const publicTotal=a*b+c,delta=Math.round((d-publicTotal)*100)/100;
   tile('Train and connections',cash(publicTotal));tile('Car for the group',cash(d));tile('Difference',delta===0?'Same cost':(delta>0?'Train saves ':'Car saves ')+cash(Math.abs(delta)));break
  }
  case 'connect':{
   const minutes=(b-a)/60000-c-d;
   tile('After allowing extra time',Math.abs(minutes)+' min '+(minutes<0?'short':'to spare'));tile('Next step',minutes<0?'Check an earlier arrival or overnight stay':minutes===0?'No spare time':'Confirm the return leg');break
  }
  case 'exchange':{
   const show=v=>new Intl.NumberFormat('en-GB',{style:'currency',currency:el('select',box).value}).format(v);
   tile('Converted quote',show(a/b));tile('Extra fee',show(a/b*c/100));tile('Estimated total',show(a/b*(1+c/100)));break
  }

  case 'balance':
   if(b>a){out.textContent='The deposit exceeds the quoted total. Check whether it is a separate charge.';return}
   tile('Balance on quote',cash((Math.round(a*100)-Math.round(b*100))/100));break;
  case 'journey':
   tile('Return journeys',cash(a*(b+c)));tile('Rooms',cash(d*e));tile('Total for the group',cash(a*(b+c)+d*e+f));break;
  case 'stress':{
   const base=a*(12-b)/12-c-d*12,discount=a*(100-e)/100,charges=c+d*12+f,low=discount*Math.max(0,11-b)/12-charges;
   tile('Base · monthly average',cash(base/12));tile('Downside · monthly average',cash(low/12));tile('Yearly cash flow change',cash(low-base));
   tile('Months needed to break even',charges===0?'0':discount<charges?'Over 12 months':(Math.ceil(charges*120/discount)/10).toFixed(1));
   break
  }
  case 'view':{
   const time=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')+(m>=1440?' next day':'');
   const next=a/60000+b+c+d;
   tile('Leave first building',time(a/60000+b));tile('Second viewing',time(next));tile('Finish by',time(next+b));break
  }
  }
 };
 box.addEventListener('input',refresh);refresh()
}
const audit=el('.auditgrid');
if(audit){
 const inputs=all('.answergrid input',audit), update=()=>el('output',audit).textContent=['A','B'].map((s,i)=>s+' · '+inputs.filter((x,j)=>j%2===i&&x.checked).length+' of '+inputs.length/2+' confirmed').join('   /   ');
 all('.compare select').forEach((s,i)=>s.addEventListener('change',()=>{inputs.forEach((x,j)=>{if(j%2===i)x.checked=false});update()}));
 audit.onchange=update;update()
}
const missing=el('#missingfees');
if(missing){
 const refresh=()=>{
  missing.replaceChildren();
  all('#quotes fieldset').forEach((f,i)=>{
   const fees=all('input',f).filter(n=>!n.value||!n.validity.valid).map(n=>n.parentNode.textContent.trim());
   const p=document.createElement('p'),b=document.createElement('strong');b.textContent=i?'Quote B':'Quote A';
   p.append(b,document.createElement('br'),fees.join(' · ')||'All fields have a value.');missing.append(p)
  })
 };
 el('#quotes').addEventListener('input',refresh);el('#quotes').addEventListener('reset',()=>setTimeout(refresh,0));refresh()
}
for(const pane of all('.booking .pane')){
 const slot=el('.remote',pane),buttons=all('button[data-travel]',pane);let timer;
 for(const btn of buttons){
  btn.dataset.title=btn.textContent;
  btn.onclick=()=>{
   clearInterval(timer);
   const closing=btn.getAttribute('aria-expanded')==='true';
   buttons.forEach(b=>{b.textContent=b.dataset.title;b.setAttribute('aria-expanded','false')});
   slot.replaceChildren();
   if(closing)return;
   btn.setAttribute('aria-expanded','true');btn.textContent=btn.dataset.title.replace('Load','Close');
   const msg=document.createElement('p'),frame=document.createElement('div'),script=document.createElement('script');
   msg.textContent='Loading partner search…';slot.append(msg,frame);
   const fail=()=>{clearInterval(timer);msg.textContent='This search is unavailable. Use the partner link above or close and retry.'};
   let tries=0;
   timer=setInterval(()=>{
    const iframe=el('iframe',frame);
    if(iframe&&!iframe.title)iframe.title=btn.dataset.title.replace('Load','Search');
    if(iframe||frame.innerText.trim()){msg.remove();clearInterval(timer)}
    else if(++tries>65)fail()
   },200);
   script.src=btn.dataset.travel;script.referrerPolicy='no-referrer';script.async=true;script.onerror=fail;frame.append(script)
  }
 }
}
})();
