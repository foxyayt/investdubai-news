(()=>{
 // Initialise only widgets in visible panels. Switching tabs preserves the form state.
 const waiting = new Set(document.querySelectorAll('.tpauto'));
 const frames = new Map();
 function mount(box){
  if(!waiting.delete(box))return;
  const stage=box.querySelector('.tpstage'),frame=document.createElement('iframe');
  frame.title=box.querySelector('strong').textContent;
  frame.referrerPolicy='no-referrer';
  frame.setAttribute('credentialless','');
  frame.src='/assets/offers.html?v=3#'+box.dataset.offer;
  stage.append(frame);
  const item={stage,frame,timer:setTimeout(()=>fail(item),18000)};
  frames.set(frame.contentWindow,item);
 }
 function fail({stage,frame}){
  stage.firstElementChild.textContent='Search unavailable here. Use the direct partner links or try again later.';
  stage.classList.add('tpfailed');
 }
 window.addEventListener('message',e=>{
  const item=frames.get(e.source);
  if(!item || e.origin!==location.origin || e.data?.type!=='air-offer')return;
  if(e.data.error){fail(item);return}
  const h=Number(e.data.height);
  if(!Number.isFinite(h)||h<36)return;
  clearTimeout(item.timer);
  item.frame.style.height=Math.min(h+6,4800)+'px';
  item.stage.firstElementChild.hidden=true;
  item.stage.classList.remove('tpfailed');
  item.stage.classList.add('tpready');
 });
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(items=>items.forEach(i=>{
   if(i.isIntersecting){io.unobserve(i.target);mount(i.target)}
  }),{rootMargin:'520px 0px'});
  waiting.forEach(el=>io.observe(el));
 }else waiting.forEach(mount);
})();
