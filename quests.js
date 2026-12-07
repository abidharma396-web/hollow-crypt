/* ===== data/quests.js — Quest 01-06 + papan quest =====
   Dipecah dari HollowCrypt_TownHub_Phase53_DeepForest.html. Nomor blok = urutan eksekusi asli. */

/* >>> blok #76 [town-quest] */
HC.add(76,"town-quest",function(){
/* ===== TOWN HUB — PHASE 40: SISTEM QUEST + QUEST 01 "AYAM YANG KABUR" =====
   SISTEM  : registry quest (data-driven) · status baru → aktif → siap lapor → selesai · pelacak di layar (ketuk = buka papan) · PAPAN QUEST bergaya kayu & perkamen (tombol O / ketuk pelacak)
             · penanda ! / ? di atas pemberi quest · spanduk "QUEST SELESAI" · toast · progres tersimpan (localStorage "ht_town_quests_v1", gagal-aman).
   QUEST 01: Peternak Ayam (Kandang Ayam) meminta pemain menangkap 3 ayam kabur berpita biru: Pipit (lincah), Tetel (gemuk, ulet), Jago (jantan, suka pura-pura berhenti lalu kabur).
   GAMEPLAY: ayam kabur menjauhi pemain, zig-zag, memakai tenaga → kecapekan (terengah-engah) → saat itu mudah ditangkap. SPASI / tombol "TERKAM" menerkam dari jarak dekat
             (kena pasti bila ayam lemas / terpojok, ±50% bila masih lari). Panah emas di tepi layar menunjuk ayam yang belum ketemu. Ayam yang tertangkap mengikuti pemain
             seperti buntut; antar ke Peternak lalu mereka berlari masuk kandang (jadi penghuni kandang) + imbalan koin & gelar "Pawang Ayam".
   DESAIN  : ayam pixel-art 16x16 digambar prosedural (tanpa aset baru), 3 palet, pose: diam · jalan · patuk · lari panik · lemas · lompat girang; pita biru di kaki = penanda ayam kabur.
   Diurutkan kedalamannya bersama NPC/pemain lewat hook NP.visible/NP.draw. Ditangguhkan saat raid & di dalam bangunan. API: window.__townQuest = { defs, state, accept(), reset(), toggleLog(), debug } */
(()=>{"use strict";
const NV=window.__townNav,NP=window.__townNpc,DG=window.__townDialogue;
if(!NV||!NP||!DG||window.__townQuest){console.warn("[TownQuest] prasyarat tidak lengkap");return}
const EV=()=>window.__townEnv,LF=()=>window.__townLife,WX=()=>window.__townWeather,RD=()=>window.__townRaid,WL=()=>window.__wallet;
const R=Math.round,F=Math.floor,TAU=Math.PI*2,hyp=Math.hypot,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rd=Math.random;
const PALS={
 pipit:{b:"#fff3d6",s:"#ead3a2",w:"#f1c46a",wd:"#d29a3a",t:"#f5b84a",td:"#c98728",c:"#e0453b",o:"#4a2c1d"},
 tetel:{b:"#c98b4a",s:"#a46a30",w:"#8e5524",wd:"#6e3e18",t:"#7a4620",td:"#4a2810",c:"#d4453b",o:"#2e1a10"},
 jago:{b:"#f0e6d2",s:"#d3c2a4",w:"#c0452b",wd:"#8a2a1c",t:"#2a3a46",td:"#101a22",c:"#ee3b3b",o:"#3a2418",long:1}};
const LEGC="#e8a23a",BEAKC="#f2a62e",RIBC="#4aa3ff",RIBD="#2c6fc4";
function chickenPx(c,key,pose,fr){const p=PALS[key],G=new Array(256).fill(null);
 const set=(x,y,col)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<16&&y<16)G[y*16+x]=col};
 const ell=(cx,cy,rx,ry,col)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const dx=(x-cx)/rx,dy=(y-cy)/ry;if(dx*dx+dy*dy<=1.05)set(x,y,col)}};
 const f=fr%2,mv=pose==="walk"||pose==="flee"||pose==="hop",hop=pose==="hop",tired=pose==="tired",peck=pose==="peck",flee=pose==="flee";
 const by=8+(mv&&f?-1:0)+(hop?-2:0)+(tired?1:0);
 const tl=p.long?3.6:2.6;ell(3.2,by-3-(p.long?1:0),1.7,tl,p.t);ell(2.9,by-4-(p.long?1:0),.9,tl-1,p.td);
 ell(7.6,by,5.1,3.9,p.b);ell(8.2,by+2,4,1.5,p.s);
 const up=flee||hop;
 ell(6.4,by+(up?-1.5:.5),3.1,2.1,p.w);ell(6.2,by+(up?-.2:1.8),2.7,.9,p.wd);if(up){set(2,by-3,p.w);set(3,by-4,p.w);set(2,by-2,p.wd)}
 let hx=11.5,hy=5.5;if(peck){hx=13;hy=9.5}else if(tired){hx=11;hy=8}else if(flee){hx=12.3;hy=5.2}else if(hop){hx=11.6;hy=4.2}
 if(peck||tired)ell((hx+9)/2,(hy+by)/2,2.6,2.6,p.b);else ell(10.2,by-2.4,2.4,3,p.b);
 ell(hx,hy,2.7,2.5,p.b);
 const cy=hy-3;set(hx-1,cy,p.c);set(hx,cy-1,p.c);set(hx+1,cy,p.c);set(hx,cy,p.c);set(hx-1,cy+1,p.c);if(p.long){set(hx+1,cy-1,p.c);set(hx-1,cy-1,p.c)}
 const open=flee||hop;set(hx+3,hy,BEAKC);if(open){set(hx+3,hy-1,BEAKC);set(hx+3,hy+1,BEAKC);set(hx+2,hy,"#7a2430")}else set(hx+2,hy,BEAKC);
 set(hx+2,hy+2,p.c);set(hx+2,hy+3,p.c);set(hx,hy+1,"#ffb0a8");
 set(hx+1,hy-1,"#1b1018");if(tired)set(hx,hy-1,"#1b1018");if(hop)set(hx+1,hy-2,"#1b1018");
 if(tired){set(hx-2,hy-3,"#8fd0ff");set(hx-2,hy-2,"#bfe6ff");set(hx+3,hy+1,"#ff7a8a")}
 if(!hop){const a=mv?(f?1:-1):0;for(const[lx,s]of[[6,a],[9,-a]]){const x=lx+s;for(let y=Math.round(by+3.5);y<=14;y++)set(x,y,LEGC);set(x+1,14,LEGC)}
  const rx=6+a;set(rx,13,RIBC);set(rx+1,13,RIBC);set(rx-1,14,RIBD)}else{set(6,12,LEGC);set(9,12,LEGC);set(6,13,RIBC);set(5,14,RIBD)}
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){const i=y*16+x;if(G[i])continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<16&&Y<16&&G[Y*16+X]){c.fillStyle=p.o;c.fillRect(x,y,1,1);break}}}
 for(let i=0;i<256;i++)if(G[i]){c.fillStyle=G[i];c.fillRect(i%16,(i/16)|0,1,1)}}

/* ---------- DATA QUEST ---------- */
const NEED=3,REWARD=120,BADGE="Pawang Ayam",LSK="ht_town_quests_v1";
const DEFS={q01:{no:1,title:"Quest 01 \u2013 Ayam yang Kabur",giver:"n_chicken",place:"Kandang Ayam",rank:"Mudah",need:NEED,reward:REWARD,badge:BADGE,
 summary:"Pagar kandang jebol dan 3 ayam berpita biru kabur ke seluruh kota. Tangkap mereka dan antar pulang ke Peternak Ayam."}};
const CHK=[{key:"pipit",name:"Pipit",spd:1.12,stam:1.9,zig:1.5,note:"Lincah, tapi cepat capek"},{key:"tetel",name:"Tetel",spd:.84,stam:3.6,zig:.5,note:"Gemuk, lambat, tahan lama"},{key:"jago",name:"Jago",spd:.98,stam:2.6,zig:1,feint:1,note:"Jantan galak, suka pura-pura berhenti"}];
let Q={s:"new",caught:0,got:[],time:0,best:0};
function load(){try{const j=JSON.parse(localStorage.getItem(LSK)||"null");if(j&&j.q01){Q=Object.assign(Q,j.q01);if(!Array.isArray(Q.got))Q.got=[]}}catch(e){}}
function save(){try{localStorage.setItem(LSK,JSON.stringify({q01:Q}))}catch(e){}}
load();
/* ---------- util: audio kecil (hormat tombol mute cuaca) ---------- */
let AC=null;
function wake(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){}}
for(const ev of["pointerdown","keydown","touchend"])addEventListener(ev,wake,true);
function tone(f0,f1,d,v,ty,dl){if(!AC||AC.state!=="running")return;const w=WX();if(w&&w.muted)return;const t=AC.currentTime+(dl||0),o=AC.createOscillator(),g=AC.createGain();o.type=ty||"square";o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+d);g.gain.setValueAtTime(v||.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02)}
const sfx={buk(){tone(520,380,.07,.04);tone(560,400,.07,.04,"square",.09)},kok(){tone(900,260,.18,.05,"sawtooth")},catch(){[523,659,784].forEach((f,i)=>tone(f,f*1.01,.1,.05,"triangle",i*.08))},
 miss(){tone(300,150,.16,.05,"triangle")},accept(){[392,523].forEach((f,i)=>tone(f,f,.12,.05,"triangle",i*.1))},done(){[523,659,784,1047].forEach((f,i)=>tone(f,f,.18,.06,"triangle",i*.12))},pounce(){tone(200,520,.1,.04,"triangle")}};
/* ---------- sprite cache ---------- */
const SC=new Map();
function spr(key,pose,fr){const k=key+"|"+pose+"|"+fr;let s=SC.get(k);if(s)return s;s=document.createElement("canvas");s.width=s.height=16;chickenPx(s.getContext("2d"),key,pose,fr);SC.set(k,s);return s}
/* ---------- state runtime ---------- */
const P={spd:70,pn:null,pcd:0,trail:[],tx:0,ty:0,seen:0,lastT:performance.now()};
let CH=[],FX=[],pending=null,spawned=false,coopAdded=false,dirty=true,ui=null,toastT=0,logOpen=false,T=0,uiKey="";
const NPCS=()=>NP.all||[];
const npcPos=id=>{const n=NPCS().find(o=>o.id===id);if(!n)return null;return n.hid&&n.hx!==undefined?{x:n.hx,y:n.hy}:{x:n.x,y:n.y}};
const raidOn=()=>{const r=RD(),m=r&&r.state&&r.state.mode;return m==="active"||m==="warning"};
function freeSpot(E,x,y,minFrom){for(let r=0;r<=150;r+=8){const n=r?Math.max(6,F(r/3)):1;for(let i=0;i<n;i++){const a=i/n*TAU+r,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;
  if(E.freeAt(px,py)&&E.freeAt(px+7,py)&&E.freeAt(px-7,py)&&E.freeAt(px,py+7)&&E.freeAt(px,py-7)&&(!minFrom||minFrom.every(m=>hyp(m.x-px,m.y-py)>110)))return{x:px,y:py}}}return null}
function mkChicken(i,x,y,st){const d=CHK[i];return{i,key:d.key,name:d.name,spd:d.spd,stam:d.stam,zig:d.zig,feint:d.feint||0,x,y,hx:x,hy:y,face:rd()<.5?-1:1,st:st||"idle",t:rd()*2,en:1,tt:0,ang:0,dirT:0,corner:0,burst:0,hop:0,ph:rd()*9,tx:x,ty:y,bub:null,bt:0,ft:0,ent:{__ent:"qck",x:0,y:0}}}
function spawn(E){if(spawned||!E)return;spawned=true;CH=[];const pl=E.ST,placed=[];
 const A=[{id:"f_south",dx:90,dy:-12,fx:520,fy:1170},{id:"n_fish_3",dx:-72,dy:30,fx:1060,fy:980},{id:"m_cara_a",dx:64,dy:-34,fx:1470,fy:1150}];
 for(let i=0;i<NEED;i++){const got=Q.got.includes(i);
  if(got){const c=mkChicken(i,pl.x-12-i*6,pl.y+6,"follow");c.ft=0;CH.push(c);continue}
  const a=A[i],b=npcPos(a.id)||{x:a.fx,y:a.fy},p=freeSpot(E,b.x+a.dx,b.y+a.dy,placed.concat([{x:330,y:1090}]))||freeSpot(E,pl.x+60+i*40,pl.y+40,placed)||{x:pl.x+60+i*40,y:pl.y};
  placed.push(p);CH.push(mkChicken(i,p.x,p.y))}}
function despawnWild(){CH=CH.filter(c=>c.st==="follow"||c.st==="tocoop")}
/* ---------- efek ---------- */
function burst(x,y,n,cols){for(let i=0;i<n;i++){const a=rd()*TAU,s=18+rd()*40;FX.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-26,t:0,d:.5+rd()*.4,c:cols[F(rd()*cols.length)],g:1})}}
const FEATH=["#fff6e2","#f1c46a","#ffffff","#e8d6b0"],SPARK=["#fff2a8","#ffd27a","#ffffff","#7dffa8"];
function say(c,txt,d){c.bub=txt;c.bt=d||1.1}
/* ---------- gerak ---------- */
function stepMove(E,c,ang,sp,dt){const offs=[0,.6,-.6,1.2,-1.2,1.9,-1.9];for(const o of offs){const a=ang+o,nx=c.x+Math.cos(a)*sp*dt,ny=c.y+Math.sin(a)*sp*dt;
  if(E.freeAt(nx,ny)){c.x=nx;c.y=ny;if(Math.abs(Math.cos(a))>.2)c.face=Math.cos(a)>0?1:-1;c.corner=Math.max(0,c.corner-dt*2);return true}}
 c.corner+=dt;return false}
function updWild(E,c,dt,pl){c.t+=dt;if(c.bt>0){c.bt-=dt;if(c.bt<=0)c.bub=null}if(c.hop>0)c.hop-=dt;if(c.burst>0)c.burst-=dt;
 const d=hyp(pl.x-c.x,pl.y-c.y),base=P.spd*.82*c.spd;
 if(c.st==="tired"){c.tt-=dt;if(c.tt<=0){c.st="idle";c.en=.5;c.t=0;say(c,"Buk!")}return}
 if(c.st==="stun"){c.tt-=dt;if(c.tt<=0){c.st="flee";c.t=0}return}
 if(c.st!=="flee"&&d<(c.feint&&c.st==="idle"?56:46)){
  if(c.feint&&!c.fnt&&rd()<.6){c.fnt=1;c.st="stun";c.tt=.55;say(c,"KOK?!",.6);return}
  c.st="flee";c.t=0;c.fnt=0;c.ang=Math.atan2(c.y-pl.y,c.x-pl.x);c.dirT=0;say(c,rd()<.5?"Kok kok!":"BUK!",.8);if(rd()<.6)sfx.kok()}
 if(c.st==="flee"){c.en-=dt/c.stam;if(c.en<=0){c.st="tired";c.tt=2.6;c.corner=0;say(c,"hah.. hah..",2.2);return}
  if(d>96&&c.t>1.2){c.st="idle";c.t=0;c.fnt=0;return}
  c.dirT-=dt;if(c.dirT<=0){c.dirT=.3+rd()*.4;c.ang=Math.atan2(c.y-pl.y,c.x-pl.x)+(rd()-.5)*c.zig*1.6;if(rd()<.16)c.burst=.3}
  stepMove(E,c,c.ang,base*(c.burst>0?1.5:1),dt);return}
 c.en=Math.min(1,c.en+dt*.3);c.fnt=0;
 if(c.st==="idle"){if(c.t>1+rd()*2.2){c.t=0;if(rd()<.55){c.st="walk";const a=rd()*TAU,r=10+rd()*50;c.tx=c.hx+Math.cos(a)*r;c.ty=c.hy+Math.sin(a)*r}else{c.st="peck"}}}
 else if(c.st==="walk"){const dx=c.tx-c.x,dy=c.ty-c.y,dd=hyp(dx,dy);if(dd<2||!stepMove(E,c,Math.atan2(dy,dx),13,dt)){c.st="peck";c.t=0}}
 else if(c.st==="peck"){if(c.t>1.1+c.ph%1){c.st="idle";c.t=0;if(rd()<.12)say(c,"Buk~",.9)}}}
function updFollow(E,c,dt,pl,idx){const tr=P.trail,tgt=tr.length>(idx+1)*7?tr[tr.length-1-(idx+1)*7]:{x:pl.x-8*(idx+1)*(pl.face||1),y:pl.y+4};
 const dx=tgt.x-c.x,dy=tgt.y-c.y,d=hyp(dx,dy);c.t+=dt;if(c.hop>0)c.hop-=dt;if(c.bt>0){c.bt-=dt;if(c.bt<=0)c.bub=null}
 if(d>240){c.x=pl.x-10;c.y=pl.y+6;return}
 c.mov=false;if(d>5){const s=Math.min(d*4,P.spd*1.15);c.x+=dx/d*s*dt;c.y+=dy/d*s*dt;c.face=dx>0?1:-1;c.mov=true}}
function updToCoop(E,c,dt){const L=LF(),pen=L&&L.pen&&L.pen(),tx=pen?pen.cx+(c.i-1)*8:c.tx,ty=pen?pen.y0+16:c.ty,dx=tx-c.x,dy=ty-c.y,d=hyp(dx,dy);c.t+=dt;if(c.hop>0)c.hop-=dt;c.mov=true;
 if(d<3||c.t>40){burst(c.x,c.y-6,10,SPARK);try{if(L&&L.chickens){const K=L.chickens();K.push({i:K.length,x:c.x,y:c.y,face:c.face,st:"idle",t:rd()*2,eggT:15+rd()*30,hid:false,react:0,tx:0,ty:0,ph:rd()*9,pal:c.i%3,ent:{__ent:"ck",x:0,y:0}})}}catch(e){}c.gone=1;return}
 c.x+=dx/d*44*dt;c.y+=dy/d*44*dt;c.face=dx>0?1:-1}
/* ---------- tangkap / terkam ---------- */
function catchIt(c){if(c.st==="follow")return;c.st="follow";c.hop=.7;c.t=0;Q.caught++;if(!Q.got.includes(c.i))Q.got.push(c.i);c.bub="Buk!";c.bt=.8;burst(c.x,c.y-6,14,FEATH);sfx.catch();
 if(Q.caught>=NEED){Q.s="ready";toast("\uD83D\uDC14 Semua ayam tertangkap! Bawa ke Peternak Ayam");sfx.accept()}else toast("\uD83D\uDC14 "+c.name+" tertangkap! "+Q.caught+"/"+NEED);
 save();dirty=true}
function nearestWild(pl,max){let b=null,bd=max;for(const c of CH){if(c.st==="follow"||c.st==="tocoop")continue;const d=hyp(pl.x-c.x,pl.y-c.y);if(d<bd){bd=d;b=c}}return b?{c:b,d:bd}:null}
function pounce(){const E=EV();if(!E||!E.running||NV.inside||raidOn()||DG.active||Q.s!=="active"||P.pn||P.pcd>0)return false;const pl=E.ST,n=nearestWild(pl,34);if(!n)return false;
 const c=n.c,sure=c.st==="tired"||c.corner>.25||c.st==="stun";P.pn={t:0,dur:.13,c,ok:sure||rd()<.5,sx:pl.x,sy:pl.y};P.pcd=.9;sfx.pounce();pl.face=c.x>pl.x?1:-1;return true}
function tickPounce(E,dt){const p=P.pn;if(!p)return;const pl=E.ST;p.t+=dt;const c=p.c,dx=c.x-pl.x,dy=c.y-pl.y,d=hyp(dx,dy)||1,k=Math.min(d-3,170*dt);
 if(k>0){const nx=pl.x+dx/d*k,ny=pl.y+dy/d*k;if(E.freeAt(nx,pl.y))pl.x=nx;if(E.freeAt(pl.x,ny))pl.y=ny}
 if(p.t>=p.dur){P.pn=null;const dd=hyp(c.x-pl.x,c.y-pl.y);
  if(p.ok&&dd<25)catchIt(c);else{say(c,"KOK!",.7);c.st="flee";c.t=0;c.burst=.35;c.en=Math.max(.15,c.en-.2);c.ang=Math.atan2(c.y-pl.y,c.x-pl.x)+(rd()-.5);burst(c.x,c.y-6,5,FEATH);sfx.miss();toast("Meleset! Tunggu sampai ayamnya lemas",1.4)}}}
