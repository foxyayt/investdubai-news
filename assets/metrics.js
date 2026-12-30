(()=>{
 const ids=document.body.dataset.streams.split(','), key='id-analytics-choice',banner=document.querySelector('#permission');
 let choice;
 try{choice=localStorage.getItem(key)}catch{}
 function enable(){
  if(window.gtag)return;
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){window.dataLayer.push(arguments)};
  gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  gtag('js',new Date());
  ids.forEach(id=>gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false}));
  const tag=document.createElement('script');
  tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+ids[0];document.head.append(tag);
 }
 if(choice==='yes')enable();
 else if(choice!=='no')banner.hidden=false;
 document.querySelector('#preferences').onclick=()=>{banner.hidden=false;banner.querySelector('button').focus()};
 banner.querySelectorAll('button').forEach(button=>button.onclick=()=>{
  const answer=button.value;
  try{localStorage.setItem(key,answer)}catch{}
  banner.hidden=true;
  if(answer==='yes')enable();
  else if(window.gtag){
    ids.forEach(id=>window['ga-disable-'+id]=true);
    document.cookie.split(';').map(c=>c.trim().split('=')[0]).filter(n=>/^_ga($|_)/.test(n)).forEach(n=>{
     for(const domain of ['', ';Domain='+location.hostname,';Domain=investdubai.news'])document.cookie=n+'=;Max-Age=0;Path=/'+domain;
    });
    location.reload();
  }
 });
})();
