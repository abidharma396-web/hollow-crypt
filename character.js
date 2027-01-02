/* ===== character.js — Hero, skin, roster, total stats, animasi & party hero =====
   Dipecah dari HollowCrypt_TownHub_Phase53_DeepForest.html. Nomor blok = urutan eksekusi asli. */

/* >>> blok #1 [blok-1] */
HC.add(1,"blok-1",function(){
/* ===== ANCIENT EGYPT EXPANSION — PHASE 2: HERO SKIN EXPANSION =====
   3 skin baru (kosmetik saja) yang digabung ke SKINS/RULES milik modul Shop lewat window.__egSkins.merge():
   - mage     : Pharaoh (emas & biru, mahkota Mesir)
   - assassin : Anubis  (hitam emas, kepala jackal)
   - healer   : Isis    (putih, biru, emas, ornamen sayap)
   Memakai mekanisme recolor sprite-sheet yang sama dengan skin lama (Shadow Ninja / Angel Healer). */
(()=>{
"use strict";
const MARK="#62abd4";
/* aturan recolor per-piksel: (warna asli, x, y) => hex baru | null (transparan) | undefined (tetap) */
const rules={
 pharaoh:(c,x,y)=>{
  if(c===MARK)return null;
  switch(c){
   case"#373737":
    if(y<=2)return"#f2c14e";                       /* puncak mahkota */
    if(y===3)return x%2?"#2a56c6":"#f2c14e";       /* sayap nemes bergaris emas-biru */
    if(y===12)return"#f2c14e";                     /* tepi kilt emas */
    if(y===13)return"#efe2bd";                     /* kain linen */
    if(y===14)return"#2a56c6";
    return"#2a56c6";                               /* jubah biru kerajaan */
   case"#895a45":return"#b8862a";
   case"#bf704d":return"#f2c14e";
   case"#90919e":return"#fff0b0";
   case"#606060":return"#1f3f99";                  /* lappet biru di sisi wajah */
   case"#adc1cf":return"#ffd86b";                  /* kalung usekh / sabuk emas */
  }
 },
 anubis:(c,x,y)=>{
  if(c===MARK)return null;
  switch(c){
   case"#c48c64":return"#25253a";                  /* bulu jackal hitam kebiruan */
   case"#e1a171":return y>=5&&x>=6&&x<=9?"#6a6a86":"#34344a";   /* moncong lebih terang */
   case"#606060":return"#101018";
   case"#cae6f5":return"#ffd35a";                  /* mata emas menyala */
   case"#373737":return y===12?"#f2c14e":"#15151d";/* pakaian hitam, kilt emas */
   case"#895a45":return"#b8862a";
   case"#bf704d":return"#f2c14e";
   case"#90919e":return"#ffe08a";
   case"#adc1cf":return"#ffd35a";
  }
 },
 isis:(c,x,y)=>{
  if(c===MARK)return null;
  const top=y<=2;
  switch(c){
   case"#c48c64":return top?"#f2c14e":undefined;   /* penutup kepala bergaris emas-biru */
   case"#e1a171":return top?"#2a56c6":undefined;
   case"#606060":return"#1b2a6b";                  /* rambut biru tua */
   case"#373737":return y>=14?"#2a56c6":"#f4f1fc"; /* gaun putih, tepi biru */
   case"#90919e":return"#ffe28a";
   case"#895a45":return"#c9a24a";
   case"#bf704d":return"#f2c14e";
   case"#adc1cf":return"#2a56c6";                  /* selempang biru */
  }
 }
};

/* ---------- efek cahaya (visual saja; dipanggil dari __skinFx milik modul Shop) ---------- */
const T=()=>performance.now()/1000;
function glow(g,cx,cy,r,rgb,a){
 g.save();g.globalCompositeOperation="lighter";
 const gr=g.createRadialGradient(cx,cy,1,cx,cy,r);
 gr.addColorStop(0,`rgba(${rgb},${a})`);gr.addColorStop(1,`rgba(${rgb},0)`);
 g.fillStyle=gr;g.fillRect(cx-r,cy-r,r*2,r*2);g.restore()}
const fx={
 pharaoh(g,h,x,y){
  const t=T(),cx=Math.round(x),cy=Math.round(y);
  glow(g,cx,cy-9,15,"255,210,90",.16+.05*Math.sin(t*2.6));
  for(let i=0;i<4;i++){const a=t*1.3+i*1.571,r=9+Math.sin(t*2+i)*1.5;
   g.fillStyle=i%2?`rgba(255,226,120,${.5+.4*Math.sin(t*5+i)})`:`rgba(90,150,255,${.5+.4*Math.sin(t*4+i)})`;
   g.fillRect(Math.round(cx+Math.cos(a)*r),Math.round(cy-9+Math.sin(a)*r*.8),1,1)}},
 anubis(g,h,x,y){
  const t=T(),cx=Math.round(x),cy=Math.round(y);
  glow(g,cx-1,cy-11,4,"255,200,60",.42+.15*Math.sin(t*4));glow(g,cx+2,cy-11,4,"255,200,60",.42+.15*Math.sin(t*4+1));
  for(let i=0;i<4;i++){const k=(t*.8+i*.25)%1;
   g.fillStyle=`rgba(${i%2?"110,60,170":"30,20,50"},${.5*(1-k)})`;
   g.fillRect(Math.round(cx+Math.sin(t*2+i*2)*5),Math.round(cy-1-k*12),2,1)}},
 isis(g,h,x,y){
  const t=T(),cx=Math.round(x),cy=Math.round(y);
  glow(g,cx,cy-9,17,"120,170,255",.14+.05*Math.sin(t*2.2));
  glow(g,cx,cy-16,6,"255,220,110",.3+.1*Math.sin(t*3));
  for(let i=0;i<5;i++){const side=i%2?1:-1,k=(t*.7+i*.21)%1;
   g.fillStyle=`rgba(${i%2?"255,230,140":"170,210,255"},${.8*(1-k)})`;
   g.fillRect(Math.round(cx+side*(7+k*3)),Math.round(cy-13+k*10+Math.sin(t*3+i)),1,1)}}
};
window.__egSkinFx=fx;

/* ---------- data skin ---------- */
const skins={
 assassin:[{id:"eg_anubis",name:"Anubis Assassin",price:600,rule:"anubis",fx:"anubis",
  desc:"Kostum hitam emas, kepala jackal dan mata emas menyala.",
  extra:[[4,0,"#14141e"],[3,0,"#e8b33a"],[3,1,"#14141e"],[2,1,"#14141e"],[10,0,"#14141e"],[11,0,"#e8b33a"],[11,1,"#14141e"],[12,1,"#14141e"],[8,7,"#08080d"]]}],
 healer:[{id:"eg_isis",name:"Isis Healer",price:600,rule:"isis",fx:"isis",
  desc:"Gaun putih-biru-emas dengan sayap Isis dan cakram surya.",
  extra:[[7,0,"#ffd35a"],[6,0,"#e8b33a"],
   [2,5,"#2a56c6"],[1,6,"#2a56c6"],[2,6,"#3f75e8"],[0,7,"#f2c14e"],[1,7,"#2a56c6"],[2,7,"#f4f1fc"],
   [0,8,"#f2c14e"],[1,8,"#2a56c6"],[2,8,"#f4f1fc"],[0,9,"#f2c14e"],[1,9,"#f4f1fc"],[0,10,"#f2c14e"],[1,10,"#f4f1fc"],
   [0,11,"#e8b33a"],[1,11,"#f4f1fc"],[1,12,"#2a56c6"],[2,12,"#2a56c6"]],mirror:1}],
 mage:[{id:"eg_pharaoh",name:"Pharaoh Mage",price:600,rule:"pharaoh",fx:"pharaoh",
  desc:"Jubah emas-biru kerajaan dengan mahkota dan nemes Mesir.",
  extra:[[7,0,"#ffd86b"],[8,0,"#ffd86b"]]}]
};

window.__egSkins={rules,skins,
 /* dipanggil modul Shop setelah SKINS/HERO_LABEL dibuat: menambah skin tanpa mengubah yang lama */
 merge(SKINS,RULES,LABEL){
  Object.assign(RULES,rules);
  if(!SKINS.mage)SKINS.mage=[{id:"default",name:"Mage Klasik",price:0,desc:"Tampilan asli Mage."}];
  LABEL.mage=LABEL.mage||"MAGE";
  for(const h in skins)for(const s of skins[h])if(!SKINS[h].some(x=>x.id===s.id))SKINS[h].push(s)}};
})();
});

/* >>> blok #2 [cosmetic-skins] */
HC.add(2,"cosmetic-skins",function(){
/* ===== COSMETIC SKIN PACK: Clown (Assassin) · Maid (Healer) · Ice Cream Worker (Mage) =====
   Kosmetik saja. Memakai mekanisme recolor sprite-sheet yang sama dengan skin lama dan digabung ke sistem skin
   Shop lewat window.__egSkins (dijalankan sebelum modul Shop). Statistik, skill, damage, HP tidak disentuh. */
(()=>{"use strict";
const E=window.__egSkins;if(!E||!E.skins||!E.rules)return;
const MARK="#62abd4";
const rules={
 /* ASSASSIN: topi jester belang, wig pelangi, wajah putih, setelan harlequin */
 clown:(c,x,y)=>{
  if(c===MARK)return null;
  switch(c){
   case"#c48c64":case"#e1a171":
    if(y<=2)return((x+y)>>1)&1?"#e0223f":"#ffe14d";
    return c==="#c48c64"?"#e6ddcc":"#fffaf0";
   case"#606060":return y<=3?"#ff3b5c":y===4?"#ff9f1c":"#2ec4e6";
   case"#373737":return((x>>1)+(y>>1))&1?"#ffcf33":"#7b2fd1";
   case"#895a45":return"#d8213c";
   case"#bf704d":return"#ff9f1c";
   case"#90919e":return"#ffffff";
   case"#adc1cf":return x>=12?undefined:(y&1?"#3ad1ff":"#ff3b5c");
  }
 },
 /* HEALER: bando renda maid, gaun hitam, apron putih, pita merah muda */
 maid:(c,x,y)=>{
  if(c===MARK)return null;
  switch(c){
   case"#c48c64":case"#e1a171":
    if(y===1)return x&1?"#dcd7f0":"#ffffff";
    if(y===2)return"#ffffff";
    return undefined;
   case"#606060":return"#3b2a47";
   case"#373737":
    if(y>=14)return x&1?"#ffffff":"#e2def5";
    if(y>=12)return"#23202f";
    return x>=5&&x<=7?"#ffffff":"#23202f";
   case"#90919e":return"#ff7aa8";
   case"#adc1cf":return"#ffffff";
   case"#bf704d":return y<=8?"#ffffff":"#e2def5";
   case"#895a45":return y>=14?"#e2def5":"#ffffff";
  }
 },
 /* MAGE: topi pekerja es krim, kemeja belang pink, apron putih, celana biru muda */
 icecream:(c,x,y)=>{
  if(c===MARK)return null;
  switch(c){
   case"#373737":
    if(y===1)return"#ffffff";
    if(y===3)return x&1?"#ffd0e4":"#ffffff";
    if(y>=12)return"#6ecfe6";
    if(x>=5&&x<=7&&y<=10)return"#ffffff";
    return y&1?"#ff8fb8":"#fff0f5";
   case"#895a45":return y<=2?"#ff5c93":y>=14?"#ff8fb8":y===11?"#ffffff":"#7fe3c4";
   case"#bf704d":return y<=2?"#ff9bbd":y<=8?"#ff5c93":y>=13?"#ffffff":"#ff8fb8";
   case"#90919e":return y<=2?"#ffffff":"#7fe3c4";
   case"#adc1cf":return"#ffffff";
   case"#606060":return"#8a5a3a";
  }
 }
};
/* ---------- efek halus (visual saja; dipanggil dari __skinFx modul Shop) ---------- */
const T=()=>performance.now()/1000;
const fx={
 clown(g,h,x,y){
  const t=T(),cx=Math.round(x),cy=Math.round(y),K=["#ff3b5c","#ffcf33","#3ad1ff","#7b2fd1","#7ee06a"];
  g.save();
  for(let i=0;i<5;i++){const k=(t*.7+i*.2)%1;g.globalAlpha=1-k;g.fillStyle=K[i];
   g.fillRect(Math.round(cx+Math.sin(t*2+i*1.9)*9),Math.round(cy-19+k*21),1,1)}
  g.restore()},
 maid(g,h,x,y){
  const t=T(),cx=Math.round(x),cy=Math.round(y);
  g.save();
  for(let i=0;i<3;i++){const tw=Math.sin(t*3+i*2.1);if(tw<.15)continue;
   const px=cx+[-9,9,0][i],py=cy-[7,11,19][i];g.globalAlpha=Math.min(1,tw+.2);g.fillStyle=i===1?"#ffc4dc":"#ffffff";
   g.fillRect(px,py-1,1,3);g.fillRect(px-1,py,3,1)}
  g.restore()},
 icecream(g,h,x,y){
  const t=T(),cx=Math.round(x),cy=Math.round(y),K=["#ff8fb8","#7fe3c4","#ffe14d","#ffffff"];
  g.save();g.globalCompositeOperation="lighter";
  const gr=g.createRadialGradient(cx,cy-9,1,cx,cy-9,15);
  gr.addColorStop(0,`rgba(150,225,255,${.12+.04*Math.sin(t*2.4)})`);gr.addColorStop(1,"rgba(150,225,255,0)");
  g.fillStyle=gr;g.fillRect(cx-16,cy-26,32,32);
  g.globalCompositeOperation="source-over";
  for(let i=0;i<4;i++){const k=(t*.6+i*.25)%1;g.globalAlpha=1-k;g.fillStyle=K[i];
   g.fillRect(Math.round(cx+Math.sin(t*1.7+i*1.6)*8),Math.round(cy-18+k*20),1,2)}
  g.restore()}
};
/* ---------- data skin ---------- */
const skins={
 assassin:[{id:"cos_clown",name:"Clown Assassin",price:600,rule:"clown",fx:"clown",
  desc:"Badut nyentrik: topi jester, wig pelangi, hidung merah, setelan harlequin.",
  extra:[[7,0,"#ff4d8d"],[8,0,"#ffd0e4"],[8,5,"#e8203f"],[6,6,"#e8203f"],[7,6,"#e8203f"],[9,6,"#e8203f"],[10,6,"#e8203f"]]}],
 healer:[{id:"cos_maid",name:"Maid Healer",price:600,rule:"maid",fx:"maid",
  desc:"Seragam maid rapi: bando renda, gaun hitam, apron putih dan pita merah muda.",
  extra:[[9,12,"#ff7aa8"],[8,12,"#ffffff"]]}],
 mage:[{id:"cos_icecream",name:"Ice Cream Worker Mage",price:600,rule:"icecream",fx:"icecream",
  desc:"Pekerja toko es krim: topi kertas, kemeja belang pink, apron dengan ikon cone.",
  extra:[[6,9,"#ff7aa8"],[6,10,"#e0a85a"]]}]
};
Object.assign(E.rules,rules);
window.__egSkinFx=Object.assign(window.__egSkinFx||{},fx);
for(const h in skins){const arr=E.skins[h]||(E.skins[h]=[]);for(const s of skins[h])if(!arr.some(x=>x.id===s.id))arr.push(s)}
window.__cosRules=rules;
})();
});

