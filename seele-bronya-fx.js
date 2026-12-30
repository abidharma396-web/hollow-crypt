/* ===== seele-bronya-fx.js — VFX hero baru: SEELE (sabit kuantum) & BRONYA (angin komando) =====
   Hanya visual (pixel-art prosedural, tanpa aset gambar): damage/cooldown/hitbox tidak diubah. Pola sama dengan assassin-fx.js / mage-fx.js.
   SEELE  (id "seele")  : palet biru–ungu (indigo→ungu→biru→lavender) + kupu-kupu.
     BA melee   : tebasan sabit bulan sabit berlapis + sisik kupu-kupu       · Skill/dash: "Sheathed Blade" - sentakan kuantum, bayangan, robekan ruang di ujung
     Ultimate   : "Butterfly Flurry" - kupu-kupu kuantum raksasa, X robekan ruang, pecahan kristal, kawanan kupu-kupu, aura Resurgence (mengikuti hero)
   BRONYA (id "bronya") : palet angin hijau–biru (navy→biru→hijau mint).
     BA jarak jauh: peluru angin (jejak pita spiral) + muzzle + dampak spiral · Skill: "Combat Redeployment" - gelombang komando, bintang emas, chevron naik di hero & sekutu
     Ultimate   : "The Belobog March" - panji raksasa berkibar, sigil gir/oktagram, 3 gelombang angin, pilar cahaya, aura chevron untuk seluruh party
   Terpasang otomatis ke Hero/FX/Projectile/TT.ultimate bila hero ber-id "seele"/"bronya" dipakai (menunggu window.__hcGame). Bisa juga dipanggil manual lewat API.
   API: window.__seeleFx = { slash, skill, cut, butterflies, ult, amp, draw } · window.__bronyaFx = { muzzle, hit, pulse, march, drawBullets, draw } · draw(c,host) dapat dipakai pada host mana pun (preview). */
(()=>{"use strict";
const TAU=Math.PI*2,M=Math,R=M.round,cl=(v,a,b)=>M.max(a,M.min(b,v));
const now=()=>performance.now()/1000,rnd=(a,b)=>a+M.random()*(b-a);
const hs=n=>{const v=M.sin(n*127.1)*43758.5453;return v-M.floor(v)};
const add=(host,p)=>{const L=host.__nh||(host.__nh=[]);if(L.length<420){p.born=now();p.seed=M.random()*999;L.push(p)}};
/* ---------- primitif pixel-art ---------- */
function poly(c,pts,col){let y0=1e9,y1=-1e9;for(const p of pts){y0=M.min(y0,p[1]);y1=M.max(y1,p[1])}c.fillStyle=col;
 for(let y=M.floor(y0);y<=y1;y++){const xs=[],m=y+.5;for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];if((a[1]>m)!==(b[1]>m))xs.push(a[0]+(m-a[1])*(b[0]-a[0])/(b[1]-a[1]))}
  xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const l=R(xs[i]),w=R(xs[i+1])-l;if(w>0)c.fillRect(l,y,w,1)}}}
const dot=(c,x,y,s,col)=>{c.fillStyle=col;c.fillRect(R(x-s/2),R(y-s/2),s,s)};
function seg(c,x0,y0,x1,y1,s,col){const n=M.ceil(M.hypot(x1-x0,y1-y0))||1;for(let i=0;i<=n;i++)dot(c,x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,s,col)}
function arc(c,x,y,rx,ry,a0,a1,s,col){const n=M.ceil(M.abs(a1-a0)*M.max(rx,ry))||1;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;dot(c,x+M.cos(a)*rx,y+M.sin(a)*ry,s,col)}}
function cresc(c,x,y,a,r,sw,w,col,sd){const o=[],n=[];for(let i=0;i<=14;i++){const u=i/14,g=a-sw/2+sw*u,th=w*M.sin(M.PI*u)*(.78+.22*hs(sd+i));o.push([x+M.cos(g)*r,y+M.sin(g)*r]);n.unshift([x+M.cos(g)*(r-th),y+M.sin(g)*(r-th)])}poly(c,o.concat(n),col)}
function spike(c,x,y,a,len,w,col){const cs=M.cos(a),sn=M.sin(a);poly(c,[[x+cs*len,y+sn*len],[x-sn*w,y+cs*w],[x-cs*w*1.5,y-sn*w*1.5],[x+sn*w,y-cs*w]],col)}
const GL={};function glowImg(rgb){if(GL[rgb])return GL[rgb];const v=document.createElement("canvas");v.width=v.height=64;const x=v.getContext("2d"),g=x.createRadialGradient(32,32,0,32,32,32);
 g.addColorStop(0,"rgba("+rgb+",1)");g.addColorStop(.4,"rgba("+rgb+",.35)");g.addColorStop(1,"rgba("+rgb+",0)");x.fillStyle=g;x.fillRect(0,0,64,64);return GL[rgb]=v}
