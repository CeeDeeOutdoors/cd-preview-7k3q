(function(){
 var d=document,b=d.body,shot=b.classList.contains('shot');
 var hd=d.querySelector('.hd'),sb=d.querySelector('.sb');
 function s(){var y=scrollY;if(hd)hd.classList.toggle('solid',y>40);if(sb)sb.classList.toggle('on',y>innerHeight*.75)}
 addEventListener('scroll',s,{passive:true});s();
 // menu
 var m=d.querySelector('.mn'),o=d.querySelector('.burg'),x=d.querySelector('.mn .x');
 function op(){m.classList.add('open');b.classList.add('lock');o.setAttribute('aria-expanded','true');x.focus()}
 function cl(){m.classList.remove('open');b.classList.remove('lock');o.setAttribute('aria-expanded','false')}
 if(o){o.addEventListener('click',op);x.addEventListener('click',cl);m.addEventListener('click',function(e){if(e.target.closest('a'))cl()});d.addEventListener('keydown',function(e){if(e.key==='Escape')cl()})}
 // reveal
 if(!shot&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});d.querySelectorAll('.rv').forEach(function(el){io.observe(el)})}else{d.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')})}
 // hero video: portrait cut on phones, landscape on wide screens; still photo if reduced motion
 var v=d.querySelector('.hero video');
 if(v){var wide=matchMedia('(min-width:900px) and (orientation:landscape)').matches;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.remove();}
  else{v.poster=wide?v.dataset.pd:v.dataset.pm;var hold=false;v.src=wide?v.dataset.d:v.dataset.m;if(!hold){var p=v.play();if(p&&p.catch)p.catch(function(){});}}}

 // phone-only page video (rabbit hero): load only on phones, still image on desktop
 d.querySelectorAll('video.mob[data-src]').forEach(function(v){if(!matchMedia('(min-width:900px)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){v.src=v.dataset.src;var p=v.play();if(p&&p.catch)p.catch(function(){})}});

 // Pass 35b: Home hero logo - centre it in the clear photo area between the header and the eyebrow (below 1024px)
 var hl=d.querySelector('.hero .hlogo');
 if(hl){var hlg=hl.querySelector('.lg'),hro=hl.parentNode,hk=hro.querySelector('.k'),hhd=d.querySelector('.hd');
  var place=function(){
   if(innerWidth>=1024||!hk){hlg.style.width='';hlg.style.top='';hlg.style.display='';hl.classList.add('pos');return}
   var r0=hro.getBoundingClientRect().top,top=(hhd?hhd.getBoundingClientRect().bottom:64)-r0+14,bot=hk.getBoundingClientRect().top-r0-26,av=bot-top;
   if(av<70){hlg.style.display='none';hl.classList.add('pos');return}
   var w=Math.min(innerWidth*0.8,360,av*0.86*1600/769);hlg.style.display='';hlg.style.width=Math.round(w)+'px';hlg.style.top=Math.round((top+bot)/2)+'px';hl.classList.add('pos')};
  place();addEventListener('resize',place);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(place);
  hl.addEventListener('animationend',function(e){if(e.target===hl)removeEventListener('resize',place)})}
})();