/* >>> blok #3 [miku-healer] */
HC.add(3,"miku-healer",function(){
/* ===== HEALER: WAJAH & RAMBUT TWINTAIL AQUA (gaya Miku) + MAID VERSI BARU =====
   Kosmetik saja (recolor sprite 16x16 + piksel tambahan). Semua skin Healer (Klasik, Angel, Isis, Maid) memakai wajah & rambut baru;
   pakaian/jubah/aksesori tiap skin TIDAK diubah. Skin Maid (id cos_maid) didesain ulang menjadi maid twintail aqua.
   Dipasang lewat window.__egSkins.merge (dipanggil modul Shop), jadi stat, skill, hitbox, dan save skin tetap sama. */
(()=>{"use strict";
const E=window.__egSkins;if(!E||typeof E.merge!=="function")return;
const MARK="#62abd4";
const TL={m:"#2bd3c6",s:"#18a99f",d:"#0f7f79",l:"#8ff5ea",l2:"#46e6da"},TIE="#2a2a34";
const SK={c:"#f4c7b4",d:"#ffe6d8"};
/* rambut (gaya Miku): hair top (c/d di y<=2) & sisi/poni (#606060) jadi aqua; wajah (c/d di y>=3) jadi kulit cerah; mata aqua besar, pipi merah muda, mulut kecil */
function mk(rule){return (c,x,y)=>{
 if(c===MARK)return null;
 const r=rule?rule(c,x,y):undefined;
 if(c==="#606060")return y===3?(x%2?TL.m:TL.l2):y===4?TL.s:TL.d;
 if(c==="#cae6f5")return"#2de8dd";
 if(c==="#c48c64"||c==="#e1a171"){
  if(y<=2)return r!==undefined?r:(x===9&&y===1?TL.l:c==="#c48c64"?TL.s:TL.m);
  if(r!==undefined)return r;
  if(y===5&&(x===8||x===11))return"#0b8f95";
  if(y===5&&(x===7||x===10))return"#ffb4c6";
  if(y===6&&(x===9||x===10))return x===9?"#e8798f":"#f08fa3";
  return c==="#c48c64"?SK.c:SK.d}
 return r}}
/* twintail panjang di sisi kiri (cermin otomatis ke kanan); digambar PALING BELAKANG sehingga sayap/jubah skin tetap terlihat utuh */
const T=TL.m,S=TL.s,L=TL.l;
const TAILS=[[2,2,TIE],[3,2,TIE],[1,3,S],[2,3,T],[0,4,S],[1,4,T],[2,4,L],[0,5,S],[1,5,T],[2,5,T],
 [0,6,S],[1,6,T],[2,6,T],[3,6,S],[0,7,S],[1,7,L],[2,7,T],[3,7,S],[0,8,S],[1,8,T],[2,8,T],
 [0,9,S],[1,9,T],[0,10,S],[1,10,L],[0,11,S],[1,11,T],[0,12,S],[1,12,T],[2,12,T],[1,13,S],[2,13,T]];
const both=a=>{const o=[];for(const[x,y,c]of a){o.push([x,y,c]);o.push([15-x,y,c])}return o};

/* MAID baru: bando renda di atas rambut, gaun hitam & apron putih (sama seperti sebelumnya), pita aqua */
const maidRule=(c,x,y)=>{
 switch(c){
  case"#c48c64":case"#e1a171":
   if(y===2)return x&1?"#ffffff":"#dcd7f0";
   return undefined;
  case"#373737":
   if(y>=14)return x&1?"#ffffff":"#e2def5";
   if(y>=12)return"#23202f";
   return x>=5&&x<=7?"#ffffff":"#23202f";
  case"#90919e":return"#2bd3c6";
  case"#adc1cf":return"#ffffff";
  case"#bf704d":return y<=8?"#ffffff":"#e2def5";
  case"#895a45":return y>=14?"#e2def5":"#ffffff";
 }};

const merge0=E.merge;
E.merge=function(SKINS,RULES,LABEL){
 merge0.call(this,SKINS,RULES,LABEL);
 const H=SKINS.healer;if(!H)return;
 for(const s of H){
  if(s.id==="cos_maid"){
   RULES.maid=mk(maidRule);
   s.name="Aqua Twintail Maid";
   s.desc="Maid berambut twintail aqua panjang: bando renda, gaun hitam, apron putih, dan pita aqua.";
   s.extra=both(TAILS).concat([[9,12,"#2bd3c6"],[8,12,"#ffffff"]]);delete s.mirror;
  }else{
   if(s.id==="default"){RULES.miku_default=mk(null);s.rule="miku_default";s.desc="Baju asli Healer dengan rambut twintail aqua dan wajah baru."}
   else if(RULES[s.rule])RULES[s.rule]=mk(RULES[s.rule]);
   s.extra=TAILS.concat(s.extra||[]);s.mirror=1;   /* tail di belakang, aksesori/sayap skin di depan */
  }}};

/* efek maid: kilau + not musik aqua kecil (visual saja) */
const fx=window.__egSkinFx=window.__egSkinFx||{};
fx.maid=function(g,h,x,y){
 const t=performance.now()/1000,cx=Math.round(x),cy=Math.round(y);
 g.save();
 for(let i=0;i<3;i++){const k=(t*.55+i*.33)%1,px=cx+[-11,11,0][i]+Math.round(Math.sin(t*2+i*2)*1.5),py=Math.round(cy-6-k*16);
  g.globalAlpha=Math.min(1,(1-k)*1.4);g.fillStyle=i===1?"#8ff5ea":"#2bd3c6";
  g.fillRect(px,py,2,1);g.fillRect(px+1,py-3,1,3);g.fillRect(px+2,py-3,1,1)}
 g.restore()};
})();
});

/* >>> blok #32 [total-stats] */
HC.add(32,"total-stats",function(){
/* ===== TOTAL STATS (modul mandiri, hanya tampilan) =====
   Menampilkan stat AKHIR hero yang sedang dipakai (nilai asli di objek hero setelah kartu & pet diterapkan),
   ditambah efek yang diterapkan saat serangan/damage diterima (Flame Fox, Thunder Wolf, Shadow Spirit, kartu Egypt
   xdmg, Golden Turtle, dsb.) yang dibaca dari API modul masing-masing. Tidak mengubah rumus combat, balancing,
   maupun fitur lain: modul ini hanya MEMBACA (window.__cards, __pets, __egypt, __weapons, game.heroes).
   Dibuka lewat tombol "ST" di HUD, tombol "Total Stats" di Menu Utama / Pause, atau tombol keyboard I.
   Saat dibuka ketika game berjalan, game di-pause lewat API pause() yang sudah ada dan dilanjutkan saat ditutup. */
(()=>{"use strict";
const $=id=>document.getElementById(id);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const r1=v=>Math.round(v*10)/10,r2=v=>Math.round(v*100)/100,pc=v=>Math.round(v*1000)/10,n0=v=>String(Math.round(v));
const sg=v=>(v>=0?"+":"")+v;
const game=()=>window.__cards&&window.__cards.game||null;
let tab="party",paused=false,timer=0,root=null,tabsEl=null,bodyEl=null;

/* ---------- konteks: sumber bonus yang aktif ---------- */
function ctx(){
 const P=window.__pets,K=window.__cards,EG=window.__egypt,pid=P&&P.current||null,C=P&&P.CFG,B=P&&P.bond;
 const lv=pid&&B?B.lvOf(pid):0,m=pid&&B?B.mult(pid):0,on=k=>pid===k;
 const pet={id:pid,lv,name:pid&&P.PETS[pid]?P.PETS[pid].name:null,desc:pid&&P.PETS[pid]?P.PETS[pid].desc():"",
  fox:on("fox")?C.fox.dmg*m:0,wolfA:on("wolf")?C.wolf.aspd*m:0,wolfM:on("wolf")?C.wolf.move*m:0,
  crit:on("spirit")?Math.min(.9,C.spirit.crit*m):0,critMult:C&&C.spirit?C.spirit.mult:1,
  red:on("turtle")?Math.min(.8,C.turtle.red*m):0,dodge:on("bat")?Math.min(.95,C.bat.dodge*m):0,
  slimeFlat:on("slime")?C.slime.regen*m:0,slimePct:on("slime")?C.slime.pct*m:0,
  owlPct:on("owl")?C.owl.pct*m:0,owlEvery:C&&C.owl?C.owl.every:0,phxPct:on("phoenix")?C.phoenix.pct*m:0,phxEvery:C&&C.phoenix?C.phoenix.every:0,
  frostSlow:on("frost")?Math.min(C.frost.cap,C.frost.slow*m):0,frostVuln:on("frost")?C.frost.vuln*m:0};
 const ids=(K&&K.run&&K.run.ids)||[],cards=[],cs={atk:0,def:0,spd:0,hp:0,regen:0};
 for(const id of ids){const c=K.CARDS.find(x=>x.id===id);if(!c)continue;const p=K.power(id);cards.push({name:c.name,r:c.r,txt:K.fxText(c.fx,p)});
  for(const k in cs){const v=c.fx[k];if(v)cs[k]+=v>0?v*p:v}}
 const deckNow=K&&K.S&&K.S.deck?K.S.deck.join(","):"",stale=K&&deckNow!==ids.join(",");
 return{pet,cards,cs,eg:(EG&&EG.T)||{},stale};
}

/* ---------- stat akhir 1 hero ---------- */
function heroStats(h,c){
 const d=h.data||{},p=c.pet,eg=c.eg;
 const buff=h.st&&h.st.atk>0?1.3:1,hit=h.atk*(1+p.fox)*buff;
 const xc=eg.xdmg?eg.xdmg.c:0,xm=eg.xdmg?eg.xdmg.m:0;
 const DS=(window.__dessert&&window.__dessert.T)||{},dc=DS.crit||0,dm=DS.mult||1;
 const EA=(h.id==="gilgamesh"&&window.__eaMech)?window.__eaMech.stats(h):{atk:0,magic:0,crit:0,critDmg:0};
 const critChance=1-(1-p.crit)*(1-xc)*(1-dc)*(1-EA.crit),expMult=(1+p.crit*(p.critMult-1))*(1+xc*xm)*(1+dc*(dm-1))*(1+EA.crit*EA.critDmg);
 const aspd=1+p.wolfA+(DS.aspd||0),cd=d.attack&&d.attack.cd?d.attack.cd:0;
 const defRed=1-100/(100+4*h.def),totRed=1-(1-defRed)*(1-p.red);
 const slime=p.slimeFlat+p.slimePct*h.maxHp,phx=p.phxEvery?p.phxPct*h.maxHp/p.phxEvery:0;
 const petHp=h.__petHp||0,petDef=h.__petDef||0,spdPet=p.wolfM?h.speed-h.speed/(1+p.wolfM):0;
 const baseRegen=h.id==="healer"?9:7;
 return{EA,h,d,hit,buff,expMult,xc,xm,dc,dm,da:DS.aspd||0,critChance,aspd,cd,defRed,totRed,slime,phx,petHp,petDef,spdPet,baseRegen,
  hpReg:slime+phx,shield:eg.shield?Math.round(h.maxHp*eg.shield.v):0};
}

/* ---------- baris tampilan ---------- */
function rowsHero(s,c){
 const h=s.h,d=s.d,p=c.pet,eg=c.eg,o=[];
 const atkB=h.atk-d.atk;
 o.push({l:"Total Damage",v:n0(s.hit),t:`ATK akhir ${n0(h.atk)} (dasar ${d.atk}${atkB?`, bonus ${sg(n0(atkB))}`:""})`+(p.fox?` × ${r2(1+p.fox)} Flame Fox`:"")+(s.buff>1?" × 1.3 buff ATK":"")+` · rata-rata efektif ${n0(s.hit*s.expMult)} per serangan (termasuk crit)`});
 o.push({l:"Attack Speed",v:"×"+r2(s.aspd),t:(p.wolfA||s.da?`Dasar ×1.00`+(p.wolfA?` + Thunder Wolf +${pc(p.wolfA)}%`:"")+(s.da?` + kartu Dessert +${pc(s.da)}%`:""):"Tidak ada bonus attack speed (dasar ×1.00)")+(s.cd?` · ≈ ${r2(s.aspd/s.cd)} serangan/dtk (interval dasar ${s.cd} dtk)`:"")});
 o.push({l:"Critical Chance",v:pc(s.critChance)+"%",t:(p.crit||s.xc||s.dc||s.EA.crit)?[p.crit?`Shadow Spirit ${pc(p.crit)}%`:"",s.xc?`Kartu Egypt ${pc(s.xc)}%`:"",s.dc?`Kartu Dessert ${pc(s.dc)}%`:"",s.EA.crit?`Ea ${pc(s.EA.crit)}%`:""].filter(Boolean).join(" · "):"Tidak ada sumber critical"});
 const cdv=[];if(p.crit)cdv.push("×"+r2(p.critMult));if(s.xc)cdv.push("+"+pc(s.xm)+"% dmg");if(s.dc)cdv.push("Dessert ×"+r2(s.dm));if(s.EA.crit)cdv.push("Ea ×"+r2(1+s.EA.critDmg));
 o.push({l:"Critical Damage",v:cdv.length?cdv.join(" · "):"—",t:p.crit||s.xc||s.dc||s.EA.crit?[s.EA.crit?`Ea: damage ×${r2(1+s.EA.critDmg)} (+${pc(s.EA.critDmg)}%)`:"",p.crit?`Shadow Spirit: damage ×${r2(p.critMult)} (+${pc(p.critMult-1)}%)`:"",s.xc?`Kartu Egypt: ${pc(s.xc)}% peluang +${pc(s.xm)}% damage tambahan`:"",s.dc?`Kartu Dessert: damage ×${r2(s.dm)} (+${pc(s.dm-1)}%)`:""].filter(Boolean).join(" · "):"Tidak ada sumber critical"});
 if(s.EA.magic)o.push({l:"Magic Damage",v:"+"+pc(s.EA.magic)+"%",t:"Ea: damage skill Gilgamesh (Rain of Treasures, Treasury of the King, Gate Chain) dan seluruh damage Ea ×"+r2(1+s.EA.magic)});
 const hpB=h.maxHp-d.hp;
 o.push({l:"Max HP",v:n0(h.maxHp),t:`Dasar ${d.hp} · bonus ${sg(n0(hpB))}${d.hp?` (${sg(pc(hpB/d.hp))}%)`:""}`+(s.petHp?` · dari pet ${sg(s.petHp)}`:"")+(s.shield?` · perisai kartu ${s.shield} per wave`:"")});
 o.push({l:"Defense",v:n0(h.def),t:`Dasar ${d.def} · bonus ${sg(n0(h.def-d.def))}`+(s.petDef?` (pet ${sg(s.petDef)})`:"")+` · mengurangi damage ${pc(s.defRed)}%`});
 const spB=h.speed-d.speed;
 o.push({l:"Movement Speed",v:r1(h.speed),t:`Dasar ${d.speed} · bonus ${sg(r1(spB))}${d.speed?` (${sg(pc(spB/d.speed))}%)`:""}`+(s.spdPet?` · dari Thunder Wolf ${sg(r1(s.spdPet))}`:"")});
 const rg=[];if(p.slimeFlat||p.slimePct)rg.push(`Forest Slime ${r1(s.slime)}/dtk`);if(p.phxPct)rg.push(`Phoenix ${r1(s.phx)}/dtk (tiap ${p.phxEvery} dtk)`);
 if(p.owlPct)rg.push(`Holy Owl ${n0(p.owlPct*h.maxHp)} HP tiap ${p.owlEvery} dtk (hero paling terluka)`);
 if(eg.waveHeal)rg.push(`Kartu: ${n0(h.maxHp*eg.waveHeal.v)} HP tiap wave`);if(eg.steal)rg.push(`Lifesteal kartu ${pc(eg.steal.v)}% dari damage`);
 o.push({l:"HP Regeneration",v:r1(s.hpReg)+" HP/dtk",t:rg.length?rg.join(" · "):"Tidak ada regenerasi HP pasif"});
 const dr=[`DEF ${n0(h.def)} → ${pc(s.defRed)}%`];if(p.red)dr.push(`Golden Turtle ${pc(p.red)}%`);if(p.dodge)dr.push(`Dodge Shadow Bat ${pc(p.dodge)}%`);if(s.shield)dr.push(`perisai ${s.shield} HP/wave`);
 o.push({l:"Damage Reduction",v:pc(s.totRed)+"%",t:dr.join(" · ")});
 const eb=s.baseRegen,ep=h.regen/eb-1;
 o.push({l:"Energy Regen",v:r1(h.regen)+"/dtk",t:`Dasar ${eb}${Math.abs(ep)>.001?` · bonus kartu ${sg(pc(ep))}%`:""}`});
 return o}
function rowsParty(list,c){
 const S=list.map(h=>heroStats(h,c)),n=S.length||1,sum=f=>S.reduce((a,s)=>a+f(s),0),by=(f,fm)=>S.map(s=>`${s.h.name} ${fm?fm(f(s)):n0(f(s))}`).join(" · ");
 const p=c.pet,eg=c.eg,o=[];
 o.push({l:"Total Damage",v:n0(sum(s=>s.hit)),t:by(s=>s.hit)+" (damage per serangan)"});
 const DS=(window.__dessert&&window.__dessert.T)||{},dca=DS.aspd||0,dcc=DS.crit||0;
 o.push({l:"Attack Speed",v:"×"+r2(1+p.wolfA+dca),t:(p.wolfA||dca)?[p.wolfA?`Thunder Wolf +${pc(p.wolfA)}%`:"",dca?`Kartu Dessert +${pc(dca)}%`:""].filter(Boolean).join(" · ")+" untuk seluruh party":"Tidak ada bonus attack speed"});
 const xc=eg.xdmg?eg.xdmg.c:0,xm=eg.xdmg?eg.xdmg.m:0,cc=1-(1-p.crit)*(1-xc)*(1-dcc);
 o.push({l:"Critical Chance",v:pc(cc)+"%",t:(p.crit||xc||dcc)?[p.crit?`Shadow Spirit ${pc(p.crit)}%`:"",xc?`Kartu Egypt ${pc(xc)}%`:"",dcc?`Kartu Dessert ${pc(dcc)}%`:""].filter(Boolean).join(" · "):"Tidak ada sumber critical"});
 const cdv=[];if(p.crit)cdv.push("×"+r2(p.critMult));if(xc)cdv.push("+"+pc(xm)+"% dmg");if(dcc)cdv.push("Dessert ×"+r2(DS.mult));
 o.push({l:"Critical Damage",v:cdv.length?cdv.join(" · "):"—",t:cdv.length?"Berlaku untuk seluruh party":"Tidak ada sumber critical"});
 o.push({l:"Max HP",v:n0(sum(s=>s.h.maxHp)),t:by(s=>s.h.maxHp)});
 o.push({l:"Defense (rata-rata)",v:r1(sum(s=>s.h.def)/n),t:by(s=>s.h.def)});
 o.push({l:"Movement Speed (rata-rata)",v:r1(sum(s=>s.h.speed)/n),t:by(s=>s.h.speed,r1)});
 o.push({l:"HP Regeneration",v:r1(sum(s=>s.hpReg))+" HP/dtk",t:by(s=>s.hpReg,r1)+(p.owlPct?" · + Holy Owl":"")+(eg.waveHeal?" · + heal kartu tiap wave":"")});
 o.push({l:"Damage Reduction (rata-rata)",v:pc(sum(s=>s.totRed)/n)+"%",t:by(s=>s.totRed*100,v=>r1(v)+"%")+(p.dodge?` · Dodge ${pc(p.dodge)}%`:"")});
 return o}
function sources(list,c){
 const o=[],p=c.pet;
 const hs=tab==="party"?list:list.filter(h=>h.id===tab);
 for(const h of hs){const d=h.data||{},w=window.__weapons&&window.__weapons.equipped?window.__weapons.equipped(h.id):null;
  o.push({b:`Hero — ${h.name}`,t:`${d.role||""} · dasar HP ${d.hp} · ATK ${d.atk} · DEF ${d.def} · SPD ${d.speed}`+(w?(w.id==="ea"?` · Senjata: ${w.name} — ATK +12% · Magic Damage +20% · Crit Rate +12% · pasif Retakan Dimensi + aktif Rupture Vortex`:` · Senjata: ${w.name} (skill aktif, bukan stat pasif)`):"")})}
 o.push({b:"Kartu",t:c.cards.length?c.cards.map(k=>`${k.name}: ${k.txt}`).join("\n"):"Tidak ada kartu terpasang."});
 o.push({b:"Pet",t:p.id?`${p.name} Lv.${p.lv} — ${p.desc}`:"Tidak ada pet terpasang."});
 return o}

/* ---------- render ---------- */
function render(){
 if(!root||root.classList.contains("hidden"))return;
 const g=game();
 if(!g||!g.heroes||!g.heroes.length){bodyEl.replaceChildren(el("p","ts-note","Stat hero belum tersedia. Mulai atau muat game terlebih dahulu."));return}
 const list=g.heroes,c=ctx();
 if(tab!=="party"&&!list.some(h=>h.id===tab))tab="party";
 tabsEl.replaceChildren();
 const mk=(id,label)=>{const b=el("button","btn",label);b.type="button";b.setAttribute("role","tab");b.setAttribute("aria-selected",String(tab===id));b.onclick=()=>{tab=id;render()};tabsEl.append(b)};
 mk("party","Party");for(const h of list)mk(h.id,h.name);
 const frag=document.createDocumentFragment();
 if(c.stale)frag.append(el("p","ts-note","Deck kartu berubah sejak run terakhir: kartu baru berlaku mulai run berikutnya. Angka di bawah = stat hero saat ini."));
 const rows=tab==="party"?rowsParty(list,c):rowsHero(heroStats(list.find(h=>h.id===tab),c),c);
 for(const r of rows){const e=el("div","ts-row"),t=el("div","ts-top");t.append(el("span","ts-lb",r.l),el("span","ts-val",r.v));e.append(t,el("div","ts-dt",r.t));frag.append(e)}
 frag.append(el("div","ts-sec","Sumber bonus"));
 for(const s of sources(list,c)){const e=el("div","ts-src");e.append(el("b",null,s.b));const lines=s.t.split("\n");lines.forEach((ln,i)=>{if(i)e.append(document.createElement("br"));e.append(document.createTextNode(ln))});frag.append(e)}
 const sc=bodyEl.scrollTop;bodyEl.replaceChildren(frag);bodyEl.scrollTop=sc}

/* ---------- buka / tutup ---------- */
function open(){
 if(!root||!root.classList.contains("hidden"))return;
 const g=game();
 if(g&&g.state==="playing"&&typeof g.pause==="function"){g.pause();paused=true}
 root.classList.remove("hidden");render();clearInterval(timer);timer=setInterval(tickUI,400);
 const f=root.querySelector(".ts-tabs .btn");f&&f.focus()}
function close(resume){
 if(!root||root.classList.contains("hidden"))return;
 root.classList.add("hidden");clearInterval(timer);timer=0;
 const g=game();if(paused){paused=false;if(resume!==false&&g&&g.state==="paused"&&typeof g.resume==="function")g.resume()}}
function tickUI(){
 const g=game();
 /* bila game sudah lanjut / berakhir di luar menu ini (mis. Esc), tutup tanpa memaksa resume */
 if(paused&&g&&g.state!=="paused"){close(false);return}
 render()}
const toggle=()=>root.classList.contains("hidden")?open():close();

/* ---------- DOM ---------- */
function mount(){
 root=el("section","screen hidden");root.id="screen-stats";root.setAttribute("role","dialog");root.setAttribute("aria-label","Total Stats");
 const card=el("div","card ts-card");card.append(el("h2",null,"Total Stats"));
 tabsEl=el("div","ts-tabs");tabsEl.setAttribute("role","tablist");bodyEl=el("div","ts-body");
 const x=el("button","btn ghost","Tutup");x.type="button";x.onclick=()=>close();
 card.append(tabsEl,bodyEl,x);root.append(card);document.body.append(root);
 const hud=$("hud");
 if(hud&&!$("btn-stats")){const b=el("button","panel icon-btn","ST");b.id="btn-stats";b.type="button";b.setAttribute("aria-label","Total Stats");b.dataset.sfx="ui_click";b.onclick=toggle;hud.append(b)}
 const mkb=(id,ref)=>{const r=$(ref);if(!r||$(id))return;const b=el("button","btn ghost","Total Stats");b.id=id;b.type="button";b.dataset.sfx="ui_click";b.onclick=open;r.before(b)};
 mkb("btn-stats-title","btn-howto");mkb("btn-stats-pause","btn-settings-pause");
 addEventListener("keydown",e=>{
  if(e.code==="Escape"&&!root.classList.contains("hidden")){close(false);return}   /* game sendiri meng-resume bila ia yang di-pause */
  if(e.code==="KeyI"&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||"")){
   const g=game(),others=[...document.querySelectorAll(".screen:not(.hidden)")].filter(s=>s!==root&&s.id!=="screen-pause");
   if(!root.classList.contains("hidden")){e.preventDefault();close()}
   else if(!others.length&&g&&(g.state==="playing"||g.state==="paused"||g.state==="title")){e.preventDefault();open()}}});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
window.__totalStats={open,close,toggle,compute:()=>{const g=game();if(!g)return null;const c=ctx();return g.heroes.map(h=>heroStats(h,c))}};
})();
});

