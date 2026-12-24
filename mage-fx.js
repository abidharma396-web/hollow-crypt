/* Efek pixel-art khusus Mage (api). Hanya visual: damage/cooldown tidak diubah.
   Palet: kuning, coklat, merah, oranye (tanpa ungu/biru). Dibuat dengan pola yang sama seperti assassin-fx.js:
   partikel disimpan di game.fx.__mgf lalu digambar saat Fx.draw; efek langsung (bola api, charge senjata) dibaca dari state game. */
(()=>{"use strict";
const TAU=Math.PI*2,M=Math,R=M.round,cl=(v,a,b)=>M.max(a,M.min(b,v));
/* palet: gelap(coklat) -> terang(kuning krem) */
const P=["#1c0804","#3d1a0c","#6b3216","#9c2410","#d4361a","#ff5a1a","#ff9a3c","#ffc84a","#ffe08a","#fff4c0"];
const BR=["#3d1a0c","#6b3216","#a0612c"];                 /* coklat: debu, batu, arang */
const EMB=[P[5],P[6],P[7],P[8]];                           /* warna bara */
const now=()=>performance.now()/1000,rnd=(a,b)=>a+M.random()*(b-a);
const hs=n=>{const v=M.sin(n*127.1)*43758.5453;return v-M.floor(v)};
const add=(host,p)=>{const L=host.__mgf||(host.__mgf=[]);if(L.length<300){p.born=now();p.seed=M.random()*999;L.push(p)}};

/* ---------- rasterisasi pixel tajam (tanpa anti-alias) ---------- */
function poly(c,pts,col){let y0=1e9,y1=-1e9;for(const p of pts){y0=M.min(y0,p[1]);y1=M.max(y1,p[1])}c.fillStyle=col;
 for(let y=M.floor(y0);y<=y1;y++){const xs=[],m=y+.5;for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];if((a[1]>m)!==(b[1]>m))xs.push(a[0]+(m-a[1])*(b[0]-a[0])/(b[1]-a[1]))}
  xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const l=R(xs[i]),w=R(xs[i+1])-l;if(w>0)c.fillRect(l,y,w,1)}}}
const dot=(c,x,y,s,col)=>{c.fillStyle=col;c.fillRect(R(x-s/2),R(y-s/2),s,s)};
function seg(c,x0,y0,x1,y1,s,col){const n=M.ceil(M.hypot(x1-x0,y1-y0))||1;for(let i=0;i<=n;i++)dot(c,x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,s,col)}
function arc(c,x,y,rx,ry,a0,a1,s,col){const n=M.ceil(M.abs(a1-a0)*M.max(rx,ry,1));for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;dot(c,x+M.cos(a)*rx,y+M.sin(a)*ry,s,col)}}
function spike(c,x,y,a,len,w,col){const cs=M.cos(a),sn=M.sin(a);poly(c,[[x+cs*len,y+sn*len],[x-sn*w,y+cs*w],[x-cs*w*1.5,y-sn*w*1.5],[x+sn*w,y-cs*w]],col)}
/* ledakan api bergerigi berlapis (gelap -> terang) */
function flame(c,x,y,rx,ry,sd,cols){cols.forEach((col,j)=>{const k=1-j*(.85/cols.length),pts=[];for(let i=0;i<22;i++){const a=i*TAU/22,sp=i%2?.68:1+hs(sd+i+j)*.4,up=M.sin(a)<0?1.45:.55;pts.push([x+M.cos(a)*rx*k*sp,y+M.sin(a)*ry*k*sp*up-j*1.2])}poly(c,pts,col)})}
/* lidah api menjulang (dasar di x,y; tinggi h) */
function tongue(c,x,y,h,w,sd,cols){cols.forEach((col,j)=>{const k=1-j*(.8/cols.length),hh=h*k,ww=w*k,s1=(hs(sd+j)-.5)*w*.8,s2=(hs(sd+j+5)-.5)*w*1.1;
 poly(c,[[x-ww,y],[x-ww*.85+s1,y-hh*.45],[x+s2,y-hh],[x+ww*.85+s1,y-hh*.45],[x+ww,y]],col)})}
