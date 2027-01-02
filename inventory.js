/* ===== inventory.js — Shop, kartu, memancing, menebang, Ea sword =====
   Dipecah dari HollowCrypt_TownHub_Phase53_DeepForest.html. Nomor blok = urutan eksekusi asli. */

/* >>> blok #4 [blok-4] */
HC.add(4,"blok-4",function(){
/* ===== SHOP & SKIN MODULE (kosmetik saja; tidak mengubah stat/combat) =====
   Ganti aset: isi `img` pada skin dengan key aset sprite-sheet 112x64 buatan sendiri
   (layout sama dengan characters/Dungeon_Character.png) dan hapus `rule`. */
(()=>{
const LS_SKIN="hollow-crypt-skins",LS_GOLD="hollow-crypt-wallet";
const COL={assassin:1,mage:3,healer:2,support:0};
const hex=(r,g,b)=>"#"+[r,g,b].map(v=>v.toString(16).padStart(2,"0")).join("");
const MARK="#62abd4"; /* penanda sudut sheet: dihapus di skin baru */

/* Aturan recolor per-piksel: (warna, x, y) => hex baru | null (transparan) | undefined (tetap) */
const RULES={
  shadow:(c,x,y)=>{
    if(c===MARK)return null;
    const top=y<=2,mask=y>=5&&y<=7;
    switch(c){
      case"#c48c64":return top?"#1d1d2b":y===4?undefined:mask?"#14141e":undefined;
      case"#e1a171":return top?"#2a2a3d":y===3?"#d13a46":y===4?undefined:mask?"#1b1b28":undefined;
      case"#606060":return y===3?"#a81f2b":"#232334";
      case"#373737":return"#16161f";
      case"#895a45":return"#2c2c40";
      case"#bf704d":return"#b3202a";
      case"#90919e":return"#6d6d86";
      case"#adc1cf":return"#d7e0f0";
    }
  },
  angel:(c,x,y)=>{
    if(c===MARK)return null;
    const top=y<=2;
    switch(c){
      case"#c48c64":return top?"#e4def6":undefined;
      case"#e1a171":return top||y===3?"#ffffff":undefined;
      case"#606060":return"#d8d1ee";
      case"#373737":return"#f4f1fc";
      case"#895a45":return"#c9c0e3";
      case"#bf704d":return"#f2c14e";
      case"#90919e":return"#fff0b0";
      case"#adc1cf":return"#ffe28a";
    }
  }
};

const SKINS={
  assassin:[
    {id:"default",name:"Assassin Klasik",price:0,desc:"Tampilan asli Assassin."},
    {id:"shadow",name:"Shadow Ninja",price:0,rule:"shadow",desc:"Kostum ninja serba gelap, ikat kepala merah.",
      extra:[[1,3,"#a81f2b"],[0,4,"#d13a46"]]}
  ],
  healer:[
    {id:"default",name:"Healer Klasik",price:0,desc:"Tampilan asli Healer."},
    {id:"angel",name:"Angel Healer",price:0,rule:"angel",fx:"halo",desc:"Jubah & tudung putih, halo dan cahaya suci.",
      extra:[[1,7,"#e4def6"],[0,8,"#ffffff"],[1,8,"#ffffff"],[0,9,"#ffffff"],[1,9,"#f4f1fc"],[0,10,"#f4f1fc"],[1,10,"#e4def6"],[1,11,"#d8d1ee"]],mirror:1}
  ]
};
const HERO_LABEL={assassin:"ASSASSIN",healer:"HEALER"};
window.__egSkins&&window.__egSkins.merge(SKINS,RULES,HERO_LABEL);
/* Assassin Klasik dihapus (bentrok visual dengan Seele): skin pertama yang tersisa (Shadow Ninja) jadi bawaan */
SKINS.assassin=SKINS.assassin.filter(s=>s.id!=="default");
const baseSkin=h=>SKINS[h][0].id;

/* ---------- state (permanen di localStorage) ---------- */
let st={owned:{assassin:["default"],healer:["default"],mage:["default"]},equipped:{assassin:"default",healer:"default",mage:"default"}};
st.owned.assassin=[baseSkin("assassin")];st.equipped.assassin=baseSkin("assassin");
try{
  const o=JSON.parse(localStorage.getItem(LS_SKIN)||"null");
  if(o&&typeof o==="object")for(const h in SKINS){
    const own=Array.isArray(o.owned?.[h])?o.owned[h].filter(id=>SKINS[h].some(s=>s.id===id)):[];
    st.owned[h]=[...new Set([baseSkin(h),...own])];
    const eq=o.equipped?.[h];
    st.equipped[h]=st.owned[h].includes(eq)?eq:baseSkin(h);
  }
}catch{}
const saveSt=()=>{try{localStorage.setItem(LS_SKIN,JSON.stringify(st))}catch{}};
const getGold=()=>{try{return Math.max(0,Math.floor(Number(localStorage.getItem(LS_GOLD))||0))}catch{return memGold}};
let memGold=0;
const setGold=v=>{memGold=Math.max(0,Math.floor(v));try{localStorage.setItem(LS_GOLD,String(memGold))}catch{}updateLabel()};
window.__wallet={get:getGold,set:setGold};
const skinOf=(h,id)=>(SKINS[h]||[]).find(s=>s.id===id);
let assets=null,gameRef=null;

/* ---------- sheet skin ---------- */
function buildSheet(src,hero,skin){
  const cv=document.createElement("canvas");cv.width=src.width;cv.height=src.height;
  const g=cv.getContext("2d",{willReadFrequently:true});g.drawImage(src,0,0);
  const col=COL[hero],rule=RULES[skin.rule];
  for(const y0 of[0,32]){
    const im=g.getImageData(col*16,y0,16,16),d=im.data;
    const put=(x,y,c)=>{const i=(y*16+x)*4,n=parseInt(c.slice(1),16);d[i]=n>>16;d[i+1]=n>>8&255;d[i+2]=n&255;d[i+3]=255};
    for(let y=0;y<16;y++)for(let x=0;x<16;x++){
      const i=(y*16+x)*4;if(!d[i+3])continue;
      const r=rule(hex(d[i],d[i+1],d[i+2]),x,y);
      if(r===null)d[i+3]=0;else if(r)put(x,y,r);
    }
    for(const[x,y,c]of skin.extra||[]){put(x,y,c);if(skin.mirror)put(15-x,y,c)}
    g.putImageData(im,col*16,y0);
  }
  return cv;
}
const keyOf=(h,s)=>"skin_"+h+"_"+s.id;
window.__prepSkins=a=>{
  assets=a;const src=a.get("characters");if(!src)return;
  for(const h in SKINS)for(const s of SKINS[h])if(s.rule){
    try{a.images.set(keyOf(h,s),buildSheet(src,h,s))}catch(e){console.warn("[Skin] gagal membuat",s.id,e)}
  }
};
window.__skinKey=h=>{
  const s=skinOf(h,st.equipped[h]);
  return s&&s.rule&&assets&&assets.get(keyOf(h,s))?keyOf(h,s):undefined;
};

/* ---------- efek cahaya (hanya visual) ---------- */
window.__skinFx=(g,h,x,y,forced)=>{
  const s=skinOf(h.id,forced||st.equipped[h.id]);
  if(s&&!h.dead&&window.__egSkinFx&&window.__egSkinFx[s.fx])return window.__egSkinFx[s.fx](g,h,x,y);
  if(!s||s.fx!=="halo"||h.dead)return;
  const t=performance.now()/1000,cx=Math.round(x),cy=Math.round(y);
  g.save();
  g.globalCompositeOperation="lighter";
  const gr=g.createRadialGradient(cx,cy-8,1,cx,cy-8,16);
  gr.addColorStop(0,`rgba(255,240,170,${.2+.06*Math.sin(t*3)})`);gr.addColorStop(1,"rgba(255,240,170,0)");
  g.fillStyle=gr;g.fillRect(cx-18,cy-26,36,36);
  g.globalCompositeOperation="source-over";
  g.strokeStyle="#ffe58a";g.lineWidth=1;g.beginPath();
  g.ellipse(cx,cy-17.5+Math.round(Math.sin(t*2.4)),4.5,1.6,0,0,Math.PI*2);g.stroke();
  for(let i=0;i<3;i++){
    const a=t*1.6+i*2.09;
    g.fillStyle=`rgba(255,250,210,${.45+.45*Math.sin(t*5+i*2)})`;
    g.fillRect(Math.round(cx+Math.cos(a)*9),Math.round(cy-8+Math.sin(a*1.3)*9),1,1);
  }
  g.restore();
};

/* ---------- gold: gold per-run masuk ke dompet permanen saat run selesai ---------- */
const banked=new WeakSet();
window.__bankGold=(res,gold)=>{
  if(!res||typeof res!=="object"||banked.has(res))return;
  banked.add(res);setGold(getGold()+Math.max(0,Math.round(Number(gold))||0));
};
let shopBtn=null;
const updateLabel=()=>{if(shopBtn)shopBtn.textContent=`Shop · ${getGold()} Gold`};

/* ---------- UI Shop ---------- */
window.__initShop=(game,a)=>{
  gameRef=game;assets=a;
  const $=id=>document.getElementById(id);
  const root=$("screen-shop"),title=$("screen-title");shopBtn=$("btn-shop");
  if(!root||!shopBtn)return;
  const coin=(a.get("coin_1")||{}).src||"";
  const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
  const img=()=>{const i=el("img");i.alt="";i.src=coin;return i};

  const card=el("div","card shop-card");
  const head=el("h2",null,"Shop");
  const goldRow=el("div","shop-gold");const goldVal=el("b");goldRow.append(img(),goldVal,el("span",null,"Gold"));
  const list=el("div");
  const msgEl=el("div","shop-msg");msgEl.setAttribute("role","status");
  const back=el("button","btn ghost","Kembali");
  card.append(head,goldRow,list,msgEl,back);
  const modal=el("div","shop-modal hidden");
  root.replaceChildren(card,modal);

  let msgT=0,previews=[],frame=0,timer=0;
  const msg=(t,bad)=>{msgEl.textContent=t;msgEl.className="shop-msg"+(bad?" bad":"");clearTimeout(msgT);msgT=setTimeout(()=>{msgEl.textContent=""},2600)};

  let clean=null;
  const cleanSheet=()=>{ /* hanya untuk preview: buang penanda sudut sheet */
    if(clean)return clean;const src=a.get("characters");if(!src)return null;
    clean=document.createElement("canvas");clean.width=src.width;clean.height=src.height;
    const g=clean.getContext("2d",{willReadFrequently:true});g.drawImage(src,0,0);
    const im=g.getImageData(0,0,clean.width,clean.height),d=im.data;
    for(let i=0;i<d.length;i+=4)if(d[i+3]&&hex(d[i],d[i+1],d[i+2])===MARK)d[i+3]=0;
    g.putImageData(im,0,0);return clean};
  const sheetFor=(h,s)=>s.rule?a.get(keyOf(h,s)):cleanSheet();
  function drawPrev(p){
    const g=p.cv.getContext("2d"),sh=sheetFor(p.h,p.s);
    g.clearRect(0,0,32,32);g.imageSmoothingEnabled=false;
    if(sh)g.drawImage(sh,COL[p.h]*16,frame?32:0,16,16,8,10,16,16);
    window.__skinFx(g,{id:p.h,dead:false},16,25,p.s.id);
  }
  function render(){
    goldVal.textContent=getGold();previews=[];
    const blocks=[];
    for(const h of Object.keys(SKINS)){
      blocks.push(el("div","shop-h",HERO_LABEL[h]));
      for(const s of SKINS[h]){
        const owned=st.owned[h].includes(s.id),eq=st.equipped[h]===s.id;
        const row=el("div","skin"+(eq?" eq":""));
        const cv=el("canvas");cv.width=cv.height=32;previews.push({cv,h,s});
        const info=el("div","skin-i");
        const tag=el("span","tag "+(eq?"use":owned?"own":"lock"),eq?"DIPAKAI":owned?"DIMILIKI":"BELUM DIMILIKI");
        const price=el("div","skin-p");
        if(s.price>0){price.append(img(),el("span",null,String(s.price)))}else price.append(el("span",null,"GRATIS"));
        const btn=el("button","btn"+(owned&&!eq?" ghost":""));
        if(eq){btn.textContent="Sedang Dipakai";btn.disabled=true}
        else if(owned){btn.textContent="Equip";btn.onclick=()=>equip(h,s)}
        else{btn.textContent="Buy";btn.onclick=()=>buy(h,s)}
        info.append(el("div","skin-n",s.name),el("div","skin-d",s.desc),price,tag,btn);
        row.append(cv,info);blocks.push(row);
      }
    }
    if(window.__petShop)try{blocks.push(...window.__petShop.blocks({el,img,msg,render,ask}))}catch(e){console.error('[pets-shop]',e)}
    list.replaceChildren(...blocks);previews.forEach(drawPrev);
  }
  function refreshGame(noRun){
    if(!noRun&&game.state==="title")game.newRun();
    document.querySelectorAll("#party canvas").forEach((c,i)=>{
      const h=game.heroes[i];if(!h||h.id==="gilgamesh")return;
      const sh=a.get(window.__skinKey(h.id)||"characters");if(!sh)return;
      const g=c.getContext("2d");g.imageSmoothingEnabled=false;g.clearRect(0,0,c.width,c.height);
      g.drawImage(sh,COL[h.id]*16,0,16,16,0,0,16,16);
    });
  }
  function equip(h,s){
    if(!st.owned[h].includes(s.id))return msg("Skin ini belum dibeli.",1);
    st.equipped[h]=s.id;saveSt();refreshGame();render();msg(`${s.name} dipakai.`);
  }
  function buy(h,s){
    if(st.owned[h].includes(s.id))return;
    const need=s.price-getGold();
    if(need>0)return msg(`Gold tidak cukup! Butuh ${need} Gold lagi.`,1);
    const yes=el("button","btn","Beli"),no=el("button","btn ghost","Batal");
    const box=el("div","card");
    box.append(el("h2",null,"Konfirmasi"),el("p","sub",`Beli "${s.name}" seharga ${s.price} Gold?`),yes,no);
    modal.replaceChildren(box);modal.classList.remove("hidden");
    no.onclick=()=>modal.classList.add("hidden");
    yes.onclick=()=>{
      modal.classList.add("hidden");
      if(getGold()<s.price)return msg("Gold tidak cukup!",1);
      setGold(getGold()-s.price);st.owned[h].push(s.id);saveSt();render();
      msg(`${s.name} berhasil dibeli! Tekan Equip untuk memakai.`);
    };
  }
  function ask(text,onYes){ /* dialog konfirmasi beli (dipakai bagian Pet) */
    const yes=el("button","btn","Beli"),no=el("button","btn ghost","Batal"),box=el("div","card");
    box.append(el("h2",null,"Konfirmasi"),el("p","sub",text),yes,no);
    modal.replaceChildren(box);modal.classList.remove("hidden");
    no.onclick=()=>modal.classList.add("hidden");
    yes.onclick=()=>{modal.classList.add("hidden");onYes()};
  }
  /* PHASE 13 (Town Hub): akses skin untuk Hero Hall; state & aturan sama dengan Shop */
  window.__skinApi={heroes:()=>Object.keys(SKINS),label:h=>HERO_LABEL[h]||String(h).toUpperCase(),
    list:h=>(SKINS[h]||[]).map(s=>({id:s.id,name:s.name,desc:s.desc,price:s.price||0})),
    owned:(h,id)=>!!(st.owned[h]&&st.owned[h].includes(id)),equipped:h=>st.equipped[h],
    equip(h,id){const s=skinOf(h,id);if(!s)return{ok:false,err:"Skin tidak dikenal."};if(!st.owned[h]||!st.owned[h].includes(id))return{ok:false,err:"Skin ini belum dibeli."};
      st.equipped[h]=id;saveSt();refreshGame();render();return{ok:true,name:s.name}},
    buy(h,id){const s=skinOf(h,id);if(!s||!st.owned[h])return{ok:false,err:"Skin tidak dikenal."};if(st.owned[h].includes(id))return{ok:false,err:"Skin sudah dimiliki."};
      const need=(s.price||0)-getGold();if(need>0)return{ok:false,err:`Gold tidak cukup! Butuh ${need} Gold lagi.`};
      setGold(getGold()-(s.price||0));st.owned[h].push(id);saveSt();render();return{ok:true,name:s.name}}};
  function open(){
    title.classList.add("hidden");root.classList.remove("hidden");modal.classList.add("hidden");
    msgEl.textContent="";render();clearInterval(timer);
    timer=setInterval(()=>{frame^=1;previews.forEach(drawPrev)},420);
    document.addEventListener("keydown",onKey);
  }
  function close(){
    clearInterval(timer);document.removeEventListener("keydown",onKey);
    root.classList.add("hidden");title.classList.remove("hidden");
  }
  const onKey=e=>{if(e.code==="Escape"){modal.classList.contains("hidden")?close():modal.classList.add("hidden")}};
  shopBtn.onclick=open;back.onclick=close;
  updateLabel();
  refreshGame(true); /* pastikan potret HUD memakai skin yang dipakai */
};
})();
});

