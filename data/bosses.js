/* ===== data/bosses.js — Boss Lv5-10 + difficulty boss =====
   Dipecah dari HollowCrypt_TownHub_Phase53_DeepForest.html. Nomor blok = urutan eksekusi asli. */

/* >>> blok #10 [blok-10] */
HC.add(10,"blok-10",function(){
/* ===== BOSS 5 — VOID REAPER (modul mandiri; hanya dipakai Boss 5) =====
   - Visual: jubah hitam panjang, tudung gelap, sabit besar beraura ungu/hitam, partikel gelap & energi kosmik.
   - Skill VOID DOMAIN: ruang hitam + bintang, 5 detik, sanity -1/-2/-3/-4/-5 per detik (total 15).
   - Game aslinya TIDAK punya sistem sanity, jadi meter sanity minimal dibuat di sini (hanya dipakai Void Domain). */
(function(){
"use strict";
const TAU=Math.PI*2;
const M=window.__voidReaper={sanity:100,max:100,dom:null,g:null,parts:[],regen:0,shown:0};
const DMG=[1,2,3,4,5];

/* ---------- DOM: overlay domain + meter sanity ---------- */
const css=document.createElement("style");
css.textContent=`
#vr-dom{position:absolute;left:0;top:0;width:100%;height:100%;z-index:5;pointer-events:none;opacity:0;transition:opacity .45s ease;
 background:radial-gradient(ellipse at 50% 50%,rgba(8,2,20,.55) 0%,rgba(2,0,8,.8) 70%,rgba(0,0,0,.9) 100%)}
#vr-dom canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated}
#vr-san{position:absolute;left:50%;transform:translateX(-50%);bottom:112px;width:min(40vw,230px);
 pointer-events:none;opacity:0;transition:opacity .4s;font:700 10px/1 monospace;color:#d8b8ff;text-align:center;letter-spacing:1px;z-index:8}
#vr-san.on{opacity:1}
#vr-san .t{display:flex;justify-content:space-between;margin-bottom:3px;text-shadow:0 1px 0 #000}
#vr-san .b{height:7px;background:#120b1e;border:1px solid #5b2a9a;box-shadow:0 0 6px rgba(138,60,255,.5)}
#vr-san .f{height:100%;width:100%;background:linear-gradient(90deg,#5b2a9a,#b46cff);transition:width .12s linear}
#vr-san.hit .b{box-shadow:0 0 10px #b46cff}
#vr-name{position:absolute;left:50%;transform:translateX(-50%);top:36%;z-index:6;pointer-events:none;opacity:0;font:900 22px/1 monospace;
 letter-spacing:6px;color:#d8b8ff;text-shadow:0 0 12px #8a3cff,0 2px 0 #000;transition:opacity .35s;white-space:nowrap}
`;
document.head.appendChild(css);
let ov=null,oc=null,san=null,nm=null,stars=[];
function ensureDom(){
 if(ov&&ov.isConnected)return true;
 const cv=document.getElementById("game");if(!cv||!cv.parentElement)return false;
 const p=cv.parentElement;
 ov=document.createElement("div");ov.id="vr-dom";oc=document.createElement("canvas");ov.appendChild(oc);p.appendChild(ov);
 nm=document.createElement("div");nm.id="vr-name";nm.textContent="V O I D   D O M A I N";p.appendChild(nm);
 const host=document.getElementById("hud")||p;
 san=document.createElement("div");san.id="vr-san";
 san.innerHTML='<div class="t"><span>SANITY</span><span class="n">100</span></div><div class="b"><div class="f"></div></div>';host.appendChild(san);
 stars=[];for(let i=0;i<90;i++)stars.push({x:Math.random(),y:Math.random(),r:Math.random()<.15?2:1,ph:Math.random()*TAU,sp:1+Math.random()*3,c:Math.random()<.3?"#c9a0ff":(Math.random()<.5?"#ffffff":"#8fb4ff")});
 return true}
function drawStars(){
 if(!oc)return;const w=Math.max(2,ov.clientWidth>>1),h=Math.max(2,ov.clientHeight>>1);
 if(oc.width!==w||oc.height!==h){oc.width=w;oc.height=h}
 const c=oc.getContext("2d");c.clearRect(0,0,w,h);const t=performance.now()/1000;
 for(const s of stars){const a=.35+.65*Math.abs(Math.sin(t*s.sp+s.ph));c.globalAlpha=a;c.fillStyle=s.c;
  const x=Math.floor(s.x*w),y=Math.floor(s.y*h);c.fillRect(x,y,s.r,s.r);
  if(s.r>1){c.globalAlpha=a*.5;c.fillRect(x-1,y+0,s.r+2,1);c.fillRect(x,y-1,1,s.r+2)}}
 c.globalAlpha=1}
function updMeter(){
 if(!san)return;const v=Math.max(0,Math.ceil(M.sanity-1e-6));
 san.querySelector(".n").textContent=v;san.querySelector(".f").style.width=(M.sanity/M.max*100)+"%"}

/* ---------- binding ke game ---------- */
function bind(g){
 if(M.g===g)return;M.g=g;M.sanity=M.max;M.dom=null;M.parts.length=0;M.shown=0;
 try{g.events.on("levelStart",()=>{M.sanity=M.max;endDomain();hideMeter()});
     g.events.on("bossDie",()=>{endDomain()});
     g.events.on("state",()=>{if(g.state!=="playing"&&g.state!=="paused")endDomain()});}catch(e){}
}
function hideMeter(){if(san)san.classList.remove("on");M.shown=0}
function endDomain(){M.dom=null;if(ov)ov.style.opacity="0";if(nm)nm.style.opacity="0"}

/* ---------- tick: dipanggil dari It.update() hanya untuk Void Reaper ---------- */
M.tick=function(b,dt){
 const g=b.game;bind(g);if(!ensureDom())return;
 const S=b.vr||(b.vr={clock:0,next:b.cfg.voidR.first,tele:0});
 const alive=b.state!=="dying";
 /* partikel gelap */
 if(alive&&b.state!=="spawn"&&Math.random()<dt*26){M.parts.push({x:b.x+(Math.random()-.5)*20,y:b.y-2-Math.random()*6,vx:(Math.random()-.5)*8,vy:-10-Math.random()*16,l:1.2+Math.random()*.8,t:0,k:Math.random()<.55?0:1})}
 for(let i=M.parts.length-1;i>=0;i--){const p=M.parts[i];p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t>p.l)M.parts.splice(i,1)}
 if(M.parts.length>140)M.parts.splice(0,M.parts.length-140);
 if(!alive){if(M.dom)endDomain();return}
 const D=M.dom;
 if(D){
  /* domain aktif: sanity turun bertahap (detik ke-n → n/detik), total tepat 15 */
  D.t+=dt;const el=Math.min(D.t,b.cfg.voidR.dur);
  let want=0;for(let s=0;s<DMG.length;s++){const part=Math.max(0,Math.min(1,el-s));want+=DMG[s]*part}
  const d=want-D.drained;if(d>0){D.drained=want;M.sanity=Math.max(0,M.sanity-d);san.classList.add("hit")}
  updMeter();
  if(D.t>=b.cfg.voidR.dur){
   const rest=15-D.drained;if(rest>0){M.sanity=Math.max(0,M.sanity-rest)}
   updMeter();endDomain();san.classList.remove("hit");S.next=S.clock+b.cfg.voidR.cd;
   try{g.fx.ring(b.x,b.y,"#8a3cff",50,.6);g.notify("Void Domain berakhir.")}catch(e){}
  }
  return}
 if(b.state==="spawn"||b.state==="phaseshift")return;
 S.clock+=dt;
 if(S.tele>0){
  S.tele-=dt;
  if(S.tele<=0){S.tele=0;M.dom={t:0,drained:0};ov.style.opacity=".92";nm.style.opacity="1";setTimeout(()=>{if(nm)nm.style.opacity="0"},1400);
   try{g.camera.shake&&g.camera.shake(3,.4);g.fx.ring(b.x,b.y,"#c58cff",60,.6);g.notify("VOID DOMAIN!")}catch(e){}
   M.shown=1;san.classList.add("on")}
  return}
 if(S.clock>=S.next){S.tele=b.cfg.voidR.tele;
  try{g.fx.ring(b.x,b.y,"#8a3cff",40,.6);g.fx.damageNumber(b.x,b.y-60,"VOID DOMAIN","#c58cff",!0)}catch(e){}}
 /* regen sanity pelan di luar domain (hanya meter milik Void Reaper) */
 if(M.sanity<M.max){M.regen+=dt;if(M.regen>=3){M.regen=0;M.sanity=Math.min(M.max,M.sanity+1);updMeter()}}
};
/* animasi bintang overlay */
(function loop(){requestAnimationFrame(loop);try{if(M.dom&&ov)drawStars()}catch(e){}})();

/* ---------- visual ---------- */
M.ground=function(c,b){
 const x=Math.round(b.x),y=Math.round(b.y),t=b.game.time;
 c.save();
 c.fillStyle="rgba(10,0,24,.55)";c.beginPath();c.ellipse(x,y+1,20,7,0,0,TAU);c.fill();
 c.strokeStyle="rgba(138,60,255,.45)";c.lineWidth=1;
 for(let i=0;i<2;i++){c.beginPath();c.ellipse(x,y+1,22+i*5+Math.sin(t*3+i)*1.5,(22+i*5)*.36,0,t*.5*(i?-1:1),t*.5*(i?-1:1)+TAU*.7);c.stroke()}
 const S=b.vr;
 if(S&&S.tele>0){const e=1-S.tele/b.cfg.voidR.tele;c.strokeStyle=`rgba(197,140,255,${.9-e*.5})`;c.lineWidth=2;
  c.beginPath();c.ellipse(x,y+1,16+e*90,(16+e*90)*.5,0,0,TAU);c.stroke();
  c.fillStyle=`rgba(0,0,0,${.25+e*.3})`;c.beginPath();c.ellipse(x,y+1,16+e*90,(16+e*90)*.5,0,0,TAU);c.fill()}
 if(M.dom){c.strokeStyle="rgba(180,108,255,.55)";c.lineWidth=1;
  for(let i=0;i<3;i++){const r=30+i*14;c.beginPath();c.ellipse(x,y+1,r,r*.4,0,t*(i%2?-1:1),t*(i%2?-1:1)+TAU*.6);c.stroke()}}
 c.restore()};
M.body=function(c,b,alpha){
 const t=b.game.time,dir=b.faceRight?1:-1,x=Math.round(b.x),y=Math.round(b.y);
 const sway=Math.sin(t*2.2)*1.2,bob=Math.round(Math.sin(t*2.6)*1);
 c.save();c.globalAlpha=alpha;
 /* aura ungu di belakang */
 const g=c.createRadialGradient(x,y-28,4,x,y-28,40);
 g.addColorStop(0,"rgba(138,60,255,.30)");g.addColorStop(.6,"rgba(70,20,130,.14)");g.addColorStop(1,"rgba(0,0,0,0)");
 c.fillStyle=g;c.fillRect(x-44,y-72,88,88);
 /* energi kosmik mengorbit */
 for(let i=0;i<7;i++){const a=t*1.1+i*TAU/7,r=26+Math.sin(t*2+i)*4;
  const px=Math.round(x+Math.cos(a)*r),py=Math.round(y-28+Math.sin(a)*r*.7);
  c.fillStyle=i%2?"#d8b8ff":"#8a3cff";c.globalAlpha=alpha*(.5+.5*Math.sin(t*4+i));c.fillRect(px,py,2,2)}
 c.globalAlpha=alpha;
 /* jubah panjang */
 c.fillStyle="#05020a";c.beginPath();
 c.moveTo(x-8,y-37+bob);c.lineTo(x+8,y-37+bob);c.quadraticCurveTo(x+17,y-20,x+22+sway,y+1);
 for(let i=0;i<7;i++){const hx=x+22+sway-i*44/6;c.lineTo(hx,y+1+(i%2?3:-1)+Math.sin(t*3+i)*.8)}
 c.quadraticCurveTo(x-17,y-20,x-8,y-37+bob);c.closePath();c.fill();
 c.strokeStyle="#1d0b36";c.lineWidth=1;
 for(const k of[-8,-3,3,8]){c.beginPath();c.moveTo(x+k*.4,y-30+bob);c.lineTo(x+k*1.6+sway,y);c.stroke()}
 c.strokeStyle="rgba(138,60,255,.5)";c.beginPath();c.moveTo(x-17+sway,y+1);c.lineTo(x+17+sway,y+1);c.stroke();
 /* bahu */
 c.fillStyle="#0a0414";c.beginPath();c.ellipse(x,y-36+bob,11,4.5,0,0,TAU);c.fill();
 /* tudung menutupi wajah */
 c.fillStyle="#0b0516";c.beginPath();c.moveTo(x-10,y-34+bob);c.quadraticCurveTo(x-11,y-52+bob,x-dir*3,y-61+bob);
 c.quadraticCurveTo(x+11,y-52+bob,x+10,y-34+bob);c.closePath();c.fill();
 c.strokeStyle="#2a1250";c.beginPath();c.moveTo(x-10,y-34+bob);c.quadraticCurveTo(x-11,y-52+bob,x-dir*3,y-61+bob);c.quadraticCurveTo(x+11,y-52+bob,x+10,y-34+bob);c.stroke();
 c.fillStyle="#000";c.beginPath();c.ellipse(x+dir*1.5,y-45+bob,5.5,8,0,0,TAU);c.fill();
 const fl=.55+.45*Math.sin(t*7);c.fillStyle=`rgba(190,120,255,${fl*.85})`;
 c.fillRect(x+dir*1.5-3,y-47+bob,2,1);c.fillRect(x+dir*1.5+1,y-47+bob,2,1);
 /* sabit besar */
 const hx=x+dir*15,hy=y-22+bob,tx=hx-dir*3,ty=y-70+bob;
 c.strokeStyle="rgba(138,60,255,.28)";c.lineWidth=5;c.beginPath();c.moveTo(hx,y+2);c.lineTo(tx,ty);c.stroke();
 c.strokeStyle="#1b1026";c.lineWidth=2;c.beginPath();c.moveTo(hx,y+2);c.lineTo(tx,ty);c.stroke();
 c.strokeStyle="#6b34b8";c.lineWidth=1;c.beginPath();c.moveTo(hx+dir*.5,y+2);c.lineTo(tx+dir*.5,ty);c.stroke();
 const blade=()=>{c.beginPath();c.moveTo(tx,ty-2);c.quadraticCurveTo(tx+dir*20,ty-8,tx+dir*30,ty+16);c.quadraticCurveTo(tx+dir*16,ty+2,tx,ty+6);c.closePath()};
 c.fillStyle="rgba(138,60,255,.28)";c.save();c.translate(0,0);blade();c.lineWidth=5;c.strokeStyle="rgba(138,60,255,.30)";c.stroke();c.restore();
 c.fillStyle="#0a0414";blade();c.fill();c.strokeStyle="#b46cff";c.lineWidth=1;c.stroke();
 const gl=c.createRadialGradient(tx+dir*16,ty+4,1,tx+dir*16,ty+4,22);gl.addColorStop(0,`rgba(180,108,255,${.35+.15*Math.sin(t*5)})`);gl.addColorStop(1,"rgba(0,0,0,0)");
 c.fillStyle=gl;c.fillRect(tx+dir*16-22,ty+4-22,44,44);
 /* tangan */
 c.fillStyle="#0a0414";c.fillRect(hx-2,hy-2,4,4);
 /* partikel gelap */
 c.globalAlpha=alpha;
 for(const p of M.parts){const f=1-p.t/p.l;c.globalAlpha=alpha*f*.9;c.fillStyle=p.k?"#8a3cff":"#0a0414";const s=p.k?1:2;c.fillRect(Math.round(p.x),Math.round(p.y),s,s)}
 c.restore()};
})();
});

/* >>> blok #21 [blok-21] */
HC.add(21,"blok-21",function(){
/* ===== BOSS DIFFICULTY SYSTEM (modul mandiri) =====
   4 tingkat: Easy / Medium / Hard / Nightmare. Medium = nilai asli game (tidak ada yang berubah).
   Hook ke game (patch kecil, tanpa refactor):
     - Lt.scale (waves.scale)   -> window.__difficulty.apply(base): HP musuh+boss, damage musuh+boss, jumlah musuh per wave
     - (x.cdMul||1) di musuh/boss/boss-card -> dikali window.__dAs (kecepatan serangan: cooldown & jeda antar serangan)
     - Domain Sanity (Boss Lv5) membaca window.__difficulty.cfg.ds (jeda cast & radius)
   Pilihan disimpan di localStorage (hc_diff_v1) dan dipilih di layar "Pilih Mode". */
(()=>{
const KEY="hc_diff_v1";
const LIST={
 easy:{id:"easy",name:"Easy",short:"EZ",color:"#7dffa8",hp:.7,dmg:.7,as:.8,cnt:.8,ds:{first:20,cd:40,R:105}},
 medium:{id:"medium",name:"Medium",short:"MD",color:"#f2c14e",hp:1,dmg:1,as:1,cnt:1,ds:{first:12,cd:30,R:120}},
 hard:{id:"hard",name:"Hard",short:"HD",color:"#ff9a3c",hp:1.4,dmg:1.3,as:1.2,cnt:1.2,ds:{first:10,cd:24,R:135}},
 nightmare:{id:"nightmare",name:"Nightmare",short:"NM",color:"#ff4a6a",hp:2,dmg:1.7,as:1.45,cnt:1.45,ds:{first:7,cd:16,R:150}},
 /* bm = pengali STAT DASAR BOSS (HP, ATK, DEF) terhadap nilai asli level; diterapkan sekali di spawnBoss. Musuh biasa = setara Nightmare. */
 extreme:{id:"extreme",name:"Extreme",short:"EX",color:"#ff2d2d",hp:2,dmg:1.7,as:1.45,cnt:1.45,bm:2,ds:{first:7,cd:16,R:150}},
 impossible:{id:"impossible",name:"Impossible",short:"IM",color:"#c24dff",hp:2,dmg:1.7,as:1.45,cnt:1.45,bm:2.5,ds:{first:7,cd:16,R:150}}
};
const ORDER=["easy","medium","hard","nightmare","extreme","impossible"],cache=new WeakMap();
const D=window.__difficulty={id:"medium",list:LIST,order:ORDER,
 get cfg(){return LIST[this.id]||LIST.medium},
 get aspd(){return this.cfg.as},
 /* dipanggil dari Lt.scale: kembalikan salinan skala level yang sudah dikali tingkat kesulitan */
 apply(base){const c=this.cfg;if(!base||(c.hp===1&&c.dmg===1&&c.cnt===1))return base;
  let e=cache.get(base);
  if(!e||e.id!==c.id){e={id:c.id,o:{...base,hp:base.hp*c.hp,atk:base.atk*c.dmg,cnt:base.cnt*c.cnt,boss:Math.round(base.boss*(c.bm?c.bm:c.hp))}};if(c.bm){e.o.batk=base.atk*c.bm;e.o.bm=c.bm}cache.set(base,e)}
  return e.o},
 set(id){if(!LIST[id])return;this.id=id;window.__dAs=LIST[id].as;this.paint();
  try{localStorage.setItem(KEY,JSON.stringify({id}))}catch(e){}},
 paint(){const c=this.cfg,wp=document.querySelector(".wave-panel");
  if(wp){wp.setAttribute("data-diff",c.name.toUpperCase());wp.setAttribute("data-short",c.short);wp.style.setProperty("--dfc",c.color)}}};
try{const o=JSON.parse(localStorage.getItem(KEY)||"null");if(o&&LIST[o.id])D.id=o.id}catch(e){}
window.__dAs=D.cfg.as;

const $=id=>document.getElementById(id);
const row=$("df-row"),hint=$("df-hint");
const fx=v=>"×"+(+v.toFixed(2));
function sync(){
 const c=D.cfg;
 row.querySelectorAll(".df-chip").forEach(b=>b.setAttribute("aria-checked",String(b.dataset.id===D.id)));
 hint.innerHTML="<b style=\"color:"+c.color+"\">"+c.name+"</b> — HP "+fx(c.hp)+" · Damage "+fx(c.dmg)+" · Kec. serangan "+fx(c.as)+" · Jumlah musuh "+fx(c.cnt)+(c.bm?" · Stat boss (HP/ATK/DEF) "+fx(c.bm):"")+(c.id==="medium"?" (standar game)":"")+".";
 D.paint()}
for(const id of ORDER){
 const c=LIST[id],b=document.createElement("button");
 b.className="btn df-chip";b.setAttribute("role","radio");b.dataset.id=id;b.dataset.sfx="ui_click";
 b.textContent=c.name;b.style.setProperty("--dfc",c.color);
 b.onclick=()=>{D.set(id);sync()};
 row.appendChild(b)}
sync();
})();
});

/* >>> blok #22 [blok-22] */
HC.add(22,"blok-22",function(){
/* ===== BOSS LEVEL 5 — DOMAIN SANITY (modul mandiri; hanya dipakai Void Reaper) =====
   Boss membuka domain berbentuk lingkaran (pusat = posisi boss saat cast). Domain bertahan 60 detik.
   Tiap hero punya penghitung waktu sendiri di dalam domain: detik ke-n di dalam domain = n damage
   (1,2,3,...,60 -> total 1+2+...+60 = 1830 bila bertahan penuh). Damage dikenakan kumulatif per detik penuh
   di dalam domain; di luar domain penghitung berhenti (CFG.resetOnExit=true bila ingin reset saat keluar).
   Damage = damage murni (tidak dikurangi DEF/perisai, tidak dikali tingkat kesulitan); jeda cast & radius domain
   mengikuti window.__difficulty.cfg.ds. Void Domain (skill lama Void Reaper) tidak diubah.
   Hook: It.update -> __domainSanity.tick(boss,dt), It.drawGround -> __domainSanity.ground(ctx,boss). */
(function(){
"use strict";
const TAU=Math.PI*2;
const CFG={dur:60,tele:1.6,maxTick:60,resetOnExit:false};
const M=window.__domainSanity={D:null,g:null,CFG};
let hud=null,vig=null,nm=null,tEl=null,fEl=null,rEl=null,ttl=null,nmTimer=0;const cc={};

function ensureDom(){
 if(hud&&hud.isConnected)return true;
 const host=document.getElementById("hud");if(!host)return false;
 hud=document.createElement("div");hud.id="ds-hud";
 hud.innerHTML='<div class="ds-t"><span class="ds-ttl">DOMAIN SANITY</span><span class="ds-time">1:00</span></div><div class="ds-b"><div class="ds-f"></div></div><div class="ds-rows"></div>';
 host.appendChild(hud);
 ttl=hud.querySelector(".ds-ttl");tEl=hud.querySelector(".ds-time");fEl=hud.querySelector(".ds-f");rEl=hud.querySelector(".ds-rows");
 vig=document.createElement("div");vig.id="ds-vig";document.body.appendChild(vig);
 nm=document.createElement("div");nm.id="ds-name";nm.textContent="DOMAIN SANITY";document.body.appendChild(nm);
 return true}
function setTxt(k,el,v){if(cc[k]!==v){cc[k]=v;el.textContent=v}}
const fmt=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};

function end(msg){
 const D=M.D;M.D=null;
 if(hud){hud.classList.remove("on","low");rEl.replaceChildren()}
 if(vig)vig.style.opacity="0";
 if(nm)nm.style.opacity="0";
 for(const k in cc)delete cc[k];
 if(D&&msg&&M.g){try{M.g.notify(msg)}catch(e){}}}
function bind(g){
 if(M.g===g)return;M.g=g;M.D=null;
 try{g.events.on("levelStart",()=>end());g.events.on("bossDie",()=>end());
     g.events.on("state",()=>{if(g.state!=="playing"&&g.state!=="paused")end()})}catch(e){}}

/* damage murni per detik (tanpa knockback/invuln); heroDown dipancarkan seperti kematian biasa */
function drain(g,h,n){
 if(h.dead)return false;
 h.hp=Math.max(0,h.hp-n);h.flash=Math.max(h.flash,.7);g.stats.damageTaken+=n;
 g.fx.damageNumber(h.x+(Math.random()*6-3),h.y-18,"-"+n,"#d58bff",n>=10);
 g.fx.ring(h.x,h.y,"#b46cff",14,.3);
 try{g.events.emit("heroHurt",{hero:h,dmg:n})}catch(e){}
 if(h.hp<=0&&!h.dead){h.dead=true;g.events.emit("heroDown",h);g.stats.ko++;g.notify(h.name+" jatuh!")}
 return true}

function dcfg(){return(window.__difficulty&&window.__difficulty.cfg.ds)||{first:12,cd:30,R:120}}

function open(b,S){
 const g=b.game,rows=[];
 const D=M.D={b,x:S.x,y:S.y,R:S.R,t:0,dur:CFG.dur,hs:new Map()};
 for(const h of g.heroes){
  const el=document.createElement("div");el.className="ds-r";
  el.innerHTML="<span></span><span></span><span></span>";rows.push(el);
  D.hs.set(h,{t:0,n:0,tot:0,in:false,el,a:el.children[0],b:el.children[1],c:el.children[2]});
  el.children[0].textContent=h.name}
 rEl.replaceChildren(...rows);
 ttl.textContent="DOMAIN SANITY";
 hud.classList.add("on");
 nm.style.opacity="1";clearTimeout(nmTimer);nmTimer=setTimeout(()=>{if(nm)nm.style.opacity="0"},1500);
 try{g.camera.shake(3,.4);g.fx.ring(D.x,D.y,"#c58cff",D.R*.6,.6);g.notify("DOMAIN SANITY! Keluar dari lingkaran!")}catch(e){}}

function paint(b){
 const D=M.D,S=b.ds,g=b.game;if(!hud)return;
 if(!D){ /* fase telegraph */
  if(S&&S.tele>0){hud.classList.add("on");hud.classList.remove("low");setTxt("ttl",ttl,"DOMAIN SANITY");setTxt("t",tEl,"BERSIAP");fEl.style.width="100%";
   if(cc.rows!=="tele"){cc.rows="tele";rEl.replaceChildren()}}
  return}
 const rem=D.dur-D.t;
 setTxt("ttl",ttl,"DOMAIN SANITY");setTxt("t",tEl,fmt(rem));
 const w=(Math.max(0,rem)/D.dur*100).toFixed(1)+"%";if(cc.w!==w){cc.w=w;fEl.style.width=w}
 hud.classList.toggle("low",rem<=10);
 for(const[h,st]of D.hs){
  const ko=!!h.dead;
  st.el.classList.toggle("in",!ko&&st.in);st.el.classList.toggle("ko",ko);
  setTxt("a"+h.id,st.a,h.name);
  setTxt("b"+h.id,st.b,ko?"KO":st.in?(st.t|0)+"s · -"+Math.min(CFG.maxTick,st.n+1)+"/dtk":"aman · "+(st.t|0)+"s");
  setTxt("c"+h.id,st.c,"Σ"+st.tot)}
 const ps=g.player&&D.hs.get(g.player);
 const v=ps&&ps.in&&!g.player.dead?Math.min(.95,.22+ps.n/16):0;
 const vs=v.toFixed(2);if(cc.v!==vs){cc.v=vs;vig.style.opacity=vs}}

M.tick=function(b,dt){
 const g=b.game;bind(g);if(!ensureDom())return;
 const dc=dcfg(),S=b.ds||(b.ds={clock:0,next:dc.first,tele:0,x:0,y:0,R:dc.R});
 if(b.state==="dying"){if(M.D)end();return}
 if(b.state==="spawn")return;
 const D=M.D;
 if(D){
  D.t+=dt;
  for(const[h,st]of D.hs){
   if(h.dead){st.in=false;continue}
   st.in=Math.hypot(h.x-D.x,h.y-D.y)<=D.R;
   if(st.in){
    st.t+=dt;
    while(st.n<CFG.maxTick&&st.n<Math.floor(st.t+1e-6)){
     if(g.chain.run>0||h.dead)break; /* hero kebal selama Chain Attack: tick ditunda */
     st.n++;if(drain(g,h,st.n))st.tot+=st.n;if(h.dead)break}}
   else if(CFG.resetOnExit){st.t=0;st.n=0}}
  if(D.t>=D.dur){end("Domain Sanity berakhir.");S.next=S.clock+dc.cd;try{g.fx.ring(b.x,b.y,"#8a3cff",50,.6)}catch(e){}return}
  paint(b);return}
 if(S.tele>0){
  S.tele-=dt;paint(b);
  if(S.tele<=0){S.tele=0;open(b,S);paint(b)}
  return}
 if(b.state==="phaseshift")return;
 S.clock+=dt;
 if(S.clock>=S.next){
  const vr=window.__voidReaper;
  if(vr&&(vr.dom||(b.vr&&b.vr.tele>0))){S.next=S.clock+1;return} /* jangan bertumpuk dengan Void Domain */
  S.tele=CFG.tele;S.x=b.x;S.y=b.y;S.R=dc.R;
  try{g.events.emit("bossWindup",{pattern:"domain"});g.fx.damageNumber(b.x,b.y-60,"DOMAIN SANITY","#d58bff",!0);g.fx.ring(b.x,b.y,"#8a3cff",40,.6)}catch(e){}
  paint(b)}};

/* visual dunia: telegraph, lingkaran domain, cincin timer, cincin hero di dalam domain */
M.ground=function(c,b){
 const S=b.ds,D=M.D;if(!S)return;
 const t=b.game.time;
 if(!D){
  if(S.tele<=0)return;
  const e=1-S.tele/CFG.tele,R=S.R*(.2+.8*e);
  c.save();
  c.fillStyle="rgba(80,10,140,"+(.08+.2*e).toFixed(3)+")";c.beginPath();c.arc(Math.round(S.x),Math.round(S.y),R,0,TAU);c.fill();
  c.setLineDash([3,3]);c.strokeStyle="rgba(212,150,255,"+(.5+.4*Math.sin(t*24)*.5).toFixed(3)+")";c.lineWidth=1;
  c.beginPath();c.arc(Math.round(S.x),Math.round(S.y),S.R,0,TAU);c.stroke();c.setLineDash([]);
  c.strokeStyle="rgba(255,90,140,"+(.9-e*.4).toFixed(3)+")";c.lineWidth=2;
  c.beginPath();c.arc(Math.round(S.x),Math.round(S.y),R,0,TAU);c.stroke();
  c.restore();return}
 const x=Math.round(D.x),y=Math.round(D.y),rem=Math.max(0,1-D.t/D.dur),pl=.5+.5*Math.sin(t*3);
 c.save();
 c.fillStyle="rgba(40,0,80,"+(.22+.08*pl).toFixed(3)+")";c.beginPath();c.arc(x,y,D.R,0,TAU);c.fill();
 c.strokeStyle="rgba(190,120,255,.55)";c.lineWidth=1;
 for(let i=0;i<2;i++){c.setLineDash(i?[2,5]:[6,4]);c.lineDashOffset=(t*(i?-12:9))%100;c.beginPath();c.arc(x,y,D.R*(.55+i*.25),0,TAU);c.stroke()}
 c.setLineDash([]);
 c.strokeStyle="rgba(190,110,255,"+(.5+.3*pl).toFixed(3)+")";c.lineWidth=2;c.beginPath();c.arc(x,y,D.R,0,TAU);c.stroke();
 /* cincin timer: habis searah jarum jam seiring sisa 60 detik */
 c.strokeStyle=rem>.17?"#ffd27a":"#ff4a6a";c.lineWidth=3;c.beginPath();c.arc(x,y,D.R+3,-Math.PI/2,-Math.PI/2+TAU*rem);c.stroke();
 for(const[h,st]of D.hs){
  if(h.dead||!st.in)continue;
  const k=Math.min(1,st.n/20);
  c.strokeStyle="rgba(255,"+Math.round(160-120*k)+","+Math.round(230-130*k)+",.95)";c.lineWidth=1;
  c.beginPath();c.ellipse(Math.round(h.x),Math.round(h.y)+1,8+k*3+Math.sin(t*10)*.8,3.5+k*1.2,0,0,TAU);c.stroke()}
 c.restore()};

/* pengaman: akhiri domain bila boss hilang (restart/new run) atau game keluar dari playing/paused */
(function w(){requestAnimationFrame(w);const D=M.D,g=M.g;
 if(!D||!g)return;
 if(g.boss!==D.b||D.b.state==="dying"||(g.state!=="playing"&&g.state!=="paused"))end()})();
})();
});

