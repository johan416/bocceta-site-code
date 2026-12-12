/* insights: page behaviour and hero animation (load after global.js) */

(function(){var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,DP=Math.min(devicePixelRatio||1,2);
var c=document.getElementById('hc'),x=c.getContext('2d'),W,H;function sz(){W=c.clientWidth*DP;H=c.clientHeight*DP;c.width=W;c.height=H;if(typeof onSz=='function')onSz();}addEventListener('resize',sz);// Insights hero: a bonsai built from particles. A twisting trunk with exposed roots, long branches that reach over the
// headline and layered needle pads. It grows in on load, sways in the wind, carries fragments of code that keep changing,
// lags in glitch bands, turns in 3D when dragged sideways and disperses on scroll.
var mob,U,OX,OY,N=0,X,Y,Z,B,SW,GR,C,OX0,OY0,OZ0,TP,EV=[],BC=document.createElement('canvas'),BX2=BC.getContext('2d'),SPR=(function(){var k=document.createElement('canvas');k.width=k.height=64;var g=k.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(176,160,255,1)');r.addColorStop(.4,'rgba(138,96,255,.35)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return k;})(),LB=[],MO=[],sec=c.closest('section'),t0=null;
var rnd;function seed(s){rnd=function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}
function hsh(a,b){var h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h);}
var COLS=['255,255,255','241,239,252','214,208,254','162,151,253','122,76,245','75,1,220'];
var CH='[]{}()<>/|_-=:;.01'+"'"+'AI#*+~';
function rstr(n){var s='';for(var i=0;i<n;i++)s+=Math.random()<.2?' ':CH[Math.floor(Math.random()*CH.length)];return s;}
function cr(P,t){var n=P.length-1,f=Math.min(n-1e-6,Math.max(0,t*n)),i=Math.floor(f),u=f-i,p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(n,i+2)],o=[];
 for(var k=0;k<3;k++)o.push(.5*((2*p1[k])+(-p0[k]+p2[k])*u+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*u*u+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*u*u*u));return o;}
function norm(v){var l=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l];}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
var L=norm([-.55,.7,.45]),TMP=[],ORG=[0,0,0],TY=0;
function add(x,y,z,b,sw,g){TMP.push(x,y,z,Math.max(0,Math.min(1,b)),sw,g,ORG[0],ORG[1],ORG[2],TY);}
function tube(P,r0,r1,n,tw,g0,g1,sw,dark){for(var i=0;i<n;i++){var t=Math.pow(rnd(),1.0),p=cr(P,t),q=cr(P,Math.min(1,t+.01)),p2=cr(P,Math.max(0,t-.01)),T=norm([q[0]-p2[0],q[1]-p2[1],q[2]-p2[2]]),
  A=Math.abs(T[1])<.9?[0,1,0]:[1,0,0],N1=norm(cross(T,A)),N2=cross(T,N1),a=rnd()*6.2832,rg=Math.sin(a*5+t*tw)*.5+.5,rr=(r0+(r1-r0)*Math.pow(t,.8))*(1+.16*rg+.05*(rnd()-.5)),
  nx=N1[0]*Math.cos(a)+N2[0]*Math.sin(a),ny=N1[1]*Math.cos(a)+N2[1]*Math.sin(a),nz=N1[2]*Math.cos(a)+N2[2]*Math.sin(a),li=nx*L[0]+ny*L[1]+nz*L[2];
  if(rg<.35&&rnd()<.45)continue; // grooves between bark ridges
  ORG=p;TY=0;
  add(p[0]+nx*rr,p[1]+ny*rr,p[2]+nz*rr,(dark||0)+.16+.72*Math.max(0,li)+.18*rg,sw*t,g0+(g1-g0)*t);}}
