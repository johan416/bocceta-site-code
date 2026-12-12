/* Bocceta Studio: shared behaviour (rolling-letter buttons, reveal on scroll, PXWave pixel transition). Load before the page script. */

(function(){document.querySelectorAll('.bs_button, .nav_component ul a').forEach(function(a){var t=a.textContent.trim();a.setAttribute('aria-label',t);a.textContent='';
 var r=document.createElement('span');r.className='button_roll';r.setAttribute('aria-hidden','true');
 Array.prototype.forEach.call(t,function(c,i){var s=document.createElement('span');s.className='button_char';s.textContent=c;s.setAttribute('data-c',c);s.style.transitionDelay=(i*16)+'ms';r.appendChild(s);});a.appendChild(r);});})();

;

(function(){
 var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-inview');io.unobserve(e.target);}});},{threshold:.18}):null;
 document.querySelectorAll('.is-reveal').forEach(function(el,i){if(el.tagName==='LI')el.style.transitionDelay=(Array.prototype.indexOf.call(el.parentNode.children,el)*90)+'ms';if(io)io.observe(el);else el.classList.add('is-inview');});
})();

;

// One pixel wave used for both hand-offs. Above the section edge it paints over the previous section;
// below it, unstarted cells hold the old colour and finished cells clear, so content underneath is revealed by the wave.
window.PXWave=function(cv,o){var cx=cv.getContext('2d'),cells=[],cs,last=-1,split=0;
 function vn(x,y){var i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j;function h(a,b){var t=Math.sin(a*127.1+b*311.7)*43758.5453;return t-Math.floor(t);}var u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);return (h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v;}
 function setup(){var d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(cv.clientWidth*d);cv.height=Math.round(cv.clientHeight*d);cx.imageSmoothingEnabled=false;
  cs=Math.round((cv.clientWidth<700?14:18)*d);split=Math.round(o.splitVh*innerHeight/100*d);cells=[];var rows=Math.ceil(cv.height/cs),cols=Math.ceil(cv.width/cs);
  for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){var y=r/(rows-1||1),n=vn(c*.07+o.seed,r*.07),k=Math.random(),th=(1-y)*.62+n*.3+k*.05;if(k<.035)th-=.16;cells.push({x:c*cs,y:r*cs,th:th,lo:(r+1)*cs>split,hi:r*cs<split});}last=-1;}
 function draw(p){if(Math.abs(p-last)<.0015)return;last=p;cx.clearRect(0,0,cv.width,cv.height);var P2=p*1.14,w=.16,C=o.c;
  for(var i=0;i<cells.length;i++){var e=cells[i],t=p>=1?2:(P2-e.th)/w;
   if(t<=0){if(e.lo){cx.fillStyle=o.from;cx.fillRect(e.x,e.y,cs,cs);}continue;}
   if(t>=1){if(e.hi){cx.fillStyle=o.to;cx.fillRect(e.x,e.y,cs,cs);}continue;}
   if(e.lo){cx.fillStyle=o.from;cx.fillRect(e.x,e.y,cs,cs);}
   if(t<.5){var sz=Math.max(2,Math.round(cs*(t<.25?.34:.6)/2)*2),of=(cs-sz)>>1;cx.fillStyle=t<.25?C[0]:C[1];cx.fillRect(e.x+of,e.y+of,sz,sz);}
   else{cx.fillStyle=t<.67?C[2]:t<.84?C[3]:C[4];cx.fillRect(e.x,e.y,cs,cs);}}}
 return {setup:setup,draw:draw};};