/* ---------- quest: terima / selesai ---------- */
function accept(){if(Q.s!=="new")return;Q.s="active";Q.caught=0;Q.got=[];Q.time=0;spawned=false;CH=[];save();dirty=true;sfx.accept();toast("\uD83D\uDCDC Quest diterima: Ayam yang Kabur",2.6);setTimeout(()=>toast("Dekati ayam lalu tekan SPASI untuk menerkam",3),2800)}
function complete(){if(Q.s!=="ready")return;Q.s="done";Q.best=Q.best?Math.min(Q.best,Q.time):Q.time;const w=WL();if(w)try{w.set(w.get()+REWARD)}catch(e){}
 let i=0;for(const c of CH)if(c.st==="follow"){c.st="tocoop";c.tx=330;c.ty=1090;c.t=0;c.bub="Buk buk~";c.bt=1.6;c.i=i++}
 coopAdded=true;save();dirty=true;sfx.done();banner(DEFS.q01.title,"+"+REWARD+" Koin \u00b7 Gelar: "+BADGE)}
const fmt=s=>{s=Math.max(0,R(s));return F(s/60)+":"+(s%60<10?"0":"")+s%60};
/* ---------- dialog Peternak (memakai sistem dialog yang ada) ---------- */
const PERS=DG.PERSONAS&&DG.PERSONAS.poultry,ORIG=PERS?PERS.talks:null,open0=DG.open;
function lines(){const L=DEFS.q01;
 if(Q.s==="new")return{k:"offer",l:["Tolong aku! Pagar kandang jebol semalam dan tiga ayam kesayanganku kabur ke seluruh kota.","Mereka pakai pita biru di kaki: Pipit si lincah, Tetel si gemuk, dan Jago si jantan galak.","Mereka kencang larinya, tapi cepat capek. Kejar sampai terengah-engah, lalu tekan [SPASI] untuk menerkam!","Kuanggap kamu setuju. Bawa ketiganya pulang, nanti kuberi "+REWARD+" koin. Terima kasih!"]};
 if(Q.s==="active")return{k:"remind",l:["Baru "+Q.caught+" dari "+NEED+" ayam yang kamu bawa. Jangan menyerah!","Cari ayam berpita biru di sudut-sudut kota. Ikuti panah emas di tepi layar.","Kalau ayamnya berhenti dan terengah-engah, itu saatnya menerkam!"]};
 if(Q.s==="ready")return{k:"turnin",l:["Ya ampun, ketiganya selamat! Lihat, mereka langsung mau masuk kandang.","Terimalah "+REWARD+" koin ini, dan sandang gelar \""+BADGE+"\"!","Kapan-kapan kalau ada ayam kabur lagi, aku tahu harus minta tolong siapa."]};
 return{k:"done",l:["Ayam-ayamku tenang di kandang berkat kamu, "+BADGE+"!","Katanya mereka jadi lebih rajin bertelur sejak ketemu kamu."]}}
DG.open=function(n){if(n&&n.id===DEFS.q01.giver&&PERS){const x=lines();pending={k:x.k,len:x.l.length};PERS.talks=x.k==="done"?[x.l].concat(ORIG):[x.l];const r=open0.apply(this,arguments);if(!r)pending=null;return r}
 return open0.apply(this,arguments)};
function pollDialog(){if(pending&&!DG.active){const p=pending;pending=null;if(PERS&&ORIG)PERS.talks=ORIG;const fin=(DG.state&&DG.state.line>=p.len-1);
  if(fin){if(p.k==="offer")accept();else if(p.k==="turnin")complete()}}}
/* ---------- UI (DOM) ---------- */
function css(){if(document.getElementById("q-css"))return;const s=document.createElement("style");s.id="q-css";s.textContent=
"#q-trk,#q-log,#q-toast,#q-ban,#q-pn{font-family:ui-monospace,Menlo,Consolas,monospace;user-select:none;touch-action:manipulation}"+
"#q-trk{position:absolute;left:8px;top:44px;z-index:3;display:none;max-width:min(236px,58vw);padding:6px 9px 7px;cursor:pointer;color:#3a2616;background:linear-gradient(#ecdab0,#d8bd84);border:2px solid #6b4423;box-shadow:2px 3px 0 rgba(0,0,0,.45);font-size:11px;line-height:1.35}"+
"#q-trk b{display:block;font-size:11px;letter-spacing:.02em}#q-trk i{font-style:normal;display:block;color:#5a3a1c}#q-trk .pp{display:flex;gap:4px;margin-top:4px}#q-trk .pp u{width:16px;height:16px;border:2px solid #6b4423;background:#c9ad72;text-decoration:none;font-size:11px;line-height:12px;text-align:center}#q-trk .pp u.on{background:#ffd27a;border-color:#8a5a2b}"+
"#q-trk:before{content:'';position:absolute;top:-6px;right:10px;width:10px;height:10px;border-radius:50%;background:#c0392b;box-shadow:0 2px 0 #7a1f17,inset -2px -2px 0 #8a2a1c}"+
"#q-toast{position:absolute;left:50%;top:76px;transform:translateX(-50%);z-index:6;display:none;max-width:min(440px,90vw);padding:6px 12px;background:rgba(26,15,34,.92);border:2px solid #e8b04d;color:#ffe9a8;font-size:12px;text-align:center}"+
"#q-pn{position:absolute;left:50%;bottom:118px;transform:translateX(-50%);z-index:7;display:none;padding:9px 16px;background:#e8b04d;color:#25131a;border:2px solid #25131a;box-shadow:0 3px 0 #7a4f12;font:700 13px ui-monospace,Menlo,monospace;cursor:pointer}"+
"#q-ban{position:absolute;left:50%;top:22%;transform:translateX(-50%);z-index:9;display:none;padding:12px 22px;text-align:center;color:#3a2616;background:linear-gradient(#f3e3b8,#d8bd84);border:3px solid #6b4423;box-shadow:0 0 0 3px #25131a,0 8px 22px rgba(0,0,0,.55);animation:qb .5s ease-out}"+
"#q-ban h3{margin:0 0 4px;font-size:15px;color:#9a2a1c;letter-spacing:.08em}#q-ban p{margin:2px 0;font-size:12px}@keyframes qb{from{transform:translateX(-50%) scale(.6);opacity:0}to{transform:translateX(-50%) scale(1);opacity:1}}"+
"#q-log{position:absolute;left:50%;top:46px;transform:translateX(-50%);z-index:45;display:none;width:min(470px,95vw);max-height:min(80vh,540px);overflow:auto;background:repeating-linear-gradient(90deg,#4a2f1b 0 22px,#3f2716 22px 24px);border:4px solid #2a170c;box-shadow:0 0 0 2px #8a5a2b,0 10px 26px rgba(0,0,0,.6);padding:8px 8px 12px;color:#3a2616}"+
"#q-log .hd{display:flex;align-items:center;justify-content:space-between;padding:2px 6px 6px;color:#ffe9a8;font-weight:700;font-size:14px;letter-spacing:.08em}#q-log .hd button{font:700 12px ui-monospace,Menlo,monospace;padding:4px 10px;cursor:pointer;background:#3b2658;color:#efe8fa;border:2px solid #8a5a2b}"+
"#q-log .qc{position:relative;margin:14px 8px 4px;padding:10px 12px;background:linear-gradient(#ecdab0,#d8bd84);box-shadow:2px 3px 0 rgba(0,0,0,.5);font-size:12px;line-height:1.45}#q-log .qc:nth-child(odd){transform:rotate(-.5deg)}#q-log .qc:nth-child(even){transform:rotate(.4deg)}"+
"#q-log .qc:before{content:'';position:absolute;top:-6px;left:50%;width:11px;height:11px;border-radius:50%;background:#c0392b;box-shadow:0 2px 0 #7a1f17,inset -2px -2px 0 #8a2a1c}"+
"#q-log .qc h4{margin:0 0 2px;font-size:13px}#q-log .qc .rk{display:inline-block;font-size:10px;padding:0 6px;border:1px solid #6b4423;margin-right:6px;background:#c9ad72}#q-log .qc .st{float:right;font-size:11px;font-weight:700}"+
"#q-log .qc.lk{filter:grayscale(.7) brightness(.85)}#q-log .qc.dn .st{color:#2f7a2a}#q-log .qc.ac .st{color:#9a2a1c}#q-log .ch{display:flex;gap:6px;margin-top:6px}#q-log .ch span{flex:1;border:1px solid #6b4423;background:#cdb277;padding:3px 4px;font-size:10px;text-align:center}#q-log .ch span.ok{background:#bfe08a}#q-log .ch canvas{display:block;margin:0 auto 2px;width:32px;height:32px;image-rendering:pixelated}"+
"#q-log .rw{margin-top:6px;font-size:11px;color:#5a3a1c}";document.head.appendChild(s)}
function ensureUI(E){if(ui&&ui.trk.isConnected)return true;const ov=E&&E.ov;if(!ov)return false;css();ui={};
 const mk=(id,p)=>{const d=document.createElement("div");d.id=id;for(const ev of["pointerdown","pointerup","click","touchstart"])d.addEventListener(ev,e=>e.stopPropagation());ov.appendChild(d);return d};
 ui.trk=mk("q-trk");ui.log=mk("q-log");ui.toast=mk("q-toast");ui.ban=mk("q-ban");ui.pn=mk("q-pn");ui.pn.textContent="\uD83D\uDC14 TERKAM (SPASI)";
 ui.trk.addEventListener("click",()=>toggleLog());ui.pn.addEventListener("pointerdown",e=>{e.preventDefault();wake();pounce()});return true}
function toast(t,d){if(!ui)return;ui.toast.textContent=t;ui.toast.style.display="block";toastT=d||2.2}
function banner(t,sub){if(!ui)return;ui.ban.innerHTML="<h3>\u2714 QUEST SELESAI!</h3><p><b>"+t+"</b></p><p>"+sub+"</p>";ui.ban.style.display="block";setTimeout(()=>{if(ui)ui.ban.style.display="none"},4200)}
function stTxt(){return{new:"Belum diambil",active:"Sedang berjalan",ready:"Lapor ke Peternak!",done:"Selesai \u2714"}[Q.s]}
function renderLog(){const D=DEFS.q01,cls=Q.s==="done"?" dn":Q.s==="new"?"":" ac";let ch="";
 for(let i=0;i<NEED;i++){const ok=Q.got.includes(i)||Q.s==="done",d=CHK[i];ch+="<span class='"+(ok?"ok":"")+"'><canvas data-k='"+d.key+"' width='16' height='16'></canvas><b>"+d.name+"</b><br>"+(ok?"Tertangkap \u2714":(Q.s==="new"?"???":"Berkeliaran"))+"</span>"}
 const h="<div class='hd'><span>\uD83D\uDCDC PAPAN QUEST</span><button type='button' id='q-x'>Tutup \u2715</button></div>"+
 "<div class='qc"+cls+"'><span class='st'>"+stTxt()+"</span><h4>"+D.title+"</h4><span class='rk'>"+D.rank+"</span><span>Pemberi: Peternak Ayam \u00b7 "+D.place+"</span><div style='margin-top:6px'>"+D.summary+"</div>"+
 "<div style='margin-top:6px'><b>Tujuan:</b> Tangkap ayam kabur ("+Q.caught+"/"+NEED+")"+(Q.s==="ready"?" \u2192 lapor ke Peternak Ayam":"")+"</div><div class='ch'>"+ch+"</div>"+
 "<div class='rw'>Imbalan: "+REWARD+" koin \u00b7 Gelar \""+BADGE+"\""+(Q.best?" \u00b7 Rekor: "+fmt(Q.best):"")+"</div></div>"+
 (window.__townQuest2?window.__townQuest2.card():"")+
 (window.__townQuest3?window.__townQuest3.card():"")+
 (window.__townQuest4?window.__townQuest4.card():"")+
 (window.__townQuest5?window.__townQuest5.card():"")+
 (window.__townQuest6?window.__townQuest6.card():"")+
 "<div class='qc lk'><span class='st'>\uD83D\uDD12 Segera hadir</span><h4>Quest 03 \u2013 ???</h4><div>Sesuatu bergerak di tengah hutan\u2026</div></div>";
 ui.log.innerHTML=h;ui.log.querySelector("#q-x").onclick=()=>toggleLog(false);
 ui.log.querySelectorAll("canvas[data-k]").forEach(cv=>{const x=cv.getContext("2d");x.imageSmoothingEnabled=false;x.drawImage(spr(cv.dataset.k,"idle",0),0,0)})}
function toggleLog(v){const E=EV();if(!ensureUI(E))return;logOpen=v===undefined?!logOpen:!!v;if(logOpen)renderLog();ui.log.style.display=logOpen?"block":"none"}
addEventListener("keydown",e=>{const E=EV();if(!E||!E.running||/INPUT|TEXTAREA/.test((e.target||{}).tagName||""))return;
 if(e.code==="Escape"&&logOpen){e.stopImmediatePropagation();toggleLog(false);return}
 if(e.code==="KeyO"&&!e.repeat&&!NV.inside){toggleLog();return}
 if(e.code==="Space"&&!e.repeat&&Q.s==="active"&&!NV.inside&&!DG.active&&!raidOn()){const pl=E.ST;if(nearestWild(pl,34)&&P.pcd<=0){e.stopImmediatePropagation();e.preventDefault();wake();pounce()}}},true);
function refreshUI(E){if(!ensureUI(E))return;const pl=E.ST,show=!NV.inside&&!raidOn()&&(Q.s==="active"||Q.s==="ready");
 let k=Q.s+"|"+Q.caught+"|"+fmt(Q.time);if(k!==uiKey||dirty){uiKey=k;dirty=false;
  ui.trk.innerHTML="<b>\uD83D\uDCDC "+DEFS.q01.title+"</b><i>"+(Q.s==="ready"?"Bawa ayam ke Peternak Ayam":"Tangkap ayam kabur: "+Q.caught+"/"+NEED)+"</i><div class='pp'>"+[0,1,2].map(i=>"<u class='"+(i<Q.caught?"on":"")+"'>"+(i<Q.caught?"\uD83D\uDC14":"")+"</u>").join("")+"</div><i style='margin-top:3px;font-size:10px'>\u23F1 "+fmt(Q.time)+" \u00b7 [O] papan</i>";if(logOpen)renderLog()}
 ui.trk.style.display=show?"block":"none";
 const near=Q.s==="active"&&!NV.inside&&!DG.active&&!raidOn()&&nearestWild(pl,34);ui.pn.style.display=near?"block":"none";
 if(toastT>0){toastT-=.1;if(toastT<=0)ui.toast.style.display="none"}}
/* ---------- tick utama (dipasang pada NP.update) ---------- */
let acc=0;
function tick(dt){const E=EV();if(!E||!E.running)return;const pl=E.ST;T+=dt;if(P.pcd>0)P.pcd-=dt;
 const sp=hyp(pl.vx||0,pl.vy||0);P.spd=cl(Math.max(sp,P.spd-dt*4),60,140);
 pollDialog();acc+=dt;if(acc>=.1){acc=0;refreshUI(E)}
 if(NV.inside||raidOn())return;
 if(Q.s==="active"||Q.s==="ready"){Q.time+=dt;if((Q.s==="active"||Q.s==="ready")&&!spawned)spawn(E)}
 if(Q.s==="done"&&!coopAdded){const L=LF();if(L&&L.chickens&&L.pen&&L.pen()){coopAdded=true;try{const K=L.chickens();for(let i=0;i<NEED;i++)K.push({i:K.length,x:L.pen().cx+(i-1)*9,y:L.pen().y0+22,face:1,st:"idle",t:rd()*2,eggT:15+rd()*30,hid:false,react:0,tx:0,ty:0,ph:rd()*9,pal:i%3,ent:{__ent:"ck",x:0,y:0}})}catch(e){}}}
 const lt=P.trail[P.trail.length-1];if(!lt||hyp(lt.x-pl.x,lt.y-pl.y)>2.5){P.trail.push({x:pl.x,y:pl.y});if(P.trail.length>90)P.trail.shift()}
 tickPounce(E,dt);let fi=0;
 for(const c of CH){if(c.st==="follow")updFollow(E,c,dt,pl,fi++);else if(c.st==="tocoop")updToCoop(E,c,dt);else if(Q.s==="active")updWild(E,c,dt,pl)}
 CH=CH.filter(c=>!c.gone);
 if(Q.s==="active"&&!DG.active&&!P.pn){for(const c of CH){if(c.st==="follow"||c.st==="tocoop")continue;const d=hyp(pl.x-c.x,pl.y-c.y);if(d<6||(d<9&&(c.st==="tired"||c.corner>.4))){catchIt(c);break}}}}
/* ---------- gambar ---------- */
function drawCk(c,k,t,ox,oy){const x=R(k.x-ox),y=R(k.y-oy),moving=k.st==="flee"||k.st==="walk"||k.mov,pose=k.hop>0?"hop":k.st==="flee"||k.st==="stun"&&false?"flee":k.st==="tired"?"tired":k.st==="peck"?"peck":moving?"walk":"idle",
  fr=F(t*(k.st==="flee"?14:k.st==="follow"||k.st==="tocoop"?10:6)+k.ph)&1,hopY=k.hop>0?-Math.abs(Math.sin(k.hop*14))*3:0,jig=k.st==="stun"?R(Math.sin(t*50)):0;
 c.fillStyle="rgba(0,0,0,.28)";c.beginPath();c.ellipse(x,y,5.5,1.8,0,0,TAU);c.fill();
 const im=spr(k.key,pose,fr);c.save();c.imageSmoothingEnabled=false;if(k.face>=0)c.drawImage(im,x-8+jig,y-14+R(hopY));else{c.translate(x+8+jig,y-14+R(hopY));c.scale(-1,1);c.drawImage(im,0,0)}c.restore();
 const E=EV(),d=E?hyp(E.ST.x-k.x,E.ST.y-k.y):999;
 if(k.st!=="follow"&&k.st!=="tocoop"&&d<70){c.font="bold 6px ui-monospace,monospace";c.textAlign="center";c.lineWidth=2;c.strokeStyle="#25131a";c.fillStyle="#ffe9a8";c.strokeText(k.name,x,y-20);c.fillText(k.name,x,y-20)}
 if(k.bub){c.font="bold 6px ui-monospace,monospace";c.textAlign="center";const w=c.measureText(k.bub).width+6,by=y-27-(k.st==="follow"?0:1);c.fillStyle="rgba(255,252,240,.95)";c.fillRect(R(x-w/2),by-7,R(w),9);c.fillStyle="#3a2616";c.fillText(k.bub,x,by)}
 if(k.st==="tired"){const s=F(t*3)%2;c.fillStyle="#bfe6ff";c.fillRect(x-6+(k.face>0?-1:8),y-20+s,1,2)}}
function drawMarker(c,n,t,ox,oy){const st=Q.s;if(st==="active"||NV.inside)return;const x=R(n.x-ox),y=R(n.y-oy)-36+R(Math.sin(t*4)*1.5),g=st==="new"?"!":st==="ready"?"?":"";if(!g)return;
 c.fillStyle="rgba(255,210,122,.25)";c.beginPath();c.arc(x,y-3,7,0,TAU);c.fill();c.font="bold 11px ui-monospace,monospace";c.textAlign="center";c.lineWidth=3;c.strokeStyle="#25131a";c.strokeText(g,x,y);c.fillStyle="#ffd27a";c.fillText(g,x,y)}
const vis0=NP.visible;NP.visible=function(ox,oy,vw,vh){const L=vis0.apply(this,arguments);if(!L||!CH.length||NV.inside||raidOn())return L;let n=0;
 for(const c of CH){if(c.x<ox-20||c.x>ox+vw+20||c.y<oy-20||c.y>oy+vh+30)continue;c.ent.x=c.x;c.ent.y=c.y;c.ent.c=c;L.push(c.ent);n++}if(n)L.sort((a,b)=>a.y-b.y);return L};
