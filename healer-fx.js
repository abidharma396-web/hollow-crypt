/* Efek & grafik HD khusus Healer (Healing Light, Divine Sanctuary, Holy Sanctuary, Resurrection Staff/Mahoraga, World Eater).
   Hanya visual: damage / cooldown / heal TIDAK diubah. Sprite besar (pohon) di-rasterisasi 2x lebih rapat (SC=2) dan di-cache,
   lalu diberi rim light + outline tipis. Palet hijau berlapis + emas suci (acuan: sprite sheet pohon penyembuh hijau).
   Dipasang lewat hook kecil di data/items.js (tree/holy/sigil/Mahoraga) dan combat.js (ult/pulse/chain) + wrap Hero.castHeal/receiveHeal. */
(()=>{"use strict";
const TAU=Math.PI*2,M=Math,R=M.round,F=M.floor,SC=2;
const now=()=>performance.now()/1000,rnd=(a,b)=>a+M.random()*(b-a);
const hs=n=>{const v=M.sin(n*127.1)*43758.5453;return v-M.floor(v)};
const cl=(v,a,b)=>M.max(a,M.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
/* palet: gelap -> terang */
const G=["#04200c","#0b3d17","#14652a","#23913b","#3fb94d","#7bdc5e","#b6f27a","#effcc0"];
const GD=["#6b430b","#b9801f","#ffcf55","#fff3a8","#ffffff"];
const BK=["#2a170a","#3f2511","#5b3a1c","#7d5429","#a2733b","#c99a5a"];

/* ---------- kuas piksel: s = kerapatan (1 = layar dunia, 2 = sprite HD) ---------- */
function pen(x,ox,oy,s){
 const rc=(a,b,w,h,col)=>{const X0=R((a+ox)*s),Y0=R((b+oy)*s),W=R((a+ox+w)*s)-X0,H=R((b+oy+h)*s)-Y0;if(W>0&&H>0){x.fillStyle=col;x.fillRect(X0,Y0,W,H)}};
 const el=(cx,cy,rx,ry,col)=>{x.fillStyle=col;const Rx=rx*s+.2,Ry=ry*s+.2,CX=(cx+ox)*s,CY=(cy+oy)*s;
  for(let yy=M.ceil(CY-Ry);yy<=M.floor(CY+Ry-.01);yy++){const d=(yy+.5-CY)/Ry,h=Rx*M.sqrt(M.max(0,1-d*d)),l=R(CX-h),w=R(CX+h)-l;if(w>0)x.fillRect(l,yy,w,1)}};
 const poly=(pts,col)=>{let y0=1e9,y1=-1e9;const P=pts.map(p=>[(p[0]+ox)*s,(p[1]+oy)*s]);for(const p of P){y0=M.min(y0,p[1]);y1=M.max(y1,p[1])}
  x.fillStyle=col;for(let yy=F(y0);yy<=y1;yy++){const m=yy+.5,xs=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];if((a[1]>m)!==(b[1]>m))xs.push(a[0]+(m-a[1])*(b[0]-a[0])/(b[1]-a[1]))}
   xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const l=R(xs[i]),w=R(xs[i+1])-l;if(w>0)x.fillRect(l,yy,w,1)}}};
 const ln=(x0,y0,x1,y1,th,col)=>{const n=M.max(1,M.ceil(M.hypot(x1-x0,y1-y0)*s));for(let i=0;i<=n;i++){const u=i/n;rc(x0+(x1-x0)*u-th/2,y0+(y1-y0)*u-th/2,th,th,col)}};
 const ring=(cx,cy,rx,ry,th,col,a0,a1)=>{a0=a0||0;a1=a1===undefined?TAU:a1;const n=M.max(24,R(M.max(rx,ry)*7*s));for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n;rc(cx+M.cos(a)*rx-th/2,cy+M.sin(a)*ry-th/2,th,th,col)}};
 return{rc,el,poly,ln,ring}}
/* kanvas sprite HD (w,h dalam piksel dunia; (ox,oy) = titik jangkar) */
function spr(w,h,ox,oy){const c=document.createElement("canvas");c.width=w*SC;c.height=h*SC;const x=c.getContext("2d");x.imageSmoothingEnabled=false;return{c,x,ox,oy,w,h,p:pen(x,ox,oy,SC)}}
/* rim light atas-kiri, bayangan bawah-kanan, outline tipis 8 arah */
function finish(S,line){const{c,x}=S,W=c.width,H=c.height,t=document.createElement("canvas");t.width=W;t.height=H;const y=t.getContext("2d");y.imageSmoothingEnabled=false;
 for(const[sx,sy,col]of[[SC,SC,"rgba(240,255,210,.45)"],[-SC,-SC,"rgba(2,16,6,.45)"]]){y.globalCompositeOperation="source-over";y.clearRect(0,0,W,H);y.drawImage(c,0,0);
  y.globalCompositeOperation="destination-out";y.drawImage(c,sx,sy);y.drawImage(c,sx*.5,sy*.5);y.globalCompositeOperation="source-in";y.fillStyle=col;y.fillRect(0,0,W,H);
  x.globalCompositeOperation="source-atop";x.drawImage(t,0,0)}
 x.globalCompositeOperation="source-over";
 const o=document.createElement("canvas");o.width=W;o.height=H;const q=o.getContext("2d");q.imageSmoothingEnabled=false;
 for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]])q.drawImage(c,dx,dy);
 q.globalCompositeOperation="source-in";q.fillStyle=line||"#03140a";q.fillRect(0,0,W,H);q.globalCompositeOperation="source-over";q.drawImage(c,0,0);
 S.c=o;return S}