/* >>> blok #23 [blok-23] */
HC.add(23,"blok-23",function(){
/* ===== BOSS LEVEL 6 — THE CLOWN (modul mandiri; hanya dipakai Boss Lv6) =====
   Mekanik otomatis (dipilih boss lewat choosePattern, memakai windup/telegraph bawaan):
     1) Explosive Balloon : balon bom dilempar ke hero -> mendarat -> sumbu -> meledak (damage area, konfeti)
     2) Pie Throw         : kue dilempar ke pemain (1/3/5 kue per fase) -> damage kecil + SLOW sementara
     3) Killer Balloons   : balon hidup bergigi, mengejar & menggigit (musuh biasa: bisa diserang hero)
     4) Music Box (OP)    : kotak musik diputar lalu terbuka -> 10 balon hidup muncul sekaligus
   Hook ke game: It.update (tick), choosePattern (choose), buildTelegraphs (build), fire (fire),
   get telegraphs (tele, agar AI hero menghindari zona bom), drawGround (ground), draw (body), render (draw).
   Tidak mengubah boss/level lain. */
(()=>{
const TAU=6.2832,COLS=["#ff4a5e","#ffd23f","#4aa8ff","#ff7ad9","#7dff9a"];
const CFG={
 ebal:{cd:[14,12,10],n:[1,2,3],R:[24,26,28],fly:.75,fuse:.55,mult:1.1},
 pie:{cd:[11,9,8],n:[1,3,5],spread:.27,speed:115,range:170,mult:.45,slowF:.55,slowT:3},
 killer:{cd:[30,25,20],n:[3,4,5]},
 music:{first:20,cd:[45,38,32],n:10},
 bal:{cap:16,cfg:{id:"killerBalloon",name:"Killer Balloon",sprite:"skeleton1",hp:28,atk:11,def:0,speed:42,r:5,stagger:.2,superArmor:!1,
  attack:{kind:"circle",range:15,reach:9,radius:12,windup:.4,recover:.5,cooldown:1.2}}}};
let S=null;
const rnd=(a,b)=>a+Math.random()*(b-a),alive=g=>g.heroes.filter(h=>!h.dead),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),
 walk=(g,x,y,r)=>window.__towerDeps.walkable(g.map,x,y,r),ev=(g,p)=>g.events.emit("bossAttack",{pattern:p}),
 ph=b=>Math.min(2,b.phase),
 dmg=(b,h,m)=>Math.max(1,Math.round(b.atk*m*(100/(100+(h.def||0)*4))*(.92+Math.random()*.16)));

/* ---------- slow (multiplikatif, pola sama dengan jebakan Poison) ---------- */
function slow(h,f,dur){const o=h.__pie;if(o){o.t=Math.max(o.t,dur);return}h.__pie={t:dur,f};h.speed*=f}
function unslow(h){const o=h.__pie;if(o){h.speed/=o.f;h.__pie=null}}
function release(){if(S&&S.g)for(const h of S.g.heroes)unslow(h);S=null}
function st(b){if(!S||S.b!==b){release();S={b,g:b.game,t:0,cd:{ebal:3,pie:1.5,killer:9,music:CFG.music.first},bombs:[],pies:[],box:null}}return S}
function hook(g){if(g.__clownEv)return;g.__clownEv=1;
 g.events.on("bossPhase",()=>{if(S){S.bombs.length=0;S.pies.length=0}});
 g.events.on("bossDie",release);g.events.on("levelStart",release)}

/* ---------- tick: cooldown, bom, kue, slow, kotak musik ---------- */
function tick(b,dt){
 if(b.state==="dying")return;
 const g=b.game;hook(g);const s=st(b);
 if(b.state!=="spawn"&&b.state!=="phaseshift"){const k=(b.cdMul||1)*(window.__dAs||1);for(const n in s.cd)s.cd[n]=Math.max(0,s.cd[n]-dt*k)}
 s.t+=dt;
 for(let i=s.bombs.length-1;i>=0;i--){const m=s.bombs[i];m.t+=dt;if(m.t>=m.fly+m.fuse){boom(g,b,m);s.bombs.splice(i,1)}}
 for(let i=s.pies.length-1;i>=0;i--){const p=s.pies[i],v=CFG.pie.speed*dt;
  p.x+=Math.cos(p.a)*v;p.y+=Math.sin(p.a)*v;p.left-=v;p.t+=dt;let end=p.left<=0||g.map.isSolidAtPixel(p.x,p.y);
  if(!end)for(const h of g.heroes){if(h.dead||Math.hypot(p.x-h.x,p.y-(h.y-5))>h.r+4)continue;
   if(h.takeDamage(dmg(b,h,CFG.pie.mult),p.ox,p.oy)){slow(h,CFG.pie.slowF,CFG.pie.slowT);
    g.fx.damageNumber(h.x,h.y-26,"SLOW!","#ffe9a8",!0);end=!0;break}}
  if(end){g.fx.burst(p.x,p.y-4,"#fff3d6",6);g.fx.ring(p.x,p.y,"#fff3d6",12,.25);s.pies.splice(i,1)}}
 for(const h of g.heroes){const o=h.__pie;if(o){o.t-=dt;if(o.t<=0||h.dead)unslow(h)}}
 const x=s.box;
 if(x){x.t+=dt;
  if(x.open){x.ot+=dt;if(x.ot>1.6)s.box=null}
  else if(!(b.pattern==="music"&&b.state==="windup"))s.box=null;
  else if(x.t>=x.nt){x.nt+=.8;ev(g,"summon")}}
}

/* ---------- pemilihan pola otomatis ---------- */
function choose(b){
 const s=st(b),q=ph(b),last=b.lastPattern,g=b.game;
 const live=g.enemies.filter(e=>e.isBalloon&&e.state!=="dying").length,ok=n=>s.cd[n]<=0&&n!==last;
 if(ok("music")&&live<=4){s.cd.music=CFG.music.cd[q];return"music"}
 const c=[];
 if(ok("ebal"))c.push("ebal","ebal","ebal");
 if(ok("pie"))c.push("pie","pie","pie");
 if(ok("killer")&&live<CFG.bal.cap-4)c.push("killer","killer");
 if(!c.length)return null;
 const n=c[Math.floor(Math.random()*c.length)];s.cd[n]=CFG[n].cd[q];return n}

/* ---------- telegraph saat windup ---------- */
function build(b,p,e){
 const s=st(b),g=b.game,q=ph(b);
 if(p==="ebal"){const hs=alive(g).sort((a,c)=>dist(a,b)-dist(c,b)),o=[];if(!hs.length)return o;
  for(let i=0;i<CFG.ebal.n[q];i++){const h=hs[i%hs.length],j=i>=hs.length?20:0;o.push({kind:"circle",x:h.x+rnd(-j,j),y:h.y+rnd(-j,j),r:CFG.ebal.R[q]})}return o}
 if(p==="pie"){const t=g.player&&!g.player.dead?g.player:e,o=[];if(!t)return o;
  const a=Math.atan2(t.y-b.y,t.x-b.x),n=CFG.pie.n[q];
  for(let i=0;i<n;i++)o.push({kind:"line",x:b.x,y:b.y-8,angle:a+(i-(n-1)/2)*CFG.pie.spread,length:CFG.pie.range,width:7});return o}
 if(p==="killer")return[];
 if(p==="music"){s.box={x:b.x+(b.faceRight?18:-18),y:b.y+2,t:0,nt:.3,open:!1,ot:0};return[]}
 return null}

/* ---------- eksekusi serangan ---------- */
function fire(b,tg){
 const p=b.pattern;if(p!=="ebal"&&p!=="pie"&&p!=="killer"&&p!=="music")return!1;
 const g=b.game,s=st(b),q=ph(b);
 if(p==="ebal"){ev(g,"bolt");const hs=alive(g).sort((a,c)=>dist(a,b)-dist(c,b));
  b.teles.forEach((z,i)=>{const h=hs[i%hs.length]||z;let tx=h.x+(h.vx||0)*.3,ty=h.y+(h.vy||0)*.3;if(!walk(g,tx,ty,3)){tx=h.x;ty=h.y}
   s.bombs.push({sx:b.x,sy:b.y-24,tx,ty,t:0,fly:CFG.ebal.fly,fuse:CFG.ebal.fuse,R:z.r,col:COLS[i%COLS.length]})});
  g.fx.ring(b.x,b.y-20,"#ff4a5e",16,.3);b.teles=[];b.tele=null;b.finish(1)}
 else if(p==="pie"){ev(g,"bolt");
  for(const z of b.teles)s.pies.push({x:b.x,y:b.y-8,ox:b.x,oy:b.y,a:z.angle,left:CFG.pie.range+10,t:0});
  g.fx.burst(b.x,b.y-18,"#fff3d6",5);b.teles=[];b.tele=null;b.finish(.9)}
 else if(p==="killer"){ev(g,"summon");balloons(g,CFG.killer.n[q],b.x,b.y,16,30);
  g.fx.ring(b.x,b.y,"#ff7ad9",34,.5);b.teles=[];b.tele=null;b.finish(.9)}
 else{const x=s.box,cx=x?x.x:b.x,cy=x?x.y:b.y;
  if(x){x.open=!0;x.ot=0}
  ev(g,"summon");ev(g,"slam");balloons(g,CFG.music.n,cx,cy,14,30);
  g.camera.shake(3,.4);g.fx.ring(cx,cy,"#ff7ad9",44,.6);g.fx.ring(cx,cy,"#ffd23f",26,.4);
  for(const c of COLS)g.fx.burst(cx,cy-8,c,5);
  g.notify("KOTAK MUSIK TERBUKA!");b.teles=[];b.tele=null;b.finish(1.6)}
 return!0}

function boom(g,b,m){
 for(const h of g.heroes)if(!h.dead&&Math.hypot(h.x-m.tx,h.y-m.ty)<=m.R+h.r)h.takeDamage(dmg(b,h,CFG.ebal.mult),m.tx,m.ty);
 g.fx.ring(m.tx,m.ty,"#ff4a5e",m.R+6,.4);g.fx.ring(m.tx,m.ty,"#ffd23f",m.R*.6,.3);
 for(const c of COLS)g.fx.burst(m.tx,m.ty-6,c,5);
 g.camera.shake(3,.25);ev(g,"slam")}

/* telegraph persisten bom -> AI hero ikut menghindar */
function tele(b,a){const s=S&&S.b===b?S:null;if(!s||!s.bombs.length)return a;
 return a.concat(s.bombs.map(m=>({kind:"circle",x:m.tx,y:m.ty,r:m.R})))}

/* ---------- Killer Balloon (musuh biasa, subclass lewat override instance) ---------- */
function balloons(g,n,cx,cy,r0,r1){
 let live=g.enemies.filter(e=>e.isBalloon&&e.state!=="dying").length;
 for(let i=0;i<n&&live<CFG.bal.cap;i++){
  let x=cx,y=cy+10;
  for(let k=0;k<16;k++){const a=(i/n)*TAU+rnd(-.35,.35)+k*.4,r=rnd(r0,r1),px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r;if(walk(g,px,py,6)){x=px;y=py;break}}
  const e=g.spawnEnemy(CFG.bal.cfg,x,y);
  e.isBalloon=e.isClone=!0;e.col=COLS[i%COLS.length];e.ph=rnd(0,6);e.attackCd=.5;e.stateT=e.spawnT=.5;e.speed*=rnd(.9,1.15);
  e.update=bUpd;e.draw=bDraw;
  const od=e.die;e.die=function(q){if(this.state==="dying")return;od.call(this,q);this.remove=!0;
   this.game.fx.burst(this.x,this.y-8,this.col,6);this.game.fx.ring(this.x,this.y-6,this.col,10,.25)};
  g.fx.ring(x,y,e.col,12,.4);live++}}
function bUpd(t){
 const g=this.game,a=this.cfg.attack;
 window.__towerDeps.tick(this,t);this.flash=Math.max(0,this.flash-t*6);this.lastHitTimer=Math.max(0,this.lastHitTimer-t);this.stepKnockback(t);
 if(this.state==="dying")return;
 this.attackCd=Math.max(0,this.attackCd-t);this.chomp=Math.max(0,(this.chomp||0)-t);
 const h=g.nearestHero(this.x,this.y);if(h&&Math.abs(h.x-this.x)>2)this.faceRight=h.x>this.x;
 if(this.state==="spawn"||this.state==="hurt"||this.state==="recover"){this.stateT-=t;if(this.stateT<=0)this.state="chase";return}
 if(this.state==="windup"){this.stateT-=t;if(this.stateT<=0)bite(this);return}
 if(this.state==="chase"&&h){
  const dx=h.x-this.x,dy=h.y-this.y,d=Math.hypot(dx,dy);
  if(d>8)window.__nav.move(this,t,dx,dy,d,h);
  if(d<=a.range&&this.attackCd<=0){const an=Math.atan2(dy,dx);
   this.state="windup";this.stateT=a.windup;this.tele={kind:"circle",angle:an,x:this.x+Math.cos(an)*a.reach,y:this.y+Math.sin(an)*a.reach,r:a.radius}}}}
function bite(e){
 const g=e.game,z=e.tele,a=e.cfg.attack;
 for(const h of g.heroes)if(!h.dead&&Math.hypot(h.x-z.x,h.y-z.y)<=z.r+h.r)e.damageHero(h,1);
 g.fx.slash(z.x,z.y-4,z.angle,8,2.2,"#ffffff",2);g.fx.burst(z.x,z.y-4,"#ffffff",3);
 e.chomp=.25;e.tele=null;e.state="recover";e.stateT=a.recover;e.attackCd=a.cooldown}

/* ---------- gambar ---------- */
function puff(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function balloon(c,x,y,rx,ry,col,k){
 c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();
 c.beginPath();c.moveTo(x,y+ry-1);c.lineTo(x-2,y+ry+2);c.lineTo(x+2,y+ry+2);c.fill();
 c.fillStyle="rgba(255,255,255,.45)";c.fillRect(Math.round(x-rx*.55),Math.round(y-ry*.6),2,2);
 if(k>0){c.fillStyle="rgba(255,255,255,"+Math.min(1,k).toFixed(2)+")";c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill()}}
function bomb(c,x,y,rx,ry,col,k,t){
 balloon(c,x,y,rx,ry,col,k);c.fillStyle="#2a2a2a";c.fillRect(x,Math.round(y-ry-3),1,3);
 if(Math.floor(t*14)%2){c.fillStyle="#ffe08a";c.fillRect(x-1,Math.round(y-ry-5),3,2)}}
function pieSpr(c,x,y,sp){
 x=Math.round(x);y=Math.round(y);c.fillStyle="#b98a4e";c.beginPath();c.ellipse(x,y,5,2.5,0,0,TAU);c.fill();
 c.fillStyle="#fff6dc";c.beginPath();c.ellipse(x,y-1.5,4,2.5,0,0,TAU);c.fill();
 c.fillStyle="#ff3b5c";c.fillRect(x-(Math.sin(sp)>0?1:0),y-4,2,2)}
function face(c,x,y,m,lk){
 c.fillStyle="#fff";c.fillRect(x-4,y-4,3,3);c.fillRect(x+1,y-4,3,3);
 c.fillStyle="#1a0a14";c.fillRect(x-3+lk,y-3,1,2);c.fillRect(x+2+lk,y-3,1,2);
 c.fillRect(x-4,y-6,1,1);c.fillRect(x-3,y-5,2,1);c.fillRect(x+3,y-6,1,1);c.fillRect(x+1,y-5,2,1);
 c.fillRect(x-4,y,8,m);c.fillStyle="#fff";
 for(let i=0;i<4;i++){c.fillRect(x-4+i*2,y,1,2);c.fillRect(x-3+i*2,y+m-2,1,2)}}
function bDraw(c){
 const t=this.game.time,x=Math.round(this.x),y=Math.round(this.y-9+Math.sin(t*5+this.ph)*1.5);
 const al=this.state==="spawn"?.25+.75*(1-this.stateT/this.spawnT):1,h=this.game.nearestHero(this.x,this.y);
 c.save();c.globalAlpha=Math.max(0,al);
 c.fillStyle="#e8dcc8";c.fillRect(x,y+8,1,3);c.fillRect(x+(Math.sin(t*6+this.ph)>0?1:-1),y+11,1,3);
 balloon(c,x,y,6,7,this.col,this.flash*.7);
 face(c,x,y,this.state==="windup"||this.chomp>0?5:3,h?(h.x>this.x?1:-1):0);
 c.restore();
 if(this.state!=="spawn"&&this.hp<this.maxHp&&this.lastHitTimer>0){
  c.fillStyle="#120b1e";c.fillRect(x-7,y-13,14,3);c.fillStyle="#d4453b";c.fillRect(x-6,y-12,Math.round(12*this.hpRatio),1)}}

/* kostum badut di atas sprite boss + properti saat windup */
function body(c,b,a){
 const f=b.faceRight?1:-1,x=Math.round(b.x),y=Math.round(b.y),t=b.game.time,cx=x+2*f;
 c.save();c.globalAlpha=a;
 if(b.state==="windup"){
  const p=Math.max(0,Math.min(1,1-b.stateT/b.windTotal)),n=b.pattern;
  if(n==="ebal")bomb(c,x+f*15,Math.round(y-28-p*6),Math.round(2+p*4),Math.round(2.5+p*4.5),COLS[0],0,t);
  else if(n==="pie")pieSpr(c,x+f*(12+p*4),y-26,t*8);
  else if(n==="killer")for(let i=0;i<3;i++)balloon(c,x+(i-1)*13,Math.round(y-30-p*8-(i%2)*6),Math.round(2+p*3.5),Math.round(2.5+p*4),COLS[i+1],0)}
 c.restore()}

/* zona bom (di bawah sprite) */
function ground(c,b){
 const s=S;if(!s||s.b!==b)return;
 for(const m of s.bombs){const p=Math.min(1,m.t/(m.fly+m.fuse));
  c.save();c.lineWidth=1;c.strokeStyle="rgba(255,70,60,"+(.55+.25*Math.sin(s.t*20)).toFixed(2)+")";c.fillStyle="rgba(255,60,50,"+(.1+.3*p).toFixed(2)+")";
  c.beginPath();c.arc(Math.round(m.tx),Math.round(m.ty),m.R,0,TAU);c.stroke();
  c.beginPath();c.arc(Math.round(m.tx),Math.round(m.ty),m.R*p,0,TAU);c.fill();c.restore()}}

function boxDraw(c,o,t){
 const x=Math.round(o.x),y=Math.round(o.y),op=o.open?Math.min(1,o.ot/.25):0;
 if(!o.open){const k=(o.t*1.5)%1;c.strokeStyle="rgba(255,122,217,"+(.7*(1-k)).toFixed(2)+")";c.lineWidth=1;c.beginPath();c.arc(x,y-4,10+k*22,0,TAU);c.stroke()}
 c.fillStyle="rgba(8,4,16,.45)";c.beginPath();c.ellipse(x,y+1,8,2.5,0,0,TAU);c.fill();
 c.fillStyle="#7a4a2b";c.fillRect(x-6,y-8,12,8);c.fillStyle="#f2c14e";c.fillRect(x-6,y-8,12,1);c.fillRect(x-6,y-1,12,1);c.fillRect(x-1,y-6,2,3);
 c.save();c.translate(x-6,y-8);c.rotate(-op*1.9+(o.open?0:Math.sin(t*50)*Math.min(1,o.t/1.5)*.05));
 c.fillStyle="#9a5f36";c.fillRect(0,-3,12,3);c.fillStyle="#f2c14e";c.fillRect(0,-3,12,1);c.restore();
 const a=o.t*9;c.strokeStyle="#d9cfe8";c.beginPath();c.moveTo(x+6,y-4);c.lineTo(x+6+Math.cos(a)*3,y-4+Math.sin(a)*3);c.stroke();
 c.font="bold 8px ui-monospace,Menlo,Consolas,monospace";c.textAlign="center";c.textBaseline="middle";
 for(let i=0;i<4;i++){const k=(o.t*.9+i*.25)%1;c.globalAlpha=1-k;c.fillStyle=COLS[i%COLS.length];c.fillText(i%2?"\u266B":"\u266A",x+Math.sin(k*6+i*2)*8,y-10-k*22)}
 c.globalAlpha=1;
 if(o.open&&o.ot<.25){c.fillStyle="rgba(255,255,255,"+(1-o.ot/.25).toFixed(2)+")";c.beginPath();c.arc(x,y-6,16,0,TAU);c.fill()}}

/* efek di atas entitas: bom, kue, kotak musik, hero terkena kue */
function draw(c,g){
 const s=S;if(!s)return;if(g.boss!==s.b){release();return}
 const t=g.time;
 if(s.box)boxDraw(c,s.box,t);
 for(const m of s.bombs){const T=m.fly+m.fuse;let x,y,k=0,sc=1;
  if(m.t<m.fly){const u=m.t/m.fly;x=m.sx+(m.tx-m.sx)*u;y=m.sy+(m.ty-6-m.sy)*u-Math.sin(u*Math.PI)*26;
   c.fillStyle="rgba(8,4,16,.35)";c.beginPath();c.ellipse(Math.round(x),Math.round(m.sy+24+(m.ty-m.sy-24)*u),4,1.5,0,0,TAU);c.fill()}
  else{const f=T-m.t;x=m.tx;y=m.ty-7+Math.sin(t*10);sc=1+(1-f/m.fuse)*.4;k=f<.3&&Math.floor(m.t*18)%2?.85:0;
   c.fillStyle="rgba(8,4,16,.4)";c.beginPath();c.ellipse(Math.round(m.tx),Math.round(m.ty),5,2,0,0,TAU);c.fill()}
  bomb(c,Math.round(x),Math.round(y),5.5*sc,6.5*sc,m.col,k,t)}
 for(const p of s.pies){c.fillStyle="rgba(8,4,16,.35)";c.beginPath();c.ellipse(Math.round(p.x),Math.round(p.y+2),4,1.5,0,0,TAU);c.fill();pieSpr(c,p.x,p.y-6,p.t*18)}
 for(const h of g.heroes){const o=h.__pie;if(h.dead||!o)continue;
  const x=Math.round(h.x),y=Math.round(h.y),al=Math.min(1,o.t/.6);c.save();c.globalAlpha=al;
  c.strokeStyle="rgba(255,236,170,.85)";c.lineWidth=1;c.beginPath();c.ellipse(x,y+1,8+Math.sin(t*8),3.5,0,0,TAU);c.stroke();
  c.fillStyle="#fff6dc";c.beginPath();c.ellipse(x,y-13,4,3,0,0,TAU);c.fill();c.fillRect(x-3,y-12,1,3);c.fillRect(x+2,y-12,1,2);
  c.fillStyle="#ffd23f";for(let i=0;i<3;i++){const a=t*4+i*2.1;c.fillRect(Math.round(x+Math.cos(a)*7),Math.round(y-17+Math.sin(a)*2),1,1)}
  c.restore()}}

window.__clown={tick,choose,build,fire,tele,ground,body,draw,CFG,get state(){return S}};
})();
});

/* >>> blok #24 [boss-visuals] */
HC.add(24,"boss-visuals",function(){
/* ===== BOSS VISUAL REDESIGN: THE CLOWN (Lv6) & THE MIRROR SKULL (Lv4) =====
   Kosmetik saja. Tubuh boss digambar prosedural pixel-art (fillRect) ke buffer kecil, diberi outline gelap
   (supaya jelas di arena gelap), lalu ditempel di posisi/arah/alpha/flash yang sama dengan sprite lama.
   HP, damage, AI, pola serangan, telegraph, hitbox, dan animasi state (anim) TIDAK disentuh. */
(()=>{"use strict";
const OX=64,OY=104,W=128,H=120,R=Math.round,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const mk=()=>{const c=document.createElement("canvas");c.width=W;c.height=H;return c};
const A=mk(),O=mk(),g=A.getContext("2d"),go=O.getContext("2d");
g.imageSmoothingEnabled=go.imageSmoothingEnabled=false;

/* ---------- helper gambar pixel ---------- */
const rc=(x,y,w,h,c)=>{w=R(w);h=R(h);if(w<=0||h<=0)return;g.fillStyle=c;g.fillRect(OX+R(x),OY+R(y),w,h)};
const half=(rx,ry,d)=>{const k=Math.sqrt(Math.max(0,1-d*d/((ry+.6)*(ry+.6))));return R(rx*k+.2)};
const el=(cx,cy,rx,ry,c)=>{cx=R(cx);cy=R(cy);rx=R(rx);ry=R(ry);g.fillStyle=c;for(let d=-ry;d<=ry;d++){const h=half(rx,ry,d);g.fillRect(OX+cx-h,OY+cy+d,h*2+1,1)}};
const elp=(cx,cy,rx,ry,fn)=>{cx=R(cx);cy=R(cy);for(let d=-ry;d<=ry;d++){const h=half(rx,ry,d),y=cy+d;let x=-h;while(x<=h){const c=fn(cx+x,y);let x2=x;while(x2<h&&fn(cx+x2+1,y)===c)x2++;g.fillStyle=c;g.fillRect(OX+cx+x,OY+y,x2-x+1,1);x=x2+1}}};
const spike=(x,by,h,w,c)=>{for(let i=0;i<h;i++){const hw=R((w/2)*(1-i/h)+.3);rc(x-hw,by-i,hw*2+1,1,c)}};
const ln=(x1,y1,x2,y2,th,cf)=>{const n=Math.max(1,R(Math.max(Math.abs(x2-x1),Math.abs(y2-y1))));for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n,y=y1+(y2-y1)*i/n;rc(x-th/2,y-th/2,th,th,typeof cf==="function"?cf(i,n):cf)}};
const poly=(pts,ox,oy,c)=>{for(let i=1;i<pts.length;i++)ln(ox+pts[i-1][0],oy+pts[i-1][1],ox+pts[i][0],oy+pts[i][1],1,c)};

/* ================= THE CLOWN (badut seram) ================= */
function clown(P){
 const t=P.t,p=P.p,w=P.st==="windup",pat=P.pat,dead=P.dead,dk=cl(P.dt/.7,0,1);
 const sink=dead?R(dk*13):0,bob=R(Math.sin(t*(P.mv?9:2.6))*(P.mv?1.3:1))+sink,lean=P.charge?3:dead?-R(dk*3):0,step=P.mv?R(Math.sin(t*10)*2):0;
 const PU="#7b2fd1",PD="#4a1a8a",YL="#ffcf33",YD="#c98f1a",RD="#e22d4a",WH="#f4f1ea",GR="#39d94a",GD="#1b8f33",DK="#14040a",BL="#a3081f";
 const glove=(x,y,up)=>{el(x,y,3,3,WH);for(const k of[-2,0,2]){rc(x+k,up?y-6:y+3,1,3,WH);rc(x+k,up?y-7:y+6,1,1,DK)}};
 const sleeve=(x1,y1,x2,y2)=>ln(x1,y1,x2,y2,4,i=>((i>>1)&1)?RD:WH);
 /* lengan belakang */
 const bx=-17+lean+(P.charge?7:0),by=-17+bob-(w?R(p*10):0);
 sleeve(-12+lean,-33+bob,bx,by);glove(bx,by+1,w);
 /* kaki + sepatu raksasa */
 for(let y=-15;y<=-3;y+=2){const a=(y>>1)&1;rc(-9,y+sink,7,2,a?PU:PD);rc(3,y+sink,7,2,a?YL:YD)}
 for(const[sx,so]of[[-7,step],[8,-step]]){
  el(sx+so,-2+sink,7,3,RD);rc(sx+so-6,0+sink,14,1,"#2a0a14");rc(sx+so-3,-4+sink,5,1,"#ff7a8a");rc(sx+so+1,-3+sink,2,2,YL);rc(sx+so-4,-2+sink,2,2,YL)}
 /* badan: harlequin berlubang & bernoda */
 const ty=-24+bob;
 elp(lean,ty,13,11,(x,y)=>(((x+20)>>2)+((y+60)>>2))&1?PU:YL);
 rc(-6+lean,ty+1,2,6,BL);rc(-5+lean,ty+7,1,3,BL);rc(6+lean,ty-7,3,2,BL);rc(8+lean,ty-5,1,5,BL);
 rc(-10+lean,ty-3,4,3,"#6f6f80");rc(-10+lean,ty-4,4,1,DK);rc(-10+lean,ty,4,1,DK);rc(4+lean,ty+6,5,1,DK);
 [RD,"#3aa8ff",RD].forEach((c,i)=>{el(2+lean,ty-6+i*6,2,2,c);rc(1+lean,ty-7+i*6,1,1,"#fff")});
 /* lengan depan */
 let fx=14+lean,fy=-23+bob;
 if(w){if(pat==="pie"){fx=12+p*4;fy=-23}else if(pat==="ebal"){fx=14;fy=-24-p*6}else{fx=13;fy=-26-p*8}}
 else if(P.charge){fx=-9;fy=-21+bob}
 sleeve(12+lean,-33+bob,fx,fy);glove(fx,fy+1,w);
 /* kerah ruffle sobek */
 for(let i=-5;i<=5;i++)el(lean+i*2.6,-35+bob,2,2,i&1?WH:"#dcd6c8");
 rc(lean-12,-33+bob,25,1,"#8d8678");rc(lean-3,-33+bob,1,3,"#b3081f");rc(lean+6,-34+bob,1,2,"#b3081f");
 /* kepala */
 const hx=1+lean+R(Math.sin(t*1.3)),hy=-46+bob-(w?R(p*2):0),hs=R(Math.sin(t*3));
 el(hx-10,hy-1,4,6,GR);el(hx+10,hy-1,4,6,GR);el(hx-11,hy+4,2,3,GD);el(hx+11,hy+4,2,3,GD);
 spike(hx-8+hs,hy-5,7,5,GR);spike(hx+8-hs,hy-5,7,5,GR);spike(hx-12,hy-4,5,4,GD);spike(hx+12,hy-4,5,4,GD);
 el(hx,hy,9,9,"#c9c3b6");el(hx-1,hy-1,8,8,WH);
 /* topi kerucut miring */
 for(let i=0;i<11;i++){const h=R(6*(1-i/11)+.4);rc(hx-2+R(i*.35)-h,hy-8-i,h*2+1,1,((i>>1)&1)?RD:WH)}
 rc(hx-9,hy-8,14,1,PU);el(hx+2,hy-19,2,2,YL);
 /* mata: berlian biru + rongga hitam + pupil merah menyala */
 const hot=w||P.charge;
 for(const s of[-1,1]){
  const ex=hx+s*4,ey=hy-2;
  for(let d=-5;d<=5;d++){const h=R(3*(1-Math.abs(d)/5.6));rc(ex-h,ey+d,h*2+1,1,"#2a8bff")}
  el(ex,ey,2,3,"#0a0008");
  if(dead){for(const[a,b]of[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]])rc(ex+a,ey+b,1,1,"#ff3b3b")}
  else rc(ex,ey-1,hot?2:1,2,hot?"#ffee66":"#ff3b3b");
  rc(ex+s*3,ey+5,1,6,"#140a14");rc(ex+s*3,ey+11,1,1,"#140a14");
  for(let k=0;k<6;k++)rc(hx+s*(7-k),hy-8+R(k*.6),1,1,"#a8071f")}
 /* hidung merah */
 el(hx+1,hy+1,3,3,"#ff1f3a");rc(hx,hy,1,1,"#ffb0b8");
 /* senyum lebar menyeramkan */
 const mo=dead?1:(w?.4+.6*p:.3+.15*Math.sin(t*2)),jaw=R(mo*2),y0=hy+4;
 el(hx,y0+2+jaw,8,3+jaw,"#d8102c");el(hx,y0+2+jaw,7,2+jaw,"#12030a");
 for(let i=-5;i<=5;i+=2){rc(hx+i,y0,1,(i&2)?3:2,"#f0e8b8");rc(hx+i,y0+4+2*jaw-((i&2)?3:2)+1,1,(i&2)?3:2,"#f0e8b8")}
 rc(hx-9,y0,1,3,"#d8102c");rc(hx-10,y0-1,1,2,"#d8102c");rc(hx+9,y0,1,3,"#d8102c");rc(hx+10,y0-1,1,2,"#d8102c");
 rc(hx-9,y0-3,1,2,"#7a0010");rc(hx+9,y0-3,1,2,"#7a0010");
 return[{x:hx,y:hy-2,r:28,rgb:"255,40,80",a:.12+.05*Math.sin(t*3)+(hot?.12:0)},{x:hx-4,y:hy-2,r:7,rgb:"255,60,60",a:.28},{x:hx+4,y:hy-2,r:7,rgb:"255,60,60",a:.28}]}

/* ================= THE MIRROR SKULL (tengkorak + cermin besar) ================= */
function skull(P){
 const t=P.t,p=P.p,w=P.st==="windup",dead=P.dead,dk=cl(P.dt/.7,0,1);
 const sink=dead?R(dk*12):0,hb=-4+R(Math.sin(t*(P.mv?5:2.2))*2)+sink,lean=P.charge?3:0;
 const m=P.mir,pre=m&&m.next-m.clock<.8&&m.next-m.clock>0?1-(m.next-m.clock)/.8:0,fl=Math.max(w?p:0,pre);
 const cx=-6+lean,hx=-7+lean,hy=-48+hb;
 const BN="#e8e2d0",BD="#b9b19b",VI="#c58cff",SL="#d4c6ff",SM="#8f7bc2",SD="#241636";
 /* jubah compang-camping melayang */
 for(let y=-36;y<=-10;y++){const hw=R(7+((y+36)/32)*8),yy=y+hb;rc(cx-hw,yy,hw*2+1,1,"#1a1030");rc(cx-hw,yy,2,1,"#2d1c52");rc(cx+hw-1,yy,2,1,"#0d0618")}
 for(let x=cx-13;x<=cx+13;x+=3){const len=4+(((x*13)&3)*2),sw=R(Math.sin(t*3+x));rc(x+sw,-9+hb,3,len,((x>>1)&1)?"#1a1030":"#120a24")}
 g.globalAlpha=.55;
 for(let i=0;i<6;i++){const k=(t*.7+i*.17)%1;g.globalAlpha=.7*(1-k);rc(cx-12+i*5+R(Math.sin(t*2+i)*2),-6+hb-R(k*18),1,2,i&1?VI:"#7a4bd0")}
 g.globalAlpha=1;
 const rn=Math.sin(t*4)>0?VI:"#7a4bd0";
 for(let i=0;i<4;i++)rc(cx,-31+hb+i*5,1,2,rn);
 rc(cx-9,-19+hb,19,2,BD);rc(cx-9,-19+hb,19,1,BN);el(cx,-17+hb,2,2,BN);
 el(cx-10,-35+hb,5,3,SD);spike(cx-11,-37+hb,5,4,SM);rc(cx-14,-36+hb,2,1,SM);
 el(cx+9,-35+hb,5,3,SD);spike(cx+10,-37+hb,5,4,SM);
 /* tudung + tengkorak */
 el(hx,hy+1,10,11,"#0f0620");el(hx,hy,9,10,"#1d1038");
 el(hx,hy,7,7,BD);el(hx-1,hy-1,6,6,BN);
 const jw=dead?4:w?R(p*3):0;
 if(jw>0)rc(hx-4,hy+6,9,jw,"#0a0408");
 rc(hx-4,hy+6+jw,9,4,"#d8d2c0");
 for(let i=-3;i<=4;i+=2)rc(hx+i,hy+6+jw,1,4,"#2a2430");
 rc(hx-6,hy+3,1,3,BD);rc(hx+6,hy+3,1,3,BD);
 el(hx-3,hy-1,3,3,"#07020c");el(hx+3,hy-1,3,3,"#07020c");
 const pc=dead?"#4b3a6a":fl>.3?"#ffffff":VI;
 rc(hx-3,hy-2,2,3,pc);rc(hx+2,hy-2,2,3,pc);
 if(!dead){const f=R(Math.sin(t*8));rc(hx-3,hy-5-f,1,2,VI);rc(hx+3,hy-5+f,1,2,VI)}
 rc(hx,hy+3,1,2,"#07020c");rc(hx-1,hy+4,3,1,"#07020c");
 rc(hx+2,hy-6,1,3,"#3a3340");rc(hx+3,hy-4,1,2,"#3a3340");
 rc(hx-7,hy-7,15,1,"#2d1c52");
 for(let i=-2;i<=2;i++)spike(hx+i*3,hy-7,6-Math.abs(i),3,SL);
 /* lengan jubah ke cermin */
 ln(cx+6,-32+hb,-3,-20+hb,4,i=>i%3?SD:"#3a2670");
 /* ===== CERMIN BESAR (elemen utama) ===== */
 const MX=10+(P.charge?2:0),MY=-30+hb-(w?R(p*5):0),RX=12,RY=20;
 spike(MX,MY-RY-2,9,5,SL);spike(MX-8,MY-RY+4,6,3,SL);spike(MX+8,MY-RY+4,6,3,SL);
 for(let i=0;i<8;i++){const hw=R(2.4*(1-i/8)+.3);rc(MX-hw,MY+RY+2+i,hw*2+1,1,SL)}
 rc(MX-RX-4,MY,3,1,SL);rc(MX+RX+2,MY,3,1,SL);
 el(MX,MY,RX+2,RY+2,SD);el(MX,MY,RX+1,RY+1,SL);el(MX,MY,RX,RY,SM);el(MX,MY,RX-1,RY-1,"#1d1230");
 const GL=dead?["#1a0f3a","#241250","#301868","#381c78","#401f80","#4a2a88"]:["#2a1060","#3d1a8a","#5223b0","#6a2fd0","#8442e8","#a35cff"];
 elp(MX,MY,RX-2,RY-2,(x,y)=>GL[cl(Math.floor((y-MY+18)/6),0,5)]);
 if(fl>0){g.globalAlpha=.45*fl;el(MX,MY,RX-2,RY-2,"#e8dcff");g.globalAlpha=1}
 /* pantulan tengkorak hantu (mata merah = kebalikan) */
 g.globalAlpha=.55;el(MX+R(Math.sin(t*.8)),MY-3,5,6,"#e3c4ff");g.globalAlpha=.95;
 rc(MX-2,MY-5,2,2,"#0e1a44");rc(MX+1,MY-5,2,2,"#0e1a44");rc(MX-2,MY-5,1,1,"#e07cff");rc(MX+2,MY-5,1,1,"#e07cff");
 rc(MX,MY-2,1,2,"#0e1a44");rc(MX-2,MY+1,5,2,"#0e1a44");rc(MX-1,MY+1,1,2,"#e3c4ff");rc(MX+1,MY+1,1,2,"#e3c4ff");g.globalAlpha=1;
 /* pantulan ungu: kabut + percik naik di dalam kaca */
 if(!dead){for(let i=0;i<7;i++){const k=(t*.5+i*.143)%1,px=MX+R(Math.sin(i*2.3+t)*(RX-5)),py=MY+RY-4-R(k*(RY*2-8));g.globalAlpha=.8*Math.sin(k*3.14);rc(px,py,1,1,i&1?"#f0dcff":"#c58cff")}g.globalAlpha=.22+.12*Math.sin(t*2.5);el(MX,MY+RY-6,RX-4,5,"#d9a8ff");g.globalAlpha=1}
 /* kilau menyapu kaca */
 const bandX=((t*14)%70)-35;
 for(let yy=-RY+3;yy<=RY-3;yy+=1){const hh=R((RX-3)*Math.sqrt(Math.max(0,1-(yy*yy)/(RY*RY)))),bx=R(bandX-yy*.6);
  if(Math.abs(bx)<=hh-1){g.globalAlpha=.55;rc(MX+bx,MY+yy,2,1,"#ffffff");g.globalAlpha=.25;rc(MX+bx+2,MY+yy,2,1,"#ffffff");g.globalAlpha=1}}
 /* retakan */
 const cr=[[-7,12],[-4,8],[-5,4],[-1,0],[-2,-5],[3,-9],[2,-13]];
 poly(cr,MX,MY,"#05020c");poly(cr,MX+1,MY,"#cdbfff");poly([[-4,8],[1,9],[2,13]],MX,MY,"#05020c");
 if(dead){poly([[8,-10],[4,-4],[6,2],[2,7],[5,12]],MX,MY,"#05020c");poly([[-8,-6],[-3,-3],[0,0]],MX,MY,"#05020c")}
 for(let i=0;i<14;i++){const a=i/14*6.283+.2,rx=MX+R(Math.cos(a)*(RX+1)),ry=MY+R(Math.sin(a)*(RY+1));rc(rx,ry,1,1,(Math.floor(t*3)+i)%3?"#7a4bd0":"#f0dcff")}
 rc(MX-1,MY-RY-1,3,3,"#ff4aa8");rc(MX,MY-RY-1,1,1,"#fff");rc(MX-1,MY+RY-1,3,3,"#ff4aa8");
 rc(MX+RX-1,MY-1,3,3,"#b46cff");rc(MX-RX-1,MY-1,3,3,"#b46cff");
 /* pecahan cermin mengorbit */
 if(!dead)for(let i=0;i<4;i++){const a=t*1.1+i*1.571,sx=MX+R(Math.cos(a)*(RX+8)),sy=MY+R(Math.sin(a)*(RY+4));rc(sx,sy-2,1,5,SL);rc(sx-1,sy-1,3,3,SL);rc(sx,sy,1,1,"#fff")}
 /* tangan tulang menggenggam bingkai */
 const hY=-19+hb;
 el(-3,hY,2,2,BN);rc(-1,hY-2,3,1,BN);rc(-1,hY,3,1,BN);rc(-1,hY+2,3,1,BN);rc(-5,hY-3,1,3,BN);
 return[{x:MX,y:MY,r:34,rgb:"170,90,255",a:.3+.1*Math.sin(t*2)+.35*fl},{x:hx-3,y:hy-1,r:9,rgb:"190,120,255",a:.32},{x:hx+3,y:hy-1,r:9,rgb:"190,120,255",a:.32}]}

const VIS={bossLv6:clown,bossLv4:skull};

/* ---------- baca keadaan boss (read-only) ---------- */
function pose(b){
 const st=b.state;
 return{t:b.game.time,st,pat:b.pattern,mv:!!(b.anim&&b.anim.name==="move"),
  p:st==="windup"&&b.windTotal>0?cl(1-b.stateT/b.windTotal,0,1):0,
  dead:st==="dying",dt:b.deathT||0,charge:st==="charge",mir:b.mir||null}}

/* ---------- render: buffer -> outline -> flash ---------- */
function render(b,fl){
 const f=VIS[b.cfg&&b.cfg.id];if(!f)return null;
 g.globalAlpha=1;g.clearRect(0,0,W,H);
 const glows=f(pose(b));g.globalAlpha=1;
 go.globalCompositeOperation="source-over";go.clearRect(0,0,W,H);
 for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])go.drawImage(A,dx,dy);
 go.globalCompositeOperation="source-in";go.fillStyle="#0b0512";go.fillRect(0,0,W,H);
 go.globalCompositeOperation="source-over";go.drawImage(A,0,0);
 if(fl>.02){go.globalCompositeOperation="source-atop";go.fillStyle="rgba(255,255,255,"+Math.min(1,fl)+")";go.fillRect(0,0,W,H);go.globalCompositeOperation="source-over"}
 return glows}