function glow(c,x,y,r,rgb,a){if(a<=0||r<=0)return;c.save();c.globalCompositeOperation="lighter";c.globalAlpha*=cl(a,0,1);c.drawImage(glowImg(rgb),x-r,y-r,r*2,r*2);c.restore()}
function sparks(h,x,y,n,col,sp,l){for(let i=0;i<n;i++)add(h,{k:"sp",x,y,a:rnd(0,TAU),v:rnd(.4,1)*sp,c:col,l:rnd(.3,.55)*(l||1)})}
/* ======================= SEELE ======================= */
const Q=["#07031a","#1e0f66","#4a22b8","#8b4dff","#3d7bff","#8fc0ff","#f4f0ff"],QM="#b98cff",QG="139,77,255",QB="61,123,255";
function fly(c,x,y,s,ph,A,B){const w=M.abs(M.sin(ph))*s+.7;
 for(const d of[-1,1]){poly(c,[[x,y-1],[x+d*w*1.7,y-s*1.25],[x+d*w*1.25,y+s*.1]],A);poly(c,[[x,y],[x+d*w,y+s*.95],[x,y+1.5]],B)}
 seg(c,x,y-1,x,y+2,1,"#fff")}
function bigFly(c,x,y,sc,flap,al){const k=.32+.68*M.abs(flap),W=[[0,-3],[30,-40],[58,-30],[54,-6],[18,5]],L=[[0,3],[16,8],[44,16],[36,40],[10,24]];
 c.save();c.globalAlpha*=al;glow(c,x,y,70*sc,QG,.55);
 [[1.12,Q[1]],[1,Q[2]],[.8,Q[3]],[.55,Q[4]],[.3,Q[5]]].forEach(([s,col],j)=>{for(const d of[-1,1])for(const P of[W,L])poly(c,P.map(p=>[x+d*p[0]*s*k*sc,y+p[1]*s*sc+(j?0:0)]),col)});
 for(const d of[-1,1]){seg(c,x,y,x+d*50*k*sc,y-26*sc,1,Q[6]);seg(c,x,y,x+d*40*k*sc,y+28*sc,1,Q[5]);seg(c,x,y,x+d*56*k*sc,y-10*sc,1,Q[5]);
  dot(c,x+d*40*k*sc,y-22*sc,3,Q[6]);dot(c,x+d*30*k*sc,y+22*sc,2,Q[6]);dot(c,x+d*46*k*sc,y-8*sc,2,QM)}
 seg(c,x,y-8*sc,x,y+10*sc,2,Q[6]);dot(c,x,y-9*sc,3,Q[5]);c.restore()}
function rift(c,x,y,a,len,open,sd,fr){const cs=M.cos(a),sn=M.sin(a),n=10,up=[],dn=[];
 for(let i=0;i<=n;i++){const u=i/n,jx=(hs(sd+i+fr)-.5)*3,px=x+cs*(u-.5)*len,py=y+sn*(u-.5)*len,w=open*5.5*M.sin(M.PI*u)*(.7+.3*hs(sd+i*3));up.push([px-sn*w+jx,py+cs*w]);dn.unshift([px+sn*w+jx,py-cs*w])}
 poly(c,up.concat(dn),Q[0]);const e=up.concat(dn);for(let i=0;i<e.length;i++){const q=e[i],r=e[(i+1)%e.length];seg(c,q[0],q[1],r[0],r[1],1,i%2?Q[3]:Q[5])}
 seg(c,x-cs*len*.5,y-sn*len*.5,x+cs*len*.5,y+sn*len*.5,1,Q[6]);glow(c,x,y,len*.55,QG,.5*open)}
