/* privacy: page behaviour and hero animation (load after global.js) */

(function(){var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,DP=Math.min(devicePixelRatio||1,2);

var pxs=document.querySelector('.section_pixels'),W1=pxs?PXWave(document.getElementById('px'),{splitVh:46,seed:0,from:'#000',to:'#fff',c:['#4B01DC','#7a4cf5','#A297FD','#d6d0fe','#F1EFFC']}):null;
var nav=document.querySelector('.nav_component'),cw=document.querySelector('.cta_wrapper'),fw=document.querySelector('#first'),ct=document.getElementById('contact');
function on(){var vh=innerHeight,p=1;if(W1){var q=pxs.getBoundingClientRect();p=Math.min(1,Math.max(0,(vh*1.05-q.top)/(vh*1.5)));W1.draw(p);}
 if(cw){var r=cw.getBoundingClientRect(),k=Math.min(1,Math.max(0,(vh-r.top)/(vh*.85))),e=1-Math.pow(1-k,3),mx=Math.min(64,innerWidth*.05);cw.style.setProperty('--ci',((1-e)*mx).toFixed(1)+'px');cw.style.setProperty('--cr',((1-e)*36).toFixed(1)+'px');cw.style.setProperty('--ty',((1-e)*40).toFixed(1)+'px');}
 nav.classList.toggle('is-lite',(p>.62&&!!W1||(fw&&fw.getBoundingClientRect().top<70))&&(!ct||ct.getBoundingClientRect().top>70));}
addEventListener('scroll',on,{passive:true});addEventListener('resize',function(){if(W1)W1.setup();on();});if(W1)W1.setup();on();})();