/* dipanggil dari It.draw menggantikan anim.draw; true = sudah digambar */
function draw(c,b,alpha,sx){
 if(!VIS[b.cfg&&b.cfg.id])return false;
 const fl=b.immune&&b.state==="phaseshift"?.35+.25*Math.sin(b.game.time*20):b.flash;
 const gl=render(b,fl);if(!gl)return false;
 c.save();c.globalAlpha=Math.max(0,alpha);c.translate(R(b.x+sx),R(b.y));if(!b.faceRight)c.scale(-1,1);
 c.globalCompositeOperation="lighter";
 for(const o of gl){const gr=c.createRadialGradient(o.x,o.y,1,o.x,o.y,o.r);gr.addColorStop(0,"rgba("+o.rgb+","+o.a+")");gr.addColorStop(1,"rgba("+o.rgb+",0)");c.fillStyle=gr;c.fillRect(o.x-o.r,o.y-o.r,o.r*2,o.r*2)}
 c.globalCompositeOperation="source-over";
 c.drawImage(O,-OX,-OY);c.restore();return true}

/* pratinjau 32x32 untuk daftar pilih boss (Random Mode) */
function preview(c,id,frame){
 if(!VIS[id])return false;
 const b={cfg:{id},game:{time:1+frame*.45},state:"idle",anim:{name:"idle"},flash:0,windTotal:1,stateT:1,faceRight:true};
 if(!render(b,0))return false;
 c.imageSmoothingEnabled=true;c.drawImage(O,OX-40,OY-76,80,80,0,0,32,32);c.imageSmoothingEnabled=false;return true}

window.__bossVis={draw,preview,VIS,render};
})();
});

/* >>> blok #25 [boss-dio] */
HC.add(25,"boss-dio",function(){
/* ===== BOSS LEVEL 7 — DIO BRANDO (modul mandiri; hanya dipakai bossLv7) =====
   PHASE 1 — DIO (vampir berjaket kuning, aura ungu)
     · MUDA      : pukulan cepat beruntun (7 pukulan, telegraph garis di depan Dio)
     · ENERGY    : dua rentetan proyektil energi ungu (kipas 3 lalu 5 peluru)
     · REGEN     : Dio memulihkan HP tiap 0.5 dtk bila 2.5 dtk tidak terkena damage (hanya Phase 1)
   PHASE 2 — THE WORLD (aktif saat HP <= 50%; transisi 2 dtk bawaan startPhaseShift)
     · STAND SLAM: kepalan emas Stand menghantam lingkaran di bawah hero (telegraph lingkaran)
     · TIME STOP : waktu berhenti ~3 dtk. Hero, musuh lain, dan semua proyektil membeku (memakai game.hitStop).
                   Dio berpindah ke tiap hero dan MEMASANG serangan (belati melayang + titik hantam Stand).
                   Waktu berjalan lagi -> jeda 0.65 dtk (garis/lingkaran berkedip, AI menghindar) -> SEMUA serangan
                   dieksekusi sekaligus. Tidak ada regenerasi di phase ini.
   Hook (patch kecil di kelas boss): tick, choose, build, fire, tele, ground, sprite (menggantikan sprite), body,
   Game.render (draw: desaturasi + serangan terpasang; post: distorsi waktu), Game.update (menggerakkan urutan time stop).
   Tidak mengubah boss/level lain. Mengikuti window.__dAs (kecepatan serangan kesulitan). */
(()=>{
"use strict";
const TAU=6.2832,R=Math.round,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const CFG={
 regen:{pct:.007,idle:2.5,every:.5},
 muda:{n:7,gap:.085,range:44,arc:1.2,mult:.3,lunge:4,track:.05,recover:.95},
 energy:{small:3,big:5,spread:.26,speed:105,range:190,mult:.75,volleys:2},
 wslam:{R:24,mult:1.35,recover:1},
 stop:{first:5,cd:15,place:.33,resume:.65,dur:2.2,knife:3,knifeMult:.4,strikeR:24,strikeMult:1.5,speed:270,range:170,cap:.34,recover:1.8}};
let S=null,ov=null,oc=null,vig=null,nm=null,stEl=null,nmT=0,rings=[],lastPaint=0;
const rnd=(a,b)=>a+Math.random()*(b-a),alive=g=>g.heroes.filter(h=>!h.dead),
 walk=(g,x,y,r)=>window.__towerDeps.walkable(g.map,x,y,r),ev=(g,p)=>g.events.emit("bossAttack",{pattern:p}),
 dmg=(b,h,m)=>Math.max(1,Math.min(Math.round(b.atk*m*(100/(100+(h.def||0)*4))*(.92+Math.random()*.16)),Math.ceil(h.maxHp*CFG.stop.cap)));

/* ================= PIXEL ART (buffer + outline, pola sama dengan boss-visuals) ================= */
const W=160,H=140,OX=80,OY=122;
const mk=()=>{const c=document.createElement("canvas");c.width=W;c.height=H;return c};
const A=mk(),O=mk(),X=A.getContext("2d"),XO=O.getContext("2d");X.imageSmoothingEnabled=XO.imageSmoothingEnabled=false;
const C={sk:"#f1d3bd",sk2:"#d3a98f",hr:"#f7dc4c",hr2:"#d9a91a",yl:"#f5cf2a",yl2:"#c99512",yl3:"#fff07a",pu:"#7a35c8",pu2:"#3d1a70",pu3:"#c79bff",bt:"#2b1646",rd:"#ff3047",wh:"#ffffff",gn:"#35c070",
 g1:"#ffd23a",g2:"#c78a12",g3:"#fff4a8",dk:"#4a2a00"};
const rc=(x,y,w,h,c)=>{w=R(w);h=R(h);if(w<=0||h<=0)return;X.fillStyle=c;X.fillRect(OX+R(x),OY+R(y),w,h)};
const hf=(rx,ry,d)=>{const k=Math.sqrt(Math.max(0,1-d*d/((ry+.6)*(ry+.6))));return R(rx*k+.2)};
const el=(cx,cy,rx,ry,c)=>{cx=R(cx);cy=R(cy);rx=R(rx);ry=R(ry);X.fillStyle=c;for(let d=-ry;d<=ry;d++){const h=hf(rx,ry,d);X.fillRect(OX+cx-h,OY+cy+d,h*2+1,1)}};
const spike=(x,by,h,w,c,dir)=>{dir=dir||0;for(let i=0;i<h;i++){const hw=R((w/2)*(1-i/h)+.3);rc(x-hw+R(dir*i),by-i,hw*2+1,1,c)}};
const ln=(x1,y1,x2,y2,th,c)=>{const n=Math.max(1,R(Math.max(Math.abs(x2-x1),Math.abs(y2-y1))));for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n,y=y1+(y2-y1)*i/n;rc(x-th/2,y-th/2,th,th,c)}};

/* ---------- DIO (Phase 1) ---------- */
function dio(P,ox){
 const t=P.t,bob=R(Math.sin(t*2.6)),sw=Math.sin(t*3)*2.2,lg=P.mv?Math.sin(t*11)*2.5:0;
 /* jubah ungu di belakang */
 for(let y=-37;y<=-3;y++){const k=(y+37)/34,xl=ox-11-k*13-sw*k;rc(xl,y+bob,ox-3-xl,1,(y&3)?C.pu2:C.pu)}
 for(let i=0;i<5;i++)rc(ox-25-sw+i*4,-3+bob+((i&1)?2:0),3,2,C.pu2);
 /* kaki & sepatu */
 rc(ox-7+lg,-16,6,12,C.yl2);rc(ox+1-lg,-16,6,12,C.yl);
 rc(ox-8+lg,-4,8,4,C.bt);rc(ox+1-lg,-4,8,4,C.bt);rc(ox-8+lg,-4,8,1,C.pu);rc(ox+1-lg,-4,8,1,C.pu);
 /* badan: jaket kuning, dada terbuka, hati hijau */
 rc(ox-10,-35+bob,20,19,C.yl);rc(ox-10,-35+bob,3,19,C.yl2);rc(ox+7,-35+bob,3,19,C.yl3);
 rc(ox-3,-35+bob,7,13,C.sk);rc(ox-3,-26+bob,7,1,C.sk2);
 rc(ox-2,-31+bob,2,1,C.gn);rc(ox+1,-31+bob,2,1,C.gn);rc(ox-2,-30+bob,5,1,C.gn);rc(ox-1,-29+bob,3,1,C.gn);rc(ox,-28+bob,1,1,C.gn);
 rc(ox-10,-17+bob,20,3,C.pu2);rc(ox-2,-17+bob,4,3,C.g1);
 spike(ox-8,-35+bob,7,5,C.pu2,-.2);spike(ox+8,-35+bob,7,5,C.pu2,.2);
 el(ox-11,-34+bob,4,3,C.pu);el(ox+11,-34+bob,4,3,C.pu);
 /* lengan belakang */
 const flur=P.fl,ph=Math.floor(t*24)%2;
 ln(ox-10,-31+bob,ox-14+(flur?8:0),-20+bob-(flur?6:0),5,C.yl2);el(ox-14+(flur?8:0),-18+bob-(flur?6:0),3,3,C.sk);
 /* lengan depan: pose menurut serangan */
 let hx=ox+15,hy=-24+bob,orb=0;
 if(P.pat==="muda"&&P.p>0){hx=ox+8-6*P.p;hy=-28+bob}
 else if(P.pat==="energy"&&P.p>0){hx=ox+13;hy=-45+bob-R(P.p*3);orb=P.p}
 else if(flur){hx=ox+24+(ph?4:-2);hy=-29+bob+(ph?3:-3)}
 ln(ox+9,-32+bob,hx,hy,5,C.yl);rc(hx-3,hy-3,6,2,C.yl2);el(hx,hy,3,3,C.sk);
 if(flur){X.globalAlpha=.5;el(hx+7,hy+(ph?-3:3),3,3,C.sk);X.globalAlpha=.25;el(hx+13,hy,3,3,C.sk);X.globalAlpha=1;
  X.globalAlpha=.55;ln(ox-6+16,-26+bob,ox-6+34,-23+bob+(ph?3:-3),3,C.pu3);X.globalAlpha=1}
 if(orb){el(hx+4,hy-4,2+orb*5,2+orb*5,C.pu);el(hx+4,hy-4,1+orb*3,1+orb*3,C.pu3);el(hx+4,hy-4,Math.max(1,orb*1.6),Math.max(1,orb*1.6),C.wh)}
 /* kepala: kulit pucat, rambut pirang, bando emas, mata merah, taring */
 el(ox+1,-42+bob,6,7,C.sk);rc(ox-4,-38+bob,9,1,C.sk2);
 spike(ox-3,-47+bob,10,7,C.hr,-.5);spike(ox+2,-48+bob,11,6,C.hr,.1);spike(ox+6,-46+bob,8,5,C.hr2,.5);spike(ox-6,-44+bob,7,4,C.hr2,-.5);
 rc(ox-5,-45+bob,12,2,C.g1);rc(ox+1,-45+bob,2,2,C.pu3);
 rc(ox+1,-43+bob,3,1,C.rd);rc(ox-4,-43+bob,3,1,C.rd);rc(ox-4,-44+bob,3,1,C.sk2);
 rc(ox,-39+bob,1,2,C.wh);rc(ox+3,-39+bob,1,2,C.wh)}

/* ---------- THE WORLD (Phase 2, Stand emas) ---------- */
function stand(P,ox){
 const t=P.t,by=R(Math.sin(t*2.2)),G1=C.g1,G2=C.g2,G3=C.g3,DK=C.dk;
 rc(ox-10,-27,9,23,G1);rc(ox+1,-27,9,23,G1);rc(ox-10,-27,3,23,G2);rc(ox+7,-27,3,23,G2);
 el(ox-6,-15,4,3,G3);el(ox+5,-15,4,3,G3);
 rc(ox-11,-5,11,5,G2);rc(ox+1,-5,11,5,G2);rc(ox-11,-5,11,1,G3);rc(ox+1,-5,11,1,G3);
 rc(ox-12,-33,24,7,G2);el(ox,-30,5,5,G3);el(ox,-30,3,3,DK);rc(ox,-33,1,3,G3);rc(ox,-30,2,1,G3);
 for(let y=-62;y<=-34;y++){const k=(y+62)/28,w=R(16-k*6);rc(ox-w,y+by,w*2,1,G1)}
 rc(ox-12,-58+by,10,5,G3);rc(ox+2,-58+by,10,5,G3);rc(ox-1,-52+by,2,17,G2);
 for(let y=-48;y<=-38;y+=4)rc(ox-7,y+by,14,1,G2);
 el(ox-17,-58+by,6,5,G3);el(ox+17,-58+by,6,5,G3);spike(ox-17,-62+by,6,6,G2);spike(ox+17,-62+by,6,6,G2);
 /* lengan menurut pose */
 const sl=P.pat==="wslam"?P.p:(P.slam?0:-1),spread=P.stop||(P.pat==="stop"&&P.p>0);
 const arm=(sx,dir)=>{
  let ex,ey,fx,fy;
  if(sl>=0){ex=sx+dir*2;ey=-70+by+(1-sl)*14;fx=sx+dir*4;fy=-82+by+(1-sl)*20}
  else if(P.slam){ex=sx+dir*5;ey=-30+by;fx=sx+dir*8;fy=-12+by}
  else if(spread){ex=sx+dir*20;ey=-56+by;fx=sx+dir*34;fy=-54+by}
  else{ex=sx+dir*6;ey=-44+by;fx=sx+dir*(dir>0?14:5);fy=-38+by}
  ln(sx,-56+by,ex,ey,8,G1);ln(ex,ey,fx,fy,7,G1);rc(R(ex)-3,R(ey)-1,6,2,G2);el(fx,fy,5,5,G3);rc(R(fx)-3,R(fy)-1,6,1,G2)};
 arm(ox-17,-1);arm(ox+17,1);
 el(ox,-69+by,7,8,G1);spike(ox,-76+by,8,5,G3);
 rc(ox-6,-70+by,12,3,DK);rc(ox-4,-70+by,3,1,"#fff6a0");rc(ox+1,-70+by,3,1,"#fff6a0");
 rc(ox-4,-65+by,8,3,G2);el(ox-8,-68+by,2,3,G3);el(ox+8,-68+by,2,3,G3)}

function glow(P){
 const t=P.t,m=P.m,f=.5+.5*Math.sin(t*5),a=[];
 a.push({x:0,y:-28,r:46+m*30,rgb:"150,70,255",a:.34+.28*m+.08*f+(P.fl?.15:0)});
 a.push({x:0,y:-46,r:20+m*10,rgb:"205,150,255",a:.22+.12*m});
 if(m>0)a.push({x:6,y:-40,r:40*m+6,rgb:"255,215,90",a:.5*m});
 if(m>.6)a.push({x:8,y:-70,r:22,rgb:"255,240,160",a:.3*m});
 if(P.pat==="energy"&&P.p>0)a.push({x:18,y:-46,r:16+P.p*14,rgb:"190,120,255",a:.5*P.p});
 return a}
function render(P,fl){
 X.globalAlpha=1;X.clearRect(0,0,W,H);
 const m=P.m,e=m*m*(3-2*m);
 if(m<=0)dio(P,0);
 else{dio(P,R(-22*e));
  X.save();X.beginPath();X.rect(0,OY-R(m*96)-2,W,R(m*96)+4);X.clip();stand(P,R(8*Math.min(1,m*1.4)));X.restore()}
 X.globalAlpha=1;
 XO.globalCompositeOperation="source-over";XO.clearRect(0,0,W,H);
 for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])XO.drawImage(A,dx,dy);
 XO.globalCompositeOperation="source-in";XO.fillStyle="#0b0512";XO.fillRect(0,0,W,H);
 XO.globalCompositeOperation="source-over";XO.drawImage(A,0,0);
 if(fl>.02){XO.globalCompositeOperation="source-atop";XO.fillStyle="rgba(255,255,255,"+Math.min(1,fl)+")";XO.fillRect(0,0,W,H);XO.globalCompositeOperation="source-over"}
 return glow(P)}
function pose(b){
 const s=S&&S.b===b?S:null,shift=b.state==="phaseshift";
 return{t:b.game.time,pat:b.pattern,mv:!!(b.anim&&b.anim.name==="move"),
  p:b.state==="windup"&&b.windTotal>0?cl(1-b.stateT/b.windTotal,0,1):0,
  m:shift?cl(1-b.stateT/2,0,1):(b.phase>=1?1:0),
  fl:!!(s&&s.flurry),stop:!!(s&&s.stop&&s.stop.ph==="freeze"),
  slam:!!(s&&s.fx.some(f=>f.k==="fist"&&f.t<.35))}}
function blit(c,x,y,right,alpha,gl,gt){
 c.save();c.globalAlpha=Math.max(0,alpha);c.translate(R(x),R(y));if(!right)c.scale(-1,1);
 if(gl){c.globalCompositeOperation="lighter";
  for(const o of gl){const gr=c.createRadialGradient(o.x,o.y,1,o.x,o.y,o.r);gr.addColorStop(0,"rgba("+o.rgb+","+o.a+")");gr.addColorStop(1,"rgba("+o.rgb+",0)");c.fillStyle=gr;c.fillRect(o.x-o.r,o.y-o.r,o.r*2,o.r*2)}
  c.globalCompositeOperation="source-over"}
 c.drawImage(O,-OX,-OY);c.restore()}
function sprite(c,b,alpha,sx){
 const P=pose(b),shift=b.state==="phaseshift";
 const fl=shift?.3+.3*Math.sin(b.game.time*24)+(P.m>.35&&P.m<.6?.5:0):b.flash;
 const gl=render(P,fl);blit(c,b.x+sx,b.y,b.faceRight,alpha,gl);return true}
function preview(c,id,frame){
 if(id!=="bossLv7")return false;
 const P={t:1+frame*.45,pat:null,mv:false,p:0,m:(frame%12<6)?0:1,fl:false,stop:false,slam:false};
 render(P,0);c.imageSmoothingEnabled=true;c.drawImage(O,OX-38,OY-80,76,76,0,0,32,32);c.imageSmoothingEnabled=false;return true}

/* ================= STATE ================= */
function release(){
 if(S){if(S.stop&&S.stop.ph==="freeze")S.g.hitStop=0;S.g.__dioStop=false}
 cine(false);S=null;rings.length=0;
 if(vig)vig.classList.remove("on");if(stEl)stEl.className="";if(nm)nm.classList.remove("on");
 const bo=document.getElementById("boss");if(bo)bo.classList.remove("dio")}
function st(b){if(!S||S.b!==b){release();S={b,g:b.game,t:0,cd:{stop:CFG.stop.first},regenT:0,flurry:null,vol:0,stop:null,q:null,fx:[],parts:[],ghosts:[],rt:0,invAt:-9,resAt:-9,regenFl:0}}return S}
let hooked=null;
function hook(g){
 if(hooked===g)return;hooked=g;
 g.events.on("bossPhase",b=>{if(S&&S.b===b){S.flurry=null;S.vol=0;S.fx.length=0;S.cd.stop=CFG.stop.first;S.rt=0;
   addRing(b.x,b.y-20,"#ffd23a",1.2,.55);addRing(b.x,b.y-20,"#9a3cff",1.6,.8)}});
 g.events.on("bossDie",release);g.events.on("levelStart",release);
 g.events.on("state",()=>{if(g.state!=="playing"&&g.state!=="paused")release()});
 /* time stop: blok Chain Attack & Ultimate selama dunia membeku */
 const ca=g.chain.activate.bind(g.chain);g.chain.activate=function(){if(g.__dioStop)return false;return ca()};
 if(window.__tag&&window.__tag.ultimate&&!window.__tag.__dioW){const u=window.__tag.ultimate;window.__tag.__dioW=1;window.__tag.ultimate=function(){if(g.__dioStop)return false;return u.apply(this,arguments)}}
 /* urutan time stop digerakkan dari Game.update (hitStop membekukan seluruh dunia, termasuk boss.update) */
 const ou=g.update;g.update=function(t){
  if(S&&S.stop&&g.state==="playing"){try{drive(t)}catch(e){console.error("[Dio]",e);release()}}
  return ou.call(g,t)}}
function ensureDom(){
 if(ov&&ov.isConnected)return;
 ov=document.createElement("canvas");ov.id="dio-ov";document.body.appendChild(ov);oc=ov.getContext("2d");
 vig=document.createElement("div");vig.id="dio-vig";document.body.appendChild(vig);
 nm=document.createElement("div");nm.id="dio-name";document.body.appendChild(nm);
 stEl=document.createElement("div");stEl.id="dio-stop";document.body.appendChild(stEl);
 const bo=document.getElementById("boss");
 if(bo&&!bo.querySelector(".dio-ph")){
  const bar=bo.querySelector(".bar.boss");if(bar){const i=document.createElement("i");i.className="tick dio-tick";bar.appendChild(i)}
  const p=document.createElement("div");p.className="dio-ph";p.innerHTML='<span class="p1">PHASE 1 · DIO</span><span class="p2">PHASE 2 · THE WORLD</span>';bo.appendChild(p);
  const s=document.createElement("div");s.className="dio-st";bo.appendChild(s)}}
function say(a,b){if(!nm)return;nm.innerHTML=a+(b?"<small>"+b+"</small>":"");nm.classList.add("on");clearTimeout(nmT);nmT=setTimeout(()=>nm&&nm.classList.remove("on"),1500)}
function cine(on){for(const id of["cine-top","cine-bottom"]){const e=document.getElementById(id);if(e)e.classList.toggle("on",on)}}

/* ================= TICK (dipanggil dari It.update) ================= */
function tick(b,dt){
 if(b.state==="dying"){if(S&&S.b===b)release();return}
 const g=b.game;hook(g);ensureDom();const s=st(b);
 const spawn=b.state==="spawn",shift=b.state==="phaseshift";
 s.t+=dt;
 if(!spawn&&!shift){const k=(b.cdMul||1)*(window.__dAs||1);for(const n in s.cd)s.cd[n]=Math.max(0,s.cd[n]-dt*k)}
 /* REGEN (Phase 1) */
 if(b.phase===0&&!spawn&&!shift&&b.lastHitTimer<=0&&b.hp<b.maxHp){
  s.regenT+=dt;
  if(s.regenT>=CFG.regen.every){s.regenT=0;const h=Math.max(1,Math.round(b.maxHp*CFG.regen.pct));b.hp=Math.min(b.maxHp,b.hp+h);s.regenFl=1;
   g.fx.damageNumber(b.x+rnd(-8,8),b.y-54,"+"+h,"#b6ff9a");g.fx.burst(b.x,b.y-24,"#9aff9a",3);g.fx.ring(b.x,b.y,"#9aff9a",12,.3)}}
 else s.regenT=0;
 s.regenFl=Math.max(0,s.regenFl-dt*2);
 /* flurry MUDA */
 const f=s.flurry;
 if(f){f.t+=dt;
  while(s.flurry&&f.k<CFG.muda.n&&f.t>=f.k*CFG.muda.gap){
   f.k++;const T=g.nearestHero(b.x,b.y);
   if(T){const want=Math.atan2(T.y-b.y,T.x-b.x);let d=want-f.a;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;f.a+=cl(d,-CFG.muda.track,CFG.muda.track)}
   const nx=b.x+Math.cos(f.a)*CFG.muda.lunge,ny=b.y+Math.sin(f.a)*CFG.muda.lunge;if(walk(g,nx,ny,b.r)){b.x=nx;b.y=ny}
   b.faceRight=Math.cos(f.a)>=0;
   for(const h of alive(g)){const dx=h.x-b.x,dy=h.y-b.y,dd=Math.hypot(dx,dy);if(dd>CFG.muda.range+h.r)continue;
    let da=Math.atan2(dy,dx)-f.a;while(da>Math.PI)da-=TAU;while(da<-Math.PI)da+=TAU;
    if(Math.abs(da)<=CFG.muda.arc/2||dd<8)h.takeDamage(dmg(b,h,CFG.muda.mult),b.x,b.y)}
   s.fx.push({k:"streak",x:b.x+Math.cos(f.a)*20,y:b.y-16+rnd(-6,6),a:f.a,t:0,life:.16});
   g.camera.shake(1,.06);if(f.k%2)ev(g,"charge")}
  if(f.k>=CFG.muda.n)s.flurry=null}
 /* efek */
 for(let i=s.fx.length-1;i>=0;i--){const e=s.fx[i];e.t+=dt;
  if(e.k==="fist"&&!e.hit&&e.t>=e.life*.55){e.hit=1;g.fx.ring(e.x,e.y,"#ffd23a",e.r+6,.4);g.fx.ring(e.x,e.y,"#9a3cff",e.r*.6,.3);g.fx.burst(e.x,e.y-4,"#ffd23a",8);g.camera.shake(3,.2)}
  if(e.t>=e.life)s.fx.splice(i,1)}
 for(let i=s.ghosts.length-1;i>=0;i--){s.ghosts[i].t-=dt;if(s.ghosts[i].t<=0)s.ghosts.splice(i,1)}
 /* partikel aura ungu (emas di Phase 2) */
 if(!spawn&&b.state!=="dying"&&Math.random()<dt*(b.phase>=1?46:20))
  s.parts.push({x:b.x+rnd(-13,13),y:b.y-rnd(0,42),vx:rnd(-6,6),vy:-rnd(14,32),t:0,l:rnd(.7,1.4),k:(b.phase>=1&&Math.random()<.4)?1:0});
 for(let i=s.parts.length-1;i>=0;i--){const p=s.parts[i];p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t>p.l)s.parts.splice(i,1)}
 if(s.parts.length>140)s.parts.splice(0,s.parts.length-140);
 /* transisi phase: riak distorsi waktu berulang */
 if(shift){s.rt-=dt;if(s.rt<=0){s.rt=.28;addRing(b.x,b.y-20,Math.random()<.5?"#ffd23a":"#b060ff",1.3,.6)}}
 /* HUD */
 const bo=document.getElementById("boss");
 if(bo&&g.boss===b){bo.classList.add("dio");
  const p1=bo.querySelector(".p1"),p2=bo.querySelector(".p2"),tg=bo.querySelector(".dio-st");
  if(p1){p1.classList.toggle("on",b.phase===0||shift);p2.classList.toggle("on",b.phase>=1);p1.classList.toggle("sh",shift);p2.classList.toggle("sh",shift)}
  if(tg){const tx=b.phase===0?(s.regenFl>0?"REGEN +HP":"REGEN AKTIF"):(s.cd.stop<=0?"TIME STOP SIAP":"TIME STOP "+Math.ceil(s.cd.stop)+"s");if(tg.textContent!==tx)tg.textContent=tx;tg.style.color=b.phase===0?"#b6ff9a":"#ffe27a"}}}

/* ================= PEMILIHAN POLA / TELEGRAPH / EKSEKUSI ================= */
function choose(b){
 const s=st(b),g=b.game,hs=alive(g);if(!hs.length)return null;
 if(b.phase===0){
  const T=g.nearestHero(b.x,b.y),d=T?Math.hypot(T.x-b.x,T.y-b.y):0,last=b.lastPattern;
  let wm=d<75?3:1,we=d<75?1:3;if(last==="muda")wm=.3;if(last==="energy")we=.3;
  const p=Math.random()*(wm+we)<wm?"muda":"energy";if(p==="energy")s.vol=CFG.energy.volleys-1;return p}
 if(s.cd.stop<=0&&g.chain.run<=0){s.cd.stop=CFG.stop.cd;return"stop"}
 return"wslam"}
function build(b,p,e){
 const g=b.game,s=st(b),T=g.player&&!g.player.dead?g.player:e,a=T?Math.atan2(T.y-b.y,T.x-b.x):0;
 if(p==="muda")return[{kind:"line",x:b.x,y:b.y-4,angle:a,length:CFG.muda.range+CFG.muda.n*CFG.muda.lunge,width:26}];
 if(p==="energy"){const n=s.vol>0?CFG.energy.small:CFG.energy.big,o=[];
  for(let i=0;i<n;i++)o.push({kind:"line",x:b.x,y:b.y-10,angle:a+(i-(n-1)/2)*CFG.energy.spread,length:CFG.energy.range,width:4});return o}
 if(p==="wslam"){const hs=alive(g).sort((u,v)=>Math.hypot(u.x-b.x,u.y-b.y)-Math.hypot(v.x-b.x,v.y-b.y)),o=[],n=hs.length>=3?3:2;
  for(let i=0;i<n&&hs.length;i++){const h=hs[i%hs.length],j=i>=hs.length?22:0;let x=h.x+(h.vx||0)*.25+rnd(-j,j),y=h.y+(h.vy||0)*.25+rnd(-j,j);if(!walk(g,x,y,3)){x=h.x;y=h.y}
   o.push({kind:"circle",x,y,r:CFG.wslam.R})}return o}
 if(p==="stop")return[];
 return null}
function fire(b,tg){
 const p=b.pattern;if(p!=="muda"&&p!=="energy"&&p!=="wslam"&&p!=="stop")return false;
 const g=b.game,s=st(b);
 if(p==="muda"){const z=b.teles[0];s.flurry={t:0,k:0,a:z?z.angle:0};g.fx.damageNumber(b.x,b.y-60,"MUDA!","#ffd23a",!0);
  g.fx.ring(b.x,b.y-14,"#ffd23a",18,.3);b.teles=[];b.tele=null;b.finish(CFG.muda.recover);return true}
 if(p==="energy"){ev(g,"bolt");
  for(const z of b.teles)g.enemyProjectiles.spawn({x:b.x,y:b.y-8,angle:z.angle,speed:CFG.energy.speed,range:CFG.energy.range,atk:b.atk,mult:CFG.energy.mult,hitR:3.5,kind:"orb",color:"#b060ff",glow:"#f4dcff"});
  g.fx.ring(b.x,b.y-14,"#b060ff",20,.3);g.fx.burst(b.x,b.y-14,"#e3c8ff",5);b.teles=[];b.tele=null;
  if(s.vol>0){s.vol--;b.windUp("energy",g.nearestHero(b.x,b.y),.6)}else b.finish(.9);return true}
 if(p==="wslam"){ev(g,"slam");
  for(const z of b.teles){for(const h of alive(g))if(Math.hypot(h.x-z.x,h.y-z.y)<=z.r+h.r)h.takeDamage(dmg(b,h,CFG.wslam.mult),z.x,z.y);
   s.fx.push({k:"fist",x:z.x,y:z.y,r:z.r,t:0,life:.5})}
  b.teles=[];b.tele=null;b.finish(CFG.wslam.recover);return true}
 /* TIME STOP: dunia membeku, Dio memasang serangan, lalu semua dieksekusi sekaligus */
 const hs=alive(g);if(!hs.length){b.finish(1);return true}
 const seq=[];for(let r=0;r<3;r++)for(let i=0;i<hs.length;i++)seq.push({h:i,type:r<2?"knife":"strike"});
 s.stop={ph:"freeze",t:0,place:0,i:0,seq,hs,dur:Math.max(CFG.stop.dur,seq.length*CFG.stop.place+.3),rt:0};
 s.q={knives:[],strikes:[]};g.__dioStop=true;g.hitStop=99;s.invAt=g.time;
 ev(g,"summon");ev(g,"slam");cine(true);vig.classList.add("on");
 say("ZA WARUDO!","WAKTU BERHENTI");g.camera.shake(4,.4);
 addRing(b.x,b.y-20,"#ffd23a",1.2,.7);addRing(b.x,b.y-20,"#b060ff",1.6,1);
 b.teles=[];b.tele=null;b.finish(CFG.stop.recover);return true}

