/* ===== maps/underground-golem.js — GOLEM TAMBANG BAWAH TANAH (Phase 43) =====
   5 jenis golem pixel-art (sheet.png / golem_sprites.zip) menghuni labirin Tambang Bawah Tanah di Town Hub. Dipasang sebagai blok #88 (setelah combat tambang #87).
   JENIS (makin dalam makin kuat)  : Batu Bara (dekat pintu) · Besi · Emas · Amethyst · Berlian (paling dalam). Tiap masuk tambang labirin baru -> golem disebar ulang menurut jarak dari pintu.
   BISA DIBUNUH: golem adalah target combat Town (TC.addTarget, zona tambang) — serangan dasar, skill, ultimate, chain, proyektil hero semua mengenai golem; HP, DEF, angka damage & flash putih sama dengan target lain.
   AI      : diam menjaga -> melihat pemain (<= 82 px & ada jalan) -> mengejar lewat labirin (BFS) -> dekat: ancang-ancang 0,8 dtk (lingkaran merah = area banting, bisa dihindari) -> banting (damage + dorongan)
             -> jeda 0,9 dtk -> kejar lagi. Pemain kabur terlalu jauh -> golem kembali ke pos & pulih. Lapis baja berat: dorongan pukulan dikurangi, tidak terinterupsi.
             Pemain pingsan (HP 0) -> HP 50% & dipindahkan ke pintu tambang.
   DROP ORE: saat hancur, ore memental ke lantai (Batu Bara: batu bara; Besi: bijih besi; Emas: bijih emas; Amethyst: Bijih Amethyst; Berlian: Bijih Berlian + bonus langka) lalu tersedot ke pemain & masuk tas
             (__townItems.add). Ore yang belum terambil otomatis masuk tas saat keluar tambang. Golem muncul lagi 2 menit setelah dikalahkan (selama pemain masih di dalam).
   API: __undergroundMine.golem = { TYPES, list, drops, spawn(), validate() } */