/* >>> blok #33 [gilgamesh-design] */
HC.add(33,"gilgamesh-design",function(){
/* ===== HERO BARU — GILGAMESH, KING OF HEROES · PHASE 1: DESIGN =====
   Modul desain mandiri (BELUM terhubung ke game: mekanik = Phase 2, sistem hero 4 slot = Phase 3, integrasi = Phase 4).
   Format sprite sama dengan hero lama (Dungeon_Character.png): kotak 16x16, outline #25131a, 2 frame (A/B) per pose dasar.
   API: window.__gilDesign = { SPEC, PAL, POSES, frame(pose,t), draw(ctx,x,y,pose,t,opt), gate(ctx,x,y,t,k), portrait(ctx,w), sheet(canvas) } */
(()=>{
"use strict";
const R=Math.round,TAU=Math.PI*2;

/* ---------- IDENTITAS ---------- */
const SPEC={
 id:"gilgamesh",name:"Gilgamesh",title:"King of Heroes",role:"Mage",roleLabel:"Arsenal Caster (Ranged DPS)",
 color:"#f2c14e",glow:"255,208,90",                       /* warna HUD / border kartu hero */
 concept:"Raja Uruk gaya kasual: rambut biru runcing, mata biru, kemeja putih berkerah dengan kancing, celana gelap. Bertarung dengan senjata yang keluar dari portal (Gate of Babylon) di sekelilingnya.",
 silhouette:"Rambut biru runcing + kemeja putih berkerah (beda dari Mage bertopi lebar & Assassin berkerudung).",
 size:{frame:[16,16],hitbox:4,heightPx:15,hudPortrait:[32,32]},
 anim:{idle:{frames:8,fps:6},walk:{frames:6,fps:13},attack:{frames:5,dur:.3},skill:{frames:6,dur:.5},ult:{frames:6,dur:.6},hold:{frames:4,fps:6},cast:{dur:.3},hurt:{dur:.2},death:{dur:.7}},
 sheetColumn:"kolom baru setelah kolom hero lama (diputuskan di Phase 4)",
 notes:["Basic attack (Phase 2): senjata melesat dari portal emas kecil di samping bahu.","Skill (Phase 2): portal besar di atas kepala, hujan senjata.","Efek aditif: emas hangat (255,208,90); portal: emas + inti ungu gelap."]
};
const PAL={
 o:"#25131a",                       /* outline (sama dengan hero lama) */
 G:"#f2c14e",g:"#c78a12",L:"#fff0a0",   /* emas: portal Gate of Babylon & gesper */
 s:"#e1a171",h:"#c48c64",               /* kulit: dasar / bayangan */
 e:"#35c8ff",E:"#1457c8",               /* mata biru: atas / bawah */
 H:"#2f6bff",J:"#1d3f9e",I:"#7ab8ff",   /* rambut biru: dasar / bayangan / sorot */
 W:"#f4f7ff",S:"#b4c0dd",b:"#2b3a67",   /* kemeja: dasar / bayangan / kancing */
 k:"#2d3045",d:"#4a4f6e",n:"#6b4330",   /* sabuk & celana, sepatu */
 w:"#ffffff",p:"#6a2bd1"                /* putih, ungu portal */
};
/* ---------- PETA PIKSEL 16x16 ('.'=outline, ' '=kosong) ---------- */
const BASE=[
"    .  ..  .    ",
"   .H..HH..H.   ",
"  .HIHHIIHHHH.  ",
"  .HIIHHHHHHH.  ",
"  .HHHHsHHsHH.  ",
"  .JHsessesHJ.  ",
"  .JHsEssEsHJ.  ",
"   .JhsssshJ.   ",
"    .SWhhWS.    ",
"  ..WWWssWWW..  ",
" .WWS.WWbW.SWW. ",
" .WWS.WWSW.SWW. ",
" .ss..WWbW..ss. ",
"    .kkGGkk.    ",
"    .dk..kd.    ",
"    .nn..nn.    "];
const A_LEGS=["    .kkGGkk.    ",
"   .dk.  .kd.   ",
"   .nn.  .nn.   "];
const B_LEGS=["    .kkGGkk.    ",
"     .dkkd.     ",
"     .nnnn.     "];
const rowsOf=(a,legs)=>a.slice(0,13).concat(legs);
const POSES={
 idle:[BASE,BASE.map((r,i)=>i===1?"   .H.HH..H.    ":r)],       /* frame B: poni sedikit bergoyang */
};
POSES.walk=[rowsOf(BASE,A_LEGS),rowsOf(BASE,B_LEGS)];
/* cast: tangan kanan terangkat memanggil portal; lengan bawah kanan dihapus */
const castRows=BASE.map(r=>r.split(""));
const put=(g,x,y,c)=>{if(g[y]&&x>=0&&x<16)g[y][x]=c};
for(let y=10;y<=12;y++)for(let x=11;x<16;x++)put(castRows,x,y," ");
[[13,5,"."],[14,5,"."],[12,6,"."],[13,6,"s"],[14,6,"s"],[15,6,"."],[12,7,"."],[13,7,"W"],[14,7,"S"],[15,7,"."],[12,8,"W"],[13,8,"W"],[14,8,"."],[11,9,"W"],[12,9,"S"],[13,9,"."]].forEach(a=>put(castRows,...a));
POSES.cast=[castRows.map(r=>r.join("")),castRows.map(r=>r.join(""))];
/* hurt: sama dengan idle (flash putih diberikan saat gambar); dead: berbaring */
const DEAD=[
"                ",
"                ",
"                ",
"                ",
"                ",
"                ",
"                ",
"                ",
"                ",
"                ",
"                ",
"  ...           ",
"  .HH........   ",
" .HIHsssWWSWkk. ",
" .HHJhssWWWWkkn.",
"  ............  "];
POSES.dead=[DEAD,DEAD];
/* ---------- ANIMASI v2 (lebih hidup): idle napas+kedip+rambut, jalan 6 frame, serangan dasar, skill, ultimate ----------
   Semua frame diturunkan dari BASE (identitas desain tetap). Lembar sprite "gil_sprite": baris 0 idle(8) · 1 walk(6) · 2 attack(5) · 3 skill(6) · 4 ult(6) · 5 hold(4) · 6 cast(2, kompatibilitas) */
POSES.idle=[["    .  ..  .    ", "   .H..HH..H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWWW..  ", " .WWS.WWbW.SWW. ", " .WWS.WWSW.SWW. ", " .ss..WWbW..ss. ", "    .kkGGkk.    ", "    .dk..kd.    ", "    .nn..nn.    "],
["    .  ..   .   ", "   .H..HH..H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWWW..  ", " .WWS.WWbW.SWW. ", " .WWS.WWSW.SWW. ", " .ss..WWbW..ss. ", "    .kkGGkk.    ", "    .dk..kd.    ", "    .nn..nn.    "],
["                ", "   .   ..  .    ", "   .H.HH...H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWWW..  ", " .WWS.WWbW.SWW. ", " .ss..WWbW..ss. ", "    .kkGGkk.    ", "    .dk..kd.    ", "    .nn..nn.    "],
["                ", "   .   ..  .    ", "   .H.HH...H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWWW..  ", " .WWS.WWbW.SWW. ", " .ss..WWbW..ss. ", "    .kkGGkk.    ", "    .dk..kd.    ", "    .nn..nn.    "],
["                ", "    .  ..  . .  ", "   .H..HH..H.H. ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWWW..  ", " .WWS.WWbW.SWW. ", " .ss..WWbW..ss. ", "    .kkGGkk.    ", "    .dk..kd.    ", "    .nn..nn.    "],
["    .  ..  . .  ", "   .H..HH..H.H. ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWWW..  ", " .WWS.WWbW.SWW. ", " .WWS.WWSW.SWW. ", " .ss..WWbW..ss. ", "    .kkGGkk.    ", "    .dk..kd.    ", "    .nn..nn.    "],
["    .  ..   .   ", "   .H..HH..H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHssssssHJ.  ", "  .JHEssssEHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWWW..  ", " .WWS.WWbW.SWW. ", " .WWS.WWSW.SWW. ", " .ss..WWbW..ss. ", "    .kkGGkk.    ", "    .dk..kd.    ", "    .nn..nn.    "],
["  .   ..   .    ", "  .H..HH...H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWWW..  ", " .WWS.WWbW.SWW. ", " .WWS.WWSW.SWW. ", " .ss..WWbW..ss. ", "    .kkGGkk.    ", "    .dk..kd.    ", "    .nn..nn.    "]];
POSES.walk=[["    .  ..   .   ", "   .H..HH..H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWWW..  ", " .WWS.WWbW.SWW. ", " .ss..WWSW..ss. ", "     .WWbW.     ", "    .kkGGkk.    ", "   .dk.  .kd.   ", "   .nn.  .nn.   "],
["    .  ..  .    ", "   .H..HH..H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWWW..  ", " .WWS.WWbW.SWW. ", " .WWS.WWSW.SWW. ", " .ss..WWbW..ss. ", "    .kkGGkk.    ", "    .dk..kd.    ", "    .nn. .nn.   "],
["   .   ..  .    ", "   .H.HH...H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWWW..  ", " .WWS.WWbW.SWW. ", " .WWS.WWSW.SWW. ", " .WWS.WWbW.SWW. ", " .ss.kkGGkk.ss. ", "     .dkkd.     ", "     .nnnn.     "],
["    .  ..  . .  ", "   .H..HH..H.H. ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWWW..  ", " .WWS.WWbW.SWW. ", " .ss..WWSW.SWW. ", " .ss..WWbW..ss. ", "    .kkGGkk.    ", "   .dk.  .kd.   ", "   .nn.  .nn.   "],
["    .  ..  .    ", "   .H..HH..H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWWW..  ", " .WWS.WWbW.SWW. ", " .WWS.WWSW.SWW. ", " .ss..WWbW..ss. ", "    .kkGGkk.    ", "    .dk..kd.    ", "   .nn. .nn.    "],
["  .   ..   .    ", "  .H..HH...H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWWW..  ", " .WWS.WWbW.SWW. ", " .WWS.WWSW.SWW. ", " .WWS.WWbW.SWW. ", " .ss.kkGGkk.ss. ", "     .dkkd.     ", "     .nnnn.     "]];
POSES.attack=[["                ", "   .   ..  .    ", "   .H.HH...H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWW..   ", " .WWS.WWbW.SW.  ", " .ss..WWbW..s.  ", "    .kkGGkk     ", "    .dk..kd.    ", "    .nn..nn.    "],
["                ", "   .   ..  .    ", "   .H.HH...H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .Jhssssh  .. ", "    .SWhhWS .ss.", "  ..WWWssWW .WS.", " .WWS.WWbW. WW. ", " .ss..WWbW.     ", "    .kkGGkk     ", "    .dk..kd.    ", "    .nn..nn.    "],
["    .  ..  . .  ", "   .H..HH..H.H. ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS     ", "  ..WWWssWW.....", " .WWS.WWbW.SWWss", " .WWS.WWSW.SSWss", " .ss..WWbW......", "    .kkGGkk     ", "    .dk..kd.    ", "    .nn..nn.    "],
["    .  ..   .   ", "   .H..HH..H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS     ", "  ..WWWssWW.....", " .WWS.WWbW.SWWss", " .WWS.WWSW.SSWss", " .ss..WWbW......", "    .kkGGkk     ", "    .dk..kd.    ", "    .nn..nn.    "],
["    .  ..  .    ", "   .H..HH..H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .Jhssssh  .. ", "    .SWhhWS .ss.", "  ..WWWssWW .WS.", " .WWS.WWbW. WW. ", " .WWS.WWSW.WS.  ", " .ss..WWbW.     ", "    .kkGGkk     ", "    .dk..kd.    ", "    .nn..nn.    "]];
POSES.skill=[["                ", "   .   ..  .    ", "   .H.HH...H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .Jhssssh  .. ", "    .SWhhWS .ss.", "  ..WWWssWW .WS.", " .WWS.WWbW. WW. ", " .ss..WWbW.     ", "    .kkGGkk     ", "    .dk..kd.    ", "    .nn..nn.    "],
["    .  ..   .   ", "   .H..HH..H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .Jhssssh  .. ", "    .SWhhWS .ss.", "  ..WWWssWW .WS.", " .WWS.WWbW. WW. ", " .WWS.WWSW.WS.  ", " .ss..WWbW.     ", "    .kkGGkk     ", "    .dk..kd.    ", "    .nn..nn.    "],
["    .  ..  . .  ", "   .H..HH..H.H. ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsesses  .. ", "  .JHsEssEs .ss.", "   .Jhssssh .WS.", "    .SWhhWS WW. ", "  ..WWWssWWWS.  ", " .WWS.WWbW.     ", " .WWS.WWSW.     ", " .ss..WWbW.     ", "    .kkGGkk     ", "     .dkkd.     ", "     .nnnn.     "],
["  .   ..   .    ", "  .H..HH...H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.w ", "  .HHHHsHHsHHp p", "  .JHsesses  .. ", "  .JHsEssEs .ss.", "   .Jhssssh .WS.", "    .SWhhWS WW. ", "  ..WWWssWWWS.  ", " .WWS.WWbW.     ", " .WWS.WWSW.     ", " .ss..WWbW.     ", "    .kkGGkk     ", "    .dk..kd.    ", "     .n..n.     "],
["    .  ..  . .  ", "   .H..HH..H.H. ", "  .HIHHIIHHHH.w ", "  .HIIHHHHHHp. p", "  .HHHHsHHsHH.w ", "  .JHsesses  .. ", "  .JHsEssEs .ss.", "   .Jhssssh .WS.", "    .SWhhWS WW. ", "  ..WWWssWWWS.  ", " .WWS.WWbW.     ", " .WWS.WWSW.     ", " .ss..WWbW.     ", "    .kkGGkk     ", "    .dk..kd.    ", "     .n..n.     "],
["    .  ..   .   ", "   .H..HH..H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS     ", "  ..WWWssWW.....", " .WWS.WWbW.SWWss", " .WWS.WWSW.SSWss", " .ss..WWbW......", "    .kkGGkk     ", "    .dk..kd.    ", "    .nn..nn.    "]];
POSES.ult=[["                ", "   .   ..  .    ", "   .H.HH...H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWW..   ", " .WWS.WWbW.SW.  ", " .WWS.WWbW..s.  ", " .ss.kkGGkk     ", "    .dk..kd.    ", "    .nn..nn.    "],
["                ", "   .   ..  .    ", "   .H.HH...H.   ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", "   .JhsssshJ.   ", "    .SWhhWS.    ", "  ..WWWssWWW..  ", " .WWS.WWbW.SWW. ", " .ss..WWbW..ss. ", "    .kkGGkk.    ", "    .dk..kd.    ", "    .nn..nn.    "],
["    .  ..  . .  ", "   .H..HH..H.H. ", "  .HIHHIIHHHH.  ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", "  .JHsessesHJ.  ", "  .JHsEssEsHJ.  ", " ..  hssssh  .. ", ".ss. SWhhWS .ss.", ".WW. WWssWW .WS.", " .WW .WWbW. WW. ", "  .WW.WWSW.WS.  ", "     .WWbW.     ", "     kkGGkk     ", "     .dkkd.     ", "     .nnnn.     "],
["    .  ..  . .  ", "   .H..HH..H.H. ", "  .HIHHIIHHHH.  ", " w.HIIHHHHHHH.w ", "  .HHHHsHHsHH.  ", " ..  sesses  .. ", ".ss. sEssEs .ss.", ".WW. hssssh .WS.", " .WW SWhhWS WW. ", "  .WWWWssWWWS.  ", "     .WWbW.     ", "     .WWSW.     ", "     .WWbW.     ", "     kkGGkk     ", "     .dkkd.     ", "     .nnnn.     "],
["  .   ..   .    ", "  .H..HH...H.   ", " w.HIHHIIHHHH.w ", "  .pIIHHHHHHp.  ", " p.HHHHsHHsHH.p ", " ..  sesses  .. ", ".ss. sEssEs .ss.", ".WW. hssssh .WS.", " .WW SWhhWS WW. ", "  .WWWWssWWWS.  ", "     .WWbW.     ", "     .WWSW.     ", "     .WWbW.     ", "     kkGGkk     ", "    .dk..kd.    ", "     .n..n.     "],
["    .  ..  . .  ", " w .H..HH..H.Hw ", "  pHIHHIIHHHHp  ", "p .HIIHHHHHHH. p", "  .HHHHsHHsHH.  ", " ..  sesses  .. ", ".ss. sEssEs .ss.", ".WW. hssssh .WS.", " .WW SWhhWS WW. ", "  .WWWWssWWWS.  ", "     .WWbW.     ", "     .WWSW.     ", "     .WWbW.     ", "     kkGGkk     ", "    .dk..kd.    ", "     .n..n.     "]];
POSES.hold=[["    .  ..  . .  ", "   .H..HH..H.H. ", " w.HIHHIIHHHH.w ", "  .pIIHHHHHHp.  ", "  .HHHHsHHsHH.  ", " ..  sesses  .. ", ".ss. sEssEs .ss.", ".WW. hssssh .WS.", " .WW SWhhWS WW. ", "  .WWWWssWWWS.  ", "     .WWbW.     ", "     .WWSW.     ", "     .WWbW.     ", "     kkGGkk     ", "    .dk..kd.    ", "     .n..n.     "],
["  .   ..   .    ", " w.H..HH...H. w ", "  .HIHHIIHHHHp  ", "p .HIIHHHHHHH. p", "  .HHHHsHHsHH.  ", " ..  sesses  .. ", ".ss. sEssEs .ss.", ".WW. hssssh .WS.", " .WW SWhhWS WW. ", "  .WWWWssWWWS.  ", "     .WWbW.     ", "     .WWSW.     ", "     .WWbW.     ", "     kkGGkk     ", "    .dk..kd.    ", "     .n..n.     "],
["    .  ..   .   ", "   wH..HH..Hw   ", " p.HIHHIIHHHH.p ", "  .HIIHHHHHHH.  ", "  .HHHHsHHsHH.  ", " ..  sesses  .. ", ".ss. sEssEs .ss.", ".WW. hssssh .WS.", " .WW SWhhWS WW. ", "  .WWWWssWWWS.  ", "     .WWbW.     ", "     .WWSW.     ", "     .WWbW.     ", "     kkGGkk     ", "    .dk..kd.    ", "     .n..n.     "],
["   .   ..  .    ", "  p.H.HH...H.   ", "p .HIHHIIHHHH. p", " w.HIIHHHHHHH.w ", "  .HHHHsHHsHH.  ", " ..  sesses  .. ", ".ss. sEssEs .ss.", ".WW. hssssh .WS.", " .WW SWhhWS WW. ", "  .WWWWssWWWS.  ", "     .WWbW.     ", "     .WWSW.     ", "     .WWbW.     ", "     kkGGkk     ", "    .dk..kd.    ", "     .n..n.     "]];
POSES.cast=[POSES.skill[2],POSES.skill[3]];
POSES.hurt=POSES.idle;

/* ---------- gambar ---------- */
function frame(pose,t){const p=POSES[pose]||POSES.idle,fps=(SPEC.anim[pose]&&(SPEC.anim[pose].fps||(SPEC.anim[pose].dur&&SPEC.anim[pose].frames/SPEC.anim[pose].dur)))||2;return p[Math.floor((t||0)*fps)%p.length]}
function draw(c,x,y,pose,t,o){
 o=o||{};const m=frame(pose,t),sc=o.scale||1,bob=pose==="idle"?R(Math.sin((t||0)*2.2)*.6):0;
 c.save();c.translate(R(x),R(y));if(o.flip)c.scale(-1,1);
 for(let j=0;j<16;j++)for(let i=0;i<16;i++){const ch=m[j][i];if(ch===" ")continue;
  c.fillStyle=o.flash?"#ffffff":(ch==="."?PAL.o:PAL[ch]||PAL.o);c.fillRect((i-8)*sc,(j-15+(j<12?bob:0))*sc,sc,sc)}
 c.restore()}
/* Gate of Babylon: portal emas berputar + ujung senjata; k = 0..1 (buka) */
function gate(c,x,y,t,k,o){
 o=o||{};k=k==null?1:k;if(window.__gilFx)return window.__gilFx.gate(c,x,y,o.r||6,k,o.weapon!==false);const r=(o.r||6)*k+.01;if(r<.5)return;
 c.save();c.translate(R(x),R(y));
 const gr=c.createRadialGradient(0,0,0,0,0,r+3);gr.addColorStop(0,"rgba(255,208,90,.55)");gr.addColorStop(1,"rgba(255,208,90,0)");
 c.globalCompositeOperation="lighter";c.fillStyle=gr;c.fillRect(-r-3,-r-3,(r+3)*2,(r+3)*2);c.globalCompositeOperation="source-over";
 c.fillStyle=PAL.o;c.beginPath();c.ellipse(0,0,r*.72+1,r+1,0,0,TAU);c.fill();               /* outline */
 c.fillStyle="#1a0a2e";c.beginPath();c.ellipse(0,0,r*.72,r,0,0,TAU);c.fill();                /* inti gelap */
 c.fillStyle=PAL.p;c.beginPath();c.ellipse(0,0,r*.4,r*.62,0,0,TAU);c.fill();
 for(let i=0;i<10;i++){const a=i*TAU/10+(t||0)*2.4,rx=r*.72,ry=r;                           /* cincin emas berputar */
  c.fillStyle=i%2?PAL.G:PAL.L;c.fillRect(R(Math.cos(a)*rx)-.5,R(Math.sin(a)*ry)-.5,1.5,1.5)}
 if(o.weapon!==false&&k>.6){c.fillStyle=PAL.L;c.fillRect(R(r*.3),-1,R(r*.9),1);c.fillStyle=PAL.G;c.fillRect(R(r*.3),0,R(r*.9),1);c.fillStyle=PAL.L;c.fillRect(R(r*1.2),-1,2,2)}  /* ujung pedang keluar */
 c.restore()}
function portrait(c,w){ /* potret HUD: kepala+bahu diperbesar, w px persegi */
 w=w||32;const s=w/12;c.save();c.imageSmoothingEnabled=false;c.fillStyle="#2a1a3d";c.fillRect(0,0,w,w);
 const m=POSES.idle[0];for(let j=0;j<12;j++)for(let i=2;i<14;i++){const ch=m[j][i];if(ch===" ")continue;c.fillStyle=ch==="."?PAL.o:PAL[ch]||PAL.o;c.fillRect(Math.floor((i-2)*s),Math.floor(j*s),Math.ceil(s),Math.ceil(s))}
 c.restore()}

/* ---------- LEMBAR DESAIN (preview) ---------- */
function sheet(cv){
 const S=8,W=cv.width=860,H=cv.height=470,c=cv.getContext("2d");c.imageSmoothingEnabled=false;
 c.fillStyle="#120b1e";c.fillRect(0,0,W,H);c.fillStyle="#2a1a3d";c.fillRect(8,8,W-16,H-16);
 c.fillStyle=SPEC.color;c.font="bold 20px monospace";c.fillText("GILGAMESH — KING OF HEROES",20,34);
 c.fillStyle="#ecd9ae";c.font="12px monospace";c.fillText("Role: Mage · Arsenal Caster (Ranged DPS) · Fase 1: DESIGN",20,52);
 const poses=[["idle A",["idle",0]],["idle B",["idle",.5]],["walk A",["walk",0]],["walk B",["walk",.17]],["cast",["cast",0]],["dead",["dead",0]]];
 poses.forEach((p,i)=>{const x=24+i*138,y=64;c.fillStyle="#3b2656";c.fillRect(x,y,16*S+8,16*S+8);
  draw(c,x+4+8*S,y+4+15*S,p[1][0],p[1][1],{scale:S});c.fillStyle="#ecd9ae";c.font="11px monospace";c.fillText(p[0],x+4,y+16*S+22);if(p[0]==="cast")gate(c,x+16*S-2,y+30,.3,1,{r:12})});
 /* skala vs hero lama */
 c.fillStyle="#ecd9ae";c.font="11px monospace";c.fillText("Skala 1x (16x16) & 3x:",24,250);
 draw(c,40,280,"idle",0,{scale:1});draw(c,80,300,"idle",0,{scale:3});draw(c,160,300,"idle",.5,{scale:3,flash:1});draw(c,100,280,"walk",0,{scale:1,flip:true});
 c.fillText("flash hurt",140,258);
 /* portrait & gate */
 c.save();c.translate(260,254);portrait(c,64);c.restore();c.fillStyle="#ecd9ae";c.fillText("potret HUD",260,330);
 for(let i=0;i<4;i++){gate(c,400+i*50,290,.4*i,.35+i*.22,{r:14});}
 c.fillStyle="#ecd9ae";c.fillText("Gate of Babylon (buka 35%→100%)",390,330);
 c.fillStyle=PAL.G;c.fillText("Palet:",24,356);
 Object.entries({o:"outline",G:"emas",g:"emas gelap",L:"sorot",s:"kulit",h:"kulit gelap",e:"mata",H:"rambut",J:"rambut gelap",W:"kemeja",S:"kemeja gelap",k:"celana",b:"kancing",p:"portal"}).forEach(([k,n],i)=>{
  const x=24+(i%6)*136,y=366+Math.floor(i/6)*30;c.fillStyle=PAL[k];c.fillRect(x,y,22,18);c.strokeStyle="#000";c.strokeRect(x+.5,y+.5,22,18);c.fillStyle="#ecd9ae";c.fillText(PAL[k].slice(1)+" "+n,x+26,y+13)});
 c.fillStyle="#ecd9ae";c.fillText(SPEC.silhouette.slice(0,92),24,440);c.fillText(SPEC.silhouette.slice(92),24,454)}
window.__gilDesign={SPEC,PAL,POSES,frame,draw,gate,portrait,sheet};
})();
});