/* penempatan serangan saat waktu berhenti (dipanggil dari drive) */
function place(s,it){
 const g=s.g,b=s.b,h=s.stop.hs[it.h];if(!h||h.dead)return;
 for(let n=0;n<10;n++){const a=Math.random()*TAU,d=rnd(30,40),x=h.x+Math.cos(a)*d,y=h.y+Math.sin(a)*d;
  if(walk(g,x,y,8)){s.ghosts.push({x:b.x,y:b.y,fr:b.faceRight,t:.9,life:.9});b.x=x;b.y=y;break}}
 b.faceRight=h.x>=b.x;g.fx.ring(b.x,b.y-10,"#ffd23a",20,.35);g.fx.burst(b.x,b.y-18,"#ffe27a",5);
 if(it.type==="knife"){const base=Math.random()*TAU;let made=0;
  for(let k=0;k<CFG.stop.knife*2&&made<CFG.stop.knife;k++){const a=base+k*(TAU/CFG.stop.knife)+rnd(-.3,.3),d=rnd(44,62),x=h.x+Math.cos(a)*d,y=h.y+Math.sin(a)*d;
   if(!walk(g,x,y,3))continue;s.q.knives.push({x,y,a:a+Math.PI,born:g.time});made++}}
 else s.q.strikes.push({x:h.x,y:h.y,r:CFG.stop.strikeR,born:g.time})}
function drive(t){
 const s=S.stop,b=S.b,g=S.g;
 if(b.state==="dying"||g.boss!==b){release();return}
 s.t+=t;
 if(s.ph==="freeze"){
  g.hitStop=99;s.place-=t;
  while(s.place<=0&&s.i<s.seq.length){place(S,s.seq[s.i++]);s.place+=CFG.stop.place}
  s.rt-=t;if(s.rt<=0){s.rt=.5;addRing(b.x,b.y-20,"#ffd23a",1.1,.55)}
  if(stEl){stEl.className="on";const tx="WAKTU BERHENTI "+Math.max(0,s.dur-s.t).toFixed(1)+"s";if(stEl.textContent!==tx)stEl.textContent=tx}
  if(s.i>=s.seq.length&&s.t>=s.dur){s.ph="resume";s.t=0;g.hitStop=0;g.__dioStop=false;S.resAt=g.time;cine(false);vig.classList.remove("on");
   say("WAKTU BERJALAN","SEMUA SERANGAN SEGERA MENGHANTAM");addRing(b.x,b.y-20,"#ffffff",1,.9);addRing(b.x,b.y-20,"#9a3cff",1.4,1.2)}}
 else if(s.ph==="resume"){
  if(stEl){stEl.className="on ex";const tx="EKSEKUSI "+Math.max(0,CFG.stop.resume-s.t).toFixed(1)+"s";if(stEl.textContent!==tx)stEl.textContent=tx}
  if(s.t>=CFG.stop.resume){execute();S.stop=null;S.q=null;if(stEl)stEl.className=""}}}
function execute(){
 const s=S,g=s.g,b=s.b,q=s.q;if(!q)return;
 ev(g,"slam");ev(g,"bolt");
 for(const k of q.knives)g.enemyProjectiles.spawn({x:k.x,y:k.y,angle:k.a,speed:CFG.stop.speed,range:CFG.stop.range,atk:b.atk,mult:CFG.stop.knifeMult,hitR:3,kind:"arrow"});
 for(const z of q.strikes){
  for(const h of alive(g))if(Math.hypot(h.x-z.x,h.y-z.y)<=z.r+h.r)h.takeDamage(dmg(b,h,CFG.stop.strikeMult),z.x,z.y);
  g.fx.ring(z.x,z.y,"#ffd23a",z.r+8,.45);g.fx.ring(z.x,z.y,"#9a3cff",z.r*.6,.35);g.fx.burst(z.x,z.y-4,"#ffe27a",10);
  s.fx.push({k:"fist",x:z.x,y:z.y,r:z.r,t:.3,life:.5,hit:1})}
 for(const k of q.knives)g.fx.burst(k.x,k.y-4,"#ffe27a",3);
 g.camera.shake(5,.5);g.hitStop=Math.max(g.hitStop,.12);say("SEKALIGUS!","")}
/* telegraph persisten agar AI hero menghindari serangan terpasang */
function tele(b,a){
 if(!S||S.b!==b||!S.q)return a;
 const o=a.slice();for(const z of S.q.strikes)o.push({kind:"circle",x:z.x,y:z.y,r:z.r});
 for(const k of S.q.knives)o.push({kind:"line",x:k.x,y:k.y,angle:k.a,length:CFG.stop.range,width:9});return o}

/* ================= VISUAL DUNIA ================= */
function addRing(wx,wy,col,life,maxR){rings.push({wx,wy,t:0,life,col,maxR})}
function ground(c,b){
 if(!S||S.b!==b)return;const t=b.game.time,x=R(b.x),y=R(b.y),ph=b.phase>=1||b.state==="phaseshift",m=ph?1:0;
 c.save();
 c.fillStyle=ph?"rgba(60,20,110,.5)":"rgba(40,10,80,.45)";c.beginPath();c.ellipse(x,y+1,22+m*6,8+m*2,0,0,TAU);c.fill();
 c.strokeStyle=ph?"rgba(255,215,90,.55)":"rgba(176,96,255,.5)";c.lineWidth=1;
 for(let i=0;i<2;i++){c.beginPath();c.ellipse(x,y+1,24+i*6+m*6+Math.sin(t*3+i)*1.5,(24+i*6+m*6)*.38,0,t*.6*(i?-1:1),t*.6*(i?-1:1)+TAU*.7);c.stroke()}
 if(ph){c.strokeStyle="rgba(176,96,255,.6)";c.beginPath();c.ellipse(x,y+1,40+Math.sin(t*4)*2,16,0,0,TAU);c.stroke()}
 /* jam telegraph Time Stop */
 if(b.state==="windup"&&b.pattern==="stop"){
  const p=cl(1-b.stateT/b.windTotal,0,1),r=18+p*26;
  c.strokeStyle="rgba(255,226,122,"+(.5+.4*p).toFixed(2)+")";c.lineWidth=1;c.beginPath();c.arc(x,y-20,r,0,TAU);c.stroke();
  for(let i=0;i<12;i++){const a=i*TAU/12;c.beginPath();c.moveTo(x+Math.cos(a)*(r-3),y-20+Math.sin(a)*(r-3));c.lineTo(x+Math.cos(a)*r,y-20+Math.sin(a)*r);c.stroke()}
  const ha=-Math.PI/2+p*TAU*3;c.strokeStyle="#ffd23a";c.beginPath();c.moveTo(x,y-20);c.lineTo(x+Math.cos(ha)*(r-4),y-20+Math.sin(ha)*(r-4));c.stroke();
  c.strokeStyle="#b060ff";c.beginPath();c.moveTo(x,y-20);c.lineTo(x+Math.cos(ha/12)*(r-9),y-20+Math.sin(ha/12)*(r-9));c.stroke()}
 c.restore()}
function body(c,b,alpha){
 if(!S||S.b!==b)return;const s=S,t=b.game.time;c.save();
 for(const p of s.parts){const f=1-p.t/p.l;c.globalAlpha=alpha*f*.9;c.fillStyle=p.k?"#ffd23a":(p.t%.2<.1?"#b060ff":"#e3c8ff");c.fillRect(R(p.x),R(p.y),p.k?2:1,p.k?2:1)}
 for(const e of s.fx){const u=e.t/e.life;
  if(e.k==="streak"){c.globalAlpha=(1-u)*.9;c.fillStyle=e.t*60%2<1?"#ffd23a":"#e3c8ff";
   for(let i=0;i<4;i++){c.fillRect(R(e.x+Math.cos(e.a)*i*5),R(e.y+Math.sin(e.a)*i*5),3,2)}}
  else if(e.k==="fist"){const drop=u<.55?(1-u/.55)*46:0;c.globalAlpha=u<.55?1:1-(u-.55)/.45;
   c.fillStyle="#c78a12";c.fillRect(R(e.x)-7,R(e.y-drop-12),14,14);c.fillStyle="#ffd23a";c.fillRect(R(e.x)-6,R(e.y-drop-12),12,11);c.fillStyle="#fff4a8";c.fillRect(R(e.x)-5,R(e.y-drop-12),10,3);
   c.fillStyle="#c78a12";c.fillRect(R(e.x)-5,R(e.y-drop-3),10,1);c.fillStyle="#ffd23a";c.fillRect(R(e.x)-3,R(e.y-drop-26),6,14)}}
 c.restore()}
/* dipanggil dari Game.render (koordinat dunia): desaturasi saat waktu berhenti + serangan terpasang */
function draw(c,g){
 if(!S||!S.b||g.boss!==S.b)return;const s=S,b=s.b,st_=s.stop,t=g.time;
 const frozen=st_&&st_.ph==="freeze";
 if(frozen||(st_&&st_.ph==="resume")){
  c.save();c.setTransform(1,0,0,1,0,0);const cv=c.canvas;
  if(frozen){c.globalCompositeOperation="saturation";c.fillStyle="#808080";c.fillRect(0,0,cv.width,cv.height);
   c.globalCompositeOperation="source-over";c.fillStyle="rgba(50,25,100,.22)";c.fillRect(0,0,cv.width,cv.height)}
  const u=t-s.invAt;if(u<.22){c.globalCompositeOperation="difference";c.fillStyle="rgba(255,255,255,"+(1-u/.22).toFixed(2)+")";c.fillRect(0,0,cv.width,cv.height)}
  const v=t-s.resAt;if(v<.2){c.globalCompositeOperation="lighter";c.fillStyle="rgba(255,240,180,"+(.6*(1-v/.2)).toFixed(2)+")";c.fillRect(0,0,cv.width,cv.height)}
  c.restore()}
 if(frozen)sprite(c,b,1,0);
 for(const gh of s.ghosts){blit(c,gh.x,gh.y,gh.fr,.4*gh.t/gh.life,null)}
 if(s.q){const blink=st_&&st_.ph==="resume"&&Math.floor(t*(10+st_.t*20))%2;
  for(const z of s.q.strikes){const col=blink?"#ff4a4a":"#ffd23a",pl=1+.08*Math.sin(t*8);c.save();
   c.fillStyle=blink?"rgba(255,60,60,.28)":"rgba(255,210,58,.2)";c.beginPath();c.arc(R(z.x),R(z.y),z.r,0,TAU);c.fill();
   c.strokeStyle=col;c.lineWidth=1;c.setLineDash([3,2]);c.beginPath();c.arc(R(z.x),R(z.y),z.r*pl,0,TAU);c.stroke();c.setLineDash([]);
   c.beginPath();c.arc(R(z.x),R(z.y),z.r*.45,0,TAU);c.stroke();
   for(let i=0;i<4;i++){const a=i*TAU/4;c.beginPath();c.moveTo(z.x+Math.cos(a)*z.r*.45,z.y+Math.sin(a)*z.r*.45);c.lineTo(z.x+Math.cos(a)*z.r*.8,z.y+Math.sin(a)*z.r*.8);c.stroke()}
   c.restore()}
  for(const k of s.q.knives){c.save();c.translate(R(k.x),R(k.y-6));c.rotate(k.a);
   c.strokeStyle=blink?"rgba(255,80,80,.6)":"rgba(255,226,122,.35)";c.lineWidth=1;c.beginPath();c.moveTo(6,0);c.lineTo(CFG.stop.range*.7,0);c.stroke();
   c.fillStyle="#7a35c8";c.fillRect(-7,-1,4,3);c.fillStyle=blink?"#ffb0b0":"#fff4a8";c.fillRect(-3,-1,8,2);c.fillStyle="#ffd23a";c.fillRect(5,-1,2,2);c.fillRect(7,0,2,1);
   c.restore()}}}
/* dipanggil setelah world di-render (koordinat layar): distorsi waktu */
function post(c,cv){
 if(!S||!S.b||!S.g||S.g.boss!==S.b)return;const g=S.g,b=S.b,t=g.time;let a=0;
 if(b.state==="phaseshift")a=1.2+2.6*Math.sin(cl(1-b.stateT/2,0,1)*Math.PI);
 else if(S.stop&&S.stop.ph==="freeze")a=1.4+.5*Math.sin(t*6);
 else if(S.stop&&S.stop.ph==="resume")a=2.2*(1-S.stop.t/CFG.stop.resume)+.4;
 if(a<.15)return;
 const w=cv.width,h=cv.height;
 for(let y=0;y<h;y+=2){const dx=R(Math.sin(y*.19+t*9)*a);if(dx)c.drawImage(cv,0,y,w,2,dx,y,w,2)}}

/* overlay layar: riak distorsi + jam raksasa saat waktu berhenti */
function w2s(g,x,y){const cv=g.canvas,r=cv.getBoundingClientRect(),cam=g.camera,k=r.width/cv.width;return[r.left+(x-Math.round(cam.x)+cam.ox)*k,r.top+(y-Math.round(cam.y)+cam.oy)*k]}
(function loop(){requestAnimationFrame(loop);try{paintOv()}catch(e){}
 const bo=document.getElementById("boss");if(bo&&bo.classList.contains("dio")&&(!S||!S.g||S.g.boss!==S.b))bo.classList.remove("dio")})();
function paintOv(){
 if(!oc)return;const now=performance.now(),dt=Math.min(.1,(now-lastPaint)/1000);lastPaint=now;
 const g=S&&S.g,b=S&&S.b,frozen=S&&S.stop&&S.stop.ph==="freeze";
 if(!g||!(rings.length||frozen)){if(oc._on){oc.clearRect(0,0,ov.width,ov.height);oc._on=0}return}
 const w=innerWidth,h=innerHeight;if(ov.width!==w||ov.height!==h){ov.width=w;ov.height=h}
 oc._on=1;oc.clearRect(0,0,w,h);const sz=Math.min(w,h);
 if(frozen){const[cx,cy]=w2s(g,b.x,b.y-20),r=sz*.26,t=g.time;oc.save();oc.globalAlpha=.3+.08*Math.sin(t*5);oc.strokeStyle="#ffe27a";oc.lineWidth=3;
  oc.beginPath();oc.arc(cx,cy,r,0,TAU);oc.stroke();oc.beginPath();oc.arc(cx,cy,r*.92,0,TAU);oc.stroke();
  for(let i=0;i<12;i++){const a=i*TAU/12;oc.beginPath();oc.moveTo(cx+Math.cos(a)*r*.82,cy+Math.sin(a)*r*.82);oc.lineTo(cx+Math.cos(a)*r*.92,cy+Math.sin(a)*r*.92);oc.stroke()}
  oc.lineWidth=5;oc.beginPath();oc.moveTo(cx,cy);oc.lineTo(cx,cy-r*.78);oc.stroke();oc.beginPath();oc.moveTo(cx,cy);oc.lineTo(cx+r*.05,cy-r*.5);oc.stroke();oc.restore()}
 for(let i=rings.length-1;i>=0;i--){const q=rings[i];q.t+=dt;const u=q.t/q.life;if(u>=1){rings.splice(i,1);continue}
  const[sx,sy]=w2s(g||{canvas:{getBoundingClientRect:()=>({left:0,top:0,width:1}),width:1},camera:{x:0,y:0,ox:0,oy:0}},q.wx,q.wy),e=1-Math.pow(1-u,2);
  oc.save();oc.globalAlpha=1-u;oc.strokeStyle=q.col;oc.lineWidth=1+5*(1-u);oc.beginPath();oc.arc(sx,sy,sz*q.maxR*e,0,TAU);oc.stroke();
  oc.globalAlpha=(1-u)*.5;oc.lineWidth=1;oc.beginPath();oc.arc(sx,sy,sz*q.maxR*e*.86,0,TAU);oc.stroke();oc.restore()}}

/* ================= INIT (rantai __initTag, pola modul Weapons) ================= */
const oi=window.__initTag;window.__initTag=function(g){if(oi)oi(g);try{hook(g);ensureDom()}catch(e){console.error("[Dio] init gagal",e)}};
window.__dio={tick,choose,build,fire,tele,ground,body,sprite,draw,post,preview,CFG,get state(){return S}};
})();
});

/* >>> blok #26 [boss-ra] */
HC.add(26,"boss-ra",function(){
/* ===== BOSS LEVEL 8 — RA, GOD OF THE SUN (modul mandiri; hanya dipakai bossLv8) =====
   PHASE 1 — SUN GOD (dewa berkepala elang, mahkota cakram matahari)                      [DIIMPLEMENTASI]
     · SUN BARRAGE : dua rentetan bola api. Volley 1 = satu bola api mengincar TIAP hero (garis telegraph per hero),
                     volley 2 = kipas 5 bola api ke hero terdekat.
     · SOLAR LASER : cakram matahari mengisi daya (garis telegraph membidik hero lalu TERKUNCI), kemudian laser
                     menyapu ±1.4 dtk sambil berputar pelan mengikuti hero; damage berkala selama terkena garis.
     · METEOR CALL : Ra mengangkat tangan, lingkaran telegraph muncul di sekitar hero; meteor jatuh bergiliran,
                     meledak (area) dan meninggalkan api membara ±2.6 dtk (damage ringan berkala).
   PHASE 2 — SOLAR ECLIPSE (HP <= 50%)                                                      [DIIMPLEMENTASI]
     Desain berubah: dewa matahari gelap beraura merah, cakram matahari menjadi gerhana. Arena menjadi gelap (hanya
     sekitar hero dan boss yang terang). Pola Phase 1 dihentikan; Phase 2 memakai dua pola baru:
     · SOLAR WAVE  : gelombang energi matahari melebar dari boss (3 cincin, 4 saat HP < 25%). Tiap cincin punya celah
                     aman (baji terang saat windup); bisa juga ditembus dengan dodge.
     · TOTAL ECLIPSE: lingkaran gerhana besar (r=70) mengunci hero, runtuh dengan ledakan besar + 8 flare merah ke segala
                     arah; 2 lingkaran saat HP < 25%.
   Hook (patch kecil di kelas boss): tick, choose, build, fire, tele, ground, sprite (menggantikan sprite), body,
   Game.render (draw: meteor & jejak api; top: cahaya aditif laser/meteor setelah lighting).
   Tidak mengubah boss/level lain. Mengikuti window.__dAs (kecepatan serangan kesulitan). */
(()=>{
"use strict";
const TAU=6.2832,R=Math.round,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const CFG={
 fire:{small:3,big:5,spread:.24,speed:88,range:215,mult:.8,hitR:4,volleys:2,recover:.95,col:"#ff6a14",glow:"#ffe08a"},
 laser:{first:4.5,cd:11,len:230,width:14,dur:1.4,turn:.5,lock:.62,track:1.7,tick:.2,mult:.36,recover:1.5,oy:14},
 meteor:{first:2.6,cd:8.5,per:2,max:5,r:19,fall:.42,stagger:.11,mult:1.3,recover:1.2,
  burn:{dur:2.6,tick:.5,mult:.13,rs:.85}},
 wave:{first:1.5,cd:8,n:3,n2:4,gap:1,w:10,speed:105,max:215,r0:14,int:.65,mult:.9,recover:1.2},
 eclipse:{first:4,cd:11,R:70,mult:2,cap:.5,flares:8,fspeed:80,frange:150,fmult:.7,recover:1.5},
 dark:{a:.66,hero:64,boss:84,in:.5,out:.8},
 cap:.32};
let S=null,nm=null,nmT=0,hooked=null;
const rnd=(a,b)=>a+Math.random()*(b-a),alive=g=>g.heroes.filter(h=>!h.dead),
 walk=(g,x,y,r)=>window.__towerDeps.walkable(g.map,x,y,r),ev=(g,p)=>g.events.emit("bossAttack",{pattern:p}),
 wrap=a=>{while(a>Math.PI)a-=TAU;while(a<-Math.PI)a+=TAU;return a},
 dmg=(b,h,m,cp)=>Math.max(1,Math.min(Math.round(b.atk*m*(100/(100+(h.def||0)*4))*(.92+Math.random()*.16)),Math.ceil(h.maxHp*(cp||CFG.cap))));
const FIRE_COL=CFG.fire.col;

/* ================= PIXEL ART (buffer + outline, pola sama dengan boss lain) ================= */
const W=180,H=150,OX=90,OY=134;
const mk=()=>{const c=document.createElement("canvas");c.width=W;c.height=H;return c};
const A=mk(),O=mk(),X=A.getContext("2d"),XO=O.getContext("2d");X.imageSmoothingEnabled=XO.imageSmoothingEnabled=false;
const C0={sk:"#c98a4b",sk2:"#94602e",sk3:"#e8b070",fh:"#7a4a22",fh2:"#4a2a10",fh3:"#c89a5c",
 nm:"#1b2a6b",nm2:"#2f4fb0",g1:"#f2c14e",g2:"#c78a12",g3:"#fff0a0",gd:"#7a4f08",
 kw:"#f6edd6",kw2:"#d8c79c",rd:"#c0301a",tq:"#2fb5a6",lp:"#2a56c6",
 sd:"#ff4d12",sd2:"#ff9a2a",sd3:"#ffe08a",f1:"#ff6a14",f2:"#ffb030",f3:"#fff0a0",ey:"#ffb020",dk:"#1a0905"};
const C1={sk:"#4a3358",sk2:"#2a1a38",sk3:"#6a4a7a",fh:"#241020",fh2:"#0e0610",fh3:"#5a2a3a",nm:"#1a0510",nm2:"#4a1020",g1:"#d02a3a",g2:"#7a1020",g3:"#ff8a7a",gd:"#3a0008",
 kw:"#3a3040",kw2:"#241c2c",rd:"#ff1a2a",tq:"#a01a4a",lp:"#5a1a8a",sd:"#05020a",sd2:"#2a0510",sd3:"#ff3a2a",f1:"#ff1a2a",f2:"#ff6a3a",f3:"#ffd0b0",ey:"#ff2020",dk:"#0a0306"};
let C=C0;
const K=.7; /* skala sprite: boss besar tapi proporsional dengan hero */
const rc=(x,y,w,h,c)=>{if(w<=0||h<=0)return;X.fillStyle=c;X.fillRect(OX+R(x*K),OY+R(y*K),Math.max(1,R(w*K)),Math.max(1,R(h*K)))};
const hf=(rx,ry,d)=>{const k=Math.sqrt(Math.max(0,1-d*d/((ry+.6)*(ry+.6))));return R(rx*k+.2)};
const el=(cx,cy,rx,ry,c)=>{cx=R(cx*K);cy=R(cy*K);rx=Math.max(1,R(rx*K));ry=Math.max(1,R(ry*K));X.fillStyle=c;for(let d=-ry;d<=ry;d++){const h=hf(rx,ry,d);X.fillRect(OX+cx-h,OY+cy+d,h*2+1,1)}};
const spike=(x,by,h,w,c,dir)=>{dir=dir||0;for(let i=0;i<h;i++){const hw=R((w/2)*(1-i/h)+.3);rc(x-hw+R(dir*i),by-i,hw*2+1,1,c)}};
const ln=(x1,y1,x2,y2,th,c)=>{const n=Math.max(1,R(Math.max(Math.abs(x2-x1),Math.abs(y2-y1))));for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n,y=y1+(y2-y1)*i/n;rc(x-th/2,y-th/2,th,th,c)}};
const flame=(x,y,s,t)=>{ /* bola api berkedip, radius s */
 const j=Math.sin(t*22)*.6;el(x,y,s+1+j,s+1+j,C.f1);el(x,y,s*.75+j*.5,s*.75+j*.5,C.f2);el(x,y,Math.max(1,s*.42),Math.max(1,s*.42),C.f3)};

/* ---------- RA (Phase 1: Sun God) ---------- */
function ra(P){
 const q=c=>P.ec&&QM[c]||c;const t=P.t,bob=R(Math.sin(t*2.2)*1.5),fl=Math.sin(t*3.1)*.1;
 const att=P.pat==="laser"?(P.beam?1:P.p):((P.pat==="meteor"||P.pat==="solarwave"||P.pat==="eclipse")?P.p:(P.pat==="fireball"?P.p*.5:0));
 /* sayap emas di belakang (mengembang saat menyerang) */
 const wing=dir=>{const bx=dir*9,by=-45+bob,L=[31,32,30,26,22,17];
  for(let i=0;i<6;i++){let ang=-1.2+i*.31-att*.28+fl;if(dir<0)ang=Math.PI-ang;
   const ex=bx+Math.cos(ang)*L[i],ey=by+Math.sin(ang)*L[i];
   ln(bx,by,ex,ey,3,i&1?C.g1:C.g2);rc(ex-1,ey-1,3,3,C.g3)}
  el(bx+dir*5,by-3,7,6,C.g2);el(bx+dir*4,by-3,5,4,C.g1);el(bx+dir*3,by-4,3,2,C.g3)};
 if(P.ec)for(let i=-7;i<=7;i++){const fh=10+R(Math.abs(Math.sin(t*9+i*1.7))*9)+(i&1?3:0);spike(i*2.6,-26+bob,fh,5,i&1?C.f1:C.g2,Math.sin(t*3+i)*.3)}
 wing(-1);wing(1);
 /* kaki, sandal */
 rc(-6,-10,5,10,C.sk2);rc(1,-10,5,10,C.sk);rc(-7,-3,7,3,C.g2);rc(0,-3,7,3,C.g1);rc(-7,-3,7,1,C.g3);rc(0,-3,7,1,C.g3);
 rc(-6,-8,5,2,C.g1);rc(1,-8,5,2,C.g1);
 /* tongkat was (tangan belakang) */
 ln(-17,-2,-17,-66+bob,2,C.g2);rc(-17,-66+bob,1,64,C.g1);
 rc(-20,-70+bob,7,3,C.g1);rc(-20,-73+bob,3,3,C.g1);rc(-19,-72+bob,1,1,C.dk);spike(-14,-70+bob,5,3,C.g3);
 rc(-19,-3,5,2,C.g2);rc(-18,-4,3,1,C.g2);
 /* kilt shendyt: lipit putih-krem, panel emas */
 for(let y=-27;y<=-9;y++){const w=R(9+(y+27)*.22);rc(-w,y+(y<-20?bob:0),w*2,1,(y&2)?C.kw:C.kw2);
  for(let x=-w+2;x<w;x+=3)rc(x,y+(y<-20?bob:0),1,1,C.kw2)}
 rc(-3,-27+bob,6,12,C.g1);rc(-2,-27+bob,4,2,C.g3);rc(-1,-25+bob,2,9,C.rd);spike(0,-13,5,6,C.g1,0);
 rc(-13,-10,26,1,C.g2);rc(-13,-9,26,1,C.g1);
 /* sabuk emas */
 rc(-10,-29+bob,20,3,C.g2);rc(-10,-29+bob,20,1,C.g3);rc(-1,-29+bob,2,3,C.rd);
 /* torso perunggu */
 for(let y=-48;y<=-30;y++){const w=R(12-(y+48)*.22);rc(-w,y+bob,w*2,1,C.sk);rc(-w,y+bob,3,1,C.sk2);rc(w-3,y+bob,3,1,C.sk3)}
 rc(-7,-41+bob,6,1,C.sk2);rc(2,-41+bob,6,1,C.sk2);rc(-1,-38+bob,2,6,C.sk2);rc(-4,-35+bob,8,1,C.sk2);
 /* kerah usekh: pita emas, pirus, merah, lapis */
 const bands=[C.g2,C.tq,C.g1,C.rd,C.lp,C.g3],cy=-47+bob;
 for(let k=0;k<bands.length;k++){const rx=13-k*2,ry=8-k*1.2;
  for(let d=0;d<=R(ry);d++){const h=hf(rx,ry,d);rc(-h,cy+d,h*2+1,1,bands[k])}}
 for(let x=-11;x<=11;x+=2)rc(x,cy+8,1,2,x%4?C.g1:C.tq);
 /* lengan belakang (kiri) memegang tongkat */
 ln(-12,-45+bob,-15,-33+bob,4,C.sk);ln(-15,-33+bob,-17,-24+bob,4,C.sk);el(-17,-22+bob,3,3,C.sk3);rc(-19,-35+bob,5,3,C.g1);
 /* lengan depan (kanan): pose menurut serangan */
 let hx=17,hy=-28+bob,ex=15,ey=-36+bob;
 if(P.pat==="fireball"&&P.p>0){ex=19;ey=-45+bob;hx=27;hy=-48+bob-R(P.p*2)}
 else if(P.pat==="laser"||P.beam){const k=P.beam?1:P.p;ex=19;ey=-46+bob;hx=26+R(k*3);hy=-50+bob}
 else if((P.pat==="meteor"||P.pat==="solarwave"||P.pat==="eclipse")&&P.p>0){ex=18;ey=-56+bob;hx=18;hy=-68+bob-R(P.p*5)}
 ln(12,-45+bob,ex,ey,5,C.sk);ln(ex,ey,hx,hy,5,C.sk);rc(R((ex+hx)/2)-3,R((ey+hy)/2)-1,6,3,C.g1);el(hx,hy,3,3,C.sk3);
 if(P.pat==="fireball"&&P.p>0)flame(hx+4,hy-1,2+P.p*5,t);
 else if(P.pat==="meteor"&&P.p>0){flame(hx,hy-6-R(P.p*3),2+P.p*6,t);
  for(let i=0;i<4;i++)rc(hx-6+i*4,hy-16-R(P.p*6)+((i&1)?2:0),1,2,C.f2)}
 else if(P.pat==="laser"||P.beam){const k=P.beam?1:P.p;el(hx+5,hy,1+k*3,1+k*3,C.sd3);el(hx+5,hy,Math.max(1,k*1.5),Math.max(1,k*1.5),"#ffffff")}
 else if((P.pat==="solarwave"||P.pat==="eclipse")&&P.p>0){const oy=hy-7-R(P.p*3),r=Math.max(2,R(2+P.p*(P.pat==="eclipse"?8:5)));
  el(hx,oy,r+1,r+1,C.sd3);if(P.pat==="eclipse")el(hx,oy,r,r,C.sd);else{el(hx,oy,r,r,C.f2);el(hx,oy,Math.max(1,r*.5),Math.max(1,r*.5),C.f3)}}
 else{ /* ankh di tangan saat idle */
  rc(hx+3,hy-9,1,9,C.g1);rc(hx+1,hy-6,5,1,C.g1);el(hx+3,hy-11,2,2,C.g1);el(hx+3,hy-11,1,1,C.dk)}
 /* lappet nemes + kepala elang (profil menghadap kanan) */
 const hy0=-57+bob;
 for(let y=-58;y<=-42;y++){const yy=y+bob;rc(-12,yy,5,1,(y&3)===0?C.g1:C.nm);rc(-11,yy,1,1,C.nm2);if(y>=-52){rc(7,yy,5,1,(y&3)===0?C.g1:C.nm);rc(8,yy,1,1,C.nm2)}}
 rc(-4,-52+bob,9,4,C.fh2);rc(-3,-52+bob,3,3,C.fh);                 /* leher */
 el(0,hy0,8,9,C.fh);el(-3,hy0+1,4,7,C.fh2);                          /* kepala elang: sisi belakang gelap */
 el(2,hy0-1,6,7,C.fh3);el(3,hy0-2,4,4,q("#d9ab6a"));                    /* wajah terang */
 rc(-5,hy0-8,11,2,C.nm);rc(-4,hy0-9,9,1,C.nm2);rc(-6,hy0-7,13,1,C.g1);  /* tutup kepala biru + pita emas */
 rc(-2,hy0-5,2,3,C.fh2);rc(0,hy0-6,2,2,C.fh2);rc(-5,hy0,3,2,C.fh);rc(-4,hy0+3,3,2,C.fh2);   /* bulu */
 rc(2,hy0+4,6,2,q("#e9cf9a"));rc(3,hy0+6,5,1,q("#e9cf9a"));                  /* tenggorokan krem */
 /* paruh bengkok besar */
 rc(8,hy0-3,6,2,q("#ffe9a0"));rc(8,hy0-1,8,3,q("#f08a14"));rc(8,hy0+2,6,2,q("#b8560a"));rc(9,hy0-1,1,1,C.dk);
 rc(14,hy0+2,2,2,q("#b8560a"));rc(15,hy0+4,1,2,q("#7a3204"));rc(11,hy0+3,3,1,q("#7a3204"));
 /* mata + tanda Horus */
 const glowEye=P.beam||(P.pat==="laser"&&P.p>.3);
 rc(3,hy0-4,4,4,C.dk);rc(4,hy0-3,3,3,glowEye?"#ffffff":C.ey);rc(6,hy0-3,1,2,C.dk);
 rc(-2,hy0-3,5,1,C.dk);rc(4,hy0+1,1,5,C.dk);rc(2,hy0+5,3,1,C.dk);
 /* mahkota: cakram matahari + uraeus */
 const dy=-73+bob;
 for(let i=0;i<10;i++){const a=i*TAU/10+t*.7,r2=11+Math.sin(t*6+i)*1.2;rc(Math.cos(a)*r2,dy+Math.sin(a)*r2,1,1,C.sd3)}
 if(P.ec){for(let i=0;i<16;i++){const a=i*TAU/16+t*.5,L=2+(i&1)*2+Math.sin(t*8+i)*1;ln(Math.cos(a)*9,dy+Math.sin(a)*9,Math.cos(a)*(9+L),dy+Math.sin(a)*(9+L),1,i&1?C.sd3:C.f2)}
  el(0,dy,9,9,C.sd3);el(0,dy,8,8,C.rd);el(0,dy,7,7,C.sd)}
 else{el(0,dy,8,8,C.g2);el(0,dy,7,7,C.sd);el(0,dy,5,5,C.sd2);el(0,dy,3,3,C.sd3);rc(-3,dy-4,2,1,"#ffffff")}
 if(P.pat==="laser"||P.beam){const k=P.beam?1:P.p;el(0,dy,2+R(k*3),2+R(k*3),"#ffffff")}
 rc(-3,-67+bob,7,2,C.g1);rc(-4,-66+bob,9,1,C.g2);                 /* dudukan cakram */
 rc(6,-70+bob,2,5,C.g1);rc(6,-72+bob,3,3,C.g1);rc(8,-71+bob,1,1,C.rd);rc(5,-69+bob,1,3,C.g2); /* kobra uraeus */
 return}

function glow(P){if(P.ec)return glowEc(P);
 const t=P.t,f=.5+.5*Math.sin(t*4),bob=R(Math.sin(t*2.2)*1.5),a=[];
 const k=P.pat==="laser"?(P.beam?1:P.p):0;
 a.push({x:0,y:-73+bob,r:34+k*18+f*3,rgb:"255,150,40",a:.5+.25*k+.06*f});
 a.push({x:0,y:-73+bob,r:16+k*10,rgb:"255,235,160",a:.4+.3*k});
 a.push({x:0,y:-36,r:52,rgb:"255,120,30",a:.2+.06*f});
 if(P.pat==="meteor"&&P.p>0)a.push({x:18,y:-76,r:20+P.p*14,rgb:"255,110,20",a:.55*P.p});
 if(P.pat==="fireball"&&P.p>0)a.push({x:31,y:-49,r:12+P.p*10,rgb:"255,140,30",a:.5*P.p});
 if(k>0)a.push({x:32,y:-50,r:10+k*10,rgb:"255,240,170",a:.6*k});
 for(const o of a){o.x*=K;o.y*=K;o.r*=K}
 return a}
function render(P,fl){C=P.ec?C1:C0;
 X.globalAlpha=1;X.clearRect(0,0,W,H);ra(P);X.globalAlpha=1;
 XO.globalCompositeOperation="source-over";XO.clearRect(0,0,W,H);
 for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])XO.drawImage(A,dx,dy);
 XO.globalCompositeOperation="source-in";XO.fillStyle=C.dk;XO.fillRect(0,0,W,H);
 XO.globalCompositeOperation="source-over";XO.drawImage(A,0,0);
 if(fl>.02){XO.globalCompositeOperation="source-atop";XO.fillStyle="rgba(255,255,255,"+Math.min(1,fl)+")";XO.fillRect(0,0,W,H);XO.globalCompositeOperation="source-over"}
 return glow(P)}
function pose(b){
 const s=S&&S.b===b?S:null;
 return{ec:b.phase>=1,t:b.game.time,pat:b.pattern,mv:!!(b.anim&&b.anim.name==="move"),
  p:b.state==="windup"&&b.windTotal>0?cl(1-b.stateT/b.windTotal,0,1):0,beam:!!(s&&s.beam)}}
function blit(c,x,y,right,alpha,gl){
 c.save();c.globalAlpha=Math.max(0,alpha);c.translate(R(x),R(y));if(!right)c.scale(-1,1);
 if(gl){c.globalCompositeOperation="lighter";
  for(const o of gl){const gr=c.createRadialGradient(o.x,o.y,1,o.x,o.y,o.r);gr.addColorStop(0,"rgba("+o.rgb+","+o.a+")");gr.addColorStop(1,"rgba("+o.rgb+",0)");c.fillStyle=gr;c.fillRect(o.x-o.r,o.y-o.r,o.r*2,o.r*2)}
  c.globalCompositeOperation="source-over"}
 c.drawImage(O,-OX,-OY);c.restore()}
function sprite(c,b,alpha,sx){
 const P=pose(b),gl=render(P,b.flash);blit(c,b.x+sx,b.y,b.faceRight,alpha,gl);return true}
function preview(c,id,frame){
 if(id!=="bossLv8")return false;
 const P={t:1+frame*.45,pat:null,mv:false,p:0,beam:false};
 render(P,0);c.imageSmoothingEnabled=true;c.drawImage(O,OX-28,OY-70,56,56,0,0,32,32);c.imageSmoothingEnabled=false;return true}

/* ================= STATE ================= */
function release(){
 S=null;if(nm)nm.classList.remove("on");
 const bo=document.getElementById("boss");if(bo)bo.classList.remove("ra")}
function st(b){if(!S||S.b!==b){release();S={b,g:b.game,t:0,cd:{laser:CFG.laser.first,meteor:CFG.meteor.first,wave:CFG.wave.first,eclipse:CFG.eclipse.first},vol:0,beam:null,met:[],burn:[],parts:[],fx:[],say:0,ec:0,ring:[],crat:[],fl:-9,wgap:0}}return S}
function hook(g){
 if(hooked===g)return;hooked=g;
 g.events.on("bossDie",release);g.events.on("levelStart",release);
 g.events.on("state",()=>{if(g.state!=="playing"&&g.state!=="paused")release()})}
function ensureDom(){
 if(!nm||!nm.isConnected){nm=document.createElement("div");nm.id="ra-name";document.body.appendChild(nm)}
 const bo=document.getElementById("boss");
 if(bo&&!bo.querySelector(".ra-ph")){
  const p=document.createElement("div");p.className="ra-ph";p.innerHTML='<span class="p1 on">PHASE 1 · SUN GOD</span><span class="p2">PHASE 2 · SOLAR ECLIPSE</span>';bo.appendChild(p);
  const br=bo.querySelector(".bar.boss");if(br&&!br.querySelector(".rtick")){const ti=document.createElement("i");ti.className="rtick";br.appendChild(ti)}
  const s=document.createElement("div");s.className="ra-st";bo.appendChild(s)}}
function say(a,b){if(!nm)return;nm.classList.toggle("ec",!!(S&&S.ec));nm.innerHTML=a+(b?"<small>"+b+"</small>":"");nm.classList.add("on");clearTimeout(nmT);nmT=setTimeout(()=>nm&&nm.classList.remove("on"),1300)}
const segDist=(px,py,ax,ay,a,len)=>{const dx=Math.cos(a),dy=Math.sin(a),t=cl((px-ax)*dx+(py-ay)*dy,0,len);return Math.hypot(px-(ax+dx*t),py-(ay+dy*t))};

/* ================= TICK (dipanggil dari It.update) ================= */
function tick(b,dt){
 if(b.state==="dying"){if(S&&S.b===b)release();return}
 const g=b.game;hook(g);ensureDom();const s=st(b);
 const spawn=b.state==="spawn";
 s.t+=dt;
 if(b.phase>=1&&!s.ec)enterEclipse(b,s);
 stepEc(b,g,s,dt);
 if(!spawn){const k=(b.cdMul||1)*(window.__dAs||1);for(const n in s.cd)s.cd[n]=Math.max(0,s.cd[n]-dt*k)}
 const Lz=CFG.laser;
 /* pembidikan laser: garis telegraph mengikuti hero lalu terkunci */
 if(b.state==="windup"&&b.pattern==="laser"&&b.teles[0]&&b.windTotal>0){
  const z=b.teles[0],p=1-b.stateT/b.windTotal;
  if(p<Lz.lock){const T=g.nearestHero(b.x,b.y);if(T){const want=Math.atan2((T.y-4)-(b.y-Lz.oy),T.x-b.x);z.angle+=cl(wrap(want-z.angle),-Lz.track*dt,Lz.track*dt)}}}
 /* laser aktif */
 if(s.beam){const bm=s.beam;bm.t+=dt;
  const T=g.nearestHero(b.x,b.y);
  if(T){const want=Math.atan2((T.y-4)-(b.y-Lz.oy),T.x-b.x);bm.a+=cl(wrap(want-bm.a),-Lz.turn*dt,Lz.turn*dt)}
  bm.tk-=dt;
  if(bm.tk<=0){bm.tk=Lz.tick;const ox=b.x,oy=b.y-Lz.oy;
   for(const h of alive(g))if(segDist(h.x,h.y-4,ox,oy,bm.a,Lz.len)<=Lz.width/2+h.r)h.takeDamage(dmg(b,h,Lz.mult),ox,oy)}
  if(Math.random()<dt*70){const d=rnd(10,Lz.len*.9);s.parts.push({x:b.x+Math.cos(bm.a)*d,y:b.y-Lz.oy+Math.sin(bm.a)*d+rnd(-4,4),vx:rnd(-8,8),vy:-rnd(10,26),t:0,l:rnd(.3,.6),k:1})}
  if(bm.t>=Lz.dur)s.beam=null}
 /* meteor */
 for(let i=s.met.length-1;i>=0;i--){const m=s.met[i];m.t+=dt;
  if(!m.hit&&m.t>=m.fall){m.hit=1;const r=CFG.meteor.r;
   for(const h of alive(g))if(Math.hypot(h.x-m.x,h.y-m.y)<=r+h.r)h.takeDamage(dmg(b,h,CFG.meteor.mult),m.x,m.y);
   g.fx.ring(m.x,m.y,"#ff6a14",r+8,.45);g.fx.ring(m.x,m.y,"#ffe08a",r*.6,.3);g.fx.burst(m.x,m.y-4,"#ff9a2a",10);g.fx.burst(m.x,m.y-6,"#ffe08a",5);
   g.camera.shake(2,.18);ev(g,"slam");
   s.burn.push({x:m.x,y:m.y,r:r*CFG.meteor.burn.rs,t:0,tk:CFG.meteor.burn.tick});
   for(let k=0;k<8;k++)s.parts.push({x:m.x+rnd(-r*.6,r*.6),y:m.y+rnd(-4,4),vx:rnd(-14,14),vy:-rnd(18,46),t:0,l:rnd(.4,.9),k:2})}
  if(m.t>=m.fall+.4)s.met.splice(i,1)}
 /* api membara */
 for(let i=s.burn.length-1;i>=0;i--){const z=s.burn[i],B=CFG.meteor.burn;z.t+=dt;
  if(z.t<B.dur){z.tk-=dt;if(z.tk<=0){z.tk=B.tick;for(const h of alive(g))if(Math.hypot(h.x-z.x,h.y-z.y)<=z.r+h.r)h.takeDamage(dmg(b,h,B.mult),z.x,z.y)}
   if(Math.random()<dt*14)s.parts.push({x:z.x+rnd(-z.r,z.r)*.8,y:z.y+rnd(-z.r,z.r)*.4,vx:rnd(-3,3),vy:-rnd(10,24),t:0,l:rnd(.4,.8),k:2})}
  if(z.t>=B.dur+.5)s.burn.splice(i,1)}
 /* ember aura */
 if(!spawn&&Math.random()<dt*22)s.parts.push({x:b.x+rnd(-14,14),y:b.y-rnd(0,60),vx:rnd(-5,5),vy:-rnd(12,30),t:0,l:rnd(.7,1.4),k:s.ec?3:0});
 for(let i=s.parts.length-1;i>=0;i--){const p=s.parts[i];p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t>p.l)s.parts.splice(i,1)}
 if(s.parts.length>160)s.parts.splice(0,s.parts.length-160);
 for(let i=s.fx.length-1;i>=0;i--){s.fx[i].t+=dt;if(s.fx[i].t>=s.fx[i].life)s.fx.splice(i,1)}
 /* HUD */
 const bo=document.getElementById("boss");
 if(bo&&g.boss===b){bo.classList.add("ra");const tg=bo.querySelector(".ra-st");
  if(tg){const f=n=>s.cd[n]<=0?"SIAP":Math.ceil(s.cd[n])+"s",tx=s.ec?"WAVE "+f("wave")+" · ECLIPSE "+f("eclipse"):"LASER "+f("laser")+" · METEOR "+f("meteor");
   if(tg.textContent!==tx)tg.textContent=tx}
  const q1=bo.querySelector(".ra-ph .p1"),q2=bo.querySelector(".ra-ph .p2");if(q1)q1.classList.toggle("on",!s.ec);if(q2)q2.classList.toggle("on",!!s.ec)}}