/* lingkaran sihir di tanah (elips) */
function rune(c,x,y,r,rot,sd){const ry=.38,fr=M.floor(now()*10);
 arc(c,x,y,r,r*ry,0,TAU,2,P[1]);arc(c,x,y,r-1,(r-1)*ry,0,TAU,1,P[5]);arc(c,x,y,r*.72,r*.72*ry,0,TAU,1,P[6]);
 for(let i=0;i<12;i++){const a=rot+i*TAU/12,rr=r*.87;dot(c,x+M.cos(a)*rr,y+M.sin(a)*rr*ry,i%3?2:3,i%3?P[7]:P[9])}
 const pt=[];for(let i=0;i<5;i++){const a=-rot*1.2+i*TAU*2/5-M.PI/2;pt.push([x+M.cos(a)*r*.72,y+M.sin(a)*r*.72*ry])}
 for(let i=0;i<5;i++)seg(c,pt[i][0],pt[i][1],pt[(i+1)%5][0],pt[(i+1)%5][1],1,P[6]);
 for(let i=0;i<8;i++){const a=rot*.5+i*TAU/8;tongue(c,x+M.cos(a)*r,y+M.sin(a)*r*ry,3+4*hs(sd+i+fr),1.5,sd+i,[P[3],P[5],P[7]])}}
/* bola api (proyektil basic attack) */
function fireball(c,x,y,a,t,sd,sc){const cs=M.cos(a),sn=M.sin(a),fr=M.floor(t*18);
 for(let i=7;i>=1;i--){const u=i/7,px=x-cs*i*2.6*sc+(hs(sd+i+fr)-.5)*2*u,py=y-sn*i*2.6*sc-i*.35+(hs(sd+i*3+fr)-.5)*2*u,s=M.max(1,R((1-u)*5*sc)+(i<3?1:0));
  dot(c,px,py,s,u<.2?P[8]:u<.4?P[7]:u<.6?P[6]:u<.8?P[5]:P[3])}
 flame(c,x,y,4.8*sc,4.3*sc,sd+fr,[P[1],P[3],P[5],P[6],P[7],P[9]]);
 for(let j=0;j<3;j++){const g=t*9+j*TAU/3;dot(c,x+M.cos(g)*6*sc,y+M.sin(g)*3.2*sc,1,P[8])}}

/* ---------- pembuat efek (API publik) ---------- */
function sparks(h,x,y,n,cols,sp,up){for(let i=0;i<n;i++)add(h,{k:"em",x,y,a:rnd(0,TAU),v:rnd(.4,1)*sp,up:up==null?rnd(8,30):up,c:cols[i%cols.length],l:rnd(.35,.85)})}
function smoke(h,x,y,n,sz){for(let i=0;i<n;i++)add(h,{k:"sm",x:x+rnd(-sz,sz),y:y+rnd(-sz*.4,sz*.4),s:rnd(.6,1)*sz*.5,up:rnd(14,32),dx:rnd(-8,8),l:rnd(.6,1.2)})}
function debris(h,x,y,n,sp){for(let i=0;i<n;i++)add(h,{k:"db",x,y,a:rnd(-M.PI,0),v:rnd(.5,1)*sp,c:BR[i%3],l:rnd(.45,.9)})}
function muzzle(h,x,y,a){add(h,{k:"hit",x,y,r:6,l:.22});sparks(h,x,y,4,EMB,34,10)}
function hit(h,x,y,r){r=r||9;add(h,{k:"hit",x,y,r,l:.3});add(h,{k:"sc",x,y:y+7,r:r*.9,l:.7});sparks(h,x,y,5,EMB,46);if(r>9)debris(h,x,y+4,3,40)}
function stream(h,x0,y0,x1,y1){add(h,{k:"st",x:x0,y:y0,x1,y1,l:.2});sparks(h,x0,y0,5,EMB,30)}
function cast(h,x,y,r){add(h,{k:"rn",x,y:y+3,r:r||24,l:.55});sparks(h,x,y,8,EMB,40,24)}
function arcane(h,x,y,r){r=r||34;add(h,{k:"boom",x,y,r:r*.8,l:.45});add(h,{k:"pil",x,y:y+4,r:r*.7,l:.5});add(h,{k:"gr",x,y:y+5,r,l:.5});add(h,{k:"cr",x,y:y+6,r:r*.7,l:2});
 sparks(h,x,y,14,EMB,70);smoke(h,x,y,3,8);debris(h,x,y+3,4,60)}