HC.add(88,"underground-golem",function(){
(()=>{"use strict";
const UG=window.__undergroundMine,NV=window.__townNav,TC=window.__townCombat,NP=window.__townNpc,EV=()=>window.__townEnv;
if(!UG||!UG.room||!UG.combat||!NV||!TC||!NP||UG.golem){console.warn("[UndergroundGolem] prasyarat tidak lengkap / sudah terpasang");return}
const TS=16,F=Math.floor,R=Math.round,TAU=Math.PI*2,hyp=Math.hypot,rd=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),RID=UG.room.id,C=TC.state;
const inMine=()=>!!(NV.inside&&NV.roomId===RID);
const S64={"coal": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAGJElEQVR4Xu2bvYucVRTG34g2CrsqoiQgrFqohQgWMYp1FARFBEFEsFQs7P0D7FPZCksIpJEIQuyDm2wXLNRCsxIwKKJuwMpi5LmZZzxz5nzdO8uSYn4wJJn3456ve865906macOGDRs29DH79NSs74njo1e2e45PtLuTjQF6/CLDqyfUth54cDbyOQ7Z7u0ZBFiK47sTn/16wnoXFH/3nffdYb7+5qvp9VffMK9fuLg7u/3P3+Z7iRy7xymkbICRl0t+PrhhKvns089Ne/vfmteqrCNb1xRofPSWKZclBL3vKQ9++/2Wq+fOzlPtHVVDeLJF9BtAAKVnNz82BVxXefLi6VdMI0Rje1PVojQF1gkxcG3/StmJEkSAFSHryiNZKwI0RynYcVGKAJnht86dnx1+cv+QfIc/vLd4bvuZ80vviK7paecNjndmVUNTMgDhvD67d+P/0Lx0dZqmk9NLp19uJc1KWgjlBZ9/2ZLV0ndEXfvzrz+WxsY/Prz1dvuuJda9X6ZpeqHJgntRbiulUxLWWKk4/o4BMHCUuR979GR7jPMez6DMQcCHH3rEc94KVP724WG7xl5CVxQtCxxx4eJue6YSDWkEyEYmUx54xomU18aRnpdkygMYm466tn8lbaTCJEjlEdoV5UehcaC4p7wmikIYAde9EiopVQF0a96AVYEzet5DWbJnIiORdApEYQ2s0D44+KlZ36r/uBaxtb29chkJE/Oa+YT0TCuPUgT0oL2i5y2UgSJQVH743VEB42QRAkoRUMEaTEaBLHvW4gd5RsLsb5bLhIrixI0AJkBLWD1ANCCMACUQ+iyR0f0AyuMZS/nsWX29RVmwoBqKADn3IoFkEoIy1TVB5PVs3vcyZABiKc/QtTIwvBEpEIH2e/vcrmucLDI83E6QYeN5Qw84OmevXz4zoQV+/Iv7TONcf/POfsHzl+50mKwiUq5IecrldYVpKyznDweVA3IAzPVK3ZVAOSpGRaWyvC47Rd0iW2WTMrV8kmyppWWQL0CZgvXpAQyCD3v0J3ee6Jp+UnkqDWPgg2vyOkua9jTGphxMnlKmTHmQ5gC5swMvAyQzRkO2n9e7CJIREOUaImViFEKmeeVZby1ggTDvqc1W0pOhHdGzNhiZgiCdApLeOe7BMD/KkjYqW9kAegDOR+QEzDX06liLr0vF623ez8dE7hlVPo2AqBtc13stCi6fWWT/iuIVZKLMusDUABlL5VBEQcU4LQ+8dnUxHW5+8G/7ZND73n1yb6FCWgU8EPq6Bs+NMIsSktVGowkiNIL8jnjKQ5ZqY6TpaoQk8w3I9pWst5g2WUaG9y0FJTCEvkcbgE2alEWT9QIrEWCtnKzDTa/+Y0DsxXlGGO3Zo9DHUtqSEYlZ66MNshIB1mkuNzWsbMsqoC0vI4HNEP60POvBez3lo+M3yMqtep4+wyDaAEsRkL1wHej5LPQlPfdK6ChEKXIOo9XqDtMk+P2P34VZPWo5q+v/ETxn9fYEqQGykhZd5/685Z0eso1U0qs8WHSClkXlC9u6XUHlK+f4eNeIgBYjshItq9sKLyk/b1oq8LdA0iteG50hu0P93iiq0GDJ/QWJrkLmFMjmvcYqbXoPX5JNKw0aLrnJESnfy0oEwFtSQL1x0bMj3ItlyIhoSnHFGXkflFeDpLojzBPaCtlCyPN+plzl+lID463+dBQAvS+o22Hdnlo7wpXNTMBzBWsMryOVMkeypmUQMJy4gVkNVblAaR3j/MCjonjPrpPGU96iZAAITCOMdmdUKKvpeg3Ru6fYozwoGYDzflR5iTQEQ1rWdZ3YooqBRZC+3hulKwZg8qqur6ME5XnPmwJRVrfA2NoA3rs9OdOTIevgAXgnLl4iJRDQWt1lzwFr5SlPsCzlPTlJ14aIbEj0slJuTniZ2VOeyJ/kWKGP02UusLzxddPUvSGiUS8IDxqi7q9aOYClPHsFrysUcqaHIZKuRiizpu4PZNgvvOyc1/f8HiGiIuOwASpUk1KVnsgZoSsCPDzv9Qqvf0/kPV/Z769yJAYA0f8JuJs5MgNoIu9rD1pb6b3RM0paBitYW+kVZCdYuV/Tm/A2bFjlP6D496h4pLIjAAAAAElFTkSuQmCC", "iron": "data:image/png;base64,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", "gold": "data:image/png;base64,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", "amethyst": "data:image/png;base64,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", "diamond": "data:image/png;base64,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"};
/* drop: [id, min, maks, peluang] */
const TYPES={
 coal:{n:"Golem Batu Bara",hp:220,def:2,dmg:10,spd:26,sz:30,col:"#ff9a3c",drop:[["coal",2,4,1],["stone",1,2,.5]],range:[0,.30]},
 iron:{n:"Golem Besi",hp:340,def:6,dmg:14,spd:25,sz:32,col:"#c9a58a",drop:[["iron_ore",2,3,1],["coal",1,2,.4]],range:[.2,.52]},
 gold:{n:"Golem Emas",hp:480,def:8,dmg:18,spd:25,sz:32,col:"#ffd34a",drop:[["gold_ore",2,3,1],["iron_ore",1,1,.3]],range:[.44,.72]},
 amethyst:{n:"Golem Amethyst",hp:650,def:10,dmg:24,spd:30,sz:32,col:"#c36bff",drop:[["amethyst_ore",1,2,1],["mineral",1,1,.5]],range:[.64,.9]},
 diamond:{n:"Golem Berlian",hp:900,def:14,dmg:30,spd:28,sz:34,col:"#6fe0ff",drop:[["diamond_ore",1,2,1],["crystal",1,1,.6]],range:[.82,1]}};
const PLAN=[["coal",3],["iron",3],["gold",2],["amethyst",2],["diamond",1]];
const SLAM_R=26,REACH=17,WIND=.8,REC=.9,AGGRO=82,LEASH=190,RESPAWN=120,INV=.8;
const ORE_COL={coal:"#2f2b36",stone:"#8a8695",iron_ore:"#c9774a",copper_ore:"#d98a3a",gold_ore:"#ffd34a",amethyst_ore:"#c36bff",diamond_ore:"#6fe0ff",crystal:"#6fe0ff",mineral:"#d27bff"};
/* sprite: diskalakan sekali ke ukuran game + versi flash putih */
const IM={},IMW={};
for(const k in S64){const im=new Image();im.onload=()=>{const sz=TYPES[k].sz,cv=document.createElement("canvas");cv.width=cv.height=sz;const g=cv.getContext("2d");g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.drawImage(im,0,0,sz,sz);
  const w=document.createElement("canvas");w.width=w.height=sz;const h=w.getContext("2d");h.drawImage(cv,0,0);h.globalCompositeOperation="source-atop";h.fillStyle="rgba(255,255,255,.9)";h.fillRect(0,0,sz,sz);IM[k]=cv;IMW[k]=w};im.src=S64[k]}
/* item ore baru (Amethyst & Berlian) didaftarkan ke registry item kota bila belum ada */
function ensureItems(){const IT=window.__townItems;if(!IT||!IT.ITEMS)return false;const I=IT.ITEMS;
 if(!I.amethyst_ore)I.amethyst_ore={n:"Bijih Amethyst",i:"\uD83D\uDC9C",c:"mat",r:3,p:38,d:"Bijih ungu berkilau dari tubuh Golem Amethyst."};
 if(!I.diamond_ore)I.diamond_ore={n:"Bijih Berlian",i:"\uD83D\uDD37",c:"mat",r:4,p:75,d:"Bijih biru berkilau dari inti Golem Berlian. Sangat berharga."};return true}
/* ---------- util: toast ---------- */
let tb=null;function toast(t){if(!tb||!tb.isConnected){tb=document.createElement("div");tb.id="gol-toast";tb.style.cssText="position:fixed;left:50%;transform:translateX(-50%);top:calc(max(14px,env(safe-area-inset-top)) + 150px);z-index:100062;pointer-events:none;font:700 11px ui-monospace,Menlo,monospace;color:#ffe2b0;background:rgba(20,12,34,.92);border:1px solid #a8803a;border-radius:4px;padding:3px 9px;opacity:0;transition:opacity .25s";document.body.appendChild(tb)}
 tb.textContent=t;tb.style.opacity="1";clearTimeout(tb.__t);tb.__t=setTimeout(()=>{tb.style.opacity="0"},2200)}
const num=(x,y,t,c)=>C.nums.push({x,y,t,c,a:0});
/* ---------- pathfinding BFS di grid tambang ---------- */
const D4=[[1,0],[-1,0],[0,1],[0,-1]];let par=null,que=null;
function bfs(sx,sy,tx,ty,max){const r=UG.room,g=r.grid,W=r.W,H=r.H;if(sx<0||sy<0||sx>=W||sy>=H||tx<0||ty<0||tx>=W||ty>=H)return null;
 if(!par||par.length!==W*H){par=new Int32Array(W*H);que=new Int32Array(W*H)}par.fill(-2);const s=sy*W+sx,t=ty*W+tx;par[s]=-1;let qh=0,qt=0,n=0;que[qt++]=s;
 while(qh<qt&&n++<max){const c=que[qh++];if(c===t)break;const cx=c%W,cy=(c/W)|0;for(const[dx,dy]of D4){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const k=ny*W+nx;if(par[k]!==-2||g[ny][nx])continue;par[k]=c;que[qt++]=k}}
 if(par[t]===-2)return null;const p=[];let c=t;while(c!==-1){p.push(c);c=par[c]}p.reverse();return p}
const tileOf=(x,y)=>[F(x/TS),F((y-3)/TS)],feet=(tx,ty)=>[(tx+.5)*TS,(ty+1)*TS-3];
/* ---------- sebar golem menurut kedalaman (jarak dari pintu) ---------- */
const G=[],DR=[];let was=false,inv=0,tAcc=0,gt=0;
function spawn(){clear(false);ensureItems();const r=UG.room,g=r.grid,W=r.W,H=r.H,c0=r.c;
 const dist=new Int32Array(W*H).fill(-1),q=[],s=(H-2)*W+c0;dist[s]=0;q.push(s);let mx=0;
 for(let i=0;i<q.length;i++){const c=q[i],cx=c%W,cy=(c/W)|0;for(const[dx,dy]of D4){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=W||ny>=H||g[ny][nx]||dist[ny*W+nx]>=0)continue;dist[ny*W+nx]=dist[c]+1;mx=Math.max(mx,dist[c]+1);q.push(ny*W+nx)}}
 const open=(x,y)=>g[y]&&g[y][x]===0&&g[y][x-1]===0&&g[y][x+1]===0&&g[y-1]&&g[y-1][x]===0&&g[y+1]&&g[y+1][x]===0;
 const placed=[];
 for(const[type,n]of PLAN){const T=TYPES[type],cand=[];
  for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const d=dist[y*W+x];if(d<9||d<0)continue;const k=d/mx;if(k<T.range[0]||k>T.range[1]||!open(x,y))continue;cand.push([x,y])}
  for(let i=cand.length-1;i>0;i--){const j=F(rd()*(i+1));[cand[i],cand[j]]=[cand[j],cand[i]]}
  let made=0;for(const[x,y]of cand){if(made>=n)break;if(placed.some(p=>hyp(p[0]-x,p[1]-y)<6))continue;placed.push([x,y]);made++;
   const[fx,fy]=feet(x,y),u=TC.addTarget({x:fx,y:fy,hx:fx,hy:fy,r:9,def:T.def,maxHp:T.hp,hp:T.hp,rt:0,mine:true,golem:true,type,gs:"idle",gt:0,face:1,atk:0,path:null,pathT:0,t:rd()*9,aggro:false,gone:false,resp:0});
   u.onHit=()=>{u.kx*=.3;u.ky*=.3;wake(u)};u.onDie=()=>die(u);G.push(u)}}}
function clear(flush){for(let i=G.length-1;i>=0;i--){const u=G[i],k=C.targets.indexOf(u);if(k>=0)C.targets.splice(k,1)}G.length=0;
 if(flush){const IT=window.__townItems;if(IT)for(const d of DR)try{IT.add(d.id,d.n,"golem")}catch(e){}}DR.length=0}
function wake(u){if(u.dead)return;if(u.gs==="idle"||u.gs==="return"){u.gs="chase";u.aggro=true;u.pathT=0}}
/* ---------- mati & drop ore ---------- */
function die(u){const T=TYPES[u.type];u.gs="dead";u.gone=false;u.resp=RESPAWN;u.rt=3;
 C.fx.push({k:"burst",x:u.x,y:u.y-12,t:0,d:.4,col:T.col});num(u.x,u.y-26,T.n+" hancur!",T.col);
 for(const[id,mn,mx,p]of T.drop){if(rd()>p)continue;const n=mn+F(rd()*(mx-mn+1));const pcs=Math.min(n,3);let left=n;for(let i=0;i<pcs;i++){const k=i===pcs-1?left:Math.max(1,F(n/pcs));left-=k;if(k>0)DR.push({x:u.x+(rd()*8-4),y:u.y-2,vx:(rd()*2-1)*34,vy:(rd()*2-1)*22,z:10,vz:80+rd()*50,id,n:k,t:0,land:false,__gdrop:true,cd:0})}}}
function revive(u){const T=TYPES[u.type];u.dead=false;u.hp=T.hp;u.x=u.hx;u.y=u.hy;u.gs="idle";u.kx=u.ky=0;u.rt=0;u.flash=0;u.path=null}
/* ---------- damage ke pemain ---------- */
function hurtPlayer(u){const E=EV(),S=E.ST,T=TYPES[u.type];if(inv>0||C.hp<=0)return;
 const dmg=Math.max(1,R(T.dmg*(.9+rd()*.2)));C.hp=Math.max(0,C.hp-dmg);inv=INV;num(S.x,S.y-16,"-"+dmg,"#ff6b5e");
 const a=Math.atan2(S.y-u.y,S.x-u.x);for(let k=1;k<=14;k++){const nx=S.x+Math.cos(a)*k,ny=S.y+Math.sin(a)*k;if(E.freeAt(nx,S.y))S.x=nx;if(E.freeAt(S.x,ny))S.y=ny}
 C.fx.push({k:"burst",x:S.x,y:S.y-6,t:0,d:.25,col:"#ff6b5e"});
 if(C.hp<=0){C.hp=Math.max(1,R(C.maxHp*.5));const sp=UG.room.spawn,[fx,fy]=feet(sp.tx,sp.ty);S.x=fx;S.y=fy;for(const g of G)if(!g.dead){g.gs="return";g.aggro=false}toast("Kamu pingsan! Golem mengusirmu ke pintu tambang.")}}
/* ---------- AI ---------- */
function moveTo(u,tx,ty,sp,dt){const E=EV(),dx=tx-u.x,dy=ty-u.y,d=hyp(dx,dy);if(d<.5)return true;const k=Math.min(d,sp*dt)/d,nx=u.x+dx*k,ny=u.y+dy*k;let m=false;
 if(E.freeAt(nx,u.y)){u.x=nx;m=true}if(E.freeAt(u.x,ny)){u.y=ny;m=true}if(Math.abs(dx)>1)u.face=dx>0?1:-1;return m}
function tick(dt){const E=EV(),S=E.ST;if(inv>0)inv-=dt;gt+=dt;
 for(const u of G)if(C.targets.indexOf(u)<0)C.targets.push(u);   /* FIX: pastikan golem selalu terdaftar sebagai target (digambar & bisa dipukul) */
 for(const u of G){const T=TYPES[u.type];u.t+=dt;
  if(u.dead||u.gs==="dead"){if(u.rt<=0){u.hidden=true}u.resp-=dt;if(u.resp<=0){u.hidden=false;revive(u)}continue}
  u.atk=Math.max(0,u.atk-dt);const d=hyp(S.x-u.x,S.y-u.y);
  if(u.gs==="idle"){u.pathT-=dt;if(d<AGGRO&&u.pathT<=0){u.pathT=.4;const[a,b]=tileOf(u.x,u.y),[c,e]=tileOf(S.x,S.y),p=bfs(a,b,c,e,500);if(p&&p.length<=14){u.gs="chase";u.aggro=true;u.pathT=0}}}
  else if(u.gs==="chase"){
   if(d>LEASH||hyp(u.x-u.hx,u.y-u.hy)>LEASH*1.6){u.gs="return";u.aggro=false;continue}
   if(d<=REACH&&u.atk<=0){u.gs="wind";u.gt=WIND;continue}
   u.pathT-=dt;if(u.pathT<=0){u.pathT=.35;const[a,b]=tileOf(u.x,u.y),[c,e]=tileOf(S.x,S.y);u.path=bfs(a,b,c,e,900)}
   if(d>REACH-4){const p=u.path;let tx=S.x,ty=S.y;if(p&&p.length>2){const W=UG.room.W;let wi=1;const[ux,uy]=tileOf(u.x,u.y);for(let i=0;i<p.length;i++)if(p[i]%W===ux&&((p[i]/W)|0)===uy){wi=i+1;break}wi=Math.min(wi,p.length-1);const w=p[wi],[fx,fy]=feet(w%W,(w/W)|0);tx=fx;ty=fy}
    moveTo(u,tx,ty,T.spd,dt)}}
  else if(u.gs==="wind"){u.gt-=dt;u.face=S.x>=u.x?1:-1;if(u.gt<=0){const dd=hyp(S.x-u.x,S.y-u.y);C.fx.push({k:"burst",x:u.x,y:u.y-2,t:0,d:.3,col:T.col});u.shake=.25;if(dd<=SLAM_R+4)hurtPlayer(u);u.gs="rec";u.gt=REC;u.atk=.4}}
  else if(u.gs==="rec"){u.gt-=dt;if(u.shake>0)u.shake-=dt;if(u.gt<=0){u.gs="chase";u.pathT=0}}
  else if(u.gs==="return"){if(moveTo(u,u.hx,u.hy,T.spd*1.2,dt)===false||hyp(u.x-u.hx,u.y-u.hy)<3){u.gs="idle";u.pathT=0}u.hp=Math.min(u.maxHp,u.hp+u.maxHp*.2*dt)}}
 /* ore di lantai */
 const IT=window.__townItems;
 for(let i=DR.length-1;i>=0;i--){const o=DR[i];o.t+=dt;
  if(!o.land){o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;o.vz-=300*dt;if(!E.freeAt(o.x,o.y)){o.x-=o.vx*dt;o.y-=o.vy*dt;o.vx=o.vy=0}if(o.z<=0){o.z=0;o.land=true}}
  else{const d=hyp(S.x-o.x,S.y-o.y);if(o.t>.6&&d<34){const k=Math.min(1,100*dt/Math.max(d,1));o.x+=(S.x-o.x)*k;o.y+=(S.y-3-o.y)*k}
   if(o.t>.6&&d<8&&o.cd<=0&&IT){let ok=0;try{ok=IT.add(o.id,o.n,"golem")}catch(e){}
    if(ok>0){const nm=IT.ITEMS&&IT.ITEMS[o.id]?IT.ITEMS[o.id].n:o.id;num(S.x,S.y-18,"+"+ok+" "+nm,ORE_COL[o.id]&&o.id!=="coal"?ORE_COL[o.id]:"#ffe08a");DR.splice(i,1)}
    else{o.cd=2.5;toast("Tas penuh! Ore tertinggal di lantai.")}}
   if(o.cd>0)o.cd-=dt}}}
/* ---------- gambar ---------- */
function drawG(c,u,ox,oy){const T=TYPES[u.type],im=IM[u.type];c.save();c.translate(-ox,-oy);
 const dead=u.dead,al=dead?Math.max(0,u.rt/3):1;if(u.hidden){c.restore();return}c.globalAlpha=al;
 c.fillStyle="rgba(8,4,16,.5)";c.beginPath();c.ellipse(u.x,u.y+1,T.sz*.36,4,0,0,TAU);c.fill();
 if(u.gs==="wind"){const k=1-u.gt/WIND;c.fillStyle="rgba(255,60,40,"+(.12+.26*k)+")";c.beginPath();c.arc(u.x,u.y-1,SLAM_R,0,TAU);c.fill();c.strokeStyle="rgba(255,140,100,.95)";c.lineWidth=1;c.stroke();c.fillStyle="rgba(255,90,60,.55)";c.beginPath();c.arc(u.x,u.y-1,SLAM_R*k,0,TAU);c.fill()}
 if(im){const walk=u.gs==="chase"||u.gs==="return",bob=walk?-Math.abs(Math.sin(u.t*7))*1.6:Math.sin(u.t*2)*.5,k=u.gs==="wind"?1-u.gt/WIND:0,raise=-3*k,sh=u.shake>0?R(Math.sin(u.t*70)*1.6):0,sink=dead?(1-al)*5:0,sz=T.sz;
  const x=R(u.x-sz/2)+sh,y=R(u.y-sz+3+bob+raise+sink);c.drawImage(u.flash>.35||u.gs==="wind"&&k>.75&&((u.t*14)|0)%2?IMW[u.type]:im,x,y)}
 if(!dead&&(u.hp<u.maxHp||u.aggro)){const w=22,bx=R(u.x-w/2),by=R(u.y-T.sz-3);c.fillStyle="#000";c.fillRect(bx-1,by-1,w+2,5);c.fillStyle="#3a1010";c.fillRect(bx,by,w,3);c.fillStyle=T.col;c.fillRect(bx,by,R(w*u.hp/u.maxHp),3)}
 const E=EV();if(!dead&&E&&hyp(E.ST.x-u.x,E.ST.y-u.y)<70){c.font="bold 6px ui-monospace,monospace";c.textAlign="center";c.lineWidth=2;c.strokeStyle="#25131a";c.fillStyle="#ffe9a8";const ty=R(u.y-T.sz-7);c.strokeText(T.n,R(u.x),ty);c.fillText(T.n,R(u.x),ty)}
 c.restore()}
function drawDrop(c,o,ox,oy){c.save();c.translate(-ox,-oy);const col=ORE_COL[o.id]||"#fff",bob=o.land?Math.sin(o.t*5)*1:0,x=R(o.x),y=R(o.y-o.z-3+bob);
 c.fillStyle="rgba(8,4,16,.4)";c.beginPath();c.ellipse(o.x,o.y,3,1.2,0,0,TAU);c.fill();
 c.fillStyle="#0b090e";c.fillRect(x-3,y-3,6,5);c.fillStyle=col;c.fillRect(x-2,y-2,4,3);c.fillStyle="rgba(255,255,255,.75)";c.fillRect(x-1,y-2,1,1);
 if(o.land&&((o.t*3)|0)%2===0){c.fillStyle="rgba(255,255,255,.8)";c.fillRect(x+2,y-5,1,1)}
 c.restore()}
{const inside0=NP.inside;NP.inside=function(){const L=inside0.apply(this,arguments);if(!inMine()||!DR.length)return L;for(const o of DR)L.push(o);L.sort((a,b)=>a.y-b.y);return L}}
{const d0=NP.draw;NP.draw=function(c,n,t,ox,oy){if(n&&n.__gdrop){drawDrop(c,n,ox,oy);return}if(n&&n.golem&&n.__cmb){drawG(c,n,ox,oy);return}return d0.apply(this,arguments)}}
/* ---------- loop ---------- */
const fr0=NV.frame;
NV.frame=function(dt,t){const r=fr0.apply(this,arguments);
 try{const on=inMine(),E=EV();
  if(on&&!was){was=true;spawn()}
  else if(!on&&was){was=false;clear(true)}
  if(on&&E&&E.running&&dt>0&&!TC.busy()){tick(Math.min(dt,.1))}}
 catch(e){console.error("[UndergroundGolem]",e)}
 return r};
UG.golem={TYPES,PLAN,list:G,drops:DR,spawn,tick,images:IM,
 validate(){const o={ok:true,errs:[]};ensureItems();const I=window.__townItems&&window.__townItems.ITEMS||{};
  for(const k in TYPES){if(!S64[k])o.errs.push("sprite "+k);for(const[id]of TYPES[k].drop)if(!I[id])o.errs.push("item "+id)}
  if(inMine()){if(!G.length)o.errs.push("golem tidak ada");for(const u of G)if(!EV().freeAt(u.x,u.y)&&!u.dead)o.errs.push("golem di dinding @"+R(u.x)+","+R(u.y))}
  o.ok=!o.errs.length;return o}};
})();
});