/* ================= PEMILIHAN POLA / TELEGRAPH / EKSEKUSI ================= */
function choose(b){
 const s=st(b),g=b.game,hs=alive(g);if(!hs.length)return null;
 const last=b.lastPattern,ready=[];
 if(b.phase>=1){const w=s.cd.wave<=0,e=s.cd.eclipse<=0;let p;
  if(w&&!e)p="solarwave";else if(e&&!w)p="eclipse";else p=Math.random()<.5?"solarwave":"eclipse";
  if(p===last)p=p==="solarwave"?"eclipse":"solarwave";
  if(p==="solarwave")s.cd.wave=CFG.wave.cd;else s.cd.eclipse=CFG.eclipse.cd;
  return p}
 if(s.cd.laser<=0&&last!=="laser")ready.push("laser");
 if(s.cd.meteor<=0&&last!=="meteor")ready.push("meteor");
 let p="fireball";
 if(ready.length&&Math.random()<.85)p=ready[Math.floor(Math.random()*ready.length)];
 if(p==="laser")s.cd.laser=CFG.laser.cd;else if(p==="meteor")s.cd.meteor=CFG.meteor.cd;else s.vol=CFG.fire.volleys-1;
 return p}
function build(b,p,e){
 const g=b.game,s=st(b),hs=alive(g).sort((u,v)=>Math.hypot(u.x-b.x,u.y-b.y)-Math.hypot(v.x-b.x,v.y-b.y));
 const T=hs[0]||e,a=T?Math.atan2(T.y-b.y,T.x-b.x):0;
 if(p==="fireball"){const o=[],F=CFG.fire;
  if(s.vol>0&&hs.length>=2){for(const h of hs.slice(0,3))o.push({kind:"line",x:b.x,y:b.y-10,angle:Math.atan2(h.y+(h.vy||0)*.25-(b.y-10),h.x+(h.vx||0)*.25-b.x),length:F.range,width:4})}
  else{const n=s.vol>0?F.small:F.big;for(let i=0;i<n;i++)o.push({kind:"line",x:b.x,y:b.y-10,angle:a+(i-(n-1)/2)*F.spread,length:F.range,width:4})}
  return o}
 if(p==="laser"){const L=CFG.laser;return[{kind:"line",x:b.x,y:b.y-L.oy,angle:T?Math.atan2((T.y-4)-(b.y-L.oy),T.x-b.x):0,length:L.len,width:L.width}]}
 if(p==="meteor"){const M=CFG.meteor,o=[],n=Math.min(M.max,Math.max(2,hs.length*M.per));
  for(let i=0;i<n;i++){const h=hs[i%hs.length],j=i>=hs.length?rnd(18,40):0,ang=rnd(0,TAU);
   let x=h.x+(h.vx||0)*.35+Math.cos(ang)*j,y=h.y+(h.vy||0)*.35+Math.sin(ang)*j;
   if(!walk(g,x,y,3)){x=h.x;y=h.y}
   o.push({kind:"circle",x,y,r:M.r})}
  return o}
 if(p==="solarwave"){const Tp=g.player&&!g.player.dead?g.player:T;s.wgap=Tp?Math.atan2(Tp.y-b.y,Tp.x-b.x):0;
  return[{kind:"circle",x:b.x,y:b.y,r:34}]}
 if(p==="eclipse"){const E=CFG.eclipse,Tp=g.player&&!g.player.dead?g.player:T,o=[];if(!Tp)return o;
  const n=b.hpRatio<.25?2:1;
  for(let i=0;i<n;i++){const h=i===0?Tp:(hs.find(u=>u!==Tp)||Tp),j=i>0&&h===Tp?rnd(30,50):0,an=rnd(0,TAU);
   let x=h.x+(h.vx||0)*.3+Math.cos(an)*j,y=h.y+(h.vy||0)*.3+Math.sin(an)*j;if(!walk(g,x,y,3)){x=h.x;y=h.y}
   o.push({kind:"circle",x,y,r:E.R})}
  return o}
 return null}
function fire(b,tg){
 const p=b.pattern;if(p!=="fireball"&&p!=="laser"&&p!=="meteor"&&p!=="solarwave"&&p!=="eclipse")return false;
 const g=b.game,s=st(b);
 if(p==="fireball"){ev(g,"bolt");const F=CFG.fire;
  for(const z of b.teles)g.enemyProjectiles.spawn({x:b.x+Math.cos(z.angle)*6,y:b.y-10,angle:z.angle,speed:F.speed,range:F.range,atk:b.atk,mult:F.mult,hitR:F.hitR,kind:"orb",color:F.col,glow:F.glow});
  g.fx.ring(b.x,b.y-14,"#ff6a14",20,.3);g.fx.burst(b.x,b.y-14,"#ffe08a",6);
  if(s.vol===CFG.fire.volleys-1)say("SUN BARRAGE!","");
  b.teles=[];b.tele=null;
  if(s.vol>0){s.vol--;b.windUp("fireball",g.nearestHero(b.x,b.y),.6)}else b.finish(F.recover);return true}
 if(p==="laser"){const z=b.teles[0],L=CFG.laser;ev(g,"charge");
  s.beam={t:0,a:z?z.angle:0,tk:.05};
  g.fx.ring(b.x,b.y-L.oy,"#ffe08a",26,.4);g.fx.burst(b.x,b.y-L.oy,"#ffffff",8);g.camera.shake(2,.25);
  say("SOLAR LASER!","");b.teles=[];b.tele=null;b.finish(L.recover);return true}
 if(p==="solarwave"){ev(g,"slam");const WV=CFG.wave,n=b.hpRatio<.25?WV.n2:WV.n,sg=Math.random()<.5?-1:1,GO=[0,1,-1,1.7];
  for(let i=0;i<n;i++)s.ring.push({r:WV.r0,t:-i*WV.int,a:s.wgap+sg*GO[i],hit:new Set(),ox:b.x,oy:b.y});
  g.fx.ring(b.x,b.y,"#ff1a3a",30,.5);g.fx.burst(b.x,b.y-10,"#ff6a3a",8);g.camera.shake(3,.3);say("SOLAR WAVE!","");
  b.teles=[];b.tele=null;b.finish(CFG.wave.recover);return true}
 if(p==="eclipse"){ev(g,"slam");ev(g,"summon");
  for(const z of b.teles)impact(g,b,s,z.x,z.y,z.r);
  g.camera.shake(5,.45);say("TOTAL ECLIPSE!","");
  b.teles=[];b.tele=null;b.finish(CFG.eclipse.recover);return true}
 /* meteor */
 ev(g,"summon");const M=CFG.meteor;
 b.teles.forEach((z,i)=>s.met.push({x:z.x,y:z.y,t:-i*M.stagger,fall:M.fall,hit:0}));
 g.fx.ring(b.x,b.y-30,"#ff6a14",24,.4);g.camera.shake(2,.3);say("METEOR CALL!","");
 b.teles=[];b.tele=null;b.finish(M.recover);return true}
/* telegraph persisten agar AI hero menghindari laser, meteor yang jatuh, dan api membara */
function tele(b,a){
 if(!S||S.b!==b)return a;
 const o=a.slice(),L=CFG.laser;
 if(S.beam)o.push({kind:"line",x:b.x,y:b.y-L.oy,angle:S.beam.a,length:L.len,width:L.width});
 for(const m of S.met)if(!m.hit)o.push({kind:"circle",x:m.x,y:m.y,r:CFG.meteor.r});
 for(const z of S.burn)if(z.t<CFG.meteor.burn.dur)o.push({kind:"circle",x:z.x,y:z.y,r:z.r});
 for(const r of S.ring){if(r.t<0)continue;
  for(const h of alive(b.game)){const d=Math.hypot(h.x-r.ox,h.y-r.oy);if(d<1||Math.abs(d-r.r)>42)continue;
   const an=Math.atan2(h.y-r.oy,h.x-r.ox);if(Math.abs(wrap(an-r.a))>CFG.wave.gap/2)o.push({kind:"circle",x:r.ox+Math.cos(an)*r.r,y:r.oy+Math.sin(an)*r.r,r:14})}}
 return o}

/* ================= VISUAL DUNIA ================= */
function ground(c,b){
 if(!S||S.b!==b)return;const t=b.game.time,x=R(b.x),y=R(b.y);
 c.save();
 c.fillStyle=S.ec?"rgba(90,0,12,.55)":"rgba(120,50,0,.45)";c.beginPath();c.ellipse(x,y+1,24,9,0,0,TAU);c.fill();
 c.strokeStyle=S.ec?"rgba(255,40,60,.6)":"rgba(255,190,60,.55)";c.lineWidth=1;
 for(let i=0;i<2;i++){c.beginPath();c.ellipse(x,y+1,26+i*7+Math.sin(t*3+i)*1.5,(26+i*7)*.38,0,t*.5*(i?-1:1),t*.5*(i?-1:1)+TAU*.7);c.stroke()}
 /* ankh/sinar matahari di tanah saat memanggil meteor atau mengisi laser */
 if(b.state==="windup"&&(b.pattern==="meteor"||b.pattern==="laser")){
  const p=cl(1-b.stateT/b.windTotal,0,1),r=16+p*22;c.strokeStyle="rgba(255,220,120,"+(.5+.4*p).toFixed(2)+")";
  c.beginPath();c.arc(x,y-20,r,0,TAU);c.stroke();
  for(let i=0;i<12;i++){const a=i*TAU/12+t*(b.pattern==="meteor"?1.4:.6);c.beginPath();c.moveTo(x+Math.cos(a)*(r+2),y-20+Math.sin(a)*(r+2));c.lineTo(x+Math.cos(a)*(r+5+p*3),y-20+Math.sin(a)*(r+5+p*3));c.stroke()}}
 /* bekas ledakan dan api membara */
 for(const z of S.burn){const B=CFG.meteor.burn,u=z.t/B.dur,live=u<1,fa=live?1:Math.max(0,1-(z.t-B.dur)/.5);
  c.globalAlpha=.55*fa;c.fillStyle="#2a0d02";c.beginPath();c.ellipse(R(z.x),R(z.y),z.r+3,(z.r+3)*.55,0,0,TAU);c.fill();
  if(live){c.globalAlpha=.8*fa;for(let i=0;i<9;i++){const a=i*TAU/9+z.t*.7,d=z.r*.7*((i*37)%10/10+.2),fx=R(z.x+Math.cos(a)*d),fy=R(z.y+Math.sin(a)*d*.55),h=2+R(Math.abs(Math.sin(t*14+i*2.1))*3);
    c.fillStyle="#ff6a14";c.fillRect(fx-1,fy-h,3,h);c.fillStyle="#ffb030";c.fillRect(fx,fy-h+1,1,h-1)}}}
 c.globalAlpha=1;
 /* bayangan meteor yang mendekat */
 for(const m of S.met){if(m.hit||m.t<0)continue;const u=m.t/m.fall,r=CFG.meteor.r*(.35+.65*u);
  c.fillStyle="rgba(255,106,20,"+(.12+.22*u).toFixed(2)+")";c.beginPath();c.ellipse(R(m.x),R(m.y),r,r*.55,0,0,TAU);c.fill();
  c.strokeStyle="rgba(255,200,90,"+(.45+.4*u).toFixed(2)+")";c.beginPath();c.ellipse(R(m.x),R(m.y),CFG.meteor.r,CFG.meteor.r*.55,0,0,TAU);c.stroke()}
 c.restore()}
function body(c,b,alpha){
 if(!S||S.b!==b)return;c.save();
 for(const p of S.parts){const f=1-p.t/p.l;c.globalAlpha=alpha*f*.9;
  c.fillStyle=p.k===3?(p.t%.2<.1?"#ff2a3a":"#ff9a7a"):p.k===1?"#fff6c0":p.k===2?(p.t%.2<.1?"#ff6a14":"#ffb030"):(p.t%.2<.1?"#ffb030":"#ffe08a");
  c.fillRect(R(p.x),R(p.y),p.k?2:1,p.k?2:1)}
 c.restore()}
/* sebelum lighting: meteor jatuh + jejak bola api */
function draw(c,g){
 if(!S||!S.b||g.boss!==S.b)return;const s=S,t=g.time;
 for(const m of s.met){if(m.hit||m.t<0)continue;const u=m.t/m.fall,h=(1-u)*150,sx=m.x+(1-u)*58,sy=m.y-h;
  c.save();
  for(let i=1;i<=7;i++){const k=i/7,tx=sx+k*9,ty=sy-k*22;c.globalAlpha=(1-k)*.8;c.fillStyle=i%2?"#ff6a14":"#ffb030";const r=Math.max(1,5-i*.6);c.fillRect(R(tx-r),R(ty-r),R(r*2),R(r*2))}
  c.globalAlpha=1;c.translate(R(sx),R(sy));c.rotate(t*5+m.x);
  c.fillStyle="#3a1a0a";c.fillRect(-5,-5,10,10);c.fillStyle="#6b3414";c.fillRect(-4,-4,6,6);c.fillStyle="#ff6a14";c.fillRect(-5,-1,3,3);c.fillRect(2,-5,3,3);c.fillStyle="#ffe08a";c.fillRect(-1,-1,2,2);
  c.restore()}
 /* jejak bola api */
 const L=g.enemyProjectiles&&g.enemyProjectiles.list;
 if(L){c.save();for(const p of L){if(p.color!==FIRE_COL)continue;const a=Math.atan2(p.vy,p.vx);
  for(let i=1;i<=6;i++){const k=i/6;c.globalAlpha=(1-k)*.7;c.fillStyle=i%2?"#ff6a14":"#ffb030";const r=Math.max(1,4-i*.5);
   c.fillRect(R(p.x-Math.cos(a)*i*3.2-r),R(p.y-Math.sin(a)*i*3.2-6-r+Math.sin(t*20+i)*.8),R(r*2),R(r*2))}
  c.globalAlpha=1;c.fillStyle="#ff6a14";c.fillRect(R(p.x)-4,R(p.y-6)-4,8,8);c.fillStyle="#ffb030";c.fillRect(R(p.x)-3,R(p.y-6)-3,6,6);c.fillStyle="#fff0a0";c.fillRect(R(p.x)-1,R(p.y-6)-1,3,3)}
  c.restore()}}
/* setelah lighting: cahaya aditif laser, bola api, dan meteor (tetap terang meski ruangan gelap) */
function topP1(c,g){
 if(!S||!S.b||g.boss!==S.b)return;const s=S,b=s.b,t=g.time;
 c.save();c.globalCompositeOperation="lighter";
 const L=CFG.laser;
 if(s.beam){const bm=s.beam,ox=R(b.x),oy=R(b.y-L.oy),u=bm.t/L.dur,ramp=Math.min(1,bm.t/.12)*(u>.85?1-(u-.85)/.15:1),w=L.width*ramp;
  c.translate(ox,oy);c.rotate(bm.a);
  let gr=c.createLinearGradient(0,-w,0,w);gr.addColorStop(0,"rgba(255,110,20,0)");gr.addColorStop(.35,"rgba(255,150,40,.55)");gr.addColorStop(.5,"rgba(255,235,170,.95)");gr.addColorStop(.65,"rgba(255,150,40,.55)");gr.addColorStop(1,"rgba(255,110,20,0)");
  c.fillStyle=gr;c.fillRect(0,-w,L.len,w*2);
  c.fillStyle="rgba(255,255,255,"+(.75*ramp).toFixed(2)+")";c.fillRect(0,-w*.18,L.len,w*.36);
  for(let i=0;i<12;i++){const x=((i*23+t*160)%L.len);c.fillStyle="rgba(255,240,180,.8)";c.fillRect(R(x),R(Math.sin(i*5+t*30)*w*.45),3,1)}
  }
 c.restore();
 c.save();c.globalCompositeOperation="lighter";
 if(s.beam){const f=Math.min(1,s.beam.t/.12);const gr=c.createRadialGradient(b.x,b.y-L.oy,1,b.x,b.y-L.oy,26);gr.addColorStop(0,"rgba(255,245,200,"+(.8*f).toFixed(2)+")");gr.addColorStop(1,"rgba(255,140,30,0)");c.fillStyle=gr;c.fillRect(b.x-26,b.y-L.oy-26,52,52)}
 const PL=g.enemyProjectiles&&g.enemyProjectiles.list;
 if(PL)for(const p of PL){if(p.color!==FIRE_COL)continue;const gr=c.createRadialGradient(p.x,p.y-6,1,p.x,p.y-6,13);gr.addColorStop(0,"rgba(255,170,60,.7)");gr.addColorStop(1,"rgba(255,90,10,0)");c.fillStyle=gr;c.fillRect(p.x-13,p.y-19,26,26)}
 for(const m of s.met){if(m.hit){const u=(m.t-m.fall)/.4;if(u>=0&&u<1){const r=CFG.meteor.r*(1+u*1.4),gr=c.createRadialGradient(m.x,m.y-2,1,m.x,m.y-2,r);gr.addColorStop(0,"rgba(255,230,150,"+(.85*(1-u)).toFixed(2)+")");gr.addColorStop(1,"rgba(255,90,10,0)");c.fillStyle=gr;c.fillRect(m.x-r,m.y-2-r,r*2,r*2)}continue}
  if(m.t<0)continue;const u=m.t/m.fall,sx=m.x+(1-u)*58,sy=m.y-(1-u)*150,gr=c.createRadialGradient(sx,sy,1,sx,sy,22);gr.addColorStop(0,"rgba(255,200,90,.8)");gr.addColorStop(1,"rgba(255,90,10,0)");c.fillStyle=gr;c.fillRect(sx-22,sy-22,44,44)}
 c.restore()}

/* ================= PHASE 2 — SOLAR ECLIPSE ================= */
const QM={"#ffe9a0":"#9a6a7a","#f08a14":"#7a1a2a","#b8560a":"#4a0a16","#7a3204":"#240408","#e9cf9a":"#6a4a5a","#d9ab6a":"#7a4a5a"};
function glowEc(P){
 const t=P.t,f=.5+.5*Math.sin(t*5),bob=R(Math.sin(t*2.2)*1.5),a=[
  {x:0,y:-73+bob,r:30+f*4,rgb:"255,30,50",a:.55+.08*f},{x:0,y:-36,r:60,rgb:"220,20,40",a:.28+.08*f},{x:0,y:-8,r:34,rgb:"160,10,30",a:.3}];
 if((P.pat==="solarwave"||P.pat==="eclipse")&&P.p>0)a.push({x:18,y:-76,r:18+P.p*18,rgb:"255,60,60",a:.6*P.p});
 for(const o of a){o.x*=K;o.y*=K;o.r*=K}
 return a}
/* kejadian saat HP <= 50%: arena mulai gelap, pola Phase 1 dihentikan */
function enterEclipse(b,s){
 const g=b.game;s.ec=1;s.beam=null;s.met.length=0;s.vol=0;s.fl=g.time;
 s.cd.wave=CFG.wave.first;s.cd.eclipse=CFG.eclipse.first;
 g.fx.ring(b.x,b.y-20,"#ff1a3a",90,.9);g.fx.ring(b.x,b.y-20,"#ffd0d8",50,.6);g.fx.burst(b.x,b.y-30,"#ff1a3a",16);
 g.camera.shake(4,.5);say("SOLAR ECLIPSE","PHASE 2")}
function impact(g,b,s,x,y,r){
 const E=CFG.eclipse;
 for(const h of alive(g))if(Math.hypot(h.x-x,h.y-y)<=r+h.r)h.takeDamage(dmg(b,h,E.mult,E.cap),x,y);
 g.fx.ring(x,y,"#ff1a3a",r+12,.55);g.fx.ring(x,y,"#ffd0d8",r*.6,.35);g.fx.ring(x,y,"#7a0a1a",r*1.2,.8);
 g.fx.burst(x,y-6,"#ff1a3a",14);g.fx.burst(x,y-6,"#ffd0d8",6);
 for(let i=0;i<E.flares;i++)g.enemyProjectiles.spawn({x,y,angle:i*TAU/E.flares+rnd(-.1,.1),speed:E.fspeed,range:E.frange,atk:b.atk,mult:E.fmult,hitR:3,kind:"orb",color:"#ff1a3a",glow:"#ffd0d8"});
 s.crat.push({x,y,r,t:0});s.fl=g.time}
function stepEc(b,g,s,dt){
 const WV=CFG.wave;
 for(let i=s.ring.length-1;i>=0;i--){const m=s.ring[i];m.t+=dt;if(m.t<0)continue;
  m.r+=WV.speed*dt;
  for(const h of alive(g)){if(m.hit.has(h))continue;
   if(Math.abs(Math.hypot(h.x-m.ox,h.y-m.oy)-m.r)>WV.w/2+h.r)continue;
   if(Math.abs(wrap(Math.atan2(h.y-m.oy,h.x-m.ox)-m.a))<=WV.gap/2)continue;
   if(h.takeDamage(dmg(b,h,WV.mult),m.ox,m.oy))m.hit.add(h)}
  if(Math.random()<dt*50){const a=m.a+WV.gap/2+Math.random()*(TAU-WV.gap);s.parts.push({x:m.ox+Math.cos(a)*m.r,y:m.oy+Math.sin(a)*m.r,vx:rnd(-6,6),vy:-rnd(8,20),t:0,l:rnd(.3,.6),k:3})}
  if(m.r>WV.max)s.ring.splice(i,1)}
 for(let i=s.crat.length-1;i>=0;i--){s.crat[i].t+=dt;if(s.crat[i].t>3)s.crat.splice(i,1)}}

/* arena gelap: lapisan gelap layar dengan lubang cahaya di sekitar hero dan boss (fade in/out) */
const DKc=document.createElement("canvas"),DX=DKc.getContext("2d");
let dk=0,dkT=0;
function drawDark(c,g,s){
 const w=c.canvas.width,h=c.canvas.height,cam=g.camera,nx=-Math.round(cam.x)+cam.ox,ny=-Math.round(cam.y)+cam.oy,D=CFG.dark;
 if(DKc.width!==w||DKc.height!==h){DKc.width=w;DKc.height=h}
 DX.globalCompositeOperation="source-over";DX.globalAlpha=1;DX.clearRect(0,0,w,h);
 DX.fillStyle="rgba(6,0,12,"+(D.a*dk).toFixed(3)+")";DX.fillRect(0,0,w,h);
 DX.globalCompositeOperation="destination-out";
 const hole=(x,y,r,a)=>{x+=nx;y+=ny;const gr=DX.createRadialGradient(x,y,r*.15,x,y,r);
  gr.addColorStop(0,"rgba(0,0,0,"+a+")");gr.addColorStop(.6,"rgba(0,0,0,"+(a*.7).toFixed(2)+")");gr.addColorStop(1,"rgba(0,0,0,0)");
  DX.fillStyle=gr;DX.fillRect(x-r,y-r,r*2,r*2)};
 for(const hr of g.heroes)if(!hr.dead)hole(hr.x,hr.y-6,D.hero,1);
 if(s)hole(s.b.x,s.b.y-30,D.boss,.85);
 c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation="source-over";c.drawImage(DKc,0,0);
 const gr=c.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.hypot(w,h)*.55);
 gr.addColorStop(0,"rgba(120,0,15,0)");gr.addColorStop(1,"rgba(120,0,15,"+(.35*dk).toFixed(3)+")");
 c.fillStyle=gr;c.fillRect(0,0,w,h);c.restore()}
/* bahaya Phase 2 digambar di atas kegelapan (aditif) agar tetap terbaca */
function hazards(c,g,s){
 const b=s.b,t=g.time,WV=CFG.wave;
 c.save();
 for(const z of s.crat){const f=1-z.t/3;c.globalAlpha=.5*f;c.fillStyle="#1a0008";c.beginPath();c.arc(R(z.x),R(z.y),z.r*.95,0,TAU);c.fill();
  c.strokeStyle="#ff2a3a";c.lineWidth=1;c.beginPath();c.arc(R(z.x),R(z.y),z.r*(.9+.05*Math.sin(t*10)),0,TAU);c.stroke()}
 c.globalAlpha=1;
 if(b.state==="windup"&&b.windTotal>0){const p=cl(1-b.stateT/b.windTotal,0,1);
  if(b.pattern==="eclipse")for(const z of b.teles){const x=R(z.x),y=R(z.y);
   c.globalCompositeOperation="source-over";c.globalAlpha=.4*p;c.fillStyle="#05000a";c.beginPath();c.arc(x,y,z.r*.6*p,0,TAU);c.fill();
   c.globalCompositeOperation="lighter";c.globalAlpha=1;
   c.strokeStyle="rgba(255,50,60,"+(.55+.4*p).toFixed(2)+")";c.lineWidth=2;c.beginPath();c.arc(x,y,z.r,0,TAU);c.stroke();
   c.fillStyle="rgba(255,20,40,"+(.08+.22*p).toFixed(2)+")";c.beginPath();c.arc(x,y,z.r*p,0,TAU);c.fill();
   c.lineWidth=1;for(let i=0;i<24;i++){const a=i*TAU/24+t*.9,r1=z.r+2,r2=z.r+5+p*5+Math.sin(t*12+i)*1.5;
    c.beginPath();c.moveTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);c.lineTo(x+Math.cos(a)*r2,y+Math.sin(a)*r2);c.stroke()}}
  else if(b.pattern==="solarwave"){const a0=s.wgap,x=R(b.x),y=R(b.y);c.globalCompositeOperation="lighter";
   c.fillStyle="rgba(255,240,170,"+(.1+.18*p).toFixed(2)+")";c.beginPath();c.moveTo(x,y);c.arc(x,y,150,a0-WV.gap/2,a0+WV.gap/2);c.closePath();c.fill();
   c.strokeStyle="rgba(255,50,60,"+(.5+.4*p).toFixed(2)+")";c.lineWidth=2;c.beginPath();c.arc(x,y,14+p*26,0,TAU);c.stroke()}}
 c.globalCompositeOperation="lighter";
 for(const m of s.ring){if(m.t<0)continue;const fd=m.r>WV.max-40?cl((WV.max-m.r)/40,0,1):1,a0=m.a+WV.gap/2,a1=m.a-WV.gap/2+TAU;
  c.globalAlpha=fd;
  for(const[w,col]of[[WV.w+4,"rgba(255,30,40,.28)"],[WV.w-2,"rgba(255,110,60,.8)"],[2,"rgba(255,240,210,.95)"]]){c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.arc(R(m.ox),R(m.oy),m.r,a0,a1);c.stroke()}}
 c.restore();
 const fa=cl(1-(t-s.fl)/.5,0,1);
 if(fa>0){c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle="rgba(255,90,100,"+(.45*fa).toFixed(3)+")";c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore()}}