function ultCast(h,x,y){add(h,{k:"rn",x,y:y+3,r:46,l:1.1});add(h,{k:"pil",x,y:y+4,r:26,l:.8});add(h,{k:"dome",x,y:y+4,r:40,l:.9});sparks(h,x,y,26,EMB,80,40)}
function ultEnd(h,x,y){add(h,{k:"gr",x,y:y+4,r:50,l:.6});sparks(h,x,y,20,EMB,70,40)}
function meteor(h,x,y,d){add(h,{k:"met",x,y,l:d||.38,dx:70,dy:-170})}
function meteorBoom(h,x,y,r){r=r||30;add(h,{k:"boom",x,y:y-2,r:r*1.05,l:.6});add(h,{k:"pil",x,y:y+4,r:r*.8,l:.55});add(h,{k:"gr",x,y:y+6,r:r*1.5,l:.55});add(h,{k:"sh",x,y:y+7,r:r*1.7,l:.5});
 add(h,{k:"cr",x,y:y+6,r:r*.85,l:2.6});sparks(h,x,y,16,EMB,95);smoke(h,x,y,4,r*.35);debris(h,x,y+3,6,80)}
function cataBoom(h,x,y,r){r=r||64;add(h,{k:"boom",x,y:y-4,r:r*.8,l:.85});add(h,{k:"boom",x,y:y-2,r:r*.5,l:.55,d:.08});add(h,{k:"pil",x,y:y+4,r:r*.85,l:.9});add(h,{k:"gr",x,y:y+6,r:r,l:.7});add(h,{k:"gr",x,y:y+6,r:r*.6,l:.55,d:.1});
 add(h,{k:"sh",x,y:y+7,r:r*1.35,l:.65});add(h,{k:"cr",x,y:y+6,r:r*.8,l:3});sparks(h,x,y,34,EMB,130,50);smoke(h,x,y,7,r*.3);debris(h,x,y+3,12,110)}
function apocBoom(h,x,y,r){r=r||110;add(h,{k:"boom",x,y:y-6,r:r*.55,l:1});add(h,{k:"boom",x,y:y-2,r:r*.34,l:.7,d:.1});add(h,{k:"pil",x,y:y+4,r:r*.6,l:1.1});
 add(h,{k:"gr",x,y:y+6,r:r*1.05,l:.9});add(h,{k:"gr",x,y:y+6,r:r*.65,l:.7,d:.12});add(h,{k:"gr",x,y:y+6,r:r*.3,l:.55,d:.22});add(h,{k:"sh",x,y:y+8,r:r*1.25,l:.8});add(h,{k:"dome",x,y:y+6,r:r*.55,l:.9});
 sparks(h,x,y,46,EMB,170,70);smoke(h,x,y,10,r*.28);debris(h,x,y+3,16,140)}
function nova(h,x,y,r){add(h,{k:"nv",x,y:y+2,r,l:.55});add(h,{k:"gr",x,y:y+4,r:r*.7,l:.45,d:.05});add(h,{k:"rn",x,y:y+3,r:r*.5,l:.5});sparks(h,x,y,16,EMB,80,26)}
function amber(h,x,y){add(h,{k:"hit",x,y:y-6,r:8,l:.3});sparks(h,x,y-6,6,[P[6],P[7],P[8]],40,14)}

