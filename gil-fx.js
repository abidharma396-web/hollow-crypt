/* VFX Gilgamesh (arcane biru-ungu). Hanya visual: damage/cooldown tidak diubah. */
(()=>{"use strict";
const TAU=Math.PI*2,R=Math.round,M=Math,cl=v=>M.max(0,M.min(1,v));
const hs=n=>{const v=M.sin(n*127.1)*43758.5453;return v-M.floor(v)};
const now=()=>performance.now()/1000;
const cache={};
function glowImg(rgb){if(cache[rgb])return cache[rgb];const v=document.createElement("canvas");v.width=v.height=64;const x=v.getContext("2d"),g=x.createRadialGradient(32,32,0,32,32,32);
 g.addColorStop(0,"rgba("+rgb+",1)");g.addColorStop(.4,"rgba("+rgb+",.4)");g.addColorStop(1,"rgba("+rgb+",0)");x.fillStyle=g;x.fillRect(0,0,64,64);return cache[rgb]=v}
const V="120,80,255",B="60,140,255",W="215,240,255";
function glow(c,x,y,r,rgb,a){if(a<=0||r<=0)return;c.save();c.globalCompositeOperation="lighter";c.globalAlpha*=cl(a);c.drawImage(glowImg(rgb),x-r,y-r,r*2,r*2);c.restore()}
function ell(c,x,y,rx,ry,col,lw){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.ellipse(x,y,M.max(.1,rx),M.max(.1,ry),0,0,TAU);c.stroke()}
function line(c,pts,col,lw){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}
function px(c,x,y,s,col){c.fillStyle=col;c.fillRect(R(x),R(y),s,s)}
/* lingkaran sihir: cincin ganda + heksagram + rune berputar */
function circle(c,x,y,r,a,sy){if(a<=0||r<2)return;sy=sy||.42;const t=now();c.save();c.globalAlpha*=cl(a);glow(c,x,y,r*1.15,V,.35);
 ell(c,x,y,r,r*sy,"#7d5cff",2.4);ell(c,x,y,r,r*sy,"#eef6ff",.8);ell(c,x,y,r*.82,r*.82*sy,"#4f9bff",.8);ell(c,x,y,r*.56,r*.56*sy,"#b9a2ff",1);
 for(let k=0;k<2;k++){const p=[];for(let i=0;i<=3;i++){const q=t*.9+k*M.PI/3+i*TAU/3;p.push([x+M.cos(q)*r*.8,y+M.sin(q)*r*.8*sy])}line(c,p,"#7fe4ff",.7)}
 for(let i=0;i<14;i++){const q=-t*1.4+i*TAU/14;px(c,x+M.cos(q)*r*.91-.5,y+M.sin(q)*r*.91*sy-.5,i%2?1:2,i%2?"#7fe4ff":"#ffffff")}c.restore()}
/* petir bercabang, berubah 18x per detik */
function bolt(c,x0,y0,x1,y1,sd,a){if(a<=0)return;const f=M.floor(now()*18),dx=x1-x0,dy=y1-y0,d=M.hypot(dx,dy)||1,n=M.max(3,R(d/7)),p=[];
 for(let i=0;i<=n;i++){const u=i/n,o=(hs(sd*13+i*7+f)-.5)*9*M.sin(u*M.PI);p.push([x0+dx*u-dy/d*o,y0+dy*u+dx/d*o])}
 c.save();c.globalAlpha*=cl(a);c.globalCompositeOperation="lighter";line(c,p,"rgba(120,80,255,.55)",3.5);line(c,p,"#7fd0ff",1.6);line(c,p,"#ffffff",.7);c.restore()}
/* pilar cahaya dengan cincin halo */
function pillar(c,x,y,h,w,a){if(a<=0)return;const t=now();c.save();c.globalAlpha*=cl(a);c.globalCompositeOperation="lighter";
 [[w*2.6,"rgba(110,70,255,.25)"],[w*1.4,"rgba(60,140,255,.55)"],[w*.7,"rgba(130,225,255,.85)"],[w*.3,"#ffffff"]].forEach(([ww,col],i)=>{c.fillStyle=col;c.beginPath();c.moveTo(x-ww,y);c.lineTo(x-ww*.15,y-h*(1-i*.05));c.lineTo(x+ww*.15,y-h*(1-i*.05));c.lineTo(x+ww,y);c.fill()});
 for(let i=0;i<3;i++){const u=(t*.9+i/3)%1;ell(c,x,y-h*.75*u,w*(4-2.5*u),w*(1.5-u),"rgba(215,230,255,"+(1-u)+")",1)}c.restore()}
/* ledakan kristal: duri gelap -> ungu -> biru -> putih, kilat, cincin kejut */
function boom(c,x,y,r,u,sd){if(u<0||u>=1)return;sd=sd||1;const k=1-u,g=1-k*k*k,a=cl(k*1.6);c.save();c.globalAlpha*=a;
 c.fillStyle="rgba(14,8,48,.65)";c.beginPath();c.ellipse(x,y,r*.75,r*.3,0,0,TAU);c.fill();glow(c,x,y-r*.2,r*1.6,V,.75*k);
 [["#160c4a",1.1],["#4326b8",.95],["#7a55ff",.75],["#3f9dff",.55],["#aeeaff",.36]].forEach(([col,s],j)=>{const rr=r*s*(.4+.6*g),n=18;c.fillStyle=col;c.beginPath();
  for(let i=0;i<n;i++){const q=i*TAU/n+j*.11,l=i%2?.3:.75+hs(sd+i+j*5)*.35,v=M.sin(q)<0?1.05:.42;c[i?"lineTo":"moveTo"](x+M.cos(q)*rr*l,y-r*.2+M.sin(q)*rr*l*v)}c.fill()});
 c.globalCompositeOperation="lighter";glow(c,x,y-r*.2,r*.7,W,k);
 for(let i=0;i<9;i++){const q=i*TAU/9+hs(sd+i),a0=r*(.25+g*.5),a1=r*(.6+g*(.7+hs(sd+i*3)*.5));line(c,[[x+M.cos(q)*a0,y-r*.2+M.sin(q)*a0*.55],[x+M.cos(q)*a1,y-r*.2+M.sin(q)*a1*.55]],"#eaf6ff",1)}
 ell(c,x,y,r*(.5+g),r*(.5+g)*.4,"#8f74ff",2.5*k+.4);ell(c,x,y,r*(.4+g*.8),r*(.4+g*.8)*.4,"#ffffff",.8);
 for(let i=0;i<10;i++){const q=hs(sd+i*9)*TAU,d=r*g*(.6+hs(i+sd));px(c,x+M.cos(q)*d,y-r*.2+M.sin(q)*d*.6-u*10,i%3?1:2,["#ffffff","#7fe4ff","#9a6bff"][i%3])}
 c.restore();if(u<.45)pillar(c,x,y,r*3.2,M.max(2,r*.16),1-u/.45);
 if(u<.6)for(let i=0;i<3;i++){const q=i*TAU/3+sd;bolt(c,x,y-r*.2,x+M.cos(q)*r*1.3,y+M.sin(q)*r*.55,sd+i,1-u/.6)}}
/* pedang kristal energi: (x,y) = ujung, ang = arah terbang */
function blade(c,x,y,ang,len,w,a){if(a<=0)return;c.save();c.translate(x,y);c.rotate(ang);c.globalAlpha*=cl(a);glow(c,-len*.4,0,len*.7,V,.55);
 const poly=(col,p)=>{c.fillStyle=col;c.beginPath();p.forEach((q,i)=>c[i?"lineTo":"moveTo"](q[0],q[1]));c.fill()};
 poly("#24127a",[[2,0],[-len*.3,-w*1.6],[-len,0],[-len*.3,w*1.6]]);poly("#5a7dff",[[1,0],[-len*.3,-w],[-len*.85,0],[-len*.3,w]]);poly("#e8fbff",[[1,0],[-len*.3,-w*.35],[-len*.7,0],[-len*.3,w*.35]]);
 poly("#b9a2ff",[[-len*.72,0],[-len*.8,-w*2.2],[-len*.84,0],[-len*.8,w*2.2]]);c.restore()}
/* ekor komet: putih -> sian -> biru -> ungu */
function trail(c,x,y,ang,len,a){if(a<=0)return;const cs=M.cos(ang),sn=M.sin(ang),n=9;c.save();c.globalAlpha*=cl(a);glow(c,x,y,9,V,.8);
 for(let i=n;i>=1;i--){const u=i/n,s=M.max(1,R((1-u)*4)),o=M.sin(now()*14+i)*u*2,col=u<.3?"#ffffff":u<.55?"#8fe6ff":u<.8?"#3f7bff":"#6a3de0";
  px(c,x-cs*len*u-sn*o-s/2,y-sn*len*u+cs*o-s/2,s,col)}c.restore()}
/* gerbang arcane (pengganti portal emas) */
function gate(c,x,y,r,k,weapon){k=k==null?1:k;r*=k;if(r<1)return;const t=now();c.save();glow(c,x,y,r*1.8,V,.7*k);
 c.fillStyle="rgba(20,10,60,.85)";c.beginPath();c.ellipse(x,y,r*.75,r,0,0,TAU);c.fill();glow(c,x,y,r*.7,B,.8*k);
 ell(c,x,y,r*.75,r,"#8f74ff",2);ell(c,x,y,r*.75,r,"#eef6ff",.7);if(r>6){ell(c,x,y,r*.5,r*.68,"#7fe4ff",.7);
  for(let i=0;i<8;i++){const q=t*2.4+i*TAU/8;px(c,x+M.cos(q)*r*.92-.5,y+M.sin(q)*r*1.18-.5,i%2?1:2,i%2?"#7fe4ff":"#ffffff")}
  for(let i=0;i<3;i++){const q=-t*3+i*TAU/3;line(c,[[x,y],[x+M.cos(q)*r*.35,y+M.sin(q)*r*.2],[x+M.cos(q+.7)*r*.65,y+M.sin(q+.7)*r*.85]],"rgba(215,240,255,.8)",.8)}}
 if(weapon&&k>.6)blade(c,x+r*1.5,y,0,r*1.6,2,1);c.restore()}
/* pusaran ultimate: spiral titik + petir radial */
function vortex(c,x,y,r,a){if(a<=0)return;const t=now();c.save();c.globalAlpha*=cl(a);glow(c,x,y,r*.7,V,.55);ell(c,x,y,r,r*.55,"#8f74ff",2);ell(c,x,y,r,r*.55,"#eef6ff",.7);
 for(let j=0;j<3;j++)for(let i=1;i<18;i++){const u=i/18,q=j*TAU/3+u*4-t*3;px(c,x+M.cos(q)*r*u,y+M.sin(q)*r*u*.55,1,u<.4?"#ffffff":u<.7?"#8fe6ff":"#8f74ff")}
 for(let i=0;i<4;i++){const q=i*TAU/4+t*.7;bolt(c,x,y,x+M.cos(q)*r*.9,y+M.sin(q)*r*.5,i+2,.8)}
 for(let i=0;i<7;i++){const q=i*TAU/7+t*.3,u=(t*.8+hs(i))%1;pillar(c,x+M.cos(q)*r*.9,y+M.sin(q)*r*.5-u*8,14,1.2,1-u)}c.restore()}
window.__gilFx={glow,circle,bolt,pillar,boom,blade,trail,gate,vortex};
})();