const draw0=NP.draw;NP.draw=function(c,n,t,ox,oy){if(n.__ent==="qck"){drawCk(c,n.c,t,ox,oy);return}const r=draw0.apply(this,arguments);if(n.id===DEFS.q01.giver&&!n.hid){try{drawMarker(c,n,t,ox,oy)}catch(e){}}return r};
const upd0=NP.update;NP.update=function(dt,t){upd0.apply(this,arguments);try{tick(dt)}catch(e){console.error("[TownQuest]",e)}};
/* efek + panah penunjuk (digambar sebelum overlay asli agar UI tetap di atas) */
const ov0=NV.overlay;NV.overlay=function(){try{overlay()}catch(e){console.error("[TownQuest]",e)}return ov0.apply(this,arguments)};
function overlay(){const E=EV();if(!E||!E.running||!E.ctx)return;const now=performance.now(),dt=Math.min(.1,(now-P.lastT)/1000);P.lastT=now;P.seen=now;if(!ensureUI(E))return;
 const c=E.ctx,cv=c.canvas,W=cv.width,H=cv.height,ST=E.ST,ox=R(ST.cx),oy=R(ST.cy),t=now/1000;
 if(FX.length){c.save();for(let i=FX.length-1;i>=0;i--){const f=FX[i];f.t+=dt;if(f.t>=f.d){FX.splice(i,1);continue}f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=90*dt*f.g;c.globalAlpha=1-f.t/f.d;c.fillStyle=f.c;c.fillRect(R(f.x-ox),R(f.y-oy),2,2)}c.restore()}
 if(Q.s!=="active"||NV.inside||raidOn())return;c.save();c.setTransform(1,0,0,1,0,0);
 for(const k of CH){if(k.st==="follow"||k.st==="tocoop")continue;const sx=k.x-ox,sy=k.y-oy;if(sx>14&&sx<W-14&&sy>14&&sy<H-14)continue;
  const dx=sx-W/2,dy=sy-H/2,a=Math.atan2(dy,dx),mg=16,top=40,s=Math.min((W/2-mg)/Math.max(1e-6,Math.abs(dx)),(H/2-mg)/Math.max(1e-6,Math.abs(dy))),x=cl(W/2+dx*s,mg,W-mg),y=cl(H/2+dy*s,top,H-mg),bob=Math.sin(t*5)*1.5;
  c.save();c.translate(R(x+Math.cos(a)*bob),R(y+Math.sin(a)*bob));c.rotate(a);c.fillStyle="#ffd27a";c.strokeStyle="#25131a";c.lineWidth=1.5;c.beginPath();c.moveTo(6,0);c.lineTo(-4,-5);c.lineTo(-2,0);c.lineTo(-4,5);c.closePath();c.stroke();c.fill();c.restore();
  c.font="bold 6px ui-monospace,monospace";c.textAlign="center";c.lineWidth=2;c.strokeStyle="#25131a";c.fillStyle="#ffe9a8";const lb=k.name+" "+R(hyp(k.x-ST.x,k.y-ST.y)/16)+"m",lx=R(cl(x-Math.cos(a)*16,22,W-22)),ly=R(cl(y-Math.sin(a)*14+2,top,H-6));c.strokeText(lb,lx,ly);c.fillText(lb,lx,ly)}
 c.restore()}
setInterval(()=>{if(ui&&performance.now()-P.seen>350){ui.trk.style.display="none";ui.pn.style.display="none";ui.log.style.display="none";ui.toast.style.display="none";logOpen=false}},250);
/* ---------- API ---------- */
window.__townQuest={defs:DEFS,get state(){return Q},accept,complete,toggleLog,
 reset(){Q={s:"new",caught:0,got:[],time:0,best:Q.best||0};CH=[];spawned=false;coopAdded=false;save();dirty=true;return Q},
 debug:{get chickens(){return CH},catchAll(){for(const c of CH)if(c.st!=="follow")catchIt(c)},warp(i){const E=EV(),c=CH[i||0];if(E&&c){E.ST.x=c.x-14;E.ST.y=c.y}},tire(){for(const c of CH)if(c.st!=="follow"){c.st="tired";c.tt=5}}},
 validate(){const o={ok:true,issues:[]},E=EV();if(!E||!E.running){o.ok=false;o.issues.push("buka kota dulu")}if(!NPCS().some(n=>n.id===DEFS.q01.giver)){o.ok=false;o.issues.push("NPC Peternak (n_chicken) tidak ada")}
  for(const c of CH)if(E&&c.st!=="follow"&&!E.freeAt(c.x,c.y)){o.ok=false;o.issues.push(c.name+" berada di titik tidak bebas")}o.state=Q.s;o.caught=Q.caught;o.chickens=CH.map(c=>({n:c.name,st:c.st,x:R(c.x),y:R(c.y)}));return o},version:"40"};
})();
});

/* >>> blok #77 [town-quest-board] */
HC.add(77,"town-quest-board",function(){
/* ===== TOWN HUB — PHASE 41: PAPAN QUEST DI DEPAN TOWN HALL =====
   Papan quest fisik (pixel-art prosedural, tanpa aset baru) berdiri di pelataran depan Balai Kota, di samping pintu & penjaga.
   Posisi dihitung dari layout kota (entrance Town Hall) dan divalidasi freeAt + jarak dari NPC, jadi aman bila layout berubah.
   INTERAKSI : dekati papan → tombol "BACA PAPAN QUEST (SPASI)" → membuka PAPAN QUEST yang sudah ada (modul town-quest; sama dengan tombol O). Menjauh = panel menutup.
   TAMPILAN  : atap + 2 tiang, plakat "QUEST", 3 lembar kertas: Quest 01 (berubah sesuai status: baru bersinar, jalan = pin biru, selesai = centang) + 2 kertas terkunci;
               kertas berkibar mengikuti angin cuaca; penanda ! / ? di atas papan saat quest baru / siap lapor; label nama saat dekat.
   FISIK     : papan menahan pemain (dorong-keluar sederhana, karena grid tabrakan kota tertutup). Diurutkan kedalamannya lewat NP.visible/NP.draw. Ditangguhkan saat raid & di dalam bangunan.
   PETUNJUK  : panel papan memuat kartu "Petunjuk Pemberi Quest" (arah mata angin + jarak ke NPC pemberi quest, sesuai status quest) dan tombol "Tunjukkan arah di layar"
               → panah biru ke NPC (di tepi layar bila di luar pandangan, panah melayang di atas NPC bila terlihat); berhenti otomatis saat sampai.
   API: window.__townQuestBoard = { pos, near, open(), validate() } */
(()=>{"use strict";
const NV=window.__townNav,NP=window.__townNpc,DG=window.__townDialogue,TN=window.__town;
if(!NV||!NP||!DG||!TN||window.__townQuestBoard){console.warn("[QuestBoard] prasyarat tidak lengkap");return}
const EV=()=>window.__townEnv,QS=()=>window.__townQuest,WX=()=>window.__townWeather,RD=()=>window.__townRaid,TI=()=>window.__townInteract;
const R=Math.round,F=Math.floor,TAU=Math.PI*2,hyp=Math.hypot;
const raidOn=()=>{const r=RD(),m=r&&r.state&&r.state.mode;return m==="active"||m==="warning"};
const B={x:0,y:0,ok:false,ent:{__ent:"qbd",x:0,y:0},seen:0,openedByMe:false,tries:0};
const RNG=22;                      /* jangkauan baca */
/* ---------- gambar dasar (sekali) ---------- */
const GL={Q:["111","101","101","111","001"],U:["101","101","101","101","111"],E:["111","100","110","100","111"],S:["111","100","111","001","111"],T:["111","010","010","010","010"],"?":["111","001","011","000","010"]};
function glyph(c,ch,x,y,col){const g=GL[ch];c.fillStyle=col;for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(g[j][i]==="1")c.fillRect(x+i,y+j,1,1)}
let BASE=null;
function base(){if(BASE)return BASE;const cv=document.createElement("canvas");cv.width=40;cv.height=42;const c=cv.getContext("2d"),rc=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 /* tiang + pondasi batu */
 rc(5,11,4,31,"#4a2c18");rc(6,11,1,31,"#7a4f2b");rc(31,11,4,31,"#4a2c18");rc(32,11,1,31,"#7a4f2b");
 rc(4,39,6,3,"#6e6a80");rc(5,39,4,1,"#a8a2b8");rc(30,39,6,3,"#6e6a80");rc(31,39,4,1,"#a8a2b8");
 /* panel kayu */
 rc(6,12,28,25,"#2a170c");rc(7,13,26,23,"#8a5a2e");for(let x=7;x<33;x+=6)rc(x,13,1,23,"#6e4522");rc(7,20,26,1,"#6e4522");rc(7,28,26,1,"#6e4522");rc(7,13,26,1,"#b07a40");
 /* atap pelana */
 for(let r=0;r<9;r++){const h=4+r*2;rc(20-h,2+r,h*2,1,r%2?"#a04632":"#8a3a2a")}
 rc(0,10,40,2,"#5a2218");rc(0,10,40,1,"#c9644a");rc(6,12,28,1,"rgba(0,0,0,.4)");rc(19,0,2,3,"#e8b04d");
 /* plakat QUEST */
 rc(8,14,24,8,"#25131a");rc(9,15,22,6,"#3b2658");rc(9,15,22,1,"#e8b04d");rc(9,20,22,1,"#e8b04d");
 ["Q","U","E","S","T"].forEach((ch,i)=>glyph(c,ch,10+i*4+1,16,"#ffe9a8"));
 /* lentera kecil di tiang kanan */
 rc(35,16,1,3,"#3a2616");rc(34,19,3,4,"#e8b04d");rc(35,20,1,2,"#fff2a8");rc(34,18,3,1,"#3a2616");rc(34,23,3,1,"#3a2616");
 return BASE=cv}
/* ---------- gambar dinamis ---------- */
function paper(c,x,y,w,h,col,line,fl){c.fillStyle="rgba(0,0,0,.35)";c.fillRect(x+1,y+1,w,h);c.fillStyle=col;c.fillRect(x,y,w,h);c.fillStyle=line;for(let j=2;j<h-2;j+=2)c.fillRect(x+1,y+j,w-3-(j%4?1:0),1);
 if(fl){c.fillStyle="rgba(0,0,0,.28)";c.fillRect(x+w-2,y+h-2+fl,2,2)}}
function drawBoard(c,t,ox,oy){const x=R(B.x-ox),y=R(B.y-oy),s=QS()&&QS().state?QS().state.s:"new",w=WX()?WX().wind:.4,bx=x-20,by=y-41;
 c.fillStyle="rgba(8,4,16,.32)";c.beginPath();c.ellipse(x,y-1,15,3.2,0,0,TAU);c.fill();
 c.drawImage(base(),bx,by);
 const fl=R(Math.sin(t*5+1)*(.4+w*1.6)),fl2=R(Math.sin(t*4.2+3)*(.4+w*1.3));
 /* kertas Quest 01 */
 const glow=s==="new"?.35+.25*Math.sin(t*4):0;if(glow>0){c.fillStyle="rgba(255,226,140,"+glow+")";c.fillRect(bx+8,by+22,11,13)}
 paper(c,bx+9,by+23,9,11,s==="done"?"#cfe3b0":"#ecdab0","#8a6a3c",fl);
 c.fillStyle=s==="active"||s==="ready"?"#2c6fc4":s==="done"?"#2f7a2a":"#c0392b";c.fillRect(bx+13,by+22,2,2);
 if(s==="done"){c.fillStyle="#2f7a2a";[[11,30],[12,31],[13,32],[14,31],[15,30],[16,29]].forEach(p=>c.fillRect(bx+p[0],by+p[1]-3,1,2))}
 if(s==="ready"){c.fillStyle="#ffd27a";c.fillRect(bx+12,by+27,3,3)}
 /* kertas terkunci */
 {const z=window.__townQuest2,zs=z?z.state.s:"locked";if(zs==="locked"){paper(c,bx+19,by+24,7,9,"#b8aa8a","#8f8266",fl2);glyph(c,"?",bx+21,by+27,"#5a4a30")}else{if(zs==="new"){c.fillStyle="rgba(255,226,140,"+(.35+.25*Math.sin(t*4))+")";c.fillRect(bx+18,by+23,9,11)}paper(c,bx+19,by+24,7,9,zs==="done"?"#cfe3b0":"#ecdab0","#8a6a3c",fl2);c.fillStyle="#e8782a";c.fillRect(bx+21,by+27,3,2);c.fillStyle="#c0392b";c.fillRect(bx+22,by+23,2,2)}}c.fillStyle="#7a7488";c.fillRect(bx+22,by+23,2,2);
 paper(c,bx+27,by+23,5,10,"#b8aa8a","#8f8266",0);glyph(c,"?",bx+28,by+26,"#5a4a30");c.fillStyle="#7a7488";c.fillRect(bx+29,by+22,2,2);
 const E=EV(),d=E?hyp(E.ST.x-B.x,E.ST.y-B.y):999;
 /* penanda ! / ? */
 const g=(s==="new"||(window.__townQuest2&&window.__townQuest2.state.s==="new"))?"!":s==="ready"?"?":"";if(g){const my=by-4+R(Math.sin(t*4)*1.5);c.fillStyle="rgba(255,210,122,.25)";c.beginPath();c.arc(x,my-3,7,0,TAU);c.fill();c.font="bold 11px ui-monospace,monospace";c.textAlign="center";c.lineWidth=3;c.strokeStyle="#25131a";c.strokeText(g,x,my);c.fillStyle="#ffd27a";c.fillText(g,x,my)}
 if(d<64){c.font="bold 6px ui-monospace,monospace";c.textAlign="center";c.lineWidth=2;c.strokeStyle="#25131a";c.fillStyle="#ffe9a8";c.strokeText("Papan Quest",x,by-(g?16:6));c.fillText("Papan Quest",x,by-(g?16:6))}}
/* ---------- penempatan di depan Town Hall ---------- */
function place(E){if(B.ok||B.tries>40)return B.ok;B.tries++;let hall;try{hall=TN.layout.buildings.find(b=>b.type==="hall")}catch(e){}if(!hall||!hall.entrance)return false;
 const ex=hall.entrance.x,ey=hall.entrance.y,npcs=NP.all||[];
 const free=(x,y)=>E.freeAt(x,y)&&E.freeAt(x-11,y)&&E.freeAt(x+11,y)&&E.freeAt(x-11,y-7)&&E.freeAt(x+11,y-7)&&E.freeAt(x,y-7);
 const far=(x,y,m)=>npcs.every(n=>n.hid||n.inside||hyp(n.x-x,n.y-y)>m);
 const C=[];for(const dy of[30,36,24,42])for(const dx of[88,-88,104,-104,72,-72])C.push([ex+dx,ey+dy]);
 for(const m of[40,30,22,0])for(const[x,y]of C)if(free(x,y)&&far(x,y,m)){B.x=x;B.y=y;B.ok=true;return true}
 B.x=ex+88;B.y=ey+30;B.ok=true;return true}
/* ---------- interaksi ---------- */
const dist=()=>{const E=EV();return E?hyp(Math.max(0,B.x-10-E.ST.x,E.ST.x-(B.x+10)),Math.max(0,B.y-7-E.ST.y,E.ST.y-B.y)):999};
const qOpen=()=>{const l=document.getElementById("q-log");return !!l&&l.style.display==="block"};
const canUse=()=>{const E=EV();if(!E||!E.running||!B.ok||NV.inside||raidOn()||DG.active)return false;const ti=TI();if(ti&&ti.target)return false;return dist()<=RNG};
function openBoard(){const q=QS();if(!q)return false;q.toggleLog(!qOpen());B.openedByMe=qOpen();return true}
let pn=null;
function ensureUI(E){if(pn&&pn.isConnected)return true;const ov=E&&E.ov;if(!ov)return false;
 const s=document.createElement("style");s.textContent="#qb-pn{position:absolute;left:50%;bottom:118px;transform:translateX(-50%);z-index:7;display:none;padding:9px 16px;background:#e8b04d;color:#25131a;border:2px solid #25131a;box-shadow:0 3px 0 #7a4f12;font:700 13px ui-monospace,Menlo,monospace;cursor:pointer;user-select:none;touch-action:manipulation;white-space:nowrap}";document.head.appendChild(s);
 pn=document.createElement("div");pn.id="qb-pn";pn.textContent="\\uD83D\\uDCDC BACA PAPAN QUEST (SPASI)";
 for(const ev of["pointerup","click","touchstart"])pn.addEventListener(ev,e=>e.stopPropagation());
 pn.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();openBoard()});ov.appendChild(pn);return true}
addEventListener("keydown",e=>{if(e.code!=="Space"||e.repeat||/INPUT|TEXTAREA/.test((e.target||{}).tagName||""))return;if(canUse()){e.stopImmediatePropagation();e.preventDefault();openBoard()}},true);
/* ---------- fisika: papan menahan pemain ---------- */
function collide(E){const S=E.ST,x0=B.x-10,x1=B.x+10,y0=B.y-7,y1=B.y;if(!(S.x+5>x0&&S.x-5<x1&&S.y>y0&&S.y-6<y1))return;
 const o=[[S.x+5-x0,-1,0],[x1-(S.x-5),1,0],[S.y-y0,0,-1],[y1-(S.y-6),0,1]].sort((a,b)=>a[0]-b[0]);
 for(const[d,sx,sy]of o){const nx=S.x+sx*d,ny=S.y+sy*d;if(E.freeAt(nx,ny)){S.x=nx;S.y=ny;return}}}
/* ---------- hook ---------- */
const vis0=NP.visible;NP.visible=function(ox,oy,vw,vh){const L=vis0.apply(this,arguments);if(!L||!B.ok||NV.inside||raidOn())return L;
 if(B.x<ox-30||B.x>ox+vw+30||B.y<oy-10||B.y>oy+vh+50)return L;B.ent.x=B.x;B.ent.y=B.y;L.push(B.ent);L.sort((a,b)=>a.y-b.y);return L};
const draw0=NP.draw;NP.draw=function(c,n,t,ox,oy){if(n.__ent==="qbd"){B.seen=performance.now();drawBoard(c,t,ox,oy);return}return draw0.apply(this,arguments)};
let acc=0;const upd0=NP.update;NP.update=function(dt,t){upd0.apply(this,arguments);try{tick(dt)}catch(er){console.error("[QuestBoard]",er)}};
function tick(dt){const E=EV();if(!E||!E.running)return;if(!B.ok){place(E);return}if(NV.inside||raidOn())return;collide(E);
 if((acc+=dt)<.1)return;acc=0;if(!ensureUI(E))return;
 const qp=document.getElementById("q-pn"),busyQ=qp&&qp.style.display==="block";
 pn.textContent=(qOpen()?"\\u2715 TUTUP PAPAN QUEST":"\\uD83D\\uDCDC BACA PAPAN QUEST")+" (SPASI)";
 pn.style.display=canUse()&&!busyQ?"block":"none";
 if(B.openedByMe&&qOpen()&&dist()>64){const q=QS();if(q)q.toggleLog(false);B.openedByMe=false}if(!qOpen())B.openedByMe=false}
setInterval(()=>{if(pn&&performance.now()-B.seen>2500&&!(EV()&&EV().running&&B.ok&&!NV.inside))pn.style.display="none"},400);
/* ---------- PETUNJUK LOKASI NPC QUEST (kartu di panel + panah di layar) ---------- */
const GV={on:false,id:null,label:"",obs:null,rt:0};
const DIRN=["Timur","Tenggara","Selatan","Barat Daya","Barat","Barat Laut","Utara","Timur Laut"];
const dirTxt=(dx,dy)=>DIRN[(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8];
const stOf=id=>id==="n_ranger"?(window.__townQuest2?window.__townQuest2.state.s:"done"):QS().state.s;
const pp=n=>n.hid&&n.hx!==undefined?{x:n.hx,y:n.hy}:{x:n.x,y:n.y};
function givers(){const q=QS(),D=q&&q.defs;if(!D)return[];const out=[];const q2=window.__townQuest2;if(q2){const n2=(NP.all||[]).find(o=>o.id==="n_ranger");out.push({k:"q02",d:{giver:"n_ranger",place:"Gerbang Hutan"},n:n2,t:"Penjaga Hutan",s:q2.state.s})}for(const k in D){const d=D[k],n=(NP.all||[]).find(o=>o.id===d.giver);let t=d.giver;try{const i=DG.info&&n&&DG.info(n);if(i)t=i.title||i.name||t}catch(e){}out.push({k,d,n,t,s:QS().state.s})}return out}
const verb=s=>({locked:"Terkunci — selesaikan Quest 01, lalu temui",new:"Ambil quest di",active:"Pemberi quest",ready:"Lapor ke",done:"Selesai \u2714 \u2014"})[s]||"Pemberi quest";
function lbl(g,E){const s=g.s;if(!g.n)return{a:verb(s)+": "+g.t+" \u00b7 "+g.d.place,b:"Lokasi belum terlihat"};
 const gp=pp(g.n),dx=gp.x-E.ST.x,dy=gp.y-E.ST.y;return{a:verb(s)+": "+g.t+" \u00b7 "+g.d.place,b:"\uD83D\uDCCD "+R(hyp(dx,dy)/16)+" m ke arah "+dirTxt(dx,dy)}}
function css2(){if(document.getElementById("qb-css"))return;const s=document.createElement("style");s.id="qb-css";s.textContent="#qb-loc .qbg{display:block;margin-top:6px;font:700 11px ui-monospace,Menlo,monospace;padding:5px 10px;cursor:pointer;background:#3b2658;color:#efe8fa;border:2px solid #8a5a2b}#qb-loc .qbg.on{background:#2c6fc4}#qb-loc .qr+.qr{margin-top:8px;padding-top:6px;border-top:1px dashed #6b4423}";document.head.appendChild(s)}
function inject(l){if(l.querySelector("#qb-loc"))return;const E=EV();if(!E)return;css2();const card=document.createElement("div");card.id="qb-loc";card.className="qc";
 card.innerHTML="<h4>\uD83E\uDDED Petunjuk Pemberi Quest</h4>";
 for(const g of givers()){const r=document.createElement("div");r.className="qr";r.dataset.k=g.k;r.innerHTML="<div class='a'></div><div class='b' style='color:#5a3a1c'></div>";
  const b=document.createElement("button");b.type="button";b.className="qbg";b.onclick=()=>{GV.on=!(GV.on&&GV.id===g.d.giver);GV.id=g.d.giver;GV.label=g.t;if(GV.on){const q=QS();if(q)q.toggleLog(false);B.openedByMe=false}fillCard(card)};r.appendChild(b);card.appendChild(r)}
 const hd=l.querySelector(".hd");if(hd)hd.after(card);else l.prepend(card);fillCard(card)}
function fillCard(card){const E=EV();if(!E||!card||!card.isConnected)return;const gs=givers();for(const r of card.querySelectorAll(".qr")){const g=gs.find(x=>x.k===r.dataset.k);if(!g)continue;const t=lbl(g,E),done=g.s==="done"||g.s==="locked";
  r.querySelector(".a").textContent=t.a;r.querySelector(".b").textContent=t.b;const b=r.querySelector("button"),on=GV.on&&GV.id===g.d.giver;b.className="qbg"+(on?" on":"");b.textContent=on?"\u2715 Hentikan petunjuk":"\uD83D\uDCCD Tunjukkan arah di layar";b.style.display=g.n&&!done?"block":"none"}}
function watchLog(){const l=document.getElementById("q-log");if(!l||GV.obs===l)return;GV.obs=l;new MutationObserver(()=>{if(!l.querySelector("#qb-loc"))inject(l)}).observe(l,{childList:true});if(l.style.display==="block")inject(l)}
/* panah penunjuk (biru-cyan, dibedakan dari panah ayam emas), digambar sebelum overlay asli agar UI tetap di atas */
const ov0=NV.overlay;NV.overlay=function(){try{guide()}catch(e){console.error("[QuestBoard]",e);GV.on=false}return ov0.apply(this,arguments)};
function guide(){const E=EV();if(!E||!E.running||!E.ctx)return;if(!GV.on||NV.inside||raidOn()||stOf(GV.id)==="done")return;
 const n0=(NP.all||[]).find(o=>o.id===GV.id);if(!n0){return}const n=pp(n0),S=E.ST,d=hyp(n.x-S.x,n.y-S.y);if(d<28){GV.on=false;return}
 const c=E.ctx,cv=c.canvas,W=cv.width,H=cv.height,ox=R(S.cx),oy=R(S.cy),t=performance.now()/1000,sx=n.x-ox,sy=n.y-oy;
 c.save();c.setTransform(1,0,0,1,0,0);c.font="bold 6px ui-monospace,monospace";c.textAlign="center";c.lineWidth=2;
 const txt=GV.label+" "+R(d/16)+"m";
 if(sx>14&&sx<W-14&&sy>30&&sy<H-14){const by=R(sy)-34+R(Math.sin(t*5)*2);c.fillStyle="#7fd8ff";c.strokeStyle="#25131a";c.lineWidth=1.5;c.beginPath();c.moveTo(R(sx)-5,by-7);c.lineTo(R(sx)+5,by-7);c.lineTo(R(sx),by);c.closePath();c.stroke();c.fill();
  c.lineWidth=2;c.strokeText(txt,R(sx),by-10);c.fillStyle="#d6f1ff";c.fillText(txt,R(sx),by-10)}
 else{const dx=sx-W/2,dy=sy-H/2,a=Math.atan2(dy,dx),mg=16,top=40,k=Math.min((W/2-mg)/Math.max(1e-6,Math.abs(dx)),(H/2-mg)/Math.max(1e-6,Math.abs(dy))),x=Math.max(mg,Math.min(W-mg,W/2+dx*k)),y=Math.max(top,Math.min(H-mg,H/2+dy*k)),bob=Math.sin(t*5)*1.5;
  c.save();c.translate(R(x+Math.cos(a)*bob),R(y+Math.sin(a)*bob));c.rotate(a);c.fillStyle="#7fd8ff";c.strokeStyle="#25131a";c.lineWidth=1.5;c.beginPath();c.moveTo(6,0);c.lineTo(-4,-5);c.lineTo(-2,0);c.lineTo(-4,5);c.closePath();c.stroke();c.fill();c.restore();
  const lx=R(Math.max(24,Math.min(W-24,x-Math.cos(a)*16))),ly=R(Math.max(top,Math.min(H-6,y-Math.sin(a)*14+2)));c.lineWidth=2;c.strokeStyle="#25131a";c.fillStyle="#d6f1ff";c.strokeText(txt,lx,ly);c.fillText(txt,lx,ly)}
 c.restore()}
setInterval(()=>{const E=EV();if(!E||!E.running)return;watchLog();const card=document.getElementById("qb-loc");if(card&&qOpen())fillCard(card)},400);
window.__townQuestBoard={get pos(){return{x:B.x,y:B.y,ok:B.ok}},get near(){return dist()<=RNG},open:openBoard,guide(on){GV.on=on!==false;GV.id=GV.id||"n_chicken";GV.label=GV.label||"Peternak Ayam";return GV.on},
 validate(){const o={ok:true,issues:[]},E=EV();if(!E||!E.running){o.ok=false;o.issues.push("buka kota dulu")}if(!B.ok){o.ok=false;o.issues.push("belum ditempatkan")}
  else if(E&&!E.freeAt(B.x,B.y+4)){o.ok=false;o.issues.push("titik papan tidak bebas")}
  if(!QS()){o.ok=false;o.issues.push("town-quest tidak ada")}o.pos={x:R(B.x),y:R(B.y)};return o},version:"41.1"};
})();
});