/* ---------- gambar partikel ---------- */
function draw(c,host){
 const L=host.__mgf;if(!L||!L.length)return;
 const t=now(),fr=M.floor(t*14);c.save();
 for(let i=0;i<L.length;i++){const f=L[i],age=t-f.born-(f.d||0);if(age<0)continue;const s=age/f.l;if(s>=1){L.splice(i--,1);continue}
  const o=1-(1-s)**3,e=1-s,sd=f.seed+fr,x=f.x,y=f.y;
  c.globalAlpha=s<.7?1:(1-s)/.3;
  const k=f.k;
  if(k==="hit"){const r=f.r*(.4+.7*o);flame(c,x,y,r,r*.85,f.seed+M.floor(fr/2),[P[1],P[3],P[5],P[6],P[7],s<.4?P[9]:P[8]]);
   for(let j=0;j<6;j++){const a=j*TAU/6+f.seed;spike(c,x+M.cos(a)*r*.5,y+M.sin(a)*r*.4,a,r*(.7+.8*o),1.6*e+.6,j%2?P[6]:P[7])}}
  else if(k==="boom"){const r=f.r*(.45+.65*o)*(s>.6?1-(s-.6)*.8:1);
   flame(c,x,y,r*1.15,r*.85,f.seed+M.floor(fr/2),r>48?[P[1],P[3],P[5],P[6],P[7],s<.5?P[9]:P[8]]:[P[0],P[1],P[3],P[4],P[5],P[6],P[7],s<.5?P[9]:P[8]]);
   for(let j=0;j<(r>48?6:8);j++){const a=hs(f.seed+j)*TAU,d=r*(.5+.7*o);spike(c,x+M.cos(a)*r*.35,y+M.sin(a)*r*.28,a,d*.7,2.2*e+.8,j%2?P[5]:P[7])}
   for(let j=0;j<(r>48?2:4);j++){const a=hs(sd+j*7)*TAU;seg(c,x+M.cos(a)*r*.3,y+M.sin(a)*r*.25,x+M.cos(a)*r*1.3,y+M.sin(a)*r,1,P[8])}}
  else if(k==="pil"){const w=f.r*.3*e+2,h=f.r*2.2*M.min(1,o*1.6);
   [[P[1],1.5],[P[3],1.15],[P[5],.85],[P[7],.5],[P[9],.22]].forEach((q,j)=>{const hh=h*(.82+j*.04),ww=w*q[1],sw=(hs(sd+j)-.5)*ww*.6;
    poly(c,[[x-ww,y],[x-ww*.8+sw,y-hh*.55],[x+sw*.5,y-hh],[x+ww*.8+sw,y-hh*.55],[x+ww,y]],q[0])});
   for(let j=-1;j<=1;j+=2)tongue(c,x+j*w*1.6,y,h*.5*(.6+.4*hs(sd+j)),w*.7,sd+j,[P[3],P[5],P[7]])}
  else if(k==="gr"){const r=f.r*(.25+.75*o),n=M.min(40,M.max(14,R(r*.9)));
   for(let j=0;j<n;j++){const a=j*TAU/n+f.seed,px=x+M.cos(a)*r,py=y+M.sin(a)*r*.38;tongue(c,px,py,(2+6*hs(f.seed+j+fr))*e+1,1.6,f.seed+j,[P[1],j%2?P[3]:P[4],P[6]])}
   arc(c,x,y,r,r*.38,0,TAU,1,P[3])}
  else if(k==="sh"){const r=f.r*(.2+.8*o);arc(c,x,y,r,r*.34,0,TAU,2,P[2]);arc(c,x,y,r*.97,r*.33,0,TAU,1,P[7]);arc(c,x,y,r*.9,r*.31,0,TAU,1,P[5])}
  else if(k==="cr"){const a=s<.15?s/.15:s>.6?(1-s)/.4:1,r=f.r;c.globalAlpha=a*.55;
   const pts=[];for(let j=0;j<20;j++){const q=j*TAU/20;pts.push([x+M.cos(q)*r*(.85+.15*hs(f.seed+j)),y+M.sin(q)*r*.36*(.85+.15*hs(f.seed+j+3))])}poly(c,pts,P[0]);
   const pts2=pts.map(p=>[x+(p[0]-x)*.74,y+(p[1]-y)*.74]);poly(c,pts2,P[1]);
   const gl=M.sin(t*8+f.seed)>0?P[6]:P[5];c.globalAlpha=a*(.55+.45*e);
   for(let j=0;j<6;j++){const q=hs(f.seed+j*5)*TAU,l=r*(.5+.4*hs(f.seed+j));let px=x,py=y;for(let z=1;z<=4;z++){const nx=x+M.cos(q+(hs(f.seed+j+z)-.5)*.8)*l*z/4,ny=y+M.sin(q+(hs(f.seed+j+z)-.5)*.8)*l*z/4*.36;seg(c,px,py,nx,ny,1,z<3?gl:P[7]);px=nx;py=ny}}}
  else if(k==="sc"){c.globalAlpha=(1-s)*.7;const r=f.r,pts=[];for(let j=0;j<14;j++){const q=j*TAU/14;pts.push([x+M.cos(q)*r,y+M.sin(q)*r*.38])}poly(c,pts,P[0])}
  else if(k==="rn"){const r=f.r*(.6+.4*o);rune(c,x,y,r,t*1.6,f.seed)}
  else if(k==="dome"){const r=f.r*(.4+.6*o);arc(c,x,y,r,r*.95,M.PI,TAU,2,P[3]);arc(c,x,y,r-2,r*.95-2,M.PI,TAU,1,P[6]);
   for(let j=0;j<12;j++){const g=j*TAU/12+fr*.1,px=x+M.cos(g)*r*.86,py=y+M.sin(g)*r*.31;tongue(c,px,py,5+hs(sd+j)*9*e,1.6,sd+j,[P[3],P[5],P[7]])}}
  else if(k==="nv"){const r=f.r*(.2+.8*o),n=24;
   for(let j=0;j<n;j++){const a=j*TAU/n,px=x+M.cos(a)*r,py=y+M.sin(a)*r*.4,h=(6+6*hs(f.seed+j))*e+2;
    spike(c,px,py-1,-M.PI/2+(M.cos(a)*.35),h,2.1,P[2]);spike(c,px,py-1,-M.PI/2+(M.cos(a)*.35),h*.85,1.5,P[6]);spike(c,px,py-1,-M.PI/2+(M.cos(a)*.35),h*.55,.8,P[8])}
   arc(c,x,y,r,r*.4,0,TAU,2,P[1]);arc(c,x,y,r,r*.4,0,TAU,1,P[7])}
  else if(k==="met"){/* meteor jatuh + reticle target */
   const u=o*o*.6+o*.4,hx=x+f.dx*(1-u),hy=y+f.dy*(1-u);
   c.globalAlpha=1;const r=26,ry=r*.38;arc(c,x,y+2,r,ry,0,TAU,1,P[4]);arc(c,x,y+2,r*(1-s)+2,(r*(1-s)+2)*.38,0,TAU,1,P[8]);
   for(let j=0;j<4;j++){const a=j*M.PI/2+t*2;dot(c,x+M.cos(a)*r,y+2+M.sin(a)*ry,3,P[7])}
   const mx=-f.dx,my=-f.dy,ml=M.hypot(mx,my),ux=mx/ml,uy=my/ml;
   for(let j=16;j>=1;j--){const q=j/16,px=hx-ux*j*5+(hs(sd+j)-.5)*3*q,py=hy-uy*j*5+(hs(sd+j*3)-.5)*3*q,sz=M.max(1,R((1-q)*8));dot(c,px,py,sz,q<.15?P[8]:q<.3?P[7]:q<.5?P[6]:q<.75?P[4]:P[2])}
   flame(c,hx,hy,8,7.5,sd,[P[0],P[1],P[3],P[5],P[6],P[7],P[9]]);dot(c,hx-1,hy-1,3,P[2]);dot(c,hx+2,hy+1,2,P[1])}
  else if(k==="st"){/* semburan api dari tongkat ke target */
   const u=M.min(1,o*1.5),px=f.x+(f.x1-f.x)*u,py=f.y+(f.y1-f.y)*u;
   for(let j=0;j<12;j++){const q=j/12,tx=px-(f.x1-f.x)*q*.35,ty=py-(f.y1-f.y)*q*.35+M.sin(j+t*30)*1.2;dot(c,tx,ty,M.max(1,R((1-q)*5)),q<.3?P[8]:q<.6?P[6]:P[4])}
   flame(c,px,py,4,3.6,sd,[P[1],P[3],P[5],P[7],P[9]])}
  else if(k==="em"){const d=f.v*f.l*o,px=x+M.cos(f.a)*d,py=y+M.sin(f.a)*d*.6-f.up*o+6*s*s;dot(c,px,py,s<.5?2:1,f.c);if(s<.3)dot(c,px,py,1,P[9])}
  else if(k==="sm"){c.globalAlpha=(1-s)*.7;const sz=f.s*(1+o*1.2),px=x+f.dx*o,py=y-f.up*o;flame(c,px,py,sz,sz*.8,f.seed,[P[0],P[1],P[2]])}
  else if(k==="db"){const d=f.v*f.l*o,px=x+M.cos(f.a)*d,py=y+M.sin(f.a)*d+80*s*s*f.l;dot(c,px,py,s<.5?3:2,f.c)}}
 c.restore()}