/* >>> blok #34 [gilgamesh-mechanic] */
HC.add(34,"gilgamesh-mechanic",function(){
/* ===== HERO BARU — GILGAMESH · PHASE 2: MECHANIC (+ ULTIMATE) · aktif di Phase 4 =====
   Modul mandiri: basic attack + skill unik + ultimate + Gate Chain. Terhubung ke game di Phase 4 (castSkill, __tag.ultimate, chainStrike). Memakai API game yang sudah ada saja
   (game.projectiles, game.damageEnemy, game.fx, game.events "shoot"), jadi pet/kartu/crit tetap berlaku otomatis.

   BASIC ATTACK — ARSENAL VOLLEY (ranged, bidik otomatis seperti Mage)
     · Pedang emas melesat dari portal kecil di samping bahu: 0.85×ATK, cd 0.70 dtk, kecepatan 190, jangkauan 140.
     · Setiap serangan ke-3 = TRIPLE GATE: 2 pedang tambahan menyebar ±16° (0.70×ATK tiap pedang).
       Siklus 3 serangan = 0.85+0.85+(0.85+0.70+0.70) = 3.95×ATK dalam 2.1 dtk.
   SKILL — GATE OF BABYLON: RAIN OF TREASURES
     · Biaya 35 energi · cooldown 10 dtk. Portal besar terbuka di atas area (radius 42 px) di sekitar musuh terdekat
       (≤130 px, jika tidak ada: 50 px di depan). Setelah 0.35 dtk, 7 senjata jatuh berurutan tiap 0.17 dtk;
       tiap senjata memilih musuh acak di area (atau titik acak), jatuh 0.35 dtk (ada lingkaran peringatan),
       dan meledak radius 15 px: 0.75×ATK ke semua musuh di radius. Total maks 5.25×ATK (tiap musuh kena
       sebanyak senjata yang mendarat di dekatnya); durasi total ±1.6 dtk. Bisa menembus boss (tanpa pengali boss).
   ULTIMATE — TREASURY OF THE KING (gauge ULT 100%, tombol L; sama seperti ulti hero lain: gauge reset ke 0, kebal 1.6 dtk)
     · 8 Gate Babylonia terbuka berderet seperti lengkung di langit area (radius 72 px) di sekitar kerumunan musuh
       terpadat (≤150 px; jika tidak ada: 60 px di depan). Gate terbuka bergantian tiap 0.1 dtk.
     · Setelah 0.9 dtk, 20 senjata ditembakkan bergiliran tiap 0.12 dtk (urutan gate diacak): tiap senjata menargetkan musuh
       acak di area (atau titik acak), jatuh 0.3 dtk, meledak radius 17 px: 0.70×ATK.
     · Penutup KING'S JUDGEMENT: gate raksasa di tengah menjatuhkan satu pedang besar: radius 40 px, 3.5×ATK, knockback kuat.
       Total maks 14.0 + 3.5 = 17.5×ATK per musuh (Meteor Storm Mage: 16.8×ATK) · durasi ±4.4 dtk · luas area jauh lebih besar.
   STAT DASAR (role Mage): HP 80 · ATK 20 · DEF 2 · SPD 64 (Mage lama: 70/22/1/66). */
(()=>{
"use strict";
const R=Math.round,TAU=Math.PI*2,rnd=Math.random;
const MM=h=>window.__eaMech?window.__eaMech.mm(h):1;   /* Magic Damage Ea (=1 bila Ea tidak dipakai) */
const DATA={gilgamesh:{name:"Gilgamesh",role:"Arsenal Caster",color:"#8a6cff",hp:80,atk:20,def:2,speed:64,r:4,
 attack:{type:"projectile",mult:.85,dur:.3,cd:.7,windup:.12,moveSlow:.55,speed:190,range:140,hitR:3,kb:40,color:"#bfe9ff",glow:"#8a6cff",assist:{range:140,cone:Math.PI}},
 ai:{style:"ranged",engage:150,leash:160,keepMin:55,keepMax:100,attackRange:120,retreatHp:.3,slotTol:14}}};
const SKILL={name:"Gate of Babylon",short:"Gate",cost:35,cd:10,color:"#8a6cff"};
const CFG={
 triple:{every:3,mult:.7,spread:.28},
 ult:{range:150,fallback:60,R:72,gates:8,gateEvery:.1,start:.9,count:20,every:.12,fall:.3,hitR:17,mult:.7,kb:110,
  fin:{at:3.5,open:.4,fall:.45,R:40,mult:3.5,kb:200},invuln:1.6,castT:.6,gateY:78,arch:14},
 rain:{castT:.5,range:130,fallback:50,R:42,count:7,open:.35,every:.17,fall:.35,hitR:15,mult:.75,kb:90,rise:100}};
const SPEC={DATA,SKILL,CFG,
 balance(){const M=window.__gilDesign?null:null;
  const g=DATA.gilgamesh,a=g.attack,cyc=(a.mult*2+(a.mult+CFG.triple.mult*2))/(3*a.cd);
  const mage=22*(1/.62),gil=g.atk*cyc,burst=22*2.4/5,rain=g.atk*CFG.rain.mult*CFG.rain.count/SKILL.cd;
  return{basicDpsGil:+gil.toFixed(1),basicDpsMage:+mage.toFixed(1),skillDpsGil:+rain.toFixed(1),skillDpsMage:+burst.toFixed(1),
   perCycleMult:+(a.mult*2+a.mult+CFG.triple.mult*2).toFixed(2),rainMaxMult:+(CFG.rain.mult*CFG.rain.count).toFixed(2),ultMaxMult:+(CFG.ult.mult*CFG.ult.count+CFG.ult.fin.mult).toFixed(2),ultMageMult:16.8}}};

/* ---------- runtime ---------- */
let G=null,flashes=[],rains=[],ults=[],chainFx=[],last=performance.now();
const alive=h=>h&&!h.dead;
const tgts=g=>g.enemies.filter(e=>e.targetable);
function onShoot(ev){
 const h=ev&&ev.hero;if(!h||h.id!=="gilgamesh"||!G)return;
 const g=G,a=h.data.attack,n=h.__gilN=(h.__gilN||0)+1,ang=h.atkState&&h.atkState.dir!=null?h.atkState.dir:h.aim;
 const sx=h.x+Math.cos(ang)*6,sy=h.y+Math.sin(ang)*6,side=h.faceRight?-7:7;
 flashes.push({x:h.x+side,y:h.y-14,t:0,life:.28,k:n%CFG.triple.every===0?1.4:1});
 if(n%CFG.triple.every===0){
  for(const d of[-CFG.triple.spread,CFG.triple.spread])
   g.projectiles.spawn({x:sx,y:sy,angle:ang+d,speed:a.speed,range:a.range,owner:h,mult:CFG.triple.mult,kb:a.kb,color:a.color,glow:a.glow,hitR:a.hitR});
  flashes.push({x:h.x-side,y:h.y-16,t:0,life:.28,k:1.2});
  g.fx.ring(sx,sy-6,"#8a6cff",12,.25)}}
function canCast(h){return alive(h)&&!(h.dashT>0)&&!(G&&G.chain.run>0)&&!(h.skCd>0)&&h.energy>=SKILL.cost}
function cast(g,h,input){
 G=g;if(!canCast(h))return false;
 h.energy-=SKILL.cost;h.skCd=SKILL.cd;h.atkState=null;h.castT=CFG.rain.castT;
 g.events.emit("skill",{hero:h,id:"gilgamesh"});
 const c=CFG.rain;let best=null,bd=c.range;
 for(const e of tgts(g)){const d=Math.hypot(e.x-h.x,e.y-h.y);if(d<bd){bd=d;best=e}}
 const a=h.aimFor?h.aimFor(input||{},c.range,1.6):h.aim;
 const cx=best?best.x:h.x+Math.cos(a)*c.fallback,cy=best?best.y:h.y+Math.sin(a)*c.fallback;
 h.aim=Math.atan2(cy-h.y,cx-h.x);h.faceRight=cx>=h.x;
 g.fx.ring(cx,cy,"#8a6cff",c.R,.5);g.fx.burst(h.x,h.y-8,"#8a6cff",8);g.camera.shake(1.5,.15);
 rains.push({h,cx,cy,t:0,next:0,shots:[],stop:false});
 return true}
function canUlt(g,h){return alive(h)&&g.state==="playing"&&!(g.chain.run>0)&&h.ult>=100&&tgts(g).length>0}
function ultimate(g,h){
 G=g;if(!alive(h)||g.state!=="playing"||g.chain.run>0)return false;
 if(h.ult<100){g.notify("ULT "+Math.floor(h.ult)+"%");return false}
 const E=tgts(g);if(!E.length){g.notify("Tidak ada musuh");return false}
 const c=CFG.ult;h.ult=0;h.atkState=null;h.castT=c.castT;h.flash=1;h.invuln=Math.max(h.invuln,c.invuln);
 g.events.emit("skill",{hero:h,id:"gilgamesh"});g.chain.fl=.14;g.camera.shake(4,.4);g.hitStop=Math.max(g.hitStop,.1);
 g.fx.ring(h.x,h.y,"#8a6cff",30,.6);g.fx.burst(h.x,h.y-8,"#8a6cff",16);
 g.fx.damageNumber(h.x,h.y-30,"TREASURY OF THE KING!","#8a6cff",true);
 /* pusat = musuh dengan tetangga terbanyak dalam radius 60 (kerumunan terpadat) */
 let best=null,bs=-1;
 for(const e of E){if(Math.hypot(e.x-h.x,e.y-h.y)>c.range)continue;let n=0;for(const o of E)if(Math.hypot(o.x-e.x,o.y-e.y)<=60)n++;if(n>bs){bs=n;best=e}}
 const cx=best?best.x:h.x+(h.faceRight?1:-1)*c.fallback,cy=best?best.y:h.y;
 h.aim=Math.atan2(cy-h.y,cx-h.x);h.faceRight=cx>=h.x;
 const gates=[];for(let i=0;i<c.gates;i++){const u=(i/(c.gates-1)-.5)*2;gates.push({x:cx+u*c.R*1.05,y:cy-c.gateY-(1-u*u)*c.arch,at:i*c.gateEvery})}
 const order=gates.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 g.fx.ring(cx,cy,"#8a6cff",c.R,.7);
 ults.push({h,cx,cy,t:0,gates,order,next:0,shots:[],fin:null,stop:false,end:0});
 return true}
function tickUlt(g,dt){
 const c=CFG.ult;
 for(let i=ults.length-1;i>=0;i--){const u=ults[i];u.t+=dt;
  if(!alive(u.h))u.stop=true;
  while(!u.stop&&u.next<c.count&&u.t>=c.start+u.next*c.every){
   const L=tgts(g).filter(e=>Math.hypot(e.x-u.cx,e.y-u.cy)<=c.R+e.r),e=L.length?L[Math.floor(rnd()*L.length)]:null;
   let x,y;if(e){x=e.x+(rnd()*6-3);y=e.y+(rnd()*4-2)}else{const a=rnd()*TAU,d=Math.sqrt(rnd())*c.R;x=u.cx+Math.cos(a)*d;y=u.cy+Math.sin(a)*d}
   const gt=u.gates[u.order[u.next%u.gates.length]];
   u.shots.push({x,y,gx:gt.x,gy:gt.y,t:0,done:false,age:0});u.next++}
  for(const s of u.shots){
   if(!s.done){s.t+=dt;if(s.t>=c.fall){s.done=true;
    let hit=0;for(const e of tgts(g))if(Math.hypot(e.x-s.x,e.y-s.y)<=c.hitR+e.r){g.damageEnemy(e,u.h,c.mult*MM(u.h),c.kb,Math.atan2(e.y-s.y,e.x-s.x));hit++}
    g.fx.ring(s.x,s.y,"#8a6cff",c.hitR+4,.3);g.fx.burst(s.x,s.y-4,"#bfe9ff",hit?7:4);if(hit)g.camera.shake(.8,.08)}}
   else s.age+=dt}
  const f=c.fin;
  if(!u.fin&&u.t>=f.at&&!u.stop)u.fin={t:0,done:false,age:0};
  if(u.fin){const F=u.fin;
   if(!F.done){F.t+=dt;if(F.t>=f.open+f.fall){F.done=true;
    g.fx.ring(u.cx,u.cy,"#bfe9ff",f.R+10,.5);g.fx.ring(u.cx,u.cy,"#8a6cff",f.R,.35);g.fx.burst(u.cx,u.cy-6,"#bfe9ff",20);g.camera.shake(4,.3);g.hitStop=Math.max(g.hitStop,.1);
    for(const e of tgts(g))if(Math.hypot(e.x-u.cx,e.y-u.cy)<=f.R+e.r)g.damageEnemy(e,u.h,f.mult*MM(u.h),f.kb,Math.atan2(e.y-u.cy,e.x-u.cx),true)}}
   else F.age+=dt}
  if((u.stop||u.fin&&u.fin.done&&u.fin.age>.6)&&u.shots.every(s=>s.done&&s.age>.45))ults.splice(i,1)
  else if(u.stop&&!u.fin&&u.shots.every(s=>s.done&&s.age>.45))ults.splice(i,1)}}
function drawUlt(c,g){
 const k=CFG.ult,F=window.__gilFx;
 for(const u of ults){
  const closing=u.fin&&u.fin.done?Math.max(0,1-u.fin.age/.6):1,vis=Math.min(1,u.t/.3)*closing;
  F.circle(c,u.cx,u.cy,k.R,vis,.55);F.vortex(c,u.cx,u.cy,k.R*.8,vis*.7);
  for(const gt of u.gates){const o=Math.min(1,Math.max(0,(u.t-gt.at)/.3))*closing;if(o>0)F.gate(c,gt.x,gt.y,12,o)}
  for(const s of u.shots){
   if(!s.done&&s.t>0){const p=s.t/k.fall,x=s.gx+(s.x-s.gx)*p,y=s.gy+(s.y-s.gy)*p,a=Math.atan2(s.y-s.gy,s.x-s.gx);
    F.circle(c,s.x,s.y,k.hitR*(.5+.5*p),.3+.6*p);F.trail(c,x,y,a,34,.9);F.blade(c,x,y,a,16,2.5,1)}
   else if(s.done)F.boom(c,s.x,s.y,k.hitR+7,s.age/.45,s.x+s.y)}
  if(u.fin){const N=u.fin,f=k.fin;
   if(!N.done){const o=Math.min(1,N.t/f.open),fp=Math.max(0,(N.t-f.open)/f.fall),gy=u.cy-130;
    F.gate(c,u.cx,gy,28,o);F.circle(c,u.cx,u.cy,f.R*(.4+.6*fp),.4+.6*fp,.55);
    for(let i=0;i<3;i++)F.bolt(c,u.cx+(i-1)*24,gy,u.cx+(i-1)*14,u.cy,i+5,fp);
    if(fp>0){const y=gy+(u.cy-gy)*fp;F.pillar(c,u.cx,y,y-gy+10,7,.8);F.blade(c,u.cx,y+4,Math.PI/2,46,7,1)}}
   else{F.boom(c,u.cx,u.cy,f.R,N.age/.6,7);F.pillar(c,u.cx,u.cy,150,10,1-N.age/.6)}}}}
/* GATE CHAIN (Chain Attack): setara Meteor Chain Mage (3.4x di inti r46, 1.4x musuh lain), tanpa heal */
function chain(g,h,ens){
 G=g;let c=null,best=-1;
 for(const e of ens){const n=ens.filter(o=>Math.hypot(o.x-e.x,o.y-e.y)<46).length;if(n>best){best=n;c=e}}
 if(c){
  g.fx.ring(c.x,c.y,"#8a6cff",46,.6);g.fx.ring(c.x,c.y,"#bfe9ff",28,.4);g.fx.burst(c.x,c.y-6,"#8a6cff",16);
  chainFx.push({x:c.x,y:c.y,t:0});
  for(const e of ens)g.damageEnemy(e,h,(Math.hypot(c.x-e.x,c.y-e.y)<=46+e.r?3.4:1.4)*MM(h),150,Math.atan2(e.y-c.y,e.x-c.x),true)}
 g.fx.damageNumber(h.x,h.y-30,"GATE CHAIN!","#8a6cff",true)}
function tick(dt){
 const g=G;if(!g||g.state!=="playing")return;
 for(let i=chainFx.length-1;i>=0;i--){chainFx[i].t+=dt;if(chainFx[i].t>=.9)chainFx.splice(i,1)}
 tickUlt(g,dt);
 for(let i=flashes.length-1;i>=0;i--){flashes[i].t+=dt;if(flashes[i].t>=flashes[i].life)flashes.splice(i,1)}
 const c=CFG.rain;
 for(let i=rains.length-1;i>=0;i--){const r=rains[i];r.t+=dt;
  if(!alive(r.h))r.stop=true;                                   /* caster tewas: tidak ada senjata baru */
  while(!r.stop&&r.next<c.count&&r.t>=c.open+r.next*c.every){
   const L=tgts(g).filter(e=>Math.hypot(e.x-r.cx,e.y-r.cy)<=c.R+e.r),e=L.length?L[Math.floor(rnd()*L.length)]:null;
   let x,y;if(e){x=e.x+(rnd()*6-3);y=e.y+(rnd()*4-2)}else{const a=rnd()*TAU,d=Math.sqrt(rnd())*c.R;x=r.cx+Math.cos(a)*d;y=r.cy+Math.sin(a)*d}
   r.shots.push({x,y,t:0,done:false,spin:rnd()*TAU});r.next++}
  for(const s of r.shots){if(s.done)continue;s.t+=dt;
   if(s.t>=c.fall){s.done=true;s.t=c.fall;s.age=0;
    let hit=0;for(const e of tgts(g))if(Math.hypot(e.x-s.x,e.y-s.y)<=c.hitR+e.r){g.damageEnemy(e,r.h,c.mult*MM(r.h),c.kb,Math.atan2(e.y-s.y,e.x-s.x));hit++}
    g.fx.ring(s.x,s.y,"#8a6cff",c.hitR+4,.3);g.fx.burst(s.x,s.y-4,"#bfe9ff",hit?7:4);if(hit)g.camera.shake(.8,.08)}
   else if(s.age!=null)s.age+=dt}
  for(const s of r.shots)if(s.done)s.age=(s.age||0)+dt;
  if((r.stop||r.next>=c.count)&&r.shots.every(s=>s.done&&s.age>.7))rains.splice(i,1)}}
function drawFx(c){
 const F=window.__gilFx,g=G;if(!g||!F)return;
 c.save();
 for(const f of flashes){const k=Math.min(1,f.t/.08)*(1-Math.max(0,(f.t-.14)/(f.life-.14)));
  F.gate(c,f.x,f.y,4.5*f.k,k)}
 for(const p of g.projectiles.list){if(!p.owner||p.owner.id!=="gilgamesh")continue;
  F.trail(c,p.x,p.y-6,p.angle,24,.9);F.blade(c,p.x+Math.cos(p.angle)*3,p.y-6+Math.sin(p.angle)*3,p.angle,13,2,1)}
 drawUlt(c,g);
 for(const f of chainFx){const o=Math.min(1,f.t/.2)*(f.t>.7?Math.max(0,1-(f.t-.7)/.2):1);
  F.circle(c,f.x,f.y,46,o,.45);F.gate(c,f.x,f.y-80,20,o);
  for(let i=0;i<5;i++){const st=.12+i*.07,p=Math.min(1,Math.max(0,(f.t-st)/.25));if(p<=0)continue;
   const x=f.x+(i-2)*14,y=f.y-80+80*p;
   if(p<1){F.bolt(c,f.x,f.y-80,x,y,i,1);F.blade(c,x,y,Math.PI/2,18,3,1)}else F.boom(c,x,f.y,16,(f.t-st-.25)/.4,i+3)}}
 const cf=CFG.rain;
 for(const r of rains){
  const open=Math.min(1,r.t/cf.open),close=r.next>=cf.count?Math.max(0,1-(r.t-(cf.open+cf.count*cf.every+cf.fall))/.35):1,k=open*Math.min(1,close);
  F.circle(c,r.cx,r.cy,cf.R,k,.55);F.gate(c,r.cx,r.cy-cf.rise*.7,18,k);
  for(const s of r.shots){
   if(!s.done){const u=s.t/cf.fall,y=s.y-(1-u)*cf.rise;
    F.circle(c,s.x,s.y,cf.hitR*(.5+.5*u),.3+.6*u);F.trail(c,s.x,y,Math.PI/2,36,.9);F.blade(c,s.x,y+3,Math.PI/2,18,3,1)}
   else F.boom(c,s.x,s.y,cf.hitR+8,s.age/.7,s.x+s.y)}}
 c.restore()}
function attach(g){
 if(!g||g.__gilMech)return;g.__gilMech=1;G=g;
 g.events.on("shoot",onShoot);
 g.events.on("state",s=>{if(s==="title"||s==="victory"||s==="defeat"){flashes.length=0;rains.length=0;ults.length=0;chainFx.length=0}});
 const od=g.fx.draw.bind(g.fx);g.fx.draw=function(c){od(c);try{drawFx(c)}catch(e){console.error("[gilgamesh]",e)}}}
(function loop(n){requestAnimationFrame(loop);const dt=Math.min(.1,(n-last)/1000);last=n;try{tick(dt)}catch(e){console.error("[gilgamesh]",e)}})(last);
const oi=window.__initTag;window.__initTag=function(g){if(oi)oi(g);try{attach(g)}catch(e){console.error("[gilgamesh] init gagal",e)}};
window.__gilMech={SPEC,DATA,SKILL,CFG,attach,cast,canCast,ultimate,canUlt,chain,balance:SPEC.balance,get rains(){return rains},get ults(){return ults}};
})();
});