function blit(c,S,x,y,sx,sy,al){const k=c.getTransform?c.getTransform().a:1;c.save();if(al!==undefined)c.globalAlpha*=al;c.imageSmoothingEnabled=k<1.5;
 const w=S.w*(sx===undefined?1:sx),h=S.h*(sy===undefined?1:sy);c.drawImage(S.c,0,0,S.c.width,S.c.height,x-S.ox*(sx===undefined?1:sx),y-S.oy*(sy===undefined?1:sy),w,h);c.restore()}

/* ================= POHON WORLD EATER (HD) ================= */
const TRUNK={h:62},cache={};
/* kanopi: gugusan daun berlapis + emblem salib emas (acuan sprite hijau berlapis) */
function canopy(){if(cache.can)return cache.can;
 const S=spr(124,104,62,66),p=S.p;
 const blobs=[[0,-6,23],[-23,4,17],[23,4,17],[-13,-23,15],[14,-22,15],[-11,11,14],[12,12,14],[0,-33,11],[-30,-10,10],[30,-9,10]];
 /* lapisan bayangan dasar */
 for(const[bx,by,r]of blobs)p.el(bx+1.5,by+2.5,r,r*.92,G[0]);
 for(const[bx,by,r]of blobs){
  for(let j=0;j<6;j++){const k=1-j*.15;p.el(bx-j*.14*r*.35,by-j*.15*r*.35,r*k,r*k*.92,G[1+j])}}
 /* daun bergerigi di tepi tiap gugus */
 for(let b=0;b<blobs.length;b++){const[bx,by,r]=blobs[b];
  for(let i=0;i<16;i++){const a=i*TAU/16+hs(b*7+i)*.3,rr=r*(.92+hs(b*3+i*5)*.2),lx=bx+M.cos(a)*rr,ly=by+M.sin(a)*rr*.92,up=M.sin(a)<0,top=!up?0:1,lv=hs(b*11+i)*1.2;
   const col=up?G[5+(i%2)]:G[2+(i%2)],sz=2.4+hs(b+i*3)*1.6;
   p.poly([[lx+M.cos(a)*sz,ly+M.sin(a)*sz],[lx-M.sin(a)*sz*.55,ly+M.cos(a)*sz*.55],[lx-M.cos(a)*sz*.3,ly-M.sin(a)*sz*.3],[lx+M.sin(a)*sz*.55,ly-M.cos(a)*sz*.55]],col);
   if(up&&i%3===0)p.rc(lx-.5,ly-.8-lv*.4,1,.6,G[7])}}
 /* tekstur: bintik terang di sisi kena cahaya, gelap di sisi bayangan */
 for(let i=0;i<190;i++){const a=hs(i)*TAU,d=M.sqrt(hs(i+99))*36,px=M.cos(a)*d*1.25,py=M.sin(a)*d*.8-8,lit=(-px*.5-py*.8)>6;
  p.rc(px,py,1,.5+hs(i+3)*.5,lit?G[6]:(hs(i+5)>.5?G[1]:G[2]))}
 /* lubang cahaya + tulang daun */
 for(let i=0;i<9;i++){const px=(hs(i+40)-.5)*50,py=(hs(i+60)-.5)*34-6;p.ln(px-3,py+2,px+3,py-2,.8,G[2]);p.ln(px,py,px+1,py+3,.6,G[2])}
 /* buah/orb penyembuh */
 for(const[ox2,oy2]of[[-18,18],[8,25],[22,12],[-4,22]]){p.el(ox2,oy2,2.4,2.4,G[1]);p.el(ox2-.2,oy2-.2,2,2,"#7dffa8");p.el(ox2-.6,oy2-.6,1,1,"#effcc0")}
 /* emblem salib suci */
 const cx=0,cy=-6;p.el(cx,cy,10.5,10.5,G[1]);p.el(cx,cy,9,9,G[3]);p.el(cx-.6,cy-.6,7.6,7.6,G[4]);
 for(const[w,h2,col]of[[5.4,15,G[0]],[15,5.4,G[0]],[3.6,13.4,GD[1]],[13.4,3.6,GD[1]],[2.4,12,GD[2]],[12,2.4,GD[2]],[1.2,10,GD[3]],[10,1.2,GD[3]]])p.rc(cx-w/2,cy-h2/2,w,h2,col);
 p.rc(cx-.6,cy-.6,1.2,1.2,GD[4]);
 cache.can=finish(S);return cache.can}
/* batang + akar sesuai tahap tumbuh q (0..8) */
function trunk(q){const key="t"+q;if(cache[key])return cache[key];
 const S=spr(76,84,38,76),p=S.p,Hh=TRUNK.h*q/8;
 /* tapak akar */
 p.el(0,2,26,6,"rgba(8,20,10,.4)");
 for(const sgn of[-1,1]){for(let j=0;j<3;j++){const L=14+j*3-(j===1?2:0),yy=-1+j*1.5;
   p.poly([[sgn*8,yy-9+j*2],[sgn*(L+8),yy+2.5],[sgn*(L+11),yy+3.4],[sgn*(L+4),yy-.8],[sgn*6,yy-1]],BK[1]);
   p.poly([[sgn*8,yy-8.6+j*2],[sgn*(L+6),yy+1.2],[sgn*(L+2),yy-.6],[sgn*6,yy-3]],BK[3])}}
 /* batang berlekuk (S-curve), 4 pita warna */
 const rows=M.max(2,F(Hh*SC));
 for(let r=0;r<rows;r++){const u=r/rows,y=-u*Hh,w=lerp(11.5,6.4,u)+M.sin(u*7+.4)*.9+(u<.1?(.1-u)*18:0),cxo=M.sin(u*4.2)*1.3;
  const x0=cxo-w,x1=cxo+w,seg=(x1-x0)/6;
  p.rc(x0,y-.5,seg*1.2,.5,BK[4]);p.rc(x0+seg*1.2,y-.5,seg*2.2,.5,BK[3]);p.rc(x0+seg*3.4,y-.5,seg*1.6,.5,BK[2]);p.rc(x0+seg*5,y-.5,seg*1.0,.5,BK[0]);
  if(hs(r*1.7)>.82)p.rc(x0+seg*(1+hs(r)*3),y-.5,seg*.6,.5,BK[1]);    /* alur kulit kayu */
  if(hs(r*2.9)>.9)p.rc(x0+seg*(2+hs(r+9)*2),y-.5,.9,.5,BK[5])}
 /* simpul + lumut */
 if(q>=3){p.el(-4,-Hh*.3,2.4,3,BK[1]);p.el(-4.3,-Hh*.3-.4,1.6,2.2,BK[3])}
 if(q>=2){for(let i=0;i<8;i++)p.el(-9+i*2.4,-2-hs(i)*4,1.8+hs(i+2),1,G[2+i%2])}
 /* cabang menuju kanopi */
 if(q>=6){for(const[sg,ln2]of[[-1,12],[1,12],[0,8]]){const bx=sg*3,by=-Hh+2;p.poly([[bx-2.2,by+1],[bx+sg*ln2,by-14],[bx+sg*ln2+2,by-13],[bx+2.2,by+1]],BK[2]);p.poly([[bx-1,by],[bx+sg*ln2,by-13.4],[bx+sg*ln2+.8,by-13],[bx,by+1]],BK[4])}}
 finish(S,"#150a04");S.hh=Hh;cache[key]=S;return S}