/* >>> blok #79 [town-quest2] */
HC.add(79,"town-quest2",function(){
/* ===== TOWN HUB — PHASE 44: QUEST 02 "LOST LITTLE FOX" =====
   Rubah kecil tersesat di hutan. Temukan dan antarkan kembali ke habitatnya. (Terbuka setelah Quest 01 selesai.)
   PEMBERI : Penjaga Hutan (NPC baru, Gerbang Hutan). Tetap di posnya saat hujan. Muncul di papan quest (petunjuk arah) & panel quest (kartu Quest 02).
   GAMEPLAY: 1) Dengarkan rengekan "kyuu" & ikuti panah (muncul setelah 35 dtk) menuju rubah di dalam hutan.
             2) Rubah PEMALU: berlari/mendekat cepat → ia kabur. Berhenti di dekatnya & diam ±3 dtk → bar kepercayaan penuh → ia mengikuti.
             3) Antar ke LIANG RUBAH (panah oranye). Rubah menunggu bila kamu terlalu jauh. Sampai di liang → ia masuk; imbalan koin + gelar.
   LOKASI  : dihitung saat jalan: flood-fill jalur yang bisa dijangkau dari pemain (freeAt), kerapatan pohon dari E.objs → liang & rubah di dalam hutan, Penjaga di tepi hutan. Tersimpan.
   DESAIN  : rubah & liang pixel-art prosedural (tanpa aset). Disimpan di localStorage "ht_town_quests_v2_q02" (gagal-aman). API: window.__townQuest2 = { state, card(), reset(), validate() } */
(()=>{"use strict";
const NV=window.__townNav,NP=window.__townNpc,DG=window.__townDialogue,Q1=()=>window.__townQuest;
if(!NV||!NP||!DG||window.__townQuest2){console.warn("[Quest2] prasyarat tidak lengkap");return}
const EV=()=>window.__townEnv,WX=()=>window.__townWeather,RD=()=>window.__townRaid,WL=()=>window.__wallet;
const R=Math.round,F=Math.floor,TAU=Math.PI*2,hyp=Math.hypot,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rd=Math.random;
const LSK="ht_town_quests_v2_q02",REWARD=150,BADGE="Sahabat Rubah",GID="n_ranger",TITLE="Quest 02 \u2013 Lost Little Fox",SUM="Rubah kecil tersesat di hutan. Temukan dan antarkan kembali ke habitatnya.";
let Q={s:"locked",ph:"find",trust:0,rg:null,fox:null,den:null,time:0};
try{const j=JSON.parse(localStorage.getItem(LSK)||"null");if(j)Q=Object.assign(Q,j)}catch(e){}
const save=()=>{try{localStorage.setItem(LSK,JSON.stringify(Q))}catch(e){}};
if(!NP.OUT.some(o=>o.id===GID)){NP.OUT.push({id:GID,spr:"villager_m",place:"Gerbang Hutan",x:700,y:720,face:1,mode:"stand",look:false,mode2:0});NP.reset()}
const raidOn=()=>{const r=RD(),m=r&&r.state&&r.state.mode;return m==="active"||m==="warning"};
const ranger=()=>(NP.all||[]).find(o=>o.id===GID);
/* ---------- audio kecil ---------- */
let AC=null;const wake=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){}};
for(const ev of["pointerdown","keydown","touchend"])addEventListener(ev,wake,true);
function tone(f0,f1,d,v,ty,dl){if(!AC||AC.state!=="running")return;const w=WX();if(w&&w.muted)return;const t=AC.currentTime+(dl||0),o=AC.createOscillator(),g=AC.createGain();o.type=ty||"sine";o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(1e-4,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02)}
const sfx={cry(v){v=.015+.06*v;tone(900,1250,.12,v);tone(1200,800,.18,v,"sine",.14)},ok(){[523,659,784].forEach((f,i)=>tone(f,f,.12,.05,"triangle",i*.09))},done(){[523,659,784,1047].forEach((f,i)=>tone(f,f,.18,.06,"triangle",i*.12))},scare(){tone(1100,500,.12,.05,"sawtooth")}};
/* ---------- sprite rubah & liang ---------- */
function foxPx(c,pose,fr){const G=new Array(320).fill(null),set=(x,y,col)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<20&&y<16)G[y*20+x]=col};
 const ell=(cx,cy,rx,ry,col)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const a=(x-cx)/rx,b=(y-cy)/ry;if(a*a+b*b<=1.05)set(x,y,col)}};
 const B="#ec7f2a",B2="#c9601a",Wh="#fff3e0",K="#2a1a14",f=fr%2,curl=pose==="curl",walk=pose==="walk",sc=pose==="scared",sad=pose==="sad";
 if(curl){ell(9,11,6,3.5,B);ell(9,13,5,1.2,B2);ell(5,12,4.5,2.2,B2);set(1,12,Wh);set(1,13,Wh);ell(13,10,2.8,2.5,B);set(12,7,B);set(12,6,K);set(14,7,B);set(14,6,K);ell(15,11.5,1.4,1,Wh);set(16,11,K);set(13,10,K);set(14,10,K);if(fr%2)set(12,5,"#9fd8ff")}
 else{const by=walk&&f?8:9;ell(9,by,5,3,B);ell(10,by+2,3.5,1,Wh);ell(3,by-1+(walk&&f?-1:0)+(sad?2:0),4,2,B2);set(0,by,Wh);set(0,by+1,Wh);set(1,by-1,Wh);
  const hy=sad?by-1:by-2.5;ell(14,hy,3,2.6,B);ell(16.4,hy+1,1.7,1,Wh);set(18,hy+.6,K);set(14,hy-.5,K);if(sc||sad)set(14,hy-1,K);
  if(sad){set(12,hy-2,B2);set(11,hy-1,B2);set(13,hy-2,K)}else{set(12,hy-3,B);set(12,hy-4,K);set(13,hy-3,B);set(15,hy-3,B);set(15,hy-4,K);set(16,hy-3,B)}
  const ly=by+3;for(const x of[6,8,11,13]){const o=walk?((x%2?f:1-f)?1:0):0;set(x,ly+1-o,K);set(x,ly+2,K)}}
 for(let y=0;y<16;y++)for(let x=0;x<20;x++){const i=y*20+x;if(G[i])continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<20&&Y<16&&G[Y*20+X]){c.fillStyle="#6e2f0e";c.fillRect(x,y,1,1);break}}}
 for(let i=0;i<320;i++)if(G[i]){c.fillStyle=G[i];c.fillRect(i%20,(i/20)|0,1,1)}}
const SC=new Map();const spr=(p,f)=>{const k=p+f;let s=SC.get(k);if(s)return s;s=document.createElement("canvas");s.width=20;s.height=16;foxPx(s.getContext("2d"),p,f);SC.set(k,s);return s};
function drawDen(c,x,y,t,glow){c.fillStyle="rgba(8,4,16,.35)";c.beginPath();c.ellipse(x,y,17,4,0,0,TAU);c.fill();
 c.fillStyle="#4a3420";c.beginPath();c.ellipse(x,y-4,16,10,0,Math.PI,TAU);c.fill();c.fillStyle="#6b4a2b";c.beginPath();c.ellipse(x-2,y-6,12,7,0,Math.PI,TAU);c.fill();
 c.fillStyle="#1b0f08";c.beginPath();c.ellipse(x,y-3,6,5,0,Math.PI,TAU);c.fill();c.fillRect(x-6,y-3,12,2);
 c.fillStyle="#3f7a2a";for(const[dx,dy]of[[-14,-3],[-11,-9],[9,-8],[13,-3],[-4,-12],[5,-11]])c.fillRect(x+dx,y+dy,3,2);
 c.fillStyle="#c9601a";for(const[dx,dy]of[[-7,1],[-4,0],[6,1],[3,2]])c.fillRect(x+dx,y+dy,2,1);
 c.fillStyle="#8a5a2b";c.fillRect(x+13,y-14,2,12);c.fillStyle="#ecdab0";c.fillRect(x+10,y-16,8,5);c.fillStyle="#e8782a";c.fillRect(x+12,y-14,3,2);
 if(glow){c.globalAlpha=.25+.2*Math.sin(t*4);c.fillStyle="#ffd27a";c.beginPath();c.arc(x,y-6,16,0,TAU);c.fill();c.globalAlpha=1}}
/* ---------- penentuan lokasi (flood-fill + kerapatan pohon) ---------- */
let spotTry=0;
function computeSpots(E){const GW=224,GH=160,C=8,W=new Uint8Array(GW*GH);for(let j=0;j<GH;j++)for(let i=0;i<GW;i++)W[j*GW+i]=E.freeAt(i*C+4,j*C+7)?1:0;
 const tc=new Uint8Array(60*44);for(const o of E.objs){if(/tree|pine/.test(o.n||"")){const k=F(o.y/32)*60+F(o.x/32);if(k>=0&&k<tc.length&&tc[k]<250)tc[k]++}}
 const fa=(x,y)=>{let s=0;const bx=F(x/32),by=F(y/32);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=bx+dx,Y=by+dy;if(X>=0&&Y>=0&&X<60&&Y<44)s+=tc[Y*60+X]}return s};
 const pl=E.ST;let si=cl(F(pl.x/C),0,GW-1),sj=cl(F((pl.y-1)/C),0,GH-1);if(!W[sj*GW+si]){let ok=0;for(let r=1;r<8&&!ok;r++)for(let a=-r;a<=r&&!ok;a++)for(let b=-r;b<=r;b++){const i=si+a,j=sj+b;if(i>=0&&j>=0&&i<GW&&j<GH&&W[j*GW+i]){si=i;sj=j;ok=1;break}}}
 const D=new Int16Array(GW*GH).fill(-1),qu=new Int32Array(GW*GH);let h=0,t=0;D[sj*GW+si]=0;qu[t++]=sj*GW+si;
 while(h<t){const k=qu[h++],x=k%GW,y=F(k/GW);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=GW||ny>=GH)continue;const nk=ny*GW+nx;if(D[nk]>=0||!W[nk])continue;if(dx&&dy&&(!W[y*GW+nx]||!W[ny*GW+x]))continue;D[nk]=D[k]+1;qu[t++]=nk}}
 const wide=(x,y)=>E.freeAt(x-8,y)&&E.freeAt(x+8,y)&&E.freeAt(x,y-8)&&E.freeAt(x,y+4);
 let fc=[],oc=[];for(let k=0;k<GW*GH;k++){if(D[k]<0)continue;const x=(k%GW)*C+4,y=F(k/GW)*C+7;if(x<40||y<40||x>1750||y>1240)continue;if(!wide(x,y))continue;const s=fa(x,y);if(s>=5)fc.push({x,y,d:D[k]});else if(s===0)oc.push({x,y,d:D[k]})}
 if(fc.length<12){fc=[];for(let k=0;k<GW*GH;k++){if(D[k]<0)continue;const x=(k%GW)*C+4,y=F(k/GW)*C+7;if(x<560&&y>40&&wide(x,y))fc.push({x,y,d:D[k]})}}
 if(fc.length<4)return null;fc.sort((a,b)=>a.d-b.d);
 const den=fc[F(fc.length*.35)];let fox=null;for(let q=.82;q<=.99&&!fox;q+=.03){const c=fc[F(fc.length*q)];if(c&&hyp(c.x-den.x,c.y-den.y)>=150)fox=c}if(!fox)fox=fc[fc.length-1];
 const mx=(den.x+fox.x)/2,my=(den.y+fox.y)/2;let rg=null,bd=1e9;for(const c of oc){if(hyp(c.x-den.x,c.y-den.y)<70||hyp(c.x-fox.x,c.y-fox.y)<70)continue;const d=hyp(c.x-mx,c.y-my);if(d<bd){bd=d;rg=c}}
 if(!rg)rg={x:pl.x+60,y:pl.y+20};return{den:{x:den.x,y:den.y},fox:{x:fox.x,y:fox.y},rg:{x:rg.x,y:rg.y}}}
/* ---------- UI ---------- */
let ui=null,toastT=0,FX=null,lastX=null,lastY=null,T=0,acc=0,t0=0,scares=0,spawnedOnce=false;
const BASEC="font-family:ui-monospace,Menlo,Consolas,monospace;user-select:none;touch-action:manipulation;position:absolute;display:none;";
function ensureUI(E){if(ui&&ui.trk.isConnected)return true;const ov=E&&E.ov;if(!ov)return false;ui={};const mk=(id,css)=>{const d=document.createElement("div");d.id=id;d.style.cssText=BASEC+css;for(const ev of["pointerdown","pointerup","click","touchstart"])d.addEventListener(ev,e=>e.stopPropagation());ov.appendChild(d);return d};
 ui.trk=mk("q2-trk","left:8px;top:44px;z-index:3;max-width:min(236px,58vw);padding:6px 9px 7px;cursor:pointer;color:#3a2616;background:linear-gradient(#ecdab0,#d8bd84);border:2px solid #6b4423;box-shadow:2px 3px 0 rgba(0,0,0,.45);font-size:11px;line-height:1.35");
 ui.toast=mk("q2-toast","left:50%;top:76px;transform:translateX(-50%);z-index:6;max-width:min(440px,90vw);padding:6px 12px;background:rgba(26,15,34,.92);border:2px solid #e8782a;color:#ffe9a8;font-size:12px;text-align:center");
 ui.ban=mk("q2-ban","left:50%;top:22%;transform:translateX(-50%);z-index:9;padding:12px 22px;text-align:center;color:#3a2616;background:linear-gradient(#f3e3b8,#d8bd84);border:3px solid #6b4423;box-shadow:0 0 0 3px #25131a,0 8px 22px rgba(0,0,0,.55)");
 ui.trk.addEventListener("click",()=>{const q=Q1();if(q)q.toggleLog()});return true}
const toast=(t,d)=>{if(!ui)return;ui.toast.textContent=t;ui.toast.style.display="block";toastT=d||2.6};
const banner=(t,sub)=>{if(!ui)return;ui.ban.innerHTML="<div style='font-weight:700;font-size:15px;color:#9a2a1c;letter-spacing:.08em;margin-bottom:4px'>\u2714 QUEST SELESAI!</div><div style='font-size:12px'><b>"+t+"</b></div><div style='font-size:12px'>"+sub+"</div>";ui.ban.style.display="block";setTimeout(()=>{if(ui)ui.ban.style.display="none"},4200)};
const refreshLog=()=>{const l=document.getElementById("q-log"),q=Q1();if(l&&q&&l.style.display==="block")q.toggleLog(true)};
function stTxt(){return{locked:"\uD83D\uDD12 Terkunci",new:"Belum diambil",active:Q.ph==="carry"?"Antar pulang!":"Sedang berjalan",done:"Selesai \u2714"}[Q.s]}
function card(){if(Q.s==="locked")return"<div class='qc lk'><span class='st'>\uD83D\uDD12 Terkunci</span><h4>Quest 02 \u2013 ???</h4><div>Selesaikan Quest 01 untuk membuka papan berikutnya.</div></div>";
 const cls=Q.s==="done"?" dn":Q.s==="new"?"":" ac",goal=Q.s==="done"?"Rubah sudah pulang ke liangnya.":Q.ph==="carry"?"Antar rubah ke liangnya di dalam hutan":"Temukan rubah kecil di dalam hutan (dengarkan rengekannya)";
 return"<div class='qc"+cls+"'><span class='st'>"+stTxt()+"</span><h4>"+TITLE+"</h4><span class='rk'>Mudah</span><span>Pemberi: Penjaga Hutan \u00b7 Gerbang Hutan</span><div style='margin-top:6px'>"+SUM+"</div><div style='margin-top:6px'><b>Tujuan:</b> "+goal+"</div><div class='rw'>Imbalan: "+REWARD+" koin \u00b7 Gelar \""+BADGE+"\"</div></div>"}