function top(c,g){
 const s=S&&S.b&&g.boss===S.b?S:null,dt=Math.min(.1,Math.max(0,g.time-dkT));dkT=g.time;
 dk+=cl((s&&s.ec?1:0)-dk,-dt*CFG.dark.out,dt*CFG.dark.in);
 if(dk>.01)drawDark(c,g,s);
 if(s&&s.ec)hazards(c,g,s);
 topP1(c,g)}

/* ================= INIT (rantai __initTag, pola modul lain) ================= */
const oi=window.__initTag;window.__initTag=function(g){if(oi)oi(g);try{hook(g);ensureDom()}catch(e){console.error("[Ra] init gagal",e)}};
window.__ra={tick,choose,build,fire,tele,ground,body,sprite,draw,top,preview,CFG,_render:render,_pose:ra,_O:O,get state(){return S}};
})();
});

/* >>> blok #27 [boss-set] */
HC.add(27,"boss-set",function(){
/* ===== BOSS LEVEL 9 — SET, GOD OF CHAOS (modul mandiri; hanya dipakai bossLv9) =====
   Dewa Mesir berkepala hewan Set (moncong melengkung, telinga tegak persegi), berpakaian kerajaan:
   nemes biru-emas, kerah usekh, shendyt, gelang emas, janggut palsu firaun, tongkat was berkepala Set.
   PHASE 1 — LORD OF THE STORM            PHASE 2 — CHAOS UNLEASHED (HP <= 50%: aura ungu, serangan lebih cepat & banyak)
     · SANDSTORM  : rentetan proyektil badai pasir. Volley awal = satu proyektil mengincar tiap hero, volley akhir = kipas
                    5 proyektil (7 di Phase 2) ke hero terdekat.
     · SAND TORNADO: lingkaran telegraph muncul di dekat hero; tornado pasir naik di sana, melayang pelan mengejar hero
                    dan memberi damage berkala saat disentuh. Maks 3 aktif (1 baru per cast, 2 di Phase 2).
     · CHAOS WAVE : gelombang energi berbentuk busur melesat ke arah hero (3 busur beruntun, 4 di Phase 2 dengan busur
                    samping). Bisa dihindari ke samping atau ditembus dengan dodge.
       · DESERT STORM: Set memanipulasi arena: badai pasir menyelimuti arena ±9 dtk. Pandangan menyempit (hanya sekitar
                    hero dan Set yang terlihat jelas); telegraph serangan tetap terbaca. Tidak memberi damage sendiri.
     · DESERT CALL : Set memanggil monster gurun (skeleton/mumi, pemanah) di sekitarnya untuk membantu menyerang
                    (2 per cast, 3 di Phase 2; batas jumlah aktif 3 / 5).
   Hook (patch kecil di kelas boss): tick, choose, build, fire, tele, ground, sprite, body, preview,
   Game.render (draw: tornado & jejak proyektil; top: cahaya aditif). Tidak mengubah boss/level lain.
   Mengikuti window.__dAs (kecepatan serangan kesulitan). */
(()=>{
"use strict";
const TAU=6.2832,R=Math.round,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const CFG={
 sand:{small:3,big:[5,7],spread:.2,speed:92,range:225,mult:.75,hitR:4,volleys:[2,3],recover:.95,col:"#e2b45a",glow:"#fff0b0",first:1.2,cd:[3.2,2.6]},
 tor:{first:4,cd:[11,8.5],r:15,life:5.5,speed:30,tick:.35,mult:.2,n:[1,2],max:3,rise:.5,recover:1.2},
 wave:{first:2.6,cd:[9,7],n:[3,4],int:.5,w:9,speed:125,max:235,half:.4,fan:.5,mult:.95,recover:1.3,r0:12},
 storm:{first:6,cd:[17,13],dur:[8.5,10.5],a:.6,hero:58,boss:64,in:.7,out:1},
 sum:{first:8,cd:[19,15],n:[2,3],max:[3,5],recover:1.3},
 cap:.32};
let S=null,nm=null,nmT=0,hooked=null;
const rnd=(a,b)=>a+Math.random()*(b-a),alive=g=>g.heroes.filter(h=>!h.dead),
 walk=(g,x,y,r)=>window.__towerDeps.walkable(g.map,x,y,r),ev=(g,p)=>g.events.emit("bossAttack",{pattern:p}),
 wrap=a=>{while(a>Math.PI)a-=TAU;while(a<-Math.PI)a+=TAU;return a},
 dmg=(b,h,m,cp)=>Math.max(1,Math.min(Math.round(b.atk*m*(100/(100+(h.def||0)*4))*(.92+Math.random()*.16)),Math.ceil(h.maxHp*(cp||CFG.cap))));
const SAND_COL=CFG.sand.col;

/* ================= PIXEL ART (buffer + outline, pola sama dengan boss lain) ================= */
const W=180,H=150,OX=90,OY=134;
const mk=()=>{const c=document.createElement("canvas");c.width=W;c.height=H;return c};
const A=mk(),O=mk(),X=A.getContext("2d"),XO=O.getContext("2d");X.imageSmoothingEnabled=XO.imageSmoothingEnabled=false;
const C0={sk:"#b04a30",sk2:"#74281a",sk3:"#d87a54",fh:"#8e3a22",fh2:"#4e1a10",fh3:"#c8643e",
 nm:"#1b2a6b",nm2:"#2f4fb0",g1:"#f2c14e",g2:"#c78a12",g3:"#fff0a0",gd:"#7a4f08",
 kw:"#f6edd6",kw2:"#d8c79c",rd:"#c0301a",tq:"#2fb5a6",lp:"#2a56c6",cp:"#6e1420",cp2:"#8e2230",
 sd:"#e2b45a",sd2:"#b0802e",sd3:"#fff0b0",en:"#ff8a3a",en2:"#ff5a2a",en3:"#ffe9b0",ey:"#ff3a2a",dk:"#1a0905",tx:"#f0e8d0"};
const C1={sk:"#6a2a5a",sk2:"#3a1038",sk3:"#9a4a8a",fh:"#4a1a4a",fh2:"#1e0820",fh3:"#8a3a7a",
 nm:"#2a0a4a",nm2:"#6a2ab0",g1:"#e0a0ff",g2:"#8a3ac0",g3:"#fff0ff",gd:"#3a1060",
 kw:"#3a2a4a",kw2:"#241838",rd:"#ff2a6a",tq:"#c04aff",lp:"#7a2ad0",cp:"#2a0a3a",cp2:"#4a1260",
 sd:"#b080e0",sd2:"#6a3aa8",sd3:"#f0d8ff",en:"#c06bff",en2:"#ff3a8a",en3:"#fff0ff",ey:"#ff2a8a",dk:"#0c0414",tx:"#e8d8f0"};
let C=C0;
const K=.7;
const rc=(x,y,w,h,c)=>{if(w<=0||h<=0)return;X.fillStyle=c;X.fillRect(OX+R(x*K),OY+R(y*K),Math.max(1,R(w*K)),Math.max(1,R(h*K)))};
const hf=(rx,ry,d)=>{const k=Math.sqrt(Math.max(0,1-d*d/((ry+.6)*(ry+.6))));return R(rx*k+.2)};
const el=(cx,cy,rx,ry,c)=>{cx=R(cx*K);cy=R(cy*K);rx=Math.max(1,R(rx*K));ry=Math.max(1,R(ry*K));X.fillStyle=c;for(let d=-ry;d<=ry;d++){const h=hf(rx,ry,d);X.fillRect(OX+cx-h,OY+cy+d,h*2+1,1)}};
const spike=(x,by,h,w,c,dir)=>{dir=dir||0;for(let i=0;i<h;i++){const hw=R((w/2)*(1-i/h)+.3);rc(x-hw+R(dir*i),by-i,hw*2+1,1,c)}};
const ln=(x1,y1,x2,y2,th,c)=>{const n=Math.max(1,R(Math.max(Math.abs(x2-x1),Math.abs(y2-y1))));for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n,y=y1+(y2-y1)*i/n;rc(x-th/2,y-th/2,th,th,c)}};
/* bola pasir berputar */
const swirl=(x,y,s,t)=>{el(x,y,s+1,s+1,C.sd2);el(x,y,s,s,C.sd);el(x,y,Math.max(1,s*.5),Math.max(1,s*.5),C.sd3);
 for(let i=0;i<7;i++){const a=t*9+i*.9,r=s+2+(i&1);rc(x+Math.cos(a)*r,y+Math.sin(a)*r*.7,1,1,i&1?C.sd3:C.sd)}};
/* corong tornado kecil (pose serangan) */
const funnel=(x,y,hgt,t)=>{for(let i=0;i<hgt;i+=2){const w=2+i*.55,sh=Math.sin(t*10+i*.8)*1.6;rc(x-w+sh,y-i,w*2,2,(i>>1)&1?C.sd:C.sd2);rc(x-w+sh,y-i,2,1,C.sd3)}};

function setg(P){
 const t=P.t,bob=R(Math.sin(t*2.2)*1.5),e=P.ph,pat=P.pat,p=P.p;
 const rise=pat==="tornado"||pat==="duststorm"||pat==="summon";
 /* aura kekacauan (Phase 2): lidah energi di belakang */
 if(e)for(let i=-7;i<=7;i++){const fh=12+R(Math.abs(Math.sin(t*8+i*1.7))*10)+(i&1?3:0);spike(i*2.7,-24+bob,fh,5,i&1?C.en:C.g2,Math.sin(t*3+i)*.3)}
 /* jubah merah koyak + syal pasir yang berkibar */
 for(let y=-50;y<=-6;y++){const hw=R(12+(y+50)*.2),yy=y+(y<-20?bob:0);rc(-hw-4,yy,hw+4,1,(y&3)?C.cp:C.cp2)}
 for(let x=-24;x<=-4;x+=4){const sw=R(Math.sin(t*3+x));rc(x+sw,-9,3,3+((x*7)&3)*2,C.cp)}
 for(let i=0;i<9;i++){const x=-13-i*3.4,y=-46+bob+i*2.4+Math.sin(t*3.2+i*.8)*2.8;rc(x,y,4,3,i&1?C.sd2:C.sd);rc(x,y,2,1,C.sd3)}
 /* kaki + sandal emas */
 rc(-6,-10,5,10,C.sk2);rc(1,-10,5,10,C.sk);rc(-7,-3,7,3,C.g2);rc(0,-3,7,3,C.g1);rc(-7,-3,7,1,C.g3);rc(0,-3,7,1,C.g3);
 rc(-6,-8,5,2,C.g1);rc(1,-8,5,2,C.g1);
 /* tongkat was berkepala Set (tangan belakang) */
 const sy=-66+bob;
 ln(-17,-2,-17,sy,2,C.g2);rc(-17,sy,1,64,C.g1);
 rc(-20,-3,7,2,C.g2);rc(-20,-5,2,3,C.g2);rc(-15,-5,2,3,C.g2);
 rc(-22,sy-1,9,3,C.g1);rc(-22,sy-1,9,1,C.g3);
 rc(-21,sy-7,6,6,C.sk2);rc(-16,sy-6,7,3,C.sk2);rc(-10,sy-4,3,3,C.sk2);rc(-9,sy-2,2,3,C.sk2);   /* kepala Set kecil */
 rc(-21,sy-12,2,6,C.sk2);rc(-18,sy-13,2,7,C.sk2);
 const sg=((pat==="chaoswave"||pat==="summon")&&p>0)||(e&&Math.sin(t*5)>0);
 rc(-18,sy-5,2,2,sg?C.en3:C.ey);
 /* shendyt: lipit linen, panel emas + merah */
 for(let y=-27;y<=-9;y++){const w=R(9+(y+27)*.22);rc(-w,y+(y<-20?bob:0),w*2,1,(y&2)?C.kw:C.kw2);
  for(let x=-w+2;x<w;x+=3)rc(x,y+(y<-20?bob:0),1,1,C.kw2)}
 rc(-3,-27+bob,6,12,C.g1);rc(-2,-27+bob,4,2,C.g3);rc(-1,-25+bob,2,9,C.rd);spike(0,-13,5,6,C.g1,0);
 rc(-13,-10,26,1,C.g2);rc(-13,-9,26,1,C.g1);
 /* sabuk emas */
 rc(-10,-29+bob,20,3,C.g2);rc(-10,-29+bob,20,1,C.g3);rc(-1,-29+bob,2,3,C.rd);
 /* torso */
 for(let y=-48;y<=-30;y++){const w=R(12-(y+48)*.22);rc(-w,y+bob,w*2,1,C.sk);rc(-w,y+bob,3,1,C.sk2);rc(w-3,y+bob,3,1,C.sk3)}
 rc(-7,-41+bob,6,1,C.sk2);rc(2,-41+bob,6,1,C.sk2);rc(-1,-38+bob,2,6,C.sk2);rc(-4,-35+bob,8,1,C.sk2);
 /* kerah usekh */
 const bands=[C.g2,C.tq,C.g1,C.rd,C.lp,C.g3],cy=-47+bob;
 for(let k=0;k<bands.length;k++){const rx=13-k*2,ry=8-k*1.2;
  for(let d=0;d<=R(ry);d++){const h=hf(rx,ry,d);rc(-h,cy+d,h*2+1,1,bands[k])}}
 for(let x=-11;x<=11;x+=2)rc(x,cy+8,1,2,x%4?C.g1:C.tq);
 /* lengan belakang memegang tongkat */
 ln(-12,-45+bob,-15,-33+bob,4,C.sk);ln(-15,-33+bob,-17,-24+bob,4,C.sk);el(-17,-22+bob,3,3,C.sk3);rc(-19,-35+bob,5,3,C.g1);
 /* lengan depan: pose menurut serangan */
 let hx=17,hy=-28+bob,ex=15,ey=-36+bob;
 if(pat==="sandstorm"&&p>0){ex=19;ey=-45+bob;hx=27;hy=-48+bob-R(p*2)}
 else if(rise&&p>0){ex=18;ey=-56+bob;hx=18;hy=-68+bob-R(p*5)}
 else if(pat==="chaoswave"&&p>0){ex=19;ey=-45+bob;hx=26+R(p*3);hy=-47+bob}
 ln(12,-45+bob,ex,ey,5,C.sk);ln(ex,ey,hx,hy,5,C.sk);rc(R((ex+hx)/2)-3,R((ey+hy)/2)-1,6,3,C.g1);el(hx,hy,3,3,C.sk3);
 if(pat==="sandstorm"&&p>0)swirl(hx+5,hy-1,2+p*5,t);
 else if((pat==="tornado"||pat==="duststorm")&&p>0)funnel(hx,hy-4,R(6+p*(pat==="duststorm"?28:20)),t);
 else if(pat==="summon"&&p>0){const r=2+p*5;el(hx,hy-8-R(p*3),r+1,r+1,C.en2);el(hx,hy-8-R(p*3),r,r,C.en);el(hx,hy-8-R(p*3),Math.max(1,r*.5),Math.max(1,r*.5),C.en3);for(let i=0;i<4;i++)rc(hx-6+i*4,hy-18-R(p*7)+((i&1)?2:0),1,2,C.sd)}
 else if(pat==="chaoswave"&&p>0){const r=1+p*5;el(hx+6,hy,r+1,r+1,C.en2);el(hx+6,hy,r,r,C.en);el(hx+6,hy,Math.max(1,r*.55),Math.max(1,r*.55),C.en3);
  for(let i=0;i<5;i++){const a=t*14+i*1.26;rc(hx+6+Math.cos(a)*(r+3),hy+Math.sin(a)*(r+3),1,1,C.en3)}}
 else{swirl(hx+4,hy-6,2,t)}
 /* nemes: lappet biru-emas */
 const hy0=-57+bob;
 for(let y=-58;y<=-42;y++){const yy=y+bob;rc(-12,yy,5,1,(y&3)===0?C.g1:C.nm);rc(-11,yy,1,1,C.nm2);if(y>=-52){rc(7,yy,5,1,(y&3)===0?C.g1:C.nm);rc(8,yy,1,1,C.nm2)}}
 rc(-4,-52+bob,9,4,C.fh2);rc(-3,-52+bob,3,3,C.fh);
 /* telinga Set: tinggi, tegak, ujung persegi */
 rc(-7,hy0-23,5,16,C.fh2);rc(-6,hy0-23,2,16,C.fh);rc(-7,hy0-23,5,1,C.sk3);
 rc(1,hy0-25,6,18,C.fh);rc(2,hy0-25,4,17,C.fh3);rc(3,hy0-22,2,12,C.fh2);rc(1,hy0-25,6,1,C.sk3);
 /* kepala + moncong panjang melengkung ke bawah */
 el(0,hy0,8,9,C.fh);el(-3,hy0+1,4,7,C.fh2);el(2,hy0-1,6,7,C.fh3);
 rc(7,hy0-3,6,5,C.fh3);rc(12,hy0-2,6,4,C.fh3);rc(17,hy0-1,4,4,C.fh3);rc(20,hy0+1,3,5,C.fh);
 rc(8,hy0-3,12,1,C.sk3);rc(7,hy0+2,12,2,C.fh2);rc(9,hy0+3,11,1,C.dk);
 rc(12,hy0+4,1,2,C.tx);rc(16,hy0+4,1,2,C.tx);rc(19,hy0+5,1,2,C.tx);rc(21,hy0+1,1,1,C.dk);
 rc(-5,hy0,3,2,C.fh);rc(-4,hy0+3,3,2,C.fh2);
 /* mata miring bersinar + eyeliner kohl */
 const glowEye=e||(pat==="chaoswave"&&p>.3);
 rc(1,hy0-4,8,2,C.dk);rc(4,hy0-4,4,2,glowEye?C.en3:C.ey);rc(5,hy0-5,1,1,C.dk);rc(8,hy0-5,2,1,C.dk);rc(-2,hy0-3,4,1,C.dk);rc(3,hy0-2,1,5,C.dk);
 /* lingkaran emas + uraeus */
 rc(-7,hy0-9,15,2,C.g1);rc(-7,hy0-9,15,1,C.g3);rc(-8,hy0-8,1,4,C.g2);
 rc(8,hy0-12,2,5,C.g1);rc(8,hy0-14,3,3,C.g1);rc(10,hy0-13,1,1,C.rd);
 /* janggut palsu firaun */
 rc(8,hy0+6,3,12,C.nm);for(let y=0;y<12;y+=3)rc(8,hy0+6+y,3,1,C.g1);rc(8,hy0+17,3,2,C.g2);
 /* kalung rapi di dagu */
 rc(-4,hy0+9,10,1,C.g2);
 /* Phase 2: pecahan energi melayang */
 if(e)for(let i=0;i<5;i++){const a=t*1.3+i*1.256,sx=Math.cos(a)*22,sy2=-48+bob+Math.sin(a)*14;rc(sx,sy2-2,1,5,C.en);rc(sx-1,sy2-1,3,3,C.en);rc(sx,sy2,1,1,C.en3)}
}

function glow(P){
 const t=P.t,f=.5+.5*Math.sin(t*4),bob=R(Math.sin(t*2.2)*1.5),a=[],e=P.ph;
 const eg=e?"255,60,140":"255,70,40";
 a.push({x:6,y:-61+bob,r:14+f*2,rgb:eg,a:.4+.1*f});            /* mata */
 a.push({x:0,y:-36,r:50,rgb:e?"170,70,255":"230,170,70",a:(e?.28:.2)+.06*f});
 if(e)a.push({x:0,y:-8,r:34,rgb:"120,30,200",a:.28});
 if(P.pat==="sandstorm"&&P.p>0)a.push({x:32,y:-49,r:12+P.p*10,rgb:"255,210,110",a:.5*P.p});
 if((P.pat==="tornado"||P.pat==="duststorm"||P.pat==="summon")&&P.p>0)a.push({x:18,y:-76,r:14+P.p*14,rgb:"240,190,100",a:.5*P.p});
 if(P.pat==="chaoswave"&&P.p>0)a.push({x:32,y:-48,r:12+P.p*14,rgb:e?"220,110,255":"255,130,60",a:.6*P.p},{x:-18,y:-72,r:8+P.p*8,rgb:e?"220,110,255":"255,130,60",a:.5*P.p});
 for(const o of a){o.x*=K;o.y*=K;o.r*=K}
 return a}
function render(P,fl){C=P.ph?C1:C0;
 X.globalAlpha=1;X.clearRect(0,0,W,H);setg(P);X.globalAlpha=1;
 XO.globalCompositeOperation="source-over";XO.clearRect(0,0,W,H);
 for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])XO.drawImage(A,dx,dy);
 XO.globalCompositeOperation="source-in";XO.fillStyle=C.dk;XO.fillRect(0,0,W,H);
 XO.globalCompositeOperation="source-over";XO.drawImage(A,0,0);
 if(fl>.02){XO.globalCompositeOperation="source-atop";XO.fillStyle="rgba(255,255,255,"+Math.min(1,fl)+")";XO.fillRect(0,0,W,H);XO.globalCompositeOperation="source-over"}
 return glow(P)}
function pose(b){
 return{ph:b.phase>=1,t:b.game.time,pat:b.pattern,mv:!!(b.anim&&b.anim.name==="move"),
  p:b.state==="windup"&&b.windTotal>0?cl(1-b.stateT/b.windTotal,0,1):0}}
function blit(c,x,y,right,alpha,gl){
 c.save();c.globalAlpha=Math.max(0,alpha);c.translate(R(x),R(y));if(!right)c.scale(-1,1);
 if(gl){c.globalCompositeOperation="lighter";
  for(const o of gl){const gr=c.createRadialGradient(o.x,o.y,1,o.x,o.y,o.r);gr.addColorStop(0,"rgba("+o.rgb+","+o.a+")");gr.addColorStop(1,"rgba("+o.rgb+",0)");c.fillStyle=gr;c.fillRect(o.x-o.r,o.y-o.r,o.r*2,o.r*2)}
  c.globalCompositeOperation="source-over"}
 c.drawImage(O,-OX,-OY);c.restore()}
function sprite(c,b,alpha,sx){
 const P=pose(b),gl=render(P,b.flash);blit(c,b.x+sx,b.y,b.faceRight,alpha,gl);return true}
function preview(c,id,frame){
 if(id!=="bossLv9")return false;
 render({ph:false,t:1+frame*.45,pat:null,mv:false,p:0},0);
 c.imageSmoothingEnabled=true;c.drawImage(O,OX-28,OY-76,56,56,0,0,32,32);c.imageSmoothingEnabled=false;return true}

/* ================= STATE ================= */
function release(){
 S=null;if(nm)nm.classList.remove("on");
 const bo=document.getElementById("boss");if(bo)bo.classList.remove("setg")}
function st(b){if(!S||S.b!==b){release();S={b,g:b.game,t:0,cd:{sand:CFG.sand.first,tor:CFG.tor.first,wave:CFG.wave.first,storm:CFG.storm.first,sum:CFG.sum.first},storm:null,sk:0,sp:[],vol:0,tor:[],arc:[],parts:[],ec:0,wa:0,fl:-9}}return S}
function hook(g){
 if(hooked===g)return;hooked=g;
 g.events.on("bossDie",release);g.events.on("levelStart",release);
 g.events.on("state",()=>{if(g.state!=="playing"&&g.state!=="paused")release()})}
function ensureDom(){
 if(!nm||!nm.isConnected){nm=document.createElement("div");nm.id="set-name";document.body.appendChild(nm)}
 const bo=document.getElementById("boss");
 if(bo&&!bo.querySelector(".set-ph")){
  const p=document.createElement("div");p.className="set-ph";p.innerHTML='<span class="p1 on">PHASE 1 · LORD OF STORMS</span><span class="p2">PHASE 2 · CHAOS</span>';bo.appendChild(p);
  const br=bo.querySelector(".bar.boss");if(br&&!br.querySelector(".stick")){const ti=document.createElement("i");ti.className="stick";br.appendChild(ti)}
  const s=document.createElement("div");s.className="set-st";bo.appendChild(s)}}
function say(a,b){if(!nm)return;nm.classList.toggle("ec",!!(S&&S.ec));nm.innerHTML=a+(b?"<small>"+b+"</small>":"");nm.classList.add("on");clearTimeout(nmT);nmT=setTimeout(()=>nm&&nm.classList.remove("on"),1300)}
const pi=b=>b.phase>=1?1:0;

/* ================= TICK (dipanggil dari It.update) ================= */
function tick(b,dt){
 if(b.state==="dying"){if(S&&S.b===b)release();return}
 const g=b.game;hook(g);ensureDom();const s=st(b);
 const spawn=b.state==="spawn";
 s.t+=dt;
 if(b.phase>=1&&!s.ec)enterChaos(b,s);
 if(!spawn){const k=(b.cdMul||1)*(window.__dAs||1);for(const n in s.cd)s.cd[n]=Math.max(0,s.cd[n]-dt*k)}
 const T=CFG.tor,WV=CFG.wave,ST=CFG.storm;
 if(s.storm){s.storm.t+=dt;if(s.storm.t>=s.storm.dur)s.storm=null;
  const hs=alive(g);if(hs.length&&Math.random()<dt*45){const h=hs[Math.floor(Math.random()*hs.length)];s.parts.push({x:h.x+rnd(-90,90),y:h.y+rnd(-50,40),vx:-rnd(60,110),vy:rnd(-6,6),t:0,l:rnd(.4,.8),k:0})}}
 s.sk+=cl((s.storm?1:0)-s.sk,-dt/ST.out,dt/ST.in);
 /* tornado pasir: naik, melayang pelan ke hero, damage berkala */
 for(let i=s.tor.length-1;i>=0;i--){const m=s.tor[i];m.t+=dt;m.k=Math.min(1,m.t/T.rise);
  const h0=g.nearestHero(m.x,m.y);
  if(h0&&m.k>=1){const an=Math.atan2(h0.y-m.y,h0.x-m.x)+Math.sin(m.t*1.7)*.6,nx=m.x+Math.cos(an)*T.speed*dt,ny=m.y+Math.sin(an)*T.speed*dt;
   if(walk(g,nx,m.y,4))m.x=nx;if(walk(g,m.x,ny,4))m.y=ny}
  m.tk-=dt;
  if(m.k>=.7&&m.tk<=0){m.tk=T.tick;for(const h of alive(g))if(Math.hypot(h.x-m.x,h.y-m.y)<=T.r*m.k+h.r)h.takeDamage(dmg(b,h,T.mult),m.x,m.y)}
  if(Math.random()<dt*40)s.parts.push({x:m.x+rnd(-T.r,T.r)*.8,y:m.y-rnd(0,36),vx:rnd(-12,12),vy:-rnd(4,14),t:0,l:rnd(.4,.8),k:0});
  if(m.t>=T.life)s.tor.splice(i,1)}
 /* gelombang energi (busur) */
 for(let i=s.arc.length-1;i>=0;i--){const m=s.arc[i];m.t+=dt;if(m.t<0)continue;
  if(!m.init){m.init=1;const h0=g.nearestHero(m.ox,m.oy);m.a=(h0?Math.atan2(h0.y-m.oy,h0.x-m.ox):m.a0)+m.off;ev(g,"bolt");g.fx.ring(m.ox,m.oy,s.ec?"#c06bff":"#ff8a3a",18,.25)}
  m.r+=WV.speed*dt;
  for(const h of alive(g)){if(m.hit.has(h))continue;const d=Math.hypot(h.x-m.ox,h.y-m.oy);
   if(Math.abs(d-m.r)>WV.w/2+h.r)continue;
   if(Math.abs(wrap(Math.atan2(h.y-m.oy,h.x-m.ox)-m.a))>WV.half+h.r/Math.max(d,12))continue;
   if(h.takeDamage(dmg(b,h,WV.mult),m.ox,m.oy))m.hit.add(h)}
  if(Math.random()<dt*50){const a=m.a+rnd(-WV.half,WV.half);s.parts.push({x:m.ox+Math.cos(a)*m.r,y:m.oy+Math.sin(a)*m.r,vx:rnd(-6,6),vy:-rnd(8,20),t:0,l:rnd(.3,.6),k:3})}
  if(m.r>WV.max)s.arc.splice(i,1)}
 /* partikel pasir/energi di sekitar boss */
 if(!spawn&&Math.random()<dt*20)s.parts.push({x:b.x+rnd(-16,16),y:b.y-rnd(0,60),vx:rnd(-9,-2),vy:-rnd(2,12),t:0,l:rnd(.7,1.4),k:s.ec?3:0});
 for(let i=s.parts.length-1;i>=0;i--){const p=s.parts[i];p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t>p.l)s.parts.splice(i,1)}
 if(s.parts.length>160)s.parts.splice(0,s.parts.length-160);
 /* HUD */
 const bo=document.getElementById("boss");
 if(bo&&g.boss===b){bo.classList.add("setg");const tg=bo.querySelector(".set-st");
  if(tg){const f=n=>s.cd[n]<=0?"SIAP":Math.ceil(s.cd[n])+"s",tx="TORNADO "+f("tor")+" · WAVE "+f("wave")+" · STORM "+(s.storm?"AKTIF":f("storm"))+" · CALL "+f("sum");
   if(tg.textContent!==tx)tg.textContent=tx}
  const q1=bo.querySelector(".set-ph .p1"),q2=bo.querySelector(".set-ph .p2");if(q1)q1.classList.toggle("on",!s.ec);if(q2)q2.classList.toggle("on",!!s.ec)}}

/* ================= PEMILIHAN POLA / TELEGRAPH / EKSEKUSI ================= */
function choose(b){
 const s=st(b),g=b.game,hs=alive(g);if(!hs.length)return null;
 const ph=pi(b),last=b.lastPattern,ready=[];
 if(s.cd.tor<=0&&last!=="tornado"&&s.tor.length<CFG.tor.max)ready.push("tornado");
 if(s.cd.wave<=0&&last!=="chaoswave")ready.push("chaoswave");
 const nAdd=g.enemies.filter(u=>u.setAdd&&u.state!=="dying"&&u.hp>0).length;
 if(s.cd.storm<=0&&!s.storm&&last!=="duststorm")ready.push("duststorm");
 if(s.cd.sum<=0&&nAdd<CFG.sum.max[ph]&&last!=="summon")ready.push("summon");
 let p="sandstorm";
 if(ready.length&&Math.random()<.85)p=ready[Math.floor(Math.random()*ready.length)];
 else if(s.cd.sand>0&&last==="sandstorm"&&ready.length)p=ready[0];
 if(p==="tornado")s.cd.tor=CFG.tor.cd[ph];else if(p==="duststorm")s.cd.storm=CFG.storm.cd[ph];else if(p==="summon")s.cd.sum=CFG.sum.cd[ph];else if(p==="chaoswave")s.cd.wave=CFG.wave.cd[ph];
 else{s.vol=CFG.sand.volleys[ph]-1;s.cd.sand=CFG.sand.cd[ph]}
 return p}
function build(b,p,e){
 const g=b.game,s=st(b),ph=pi(b),hs=alive(g).sort((u,v)=>Math.hypot(u.x-b.x,u.y-b.y)-Math.hypot(v.x-b.x,v.y-b.y));
 const T=hs[0]||e,a=T?Math.atan2(T.y-b.y,T.x-b.x):0;
 if(p==="sandstorm"){const o=[],F=CFG.sand;
  if(s.vol>0&&hs.length>=2){for(const h of hs.slice(0,3))o.push({kind:"line",x:b.x,y:b.y-10,angle:Math.atan2(h.y+(h.vy||0)*.25-(b.y-10),h.x+(h.vx||0)*.25-b.x),length:F.range,width:4})}
  else{const n=s.vol>0?F.small:F.big[ph];for(let i=0;i<n;i++)o.push({kind:"line",x:b.x,y:b.y-10,angle:a+(i-(n-1)/2)*F.spread,length:F.range,width:4})}
  return o}
 if(p==="tornado"){const TR=CFG.tor,o=[],n=Math.min(TR.n[ph],Math.max(1,hs.length));
  for(let i=0;i<n;i++){const h=hs[i%hs.length]||T;if(!h)break;
   let x=h.x+(h.vx||0)*.3,y=h.y+(h.vy||0)*.3;if(!walk(g,x,y,4)){x=h.x;y=h.y}
   o.push({kind:"circle",x,y,r:TR.r+5})}
  return o}
 if(p==="duststorm")return[{kind:"circle",x:b.x,y:b.y,r:34}];
 if(p==="summon"){const o=[];s.sp=[];const n=CFG.sum.n[ph];
  for(let i=0;i<n;i++){let x=b.x,y=b.y+20;for(let k=0;k<14;k++){const an=rnd(0,TAU),d=rnd(30,62),px=b.x+Math.cos(an)*d,py=b.y+Math.sin(an)*d;if(walk(g,px,py,7)){x=px;y=py;break}}
   o.push({kind:"circle",x,y,r:12})}
  return o}
 if(p==="chaoswave"){s.wa=a;return[{kind:"line",x:b.x,y:b.y-6,angle:a,length:210,width:30}]}
 return null}
