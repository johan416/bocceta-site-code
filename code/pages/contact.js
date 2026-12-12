/* contact: page behaviour and hero animation (load after global.js) */

(function(){var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,DP=Math.min(devicePixelRatio||1,2);
var sec=document.querySelector('section.cth');// Contact hero: quiet, so the form leads. Studio-like particles, a soft light that wraps the form card, and thin signals drifting toward it.
(function(){var c=document.getElementById('hc'),x=c.getContext('2d'),W,H,card=document.querySelector('.contact_card'),ST=[],SG=[];
 function sz(){W=c.clientWidth*DP;H=c.clientHeight*DP;c.width=W;c.height=H;}sz();addEventListener('resize',sz);
 for(var i=0;i<(innerWidth<700?140:300);i++)ST.push([Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
 for(var i=0;i<(innerWidth<700?40:110);i++)SG.push({u:Math.random(),y:Math.random(),s:.4+Math.random(),l:.04+Math.random()*.1,c:Math.random()});
 // pre-selected service from the link (contact.html?s=agents)
 try{var sv=new URLSearchParams(location.search).get('s');if(sv){var r=document.querySelector('.form_chip input[value="'+sv+'"]');if(r)r.checked=true;}}catch(_){}
 (function f(t){requestAnimationFrame(f);var rb=sec.getBoundingClientRect();if(rb.bottom<0)return;var tt=reduce?0:t*.001,q=Math.max(1.5,Math.round(1.5*DP)),fade=Math.max(0,1-Math.max(0,-rb.top)/(rb.height*.9));
  x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,W,H);
  var cr=card.getBoundingClientRect(),cx=(cr.left+cr.width/2-rb.left)*DP,cy=(cr.top+cr.height/2-rb.top)*DP,rw=cr.width*DP,rh=cr.height*DP;
  // light that wraps the card
  x.save();x.translate(cx,cy);x.scale(1,rh/rw*1.1);var g=x.createRadialGradient(0,0,rw*.2,0,0,rw*.95);g.addColorStop(0,'rgba(162,151,253,'+(.16*fade)+')');g.addColorStop(.45,'rgba(75,1,220,'+(.08*fade)+')');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(-rw,-rw,rw*2,rw*2);x.restore();
  x.globalCompositeOperation='lighter';
  for(var i=0;i<ST.length;i++){var s=ST[i];x.globalAlpha=(.15+.35*s[2])*(.6+.4*Math.sin(tt*.8+s[3]))*fade;x.fillStyle=s[2]<.3?'#d6d0fe':'#A297FD';x.fillRect(Math.round(s[0]*W),Math.round(((s[1]*H-tt*4*DP*s[2])%H+H)%H),q,q);}
  // signals: short streaks of particles travelling from the left edge toward the card
  for(var i=0;i<SG.length;i++){var m=SG[i],u=(m.u+tt*.05*m.s)%1,sx=u*(cx-rw*.55),sy=(m.y-.5)*H*.8*(1-u)+cy+(m.y-.5)*rh*.6*u,a=Math.sin(u*Math.PI)*(.25+.45*m.c)*fade;
   for(var k=0;k<6;k++){x.globalAlpha=a*(1-k/6);x.fillStyle=k?'#A297FD':'#F1EFFC';x.fillRect(Math.round(sx-k*3*DP),Math.round(sy),q,q);}}
  x.globalAlpha=1;})(0);})();

(function(){var card=document.querySelector('.contact_card'),f=card.querySelector('.contact_form');
 f.querySelectorAll('.form_field input,.form_field textarea').forEach(function(el){el.addEventListener(el.type==='checkbox'?'change':'input',function(){el.closest('.form_field').classList.remove('is-error');});});
 f.addEventListener('submit',function(e){var bad=null;f.querySelectorAll('[required]').forEach(function(el){var ok=el.type==='checkbox'?el.checked:(el.checkValidity()&&el.value.trim());el.closest('.form_field').classList.toggle('is-error',!ok);if(!ok&&!bad)bad=el;});
  if(bad){e.preventDefault();e.stopImmediatePropagation();bad.focus();return;}
  // inside a Webflow Form Block, Webflow sends the form and shows its own success block (.w-form-done); outside Webflow we show ours
  if(!f.closest('.w-form')){e.preventDefault();card.classList.add('is-sent');card.querySelector('.form_success').focus({preventScroll:true});}},true);})();

var pxs=document.querySelector('.section_pixels'),W1=pxs?PXWave(document.getElementById('px'),{splitVh:46,seed:0,from:'#000',to:'#fff',c:['#4B01DC','#7a4cf5','#A297FD','#d6d0fe','#F1EFFC']}):null;
var nav=document.querySelector('.nav_component'),cw=document.querySelector('.cta_wrapper'),fw=document.querySelector('#first'),ct=document.getElementById('contact');
function on(){var vh=innerHeight,p=1;if(W1){var q=pxs.getBoundingClientRect();p=Math.min(1,Math.max(0,(vh*1.05-q.top)/(vh*1.5)));W1.draw(p);}
 if(cw){var r=cw.getBoundingClientRect(),k=Math.min(1,Math.max(0,(vh-r.top)/(vh*.85))),e=1-Math.pow(1-k,3),mx=Math.min(64,innerWidth*.05);cw.style.setProperty('--ci',((1-e)*mx).toFixed(1)+'px');cw.style.setProperty('--cr',((1-e)*36).toFixed(1)+'px');cw.style.setProperty('--ty',((1-e)*40).toFixed(1)+'px');}
 nav.classList.toggle('is-lite',(p>.62&&!!W1||(fw&&fw.getBoundingClientRect().top<70))&&(!ct||ct.getBoundingClientRect().top>70));}
addEventListener('scroll',on,{passive:true});addEventListener('resize',function(){if(W1)W1.setup();on();});if(W1)W1.setup();on();})();
