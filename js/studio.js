/* studio: page behaviour and hero animation (load after global.js) */

(function(){
 var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,DP=Math.min(devicePixelRatio||1,2);
 // a black hole: an accretion disk of particles, its far side bent over the top by gravity
 var sec=document.querySelector('.section_studio-hero'),c=document.getElementById('sc'),x=c.getContext('2d'),W,H,U,CX,CY,mob,N=innerWidth<700?16000:52000,P=[],ST=[];
 function spawn(p,outer){do{p.r=outer?4.6+Math.random()*1.8:1.75+Math.pow(Math.random(),.7)*4.6;}while(Math.random()>.3+.7*Math.pow(Math.sin(p.r*4.4)*.5+.5,2));p.th=Math.random()*6.2832;p.h=(Math.random()-.5)*.05*p.r;p.c=Math.random();p.dr=.0006+Math.random()*.0012;}
 for(var i=0;i<N;i++){var p={};spawn(p,false);P.push(p);}
 for(i=0;i<260;i++)ST.push([Math.random(),Math.random(),Math.random()]);
 function sz(){W=c.clientWidth*DP;H=c.clientHeight*DP;c.width=W;c.height=H;mob=W<900*DP;U=mob?W*.42/6.4:Math.min(W*.56/6.4,H*1.4/6.4);CX=W*(mob?.5:.66);CY=H*(mob?.3:.5);}
 sz();addEventListener('resize',sz);
 var tilt=.13,vt=0,spin=1,drag=null;c.style.touchAction='pan-y';
 c.addEventListener('pointerdown',function(e){var r=c.getBoundingClientRect(),dx=(e.clientX-r.left)*DP-CX,dy=(e.clientY-r.top)*DP-CY;if(Math.hypot(dx,dy)>U*7)return;drag={x:e.clientX,y:e.clientY};try{c.setPointerCapture(e.pointerId);}catch(_){}});
 c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),dx=(e.clientX-r.left)*DP-CX,dy=(e.clientY-r.top)*DP-CY;c.style.cursor=drag?'grabbing':(Math.hypot(dx,dy)<U*6?'grab':'default');
  if(!drag)return;vt=(e.clientY-drag.y)*.004;spin+=(e.clientX-drag.x)*.02;drag.x=e.clientX;drag.y=e.clientY;tilt=Math.max(.04,Math.min(.85,tilt+vt));});
 function up(){drag=null;}c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 var TE=1.55,last=0,COL=['#ffffff','#F1EFFC','#d6d0fe','#A297FD','#7a4cf5','#4B01DC'];
 (function f(t){requestAnimationFrame(f);var rr=sec.getBoundingClientRect();if(rr.bottom<0)return;var sc=Math.min(1,Math.max(0,-rr.top/(rr.height*.85))),tt=reduce?0:t*.001,dt=reduce?0:Math.min(.05,(t-last)/1000);last=t;
  if(!drag){tilt+=(.13+.035*Math.sin(tt*.15)-tilt)*.006;spin+=(1-spin)*.012;}
  x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';
  var u=U,ct=Math.cos(tilt),st=Math.sin(tilt),q=Math.max(1.5,Math.round(1.5*DP)),ds=Math.pow(sc,1.4),fade=1-ds*.6;
  for(i=0;i<ST.length;i++){var s2=ST[i];x.globalAlpha=(.15+.35*s2[2])*fade*(.6+.4*Math.sin(tt*.8+s2[2]*20));x.fillStyle='#A297FD';x.fillRect(s2[0]*W,s2[1]*H,q,q);}
  // glow of the inner disk
  var gl=x.createRadialGradient(CX,CY,u*1.2,CX,CY,u*6);gl.addColorStop(0,'rgba(162,151,253,.22)');gl.addColorStop(.4,'rgba(75,1,220,.08)');gl.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=fade;x.fillStyle=gl;x.fillRect(CX-u*6,CY-u*6,u*12,u*12);
  var buckets=[[],[],[],[],[],[]],alph=[[],[],[],[],[],[]];
  function put(X,Y,v){if(v<.02)return;var k=v>.85?0:v>.65?1:v>.48?2:v>.32?3:v>.18?4:5;buckets[k].push(Math.round(CX+X*u),Math.round(CY+Y*u));alph[k].push(Math.min(1,v*1.4));}
  for(i=0;i<N;i++){var p=P[i];p.th+=dt*spin*.34/Math.pow(p.r,1.5);p.r-=p.dr*dt*35*(1.9/p.r);if(p.r<1.62)spawn(p,true);
   var ex=1+ds*(1.2+p.c*4.5),X=p.r*Math.cos(p.th)*ex,Z=p.r*Math.sin(p.th)*ex,Y0=p.h+ds*(p.c-.5)*6*p.r*.4,y=Y0*ct-Z*st,z=Y0*st+Z*ct;
   var TEf=TE*(1-.55*Math.min(1,st/.75)),heat=Math.max(0,Math.min(1,(6.4-p.r)/4.6)),dop=1+.55*Math.cos(p.th)*ct,v=(.12+.88*heat*heat)*dop*(.6+.4*p.c)*fade;
   if(z>0){var b=Math.hypot(X,y)||1e-3,b1=(b+Math.sqrt(b*b+4*TEf*TEf))/2,k1=b1/b;put(X*k1,y*k1,Math.min(1.2,v*1.35));
    var b2=(b-Math.sqrt(b*b+4*TEf*TEf))/2,k2=b2/b;if(p.c<.35)put(X*k2,y*k2,v*.5);}
   else{if(Math.hypot(X,y)<1.32&&false)continue;put(X,y,v);}}
  for(var k=0;k<6;k++){var B=buckets[k],A=alph[k];x.fillStyle=COL[k];for(var j=0,m=0;j<B.length;j+=2,m++){x.globalAlpha=A[m];x.fillRect(B[j],B[j+1],q,q);}}
  // event horizon and photon ring
  x.globalCompositeOperation='source-over';x.globalAlpha=1;x.fillStyle='#000';x.beginPath();x.arc(CX,CY,u*1.3,0,6.2832);x.fill();
  // redraw the near side of the disk in front of the shadow
  x.globalCompositeOperation='lighter';
  for(i=0;i<N;i+=2){var p2=P[i],ex2=1+ds*(1.2+p2.c*4.5),X2=p2.r*Math.cos(p2.th)*ex2,Z2=p2.r*Math.sin(p2.th)*ex2,Yh=p2.h+ds*(p2.c-.5)*6*p2.r*.4,y2=Yh*ct-Z2*st,z2=Yh*st+Z2*ct;if(z2>0)continue;if(Math.hypot(X2,y2)>1.32)continue;
   var h2=Math.max(0,Math.min(1,(6.4-p2.r)/4.6));x.globalAlpha=Math.min(1,(.08+.6*h2*h2)*(1+.55*Math.cos(p2.th)*ct)*fade);x.fillStyle=h2>.8?'#fff':'#d6d0fe';x.fillRect(Math.round(CX+X2*u),Math.round(CY+y2*u),q,q);}
  for(i=0;i<1400;i++){var an=i/1400*6.2832+tt*.18,rr2=1.35+Math.pow(Math.random(),2)*.12;x.globalAlpha=(.25+.6*Math.max(0,Math.cos(an)))*(1-(rr2-1.35)*6);x.fillStyle=i%5?'#F1EFFC':'#fff';x.fillRect(Math.round(CX+Math.cos(an)*rr2*u),Math.round(CY+Math.sin(an)*rr2*u),q,q);}
  x.globalAlpha=1;})(0);
 var pxs=document.querySelector('.section_pixels'),W1=PXWave(document.getElementById('px'),{splitVh:46,seed:0,from:'#000',to:'#fff',c:['#4B01DC','#7a4cf5','#A297FD','#d6d0fe','#F1EFFC']});
 var nav=document.querySelector('.nav_component'),cw=document.querySelector('.cta_wrapper'),pr=document.getElementById('principles'),ct=document.getElementById('contact'),counted=false;
 function count(el){var n=+el.dataset.n,t0=null;function g(t){if(!t0)t0=t;var q=Math.min(1,(t-t0)/1400);el.textContent=Math.round(n*(1-Math.pow(1-q,3)));if(q<1)requestAnimationFrame(g);}reduce?el.textContent=n:requestAnimationFrame(g);}
 function on(){var vh=innerHeight,q=pxs.getBoundingClientRect(),p=Math.min(1,Math.max(0,(vh*1.05-q.top)/(vh*1.5)));W1.draw(p);
  var r=cw.getBoundingClientRect(),k=Math.min(1,Math.max(0,(vh-r.top)/(vh*.85))),e=1-Math.pow(1-k,3),max=Math.min(64,innerWidth*.05);
  cw.style.setProperty('--ci',((1-e)*max).toFixed(1)+'px');cw.style.setProperty('--cr',((1-e)*36).toFixed(1)+'px');cw.style.setProperty('--ty',((1-e)*40).toFixed(1)+'px');
  nav.classList.toggle('is-lite',(p>.62||pr.getBoundingClientRect().top<70)&&ct.getBoundingClientRect().top>70);
  var nb=document.querySelector('.section_numbers');if(!counted&&nb.getBoundingClientRect().top<vh*.75){counted=true;nb.querySelectorAll('b[data-n]').forEach(count);}}
 addEventListener('scroll',on,{passive:true});addEventListener('resize',function(){W1.setup();on();});W1.setup();on();
})();