function fire(b,tg){
 const p=b.pattern;if(p!=="sandstorm"&&p!=="tornado"&&p!=="chaoswave"&&p!=="duststorm"&&p!=="summon")return false;
 const g=b.game,s=st(b),ph=pi(b);
 if(p==="sandstorm"){ev(g,"bolt");const F=CFG.sand;
  for(const z of b.teles)g.enemyProjectiles.spawn({x:b.x+Math.cos(z.angle)*6,y:b.y-10,angle:z.angle,speed:F.speed,range:F.range,atk:b.atk,mult:F.mult,hitR:F.hitR,kind:"orb",color:F.col,glow:F.glow});
  g.fx.ring(b.x,b.y-14,"#e2b45a",20,.3);g.fx.burst(b.x,b.y-14,"#fff0b0",6);
  if(s.vol===CFG.sand.volleys[ph]-1)say("SANDSTORM!","");
  b.teles=[];b.tele=null;
  if(s.vol>0){s.vol--;b.windUp("sandstorm",g.nearestHero(b.x,b.y),.6)}else b.finish(F.recover);return true}
 if(p==="tornado"){ev(g,"summon");const TR=CFG.tor;
  for(const z of b.teles){s.tor.push({x:z.x,y:z.y,t:0,k:0,tk:TR.rise});while(s.tor.length>TR.max)s.tor.shift();
   g.fx.ring(z.x,z.y,"#e2b45a",TR.r+10,.45);g.fx.burst(z.x,z.y-4,"#fff0b0",10);
   for(let i=0;i<8;i++)s.parts.push({x:z.x+rnd(-8,8),y:z.y+rnd(-3,3),vx:rnd(-16,16),vy:-rnd(10,30),t:0,l:rnd(.4,.9),k:0})}
  g.camera.shake(2,.25);say("SAND TORNADO!","");
  b.teles=[];b.tele=null;b.finish(TR.recover);return true}
 if(p==="duststorm"){ev(g,"summon");const ST=CFG.storm;s.storm={t:0,dur:ST.dur[ph]};
  g.fx.ring(b.x,b.y-10,"#e2b45a",60,.6);g.fx.ring(b.x,b.y-10,"#fff0b0",34,.4);g.fx.burst(b.x,b.y-16,"#e2b45a",14);g.camera.shake(3,.4);
  say("DESERT STORM!","PANDANGAN TERBATAS");b.teles=[];b.tele=null;b.finish(1.2);return true}
 if(p==="summon"){ev(g,"summon");const before=new Set(g.enemies);
  b.teles.forEach((z,i)=>{try{g.spawnEnemy(i%3===2?"archer":"skeleton",z.x,z.y)}catch(e){}
   g.fx.ring(z.x,z.y,ph?"#c06bff":"#e2b45a",18,.5);g.fx.burst(z.x,z.y-4,"#fff0b0",8)});
  for(const u of g.enemies)if(!before.has(u)){u.setAdd=1}
  g.camera.shake(2,.25);say("DESERT CALL!","MONSTER GURUN DIPANGGIL");
  b.teles=[];b.tele=null;b.finish(CFG.sum.recover);return true}
 /* chaoswave */
 ev(g,"slam");const WV=CFG.wave,n=WV.n[ph],OF=[0,WV.fan,-WV.fan,0];
 for(let i=0;i<n;i++)s.arc.push({r:WV.r0,t:-i*WV.int,a:s.wa,a0:s.wa,off:ph?OF[i]:0,hit:new Set,ox:b.x,oy:b.y-4,init:0});
 g.fx.ring(b.x,b.y-10,s.ec?"#c06bff":"#ff8a3a",30,.5);g.fx.burst(b.x,b.y-14,s.ec?"#f0d8ff":"#ffe9b0",8);g.camera.shake(3,.3);say("CHAOS WAVE!","");
 b.teles=[];b.tele=null;b.finish(CFG.wave.recover);return true}
/* telegraph persisten agar AI hero menghindari tornado dan busur yang melaju */
function tele(b,a){
 if(!S||S.b!==b)return a;
 const o=a.slice();
 for(const m of S.tor)o.push({kind:"circle",x:m.x,y:m.y,r:CFG.tor.r*m.k+6});
 for(const m of S.arc){if(m.t<0||!m.init)continue;
  for(const d of[-.3,0,.3]){const an=m.a+d;o.push({kind:"circle",x:m.ox+Math.cos(an)*m.r,y:m.oy+Math.sin(an)*m.r,r:14})}}
 return o}

/* ================= VISUAL DUNIA ================= */
function ground(c,b){
 if(!S||S.b!==b)return;const t=b.game.time,x=R(b.x),y=R(b.y),ec=S.ec;
 c.save();
 c.fillStyle=ec?"rgba(50,0,70,.55)":"rgba(110,70,20,.45)";c.beginPath();c.ellipse(x,y+1,24,9,0,0,TAU);c.fill();
 c.strokeStyle=ec?"rgba(200,110,255,.6)":"rgba(240,190,90,.55)";c.lineWidth=1;
 for(let i=0;i<2;i++){c.beginPath();c.ellipse(x,y+1,26+i*7+Math.sin(t*3+i)*1.5,(26+i*7)*.38,0,t*.5*(i?-1:1),t*.5*(i?-1:1)+TAU*.7);c.stroke()}
 if(b.state==="windup"&&b.windTotal>0&&(b.pattern==="tornado"||b.pattern==="chaoswave"||b.pattern==="duststorm"||b.pattern==="summon")){
  const p=cl(1-b.stateT/b.windTotal,0,1),r=16+p*22;c.strokeStyle=ec?"rgba(220,150,255,"+(.5+.4*p).toFixed(2)+")":"rgba(255,215,120,"+(.5+.4*p).toFixed(2)+")";
  c.beginPath();c.arc(x,y-20,r,0,TAU);c.stroke();
  for(let i=0;i<12;i++){const a=i*TAU/12+t*(b.pattern==="tornado"?1.6:.6);c.beginPath();c.moveTo(x+Math.cos(a)*(r+2),y-20+Math.sin(a)*(r+2));c.lineTo(x+Math.cos(a)*(r+5+p*3),y-20+Math.sin(a)*(r+5+p*3));c.stroke()}}
 /* bayangan tornado di tanah */
 for(const m of S.tor){const r=CFG.tor.r*m.k;c.fillStyle="rgba(60,35,10,"+(.4*m.k).toFixed(2)+")";c.beginPath();c.ellipse(R(m.x),R(m.y),r+3,(r+3)*.5,0,0,TAU);c.fill()}
 c.restore()}
function body(c,b,alpha){
 if(!S||S.b!==b)return;c.save();
 for(const p of S.parts){const f=1-p.t/p.l;c.globalAlpha=alpha*f*.9;
  c.fillStyle=p.k===3?(p.t%.2<.1?"#c06bff":"#f0d8ff"):(p.t%.2<.1?"#e2b45a":"#fff0b0");
  c.fillRect(R(p.x),R(p.y),p.k?2:1,p.k?2:1)}
 c.restore()}
/* sebelum lighting: tornado pasir + jejak proyektil badai pasir */
function draw(c,g){
 if(!S||!S.b||g.boss!==S.b)return;const s=S,t=g.time,ec=s.ec;
 const TR=CFG.tor;
 for(const m of s.tor){const k=m.k,fade=m.t>TR.life-.6?Math.max(0,(TR.life-m.t)/.6):1,x=R(m.x),y=R(m.y);
  c.save();c.globalAlpha=fade;
  for(let i=0;i<14;i++){const u=i/13,w=(3+u*TR.r*.95)*k,hh=R(y-i*3.4*k),sh=Math.sin(t*9+i*.9)*(1.5+u*3);
   c.fillStyle=ec?(i&1?"#6a3aa8":"#8a5ac8"):(i&1?"#b0802e":"#c89a48");c.fillRect(R(x-w+sh),hh-2,R(w*2),3);
   c.fillStyle=ec?"#d8b8ff":"#f4d88a";c.fillRect(R(x-w+sh),hh-2,Math.max(2,R(w*.35)),1);
   c.fillRect(R(x+Math.cos(t*8+i*1.9)*w),hh-3,2,1)}
  c.restore()}
 const L=g.enemyProjectiles&&g.enemyProjectiles.list;
 if(L){c.save();for(const p of L){if(p.color!==SAND_COL)continue;const a=Math.atan2(p.vy,p.vx);
  for(let i=1;i<=6;i++){const k=i/6;c.globalAlpha=(1-k)*.7;c.fillStyle=i%2?"#b0802e":"#e2b45a";const r=Math.max(1,4-i*.5);
   c.fillRect(R(p.x-Math.cos(a)*i*3.2-r),R(p.y-Math.sin(a)*i*3.2-6-r+Math.sin(t*20+i)*.8),R(r*2),R(r*2))}
  c.globalAlpha=1;c.fillStyle="#b0802e";c.fillRect(R(p.x)-4,R(p.y-6)-4,8,8);c.fillStyle="#e2b45a";c.fillRect(R(p.x)-3,R(p.y-6)-3,6,6);c.fillStyle="#fff0b0";c.fillRect(R(p.x)-1,R(p.y-6)-1,3,3)}
  c.restore()}}
/* setelah lighting: cahaya aditif (tetap terang) */
function top(c,g){
 const s=S&&S.b&&g.boss===S.b?S:null;if(!s)return;
 const b=s.b,t=g.time,ec=s.ec,WV=CFG.wave;
 if(s.sk>.01)drawStorm(c,g,s);
 c.save();c.globalCompositeOperation="lighter";
 /* telegraph baji gelombang energi */
 if(b.state==="windup"&&b.pattern==="chaoswave"&&b.windTotal>0){const p=cl(1-b.stateT/b.windTotal,0,1),x=R(b.x),y=R(b.y-4);
  c.fillStyle=ec?"rgba(190,100,255,"+(.08+.2*p).toFixed(2)+")":"rgba(255,150,60,"+(.08+.2*p).toFixed(2)+")";
  c.beginPath();c.moveTo(x,y);c.arc(x,y,170,s.wa-WV.half,s.wa+WV.half);c.closePath();c.fill();
  c.strokeStyle=ec?"rgba(230,170,255,"+(.5+.4*p).toFixed(2)+")":"rgba(255,220,140,"+(.5+.4*p).toFixed(2)+")";c.lineWidth=1;c.beginPath();c.arc(x,y,12+p*28,0,TAU);c.stroke()}
 /* busur energi */
 for(const m of s.arc){if(m.t<0||!m.init)continue;const fd=m.r>WV.max-40?cl((WV.max-m.r)/40,0,1):1;c.globalAlpha=fd;
  const a0=m.a-WV.half,a1=m.a+WV.half;
  for(const[w,col]of ec?[[WV.w+4,"rgba(150,40,230,.3)"],[WV.w-2,"rgba(210,110,255,.85)"],[2,"rgba(255,240,255,.95)"]]:[[WV.w+4,"rgba(255,90,20,.3)"],[WV.w-2,"rgba(255,160,70,.85)"],[2,"rgba(255,245,210,.95)"]]){
   c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.arc(R(m.ox),R(m.oy),m.r,a0,a1);c.stroke()}}
 c.globalAlpha=1;
 /* cahaya proyektil pasir + tornado */
 const PL=g.enemyProjectiles&&g.enemyProjectiles.list;
 if(PL)for(const p of PL){if(p.color!==SAND_COL)continue;const gr=c.createRadialGradient(p.x,p.y-6,1,p.x,p.y-6,13);gr.addColorStop(0,"rgba(255,215,120,.65)");gr.addColorStop(1,"rgba(230,160,60,0)");c.fillStyle=gr;c.fillRect(p.x-13,p.y-19,26,26)}
 for(const m of s.tor){const gr=c.createRadialGradient(m.x,m.y-20,2,m.x,m.y-20,34*m.k+2);gr.addColorStop(0,ec?"rgba(190,110,255,.28)":"rgba(255,210,120,.26)");gr.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=gr;c.fillRect(m.x-36,m.y-56,72,72)}
 c.restore();
 const fa=cl(1-(t-s.fl)/.5,0,1);
 if(fa>0){c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle="rgba(200,120,255,"+(.4*fa).toFixed(3)+")";c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore()}}

/* badai pasir arena: lapisan pasir dengan lubang terang di sekitar hero dan Set + garis pasir melintang */
const DKc=document.createElement("canvas"),DX=DKc.getContext("2d");
function drawStorm(c,g,s){
 const w=c.canvas.width,h=c.canvas.height,cam=g.camera,nx=-Math.round(cam.x)+cam.ox,ny=-Math.round(cam.y)+cam.oy,ST=CFG.storm,k=s.sk,t=g.time;
 if(DKc.width!==w||DKc.height!==h){DKc.width=w;DKc.height=h}
 DX.globalCompositeOperation="source-over";DX.globalAlpha=1;DX.clearRect(0,0,w,h);
 DX.fillStyle=(s.ec?"rgba(70,30,90,":"rgba(150,100,44,")+(ST.a*k).toFixed(3)+")";DX.fillRect(0,0,w,h);
 DX.globalCompositeOperation="destination-out";
 const hole=(x,y,r,a)=>{x+=nx;y+=ny;const gr=DX.createRadialGradient(x,y,r*.15,x,y,r);
  gr.addColorStop(0,"rgba(0,0,0,"+a+")");gr.addColorStop(.6,"rgba(0,0,0,"+(a*.6).toFixed(2)+")");gr.addColorStop(1,"rgba(0,0,0,0)");
  DX.fillStyle=gr;DX.fillRect(x-r,y-r,r*2,r*2)};
 for(const hr of g.heroes)if(!hr.dead)hole(hr.x,hr.y-6,ST.hero,1);
 hole(s.b.x,s.b.y-30,ST.boss,.8);
 c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation="source-over";c.drawImage(DKc,0,0);
 c.fillStyle=s.ec?"rgba(220,170,255,.35)":"rgba(255,225,150,.35)";
 for(let i=0;i<46;i++){const sp=240+(i%7)*45,x=(((i*131)-t*sp)%(w+120)+(w+120))%(w+120)-60,y=(i*57.3)%h,len=26+(i%5)*14;
  c.globalAlpha=(.25+.3*((i*7)%5)/5)*k;c.fillRect(Math.round(x),Math.round(y+Math.sin(t*3+i)*3),len,1+(i%3===0?1:0))}
 c.restore()}

/* ================= PHASE 2 — CHAOS UNLEASHED ================= */
function enterChaos(b,s){
 const g=b.game;s.ec=1;s.fl=g.time;s.vol=0;
 s.cd.sand=1;s.cd.tor=3;s.cd.wave=2;
 g.fx.ring(b.x,b.y-20,"#c06bff",90,.9);g.fx.ring(b.x,b.y-20,"#f0d8ff",50,.6);g.fx.burst(b.x,b.y-30,"#c06bff",16);
 g.camera.shake(4,.5);say("CHAOS UNLEASHED","PHASE 2")}

/* ================= INIT (rantai __initTag, pola modul lain) ================= */
const oi=window.__initTag;window.__initTag=function(g){if(oi)oi(g);try{hook(g);ensureDom()}catch(e){console.error("[Set] init gagal",e)}};
window.__setgod={tick,choose,build,fire,tele,ground,body,sprite,draw,top,preview,CFG,_render:render,_O:O,get state(){return S}};
})();
});

/* >>> blok #28 [apep-design] */
HC.add(28,"apep-design",function(){
/* ===== BOSS BARU — APEP, SERPENT OF CHAOS · PHASE 1: DESIGN =====
   Modul desain mandiri (belum terhubung ke game; integrasi = Phase 3).
   Pola sama dengan boss Set / Ra: buffer pixel-art + outline gelap, render(P, flash) -> daftar glow aditif.
   Pose P: { ph:false|true (Fase 2), t:waktu, mv:bergerak, pat:"strike"|"venom"|"devour"|"darkness"|null,
             p:windup 0..1, a:aktif 0..1, r:recovery 0..1, d:death 0..1 }  (hanya satu dari p/a/r/d yang berjalan) */
(()=>{
"use strict";
const R=Math.round,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2,ease=x=>x*x*(3-2*x);

/* ---------- SPESIFIKASI (ukuran, HP, damage) ---------- */
const SPEC={
 id:"bossLv10",name:"APEP — SERPENT OF CHAOS",sprite:"bossApep",
 size:{buffer:[240,176],origin:[120,162],displayHeight:112,displayWidth:118,collisionR:12,heroHeight:16},
 hp:{base:8250,note:"pola LEVELS.boss: Lv9 Set = 7500, +750 per level"},
 stats:{atk:28,atkScale:1.9,def:8,speed:24,stagger:0,superArmor:true},
 phases:[{name:"FASE I — SHADOW SERPENT",at:1},{name:"FASE II — CHAOS DEVOURER",at:.5,atkMul:1.3,windMul:.85,gap:.9}],
 /* multiplier damage per serangan (x atk efektif; rumus hero: atk*mult*100/(100+def*4)) */
 dmg:{strike:{mult:1.5,cap:.32},venom:{mult:.6,dot:{perTick:.12,tick:.5,dur:4}},devour:{mult:2.4,cap:.5},darkness:{mult:0}},
 timing:{strike:{windup:1.1,active:.35,recover:.9},venom:{windup:.9,active:.5,recover:.8},devour:{windup:1.3,active:.45,recover:1.1},darkness:{windup:1.2,active:.6,recover:.9},death:2.6}
};
SPEC.effAtk=Math.round(SPEC.stats.atk*SPEC.stats.atkScale);

/* ---------- buffer ---------- */
const W=SPEC.size.buffer[0],H=SPEC.size.buffer[1],OX=SPEC.size.origin[0],OY=SPEC.size.origin[1];
const mk=()=>{const c=document.createElement("canvas");c.width=W;c.height=H;return c};
const A=mk(),O=mk(),X=A.getContext("2d"),XO=O.getContext("2d");X.imageSmoothingEnabled=XO.imageSmoothingEnabled=false;

/* ---------- palet: gelap + racun + kekacauan ---------- */
const PAL0={b0:"#1a0f2e",b1:"#2c1a4a",b2:"#43296b",b3:"#5f3d91",belly:"#b9d86a",belly2:"#7fae3a",
 ven:"#7cff3a",ven2:"#3bbf2a",venD:"#16521a",gold:"#e0b030",gold2:"#a87a14",gold3:"#fff0a0",
 chaos:"#c04aff",chaos2:"#ff2a8a",mouth:"#3a0a2a",mouth2:"#8a1848",tongue:"#ff3a6a",tooth:"#f4f0dc",
 eye:"#e8ff3a",dk:"#07030f",rgbEye:"232,255,58",rgbVen:"124,255,58",rgbCh:"192,74,255"};
const PAL1={...PAL0,b0:"#2a0a40",b1:"#511878",b2:"#7f2cae",b3:"#ab52dc",belly:"#e8b8ff",belly2:"#b070e0",
 ven:"#b8ff3a",chaos:"#ff4adf",chaos2:"#ff2a6a",eye:"#ff6ae8",mouth:"#4a0a3a",rgbEye:"255,106,232",rgbVen:"184,255,58",rgbCh:"255,74,223"};
let C=PAL0;

/* ---------- primitif ---------- */
const rc=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(OX+R(x),OY+R(y),Math.max(1,R(w)),Math.max(1,R(h)))};
const el=(cx,cy,rx,ry,c)=>{cx=R(cx);cy=R(cy);rx=Math.max(1,R(rx));ry=Math.max(1,R(ry));X.fillStyle=c;
 for(let d=-ry;d<=ry;d++){const hw=R(rx*Math.sqrt(Math.max(0,1-d*d/((ry+.5)*(ry+.5)))));X.fillRect(OX+cx-hw,OY+cy+d,hw*2+1,1)}};
const ln=(x1,y1,x2,y2,w,c)=>{const n=Math.max(1,R(Math.hypot(x2-x1,y2-y1)));for(let i=0;i<=n;i++){const t=i/n;rc(lerp(x1,x2,t)-w/2,lerp(y1,y2,t)-w/2,w,w,c)}};
const hash=(a,b)=>{let h=(a*374761393+b*668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967295};
let GL=[];

/* ---------- lilitan tubuh (3 cincin bertumpuk) ---------- */
function coil(cx,cy,rx,ry,th,sq,seed){
 ry=ry*(1-.4*sq);const dy=cy+th*(1-.5*sq);
 el(cx,dy,rx,ry,C.b0);rc(cx-rx,cy,rx*2+1,dy-cy+1,C.b1);el(cx,cy,rx,ry,C.b1);
 el(cx,cy,rx-1,ry-1,C.b2);
 el(cx-rx*.25,cy-ry*.35,rx*.55,ry*.35,C.b3);                       /* kilau atas */
 el(cx+2,cy+ry*.1,rx-9,Math.max(1,ry-4),C.b1);el(cx+3,cy+ry*.2,rx-12,Math.max(1,ry-6),C.b0);   /* cekungan tempat lilitan berikut */
 for(let x=-rx+4;x<rx-3;x+=6){                                     /* sisik perut racun di dinding depan */
  const yy=cy+ry*Math.sqrt(Math.max(0,1-(x*x)/(rx*rx)));
  rc(cx+x,yy-1,4,Math.max(2,dy-cy-ry*.1),((x/6)&1)?C.venD:C.belly2);rc(cx+x,yy-1,4,1,C.belly)}
 for(let y=cy-ry+2;y<dy+ry-2;y+=4)for(let x=-rx+3+((y>>2)&1)*3;x<rx-2;x+=6){      /* pola sisik */
  const inside=(x*x)/(rx*rx)+((y-cy)*(y-cy))/((ry+th)*(ry+th))<.82;if(inside&&y<cy+ry*.4)rc(cx+x,y,1,1,C.b0)}}
function tail(t,sq){
 const pts=[[-46,-5],[-58,-2],[-68,-6],[-74,-14],[-70,-23],[-62,-27]],M=30;
 for(let j=0;j<=M;j++){const k=j/M,f=k*(pts.length-1),i=Math.min(pts.length-2,Math.floor(f)),u=f-i;
  const x=lerp(pts[i][0],pts[i+1][0],u),y=lerp(pts[i][1],pts[i+1][1],u)+Math.sin(t*2.4+k*6)*(k*2.2),w=lerp(7,1.1,k);
  el(x,y,w,w*.9,C.b1);el(x-1,y-1,w*.55,w*.5,C.b2);if(j%4===0)rc(x+w*.4,y,1,1,C.belly2)}
 const e=pts[pts.length-1],yy=e[1]+Math.sin(t*2.4+6)*2.2;rc(e[0]-2,yy-1,4,2,C.gold);rc(e[0]-2,yy-1,4,1,C.gold3)}
function spear(x,y,ang,len){
 const x2=x+Math.cos(ang)*len,y2=y+Math.sin(ang)*len;ln(x,y,x2,y2,2,C.gold2);ln(x,y,x2,y2,1,C.gold);
 el(x2,y2,2,2,C.gold3);rc(x2-1,y2-3,2,2,C.gold)}

/* ---------- kepala kobra ---------- */
function head(h,e,t){
 const c=Math.cos(h.ang),s=Math.sin(h.ang);
 const T=(lx,ly)=>[h.x+lx*c-ly*s,h.y+lx*s+ly*c];
 const E=(lx,ly,rx,ry,col)=>{const[p,q]=T(lx,ly);el(p,q,rx,ry,col)};
 const L=(a,b,c2,d2,w,col)=>{const[p,q]=T(a,b),[r,u]=T(c2,d2);ln(p,q,r,u,w,col)};
 const hr=9+h.hood*11,hh=15+h.hood*7;
 /* tanduk kekacauan */
 L(-3,-9,-11,-20,3,C.b0);{const[p,q]=T(-11,-20);rc(p-1,q-2,3,3,C.gold)}
 L(1,-10,-3,-19,2,C.b0);
 /* tudung kobra + lambang mata kekacauan */
 E(-6,4,hr+1,hh+1,C.b0);E(-6,4,hr,hh,C.b2);E(-9,-1,hr*.55,hh*.45,C.b3);
 E(-6,5,hr*.62,hh*.55,C.gold2);E(-6,5,hr*.52,hh*.46,C.dk);E(-6,5,hr*.38,hh*.32,C.ven2);E(-6,5,hr*.14,hh*.34,C.dk);
 { const[p,q]=T(-6,5);GL.push({x:p,y:q,r:15+h.hood*8,rgb:C.rgbVen,a:.5*h.pow}) }
 /* mulut */
 const jx=24,jy=6+h.open*17;
 if(h.open>.08){for(let i=0;i<9;i++){const x=6+i*2.6;L(x,5,x,5+h.open*(i*2.1+1.5),2,C.mouth)}L(8,6,22,6+h.open*8,2,C.mouth2)}
 L(4,6,jx,jy,5,C.b1);L(5,5,jx-1,jy-2,2,C.b2);
 if(h.open>.3)L(8,jy*.55+3,jx-3,jy-3,1,C.tooth);
 /* tengkorak + moncong */
 E(4,-1,12,9,C.b2);E(2,-4,8,5,C.b3);L(8,0,26,3,9,C.b2);L(8,-3,24,0,3,C.b3);
 { const[p,q]=T(25,1);rc(p,q,1,1,C.dk) }
 /* taring */
 L(21,5,22,12+h.open*4,2,C.tooth);L(15,5,15,10+h.open*3,2,C.tooth);
 if(h.drip){const[p,q]=T(22,13+h.open*4);rc(p-1,q+((t*18)%6),2,3,C.ven);GL.push({x:p,y:q+3,r:7,rgb:C.rgbVen,a:.7*h.drip})}
 /* mata */
 const[ex,ey]=T(9,-4);rc(ex-2,ey-1,5,3,C.eye);rc(ex,ey-1,1,3,C.dk);L(5,-7,14,-5,3,C.b0);
 GL.push({x:ex,y:ey,r:8+3*h.pow,rgb:C.rgbEye,a:cl(h.pow,0,1.4)*.4});
 if(e){const[p,q]=T(6,-9);rc(p-1,q-1,3,3,C.chaos2);GL.push({x:p,y:q,r:7,rgb:C.rgbCh,a:.9*h.pow})}
 /* lidah bercabang */
 const[mx,my]=T(24,5+h.open*9);
 if(h.tongue>.02){const len=h.tongue*15,[tx,ty]=T(24+len,5+h.open*9+Math.sin(t*30)*1.2);ln(mx,my,tx,ty,1,C.tongue);
  const[f1x,f1y]=T(24+len+4,2+h.open*9),[f2x,f2y]=T(24+len+4,8+h.open*9);ln(tx,ty,f1x,f1y,1,C.tongue);ln(tx,ty,f2x,f2y,1,C.tongue)}
 return {mx,my,T}}

/* ---------- pose ---------- */
const AT={
 strike:{W:{hx:-22,hy:-112,ang:-.3,open:.2,hood:1,pow:1,tongue:0,bend:-20,swell:0,drip:0},A:{hx:52,hy:-34,ang:.95,open:1,hood:.7,pow:1.1,tongue:0,bend:6,swell:0,drip:1}},
 venom:{W:{hx:6,hy:-116,ang:-.35,open:.75,hood:1,pow:1.1,tongue:0,bend:-12,swell:3,drip:1},A:{hx:22,hy:-108,ang:.05,open:1,hood:1,pow:1.2,tongue:0,bend:-4,swell:0,drip:1}},
 devour:{W:{hx:-34,hy:-106,ang:-.55,open:1,hood:1,pow:1.1,tongue:0,bend:-26,swell:0,drip:1},A:{hx:60,hy:-20,ang:1.2,open:1,hood:.8,pow:1.3,tongue:0,bend:8,swell:0,drip:1}},
 darkness:{W:{hx:0,hy:-122,ang:-.1,open:.4,hood:1,pow:1.4,tongue:.6,bend:-4,swell:0,drip:0},A:{hx:0,hy:-124,ang:-.05,open:.55,hood:1,pow:1.6,tongue:.8,bend:-2,swell:0,drip:0}}};
const mix=(a,b,k)=>{const o={};for(const key in a)o[key]=lerp(a[key],b[key],k);return o};
function poseOf(P){
 const t=P.t,sw=Math.sin(t*1.7),bob=Math.sin(t*2.2);
 let base={hx:10+sw*4,hy:-104+bob*1.6,ang:.14+sw*.05,open:.06+Math.max(0,Math.sin(t*.7))*.04,hood:.35+.07*Math.sin(t*1.3),
  pow:.75+.2*Math.sin(t*3),tongue:Math.pow(Math.max(0,Math.sin(t*3.3)),8),bend:-6+sw*3,swell:0,drip:.3};
 if(P.mv){base.bend*=1.6;base.hx+=Math.sin(t*5)*3}
 let o=base;const at=AT[P.pat];
 if(at){const p=P.p||0,a=P.a||0,r=P.r||0;
  if(p>0)o=mix(base,at.W,ease(cl(p,0,1)));
  if(a>0)o=mix(at.W,at.A,ease(cl(a,0,1)));
  if(r>0)o=mix(at.A,base,ease(cl(r,0,1)));
  if(P.pat==="devour"&&a>.62)o.open=lerp(1,.04,cl((a-.62)/.3,0,1));   /* rahang menutup: CHOMP */
  if(P.pat==="darkness"&&(P.p>0||P.a>0))o.pow+=Math.sin(t*14)*.15}
 return o}
function deathPose(P,base){
 const d=P.d,o={...base};
 if(d<.2){const k=ease(d/.2);o.hx=lerp(base.hx,-12,k);o.hy=lerp(base.hy,-118,k);o.ang=lerp(base.ang,-.6,k);o.open=lerp(base.open,1,k);o.hood=lerp(base.hood,1,k);o.pow=1.5;o.bend=lerp(base.bend,-18,k)}
 else{const k=ease(cl((d-.2)/.35,0,1));o.hx=lerp(-12,52,k);o.hy=lerp(-118,-14,k);o.ang=lerp(-.6,1.3,k);o.open=lerp(1,.5,k);o.hood=lerp(1,.1,k);o.pow=1.5*(1-cl(d*1.15,0,1));o.bend=lerp(-18,10,k);o.tongue=k>.5?.5:0}
 o.swell=0;o.drip=d<.6?1:0;return o}

/* ---------- render utama ---------- */
function render(P,fl){
 GL=[];fl=fl||0;const t=P.t,e=!!P.ph,d=P.d||0;C=e?PAL1:PAL0;
 X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.clearRect(0,0,W,H);
 const base=poseOf(P),o=d>0?deathPose(P,base):base;
 const sq=d>0?ease(cl((d-.25)/.5,0,1)):0;
 const shake=d>0&&d<.3?Math.sin(t*60)*(1-d/.3)*2:0;
 X.save();X.translate(R(shake),0);
 tail(t,sq);
 coil(0,-6,54+sq*6,15,10,sq);
 coil(-3,-22+sq*10,44+sq*5,12,9,sq);
 coil(2,-36+sq*18,33+sq*4,9,8,sq);
 spear(32,-26+sq*8,-1.1,28);spear(-34,-12+sq*4,-2.1,24);
 if(e&&d<.6){for(const[x,y,x2,y2]of[[-30,-24,-18,-28],[-18,-28,-8,-24],[20,-8,30,-14],[30,-14,38,-8],[6,-40,12,-34]]){ln(x,y,x2,y2,2,C.chaos2);ln(x,y,x2,y2,1,C.chaos)}}
 /* kepala dulu (butuh transform) lalu leher di bawahnya */
 const ang=o.ang,cs=Math.cos(ang),sn=Math.sin(ang);
 const nx=o.hx-6*cs+6*sn,ny=o.hy-6*sn-6*cs;                  /* pangkal tudung */
 const N=26,B={x:0,y:-46+sq*20};
 for(let i=0;i<=N;i++){
  const u=i/N,x=lerp(B.x,nx,u)+Math.sin(u*TAU)*o.bend*(1-u*.35),y=lerp(B.y,ny+4,u)-Math.sin(u*Math.PI)*(o.bend<0?0:o.bend*.6);
  const r=lerp(16,10.5+o.swell,Math.pow(u,.7));
  el(x,y,r,r*.92,C.b1);el(x-r*.28,y-r*.3,r*.55,r*.5,C.b2);
  el(x+r*.55,y,r*.34,r*.82,C.belly2);if(i%4===0)rc(x+r*.25,y,r*.7,1,C.belly);
  if(i%2===0)rc(x-r*.3+((i>>1)&1)*3,y+1,1,1,C.b0)}
 for(const u of[.36,.64]){const i=R(u*N),uu=i/N,x=lerp(B.x,nx,uu)+Math.sin(uu*TAU)*o.bend*(1-uu*.35),y=lerp(B.y,ny+4,uu)-Math.sin(uu*Math.PI)*(o.bend<0?0:o.bend*.6),r=lerp(16,10.5+o.swell,Math.pow(uu,.7));
  rc(x-r-1,y-1,r*2+2,3,C.gold);rc(x-r-1,y-1,r*2+2,1,C.gold3);rc(x-r-1,y+1,r*2+2,1,C.gold2)}
 const hd=head({x:o.hx,y:o.hy,ang:o.ang,open:o.open,hood:o.hood,pow:o.pow,tongue:o.tongue,drip:o.drip},e,t);
 X.restore();

 /* ---------- outline + flash ---------- */
 XO.globalCompositeOperation="source-over";XO.globalAlpha=1;XO.clearRect(0,0,W,H);
 for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])XO.drawImage(A,dx,dy);
 XO.globalCompositeOperation="source-in";XO.fillStyle=C.dk;XO.fillRect(0,0,W,H);
 XO.globalCompositeOperation="source-over";XO.drawImage(A,0,0);
 if(fl>.02){XO.globalCompositeOperation="source-atop";XO.fillStyle="rgba(255,255,255,"+Math.min(1,fl)+")";XO.fillRect(0,0,W,H);XO.globalCompositeOperation="source-over"}

 /* ---------- efek di atas sprite (tanpa outline) ---------- */
 const fx=(x,y,w,h,c,a)=>{XO.globalAlpha=a==null?1:a;XO.fillStyle=c;XO.fillRect(OX+R(x),OY+R(y),w,h);XO.globalAlpha=1};
 if(d<.55){
  for(let i=0;i<12;i++){const s=i*7.13,y=-6-((t*9+i*13)%62),x=Math.sin(s+t*.4)*54;fx(x,y,2+(i&1),2,i&1?C.b1:C.b0,.55)}    /* kabut kegelapan */
  for(let i=0;i<4;i++){const y=-4-((t*12+i*17)%40);fx(Math.sin(i*2.3+t*.6)*40,y,2,2,C.ven,.8)}                          /* gelembung racun */
  if(e)for(let i=0;i<8;i++){const a=t*2+i*.8,y=-70+Math.sin(a*1.3)*36;fx(Math.cos(a)*46,y,2,2,i&1?C.chaos:C.chaos2,.9)}  /* percikan chaos */
 }
 const pat=P.pat,p=P.p||0,a=P.a||0;
 if(pat==="venom"&&(p>.55||a>0)){                                  /* semburan racun */
  const k=a>0?1:(p-.55)/.45;
  for(let i=0;i<26;i++){const s=i/26,len=(a>0?95:35)*k;const x=hd.mx+s*len,y=hd.my+s*s*(a>0?48:14)+Math.sin(t*25+i)*1.5;
   const sz=3-Math.floor(s*2);fx(x,y,sz,sz,i%3?C.ven:C.venD,1-s*.4)}
  GL.push({x:hd.mx+30*k,y:hd.my+10,r:24,rgb:C.rgbVen,a:.5*k})}
 if(pat==="strike"&&a>.6){const k=(a-.6)/.4;for(let i=0;i<10;i++){const aa=i/10*Math.PI;fx(52-Math.cos(aa)*(8+k*34),-6-Math.sin(aa)*k*10,3,2,C.b3,1-k)}
  fx(40,-4,34,2,C.b2,.8*(1-k))}
 if(pat==="devour"&&a>.6&&a<.98){for(let i=0;i<8;i++){const aa=i*.78;fx(hd.mx+Math.cos(aa)*14,hd.my+Math.sin(aa)*14,2,2,i&1?C.tooth:C.chaos,.9)}}
 if(pat==="darkness"&&(p>0||a>0)){
  const k=a>0?1:p,orbs=7;
  for(let i=0;i<orbs;i++){const an=t*2.4+i*TAU/orbs,rr=28+k*20+Math.sin(t*3+i)*4;
   const x=o.hx+Math.cos(an)*rr,y=o.hy+Math.sin(an)*rr*.6;fx(x-2,y-2,5,5,C.dk,.9);fx(x-1,y-1,3,3,C.chaos,.8)}
  GL.push({x:o.hx,y:o.hy-6,r:84+40*k,dark:1,a:.65*k});
  if(a>0){GL.push({x:o.hx,y:o.hy,r:30+a*70,rgb:C.rgbCh,a:.35*(1-a)})}}

 /* ---------- death: runtuh, hancur jadi abu, genangan racun ---------- */
 if(d>.55){
  const u=cl((d-.55)/.45,0,1),B=4;
  XO.globalCompositeOperation="destination-out";
  for(let by=0;by<H;by+=B)for(let bx=0;bx<W;bx+=B){
   const yn=cl((by-20)/(OY-20),0,1),thr=u*1.7-yn*.55;
   if(hash(bx,by)<thr){XO.fillStyle="#000";XO.fillRect(bx,by,B,B)}}
  XO.globalCompositeOperation="source-over";
  for(let i=0;i<46;i++){const hx=hash(i,7),hy=hash(i,19),x=R(hx*170-85),y0=-14-hy*100;
   const life=cl(u*1.3-hy*.5,0,1);if(life<=0||life>=1)continue;
   fx(x,y0-life*34,2+(i&1),2,i%3===0?C.ven:(i&1?C.chaos:C.b3),1-life)}
 }
 if(d>.35){const u=cl((d-.35)/.65,0,1),al=u<.85?.6:.6*(1-(u-.85)/.15);
  const rx=18+u*58,ry=5+u*13;XO.globalAlpha=al;XO.fillStyle=C.venD;
  for(let y=-ry;y<=ry;y++){const hw=R(rx*Math.sqrt(1-y*y/((ry+.5)*(ry+.5))));XO.fillRect(OX-hw,OY+4+y,hw*2,1)}
  XO.fillStyle=C.ven2;for(let y=-ry+2;y<=ry-2;y++){const hw=R((rx-4)*Math.sqrt(1-y*y/((ry+.5)*(ry+.5))));XO.fillRect(OX-hw,OY+4+y,Math.max(0,hw*2),1)}
  XO.globalAlpha=1;
  for(let i=0;i<5;i++){const b=(t*1.6+i*.37)%1;fx(Math.sin(i*5.1)*rx*.6,6-b*9,2,2,C.ven,.8*(1-b)*al*1.6)}}
 if(d>.93){XO.globalCompositeOperation="destination-out";XO.fillStyle="rgba(0,0,0,"+cl((d-.93)/.07,0,1)+")";XO.fillRect(0,0,W,H);XO.globalCompositeOperation="source-over"}
 return GL}

/* ---------- blit (sama seperti boss lain: glow aditif, kegelapan normal) ---------- */
function blit(c,x,y,right,alpha,gl,scale){
 scale=scale||1;c.save();c.globalAlpha=Math.max(0,alpha);c.translate(R(x),R(y));c.scale(right?scale:-scale,scale);
 for(const o of gl)if(o.dark){const g=c.createRadialGradient(o.x,o.y,2,o.x,o.y,o.r);g.addColorStop(0,"rgba(6,0,14,"+o.a+")");g.addColorStop(1,"rgba(6,0,14,0)");c.fillStyle=g;c.fillRect(o.x-o.r,o.y-o.r,o.r*2,o.r*2)}
 c.drawImage(O,-OX,-OY);
 c.globalCompositeOperation="lighter";
 for(const o of gl)if(!o.dark){const g=c.createRadialGradient(o.x,o.y,0,o.x,o.y,o.r);g.addColorStop(0,"rgba("+o.rgb+","+Math.min(1,o.a)+")");g.addColorStop(1,"rgba("+o.rgb+",0)");c.fillStyle=g;c.fillRect(o.x-o.r,o.y-o.r,o.r*2,o.r*2)}
 c.globalCompositeOperation="source-over";c.restore()}

/* ---------- sprite sheet (baris = animasi) ---------- */
const SHEET=[
 {row:"idle",n:6,f:i=>({t:i*.5})},
 {row:"strike",n:6,f:i=>[{p:.4},{p:1},{p:1,a:.01},{a:.5},{a:1},{r:.5}][i]},
 {row:"venom",n:5,f:i=>[{p:.5},{p:1},{a:.2},{a:.7},{r:.5}][i]},
 {row:"devour",n:6,f:i=>[{p:.5},{p:1},{a:.35},{a:.7},{a:.9},{r:.5}][i]},
 {row:"darkness",n:5,f:i=>[{p:.4},{p:1},{a:.3},{a:.8},{r:.5}][i]},
 {row:"death",n:8,f:i=>({d:[.05,.15,.3,.45,.6,.75,.88,.97][i]})}];
function sheet(ph){
 const cols=8,cv=document.createElement("canvas");cv.width=W*cols;cv.height=H*SHEET.length;const c=cv.getContext("2d");c.imageSmoothingEnabled=false;
 SHEET.forEach((r,ri)=>{for(let i=0;i<r.n;i++){const f=r.f(i),P={ph:!!ph,t:2.2+i*.5,mv:false,pat:r.row==="idle"||r.row==="death"?null:r.row,p:0,a:0,r:0,d:0,...f};
  const gl=render(P,0);blit(c,i*W+OX,ri*H+OY,true,1,gl)}});
 return cv}

window.__apepDesign={SPEC,SHEET,W,H,OX,OY,render,blit,sheet,_O:O};
})();
});