/* akar penjerat: kulit kayu + duri + serat hijau */
function vine(c,x0,y0,x1,y1,mx,my,prog,t,seed){const n=M.max(8,M.ceil(M.hypot(x1-x0,y1-y0)/2.2*prog));
 for(let i=0;i<=n;i++){const u=i/n*prog,iu=1-u,px=iu*iu*x0+2*iu*u*mx+u*u*x1,py=iu*iu*y0+2*iu*u*my+u*u*y1,w=lerp(4.6,2,u);
  c.fillStyle=BK[0];c.fillRect(R(px-w/2-.5),R(py-w/2-.5),R(w)+1,R(w)+1);
  c.fillStyle=BK[2];c.fillRect(R(px-w/2),R(py-w/2),R(w),R(w));
  c.fillStyle=BK[4];c.fillRect(R(px-w/2),R(py-w/2),R(w*.5),1);
  if(i%3===1){c.fillStyle=G[4];c.fillRect(R(px+w/2-1),R(py-w/2),1,1)}
  if(i%5===2){const a=M.atan2(y1-y0,x1-x0)+(i%2?1.4:-1.4);c.fillStyle=G[6];c.fillRect(R(px+M.cos(a)*w),R(py+M.sin(a)*w),1,1);c.fillStyle=BK[5];c.fillRect(R(px+M.cos(a)*(w+1)),R(py+M.sin(a)*(w+1)),1,1)}}
 const iu=1-prog,tx=iu*iu*x0+2*iu*prog*mx+prog*prog*x1,ty=iu*iu*y0+2*iu*prog*my+prog*prog*y1;
 c.fillStyle="#d8ff7a";c.fillRect(R(tx)-1,R(ty)-1,3,3);c.fillStyle="#fff";c.fillRect(R(tx),R(ty),1,1)}