/* >>> blok #6 [blok-6] */
HC.add(6,"blok-6",function(){
/* ===== PHASE 8: CARD SYSTEM =====
   Modul mandiri: Battle Buff Card + Gacha + Card Collection + Boss Card.
   Konfigurasi bisa ditimpa SEBELUM script ini lewat window.CARD_CONFIG, mis.
   window.CARD_CONFIG={pullCost:50,rates:{common:50,rare:30,epic:15,legendary:5}}
   Hook ke game: __initCards(game,assets), __cards.onRun(game), __bossCards.tick/draw. */
(()=>{
"use strict";
const LS_CARDS="hollow-crypt-cards",LS_GOLD="hollow-crypt-wallet";
const U=window.CARD_CONFIG||{};
const CFG={pullCost:100,multiCount:10,multiCost:900,maxSlots:7,maxLegendary:1,dupBonus:.1,dupCap:3,...U,
  rates:{common:60,rare:28,epic:9,legendary:3,...(U.rates||{})},
  pity:{epic:10,legendary:50,...(U.pity||{})},
  autoPull:{enabled:true,perLevel:5,...(U.autoPull||{})}};
window.CARD_CONFIG=CFG;
const RAR=["common","rare","epic","legendary"];
const RC={common:"#9aa3b2",rare:"#4aa3ff",epic:"#b46bff",legendary:"#ffc83d"};
const RL={common:"Common",rare:"Rare",epic:"Epic",legendary:"Legendary"};

/* ---------- data kartu buff (fx: atk/spd/hp/regen/gold = pecahan, def = poin, chain = poin gauge, revive = pecahan HP) ---------- */
const CARDS=[
 {id:"sharp",name:"Sharp Edge",r:"common",icon:"sword",fx:{atk:.08},flavor:"Bilah yang selalu diasah."},
 {id:"iron",name:"Iron Skin",r:"common",icon:"shield",fx:{def:3},flavor:"Kulit sekeras besi tua."},
 {id:"boots",name:"Swift Boots",r:"common",icon:"boot",fx:{spd:.06},flavor:"Langkah ringan di lantai kripta."},
 {id:"vital",name:"Vital Spark",r:"common",icon:"heart",fx:{hp:.10},flavor:"Percikan hidup yang hangat."},
 {id:"purse",name:"Lucky Coin",r:"common",icon:"coin",fx:{gold:.10},flavor:"Koin pembawa hoki."},
 {id:"fury",name:"Warrior's Fury",r:"rare",icon:"sword",fx:{atk:.15},flavor:"Amarah prajurit tak kenal lelah."},
 {id:"plate",name:"Guardian Plate",r:"rare",icon:"shield",fx:{def:6},flavor:"Baju zirah penjaga gerbang."},
 {id:"gale",name:"Gale Step",r:"rare",icon:"boot",fx:{spd:.12},flavor:"Secepat angin malam."},
 {id:"focus",name:"Mana Well",r:"rare",icon:"drop",fx:{regen:.35},flavor:"Sumur energi tak berdasar."},
 {id:"spark",name:"Chain Spark",r:"rare",icon:"chain",fx:{chain:30},flavor:"Rantai party menyala sejak awal."},
 {id:"titan",name:"Titan Heart",r:"epic",icon:"heart",fx:{hp:.25},flavor:"Jantung raksasa yang berdetak kuat."},
 {id:"berserk",name:"Berserker Mark",r:"epic",icon:"flame",fx:{atk:.25,def:-2},flavor:"Serang dulu, bertahan belakangan."},
 {id:"tide",name:"Surge Tide",r:"epic",icon:"bolt",fx:{chain:55,regen:.25},flavor:"Gelombang energi pasang."},
 {id:"dragon",name:"Dragon's Blessing",r:"legendary",icon:"star",fx:{atk:.30,def:6,spd:.10},flavor:"Restu naga purba."},
 {id:"phoenix",name:"Phoenix Feather",r:"legendary",icon:"flame",fx:{revive:.5,hp:.10},flavor:"Bangkit dari abu, sekali per run."},
 {id:"king",name:"Crypt King's Crown",r:"legendary",icon:"crown",fx:{atk:.20,hp:.20,gold:.30},flavor:"Mahkota penguasa kripta."}
];
const C=id=>CARDS.find(c=>c.id===id);
const ICONS={
 sword:"M19 2l3 3-9 9-3-3zM7.5 12.5l4 4-2 2-4-4zM5 17l2 2-3 3-2-2z",
 shield:"M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z",
 boot:"M7 3h7v8c0 2.2 6 2 6 6v3H6z",
 heart:"M12 21l-8-9C1 8 5 3 9 6l3 3 3-3c4-3 8 2 5 6z",
 coin:"M12 2a10 10 0 100 20 10 10 0 000-20zm0 4a6 6 0 110 12 6 6 0 010-12z",
 bolt:"M13 2L5 13h6l-2 9 10-13h-6z",
 chain:"M3 8a4 4 0 014-4h5a4 4 0 010 8H7a4 4 0 01-4-4zm4-2a2 2 0 000 4h5a2 2 0 000-4zM12 14a4 4 0 014-4h1a4 4 0 010 8h-1a4 4 0 01-4-4zm4-2a2 2 0 000 4h1a2 2 0 000-4z",
 flame:"M12 2c2 4 6 6 6 11a6 6 0 01-12 0c0-3 2-4 3-6 1 2 2 2 3 0 0-2 0-3 0-5z",
 star:"M12 2l3 7 7 .5-5.5 4.5 2 7.5L12 17.5 5.5 21.5l2-7.5L2 9.5 9 9z",
 drop:"M12 2c4 6 7 9 7 13a7 7 0 01-14 0c0-4 3-7 7-13z",
 crown:"M3 19L4 7l5 5 3-7 3 7 5-5 1 12z"
};

/* ---------- penyimpanan permanen (koleksi) terpisah dari deck pertempuran ---------- */
let mem=null;
const S=(()=>{let o=null;try{o=JSON.parse(localStorage.getItem(LS_CARDS)||"null")}catch{}o=o||mem||{};
 return{owned:o.owned&&typeof o.owned==="object"?o.owned:{},deck:Array.isArray(o.deck)?o.deck:[],pulls:+o.pulls||0,sE:+o.sE||0,sL:+o.sL||0}})();
const save=()=>{mem=JSON.parse(JSON.stringify(S));try{localStorage.setItem(LS_CARDS,JSON.stringify(S))}catch{}};
const cnt=id=>Math.max(0,Math.floor(+S.owned[id]||0));
const power=id=>1+CFG.dupBonus*Math.min(CFG.dupCap,Math.max(0,cnt(id)-1));
const gold=()=>{const w=window.__wallet;if(w)return w.get();try{return Math.max(0,Math.floor(Number(localStorage.getItem(LS_GOLD))||0))}catch{return 0}};
const setG=v=>{const w=window.__wallet;if(w)return w.set(v);try{localStorage.setItem(LS_GOLD,String(Math.max(0,Math.floor(v))))}catch{}};

function fxText(fx,p=1){
 const o=[],pc=v=>Math.round(v*p*100);
 if(fx.atk)o.push(`ATK ${fx.atk>0?"+":""}${pc(fx.atk)}%`);
 if(fx.def)o.push(`DEF ${fx.def>0?"+":""}${Math.round(fx.def*(fx.def>0?p:1)*10)/10}`);
 if(fx.spd)o.push(`Speed +${pc(fx.spd)}%`);
 if(fx.hp)o.push(`Max HP +${pc(fx.hp)}%`);
 if(fx.regen)o.push(`Energy regen +${pc(fx.regen)}%`);
 if(fx.chain)o.push(`Chain gauge awal +${Math.round(fx.chain*p)}`);
 if(fx.gold)o.push(`Gold run +${pc(fx.gold)}%`);
 if(fx.revive)o.push(`Bangkit 1x/run (${Math.round(fx.revive*100)}% HP)`);
 if(fx.eg&&window.__egypt)o.push(...window.__egypt.text(fx.eg,p));
 if(fx.ds&&window.__dessert)o.push(...window.__dessert.text(fx.ds,p));
  return o.join(" · ")}

/* ---------- gacha ---------- */
function rollRarity(){
 const w=CFG.rates,tot=RAR.reduce((a,k)=>a+Math.max(0,+w[k]||0),0)||1;
 let x=Math.random()*tot,r="common";
 for(const k of RAR){x-=Math.max(0,+w[k]||0);if(x<0){r=k;break}}
 if(CFG.pity.legendary>0&&S.sL+1>=CFG.pity.legendary)r="legendary";
 else if(CFG.pity.epic>0&&S.sE+1>=CFG.pity.epic&&RAR.indexOf(r)<2)r="epic";
 return r}
function pullOne(){
 const wr=window.__weapons&&window.__weapons.roll?window.__weapons.roll():null;
 if(wr){S.pulls++;if(wr.reset){S.sE=0;S.sL=0}else{S.sE++;S.sL++}return{c:wr.card,isNew:true}}
 const r=rollRarity(),pool=CARDS.filter(c=>c.r===r),c=pool[Math.floor(Math.random()*pool.length)];
 S.pulls++;S.sE=r==="epic"||r==="legendary"?0:S.sE+1;S.sL=r==="legendary"?0:S.sL+1;
 S.owned[c.id]=cnt(c.id)+1;return{c,isNew:cnt(c.id)===1}}
function doPull(n){
 const cost=n===1?CFG.pullCost:CFG.multiCost;
 if(gold()<cost)return{err:`Gold tidak cukup! Butuh ${cost-gold()} Gold lagi.`};
 setG(gold()-cost);const res=[];for(let i=0;i<n;i++)res.push(pullOne());save();return{res}}

/* ---------- deck pertempuran (aturan Battle Buff Card) ----------
   max CFG.maxSlots kartu, tanpa duplikat id, max CFG.maxLegendary Legendary, hanya kartu yang dimiliki. */
const nLeg=()=>S.deck.filter(d=>C(d)&&C(d).r==="legendary").length;
/* 7 slot deck: Slot 1 = Legendary, Slot 2-3 = Epic, Slot 4-7 = Rare/Common.
   assignSlots mengembalikan isi 5 slot, atau null bila susunan kartu tidak muat. */
function assignSlots(ids){
 const out=Array(CFG.maxSlots).fill(null);
 const L=ids.filter(d=>C(d)&&C(d).r==="legendary"),E=ids.filter(d=>C(d)&&C(d).r==="epic"),O=ids.filter(d=>C(d)&&C(d).r!=="legendary"&&C(d).r!=="epic");
 if(L.length>1||E.length>2||O.length>4)return null;
 if(L.length)out[0]=L[0];
 E.forEach((d,i)=>{out[1+i]=d});
 O.forEach((d,i)=>{out[3+i]=d});
 return out}
function equipErr(id){
 if(!C(id)||!cnt(id))return"Kartu belum dimiliki.";
 if(S.deck.includes(id))return null;
 if(S.deck.length>=CFG.maxSlots)return`Slot penuh (${CFG.maxSlots}). Lepas satu kartu dulu.`;
 if(!assignSlots([...S.deck,id]))return C(id).r==="legendary"?"Slot Legendary (1) sudah terisi.":C(id).r==="epic"?"Slot Epic (2–3) sudah penuh. Lepas satu Epic dulu.":"Slot Rare/Common (4–7) sudah penuh. Lepas satu kartu dulu.";
 if(C(id).r==="legendary"&&nLeg()>=CFG.maxLegendary)return`Maksimal ${CFG.maxLegendary} kartu Legendary per pertempuran.`;
 return null}
function toggleDeck(id){
 if(S.deck.includes(id)){S.deck=S.deck.filter(d=>d!==id);save();return null}
 const e=equipErr(id);if(e)return e;S.deck.push(id);save();return null}
function cleanDeck(){const seen=new Set();let leg=0;
 S.deck=S.deck.filter(id=>{if(!C(id)||!cnt(id)||seen.has(id))return false;seen.add(id);
  if(C(id).r==="legendary"&&++leg>CFG.maxLegendary)return false;return true}).slice(0,CFG.maxSlots);
 const keep=[];for(const id of S.deck)if(assignSlots([...keep,id]))keep.push(id);S.deck=keep;return S.deck}
cleanDeck();

/* ---------- efek kartu saat run dimulai (dipanggil dari Game.newRun) ---------- */
/* gacha otomatis: tiap wave selesai (4/level) + boss tumbang (1/level) = 5 kartu gratis per level */
let lvPulls=0;const drops=[];let dropBusy=false;
function autoPull(){
 if(!CFG.autoPull.enabled||lvPulls>=CFG.autoPull.perLevel)return;
 const r=pullOne();r.n=++lvPulls;save();drops.push(r);runDrops()}
function runDrops(){
 if(dropBusy||!drops.length)return;dropBusy=true;const r=drops.shift();
 let box=document.getElementById("cx-drop");if(!box){box=el("div");box.id="cx-drop";document.body.append(box)}
 box.className="";box.replaceChildren(el("span",null,`Gacha Wave ${r.n}/${CFG.autoPull.perLevel}`),cardEl(r.c,{flip:true,small:true,isNew:r.isNew,count:cnt(r.c.id)}));
 setTimeout(()=>{box.className="out";setTimeout(()=>{box.replaceChildren();dropBusy=false;runDrops()},300)},drops.length?1100:2400)}
let G=null,RUN={ids:[],gold:0,revive:0,used:false};
function agg(ids){const t={};for(const id of ids){const c=C(id),p=power(id);
 for(const k in c.fx){if(k==="eg")continue;const v=c.fx[k];t[k]=(t[k]||0)+(k==="revive"?v:(v>0?v*p:v))}}return t}
function onDown(h){
 if(!RUN.revive||RUN.used||!G)return;RUN.used=true;
 h.dead=false;h.hp=Math.max(1,Math.round(h.maxHp*RUN.revive));h.invuln=2;
 try{G.fx.ring(h.x,h.y,"#ffc83d",30,.6)}catch{}
 setTimeout(()=>{G.stats.ko=Math.max(0,G.stats.ko-1);G.notify(`Phoenix Feather! ${h.name} bangkit`)},0)}
function onRun(g){
 G=g;clearZ();BS=null;lvPulls=0;drops.length=0;
 const ids=cleanDeck().slice(),fx=agg(ids);RUN={ids,gold:fx.gold||0,revive:fx.revive||0,used:false};
 for(const h of g.heroes){
  if(fx.hp){h.maxHp=Math.round(h.maxHp*(1+fx.hp));h.hp=h.maxHp}
  if(fx.atk)h.atk*=1+fx.atk;
  if(fx.def)h.def=Math.max(0,h.def+fx.def);
  if(fx.spd)h.speed*=1+fx.spd;
  if(fx.regen)h.regen*=1+fx.regen;
  h._cb=null}
 if(fx.chain)g.chain.gauge=Math.min(100,fx.chain);
 if(!g.__cardEv){g.__cardEv=1;g.events.on("heroDown",onDown);g.events.on("waveClear",autoPull);g.events.on("bossDie",autoPull);g.events.on("levelStart",()=>{lvPulls=0})}
 if(ids.length)setTimeout(()=>{try{g.notify("Kartu: "+ids.map(i=>C(i).name).join(", "))}catch{}},900)}
{const ob=window.__bankGold;
 if(typeof ob==="function")window.__bankGold=(r,g)=>ob(r,Math.round((+g||0)*(1+(RUN.gold||0))))}

/* ======================= BOSS CARD SYSTEM ======================= */
const PAL={fire:["#ff5a1f","#ffc24a"],ice:["#6fd8ff","#e6fbff"],volt:["#ffe23d","#fffbd0"],blood:["#c4223a","#ff7a8a"]};
const near=(a,b,d)=>Math.hypot(a.x-b.x,a.y-b.y)<d;
/* kind: zone = area berbahaya (telegraph -> aktif dur detik, dot tiap tick), blast = ledakan sekali setelah delay.
   cd = cooldown detik, max = batas pemakaian per pertarungan, minPhase = fase boss minimum, when = syarat kondisi. */
const BC={
 inferno:{id:"inferno",name:"Inferno Ground",msg:"INFERNO GROUND!",style:"fire",kind:"zone",n:2,grow:1,r:30,delay:1.4,dur:5.5,tick:.8,mult:.28,cd:14,max:4,minPhase:0},
 meteor:{id:"meteor",name:"Meteor Strike",msg:"METEOR STRIKE!",style:"fire",kind:"blast",n:3,grow:1,r:22,delay:1.5,stagger:.35,spread:34,mult:1.25,cd:17,max:4,minPhase:1,
  when:(b,g,al)=>b.phase>=2||al.some(x=>al.some(y=>x!==y&&near(x,y,60)))},
 frozen:{id:"frozen",name:"Frozen Field",msg:"FROZEN FIELD!",style:"ice",kind:"zone",n:1,grow:1,r:42,delay:1.5,dur:4.5,tick:1,mult:.12,slow:.5,cd:15,max:4,minPhase:0},
 prison:{id:"prison",name:"Ice Prison",msg:"ICE PRISON!",style:"ice",kind:"zone",n:1,r:20,delay:1.1,dur:2.2,tick:0,mult:0,slow:.8,cd:20,max:3,minPhase:1,
  when:(b,g)=>b.phase>=2||(g.player&&near(g.player,b,45)===false)},
 storm:{id:"storm",name:"Thunderstorm",msg:"THUNDERSTORM!",style:"volt",kind:"blast",n:4,grow:1,r:15,delay:.9,stagger:.5,spread:0,mult:.95,cd:18,max:4,minPhase:0},
 field:{id:"field",name:"Electric Field",msg:"ELECTRIC FIELD!",style:"volt",kind:"zone",n:3,grow:1,r:22,delay:1.2,dur:5,tick:.7,mult:.25,cd:15,max:4,minPhase:0,
  when:b=>b.hpRatio<.85},
 pool:{id:"pool",name:"Blood Pool",msg:"BLOOD POOL!",style:"blood",kind:"zone",n:1,r:26,delay:1.4,dur:5,tick:.8,mult:.22,cd:16,max:3,minPhase:1},
 rain:{id:"rain",name:"Crimson Rain",msg:"CRIMSON RAIN!",style:"blood",kind:"blast",n:3,r:16,delay:1.4,stagger:.4,spread:40,mult:.8,cd:20,max:2,minPhase:2,
  when:b=>b.hpRatio<.5}
};
/* pola per boss: alternate (selang-seling), priority (urutan prioritas), random, cycle (berurutan).
   open = jeda awal, gap = jeda antar kartu per fase, total = batas total kartu per pertarungan, pm = override minPhase. */
const D1={cards:["pool","rain"],pattern:"alternate",open:8,gap:[9,7.5,6.5],total:5};
const DECKS={
 placeholderBoss:D1,vampireLord:D1,
 bossLv2:{cards:["inferno","meteor"],pattern:"alternate",open:5.5,gap:[7,5.8,4.8],total:10},
 bossLv3:{cards:["prison","frozen"],pattern:"priority",open:5.5,gap:[7,5.8,4.8],total:9},
 bossLv4:{cards:["storm","field"],pattern:"random",open:5,gap:[6.5,5.5,4.5],total:10},
 bossLv5:{cards:["inferno","frozen","storm","meteor"],pattern:"cycle",open:5,gap:[7,5.8,4.5],total:12,pm:{inferno:0,frozen:1,storm:1,meteor:2}}
};
const Z=[];let BS=null;
function clearZ(){if(G&&Z.length)setSlow(G,()=>1);Z.length=0}
/* FIX BUG GERAK HERO: slow zona boss tidak lagi menimpa h.speed (cache _cb bisa basi -> kecepatan hero salah).
   Faktor disimpan di h.__zf; perpindahan hero per frame diperkecil di Party.update (speed asli tidak pernah diubah). */
function setSlow(g,f){hookHero(g);for(const h of g.heroes)h.__zf=f(h)}
function hookHero(g){const P=g.party;if(!P||P.__zfW)return;P.__zfW=1;const u=P.update.bind(P);
 /* dibungkus di Party.update (bukan Hero.update: beberapa modul membungkus update per-hero): perpindahan jalan hero di zona diperkecil, dash tidak ikut */
 P.update=function(dt,inp){const hs=this.heroes,pre=[];
  for(const h of hs){const f=h.__zf;pre.push(f>0&&f<1&&!(h.dashT>0)&&isFinite(h.x)&&isFinite(h.y)?[h.x,h.y]:null)}
  const r=u(dt,inp);
  for(let i=0;i<hs.length;i++){const q=pre[i];if(!q)continue;const h=hs[i],f=h.__zf;if(!(f>0&&f<1)||h.dashT>0||!isFinite(h.x)||!isFinite(h.y))continue;h.x=q[0]+(h.x-q[0])*f;h.y=q[1]+(h.y-q[1])*f}
  return r}}
function bossDmg(b,h,mult){
 const lv=(G.waves&&G.waves.level)||1;
 const raw=b.atk*mult*(.85+.07*lv)*(100/(100+(h.def||0)*4))*(.92+Math.random()*.16);
 return Math.max(1,Math.min(Math.round(raw),Math.ceil(h.maxHp*.38)))}
function hurtIn(g,b,z,mult){for(const h of g.heroes)if(!h.dead&&near(h,z,z.r+h.r))h.takeDamage(bossDmg(b,h,mult),z.x,z.y)}
function stepZ(g,b,dt){
 for(let i=Z.length-1;i>=0;i--){const z=Z[i];z.t+=dt;
  if(z.kind==="blast"){
   if(!z.hit&&z.t>=z.delay){z.hit=true;hurtIn(g,b,z,z.mult);g.fx.ring(z.x,z.y,PAL[z.st][0],z.r+6,.35);g.fx.burst(z.x,z.y-2,PAL[z.st][0],8);g.camera.shake(2,.15)}
   if(z.t>=z.delay+.4)Z.splice(i,1)}
  else{
   if(z.t>=z.delay&&z.t<z.delay+z.dur&&z.tick>0&&z.mult>0){z.tk-=dt;if(z.tk<=0){z.tk=z.tick;hurtIn(g,b,z,z.mult)}}
   if(z.t>=z.delay+z.dur+.3)Z.splice(i,1)}}
 setSlow(g,h=>{let m=1;for(const z of Z)if(z.slow&&z.t>=z.delay&&z.t<z.delay+z.dur&&near(h,z,z.r+h.r))m=Math.min(m,1-z.slow);return m})}
function pick(b,g){
 const d=BS.deck,al=g.heroes.filter(h=>!h.dead);if(!al.length)return null;
 const av=d.cards.map(id=>BC[id]).filter(c=>BS.cd[c.id]<=0&&BS.uses[c.id]<c.max&&b.phase>=(d.pm&&d.pm[c.id]!=null?d.pm[c.id]:c.minPhase)&&(!c.when||c.when(b,g,al)));
 if(!av.length)return null;
 if(d.pattern==="priority")return av[0];
 if(d.pattern==="random")return av[Math.floor(Math.random()*av.length)];
 if(d.pattern==="cycle"){const o=d.cards,li=o.indexOf(BS.last);
  for(let k=1;k<=o.length;k++){const f=av.find(c=>c.id===o[(li+k+o.length)%o.length]);if(f)return f}return av[0]}
 const o=av.filter(c=>c.id!==BS.last),a=o.length?o:av;return a[Math.floor(Math.random()*a.length)]}
function cast(b,g,c){
 const al=g.heroes.filter(h=>!h.dead);if(!al.length)return;
 const n=c.n+(c.grow&&b.phase>=2?1:0);
 for(let i=0;i<n;i++){
  const h=i===0&&g.player&&!g.player.dead?g.player:al[Math.floor(Math.random()*al.length)];
  const j=i===0?(c.kind==="blast"?(c.spread?c.spread*.4:0):0):(c.spread||26);
  Z.push({st:c.style,kind:c.kind,x:h.x+(Math.random()*2-1)*j,y:h.y+(Math.random()*2-1)*j,r:c.r,t:0,
   delay:c.delay+(c.kind==="blast"?i*(c.stagger||0):0),dur:c.dur||0,tick:c.tick||0,tk:0,mult:c.mult,slow:c.slow||0,hit:false})}
 const d=BS.deck;
 BS.cd[c.id]=c.cd;BS.uses[c.id]++;BS.total++;BS.last=c.id;BS.gap=d.gap[Math.min(b.phase,2)]*(.85+Math.random()*.3);
 BS.fl=.7;BS.fc=PAL[c.style][0];
 g.notify(c.msg);g.events.emit("bossWindup",{pattern:"card"})}
function newState(b){
 const deck=DECKS[b.cfg&&b.cfg.id]||null,s={boss:b,deck,t:0,gap:deck?deck.open:0,cd:{},uses:{},last:null,total:0,fl:0,fc:"#fff"};
 if(deck)deck.cards.forEach((id,i)=>{s.cd[id]=BC[id].cd*.4*i;s.uses[id]=0});
 return s}
function tick(b,dt){
 const g=b.game;G=g;
 if(!BS||BS.boss!==b){clearZ();BS=newState(b)}
 if(b.state==="dying"){clearZ();return}
 if(!BS.deck)return;
 stepZ(g,b,dt);
 BS.fl=Math.max(0,BS.fl-dt);BS.gap-=dt*((b.cdMul||1)*(window.__dAs||1));
 for(const k in BS.cd)BS.cd[k]=Math.max(0,BS.cd[k]-dt*((b.cdMul||1)*(window.__dAs||1)));
 if(BS.gap>0||(b.state!=="idle"&&b.state!=="recover")||BS.total>=BS.deck.total||Z.length>6)return;
 const c=pick(b,g);if(c)cast(b,g,c);else BS.gap=.5}
function draw(c,b){
 if(!BS||BS.boss!==b)return;
 const time=b.game.time||0;
 if(BS.fl>0){c.save();c.strokeStyle=BS.fc;c.globalAlpha=BS.fl/.7;c.lineWidth=2;c.beginPath();c.arc(Math.round(b.x),Math.round(b.y),10+(1-BS.fl/.7)*34,0,6.283);c.stroke();c.restore()}
 for(const z of Z)drawZone(c,z,time)}
function drawZone(c,z,time){
 const[a,b2]=PAL[z.st],P=6.283;c.save();c.translate(Math.round(z.x),Math.round(z.y));
 const circ=(r,fill)=>{c.beginPath();c.arc(0,0,r,0,P);fill?c.fill():c.stroke()};
 if(z.t<z.delay){
  const p=z.t/z.delay;
  c.globalAlpha=.55+.35*Math.sin(z.t*18);c.strokeStyle=a;c.lineWidth=1.5;c.setLineDash([4,3]);circ(z.r,false);c.setLineDash([]);
  c.fillStyle=a;c.globalAlpha=.1+.12*p;circ(z.r,true);c.globalAlpha=.12+.3*p;circ(Math.max(1,z.r*p),true);
  if(Math.sin(z.t*24)>0){c.globalAlpha=.95;c.fillStyle=b2;c.fillRect(-1,-6,2,6);c.fillRect(-1,2,2,2)}
  if(z.kind==="blast"){
   c.globalAlpha=.9;c.fillStyle=b2;c.strokeStyle=b2;
   if(z.st==="volt"){if(p>.7){c.lineWidth=2;c.beginPath();c.moveTo(0,-70);c.lineTo(4,-40);c.lineTo(-3,-20);c.lineTo(0,0);c.stroke()}}
   else c.fillRect(-2,Math.round(-60*(1-p)),4,4)}}
 else if(z.kind==="blast"){
  const f=(z.t-z.delay)/.4;c.globalAlpha=Math.max(0,1-f);c.fillStyle=b2;circ(z.r*(.6+.6*f),true)}
 else{
  const f=.5+.5*Math.sin(time*6);
  c.fillStyle=a;c.globalAlpha=.2+.12*f;circ(z.r,true);c.globalAlpha=.8;c.strokeStyle=b2;c.lineWidth=1;circ(z.r,false);
  c.fillStyle=b2;
  for(let k=0;k<6;k++){const ang=k*1.047+time*(z.st==="ice"?.6:1.5),rr=z.r*(.3+.6*((time*.7+k*.37)%1));
   c.globalAlpha=.7;c.fillRect(Math.round(Math.cos(ang)*rr),Math.round(Math.sin(ang)*rr*.8-((time*20+k*7)%8)),2,2)}
  if(z.st==="volt"&&Math.floor(time*10)%2){c.globalAlpha=.9;c.strokeStyle=b2;c.beginPath();let px=-z.r*.6;c.moveTo(px,0);
   for(let j=0;j<4;j++){px+=z.r*.3;c.lineTo(px,((j*53+Math.floor(time*10)*17)%9)-4)}c.stroke()}
  if(z.slow>=.7){c.globalAlpha=.9;c.strokeStyle=b2;c.lineWidth=2;
   for(let k=0;k<8;k++){const ang=k*Math.PI/4,x=Math.cos(ang)*z.r,y=Math.sin(ang)*z.r*.9;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-10);c.stroke()}}}
 c.restore()}
window.__bossCards={tick,draw,Z,DECKS,BC,cast,get state(){return BS},reset(){clearZ();BS=null}};
window.__cards={autoPull,get lvPulls(){return lvPulls},get game(){return G},CFG,CARDS,ICONS,S,onRun,pullOne,doPull,rollRarity,toggleDeck,equipErr,cleanDeck,fxText,power,get run(){return RUN}};

/* ======================= UI ======================= */
const $=id=>document.getElementById(id);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const NS="http://www.w3.org/2000/svg";
function svg(icon){const s=document.createElementNS(NS,"svg");s.setAttribute("viewBox","0 0 24 24");
 const p=document.createElementNS(NS,"path");p.setAttribute("d",ICONS[icon]||ICONS.star);p.setAttribute("fill-rule","evenodd");s.append(p);return s}
function cardEl(c,o={}){
 const e=el("div",`cx ${c.r}${o.small?" sm":""}${o.flip?" flip":""}${o.locked?" locked":""}`);e.style.setProperty("--rc",RC[c.r]);
 const art=el("div","art");art.append(o.locked?el("span","q","?"):svg(c.icon));e.append(art);
 e.append(el("b",null,o.locked?"???":c.name),el("i",null,RL[c.r]));
 if(!o.locked)e.append(el("p",null,fxText(c.fx,o.pw||1)));
 if(c.set&&!o.locked&&window.__egypt)window.__egypt.decorate(e,c);
  if(o.count>1)e.append(el("span","cnt","×"+o.count));
 if(o.isNew)e.append(el("span","new","NEW"));
 return e}

window.__initCards=(game,assets)=>{
 G=game;
 const title=$("screen-title"),gRoot=$("screen-gacha"),cRoot=$("screen-cards"),bGacha=$("btn-gacha"),bCards=$("btn-cards");
 if(!title||!gRoot||!cRoot||!bGacha||!bCards)return;
 const coin=((assets&&assets.get&&assets.get("coin_1"))||{}).src||"";
 const goldRow=()=>{const r=el("div","shop-gold");if(coin){const i=el("img");i.alt="";i.src=coin;r.append(i)}const v=el("b");r.append(v,el("span",null,"Gold"));r.val=v;return r};
 const label=()=>{bCards.textContent=`Card Collection · Deck ${S.deck.length}/${CFG.maxSlots}`};
 const keyHandlers=[];
 const onKey=e=>{if(e.code==="Escape"){const f=keyHandlers.find(k=>!k.root.classList.contains("hidden"));if(f)f.close()}};
 document.addEventListener("keydown",onKey);

 /* ----- GACHA ----- */
 const gCard=el("div","card shop-card"),gGold=goldRow(),gRates=el("div","gx-rates"),gPity=el("div","gx-pity"),
  stage=el("div","gx-stage"),btnRow=el("div","cx-row"),b1=el("button","btn"),bN=el("button","btn"),gMsg=el("div","shop-msg"),gBack=el("button","btn ghost","Kembali");
 gMsg.setAttribute("role","status");btnRow.append(b1,bN);
 gCard.append(el("h2",null,"Card Gacha"),gGold,gRates,gPity,stage,btnRow,gMsg,gBack);gRoot.replaceChildren(gCard);
 let busy=false,timer=0,showFn=null;
 const msg=(t,bad)=>{gMsg.textContent=t;gMsg.className="shop-msg"+(bad?" bad":"")};
 const refreshG=()=>{
  gGold.val.textContent=gold();
  const tot=RAR.reduce((a,k)=>a+Math.max(0,+CFG.rates[k]||0),0)||1;
  gRates.replaceChildren(...RAR.map(k=>{const s=el("span",null,`${RL[k]} ${Math.round((Math.max(0,+CFG.rates[k]||0))/tot*1000)/10}%`);s.style.color=RC[k];return s}));
  gPity.textContent=`Pity: Epic+ dijamin dalam ${Math.max(0,CFG.pity.epic-S.sE)} tarikan · Legendary dalam ${Math.max(0,CFG.pity.legendary-S.sL)} tarikan`+(window.__weapons?(window.__weapons.left().length?` · Legendary Weapon dijamin dalam ${window.__weapons.pityLeft()} tarikan (${window.__weapons.left().length} tersisa)`:" · Semua Legendary Weapon terkumpul"):"");
  b1.textContent=`Tarik ×1 · ${CFG.pullCost}`;bN.textContent=`Tarik ×${CFG.multiCount} · ${CFG.multiCost}`;
  b1.disabled=bN.disabled=busy;label()};
 function reveal(res){
  busy=true;refreshG();stage.replaceChildren();
  const best=res.reduce((m,x)=>Math.max(m,RAR.indexOf(x.c.r)),0);
  const pack=el("div","gx-pack");pack.style.setProperty("--glow",RC[RAR[best]]);pack.append(el("span",null,"✦"));stage.append(pack);
  let shown=false;
  showFn=()=>{if(shown)return;shown=true;clearTimeout(timer);pack.remove();
   const grid=el("div","gx-grid"+(res.length>1?" multi":""));
   res.forEach((x,i)=>{const ce=cardEl(x.c,{small:res.length>1,flip:true,isNew:x.isNew,count:cnt(x.c.id),pw:power(x.c.id)});ce.style.animationDelay=i*.13+"s";grid.append(ce)});
   stage.append(grid);
   const best2=RAR[best];msg(res.length>1?`Dapat ${res.length} kartu! Terbaik: ${RL[best2]}.`:`${res[0].c.name} (${RL[best2]})${res[0].isNew?" — kartu baru!":" — duplikat, bonus kekuatan naik."}`);
   setTimeout(()=>{busy=false;refreshG()},res.length*130+450)};
  timer=setTimeout(()=>{pack.classList.add("burst");timer=setTimeout(showFn,420)},850)}
 stage.onclick=()=>{if(showFn)showFn()};
 const go=n=>{if(busy)return;const r=doPull(n);if(r.err){msg(r.err,1);return}msg("");reveal(r.res)};
 b1.onclick=()=>go(1);bN.onclick=()=>go(CFG.multiCount);
 const openG=()=>{title.classList.add("hidden");gRoot.classList.remove("hidden");busy=false;showFn=null;stage.replaceChildren();msg("");refreshG()};
 const closeG=()=>{clearTimeout(timer);gRoot.classList.add("hidden");title.classList.remove("hidden");label()};
 bGacha.onclick=openG;gBack.onclick=closeG;keyHandlers.push({root:gRoot,close:closeG});

 /* ----- COLLECTION ----- */
 const cCard=el("div","card shop-card"),slotsHead=el("div","cx-h"),slots=el("div","cx-slots"),rule=el("div","cx-rule"),
  detail=el("div","cx-detail"),filt=el("div","cx-filt"),grid=el("div","cx-grid"),cMsg=el("div","shop-msg"),cBack=el("button","btn ghost","Kembali");
 cMsg.setAttribute("role","status");
 cCard.append(el("h2",null,"Card Collection"),slotsHead,slots,rule,cMsg,detail,filt,grid,cBack);cRoot.replaceChildren(cCard);
 let sel=null,flt="all";
 const cm=(t,bad)=>{cMsg.textContent=t||"";cMsg.className="shop-msg"+(bad?" bad":"")};
 function renderC(){
  slotsHead.textContent=`Dibawa ke Pertempuran (${S.deck.length}/${CFG.maxSlots})`;
  rule.textContent=`Aturan: ${CFG.maxSlots} slot (1: Legendary, 2–3: Epic, 4–7: Rare/Common), tanpa duplikat, maks ${CFG.maxLegendary} Legendary. Kartu tidak habis dipakai; koleksi tetap permanen.`;
  const asg=assignSlots(S.deck)||S.deck;
  slots.replaceChildren(...Array.from({length:CFG.maxSlots},(_,i)=>{const id=asg[i];
   if(!id){const lb=["Legendary","Epic","Epic","R/C","R/C","R/C","R/C"][i];return el("div","cx-slot",`Slot ${i+1}\n${lb}`)}
   const e=cardEl(C(id),{small:true,pw:power(id)});e.onclick=()=>{toggleDeck(id);cm("");renderC()};return e}));
  const own=CARDS.filter(c=>cnt(c.id)).length,tot=CARDS.reduce((a,c)=>a+cnt(c.id),0);
  filt.replaceChildren(...["all",...RAR].map(k=>{const b=el("button","cx-f"+(flt===k?" on":""),k==="all"?`Semua ${own}/${CARDS.length}`:RL[k][0]);if(k!=="all")b.style.borderColor=RC[k];b.onclick=()=>{flt=k;renderC()};return b}));
  grid.replaceChildren(...CARDS.filter(c=>flt==="all"||c.r===flt).sort((a,b)=>RAR.indexOf(b.r)-RAR.indexOf(a.r)).map(c=>{
   const e=cardEl(c,{small:true,locked:!cnt(c.id),count:cnt(c.id),pw:power(c.id)});
   if(sel===c.id)e.classList.add("sel");if(S.deck.includes(c.id))e.classList.add("eq");
   e.onclick=()=>{sel=c.id;cm("");renderC()};return e}));
  if(own===0&&!sel)filt.append(el("span","cx-empty"," Belum ada kartu — coba Card Gacha!"));
  tot;renderD()}
 function renderD(){
  detail.replaceChildren();if(!sel)return;const c=C(sel),n=cnt(sel);
  if(!n){detail.append(el("p","cx-hint","Kartu ini belum dimiliki. Dapatkan lewat Card Gacha."));return}
  const left=cardEl(c,{pw:power(sel)}),right=el("div","cx-info");
  right.append(el("b",null,c.name),el("span",null,`Rarity: ${RL[c.r]}`),el("span",null,`Dimiliki: ×${n}`),
   el("span",null,n>1?`Bonus duplikat: +${Math.round((power(sel)-1)*100)}% efek (maks +${Math.round(CFG.dupBonus*CFG.dupCap*100)}%)`:"Duplikat menambah kekuatan efek."),
   el("span","fx",fxText(c.fx,power(sel))),el("em",null,c.flavor));
  const eq=S.deck.includes(sel),b=el("button","btn"+(eq?" ghost":""),eq?"Lepas dari Deck":"Bawa ke Pertempuran");
  b.onclick=()=>{const e=toggleDeck(sel);cm(e||(S.deck.includes(sel)?`${c.name} dibawa ke pertempuran.`:`${c.name} dilepas.`),!!e);renderC()};
  right.append(b);detail.append(left,right)}
 const openC=()=>{title.classList.add("hidden");cRoot.classList.remove("hidden");cm("");renderC()};
 const closeC=()=>{cRoot.classList.add("hidden");title.classList.remove("hidden");label()};
 bCards.onclick=openC;cBack.onclick=closeC;keyHandlers.push({root:cRoot,close:closeC});
 label()};
})();
});