function line(P,n,b,g0,g1,sw){for(var i=0;i<n;i++){var t=i/n,p=cr(P,t);ORG=cr(P,Math.max(0,t-.06));TY=0;add(p[0]+(rnd()-.5)*.002,p[1]+(rnd()-.5)*.002,p[2],b+.1*(rnd()-.5),sw*(.4+.6*t),g0+(g1-g0)*t);}}
function pad(cx,cy,cz,w,h,n,g){var nt=Math.max(6,Math.round(n/55));
 for(var k=0;k<nt;k++){var a=rnd()*6.2832,r=Math.sqrt(rnd()),tx=cx+Math.cos(a)*r*w*.5,tz=cz+Math.sin(a)*r*w*.32,dome=1-r*r,ty=cy+h*(.15+.55*dome)*(.7+.3*rnd()),tr=.018+rnd()*.03,hf=dome;ORG=[tx,ty,tz];TY=1;
  for(var i=0;i<55;i++){var u=rnd()*2-1,ph=rnd()*6.2832,s=Math.sqrt(1-u*u),dx=s*Math.cos(ph),dy=u,dz=s*Math.sin(ph);if(dy<0)dy*=.45;var rr=tr*Math.pow(rnd(),.35);
   var li=dx*L[0]+dy*L[1]+dz*L[2],b=.1+.48*(dy*.5+.5)+.3*hf+.28*Math.max(0,li)+.1*(rnd()-.5);
   add(tx+dx*rr*1.5,ty+dy*rr*.75,tz+dz*rr*1.2,b,1,g+.3*r+.05*rnd());}}}