/* ---------- efek langsung dari state senjata ---------- */
function drawBalls(c,list,host){const t=now();
 for(const p of list){fireball(c,R(p.x),R(p.y-6),p.angle,t,p.t*13,1);
  if(M.random()<.35)add(host,{k:"em",x:p.x,y:p.y-6,a:M.PI+p.angle+rnd(-.8,.8),v:rnd(8,20),up:rnd(2,10),c:EMB[(M.random()*4)|0],l:rnd(.25,.5)})}}
function cataCharge(c,x,y,p,t,fr){const r=64;
 rune(c,x,y,r*(.55+.45*p),t*1.4,fr);arc(c,x,y,r*(1-p),r*(1-p)*.38,0,TAU,1,P[8]);
 const oy=y-34-18*p,or=3+11*p;
 flame(c,x,oy,or,or*.95,fr,[P[1],P[3],P[5],P[6],P[7],P[9]]);
 for(let j=0;j<5;j++){const g=t*5+j*TAU/5;tongue(c,x+M.cos(g)*(or+4),oy+M.sin(g)*(or+4)*.5+3,5+4*p,1.4,fr+j,[P[3],P[5],P[7]])}
 for(let i=0;i<14;i++){const u=(t*1.3+i/14)%1,a=i*2.4,rr=r*(1-u),px=x+M.cos(a)*rr,py=y+M.sin(a)*rr*.38-u*(34+18*p);dot(c,px,py,u>.7?1:2,i%2?P[7]:P[8])}
 if(p>.7)for(let yy=oy+or;yy<y;yy+=4)dot(c,x+(hs(yy+fr)-.5)*2,yy,1,P[6])}