function dither(c,x,y,rx,ry,col,a,sd){c.fillStyle=col;c.globalAlpha=a;for(let i=0;i<26;i++){const q=hs(sd+i)*TAU,d=M.sqrt(hs(sd+i+40));c.fillRect(R(x+M.cos(q)*rx*d),R(y+M.sin(q)*ry*d),1,1)}c.globalAlpha=1}
function tree(c,E,t,K,GM){
 const gp=cl(E.t/K.grow,0,1),ez=1-M.pow(1-gp,3),fade=E.t>K.total-1?cl(K.total-E.t,0,1):1;
 const x=R(E.x),y=R(E.y),Hh=TRUNK.h*ez,sw=M.sin(t*1.6)*1.6,bu=E.gulp>0?1+.14*M.sin(E.gulp/.35*M.PI):1;
 c.save();c.globalAlpha=fade;
 /* aura tanah: gradasi lembut + cincin rune berputar */
 const gr=c.createRadialGradient(x,y,6,x,y,K.R);gr.addColorStop(0,"rgba(125,255,168,.20)");gr.addColorStop(.7,"rgba(60,170,90,.10)");gr.addColorStop(1,"rgba(40,120,60,0)");
 c.fillStyle=gr;c.beginPath();c.arc(x,y,K.R,0,TAU);c.fill();
 for(let i=0;i<72;i++){const a=i*TAU/72+t*.12,ry=i%2?G[5]:G[7];c.fillStyle=ry;c.globalAlpha=fade*(i%6===0?.95:.5);c.fillRect(R(x+M.cos(a)*K.R),R(y+M.sin(a)*K.R),1,1)}
 for(let i=0;i<12;i++){const a=-i*TAU/12+t*.2,rr=K.R-6;c.globalAlpha=fade*.8;c.fillStyle=GD[2];const px=R(x+M.cos(a)*rr),py=R(y+M.sin(a)*rr);c.fillRect(px,py,1,3);c.fillRect(px-1,py+1,3,1)}
 c.globalAlpha=fade;
 /* bayangan */
 c.fillStyle="rgba(6,18,8,.38)";c.beginPath();c.ellipse(x,y+2,24*ez,7*ez,0,0,TAU);c.fill();
 /* akar penjerat */
 c.globalAlpha=.97*fade;
 for(const r of E.roots){if(r.st===0||r.st>=3)continue;const e=r.e,p=r.st===1?r.p:1,ex=r.st>=2?e.x:x+(e.x-x)*p,ey=r.st>=2?e.y:y+(e.y-y)*p;
  const mx=(x+ex)/2+M.sin(t*6+r.t0*9)*5,my=(y+ey)/2-9;vine(c,x,y,ex,ey,mx,my,r.st>=2?1:1,t,r.t0);
  if(r.st===1){c.fillStyle="#d8ff7a";c.fillRect(R(ex)-1,R(ey)-1,3,3)}
  else if(!r.big&&e.__root){for(let k=0;k<3;k++){const yy=e.y-3-k*4;c.fillStyle=BK[1];c.beginPath();c.ellipse(e.x,yy,e.r+2,3,0,0,TAU);c.fill();c.strokeStyle=BK[4];c.lineWidth=1;c.beginPath();c.ellipse(e.x,yy-.5,e.r+2,3,0,M.PI*1.05,M.PI*1.95);c.stroke()}
   c.fillStyle=G[5];for(const sg of[-1,1]){const lx=R(e.x+sg*(e.r+3)),ly=R(e.y-7);c.fillRect(lx,ly,3,1);c.fillRect(lx+sg,ly-1,2,1);c.fillStyle=G[7];c.fillRect(lx,ly,1,1);c.fillStyle=G[5]}}}
 /* batang HD */
 const q=R(ez*8),T=trunk(q);
 c.save();if(bu!==1){c.translate(x,y);c.scale(bu,1);c.translate(-x,-y)}
 blit(c,T,x,y);c.restore();
 /* wajah: mata menyala + mulut bertaring */
 const topH=T.hh===undefined?Hh:Hh;
 if(Hh>32){const ey=y-Hh*.5,eo=E.gulp>0?1:0;
  c.fillStyle="#1a0a06";c.fillRect(x-7,ey-3,5,1);c.fillRect(x+2,ey-3,5,1);c.fillRect(x-8,ey-2,2,1);c.fillRect(x+6,ey-2,2,1);
  c.fillStyle="#0a2a10";c.fillRect(x-6,ey-1,4,3);c.fillRect(x+2,ey-1,4,3);
  c.fillStyle="#d8ff7a";c.fillRect(x-5,ey,3,2);c.fillRect(x+2,ey,3,2);c.fillStyle="#fff";c.fillRect(x-4,ey,1,1);c.fillRect(x+3,ey,1,1);
  c.save();c.globalCompositeOperation="lighter";const gg=c.createRadialGradient(x,ey+1,1,x,ey+1,14);gg.addColorStop(0,"rgba(190,255,120,"+(.35+.2*eo)+")");gg.addColorStop(1,"rgba(190,255,120,0)");c.fillStyle=gg;c.fillRect(x-14,ey-13,28,28);c.restore();
  const mo=E.gulp>0?1:.35+.2*M.sin(t*3),my=y-Hh*.22;
  c.fillStyle="#1a0410";c.beginPath();c.ellipse(x,my,8*bu,2.4+mo*6,0,0,TAU);c.fill();
  c.fillStyle="#5a0e20";c.beginPath();c.ellipse(x,my+1.5+mo*3,5*bu,1+mo*2.6,0,0,TAU);c.fill();
  c.fillStyle="#ffffff";for(let i=-3;i<=3;i++){const tx=x+i*2.4,hh=2+(i%2?0:1);c.beginPath();c.moveTo(tx-1.1,my-2.4-mo*6);c.lineTo(tx+1.1,my-2.4-mo*6);c.lineTo(tx,my-2.4-mo*6+hh);c.fill();
   c.beginPath();c.moveTo(tx-1.1,my+2.4+mo*6);c.lineTo(tx+1.1,my+2.4+mo*6);c.lineTo(tx,my+2.4+mo*6-hh);c.fill()}}
 /* kanopi besar */
 const cy=y-Hh-13*ez;const can=canopy(),sc=.3+.7*ez;
 c.save();c.globalAlpha=fade*(.55+.45*ez);blit(c,can,x+sw*ez,cy,sc,sc);c.restore();
 /* cahaya salib berdenyut */
 if(ez>.6){c.save();c.globalCompositeOperation="lighter";const pl=.5+.5*M.sin(t*3),g2=c.createRadialGradient(x+sw,cy-10,2,x+sw,cy-10,34+4*pl);g2.addColorStop(0,"rgba(255,246,170,"+(.28+.16*pl)*fade+")");g2.addColorStop(1,"rgba(125,255,120,0)");c.fillStyle=g2;c.fillRect(x-40,cy-52,80,84);c.restore()}
 if(E.healed){const g3=c.createRadialGradient(x,cy-6,4,x,cy-6,52);g3.addColorStop(0,"rgba(255,255,220,"+(.7*fade).toFixed(2)+")");g3.addColorStop(.5,"rgba(180,255,150,"+(.3*fade).toFixed(2)+")");g3.addColorStop(1,"rgba(125,255,168,0)");c.save();c.globalCompositeOperation="lighter";c.fillStyle=g3;c.beginPath();c.arc(x,cy-6,52,0,TAU);c.fill();c.restore();
  for(let i=0;i<8;i++){const a=i*TAU/8+t*1.5,rr=26+((t*30+i*9)%24);c.fillStyle=i%2?GD[3]:G[7];c.fillRect(R(x+M.cos(a)*rr)-1,R(cy-6+M.sin(a)*rr*.8),2,2)}}
 /* daun jatuh + percikan naik */
 c.globalAlpha=fade;
 for(let i=0;i<14;i++){const u=(t*.32+i/14)%1,px=x+M.sin(i*3.3+u*5)*(30+i%3*6)*ez,py=cy+4+u*(Hh+10),fl=M.sin(t*6+i)>0;c.fillStyle=i%3?G[5]:G[3];c.fillRect(R(px),R(py),fl?3:2,fl?1:2);c.fillStyle=G[7];c.fillRect(R(px),R(py),1,1)}
 for(let i=0;i<16;i++){const u=(t*.5+i*.0625)%1,px=x+M.sin(i*2.7)*K.R*.8*M.sqrt(hs(i+1)),py=y+M.cos(i*1.9)*K.R*.3*hs(i+9)-u*30;c.globalAlpha=fade*(1-u);c.fillStyle=i%2?"#b6f27a":GD[3];c.fillRect(R(px),R(py),1,u<.5?2:1)}
 c.globalAlpha=fade;
 /* sulur penyembuh ke tiap hero */
 if(E.beam>0&&GM){c.globalAlpha=cl(E.beam/.7,0,1)*fade;for(const a of GM.heroes){if(a.dead)continue;
   const mx=(x+a.x)/2,my=M.min(cy,a.y)-16;for(let i=0;i<=26;i++){const u=i/26,iu=1-u,px=iu*iu*x+2*iu*u*mx+u*u*a.x,py=iu*iu*(cy-4)+2*iu*u*my+u*u*(a.y-10);
    c.fillStyle=G[4];c.fillRect(R(px)-1,R(py)-1,3,3);c.fillStyle=G[6];c.fillRect(R(px),R(py)-1,1,2);if(i%4===(F(t*14)%4)){c.fillStyle="#fff";c.fillRect(R(px)-1,R(py)-2,3,3)}}
   c.fillStyle=GD[3];c.fillRect(R(a.x)-1,R(a.y)-18,3,7);c.fillRect(R(a.x)-3,R(a.y)-16,7,3);c.fillStyle="#fff";c.fillRect(R(a.x),R(a.y)-17,1,5)}}
 c.restore()}