function build(){seed(31);TMP=[];LB=[];var D=mob?.42:1;
 var TR=[[0,0,0],[-.05,.09,.03],[.075,.2,-.02],[-.06,.33,.05],[.045,.45,-.03],[-.025,.57,.02],[.01,.68,0],[-.03,.77,0]];
 tube(TR,.09,.022,Math.round(11000*D),46,0,.35,0);
 // root flare and nebari
 for(var k=0;k<8;k++){var a=k/8*6.2832+rnd()*.4,l=.2+rnd()*.14,ca=Math.cos(a),sa=Math.sin(a);
  tube([[ca*.03,.07,sa*.03],[ca*.1,.025,sa*.08],[ca*l*.7,.004,sa*l*.5],[ca*l+(rnd()-.5)*.05,-.008,sa*l*.7]],.045,.005,Math.round(900*D),30,0,.12,0);}
 for(var i=0;i<Math.round(2600*D);i++){var a=rnd()*6.2832,r=Math.pow(rnd(),.7)*.42;ORG=[0,0,0];TY=0;add(Math.cos(a)*r,-.012+rnd()*.012,Math.sin(a)*r*.75,.12+.25*rnd()*(1-r/.42),0,.05+rnd()*.1);}
 var BR=[
  {t:.55,p:[[-.2,.43,.02],[-.47,.455,.05],[-.74,.475,.04],[-1.0,.52,.06]],r:.034,pads:[[-.98,.545,.06,.34,.075],[-.72,.525,.02,.26,.065],[-.46,.505,.09,.18,.055]]},
  {t:.72,p:[[-.18,.6,-.08],[-.43,.645,-.12],[-.7,.69,-.14]],r:.027,pads:[[-.71,.715,-.14,.32,.08],[-.44,.68,-.1,.22,.06]]},
  {t:.86,p:[[-.15,.74,.1],[-.31,.8,.12],[-.5,.845,.12]],r:.021,pads:[[-.5,.865,.12,.3,.075],[-.27,.825,.08,.17,.05]]},
  {t:1,p:[[-.05,.83,0],[-.07,.9,-.02]],r:.022,pads:[[-.08,.935,0,.4,.105],[.13,.895,.05,.22,.06],[-.27,.9,-.06,.2,.06]]},
  {t:.48,p:[[.15,.36,.05],[.33,.35,.08],[.55,.4,.1]],r:.028,pads:[[.56,.425,.1,.3,.07],[.33,.4,.06,.15,.05]]},
  {t:.7,p:[[.12,.56,-.1],[.28,.61,-.16],[.42,.645,-.18]],r:.021,pads:[[.44,.67,-.18,.25,.062]]},
  {t:.86,p:[[.1,.73,.05],[.21,.785,.06],[.32,.805,.04]],r:.017,pads:[[.33,.83,.04,.21,.058]]},
  {t:.63,p:[[.02,.52,-.2],[-.06,.57,-.38],[-.12,.62,-.5]],r:.019,pads:[[-.12,.645,-.5,.24,.062]]},
  {t:.79,p:[[-.06,.67,.18],[0,.71,.33],[.06,.745,.42]],r:.017,pads:[[.06,.77,.42,.22,.058]]}];
 for(var b=0;b<BR.length;b++){var br=BR[b],st=cr(TR,br.t*.88+.04),P0=[st].concat(br.p),P=[P0[0]];
  // crooked, gnarled limbs: every segment gets elbows
  for(var k=1;k<P0.length;k++){var a=P0[k-1],bb=P0[k];for(var m=1;m<=3;m++){var u=m/3;if(m<3){var j=.035*(1-k/P0.length*.5);P.push([a[0]+(bb[0]-a[0])*u+(rnd()-.5)*j*.6,a[1]+(bb[1]-a[1])*u+(rnd()-.5)*j-.012,a[2]+(bb[2]-a[2])*u+(rnd()-.5)*j]);}else P.push(bb);}}
  var len=0;for(var k=1;k<P.length;k++)len+=Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1],P[k][2]-P[k-1][2]);
  tube(P,br.r*.72,.005,Math.round(len*4200*D*(br.r/.03+.3)),24,.3,.55,.4,0);
  // side branchlets
  for(var k=0;k<5;k++){var s0=cr(P,.25+rnd()*.7),dn=[s0[0]+(rnd()-.5)*.14,s0[1]+.02+rnd()*.06,s0[2]+(rnd()-.5)*.12];tube([s0,[(s0[0]+dn[0])/2+(rnd()-.5)*.02,(s0[1]+dn[1])/2,(s0[2]+dn[2])/2],dn],.008,.002,Math.round(160*D),10,.45,.58,.6,0);}
  for(var q=0;q<br.pads.length;q++){var pd=br.pads[q];
   // fine twigs fanning from the branch into the underside of each pad
   var tw=Math.round(16*(pd[3]/.3)+4);for(var k=0;k<tw;k++){var s=cr(P,.45+.55*rnd()),ex=pd[0]+(rnd()-.5)*pd[3]*.9,ez=pd[2]+(rnd()-.5)*pd[3]*.5,ey=pd[1]+pd[4]*.05;
    line([s,[(s[0]+ex)/2+(rnd()-.5)*.05,Math.max(s[1],ey)+.02+rnd()*.03,(s[2]+ez)/2],[ex,ey,ez]],Math.round(46*D+8),.34,.5,.62,.7);}
   pad(pd[0],pd[1],pd[2],pd[3],pd[4],Math.round(pd[3]*pd[3]*30000*D+500),.6);
   for(var k=0;k<(mob?3:8);k++)LB.push({x:pd[0]+(rnd()-.5)*pd[3]*.8,y:pd[1]+pd[4]*(rnd()*.8),z:pd[2]+(rnd()-.5)*pd[3]*.4,t:rstr(3+Math.floor(rnd()*9)),c:rnd()<.5?2:(rnd()<.5?1:3),g:.75+rnd()*.2,sz:.8+rnd()*.4});
   for(var k=0;k<(mob?10:24);k++){var a=rnd()*6.2832,r=Math.sqrt(rnd());LB.push({x:pd[0]+Math.cos(a)*r*pd[3]*.5,y:pd[1]+pd[4]*(.15+.6*(1-r*r))*(.6+.4*rnd()),z:pd[2]+Math.sin(a)*r*pd[3]*.32,t:rstr(1),c:rnd()<.4?1:(rnd()<.5?2:0),g:.72+.25*r,sz:.75,one:1});}}
  for(var k=0;k<(mob?2:5);k++){var p=cr(P,.2+rnd()*.75);LB.push({x:p[0],y:p[1]+.015,z:p[2]+.02,t:rstr(2+Math.floor(rnd()*6)),c:rnd()<.5?2:3,g:.42+.2*rnd(),sz:.8});}}
 for(var k=0;k<(mob?8:22);k++){var tq=.05+rnd()*.85,p=cr(TR,tq),a=rnd()*6.2832;LB.push({x:p[0]+Math.cos(a)*.07,y:p[1],z:p[2]+Math.sin(a)*.07,t:rstr(1+Math.floor(rnd()*5)),c:rnd()<.5?2:4,g:tq*.35,sz:.8});}
 var ST=10;N=TMP.length/ST;X=new Float32Array(N);OX0=new Float32Array(N);OY0=new Float32Array(N);OZ0=new Float32Array(N);TP=new Uint8Array(N);Y=new Float32Array(N);Z=new Float32Array(N);B=new Float32Array(N);SW=new Float32Array(N);GR=new Float32Array(N);C=new Uint8Array(N);
 var idx=[];for(var i=0;i<N;i++){var b=TMP[i*ST+3];idx.push([b>.82?0:b>.66?1:b>.5?2:b>.36?3:b>.22?4:5,i]);}idx.sort(function(a,b){return a[0]-b[0];});
 for(var j=0;j<N;j++){var i=idx[j][1],o=i*ST;X[j]=TMP[o];Y[j]=TMP[o+1];Z[j]=TMP[o+2];B[j]=TMP[o+3];SW[j]=TMP[o+4];GR[j]=TMP[o+5];OX0[j]=TMP[o+6];OY0[j]=TMP[o+7];OZ0[j]=TMP[o+8];TP[j]=TMP[o+9];C[j]=idx[j][0];}TMP=null;
 LB.sort(function(a,b){return a.sz-b.sz;});
 MO=[];for(var i=0;i<(mob?160:340);i++){var l=rnd();MO.push({x:rnd(),y:rnd(),s:.3+rnd(),c:rnd(),ph:rnd()*6.28,l:l,big:false,col:rnd()<.7?'162,151,253':(rnd()<.5?'214,208,254':'122,76,245')});}MO.sort(function(a,b){return a.col<b.col?-1:1;});}