function apocCharge(c,x,y,p,t,fr){const r=110;
 rune(c,x,y,r*(.6+.4*p),t*2.2,fr);arc(c,x,y,r*(1-p*.85),r*(1-p*.85)*.38,0,TAU,2,P[7]);
 for(let i=0;i<10;i++){const a=t*(3+p*4)+i*TAU/10,rr=r*(1-p*.55)*(.55+.45*((i%3)/2)),px=x+M.cos(a)*rr,py=y+M.sin(a)*rr*.38;
  tongue(c,px,py,8+16*p,2.2+p,fr+i,[P[1],P[3],P[5],P[7]])}
 const oy=y-14-10*p,or=5+16*p;flame(c,x,oy,or,or*.95,fr,[P[0],P[1],P[3],P[5],P[6],P[7],P[9]]);
 for(let i=0;i<20;i++){const u=(t*1.1+i/20)%1,a=i*2.4,rr=r*(1-u),px=x+M.cos(a)*rr,py=y+M.sin(a)*rr*.38-u*20;dot(c,px,py,u>.7?1:2,i%2?P[6]:P[8])}}
function apocZone(c,I,t,fr){const K=110,age=I.age,k=age<15?1:cl((20-age)/5,0,1),x=R(I.x),y=R(I.y);if(k<=0)return;c.globalAlpha=k;
 for(let i=0;i<22;i++){const a=i*TAU/22+t*.25,px=x+M.cos(a)*(K-3),py=y+M.sin(a)*(K-3)*.9;tongue(c,px,py,4+6*hs(fr+i),1.8,fr+i,[P[1],P[3],P[5],P[7]])}
 for(let i=0;i<7;i++){const ph=(t*.7+hs(i*13.7))%1;if(ph>.55)continue;const px=x+(hs(i*3.1)-.5)*2*K*.78,py=y+(hs(i*5.3)-.5)*2*K*.7,h=26*M.sin(ph/.55*M.PI);
  tongue(c,px,py,h,3,fr+i,[P[1],P[3],P[5],P[7],P[9]])}
 for(let i=0;i<20;i++){const u=(t*.5+i/20)%1,px=x+(hs(i*7.7)-.5)*2*K*.85,py=y+(hs(i*9.1)-.5)*2*K*.75-u*40;c.globalAlpha=k*(1-u);dot(c,px,py,u<.4?2:1,i%2?P[7]:P[6])}
 c.globalAlpha=1}
function amberShards(c,e,t){const fr=M.floor(t*10),bx=e.x,by=e.y;
 for(let i=0;i<7;i++){const a=i*TAU/7+.4,px=bx+M.cos(a)*(e.r+2),py=by-3+M.sin(a)*(e.r*.5+3),ang=-M.PI/2+(M.cos(a))*.3,h=9+4*hs(i*3.3);
  spike(c,px,py,ang,h,2.4,P[2]);spike(c,px,py,ang,h*.92,1.8,P[6]);spike(c,px,py,ang,h*.6,.9,P[8]);if((fr+i)%9===0)dot(c,px,py-h*.6,2,P[9])}
 arc(c,bx,by,e.r+3,(e.r+3)*.45,0,TAU,1,P[5])}