/* >>> blok #35 [hero-roster] */
HC.add(35,"hero-roster",function(){
/* ===== HERO SYSTEM (Phase 3) + INTEGRASI GILGAMESH (Phase 4): 4 hero, party 3 dari 4 =====
   Roster: Assassin, Healer, Mage (default, tetap) + Gilgamesh (hero ke-4). Keempatnya langsung tersedia sejak awal (tanpa unlock/gold).
   Pemain memilih TEPAT 3 hero di layar "Pilih Mode"; mengetuk hero yang belum dipilih menggantikan pilihan terlama.
   Urutan party selalu kanonik (Assassin, Healer, Mage, Gilgamesh) sehingga pilihan default = perilaku lama persis.
   Disimpan di kunci BARU localStorage "hc_party_v1" (data save lama tidak disentuh).
   Hook kecil di game: Party.reset (daftar hero), kartu HUD (nama/warna/wajah ikut hero), _t/O/yt/Se (data Gilgamesh),
   castSkill + __tag.ultimate (skill & ultimate Gilgamesh = Phase 4, saat ini tidak aktif). Phase 4: sprite final Gilgamesh (dari __gilDesign) dibuat sebagai sheet "gil_sprite" saat bind(); skill, ultimate, dan Gate Chain aktif. */
(()=>{
const KEY="hc_party_v1",ALL=["assassin","healer","mage","gilgamesh","seele","bronya"],DEF=ALL.slice(0,4),MIN=2,MAX=4;
const INFO={seele:{name:"Seele",role:"Melee DPS",color:"#7a5cff",col:0,isNew:true},bronya:{name:"Bronya",role:"Tactical Support",color:"#4fe8c4",col:0,isNew:true},assassin:{name:"Assassin",role:"Melee DPS",color:"#d4453b",col:1},healer:{name:"Healer",role:"Support Healer",color:"#7dffa8",col:2},
 mage:{name:"Mage",role:"Ranged DPS",color:"#ff9a3c",col:3},gilgamesh:{name:"Gilgamesh",role:"Arsenal Caster",color:"#f2c14e",col:0,isNew:true}};
/* Party 4 hero: semua hero ikut bertarung. Save lama (3 hero) tidak dipakai lagi; kunci "hc_party_v1" tetap sama. */
/* PARTY 2-4 HERO: pemain memilih minimal 2, maksimal 4 hero sebelum dungeon dimulai (layar "Pilih Mode"). Pilihan disimpan (v:3). Default = 4 hero. */
const load=()=>{try{const o=JSON.parse(localStorage.getItem(KEY)||"null");if(o&&o.v===3&&Array.isArray(o.sel)){const s=ALL.filter(i=>o.sel.includes(i));if(s.length>=MIN&&s.length<=MAX)return s}}catch(e){}return DEF.slice()};
let sel=load(),G=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({v:3,sel}))}catch(e){}};
const ro=window.__roster={ALL,DEF,INFO,KEY,
 get sel(){return sel.slice()},
 party(){return ALL.filter(i=>sel.includes(i))},
 MIN,MAX,
 set(next){if(!Array.isArray(next)||next.length<MIN||next.length>MAX||new Set(next).size!==next.length||!next.every(i=>ALL.includes(i)))return false;sel=ALL.filter(i=>next.includes(i));save();ui();return true},
 /* ketuk hero: yang belum dipilih menggantikan pilihan TERLAMA; yang sudah dipilih tidak bisa dilepas (selalu 3) */
 toggle(id){if(!ALL.includes(id))return false;
  if(sel.includes(id)){if(sel.length<=MIN)return "min";sel=sel.filter(i=>i!==id)}else{if(sel.length>=MAX)return "max";sel=ALL.filter(i=>sel.includes(i)||i===id)}
  save();ui();return true},
 bind(g){G=g;sprite(g);window.__nh.register(g);try{if(window.__gilMech)window.__gilMech.attach(g)}catch(e){console.error("[gilgamesh] attach",e)}
  if(g.party&&!g.party.__gw){g.party.__gw=1;const r=g.party.reset.bind(g.party);
   g.party.reset=function(...x){const o=r(...x);for(const h of g.party.heroes)if(h.id==="gilgamesh")castAnim(h);ro.syncCards();return o}}
  ro.syncCards();paint()},
 /* party 2-4 hero: kartu HUD untuk slot yang tidak terpakai disembunyikan */
 syncCards(){try{const n=G&&G.party?G.party.heroes.length:sel.length;document.querySelectorAll("#party .pcard").forEach((el,i)=>{el.style.display=i<n?"":"none"})}catch(e){}},
 /* set animasi Gilgamesh: idle/walk/cast dari sheet "gil_sprite" (sel 16x16: baris 0 idle, 1 walk, 2 cast; kolom = frame A/B) */
 gilSet(){const f=(r,n,fps,loop)=>({image:"gil_sprite",fw:16,fh:16,frames:Array.from({length:n},(_,i)=>[i*16,r*16]),fps,loop:loop!==false,scale:1,anchor:{x:8,y:15}});
  return{placeholderColor:"#f2c14e",tint:null,idle:f(0,8,6),walk:f(1,6,13),attack:f(2,5,16,false),skill:f(3,6,12,false),ult:f(4,6,10,false),hold:f(5,4,6),cast:f(6,2,4)}},
 card(qt,e,h){e.hid=h.id;const d=h.data,a=e.el.querySelector(".pname");if(a)a.textContent=d.name;e.el.style.setProperty("--c",d.color);e.el.setAttribute("aria-label","Pilih "+d.name);
  const cv=e.el.querySelector("canvas");if(cv){const c=cv.getContext("2d");c.clearRect(0,0,16,16);window.__nh.has(h.id)?c.drawImage(window.__nh.img[h.id],0,0,16,16,0,0,16,16):qt.drawFace(cv,h.id,d.color)}},
 skillStub(h){return window.__gilMech?window.__gilMech.cast(h.game,h,{}):false}};
function sprite(g){
 const a=g&&g.assets,D=window.__gilDesign;if(!a||!a.images||!D||a.images.has("gil_sprite"))return;
 const cv=document.createElement("canvas");cv.width=128;cv.height=112;const c=cv.getContext("2d");
 const put=(m,ox,oy)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++){const ch=m[j][i];if(ch===" ")continue;c.fillStyle=ch==="."?D.PAL.o:(D.PAL[ch]||D.PAL.o);c.fillRect(ox+i,oy+j,1,1)}};
 ["idle","walk","attack","skill","ult","hold","cast"].forEach((n,r)=>D.POSES[n].forEach((m,i)=>put(m,i*16,r*16)));
 a.images.set("gil_sprite",cv)}