var GC=null,RT=null,fr=0,HAL={},HS=document.createElement('canvas'),HSx=HS.getContext('2d'),HM=document.createElement('canvas'),HMx=HM.getContext('2d');
function glyphs(){var cs=Math.round((mob?8:9)*DP),cols=Math.ceil(W/cs),rows=Math.ceil(H/cs),cnt=new Uint16Array(cols*rows),sb=new Float32Array(cols*rows),ct=Math.cos(.13),st=Math.sin(.13),Dc=3.4;
 for(var i=0;i<N;i+=2){var z2=-Y[i]*st+Z[i]*ct,s=Dc/(Dc-z2),sx=OX+X[i]*U*s,sy=OY-(Y[i]*ct+Z[i]*st-.02)*U*s,cx=Math.floor(sx/cs),cy=Math.floor(sy/cs);if(cx<0||cy<0||cx>=cols||cy>=rows)continue;var k=cy*cols+cx;cnt[k]++;sb[k]+=B[i];}
 GC=[];RT=new Float32Array(cols*rows);for(var k=0;k<cols*rows;k++){var yy=Math.floor(k/cols)/rows;RT[k]=.55+.75*Math.random()*.7+.3*(1-yy)*Math.random();if(cnt[k]>=2)GC.push({x:(k%cols)*cs,y:Math.floor(k/cols)*cs,b:sb[k]/cnt[k],d:Math.random()*.35,k:k,c:CH[Math.floor(Math.random()*CH.length)]});}GC.cs=cs;GC.cols=cols;GC.rows=rows;}
