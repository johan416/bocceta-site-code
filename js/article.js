/* article: page behaviour and hero animation (load after global.js) */

(function(){var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,DP=Math.min(devicePixelRatio||1,2);
window.H3M='mind';window.H3S=.72;window.H3X=.8;var c=document.getElementById('hc'),x=c.getContext('2d'),W,H;function sz(){W=c.clientWidth*DP;H=c.clientHeight*DP;c.width=W;c.height=H;if(typeof onSz=='function')onSz();}addEventListener('resize',sz);// shared 3D particle scene: same language as the studio black hole (dense particles, depth, slow motion, drag, scroll dispersal)
var mob,R,CX,CY,SCALE=window.H3S||1;
function onSz(){mob=W<900*DP;R=mob?W*.36*SCALE:Math.min(W*.25,H*.42)*SCALE;CX=W*(mob?.5:(window.H3X||.72));CY=H*(mob?.32:.5);}
sz();
var MODE=window.H3M,rnd=(function(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};})(7);
var NS=mob?7000:(MODE==='voice'?30000:22000),NF=MODE==='mind'?(mob?3000:9000):0,ND=mob?600:2200,N=NS+NF+ND;
var bx=new Float32Array(N),by=new Float32Array(N),bz=new Float32Array(N),sd=new Float32Array(N),ci=new Uint8Array(N);
for(var i=0;i<NS;i++){var y=1-2*(i+.5)/NS,r=Math.sqrt(1-y*y),th=i*2.399963;bx[i]=Math.cos(th)*r;by[i]=y;bz[i]=Math.sin(th)*r;sd[i]=rnd();ci[i]=sd[i]<.18?0:sd[i]<.7?1:2;}
// neurons: nodes on the surface linked by curved filaments that pass through the volume
var NN=26,nx=[],ny=[],nz=[],E=[];for(var k=0;k<NN;k++){var a=rnd()*6.2832,v=rnd()*2-1,s=Math.sqrt(1-v*v);nx.push(Math.cos(a)*s);ny.push(v);nz.push(Math.sin(a)*s);}
for(var k=0;k<NN;k++){var d=[];for(var j=0;j<NN;j++)if(j!==k)d.push([(nx[k]-nx[j])**2+(ny[k]-ny[j])**2+(nz[k]-nz[j])**2,j]);d.sort(function(a,b){return a[0]-b[0];});for(var m=0;m<4;m++)if(k<d[m][1])E.push([k,d[m][1]]);}
var fe=new Uint16Array(NF),fu=new Float32Array(NF),fo=new Float32Array(NF);for(var i=0;i<NF;i++){fe[i]=Math.floor(rnd()*E.length);fu[i]=rnd();fo[i]=(rnd()-.5)*(rnd()<.8?.025:.07);}
for(var i=NS+NF;i<N;i++){var a=rnd()*6.2832,v=rnd()*2-1,s=Math.sqrt(1-v*v),rr=1.25+Math.pow(rnd(),1.6)*1.4;bx[i]=Math.cos(a)*s*rr;by[i]=v*rr*.7;bz[i]=Math.sin(a)*s*rr;sd[i]=rnd();}
var COL=['#ffffff','#A297FD','#7a4cf5'];
var rotY=0,tilt=.32,spin=1,drag=null,sec=c.closest('section');c.style.touchAction='pan-y';
sec.addEventListener('pointerdown',function(e){if(e.target.closest('a,button'))return;drag={x:e.clientX,y:e.clientY};});
addEventListener('pointermove',function(e){if(!drag)return;spin+=(e.clientX-drag.x)*.03;tilt=Math.max(-.6,Math.min(.9,tilt+(e.clientY-drag.y)*.004));drag.x=e.clientX;drag.y=e.clientY;});
addEventListener('pointerup',function(){drag=null;});sec.style.cursor='grab';
var PX=new Float32Array(N),PY=new Float32Array(N),PZ=new Float32Array(N),PA=new Float32Array(N),last=0;
(function f(t){requestAnimationFrame(f);var rb=sec.getBoundingClientRect();if(rb.bottom<0)return;var tt=reduce?8:t*.001,dt=Math.min(.05,(t-last)*.001||0);last=t;
 var sc=Math.min(1,Math.max(0,-rb.top/(rb.height*.85))),ds=Math.pow(sc,1.3);
 if(!drag){spin+=(1-spin)*.02;tilt+=(.32+.06*Math.sin(tt*.13)-tilt)*.01;}rotY+=dt*.07*spin;
 var cy=Math.cos(rotY),sy=Math.sin(rotY),cx=Math.cos(tilt),sx=Math.sin(tilt),D=3.2,q=Math.max(1.4,1.5*DP);
 // wave source for the voice: fixed in view, front-left, toward the headline
 var Sx=-.78,Sy=.12,Sz=.62;
 x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';
 var cur=-1;{
  for(var i=0;i<N;i++){var X,Y,Z,al,disp=0,cc;
   if(i<NS){X=bx[i];Y=by[i];Z=bz[i];cc=ci[i];
    if(MODE==='mind'){var m=1+.07*Math.sin(3.1*X+tt*.5)*Math.sin(2.6*Y+tt*.37)+.05*Math.sin(4.3*Z-tt*.45+Y*2);X*=m;Y*=m;Z*=m;al=.42;}
   }else if(i<NS+NF){var j=i-NS,e=E[fe[j]],A=e[0],B=e[1],u=(fu[j]+tt*.05*(.6+sd[j]))%1,w=1-u;
    X=nx[A]*w+nx[B]*u;Y=ny[A]*w+ny[B]*u;Z=nz[A]*w+nz[B]*u;var L=Math.sqrt(X*X+Y*Y+Z*Z)||1,rad=(1.0-.07*Math.sin(u*Math.PI))/L,tp=Math.sin(u*Math.PI);
    X=X*rad+fo[j]*tp;Y=Y*rad+fo[(j*7)%NF]*tp;Z=Z*rad+fo[(j*13)%NF]*tp;cc=Math.abs(fo[j])<.006?0:1;al=.75;
   }else{X=bx[i];Y=by[i];Z=bz[i];var a2=tt*.02*(1+sd[i]);var c2=Math.cos(a2),s2=Math.sin(a2),t2=X*c2-Z*s2;Z=X*s2+Z*c2;X=t2;cc=sd[i]<.3?0:2;al=.22*sd[i]+.06;}
   // rotate
   var x1=X*cy-Z*sy,z1=X*sy+Z*cy,y1=Y*cx-z1*sx,z2=Y*sx+z1*cx;
   if(MODE==='voice'&&i<NS){var dd=Math.acos(Math.max(-1,Math.min(1,x1*Sx+y1*Sy+z2*Sz)));
    for(var p=0;p<3;p++){var ph=(tt*.16+p/3)%1,fr=ph*3.0,g=(dd-fr)/.22;if(g>-3&&g<3)disp+=.07*(1-ph)*Math.exp(-g*g)*Math.cos(g*5.5);}
    disp+=.012*Math.sin(tt*1.3+bx[i]*4);var m2=1+disp;x1*=m2;y1*=m2;z2*=m2;cc=disp>.022?0:(ci[i]===0?1:ci[i]);al=.28+Math.min(.72,Math.abs(disp)*11);}
   if(ds>0){var k2=1+ds*(1.2+2.2*sd[i]);x1*=k2;y1=y1*k2-ds*(sd[i]-.5)*.8;z2*=k2;}
   if(cc!==cur){x.fillStyle=COL[cc];cur=cc;}
   var s3=D/(D-z2);if(s3<=0)continue;var dep=Math.pow((z2+1.3)/2.6,1.6);
   x.globalAlpha=Math.max(0,Math.min(1,al*(.25+.9*dep)*(1-ds*.75)));var sz2=q*(.75+.5*s3);
   x.fillRect(CX+x1*R*s3,CY-y1*R*s3,sz2,sz2);}}
 // soft core glow so the form reads as a lit volume
 var g=x.createRadialGradient(CX,CY,0,CX,CY,R*1.1);g.addColorStop(0,'rgba(162,151,253,'+(.10*(1-ds))+')');g.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=1;x.fillStyle=g;x.fillRect(CX-R*1.1,CY-R*1.1,R*2.2,R*2.2);
 if(MODE==='mind'){for(var k=0;k<NN;k++){var X=nx[k],Y=ny[k],Z=nz[k],x1=X*cy-Z*sy,z1=X*sy+Z*cy,y1=Y*cx-z1*sx,z2=Y*sx+z1*cx,s3=D/(D-z2),px=CX+x1*R*s3,py=CY-y1*R*s3,pr=R*.05*(1+.35*Math.sin(tt*1.4+k));
   var gg=x.createRadialGradient(px,py,0,px,py,pr);gg.addColorStop(0,'rgba(255,255,255,'+(.55*(z2+1.2)/2.2*(1-ds))+')');gg.addColorStop(.3,'rgba(162,151,253,'+(.3*(1-ds))+')');gg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gg;x.fillRect(px-pr,py-pr,pr*2,pr*2);}}
 x.globalAlpha=1;})(0);
// reading progress
var bar=document.querySelector('.article_progress i'),body=document.querySelector('.article_content');addEventListener('scroll',function(){var r=body.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.3-r.top)/(r.height-innerHeight*.5)));bar.style.transform='scaleX('+p.toFixed(3)+')';},{passive:true});
var pxs=document.querySelector('.section_pixels'),W1=pxs?PXWave(document.getElementById('px'),{splitVh:46,seed:0,from:'#000',to:'#fff',c:['#4B01DC','#7a4cf5','#A297FD','#d6d0fe','#F1EFFC']}):null;
var nav=document.querySelector('.nav_component'),cw=document.querySelector('.cta_wrapper'),fw=document.querySelector('#first'),ct=document.getElementById('contact');
function on(){var vh=innerHeight,p=1;if(W1){var q=pxs.getBoundingClientRect();p=Math.min(1,Math.max(0,(vh*1.05-q.top)/(vh*1.5)));W1.draw(p);}
 if(cw){var r=cw.getBoundingClientRect(),k=Math.min(1,Math.max(0,(vh-r.top)/(vh*.85))),e=1-Math.pow(1-k,3),mx=Math.min(64,innerWidth*.05);cw.style.setProperty('--ci',((1-e)*mx).toFixed(1)+'px');cw.style.setProperty('--cr',((1-e)*36).toFixed(1)+'px');cw.style.setProperty('--ty',((1-e)*40).toFixed(1)+'px');}
 nav.classList.toggle('is-lite',(p>.62&&!!W1||(fw&&fw.getBoundingClientRect().top<70))&&(!ct||ct.getBoundingClientRect().top>70));}
addEventListener('scroll',on,{passive:true});addEventListener('resize',function(){if(W1)W1.setup();on();});if(W1)W1.setup();on();})();