function slashS(h,x,y,a,r,sw,big){add(h,{k:"scy",x,y,a,r:r*(big?1.3:1.15),sw,big,l:big?.4:.32});
 for(let i=0;i<(big?4:2);i++)add(h,{k:"fl",x:x+M.cos(a)*r*.8,y:y+M.sin(a)*r*.8,vx:rnd(-14,14)+M.cos(a)*12,vy:rnd(-22,-6),s:rnd(2,3.5),l:rnd(.7,1.2),c:i%2});sparks(h,x+M.cos(a)*r,y+M.sin(a)*r,big?9:5,Q[5],big?60:38)}
function butterflies(h,x,y,n,sp){for(let i=0;i<(n||6);i++){const a=rnd(0,TAU);add(h,{k:"fl",x,y,vx:M.cos(a)*(sp||26)*rnd(.4,1),vy:M.sin(a)*(sp||26)*rnd(.4,1)-12,s:rnd(2,4),l:rnd(.9,1.6),c:i%2})}}
function cut(h,x,y,a,r){add(h,{k:"rift",x,y,a,len:r*2,l:.55});sparks(h,x,y,12,Q[5],70)}
function skillS(h,x,y,a,len){add(h,{k:"st",x,y,a:a+M.PI,len:len||62,l:.35});add(h,{k:"ring",x,y:y+8,r:24,l:.5});butterflies(h,x,y-4,6,34);sparks(h,x,y,10,Q[4],50)
 add(h,{k:"rift",x:x+M.cos(a)*(len||62),y:y+M.sin(a)*(len||62)-2,a:a+M.PI/2+.5,len:34,l:.5,d:.12});add(h,{k:"cr2",x:x+M.cos(a)*(len||62),y:y+M.sin(a)*(len||62)-2,a,r:24,l:.3,d:.1})}
function ultS(h,x,y,r,hero){r=r||64;add(h,{k:"dome",x,y:y+6,r:r*1.2,l:.6});add(h,{k:"big",x,y:y-34,sc:1.15,l:1.7});
 for(let i=0;i<3;i++)add(h,{k:"ring",x,y:y+8,r:r*(.6+.5*i),l:.55+.1*i,d:i*.12});
 add(h,{k:"rift",x,y:y-6,a:-.62,len:r*3.6,l:.9,d:.16});add(h,{k:"rift",x,y:y-6,a:.62,len:r*3.6,l:.9,d:.26});
 add(h,{k:"flash",x,y:y-6,r:r*1.6,l:.35,d:.2});for(let i=0;i<10;i++)add(h,{k:"shard",x,y:y-6,a:rnd(0,TAU),v:rnd(50,120),l:rnd(.5,.9),d:.2});
 butterflies(h,x,y-10,20,70);sparks(h,x,y,26,Q[5],110);sparks(h,x,y,12,QM,80);amp(h,hero,5)}
function amp(h,hero,dur){add(h,{k:"amp",x:hero?hero.x:0,y:hero?hero.y:0,follow:hero,l:dur||5})}
/* ======================= BRONYA ======================= */
const W=["#03141f","#0a2f5c","#1470b0","#1fd6a0","#7dffc4","#d6fbff","#ffffff"],GD="#4dffb4",GD2="#14a37a",NV="#0a1f3d",WG="31,200,200",GG="77,255,180";
function chev(c,x,y,col){seg(c,x-3,y+2,x,y-1,1,col);seg(c,x+3,y+2,x,y-1,1,col);seg(c,x-3,y+4,x,y+1,1,col);seg(c,x+3,y+4,x,y+1,1,col)}
function star8(c,x,y,r,ry,rot,col){const p=[];for(let i=0;i<16;i++){const a=rot+i*TAU/16,k=i%2?.46:1;p.push([x+M.cos(a)*r*k,y+M.sin(a)*ry*k])}
 for(let i=0;i<16;i++){const q=p[i],s=p[(i+1)%16];seg(c,q[0],q[1],s[0],s[1],1,col)}}