/* ================= HOLY SANCTUARY (zona penyembuh, HD) ================= */
function glyphRing(c,x,y,r,n,t,col,a){c.globalAlpha=a;c.fillStyle=col;for(let i=0;i<n;i++){const g=i*TAU/n+t,px=R(x+M.cos(g)*r),py=R(y+M.sin(g)*r);const k=i%3;
  if(k===0){c.fillRect(px-1,py-2,3,5)}else if(k===1){c.fillRect(px-2,py-1,5,3)}else{c.fillRect(px-1,py-1,3,3)}}}
function cross(c,x,y,s,col1,col2,a){c.globalAlpha=a;c.fillStyle=G[0];c.fillRect(R(x-s*.36),R(y-s*.62),R(s*.72),R(s*1.24));c.fillRect(R(x-s*.62),R(y-s*.36),R(s*1.24),R(s*.72));
 c.fillStyle=col1;c.fillRect(R(x-s*.24),R(y-s*.5),R(s*.48),R(s));c.fillRect(R(x-s*.5),R(y-s*.24),R(s),R(s*.48));
 c.fillStyle=col2;c.fillRect(R(x-s*.1),R(y-s*.4),M.max(1,R(s*.2)),R(s*.8));c.fillRect(R(x-s*.4),R(y-s*.1),R(s*.8),M.max(1,R(s*.2)))}
function holy(c,H,K,t){
 const dur=8,age=cl(dur-H.T,0,dur),fi=cl(age/.45,0,1),fo=cl(H.T/.5,0,1),a=fi*fo,x=R(H.x),y=R(H.y),r=K.R*(.35+.65*M.pow(fi,.6));
 c.save();c.globalAlpha=1;
 const g=c.createRadialGradient(x,y,4,x,y,r);g.addColorStop(0,"rgba(255,255,215,"+(.30*a)+")");g.addColorStop(.55,"rgba(125,255,168,"+(.17*a)+")");g.addColorStop(1,"rgba(60,200,110,"+(.05*a)+")");
 c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
 /* cincin ganda + tanda rune berputar berlawanan */
 for(let i=0;i<110;i++){const q=i*TAU/110;c.globalAlpha=a*(i%5===0?1:.65);c.fillStyle=i%2?GD[3]:GD[2];c.fillRect(R(x+M.cos(q)*r),R(y+M.sin(q)*r),1,1)}
 for(let i=0;i<90;i++){const q=i*TAU/90+t*.25;c.globalAlpha=a*.7;c.fillStyle=i%2?G[5]:G[6];c.fillRect(R(x+M.cos(q)*(r-5)),R(y+M.sin(q)*(r-5)),1,1)}
 glyphRing(c,x,y,r-10,16,t*.3,GD[2],a*.9);glyphRing(c,x,y,r*.62,10,-t*.45,G[6],a*.75);
 /* bintang oktagram emas */
 c.globalAlpha=a*.85;for(let k=0;k<2;k++){const rr=r*.5*(k?.78:1),rot=t*.35*(k?-1:1);c.strokeStyle=k?G[6]:GD[2];c.lineWidth=1;c.beginPath();for(let i=0;i<8;i++){const q=rot+i*3*TAU/8,px=x+M.cos(q)*rr,py=y+M.sin(q)*rr;if(i)c.lineTo(px,py);else c.moveTo(px,py)}c.closePath();c.stroke()}
 /* salib pusat */
 const pul=.5+.5*M.sin(t*4);c.save();c.globalCompositeOperation="lighter";const g2=c.createRadialGradient(x,y,1,x,y,18+3*pul);g2.addColorStop(0,"rgba(255,246,170,"+(.6*a)+")");g2.addColorStop(1,"rgba(255,246,170,0)");c.fillStyle=g2;c.fillRect(x-22,y-22,44,44);c.restore();
 cross(c,x,y,15+M.sin(t*3),GD[2],GD[4],a);
 /* denyut penyembuhan tiap detik */
 const pp=1-cl(H.pt,0,1);c.globalAlpha=a*(1-pp)*.9;c.strokeStyle="#effcc0";c.lineWidth=2;c.beginPath();c.arc(x,y,r*pp,0,TAU);c.stroke();c.lineWidth=1;c.strokeStyle=G[5];c.beginPath();c.arc(x,y,r*pp*.88,0,TAU);c.stroke();
 /* pilar cahaya & kelopak naik */
 c.globalCompositeOperation="lighter";for(let i=0;i<8;i++){const q=i*TAU/8+t*.3,px=x+M.cos(q)*r*.88,py=y+M.sin(q)*r*.88*.55,h=34+10*M.sin(t*2.4+i),gl=c.createLinearGradient(0,py-h,0,py);gl.addColorStop(0,"rgba(255,250,190,0)");gl.addColorStop(1,"rgba(150,255,170,"+(.5*a)+")");c.fillStyle=gl;c.fillRect(R(px)-1,R(py-h),3,R(h))}
 c.globalCompositeOperation="source-over";
 for(let i=0;i<22;i++){const u=(t*.42+i*.0455)%1,q=i*2.4+t*.3,px=x+M.cos(q)*r*.85*M.sqrt(hs(i+3)),py=y+M.sin(q)*r*.5*M.sqrt(hs(i+3))-u*38;c.globalAlpha=a*(1-u);
  if(i%4===0)cross(c,px,py,3,GD[2],"#fff",a*(1-u));else{c.fillStyle=i%2?"#b6f27a":GD[3];c.fillRect(R(px),R(py),1,2)}}
 c.restore()}