/* ---------- dialog Penjaga Hutan ---------- */
const PERS=DG.PERSONAS&&DG.PERSONAS.g_villager,ORIG=PERS?{talks:PERS.talks,t:PERS.t}:null,open0=DG.open;let pending=null;
function lines(){if(Q.s==="locked")return{k:"locked",l:["Hutan ini sedang tidak aman untuk orang yang belum berpengalaman.","Bantu Peternak Ayam dulu. Kalau dia sudah tenang, temui aku lagi."]};
 if(Q.s==="new")return{k:"offer",l:["Aku Penjaga Hutan. Semalam kudengar rengekan anak rubah di dalam hutan. Sepertinya ia terpisah dari induknya.","Rubah kecil itu pemalu. Jangan berlari ke arahnya, nanti ia kabur. Dekati pelan, lalu berdiri diam sampai ia percaya.","Kalau ia sudah mau mengikutimu, antar ke liang rubah di dalam hutan. Kuberi "+REWARD+" koin. Dengarkan suara rengekannya!"]};
 if(Q.s==="active")return Q.ph==="carry"?{k:"remind",l:["Bagus, ia mau mengikutimu! Antar ke liangnya di dalam hutan.","Kalau kamu terlalu jauh, ia akan menunggu. Ikuti panah oranye."]}:{k:"remind",l:["Belum ketemu? Dengarkan rengekannya, \"kyuu\"... ia ada di dalam hutan.","Ingat, jangan berlari di dekatnya. Berhenti sebentar, biarkan ia menciummu."]};
 return{k:"done",l:["Anak rubah itu sudah kembali ke liangnya. Terima kasih, "+BADGE+"!","Kadang kulihat ia mengintip dari liang kalau aku lewat."]}}
DG.open=function(n){if(n&&n.id===GID&&PERS){const x=lines();pending={k:x.k,len:x.l.length};PERS.talks=[x.l];PERS.t="Penjaga Hutan";const r=open0.apply(this,arguments);if(!r){pending=null;PERS.talks=ORIG.talks;PERS.t=ORIG.t}return r}return open0.apply(this,arguments)};
setInterval(()=>{if(pending&&!DG.active){const p=pending;pending=null;if(PERS&&ORIG){PERS.talks=ORIG.talks;PERS.t=ORIG.t}if(DG.state&&DG.state.line>=p.len-1&&p.k==="offer")accept()}},100);
function accept(){if(Q.s!=="new")return;Q.s="active";Q.ph="find";Q.trust=0;Q.time=0;t0=T;FX=null;spawnedOnce=false;save();sfx.ok();toast("\uD83D\uDCDC Quest diterima: Lost Little Fox",2.6);setTimeout(()=>toast("Dengarkan rengekan rubah di dalam hutan",3),2800);refreshLog()}
function complete(){Q.s="done";Q.ph="done";const w=WL();if(w)try{w.set(w.get()+REWARD)}catch(e){}save();sfx.done();banner(TITLE,"+"+REWARD+" Koin \u00b7 Gelar: "+BADGE);refreshLog()}
/* ---------- rubah ---------- */
const mkFox=(x,y,st)=>({x,y,sx:x,sy:y,face:1,st,t:0,cry:1.5,bub:null,bt:0,ph:rd()*9,mov:false,stuck:0,ent:{__ent:"q2fox",x:0,y:0}});
function step(o,E,dx,dy){let m=false;if(E.freeAt(o.x+dx,o.y)){o.x+=dx;m=true}if(E.freeAt(o.x,o.y+dy)){o.y+=dy;m=true}return m}
function foxTick(E,dt){const pl=E.ST,sp=lastX===null?0:hyp(pl.x-lastX,pl.y-lastY)/Math.max(dt,.001);lastX=pl.x;lastY=pl.y;const f=FX,d=hyp(pl.x-f.x,pl.y-f.y);f.mov=false;if(f.bt>0)f.bt-=dt;
 if(f.st==="lost"||f.st==="scared"){
  if(f.st==="scared"){f.t-=dt;const a=Math.atan2(f.y-pl.y,f.x-pl.x);if(hyp(f.x-f.sx,f.y-f.sy)<120&&step(f,E,Math.cos(a)*62*dt,Math.sin(a)*62*dt)){f.mov=true;f.face=Math.cos(a)>0?1:-1}if(f.t<=0)f.st="lost"}
  else{f.cry-=dt;if(f.cry<=0){f.cry=3+rd()*2.2;f.bub="Kyuu~";f.bt=1.4;if(d<320)sfx.cry(1-d/320)}
   if(d<70&&sp>45){f.st="scared";f.t=.8;Q.trust=Math.max(0,Q.trust-.3);f.bub="!";f.bt=.8;sfx.scare();if(++scares===1)toast("Jangan berlari! Berhenti & diam agar rubah percaya.",3.2)}
   else if(d<85&&sp<14){Q.trust=Math.min(1,Q.trust+dt/3);if(Q.trust>=1){f.st="follow";Q.ph="carry";Q.trust=1;f.bub="Kyuu!";f.bt=1.4;save();sfx.ok();toast("\uD83E\uDD8A Rubah percaya padamu! Antar ke liangnya.",3.2);refreshLog()}}
   else Q.trust=Math.max(0,Q.trust-dt*.12)}}
 else if(f.st==="follow"){const den=Q.den;if(den&&d<150&&hyp(pl.x-den.x,pl.y-den.y)<42){f.st="enter";f.bub="Kyuu~";f.bt=1.2}
  else if(d>130){f.bub=f.bub||"Kyuu?";f.bt=Math.max(f.bt,.3)}
  else if(d>22){const a=Math.atan2(pl.y-f.y,pl.x-f.x),s=Math.min(100,34+d*1.3)*dt;if(step(f,E,Math.cos(a)*s,Math.sin(a)*s)){f.mov=true;f.stuck=0}else if((f.stuck+=dt)>1.6){f.x=pl.x-8;f.y=pl.y+4;f.stuck=0}if(Math.abs(Math.cos(a))>.2)f.face=Math.cos(a)>0?1:-1}}
 else if(f.st==="enter"){const den=Q.den,a=Math.atan2(den.y-f.y,den.x-f.x),dd=hyp(den.x-f.x,den.y-f.y);if(dd>3){step(f,E,Math.cos(a)*70*dt,Math.sin(a)*70*dt);f.mov=true;f.face=Math.cos(a)>0?1:-1}else{f.st="home";f.x=den.x+16;f.y=den.y+3;f.face=-1;complete()}}}
/* ---------- tick ---------- */
function tick(dt){const E=EV();if(!E||!E.running)return;T+=dt;
 if(!Q.den&&spotTry<6){spotTry++;try{const s=computeSpots(E);if(s){Q.den=s.den;Q.fox=s.fox;Q.rg=s.rg;save()}}catch(e){console.error("[Quest2]",e)}}
 const n=ranger();if(n&&Q.rg&&!n.__q2){n.x=n.hx=Q.rg.x;n.y=n.hy=Q.rg.y;n.__q2=1}
 const q1=Q1();if(Q.s==="locked"&&q1&&q1.state&&q1.state.s==="done"){Q.s="new";save();ensureUI(E);toast("\uD83D\uDCDC Quest baru di Papan Quest: Lost Little Fox",3.4);refreshLog()}
 if(NV.inside||raidOn()||!Q.den)return;
 if(Q.s==="active"&&!FX){FX=Q.ph==="carry"?mkFox(E.ST.x-12,E.ST.y+4,"follow"):mkFox(Q.fox.x,Q.fox.y,"lost");if(!spawnedOnce){spawnedOnce=true;t0=T}}
 if(Q.s==="done"&&!FX)FX=Object.assign(mkFox(Q.den.x+16,Q.den.y+3,"home"),{face:-1});
 if(FX&&Q.s==="active"&&!DG.active){foxTick(E,dt);Q.time+=dt}
 if(FX&&FX.st==="home"&&Q.s==="done"){FX.t+=dt}
 if((acc+=dt)<.1)return;acc=0;if(!ensureUI(E))return;
 if(toastT>0){toastT-=.1;if(toastT<=0)ui.toast.style.display="none"}
 const show=Q.s==="active";ui.trk.style.display=show?"block":"none";
 if(show&&FX){const dd=Q.ph==="carry"?"Antar rubah ke liangnya \u00b7 "+R(hyp(Q.den.x-E.ST.x,Q.den.y-E.ST.y)/16)+" m":"Cari rubah di hutan (dengar rengekannya)";const bar=Q.ph==="carry"?"":"<i style='margin-top:3px'>Kepercayaan: "+"\u2593".repeat(R(Q.trust*8))+"\u2591".repeat(8-R(Q.trust*8))+"</i>";
  const k=dd+"|"+R(Q.trust*8);if(k!==ui.k){ui.k=k;ui.trk.innerHTML="<b>\uD83E\uDD8A "+TITLE+"</b><i style='font-style:normal;display:block;color:#5a3a1c'>"+dd+"</i><span style='font-style:normal;display:block;color:#5a3a1c'>"+bar+"</span>"}}}
/* ---------- gambar & hook ---------- */
const vis0=NP.visible;NP.visible=function(ox,oy,vw,vh){const L=vis0.apply(this,arguments);if(!L||NV.inside||raidOn()||!Q.den)return L;let add=false;
 const inV=(x,y)=>x>ox-30&&x<ox+vw+30&&y>oy-10&&y<oy+vh+50;
 if(inV(Q.den.x,Q.den.y)){Q.denEnt=Q.denEnt||{__ent:"q2den",x:0,y:0};Q.denEnt.x=Q.den.x;Q.denEnt.y=Q.den.y;L.push(Q.denEnt);add=true}
 if(FX&&FX.st!=="enter"&&inV(FX.x,FX.y)){FX.ent.x=FX.x;FX.ent.y=FX.y;L.push(FX.ent);add=true}else if(FX&&FX.st==="enter"&&inV(FX.x,FX.y)){FX.ent.x=FX.x;FX.ent.y=FX.y;L.push(FX.ent);add=true}
 if(add)L.sort((a,b)=>a.y-b.y);return L};
const draw0=NP.draw;NP.draw=function(c,n,t,ox,oy){
 if(n.__ent==="q2den"){drawDen(c,R(n.x-ox),R(n.y-oy),t,Q.s==="active"&&Q.ph==="carry");return}
 if(n.__ent==="q2fox"&&FX){const f=FX,x=R(f.x-ox),y=R(f.y-oy);c.fillStyle="rgba(8,4,16,.3)";c.beginPath();c.ellipse(x,y,6,2,0,0,TAU);c.fill();
  const pose=f.st==="home"?"curl":f.st==="lost"?(Q.trust>.05?"idle":"curl"):f.st==="scared"?"scared":f.mov?"walk":(f.bub==="Kyuu?"?"sad":"idle"),fr=f.mov?F(t*8)%2:F(t*2)%2;
  c.save();c.translate(x,y);if(f.face<0)c.scale(-1,1);c.drawImage(spr(pose,fr),-10,-15);c.restore();
  if(f.bt>0&&f.bub){c.font="bold 7px ui-monospace,monospace";c.textAlign="center";c.lineWidth=2;c.strokeStyle="#25131a";c.fillStyle="#ffe9a8";c.strokeText(f.bub,x,y-20);c.fillText(f.bub,x,y-20)}
  if(f.st==="lost"&&Q.trust>.02&&Q.s==="active"){c.fillStyle="#25131a";c.fillRect(x-9,y-24,18,4);c.fillStyle="#ffb067";c.fillRect(x-8,y-23,16*Q.trust,2)}return}
 const r=draw0.apply(this,arguments);
 if(n.id===GID&&!NV.inside&&Q.s==="new"){const x=R(n.x-ox),y=R(n.y-oy)-36+R(Math.sin(t*4)*1.5);c.font="bold 11px ui-monospace,monospace";c.textAlign="center";c.lineWidth=3;c.strokeStyle="#25131a";c.strokeText("!",x,y);c.fillStyle="#ffd27a";c.fillText("!",x,y)}
 return r};
const upd0=NP.update;NP.update=function(dt,t){upd0.apply(this,arguments);try{tick(dt)}catch(er){console.error("[Quest2]",er)}};
/* panah oranye: ke rubah (setelah 35 dtk) atau ke liang saat mengantar */
const ov0=NV.overlay;NV.overlay=function(){try{guide()}catch(e){}return ov0.apply(this,arguments)};
function guide(){const E=EV();if(!E||!E.running||!E.ctx||NV.inside||raidOn()||Q.s!=="active"||!FX||!Q.den||DG.active)return;
 let tg=null,lb="";if(Q.ph==="carry"){tg=Q.den;lb="Liang"}else if(T-t0>35&&FX.st!=="follow"){tg=FX;lb="Rubah"}if(!tg)return;
 const S=E.ST,d=hyp(tg.x-S.x,tg.y-S.y);if(d<(Q.ph==="carry"?44:60))return;const c=E.ctx,W=c.canvas.width,H=c.canvas.height,ox=R(S.cx),oy=R(S.cy),t=performance.now()/1000,sx=tg.x-ox,sy=tg.y-oy,txt=lb+" "+R(d/16)+"m";
 c.save();c.setTransform(1,0,0,1,0,0);c.font="bold 6px ui-monospace,monospace";c.textAlign="center";
 if(sx>14&&sx<W-14&&sy>30&&sy<H-14){const by=R(sy)-30+R(Math.sin(t*5)*2);c.fillStyle="#ffb067";c.strokeStyle="#25131a";c.lineWidth=1.5;c.beginPath();c.moveTo(R(sx)-5,by-7);c.lineTo(R(sx)+5,by-7);c.lineTo(R(sx),by);c.closePath();c.stroke();c.fill();c.lineWidth=2;c.strokeText(txt,R(sx),by-10);c.fillStyle="#ffe6cc";c.fillText(txt,R(sx),by-10)}
 else{const dx=sx-W/2,dy=sy-H/2,a=Math.atan2(dy,dx),mg=16,k=Math.min((W/2-mg)/Math.max(1e-6,Math.abs(dx)),(H/2-mg)/Math.max(1e-6,Math.abs(dy))),x=cl(W/2+dx*k,mg,W-mg),y=cl(H/2+dy*k,40,H-mg);
  c.save();c.translate(R(x),R(y));c.rotate(a);c.fillStyle="#ffb067";c.strokeStyle="#25131a";c.lineWidth=1.5;c.beginPath();c.moveTo(6,0);c.lineTo(-4,-5);c.lineTo(-2,0);c.lineTo(-4,5);c.closePath();c.stroke();c.fill();c.restore();
  const lx=R(cl(x-Math.cos(a)*16,24,W-24)),ly=R(cl(y-Math.sin(a)*14+2,40,H-6));c.lineWidth=2;c.strokeStyle="#25131a";c.fillStyle="#ffe6cc";c.strokeText(txt,lx,ly);c.fillText(txt,lx,ly)}
 c.restore()}
window.__townQuest2={get state(){return Q},get giver(){return GID},card,reset(){Q={s:"locked",ph:"find",trust:0,rg:Q.rg,fox:Q.fox,den:Q.den,time:0};FX=null;save();return Q},
 validate(){const o={ok:true,issues:[]},E=EV();if(!E||!E.running){o.ok=false;o.issues.push("buka kota dulu")}if(!Q.den){o.ok=false;o.issues.push("lokasi belum dihitung")}if(!ranger()){o.ok=false;o.issues.push("NPC Penjaga Hutan tidak ada")}
  if(E&&Q.den)for(const k of["den","fox","rg"])if(!E.freeAt(Q[k].x,Q[k].y)){o.ok=false;o.issues.push(k+" tidak bebas")}o.spots={den:Q.den,fox:Q.fox,rg:Q.rg};return o},version:"44"};
})();
});