function onSz(){mob=W<900*DP;U=mob?W*.74:H*.86;OX=W*(mob?.66:.69);OY=H*(mob?.53:.91);if(!N||onSz.m!==mob){onSz.m=mob;build();}glyphs();}
sz();
var rot=0,vr=0,tgt=0,drag=null,FL=0;c.style.touchAction='pan-y';
sec.addEventListener('pointerdown',function(e){if(e.target.closest('a,button,input'))return;drag={x:e.clientX,y:e.clientY,on:false};});
addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;if(!drag.on&&Math.abs(dx)>4&&Math.abs(dx)>Math.abs(e.clientY-drag.y))drag.on=true;if(drag.on){tgt=Math.max(-.42,Math.min(.42,tgt+dx*.0022));drag.x=e.clientX;drag.y=e.clientY;sec.style.cursor='grabbing';}});
addEventListener('pointerup',function(){drag=null;sec.style.cursor='';});addEventListener('pointercancel',function(){drag=null;});
(function f(t){requestAnimationFrame(f);var rb=sec.getBoundingClientRect();if(rb.bottom<0)return;if(t0===null)t0=t;
 var tt=reduce?4:t*.001,el=reduce?9:(t-t0)*.001,sc=Math.min(1,Math.max(0,-rb.top/(rb.height*.85))),ds=Math.pow(sc,1.3),fade=1-ds*.55,grow=9,intro=!reduce&&el<1.45;
 if(!drag||!drag.on)tgt+=((reduce?0:Math.sin(tt*.1)*.08)-tgt)*.008;rot+=(tgt-rot)*.06;
 var cr2=Math.cos(rot),sr=Math.sin(rot),ct=Math.cos(.13),st=Math.sin(.13),Dc=3.4,q=Math.max(1.5,Math.round(1.5*DP)),qs=q,scan=(((tt*.085)%1.35)-.15)*H;
 // a few particles at a time slip into code and back
 if(!reduce&&!intro&&EV.length<(mob?2:4)&&Math.random()<.05){var j=Math.floor(Math.random()*N);if(TP[j]===1)EV.push({x:X[j],y:Y[j],z:Z[j],t0:tt,d:1.8+Math.random(),s:rstr(3+Math.floor(Math.random()*7))});}
 EV=EV.filter(function(e){return tt-e.t0<e.d;});var NE=EV.length;for(var k=0;k<NE;k++){var e=EV[k],p=(tt-e.t0)/e.d;e.v=Math.sin(Math.PI*Math.min(1,p*1.25))*(p>.8?Math.max(0,(1-p)*5):1);}
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,W,H);
 // halo that wraps the tree itself: a very soft, violet-tinted copy of the tree, refreshed now and then
 if(HAL.ready){x.globalCompositeOperation='lighter';x.globalAlpha=.3*fade;x.drawImage(HM,0,0,W,H);x.globalCompositeOperation='source-over';}
 var mc='';
 // atmosphere: motes in layers of depth that drift and answer the drag with parallax
 for(var i=0;i<MO.length;i++){var m=MO[i],par=(m.l-.5)*rot*W*.12,px=((m.x*W+Math.sin(tt*.13*m.s+m.ph)*40*DP+tt*3*m.s*DP+par)%W+W)%W,py=((m.y*H-tt*4*m.s*DP)%H+H)%H,tw=.5+.5*Math.sin(tt*1.1*m.s+m.ph),a=(.15+.35*m.c)*(.6+.4*tw)*fade*Math.min(1,el*1.5)*Math.min(1,el*.4);
  if(m.big){var rr=(6+18*m.l)*DP;x.globalAlpha=a*.6;x.drawImage(SPR,px-rr,py-rr,rr*2,rr*2);}
  else{x.globalAlpha=a;if(m.col!==mc){mc=m.col;x.fillStyle='rgb('+mc+')';}x.fillRect(Math.round(px),Math.round(py),qs,qs);}}
 var cur=-1,wa=reduce?0:1;
 x.globalCompositeOperation='lighter';for(var i=0;i<N;i++){var e=1;
  var px=X[i],py=Y[i],pz=Z[i],sw=SW[i];
  if(sw>0&&wa){var wv=Math.sin(tt*.75+px*3.1+py*2.3)*.0085;px+=wv*sw*(py+.2);pz+=wv*.5*sw;}
  var ev=1;if(NE)for(var k=0;k<NE;k++){var E=EV[k],dx=px-E.x,dy=py-E.y,dz=pz-E.z,d2=dx*dx+dy*dy*2.5+dz*dz;if(d2<.0025){ev*=1-E.v*(1-d2/.0025)*.95;}}
  if(ds>0){var h1=hsh(i,1),h2=hsh(i,2),h3=hsh(i,3),k3=ds*(.2+.5*h1);px+=(h1-.5)*k3*.5;py+=(h2-.4)*k3*.3;pz+=(h3-.5)*k3*.5;}
  var x1=px*cr2+pz*sr,z1=-px*sr+pz*cr2,y1=py*ct+z1*st,z2=-py*st+z1*ct,s=Dc/(Dc-z2),sx=OX+x1*U*s,sy=OY-(y1-.02)*U*s;
  var sb=Math.max(0,1-Math.abs(sy-scan)/(30*DP));if(intro){var gx=Math.floor(sx/GC.cs),gy=Math.floor(sy/GC.cs),rt=(gx>=0&&gy>=0&&gx<GC.cols&&gy<GC.rows)?RT[gy*GC.cols+gx]:1.3,dl=el-rt;if(dl<0)continue;if(dl<.2)sb=Math.max(sb,(1-dl/.2)*.45);}
  if(C[i]!==cur){cur=C[i];x.fillStyle='rgb('+COLS[cur]+')';}
  var dep=Math.max(.35,Math.min(1.1,.75+z2*.9));x.globalAlpha=Math.min(1,((.15+.68*B[i]*B[i])*dep*fade+sb*.25*B[i])*ev);
  x.fillRect(Math.round(sx),Math.round(sy),qs,qs);}
 x.globalCompositeOperation='source-over';
 // the tree is first written in code; the scan resolves it into particles
 if(intro&&GC){x.font='400 '+Math.round(GC.cs*1.05)+'px "Geist Mono",ui-monospace,monospace';x.textBaseline='top';
  for(var k=0;k<GC.length;k++){var gg=GC[k],rt=RT[gg.k];if(el<gg.d||el>rt)continue;var nr=Math.max(0,1-(rt-el)/.35);if(Math.random()<.12+nr*.5)gg.c=CH[Math.floor(Math.random()*CH.length)];
   x.globalAlpha=Math.min(1,(.25+.6*gg.b)*Math.min(1,(el-gg.d)/.2))*(1-nr*.6)*fade;x.fillStyle=gg.b>.55?'#d6d0fe':gg.b>.35?'#A297FD':'#7a4cf5';x.fillText(gg.c,gg.x,gg.y);}}
 // bloom: a soft copy of the tree glows over itself
 var bw=Math.max(1,Math.floor(W/(6*DP))),bh=Math.max(1,Math.floor(H/(6*DP)));if(BC.width!==bw){BC.width=bw;BC.height=bh;}
 
 if(!intro&&(fr++%10===0||!HAL.ready)){var hw=Math.max(8,Math.round(W/(40*DP))),hh=Math.max(8,Math.round(H/(40*DP)));if(HS.width!==hw){HS.width=hw;HS.height=hh;HM.width=hw*4;HM.height=hh*4;}
  HSx.globalCompositeOperation='copy';HSx.globalAlpha=1;HSx.drawImage(c,0,0,hw,hh);HSx.globalCompositeOperation='source-atop';HSx.fillStyle='rgba(104,52,240,.55)';HSx.fillRect(0,0,hw,hh);
  HMx.globalCompositeOperation='copy';HMx.imageSmoothingQuality='high';HMx.drawImage(HS,0,0,hw*4,hh*4);HAL.ready=true;}
 // code woven through the tree, and the particles that became code
 var fs=(mob?8.5:10)*DP;x.textBaseline='middle';
 if(!reduce&&tt-FL>.09){FL=tt;for(var k=0;k<6;k++){var lb=LB[Math.floor(Math.random()*LB.length)],a=lb.t.split('');a[Math.floor(Math.random()*a.length)]=CH[Math.floor(Math.random()*CH.length)];lb.t=a.join('');}}
 var lastF='';
 for(var i=0;i<LB.length;i++){var l=LB[i];var la=intro?0:Math.min(1,(el-1.45)*3),wv=wa?Math.sin(tt*.75+l.x*3.1+l.y*2.3)*.0085*(l.y+.2):0,px=l.x+wv,pz=l.z,
   x1=px*cr2+pz*sr,z1=-px*sr+pz*cr2,z2=-l.y*st+z1*ct,s=Dc/(Dc-z2),sx=OX+x1*U*s,sy=OY-(l.y-.02)*U*s,sb=Math.max(0,1-Math.abs(sy-scan)/(30*DP));
  var F=(Math.round(fs*l.sz*s/(2*DP))*2*DP).toFixed(0);if(F!==lastF){x.font='400 '+F+'px "Geist Mono",ui-monospace,monospace';lastF=F;}
  if(la<=0)continue;x.fillStyle=sb>.3?'rgb(255,255,255)':'rgb('+COLS[l.c]+')';x.globalAlpha=Math.min(1,((l.one?.42:.62)+.35*sb)*la*fade*Math.max(.3,Math.min(1,.8+z2)));x.fillText(l.t,sx,sy);}
 for(var k=0;k<NE;k++){var E=EV[k],x1=E.x*cr2+E.z*sr,z1=-E.x*sr+E.z*cr2,z2=-E.y*st+z1*ct,s=Dc/(Dc-z2),sx=OX+x1*U*s,sy=OY-(E.y-.02)*U*s,p=(tt-E.t0)/E.d,txt=E.s;
  if(p<.25||p>.75){var a=txt.split('');for(var j=0;j<a.length;j++)if(Math.random()<.5)a[j]=CH[Math.floor(Math.random()*CH.length)];txt=a.join('');}
  x.font='500 '+(fs*1.15).toFixed(1)+'px "Geist Mono",ui-monospace,monospace';x.globalAlpha=E.v*fade;x.fillStyle='rgb(226,220,255)';x.fillText(txt,sx-txt.length*fs*.33,sy);}
 // contrast: the tree fades behind the headline and the intro text
 x.globalCompositeOperation='destination-out';x.globalAlpha=1;
 if(mob){var lg=x.createLinearGradient(0,H*.55,0,H*.66);lg.addColorStop(0,'rgba(0,0,0,0)');lg.addColorStop(1,'rgba(0,0,0,.96)');x.fillStyle=lg;x.fillRect(0,H*.55,W,H*.45);}
 else{x.save();x.translate(W*.26,H*.745);x.scale(1,.44);var rg=x.createRadialGradient(0,0,0,0,0,W*.34);rg.addColorStop(0,'rgba(0,0,0,.97)');rg.addColorStop(.6,'rgba(0,0,0,.82)');rg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=rg;x.fillRect(-W*.34,-W*.34,W*.68,W*.68);x.restore();}
 x.globalCompositeOperation='source-over';})(0);

