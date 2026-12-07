/* ===== pets.js — Pet companion =====
   Dipecah dari HollowCrypt_TownHub_Phase53_DeepForest.html. Nomor blok = urutan eksekusi asli. */

/* >>> blok #9 [blok-9] */
HC.add(9,"blok-9",function(){
/* ===== PHASE 1: PET COMPANION SYSTEM =====
   Modul mandiri (pola sama dengan modul Egypt/Cards): tidak mengubah hero, kartu, skin, boss,
   combat utama, maupun random map. Semua efek dijalankan lewat API game yang sudah ada:
   - game.damageEnemy  -> Flame Fox (multiplier damage pada serangan hero)
   - hero.receiveHeal  -> Holy Owl  (heal berkala, silentChain supaya tidak mengisi gauge chain)
   - hero.takeDamage   -> Shadow Bat (dodge) & Golden Scarab (statistik damage yang diblok)
   - hero.def          -> Golden Scarab (bonus defense, lewat rumus defense yang sudah ada)
   Hook: __cards.onRun(game) dibungkus (sama seperti modul Egypt), gambar lewat __egypt.draw.
   Konfigurasi bisa ditimpa SEBELUM script ini: window.PET_CONFIG={fox:{dmg:.25}}
   Debug/uji: window.__pets (select, stats, current, CFG). */
(()=>{
"use strict";
const LS_PET="hollow-crypt-pet";
const DEF={fox:{dmg:.18},owl:{every:4,pct:.06},bat:{dodge:.2,inv:.4},scarab:{def:10,hp:.05},
 phoenix:{every:20,pct:.12},frost:{slow:.3,vuln:.08,cap:.9},wolf:{aspd:.22,move:.10},spirit:{crit:.18,mult:1.75},turtle:{red:.15},slime:{regen:6,pct:.01}};
const CFG={};for(const k in DEF)CFG[k]={...DEF[k],...((window.PET_CONFIG||{})[k]||{})};
/* ---------- PET BOND: level 1-3, efek dasar (CFG) x level. CFG tidak pernah diubah;
   efek selalu dihitung ulang dari nilai dasar x level, jadi tidak bisa menumpuk. ---------- */
const BOND={maxLv:3,lvExp:[100,200],expRun:40,expWin:60,...((window.PET_CONFIG||{}).bond||{})};   /* lvExp[i] = EXP untuk naik dari Lv.(i+1) ke Lv.(i+2) */
const MAXEXP=BOND.lvExp.slice(0,BOND.maxLv-1).reduce((a,b)=>a+b,0);
const lvOfExp=e=>{let lv=1,r=e;for(const n of BOND.lvExp){if(lv>=BOND.maxLv||r<n)break;r-=n;lv++}return lv};

/* ---------- data pet ---------- */
const pc=v=>Math.round(v*100);
const expOf=id=>Math.max(0,Math.min(MAXEXP,Math.floor(+(store.exp&&store.exp[id])||0)));
const lvOf=id=>lvOfExp(expOf(id));
const mult=id=>lvOf(id);                                  /* 1x / 2x / 3x */
const E={fox:()=>CFG.fox.dmg*mult("fox"),owl:()=>CFG.owl.pct*mult("owl"),bat:()=>Math.min(.95,CFG.bat.dodge*mult("bat")),scarab:()=>CFG.scarab.def*mult("scarab"),
 phoenix:()=>CFG.phoenix.pct*mult("phoenix"),frost:()=>Math.min(CFG.frost.cap,CFG.frost.slow*mult("frost")),frostVuln:()=>CFG.frost.vuln*mult("frost"),wolf:()=>CFG.wolf.aspd*mult("wolf"),wolfMove:()=>CFG.wolf.move*mult("wolf"),scarabHp:()=>CFG.scarab.hp*mult("scarab"),slimePct:()=>CFG.slime.pct*mult("slime"),
 spirit:()=>Math.min(.9,CFG.spirit.crit*mult("spirit")),turtle:()=>Math.min(.8,CFG.turtle.red*mult("turtle")),slime:()=>CFG.slime.regen*mult("slime")};
const PETS={
 fox:{id:"fox",name:"Flame Fox",role:"Bonus Damage",color:"#ff7a1a",glow:"255,122,26",
  short:()=>`+${pc(E.fox())}% DMG`,desc:()=>`Semua serangan party +${pc(E.fox())}% damage.`},
 owl:{id:"owl",name:"Holy Owl",role:"Pemulih HP",color:"#ffe08a",glow:"255,224,138",
  short:()=>`HEAL ${pc(E.owl())}%/${CFG.owl.every}s`,desc:()=>`Tiap ${CFG.owl.every} detik memulihkan ${pc(E.owl())}% Max HP hero yang paling terluka.`},
 bat:{id:"bat",name:"Shadow Bat",role:"Bonus Dodge",color:"#9a6cff",glow:"154,108,255",
  short:()=>`DODGE ${pc(E.bat())}%`,desc:()=>`${pc(E.bat())}% peluang hero menghindari serangan sepenuhnya.`},
 scarab:{id:"scarab",name:"Golden Scarab",role:"Bonus Defense",color:"#ffc83d",glow:"255,200,61",
  short:()=>`DEF +${E.scarab()} · HP +${pc(E.scarabHp())}%`,desc:()=>`Defense seluruh party +${E.scarab()} (damage masuk berkurang) dan Max HP seluruh party +${pc(E.scarabHp())}%.`}
};
PETS.phoenix={id:"phoenix",name:"Phoenix",role:"Pemulih Massal",color:"#ff6a1a",glow:"255,106,26",
  short:()=>`HEAL ${pc(E.phoenix())}%/${CFG.phoenix.every}s`,desc:()=>`Tiap ${CFG.phoenix.every} detik memulihkan ${pc(E.phoenix())}% Max HP seluruh hero yang hidup.`};
PETS.frost={id:"frost",name:"Frost Dragon",role:"Slow Musuh",color:"#7fd4ff",glow:"127,212,255",
  short:()=>`SLOW ${pc(E.frost())}% · +${pc(E.frostVuln())}% DMG`,desc:()=>`Kecepatan gerak musuh turun ${pc(E.frost())}% (boss maks. 30%). Musuh yang terkena slow menerima damage +${pc(E.frostVuln())}%.`};
PETS.wolf={id:"wolf",name:"Thunder Wolf",role:"Attack Speed",color:"#ffe23a",glow:"255,226,58",
  short:()=>`ASPD +${pc(E.wolf())}% · MOVE +${pc(E.wolfMove())}%`,desc:()=>`Kecepatan serangan hero +${pc(E.wolf())}% dan kecepatan gerak hero +${pc(E.wolfMove())}%.`};
PETS.spirit={id:"spirit",name:"Shadow Spirit",role:"Critical Chance",color:"#d58cff",glow:"213,140,255",
  short:()=>`CRIT +${pc(E.spirit())}%`,desc:()=>`+${pc(E.spirit())}% peluang serangan party menjadi critical (damage x${CFG.spirit.mult}).`};
PETS.turtle={id:"turtle",name:"Golden Turtle",role:"Damage Reduction",color:"#e8b82a",glow:"232,184,42",
  short:()=>`DMG -${pc(E.turtle())}%`,desc:()=>`Damage yang diterima hero berkurang ${pc(E.turtle())}%.`};
PETS.slime={id:"slime",name:"Forest Slime",role:"Regenerasi HP",color:"#5fd35a",glow:"95,211,90",
  short:()=>`REGEN ${E.slime()}+${pc(E.slimePct())}%/s`,desc:()=>`Seluruh hero yang hidup pulih ${E.slime()} HP + ${pc(E.slimePct())}% Max HP per detik.`};
const ORDER=["fox","owl","bat","scarab","phoenix","frost","wolf","spirit","turtle","slime"];
/* Phase 2: harga (Gold, dompet lama __wallet). Bisa ditimpa: window.PET_CONFIG={prices:{fox:200}} */
const PRICE={fox:350,owl:400,bat:450,scarab:500,phoenix:600,frost:650,wolf:550,spirit:600,turtle:500,slime:450,...((window.PET_CONFIG||{}).prices||{})};
const priceOf=id=>Math.max(0,Math.floor(+PRICE[id]||0));

/* ---------- sprite pixel-art (dirender sekali ke canvas kecil) ---------- */
const mk=(w,h,fn)=>{const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.imageSmoothingEnabled=false;fn(x);return c};
const rc=x=>(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const fromRows=(rows,pal)=>mk(rows[0].length,rows.length,x=>{rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const k=r[i];if(k!==".")(x.fillStyle=pal[k],x.fillRect(i,j,1,1))}})});

const foxF=f=>mk(15,12,x=>{const R=rc(x),O="#ff7a1a",D="#b8400d",C="#fff1d6",Y="#ffd25a",K="#2a1020";
 const ty=f?1:0;
 R(0,4+ty,4,4,O);R(0,3+ty,3,2,Y);R(1,2+ty,2,2,"#fff3a0");        /* ekor + ujung api */
 R(3,5,8,5,O);R(5,8,5,2,C);                                          /* badan + perut */
 R(f?4:5,9,2,3,D);R(f?9:8,9,2,3,D);                                  /* kaki (2 frame) */
 R(9,3,5,5,O);R(12,5,3,3,C);R(14,5,1,1,K);R(11,4,1,1,K);R(9,7,2,1,C);/* kepala, moncong, hidung, mata */
 R(9,1,2,3,O);R(12,1,2,3,O);R(9,1,1,1,D);R(13,1,1,1,D)});           /* telinga */
const owlF=f=>mk(14,13,x=>{const R=rc(x),O="#f1e6c4",S="#cdb887",G="#ffb030",K="#2a1a10",W="#e8d28a";
 R(3,0,2,2,S);R(9,0,2,2,S);R(3,1,8,9,O);R(3,8,8,2,S);                /* telinga, badan */
 R(4,3,2,3,"#fff2b0");R(8,3,2,3,"#fff2b0");R(5,4,1,2,K);R(8,4,1,2,K);R(6,5,2,2,G); /* mata, paruh */
 R(5,7,1,1,S);R(8,7,1,1,S);R(6,8,2,1,S);R(5,9,1,1,S);R(8,9,1,1,S);   /* bulu perut */
 R(5,10,1,2,G);R(8,10,1,2,G);                                         /* kaki */
 if(!f){R(0,2,3,6,W);R(11,2,3,6,W);R(0,1,2,2,S);R(12,1,2,2,S)}       /* sayap naik */
 else{R(0,5,3,6,W);R(11,5,3,6,W);R(0,9,2,2,S);R(12,9,2,2,S)}});      /* sayap turun */
const BATP={P:"#6a47a0",D:"#2e1f4a",R:"#ff4a6a",W:"#ffffff"};
const batUp=fromRows(["P....D..D....P","PP...DDDD...PP","PPP.DRDDRD.PPP",".PPPDDDDDDPPP.","..PPPDWWDPPP..","...PP.DD.PP...","....P......P.."],BATP);
const batDn=fromRows([".....D..D.....",".....DDDD.....","....DRDDRD....","PPPPDDDDDDPPPP",".PPPPDWWDPPPP.","..PPP.DD.PPP..","...P........P."],BATP);
const scarF=f=>mk(12,9,x=>{const R=rc(x),G="#ffc83d",K="#3a2410",B="#2b6fd6";
 R(2,1,7,1,G);R(1,2,9,4,G);R(2,6,7,1,"#c98f1a");R(5,1,1,6,"#7a4a0a");R(3,2,2,1,"#fff3a0");
 R(10,3,2,3,B);R(11,2,1,1,B);R(11,4,1,1,"#fff");
 const o=f?1:0;R(2+o,7,1,2,K);R(5+o,7,1,2,K);R(8+o,7,1,2,K)});
const phxF=f=>mk(14,13,x=>{const R=rc(x),Rd="#e8321a",O="#ff8a1a",Y="#ffd23a",K="#2a1020";
 R(4,4,6,6,O);R(5,1,4,4,O);R(6,0,2,1,Rd);R(5,0,1,1,Y);R(6,2,1,1,K);R(8,2,1,1,K);R(6,3,2,2,Y);R(5,6,4,3,Y);R(5,10,4,3,Rd);R(6,11,2,2,Y);
 if(!f){R(0,2,4,5,Rd);R(0,1,2,2,O);R(10,2,4,5,Rd);R(12,1,2,2,O)}else{R(0,5,4,5,Rd);R(1,9,2,2,O);R(10,5,4,5,Rd);R(11,9,2,2,O)}});
const frostF=f=>mk(16,12,x=>{const R=rc(x),B1="#7fd4ff",B2="#3a8fd0",W="#e8f8ff",K="#10203a";
 R(0,6,4,2,B2);R(0,5,2,1,B1);R(3,4,8,5,B1);R(4,7,6,2,W);R(f?5:4,9,2,3,B2);R(f?9:10,9,2,3,B2);
 R(10,2,5,4,B1);R(13,4,3,2,B1);R(12,3,1,1,K);R(10,0,1,3,W);R(12,0,1,2,W);R(4,3,1,1,W);R(7,3,1,1,W);
 if(!f)R(5,0,4,4,B2);else R(5,2,4,3,B2)});
const wolfF=f=>mk(15,12,x=>{const R=rc(x),G="#7a86a8",D="#4a5478",L="#c9d4f0",Y="#ffe23a",K="#10101a";
 R(0,4,4,2,D);R(0,3,2,1,G);R(3,4,8,5,G);R(5,8,5,1,L);R(f?4:5,9,2,3,D);R(f?9:8,9,2,3,D);
 R(10,2,5,5,G);R(13,4,2,3,L);R(14,4,1,1,K);R(12,3,1,1,Y);R(10,0,2,3,G);R(12,0,2,2,G);
 R(6,5,1,1,Y);R(7,6,1,1,Y);R(6,7,1,1,Y)});
const SPP={D:"#2a1a4a",P:"#6a47a0",E:"#ff4af0",W:"#d9c4ff"};
const spiA=fromRows(["....DDDD....","...DPPPPD...","..DPPPPPPD..","..DPEPPEPD..","..DPPPPPPD..","..DPPDDPPD..","..DPPPPPPD..",".DPPPPPPPPD.",".DPPPPPPPPD.",".DPPDPPDPPD.","..D..DP..D.."],SPP);
const spiB=fromRows(["....DDDD....","...DPPPPD...","..DPPPPPPD..","..DPEPPEPD..","..DPPPPPPD..","..DPPDDPPD..","..DPPPPPPD..",".DPPPPPPPPD.",".DPPPPPPPPD.",".DPDPPDPPDD.",".D..DPD...D."],SPP);
const turtF=f=>mk(14,10,x=>{const R=rc(x),S="#ffc83d",S2="#c98f1a",H="#fff3a0",G="#5fae5a",K="#1a2a1a";
 R(3,0,7,1,S);R(2,1,9,5,S);R(2,6,9,1,S2);R(4,2,2,2,S2);R(7,2,2,2,S2);R(5,1,3,1,H);
 R(11,3,3,3,G);R(13,4,1,1,K);R(0,5,2,1,G);R(f?3:2,7,2,3,G);R(f?8:9,7,2,3,G)});
const slimeF=f=>mk(12,9,x=>{const R=rc(x),G="#5fd35a",D="#2d8a3a",L="#b8ff9a",K="#10301a";
 if(!f){R(3,1,6,1,G);R(2,2,8,1,G);R(1,3,10,6,G);R(3,4,1,2,K);R(8,4,1,2,K);R(3,2,2,1,L)}
 else{R(3,2,6,1,G);R(1,3,10,1,G);R(0,4,12,5,G);R(3,5,1,2,K);R(8,5,1,2,K);R(3,3,2,1,L)}
 R(5,0,3,1,D);R(6,1,1,1,D)});
const SPR={fox:[foxF(0),foxF(1)],owl:[owlF(0),owlF(1)],bat:[batUp,batDn],scarab:[scarF(0),scarF(1)],
 phoenix:[phxF(0),phxF(1)],frost:[frostF(0),frostF(1)],wolf:[wolfF(0),wolfF(1)],spirit:[spiA,spiB],turtle:[turtF(0),turtF(1)],slime:[slimeF(0),slimeF(1)]};
const FLIP=new Set(["fox","scarab","frost","wolf","turtle"]);
/* tinggi melayang & ukuran bayangan per pet */
const LOOK={fox:{z:0,sh:5,fps:[3,10]},owl:{z:11,sh:4,fps:[3,8]},bat:{z:12,sh:4,fps:[10,14]},scarab:{z:0,sh:4,fps:[0,9]},
 phoenix:{z:11,sh:4,fps:[3,8]},frost:{z:6,sh:5,fps:[3,9]},wolf:{z:0,sh:5,fps:[0,10]},spirit:{z:10,sh:3,fps:[2,6]},turtle:{z:0,sh:5,fps:[0,5]},slime:{z:0,sh:4,fps:[2,8]}};

const glowCache={};
function glowImg(rgb){return glowCache[rgb]||(glowCache[rgb]=mk(32,32,x=>{const g=x.createRadialGradient(16,16,0,16,16,16);
 g.addColorStop(0,`rgba(${rgb},.9)`);g.addColorStop(.4,`rgba(${rgb},.3)`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(0,0,32,32)}))}

/* ---------- state ---------- */
let G=null,run=0;
/* Phase 2: koleksi pet permanen (localStorage, pola sama dengan skin/kartu).
   owned = id pet yang dibeli; equipped = id pet aktif atau null (tanpa pet). */
const LS_PETS="hollow-crypt-pets";
let memStore=null;
const store=(()=>{let o=null;try{o=JSON.parse(localStorage.getItem(LS_PETS)||"null")}catch{}o=o||memStore;
 const own=Array.isArray(o&&o.owned)?[...new Set(o.owned.filter(id=>PETS[id]))]:[];
 const exp={};for(const id of Object.keys(PETS)){const v=Math.floor(+(o&&o.exp&&o.exp[id])||0);if(v>0)exp[id]=Math.min(v,MAXEXP)}
 return{owned:own,equipped:o&&own.includes(o.equipped)?o.equipped:null,exp}})();
const saveStore=()=>{memStore=JSON.parse(JSON.stringify(store));try{localStorage.setItem(LS_PETS,JSON.stringify(store))}catch{}};
const P={id:store.equipped,x:0,y:0,t:0,fx:1,fy:0,face:1,moving:false,pulse:0,fxT:0,heal:0,phx:CFG.phoenix.every,parts:[],
 stats:{dmgBonus:0,healed:0,dodged:0,blocked:0,crits:0,reduced:0}};
const rnd=Math.random;
const isHero=a=>!!G&&G.heroes.includes(a);
const solid=(x,y)=>{try{return G.map.isSolidAtPixel(x,y)}catch{return false}};
const lead=g=>{const p=g.player;return p&&!p.dead?p:g.heroes.find(h=>!h.dead)||null};
const pet=()=>PETS[P.id];

/* ---------- partikel kecil ---------- */
function sp(x,y,vx,vy,life,col,s=1){if(P.parts.length>70)P.parts.shift();P.parts.push({x,y,vx,vy,t:0,life,col,s})}
function updParts(dt){const a=P.parts;for(let i=a.length-1;i>=0;i--){const p=a[i];p.t+=dt;if(p.t>=p.life){a.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.97}}

/* ---------- efek pasif ---------- */
function applyDef(g){
 const b=P.id==="scarab"?E.scarab():0,hpP=P.id==="scarab"?E.scarabHp():0,mv=P.id==="wolf"?E.wolfMove():0;
 for(const h of g.heroes){
  const old=h.__petDef||0;h.def=Math.max(0,h.def-old+b);h.__petDef=b;
  /* Max HP: bonus dihitung dari Max HP TANPA bonus pet sebelumnya, lalu HP saat ini ikut selisihnya */
  const oh=h.__petHp||0,base=h.maxHp-oh,add=Math.round(base*hpP);
  if(add!==oh){h.maxHp=base+add;if(!h.dead)h.hp=Math.max(1,Math.min(h.maxHp,h.hp+(add-oh)))}
  h.__petHp=add;
  /* Move speed: rasio terhadap bonus sebelumnya; _cb (basis slow kartu) ikut disesuaikan agar tidak bocor */
  const om=h.__petMv||0,r=(1+mv)/(1+om);
  if(Math.abs(r-1)>1e-9){h.speed*=r;if(h._cb!=null)h._cb*=r}
  h.__petMv=mv}}

function wrapGame(g){
 if(g.__petDmg)return;g.__petDmg=1;
 const orig=g.damageEnemy.bind(g);
 g.damageEnemy=function(t,e,s,...r){
  if(P.id==="spirit"&&isHero(e)&&t&&!t.immune&&rnd()<E.spirit()){   /* critical: sekali per serangan, dari damage dasar */
   s=s*CFG.spirit.mult;P.stats.crits++;P.pulse=1;
   g.fx.damageNumber(t.x,t.y-30,"CRIT","#d58cff",true);g.fx.burst(t.x,t.y-8,"#d58cff",4)}
  if(P.id==="frost"&&isHero(e)&&t&&!t.immune&&t.__petSlow&&t.__petSlow<1){   /* musuh sedang terkena slow Frost Dragon */
   s=s*(1+E.frostVuln());
   if(P.t-P.fxT>.25){P.fxT=P.t;P.pulse=1;g.fx.burst(t.x,t.y-8,"#7fd4ff",3)}}
  if(P.id==="fox"&&isHero(e)&&t&&!t.immune){
   const fd=E.fox(),hp0=t.hp;orig(t,e,s*(1+fd),...r);
   const dealt=Math.max(0,hp0-t.hp);P.stats.dmgBonus+=dealt*fd/(1+fd);
   if(dealt>0&&P.t-P.fxT>.25){P.fxT=P.t;P.pulse=1;g.fx.burst(t.x,t.y-8,"#ff7a1a",3);g.fx.burst(t.x,t.y-8,"#ffd25a",2)}
   return}
  return orig(t,e,s,...r)}}

function wrapHero(h){
 if(h.__petW)return;h.__petW=1;const orig=h.takeDamage.bind(h);
 const ou=h.update.bind(h);
 h.update=function(t,e){            /* Thunder Wolf: cooldown & animasi serangan berjalan lebih cepat (sekali per frame) */
  ou(t,e);
  if(P.id==="wolf"&&!this.dead&&t>0){const x=t*E.wolf();
   this.attackCd=Math.max(0,this.attackCd-x);if(this.atkState)this.atkState.t+=x}}
 h.takeDamage=function(t,ex,ey){
  const g=G;
  if(g&&P.id==="bat"&&!this.dead&&this.invuln<=0&&g.chain.run<=0&&rnd()<E.bat()){
   this.invuln=Math.max(this.invuln,CFG.bat.inv);P.stats.dodged++;P.pulse=1;
   g.fx.damageNumber(this.x,this.y-18,"DODGE","#b48cff",true);
   g.fx.ring(this.x,this.y,"#9a6cff",18,.35);g.fx.burst(this.x,this.y-6,"#9a6cff",6);
   for(let i=0;i<6;i++)sp(this.x+(rnd()*8-4),this.y-6+(rnd()*6-3),rnd()*30-15,-8-rnd()*10,.5,"#b48cff",1);
   return false}
  if(P.id==="turtle"&&!this.dead&&this.invuln<=0&&g&&g.chain.run<=0){
   const nt=Math.max(1,Math.round(t*(1-E.turtle())));P.stats.reduced+=t-nt;t=nt;P.pulse=1;g.fx.ring(this.x,this.y,"#e8b82a",12,.25)}
  const r=orig(t,ex,ey);
  if(r&&g&&P.id==="scarab"&&this.__petDef){
   const b=this.__petDef,base=t*(100+this.def*4)/(100+(this.def-b)*4);
   P.stats.blocked+=Math.max(0,Math.round(base-t));P.pulse=1;
   g.fx.ring(this.x,this.y,"#ffc83d",14,.3)}
  return r}}

function phoenixTick(dt){
 P.phx-=dt;if(P.phx>0)return;
 let any=false;
 for(const h of G.heroes){if(h.dead||h.hp>=h.maxHp)continue;
  const got=h.receiveHeal(Math.max(1,Math.round(h.maxHp*E.phoenix())),{silentChain:true});
  if(got>0){any=true;P.stats.healed+=got;G.fx.ring(h.x,h.y,"#ff8a1a",22,.5);G.fx.burst(h.x,h.y-8,"#ffd23a",6)}}
 if(any){P.phx=CFG.phoenix.every;P.pulse=1;
  for(let i=0;i<10;i++)sp(P.x+(rnd()*10-5),P.y-LOOK.phoenix.z-4,rnd()*30-15,-10-rnd()*14,.7,i%2?"#ffd23a":"#ff6a1a",i%3?1:2)}
 else P.phx=.5}                                              /* tidak ada yang terluka: tunggu, heal tidak terbuang */
function frostTick(){
 const f=P.id==="frost"?1-E.frost():1;
 for(const e of G.enemies){if(e.isTower)continue;
  const c=e.isBoss?Math.max(f,.7):f,on=e.__petSlow||1;      /* dibatalkan lalu diterapkan ulang: tidak menumpuk */
  if(Math.abs(on-c)>1e-6){e.speed=e.speed/on*c;e.__petSlow=c}}}
function slimeTick(dt){
 const fl=E.slime(),pp=E.slimePct();
 for(const h of G.heroes)if(!h.dead&&h.hp<h.maxHp)h.hp=Math.min(h.maxHp,h.hp+(fl+h.maxHp*pp)*dt)}
function owlTick(dt){
 P.heal-=dt;if(P.heal>0)return;
 let tgt=null,best=1;
 for(const h of G.heroes){if(h.dead||h.hp>=h.maxHp)continue;const r=h.hp/h.maxHp;if(r<best){best=r;tgt=h}}
 if(!tgt){P.heal=0;return}
 const got=tgt.receiveHeal(Math.max(1,Math.round(tgt.maxHp*E.owl())),{silentChain:true});
 if(got>0){P.stats.healed+=got;P.heal=CFG.owl.every;P.pulse=1;
  G.fx.ring(tgt.x,tgt.y,"#ffe08a",20,.5);
  const n=8,hz=LOOK.owl.z;                                  /* kilau emas mengalir dari owl ke hero */
  for(let i=0;i<n;i++){const k=i/n,px=P.x+(tgt.x-P.x)*k,py=P.y-hz+(tgt.y-8-(P.y-hz))*k;sp(px,py,rnd()*10-5,-6-rnd()*8,.5+k*.4,i%2?"#fff3a0":"#ffe08a",i%3?1:2)}}
 else P.heal=.5}

/* ---------- ikuti pemain ---------- */
function follow(dt,L,playing){
 const sp0=Math.hypot(L.vx||0,L.vy||0);
 if(sp0>14){P.fx=L.vx/sp0;P.fy=L.vy/sp0}else if(P.fx===0&&P.fy===0){P.fx=L.faceRight?1:-1}
 let tx,ty;
 if(P.id==="bat"){const a=P.t*1.7;tx=L.x+Math.cos(a)*15-P.fx*6;ty=L.y+Math.sin(a*1.3)*6-2}
 else{
  const back=P.id==="scarab"?13:11,side=P.id==="fox"?12:P.id==="owl"?-12:0,nx=-P.fy,ny=P.fx;
  tx=L.x;ty=L.y;
  for(const k of[1,.7,.4,0]){const cx=L.x-P.fx*back*k+nx*side*k,cy=L.y-P.fy*back*k+ny*side*k+1;
   if(!solid(cx,cy)){tx=cx;ty=cy;break}}}
 const d=Math.hypot(tx-P.x,ty-P.y);
 if(d>120){P.x=tx;P.y=ty;G.fx.burst(P.x,P.y-6,pet().color,4)}   /* warp bila tertinggal jauh */
 else{const k=1-Math.exp(-dt*(d>12?9:5)),ox=P.x,oy=P.y;P.x+=(tx-P.x)*k;P.y+=(ty-P.y)*k;
  if(solid(P.x,P.y)){P.x=ox;P.y=oy;P.x+=(L.x-P.x)*.2;P.y+=(L.y-P.y)*.2}
  P.moving=Math.hypot(P.x-ox,P.y-oy)/Math.max(dt,1e-3)>8}
 const dx=tx-P.x;if(Math.abs(dx)>1.5)P.face=dx>0?1:-1;else P.face=L.faceRight?1:-1}

function ambient(dt){
 P.fxT2=(P.fxT2||0)-dt;if(P.fxT2>0)return;
 const z=LOOK[P.id].z,tx=P.x,ty=P.y-z;
 if(P.id==="fox"){P.fxT2=.07;sp(tx-P.face*7,ty-8,rnd()*8-4,-12-rnd()*8,.55,rnd()<.5?"#ff7a1a":"#ffd25a",1)}
 else if(P.id==="owl"){P.fxT2=.22;sp(tx+(rnd()*10-5),ty-6,rnd()*6-3,6+rnd()*5,.8,"#ffe08a",1)}
 else if(P.id==="bat"){P.fxT2=.05;sp(tx+(rnd()*6-3),ty-3,rnd()*6-3,rnd()*6,.5,rnd()<.5?"#5b3d8a":"#2e1f4a",1+(rnd()<.3?1:0))}
 else if(P.id==="scarab"){P.fxT2=.18;sp(tx+(rnd()*8-4),ty-5+(rnd()*4-2),rnd()*4-2,-5,.4,rnd()<.7?"#fff3a0":"#4f8bff",1)}
 else if(P.id==="phoenix"){P.fxT2=.08;sp(tx+(rnd()*8-4),ty-2,rnd()*6-3,8+rnd()*8,.6,rnd()<.5?"#ff6a1a":"#ffd23a",1)}
 else if(P.id==="frost"){P.fxT2=.12;sp(tx-P.face*8+(rnd()*4-2),ty-4,-P.face*(6+rnd()*8),rnd()*6,.7,rnd()<.5?"#e8f8ff":"#7fd4ff",1)}
 else if(P.id==="wolf"){P.fxT2=.2;if(rnd()<.6)sp(tx+(rnd()*12-6),ty-6-rnd()*6,0,0,.18,"#ffe23a",1+(rnd()<.3?1:0))}
 else if(P.id==="spirit"){P.fxT2=.1;sp(tx+(rnd()*8-4),ty-2,rnd()*6-3,6+rnd()*6,.7,rnd()<.5?"#d58cff":"#6a47a0",1)}
 else if(P.id==="turtle"){P.fxT2=.3;sp(tx+(rnd()*10-5),ty-8,0,-4,.5,"#fff3a0",1)}
 else{P.fxT2=.25;sp(tx+(rnd()*10-5),ty-2,rnd()*4-2,-6-rnd()*4,.6,rnd()<.5?"#b8ff9a":"#5fd35a",1)}}

function tick(dt){
 const g=G;if(!g)return;const st=g.state;if(st==="paused"||st==="loading")return;
 P.t+=dt;P.pulse=Math.max(0,P.pulse-dt*3);updParts(dt);
 const L=lead(g);if(L&&P.id){follow(dt,L,st==="playing");ambient(dt)}
 if(st==="playing"&&L&&P.id==="owl")owlTick(dt);
 if(st==="playing"&&L&&P.id==="phoenix")phoenixTick(dt);
 if(st==="playing"&&L&&P.id==="slime")slimeTick(dt);
 if(st==="playing")frostTick()}

/* ---------- gambar (di dunia, setelah entitas, sebelum pencahayaan) ---------- */
function paint(c,x,y,id,t,moving,face,pulse){
 const lk=LOOK[id],fr=SPR[id],spd=moving?lk.fps[1]:lk.fps[0];
 const f=spd?Math.floor(t*spd)%fr.length:0,s=fr[f];
 let z=lk.z;
 if(id==="owl")z+=Math.sin(t*3)*1.6;
 else if(id==="bat")z+=Math.sin(t*5)*2+Math.sin(t*9.3)*.8;
 else if(id==="phoenix")z+=Math.sin(t*3)*1.6;
 else if(id==="spirit")z+=Math.sin(t*2.5)*2;
 else if(id==="frost")z+=Math.sin(t*3)*1;
 else if(id==="slime")z+=moving?Math.abs(Math.sin(t*10))*2:0;
 else if(id==="fox")z+=moving?Math.abs(Math.sin(t*12))*1.6:0;
 else z+=moving?Math.abs(Math.sin(t*14))*.8:0;
 const w=s.width,h=s.height,sc=1+.22*pulse;
 c.save();c.translate(Math.round(x),Math.round(y-z));
 if(FLIP.has(id)){c.scale(face*sc,sc)}else c.scale(sc,sc);
 c.drawImage(s,-Math.floor(w/2),-h);c.restore();
 return z}

function draw(c,g){
 if(g!==G||!P.id||g.state==="loading")return;
 const d=pet(),lk=LOOK[P.id],x=Math.round(P.x),y=Math.round(P.y);
 /* bayangan (mengecil saat melayang tinggi) */
 const zNow=lk.z+(P.id==="owl"?Math.sin(P.t*3)*1.6:0),shr=Math.max(.5,1-zNow/28);
 c.fillStyle="rgba(8,4,16,.4)";c.beginPath();c.ellipse(x,y+1,lk.sh*shr,lk.sh*.4*shr,0,0,6.283);c.fill();
 /* aura lembut */
 c.save();c.globalCompositeOperation="lighter";c.globalAlpha=.32+.35*P.pulse+.08*Math.sin(P.t*4);
 const gr=14+8*P.pulse;c.drawImage(glowImg(d.glow),x-gr,y-zNow-6-gr,gr*2,gr*2);c.restore();
 /* partikel di belakang sprite */
 for(const p of P.parts){c.globalAlpha=Math.max(0,1-p.t/p.life);c.fillStyle=p.col;c.fillRect(Math.round(p.x),Math.round(p.y),p.s,p.s)}
 c.globalAlpha=1;
 const z=paint(c,P.x,P.y,P.id,P.t,P.moving,P.face,P.pulse);
 /* ornamen per-pet */
 if(P.id==="owl"){c.strokeStyle=`rgba(255,224,138,${.6+.3*Math.sin(P.t*5)})`;c.lineWidth=1;
  c.beginPath();c.ellipse(x,Math.round(y-z-14),4,1.5,0,0,6.283);c.stroke()}
 else if(P.id==="scarab"){const gx=((P.t*9)%14)-2;if(gx>0&&gx<8){c.fillStyle="rgba(255,255,255,.85)";c.fillRect(x-4+Math.round(gx)*P.face,Math.round(y-z-6),1,2)}}
 else if(P.id==="fox"){c.fillStyle=Math.sin(P.t*20)>0?"#fff3a0":"#ffd25a";c.fillRect(Math.round(x-P.face*7),Math.round(y-z-9),1,1)}
 else if(P.id==="bat"){c.fillStyle="#ff4a6a";c.globalAlpha=.4+.4*Math.sin(P.t*8);c.fillRect(x-1,Math.round(y-z-5),2,1);c.globalAlpha=1}}

/* ---------- siklus run ---------- */
let runPet=null,awarded=0;
function addExp(id,n){
 const before=lvOf(id);store.exp=store.exp||{};
 store.exp[id]=Math.min(MAXEXP,expOf(id)+Math.max(0,Math.floor(n)));saveStore();
 const after=lvOf(id);syncUI();return{id,gain:n,before,after,up:after>before}}
function bondToast(r){
 let t=document.getElementById("pet-bond-toast");
 if(!t){t=document.createElement("div");t.id="pet-bond-toast";
  t.style.cssText="position:fixed;left:50%;bottom:calc(max(18px,env(safe-area-inset-bottom)) + 8px);transform:translateX(-50%);z-index:60;padding:8px 14px;font:700 12px var(--ui-font);background:var(--plum);color:var(--parchment);box-shadow:0 0 0 3px var(--bronze),0 0 0 6px var(--void);pointer-events:none;white-space:nowrap;transition:opacity .4s;opacity:0";
  document.body.appendChild(t)}
 const d=PETS[r.id];t.style.color=d.color;
 t.textContent=`${d.name} +${r.gain} EXP${r.up?` · Naik ke Lv. ${r.after}!`:""}`;
 t.style.opacity="1";clearTimeout(t._h);t._h=setTimeout(()=>{t.style.opacity="0"},3400)}
function onEnd(win){
 if(awarded===run||!runPet||P.id!==runPet)return;      /* hanya pet yang equipped, sekali per run */
 awarded=run;const r=addExp(runPet,win?BOND.expWin:BOND.expRun);bondToast(r)}

function onRun(g){
 G=g;run++;wrapGame(g);runPet=P.id;
 if(!g.__petBond){g.__petBond=1;g.events.on("state",s=>{if(s==="victory")onEnd(true);else if(s==="defeat")onEnd(false)})}
 for(const h of g.heroes){h.__petDef=0;h.__petHp=0;h.__petMv=0;wrapHero(h)}
 applyDef(g);
 P.stats={dmgBonus:0,healed:0,dodged:0,blocked:0,crits:0,reduced:0};
 P.parts.length=0;P.heal=CFG.owl.every;P.phx=CFG.phoenix.every;P.pulse=0;P.fx=0;P.fy=0;
 const L=lead(g);if(L){P.x=L.x-8;P.y=L.y+2;P.face=L.faceRight?1:-1}
 const my=run;
 setTimeout(()=>{if(G===g&&my===run&&g.state==="playing"&&P.id){const d=pet();g.fx.damageNumber(P.x,P.y-26,d.name,d.color,true);g.fx.ring(P.x,P.y,d.color,16,.5);g.fx.burst(P.x,P.y-8,d.color,8)}},700)}

(function hook(){
 const K=window.__cards;
 if(K&&typeof K.onRun==="function"){const o=K.onRun;K.onRun=g=>{o(g);try{onRun(g)}catch(e){console.error("[pets]",e)}}}
 else console.warn("[pets] __cards.onRun tidak ditemukan; pet tidak aktif.");
 let E=window.__egypt;if(!E)E=window.__egypt={draw(){}};
 const od=E.draw;E.draw=(c,g)=>{if(od)od(c,g);try{draw(c,g)}catch(e){console.error("[pets]",e)}};
 let last=performance.now();
 (function loop(n){requestAnimationFrame(loop);const dt=Math.min(.1,(n-last)/1000);last=n;try{tick(dt)}catch(e){console.error("[pets]",e)}})(last)})();

/* ---------- pilih pet (UI di Title screen) ---------- */
function select(id){
 if(id!==null&&!PETS[id])return false;
 if(id!==null&&!store.owned.includes(id))return false;   /* hanya pet yang sudah dimiliki */
 P.id=id;store.equipped=id;saveStore();
 P.heal=CFG.owl.every;P.phx=CFG.phoenix.every;P.parts.length=0;P.pulse=1;
 if(G){applyDef(G);const L=lead(G);if(L&&G.state!=="playing"){P.x=L.x-8;P.y=L.y+2}}
 syncUI();return true}

/* beli pet: memakai dompet Gold lama (window.__wallet) */
function buy(id){
 const d=PETS[id];if(!d)return{ok:false,err:"Pet tidak dikenal."};
 if(store.owned.includes(id))return{ok:false,err:"Pet sudah dimiliki."};
 const w=window.__wallet;if(!w)return{ok:false,err:"Dompet Gold tidak tersedia."};
 const price=priceOf(id),need=price-w.get();
 if(need>0)return{ok:false,err:`Gold tidak cukup! Butuh ${need} Gold lagi.`};
 w.set(w.get()-price);store.owned.push(id);saveStore();syncUI();return{ok:true}}

const css=document.createElement("style");css.id="pet-css";
css.textContent=`
.pet-card{max-width:600px;max-height:94vh;overflow-y:auto;touch-action:pan-y}
.pet-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:12px 0 2px}
@media(min-width:620px){.pet-grid{grid-template-columns:repeat(4,1fr)}}
.pet-opt{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 6px 8px;background:var(--plum-hi);color:var(--parchment);border:3px solid var(--bronze);font:700 11px var(--ui-font);cursor:pointer;pointer-events:auto;text-align:center;touch-action:manipulation}
.pet-opt:hover{filter:brightness(1.12)}
.pet-opt.sel{border-color:var(--gold);background:#4a3170;box-shadow:0 0 14px -2px var(--pc)}
.pet-opt canvas{width:64px;height:64px;image-rendering:pixelated}
.pet-opt b{font-size:13px;color:var(--pc)}
.pet-opt i{font-style:normal;font-size:10px;letter-spacing:.06em;text-transform:uppercase;opacity:.85}
.pet-opt p{margin:2px 0 0;font-size:10px;font-weight:400;line-height:1.35;opacity:.92}
.pet-opt .pet-on{display:none;position:absolute;top:2px;right:3px;font-size:9px;color:var(--void);background:var(--gold);padding:0 4px}
.pet-opt.sel .pet-on{display:block}
#pet-badge{position:absolute;right:max(14px,env(safe-area-inset-right));top:calc(max(14px,env(safe-area-inset-top)) + 104px);width:60px;padding:4px 2px 3px;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:8px;line-height:1.15;font-weight:700;text-align:center;pointer-events:none}
#pet-badge canvas{width:30px;height:30px;image-rendering:pixelated}
.pet-opt.locked canvas{filter:grayscale(1) brightness(.6)}
.pet-opt.locked{opacity:.9}
.pet-st{font-size:9px;font-weight:800;padding:1px 5px;letter-spacing:.04em}
.pet-st.use{background:var(--gold);color:var(--void)}
.pet-st.own{background:#3b6b3b;color:#dff7d8}
.pet-st.lock{background:var(--plum);color:var(--parchment)}
.pet-pr{font-size:10px;color:var(--gold);min-height:12px}
.pet-lv{font-size:10px;font-weight:800;color:var(--pc);margin-top:2px}
.pet-xp{display:block;width:80%;height:6px;background:var(--void);box-shadow:0 0 0 1px #000}
.pet-xp i{display:block;height:100%;width:0;background:var(--pc)}
.pet-opt.locked .pet-lv,.pet-opt.locked .pet-xp{display:none}
`;
document.head.appendChild(css);

const $=id=>document.getElementById(id);
const scr=document.createElement("section");scr.id="screen-pets";scr.className="screen hidden";
scr.setAttribute("role","dialog");scr.setAttribute("aria-label","Pet Companion");
const card=document.createElement("div");card.className="card pet-card";
card.innerHTML='<h2>Pet Collection</h2><p class="sub">Pilih 1 pet dari koleksimu. Pet mengikuti hero aktif dan efek pasifnya berlaku untuk seluruh party selama run. Pet baru dibeli di Shop.</p><div class="pet-grid"></div>';
const grid=card.querySelector(".pet-grid"),opts={};
for(const id of ORDER){const d=PETS[id],b=document.createElement("button");b.type="button";b.className="pet-opt";b.dataset.pet=id;b.style.setProperty("--pc",d.color);
 b.innerHTML=`<span class="pet-on">AKTIF</span><canvas width="16" height="16"></canvas><b>${d.name}</b><i>${d.role}</i><p></p><span class="pet-lv"></span><span class="pet-xp"><i></i></span><span class="pet-st"></span><span class="pet-pr"></span>`;
 b.onclick=()=>pick(id);grid.appendChild(b);opts[id]={el:b,cv:b.querySelector("canvas"),p:b.querySelector("p"),lv:b.querySelector(".pet-lv"),xpi:b.querySelector(".pet-xp i"),st:b.querySelector(".pet-st"),pr:b.querySelector(".pet-pr")}}
const pmsg=document.createElement("div");pmsg.className="shop-msg";pmsg.setAttribute("role","status");
let pmT=0;const msgP=(t,bad)=>{pmsg.textContent=t;pmsg.className="shop-msg"+(bad?" bad":"");clearTimeout(pmT);pmT=setTimeout(()=>{pmsg.textContent=""},2600)};
const mkBtn=(t,c)=>{const b=document.createElement("button");b.type="button";b.className="btn"+(c?" "+c:"");b.textContent=t;return b};
const noB=mkBtn("Tanpa Pet (lepas)","ghost"),shopB=mkBtn("Buka Shop","ghost");
function pick(id){
 if(store.owned.includes(id)){select(id);msgP(`${PETS[id].name} dipakai.`)}
 else msgP(`${PETS[id].name} belum dimiliki. Beli di Shop (${priceOf(id)} Gold).`,1)}
noB.onclick=()=>{if(select(null))msgP("Pet dilepas.")};
shopB.onclick=()=>{close();const sb=$("btn-shop");if(sb)setTimeout(()=>sb.click(),0)};
card.append(pmsg,noB,shopB);
const closeB=document.createElement("button");closeB.type="button";closeB.className="btn";closeB.textContent="Tutup";closeB.dataset.sfx="ui_back";
card.appendChild(closeB);scr.appendChild(card);
{const anchor=document.getElementById("screen-cards");anchor?anchor.after(scr):document.body.appendChild(scr)}

const openB=document.createElement("button");openB.id="btn-pets";openB.type="button";openB.className="btn ghost";
const how=$("btn-howto");how?how.before(openB):($("btn-start")?.after(openB));

const badge=document.createElement("div");badge.id="pet-badge";badge.className="panel";
badge.innerHTML='<canvas width="16" height="16"></canvas><span></span>';
const bcv=badge.querySelector("canvas"),btx=badge.querySelector("span");
($("hud")||document.body).appendChild(badge);

function thumb(cv,id,t,pulse=0){const x=cv.getContext("2d");x.imageSmoothingEnabled=false;x.clearRect(0,0,16,16);
 const lk=LOOK[id],fr=SPR[id],f=lk.fps[0]?Math.floor(t*(id==="bat"?8:3))%fr.length:Math.floor(t*4)%fr.length,s=fr[f];
 let off=0;if(id==="owl")off=Math.round(Math.sin(t*3));else if(id==="bat")off=Math.round(Math.sin(t*5));else off=Math.abs(Math.round(Math.sin(t*6)*.6));
 x.drawImage(s,Math.floor((16-s.width)/2),16-s.height-1-off)}

function syncUI(){
 for(const id of ORDER){const o=opts[id],own=store.owned.includes(id),eq=P.id===id;
  o.el.classList.toggle("sel",eq);o.el.classList.toggle("locked",!own);
  o.p.textContent=PETS[id].desc();
  {const lv=lvOf(id),xp=expOf(id);let into=xp;for(let i=0;i<lv-1;i++)into-=BOND.lvExp[i];const need=lv>=BOND.maxLv?0:BOND.lvExp[lv-1];
   o.lv.textContent=lv>=BOND.maxLv?`Lv. ${lv} MAX`:`Lv. ${lv}/${BOND.maxLv} · EXP ${into}/${need}`;
   o.xpi.style.width=need?`${Math.round(into/need*100)}%`:"100%"}
  o.st.textContent=eq?"DIPAKAI":own?"DIMILIKI":"BELUM DIMILIKI";o.st.className="pet-st "+(eq?"use":own?"own":"lock");
  o.pr.textContent=own?"":`${priceOf(id)} Gold`}
 openB.textContent=`Pet Collection · ${P.id?pet().name:"Tanpa Pet"} (${store.owned.length}/${ORDER.length})`;
 noB.disabled=!P.id;
 const d=pet();badge.style.display=d?"":"none";
 if(d){btx.textContent=d.short();btx.style.color=d.color}}

let uiOn=false,uiRaf=0;
function uiLoop(n){if(!uiOn)return;const t=n/1000;for(const id of ORDER)thumb(opts[id].cv,id,t);uiRaf=requestAnimationFrame(uiLoop)}
const lock=v=>{if(G)G.uiLock=v};
function open(){syncUI();pmsg.textContent="";scr.classList.remove("hidden");lock(true);uiOn=true;cancelAnimationFrame(uiRaf);uiRaf=requestAnimationFrame(uiLoop);closeB.focus()}
function close(){scr.classList.add("hidden");uiOn=false;cancelAnimationFrame(uiRaf);setTimeout(()=>lock(false),120)}
openB.onclick=open;closeB.onclick=close;
scr.addEventListener("pointerdown",e=>{if(e.target===scr)close()});
window.addEventListener("keydown",e=>{if(e.code==="Escape"&&!scr.classList.contains("hidden")){e.preventDefault();close()}});

/* badge HUD: animasi ringan ~8 fps */
let bt=0;(function bl(){requestAnimationFrame(bl);const n=performance.now();if(n-bt<120)return;bt=n;if(P.id)thumb(bcv,P.id,n/1000)})();

/* ambil referensi game lewat hook init yang sudah ada */
{const oi=window.__initCards;window.__initCards=(g,a)=>{if(typeof oi==="function")oi(g,a);G=G||g;G.uiLock=G.uiLock||false}}
syncUI();

/* ---------- bagian "Pet Companion" di Shop lama (dirender lewat hook __petShop.blocks) ---------- */
const shopCv=[];
function shopThumb(cv,id,t){const x=cv.getContext("2d");x.imageSmoothingEnabled=false;x.clearRect(0,0,32,32);
 const fr=SPR[id],s=fr[Math.floor(t*(id==="bat"?8:3))%fr.length];
 let off=0;if(id==="owl")off=Math.round(Math.sin(t*3)*1.5);else if(id==="bat")off=Math.round(Math.sin(t*5)*1.5);
 const w=s.width*2,h=s.height*2;x.drawImage(s,Math.floor((32-w)/2),32-h-3-off,w,h)}
setInterval(()=>{const r=$("screen-shop");if(!shopCv.length||!r||r.classList.contains("hidden"))return;
 const t=performance.now()/1000;for(const p of shopCv)if(p.cv.isConnected)shopThumb(p.cv,p.id,t)},140);
window.__petShop={blocks({el,img,msg,render,ask}){
 shopCv.length=0;const out=[el("div","shop-h","PET COMPANION")];
 for(const id of ORDER){
  const d=PETS[id],owned=store.owned.includes(id),eq=P.id===id,price=priceOf(id);
  const row=el("div","skin"+(eq?" eq":"")),cv=el("canvas");cv.width=cv.height=32;shopCv.push({cv,id});shopThumb(cv,id,performance.now()/1000);
  const info=el("div","skin-i"),nm=el("div","skin-n",d.name);nm.style.color=d.color;
  const tag=el("span","tag "+(eq?"use":owned?"own":"lock"),eq?"DIPAKAI":owned?"DIMILIKI":"BELUM DIMILIKI");
  const pr=el("div","skin-p");if(price>0){pr.append(img(),el("span",null,String(price)))}else pr.append(el("span",null,"GRATIS"));
  const btn=el("button","btn"+(owned&&!eq?" ghost":""));
  if(eq){btn.textContent="Sedang Dipakai";btn.disabled=true}
  else if(owned){btn.textContent="Equip";btn.onclick=()=>{if(select(id)){render();msg(`${d.name} dipakai.`)}}}
  else btn.textContent="Buy",btn.onclick=()=>{
   const need=price-(window.__wallet?window.__wallet.get():0);
   if(need>0)return msg(`Gold tidak cukup! Butuh ${need} Gold lagi.`,1);
   ask(`Beli "${d.name}" seharga ${price} Gold?`,()=>{const r=buy(id);render();r.ok?msg(`${d.name} berhasil dibeli! Tekan Equip untuk memakai.`):msg(r.err,1)})};
  info.append(nm,el("div","skin-d",`${d.role} — ${d.desc()}`),pr,tag,btn);row.append(cv,info);out.push(row)}
 return out}};

window.__pets={bond:{BOND,lvOf,expOf,mult,addExp,onEnd,eff:id=>E[id]()},select,buy,PETS,CFG,ORDER,PRICE,store,get owned(){return store.owned.slice()},has:id=>store.owned.includes(id),priceOf,get current(){return P.id},get stats(){return P.stats},get state(){return P},sprites:SPR};
})();
});