/* >>> blok #80 [town-quest3] */
HC.add(80,"town-quest3",function(){
/* ===== TOWN HUB — SIDE QUEST 03 "HERBAL COLLECTOR" =====
   Kirim pet untuk mencari tanaman herbal. Jenis herbal acak (berbobot: Daun Mint · Akar Jahe · Lavender · Lumut Cahaya · Jamur Merah · Ginseng Hutan · Embun Peri).
   PEMBERI : Herbalis (NPC baru, dekat Toko Peliharaan). Terbuka setelah Quest 01 selesai. Bicara dengannya -> terima quest.
   GAMEPLAY: pakai pet yang sedang dipasang (Pet House). Tombol "KIRIM PET" -> pet pergi 40 dtk (hitung mundur di pelacak) -> pulang membawa 2-4 herbal acak. Ulangi sampai terkumpul
             8 herbal dengan minimal 3 jenis berbeda, lalu lapor ke Herbalis: 160 koin + gelar "Pengumpul Herbal". Kartu quest muncul di panel quest (tombol O).
   Disimpan di localStorage "ht_town_quests_v3_q03" (gagal-aman). Ditangguhkan saat raid. API: window.__townQuest3 = { state, card(), send(force), force(), reset(), tick(dt), validate() } */
(()=>{"use strict";
const NV=window.__townNav,NP=window.__townNpc,DG=window.__townDialogue;
if(!NV||!NP||!DG||window.__townQuest3){console.warn("[Quest3] prasyarat tidak lengkap");return}
const EV=()=>window.__townEnv,RD=()=>window.__townRaid,WL=()=>window.__wallet,Q1=()=>window.__townQuest,PT=()=>window.__pets;
const rd=Math.random,F=Math.floor,LSK="ht_town_quests_v3_q03",GID="n_herbalist",REWARD=160,BADGE="Pengumpul Herbal",GOAL=8,KINDS=3,TRIP=40,TITLE="Quest 03 \u2013 Herbal Collector";
const HERBS=[{id:"mint",n:"Daun Mint",w:30,i:"\uD83C\uDF3F"},{id:"ginger",n:"Akar Jahe",w:25,i:"\uD83E\uDEDA"},{id:"lav",n:"Lavender Ungu",w:20,i:"\uD83C\uDF38"},{id:"moss",n:"Lumut Cahaya",w:12,i:"\u2728"},
 {id:"shroom",n:"Jamur Merah",w:8,i:"\uD83C\uDF44"},{id:"ginseng",n:"Ginseng Hutan",w:4,i:"\uD83C\uDF31"},{id:"fairy",n:"Embun Peri",w:1,i:"\uD83D\uDCA7"}];
let Q={s:"locked",bag:{},away:0,pet:"",trips:0};
try{const j=JSON.parse(localStorage.getItem(LSK)||"null");if(j)Q=Object.assign(Q,j)}catch(e){}
const save=()=>{try{localStorage.setItem(LSK,JSON.stringify(Q))}catch(e){}};
const total=()=>Object.values(Q.bag).reduce((a,v)=>a+v,0),kinds=()=>Object.keys(Q.bag).filter(k=>Q.bag[k]>0).length,ready=()=>total()>=GOAL&&kinds()>=KINDS;
const roll=()=>{let s=0;for(const h of HERBS)s+=h.w;let r=rd()*s;for(const h of HERBS){if((r-=h.w)<0)return h}return HERBS[0]};
const petName=()=>{const P=PT(),id=P&&P.current;if(!id)return"";const d=P.PETS&&P.PETS[id];return(d&&(d.name||d.n))||id};
const bagTxt=()=>HERBS.filter(h=>Q.bag[h.id]>0).map(h=>h.i+" "+h.n+" \u00d7"+Q.bag[h.id]).join(" \u00b7 ")||"belum ada";
/* ---------- NPC pemberi quest ---------- */
if(!NP.OUT.some(o=>o.id===GID)){NP.OUT.push({id:GID,spr:"villager_f",place:"Depan Toko Peliharaan",x:1596,y:716,face:-1,mode:"stand",look:false});NP.reset()}
/* ---------- UI ---------- */
let ui=null,toastT=0;
function ensureUI(){const E=EV();if(ui&&ui.box.isConnected)return true;const ov=E&&E.ov;if(!ov)return false;ui={};const base="position:absolute;font:12px ui-monospace,Menlo,monospace;color:#ffe9a8;text-shadow:1px 1px 0 #000;pointer-events:auto;";
 const box=document.createElement("div");box.style.cssText=base+"left:50%;bottom:74px;transform:translateX(-50%);z-index:6;display:none;padding:6px 10px;background:rgba(26,15,34,.92);border:2px solid #5aa84a;border-radius:4px;text-align:center;max-width:92vw";
 box.innerHTML="<div id='q3t'></div><div id='q3b' style='margin-top:4px;height:6px;background:#000'><i id='q3p' style='display:block;height:100%;width:0;background:#7dff8a'></i></div>";
 const btn=document.createElement("button");btn.textContent="\uD83D\uDC3E KIRIM PET";btn.style.cssText="margin-top:6px;padding:6px 12px;font:700 12px ui-monospace,monospace;background:#3d7a35;color:#fff;border:2px solid #a8e08a;border-radius:4px;cursor:pointer;display:none";
 box.appendChild(btn);btn.addEventListener("click",()=>send());for(const ev of["pointerdown","pointerup","touchstart"])box.addEventListener(ev,e=>e.stopPropagation());
 const toast=document.createElement("div");toast.style.cssText=base+"left:50%;top:112px;transform:translateX(-50%);z-index:6;display:none;max-width:min(460px,90vw);padding:6px 12px;background:rgba(26,15,34,.94);border:2px solid #5aa84a;text-align:center;pointer-events:none";
 ov.appendChild(box);ov.appendChild(toast);ui={box,btn,toast,t:box.querySelector("#q3t"),p:box.querySelector("#q3p")};return true}
const toast=(t,d)=>{if(!ensureUI())return;ui.toast.textContent=t;ui.toast.style.display="block";toastT=d||3.2};
const refreshLog=()=>{const l=document.getElementById("q-log"),q=Q1();if(l&&q&&l.style.display==="block")q.toggleLog(true)};
function hud(){if(!ensureUI())return;const on=Q.s==="active"||Q.s==="ready";ui.box.style.display=on&&!NV.inside?"block":"none";if(!on)return;
 const away=Q.away>0;ui.t.textContent=Q.s==="ready"?"\uD83C\uDF3F Herbal siap! Lapor ke Herbalis ("+total()+"/"+GOAL+", "+kinds()+" jenis)":
  "\uD83C\uDF3F Herbal "+total()+"/"+GOAL+" \u00b7 "+kinds()+"/"+KINDS+" jenis"+(away?" \u00b7 "+(petName()||"Pet")+" mencari... "+Math.ceil(Q.away)+"s":"");
 ui.p.style.width=(away?100*(1-Q.away/TRIP):Math.min(100,100*total()/GOAL))+"%";ui.btn.style.display=Q.s==="active"&&!away?"inline-block":"none"}
/* ---------- kartu panel quest ---------- */
function card(){if(Q.s==="locked")return"<div class='qc lk'><span class='st'>\uD83D\uDD12 Terkunci</span><h4>Quest 03 \u2013 ???</h4><div>Selesaikan Quest 01 untuk membuka quest herbal.</div></div>";
 const cls=Q.s==="done"?" dn":Q.s==="new"?"":" ac",st=Q.s==="done"?"\u2714 Selesai":Q.s==="new"?"\u2757 Baru":Q.s==="ready"?"\u2753 Siap lapor":"\u25B6 Berjalan";
 const goal=Q.s==="done"?"Herbal sudah diserahkan ke Herbalis.":Q.s==="ready"?"Lapor ke Herbalis (dekat Toko Peliharaan)":"Kirim pet mencari herbal: "+total()+"/"+GOAL+" (min. "+KINDS+" jenis). Tas: "+bagTxt();
 return"<div class='qc"+cls+"'><span class='st'>"+st+"</span><h4>"+TITLE+"</h4><span class='rk'>Mudah</span><span>Pemberi: Herbalis \u00b7 Depan Toko Peliharaan</span><div style='margin-top:6px'>Kirim pet untuk mencari tanaman herbal. Jenis tanaman yang ditemukan bisa acak.</div><div style='margin-top:6px'><b>Tujuan:</b> "+goal+"</div><div class='rw'>Imbalan: "+REWARD+" koin \u00b7 Gelar \""+BADGE+"\"</div></div>"}
/* ---------- aksi ---------- */
function send(force){if(Q.s!=="active"||Q.away>0)return false;if(!force&&!petName()){toast("Pasang pet dulu di Pet House, lalu kirim lagi.",3.4);return false}
 Q.away=TRIP;Q.pet=petName()||"Pet";save();toast("\uD83D\uDC3E "+Q.pet+" berangkat mencari herbal... (\u00b1"+TRIP+" dtk)",3);hud();refreshLog();return true}
function back(){const n=2+F(rd()*3),got={};for(let i=0;i<n;i++){const h=roll();Q.bag[h.id]=(Q.bag[h.id]||0)+1;got[h.id]=(got[h.id]||0)+1}Q.trips++;
 const txt=HERBS.filter(h=>got[h.id]).map(h=>h.i+" "+h.n+" \u00d7"+got[h.id]).join(", ");
 if(ready()){Q.s="ready";toast("\uD83D\uDC3E "+Q.pet+" pulang membawa "+txt+". Herbal cukup! Lapor ke Herbalis.",4.5)}else toast("\uD83D\uDC3E "+Q.pet+" pulang membawa "+txt,4);save();hud();refreshLog();return got}
function accept(){if(Q.s!=="new")return;Q.s="active";Q.bag={};Q.away=0;Q.trips=0;save();toast("\uD83D\uDCDC Quest diterima: Herbal Collector",2.8);hud();refreshLog()}
function complete(){if(Q.s!=="ready")return;Q.s="done";const w=WL();if(w)try{w.set(w.get()+REWARD)}catch(e){}save();toast("\u2714 QUEST SELESAI! "+TITLE+" \u00b7 +"+REWARD+" koin \u00b7 Gelar: "+BADGE,5);hud();refreshLog()}
function tick(dt){const q1=Q1();if(Q.s==="locked"&&q1&&q1.state&&q1.state.s==="done"){Q.s="new";save();toast("\uD83D\uDCDC Quest baru: Herbal Collector (temui Herbalis)",3.6);refreshLog()}
 if(Q.away>0&&(Q.s==="active")){Q.away-=dt;if(Q.away<=0){Q.away=0;back()}}
 if(Q.s==="active"&&Q.away<=0&&total()>=GOAL&&kinds()>=KINDS){Q.s="ready";save()}}
/* ---------- dialog Herbalis ---------- */
const PERS=DG.PERSONAS&&DG.PERSONAS.g_villager,ORIG=PERS?{talks:PERS.talks,t:PERS.t}:null,open0=DG.open;let pending=null;
function lines(){if(Q.s==="locked")return{k:"locked",l:["Aku sedang menyusun ramuan, tapi masih kekurangan bahan.","Bantu Peternak Ayam dulu. Setelah itu aku punya pekerjaan untukmu."]};
 if(Q.s==="new")return{k:"offer",l:["Aku Herbalis. Persediaan tanaman obatku menipis, sementara kakiku sudah tak sanggup mendaki hutan.","Pinjamkan pet-mu. Pet punya hidung tajam untuk mencari herbal. Tekan tombol \"Kirim Pet\" dan ia akan pergi sebentar.","Bawakan aku 8 herbal dengan minimal 3 jenis berbeda. Apa yang ia temukan acak, mungkin ada yang langka! Kuberi "+REWARD+" koin."]};
 if(Q.s==="active")return{k:"remind",l:["Sudah "+total()+" dari "+GOAL+" herbal, "+kinds()+" jenis. Tasmu: "+bagTxt()+".","Kirim pet-mu lagi lewat tombol hijau di bawah layar. Sabar, pencarian butuh waktu."]};
 if(Q.s==="ready")return{k:"ready",l:["Luar biasa! "+bagTxt()+".","Ini cukup untuk semua ramuanku. Terima kasih, "+BADGE+"! Ini "+REWARD+" koin untukmu."]};
 return{k:"done",l:["Ramuan buatanku laris berkat herbalmu. Salam untuk pet-mu yang pintar itu!"]}}
if(PERS)DG.open=function(n){if(n&&n.id===GID){const x=lines();pending={k:x.k,len:x.l.length};PERS.talks=[x.l];PERS.t="Herbalis";const r=open0.apply(this,arguments);if(!r){pending=null;PERS.talks=ORIG.talks;PERS.t=ORIG.t}return r}return open0.apply(this,arguments)};
setInterval(()=>{if(pending&&!DG.active){const p=pending;pending=null;if(PERS&&ORIG){PERS.talks=ORIG.talks;PERS.t=ORIG.t}if(DG.state&&DG.state.line>=p.len-1){if(p.k==="offer")accept();else if(p.k==="ready")complete()}}},100);
setInterval(()=>{const E=EV();if(!E||!E.running)return;const r=RD(),m=r&&r.state&&r.state.mode;if(m==="active"||m==="warning")return;try{tick(.1);hud();if(toastT>0){toastT-=.1;if(toastT<=0&&ui)ui.toast.style.display="none"}}catch(e){console.error("[Quest3]",e)}},100);
window.__townQuest3={get state(){return Q},get giver(){return GID},HERBS,card,send,accept,complete,tick,roll,force(){Q.s=Q.s==="locked"?"new":Q.s;save();return Q},reset(){Q={s:"locked",bag:{},away:0,pet:"",trips:0};save();return Q},
 validate(){const iss=[];let s=0;for(const h of HERBS)s+=h.w;if(!s)iss.push("bobot kosong");const seen={};for(let i=0;i<4000;i++)seen[roll().id]=1;if(Object.keys(seen).length<5)iss.push("acak kurang beragam");if(!NP.all.some(n=>n.id===GID))iss.push("NPC Herbalis tidak ada");if(!PERS)iss.push("persona dialog tidak ada");return{ok:!iss.length,issues:iss,kinds:Object.keys(seen).length}}};
})();
});

/* >>> blok #81 [town-quest4] */
HC.add(81,"town-quest4",function(){
/* ===== TOWN HUB — SIDE QUEST 04 "FRESH CATCH" =====
   PEMBERI : Pemilik Kedai (NPC meja bar di dalam Tavern). Terbuka setelah Quest 01 selesai. Bicara dengannya -> terima quest.
   TUJUAN  : kumpulkan 3 ikan segar untuk persediaan dapur Tavern, lalu serahkan ke pemilik kedai.
   GAMEPLAY: dekati tepi sungai di dekat para pemancing -> tombol "MANCING" muncul -> lempar kail -> tunggu ikan menyambar -> TAHAN tombol untuk menarik (sistem mancing tahan, modul town-fishing) -> ikan acak
             (Ikan Mas · Ikan Nila · Ikan Lele · Salmon Sungai (langka)). Setelah 3 ikan, kembali ke Tavern dan lapor.
   IMBALAN : 120 koin + gelar "Pemasok Dapur". Kartu quest muncul di panel quest (tombol quest log).
   Disimpan di localStorage "ht_town_quests_v4_q04" (gagal-aman). Ditangguhkan saat raid.
   API: window.__townQuest4 = { state, card(), cast(force), force(), reset(), tick(dt), validate() } */
(()=>{"use strict";
const NV=window.__townNav,NP=window.__townNpc,DG=window.__townDialogue,LF=window.__townLife;
if(!NV||!NP||!DG||window.__townQuest4){console.warn("[Quest4] prasyarat tidak lengkap");return}
const EV=()=>window.__townEnv,RD=()=>window.__townRaid,WL=()=>window.__wallet,Q1=()=>window.__townQuest;
const rd=Math.random,F=Math.floor,LSK="ht_town_quests_v4_q04",GID="m_inn",REWARD=120,BADGE="Pemasok Dapur",GOAL=3,CAST=5,CHANCE=.75,RANGE=46,TITLE="Quest 04 \u2013 Fresh Catch";
const FISHES=[{id:"carp",n:"Ikan Mas",w:40,i:"\uD83D\uDC1F"},{id:"tilapia",n:"Ikan Nila",w:30,i:"\uD83D\uDC20"},{id:"catfish",n:"Ikan Lele",w:22,i:"\uD83D\uDC21"},{id:"salmon",n:"Salmon Sungai",w:8,i:"\uD83C\uDF63"}];
let Q={s:"locked",bag:{},cast:0},FSA=false;   /* FSA: sesi mancing tahan sedang berjalan (tidak disimpan) */
try{const j=JSON.parse(localStorage.getItem(LSK)||"null");if(j)Q=Object.assign(Q,j)}catch(e){}
const save=()=>{try{localStorage.setItem(LSK,JSON.stringify(Q))}catch(e){}};
const total=()=>Object.values(Q.bag).reduce((a,v)=>a+v,0),ready=()=>total()>=GOAL;
const roll=()=>{let s=0;for(const h of FISHES)s+=h.w;let r=rd()*s;for(const h of FISHES){if((r-=h.w)<0)return h}return FISHES[0]};
const bagTxt=()=>FISHES.filter(h=>Q.bag[h.id]>0).map(h=>h.i+" "+h.n+" \u00d7"+Q.bag[h.id]).join(" \u00b7 ")||"belum ada";
/* titik tepi sungai: dekat para pemancing */
function spots(){const f=LF&&LF.fish&&LF.fish();return f?Object.values(f).map(h=>({x:h.x,y:h.y,wx:h.wx,wy:h.wy})):[]}
function nearWater(){const E=EV(),ST=E&&E.ST;if(!ST)return false;return spots().some(p=>Math.hypot(p.x-ST.x,p.y-ST.y)<RANGE||Math.hypot(p.wx-ST.x,p.wy-ST.y)<RANGE)}
/* ---------- UI ---------- */
let ui=null,toastT=0;
function ensureUI(){const E=EV();if(ui&&ui.box.isConnected)return true;const ov=E&&E.ov;if(!ov)return false;const base="position:absolute;font:12px ui-monospace,Menlo,monospace;color:#cfeaff;text-shadow:1px 1px 0 #000;pointer-events:auto;";
 const box=document.createElement("div");box.style.cssText=base+"left:50%;bottom:122px;transform:translateX(-50%);z-index:6;display:none;padding:6px 10px;background:rgba(14,24,40,.92);border:2px solid #4a8ad0;border-radius:4px;text-align:center;max-width:92vw";
 box.innerHTML="<div id='q4t'></div><div style='margin-top:4px;height:6px;background:#000'><i id='q4p' style='display:block;height:100%;width:0;background:#6ac8ff'></i></div>";
 const btn=document.createElement("button");btn.textContent="\uD83C\uDFA3 MANCING";btn.style.cssText="margin-top:6px;padding:6px 12px;font:700 12px ui-monospace,monospace;background:#2a6aa8;color:#fff;border:2px solid #8ad0ff;border-radius:4px;cursor:pointer;display:none";
 box.appendChild(btn);btn.addEventListener("click",()=>cast());for(const ev of["pointerdown","pointerup","touchstart"])box.addEventListener(ev,e=>e.stopPropagation());
 const toast=document.createElement("div");toast.style.cssText=base+"left:50%;top:112px;transform:translateX(-50%);z-index:6;display:none;max-width:min(460px,90vw);padding:6px 12px;background:rgba(14,24,40,.94);border:2px solid #4a8ad0;text-align:center;pointer-events:none";
 ov.appendChild(box);ov.appendChild(toast);ui={box,btn,toast,t:box.querySelector("#q4t"),p:box.querySelector("#q4p")};return true}
const toast=(t,d)=>{if(!ensureUI())return;ui.toast.textContent=t;ui.toast.style.display="block";toastT=d||3.2};
const refreshLog=()=>{const l=document.getElementById("q-log"),q=Q1();if(l&&q&&l.style.display==="block")q.toggleLog(true)};
function hud(){if(!ensureUI())return;const on=Q.s==="active"||Q.s==="ready";ui.box.style.display=on&&!NV.inside?"block":"none";if(!on)return;
 const fishing=Q.cast>0||FSA,nw=nearWater();
 ui.t.textContent=Q.s==="ready"?"\uD83D\uDC1F Ikan cukup! Antar ke pemilik Tavern ("+total()+"/"+GOAL+")":"\uD83C\uDFA3 Ikan "+total()+"/"+GOAL+(fishing?(FSA?" \u00b7 memancing: tunggu strike, lalu TAHAN tombol":" \u00b7 menunggu ikan... "+Math.ceil(Q.cast)+"s"):nw?" \u00b7 siap memancing":" \u00b7 dekati tepi sungai (para pemancing)");
 ui.p.style.width=(fishing&&!FSA?100*(1-Q.cast/CAST):Math.min(100,100*total()/GOAL))+"%";ui.btn.style.display=Q.s==="active"&&!fishing&&nw?"inline-block":"none"}
/* ---------- kartu panel quest ---------- */
function card(){if(Q.s==="locked")return"<div class='qc lk'><span class='st'>\uD83D\uDD12 Terkunci</span><h4>Quest 04 \u2013 ???</h4><div>Selesaikan Quest 01 untuk membuka quest dapur Tavern.</div></div>";
 const cls=Q.s==="done"?" dn":Q.s==="new"?"":" ac",st=Q.s==="done"?"\u2714 Selesai":Q.s==="new"?"\u2757 Baru":Q.s==="ready"?"\u2753 Siap lapor":"\u25B6 Berjalan";
 const goal=Q.s==="done"?"Ikan sudah diserahkan ke Tavern.":Q.s==="ready"?"Antar ikan ke pemilik Tavern (meja bar)":"Pancing ikan di tepi sungai: "+total()+"/"+GOAL+". Tas: "+bagTxt();
 return"<div class='qc"+cls+"'><span class='st'>"+st+"</span><h4>"+TITLE+"</h4><span class='rk'>Mudah</span><span>Pemberi: Pemilik Tavern \u00b7 Meja bar</span><div style='margin-top:6px'>NPC Tavern meminta 3 ikan untuk persediaan makanan.</div><div style='margin-top:6px'><b>Tujuan:</b> "+goal+"</div><div class='rw'>Imbalan: "+REWARD+" koin \u00b7 Gelar \""+BADGE+"\"</div></div>"}
/* ---------- aksi ---------- */
function cast(force){if(Q.s!=="active"||Q.cast>0)return false;if(!force&&!nearWater()){toast("Dekati tepi sungai di dekat para pemancing.",3);return false}
 const FS=window.__townFishing;
 if(FS&&FS.start&&!FSA){const ST=EV().ST,sp=spots().find(p=>Math.hypot(p.x-ST.x,p.y-ST.y)<RANGE||Math.hypot(p.wx-ST.x,p.wy-ST.y)<RANGE)||spots()[0],f=roll();
  if(sp){FSA=true;if(FS.start({spot:sp,fish:{id:f.id,n:f.n,i:f.i,r:f.id==="salmon"?2:f.id==="catfish"?1:0},onCatch:()=>{FSA=false;bite(true,f)},onFail:(w,m)=>{FSA=false;bite(false,null,m)}})){toast("\uD83C\uDFA3 Kail dilempar... tunggu ikan menyambar, lalu TAHAN tombol untuk menarik.",3.2);hud();return true}FSA=false}}
 Q.cast=CAST;save();toast("\uD83C\uDFA3 Kail dilempar... tunggu ikan menyambar",2.4);hud();return true}
function bite(ok0,f0,msg){const ok=ok0===undefined?rd()<CHANCE:ok0;Q.cast=0;
 if(ok){const f=f0||roll();Q.bag[f.id]=(Q.bag[f.id]||0)+1;if(ready()){Q.s="ready";toast("\uD83C\uDFA3 Dapat "+f.i+" "+f.n+"! Ikan cukup \u2014 antar ke pemilik Tavern.",4.5)}else toast("\uD83C\uDFA3 Dapat "+f.i+" "+f.n+"! ("+total()+"/"+GOAL+")",3.2)}
 else toast(msg||"\uD83C\uDFA3 Ikannya lepas... coba lagi!",2.6);save();hud();refreshLog();return ok}
function accept(){if(Q.s!=="new")return;Q.s="active";Q.bag={};Q.cast=0;save();toast("\uD83D\uDCDC Quest diterima: Fresh Catch",2.8);hud();refreshLog()}
function complete(){if(Q.s!=="ready")return;Q.s="done";const w=WL();if(w)try{w.set(w.get()+REWARD)}catch(e){}save();toast("\u2714 QUEST SELESAI! "+TITLE+" \u00b7 +"+REWARD+" koin \u00b7 Gelar: "+BADGE,5);hud();refreshLog()}
function tick(dt){const q1=Q1();if(Q.s==="locked"&&q1&&q1.state&&q1.state.s==="done"){Q.s="new";save();toast("\uD83D\uDCDC Quest baru: Fresh Catch (temui pemilik Tavern)",3.6);refreshLog()}
 if(Q.cast>0&&Q.s==="active"){Q.cast-=dt;if(Q.cast<=0)bite()}
 if(Q.s==="active"&&total()>=GOAL){Q.s="ready";save()}}
/* ---------- dialog pemilik Tavern ---------- */
const PERS=DG.PERSONAS&&DG.PERSONAS.merchant_inn,ORIG=PERS?{talks:PERS.talks,t:PERS.t}:null,open0=DG.open;let pending=null;
function lines(){if(Q.s==="locked")return null;
 if(Q.s==="new")return{k:"offer",l:["Dapurku hampir kosong! Tamu berdatangan, tapi persediaan ikan sudah habis.","Pergilah ke tepi sungai tempat para pemancing berkumpul. Tekan tombol \"Mancing\" yang muncul di bawah layar. Saat ikan menyambar, TAHAN tombolnya untuk menarik.","Bawakan aku 3 ikan segar. Kadang ikannya lepas, jadi bersabarlah. Kuberi "+REWARD+" koin."]};
 if(Q.s==="active")return{k:"remind",l:["Baru "+total()+" dari "+GOAL+" ikan. Tasmu: "+bagTxt()+".","Tepi sungai dekat para pemancing, tekan tombol Mancing. Aku tunggu!"]};
 if(Q.s==="ready")return{k:"ready",l:["Wah, segar sekali! "+bagTxt()+".","Malam ini sup ikan spesial! Ini "+REWARD+" koin untukmu, "+BADGE+"."]};
 return{k:"done",l:["Sup ikan buatanku ludes terjual. Terima kasih sudah membantu dapur ini!"]}}
if(PERS)DG.open=function(n){if(n&&n.id===GID){const x=lines();if(x){pending={k:x.k,len:x.l.length};PERS.talks=[x.l];PERS.t="Pemilik Tavern";const r=open0.apply(this,arguments);if(!r){pending=null;PERS.talks=ORIG.talks;PERS.t=ORIG.t}return r}}return open0.apply(this,arguments)};
setInterval(()=>{if(pending&&!DG.active){const p=pending;pending=null;if(PERS&&ORIG){PERS.talks=ORIG.talks;PERS.t=ORIG.t}if(DG.state&&DG.state.line>=p.len-1){if(p.k==="offer")accept();else if(p.k==="ready")complete()}}},100);
setInterval(()=>{const E=EV();if(!E||!E.running)return;const r=RD(),m=r&&r.state&&r.state.mode;if(m==="active"||m==="warning")return;try{tick(.1);hud();if(toastT>0){toastT-=.1;if(toastT<=0&&ui)ui.toast.style.display="none"}}catch(e){console.error("[Quest4]",e)}},100);
window.__townQuest4={get state(){return Q},get giver(){return GID},FISHES,card,cast,accept,complete,tick,roll,bite,nearWater,force(){Q.s=Q.s==="locked"?"new":Q.s;save();return Q},reset(){Q={s:"locked",bag:{},cast:0};save();return Q},
 validate(){const iss=[];const seen={};for(let i=0;i<3000;i++)seen[roll().id]=1;if(Object.keys(seen).length<4)iss.push("acak kurang beragam");if(!spots().length)iss.push("titik memancing tidak ada");if(!PERS)iss.push("persona merchant_inn tidak ada");return{ok:!iss.length,issues:iss,spots:spots().length}}};
})();
});

