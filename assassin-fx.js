/* Efek pixel-art khusus Assassin. Hanya visual: damage/cooldown tidak diubah. */
(()=>{"use strict";
const TAU=Math.PI*2,M=Math,R=M.round;
/* palet: gelap -> terang */
const P=["#24063f","#4a0e9e","#8c0b4f","#e0103c","#ff4fa0","#ffb3d4","#ffffff"],CY="#35e6ff",BL="#2b1bd6",VIO="#b57cff";   /* VIO dipakai jejak Blade Rush tapi sebelumnya belum didefinisikan (ReferenceError) */
const now=()=>performance.now()/1000,rnd=(a,b)=>a+M.random()*(b-a);
const hs=n=>{const v=M.sin(n*127.1)*43758.5453;return v-M.floor(v)};
const add=(host,p)=>{const L=host.__sin||(host.__sin=[]);if(L.length<320){p.born=now();p.seed=M.random()*999;L.push(p)}};
/* rasterisasi pixel tajam (tanpa anti-alias) */
function poly(c,pts,col){let y0=1e9,y1=-1e9;for(const p of pts){y0=M.min(y0,p[1]);y1=M.max(y1,p[1])}c.fillStyle=col;
 for(let y=M.floor(y0);y<=y1;y++){const xs=[],m=y+.5;for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];if((a[1]>m)!==(b[1]>m))xs.push(a[0]+(m-a[1])*(b[0]-a[0])/(b[1]-a[1]))}
  xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const l=R(xs[i]),w=R(xs[i+1])-l;if(w>0)c.fillRect(l,y,w,1)}}}
const dot=(c,x,y,s,col)=>{c.fillStyle=col;c.fillRect(R(x-s/2),R(y-s/2),s,s)};
function seg(c,x0,y0,x1,y1,s,col){const n=M.ceil(M.hypot(x1-x0,y1-y0))||1;for(let i=0;i<=n;i++)dot(c,x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,s,col)}
function arc(c,x,y,rx,ry,a0,a1,s,col){const n=M.ceil(M.abs(a1-a0)*M.max(rx,ry));for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;dot(c,x+M.cos(a)*rx,y+M.sin(a)*ry,s,col)}}
function bolt(c,x0,y0,x1,y1,sd,col){let px=x0,py=y0;for(let i=1;i<=5;i++){const k=i<5?5:0,x=x0+(x1-x0)*i/5+(hs(sd+i)-.5)*k*1.8,y=y0+(y1-y0)*i/5+(hs(sd+i+9)-.5)*k*1.8;seg(c,px,py,x,y,2,col);seg(c,px,py,x,y,1,"#fff");px=x;py=y}}
/* ledakan bergerigi berlapis warna */
function flame(c,x,y,rx,ry,sd,cols){cols.forEach((col,j)=>{const k=1-j*.17,pts=[];for(let i=0;i<22;i++){const a=i*TAU/22,sp=i%2?.68:1+hs(sd+i+j)*.4,up=M.sin(a)<0?1.45:.55;pts.push([x+M.cos(a)*rx*k*sp,y+M.sin(a)*ry*k*sp*up-j*1.5])}poly(c,pts,col)})}
function cresc(c,x,y,a,r,sw,w,col,sd){const o=[],n=[];for(let i=0;i<=14;i++){const u=i/14,g=a-sw/2+sw*u,th=w*M.sin(M.PI*u)*(.75+.25*hs(sd+i));
  o.push([x+M.cos(g)*r,y+M.sin(g)*r]);n.unshift([x+M.cos(g)*(r-th),y+M.sin(g)*(r-th)])}poly(c,o.concat(n),col)}