/* ================= SIGIL KEBANGKITAN & PILAR (Resurrection Staff / Mahoraga) ================= */
function sigil(c,x,y,k,t,al){if(k<=0)return;c.save();x=R(x);y=R(y);
 c.translate(x,y);c.scale(1,.42);
 const r1=M.max(.5,26*k),r2=r1*.74,r3=r1*.46;
 const g=c.createRadialGradient(0,0,2,0,0,r1);g.addColorStop(0,"rgba(255,246,170,"+(.34*al)+")");g.addColorStop(1,"rgba(125,255,168,0)");c.fillStyle=g;c.beginPath();c.arc(0,0,r1,0,TAU);c.fill();
 for(const[r,col,sp]of[[r1,GD[2],1],[r2,G[5],-1],[r3,GD[3],1]]){for(let i=0;i<M.max(30,R(r*3));i++){const q=i*TAU/M.max(30,R(r*3))+t*.5*sp;c.globalAlpha=al*(i%4?.6:1);c.fillStyle=col;c.fillRect(R(M.cos(q)*r),R(M.sin(q)*r),1,1)}}
 glyphRing(c,0,0,(r1+r2)/2,16,-t*.4,GD[2],al*.9);
 /* roda 8 jari (Roda Adaptasi) di tengah */
 c.globalAlpha=al;c.strokeStyle=GD[3];c.lineWidth=1;for(let i=0;i<8;i++){const q=i*TAU/8+t*.8;c.beginPath();c.moveTo(M.cos(q)*3,M.sin(q)*3);c.lineTo(M.cos(q)*r3*.95,M.sin(q)*r3*.95);c.stroke();c.fillStyle="#fff";c.fillRect(R(M.cos(q)*(r3+3)),R(M.sin(q)*(r3+3)),1,1)}
 c.restore();c.save();cross(c,x,y-1,6*k,GD[2],"#fff",al*.9);c.restore()}
function pillars(c,x,y,k,t,al){c.save();c.globalCompositeOperation="lighter";x=R(x);y=R(y);
 for(let i=0;i<4;i++){const a=i*TAU/4+t*.5,px=x+M.cos(a)*19,py=y+M.sin(a)*7,h=60*k*(.65+.35*M.sin(t*3+i)),gr=c.createLinearGradient(0,py-h,0,py);gr.addColorStop(0,"rgba(255,246,170,0)");gr.addColorStop(.5,"rgba(190,255,170,"+(.38*al)+")");gr.addColorStop(1,"rgba(125,255,168,"+(.7*al)+")");c.fillStyle=gr;c.fillRect(R(px)-2,R(py-h),5,R(h));c.fillStyle="rgba(255,255,230,"+(.7*al)+")";c.fillRect(R(px),R(py-h),1,R(h))}
 /* kolom pusat + kelopak naik */
 const h2=70*k,gr2=c.createLinearGradient(0,y-h2,0,y);gr2.addColorStop(0,"rgba(255,250,200,0)");gr2.addColorStop(1,"rgba(255,246,170,"+(.45*al)+")");c.fillStyle=gr2;c.fillRect(x-4,R(y-h2),8,R(h2));
 c.globalCompositeOperation="source-over";for(let i=0;i<14;i++){const u=(t*.6+i*.07)%1,px=x+M.sin(i*2.1+u*5)*10,py=y-u*66*k;c.globalAlpha=al*(1-u);c.fillStyle=i%2?"#b6f27a":GD[3];c.fillRect(R(px),R(py),1,2)}
 if(k>.55)cross(c,x,y-h2-2,5+2*k,GD[2],"#fff",al*cl((k-.55)*3,0,1));c.restore()}

/* ================= MAHORAGA: alas rune & percikan jade ================= */
function mahoGround(c,x,y,m,t){if(!m||m.state==="death"&&m.du>.6)return;c.save();const a=m.state==="spawn"?cl(m.age/.5,0,1):1;c.translate(x,y+1);c.scale(1,.34);
 for(let i=0;i<70;i++){const q=i*TAU/70+t*.5;c.globalAlpha=a*(i%5?.45:.9);c.fillStyle=i%2?GD[2]:G[5];c.fillRect(R(M.cos(q)*22),R(M.sin(q)*22),1,1)}
 for(let i=0;i<8;i++){const q=i*TAU/8-t*.9;c.globalAlpha=a*.9;c.fillStyle=GD[3];c.fillRect(R(M.cos(q)*17)-1,R(M.sin(q)*17)-1,3,3)}c.restore()}
function mahoSparks(c,x,y,m,t){if(!m||m.state==="spawn"&&m.age<.3)return;c.save();
 for(let i=0;i<7;i++){const u=(t*.6+i/7)%1,px=x+M.sin(i*2.3+u*3)*12,py=y-8-u*52;c.globalAlpha=(1-u)*.85;c.fillStyle=i%2?"#7dffa8":GD[3];c.fillRect(R(px),R(py),1,u<.4?2:1)}c.restore()}