/* >>> blok #7 [blok-7] */
HC.add(7,"blok-7",function(){
/* ===== ANCIENT EGYPT EXPANSION — PHASE 1: CARD EXPANSION =====
   Menambah kartu baru (id berawalan "eg_") ke daftar CARDS yang sudah ada, sehingga otomatis masuk
   Card Collection, Gacha (pool per rarity), Deck, dan sistem duplikat.
   Efek lama (atk/def/spd/hp/regen/chain/gold/revive) tetap dipakai lewat sistem kartu lama.
   Efek baru ada di fx.eg dan dijalankan modul ini lewat event & API game yang sudah ada
   (damageEnemy/takeDamage/receiveHeal/st.mark) tanpa mengubah rumus combat. */
(()=>{
"use strict";
const K=window.__cards;if(!K||!K.CARDS||!K.ICONS)return;

/* ---------- ikon SVG bertema Mesir (viewBox 24x24, fill-rule evenodd) ---------- */
const ICONS={
 ankh:"M12 1.5a5 5 0 100 10 5 5 0 000-10zm0 2.4a2.6 2.6 0 110 5.2 2.6 2.6 0 010-5.2zM10.8 12h2.4v3h4.5v2.4h-4.5V22.500h-2.400v-5.100H6.300V15h4.500z",
 eye:"M1.500 10.500C4.500 6.500 8 5 12 5s7.500 1.500 10.500 5.500c-3 4-6.500 5.500-10.500 5.500S4.500 14.500 1.500 10.500zM12 7.300a3.200 3.200 0 100 6.400 3.200 3.200 0 000-6.400zm0 1.800a1.400 1.400 0 110 2.800 1.400 1.400 0 010-2.800zM10.800 16.800h2.400v3.200h4.300v2.200H10.800z",
 scarab:"M12 2.500l2.200 2.600H9.800zM12 6.500c3.300 0 5.700 2.700 5.700 6.500S15.300 20 12 20s-5.700-3.200-5.700-7S8.700 6.500 12 6.500zm-.7 1.400V18.600h1.400V7.900zM2.500 7.500l4 2.300-.7 1.700L2 9.700zM21.500 7.500l-4 2.300.7 1.700 3.800-1.800zM2 12.800l3.800.3-.1 1.800-3.800-.3zM22 12.800l-3.800.3.100 1.800 3.800-.3zM3.500 18.300l3.100-2.200 1 1.500-3.100 2.200zM20.500 18.300l-3.100-2.200-1 1.500 3.100 2.200z",
 pharaoh:"M12 1.500c4.700 0 7.200 2.900 7.200 6.800v3.200l2.600 10H17l-.9-4H7.900l-.9 4H2.200l2.600-10V8.300C4.800 4.400 7.300 1.500 12 1.500zm0 2.800c-2.700 0-4.300 1.700-4.300 4.300v4.200c0 2.400 1.900 4 4.300 4s4.300-1.600 4.300-4V8.600c0-2.600-1.600-4.300-4.300-4.300zM9.200 9.300H11v1.300H9.200zM13 9.300h1.800v1.300H13zM10.900 17.500h2.200V22h-2.200z",
 anubis:"M5.500 1l4 6.200 2.500-.8 2.500.8 4-6.200 1.300 9.500-2 3.400-1.800 1.300V19L12 22.500 8.500 19v-4.800l-1.800-1.300-2-3.400zM8.700 10.800h2.200v1.700H8.700zM13.100 10.800h2.200v1.700h-2.200zM11 15.500h2L12 18z",
 sun:"M12 6.300a5.700 5.700 0 100 11.400 5.700 5.700 0 000-11.400zM11 1h2v3.200h-2zM11 19.800h2V23h-2zM1 11h3.200v2H1zM19.800 11H23v2h-3.200zM3.800 5.200l1.400-1.400 2.200 2.200-1.400 1.400zM16.600 18l1.400-1.400 2.200 2.200-1.400 1.400zM18.800 3.800l1.400 1.400L18 7.400 16.600 6zM5.200 20.200L3.800 18.800 6 16.600l1.400 1.400z",
 wings:"M12 4l1.300 3.500h-2.600zM11 9.500C8.500 6 4.500 5 .8 6.500 2 9.500 4.200 11.200 7 11.800 5.200 12.600 4 14 3.500 16c3 .3 5.500-.5 7.500-2.300V21h2v-7.300c2 1.800 4.500 2.600 7.500 2.300-.5-2-1.700-3.400-3.500-4.200 2.800-.6 5-2.300 6.200-5.300C19.500 5 15.500 6 13 9.500z",
 wind:"M2 8h10.500a2.700 2.700 0 10-2.700-2.700H8a4.500 4.500 0 114.500 4.500H2zM2 13.500h15.500a2.700 2.700 0 11-2.700 2.700h-1.800a4.500 4.500 0 104.500-4.500H2zM2 19h7.500v-1.800H2z",
 scales:"M11 1.500h2V4h7.500v1.800h-1.300l3.200 7.200c0 2-2 3.500-4.500 3.500S13.500 15 13.500 13l3.200-7.200H13V19.500h4.500V22h-11v-2.500H11V5.800H7.300L10.500 13c0 2-2 3.500-4.500 3.500S1.500 15 1.500 13l3.200-7.200H3.500V4H11zM3.300 12.500h5.400L6 6.500zM15.300 12.500h5.400l-2.700-6z",
 glyph:"M5 1.500h14a2 2 0 012 2v17a2 2 0 01-2 2H5a2 2 0 01-2-2v-17a2 2 0 012-2zm.5 2.300v16.400h13V3.800zM8 6h3v1.600H8zM13 6h3v1.600h-3zM8 9.500h8v1.200H8zM8.500 12.500l1.500 2 1.500-2zM13 12.500h3v3h-3zM8 17h8v1.500H8z",
 wrap:"M12 1.500a8 8 0 018 8v5a8 8 0 01-16 0v-5a8 8 0 018-8zM5.800 9.800L18.200 7l.4 1.700-12.400 2.800zM5.600 13.500l12.800-2.900.4 1.700L6 15.200zM6.400 17l11.200-2.500.5 1.700-11.200 2.500z",
 cobra:"M10 1.500c3 0 5 2 5 4.500 0 1.500-.8 2.700-2 3.500l1.300 3.500c.4 1.200 0 2.200-1 3l-2 1.600c-.8.700-.8 1.600.2 2.200l3.500 2.200-1 1.500L6 19.500c0-1.600.6-2.500 1.700-3.500l2.200-2c.7-.6.800-1.200.5-2L9 8.700C7.500 8 6.500 6.800 6.500 5.300 6.500 3 8 1.500 10 1.500zm.2 3.200a1 1 0 100 2 1 1 0 000-2z"
};
Object.assign(K.ICONS,ICONS);

/* ---------- daftar kartu baru (hanya Common / Rare / Legendary) ---------- */
const E=(id,name,r,icon,fx,flavor)=>({id,name,r,icon,set:"egypt",fx,flavor});
const NEW=[
 /* COMMON */
 E("eg_scarab_charm","Scarab Charm","common","scarab",{atk:.06,eg:{xdmg:{c:.12,m:.6}}},"Kumbang suci pembawa rezeki."),
 E("eg_ankh_amulet","Ankh Amulet","common","ankh",{hp:.05,eg:{waveHeal:.08}},"Simbol hidup abadi di lehermu."),
 E("eg_dune_sandals","Dune Sandals","common","boot",{spd:.05,eg:{slow:{c:.10,f:.7,dur:1.5}}},"Pasir mengikat langkah musuh."),
 E("eg_nile_vial","Nile Water Vial","common","drop",{regen:.15,eg:{steal:.04}},"Setetes air sungai Nil."),
 E("eg_hiero_tablet","Hieroglyph Tablet","common","glyph",{chain:15,eg:{killChain:1.5}},"Kata-kata kuno yang berbisik."),
 E("eg_ra_ember","Ember of Ra","common","sun",{eg:{burn:{c:.12,dps:.14,dur:3}}},"Bara kecil dari cakram matahari."),
 E("eg_golden_ushabti","Golden Ushabti","common","pharaoh",{gold:.12,def:2},"Patung emas penjaga makam."),
 E("eg_papyrus_ward","Papyrus Ward","common","glyph",{eg:{shield:.10}},"Mantra tertulis pelindung jiwa."),
 E("eg_jackal_whistle","Jackal Whistle","common","anubis",{spd:.04,eg:{stun:{c:.06,dur:.8}}},"Panggilan serigala gurun."),
 /* RARE */
 E("eg_eye_horus","Eye of Horus","rare","eye",{atk:.08,eg:{mark:{c:.25,dur:4}}},"Mata elang yang melihat kelemahan."),
 E("eg_scarab_swarm","Scarab Swarm","rare","scarab",{eg:{scarab:{c:.35,r:42,m:.9}}},"Ribuan kumbang keluar dari bangkai."),
 E("eg_khopesh","Khopesh of Dawn","rare","sword",{atk:.14,eg:{xdmg:{c:.20,m:.8}}},"Pedang sabit para firaun."),
 E("eg_desert_storm","Desert Storm","rare","wind",{spd:.10,def:2},"Angin gurun mempercepat langkahmu."),
 E("eg_anubis_scales","Scales of Anubis","rare","scales",{def:3,eg:{exec:.15}},"Hati yang berat tak akan selamat."),
 E("eg_sacred_flame","Sacred Flame","rare","flame",{eg:{burn:{c:.28,dps:.22,dur:3.5}}},"Api kuil yang tak pernah padam."),
 E("eg_pharaoh_guard","Pharaoh's Guard","rare","pharaoh",{def:3,eg:{shield:.22}},"Pengawal kerajaan berselimut emas."),
 E("eg_mummy_binding","Mummy Binding","rare","wrap",{eg:{stun:{c:.12,dur:1.1},slow:{c:.20,f:.6,dur:2}}},"Perban terkutuk yang membelit."),
 E("eg_isis_blessing","Isis' Blessing","rare","wings",{eg:{waveHeal:.16,steal:.06}},"Sayap sang dewi melindungi."),
 /* LEGENDARY */
 E("eg_pharaoh_crown","Pharaoh's Divine Crown","legendary","pharaoh",{atk:.18,hp:.15,gold:.25,eg:{curse:{f:.7,mark:3}}},"Mahkota ganda penguasa dua negeri."),
 E("eg_anubis_judgment","Anubis' Judgment","legendary","anubis",{atk:.15,eg:{exec:.22,steal:.05}},"Timbangan akhir bagi setiap jiwa."),
 E("eg_horus_wrath","Wrath of Horus","legendary","eye",{spd:.10,eg:{mark:{c:.5,dur:5},xdmg:{c:.2,m:1.2}}},"Sang elang langit menuntut balas."),
 E("eg_ra_sun_disc","Sun Disc of Ra","legendary","sun",{regen:.2,eg:{sun:{every:7,r:80,dps:.3,dur:4}}},"Cakram surya membakar para penista."),
 E("eg_eternal_ankh","Eternal Ankh","legendary","ankh",{hp:.12,eg:{ankh:.4}},"Kunci kehidupan yang membuka kematian."),
 E("eg_khepri","Khepri, Scarab God","legendary","scarab",{atk:.10,eg:{scarab:{c:.5,r:55,m:1.4},killChain:3}},"Dewa matahari terbit dalam wujud kumbang.")
];
for(const c of NEW)if(!K.CARDS.some(x=>x.id===c.id))K.CARDS.push(c);

/* ---------- teks efek (dipakai Collection/Gacha/Detail lewat fxText) ---------- */
function text(eg,p=1){
 const o=[],pc=v=>Math.round(Math.min(.95,v*p)*100);
 if(eg.xdmg)o.push(`${pc(eg.xdmg.c)}% peluang +${Math.round(eg.xdmg.m*p*100)}% damage`);
 if(eg.steal)o.push(`Lifesteal ${Math.round(eg.steal*p*100)}%`);
 if(eg.burn)o.push(`${pc(eg.burn.c)}% peluang Burn ${eg.burn.dur}s`);
 if(eg.slow)o.push(`${pc(eg.slow.c)}% peluang Slow ${Math.round((1-eg.slow.f)*100)}%`);
 if(eg.stun)o.push(`${pc(eg.stun.c)}% peluang Stun ${eg.stun.dur}s`);
 if(eg.mark)o.push(`${pc(eg.mark.c)}% peluang Rapuh ${eg.mark.dur}s`);
 if(eg.exec)o.push(`Eksekusi musuh <${Math.round(eg.exec*100)}% HP`);
 if(eg.shield)o.push(`Perisai ${pc(eg.shield)}% HP tiap wave`);
 if(eg.waveHeal)o.push(`Heal ${pc(eg.waveHeal)}% HP tiap wave`);
 if(eg.killChain)o.push(`+${eg.killChain} Chain/kill`);
 if(eg.scarab)o.push(`${pc(eg.scarab.c)}% kill → ledakan scarab`);
 if(eg.ankh)o.push(`Bangkitkan hero jatuh (${pc(eg.ankh)}% HP) 1x/level`);
 if(eg.sand)o.push(`Badai pasir tiap ${eg.sand.every}s (Slow area)`);
 if(eg.sun)o.push(`Cakram Ra: Burn area tiap ${eg.sun.every}s`);
 if(eg.curse)o.push("Musuh baru: Slow + Rapuh");
 return o}

/* ---------- dekorasi kartu: hieroglif + warna emas-biru ---------- */
const SVGNS="http://www.w3.org/2000/svg";
function glyphEl(icon){const s=document.createElementNS(SVGNS,"svg");s.setAttribute("viewBox","0 0 24 24");
 const p=document.createElementNS(SVGNS,"path");p.setAttribute("d",ICONS[icon]);p.setAttribute("fill-rule","evenodd");s.append(p);return s}
function decorate(e,c){
 e.classList.add("eg");
 const g=document.createElement("div");g.className="eg-gl";
 for(const i of["eye","ankh","scarab","glyph","ankh"])g.append(glyphEl(i));
 e.append(g)}

/* ---------- agregasi efek eg dari deck yang dibawa ---------- */
function totals(ids){
 const T={};
 const add=(k,o)=>{const t=T[k]||(T[k]={});for(const n in o)t[n]=(t[n]||0)+o[n]};
 for(const id of ids){const c=K.CARDS.find(x=>x.id===id);if(!c||!c.fx.eg)continue;
  const p=K.power(id),eg=c.fx.eg,ch=v=>Math.min(.95,v*p);
  if(eg.xdmg)add("xdmg",{c:ch(eg.xdmg.c),m:eg.xdmg.m*p});
  if(eg.steal)add("steal",{v:eg.steal*p});
  if(eg.burn){add("burn",{c:ch(eg.burn.c),d:eg.burn.dps*p});T.burn.dur=Math.max(T.burn.dur||0,eg.burn.dur)}
  if(eg.slow){add("slow",{c:ch(eg.slow.c)});T.slow.f=Math.min(T.slow.f||1,eg.slow.f);T.slow.dur=Math.max(T.slow.dur||0,eg.slow.dur)}
  if(eg.stun){add("stun",{c:ch(eg.stun.c)});T.stun.dur=Math.max(T.stun.dur||0,eg.stun.dur)}
  if(eg.mark){add("mark",{c:ch(eg.mark.c)});T.mark.dur=Math.max(T.mark.dur||0,eg.mark.dur)}
  if(eg.exec)add("exec",{v:eg.exec*p});
  if(eg.shield)add("shield",{v:eg.shield*p});
  if(eg.waveHeal)add("waveHeal",{v:eg.waveHeal*p});
  if(eg.killChain)add("killChain",{v:eg.killChain*p});
  if(eg.scarab){add("scarab",{c:ch(eg.scarab.c),m:eg.scarab.m*p});T.scarab.r=Math.max(T.scarab.r||0,eg.scarab.r)}
  if(eg.ankh)add("ankh",{v:Math.min(.9,eg.ankh*p)});
  if(eg.sand)T.sand={every:Math.min(T.sand?T.sand.every:99,eg.sand.every),r:eg.sand.r,f:eg.sand.f,dur:eg.sand.dur};
  if(eg.sun)T.sun={every:Math.min(T.sun?T.sun.every:99,eg.sun.every),r:eg.sun.r,d:eg.sun.dps*p,dur:eg.sun.dur};
  if(eg.curse)T.curse=eg.curse}
 for(const k of["xdmg","burn","slow","stun","mark","scarab"])if(T[k])T[k].c=Math.min(.95,T[k].c);
 return Object.keys(T).length?T:null}

/* ---------- runtime ---------- */
let G=null,T=null,sandT=0,sunT=0,ankhUsed=false,inScarab=false,carry=0;
const rnd=Math.random,isHero=a=>!!G&&G.heroes.includes(a);
const live=e=>e&&!e.remove&&e.state!=="dying"&&e.hp>0;

function dirDmg(e,n,col){
 if(!live(e)||e.immune||e.state==="spawn"||n<=0)return;
 if(e.isBoss){e.takeDamage(n,0,0);return}
 e.hp=Math.max(0,e.hp-n);e.flash=1;e.lastHitTimer=2.5;
 G.fx.damageNumber(e.x+(rnd()*6-3),e.y-22,n,col||"#ffd35a");
 if(e.hp<=0)e.die()}
/* FIX BUG SLOW KARTU (Creme Brulee, Honey Waffle, Dune Sandals, Mummy Binding, dll):
   Dulu memakai properti e.__sl yang SAMA dengan slow item di data/items.js (struktur beda {t,f} vs {t,sp0}) dan menulis e.speed
   dengan kali/bagi -> speed musuh jadi NaN, posisi musuh NaN, lalu hero ikut tertarik/terlempar ke kiri-kanan map.
   Sekarang: properti sendiri (__csl) dan slow dihitung dengan memperkecil perpindahan musuh per frame — e.speed TIDAK PERNAH ditulis. */
function setSlow(e,f,dur){
 if(!live(e))return;if(e.isBoss)f=Math.max(f,.75);
 if(!(f>0&&f<=1)||!(dur>0))return;
 hookEnemy();
 if(!e.__csl)e.__csl={t:0,f:1};
 if(f<e.__csl.f||e.__csl.t<=0)e.__csl.f=f;
 e.__csl.t=Math.max(e.__csl.t,dur)}
function hookEnemy(){const e0=G&&G.enemies&&G.enemies[0];if(!e0)return;const EP=Object.getPrototypeOf(e0);if(EP.__cslW)return;EP.__cslW=1;const u=EP.update;
 EP.update=function(...a){const s=this.__csl;if(!s||!(s.t>0)||!(s.f>0&&s.f<1))return u.apply(this,a);
  const x0=this.x,y0=this.y,r=u.apply(this,a);
  if(isFinite(x0)&&isFinite(y0)&&isFinite(this.x)&&isFinite(this.y)){this.x=x0+(this.x-x0)*s.f;this.y=y0+(this.y-y0)*s.f}
  return r}}
function setStun(e,dur){
 if(!live(e)||e.isBoss||e.immune||e.state==="spawn")return;
 if(e.cfg&&e.cfg.superArmor&&(e.state==="windup"||e.state==="charge"))return;
 e.__stun=Math.max(e.__stun||0,dur);e.state="hurt";e.stateT=Math.max(e.stateT||0,dur);e.tele=null;
 G.fx.damageNumber(e.x,e.y-30,"STUN","#ffe23d",true)}
function setMark(e,dur){if(live(e)){e.st=e.st||{};e.st.mark=Math.max(e.st.mark||0,dur)}}
function setBurn(e,d,dur){if(live(e)&&!e.immune){e.__bn={t:dur,d:Math.max(1,Math.round(d)),tk:1};}}

function onHit(ev){
 if(!T||!G)return;const{enemy:e,dmg,attacker:a}=ev;
 if(!e||!isHero(a))return;
 if(T.steal){carry+=dmg*T.steal.v;const n=Math.floor(carry);if(n>0){carry-=n;a.receiveHeal(n,{silentChain:true})}}
 if(!live(e))return;
 if(T.xdmg&&rnd()<T.xdmg.c){dirDmg(e,Math.max(1,Math.round(dmg*T.xdmg.m)),"#ffd35a");G.fx.ring(e.x,e.y,"#ffd35a",14,.3)}
 if(T.burn&&rnd()<T.burn.c)setBurn(e,a.atk*T.burn.d,T.burn.dur||3);
 if(T.slow&&rnd()<T.slow.c)setSlow(e,T.slow.f,T.slow.dur||1.5);
 if(T.stun&&rnd()<T.stun.c)setStun(e,T.stun.dur||.8);
 if(T.mark&&rnd()<T.mark.c)setMark(e,T.mark.dur||4);
 if(T.exec&&live(e)&&!e.isBoss&&!e.immune&&e.hp/e.maxHp<T.exec.v){
  G.fx.damageNumber(e.x,e.y-32,"JUDGED","#ffd35a",true);G.fx.burst(e.x,e.y-8,"#ffd35a",8);e.hp=0;e.die()}}

function onDie(ev){
 if(!T||!G||ev.silent)return;const e=ev.enemy;
 if(T.killChain)G.chain.add(T.killChain.v);
 if(T.scarab&&!inScarab&&rnd()<T.scarab.c){
  inScarab=true;
  try{const base=Math.max(1,Math.round((G.player?G.player.atk:10)*T.scarab.m));
   G.fx.ring(e.x,e.y,"#3ddc97",T.scarab.r,.4);G.fx.burst(e.x,e.y-4,"#3ddc97",10);G.fx.burst(e.x,e.y-4,"#ffd35a",6);
   for(const o of G.enemies)if(o!==e&&live(o)&&Math.hypot(o.x-e.x,o.y-e.y)<T.scarab.r+o.r)dirDmg(o,base,"#3ddc97")}
  finally{inScarab=false}}}

function waveEnd(){
 if(!T||!G)return;
 if(T.waveHeal)for(const h of G.heroes)if(!h.dead)h.receiveHeal(Math.max(1,Math.round(h.maxHp*T.waveHeal.v)),{silentChain:true});
 if(T.ankh&&!ankhUsed){
  const d=G.heroes.filter(h=>h.dead);
  if(d.length){ankhUsed=true;
   for(const h of d){h.dead=false;h.hp=Math.max(1,Math.round(h.maxHp*T.ankh.v));h.invuln=2;G.stats.ko=Math.max(0,G.stats.ko-1);
    G.fx.ring(h.x,h.y,"#ffd35a",34,.7);G.fx.burst(h.x,h.y-8,"#ffd35a",14)}
   G.notify("Eternal Ankh! Hero bangkit")}}}

function wrapHero(h){
 if(h.__egW)return;h.__egW=1;const orig=h.takeDamage.bind(h);
 h.takeDamage=function(t,e,s){
  if(this.__sh>0&&!this.dead&&this.invuln<=0&&G&&G.chain.run<=0){
   const ab=Math.min(this.__sh,t);this.__sh-=ab;t-=ab;
   G.fx.damageNumber(this.x,this.y-16,"BLOK","#6fd8ff",true);G.fx.ring(this.x,this.y,"#6fd8ff",16,.3);
   if(t<=0){this.invuln=.45;return true}}
  return orig(t,e,s)}}

function tick(dt){
 if(!G||G.state!=="playing")return;
 for(const e of G.enemies){
  if(e.__bn){const b=e.__bn;if(!live(e)){e.__bn=null}else{b.t-=dt;b.tk-=dt;if(b.tk<=0){b.tk+=1;dirDmg(e,b.d,"#ff8a3c")}if(b.t<=0)e.__bn=null}}
  const s=e.__csl;
  if(s){s.t-=dt;if(!(s.t>0))e.__csl=null}
  if(e.__stun>0){e.__stun-=dt;if(live(e)&&e.state!=="spawn"&&!e.isBoss){e.state="hurt";e.stateT=Math.max(e.stateT,Math.min(.2,e.__stun)+.05);e.tele=null}}
  if(T&&T.curse&&!e.__curse&&e.targetable){e.__curse=1;setSlow(e,T.curse.f,4);setMark(e,T.curse.mark)}}
 if(!T)return;
 const ld=G.player&&!G.player.dead?G.player:G.heroes.find(h=>!h.dead);
 if(T.sand&&ld&&G.enemies.length){sandT+=dt;
  if(sandT>=T.sand.every){sandT=0;G.fx.ring(ld.x,ld.y,"#e8c47a",T.sand.r,.6);G.fx.ring(ld.x,ld.y,"#c9a05a",T.sand.r*.6,.5);
   for(const e of G.enemies)if(live(e)&&Math.hypot(e.x-ld.x,e.y-ld.y)<T.sand.r)setSlow(e,T.sand.f,T.sand.dur)}}
 if(T.sun&&ld&&G.enemies.length){sunT+=dt;
  if(sunT>=T.sun.every){sunT=0;G.fx.ring(ld.x,ld.y,"#ffd35a",T.sun.r,.6);G.fx.burst(ld.x,ld.y-8,"#ffb030",14);G.camera.shake(1.5,.15);
   for(const e of G.enemies)if(live(e)&&Math.hypot(e.x-ld.x,e.y-ld.y)<T.sun.r)setBurn(e,ld.atk*T.sun.d,T.sun.dur)}}}

function onRun(g){
 G=g;T=totals(K.run.ids||[]);sandT=0;sunT=0;ankhUsed=false;carry=0;
 for(const h of g.heroes){wrapHero(h);h.__sh=0;
  if(T&&T.shield)h.__sh=Math.round(h.maxHp*T.shield.v)}
 if(!g.__egEv){g.__egEv=1;
  g.events.on("enemyHit",onHit);g.events.on("enemyDie",onDie);
  g.events.on("waveClear",waveEnd);g.events.on("bossDie",waveEnd);
  g.events.on("levelStart",()=>{ankhUsed=false});
  g.events.on("waveStart",()=>{if(T&&T.shield)for(const h of g.heroes)if(!h.dead){h.__sh=Math.round(h.maxHp*T.shield.v);g.fx.ring(h.x,h.y,"#6fd8ff",18,.4)}});
  g.events.on("dodge",h=>{if(T&&T.veil)for(const e of g.enemies)if(Math.hypot(e.x-h.x,e.y-h.y)<T.veil.r)setStun(e,T.veil.dur)})}}
const origRun=K.onRun;K.onRun=g=>{origRun(g);onRun(g)};

/* ---------- gambar status (di atas sprite) ---------- */
function draw(c,g){
 const t=g.time;
 for(const e of g.enemies){
  if(!live(e))continue;const x=Math.round(e.x),y=Math.round(e.y);
  if(e.__bn){for(let i=0;i<4;i++){const fx=x+Math.sin(t*8+i*1.7)*4,fy=y-6-((t*18+i*5)%14);
    c.fillStyle=i%2?"#ffb04a":"#ff5a1f";c.fillRect(Math.round(fx),Math.round(fy),2,2)}}
  if(e.__csl&&e.__csl.t>0){c.strokeStyle="rgba(232,196,122,.8)";c.lineWidth=1;c.beginPath();c.ellipse(x,y+1,7,3,0,0,6.283);c.stroke()}
  if(e.__stun>0){for(let i=0;i<3;i++){const a=t*6+i*2.094;c.fillStyle="#ffe23d";c.fillRect(Math.round(x+Math.cos(a)*6),Math.round(y-24+Math.sin(a)*2),2,2)}}
  if(e.st&&e.st.mark>0&&!e.isBoss){}}
 for(const h of g.heroes){
  if(h.dead||!(h.__sh>0))continue;
  c.save();c.strokeStyle=`rgba(111,216,255,${.5+.2*Math.sin(t*5)})`;c.lineWidth=1;
  c.beginPath();c.ellipse(Math.round(h.x),Math.round(h.y)-6,9,11,0,0,6.283);c.stroke();c.restore()}}

window.__egypt={text,decorate,draw,tick,totals,NEW,get T(){return T}};

let last=performance.now();
(function loop(n){requestAnimationFrame(loop);const dt=Math.min(.1,(n-last)/1000);last=n;try{tick(dt)}catch(e){console.error("[egypt]",e)}})(last);
})();
});