/* pemilih animasi Gilgamesh (engine hanya memanggil play("idle"/"walk")): prioritas cast(ult/skill) > serangan dasar > ult-hold (diam) > jalan/idle.
   Animasi bertempo (attack/skill/ult) disinkronkan langsung ke timer game (atkState.t, castT), jadi pose pelepasan tepat saat senjata keluar. */
function castAnim(h){const an=h.anim;if(an.__gil)return;an.__gil=1;const pl=an.play.bind(an);
 an.play=function(n,o){let name=n,p=null;const M=window.__gilMech;
  if(!h.dead){const ult=M&&M.ults&&M.ults.find(u=>u.h===h);
   if(h.castT>0){if(ult&&ult.t<1){name="ult";p=1-h.castT/.6}else{name="skill";p=1-h.castT/.5}}
   else if(h.atkState){name="attack";p=h.atkState.t/((h.atkState.c&&h.atkState.c.dur)||.3)}
   else if(ult&&n==="idle")name="hold"}
  pl(name,o);
  if(p!=null&&an.anim){an.fpsOverride=0;an.t=Math.min(.999,Math.max(0,p))*an.anim.frames.length/an.anim.fps;an.finished=false}}}
/* ultimate Gilgamesh (Treasury of the King) */
if(window.__tag&&window.__tag.ultimate&&!window.__tag.__rosterW){const u=window.__tag.ultimate;window.__tag.__rosterW=1;
 window.__tag.ultimate=function(g,h){if(h&&h.id==="gilgamesh")return window.__gilMech?window.__gilMech.ultimate(g,h):false;return u.apply(this,arguments)}}
/* ---------- UI pilih party ---------- */
const row=document.getElementById("pt-row"),hint=document.getElementById("pt-hint");
const chips={};
for(const id of ALL){const d=INFO[id],b=document.createElement("button");
 b.className="btn pt-chip";b.setAttribute("role","checkbox");b.dataset.id=id;b.dataset.sfx="ui_click";b.style.setProperty("--c",d.color);
 b.innerHTML='<span class="pn"></span>'+(d.isNew?'<span class="nw">BARU</span>':'')+'<canvas width="32" height="32"></canvas><b>'+d.name+'</b><i>'+d.role+'</i>';
 b.onclick=()=>{const r=ro.toggle(id);if(r==="min")flash("Minimal 2 hero dalam party");else if(r==="max")flash("Maksimal 4 hero");else ui()};
 row.appendChild(b);chips[id]=b}
let ft=0;function flash(t){hint.textContent=t;clearTimeout(ft);ft=setTimeout(ui,1800)}
function ui(){
 for(const id of ALL){const on=sel.includes(id),b=chips[id];b.setAttribute("aria-checked",String(on));b.querySelector(".pn").textContent=on?String(ro.party().indexOf(id)+1):""}
 const n=sel.length;hint.textContent="Party "+n+" hero (pilih "+MIN+"-"+MAX+"): "+ro.party().map(i=>INFO[i].name).join(" → ")+" · Ketuk hero untuk ikut/keluar · Tombol 1-"+n+" untuk ganti hero";
 const lb=document.getElementById("pt-label");if(lb)lb.textContent="Party ("+MIN+"-"+MAX+" hero) — terpilih: "+n;row.setAttribute("aria-label","Party "+MIN+" sampai "+MAX+" hero")}
function paint(){
 for(const id of ALL){const cv=chips[id].querySelector("canvas"),c=cv.getContext("2d");c.imageSmoothingEnabled=false;c.clearRect(0,0,32,32);
  if(id==="gilgamesh"&&window.__gilDesign){try{window.__gilDesign.portrait(c,32);continue}catch(e){}}
  const img=G&&G.assets.get(window.__skinKey?.(id)||"characters");
  if(window.__nh.has(id)){c.imageSmoothingEnabled=false;c.drawImage(window.__nh.img[id],0,0,16,16,0,0,32,32)}else if(img)c.drawImage(img,INFO[id].col*16,0,16,16,0,0,32,32);else{c.fillStyle=INFO[id].color;c.fillRect(8,6,16,22)}}}
ui();setInterval(paint,800);
/* sambungkan ke game yang sudah boot (modul ini dimuat setelah boot) */
(function boot(){const g=window.__hcGame;if(g){if(!g.__rbound){g.__rbound=1;ro.bind(g)}return}setTimeout(boot,150)})();
})();
});