document.querySelectorAll('.insights_tabs button').forEach(function(b){b.addEventListener('click',function(){var f=b.dataset.f;document.querySelectorAll('.insights_tabs button').forEach(function(o){o.setAttribute('aria-pressed',o===b);});document.querySelectorAll('.insights_card').forEach(function(c){c.hidden=!(f==='All'||c.dataset.t===f);});});});
var pxs=document.querySelector('.section_pixels'),W1=pxs?PXWave(document.getElementById('px'),{splitVh:46,seed:0,from:'#000',to:'#fff',c:['#4B01DC','#7a4cf5','#A297FD','#d6d0fe','#F1EFFC']}):null;
var nav=document.querySelector('.nav_component'),cw=document.querySelector('.cta_wrapper'),fw=document.querySelector('#first'),ct=document.getElementById('contact');
function on(){var vh=innerHeight,p=1;if(W1){var q=pxs.getBoundingClientRect();p=Math.min(1,Math.max(0,(vh*1.05-q.top)/(vh*1.5)));W1.draw(p);}
 if(cw){var r=cw.getBoundingClientRect(),k=Math.min(1,Math.max(0,(vh-r.top)/(vh*.85))),e=1-Math.pow(1-k,3),mx=Math.min(64,innerWidth*.05);cw.style.setProperty('--ci',((1-e)*mx).toFixed(1)+'px');cw.style.setProperty('--cr',((1-e)*36).toFixed(1)+'px');cw.style.setProperty('--ty',((1-e)*40).toFixed(1)+'px');}
 nav.classList.toggle('is-lite',(p>.62&&!!W1||(fw&&fw.getBoundingClientRect().top<70))&&(!ct||ct.getBoundingClientRect().top>70));}
addEventListener('scroll',on,{passive:true});addEventListener('resize',function(){if(W1)W1.setup();on();});if(W1)W1.setup();on();})();