/* >>> blok #29 [boss-apep] */
HC.add(29,"boss-apep",function(){
/* ===== BOSS LEVEL 10 — APEP, SERPENT OF CHAOS · PHASE 3: IMPLEMENTATION (modul mandiri; hanya dipakai bossLv10) =====
   Integrasi Phase 1 (renderer prosedural window.__apepDesign) + Phase 2 (mekanik) ke sistem boss game (pola sama dengan Set/Ra).
   HP, kematian, reward, HP bar, nama, fase (50%), skala level, dan kesulitan memakai sistem boss yang sudah ada.
   Serangan:  SERPENT STRIKE (area bertelegraf, berurutan) · CHAOS VENOM (volley proyektil + racun tidak menumpuk)
              DEVOUR (kunci 1 hero, damage besar, bisa dihindari) · DARKNESS (jarak pandang menyempit sementara)
   FASE II "CHAOS DEVOURER" (HP <= 50%): ATK x1.3, windup x0.85, jeda 1.2s, gerak x1.25, area/proyektil bertambah.
   Hook (patch kecil di kelas boss): tick, choose, build, fire, tele, ground, sprite, body, preview, Game.draw/top. Tidak mengubah boss lain. */
(()=>{
"use strict";
const D=window.__apepDesign;if(!D)return;
const R=Math.round,TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const CFG={
 strike:{n:[2,3],r:[26,30],reach:155,int:.5,hitPad:4,cap:.32,mult:1.5,A:.4,rec:.9},
 venom:{n:[3,5],spread:.34,speed:95,range:215,hitR:5,cap:.25,first:5,cd:[8,6.5],mult:.6,rec:.8,A:.5,
        poison:{tick:.5,dur:4,mult:.12}},
 devour:{r:17,reach:185,lock:.7,snap:.28,cap:.5,first:9,cd:[12,9],mult:2.4,rec:1.1,A:.45},
 dark:{first:12,cd:[24,19],dur:[8,10],vision:56,fadeIn:.7,fadeOut:1,rec:.9,A:.6},
 death:2.6};
let S=null,nm=null,nmT=0,hooked=null;
const rnd=(a,b)=>a+Math.random()*(b-a),alive=g=>g.heroes.filter(h=>!h.dead),
 walk=(g,x,y,r)=>window.__towerDeps.walkable(g.map,x,y,r),ev=(g,p)=>g.events.emit("bossAttack",{pattern:p}),
 dmg=(b,h,m,cp)=>Math.max(1,Math.min(Math.round(b.atk*m*(100/(100+(h.def||0)*4))*(.92+Math.random()*.16)),Math.ceil(h.maxHp*cp))),
 pi=b=>b.phase>=1?1:0,face=b=>b.faceRight?1:-1,mouth=b=>({x:b.x+face(b)*34,y:b.y-8});
function clampReach(b,x,y,reach){const dx=x-b.x,dy=y-b.y,d=Math.hypot(dx,dy);return d<=reach?{x,y}:{x:b.x+dx/d*reach,y:b.y+dy/d*reach}}

/* ================= STATE / DOM ================= */
function clearFx(s){s.projs.length=0;s.strikes.length=0;s.bite=null;s.dark=null;s.dk=0;s.pois.clear();s.fx.length=0}
function release(){S=null;if(nm)nm.classList.remove("on");const bo=document.getElementById("boss");if(bo)bo.classList.remove("apepb")}
function st(b){if(!S||S.b!==b){release();S={b,g:b.game,t:0,cd:{v:CFG.venom.first,d:CFG.devour.first,k:CFG.dark.first},act:null,strikes:[],projs:[],pois:new Map,
 dark:null,dk:0,dev:null,bite:null,ec:0,ps0:0,fx:[],gl:[],pend:null,last:null}}return S}
function hook(g){
 if(hooked===g)return;hooked=g;
 g.events.on("bossDie",()=>{if(S)clearFx(S);const bo=document.getElementById("boss");if(bo)bo.classList.remove("apepb");if(nm)nm.classList.remove("on")});
 g.events.on("levelStart",release);
 g.events.on("state",()=>{if(g.state!=="playing"&&g.state!=="paused")release()})}
function ensureDom(){
 if(!nm||!nm.isConnected){nm=document.createElement("div");nm.id="apep-name";document.body.appendChild(nm)}
 const bo=document.getElementById("boss");
 if(bo&&!bo.querySelector(".apep-ph")){
  const p=document.createElement("div");p.className="apep-ph";p.innerHTML='<span class="p1 on">FASE I · SHADOW SERPENT</span><span class="p2">FASE II · CHAOS DEVOURER</span>';bo.appendChild(p);
  const br=bo.querySelector(".bar.boss");if(br&&!br.querySelector(".stick")){const ti=document.createElement("i");ti.className="stick";br.appendChild(ti)}
  const s=document.createElement("div");s.className="apep-st";bo.appendChild(s)}}
function say(a,b){if(!nm)return;nm.classList.toggle("ec",!!(S&&S.ec));nm.innerHTML=a+(b?"<small>"+b+"</small>":"");nm.classList.add("on");clearTimeout(nmT);nmT=setTimeout(()=>nm&&nm.classList.remove("on"),1300)}

/* racun & damage murni per tick (tanpa knockback/invuln), pola sama dengan modul lain */
function drain(g,h,n,col){
 if(h.dead)return false;
 h.hp=Math.max(0,h.hp-n);h.flash=Math.max(h.flash||0,.5);g.stats.damageTaken+=n;
 g.fx.damageNumber(h.x+(Math.random()*6-3),h.y-18,"-"+n,col||"#9dff5a");
 try{g.events.emit("heroHurt",{hero:h,dmg:n})}catch(e){}
 if(h.hp<=0&&!h.dead){h.dead=true;g.events.emit("heroDown",h);g.stats.ko++;g.notify(h.name+" jatuh!")}
 return true}
function poison(s,h){const P=CFG.venom.poison,v=s.pois.get(h);if(v)v.t=P.dur;else s.pois.set(h,{t:P.dur,acc:0})}

/* ================= TICK ================= */
function tick(b,dt){
 const g=b.game;
 if(b.state==="dying"){if(S&&S.b===b&&!S.dead){S.dead=1;clearFx(S)}return}
 hook(g);ensureDom();const s=st(b),ph=pi(b),spawn=b.state==="spawn";
 s.t+=dt;
 if(b.state==="phaseshift"){if(!s.ps0){s.ps0=Math.max(.01,b.stateT);clearFx(s)}}else s.ps0=0;
 if(b.phase>=1&&!s.ec)enterChaos(b,s);
 if(!spawn&&b.state!=="phaseshift"){const k=(b.cdMul||1)*(window.__dAs||1);for(const n in s.cd)s.cd[n]=Math.max(0,s.cd[n]-dt*k)}
 if(s.act&&b.state==="recover")s.act.el+=dt;else if(b.state!=="recover")s.act=b.state==="windup"?null:s.act;
 /* darkness */
 if(s.dark){s.dark.t+=dt;const F=CFG.dark,d=s.dark;let a=1;if(d.t<F.fadeIn)a=d.t/F.fadeIn;else if(d.t>d.dur)a=1-(d.t-d.dur)/F.fadeOut;s.dk=cl(a,0,1);if(d.t>=d.dur+F.fadeOut){s.dark=null;s.dk=0}}
 /* devour: crosshair mengikuti target sampai terkunci */
 if(b.state==="windup"&&b.pattern==="devour"&&s.dev){const v=s.dev,F=CFG.devour,T=b.teles[0];
  if(!v.lock){if(v.tgt.dead){const hs=alive(g);if(hs.length)v.tgt=hs[0]}
   v.pos={x:v.tgt.x,y:v.tgt.y};
   if(b.windTotal>0&&1-b.stateT/b.windTotal>=F.lock){const cp=clampReach(b,v.pos.x,v.pos.y,F.reach);v.lock={x:cp.x,y:cp.y};g.fx.ring(v.lock.x,v.lock.y,"#ff6ae8",20,.3)}}
  const p=v.lock||clampReach(b,v.pos.x,v.pos.y,F.reach);v.cur=p;if(T){T.x=p.x;T.y=p.y}}
 /* serpent strike: hantaman berurutan */
 for(let i=s.strikes.length-1;i>=0;i--){const a=s.strikes[i];a.t+=dt;
  if(!a.done&&a.t>=a.at){a.done=1;ev(g,"slam");g.fx.ring(a.x,a.y,"#ff5a9a",a.r,.35);g.fx.burst(a.x,a.y-4,"#2c1a4a",8);g.fx.burst(a.x,a.y-6,"#f4f0dc",4);g.camera.shake(2,.2);s.fx.push({k:"impact",x:a.x,y:a.y,r:a.r,t:0,d:.5});
   for(const h of alive(g))if(Math.hypot(h.x-a.x,h.y-a.y)<=a.r+CFG.strike.hitPad)h.takeDamage(dmg(b,h,CFG.strike.mult,CFG.strike.cap),a.x,a.y)}
  if(a.done&&a.t>=a.at+.5)s.strikes.splice(i,1)}
 /* devour: gigitan */
 if(s.bite){const q=s.bite;q.t+=dt;
  if(!q.done&&q.t>=CFG.devour.snap){q.done=1;ev(g,"slam");g.fx.ring(q.x,q.y,"#ff2a8a",26,.4);g.fx.burst(q.x,q.y-4,"#f4f0dc",8);g.camera.shake(3,.25);s.fx.push({k:"chomp",x:q.x,y:q.y,t:0,d:.5});
   for(const h of alive(g))if(Math.hypot(h.x-q.x,h.y-q.y)<=CFG.devour.r+(h.r||6))h.takeDamage(dmg(b,h,CFG.devour.mult,CFG.devour.cap),q.x,q.y)}
  if(q.t>=CFG.devour.snap+.6)s.bite=null}
 /* proyektil racun */
 for(let i=s.projs.length-1;i>=0;i--){const p=s.projs[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;p.age+=dt;let gone=p.life<=0;
  if(!gone&&!walk(g,p.x,p.y,1))gone=true;
  if(!gone)for(const h of alive(g)){if(Math.hypot(h.x-p.x,h.y-p.y)>CFG.venom.hitR+(h.r||6))continue;
   if(h.takeDamage(dmg(b,h,CFG.venom.mult,CFG.venom.cap),p.x,p.y)){poison(s,h);s.fx.push({k:"splash",x:h.x,y:h.y,t:0,d:.5});g.fx.burst(h.x,h.y-6,"#7cff3a",6);gone=true;break}}
  if(gone)s.projs.splice(i,1)}
 /* racun: satu efek per hero, di-refresh (tidak menumpuk), tidak membunuh */
 const P=CFG.venom.poison;
 for(const [h,v] of s.pois){if(h.dead){s.pois.delete(h);continue}
  v.t-=dt;v.acc+=dt;
  while(v.acc>=P.tick){v.acc-=P.tick;let n=dmg(b,h,P.mult,1);n=Math.min(n,Math.max(0,Math.floor(h.hp)-1));if(n>0)drain(g,h,n)}
  if(v.t<=0)s.pois.delete(h)}
 for(let i=s.fx.length-1;i>=0;i--){s.fx[i].t+=dt;if(s.fx[i].t>=s.fx[i].d)s.fx.splice(i,1)}
 /* HUD */
 const bo=document.getElementById("boss");
 if(bo&&g.boss===b){bo.classList.add("apepb");const tg=bo.querySelector(".apep-st");
  if(tg){const f=n=>s.cd[n]<=0?"SIAP":Math.ceil(s.cd[n])+"s",tx="VENOM "+f("v")+" · DEVOUR "+f("d")+" · DARKNESS "+(s.dark?"AKTIF":f("k"))+(s.pois.size?" · RACUN "+s.pois.size:"");
   if(tg.textContent!==tx)tg.textContent=tx}
  const q1=bo.querySelector(".apep-ph .p1"),q2=bo.querySelector(".apep-ph .p2");if(q1)q1.classList.toggle("on",!s.ec);if(q2)q2.classList.toggle("on",!!s.ec)}}

function enterChaos(b,s){
 const g=b.game;s.ec=1;s.last=null;
 g.fx.ring(b.x,b.y-40,"#ff4adf",90,.9);g.fx.ring(b.x,b.y-40,"#b8ff3a",50,.6);g.fx.burst(b.x,b.y-50,"#c04aff",16);g.camera.shake(4,.5);
 say("CHAOS DEVOURER","FASE II")}

/* ================= PEMILIHAN POLA / TELEGRAPH / EKSEKUSI ================= */
function choose(b){
 const s=st(b),g=b.game,T=g.nearestHero(b.x,b.y);if(!T)return null;
 const d=Math.hypot(T.x-b.x,T.y-b.y),c=[];
 if(s.cd.k<=0&&!s.dark)c.push(["darkness",3.2]);
 if(s.cd.d<=0&&d<=CFG.devour.reach)c.push(["devour",2.6]);
 if(s.cd.v<=0)c.push(["venom",2.2]);
 if(d<=CFG.strike.reach)c.push(["strike",3]);
 if(!c.length)c.push(["strike",1]);
 const f=c.filter(x=>x[0]!==s.last),L=f.length?f:c;let sum=0;for(const x of L)sum+=x[1];
 let r=Math.random()*sum,p=L[0][0];for(const x of L){r-=x[1];if(r<=0){p=x[0];break}}
 s.last=p;return p}
function build(b,p,e){
 const g=b.game,s=st(b),ph=pi(b),hs=alive(g);if(!hs.length)return[];
 if(p==="strike"){const n=CFG.strike.n[ph],r=CFG.strike.r[ph],o=[];
  hs.sort((u,v)=>Math.hypot(u.x-b.x,u.y-b.y)-Math.hypot(v.x-b.x,v.y-b.y));
  for(let i=0;i<n;i++){const h=hs[i%hs.length],j=i>=hs.length?{x:rnd(-35,35),y:rnd(-35,35)}:{x:0,y:0},q=clampReach(b,h.x+j.x,h.y+j.y,CFG.strike.reach);o.push({kind:"circle",x:q.x,y:q.y,r})}
  s.pend=o.map(z=>({x:z.x,y:z.y,r:z.r}));return o}
 if(p==="venom"){const m=mouth(b),T=g.nearestHero(b.x,b.y)||e,dir=T?Math.atan2(T.y-m.y,T.x-m.x):0,n=CFG.venom.n[ph],o=[];
  for(let i=0;i<n;i++)o.push({kind:"line",x:m.x,y:m.y,angle:dir+(n===1?0:(i/(n-1)-.5)*CFG.venom.spread*2),length:CFG.venom.range*.6,width:3});
  return o}
 if(p==="devour"){const tgt=hs[Math.floor(Math.random()*hs.length)],q=clampReach(b,tgt.x,tgt.y,CFG.devour.reach);
  s.dev={tgt,lock:null,pos:{x:tgt.x,y:tgt.y},cur:q};return[{kind:"circle",x:q.x,y:q.y,r:CFG.devour.r}]}
 if(p==="darkness")return[];
 return null}
function finishAct(b,s,pat,A,Rv){b.teles=[];b.tele=null;b.finish(A+Rv);s.act={pat,total:Math.max(.01,b.stateT),aF:A/(A+Rv),el:0}}
function fire(b,tg){
 const p=b.pattern;if(p!=="strike"&&p!=="venom"&&p!=="devour"&&p!=="darkness")return false;
 const g=b.game,s=st(b),ph=pi(b);
 if(p==="strike"){ev(g,"slam");const areas=(s.pend||[]).slice(0,CFG.strike.n[ph]),F=CFG.strike;
  s.strikes=areas.map((a,i)=>({x:a.x,y:a.y,r:a.r,at:i*F.int+.12,t:0,done:0}));s.pend=null;
  say("SERPENT STRIKE","");finishAct(b,s,p,(areas.length-1)*F.int+F.A,F.rec);return true}
 if(p==="venom"){ev(g,"bolt");const F=CFG.venom,m=mouth(b),lines=b.teles.slice();
  for(const z of lines)s.projs.push({x:m.x,y:m.y,vx:Math.cos(z.angle)*F.speed,vy:Math.sin(z.angle)*F.speed,life:F.range/F.speed,age:0});
  s.cd.v=F.cd[ph];s.fx.push({k:"puff",x:m.x,y:m.y,t:0,d:.35});g.fx.burst(m.x,m.y-8,"#7cff3a",8);
  say("CHAOS VENOM","");finishAct(b,s,p,F.A,F.rec);return true}
 if(p==="devour"){ev(g,"slam");const F=CFG.devour,v=s.dev,q=v&&(v.lock||v.cur)||{x:b.x,y:b.y};
  s.bite={x:q.x,y:q.y,t:0,done:0};s.cd.d=F.cd[ph];s.dev=null;say("DEVOUR","");finishAct(b,s,p,F.A,F.rec);return true}
 /* darkness */
 ev(g,"summon");const F=CFG.dark;s.dark={t:0,dur:F.dur[ph]};s.cd.k=F.cd[ph];
 g.fx.ring(b.x,b.y-60,"#c04aff",70,.9);g.fx.burst(b.x,b.y-60,"#c04aff",12);g.camera.shake(3,.4);
 say("DARKNESS","JARAK PANDANG MENYEMPIT");finishAct(b,s,p,F.A,F.rec);return true}
/* telegraph persisten agar AI hero menghindari hantaman yang belum jatuh, gigitan, dan proyektil racun */
function tele(b,a){
 if(!S||S.b!==b)return a;const o=a.slice();
 for(const z of S.strikes)if(!z.done)o.push({kind:"circle",x:z.x,y:z.y,r:z.r});
 if(S.bite&&!S.bite.done)o.push({kind:"circle",x:S.bite.x,y:S.bite.y,r:CFG.devour.r});
 for(const p of S.projs)o.push({kind:"circle",x:p.x,y:p.y,r:9});
 return o}

/* ================= POSE (jembatan ke renderer Phase 1) ================= */
function pose(b){
 const g=b.game,P={ph:b.phase>=1,t:g.time,mv:!!(b.anim&&b.anim.name==="move"),pat:null,p:0,a:0,r:0,d:0},s=S&&S.b===b?S:null;
 if(b.state==="dying"){P.d=cl((b.deathT||0)/CFG.death,0,1);return P}
 if(b.state==="phaseshift"){P.pat="darkness";const k=s&&s.ps0?1-b.stateT/s.ps0:0;if(k<.7)P.p=cl(k/.7,0,1);else{P.p=1;P.a=cl((k-.7)/.3,0,1)}return P}
 if(b.state==="windup"&&b.windTotal>0){P.pat=b.pattern;P.p=cl(1-b.stateT/b.windTotal,0,1);return P}
 if(b.state==="recover"&&s&&s.act){const c=s.act,f=cl(1-b.stateT/c.total,0,1);P.pat=c.pat;P.p=1;
  if(f<c.aF){if(c.pat==="strike"){const l=c.el%CFG.strike.int,k=l<.3?l/.3:1-(l-.3)/(CFG.strike.int-.3);P.a=cl(k,0,1)}else P.a=cl(f/c.aF,0,1)}
  else{P.a=1;P.r=cl((f-c.aF)/(1-c.aF),0,1)}}
 return P}
function sprite(c,b,alpha,sx){
 const s=st(b),P=pose(b),gl=D.render(P,b.flash);s.gl=gl;
 D.blit(c,b.x+sx,b.y,b.faceRight,b.state==="dying"?1:alpha,gl,1);return true}
function preview(c,id,frame){
 if(id!=="bossLv10")return false;
 D.render({ph:false,t:1+frame*.45,pat:null,mv:false,p:0,a:0,r:0,d:0},0);
 c.imageSmoothingEnabled=true;c.drawImage(D._O,D.OX-22,D.OY-132,64,64,0,0,32,32);c.imageSmoothingEnabled=false;return true}

/* ================= VISUAL DUNIA ================= */
function drawTele(c,t,time,p,dark){
 if(t.kind==="strike"){const q=Math.min(1,p);
  c.fillStyle="rgba(160,30,90,"+(.1+.22*q).toFixed(2)+")";c.beginPath();c.arc(t.x,t.y,t.r,0,TAU);c.fill();
  c.strokeStyle="rgba(255,80,140,"+(.5+.4*Math.sin(time*18)*.5*q+.2).toFixed(2)+")";c.lineWidth=2;c.beginPath();c.arc(t.x,t.y,t.r,0,TAU);c.stroke();
  c.fillStyle="rgba(255,120,180,"+(.35+.3*q).toFixed(2)+")";c.beginPath();c.arc(t.x,t.y,t.r*q,0,TAU);c.fill();
  c.fillStyle="#f4f0dc";for(let i=0;i<8;i++){const a=i*.785+time*.5,r0=t.r,r1=t.r-6*q;c.beginPath();c.moveTo(t.x+Math.cos(a)*r0,t.y+Math.sin(a)*r0);c.lineTo(t.x+Math.cos(a+.12)*r1,t.y+Math.sin(a+.12)*r1);c.lineTo(t.x+Math.cos(a-.12)*r1,t.y+Math.sin(a-.12)*r1);c.fill()}}
 if(t.kind==="devour"){const q=Math.min(1,p),r=t.r;c.strokeStyle=t.locked?"#ff2a8a":"rgba(255,160,230,.8)";c.lineWidth=t.locked?3:2;
  if(!t.locked)c.setLineDash([4,4]);c.beginPath();c.arc(t.x,t.y,r+(t.locked?2:6)*(1-q)*2,0,TAU);c.stroke();c.setLineDash([]);
  c.beginPath();c.moveTo(t.x-r-6,t.y);c.lineTo(t.x+r+6,t.y);c.moveTo(t.x,t.y-r-6);c.lineTo(t.x,t.y+r+6);c.stroke();
  if(t.locked){c.fillStyle="rgba(255,42,138,"+(.2+.3*q).toFixed(2)+")";c.beginPath();c.arc(t.x,t.y,r,0,TAU);c.fill()}}
 if(t.kind==="venom"){c.strokeStyle="rgba(124,255,58,"+(.15+.5*Math.min(1,p)).toFixed(2)+")";c.lineWidth=2;c.setLineDash([6,6]);c.beginPath();c.moveTo(t.x,t.y);c.lineTo(t.x+Math.cos(t.a)*t.len,t.y+Math.sin(t.a)*t.len);c.stroke();c.setLineDash([])}}
/* telegraf tambahan khas Apep dari state boss saat ini */
function teleList(b,s){
 const o=[];
 if(b.state==="windup"&&b.windTotal>0){const p=cl(1-b.stateT/b.windTotal,0,1);
  if(b.pattern==="strike")for(const z of b.teles)o.push({kind:"strike",x:z.x,y:z.y,r:z.r,p});
  if(b.pattern==="devour"&&s.dev){const q=s.dev.lock||s.dev.cur;if(q)o.push({kind:"devour",x:q.x,y:q.y,r:CFG.devour.r,p,locked:!!s.dev.lock})}
  if(b.pattern==="venom")for(const z of b.teles)o.push({kind:"venom",x:z.x,y:z.y,a:z.angle,len:z.length,p})}
 for(const z of s.strikes)if(!z.done)o.push({kind:"strike",x:z.x,y:z.y,r:z.r,p:1});
 if(s.bite&&!s.bite.done)o.push({kind:"devour",x:s.bite.x,y:s.bite.y,r:CFG.devour.r,p:1,locked:true});
 return o}
function ground(c,b){
 if(!S||S.b!==b)return;const s=S,t=b.game.time,x=R(b.x),y=R(b.y),g=b.game;
 c.save();
 c.fillStyle="rgba(0,0,0,.45)";c.beginPath();c.ellipse(x,y+6,62,14,0,0,TAU);c.fill();
 c.fillStyle=s.ec?"rgba(255,74,223,.10)":"rgba(124,255,58,.07)";c.beginPath();c.ellipse(x,y+4,70+Math.sin(t*2)*3,17,0,0,TAU);c.fill();
 for(const q of teleList(b,s))drawTele(c,q,t,q.p);
 for(const [h] of s.pois){if(h.dead)continue;c.fillStyle="rgba(124,255,58,.25)";c.beginPath();c.arc(R(h.x),R(h.y-8),13+Math.sin(t*8)*1.5,0,TAU);c.fill()}
 c.restore()}
function body(c,b,alpha){
 if(!S||S.b!==b)return;c.save();
 for(const [h,v] of S.pois){if(h.dead)continue;c.globalAlpha=alpha;c.fillStyle="#9dff5a";c.font="bold 8px system-ui";c.textAlign="center";c.fillText("\u2620 "+v.t.toFixed(1),R(h.x),R(h.y-30))}
 c.restore()}
/* sebelum lighting: proyektil racun + efek benturan */
function draw(c,g){
 if(!S||!S.b||g.boss!==S.b)return;const s=S;c.save();
 for(const p of s.projs){const hg=Math.max(0,86*(1-p.age/.45)),y=p.y-hg;
  c.fillStyle="rgba(0,0,0,.35)";c.fillRect(R(p.x)-2,R(p.y)+1,4,2);c.fillStyle="#3bbf2a";c.fillRect(R(p.x)-3,R(y)-3,6,6);c.fillStyle="#b8ff3a";c.fillRect(R(p.x)-1,R(y)-2,3,3)}
 for(const f of s.fx){const k=f.t/f.d;
  if(f.k==="impact"){c.strokeStyle="rgba(255,120,180,"+(1-k).toFixed(2)+")";c.lineWidth=3;c.beginPath();c.arc(f.x,f.y,f.r*(.6+k*.7),0,TAU);c.stroke();
   c.fillStyle="rgba(30,10,50,"+(.9*(1-k)).toFixed(2)+")";for(let i=0;i<9;i++){const a=i*.7,l=(f.r*.9)*Math.min(1,k*3)*(1-k*.5);c.beginPath();c.moveTo(f.x+Math.cos(a-.15)*6,f.y+Math.sin(a-.15)*6);c.lineTo(f.x+Math.cos(a)*(8+l),f.y+Math.sin(a)*(8+l)*.8-10*(1-k));c.lineTo(f.x+Math.cos(a+.15)*6,f.y+Math.sin(a+.15)*6);c.fill()}}
  if(f.k==="chomp"){c.strokeStyle="rgba(255,42,138,"+(1-k).toFixed(2)+")";c.lineWidth=3;c.beginPath();c.arc(f.x,f.y,10+k*26,0,TAU);c.stroke();c.fillStyle="rgba(244,240,220,"+(1-k).toFixed(2)+")";for(let i=0;i<6;i++){const a=i*1.05+k;c.fillRect(R(f.x+Math.cos(a)*(18-k*8))-1,R(f.y+Math.sin(a)*(18-k*8))-1,3,3)}}
  if(f.k==="puff"||f.k==="splash"){c.fillStyle="rgba(124,255,58,"+(.7*(1-k)).toFixed(2)+")";for(let i=0;i<7;i++){const a=i*.9;c.fillRect(R(f.x+Math.cos(a)*k*20)-1,R(f.y+Math.sin(a)*k*14-k*6)-1,3,3)}}}
 c.restore()}
/* setelah lighting: kegelapan Apep (telegraf + mata tetap terlihat) dan cahaya aditif */
const DKc=document.createElement("canvas"),DX=DKc.getContext("2d");
function top(c,g){
 const s=S&&S.b&&g.boss===S.b?S:null;if(!s)return;const b=s.b;
 c.save();c.globalCompositeOperation="lighter";
 for(const p of s.projs){const hg=Math.max(0,86*(1-p.age/.45)),y=p.y-hg,gr=c.createRadialGradient(p.x,y,0,p.x,y,12);gr.addColorStop(0,"rgba(124,255,58,.8)");gr.addColorStop(1,"rgba(124,255,58,0)");c.fillStyle=gr;c.fillRect(p.x-12,y-12,24,24)}
 c.restore();
 if(s.dk<=.01)return;
 const w=c.canvas.width,h=c.canvas.height,cam=g.camera,nx=-Math.round(cam.x)+cam.ox,ny=-Math.round(cam.y)+cam.oy,F=CFG.dark,k=s.dk;
 if(DKc.width!==w||DKc.height!==h){DKc.width=w;DKc.height=h}
 DX.globalCompositeOperation="source-over";DX.globalAlpha=1;DX.clearRect(0,0,w,h);
 DX.fillStyle="rgba(3,0,8,"+(.94*k).toFixed(3)+")";DX.fillRect(0,0,w,h);
 DX.globalCompositeOperation="destination-out";
 const hole=(x,y,r0,r1,a)=>{x+=nx;y+=ny;const gr=DX.createRadialGradient(x,y,r0,x,y,r1);gr.addColorStop(0,"rgba(0,0,0,"+a+")");gr.addColorStop(1,"rgba(0,0,0,0)");DX.fillStyle=gr;DX.fillRect(x-r1,y-r1,r1*2,r1*2)};
 const hs=alive(g),main=hs.find(u=>u.isPlayer)||hs[0],R0=F.vision+(520-F.vision)*(1-k);
 if(main)hole(main.x,main.y-8,R0*.45,R0,1);
 for(const a of hs)if(a!==main)hole(a.x,a.y-8,2,22,.55);
 c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation="source-over";c.drawImage(DKc,0,0);c.restore();
 /* di atas kegelapan: telegraf tetap terbaca + mata Apep menyala */
 c.save();for(const q of teleList(b,s))drawTele(c,q,g.time,q.p);
 c.globalCompositeOperation="lighter";
 for(const o of s.gl||[])if(!o.dark&&o.rgb){const x=b.x+(b.faceRight?o.x:-o.x),y=b.y+o.y,gr=c.createRadialGradient(x,y,0,x,y,o.r);gr.addColorStop(0,"rgba("+o.rgb+","+Math.min(1,o.a)+")");gr.addColorStop(1,"rgba("+o.rgb+",0)");c.fillStyle=gr;c.fillRect(x-o.r,y-o.r,o.r*2,o.r*2)}
 c.restore()}

/* ================= INIT ================= */
const oi=window.__initTag;window.__initTag=function(g){if(oi)oi(g);try{hook(g);ensureDom()}catch(e){console.error("[Apep] init gagal",e)}};
window.__apep={tick,choose,build,fire,tele,ground,body,sprite,draw,top,preview,CFG,_pose:pose,get state(){return S}};
})();
});