/* >>> blok #57 [town-hero-anim] */
HC.add(57,"town-hero-anim",function(){
/* ===== TOWN HUB — PHASE 3: ANIMASI SERANGAN DUNGEON + SKILL SENJATA (ULTI WEAPON) =====
   (0) SERANGAN DASAR = KODE DUNGEON ASLI (Hero.startAttack/updateAttack/performMelee/performRanged + ProjectileSystem asli lewat adapter DG). Combat basic Town Phase 1 dinonaktifkan (flag hooks.dungeonAtk).
   (1) Animasi hero = ANIMASI DUNGEON (Hero.draw): sprite anim.walk/idle milik hero Dungeon, dorongan lunge searah serangan (2px), angkat saat cast,
       flash kena-hit, kedip kebal (ULT), efek skin, + tebasan FX Dungeon (fx.slash) menggantikan busur sederhana Phase 1, SFX swing/shoot, getar kamera saat kena.
       Dipasang lewat satu hook kecil di drawPlayer (window.__townHeroDraw); nonaktif di dalam bangunan/dialog/raid -> sprite kota biasa.
   (2) Skill senjata (Legendary Weapon) dijalankan KODE DUNGEON ASLI (weapons-phase2 + Ea + Mahoraga) lewat adapter DG milik town-skill:
       tombol R = senjata terpasang pada hero aktif (sama seperti Dungeon) · Shift+R = DEMO (mode latihan) senjata kelas hero ini, bergantian,
       tanpa perlu memilikinya (kepemilikan/equip TIDAK disimpan). Dummy latihan ditambah otomatis agar AoE terlihat.
   Tidak menulis localStorage, tidak mengubah logika Dungeon (hanya ekspor handle runtime: __weaponsRt, __eaMech.rt).
   API: window.__townHeroAnim = { state, cast(), demo(id), validate() } */
(()=>{"use strict";
const TC=window.__townCombat,TS=window.__townSkill,W=window.__weapons,WRT=window.__weaponsRt,EA=window.__eaMech,ENV=()=>window.__townEnv;
if(!TC||!TS||!W||!WRT||window.__townHeroAnim){console.warn("[TownHeroAnim] prasyarat tidak lengkap");return}
const C=TC.state,hyp=Math.hypot,R=Math.round;
const V={walkT:0,run:false,ready:false,demoIdx:0,casts:0,fails:0,last:""};
const real=()=>window.__hcGame,DG=()=>TS.game;
/* jalankan kode senjata Dungeon dengan G = adapter Town, lalu kembalikan G ke game Dungeon asli */
function useW(fn){const g=DG();if(!g)return;WRT.bind(g);if(EA&&EA.rt)EA.rt.bind(g);
 try{return fn(g)}finally{const r=real();if(r){WRT.bind(r);if(EA&&EA.rt)EA.rt.bind(r)}}}
/* ---------- serangan dasar = combat Dungeon asli ---------- */
function ensure(g){if(V.ready)return true;try{const r=real(),PS=Object.getPrototypeOf(r.projectiles).constructor;g.projectiles=new PS(g);
 g.events.emit=(n,d)=>{if(n==="skill"||n==="dodge"||n==="swing"||n==="shoot"){try{r.events.emit(n,d)}catch(er){}}};
 V.ready=true;TC.hooks.dungeonAtk=true}catch(er){console.error("[TownHeroAnim] adapter serangan gagal",er);return false}return true}
function crowd(){const e=ENV(),S=e.ST;if(TC.alive().length>=8)return;const ring=[[34,0],[-34,0],[0,34],[0,-34],[56,30],[-56,30],[56,-30],[-56,-30],[72,0],[-72,0]];let n=TC.alive().length;
 for(const[o,p]of ring){if(n>=8)break;const x=S.x+o,y=S.y+p;if(e.freeAt(x,y)&&e.freeAt(x,y-8)&&!C.targets.some(t=>!t.dead&&hyp(t.x-x,t.y-y)<14)){TC.addTarget({x,y,hx:x,hy:y,maxHp:400,hp:400,dummy:true,rt:0,r:6});n++}}}
/* ---------- cast senjata ---------- */
function cast(demoId){if(TC.busy())return false;const g=DG();if(!g||!C.st)return false;const A=TS.hero(C.hero);if(!A)return false;
 const eq=W.equipped?W.equipped(C.hero):null;
 if(!eq&&!demoId){g.fx.damageNumber(A.x,A.y-24,"Tanpa senjata · Shift+R = demo","#9ab");V.fails++;return false}
 crowd();
 const ok=useW(()=>{const S=W.state();let rest=null,w=eq;
  if(demoId){w=(W.list||[]).find(x=>x.id===demoId);if(!w||w.cls!==C.hero)return false;const pe=S.equipped[w.cls],po=S.owned[w.id];S.equipped[w.cls]=w.id;S.owned[w.id]=1;WRT.R.cd[w.id]=0;
   rest=()=>{S.equipped[w.cls]=pe;if(!po)delete S.owned[w.id]}}
  try{return WRT.cast()}finally{if(rest)rest()}});
 if(ok){V.casts++;V.last=demoId||(eq&&eq.id)||""}else V.fails++;return !!ok}
function demo(id){const L=(W.list||[]).filter(w=>w.cls===C.hero);if(!L.length)return false;const w=id?L.find(x=>x.id===id):L[V.demoIdx++%L.length];return w?cast(w.id):false}
/* ---------- tick ---------- */
function tick(dt){const e=ENV(),S=e.ST,g=DG();if(!g)return;const A=TS.hero(C.hero);if(!A)return;
 if(e.running&&!V.run){V.run=true;useW(()=>WRT.reset())}else if(!e.running&&V.run){V.run=false;useW(()=>WRT.reset())}
 if(TC.busy()){A.atkState=null;ui();return}
 if(!ensure(g))return;
 V.walkT+=S.moving?dt:0;A.anim.play(S.moving?"walk":"idle");
 /* combat Dungeon: cooldown, combo, mulai & update serangan */
 A.attackCd=Math.max(0,A.attackCd-dt);A.comboTimer=Math.max(0,A.comboTimer-dt);
 const k=e.keys||{},mx=(k.ArrowRight||k.KeyD?1:0)-(k.ArrowLeft||k.KeyA?1:0),my=(k.ArrowDown||k.KeyS?1:0)-(k.ArrowUp||k.KeyW?1:0);
 if((C.keys.KeyJ||C.touch)&&A.attackCd<=0&&!A.atkState&&!(A.dashT>0)&&!A.vortex&&!A.sk&&!A.dead&&g.chain.run<=0){A.startAttack({moveX:mx,moveY:my});if(Math.cos(A.aim)!==0)S.face=Math.cos(A.aim)>0?1:-1}
 if(A.atkState)A.updateAttack(dt);
 if(A.kx||A.ky){const bx=A.x,by=A.y;A.stepKnockback(dt);const nx=S.x+(A.x-bx),ny=S.y+(A.y-by);if(e.freeAt(nx,S.y))S.x=nx;if(e.freeAt(S.x,ny))S.y=ny;A.x=S.x;A.y=S.y}   /* lunge */
 g.projectiles.update(dt);
 useW(()=>{WRT.tick(dt);if(EA&&EA.rt&&EA.rt.active())EA.rt.tick(g,dt)});ui()}
const ot=TC.hooks.tick;TC.hooks.tick=dt=>{if(ot)ot(dt);try{tick(dt)}catch(er){console.error("[TownHeroAnim]",er)}};
const od=TC.hooks.draw,oa=TC.hooks.active;
TC.hooks.draw=(c,ox,oy)=>{if(od)od(c,ox,oy);c.globalAlpha=1;{const g=DG();if(g&&g.projectiles&&g.projectiles.draw)try{g.projectiles.draw(c)}catch(er){}}useW(()=>{WRT.draw(c);if(EA&&EA.rt&&EA.rt.active())EA.rt.draw(c)});c.globalAlpha=1};
TC.hooks.active=()=>!!((oa&&oa())||(DG()&&DG().projectiles&&DG().projectiles.list&&DG().projectiles.list.length)||WRT.active()||(EA&&EA.rt&&EA.rt.active()));
/* ---------- gambar hero (hook drawPlayer) ---------- */
window.__townHeroDraw=function(c,t,ox,oy,ST){try{if(TC.busy())return false;const g=DG();if(!g||!V.ready)return false;const A=TS.hero(ST.hero);if(!A||!A.anim||A.id!==C.hero)return false;
 if(A.__hide)return true;
 const an=A.anim,a=an.anim;if(!a||!a.frames||!a.frames.length)return false;const fi=an.frameIndex();if(!Number.isFinite(fi)||!a.frames[fi]){an.t=0;return false}   /* pengaman frame tidak valid */
 const x=R(ST.x-ox),y=R(ST.y-oy);c.fillStyle="rgba(0,0,0,.28)";c.beginPath();c.ellipse(x,y-1,6,2.6,0,0,6.2832);c.fill();
 let s=0,i=ST.moving?-R(Math.abs(Math.sin(V.walkT*14))*1.5):0;if(A.atkState){s=R(Math.cos(A.atkState.dir)*2);i+=R(Math.sin(A.atkState.dir)*1.5)}if(A.castT>0)i-=1;
 const al=A.invuln>0&&Math.floor(A.invuln*14)%2===0?.45:1;
 an.draw(c,x+s,y+i,{flip:!A.faceRight,flash:A.flash||0,alpha:al});c.globalAlpha=1;
 if(window.__skinFx)try{window.__skinFx(c,A,x+s,y+i)}catch(er){}
 return true}catch(er){if(!window.__thaErr){window.__thaErr=1;console.error("[TownHeroAnim] draw",er)}return false}};
/* ---------- input + HUD ---------- */
addEventListener("keydown",e=>{if(e.code!=="KeyR"||e.repeat||TC.busy()||/INPUT|TEXTAREA/.test((e.target||{}).tagName||""))return;e.preventDefault();try{e.shiftKey?demo():cast()}catch(er){console.error("[TownHeroAnim]",er)}},true);
let H=null,B=null,hk="";
function mk(){const s=document.createElement("style");s.textContent="#tw-hud{position:fixed;left:8px;bottom:calc(env(safe-area-inset-bottom,0px) + 168px);z-index:100001;font:700 10px/1.35 ui-monospace,Menlo,monospace;color:#ffe9b8;text-shadow:1px 1px 0 #000;background:rgba(20,10,34,.84);border:1px solid #5a3f78;border-radius:4px;padding:4px 6px;pointer-events:none;min-width:150px}#tw-hud u{text-decoration:none;color:#fff}#tw-hud .rd{color:#7dffa8}#tw-btn{position:fixed;z-index:100001;width:50px;height:50px;right:calc(env(safe-area-inset-right,0px) + 30px);bottom:calc(env(safe-area-inset-bottom,0px) + 176px);border-radius:50%;border:3px solid #120b1e;background:#ffc83d;color:#120b1e;font:800 9px ui-monospace,monospace;touch-action:none;user-select:none;padding:0}#tw-btn.d{filter:brightness(1.25);transform:scale(.94)}";document.head.appendChild(s);
 H=document.createElement("div");H.id="tw-hud";document.body.appendChild(H);B=document.createElement("button");B.id="tw-btn";B.type="button";B.innerHTML="SENJATA";document.body.appendChild(B);
 B.addEventListener("pointerdown",ev=>{ev.preventDefault();ev.stopPropagation();B.classList.add("d");cast()||(W.equipped&&!W.equipped(C.hero)&&demo())});const up=()=>B.classList.remove("d");B.addEventListener("pointerup",up);B.addEventListener("pointercancel",up);B.addEventListener("pointerleave",up)}
function ui(){const show=!TC.busy()&&C.st&&DG();if(!H){if(!show)return;mk()}
 H.style.display=show?"block":"none";B.style.display=show&&matchMedia("(pointer:coarse)").matches?"block":"none";if(!show)return;
 const eq=W.equipped?W.equipped(C.hero):null,cd=eq?(WRT.R.cd[eq.id]||0):0,k=[C.hero,eq&&eq.id,Math.ceil(cd),V.last].join();if(k===hk)return;hk=k;
 H.innerHTML=eq?'<span style="color:'+(eq.color||"#ffc83d")+'">'+(eq.name||eq.id)+' [R]</span> <u class="'+(cd>0?"":"rd")+'">'+(cd>0?Math.ceil(cd)+"s":"SIAP")+'</u>':'Tanpa senjata · [Shift+R] demo senjata '+(W.classNames?W.classNames[C.hero]:C.hero)}
window.__townHeroAnim={state:V,cast,demo,validate(){const o={ok:true,errs:[]};if(!DG())o.errs.push("adapter belum siap");if(!WRT||typeof WRT.cast!=="function")o.errs.push("__weaponsRt");if(!EA||!EA.rt)o.errs.push("__eaMech.rt");o.ok=!o.errs.length;return o}};
})();
});

/* >>> blok #58 [town-party] */
HC.add(58,"town-party",function(){
/* ===== TOWN HUB — PHASE 25: PARTY 4 HERO SEKALIGUS + Mahoraga besar + senjata Gilgamesh (Ea) terlihat =====
   · PARTY   : hero terpilih (Tab/E) = kontrol pemain; 3 hero lain muncul di kota, mengikuti dalam formasi & bertarung OTOMATIS dengan combat Dungeon asli
               (Hero.startAttack/updateAttack + projectile + skill U saat siap) memakai build masing-masing. Tab = ganti pemimpin (hero lama jadi pengikut).
               Nonaktif/tersembunyi di dalam bangunan, dialog & raid (raid punya sistem party tag-team sendiri).
   · MAHORAGA: digambar 2x lebih besar + aura & label agar terlihat di kamera kota.
   · EA      : pedang Ea tampak melayang di punggung Gilgamesh (pemimpin maupun pengikut) selama senjata terpasang / sedang demo.
   API: window.__townParty = { ids(), followers(), owns(id,leader), cfg, validate() } */
(()=>{"use strict";
const TC=window.__townCombat,TS=window.__townSkill,NP=window.__townNpc,W=window.__weapons;
if(!TC||!TS||!NP||window.__townParty)return;
const C=TC.state,hyp=Math.hypot,R=Math.round,TAU=Math.PI*2,ENV=()=>window.__townEnv;
const CFG={speed:76,slots:[[-20,-12],[-20,14],[-38,2]],teleport:170,engage:150,maxIds:4};
const ALL=["assassin","healer","mage","gilgamesh","seele","bronya"],COL={seele:"#7a5cff",bronya:"#4fe8c4",assassin:"#d4453b",healer:"#7dffa8",mage:"#ff9a3c",gilgamesh:"#f2c14e"};
const COST={seele:25,bronya:25,assassin:30,mage:30,healer:20,gilgamesh:35},RANGE={seele:30,bronya:100,assassin:30,mage:95,healer:80,gilgamesh:100};
const F=new Map();      /* id -> {x,y,moving,walkT} */
function ids(){let l=[];try{l=window.__roster.party().filter(i=>ALL.includes(i))}catch(e){}for(const i of ALL)if(!l.includes(i)&&l.length<CFG.maxIds)l.push(i);return l.slice(0,CFG.maxIds)}
const folIds=()=>ids().filter(i=>i!==C.hero);
const on=()=>{const e=ENV();return !!(e&&e.running&&TS.ready&&C.st&&!TC.busy())};
const owns=(id,leader)=>on()&&id!==leader&&F.has(id);
function nearestT(x,y,r){let b=null,d=r;for(const t of TC.alive()){const k=hyp(t.x-x,t.y-y);if(k<d){d=k;b=t}}return b}
function step(A,S,e,dt,tx,ty,sp){const dx=tx-A.x,dy=ty-A.y,d=hyp(dx,dy);if(d<4)return false;const k=Math.min(d,sp*dt)/d,nx=A.x+dx*k,ny=A.y+dy*k;let m=false;
 if(e.freeAt(nx,A.y)){A.x=nx;m=true}if(e.freeAt(A.x,ny)){A.y=ny;m=true}return m}
function tick(dt){
 if(!on()){return}
 const e=ENV(),S=e.ST,g=TS.game;if(!g)return;const lead=C.hero,fl=folIds(),fc=S.face>0?1:-1;
 for(const k of[...F.keys()])if(!fl.includes(k))F.delete(k);
 fl.forEach((id,i)=>{const A=TS.hero(id);if(!A||!A.anim)return;let f=F.get(id);
  const sl=CFG.slots[i%CFG.slots.length],hx=S.x+sl[0]*fc,hy=S.y+sl[1];
  if(!f){f={moving:false,walkT:0,t:0};F.set(id,f);A.x=e.freeAt(hx,hy)?hx:S.x;A.y=e.freeAt(hx,hy)?hy:S.y}
  A.dead=false;A.invuln=0;
  const T=nearestT(S.x,S.y,CFG.engage)&&nearestT(A.x,A.y,CFG.engage),want=RANGE[id]||60;
  let mv=false;
  if(hyp(A.x-S.x,A.y-S.y)>CFG.teleport){if(e.freeAt(hx,hy)){A.x=hx;A.y=hy}else{A.x=S.x;A.y=S.y}}
  else if(A.vortex||(A.sk&&A.sk.leap>0)){}   /* Seele: posisi diatur skill/ult */
  else if(T&&!A.atkState){const d=hyp(T.x-A.x,T.y-A.y);if(d>want*.8)mv=step(A,S,e,dt,T.x,T.y,CFG.speed);else if(d<want*.35&&id!=="assassin"&&id!=="seele")mv=step(A,S,e,dt,A.x-(T.x-A.x),A.y-(T.y-A.y),CFG.speed*.6)}
  else if(!T){const d=hyp(hx-A.x,hy-A.y);mv=step(A,S,e,dt,hx,hy,d>40?CFG.speed*1.5:CFG.speed)}
  f.moving=mv;f.walkT+=mv?dt:0;A.anim.play(mv?"walk":"idle");A.anim.update(dt);
  /* serang + skill */
  A.attackCd=Math.max(0,A.attackCd-dt);A.comboTimer=Math.max(0,A.comboTimer-dt);
  if(T){const a=Math.atan2(T.y-A.y,T.x-A.x),d=hyp(T.x-A.x,T.y-A.y);
   if(!A.atkState){A.aim=a;if(Math.abs(T.x-A.x)>2)A.faceRight=T.x>A.x}
   if(!A.dead&&!A.atkState&&!(A.dashT>0)&&!A.vortex&&!A.sk&&A.attackCd<=0&&d<=want+8){try{A.startAttack({moveX:0,moveY:0})}catch(er){}}
   if(!A.atkState&&!A.vortex&&!A.sk&&A.skillCd<=0&&A.energy>=(COST[id]||30)&&d<=want+30){try{A.castSkill({moveX:0,moveY:0})}catch(er){}}}
  else if(!A.atkState&&mv&&Math.abs(hx-A.x)>1)A.faceRight=hx>A.x;
  if(A.atkState){try{A.updateAttack(dt)}catch(er){A.atkState=null}}
  if(A.kx||A.ky){try{const bx=A.x,by=A.y;A.stepKnockback(dt);if(!e.freeAt(A.x,A.y)){A.x=bx;A.y=by}}catch(er){}}
 })}
const ot=TC.hooks.tick;TC.hooks.tick=dt=>{if(ot)ot(dt);try{tick(dt)}catch(er){if(!window.__tpErr){window.__tpErr=1;console.error("[TownParty]",er)}}};
/* ---------- gambar ---------- */
function held(c,x,y,t,face){const D=window.__eaDesign;if(!D||!D.drawMini)return;
 c.save();c.globalAlpha=.95;const bob=Math.sin(t*3)*1.2;
 c.globalCompositeOperation="lighter";c.fillStyle="rgba(184,148,255,.22)";c.beginPath();c.arc(x-face*9,y-17+bob,7,0,TAU);c.fill();c.globalCompositeOperation="source-over";
 try{D.drawMini(c,x-face*9,y-17+bob,R(t*4),.9,face>0?-2.2:-.9)}catch(er){}c.restore()}
const hasEa=()=>{try{return !!(W&&W.equipped&&W.equipped("gilgamesh"))||(window.__townHeroAnim&&window.__townHeroAnim.state.last==="ea")}catch(er){return false}};
function tag(c,x,y,id){c.fillStyle=COL[id];c.globalAlpha=.9;c.fillRect(x-2,y-30,4,2);c.globalAlpha=1}
function drawF(c,id,ox,oy,t){const A=TS.hero(id),f=F.get(id);if(!A||!f||!A.anim)return;const an=A.anim,a=an.anim;if(!a||!a.frames||!a.frames.length)return;
 const fi=an.frameIndex();if(!Number.isFinite(fi)||!a.frames[fi]){an.t=0;return}
 const x=R(A.x-ox),y=R(A.y-oy);c.fillStyle="rgba(0,0,0,.28)";c.beginPath();c.ellipse(x,y-1,6,2.6,0,0,TAU);c.fill();
 let s=0,i=f.moving?-R(Math.abs(Math.sin(f.walkT*14))*1.5):0;if(A.atkState){s=R(Math.cos(A.atkState.dir)*2);i+=R(Math.sin(A.atkState.dir)*1.5)}if(A.castT>0)i-=1;
 an.draw(c,x+s,y+i,{flip:!A.faceRight,flash:A.flash||0,alpha:1});c.globalAlpha=1;
 if((id==="seele"||id==="bronya")&&window.__skinFx)try{window.__skinFx(c,A,x+s,y+i)}catch(er){}
 if(id==="gilgamesh"&&hasEa())held(c,x,y,t,A.faceRight?1:-1);
 tag(c,x,y,id)}
const ovV=NP.visible;NP.visible=function(ox,oy,vw,vh){const L=ovV.apply(this,arguments);if(!L||!on()||!F.size)return L;
 for(const id of F.keys()){const A=TS.hero(id);if(!A||A.x<ox-30||A.x>ox+vw+30||A.y<oy-40||A.y>oy+vh+30)continue;L.push({x:A.x,y:A.y,__fol:id})}
 L.sort((a,b)=>a.y-b.y);return L};
const ovD=NP.draw;NP.draw=function(c,n,t,ox,oy){if(n.__fol){drawF(c,n.__fol,ox,oy,t);return}return ovD.apply(this,arguments)};
/* pemimpin Gilgamesh: Ea melayang */
const hd=window.__townHeroDraw;
if(hd)window.__townHeroDraw=function(c,t,ox,oy,ST){const r=hd.apply(this,arguments);if(r&&ST.hero==="gilgamesh"&&hasEa())held(c,R(ST.x-ox),R(ST.y-oy),t,ST.face>0?1:-1);return r};
/* ---------- Mahoraga besar ---------- */
const M=window.__mahoraga;
if(M&&!M.__big){const od=M.draw;M.__big=1;M.draw=function(c){const m=M.active,e=ENV();
 if(!m||!e||!e.running){return od.apply(this,arguments)}
 const k=2.1,x=R(m.x),y=R(m.y);
 c.save();c.globalCompositeOperation="lighter";const gr=c.createRadialGradient(x,y-20,2,x,y-20,46);gr.addColorStop(0,"rgba(125,255,168,.35)");gr.addColorStop(1,"rgba(125,255,168,0)");c.fillStyle=gr;c.fillRect(x-48,y-68,96,96);c.restore();
 c.save();c.translate(x,y);c.scale(k,k);c.translate(-x,-y);try{od.apply(this,arguments)}finally{c.restore()}
 if(m.state!=="spawn"&&m.state!=="death"){c.save();c.font="bold 8px ui-monospace,monospace";c.textAlign="center";c.fillStyle="#000";c.fillText("MAHORAGA",x+.5,y-R(79*k)-3.5);c.fillStyle="#7dffa8";c.fillText("MAHORAGA",x,y-R(79*k)-4);c.restore()}}}
window.__townParty={cfg:CFG,ids,followers:()=>[...F.keys()],owns,
 validate(){const o={ok:true,errs:[]};if(ids().length<2)o.errs.push("party");if(!TS.ready)o.errs.push("adapter");o.ok=!o.errs.length;return o}};
})();
});