/* ================= EFEK SKILL (partikel di g.fx) ================= */
const add=(host,p)=>{const L=host.__hel||(host.__hel=[]);if(L.length<260){p.born=now();p.seed=M.random()*999;L.push(p)}};
function motes(h,x,y,n,sp,up){for(let i=0;i<n;i++)add(h,{k:"mo",x:x+rnd(-8,8),y:y+rnd(-4,4),a:rnd(0,TAU),v:rnd(.3,1)*sp,up:up||34,c:M.random()<.5?G[6]:GD[3],l:rnd(.5,1)})}
function leaves(h,x,y,n,rad){for(let i=0;i<n;i++)add(h,{k:"lf",x:x+rnd(-rad,rad),y:y-rnd(10,46),dx:rnd(-12,12),l:rnd(.8,1.5),c:M.random()<.5?G[5]:G[3]})}
function pulse(h,x,y,r){add(h,{k:"gr",x,y,r,l:.5});add(h,{k:"cx",x,y:y-10,s:9,l:.55});motes(h,x,y,10,26,30)}
function heal(h,x0,y0,x1,y1){add(h,{k:"bm",x:x0,y:y0,x1,y1,l:.42});add(h,{k:"cx",x:x1,y:y1-14,s:8,l:.7});add(h,{k:"gr",x:x1,y:y1,r:16,l:.45});motes(h,x1,y1,8,20,28);leaves(h,x1,y1,3,8)}
function bless(h,x,y,s){add(h,{k:"cx",x,y:y-12,s:s||8,l:.8});add(h,{k:"gr",x,y,r:(s||8)*2.2,l:.55});motes(h,x,y,6,18,30)}
function chain(h,x,y,r){add(h,{k:"sb",x,y:y-4,r,l:.6});add(h,{k:"gr",x,y,r,l:.6});add(h,{k:"gr",x,y,r:r*.6,l:.45,d:.08});motes(h,x,y,18,50,50);leaves(h,x,y,6,r*.5)}
function ult(h,x,y,r){add(h,{k:"dm",x,y,r,l:1.3});add(h,{k:"sb",x,y:y-6,r:r*1.15,l:.8});add(h,{k:"gr",x,y,r,l:.9});add(h,{k:"gr",x,y,r:r*.62,l:.7,d:.1});add(h,{k:"cx",x,y:y-34,s:20,l:1.1});
 for(let i=0;i<8;i++)add(h,{k:"pl",x:x+M.cos(i*TAU/8)*r*.85,y:y+M.sin(i*TAU/8)*r*.4,l:1.0,d:i*.03});motes(h,x,y,34,70,60);leaves(h,x,y,14,r)}