function weapons(c,host){
 const W=window.__weaponsRt&&window.__weaponsRt.R;if(!W)return;
 const t=now(),fr=M.floor(t*12);c.save();
 if(W.cata&&W.cata.length)for(const k of W.cata)cataCharge(c,R(k.x),R(k.y),cl(1-k.t/1.2,0,1),t,fr);
 const I=W.inf;if(I){if(!I.fire)apocCharge(c,R(I.x),R(I.y),cl(1-I.t/1.5,0,1),t,fr);else apocZone(c,I,t,fr)}
 const G=window.__hcGame;if(G&&G.enemies)for(const e of G.enemies)if(e.__fz&&e.state!=="dying")amberShards(c,e,t);
 c.restore()}

/* ---------- pasang ke Hero, proyektil & FX engine (dipakai Dungeon dan Town) ---------- */
let done=false;
function install(){
 const g=window.__hcGame;if(done||!g||!g.heroes||!g.heroes[0]||!g.fx||!g.projectiles)return;done=true;clearInterval(iv);
 const H=Object.getPrototypeOf(g.heroes[0]).constructor.prototype,F=Object.getPrototypeOf(g.fx),PJ=Object.getPrototypeOf(g.projectiles);
 const wrap=(o,n,fn)=>{const old=o[n];if(typeof old==="function")o[n]=function(...a){return fn.call(this,old,a)}};
 wrap(F,"draw",function(old,a){const r=old.apply(this,a);this.__mgfDrawn=true;weapons(a[0],this);draw(a[0],this);return r});
 /* game.fx.draw bisa sudah ditimpa modul lain (mengikat draw prototipe lama): bungkus juga instance-nya, tanpa gambar dobel */
 if(Object.prototype.hasOwnProperty.call(g.fx,"draw"))wrap(g.fx,"draw",function(old,a){this.__mgfDrawn=false;const r=old.apply(this,a);if(!this.__mgfDrawn){weapons(a[0],this);draw(a[0],this)}return r});
 wrap(PJ,"draw",function(old,a){const L=this.list;let has=false;for(let i=0;i<L.length;i++)if(L[i].owner&&L[i].owner.id==="mage"){has=true;break}
  if(!has)return old.apply(this,a);
  const keep=[],mine=[];for(const p of L)(p.owner&&p.owner.id==="mage"?mine:keep).push(p);
  this.list=keep;let r;try{r=old.apply(this,a)}finally{this.list=L}
  drawBalls(a[0],mine,this.game.fx);return r});
 wrap(PJ,"impact",function(old,a){const p=a[0],e=a[1];if(p&&p.owner&&p.owner.id==="mage")hit(this.game.fx,p.x,p.y-6,e?12:7);return old.apply(this,a)});
 wrap(H,"performRanged",function(old,a){const r=old.apply(this,a);if(this.id==="mage"&&a[0]){const d=a[0].dir;muzzle(this.game.fx,this.x+M.cos(d)*7,this.y-6+M.sin(d)*7,d)}return r});
 wrap(H,"castSkill",function(old,a){const r=old.apply(this,a);if(r!==false&&this.id==="mage"){
  let best=null,bd=120;for(const e of this.game.enemies){if(!e.targetable)continue;const d=M.hypot(e.x-this.x,e.y-this.y);if(d<bd){bd=d;best=e}}
  const tx=best?best.x:this.x+M.cos(this.aim)*40,ty=best?best.y:this.y+M.sin(this.aim)*40,fx=this.game.fx;
  cast(fx,this.x,this.y-2,26);stream(fx,this.x,this.y-9,tx,ty-6);arcane(fx,tx,ty,34)}return r})}
const iv=setInterval(install,200);
window.__mageFx={muzzle,hit,stream,cast,arcane,ultCast,ultEnd,meteor,meteorBoom,cataBoom,apocBoom,nova,amber,draw,weapons,fireball,
 busy:h=>!!(h&&h.__mgf&&h.__mgf.length)};
})();