/* >>> blok #60 [town-hud] */
HC.add(60,"town-hud",function(){
/* ===== TOWN HUB — PHASE 28: UI TOWN = UI DUNGEON (komponen asli dipakai ulang) =====
   Tidak ada UI baru dari nol. Town menampilkan #hud / #touch / #actions / #chain milik Dungeon apa adanya:
     · Kartu party  : kelas kartu Dungeon asli (Qt) dijalankan pada adapter Town (HP/Energi/ULT/status J:L, klik = ganti hero)
     · Tombol aksi  : Skill(J→U), Dash(K), Ult(L), Senjata(R), Chain(F) + ATK + joystick sentuh Dungeon
     · Chain bar    : #chain + banner "CHAIN ATTACK SIAP" Dungeon, diisi gauge Chain Town
     · Panel atas   : #hud-wave / #hud-enemies / #hud-gold (zona · target · gold), tombol II / ST / ♫ Dungeon
   Combat, peta, raid, dan UI raid TIDAK diubah. HUD ini mati saat bangunan/dialog/raid (TC.busy()) dan saat Dungeon berjalan.
   API: window.__townHud = { on(), pause(), dash() } */
(()=>{"use strict";
const TC=window.__townCombat,TS=window.__townSkill,TCH=window.__townChain,W=window.__weapons,WRT=window.__weaponsRt,ENV=()=>window.__townEnv;
if(!TC||!TS||!TCH||window.__townHud){console.warn("[TownHud] prasyarat tidak lengkap");return}
const C=TC.state,$=id=>document.getElementById(id),real=()=>window.__hcGame;
let qt=null,mine=[],realCards=[],isOn=false,joyK={},pauseEl=null,err=0,hk={};
const hudOn=()=>{const e=ENV();return !!(e&&e.running&&TS.ready&&C.st&&!TC.busy()&&window.__hcUI)};
/* ---------- CSS khusus mode Town (hanya penempatan; gaya kartu/tombol = CSS Dungeon) ---------- */
const st=document.createElement("style");st.textContent=
"body.th-on #hud{position:fixed;z-index:100003}body.th-on #touch{position:fixed;z-index:100002}"+
"body.th-on #tc-hud,body.th-on #tch-hud,body.th-on #tch-btn,body.th-on #town-map .tm-top,body.th-on #town-map .tm-help{display:none!important}"+
"body.th-on .wave-panel{top:calc(max(14px,env(safe-area-inset-top)) + 160px)!important}body.th-on #raid-startbox{top:calc(max(14px,env(safe-area-inset-top)) + 206px)!important;left:max(14px,env(safe-area-inset-left))!important;z-index:100004}"+
"body.th-on #town-map .tm-prompt{bottom:calc(env(safe-area-inset-bottom,0px) + 112px)}body.th-on #town-map .tm-msg{bottom:calc(env(safe-area-inset-bottom,0px) + 150px)}"+
"#btn-tmap{right:calc(max(14px,env(safe-area-inset-right)) + 46px);font-size:9px}#th-pause{z-index:100010}";
document.head.appendChild(st);
/* ---------- aksi (memakai fungsi Town yang sudah ada) ---------- */
function keyDir(){const k=(ENV()||{}).keys||{};return{moveX:(k.ArrowRight||k.KeyD?1:0)-(k.ArrowLeft||k.KeyA?1:0),moveY:(k.ArrowDown||k.KeyS?1:0)-(k.ArrowUp||k.KeyW?1:0)}}
function dash(){if(TC.busy()||!TS.ready)return false;const A=TS.hero(C.hero);if(!A||A.dead||A.dashT>0||A.dodgeCd>0)return false;try{A.startDodge(keyDir());return true}catch(e){return false}}
const fireKey=code=>window.dispatchEvent(new KeyboardEvent("keydown",{code,key:code.replace("Key","").toLowerCase(),bubbles:true,cancelable:true}));
const ACT={"a-skill":()=>TS.cast(),"a-dash":()=>dash(),"a-ult":()=>TS.ult(),"a-weapon":()=>fireKey("KeyR"),"a-chain":()=>TCH.fire()};
addEventListener("keydown",e=>{if(e.code!=="KeyK"||e.repeat||!hudOn()||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||""))return;e.preventDefault();dash()},true);
function pause(){if(pauseEl)return;pauseEl=document.createElement("section");pauseEl.className="screen";pauseEl.id="th-pause";
 pauseEl.innerHTML='<div class="card"><h2>Menu Kota</h2><p class="sub">Pusat Kota · Hollow Crypt</p></div>';const card=pauseEl.firstChild;
 const b1=document.createElement("button");b1.className="btn";b1.textContent="Lanjutkan";b1.onclick=()=>{pauseEl.remove();pauseEl=null};
 const b2=document.createElement("button");b2.className="btn ghost";b2.textContent="Keluar Kota";b2.onclick=()=>{pauseEl.remove();pauseEl=null;const e=ENV(),bt=e&&e.ov&&e.ov.querySelector(".tm-top button");if(bt)bt.click()};
 card.append(b1,b2);document.body.appendChild(pauseEl)}
function capture(root,sel,down,up){if(!root)return;
 root.addEventListener("pointerdown",e=>{if(!isOn)return;const b=e.target.closest&&e.target.closest(sel);if(!b)return;e.stopPropagation();e.preventDefault();b.classList.add("down");try{b.setPointerCapture(e.pointerId)}catch(er){}down(b)},true);
 const r=e=>{if(!isOn)return;const b=e.target.closest&&e.target.closest(sel);if(!b)return;b.classList.remove("down");if(up)up(b)};
 for(const t of["pointerup","pointercancel","lostpointercapture"])root.addEventListener(t,r,true)}
function wire(){
 capture($("actions"),".abtn",b=>{const f=ACT[b.id];if(f)f()});
 capture($("touch"),"#btn-atk",()=>{C.touch=true},()=>{C.touch=false});
 const p=$("btn-pause");if(p)p.addEventListener("pointerdown",e=>{if(!isOn)return;e.stopImmediatePropagation();e.preventDefault();pause()},true),p.addEventListener("click",e=>{if(isOn)e.stopImmediatePropagation()},true);
 const hud=$("hud");if(hud&&!$("btn-tmap")){const b=document.createElement("button");b.id="btn-tmap";b.className="panel icon-btn";b.textContent="MAP";b.setAttribute("aria-label","Minimap");
  b.addEventListener("pointerdown",e=>{e.preventDefault();const e2=ENV();if(e2)e2.ST.mini=!e2.ST.mini});hud.appendChild(b)}}
/* ---------- masuk / keluar mode Town ---------- */
function enter(){const party=$("party");document.body.classList.add("th-on");$("hud").classList.remove("hidden");
 realCards=[...party.children].filter(c=>!mine.includes(c));realCards.forEach(c=>c.style.display="none");mine.forEach(c=>party.appendChild(c));
 const e=ENV();if(e&&!enter.m){enter.m=1;e.ST.mini=false}
 isOn=true}
function leave(){isOn=false;document.body.classList.remove("th-on");mine.forEach(c=>c.remove());realCards.forEach(c=>c.style.display="");realCards=[];
 for(const k in joyK){const e=ENV();if(e&&e.keys)e.keys[k]=false;delete joyK[k]}C.touch=false;if(pauseEl){pauseEl.remove();pauseEl=null}
 const ban=document.querySelector(".tag-chain");if(ban&&ban.classList.contains("th")){ban.className="tag-chain";ban.replaceChildren()}
 const rg=real(),pl=rg&&(rg.state==="playing"||rg.state==="paused"),t=$("touch");if(t&&!pl)t.classList.add("hidden");
 const U=window.__hcUI;if(U){if(U.z)U.z.cache={};if(U.a)U.a.c={}}hk={}}   /* paksa UI Dungeon menulis ulang nilainya sendiri */
/* ---------- pembaruan per frame ---------- */
const set=(k,el,v,f)=>{if(hk[k]!==v){hk[k]=v;f(el,v)}};
function frame(){
 const on=hudOn();
 if(on&&!isOn){if(!qt){const U=window.__hcUI,G=TS.game;if(!G.party.switchTo)G.party.switchTo=i=>{const h=G.heroes[i],e=ENV();if(h&&e&&!h.dead)e.ST.hero=h.id};
   qt=new U.Qt(G,document.createElement("div"));mine=qt.cards.map(c=>c.el);wire()}enter()}
 else if(!on&&isOn)leave();
 if(!isOn)return;
 const G=TS.game,rg=real(),e=ENV();
 qt.update();
 /* panel atas */
 set("w",$("hud-wave"),(e.zEl&&e.zEl.textContent)||"Kota",(x,v)=>x.textContent=v);
 set("e",$("hud-enemies"),"Target: "+TC.alive().filter(t=>!t.doll).length,(x,v)=>x.textContent=v);
 let gold=0;try{gold=window.__wallet.get()}catch(er){}set("g",$("hud-gold"),"Gold: "+gold,(x,v)=>x.textContent=v);
 /* sentuh: joystick + ATK hanya bila perangkat sentuh */
 const touch=!!(rg&&rg.touchOn),tr=$("touch");if(tr)tr.classList.toggle("hidden",!touch);
 const A=TS.hero(C.hero),ST=TCH.st,CF=TCH.cfg,mx=rg&&rg.touch?rg.touch.moveX:0,my=rg&&rg.touch?rg.touch.moveY:0;
 if(touch){const want={KeyD:mx>.35,KeyA:mx<-.35,KeyS:my>.35,KeyW:my<-.35};for(const k in want){if(want[k]){e.keys[k]=true;joyK[k]=1}else if(joyK[k]){e.keys[k]=false;delete joyK[k]}}}
 /* tombol aksi */
 if(A){const d=(window.__hcUI.O&&window.__hcUI.O[A.id])||A.data||{};const sk=$("a-skill"),cost=d.cost||25;
  set("sid",sk,A.id,(x)=>{x.querySelector(".al").textContent=d.short||"Skill";x.style.setProperty("--c",d.color||"#f2c14e")});
  set("scd",sk,Math.round((A.skillCd>0?A.skillCd/(A.skillMax||1):0)*50),(x,v)=>x.style.setProperty("--cd",v/50));
  set("soff",sk,A.skillCd>0||A.energy<cost,(x,v)=>x.classList.toggle("off",v));
  set("dcd",$("a-dash"),Math.round((A.dodgeCd||0)/.9*50)+"|"+(A.dodgeCd>0),(x,v)=>{x.style.setProperty("--cd",Math.min(1,(A.dodgeCd||0)/.9));x.classList.toggle("off",A.dodgeCd>0)});
  const ul=$("a-ult");ul.style.setProperty("--cd",1-Math.min(1,A.ult/100));ul.classList.toggle("off",A.ult<100);ul.style.setProperty("--c",d.color||"#f2c14e");
  const wb=$("a-weapon"),w=W&&W.equipped?W.equipped(C.hero):null;
  if(wb){wb.classList.toggle("hidden",!w);if(w){const R=WRT.R,cd=(R.cd&&R.cd[w.id])||0;wb.style.setProperty("--cd",w.cd?Math.min(1,cd/w.cd):0);wb.style.setProperty("--c",w.color);
   let off=cd>0;if(w.id==="resurrection_staff")off=window.__mahoraga?window.__mahoraga.busy(G):true;if(w.id==="holy_sanctuary"&&R.holy)off=true;if(w.id==="shadow_splitter"&&R.clones)off=true;
   if(w.id==="void_executioner"&&(R.vd||R.vs.length))off=true;if(w.id==="world_eater"&&R.tree)off=true;if(w.id==="infernal_apocalypse"&&R.inf)off=true;if(w.id==="ea"&&window.__eaMech&&window.__eaMech.vortex)off=true;
   wb.classList.toggle("off",off);const al=wb.querySelector(".al");if(al.textContent!==w.short)al.textContent=w.short}}}
 /* chain */
 const rdy=ST.g>=100&&ST.cd<=0&&!ST.run,pct=Math.floor(ST.g),cb=$("a-chain"),ce=$("chain");
 cb.style.setProperty("--cd",ST.run?1:ST.cd>0?ST.cd/CF.cd:1-ST.g/100);cb.classList.toggle("ready",rdy);
 $("chain-fill").style.width=pct+"%";
 const tx=ST.run?"CHAIN ATTACK!":ST.cd>0?"Chain cooldown "+Math.ceil(ST.cd)+"s":rdy?(touch?"CHAIN ATTACK SIAP!":"CHAIN ATTACK siap - tekan F"):"CHAIN ATTACK "+pct+"%";
 set("ct",$("chain-text"),tx,(x,v)=>x.textContent=v);ce.classList.toggle("full",pct>=100&&ST.cd<=0);
 const ban=document.querySelector(".tag-chain");
 if(ban){set("ban",ban,rdy,(x,v)=>{if(v){x.className="tag-chain on ready th";x.replaceChildren();const b=document.createElement("b"),s=document.createElement("span");b.textContent="⚡ CHAIN ATTACK SIAP";s.textContent="tekan F / tombol Chain";x.append(b,s)}else if(x.classList.contains("th")){x.className="tag-chain";x.replaceChildren()}})}
}
function loop(){try{frame()}catch(e){if(!err++)console.error("[TownHud]",e)}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.__townHud={on:hudOn,pause,dash,get active(){return isOn}};
})();
});