function wave(h,x,y,r){add(h,{k:"gr",x,y,r,l:.7});add(h,{k:"sb",x,y:y-4,r,l:.55});motes(h,x,y,22,60,48)}
function drawFx(c,host){const L=host.__hel;if(!L||!L.length)return;const t=now();c.save();
 for(let i=L.length-1;i>=0;i--){const f=L[i],age=t-f.born-(f.d||0);if(age<0)continue;const o=age/f.l;if(o>=1){L.splice(i,1);continue}const e=1-o,x=R(f.x),y=R(f.y);
  if(f.k==="gr"){const r=f.r*(.2+.8*M.pow(o,.6));c.globalAlpha=e;c.save();c.translate(x,y);c.scale(1,.5);
   for(let j=0;j<M.max(26,R(r*3));j++){const q=j*TAU/M.max(26,R(r*3));c.fillStyle=j%2?GD[3]:G[6];c.fillRect(R(M.cos(q)*r),R(M.sin(q)*r),1,1)}
   c.strokeStyle="rgba(125,255,168,"+.5*e+")";c.lineWidth=2;c.beginPath();c.arc(0,0,r*.92,0,TAU);c.stroke();glyphRing(c,0,0,r*.8,12,age*1.4,GD[2],e*.9);c.restore()}
  else if(f.k==="cx"){const s=f.s*(.6+.5*M.min(1,o*3)),yy=y-o*20;c.save();c.globalCompositeOperation="lighter";const g=c.createRadialGradient(x,yy,1,x,yy,s*2);g.addColorStop(0,"rgba(255,246,170,"+.55*e+")");g.addColorStop(1,"rgba(125,255,168,0)");c.fillStyle=g;c.fillRect(x-s*2,yy-s*2,s*4,s*4);c.restore();cross(c,x,yy,s,GD[2],"#fff",e)}
  else if(f.k==="bm"){const dx=f.x1-f.x,dy=f.y1-f.y,L2=M.hypot(dx,dy)||1,nx=-dy/L2,ny=dx/L2,p=M.min(1,o*2.2);c.globalAlpha=e;
   for(let j=0;j<=28;j++){const u=j/28*p,w=M.sin(u*9+age*18)*3.2*(1-u*.5),px=f.x+dx*u+nx*w,py=f.y-8+dy*u+ny*w-M.sin(u*M.PI)*10;
    c.fillStyle=G[3];c.fillRect(R(px)-1,R(py)-1,3,3);c.fillStyle=G[6];c.fillRect(R(px),R(py)-1,1,2);if(j%5===0){c.fillStyle="#fff";c.fillRect(R(px),R(py)-1,1,1)}}}
  else if(f.k==="sb"){const r=f.r*(.3+.9*o),n=16;c.globalAlpha=e;for(let j=0;j<n;j++){const q=j*TAU/n+f.seed,len=r*(.5+.5*hs(f.seed+j)),sx=f.x+M.cos(q)*r*.25,sy=f.y+M.sin(q)*r*.25*.7,ex=f.x+M.cos(q)*len,ey=f.y+M.sin(q)*len*.7;
    c.strokeStyle=j%2?GD[2]:G[6];c.lineWidth=j%2?2:1;c.beginPath();c.moveTo(sx,sy);c.lineTo(ex,ey);c.stroke();c.fillStyle="#fff";c.fillRect(R(ex),R(ey),1,1)}}
  else if(f.k==="dm"){const r=f.r*(.35+.65*M.min(1,o*2.2)),a=o<.7?1:1-(o-.7)/.3;c.save();c.translate(x,y);
   const g=c.createRadialGradient(0,-r*.2,r*.1,0,-r*.1,r);g.addColorStop(0,"rgba(255,255,220,"+.24*a+")");g.addColorStop(.7,"rgba(125,255,168,"+.12*a+")");g.addColorStop(1,"rgba(125,255,168,"+.28*a+")");
   c.fillStyle=g;c.beginPath();c.ellipse(0,0,r,r*.9,0,M.PI,TAU);c.lineTo(r,0);c.ellipse(0,0,r,r*.36,0,0,M.PI);c.fill();
   for(let j=0;j<64;j++){const q=M.PI+j*M.PI/63;c.globalAlpha=a;c.fillStyle=j%2?GD[3]:G[6];c.fillRect(R(M.cos(q)*r),R(M.sin(q)*r*.9),1,1)}
   for(let j=0;j<60;j++){const q=j*TAU/60;c.fillStyle=GD[2];c.globalAlpha=a*.8;c.fillRect(R(M.cos(q)*r),R(M.sin(q)*r*.36),1,1)}
   /* jaring heksagonal berkilau */
   c.globalAlpha=a*.5;c.strokeStyle=G[6];c.lineWidth=1;for(let j=1;j<4;j++){c.beginPath();c.ellipse(0,0,r*j/4,r*.9*j/4,0,M.PI,TAU);c.stroke()}
   for(let j=0;j<8;j++){const q=M.PI+(j+.5)*M.PI/8;c.beginPath();c.moveTo(0,0);c.lineTo(M.cos(q)*r,M.sin(q)*r*.9);c.stroke()}
   const sh=(age*1.6)%1;c.globalAlpha=a*(1-sh)*.8;c.strokeStyle="#fff";c.beginPath();c.ellipse(0,0,r*sh,r*.9*sh,0,M.PI,TAU);c.stroke();c.restore();
   if(o>.1&&o<.85)cross(c,x,y-r*.5,16+3*M.sin(age*5),GD[2],"#fff",a)}
  else if(f.k==="pl"){const h=70*M.min(1,o*3)*(o>.6?1-(o-.6)/.4:1);c.save();c.globalCompositeOperation="lighter";const gr=c.createLinearGradient(0,y-h,0,y);gr.addColorStop(0,"rgba(255,250,190,0)");gr.addColorStop(1,"rgba(150,255,170,"+.6*e+")");c.fillStyle=gr;c.fillRect(x-2,R(y-h),5,R(h));c.fillStyle="rgba(255,255,230,"+.7*e+")";c.fillRect(x,R(y-h),1,R(h));c.restore()}
  else if(f.k==="mo"){const d=f.v*f.l*o,px=x+M.cos(f.a)*d*.6,py=y-f.up*o*1.1-M.abs(M.sin(f.a))*d*.2;c.globalAlpha=e;c.fillStyle=f.c;c.fillRect(R(px),R(py),o<.5?2:1,o<.5?2:1);if(o<.3){c.fillStyle="#fff";c.fillRect(R(px),R(py),1,1)}}
  else if(f.k==="lf"){const px=x+f.dx*o+M.sin(age*6+f.seed)*5,py=y+o*48,fl=M.sin(age*9+f.seed)>0;c.globalAlpha=e;c.fillStyle=f.c;c.fillRect(R(px),R(py),fl?3:2,fl?1:2);c.fillStyle=G[7];c.fillRect(R(px),R(py),1,1)}}
 c.restore()}

/* ================= PASANG KE HERO & FX ENGINE ================= */
let done=false;
function install(){const g=window.__hcGame;if(done||!g||!g.heroes||!g.heroes[0]||!g.fx)return;done=true;clearInterval(iv);
 const H=Object.getPrototypeOf(g.heroes[0]).constructor.prototype,Fx=Object.getPrototypeOf(g.fx);
 const wrap=(o,n,fn)=>{const old=o[n];if(typeof old==="function")o[n]=function(...a){return fn.call(this,old,a)}};
 wrap(Fx,"draw",function(old,a){const r=old.apply(this,a);this.__helDrawn=true;drawFx(a[0],this);return r});
 /* game.fx.draw bisa sudah ditimpa modul lain (mengikat draw prototipe lama): bungkus juga instance-nya, tanpa gambar dobel */
 if(Object.prototype.hasOwnProperty.call(g.fx,"draw"))wrap(g.fx,"draw",function(old,a){this.__helDrawn=false;const r=old.apply(this,a);if(!this.__helDrawn){drawFx(a[0],this)}return r});
 wrap(H,"castHeal",function(old,a){const r=old.apply(this,a);if(r&&this.id==="healer"&&a[0])heal(this.game.fx,this.x,this.y-4,a[0].x,a[0].y);return r});
 wrap(H,"receiveHeal",function(old,a){const r=old.apply(this,a);if(r>0&&r>=M.max(6,this.maxHp*.08)&&!this.__blT)this.__blT=1,setTimeout(()=>{this.__blT=0},350),bless(this.game.fx,this.x,this.y,6);return r})}
const iv=setInterval(install,200);

window.__healFx={tree,holy,sigil,pillars,mahoGround,mahoSparks,heal,pulse,bless,chain,ult,wave,drawFx,canopy,trunk,
 busy:h=>!!(h&&h.__hel&&h.__hel.length),
 /* pratinjau: kanvas contoh pohon/zona/skill untuk gambar sampel */
 _spr:{canopy,trunk}};
})();