function spike(c,x,y,a,len,w,col){const cs=M.cos(a),sn=M.sin(a);poly(c,[[x+cs*len,y+sn*len],[x-sn*w,y+cs*w],[x-cs*w*1.5,y-sn*w*1.5],[x+sn*w,y-cs*w]],col)}
function sparks(h,x,y,n,col,sp){for(let i=0;i<n;i++)add(h,{k:"sp",x,y,a:rnd(0,TAU),v:rnd(.4,1)*sp,c:col,l:rnd(.3,.55)})}
function slash(h,x,y,a,r,sw,big){add(h,{k:"cr",x,y,a,r:r*(big?1.3:1.15),sw,big,l:big?.36:.3});sparks(h,x+M.cos(a)*r,y+M.sin(a)*r,big?10:5,P[4],big?60:38)}
function impact(h,x,y,a,r){add(h,{k:"boom",x,y,r:r*.8,l:.4});add(h,{k:"cut",x,y,a,r:r*1.3,l:.32});sparks(h,x,y,10,P[5],65)}
function dash(h,x,y,a,len){add(h,{k:"arrow",x,y,a,len,l:.4});sparks(h,x,y,8,CY,42)}
function cast(h,x,y,r){add(h,{k:"dome",x,y:y+6,r:r*1.15,l:.6});add(h,{k:"boom",x,y:y+4,r:r*.55,l:.4});sparks(h,x,y,12,P[4],55)}
function finale(h,x,y,r){add(h,{k:"dome",x,y:y+6,r,l:.85});add(h,{k:"pillar",x,y:y+4,r,l:.7});add(h,{k:"boom",x,y:y+2,r:r*.62,l:.75});
 add(h,{k:"shock",x,y:y+8,r:r*1.45,l:.6});sparks(h,x,y,30,P[5],110);sparks(h,x,y,14,CY,80)}
function draw(c,host){
 const L=host.__sin;if(!L||!L.length)return;
 const t=now(),fr=M.floor(t*14);c.save();
 for(let i=0;i<L.length;i++){const f=L[i],s=(t-f.born)/f.l;if(s>=1){L.splice(i--,1);continue}
  const o=1-(1-s)**3,e=1-s,sd=f.seed+fr,x=f.x,y=f.y,cs=M.cos(f.a||0),sn=M.sin(f.a||0);
  c.globalAlpha=s<.7?1:(1-s)/.3;
  if(f.k==="cr"){const r=f.r*(.75+.25*o),sw=f.sw*M.min(1.15,.5+o),w=r*.62*(1-s*.6),g=f.a+(o-.5)*.35;
   cresc(c,x,y,g,r+3,sw*1.12,w+4,P[0],sd);cresc(c,x,y,g,r+1,sw,w,P[1],sd+3);cresc(c,x,y,g,r,sw*.92,w*.72,P[3],sd+5);
   cresc(c,x,y,g,r-1,sw*.78,w*.46,P[4],sd+7);cresc(c,x,y,g,r-1,sw*.6,w*.2,f.big?P[6]:P[5],sd);
   if(f.big)bolt(c,x+M.cos(g-sw/2)*r,y+M.sin(g-sw/2)*r,x+M.cos(g+sw/2)*r,y+M.sin(g+sw/2)*r,sd,CY)}
  else if(f.k==="boom"){const r=f.r*(.45+.65*o)*(s>.6?1-(s-.6):1);flame(c,x,y,r*1.15,r*.8,f.seed+M.floor(fr/2),[P[0],P[2],P[3],P[4],s<.5?"#fff":P[5]]);
   for(let j=0;j<3;j++){const a=hs(sd+j)*TAU;bolt(c,x+M.cos(a)*r*.4,y+M.sin(a)*r*.3,x+M.cos(a)*r*1.5,y+M.sin(a)*r,sd+j*7,CY)}}
  else if(f.k==="cut"){for(const d of[.75,-.75]){const g=f.a+d,l=f.r*(.5+.6*o),w=4*e+1,bx=x-M.cos(g)*l,by=y-M.sin(g)*l;
     spike(c,bx,by,g,l*2,w+1.5,P[1]);spike(c,bx,by,g,l*1.9,w,P[3]);spike(c,bx,by,g,l*1.8,w*.4,"#fff")}}
  else if(f.k==="arrow"){const l=f.len*(.35+.65*o),ex=x+cs*l,ey=y+sn*l,w=8*e+2;
   [[P[0],1.5,1.08],[P[2],1.1,1],[P[3],.75,1],[P[4],.45,.96],["#fff",.18,.92]].forEach(q=>spike(c,ex,ey,f.a+M.PI,l*q[2],w*q[1],q[0]));
   bolt(c,x,y,ex,ey,sd,P[5]);for(const k of[.35,.7]){const rr=w*(1+k)*.9;c.save();c.translate(x+cs*l*k,y+sn*l*k);c.rotate(f.a);
     for(let j=0;j<20;j++){const g=j*TAU/20;dot(c,M.cos(g)*rr*.35,M.sin(g)*rr,2,BL)}c.restore()}}
  else if(f.k==="rift"){const l=f.len*M.min(1,.4+o),w=13*e+2;
   for(const g of[f.a,f.a+M.PI]){[["#b57cff",1.35],[P[1],1.05],["#000",.75],["#fff",.14]].forEach(q=>spike(c,x,y,g,l*(q[1]>1?1.04:1),w*q[1],q[0]));
     bolt(c,x,y,x+M.cos(g)*l,y+M.sin(g)*l,sd+g,"#b57cff")}}
  else if(f.k==="st"){spike(c,x,y,f.a,f.len,4*e+1,P[1]);spike(c,x,y,f.a,f.len*.8,2*e+1,P[4])}
  else if(f.k==="dome"){const r=f.r*(.4+.6*o);arc(c,x,y,r,r*.95,M.PI,TAU,2,BL);arc(c,x,y,r-2,r*.95-2,M.PI,TAU,1,P[1]);
   arc(c,x,y,r,r*.36,0,TAU,2,P[1]);arc(c,x,y,r*.72,r*.26,0,TAU,1,P[3]);
   for(let j=0;j<12;j++){const g=j*TAU/12+fr*.12,px=x+M.cos(g)*r*.86,py=y+M.sin(g)*r*.31;spike(c,px,py,-M.PI/2,5+hs(sd+j)*9*e,2,P[j%2?4:1])}}
  else if(f.k==="shock"){const r=f.r*(.25+.75*o);for(let j=0;j<30;j++){const g=j*TAU/30,px=x+M.cos(g)*r,py=y+M.sin(g)*r*.34;
     flame(c,px,py,4+6*e*hs(f.seed+j),3*e+1,f.seed+j,[P[0],j%2?P[2]:P[1],P[4]])}}
  else if(f.k==="pillar"){const w=f.r*.24*e+2,h=f.r*1.9*M.min(1,o*1.5);
   [[P[1],1.5],[P[3],1],[P[4],.6],["#fff",.25]].forEach(q=>spike(c,x,y,-M.PI/2,h*(.8+q[1]*.15),w*q[1],q[0]));
   for(let j=-1;j<=1;j+=2)bolt(c,x+j*w*2,y-h,x+j*3,y,sd+j,CY)}
  else{const d=f.v*f.l*o*.8,px=x+M.cos(f.a)*d,py=y+sn*d*.7-4*o+9*s*s;dot(c,px,py,s<.5?3:2,f.c);if(s<.4)dot(c,px,py,1,"#fff")}}
 c.restore()}