/* >>> blok #82 [town-quest5] */
HC.add(82,"town-quest5",function(){
/* ===== TOWN HUB — SIDE QUEST 05 "BLACKSMITH'S REQUEST" =====
   PEMBERI : Pandai Besi (NPC m_smith di dalam bengkel). Terbuka setelah Quest 01 selesai. Bicara dengannya -> terima quest.
   TUJUAN  : kumpulkan 5 Bijih Besi + 2 Kayu untuk membantu Pandai Besi menempa pedang, lalu serahkan ke Pandai Besi.
   GAMEPLAY: - Bijih Besi: 5 urat bijih berkilau di bebatuan dekat air terjun (timur laut). Dekati -> tombol "TAMBANG" -> tahan ±2,5 dtk -> +1 bijih.
             - Kayu: 2 tumpukan kayu bercahaya (dekat tungku / ladang timur). Dekati -> tombol "AMBIL KAYU" -> ±1,5 dtk -> +1 kayu.
             Titik yang sudah diambil kosong lalu muncul lagi setelah ±40 detik (tidak mungkin buntu). Titik yang masih tersedia ditandai panah kuning melayang.
   IMBALAN : 150 koin + gelar "Pembantu Pandai Besi". Kartu quest muncul di papan quest (Quest 05).
   Disimpan di localStorage "ht_town_quests_v5_q05" (gagal-aman). Ditangguhkan saat raid.
   API: window.__townQuest5 = { state, card(), nodes(), gather(force), accept(), complete(), force(), reset(), validate() } */
(()=>{"use strict";
const NV=window.__townNav,NP=window.__townNpc,DG=window.__townDialogue;
if(!NV||!NP||!DG||window.__townQuest5){console.warn("[Quest5] prasyarat tidak lengkap");return}
const EV=()=>window.__townEnv,RD=()=>window.__townRaid,WL=()=>window.__wallet,Q1=()=>window.__townQuest;
const rd=Math.random,F=Math.floor,R=Math.round,hyp=Math.hypot,TAU=Math.PI*2,LSK="ht_town_quests_v5_q05",GID="m_smith",REWARD=150,BADGE="Pembantu Pandai Besi",NORE=5,NWOOD=2,RANGE=46,RESPAWN=40,TIME={ore:2.5,wood:1.5},TITLE="Quest 05 \u2013 Blacksmith's Request";
let Q={s:"locked",ore:0,wood:0,g:0,gk:null};
try{const j=JSON.parse(localStorage.getItem(LSK)||"null");if(j)Q=Object.assign(Q,j)}catch(e){}
Q.g=0;Q.gk=null;
const save=()=>{try{localStorage.setItem(LSK,JSON.stringify({s:Q.s,ore:Q.ore,wood:Q.wood}))}catch(e){}};
const ready=()=>Q.ore>=NORE&&Q.wood>=NWOOD,bagTxt=()=>"\u26CF Bijih Besi "+Q.ore+"/"+NORE+" \u00b7 \uD83E\uDEB5 Kayu "+Q.wood+"/"+NWOOD;
/* ---------- titik sumber daya (diambil dari objek dunia) ---------- */
let NODES=null;
function nodes(){if(NODES)return NODES;const e=EV();if(!e||!e.objs)return[];
 const rl=e.objs.filter(o=>o.n==="rock_l"),rm=e.objs.filter(o=>o.n==="rock_m").sort((a,b)=>a.x-b.x),ore=rl.concat(rm).slice(0,NORE);
 const fg=e.objs.find(o=>o.n==="forge"),wp=e.objs.filter(o=>o.n==="woodpile").sort((a,b)=>(fg?hyp(a.x-fg.x,a.y-fg.y)-hyp(b.x-fg.x,b.y-fg.y):0)).slice(0,NWOOD);
 NODES=[];let i=0;for(const o of ore)NODES.push({id:"o"+i++,k:"ore",x:o.x,y:o.y,cd:0,ph:rd()*9,__ent:"k5n"});i=0;for(const o of wp)NODES.push({id:"w"+i++,k:"wood",x:o.x,y:o.y,cd:0,ph:rd()*9,__ent:"k5n"});
 for(const n of NODES)n.__ent="k5n";return NODES}
const need=k=>k==="ore"?Q.ore<NORE:Q.wood<NWOOD;
function nearest(){const E=EV(),S=E&&E.ST;if(!S)return null;let b=null,bd=1e9;for(const n of nodes()){if(n.cd>0)continue;const d=hyp(n.x-S.x,n.y-S.y);if(d<RANGE&&d<bd){bd=d;b=n}}return b}
/* ---------- UI ---------- */
let ui=null,toastT=0;
function ensureUI(){const E=EV();if(ui&&ui.box.isConnected)return true;const ov=E&&E.ov;if(!ov)return false;const base="position:absolute;font:12px ui-monospace,Menlo,monospace;color:#ffe9cf;text-shadow:1px 1px 0 #000;pointer-events:auto;";
 const box=document.createElement("div");box.style.cssText=base+"left:50%;bottom:122px;transform:translateX(-50%);z-index:6;display:none;padding:6px 10px;background:rgba(40,24,14,.92);border:2px solid #d08a4a;border-radius:4px;text-align:center;max-width:92vw";
 box.innerHTML="<div id='q5t'></div><div style='margin-top:4px;height:6px;background:#000'><i id='q5p' style='display:block;height:100%;width:0;background:#ffb25a'></i></div>";
 const btn=document.createElement("button");btn.style.cssText="margin-top:6px;padding:6px 12px;font:700 12px ui-monospace,monospace;background:#a8602a;color:#fff;border:2px solid #ffd09a;border-radius:4px;cursor:pointer;display:none";
 box.appendChild(btn);btn.addEventListener("click",()=>gather());for(const ev of["pointerdown","pointerup","touchstart"])box.addEventListener(ev,e=>e.stopPropagation());
 const toast=document.createElement("div");toast.style.cssText=base+"left:50%;top:112px;transform:translateX(-50%);z-index:6;display:none;max-width:min(460px,90vw);padding:6px 12px;background:rgba(40,24,14,.94);border:2px solid #d08a4a;text-align:center;pointer-events:none";
 ov.appendChild(box);ov.appendChild(toast);ui={box,btn,toast,t:box.querySelector("#q5t"),p:box.querySelector("#q5p")};return true}
const toast=(t,d)=>{if(!ensureUI())return;ui.toast.textContent=t;ui.toast.style.display="block";toastT=d||3.2};
const refreshLog=()=>{const l=document.getElementById("q-log"),q=Q1();if(l&&q&&l.style.display==="block")q.toggleLog(true)};
function hud(){if(!ensureUI())return;const on=Q.s==="active"||Q.s==="ready";ui.box.style.display=on&&!NV.inside?"block":"none";if(!on)return;
 const nn=Q.g>0?null:nearest();
 ui.t.textContent=Q.s==="ready"?"\uD83D\uDDE1 Bahan cukup! Antar ke Pandai Besi ("+bagTxt()+")":bagTxt()+(Q.g>0?" \u00b7 "+(Q.gk==="ore"?"menambang":"mengambil")+"... "+Math.ceil(Q.g)+"s":nn?" \u00b7 siap diambil":" \u00b7 cari titik berkilau (\u25BC kuning)");
 const tot=NORE+NWOOD;ui.p.style.width=(Q.g>0?100*(1-Q.g/TIME[Q.gk]):Math.min(100,100*(Math.min(Q.ore,NORE)+Math.min(Q.wood,NWOOD))/tot))+"%";
 const show=Q.s==="active"&&Q.g<=0&&nn;ui.btn.style.display=show?"inline-block":"none";if(show)ui.btn.textContent=nn.k==="ore"?"\u26CF TAMBANG BIJIH":"\uD83E\uDEB5 AMBIL KAYU"}
/* ---------- kartu panel quest ---------- */
function card(){if(Q.s==="locked")return"<div class='qc lk'><span class='st'>\uD83D\uDD12 Terkunci</span><h4>Quest 05 \u2013 ???</h4><div>Selesaikan Quest 01 untuk membuka permintaan Pandai Besi.</div></div>";
 const cls=Q.s==="done"?" dn":Q.s==="new"?"":" ac",st=Q.s==="done"?"\u2714 Selesai":Q.s==="new"?"\u2757 Baru":Q.s==="ready"?"\u2753 Siap lapor":"\u25B6 Berjalan";
 const goal=Q.s==="done"?"Pedang sudah selesai ditempa.":Q.s==="ready"?"Antar bahan ke Pandai Besi (bengkel)":"Kumpulkan: "+bagTxt()+". Bijih di bebatuan dekat air terjun, kayu di tumpukan kayu.";
 return"<div class='qc"+cls+"'><span class='st'>"+st+"</span><h4>"+TITLE+"</h4><span class='rk'>Mudah</span><span>Pemberi: Pandai Besi \u00b7 Bengkel</span><div style='margin-top:6px'>Pandai Besi butuh 5 bijih besi dan 2 kayu untuk menempa sebilah pedang.</div><div style='margin-top:6px'><b>Tujuan:</b> "+goal+"</div><div class='rw'>Imbalan: "+REWARD+" koin \u00b7 Gelar \""+BADGE+"\"</div></div>"}
/* ---------- aksi ---------- */
function gather(force){if(Q.s!=="active"||Q.g>0)return false;const n=force&&typeof force==="object"?force:nearest();if(!n||n.cd>0){toast("Dekati titik berkilau (panah kuning) untuk mengambil bahan.",3);return false}
 if(!need(n.k)){toast(n.k==="ore"?"Bijih besi sudah cukup.":"Kayu sudah cukup.",2.4);return false}
 Q.g=TIME[n.k];Q.gk=n.k;Q.gn=n;toast(n.k==="ore"?"\u26CF Menambang bijih besi...":"\uD83E\uDEB5 Mengambil kayu...",1.6);hud();return true}
function finish(){const n=Q.gn,k=Q.gk;Q.g=0;Q.gk=null;Q.gn=null;if(!n)return;n.cd=RESPAWN;
 if(k==="ore"){Q.ore=Math.min(NORE,Q.ore+1)}else{Q.wood=Math.min(NWOOD,Q.wood+1)}
 if(ready()){Q.s="ready";toast("\uD83D\uDDE1 Bahan cukup! Antar ke Pandai Besi.",4.5)}else toast((k==="ore"?"\u26CF Dapat Bijih Besi! ":"\uD83E\uDEB5 Dapat Kayu! ")+bagTxt(),3);save();hud();refreshLog()}
function accept(){if(Q.s!=="new")return;Q.s="active";Q.ore=0;Q.wood=0;Q.g=0;save();toast("\uD83D\uDCDC Quest diterima: Blacksmith's Request",2.8);hud();refreshLog()}
function complete(){if(Q.s!=="ready")return;Q.s="done";const w=WL();if(w)try{w.set(w.get()+REWARD)}catch(e){}save();toast("\u2714 QUEST SELESAI! "+TITLE+" \u00b7 +"+REWARD+" koin \u00b7 Gelar: "+BADGE,5);hud();refreshLog()}
function tick(dt){const q1=Q1();if(Q.s==="locked"&&q1&&q1.state&&q1.state.s==="done"){Q.s="new";save();toast("\uD83D\uDCDC Quest baru: Blacksmith's Request (temui Pandai Besi)",3.6);refreshLog()}
 for(const n of NODES||[])if(n.cd>0)n.cd=Math.max(0,n.cd-dt);
 if(Q.g>0){if(Q.s!=="active"||!Q.gn||hyp(Q.gn.x-EV().ST.x,Q.gn.y-EV().ST.y)>RANGE+14){Q.g=0;Q.gk=null;Q.gn=null;toast("Pengambilan dibatalkan (terlalu jauh).",2)}else{Q.g-=dt;if(Q.g<=0)finish()}}
 if(Q.s==="active"&&ready()){Q.s="ready";save()}}
/* ---------- dialog Pandai Besi ---------- */
const PERS=DG.PERSONAS&&DG.PERSONAS.merchant_smith,ORIG=PERS?{talks:PERS.talks,t:PERS.t}:null,open0=DG.open;let pending=null;
function lines(){if(Q.s==="locked")return null;
 if(Q.s==="new")return{k:"offer",l:["Aku sedang menempa pedang pesanan seorang petualang, tapi persediaan besi dan kayu gagangku habis.","Bawakan aku 5 bijih besi dari bebatuan berkilau dekat air terjun di timur laut.","Lalu 2 kayu dari tumpukan kayu, ada di dekat tungku dan di ladang timur. Tekan tombol yang muncul di bawah layar. Upahnya "+REWARD+" koin!"]};
 if(Q.s==="active")return{k:"remind",l:["Baru terkumpul: "+bagTxt()+".","Bijih ada di bebatuan dekat air terjun, kayu di tumpukan kayu. Carilah panah kuning yang melayang!"]};
 if(Q.s==="ready")return{k:"ready",l:["Bijih besi bagus dan kayunya kering! Sempurna.","Lihat, palu dan landasan bekerja... pedangnya jadi! Ini "+REWARD+" koin untukmu, "+BADGE+"."]};
 return{k:"done",l:["Pedang buatanmu itu laku keras. Terima kasih sudah membantu bengkel ini!"]}}
if(PERS)DG.open=function(n){if(n&&n.id===GID){const x=lines();if(x){pending={k:x.k,len:x.l.length};PERS.talks=[x.l];PERS.t="Pandai Besi";const r=open0.apply(this,arguments);if(!r){pending=null;PERS.talks=ORIG.talks;PERS.t=ORIG.t}return r}}return open0.apply(this,arguments)};
setInterval(()=>{if(pending&&!DG.active){const p=pending;pending=null;if(PERS&&ORIG){PERS.talks=ORIG.talks;PERS.t=ORIG.t}if(DG.state&&DG.state.line>=p.len-1){if(p.k==="offer")accept();else if(p.k==="ready")complete()}}},100);
setInterval(()=>{const E=EV();if(!E||!E.running)return;const r=RD(),m=r&&r.state&&r.state.mode;if(m==="active"||m==="warning")return;try{nodes();tick(.1);hud();if(toastT>0){toastT-=.1;if(toastT<=0&&ui)ui.toast.style.display="none"}}catch(e){console.error("[Quest5]",e)}},100);
/* ---------- gambar titik sumber daya ---------- */
const px=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
function nodeDraw(c,n,t,ox,oy){if(Q.s!=="active"&&Q.s!=="ready")return;const x=R(n.x-ox),y=R(n.y-oy),avail=n.cd<=0&&need(n.k),tw=Math.sin(t*5+n.ph);
 if(n.k==="ore"){const a=avail?1:.25;c.globalAlpha=a;px(c,x-9,y-12,3,3,"#6aa8d8");px(c,x-8,y-13,1,1,"#e8f4ff");px(c,x+2,y-16,3,3,"#8ac8f0");px(c,x+3,y-17,1,1,"#fff");px(c,x-2,y-8,4,3,"#5a98c8");px(c,x+8,y-9,2,2,"#9fd6ff");
  if(avail&&tw>.2){px(c,x-9,y-15,1,1,"#fff");px(c,x+5,y-19,1,1,"#fff");px(c,x+1,y-11,1,1,"#e8f4ff")}c.globalAlpha=1}
 else{const a=avail?1:.25;c.globalAlpha=a;px(c,x-8,y-4,16,3,"#7a4a22");px(c,x-8,y-4,16,1,"#a8703a");px(c,x-6,y-7,12,3,"#8a5a2c");px(c,x-6,y-7,12,1,"#b88048");px(c,x-8,y-4,2,3,"#d9a870");px(c,x+6,y-4,2,3,"#d9a870");
  if(avail&&tw>.3){px(c,x-4,y-9,1,1,"#fff");px(c,x+3,y-6,1,1,"#ffe9b0")}c.globalAlpha=1}
 if(avail&&Q.s==="active"){const b=R(Math.sin(t*4+n.ph)*2),ay=y-(n.k==="ore"?30:18)+b;px(c,x-3,ay,6,2,"#ffd24a");px(c,x-2,ay+2,4,2,"#ffd24a");px(c,x-1,ay+4,2,2,"#ffd24a");px(c,x-3,ay-1,6,1,"#a8801a")}}
const ovV=NP.visible;NP.visible=function(ox,oy,vw,vh){const L=ovV.apply(this,arguments);if(!L||(Q.s!=="active"&&Q.s!=="ready"))return L;let add=0;
 for(const n of nodes()){if(n.x+40<ox||n.x-40>ox+vw||n.y+40<oy||n.y-70>oy+vh)continue;L.push({__ent:"k5n",x:n.x,y:n.y+2,node:n});add++}if(add)L.sort((a,b)=>a.y-b.y);return L};
const ovD=NP.draw;NP.draw=function(c,n,t,ox,oy){if(n&&n.__ent==="k5n"&&n.node){nodeDraw(c,n.node,t,ox,oy);return}return ovD.apply(this,arguments)};
window.__townQuest5={get state(){return Q},get giver(){return GID},card,nodes,gather,accept,complete,tick,force(){Q.s=Q.s==="locked"?"new":Q.s;save();return Q},reset(){Q={s:"locked",ore:0,wood:0,g:0,gk:null};NODES=null;save();return Q},
 validate(){const iss=[],N=nodes();if(!PERS)iss.push("persona merchant_smith tidak ada");const o=N.filter(n=>n.k==="ore").length,w=N.filter(n=>n.k==="wood").length;if(o<NORE)iss.push("titik bijih < "+NORE+" ("+o+")");if(w<NWOOD)iss.push("titik kayu < "+NWOOD+" ("+w+")");return{ok:!iss.length,issues:iss,ore:o,wood:w}}};
})();
});