/* >>> blok #36 [dessert-cards] */
HC.add(36,"dessert-cards",function(){
/* ===== DESSERT CARD COLLECTION — PHASE 2: MECHANIC & STATS =====
   Phase 2: efek & stat 10 kartu dessert. Phase 3 (blok kedua di bawah): kartu didaftarkan ke Gacha/Collection/Save.

   Cara efek dihitung (tiap efek hanya dihitung SATU kali, lewat satu jalur):
   · fx.atk/hp/def/spd/regen/gold/chain  -> sistem kartu lama (agg() di onRun). Modul ini tidak menyentuhnya lagi.
   · fx.eg  (burn/slow/mark/shield/waveHeal/lifesteal/killChain) -> mesin kartu Egypt yang sudah ada (__egypt.totals),
       yang menjumlah efek dari SEMUA kartu di deck sekali per run dan sudah punya batas (peluang maks 95%).
   · fx.ds  (crit, aspd) -> modul ini, atribut baru yang sebelumnya hanya ada lewat pet:
       crit : peluang critical per serangan hero (damage x CFG.critMult), dibatasi CFG.critCap.
       aspd : attack speed bonus, mempercepat cooldown serangan (sama seperti Thunder Wolf, jumlah bonus = penjumlahan),
              dibatasi CFG.aspdCap.
   Kartu ganda (duplikat) memakai power() sistem lama: +10% per duplikat (maks +30%), berlaku pada semua nilai positif.
   Batas per-run: dihitung ulang dari deck tiap newRun (tidak menumpuk antar run); pembungkus hero/game dipasang sekali. */
(()=>{
"use strict";
const K=window.__cards;if(!K||!K.CARDS||!window.__egypt)return;
const CFG={critMult:1.5,critCap:.5,aspdCap:.4};
const D=(id,name,r,icon,fx,flavor)=>({id,name,r,icon,set:"dessert",fx,flavor});
/* ---------- 10 kartu: 2 Legendary · 3 Epic · 3 Rare · 2 Common ---------- */
const CARDS=[
 /* LEGENDARY */
 D("ds_royal_cake","Royal Tiered Cake","legendary","crown",{atk:.18,hp:.18,gold:.22,eg:{waveHeal:.12,shield:.10}},"Pesta kerajaan yang tak pernah usai."),
 D("ds_celestial_sundae","Celestial Sundae","legendary","star",{atk:.12,spd:.08,chain:20,ds:{aspd:.12,crit:.10},eg:{mark:{c:.25,dur:4},killChain:2}},"Es krim dari bintang yang jatuh semalam."),
 /* EPIC */
 D("ds_lava_cake","Molten Lava Cake","epic","flame",{atk:.20,eg:{burn:{c:.25,dps:.20,dur:3}}},"Satu sendok, satu letusan manis."),
 D("ds_creme_brulee","Crème Brûlée","epic","shield",{def:5,hp:.15,eg:{shield:.14,slow:{c:.12,f:.7,dur:1.5}}},"Kerak emas yang pecah dengan satu ketukan."),
 D("ds_berry_parfait","Berry Parfait","epic","heart",{hp:.14,regen:.25,ds:{crit:.08},eg:{steal:.04}},"Berlapis rasa, berlapis tenaga."),
 /* RARE */
 D("ds_rainbow_macaron","Rainbow Macaron","rare","boot",{spd:.08,ds:{crit:.07}},"Renyah di luar, pelangi di dalam."),
 D("ds_honey_waffle","Honey Waffle","rare","shield",{hp:.10,def:3,eg:{slow:{c:.18,f:.7,dur:2}}},"Madu emas yang mengalir tanpa henti."),
 D("ds_strawberry_shortcake","Strawberry Shortcake","rare","sword",{atk:.12,eg:{waveHeal:.08}},"Seiris manis untuk setiap pahlawan."),
 /* COMMON */
 D("ds_choco_cookie","Choco Chip Cookie","common","sword",{atk:.07,chain:10},"Hangat dari oven, remahnya tak pernah habis."),
 D("ds_strawberry_donut","Strawberry Donut","common","heart",{hp:.08,ds:{aspd:.04}},"Lubangnya kosong, semangatnya penuh.")
];

/* ---------- teks efek untuk atribut baru (dipakai fxText -> Collection/Detail/Total Stats) ---------- */
function text(ds,p=1){
 const o=[];
 if(ds.crit)o.push(`Crit Rate +${Math.round(Math.min(CFG.critCap,ds.crit*p)*100)}% (x${CFG.critMult} dmg)`);
 if(ds.aspd)o.push(`Attack Speed +${Math.round(Math.min(CFG.aspdCap,ds.aspd*p)*100)}%`);
 return o}

/* ---------- agregasi dari deck yang dibawa (sekali per run) ---------- */
function totals(ids){
 let crit=0,aspd=0;
 for(const id of ids){const c=K.CARDS.find(x=>x.id===id);if(!c||!c.fx.ds)continue;const p=K.power(id);
  crit+=(c.fx.ds.crit||0)*p;aspd+=(c.fx.ds.aspd||0)*p}
 crit=Math.min(CFG.critCap,crit);aspd=Math.min(CFG.aspdCap,aspd);
 return crit>0||aspd>0?{crit,aspd,mult:CFG.critMult}:null}

/* ---------- runtime ---------- */
let G=null,T=null,crits=0;
const isHero=a=>!!G&&G.heroes.includes(a);
function wrapHero(h){
 if(h.__dsW)return;h.__dsW=1;const ou=h.update.bind(h);
 h.update=function(t,e){ou(t,e);
  if(T&&T.aspd&&!this.dead&&t>0){const x=t*T.aspd;                     /* sama seperti Thunder Wolf: bonus dijumlah */
   this.attackCd=Math.max(0,this.attackCd-x);if(this.atkState)this.atkState.t+=x}}}
function wrapGame(g){
 if(g.__dsCrit)return;g.__dsCrit=1;const orig=g.damageEnemy.bind(g);
 g.damageEnemy=function(t,e,s,...r){
  if(T&&T.crit&&isHero(e)&&t&&!t.immune&&Math.random()<T.crit){        /* satu roll per serangan, dari damage dasar */
   s=s*CFG.critMult;crits++;
   g.fx.damageNumber(t.x,t.y-30,"CRIT","#ffb3d9",true);g.fx.burst(t.x,t.y-8,"#ffb3d9",4)}
  return orig(t,e,s,...r)}}
function onRun(g){
 G=g;crits=0;T=totals(K.run&&K.run.ids||[]);
 wrapGame(g);for(const h of g.heroes)wrapHero(h)}
const origRun=K.onRun;K.onRun=g=>{origRun(g);onRun(g)};

/* ---------- Phase 3 akan memanggil ini; Phase 2 sengaja TIDAK memanggilnya ---------- */
function register(){let n=0;for(const c of CARDS)if(!K.CARDS.some(x=>x.id===c.id)){K.CARDS.push(c);n++}return n}

window.__dessert={CARDS,CFG,text,totals,register,get T(){return T},get crits(){return crits}};
})();

/* =====================================================================
   PHASE 3 — IMPLEMENTASI (integrasi Gacha / Collection / Save)
   · register(): 10 kartu masuk window.__cards.CARDS (array yang sama dipakai Gacha, Collection, Deck, duplikat).
     Rarity & peluang gacha TIDAK diubah: gacha lama memilih rarity (60/28/9/3 + pity) lalu memilih acak dalam pool rarity itu,
     jadi kartu dessert otomatis ikut pool Common/Rare/Epic/Legendary yang sama dengan kartu lama dan Egypt.
   · Save: koleksi/deck tersimpan di key lama "hollow-crypt-cards" (owned/deck/pity) -> otomatis ikut Export/Import.
   · Deck dipulihkan dari save setelah register (cleanDeck awal berjalan sebelum kartu dessert terdaftar).
   · Tampilan kartu (desain Phase 1) dipasang lewat decorate() di cardEl, tanpa mengubah kartu lama. */
(()=>{
const K=window.__cards,EG=window.__egypt,DS=window.__dessert;if(!K||!EG||!DS)return;
/* ---------- aset desain Phase 1 ---------- */
const OUT="#4a2230";let UID=0;
/* ikon: viewBox 24x24, banyak warna, garis luar seragam */
const S=(c,w=1)=>`stroke="${c||OUT}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const spk=(x,y,r,c)=>`<rect x="${x-1.6}" y="${y-.6}" width="3.2" height="1.3" rx=".65" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`;
const star4=(x,y,s,c="#fff")=>`<path d="M0-2 .6-.6 2 0 .6.6 0 2-.6.6-2 0-.6-.6Z" transform="translate(${x} ${y}) scale(${s})" fill="${c}"/>`;
const ICON={
choco_cookie:()=>`<circle cx="12" cy="12.5" r="9.3" fill="#d9a05b" ${S()}/><circle cx="12" cy="12.3" r="7.3" fill="#ebb878"/>
 <path d="M5.6 9.2Q7.4 5.6 11.4 4.9" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.2" stroke-linecap="round"/>
 ${[[9,9.4,1.9,1.4,-20],[15.2,8.8,1.7,1.3,25],[16.2,14.4,1.9,1.4,-10],[10,15.6,1.8,1.4,30],[12.6,12.2,1.3,1,0],[7.2,13,1.2,1,15]].map(([x,y,rx,ry,a])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#4b2a1a" transform="rotate(${a} ${x} ${y})"/>`).join("")}
 <circle cx="14" cy="17.6" r=".6" fill="#c98a47"/><circle cx="6.6" cy="16.8" r=".5" fill="#c98a47"/><circle cx="17.6" cy="11.4" r=".5" fill="#c98a47"/>`,
strawberry_donut:()=>`<path fill-rule="evenodd" d="M12 3.4a9.6 9.6 0 100 19.2 9.6 9.6 0 000-19.2zM12 9.6a3.4 3.4 0 110 6.8 3.4 3.4 0 010-6.8z" fill="#e9b36b" ${S()}/>
 <path fill-rule="evenodd" d="M12 3.2a8.7 8.7 0 100 17.4 8.7 8.7 0 000-17.4zM12 9a3.2 3.2 0 110 6.4A3.2 3.2 0 0112 9z" fill="#ff6fa0" ${S()}/>
 <path d="M6.4 8.8Q8.4 5.4 12 4.9" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.2" stroke-linecap="round"/>
 ${spk(8,16.2,35,"#fff")}${spk(16.6,16,-30,"#ffe66d")}${spk(17.2,9.4,60,"#7dffd0")}${spk(7.6,10.6,-50,"#6ac5ff")}${spk(12.4,19,10,"#ffe66d")}${spk(12,5.4,80,"#fff")}`,
rainbow_macaron:()=>`<path d="M3 11.2C3 5.6 7 3.8 12 3.8s9 1.8 9 7.4z" fill="#ff8fc0" ${S()}/>
 <path d="M3 11.2h18v2.2H3z" fill="#fff3d6" ${S()}/>
 <path d="M3 13.4C3 19 7 20.6 12 20.6s9-1.6 9-7.2z" fill="#8fdcff" ${S()}/>
 <path d="M6.2 8.6Q7.2 6 10.2 5.2" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.3" stroke-linecap="round"/>
 <path d="M6.4 16.4Q8 18.4 11 18.8" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.1" stroke-linecap="round"/>
 <path d="M4.4 9.6l.9-1.2M19 9.4l-.9-1.2" ${S("#d2568e",.7)}/>${star4(20.5,4.5,1.2)}${star4(3.5,19.5,.9)}`,
honey_waffle:()=>`<rect x="3" y="3.6" width="18" height="17.4" rx="3.2" fill="#e8a950" ${S()}/>
 ${[0,1,2].flatMap(r=>[0,1,2].map(c=>`<rect x="${4.9+c*5.5}" y="${5.5+r*5.4}" width="3.6" height="3.6" rx=".9" fill="#cf8530"/>`)).join("")}
 <path d="M9.2 3.8v16.8M14.8 3.8v16.8M3.2 9.2h17.6M3.2 14.8h17.6" stroke="#b8742a" stroke-width=".9" opacity=".7"/>
 <path d="M6.8 10.6C5.8 14.6 8.6 16 10 16.2c.4 1.6 0 3.4 1.6 3.4s1.2-1.8 1.4-3.4c2.4.4 5.2-.6 4.2-5.2C16 8.6 12 9.4 10.4 9.4 8.8 9.4 7.4 9.4 6.8 10.6z" fill="#ffbf2e" ${S("#a8641a",.9)}/>
 <rect x="9.2" y="8.6" width="5.6" height="4.2" rx=".9" fill="#fff1a0" ${S("#b8923a",.8)} transform="rotate(-6 12 10.7)"/>
 <path d="M10 9.6h3.4" stroke="#fff" stroke-opacity=".8" stroke-width=".8" stroke-linecap="round"/>`,
strawberry_shortcake:()=>`<rect x="3" y="15.2" width="18" height="5.4" rx="1.3" fill="#f4cf84" ${S()}/>
 <rect x="3" y="12" width="18" height="3.2" fill="#fff7ee" ${S()}/>
 <rect x="3" y="8.4" width="18" height="3.6" fill="#f4cf84" ${S()}/>
 <path d="M3 8.4Q3 6.6 5 6.6h14Q21 6.6 21 8.4z" fill="#fffaf4" ${S()}/>
 <path d="M4.4 13.6h15.2" stroke="#ff5a7a" stroke-width="1" stroke-linecap="round" stroke-dasharray="3 1.6"/>
 <path d="M12 7C8.2 5.6 8.4 1.8 12 2.8c3.6-1 3.8 2.8 0 4.2z" fill="#ff3d5e" ${S("#4a2230",.9)}/>
 <path d="M10.2 3.2L12 1.4l1.8 1.8L12 3.9z" fill="#5bd16b" ${S("#2a5a30",.6)}/>
 <circle cx="10.4" cy="4.6" r=".4" fill="#ffd6a0"/><circle cx="13.4" cy="4.4" r=".4" fill="#ffd6a0"/><circle cx="12" cy="5.8" r=".4" fill="#ffd6a0"/>
 <path d="M5.4 18.2h13" stroke="#d9a85a" stroke-width=".8" stroke-dasharray="1 1.6"/>`,
lava_cake:()=>`<ellipse cx="12" cy="20" rx="9.8" ry="2.4" fill="#f3ecf8" ${S()}/>
 <ellipse cx="12.5" cy="19.9" rx="6.2" ry="1.4" fill="#ff8a2e"/>
 <path d="M4.5 19.6C4.5 9.2 8 6.4 12 6.4s7.5 2.8 7.5 13.2z" fill="#5a2a1a" ${S()}/>
 <path d="M6.6 17.6C6.6 13 8 10.8 9.6 9.6" fill="none" stroke="#8a4a30" stroke-width="1.2" stroke-linecap="round"/>
 <path d="M6.9 10.4C7.8 7.6 9.8 6.4 12 6.4s4.2 1.2 5.1 4c-.9.9-1.5.3-2.1 1.3-.6 1.1-.1 4.2-1.2 4.2s-.5-3.4-1.5-3.4-.5 6-1.6 6-.6-5.6-1.6-5.6-.6 2.6-1.5 2.6-.5-3-1.7-4.1z" fill="#ff8a2e" ${S("#9a3a10",.9)}/>
 <path d="M8.6 8.6Q10 7.4 11.6 7.4" fill="none" stroke="#ffc457" stroke-width="1.3" stroke-linecap="round"/>
 ${[[10.2,5.3],[12.2,4.8],[14.2,5.3]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.35" fill="#e0345a" ${S(OUT,.6)}/>`).join("")}
 <path d="M12 3.6l1.3-1.2" ${S("#2a7a4a",.9)}/>
 <circle cx="6.4" cy="14.4" r=".6" fill="#fff"/><circle cx="17.6" cy="15.4" r=".6" fill="#fff"/><circle cx="17" cy="12.6" r=".5" fill="#fff"/>`,
 creme_brulee:()=>`<path d="M3.5 12h17l-1.9 7.6q-.2 1-1.2 1H6.6q-1 0-1.2-1z" fill="#f4f1ff" ${S()}/>
 <path d="M4.1 14.6h15.8l-.4 1.8H4.5z" fill="#8fb0ff"/>
 <ellipse cx="12" cy="12" rx="8.5" ry="2.9" fill="#ffd878" ${S()}/>
 <ellipse cx="12" cy="12" rx="7" ry="2.1" fill="#e08a2a"/>
 <path d="M7.4 11.7l2.6.6 2-1.1 2.5 1.3 2.2-.8" fill="none" stroke="#7a3f12" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round"/>
 <ellipse cx="9.4" cy="11.3" rx="2" ry=".55" fill="#ffd9a0"/>
 <path d="M18.4 2.4c1 1.6 2.2 2.2 2.2 3.8 0 1.3-1 2.3-2.2 2.3s-2.2-1-2.2-2.3c0-1.2 1-1.6 1.2-2.6.3.4.7.2 1-1.2z" fill="#ff7a2e" ${S(OUT,.8)}/>
 <path d="M18.4 5.2c.5.8 1 1 1 1.8a1 1 0 01-2 0c0-.7.6-.9 1-1.8z" fill="#ffd36a"/>
 <path d="M6 17.8h12" stroke="#c9bdf2" stroke-width=".7" stroke-linecap="round"/>`,
berry_parfait:()=>{const id="pf"+(++UID);return `<defs><clipPath id="${id}"><path d="M5.5 8H18.5L16.2 20.9Q16.1 21.7 15.3 21.7H8.7Q7.9 21.7 7.8 20.9Z"/></clipPath></defs>
 <g clip-path="url(#${id})"><rect x="4" y="7" width="16" height="16" fill="#fff3f8"/><rect x="4" y="11.4" width="16" height="2.8" fill="#e63a72"/>
 <rect x="4" y="16" width="16" height="2.8" fill="#d9a05b"/><path d="M6 17.4h1M9 17h1M12 17.6h1M15 17.1h1" stroke="#a8702a" stroke-width=".8" stroke-linecap="round"/><rect x="4" y="18.8" width="16" height="3.4" fill="#b9306a"/>
 <rect x="6.4" y="8" width="1.8" height="14" fill="#fff" opacity=".45"/></g>
 <path d="M5.5 8H18.5L16.2 20.9Q16.1 21.7 15.3 21.7H8.7Q7.9 21.7 7.8 20.9Z" fill="none" ${S()}/>
 <path d="M18.4 2.4L20.4 8" ${S("#c98a47",1.6)}/><path d="M18.4 2.4L20.4 8" stroke="#f0c27a" stroke-width=".9" stroke-linecap="round"/>
 <ellipse cx="12" cy="7.8" rx="6.9" ry="1.7" fill="#fff" ${S()}/>
 <path d="M8.2 7.4Q8.6 3.8 12 3.4t3.8 4z" fill="#fff"/><path d="M8.2 7.4Q8.6 3.8 12 3.4t3.8 4" fill="none" ${S()}/>
 <path d="M11 3.6q1.2-1.6 2.2-.4" fill="none" ${S(OUT,.8)}/>
 <circle cx="9.2" cy="5.4" r="1.6" fill="#5a6bff" ${S(OUT,.7)}/><circle cx="8.8" cy="5" r=".4" fill="#c8d0ff"/>
 <path d="M14.6 7C12.2 6 12.4 3.4 14.6 4c2.2-.6 2.4 2-0 3z" fill="#ff3d5e" ${S(OUT,.7)}/>`},
royal_cake:()=>`<rect x="2.5" y="15.6" width="19" height="5.6" rx="1.2" fill="#ffd0e6" ${S()}/>
 <rect x="5.5" y="10.6" width="13" height="5" rx="1" fill="#fffaf4" ${S()}/>
 <rect x="8.6" y="6.6" width="6.8" height="4" rx="1" fill="#ffd0e6" ${S()}/>
 <rect x="2.5" y="19.4" width="19" height="1.8" fill="#ffc83d" ${S(OUT,.7)}/><rect x="5.5" y="14.5" width="13" height="1.2" fill="#ffc83d"/><rect x="8.6" y="9.5" width="6.8" height="1.1" fill="#ffc83d"/>
 <path d="M2.7 15.6q1.4 1.6 2.8 0 1.4 1.6 2.8 0t2.8 0 2.8 0 2.8 0 2.8 0" fill="#fff" ${S(OUT,.7)}/>
 ${[5,8.2,11.4,12.6,15.8,19].map((x,i)=>`<circle cx="${x}" cy="18.4" r=".7" fill="#fff6dc" ${S("#b88a1e",.5)}/>`).join("")}
 <path d="M8.9 6.6L8.2 2.4l2.3 1.8L12 1.4l1.5 2.8 2.3-1.8-.7 4.2z" fill="#ffc83d" ${S(OUT,.8)}/>
 <circle cx="12" cy="4.8" r=".7" fill="#ff3d6e"/>${star4(3.6,7,1.2)}${star4(20.6,9,1)}${star4(19.4,3.2,.9)}`,
celestial_sundae:()=>`<ellipse cx="12" cy="21.8" rx="4.4" ry="1.1" fill="#cfe9ff" ${S()}/><rect x="11" y="18.4" width="2" height="3.4" fill="#cfe9ff" ${S()}/>
 <circle cx="8.2" cy="9.8" r="3.7" fill="#ff9ec7" ${S()}/><circle cx="15.8" cy="9.8" r="3.7" fill="#8fe8c8" ${S()}/><circle cx="12" cy="7.2" r="3.9" fill="#c9a8ff" ${S()}/>
 <path d="M5.6 8.8Q8 11.6 10 9.2T14 9.2 18.4 8.6" fill="none" stroke="#5a2e1f" stroke-width="1.1" stroke-linecap="round"/>
 <path d="M3.5 12.4Q3.5 19 12 19t8.5-6.6z" fill="#cfe9ff" ${S()}/>
 <path d="M3.5 12.4h17" ${S(OUT,1)}/>
 <path d="M6.2 14.2Q6.8 16.8 9.6 17.8" fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round"/>
 <path d="M12 .8l1.1 2.6 2.8.2-2.1 1.8.7 2.7L12 6.7 9.5 8.1l.7-2.7L8.1 3.6l2.8-.2z" transform="translate(0 -.4)" fill="#ffc83d" ${S(OUT,.8)}/>
 ${star4(3.4,5,1.1)}${star4(21,4,1.2)}${star4(21.2,15.5,.9)}${star4(3.2,17,.8)}`};
const RARCLS={common:1,rare:1,epic:1,legendary:1};
const SPK={common:[["#e9d9ff",-20],["#ffd0e6",15],["#d7f3ff",-5]],rare:[["#7fc2ff",-20],["#fff",15],["#ffd0e6",-5],["#8ff0ff",25],["#fff",-15]],epic:[["#e08bff",-20],["#fff",15],["#ffd0e6",-5],["#8ff0ff",25],["#ffe27a",-15],["#fff",10],["#e08bff",-25]],legendary:[["#ffc83d",-20],["#ff9ad5",15],["#9ad6ff",-5],["#9affc8",25],["#ffe27a",-15],["#fff",10],["#ff9ad5",-25],["#9ad6ff",20],["#ffc83d",-10]]};
const CROWN='<svg class="crown" viewBox="0 0 26 16" aria-hidden="true"><path d="M2 14L1 4l6 5 6-8 6 8 6-5-1 10z" fill="#ffc83d" stroke="#4a2230" stroke-width="1.2" stroke-linejoin="round"/><circle cx="13" cy="9.5" r="1.4" fill="#ff3d6e"/><circle cx="7" cy="10.4" r="1" fill="#9ad6ff"/><circle cx="19" cy="10.4" r="1" fill="#9affc8"/></svg>';
const st=document.createElement("style");st.id="dessert-card-css";st.textContent=`/* ---- set DESSERT: palet permen + desain berbeda per rarity ---- */
.cx.ds{overflow:hidden}
.cx.ds .art svg{filter:drop-shadow(0 2px 0 #0006)}
.cx.ds .sprk{display:flex;justify-content:center;gap:3px;margin:5px 0 0;height:6px}
.cx.ds .sprk span{width:5px;height:2px;border-radius:2px;transform:rotate(var(--r,0deg))}
.cx.ds::before{content:"";position:absolute;pointer-events:none}.cx.ds .dsc{position:absolute;pointer-events:none}
/* COMMON — krem polos: garis jahitan putus-putus, tanpa kilau */
.cx.ds.common{--rc:#b9a9c4;background:linear-gradient(#3d2c40,#291d2d)}
.cx.ds.common::before{inset:4px;border:1px dashed #ffffff3a}
.cx.ds.common .art{background:radial-gradient(circle at 50% 50%,#ffffff12,transparent 68%)}
/* RARE — biru permen: bingkai ganda, titik sudut, lingkar halus di belakang ikon */
.cx.ds.rare{--rc:#4aa3ff;background:linear-gradient(#2d3d6e,#1f1f48 58%,#3b2249);box-shadow:0 0 0 2px var(--void),0 0 14px -1px #4aa3ffaa}
.cx.ds.rare::before{inset:3px;border:1px solid #9fd0ff99}
.cx.ds.rare .dsc{inset:0;background:
 radial-gradient(circle at 9px 9px,#bfe0ff 1.8px,transparent 2.6px),radial-gradient(circle at calc(100% - 9px) 9px,#bfe0ff 1.8px,transparent 2.6px),
 radial-gradient(circle at 9px calc(100% - 9px),#bfe0ff 1.8px,transparent 2.6px),radial-gradient(circle at calc(100% - 9px) calc(100% - 9px),#bfe0ff 1.8px,transparent 2.6px)}
.cx.ds.rare .art{background:radial-gradient(circle at 50% 50%,transparent 24px,#9fd0ff40 25px,#9fd0ff40 26px,transparent 27px),radial-gradient(circle at 50% 50%,#5fb0ff40,transparent 70%)}
/* EPIC — ungu magenta: sudut ornamen swirl, kilau menyapu, glitter melayang */
.cx.ds.epic{--rc:#b46bff;background:linear-gradient(#5d2f8c,#35195c 55%,#4d1f58);box-shadow:0 0 0 2px var(--void),0 0 18px -1px #b46bffcc}
.cx.ds.epic::before{inset:3px;border:1px solid #e3bfff99}
.cx.ds.epic .dsc{inset:0;background:
 radial-gradient(circle at 0 0,transparent 8px,#f0d4ff 9px,#f0d4ff 10px,transparent 11px),radial-gradient(circle at 100% 0,transparent 8px,#f0d4ff 9px,#f0d4ff 10px,transparent 11px),
 radial-gradient(circle at 0 100%,transparent 8px,#f0d4ff 9px,#f0d4ff 10px,transparent 11px),radial-gradient(circle at 100% 100%,transparent 8px,#f0d4ff 9px,#f0d4ff 10px,transparent 11px)}
.cx.ds.epic .art{background:radial-gradient(circle at 50% 50%,#e08bff55,transparent 70%)}
.cx.ds .dshine{position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 40%,#ffffff40 50%,transparent 60%);transform:translateX(-120%);animation:dsShine 3.6s ease-in-out infinite}
@keyframes dsShine{0%,55%{transform:translateX(-120%)}100%{transform:translateX(120%)}}
.cx.ds .dgl{position:absolute;width:5px;height:5px;pointer-events:none;background:#fff;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);opacity:0;animation:dsTw 2.6s ease-in-out infinite}
@keyframes dsTw{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1)}}
/* LEGENDARY — emas cokelat: bingkai emas-pelangi berputar, mahkota, kilau & glow berdenyut */
.cx.ds.legendary{--rc:#ffc83d;border:2px solid transparent;overflow:visible;
 background:linear-gradient(#6b4519,#3b2210 55%,#2c1711) padding-box,conic-gradient(from var(--dsa),#ffe27a,#ff9ad5,#9ad6ff,#9affc8,#ffe27a) border-box;
 animation:dsSpin 6s linear infinite,dsPulse 2.2s ease-in-out infinite alternate}
@keyframes dsSpin{to{--dsa:360deg}}
@keyframes dsPulse{from{box-shadow:0 0 0 2px var(--void),0 0 14px -1px #ffc83d99}to{box-shadow:0 0 0 2px var(--void),0 0 26px 2px #ffc83dcc}}
.cx.ds.legendary::before{inset:3px;border:1px solid #ffe9a8aa;box-shadow:inset 0 0 12px #ffc83d44}
.cx.ds.legendary .art{background:radial-gradient(circle at 50% 50%,#ffd86a66,transparent 70%)}
.cx.ds.legendary .crown{position:absolute;left:50%;top:-11px;width:26px;height:16px;transform:translateX(-50%);z-index:2;filter:drop-shadow(0 1px 0 #0008)}
.cx.ds.legendary .inner{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.cx.ds.legendary i{color:#ffe27a;text-shadow:0 0 6px #ffc83d}
.cx.ds.legendary b{color:#fff0c4}
.cx.ds.epic b{color:#f6e4ff}.cx.ds.rare b{color:#e2f1ff}
@media (prefers-reduced-motion:reduce){.cx.ds .dshine,.cx.ds .dgl,.cx.ds.legendary{animation:none}.cx.ds.legendary{--dsa:200deg;box-shadow:0 0 0 2px var(--void),0 0 18px 0 #ffc83dbb}}
.cx.ds svg{fill:#000;stroke:none;filter:drop-shadow(0 2px 0 #0006)}
.cx.ds p{color:#fff0c4;opacity:1}
.cx.ds .sprk{display:flex;justify-content:center;gap:3px;margin:5px 0 0;height:6px}
.cx.sm .sprk,.cx.sm .crown,.cx.sm .dsc{display:none}
.cx.ds .art{background:none}
.cx.ds.common .art{background:radial-gradient(circle at 50% 50%,#ffffff12,transparent 68%)}
.cx.ds.legendary.flip{animation:cxflip .5s both,dsSpin 6s linear infinite,dsPulse 2.2s ease-in-out infinite alternate}
.cx.ds.legendary .crown{width:26px;height:16px}
.cx.ds.legendary svg.crown{filter:drop-shadow(0 1px 0 #0008)}
.cx.sm.ds.legendary{overflow:hidden}
`;document.head.append(st);

/* ---------- dekorasi kartu dessert (dipanggil cardEl untuk kartu ber-set) ---------- */
const od=EG.decorate;
EG.decorate=function(e,c){
 if(!c||c.set!=="dessert")return od.apply(this,arguments);
 const key=String(c.id).replace(/^ds_/,""),r=RARCLS[c.r]?c.r:"common",art=e.querySelector(".art");
 e.classList.add("ds",r);
 if(art&&ICON[key])art.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+ICON[key]()+'</svg>';
 const sp=document.createElement("div");sp.className="sprk";
 sp.innerHTML=SPK[r].map(([col,a])=>'<span style="background:'+col+';--r:'+a+'deg"></span>').join("");
 const p=e.querySelector("p");if(p)e.insertBefore(sp,p);else e.append(sp);
 let x="";
 if(r==="rare"||r==="epic")x+='<span class="dsc"></span>';
 if(r==="epic")x+='<span class="dshine"></span><span class="dgl" style="left:14px;top:12px"></span><span class="dgl" style="right:16px;top:44px;animation-delay:.9s"></span><span class="dgl" style="left:22px;top:60px;animation-delay:1.7s"></span>';
 if(r==="legendary")x+=CROWN+'<span class="inner"><span class="dshine"></span><span class="dgl" style="left:12px;top:12px"></span><span class="dgl" style="right:12px;top:30px;animation-delay:.8s"></span><span class="dgl" style="left:20px;top:58px;animation-delay:1.5s"></span><span class="dgl" style="right:20px;top:66px;animation-delay:2s"></span></span>';
 if(x)e.insertAdjacentHTML("beforeend",x)};

/* ---------- daftarkan kartu + pulihkan deck dari save ---------- */
DS.register();
try{const o=JSON.parse(localStorage.getItem("hollow-crypt-cards")||"null");
 if(o&&Array.isArray(o.deck)){K.S.deck=o.deck.slice();K.cleanDeck()}}catch(err){}
})();
});

/* >>> blok #37 [ea-design] */
HC.add(37,"ea-design",function(){
(()=>{
"use strict";
/* ===== EA, SWORD OF RUPTURE — render pedang & efek (prosedural, pixel art) ===== */
const R=Math.round,TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const ease=k=>k*k*(3-2*k),easeOut=k=>1-(1-k)*(1-k),easeIn=k=>k*k;
const hash=(a,b)=>{let h=(a*374761393+b*668265263)^(a<<13);h=(h^(h>>>7))*1274126177;return((h^(h>>>15))>>>0)/4294967295};
const EC={o:"#25131a",G:"#7fd8ff",g:"#2f6fe0",L:"#eefcff",r:"#6a3df0",R:"#3a1f9c",D:"#1c1050",h:"#c2adff",k:"#1a0f14",b:"#4aa8ff",p:"#6a2bd1",P:"#b894ff",w:"#ffffff"};
/* ---- sprite pedang tegak 24x64 (pivot genggaman di y=50) ---- */
const EW=24,EH=64,PIV=50,CX=12;
const EA=document.createElement("canvas");EA.width=EW;EA.height=EH;const ex=EA.getContext("2d");
const EO=document.createElement("canvas");EO.width=EW;EO.height=EH;const eo=EO.getContext("2d");
const rc=(x,y,w,h,c)=>{if(w<=0||h<=0)return;ex.fillStyle=c;ex.fillRect(x,y,w,h)};
function cyl(y0,y1,w,ph,seed){
 const x0=CX-Math.floor(w/2);
 for(let y=y0;y<=y1;y++)for(let i=0;i<w;i++){
  const u=(i+.5-w/2)/(w/2),a=Math.asin(cl(u,-.999,.999));
  const s=((a/Math.PI*1.3)+(y*.085)+ph+seed)%1,sv=s<0?s+1:s;
  let c;
  if(sv<.26)c=Math.abs(u)>.8?EC.g:(u<-.2&&u>-.6?EC.L:EC.G);          /* spiral emas */
  else if(sv<.34)c=EC.k;                                                  /* alur gelap */
  else c=Math.abs(u)>.78?EC.D:Math.abs(u)>.5?EC.R:(u<-.15&&u>-.5?EC.h:EC.r);
  rc(x0+i,y,1,1,c)}}
function ring_(y,w,gem){const x0=CX-Math.floor(w/2);rc(x0,y,w,2,EC.G);rc(x0,y,w,1,EC.L);rc(x0,y+1,w,1,EC.g);rc(x0,y,1,2,EC.g);rc(x0+w-1,y,1,2,EC.g);if(gem){rc(CX-1,y,2,2,EC.b)}}
function eaUpright(ph){
 ex.clearRect(0,0,EW,EH);
 /* ujung emas */
 for(let y=1;y<=5;y++){const w=1+(y-1)*2;rc(CX-Math.floor(w/2),y,w,1,y<3?EC.L:EC.G);if(w>2)rc(CX+Math.floor(w/2),y,1,1,EC.g)}
 cyl(6,16,7,ph,0);ring_(17,9,false);
 cyl(19,28,9,ph,.33);ring_(29,11,true);
 cyl(31,38,11,ph,.66);
 /* guard: sayap bulan sabit emas berinlay merah */
 rc(CX-3,39,6,7,EC.G);rc(CX-3,39,6,1,EC.L);rc(CX-3,45,6,1,EC.g);rc(CX-1,41,2,3,EC.r);rc(CX-1,41,2,1,EC.h);
 for(const sd of[-1,1])for(let i=0;i<10;i++){const x=sd>0?CX+3+i:CX-4-i,rise=Math.floor(i*i/16),y=44-rise;
   rc(x,y,1,3,EC.G);rc(x,y,1,1,EC.L);rc(x,y+2,1,1,EC.g);if(i>1&&i<8)rc(x,y+1,1,1,EC.r)}
 rc(CX-12,40,1,2,EC.L);rc(CX+11,40,1,2,EC.L);
 /* gagang berlilit hitam-emas + pommel emas permata biru */
 for(let y=46;y<=56;y++){rc(CX-2,y,4,1,(y&2)?EC.k:EC.g);if(!(y&2)){rc(CX-2,y,1,1,EC.G)}}
 rc(CX-3,57,6,1,EC.g);for(let y=58;y<=62;y++){const w=y<60?6:y<62?4:2;rc(CX-Math.floor(w/2),y,w,1,y===58?EC.L:EC.G)}
 rc(CX-1,59,2,2,EC.b);rc(CX-1,59,1,1,EC.w)
 /* outline */
 eo.globalCompositeOperation="source-over";eo.clearRect(0,0,EW,EH);
 for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])eo.drawImage(EA,dx,dy);
 eo.globalCompositeOperation="source-in";eo.fillStyle=EC.o;eo.fillRect(0,0,EW,EH);
 eo.globalCompositeOperation="source-over";eo.drawImage(EA,0,0);return EO}
/* blit rotasi nearest-neighbor, pivot di genggaman; ang=0 -> ujung menghadap atas */
function blitEa(c,x,y,ang,sc,ph,al){
 eaUpright(ph);c.save();c.imageSmoothingEnabled=false;c.globalAlpha=al==null?1:al;c.translate(x,y);c.rotate(ang);c.scale(sc,sc);c.drawImage(EO,-CX,-PIV);c.restore()}
const tipOf=(x,y,ang,sc)=>[x+Math.sin(ang)*PIV*sc,y-Math.cos(ang)*PIV*sc];     /* kira-kira posisi ujung bilah */
/* ---- efek ---- */
function glowAt(c,x,y,r,rgb,a){c.save();c.globalCompositeOperation="lighter";const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,"rgba("+rgb+","+a+")");g.addColorStop(1,"rgba("+rgb+",0)");c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
function ringE(c,x,y,r,col,al,lw,sy){c.save();c.translate(x,y);c.scale(1,sy||1);c.globalAlpha=al;c.strokeStyle=col;c.lineWidth=lw||1;c.beginPath();c.arc(0,0,Math.max(.1,r),0,TAU);c.stroke();c.restore()}
function cracks(c,x,y,len,seed,col,k,n){c.save();c.strokeStyle=col;c.lineWidth=1;c.globalAlpha=k;n=n||7;
 for(let i=0;i<n;i++){let a=i*TAU/n+hash(seed,i)*.6,px=x,py=y;c.beginPath();c.moveTo(px,py);const seg=5;
  for(let j=1;j<=seg;j++){a+=(hash(seed+j,i)-.5)*.9;const d=len/seg;px+=Math.cos(a)*d;py+=Math.sin(a)*d*.8;c.lineTo(R(px),R(py))}c.stroke()}c.restore()}
/* inti retakan ruang di ujung bilah (ungu + putih), berdenyut */
function ruptureCore(c,x,y,t,s,k){k=k==null?1:k;const f=.6+.4*Math.sin(t*7);
 glowAt(c,x,y,10*s*k,"150,70,255",.6*f*k);glowAt(c,x,y,5*s*k,"255,240,255",.8*k);
 c.save();c.translate(x,y);c.rotate(t*1.5);c.fillStyle=EC.P;const r=2.2*s*k;c.beginPath();c.moveTo(0,-r*1.6);c.lineTo(r*.8,0);c.lineTo(0,r*1.6);c.lineTo(-r*.8,0);c.fill();
 c.fillStyle=EC.w;c.beginPath();c.moveTo(0,-r);c.lineTo(r*.4,0);c.lineTo(0,r);c.lineTo(-r*.4,0);c.fill();c.restore()}
/* gelombang sabit "Rupture": bulan sabit emas-ungu dengan spiral */
function crescent(c,x,y,ang,sz,t,k){
 c.save();c.translate(x,y);c.rotate(ang);c.globalAlpha=k;
 const g=c.createLinearGradient(-sz,0,sz,0);g.addColorStop(0,"rgba(106,43,209,0)");g.addColorStop(.5,"rgba(184,148,255,.85)");g.addColorStop(1,"rgba(215,240,255,1)");
 c.fillStyle=g;c.beginPath();c.arc(0,0,sz,-1.15,1.15);c.arc(-sz*.55,0,sz*.82,1.0,-1.0,true);c.closePath();c.fill();
 c.strokeStyle="#bfe9ff";c.lineWidth=1.5;c.beginPath();c.arc(0,0,sz,-1.15,1.15);c.stroke();
 for(let i=0;i<3;i++){const a=t*10+i*2.09;c.strokeStyle=i%2?"rgba(255,255,255,.8)":"rgba(90,170,255,.9)";c.lineWidth=1;c.beginPath();c.arc(-sz*.2,0,sz*(.35+.2*i)*(1+.06*Math.sin(a)),-.8+i*.1,.8-i*.1);c.stroke()}
 c.restore();glowAt(c,x,y,sz*1.1,"150,70,255",.35*k)}
function impact(c,x,y,u,t){ /* u 0..1 */
 if(u<=0||u>=1)return;const k=1-u;if(window.__gilFx)window.__gilFx.boom(c,x,y,30,u,11);
 glowAt(c,x,y,28*(1-k*.4),"200,150,255",.7*k);
 ringE(c,x,y,6+u*34,"#bfe9ff",k,2.5*k+.5,.6);ringE(c,x,y,4+u*22,"#b894ff",k,2,.6);ringE(c,x,y,2+u*12,"#ffffff",k,1,.6);
 cracks(c,x,y,10+u*26,7,"#e8d0ff",Math.min(1,k*1.6),8);cracks(c,x,y,6+u*16,19,"#6a2bd1",k,6);
 for(let i=0;i<10;i++){const a=i*TAU/10+hash(3,i),d=4+u*28*(.6+hash(i,2)*.6);c.fillStyle=i%2?EC.G:EC.L;c.globalAlpha=k;c.fillRect(R(x+Math.cos(a)*d),R(y+Math.sin(a)*d*.7),2,2)}c.globalAlpha=1}
/* ---- ikon mini in-game (8x16, 1x) — 2 fase putar ---- */
const MINI={pal:{".":"#25131a",G:"#7fd8ff",g:"#2f6fe0",L:"#eefcff",r:"#6a3df0",R:"#3a1f9c",b:"#4aa8ff",k:"#373737"},
 f:[[
"   ..   ","  .LG.  "," .GrRG. "," .RrRG. "," .GrRG. "," .RrRG. "," ..GG.. ",".LGrrGg.","..GggG..","  .kG.  ","  .Gk.  ","  .kG.  ","  .Gk.  ","  .gG.  ","  .Gb.  ","   ..   "],[
"   ..   ","  .LG.  "," .RGrG. "," .GrRG. "," .RGrG. "," .GrRG. "," ..GG.. ",".LGrrGg.","..GggG..","  .Gk.  ","  .kG.  ","  .Gk.  ","  .kG.  ","  .gG.  ","  .Gb.  ","   ..   "]]};
function drawMini(c,x,y,fr,sc,ang){c.save();c.translate(x,y);if(ang)c.rotate(ang);const m=MINI.f[fr%2];
 for(let j=0;j<16;j++)for(let i=0;i<8;i++){const ch=m[j][i];if(ch===" ")continue;c.fillStyle=MINI.pal[ch]||EC.o;c.fillRect((i-4)*sc,(j-12)*sc,sc,sc)}c.restore()}

window.__eaDesign={blitEa,crescent,impact,ruptureCore,cracks,glowAt,ringE,drawMini,EC,tipOf};
})();
});

/* >>> blok #38 [ea-mechanic] */
HC.add(38,"ea-mechanic",function(){
/* ===== EA, SWORD OF RUPTURE — PHASE 2 (mekanik & stat) + PHASE 3 (integrasi) =====
   Phase 3: terhubung ke sistem Legendary Weapon (entri "ea" di modul weapons-phase2, kelas "gilgamesh"): Weapon Collection
   (tab GILGAMESH), Gacha senjata (pity 30, otomatis ikut daftar), beli 6000 Gold, equip/unequip, tombol senjata/KeyR, Total Stats.
   Save di kunci "hollow-crypt-weapons" yang sama (owned.ea / equipped.gilgamesh) sehingga Export/Import ikut menyimpan.
   Equip dibaca tiap frame dari Weapon Collection (syncEquip): ATK +12% dipasang/dilepas otomatis tanpa menyentuh data hero.
   Hanya hero "gilgamesh" yang bisa memakainya (cls di WEAPONS + cek id di equip()). Di sandbox: __eaMech.sandbox=true + equip().

   BONUS ATRIBUT (saat Ea dipakai)
     · Attack        +12%  — ATK Gilgamesh ×1.12 (memengaruhi basic attack, Gate of Babylon, Treasury of the King, Ea).
     · Magic Damage  +20%  — damage ×1.20 pada serangan "sihir" Gilgamesh: Rain of Treasures, Treasury of the King,
                             Gate Chain, serta seluruh damage Ea (spesial & pasif). Basic attack tidak terkena.
     · Crit Rate     +12%  — peluang critical tiap hit Gilgamesh; Crit Damage ×1.5 (kalikan terpisah dari pet/kartu).
   PASIF — RETAKAN DIMENSI (Dimensional Fissure)
     · Tiap hit Gilgamesh menambah 1 stack Retakan pada musuh (maks 6, hilang bila 3 dtk tanpa hit baru).
     · Di 6 stack, ruang di sekitar target RETAK: 1.0×ATK ke target + 0.6×ATK ke maks 5 musuh dalam radius 26 px,
       stack reset; jeda 0.5 dtk per target; boss ×0.85. Efek ledakan ini tidak memicu critical/stack baru.
   SERANGAN SPESIAL — RUPTURE VORTEX (aktif, tombol senjata/KeyR di Phase 3)
     · Cooldown 28 dtk · tanpa biaya energi · batas 3× per pertarungan boss · butuh musuh dalam 90 px.
     · Charge 0.5 dtk: Ea terangkat di atas Gilgamesh, energi ruang berkumpul.
     · 3 putaran (0.5 dtk/putaran): gelombang sabit energi ruang berputar mengelilingi Gilgamesh (radius 58 px).
       Tiap musuh yang dilewati kena 1.2×ATK dan ditarik 30 px ke tengah (boss tidak lebih dari pull biasa). Total maks 3.6×ATK.
     · Rupture Slam (0.12 dtk setelah putaran terakhir): Ea menghujam, radius 72 px, 4.0×ATK (+4% per musuh yang
       terkena putaran, maks +40%), knockback 220, memberi 3 stack Retakan ke semua yang terkena. Total 7.6–9.2×ATK.
     · Boss ×0.85 (putaran dan slam). Kalikan Magic Damage 1.20 dan critical bila ada.
   BEDA DARI GATE OF BABYLON: Gate = hujan senjata jarak jauh ke satu titik (berbasis banyak hit kecil, ultimate 100% gauge);
     Ea = pusaran ruang di sekitar Gilgamesh yang menarik musuh lalu menghantam (jarak dekat, berbasis cooldown, tanpa gauge). */
(()=>{
"use strict";
const R=Math.round,TAU=Math.PI*2,rnd=Math.random;
const CFG={
 stats:{atk:.12,magic:.20,crit:.12,critDmg:.5},
 passive:{need:6,life:3,icd:.5,burst:1.0,aoeR:26,aoe:.6,aoeMax:5,boss:.85},
 special:{cd:28,range:90,charge:.5,sweeps:3,sweepT:.5,R:58,mult:1.2,pull:30,boss:.85,perBoss:3,
  slam:{delay:.12,mult:4.0,R:72,kb:220,res:.04,resMax:.4,marks:3}}};
const SPEC={id:"ea",name:"Ea",title:"Sword of Rupture",cls:"gilgamesh",short:"Ea",color:"#b894ff",cd:CFG.special.cd,CFG};
let G=null,S=null,od=null,inBurst=false,vortex=null,fx=[],marked=new Set(),mini=true,last=performance.now();
const st={cd:0,bossUses:0};
const alive=h=>h&&!h.dead,tg=g=>g.enemies.filter(e=>e.targetable&&!e.remove);
const isEq=h=>!!(h&&h.id==="gilgamesh"&&h.__ea);
const D=window.__eaDesign;

/* ---------- stat / ekuipmen (hanya Gilgamesh) ---------- */
function stats(h){return isEq(h)?{atk:CFG.stats.atk,magic:CFG.stats.magic,crit:CFG.stats.crit,critDmg:CFG.stats.critDmg}:{atk:0,magic:0,crit:0,critDmg:0}}
function equip(g,h){
 if(!h||h.id!=="gilgamesh")return false;G=g;attach(g);
 if(h.__ea)return true;h.__ea=true;h.__eaAtk=1+CFG.stats.atk;h.atk*=h.__eaAtk;return true}
function unequip(g,h){if(!h||!h.__ea)return false;h.atk/=h.__eaAtk;h.__ea=false;h.__eaAtk=1;return true}
/* pengali Magic Damage untuk serangan sihir Gilgamesh (dipakai juga oleh modul Gilgamesh) */
const mm=h=>isEq(h)?1+CFG.stats.magic:1;

/* ---------- pasif: Retakan Dimensi ---------- */
function addStack(e,n,now){
 const P=CFG.passive;let r=e.__rup;if(!r||now>r.exp)r=e.__rup={n:0,exp:0,icd:r?r.icd:0};
 r.n=Math.min(P.need,r.n+n);r.exp=now+P.life;marked.add(e);return r}
function afterHit(g,e,h){
 if(inBurst||!e||!isEq(h)||!(e.hp>0)||e.remove)return;
 const P=CFG.passive,now=g.time,r=addStack(e,1,now);
 if(r.n>=P.need&&now>=r.icd){r.n=0;r.icd=now+P.icd;burst(g,e,h)}}
function burst(g,t,h){
 const P=CFG.passive,m=mm(h);inBurst=true;
 try{g.damageEnemy(t,h,P.burst*m*(t.isBoss?P.boss:1),60,0,true);
  let n=0;for(const e of tg(g)){if(e===t||n>=P.aoeMax)continue;
   if(Math.hypot(e.x-t.x,e.y-t.y)<=P.aoeR+e.r){g.damageEnemy(e,h,P.aoe*m*(e.isBoss?P.boss:1),90,Math.atan2(e.y-t.y,e.x-t.x),true);n++}}}
 finally{inBurst=false}
 fx.push({k:"fissure",x:t.x,y:t.y,t:0,life:.5});g.camera.shake(.8,.08)}

/* ---------- spesial: Rupture Vortex ---------- */
function bossUp(g){return g.enemies.some(e=>e.isBoss&&e.targetable)}
function canSpecial(g,h,o){
 if(!isEq(h)||!alive(h)||g.state!=="playing"||g.chain.run>0||vortex||(!(o&&o.ownCd===false)&&st.cd>0))return false;
 if(bossUp(g)&&st.bossUses>=CFG.special.perBoss)return false;
 return tg(g).some(e=>Math.hypot(e.x-h.x,e.y-h.y)<=CFG.special.range)}
function special(g,h,o){
 G=g;const own=!(o&&o.ownCd===false);if(!canSpecial(g,h,o)){if(own&&g.state==="playing"&&isEq(h)&&st.cd>0)g.notify("Ea cooldown "+Math.ceil(st.cd)+"s");else if(!own&&g.state==="playing"&&isEq(h)&&!vortex)g.notify(bossUp(g)&&st.bossUses>=CFG.special.perBoss?"Ea: batas boss tercapai":"Tidak ada musuh dekat");return false}
 if(own)st.cd=CFG.special.cd;if(bossUp(g))st.bossUses++;
 h.atkState=null;h.castT=CFG.special.charge;h.flash=1;
 g.events.emit("skill",{hero:h,id:"ea"});
 const near=tg(g).sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y))[0];
 vortex={h,t:0,a0:near?Math.atan2(near.y-h.y,near.x-h.x):0,seen:new Set(),res:0,slam:false,sa:0,prevA:null,sweep:-1};
 g.fx.ring(h.x,h.y,"#b894ff",24,.5);g.fx.burst(h.x,h.y-10,"#b894ff",10);
 g.fx.damageNumber(h.x,h.y-32,"RUPTURE VORTEX!","#b894ff",true);
 return true}
const wrapA=a=>{a%=TAU;return a<0?a+TAU:a};
function tickVortex(g,dt){
 const v=vortex,S_=CFG.special,h=v.h;if(!v)return;
 if(!alive(h)){vortex=null;return}
 v.t+=dt;const sp=S_.sweepT,spinEnd=S_.charge+S_.sweeps*sp;
 if(v.t>=S_.charge&&v.t<spinEnd){
  const k=(v.t-S_.charge)/sp,sw=Math.floor(k);
  if(sw!==v.sweep){v.sweep=sw;v.seen=new Set();v.prevA=null}
  const ang=wrapA(v.a0+k*TAU),pa=v.prevA==null?ang:v.prevA;v.prevA=ang;
  for(const e of tg(g)){
   if(v.seen.has(e))continue;const dx=e.x-h.x,dy=e.y-h.y,d=Math.hypot(dx,dy);if(d>S_.R+e.r)continue;
   const ea=wrapA(Math.atan2(dy,dx)),span=wrapA(ang-pa),rel=wrapA(ea-pa);
   if(rel<=span+.12||d<10){
    v.seen.add(e);v.res++;
    g.damageEnemy(e,h,S_.mult*mm(h)*(e.isBoss?S_.boss:1),S_.pull,Math.atan2(-dy,-dx),true);
    fx.push({k:"hit",x:e.x,y:e.y,t:0,life:.3})}}}
 if(!v.slam&&v.t>=spinEnd+S_.slam.delay){
  v.slam=true;v.cx=h.x;v.cy=h.y;v.sa=0;const Q=S_.slam,mult=Q.mult*(1+Math.min(Q.resMax,v.res*Q.res));
  g.fx.ring(v.cx,v.cy,"#bfe9ff",Q.R+10,.5);g.fx.ring(v.cx,v.cy,"#b894ff",Q.R,.35);g.fx.burst(v.cx,v.cy-6,"#e8d0ff",18);
  g.camera.shake(4,.3);g.hitStop=Math.max(g.hitStop,.1);
  for(const e of tg(g))if(Math.hypot(e.x-v.cx,e.y-v.cy)<=Q.R+e.r){
   g.damageEnemy(e,h,mult*mm(h)*(e.isBoss?S_.boss:1),Q.kb,Math.atan2(e.y-v.cy,e.x-v.cx),true);addStack(e,Q.marks,g.time)}
  g.fx.damageNumber(v.cx,v.cy-30,"RUPTURE!","#bfe9ff",true);v.mult=mult}
 if(v.slam){v.sa+=dt;if(v.sa>.6)vortex=null}}

/* ---------- visual ---------- */
function drawFx(c){
 const g=G;if(!g||!D)return;c.save();
 /* ikon mini Ea melayang di sisi Gilgamesh saat dipakai (idle, 2 fase putar) */
 if(mini)for(const h of g.heroes){if(!isEq(h)||h.dead)continue;
  const side=h.faceRight?-9:9,bob=Math.sin(g.time*2.4)*1.2;
  if(!(vortex&&vortex.h===h&&vortex.t<CFG.special.charge+CFG.special.sweeps*CFG.special.sweepT+.2))D.drawMini(c,R(h.x+side),R(h.y-10+bob),Math.floor(g.time*3),1,.35*(h.faceRight?-1:1))}
 for(const e of marked){if(e.remove||!(e.hp>0)||!e.__rup||g.time>e.__rup.exp){marked.delete(e);continue}
  const n=e.__rup.n;for(let i=0;i<n;i++){c.fillStyle=i>=CFG.passive.need-1?"#bfe9ff":"#b894ff";c.fillRect(R(e.x)-n*2+i*4,R(e.y-e.r-12),3,3)}}
 for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.t+=1/60;const u=f.t/f.life;if(u>=1){fx.splice(i,1);continue}
  if(f.k==="fissure")D.impact(c,f.x,f.y,u,g.time);else{D.glowAt(c,f.x,f.y,10,"184,148,255",.6*(1-u));D.cracks(c,f.x,f.y,6+u*8,5,"#e8d0ff",1-u,4)}}
 const v=vortex;
 if(v&&alive(v.h)){const h=v.h,S_=CFG.special,x=h.x,y=h.y,spinEnd=S_.charge+S_.sweeps*S_.sweepT;
  if(v.t<S_.charge){const u=v.t/S_.charge;
   window.__gilFx&&(window.__gilFx.circle(c,x,y,34,u),window.__gilFx.pillar(c,x,y,70*u,5,u));
   D.glowAt(c,x,y-14,28*u,"150,70,255",.5*u);D.ringE(c,x,y,40*(1-u)+10,"#b894ff",.8,1.5,.6);
   D.blitEa(c,x,y-34-8*u,0,.7,g.time*.8,u);D.ruptureCore(c,x,y-34-8*u-28*.7,g.time,1.2,u)}
  else if(v.t<spinEnd+.02){const k=(v.t-S_.charge)/S_.sweepT,ang=v.a0+k*TAU;
   window.__gilFx&&window.__gilFx.vortex(c,x,y,S_.R,.85);D.ringE(c,x,y,S_.R,"#b894ff",.35,1,.8);
   for(let j=3;j>=0;j--){const a=ang-j*.45;D.crescent(c,x+Math.cos(a)*S_.R,y+Math.sin(a)*S_.R*.8,a+Math.PI/2,13-j*2,g.time+j,.9-j*.2)}
   D.blitEa(c,x,y-34,Math.sin(g.time*6)*.3,.7,g.time*2,.9);D.ruptureCore(c,x,y-34-20,g.time,1,1)}
  else if(!v.slam){const u=Math.min(1,(v.t-spinEnd)/S_.slam.delay);
   D.blitEa(c,x,y-60+60*u,Math.PI,.9,g.time,1);D.glowAt(c,x,y,S_.slam.R*.6*u,"200,150,255",.5*u)}
  else{const u=v.sa/.6;window.__gilFx&&(window.__gilFx.boom(c,v.cx,v.cy,S_.slam.R*.7,u,5),window.__gilFx.circle(c,v.cx,v.cy,S_.slam.R,1-u));D.impact(c,v.cx,v.cy,u*.95,g.time);D.ringE(c,v.cx,v.cy,S_.slam.R*(.3+.7*Math.min(1,u*2)),"#bfe9ff",1-u,2,.65)}}
 c.restore()}

/* ---------- sinkron dengan Weapon Collection (kepemilikan + equip; hanya Gilgamesh) ---------- */
let sandbox=false;
function syncEquip(g){
 if(sandbox)return;const W=window.__weapons,w=W&&W.equipped?W.equipped("gilgamesh"):null,want=!!(w&&w.id==="ea");
 for(const h of g.heroes){if(h.id!=="gilgamesh")continue;if(want&&!h.__ea)equip(g,h);else if(!want&&h.__ea)unequip(g,h)}}
/* ---------- runtime ---------- */
function attach(g){
 if(!g||g.__eaMech)return;g.__eaMech=1;G=g;od=g.damageEnemy.bind(g);
 g.damageEnemy=function(t,e,s,...r){
  if(!inBurst&&t&&isEq(e)&&typeof s==="number"){
   if(Math.random()<CFG.stats.crit){s*=1+CFG.stats.critDmg;g.fx.damageNumber(t.x,t.y-18,"CRIT","#bfe9ff")}}
  const res=od(t,e,s,...r);try{afterHit(g,t,e)}catch(x){console.error("[Ea]",x)}return res};
 const fd=g.fx.draw.bind(g.fx);g.fx.draw=function(c){fd(c);try{drawFx(c)}catch(x){console.warn("[Ea] draw",x)}};
 g.events.on("state",s=>{if(s==="title"||s==="victory"||s==="defeat"){vortex=null;fx.length=0;marked.clear();st.cd=0;st.bossUses=0}});
 g.events.on("bossDie",()=>{st.bossUses=0});
 g.events.on("levelStart",()=>{st.bossUses=0})}
(function loop(n){requestAnimationFrame(loop);const dt=Math.min(.05,(n-last)/1000);last=n;
 try{if(!G&&window.__cards&&window.__cards.game)attach(window.__cards.game);   /* fallback bila __initTag sudah terlewat saat modul ini dimuat */
 if(G&&G.state==="playing"&&!(G.chain.run>0)){st.cd=Math.max(0,st.cd-dt);if(vortex)tickVortex(G,dt)}if(G)syncEquip(G)}catch(e){console.error("[Ea]",e)}})(last);
const oi=window.__initTag;window.__initTag=function(g){if(oi)oi(g);try{attach(g)}catch(e){console.error("[Ea] init gagal",e)}};
function balance(){const S_=CFG.special,Q=S_.slam,c=CFG.stats;
 return{specialMin:+(S_.mult*S_.sweeps+Q.mult).toFixed(2),specialMax:+(S_.mult*S_.sweeps+Q.mult*(1+Q.resMax)).toFixed(2),
  specialPerSecMax:+((S_.mult*S_.sweeps+Q.mult*(1+Q.resMax))*(1+c.magic)/S_.cd).toFixed(2),
  gateRainPerSec:+(.75*7/10).toFixed(2),gateUltMax:17.5}}
window.__eaMech={SPEC,CFG,equip,unequip,stats,mm,canSpecial,special,balance,set sandbox(v){sandbox=!!v},get cd(){return st.cd},get vortex(){return vortex},_st:st,rt:{bind(g){G=g},tick:tickVortex,draw:drawFx,active(){return!!vortex||fx.length>0}}};
})();
});

/* >>> blok #85 [town-fishing] */
HC.add(85,"town-fishing",function(){
/* ===== TOWN HUB — PHASE 50: MANCING TAHAN (HOLD-TO-REEL) =====
   Menggantikan sistem lama "klik lalu tunggu timer". Dipakai SEMUA mancing: mancing umum (town-items, tombol 🎣/G) dan Quest 04 Fresh Catch.
   ALUR   : 1) KLIK/tekan G -> kail dilempar (animasi)  2) tunggu ikan menyambar (acak; jangan menarik dulu!)  3) saat umpan tenggelam "❗" -> TAHAN tombol (atau tahan G) dalam 1,5 dtk
            4) PERTARUNGAN: TAHAN = menarik (bar Tangkapan naik, bar Tegangan ikut naik). Lepas = tegangan turun tapi ikan menjauh (Tangkapan turun pelan).
               Ikan sesekali MENARIK (lari, ada peringatan 0,5 dtk): saat itu tegangan naik cepat -> LEPAS tombol sebentar. Tegangan penuh = tali putus. Tangkapan habis = ikan lepas.
            5) Tangkapan penuh -> ikan didapat. Gagal bila: terlambat menahan, tali putus, ikan lepas, kelamaan (45 dtk), pemain menjauh, masuk bangunan, atau raid dimulai.
   KESULITAN: menurut kelangkaan ikan (0-4); ikan monster (abnormal) = paling berat. Bot yang menahan & melepas saat lari berhasil >90% (lihat sim()).
   INPUT  : tombol besar "TAHAN" (sentuh/mouse, tahan terus) atau tahan tombol G. Esc / tombol ✕ = tarik kail kosong. Menarik terlalu cepat sebelum strike (>0,6 dtk) = kail ditarik kosong.
   DRAW   : kail, tali melengkung (putih->kuning->merah menurut tegangan), pelampung bergoyang/tenggelam, riak, bayangan ikan di air; "❗" saat strike.
   API    : window.__townFishing = { start({spot,fish,onCatch,onFail}), cancel(), active, state, hold(on), sim(r,n), validate(), CFG, DIFF }
            spot={x,y,wx,wy} (titik berdiri & titik air), fish={id,n,i,r(0-4),monster?}. onCatch(fish) / onFail(reason,msg). Tidak menyimpan apa pun ke localStorage. */
(()=>{"use strict";
const NV=window.__townNav,NP=window.__townNpc;
if(!NV||!NP||window.__townFishing){console.warn("[Fishing] prasyarat tidak lengkap");return}
const EV=()=>window.__townEnv,RD=()=>window.__townRaid,WX=()=>window.__townWeather;
const F=Math.floor,R=Math.round,hyp=Math.hypot,rd=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+rd()*(b-a);
const CFG={castT:.5,waitMin:.8,waitMax:2.2,biteWin:60,prematureHold:99,timeout:600,range:78,runPre:.5};   /* MODE GAMPANG: tunggu singkat, jendela gigit 5 dtk, menahan lebih awal tidak dihukum */
/* kesulitan menurut kelangkaan r (0..4); monster = 4 + sedikit lebih berat */
const DIFF=(r,mon)=>({reel:.5-.03*r-(mon?.03:0),slack:.01,tUp:.06,tDown:1,every:[999,999],len:[.5,.5],mul:1,rr:1});   /* MODE GAMPANG: tidak ada ikan lari, tegangan hampir tak bisa putus, tahan = tarik terus */
const HINT=["ringan","sedang","berat","sangat berat","RAKSASA"];
let S={ph:"idle"},held={ptr:false,key:false},ui=null,AC=null,resT=0,resTxt="";
const isHeld=()=>held.ptr||held.key;
function beep(f,d,v,ty){try{const w=WX();if(w&&w.muted)return;AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=ty||"sine";o.frequency.value=f;g.gain.value=v||.03;g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
const vib=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
/* ---------- UI ---------- */
function css(){if(document.getElementById("tf-css"))return;const s=document.createElement("style");s.id="tf-css";
 s.textContent="#tf-box{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 214px);z-index:100045;display:none;width:min(360px,92vw);padding:8px 10px;background:rgba(10,22,38,.94);border:2px solid #4a8ad0;border-radius:6px;color:#e6f3ff;font:12px ui-monospace,Menlo,monospace;text-shadow:1px 1px 0 #000;text-align:center;user-select:none;-webkit-user-select:none;touch-action:none}"+
 "#tf-box.bite{border-color:#ff5a4a;animation:tfb .35s steps(2) infinite}#tf-box.run{border-color:#ff8a3a}#tf-box.run .tf-tb{animation:tfb .3s steps(2) infinite}@keyframes tfb{50%{background:rgba(70,16,16,.96)}}"+
 "#tf-box .tf-t{font-weight:800;min-height:16px}#tf-box .tf-h{font-size:10px;opacity:.8;margin-top:1px}#tf-box .tf-row{display:flex;align-items:center;gap:6px;margin-top:5px;text-align:left}#tf-box .tf-row span{width:62px;font-size:10px}"+
 "#tf-box .tf-bar{position:relative;flex:1;height:10px;background:#000;border:1px solid #2a4a70}#tf-box .tf-bar i{position:absolute;left:0;top:0;bottom:0;width:0;background:#6fe08a}#tf-box .tf-tb i{background:linear-gradient(90deg,#6fe08a 0,#ffd24a 62%,#ff5a4a 100%);background-size:100px 100%}"+
 "#tf-box .tf-row.off{display:none}#tf-box .tf-hold{display:block;width:100%;margin-top:8px;min-height:54px;padding:8px;font:800 14px ui-monospace,monospace;background:#2a6aa8;color:#fff;border:3px solid #8ad0ff;border-radius:6px;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none}"+
 "#tf-box .tf-hold.on{background:#e0903a;border-color:#ffe08a;transform:translateY(2px)}#tf-box .tf-hold.dis{opacity:.55}#tf-box .tf-x{position:absolute;right:4px;top:3px;padding:1px 6px;font:700 11px ui-monospace,monospace;background:#3a2a2a;color:#fff;border:1px solid #a86a6a;border-radius:3px;cursor:pointer}";
 document.head.appendChild(s)}
function ensureUI(){if(ui&&ui.box.isConnected)return;css();const b=document.createElement("div");b.id="tf-box";
 b.innerHTML="<button class='tf-x' type='button'>\u2715</button><div class='tf-t'></div><div class='tf-h'></div><div class='tf-row tf-pr'><span>Tangkapan</span><div class='tf-bar'><i class='tf-p'></i></div></div><div class='tf-row tf-tr'><span>Tegangan</span><div class='tf-bar tf-tb'><i class='tf-tn'></i></div></div><button class='tf-hold' type='button'>\uD83C\uDFA3 TAHAN</button>";
 document.body.appendChild(b);const hold=b.querySelector(".tf-hold");
 const down=e=>{e.preventDefault();e.stopPropagation();held.ptr=true;try{hold.setPointerCapture(e.pointerId)}catch(x){}};const up=e=>{e.preventDefault&&e.preventDefault();held.ptr=false};
 hold.addEventListener("pointerdown",down);hold.addEventListener("pointerup",up);hold.addEventListener("pointercancel",up);hold.addEventListener("lostpointercapture",up);hold.addEventListener("contextmenu",e=>e.preventDefault());
 b.querySelector(".tf-x").addEventListener("click",e=>{e.stopPropagation();cancel("Kail ditarik.")});
 for(const ev of["pointerdown","pointerup","touchstart","click"])b.addEventListener(ev,e=>e.stopPropagation());
 ui={box:b,t:b.querySelector(".tf-t"),h:b.querySelector(".tf-h"),p:b.querySelector(".tf-p"),tn:b.querySelector(".tf-tn"),hold,pr:b.querySelector(".tf-pr"),tr:b.querySelector(".tf-tr")}}
function paint(){if(!ui)return;const on=S.ph!=="idle"||resT>0;ui.box.style.display=on?"block":"none";if(!on)return;
 const fight=S.ph==="fight",ph=S.ph,f=S.f;
 ui.box.classList.toggle("bite",ph==="bite");ui.box.classList.toggle("run",fight&&(!!f.run||f.pre>0));
 ui.pr.classList.toggle("off",!fight);ui.tr.classList.toggle("off",!fight);
 let t="",h="";
 if(ph==="cast"){t="\uD83C\uDFA3 Melempar kail...";h="Siap-siap!"}
 else if(ph==="wait"){t="\uD83C\uDFA3 Menunggu ikan menyambar"+".".repeat(1+F(S.t0*2)%3);h="Santai, tunggu sebentar. Saat muncul (\u2757) tahan tombol (atau G)."}
 else if(ph==="bite"){t="\u2757 IKAN MENYAMBAR! TAHAN SEKARANG!";h="Tahan tombol (atau tahan G) \u00b7 sisa "+Math.max(0,S.bt).toFixed(1)+" dtk"}
 else if(fight){t=f.run?"\uD83D\uDC1F IKAN MENARIK! LEPAS TOMBOL!":f.pre>0?"\u26A0 Ikan bersiap lari...":"\uD83D\uDC1F Tahan untuk menarik";h="Tahan terus sampai bar Tangkapan penuh.";
  ui.p.style.width=(cl(f.p,0,1)*100)+"%";ui.tn.style.width=(cl(f.T,0,1)*100)+"%";ui.tn.style.backgroundSize=(ui.tn.parentElement.clientWidth||100)+"px 100%"}
 else{t=resTxt;h=""}
 ui.t.textContent=t;ui.h.textContent=h;
 ui.hold.className="tf-hold"+(isHeld()&&(ph==="bite"||fight)?" on":"")+(ph==="cast"||ph==="idle"?" dis":"");
 ui.hold.textContent=ph==="wait"?"\uD83C\uDFA3 MENUNGGU... (jangan tahan)":fight||ph==="bite"?(isHeld()?"\uD83C\uDFA3 MENARIK...":"\uD83C\uDFA3 TAHAN"):"\uD83C\uDFA3 TAHAN";
 ui.hold.style.display=ph==="idle"?"none":"block"}
/* ---------- kendali ---------- */
function start(o){o=o||{};if(S.ph!=="idle"&&S.ph!=="end")return false;const E=EV();if(!E||!E.running||NV.inside)return false;
 const r=RD(),m=r&&r.state&&r.state.mode;if(m==="active"||m==="warning")return false;const sp=o.spot;if(!sp||sp.wx==null)return false;
 const fish=Object.assign({id:"carp",n:"Ikan",i:"\uD83D\uDC1F",r:0},o.fish||{});fish.r=cl(fish.r|0,0,4);
 held.ptr=false;resT=0;S={ph:"cast",t:CFG.castT,t0:0,spot:sp,fish,hint:fish.monster?4:fish.r,wx:sp.wx,wy:sp.wy,onCatch:o.onCatch,onFail:o.onFail,hh:0,bt:0,f:null,T:0};
 ensureUI();beep(420,.12,.03,"triangle");paint();return true}
function end(ok,reason,msg){const s=S;S={ph:"idle"};held.ptr=false;resTxt=msg||"";resT=ok?1.6:2.2;
 if(ok){beep(660,.12,.04,"triangle");setTimeout(()=>beep(880,.18,.04,"triangle"),110);vib(80)}else{beep(200,.2,.04,"sawtooth")}
 try{if(ok){if(s.onCatch)s.onCatch(s.fish)}else if(s.onFail)s.onFail(reason,msg)}catch(e){console.error("[Fishing]",e)}paint()}
function cancel(msg){if(S.ph==="idle")return false;end(false,"cancel",msg||"Kail ditarik.");return true}
function tick(dt){if(resT>0){resT-=dt;if(resT<=0){resT=0;paint()}}
 if(S.ph==="idle")return;const E=EV(),P=E&&E.ST;
 if(!E||!E.running||NV.inside){end(false,"away","Memancing dibatalkan.");return}
 const r=RD(),m=r&&r.state&&r.state.mode;if(m==="active"||m==="warning"){end(false,"raid","Memancing dibatalkan (raid).");return}
 if(P&&hyp(S.spot.x-P.x,S.spot.y-P.y)>CFG.range&&hyp(S.spot.wx-P.x,S.spot.wy-P.y)>CFG.range){end(false,"far","Terlalu jauh dari tepi sungai. Kail ditarik.");return}
 S.t0+=dt;const h=isHeld();
 if(S.ph==="cast"){S.t-=dt;if(S.t<=0){S.ph="wait";S.t=rnd(CFG.waitMin,CFG.waitMax)+S.fish.r*.5;S.hh=0;beep(300,.08,.02)}}
 else if(S.ph==="wait"){if(h){S.hh+=dt;if(S.hh>CFG.prematureHold){end(false,"early","Terlalu cepat menarik! Kail kembali kosong.");return}}else S.hh=Math.max(0,S.hh-dt);
  S.t-=dt;if(S.t<=0){S.ph="bite";S.bt=CFG.biteWin;beep(880,.12,.05,"square");vib(60)}}
 else if(S.ph==="bite"){if(h){S.ph="fight";S.f=Object.assign({p:.3,T:.15,run:null,pre:0,runIn:rnd(1.4,2.4),time:0},DIFF(S.fish.monster?4:S.fish.r,S.fish.monster));beep(520,.08,.03)}
  else{S.bt-=dt;if(S.bt<=0){end(false,"late","Terlambat! Ikan kabur.");return}}}
 else if(S.ph==="fight"){const f=S.f;f.time+=dt;
  if(f.run){f.run.t-=dt;if(f.run.t<=0){f.run=null;f.runIn=rnd(f.every[0],f.every[1])}}else if(f.pre>0){f.pre-=dt;if(f.pre<=0)f.run={t:rnd(f.len[0],f.len[1])}}else{f.runIn-=dt;if(f.runIn<=0){f.pre=CFG.runPre;beep(260,.1,.03,"sawtooth")}}
  const run=!!f.run;
  if(h){f.p+=f.reel*(run?f.rr:1)*dt;f.T+=f.tUp*(run?f.mul:1)*dt}else{f.p-=f.slack*(run?.6:1)*dt;f.T-=f.tDown*dt}
  f.T=Math.max(0,f.T);
  if(f.T>=1){end(false,"snap","\uD83D\uDCA5 Tali putus! Ikannya kabur.");return}
  if(f.p<=0){end(false,"lost","Ikannya lepas dari kail...");return}
  if(f.p>=1){end(true,"ok","\uD83C\uDFA3 Dapat "+S.fish.i+" "+S.fish.n+"!");return}
  if(f.time>CFG.timeout){end(false,"timeout","Ikan kabur (kelamaan).");return}}
 paint()}
/* bot untuk uji keseimbangan: tahan kecuali saat lari / tegangan tinggi */
function sim(r,n,mon,strat){let ok=0,tt=0,snap=0,lost=0,to=0;n=n||200;
 for(let k=0;k<n;k++){const f=Object.assign({p:.3,T:.15,run:null,pre:0,runIn:rnd(1.4,2.4),time:0},DIFF(r,mon)),dt=1/30;let res=null;
  while(!res){f.time+=dt;if(f.run){f.run.t-=dt;if(f.run.t<=0){f.run=null;f.runIn=rnd(f.every[0],f.every[1])}}else if(f.pre>0){f.pre-=dt;if(f.pre<=0)f.run={t:rnd(f.len[0],f.len[1])}}else{f.runIn-=dt;if(f.runIn<=0)f.pre=CFG.runPre}
   const run=!!f.run,h=strat==="always"?true:(!(run||f.pre>0)&&f.T<.85);
   if(h){f.p+=f.reel*(run?f.rr:1)*dt;f.T+=f.tUp*(run?f.mul:1)*dt}else{f.p-=f.slack*(run?.6:1)*dt;f.T-=f.tDown*dt}f.T=Math.max(0,f.T);
   if(f.T>=1){res="snap";snap++}else if(f.p<=0){res="lost";lost++}else if(f.p>=1){res="ok";ok++}else if(f.time>CFG.timeout){res="to";to++}}
  tt+=f.time}
 return{r,n,win:+(ok/n).toFixed(3),avgSec:+(tt/n).toFixed(1),snap,lost,timeout:to}}
/* ---------- gambar kail, tali, pelampung ---------- */
const px=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
function drawRig(c,ox,oy,t){const E=EV(),P=E&&E.ST;if(!P||S.ph==="idle")return;const f=S.f,ph=S.ph;
 const sx=R(P.x-ox)+(S.wx<P.x?-8:8),sy=R(P.y-oy)-30;           /* ujung joran */
 px(c,R(P.x-ox)+(S.wx<P.x?-4:4),sy+14,1,1,"#6b4a2a");for(let i=0;i<5;i++)px(c,R(P.x-ox)+(S.wx<P.x?-4-i*.8:4+i*.8),sy+14-i*3,1,3,"#7a5530");
 let bx=R(S.wx-ox),by=R(S.wy-oy),dx=0,dy=0,k=1;
 if(ph==="cast"){k=1-S.t/CFG.castT;bx=R(sx+(bx-sx)*k);by=R(sy+(by-sy)*k-Math.sin(k*Math.PI)*22)}
 else if(ph==="wait"){dy=R(Math.sin(t*2.2))}
 else if(ph==="bite"){dy=R(1+Math.abs(Math.sin(t*14))*3)}
 else if(ph==="fight"){const run=f.run?1.7:.8;dx=R(Math.sin(t*9)*(2+3*(1-f.p))*run);dy=R(Math.sin(t*7)*1.5)}
 const T=ph==="fight"?f.T:0,col=T<.5?"#eaf4ff":T<.8?"#ffd24a":"#ff5a4a",sag=ph==="fight"?Math.max(0,5*(1-T*1.1)):ph==="cast"?2:6;
 const x1=bx+dx,y1=by+dy-2,n=Math.max(8,R(hyp(x1-sx,y1-sy)/2));
 for(let i=0;i<=n;i++){const u=i/n,x=sx+(x1-sx)*u,y=sy+(y1-sy)*u+Math.sin(u*Math.PI)*sag;px(c,R(x),R(y),1,1,col)}
 if(ph==="cast"&&k<1){px(c,bx-2,by-3,4,2,"#e03a3a");px(c,bx-2,by-1,4,2,"#fff");return}
 /* air: riak & bayangan ikan */
 c.save();c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=1;for(let i=0;i<2;i++){const q=((t*(ph==="bite"||ph==="fight"?1.8:.7)+i*.5)%1);c.globalAlpha=(1-q)*.7;c.beginPath();c.ellipse(bx+dx,by+2,3+q*(ph==="wait"?7:12),1+q*(ph==="wait"?3:5),0,0,6.2832);c.stroke()}c.restore();
 if(ph==="fight"){const a=t*(f.run?5:2),rr=10+f.p*(-6)+6;c.globalAlpha=.35;px(c,R(bx+Math.cos(a)*rr)-4,R(by+4+Math.sin(a)*rr*.45),8,3,"#0a1a2a");c.globalAlpha=1}
 px(c,bx+dx-2,by+dy-4,4,2,"#e03a3a");px(c,bx+dx-2,by+dy-2,4,2,"#fff");
 if(ph==="bite"){c.font="bold 13px ui-monospace,monospace";c.textAlign="center";c.lineWidth=3;c.strokeStyle="#25131a";c.strokeText("!",bx,by-14+R(Math.sin(t*16)*2));c.fillStyle="#ff5a4a";c.fillText("!",bx,by-14+R(Math.sin(t*16)*2));
  for(let i=0;i<5;i++){const q=(t*3+i*.2)%1;px(c,bx+R(Math.cos(i*1.3)*q*9),by-R(q*8)+2,1,1,"#cfeaff")}}}
const ovV=NP.visible;NP.visible=function(ox,oy,vw,vh){const L=ovV.apply(this,arguments);if(!L||S.ph==="idle")return L;L.push({__ent:"tfR",x:S.wx,y:S.wy+4});L.sort((a,b)=>a.y-b.y);return L};
const ovD=NP.draw;NP.draw=function(c,n,t,ox,oy){if(n&&n.__ent==="tfR"){drawRig(c,ox,oy,t);return}return ovD.apply(this,arguments)};
const upd0=NP.update;NP.update=function(dt,t){upd0.apply(this,arguments);try{tick(dt)}catch(e){console.error("[Fishing]",e);S={ph:"idle"}}};
/* tombol G (tahan) & Esc */
addEventListener("keydown",e=>{if(e.code==="KeyG"&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||"")){if(S.ph!=="idle"){held.key=true;e.preventDefault()}}else if(e.code==="Escape"&&S.ph!=="idle"){cancel("Kail ditarik.")}},true);
addEventListener("keyup",e=>{if(e.code==="KeyG")held.key=false},true);addEventListener("blur",()=>{held.key=false;held.ptr=false});
window.__townFishing={start,cancel,sim,CFG,DIFF,hold(on){held.ptr=!!on},get active(){return S.ph!=="idle"},get state(){return{ph:S.ph,t:S.t,bt:S.bt,f:S.f,fish:S.fish,held:isHeld(),hint:S.hint}},
 validate(){const iss=[],res=[];for(let r=0;r<=4;r++){const a=sim(r,300,r===4,"bot"),b=sim(r,200,false,"always");res.push({r,bot:a.win,sec:a.avgSec,always:b.win});if(a.win<.85)iss.push("bot r"+r+" menang "+a.win+" (<85%)");if(a.avgSec>26)iss.push("durasi r"+r+" terlalu lama ("+a.avgSec+"s)");if(b.win>.6)iss.push("menahan terus terlalu mudah r"+r+" ("+b.win+")")}return{ok:!iss.length,issues:iss,res}}};
})();
});

/* >>> blok #86 [town-chop] */
HC.add(86,"town-chop",function(){
/* ===== TOWN HUB — PHASE 51: ANIMASI MENEBANG POHON =====
   Memakai mekanik tebang yang sudah ada (town-items: dekati pohon -> tombol 🪓 TEBANG POHON / G, 2,6 dtk). Modul ini hanya menambah ANIMASI & efek:
     1. Player menghadap pohon, mengayun KAPAK 5 kali (angkat -> hantam), tiap hantaman: pohon BERGETAR, serpihan kayu, daun jatuh, teks "TOK!", retakan di batang bertambah.
     2. Hantaman terakhir: pohon TUMBANG menjauhi player (miring makin cepat, memantul sedikit di tanah), debu + daun + 2 gelondong kayu, lalu tersisa TUNGGUL.
     3. Saat pohon pulih (±2 mnt, timer bawaan town-items) tunggul TUMBUH jadi pohon lagi (tunas -> membesar).
   Tidak mengubah combat/raid/peta/reward. API: window.__townChop = { state, cfg, felled(), regrowAll() } */
(()=>{"use strict";
const NV=window.__townNav,IT=window.__townItems,AS=window.__townAssets,EV=()=>window.__townEnv;
if(!NV||!IT||!IT.act||!AS||window.__townChop){console.warn("[TownChop] prasyarat tidak lengkap");return}
const R=Math.round,TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rd=Math.random,hyp=Math.hypot;
const CFG={hits:5,fallDur:1.15,lieDur:1.0,growDur:1.6,shake:2};
const act=IT.act,S={parts:[],txt:[],list:[],cur:null,logs:[]};
const nodeObj=new Map();
function objOf(n){let o=nodeObj.get(n);if(o)return o;const e=EV();if(!e)return null;
 for(const q of e.objs)if((q.n==="tree_oak"||q.n==="tree_pine")&&Math.abs(q.x-n.x)<1&&Math.abs(q.y-n.y)<1){o=q;break}
 if(o)nodeObj.set(n,o);return o}
const blank=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
const img=(o,t)=>AS.get(o.n,t||0);
function stumpOf(o){const c=blank(o.w,o.h),x=c.getContext("2d"),s=AS.get("stump",0);if(s){const sw=s.width||16,sh=s.height||16;x.drawImage(s,Math.floor((o.w-sw)/2),o.h-sh)}return c}
function say(t,x,y,col){S.txt.push({t:0,text:t,x,y,col:col||"#fff"})}
function chips(x,y,dir,n){for(let i=0;i<n;i++)S.parts.push({k:"chip",x,y,vx:-dir*(25+rd()*45),vy:-(30+rd()*50),g:260,l:0,L:.55+rd()*.3,c:["#a8703a","#c98c4a","#7a4a22","#e0b073"][i&3],s:1+(rd()<.3?1:0)})}
function leaves(o,n,spread){for(let i=0;i<n;i++)S.parts.push({k:"leaf",x:o.x+(rd()-.5)*(spread||22),y:o.y-o.h*.55-rd()*o.h*.25,vx:(rd()-.5)*14,vy:6+rd()*10,g:12,l:0,L:1.1+rd()*.9,c:["#3f8f4a","#5fae4a","#2f6f3a","#8bc34a"][i&3],ph:rd()*6,s:1})}
function dust(x,y,n){for(let i=0;i<n;i++)S.parts.push({k:"dust",x:x+(rd()-.5)*30,y:y-1-rd()*3,vx:(rd()-.5)*40,vy:-(6+rd()*14),g:-8,l:0,L:.6+rd()*.4,c:"rgba(214,196,160,",s:2+rd()*3})}
/* ---------- state machine ---------- */
function track(dt){const E=EV(),P=E.ST;
 const on=act.on&&act.k==="tree"&&act.node;
 if(on){const n=act.node,o=objOf(n);if(!o){return}
  let c=S.cur;if(!c||c.node!==n){c=S.cur={node:n,o,x0:o.x,hit:-1,last:0,sh:0,shT:9,dir:Math.sign(o.x-P.x)||P.face||1,notch:0,cd0:n.cd}}
  c.dir=Math.sign(o.x-P.x)||c.dir;P.face=c.dir;
  const p=cl(1-act.t/act.d,0,1);c.p=p;const cyc=p*CFG.hits,i=Math.min(CFG.hits-1,Math.floor(cyc)),u=cyc-i;c.i=i;c.u=u;
  if(u>=.86&&c.hit!==i){c.hit=i;strike(c,o,i)}
  /* getar */
  c.shT+=dt;const a=c.sh*Math.exp(-c.shT*7);o.x=c.x0+R(Math.sin(c.shT*70)*a)}
 else if(S.cur){const c=S.cur;S.cur=null;c.o.x=c.x0;
  if(c.node.cd>0&&c.p>.85)fell(c)}
}
function strike(c,o,i){const last=i===CFG.hits-1;c.did=true;c.sh=last?3.2:CFG.shake;c.shT=0;c.notch=i+1;
 chips(o.x-c.dir*4,o.y-13,c.dir,last?9:6);leaves(o,last?6:2+(i&1),20);
 say(last?"KREEK...":"TOK!",o.x-c.dir*6,o.y-26,last?"#ffd36b":"#fff")}
function fell(c){const o=c.o,n=c.node,im=img(o,0);
 const F={o,n,im,dir:c.dir,t:0,x:o.x,y:o.y,w:o.w,h:o.h,phase:"fall",stump:stumpOf(o),orig:{cv:o.cv,cvs:o.cvs},landed:false};
 o.cv=blank(o.w,o.h);o.cvs=null;S.list.push(F);
 say("TUMBANG!",o.x,o.y-o.h*.7,"#ffd36b")}
function updFell(F,dt){F.t+=dt;
 if(F.phase==="fall"){if(F.t>=CFG.fallDur){F.phase="lie";F.t=0;if(!F.landed){F.landed=true;land(F)}}}
 else if(F.phase==="lie"){if(F.t>=CFG.lieDur){F.phase="stump";F.o.cv=F.stump;F.o.cvs=null}}
 else if(F.phase==="stump"){if(F.n.cd<=0){F.phase="grow";F.t=0;F.o.cv=blank(F.w,F.h);F.o.cvs=null}}
 else if(F.phase==="grow"){if(F.t>=CFG.growDur){F.o.cv=F.orig.cv;F.o.cvs=F.orig.cvs;if(F.o.cv===undefined)delete F.o.cv;if(F.o.cvs===undefined||F.o.cvs===null)delete F.o.cvs;F.phase="done";S.list.splice(S.list.indexOf(F),1)}}}
function land(F){dust(F.x+F.dir*F.h*.5,F.y,14);for(let k=0;k<3;k++)leaves({x:F.x+F.dir*F.h*(.25+k*.25),y:F.y+F.h*.55,h:F.h,w:F.w},6,24);
 for(let k=0;k<2;k++)S.logs.push({x:F.x+F.dir*(10+k*7),y:F.y+1,vx:F.dir*(14+rd()*18),vy:-(50+rd()*30),z:0,g:300,t:0,L:1.9,rot:rd()*3,bounce:0});
 say("BRUK!",F.x+F.dir*F.h*.5,F.y-8,"#fff")}
/* ---------- gambar ---------- */
const px=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(R(x),R(y),w,h)};
function drawFall(c,F,ox,oy){const x=R(F.x-ox),y=R(F.y-oy);
 if(F.phase==="fall"){const q=cl(F.t/CFG.fallDur,0,1);let ang;if(q<.78){const k=q/.78;ang=Math.pow(k,2.2)*88}else{const k=(q-.78)/.22;ang=88+Math.sin(k*Math.PI)*-6}
  if(q>=.78&&!F.landed){F.landed=true;land(F)}
  c.save();c.translate(x,y);c.rotate(F.dir*ang*Math.PI/180);c.drawImage(F.im,-F.w/2,-F.h);c.restore()}
 else if(F.phase==="lie"){const q=F.t/CFG.lieDur;c.save();c.globalAlpha=cl(1-Math.max(0,q-.45)/.55,0,1);c.translate(x,y);c.rotate(F.dir*Math.PI/180*88);c.drawImage(F.im,-F.w/2,-F.h);c.restore();
  c.globalAlpha=1;c.drawImage(F.stump,x-F.w/2,y-F.h)}
 else if(F.phase==="grow"){const q=cl(F.t/CFG.growDur,0,1);let s=q<.5?.25+q*.9:.7+(q-.5)*.6;if(q>.8)s=1+Math.sin((q-.8)/.2*Math.PI)*.05;s=Math.min(s,1.06);
  c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=.55+.45*q;c.drawImage(F.im,-F.w/2,-F.h);c.restore();
  if(F.t<.08)for(let i=0;i<6;i++)S.parts.push({k:"leaf",x:F.x+(rd()-.5)*18,y:F.y-8,vx:(rd()-.5)*20,vy:-15-rd()*15,g:30,l:0,L:.8,c:"#8bc34a",ph:rd()*6,s:1})}}
function drawAxe(c,P,ox,oy){const cu=S.cur;if(!cu)return;const f=cu.dir,hx=R(P.x-ox)+f*3,hy=R(P.y-oy)-7;const u=cu.u;
 let ang;if(u<.62){const k=u/.62;ang=lerpA(-8,-125,k*k*(3-2*k))}else if(u<.86){const k=(u-.62)/.24;ang=lerpA(-125,35,k*k)}else{const k=(u-.86)/.14;ang=lerpA(35,18,k)}
 c.save();c.translate(hx,hy);c.scale(f,1);c.rotate(ang*Math.PI/180);
 px(c,-1,-1,10,2,"#7a4a22");px(c,-1,-1,10,1,"#a8703a");
 px(c,6,-4,4,7,"#aeb8c6");px(c,6,-4,4,2,"#e8eef7");px(c,10,-3,1,5,"#ffffff");px(c,6,2,4,1,"#6c7686");
 c.restore();
 if(u>.84&&u<.93){c.save();c.globalAlpha=.6;c.strokeStyle="#fff";c.lineWidth=1;c.beginPath();c.arc(hx,hy,12,(-40*f)*Math.PI/180,(40*f)*Math.PI/180,f<0);c.stroke();c.restore()}
 /* retakan di batang */
 const o=cu.o,n=cu.notch;if(n>0){const bx=R(o.x-ox)-cu.dir*3,by=R(o.y-oy)-12;px(c,bx-cu.dir*0,by-1,1,3,"#2a160a");for(let k=1;k<n;k++){px(c,bx-cu.dir*k,by-1+(k&1),1,3,"#4a2a12");}px(c,bx,by+1,Math.min(5,n+1)*(cu.dir<0?1:1),1,"#e0b073")}}
const lerpA=(a,b,t)=>a+(b-a)*t;
function parts(c,ox,oy,dt){
 for(let i=S.parts.length-1;i>=0;i--){const p=S.parts[i];p.l+=dt;if(p.l>=p.L){S.parts.splice(i,1);continue}
  if(p.k==="leaf"){p.vx+=Math.sin(p.l*6+p.ph)*20*dt;p.vy=Math.min(p.vy+p.g*dt,22)}else p.vy+=p.g*dt;
  p.x+=p.vx*dt;p.y+=p.vy*dt;const a=cl(1-(p.l/p.L),0,1);
  if(p.k==="dust"){c.globalAlpha=a*.55;c.fillStyle=p.c+"1)";const s=p.s*(1+p.l*2);c.fillRect(R(p.x-ox-s/2),R(p.y-oy-s/2),R(s),R(s))}
  else{c.globalAlpha=Math.min(1,a*1.6);c.fillStyle=p.c;c.fillRect(R(p.x-ox),R(p.y-oy),p.s,p.s)}}
 c.globalAlpha=1;
 for(let i=S.logs.length-1;i>=0;i--){const g=S.logs[i];g.t+=dt;if(g.t>g.L){S.logs.splice(i,1);continue}
  g.vy+=g.g*dt;g.z+=g.vy*dt*-1;if(g.z<0){g.z=0;if(g.vy>0&&g.bounce<2){g.vy=-g.vy*.35;g.vx*=.5;g.bounce++}else if(g.bounce>=2){g.vy=0;g.vx=0}}
  g.x+=g.vx*dt;const a=cl((g.L-g.t)/.5,0,1);c.globalAlpha=a;
  const x=R(g.x-ox),y=R(g.y-oy-g.z);px(c,x-3,y-2,7,3,"#7a4a22");px(c,x-3,y-2,7,1,"#a8703a");px(c,x+3,y-2,1,3,"#e0b073");c.globalAlpha=1}
 c.font="bold 7px monospace";c.textAlign="center";
 for(let i=S.txt.length-1;i>=0;i--){const m=S.txt[i];m.t+=dt;if(m.t>1.1){S.txt.splice(i,1);continue}const a=cl(1.1-m.t,0,1),yy=R(m.y-oy-m.t*14),xx=R(m.x-ox);c.globalAlpha=Math.min(1,a*2);c.fillStyle="#000";c.fillText(m.text,xx+1,yy+1);c.fillStyle=m.col;c.fillText(m.text,xx,yy)}c.globalAlpha=1}
/* ---------- loop ---------- */
let last=performance.now();
const ov0=NV.overlay;NV.overlay=function(){const E=EV();try{const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
 if(E&&E.running&&E.ctx&&!NV.inside){track(dt);for(const F of S.list.slice())updFell(F,dt);
  const c=E.ctx,P=E.ST,ox=R(P.cx),oy=R(P.cy);c.save();c.setTransform(1,0,0,1,0,0);
  for(const F of S.list)if(F.phase==="fall"||F.phase==="lie"||F.phase==="grow")drawFall(c,F,ox,oy);
  drawAxe(c,P,ox,oy);parts(c,ox,oy,dt);c.restore()}}catch(e){console.error("[TownChop]",e)}
 return ov0.apply(this,arguments)};
window.__townChop={state:S,cfg:CFG,felled:()=>S.list.length,regrowAll(){for(const F of S.list)F.n.cd=0}};
})();
});