/* senjata assassin: Shadow Splitter & Death Domain */
const seen=new WeakMap(),pend=new Set();
function voidCut(h,x,y,n){const a=n?M.PI*.78:M.PI*.22;add(h,{k:"rift",x,y,a,len:80,l:.55});add(h,{k:"boom",x,y,r:30,l:.55});
 add(h,{k:"shock",x,y:y+6,r:80,l:.6});sparks(h,x,y,24,"#b57cff",120)}
function weapons(c,host){
 const W=window.__weaponsRt&&window.__weaponsRt.R;if(!W)return;
 const t=now(),fr=M.floor(t*12),d=W.dom,k=W.clones,v=W.vd;
 /* Void Executioner: tebasan raksasa saat tiap strike dilepas */
 for(const q of pend)if(!(W.vs||[]).includes(q)){pend.delete(q);if(q.t<=0)voidCut(host,q.x,q.y-6,q.n)}
 for(const q of W.vs||[])pend.add(q);
 if(!d&&!k&&!v)return;c.save();
 if(v){const x=v.x,y=v.y,p=M.min(1,v.age/2),r=20+60*p;
  flame(c,x,y,10+18*p,(10+18*p)*.6,fr,["#000",P[0],P[1],"#b57cff"]);
  arc(c,x,y,r,r*.5,0,TAU,2,P[1]);arc(c,x,y,80,40,0,TAU,1,BL);
  for(let j=0;j<4;j++){arc(c,x,y,r*.7,r*.35,t*5+j*TAU/4,t*5+j*TAU/4+.9,2,"#b57cff");const a=hs(fr+j)*TAU;bolt(c,x+M.cos(a)*r,y+M.sin(a)*r*.5,x,y,fr+j*5,"#b57cff")}
  flame(c,v.hx,v.hy,8,8,fr+3,["#000",P[0],P[1]])}
 if(d){arc(c,d.x,d.y,d.R,d.R*.95,M.PI,TAU,2,BL);arc(c,d.x,d.y,d.R,d.R,0,M.PI,2,P[1]);arc(c,d.x,d.y,d.R-4,d.R-4,0,TAU,1,P[3]);
  for(let i=0;i<14;i++){const a=i*TAU/14-t*.6;flame(c,d.x+M.cos(a)*d.R,d.y+M.sin(a)*d.R,4,5,fr+i,[P[0],i%2?P[3]:P[1],P[4]])}
  const a=hs(fr)*TAU;bolt(c,d.x+M.cos(a)*d.R,d.y+M.sin(a)*d.R,d.x,d.y,fr,CY)}
 if(k)for(const q of k.list){flame(c,q.x,q.y-3,11,11,fr+q.s,[P[0],P[1],P[2],P[3],P[4]]);arc(c,q.x,q.y+4,14,5,0,TAU,2,P[1]);arc(c,q.x,q.y+4,10,3.5,0,TAU,1,P[4]);
  for(let j=0;j<2;j++){const g=t*6*q.s+j*M.PI;cresc(c,q.x,q.y-6,g,15,1.8,5,P[3],fr);cresc(c,q.x,q.y-6,g,15,1.3,2,P[5],fr)}
  bolt(c,k.owner?k.owner.x:q.x,k.owner?k.owner.y-6:q.y,q.x,q.y-6,fr+q.s*3,CY);
  if(seen.has(q)&&q.cd>seen.get(q)+.3)slash(host,q.x+(q.face?8:-8),q.y-6,q.face?0:M.PI,15,2.4);
  seen.set(q,q.cd)}
 c.restore()}
