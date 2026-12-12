/* strategy: page behaviour and hero animation (load after global.js) */

(function(){
 var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,DP=Math.min(devicePixelRatio||1,2);
 var R=Math.random,UC=[];for(var k=0;k<8;k++)UC.push([k&1?1:0,k&2?1:0,k&4?1:0]);
 var CE=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]];
 function cub(arr,ex,nf,ne,nodes){function add(u,ty){var d={ux:u[0],uy:u[1],uz:u[2],type:ty,jx:R()*2-1,jy:R()*2-1,jz:R()*2-1};for(var q in ex)d[q]=ex[q];arr.push(d);}
  for(var i=0;i<nf;i++)add([R(),R(),R()],0);for(i=0;i<ne;i++){var e=CE[i%12],t=R(),A=UC[e[0]],B=UC[e[1]];add([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,A[2]+(B[2]-A[2])*t],1);}
  for(i=0;i<8;i++)add(UC[i],nodes===true||(nodes==='top'&&UC[i][1])?2:1);}
 function fit(arr,N){var n=arr.filter(function(d){return d.type===2;}),r=arr.filter(function(d){return d.type!==2;});var out=n.slice();
  while(out.length<N){var c=Object.assign({},r[Math.floor(R()*r.length)]);c.jx=R()*2-1;c.jy=R()*2-1;c.jz=R()*2-1;if(c.type===0&&c.ux!==undefined){c.ux=R();c.uy=R();c.uz=R();}out.push(c);}return out.slice(0,N);}
 function forms(N){var F=[],sc=N/9000;
  // 01 strategy: a field of options; columns rise and settle, one clear priority stands tallest
  var a=[];for(var ix=0;ix<4;ix++)for(var iz=0;iz<4;iz++){var k=ix*4+iz;cub(a,{k:k,ix:ix,iz:iz,hb:.15+Math.pow((ix+iz)/6,1.3)*1.9+(k===15?.45:0)},380*sc,150*sc,'top');}
  F.push({d:fit(a,N),pos:function(d,t,o){var s=.19,h=d.hb*(.82+.18*Math.sin(t*.8+d.k*.9));o[0]=(d.ix-1.5)*.5+(d.ux-.5)*2*s;o[1]=1.05-d.uy*h;o[2]=(d.iz-1.5)*.5+(d.uz-.5)*2*s;o[3]=d.k===15?1:.3+.45*(d.ix+d.iz)/6;}});
  // 02 agents: two bands weave over and under in an endless loop, light travelling along them
  a=[];for(var b=0;b<2;b++){for(var i=0;i<3800*sc;i++)a.push({type:0,b:b,th:R()*6.2832,w:R()*1.8-.9,jx:R()*2-1,jy:R()*2-1,jz:R()*2-1});
   for(i=0;i<620*sc;i++)a.push({type:1,b:b,th:R()*6.2832,w:i%2?1:-1,jx:0,jy:0,jz:0});for(i=0;i<9;i++)a.push({type:2,b:b,th:i/9*6.2832+b*.35,w:0,jx:0,jy:0,jz:0});}
  F.push({d:fit(a,N),pos:function(d,t,o){var th=d.th+t*(d.type===2?.5:.16),sg=d.b?1:-1,l=Math.sin(2*th)*.38*sg;o[0]=Math.cos(th)*(1+d.w*.2);o[1]=l+d.w*.06*sg;o[2]=Math.sin(th)*(1+d.w*.2);o[3]=.4+.55*(.5+.5*Math.cos(2*th)*sg);}});
  // 03 custom: a system of modules; one piece lifts out, turns and slots back in, made to fit
  a=[];for(var px=0;px<3;px++)for(var py=0;py<3;py++)for(var pz=0;pz<3;pz++){var mv=px===1&&py===0&&pz===1;cub(a,{px:px,py:py,pz:pz,mv:mv},mv?620*sc:190*sc,mv?300*sc:100*sc,mv);}
  F.push({d:fit(a,N),pos:function(d,t,o){var e=.5+.5*Math.sin(t*.55),E=e*e*(3-2*e),off=d.mv?(.3+.7*E)*.7:0,rot=d.mv?E*1.2:0;var x=(d.ux-.5)*.34,y=(d.uy-.5)*.34,z=(d.uz-.5)*.34;
   if(rot){var c=Math.cos(rot),s2=Math.sin(rot),x2=x*c+z*s2;z=-x*s2+z*c;x=x2;}o[0]=(d.px-1)*.4+x;o[1]=(d.py-1)*.4+y-off*1.1;o[2]=(d.pz-1)*.4+z;o[3]=d.mv?1:.32+.3*(d.py===0?1:0)+.15*(d.px===2?1:0);}});
  // 04 integration: one core, six systems around it, signals flowing both ways
  a=[];cub(a,{g:'hub'},1400*sc,420*sc,true);for(var j=0;j<6;j++){cub(a,{g:'sat',j:j},430*sc,160*sc,true);for(i=0;i<240*sc;i++)a.push({g:'link',j:j,s:R(),type:1,jx:0,jy:0,jz:0});for(i=0;i<3;i++)a.push({g:'pulse',j:j,ph:i/3+R()*.1,dir:i%2,type:2,jx:0,jy:0,jz:0});}
  F.push({d:fit(a,N),pos:function(d,t,o){function sat(j){var an=j/6*6.2832+t*.12;return [Math.cos(an)*1.15,Math.sin(j*1.9)*.28,Math.sin(an)*1.15];}
   if(d.g==='hub'){o[0]=(d.ux-.5)*.6;o[1]=(d.uy-.5)*.6;o[2]=(d.uz-.5)*.6;o[3]=1;return;}var S=sat(d.j);
   if(d.g==='sat'){o[0]=S[0]+(d.ux-.5)*.3;o[1]=S[1]+(d.uy-.5)*.3;o[2]=S[2]+(d.uz-.5)*.3;o[3]=.55;return;}
   var f=d.g==='link'?d.s:((d.ph+t*.28)%1),ff=d.dir?1-f:f,L=Math.hypot(S[0],S[1],S[2]),a0=.36/L,a1=1-.2/L,q=a0+(a1-a0)*ff;o[0]=S[0]*q;o[1]=S[1]*q;o[2]=S[2]*q;o[3]=1;}});
  // 05 digital experiences: layered screens breathing apart; the front one is live, a cursor moving through it
  a=[];for(j=0;j<3;j++){for(i=0;i<(j===0?600:900)*sc;i++)a.push({g:'f',j:j,u:R(),v:R(),type:0,jx:R()*2-1,jy:R()*2-1,jz:R()*2-1});for(i=0;i<640*sc;i++){var sd2=i%4,tt=R();a.push({g:'e',j:j,u:sd2<2?tt:(sd2===2?0:1),v:sd2<2?(sd2?1:0):tt,type:1,jx:0,jy:0,jz:0});}
   for(i=0;i<4;i++)a.push({g:'e',j:j,u:i&1?1:0,v:i&2?1:0,type:2,jx:0,jy:0,jz:0});}
  for(i=0;i<2600*sc;i++){var row=Math.floor(R()*6),len=[.55,.85,.4,.7,.3,.6][row];a.push({g:'ui',j:0,u:.08+R()*len*.84,v:.16+row*.13,type:0,jx:R()*2-1,jy:R()*2-1,jz:R()*2-1});}
  a.push({g:'cur',j:0,type:2,jx:0,jy:0,jz:0});
  F.push({d:fit(a,N),pos:function(d,t,o){var sp=1+.3*Math.sin(t*.6),j=d.j,W=1.5,H=.98,cx=(j-1)*-.3,cy=(j-1)*-.3,cz=(j-1)*.5*sp,u=d.u,v=d.v;
   if(d.g==='cur'){var c=(t*.09)%1;u=.15+.7*c;v=.3+.35*Math.sin(c*6.2832);}o[0]=cx+(u-.5)*W;o[1]=cy+(v-.5)*H;o[2]=cz;o[3]=j===0?(d.g==='ui'||d.g==='cur'?1:.55):.3;}});
  return F;}
 var mc=document.getElementById('vfx'),mx=mc.getContext('2d'),N=innerWidth<700?4500:10000,FF=forms(N)[0],P=[],mw,mh,mouse={x:-1,y:-1},hov=0,spin=0,T=[0,0,0,0];
 for(var i=0;i<N;i++)P.push({x:(Math.random()-.5)*4,y:(Math.random()-.5)*4,z:(Math.random()-.5)*4,j:Math.random()*6.28,c:Math.random()});
 function ms(){mw=mc.clientWidth*DP;mh=mc.clientHeight*DP;mc.width=mw;mc.height=mh;}ms();addEventListener('resize',ms);
 var host=document.querySelector('.section_service-hero');host.addEventListener('pointermove',function(e){var r=mc.getBoundingClientRect();mouse.x=(e.clientX-r.left)*DP;mouse.y=(e.clientY-r.top)*DP;});host.addEventListener('pointerleave',function(){mouse.x=-1;});
 (function draw(t){requestAnimationFrame(draw);var br=mc.getBoundingClientRect();if(br.bottom<0)return;var sc=Math.min(1,Math.max(0,-host.getBoundingClientRect().top/innerHeight));
  mx.globalCompositeOperation='source-over';mx.clearRect(0,0,mw,mh);mx.globalCompositeOperation='lighter';hov+=((mouse.x>=0?1:0)-hov)*.08;
  spin+=reduce?0:.0012;var ya=-0.75+Math.sin(spin)*.35,ca=Math.cos(ya),sa=Math.sin(ya),tl=-0.26,ct=Math.cos(tl),st=Math.sin(tl),sd=Math.min(mw,mh)*0.42,cx=mw/2,cy=mh/2-sd*0.45,col=Math.max(2,Math.round(2.2*DP)),dh=Math.max(2,2*DP),dw=Math.max(1,DP),tt=reduce?0:t*.001;
  for(var i=0;i<N;i++){var p=P[i],dd=FF.d[i],e=reduce?1:.04+p.c*.035;FF.pos(dd,tt,T);var jj=dd.type===0?.012:0,spr=1+sc*.8;
   p.x+=(T[0]*spr+dd.jx*(jj+sc*.4)-p.x)*e;p.y+=(T[1]*spr+dd.jy*(jj+sc*.4)-p.y)*e;p.z+=(T[2]*spr+dd.jz*(jj+sc*.4)-p.z)*e;
   var x=p.x*ca+p.z*sa,z=-p.x*sa+p.z*ca,y=p.y*ct-z*st;z=p.y*st+z*ct;var per=6/(6+z),X=cx+x*sd*per,Y=cy+y*sd*per;
   if(mouse.x>=0){var dx=X-mouse.x,dy=Y-mouse.y,d=Math.hypot(dx,dy),R0=sd*.45,f=Math.max(0,R0-d)/R0;X+=dx/(d+1e-3)*f*f*R0*.3*hov;Y+=dy/(d+1e-3)*f*f*R0*.3*hov;}
   var depth=Math.max(0,Math.min(1,(1.3-z)/2.6)),lit=T[3],ty=dd.type,fade=1-sc*.6;
   if(ty===2){var q=(2.6+depth*1.6)*DP;mx.globalAlpha=(.25*depth+.1)*fade;mx.fillStyle='#A297FD';mx.fillRect(X-q*1.6,Y-q*1.6,q*3.2,q*3.2);mx.globalAlpha=(.6+.4*depth)*fade;mx.fillStyle='#fff';mx.fillRect(X-q/2,Y-q/2,q,q);continue;}
   if(ty===1){mx.globalAlpha=(.45+.55*depth)*fade;mx.fillStyle='#F1EFFC';mx.fillRect(X,Y,dw*1.2,dw*1.2);continue;}
   X=Math.round(X/col)*col;mx.globalAlpha=(.14+.6*depth)*(.4+.6*lit)*fade;mx.fillStyle=p.c<.35?'#F1EFFC':p.c<.75?'#A297FD':'#7a4cf5';mx.fillRect(X,Y,dw,dh);}
  mx.globalAlpha=1;})(0);
 var pxs=document.querySelector('.section_pixels'),W1=PXWave(document.getElementById('px'),{splitVh:46,seed:0,from:'#000',to:'#fff',c:['#4B01DC','#7a4cf5','#A297FD','#d6d0fe','#F1EFFC']});
 var nav=document.querySelector('.nav_component'),cw=document.querySelector('.cta_wrapper'),dl=document.getElementById('deliver'),ct=document.getElementById('contact');
 function on(){var vh=innerHeight,q=pxs.getBoundingClientRect(),p=Math.min(1,Math.max(0,(vh*1.05-q.top)/(vh*1.5)));W1.draw(p);
  var r=cw.getBoundingClientRect(),k=Math.min(1,Math.max(0,(vh-r.top)/(vh*.85))),e=1-Math.pow(1-k,3),max=Math.min(64,innerWidth*.05);
  cw.style.setProperty('--ci',((1-e)*max).toFixed(1)+'px');cw.style.setProperty('--cr',((1-e)*36).toFixed(1)+'px');cw.style.setProperty('--ty',((1-e)*40).toFixed(1)+'px');
  nav.classList.toggle('is-lite',(p>.62||dl.getBoundingClientRect().top<70)&&ct.getBoundingClientRect().top>70);}
 addEventListener('scroll',on,{passive:true});addEventListener('resize',function(){W1.setup();on();});W1.setup();on();
})();