function gear(c,x,y,r,ry,rot,col){for(let i=0;i<20;i++){const a=rot+i*TAU/20,k=i%2?1.12:1;dot(c,x+M.cos(a)*r*k,y+M.sin(a)*ry*k,i%2?2:1,col)}arc(c,x,y,r*.88,ry*.88,0,TAU,1,col)}
function flag(c,x,y,h,sc,t){const px=x,top=y-h,cw=34*sc,ch=22*sc;seg(c,px,y,px,top,2,"#8aa0b8");seg(c,px,y,px,top,1,"#dfe9f5");dot(c,px,top-2,4,GD);dot(c,px,top-3,2,"#fff");
 const top2=[],bot=[];for(let i=0;i<=8;i++){const u=i/8,wv=M.sin(t*6-u*4)*3.2*u;top2.push([px+2+cw*u,top+2+wv]);bot.unshift([px+2+cw*u,top+2+ch*(1-u*.12)+wv])}
 poly(c,top2.concat(bot),NV);const inn=top2.map(p=>[p[0],p[1]+1.5]).concat(bot.map(p=>[p[0],p[1]-1.5]));poly(c,inn,"#126a8e");
 for(let i=0;i<top2.length-1;i++){seg(c,top2[i][0],top2[i][1],top2[i+1][0],top2[i+1][1],1,GD);const b=bot[bot.length-1-i],b2=bot[bot.length-2-i];if(b2)seg(c,b[0],b[1],b2[0],b2[1],1,GD)}
 const ex=px+2+cw*.42,ey=top+2+ch*.5+M.sin(t*6-1.7)*1.6;star8(c,ex,ey,5*sc,5*sc,t*.8,GD);dot(c,ex,ey,2,"#fff")}
function wind(c,x,y,r,ry,t,n,col,w){for(let i=0;i<n;i++){const a0=t*3+i*TAU/n;arc(c,x,y,r,ry,a0,a0+.9,w||1,col)}}
function muzzleB(h,x,y,a){add(h,{k:"muz",x,y,a,l:.2});sparks(h,x,y,5,W[4],40,.7)}
function hitB(h,x,y,r){r=r||9;add(h,{k:"hitb",x,y,r,l:.32});add(h,{k:"ring",x,y:y+6,r:r*1.4,l:.4,g:1});sparks(h,x,y,6,W[5],54)}
function pulseB(h,x,y,allies){add(h,{k:"cmd",x,y:y+6,r:32,l:.8});add(h,{k:"ring",x,y:y+6,r:22,l:.45,g:1});add(h,{k:"ring",x,y:y+6,r:36,l:.6,d:.1,g:1});sparks(h,x,y-4,12,GD,56);
 for(const a of allies||[])add(h,{k:"aura",x:a.x,y:a.y,follow:a,l:1.4});if(!allies||!allies.length)add(h,{k:"aura",x,y,l:1.2})}
function marchB(h,x,y,r,allies){r=r||72;add(h,{k:"sigil",x,y:y+6,r,l:3.6});add(h,{k:"banner",x,y:y+2,l:3.6});add(h,{k:"pillar",x,y:y+4,r:20,l:.9});
 for(let i=0;i<3;i++)add(h,{k:"ring",x,y:y+6,r:r*(.7+.45*i),l:.6+.1*i,d:i*.17,g:1});add(h,{k:"dome",x,y:y+6,r:r*1.1,l:.55,g:1});sparks(h,x,y-6,28,W[5],110);sparks(h,x,y-6,16,GD,90);
 for(const a of allies||[])add(h,{k:"aura",x:a.x,y:a.y,follow:a,l:3.6});if(!allies||!allies.length)add(h,{k:"aura",x,y,l:3.6})}
function bullet(c,p,t){const a=p.angle||0,x=R(p.x),y=R(p.y-6),cs=M.cos(a),sn=M.sin(a),n=9;glow(c,x,y,10,WG,.7);
 for(let i=n;i>=1;i--){const u=i/n,o=M.sin(t*30-i*.9)*2.2*u,px=x-cs*u*22-sn*o,py=y-sn*u*22+cs*o,s=M.max(1,R((1-u)*3));dot(c,px,py,s,u<.35?"#fff":u<.7?W[4]:W[2])}
 dot(c,x,y,3,"#fff");dot(c,x+cs*2,y+sn*2,2,GD)}