/* pasang ke Hero & FX engine (dipakai Dungeon dan Town) */
let done=false;
function install(){
 const g=window.__hcGame;if(done||!g||!g.heroes||!g.heroes[0]||!g.fx)return;done=true;clearInterval(iv);
 const H=Object.getPrototypeOf(g.heroes[0]).constructor.prototype,F=Object.getPrototypeOf(g.fx);
 const wrap=(o,n,fn)=>{const old=o[n];if(typeof old==="function")o[n]=function(...a){return fn.call(this,old,a)}};
 wrap(F,"draw",function(old,a){const r=old.apply(this,a);this.__sinDrawn=true;weapons(a[0],this);draw(a[0],this);return r});
 /* game.fx.draw bisa sudah ditimpa modul lain (mengikat draw prototipe lama): bungkus juga instance-nya, tanpa gambar dobel */
 if(Object.prototype.hasOwnProperty.call(g.fx,"draw"))wrap(g.fx,"draw",function(old,a){this.__sinDrawn=false;const r=old.apply(this,a);if(!this.__sinDrawn){weapons(a[0],this);draw(a[0],this)}return r});
 wrap(H,"performMelee",function(old,a){const r=old.apply(this,a);if(this.id==="assassin"){const s=this.data.attack,d=a[0].dir;
  slash(this.game.fx,this.x+Math.cos(d)*5,this.y-5+Math.sin(d)*5,d,s.range*.9,s.arc,this.comboIdx===2)}return r});
 wrap(H,"castSkill",function(old,a){const r=old.apply(this,a);if(r!==false&&this.id==="assassin"){
  cast(this.game.fx,this.x,this.y-4,22);dash(this.game.fx,this.x,this.y-6,this.dashDir,62)}return r});
 wrap(H,"rushStep",function(old,a){const n=this.rushHit.size,r=old.apply(this,a);
  if(this.id==="assassin"){add(this.game.fx,{k:"st",x:this.x,y:this.y-6,a:this.dashDir+Math.PI,len:22,c:VIO,l:.25});
   if(this.rushHit.size>n)impact(this.game.fx,this.x,this.y-6,this.dashDir,16)}return r})}
const iv=setInterval(install,200);
window.__sinFx={voidCut,slash,impact,dash,cast,finale,draw,busy:h=>!!(h&&h.__sin&&h.__sin.length)||!!(window.__weaponsRt&&window.__weaponsRt.R&&(window.__weaponsRt.R.clones||window.__weaponsRt.R.dom||window.__weaponsRt.R.vd||window.__weaponsRt.R.vs.length))};
})();