/* >>> blok #83 [town-quest6] */
HC.add(83,"town-quest6",function(){
/* ===== TOWN HUB — SIDE QUEST 06 "FOREST SUPPLIES" =====
   DESKRIPSI: Kumpulkan buah beri, jamur, atau bunga untuk kebutuhan kota.
   PEMBERI : Pemilik Toko Umum (NPC m_shop, kasir di dalam toko). Terbuka setelah Quest 01 selesai. Bicara dengannya -> terima quest.
   TUJUAN  : petik 8 bahan hutan, BOLEH CAMPUR (buah beri · jamur · bunga), lalu serahkan ke Pemilik Toko.
   GAMEPLAY: titik petik tersebar di hutan & padang bunga: semak beri (di antara pohon), jamur (di kaki pohon), bunga liar (dari dekal bunga dunia).
             Dekati -> tombol "PETIK" -> tahan ±1,2-1,8 dtk. Titik yang sudah dipetik kosong lalu tumbuh lagi setelah ±45 dtk (tidak mungkin buntu).
             Titik yang masih tersedia ditandai panah kuning melayang. Posisi titik deterministik (sama tiap sesi).
   IMBALAN : 140 koin + gelar "Pemungut Hutan". Kartu muncul di papan quest (Quest 06).
   Disimpan di localStorage "ht_town_quests_v6_q06" (gagal-aman). Ditangguhkan saat raid.
   API: window.__townQuest6 = { state, card(), nodes(), gather(force), accept(), complete(), force(), reset(), validate() } */
(()=>{"use strict";
const NV=window.__townNav,NP=window.__townNpc,DG=window.__townDialogue;
if(!NV||!NP||!DG||window.__townQuest6){console.warn("[Quest6] prasyarat tidak lengkap");return}
const EV=()=>window.__townEnv,RD=()=>window.__townRaid,WL=()=>window.__wallet,Q1=()=>window.__townQuest;
const F=Math.floor,R=Math.round,hyp=Math.hypot,LSK="ht_town_quests_v6_q06",GID="m_shop",REWARD=140,BADGE="Pemungut Hutan",GOAL=8,RANGE=44,RESPAWN=45,TITLE="Quest 06 \u2013 Forest Supplies";
const KIND={berry:{n:"Buah Beri",i:"\uD83E\uDED0",t:1.5,q:5,verb:"memetik beri",btn:"\uD83E\uDED0 PETIK BERI"},mush:{n:"Jamur",i:"\uD83C\uDF44",t:1.8,q:5,verb:"mengambil jamur",btn:"\uD83C\uDF44 AMBIL JAMUR"},flower:{n:"Bunga",i:"\uD83C\uDF38",t:1.2,q:5,verb:"memetik bunga",btn:"\uD83C\uDF38 PETIK BUNGA"}};
let Q={s:"locked",bag:{berry:0,mush:0,flower:0},g:0,gk:null,gn:null};
try{const j=JSON.parse(localStorage.getItem(LSK)||"null");if(j){Q.s=j.s||Q.s;Object.assign(Q.bag,j.bag||{})}}catch(e){}
const save=()=>{try{localStorage.setItem(LSK,JSON.stringify({s:Q.s,bag:Q.bag}))}catch(e){}};
const total=()=>Q.bag.berry+Q.bag.mush+Q.bag.flower,ready=()=>total()>=GOAL;
const bagTxt=()=>"\uD83E\uDED0 "+Q.bag.berry+" \u00b7 \uD83C\uDF44 "+Q.bag.mush+" \u00b7 \uD83C\uDF38 "+Q.bag.flower+"  ("+Math.min(total(),GOAL)+"/"+GOAL+")";
/* ---------- titik petik (deterministik) ---------- */
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let NODES=null;
function nodes(){if(NODES)return NODES;const e=EV();if(!e||!e.objs||!e.freeAt)return[];
 const rd=rng(606),trees=e.objs.filter(o=>o.n==="tree_oak"||o.n==="tree_pine").sort((a,b)=>a.x-b.x||a.y-b.y);
 const dens=t=>{let n=0;for(const o of trees)if(o!==t&&Math.abs(o.x-t.x)<90&&Math.abs(o.y-t.y)<90&&hyp(o.x-t.x,o.y-t.y)<90)n++;return n};
 const ranked=trees.map(t=>({t,d:dens(t)})).sort((a,b)=>b.d-a.d||a.t.x-b.t.x).map(k=>k.t);
 const out=[],cnt={berry:0,mush:0,flower:0},ok=(x,y,gap)=>e.freeAt(x,y)&&e.freeAt(x,y-6)&&!out.some(n=>hyp(n.x-x,n.y-y)<gap);
 const add=(k,x,y)=>{out.push({id:k[0]+out.length,k,x,y,cd:0,ph:rd()*9,__ent:"k6n"});cnt[k]++};
 /* beri & jamur: di antara/pada kaki pohon terpadat (hutan) */
 const order=["berry","mush"];let oi=0;
 for(const t of ranked){if(cnt.berry>=KIND.berry.q&&cnt.mush>=KIND.mush.q)break;
  const k=order[oi%2];if(cnt[k]>=KIND[k].q){oi++;continue}
  for(let a=0;a<8;a++){const ang=rd()*6.2832,r=14+rd()*14,x=R(t.x+Math.cos(ang)*r),y=R(t.y+Math.sin(ang)*r*.7+4);if(ok(x,y,34)){add(k,x,y);oi++;break}}}
 /* bunga: dekal bunga dunia yang dekat hutan; cadangan: sisa tempat di dekat pohon */
 const fl=window.__natureFlowers||[],cand=[];for(let i=0;i+1<fl.length;i+=2){const x=fl[i],y=fl[i+1];let n=0;for(const t of trees)if(Math.abs(t.x-x)<150&&Math.abs(t.y-y)<150&&hyp(t.x-x,t.y-y)<150)n++;cand.push({x,y,n})}
 cand.sort((a,b)=>b.n-a.n||a.x-b.x);
 for(const c of cand){if(cnt.flower>=KIND.flower.q)break;if(ok(c.x,c.y,60))add("flower",R(c.x),R(c.y))}
 for(const t of ranked){if(cnt.flower>=KIND.flower.q)break;for(let a=0;a<8;a++){const ang=rd()*6.2832,r=18+rd()*16,x=R(t.x+Math.cos(ang)*r),y=R(t.y+Math.sin(ang)*r*.7+4);if(ok(x,y,34)){add("flower",x,y);break}}}
 NODES=out;return NODES}
const need=()=>total()<GOAL;
function nearest(){const E=EV(),S=E&&E.ST;if(!S)return null;let b=null,bd=1e9;for(const n of nodes()){if(n.cd>0)continue;const d=hyp(n.x-S.x,n.y-S.y);if(d<RANGE&&d<bd){bd=d;b=n}}return b}
/* ---------- UI ---------- */
let ui=null,toastT=0;
function ensureUI(){const E=EV();if(ui&&ui.box.isConnected)return true;const ov=E&&E.ov;if(!ov)return false;const base="position:absolute;font:12px ui-monospace,Menlo,monospace;color:#f1ffe3;text-shadow:1px 1px 0 #000;pointer-events:auto;";
 const box=document.createElement("div");box.style.cssText=base+"left:50%;bottom:122px;transform:translateX(-50%);z-index:6;display:none;padding:6px 10px;background:rgba(18,38,20,.92);border:2px solid #6fbf5a;border-radius:4px;text-align:center;max-width:92vw";
 box.innerHTML="<div id='q6t'></div><div style='margin-top:4px;height:6px;background:#000'><i id='q6p' style='display:block;height:100%;width:0;background:#8fe36a'></i></div>";
 const btn=document.createElement("button");btn.style.cssText="margin-top:6px;padding:6px 12px;font:700 12px ui-monospace,monospace;background:#3f8a32;color:#fff;border:2px solid #b8f59a;border-radius:4px;cursor:pointer;display:none";
 box.appendChild(btn);btn.addEventListener("click",()=>gather());for(const ev of["pointerdown","pointerup","touchstart"])box.addEventListener(ev,e=>e.stopPropagation());
 const toast=document.createElement("div");toast.style.cssText=base+"left:50%;top:112px;transform:translateX(-50%);z-index:6;display:none;max-width:min(460px,90vw);padding:6px 12px;background:rgba(18,38,20,.94);border:2px solid #6fbf5a;text-align:center;pointer-events:none";
 ov.appendChild(box);ov.appendChild(toast);ui={box,btn,toast,t:box.querySelector("#q6t"),p:box.querySelector("#q6p")};return true}
const toast=(t,d)=>{if(!ensureUI())return;ui.toast.textContent=t;ui.toast.style.display="block";toastT=d||3.2};
const refreshLog=()=>{const l=document.getElementById("q-log"),q=Q1();if(l&&q&&l.style.display==="block")q.toggleLog(true)};
const othersActive=()=>[window.__townQuest4,window.__townQuest5,window.__townQuest3].filter(q=>q&&q.state&&(q.state.s==="active"||q.state.s==="ready")).length;
function hud(){if(!ensureUI())return;const on=Q.s==="active"||Q.s==="ready";ui.box.style.display=on&&!NV.inside?"block":"none";if(!on)return;ui.box.style.bottom=(122+othersActive()*64)+"px";
 const nn=Q.g>0?null:nearest();
 ui.t.textContent=Q.s==="ready"?"\uD83E\uDDFA Bahan cukup! Antar ke Pemilik Toko Umum ("+bagTxt()+")":bagTxt()+(Q.g>0?" \u00b7 "+KIND[Q.gk].verb+"... "+Math.ceil(Q.g)+"s":nn?" \u00b7 siap dipetik":" \u00b7 cari titik petik di hutan (\u25BC kuning)");
 ui.p.style.width=(Q.g>0?100*(1-Q.g/KIND[Q.gk].t):Math.min(100,100*total()/GOAL))+"%";
 const show=Q.s==="active"&&Q.g<=0&&nn;ui.btn.style.display=show?"inline-block":"none";if(show)ui.btn.textContent=KIND[nn.k].btn}
/* ---------- kartu panel quest ---------- */
function card(){if(Q.s==="locked")return"<div class='qc lk'><span class='st'>\uD83D\uDD12 Terkunci</span><h4>Quest 06 \u2013 ???</h4><div>Selesaikan Quest 01 untuk membuka permintaan Pemilik Toko Umum.</div></div>";
 const cls=Q.s==="done"?" dn":Q.s==="new"?"":" ac",st=Q.s==="done"?"\u2714 Selesai":Q.s==="new"?"\u2757 Baru":Q.s==="ready"?"\u2753 Siap lapor":"\u25B6 Berjalan";
 const goal=Q.s==="done"?"Persediaan kota sudah terisi.":Q.s==="ready"?"Antar bahan ke Pemilik Toko Umum (toko)":"Petik "+GOAL+" bahan, boleh campur: "+bagTxt()+". Beri di semak, jamur di kaki pohon, bunga di padang.";
 return"<div class='qc"+cls+"'><span class='st'>"+st+"</span><h4>"+TITLE+"</h4><span class='rk'>Mudah</span><span>Pemberi: Pemilik Toko Umum \u00b7 Toko</span><div style='margin-top:6px'>Kumpulkan buah beri, jamur, atau bunga untuk kebutuhan kota.</div><div style='margin-top:6px'><b>Tujuan:</b> "+goal+"</div><div class='rw'>Imbalan: "+REWARD+" koin \u00b7 Gelar \""+BADGE+"\"</div></div>"}
/* ---------- aksi ---------- */
function gather(force){if(Q.s!=="active"||Q.g>0)return false;const n=force&&typeof force==="object"?force:nearest();if(!n||n.cd>0){toast("Dekati titik petik (panah kuning) untuk mengambil bahan.",3);return false}
 if(!need()){toast("Bahan sudah cukup, antar ke Pemilik Toko.",2.4);return false}
 Q.g=KIND[n.k].t;Q.gk=n.k;Q.gn=n;toast(KIND[n.k].i+" "+KIND[n.k].verb[0].toUpperCase()+KIND[n.k].verb.slice(1)+"...",1.6);hud();return true}
function finish(){const n=Q.gn,k=Q.gk;Q.g=0;Q.gk=null;Q.gn=null;if(!n)return;n.cd=RESPAWN;Q.bag[k]++;
 if(ready()){Q.s="ready";toast("\uD83E\uDDFA Bahan cukup! Antar ke Pemilik Toko Umum.",4.5)}else toast(KIND[k].i+" Dapat "+KIND[k].n+"! "+bagTxt(),3);save();hud();refreshLog()}
function accept(){if(Q.s!=="new")return;Q.s="active";Q.bag={berry:0,mush:0,flower:0};Q.g=0;save();toast("\uD83D\uDCDC Quest diterima: Forest Supplies",2.8);hud();refreshLog()}
function complete(){if(Q.s!=="ready")return;Q.s="done";const w=WL();if(w)try{w.set(w.get()+REWARD)}catch(e){}save();toast("\u2714 QUEST SELESAI! "+TITLE+" \u00b7 +"+REWARD+" koin \u00b7 Gelar: "+BADGE,5);hud();refreshLog()}
function tick(dt){const q1=Q1();if(Q.s==="locked"&&q1&&q1.state&&q1.state.s==="done"){Q.s="new";save();toast("\uD83D\uDCDC Quest baru: Forest Supplies (temui Pemilik Toko Umum)",3.6);refreshLog()}
 for(const n of NODES||[])if(n.cd>0)n.cd=Math.max(0,n.cd-dt);
 if(Q.g>0){if(Q.s!=="active"||!Q.gn||hyp(Q.gn.x-EV().ST.x,Q.gn.y-EV().ST.y)>RANGE+14){Q.g=0;Q.gk=null;Q.gn=null;toast("Pengambilan dibatalkan (terlalu jauh).",2)}else{Q.g-=dt;if(Q.g<=0)finish()}}
 if(Q.s==="active"&&ready()){Q.s="ready";save()}}
/* ---------- dialog Pemilik Toko Umum ---------- */
const PERS=DG.PERSONAS&&DG.PERSONAS.merchant_shop,ORIG=PERS?{talks:PERS.talks,t:PERS.t}:null,open0=DG.open;let pending=null;
function lines(){if(Q.s==="new")return{k:"offer",l:["Stok toko dan dapur kota mulai menipis. Kita butuh buah beri untuk selai, jamur untuk sup, dan bunga untuk ramuan serta hiasan balai.","Petiklah "+GOAL+" bahan di hutan, boleh dicampur sesukamu: beri dari semak, jamur di kaki pohon, bunga di padang. Tekan tombol PETIK di bawah layar.","Upahnya "+REWARD+" koin. Titik yang sudah dipetik akan tumbuh lagi, jadi tenang saja!"]};
 if(Q.s==="active")return{k:"remind",l:["Baru terkumpul: "+bagTxt()+".","Cari panah kuning melayang di hutan. Beri, jamur, atau bunga, semuanya dihitung."]};
 if(Q.s==="ready")return{k:"ready",l:["Wah, segar semua! Selainya pasti manis dan supnya harum.","Ini upahmu, "+REWARD+" koin. Terima kasih, "+BADGE+"!"]};
 return null}
if(PERS)DG.open=function(n){if(n&&n.id===GID){const x=lines();if(x){pending={k:x.k,len:x.l.length};PERS.talks=[x.l];PERS.t="Pemilik Toko Umum";const r=open0.apply(this,arguments);if(!r){pending=null;PERS.talks=ORIG.talks;PERS.t=ORIG.t}return r}}return open0.apply(this,arguments)};
setInterval(()=>{if(pending&&!DG.active){const p=pending;pending=null;if(PERS&&ORIG){PERS.talks=ORIG.talks;PERS.t=ORIG.t}if(DG.state&&DG.state.line>=p.len-1){if(p.k==="offer")accept();else if(p.k==="ready")complete()}}},100);
setInterval(()=>{const E=EV();if(!E||!E.running)return;const r=RD(),m=r&&r.state&&r.state.mode;if(m==="active"||m==="warning")return;try{nodes();tick(.1);hud();if(toastT>0){toastT-=.1;if(toastT<=0&&ui)ui.toast.style.display="none"}}catch(e){console.error("[Quest6]",e)}},100);
/* ---------- gambar titik petik ---------- */
const px=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
function nodeDraw(c,n,t,ox,oy){if(Q.s!=="active"&&Q.s!=="ready")return;const x=R(n.x-ox),y=R(n.y-oy),av=n.cd<=0&&need(),tw=Math.sin(t*5+n.ph),sw=R(Math.sin(t*1.6+n.ph));
 if(n.k==="berry"){px(c,x-7,y-3,14,3,"rgba(0,0,0,.22)");px(c,x-6,y-9,12,7,"#3f8a32");px(c,x-5,y-11,10,3,"#4fa63e");px(c,x-6,y-9,12,1,"#6fc455");
  if(av){px(c,x-4,y-8,2,2,"#d43a4a");px(c,x+1,y-9,2,2,"#d43a4a");px(c,x+3,y-6,2,2,"#8a3ad4");px(c,x-2,y-5,2,2,"#8a3ad4");px(c,x-5,y-5,2,2,"#e85a6a");if(tw>.3)px(c,x-4,y-8,1,1,"#fff")}}
 else if(n.k==="mush"){px(c,x-6,y-2,12,2,"rgba(0,0,0,.2)");
  if(av){px(c,x-4,y-4,2,3,"#f0e6cc");px(c,x-6,y-7,6,3,"#d4453b");px(c,x-5,y-8,4,1,"#e86a5a");px(c,x-5,y-6,1,1,"#fff");px(c,x-2,y-6,1,1,"#fff");
   px(c,x+2,y-3,2,2,"#f0e6cc");px(c,x+1,y-5,4,2,"#e8a03a");px(c,x+2,y-5,1,1,"#fff")}else px(c,x-1,y-2,3,2,"#8a7a5a")}
 else{px(c,x-5,y-3,10,2,"rgba(0,0,0,.2)");px(c,x-4+sw,y-8,1,6,"#4fa63e");px(c,x+sw,y-10,1,8,"#4fa63e");px(c,x+4+sw,y-7,1,5,"#4fa63e");
  if(av){px(c,x-5+sw,y-11,3,3,"#ff8fc0");px(c,x-4+sw,y-10,1,1,"#ffe14a");px(c,x-1+sw,y-13,3,3,"#fff");px(c,x+sw,y-12,1,1,"#ffe14a");px(c,x+3+sw,y-10,3,3,"#b99cff");px(c,x+4+sw,y-9,1,1,"#ffe14a")}}
 if(av&&Q.s==="active"){const b=R(Math.sin(t*4+n.ph)*2),ay=y-24+b;px(c,x-3,ay,6,2,"#ffd24a");px(c,x-2,ay+2,4,2,"#ffd24a");px(c,x-1,ay+4,2,2,"#ffd24a");px(c,x-3,ay-1,6,1,"#a8801a")}}
const ovV=NP.visible;NP.visible=function(ox,oy,vw,vh){const L=ovV.apply(this,arguments);if(!L||(Q.s!=="active"&&Q.s!=="ready"))return L;let add=0;
 for(const n of nodes()){if(n.x+40<ox||n.x-40>ox+vw||n.y+40<oy||n.y-70>oy+vh)continue;L.push({__ent:"k6n",x:n.x,y:n.y+2,node:n});add++}if(add)L.sort((a,b)=>a.y-b.y);return L};
const ovD=NP.draw;NP.draw=function(c,n,t,ox,oy){if(n&&n.__ent==="k6n"&&n.node){nodeDraw(c,n.node,t,ox,oy);return}return ovD.apply(this,arguments)};
window.__townQuest6={get state(){return Q},get giver(){return GID},card,nodes,gather,accept,complete,tick,force(){Q.s=Q.s==="locked"?"new":Q.s;save();return Q},reset(){Q={s:"locked",bag:{berry:0,mush:0,flower:0},g:0,gk:null,gn:null};NODES=null;save();return Q},
 validate(){const iss=[],N=nodes(),c={berry:0,mush:0,flower:0};for(const n of N)c[n.k]++;if(!PERS)iss.push("persona merchant_shop tidak ada");for(const k in KIND)if(c[k]<3)iss.push("titik "+k+" < 3 ("+c[k]+")");if(N.length<GOAL)iss.push("total titik < "+GOAL);return{ok:!iss.length,issues:iss,count:c}}};
})();
});
