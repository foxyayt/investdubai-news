(()=>{
 const fmt=(n,d=0)=>Number(n).toLocaleString('en-GB',{minimumFractionDigits:d,maximumFractionDigits:d});
 const money=n=>'AED '+fmt(n), pct=n=>fmt(n,2)+'%';
 function yieldData([price,extras,rent,empty,cost]){
  const collected=rent*(12-empty)/12, net=collected-cost;
  return [pct(net*100/(price+extras)),pct(100*rent/price),money(collected),money(net),money(net/12),pct((net-rent*Math.min(1,12-empty)/12)*100/(price+extras))];
 }
 function loan([principal,rate,years]){
  const payment=r=>{let i=r/1200;return i?principal*i/-Math.expm1(-12*years*Math.log1p(i)):principal/(12*years)};
  const p=payment(rate),total=p*years*12;
  return [money(p),money(total-principal),money(total),money(payment(rate+2))];
 }
 function budget([price,loan,transfer,agent,bank,fit,buffer]){
  if(loan>price)return null;
  const fees=transfer+agent+bank+fit;
  return [money(price-loan+fees+buffer),money(price-loan),money(fees),money(price+fees)];
 }
 document.querySelectorAll('.tool').forEach(f=>{
  const fields=[...f.querySelectorAll('input')],out=[...f.querySelectorAll('output')];
  function update(){
   const values=fields.map(i=>i.valueAsNumber);
   let result=fields.every(i=>i.validity.valid)?({yield:yieldData,loan,budget}[f.dataset.tool])(values):null;
   out.forEach((o,i)=>o.textContent=result?result[i]:'—');
   f.querySelector('.error').textContent=result?'':fields.some(i=>!i.validity.valid)?'Check the highlighted values and fill in each field.':'The loan cannot exceed the purchase price.';
  }
  f.oninput=update;f.onreset=()=>setTimeout(update);f.onsubmit=e=>e.preventDefault();update();
 });
 document.querySelectorAll('.check').forEach(box=>{
  const items=[...box.querySelectorAll('input')],update=()=>box.querySelector('output').textContent=items.filter(i=>i.checked).length+' of '+items.length+' reviewed';
  box.onchange=update;box.onreset=()=>setTimeout(update);update();
 });
 document.querySelectorAll('.print').forEach(b=>b.onclick=()=>window.print());
 const filter=document.querySelector('#filter');
 if(filter)filter.oninput=()=>{let count=0;document.querySelectorAll('.catalog a').forEach(a=>{a.hidden=!a.textContent.toLowerCase().includes(filter.value.toLowerCase().trim());if(!a.hidden)count++});document.querySelector('#matches').textContent=count+' results'};
 const meter=document.querySelector('progress');
 const read=()=>{meter.value=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)};
 window.addEventListener('scroll',read,{passive:true});read();
})();
