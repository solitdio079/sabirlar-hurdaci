'use strict';
const menu=document.querySelector('.menu-toggle');
const mobileNav=document.querySelector('#mobile-nav');
function closeMenu(){if(!menu||!mobileNav)return;menu.setAttribute('aria-expanded','false');mobileNav.hidden=true;}
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));mobileNav.hidden=!open;});
mobileNav?.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
// One conversion event per WhatsApp activation. Never include the message URL or form data.
function contactEvent(channel){window.dispatchEvent(new CustomEvent('sabirlar:contact',{detail:{channel,path:location.pathname}}));}
document.querySelectorAll('[data-contact]').forEach(link=>link.addEventListener('click',e=>{
 contactEvent(link.dataset.contact);
 if(link.dataset.contact!=='whatsapp'||e.defaultPrevented)return;
 const destination=new URL(link.href);
 if(destination.origin!=='https://wa.me'||destination.pathname!=='/905465106172')return;
 const sameTab=!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0&&(!link.target||link.target==='_self');
 let opened=false;
 const open=()=>{if(!opened){opened=true;window.location.assign(destination.href);}};
 // Give GTM tags time to finish, with a fallback when GTM is blocked or unpublished.
 if(sameTab){e.preventDefault();setTimeout(open,1200);}
 window.dataLayer=window.dataLayer||[];
 window.dataLayer.push({event:'whatsapp_click',contact_channel:'whatsapp',page_path:location.pathname,
  link_location:link.id==='message-link'?'message_form':link.closest('.mobile-contact')?'mobile_bar':link.closest('footer, .closing')?'footer':link.closest('.hero')?'hero':'page',
  ...(sameTab?{eventCallback:open,eventTimeout:1000}:{})});
}));
const form=document.querySelector('#request-form');
if(form){
 const params=new URLSearchParams(location.search);
 for(const [param,name] of [['ilce','district'],['tur','type']]){
  const select=form.elements.namedItem(name);const value=params.get(param);
  if(value&&Array.from(select.options).some(o=>o.value===value))select.value=value;
 }
 const preview=document.querySelector('#message-preview');
 form.addEventListener('input',()=>{preview.hidden=true;});
 form.addEventListener('change',()=>{preview.hidden=true;});
 form.addEventListener('submit',e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const f=new FormData(form);const text='Merhaba, Sabırlar hurda alımı için bilgi almak istiyorum.\n'+(f.get('name')?.trim()?'Ad: '+f.get('name').trim()+'\n':'')+'İlçe: '+f.get('district')+'\nHurda türü: '+f.get('type')+'\nYaklaşık miktar: '+f.get('amount').trim()+(f.get('note')?.trim()?'\nEk bilgi: '+f.get('note').trim():'');
  document.querySelector('#message-text').textContent=text;
  const whatsapp=form.querySelector('#message-link').href.split('?')[0];
  document.querySelector('#message-link').href=whatsapp+'?text='+encodeURIComponent(text);
  preview.hidden=false;preview.setAttribute('tabindex','-1');preview.focus({preventScroll:true});preview.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});
 });
}
const search=document.querySelector('#district-search');
if(search){
 const cards=Array.from(document.querySelectorAll('[data-district]'));const result=document.querySelector('.filter-result');
 const normalize=s=>s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
 search.addEventListener('input',()=>{const query=normalize(search.value.trim());let visible=0;cards.forEach(card=>{card.hidden=!normalize(card.dataset.district).includes(query);if(!card.hidden)visible++;});result.textContent=visible?visible+' hizmet bölgesi gösteriliyor.':'Bu adla bir ilçe bulunamadı. İlçe adını kontrol edin veya bizi arayın.';});
}
const videoButton=document.querySelector('[data-video-id]');
if(videoButton){
 const hero=document.querySelector('.hero');const videoLayer=document.querySelector('.hero-video');const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let player=null,loading=false,failed=false,timer=null;
 const resize=()=>{const mobile=matchMedia('(max-width: 800px)').matches;const copy=hero.querySelector('.hero-copy');const sceneHeight=mobile?copy.offsetTop+copy.offsetHeight+75:hero.clientHeight;hero.style.setProperty('--mobile-scene-height',sceneHeight+'px');const width=hero.clientWidth,height=sceneHeight;hero.style.setProperty('--video-w',Math.max(width,height*16/9)*1.03+'px');hero.style.setProperty('--video-h',Math.max(height,width*9/16)*1.03+'px');};
 new ResizeObserver(resize).observe(hero);window.addEventListener('resize',resize);resize();
 function failure(){failed=true;loading=false;clearTimeout(timer);videoLayer.classList.remove('is-playing');videoButton.disabled=false;videoButton.textContent='Tanıtım videosunu YouTube’da izle';videoButton.setAttribute('aria-label',videoButton.textContent);}
 function start(){
  if(player||loading)return;loading=true;videoButton.disabled=true;videoButton.textContent='Video yükleniyor';
  timer=setTimeout(failure,20000);
  function create(){
   if(player)return;
   player=new YT.Player('hero-player',{host:'https://www.youtube-nocookie.com',videoId:videoButton.dataset.videoId,width:1280,height:720,playerVars:{autoplay:1,mute:1,controls:0,playsinline:1,loop:1,playlist:videoButton.dataset.videoId,rel:0,disablekb:1,fs:0,origin:location.origin},events:{onReady:e=>{clearTimeout(timer);loading=false;failed=false;videoButton.disabled=false;e.target.mute();e.target.getIframe().setAttribute('tabindex','-1');e.target.getIframe().setAttribute('title','Sabırlar tesis tanıtım videosu');e.target.playVideo();},onStateChange:e=>{if(e.data===YT.PlayerState.PLAYING){failed=false;videoLayer.classList.add('is-playing');videoButton.textContent='Videoyu durdur';videoButton.setAttribute('aria-label','Tanıtım videosunu durdur');videoButton.setAttribute('aria-pressed','true');}else if(e.data===YT.PlayerState.PAUSED){videoLayer.classList.remove('is-playing');videoButton.textContent='Videoyu oynat';videoButton.setAttribute('aria-label','Tanıtım videosunu oynat');videoButton.setAttribute('aria-pressed','false');}},onError:failure,onAutoplayBlocked:()=>{clearTimeout(timer);videoButton.disabled=false;videoButton.textContent='Videoyu oynat';}}});
  }
  if(window.YT?.Player){create();return;}
  window.onYouTubeIframeAPIReady=create;
  const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.onerror=failure;document.head.appendChild(script);
 }
 videoButton.addEventListener('click',()=>{
  if(failed){location.href='https://www.youtube.com/watch?v='+encodeURIComponent(videoButton.dataset.videoId);return;}
  if(!player){start();return;}
  if(player.getPlayerState()===YT.PlayerState.PLAYING)player.pauseVideo();else player.playVideo();
 });
 reduced.addEventListener('change',e=>{if(e.matches&&player?.pauseVideo)player.pauseVideo();});
 if(!reduced.matches){if('requestIdleCallback'in window)requestIdleCallback(start,{timeout:1500});else setTimeout(start,300);}
}