function drawBullets(c,list,host){const t=now();for(const p of list){bullet(c,p,t);if(M.random()<.4)add(host,{k:"em",x:p.x,y:p.y-6,a:M.PI+(p.angle||0)+rnd(-.6,.6),v:rnd(6,16),c:W[3+((M.random()*3)|0)],l:rnd(.2,.4)})}}
/* ======================= gambar semua partikel ======================= */
function draw(c,host){const L=host.__nh;if(!L||!L.length)return;const t=now(),fr=M.floor(t*14);c.save();
 for(let i=0;i<L.length;i++){const f=L[i],age=t-f.born-(f.d||0);if(age>=f.l){L.splice(i--,1);continue}if(age<0)continue;
  const s=age/f.l,o=1-(1-s)**3,sd=f.seed+fr;if(f.follow){f.x=f.follow.x;f.y=f.follow.y}let x=f.x,y=f.y;c.globalAlpha=s<.7?1:(1-s)/.3;
  switch(f.k){
  case"scy":{const r=f.r*(.75+.25*o),sw=f.sw*M.min(1.15,.5+o),w=r*.6*(1-s*.55),g=f.a+(o-.5)*.4;
   cresc(c,x,y,g,r+3,sw*1.12,w+4,Q[0],sd);cresc(c,x,y,g,r+1,sw,w,Q[1],sd+3);cresc(c,x,y,g,r,sw*.94,w*.8,Q[2],sd+5);cresc(c,x,y,g,r-1,sw*.84,w*.58,Q[3],sd+7);cresc(c,x,y,g,r-1,sw*.7,w*.36,Q[4],sd+9);cresc(c,x,y,g,r-1,sw*.55,w*.16,f.big?Q[6]:Q[5],sd);
   glow(c,x+M.cos(g)*r,y+M.sin(g)*r,r*.6,QG,.35*(1-s));break}
  case"cr2":{const r=f.r*(.6+.5*o);cresc(c,x,y,f.a,r,2.3,r*.5*(1-s),Q[2],sd);cresc(c,x,y,f.a,r-1,2.1,r*.32*(1-s),Q[4],sd+2);cresc(c,x,y,f.a,r-1,1.9,r*.12*(1-s),Q[6],sd);break}
  case"rift":rift(c,x,y,f.a,f.len*(.6+.4*o),s<.2?s/.2:s<.7?1:(1-s)/.3,f.seed,fr);break;
  case"st":{const len=f.len*(1-s*.4),cs=M.cos(f.a),sn=M.sin(f.a),n=10;glow(c,x,y,16,QG,.5*(1-s));for(let j=0;j<n;j++){const u=j/n,w=(1-u)*(3.4-s*2),px=x+cs*len*u,py=y+sn*len*u;dot(c,px,py,M.max(1,R(w)),u<.3?Q[6]:u<.6?Q[5]:u<.85?Q[3]:Q[2])}break}
  case"ring":{const r=f.r*(.3+.9*o),col=f.g?W:Q;arc(c,x,y,r,r*.4,0,TAU,2,col[2]);arc(c,x,y,r,r*.4,0,TAU,1,col[5]);if(r>8)arc(c,x,y,r*.8,r*.32,0,TAU,1,col[3]);break}
  case"fl":f.x+=f.vx*.016;f.y+=f.vy*.016;f.vy-=.3;fly(c,R(f.x+M.sin(t*5+f.seed)*3),R(f.y),f.s,t*14+f.seed,f.c?Q[4]:Q[3],f.c?Q[5]:QM);break;
  case"sp":{const d=f.v*o,px=x+M.cos(f.a)*d,py=y+M.sin(f.a)*d+10*s*s;dot(c,px,py,s<.5?2:1,f.c);break}
  case"em":{const d=f.v*s;dot(c,x+M.cos(f.a)*d,y+M.sin(f.a)*d,s<.5?2:1,f.c);break}
  case"dome":{const r=f.r*(.4+.7*o),col=f.g?WG:QG;c.save();c.globalCompositeOperation="lighter";c.globalAlpha*=.55*(1-s);c.fillStyle="rgba("+col+",.35)";c.beginPath();c.ellipse(x,y,r,r*.5,0,0,TAU);c.fill();c.restore();arc(c,x,y,r,r*.5,0,TAU,2,f.g?W[4]:Q[4]);arc(c,x,y,r,r*.5,0,TAU,1,"#fff");break}
  case"flash":glow(c,x,y,f.r*(.5+o),f.g?"200,255,235":"215,205,255",1-s);break;
  case"shard":{const d=f.v*o,a=f.a,px=x+M.cos(a)*d,py=y+M.sin(a)*d*.7+14*s*s;spike(c,px,py,a,5,1.6,Q[5]);spike(c,px,py,a,3,.8,Q[6]);break}
  case"big":{const rise=-14*o;bigFly(c,x,y+rise,f.sc*(.6+.5*o),M.cos(age*9),s<.15?s/.15:s>.7?(1-s)/.3:1);break}
  case"amp":{c.globalAlpha=s>.85?(1-s)/.15:1;glow(c,x,y-6,22,QG,.35);arc(c,x,y+2,15,6,0,TAU,1,Q[3]);
   for(let j=0;j<4;j++){const a=t*2.2+j*TAU/4;fly(c,R(x+M.cos(a)*14),R(y-6+M.sin(a)*6-4*M.sin(t*3+j)),2,t*12+j,Q[4],Q[5])}
   for(let j=0;j<6;j++){const u=(t*.9+j/6)%1;dot(c,x+(hs(j*7.7)-.5)*18,y-u*24,u>.7?1:2,j%2?Q[5]:QM)}break}
  case"lock":{const r=16-8*M.min(1,age/.6);arc(c,x,y-6,r,r,0,TAU,1,GD);for(let j=0;j<4;j++){const a=j*TAU/4;seg(c,x+M.cos(a)*(r-3),y-6+M.sin(a)*(r-3),x+M.cos(a)*(r+4),y-6+M.sin(a)*(r+4),1,"#38b6ff")}dot(c,x,y-6,2,"#38b6ff");break}
  case"trace":seg(c,x,y,f.x1,f.y1,2,W[4]);seg(c,x,y,f.x1,f.y1,1,"#fff");break;
  case"muz":{const cs=M.cos(f.a),sn=M.sin(f.a);glow(c,x,y,12,WG,1-s);spike(c,x,y,f.a,14*(1-s*.5),3,W[3]);spike(c,x,y,f.a,10*(1-s*.5),1.8,W[5]);spike(c,x,y,f.a,5,1,"#fff");
   arc(c,x+cs*6,y+sn*6,6*o+2,6*o+2,f.a-1.1,f.a+1.1,1,W[4]);break}
  case"hitb":{const r=f.r*(.5+.7*o);glow(c,x,y,r*1.6,WG,.7*(1-s));arc(c,x,y,r,r*.8,0,TAU,2,W[3]);arc(c,x,y,r*.7,r*.56,0,TAU,1,"#fff");
   for(let j=0;j<4;j++){const a=j*TAU/4+o*2;arc(c,x,y,r*1.3,r,a,a+.8,1,W[5])}break}
  case"cmd":{const r=f.r*(.5+.6*o);glow(c,x,y-4,r*1.4,GG,.45*(1-s));star8(c,x,y,r,r*.42,t*1.2,GD);star8(c,x,y,r*.6,r*.25,-t*1.8,W[5]);wind(c,x,y,r*1.1,r*.45,t,3,W[4]);break}
  case"aura":{c.globalAlpha=s>.8?(1-s)/.2:1;glow(c,x,y-6,20,WG,.3);arc(c,x,y+2,13,5,0,TAU,1,W[3]);
   for(let j=0;j<5;j++){const u=(t*1.1+j/5)%1;c.globalAlpha=(s>.8?(1-s)/.2:1)*(1-u);chev(c,R(x+(j-2)*4.5),R(y-4-u*22),j%2?GD:W[5])}break}
  case"sigil":{const k=s<.1?s/.1:s>.85?(1-s)/.15:1,r=f.r;c.globalAlpha=k;glow(c,x,y,r*1.1,WG,.4);gear(c,x,y,r,r*.42,t*.5,GD);gear(c,x,y,r*.72,r*.3,-t*.8,W[4]);
   star8(c,x,y,r*.6,r*.25,t*.9,W[5]);arc(c,x,y,r*1.05,r*.44,0,TAU,1,W[2]);for(let j=0;j<8;j++){const a=t*.5+j*TAU/8;dot(c,x+M.cos(a)*r*.52,y+M.sin(a)*r*.22,2,GD)}break}
  case"banner":{const k=s<.1?s/.1:s>.88?(1-s)/.12:1;c.globalAlpha=k;const h=(60+6*M.sin(t*3))*M.min(1,age/.25);glow(c,x,y-h*.6,34,GG,.3);flag(c,x,y,h,1.5,t);break}
  case"pillar":{const h=90*M.min(1,o*1.6);c.save();c.globalCompositeOperation="lighter";c.globalAlpha*=1-s;for(const[w,col]of[[f.r*1.2,"rgba(30,140,220,.3)"],[f.r*.7,"rgba(110,255,195,.5)"],[f.r*.3,"rgba(255,255,255,.9)"]]){c.fillStyle=col;c.beginPath();c.moveTo(x-w,y);c.lineTo(x-w*.3,y-h);c.lineTo(x+w*.3,y-h);c.lineTo(x+w,y);c.fill()}c.restore();break}
  }}
 c.globalAlpha=1;c.restore()}
/* ======================= pemasangan ke game ======================= */
let done=false;
function install(){const g=window.__hcGame;if(done||!g||!g.heroes||!g.heroes[0]||!g.fx)return;done=true;clearInterval(iv);
 const H=Object.getPrototypeOf(g.heroes[0]).constructor.prototype,F=Object.getPrototypeOf(g.fx),PJ=g.projectiles&&Object.getPrototypeOf(g.projectiles);
 const wrap=(o,n,fn)=>{const old=o&&o[n];if(typeof old==="function")o[n]=function(...a){return fn.call(this,old,a)}};
 const allies=h=>(h.game&&h.game.heroes||[]).filter(a=>a&&!a.dead);
 wrap(F,"draw",function(old,a){const r=old.apply(this,a);this.__nhDrawn=true;draw(a[0],this);return r});
 if(Object.prototype.hasOwnProperty.call(g.fx,"draw"))wrap(g.fx,"draw",function(old,a){this.__nhDrawn=false;const r=old.apply(this,a);if(!this.__nhDrawn)draw(a[0],this);return r});
 wrap(H,"performRanged",function(old,a){const r=old.apply(this,a);if(this.id==="bronya"&&a[0]){const d=a[0].dir;muzzleB(this.game.fx,this.x+M.cos(d)*8,this.y-6+M.sin(d)*8,d)}return r});
 wrap(H,"castSkill",function(old,a){const r=old.apply(this,a);if(r!==false){if(this.id==="seele")butterflies(this.game.fx,this.x,this.y-6,8,34);
  else if(this.id==="bronya")pulseB(this.game.fx,this.x,this.y-2,allies(this))}return r});
 wrap(H,"rushStep",function(old,a){const r=old.apply(this,a);if(this.id==="seele")add(this.game.fx,{k:"st",x:this.x,y:this.y-6,a:this.dashDir+M.PI,len:24,l:.25});return r});
 if(PJ){wrap(PJ,"draw",function(old,a){const Ls=this.list;let has=false;for(let i=0;i<Ls.length;i++)if(Ls[i].owner&&Ls[i].owner.id==="bronya"){has=true;break}if(!has)return old.apply(this,a);
   const keep=[],mine=[];for(const p of Ls)(p.owner&&p.owner.id==="bronya"?mine:keep).push(p);this.list=keep;let r;try{r=old.apply(this,a)}finally{this.list=Ls}drawBullets(a[0],mine,this.game.fx);return r});
  wrap(PJ,"impact",function(old,a){const p=a[0],e=a[1];if(p&&p.owner&&p.owner.id==="bronya")hitB(this.game.fx,p.x,p.y-6,e?12:8);return old.apply(this,a)})}
 const TT=window.__tag;if(TT&&typeof TT.ultimate==="function"){const o=TT.ultimate;TT.ultimate=function(G,h){const r=o.apply(this,arguments);if(r!==false&&h){const fx=G.fx;
   if(h.id==="seele")butterflies(fx,h.x,h.y-8,16,60);else if(h.id==="bronya")muzzleB(fx,h.x,h.y-6,h.aim||0)}return r}}}
const iv=setInterval(install,200);
window.__seeleFx={slash:slashS,skill:skillS,cut,butterflies,ult:ultS,amp,draw};
window.__bronyaFx={lock:(h,e,l)=>add(h,{k:"lock",x:e.x,y:e.y,follow:e,l}),
 shot:(h,x,y,x1,y1)=>{add(h,{k:"trace",x,y,x1,y1,l:.2});hitB(h,x1,y1,12)},
 wave:(h,x,y,r)=>{add(h,{k:"dome",x,y:y+6,r,l:.5,g:1});for(let i=0;i<3;i++)add(h,{k:"ring",x,y:y+6,r:r*(.6+.2*i),l:.45,d:i*.08,g:1})},muzzle:muzzleB,hit:hitB,pulse:pulseB,march:marchB,drawBullets,draw};
})();
