/* ===== combat.js — Tag team, raid, combat/skill Town =====
   Dipecah dari HollowCrypt_TownHub_Phase53_DeepForest.html. Nomor blok = urutan eksekusi asli. */

/* >>> blok #5 [blok-5] */
HC.add(5,"blok-5",function(){
/* ===== TAG TEAM COMBAT MODULE =====
   Switch attack, Chain Attack (pilih karakter), Ultimate, indikator UI.
   Dipanggil dari hook kecil di Party.switchTo, Chain (St), damageEnemy, Game.update. */
(()=>{
const TT=window.__tag={};
const SW_CD=2.5,CHAIN_SEL=3,CHAIN_FLOUR=.55,CHAIN_CD=10;
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d),ang=(x1,y1,x2,y2)=>Math.atan2(y2-y1,x2-x1);
const live=g=>g.enemies.filter(e=>e.targetable);
const nearest=(g,x,y,r)=>{let b=null,d=r;for(const e of live(g)){const k=dist(x,y,e.x,e.y);if(k<d){d=k;b=e}}return b};
const buff=(h,s)=>{h.st.atk=Math.max(h.st.atk||0,s)};
const q=[];TT.reset=()=>{q.length=0};
const later=(t,f)=>q.push({t,f});
const NM={assassin:"Assassin",healer:"Healer",mage:"Mage"};

/* ---------- SWITCH ATTACK (karakter masuk) ---------- */
TT.onSwitch=(g,h,prev,silent)=>{
  if(silent||g.state!=="playing"||(h.swCd||0)>0)return;
  h.swCd=SW_CD;h.flash=.9;h.castT=.3;h.invuln=Math.max(h.invuln,.35);
  g.camera.shake(1.5,.12);g.hitStop=Math.max(g.hitStop,.03);
  if((h.id==="assassin"||h.id==="seele")){ /* Shadow Step: menerjang menembus musuh */
    const t=nearest(g,h.x,h.y,95),a=t?ang(h.x,h.y,t.x,t.y):h.aim;
    h.aim=a;if(Math.cos(a)!==0)h.faceRight=Math.cos(a)>0;
    window.__sinFx&&window.__sinFx.cast(g.fx,h.x,h.y-4,20);window.__sinFx&&window.__sinFx.dash(g.fx,h.x,h.y-6,a,58);
    h.dashKind="entry";h.dashDir=a;h.dashV=300;h.dashT=.15;h.atkState=null;
    for(const e of live(g)){
      const dx=e.x-h.x,dy=e.y-h.y,al=dx*Math.cos(a)+dy*Math.sin(a),pp=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a));
      if(al>-4&&al<58&&pp<e.r+9){g.damageEnemy(e,h,1.7,130,a);}
    }
    
    g.fx.damageNumber(h.x,h.y-26,"SHADOW STEP!","#ff6b5e",true);
  }else if(h.id==="mage"){ /* Arcane Nova: ledakan di sekitar */
    
    for(const e of live(g))if(dist(h.x,h.y,e.x,e.y)<34+e.r)g.damageEnemy(e,h,1.4,170,ang(h.x,h.y,e.x,e.y));
    g.fx.damageNumber(h.x,h.y-26,"NOVA!","#ff9a3c",true);
  }else{ /* Healer: Holy Pulse, memulihkan karakter yang keluar */
    window.__healFx&&window.__healFx.pulse(g.fx,h.x,h.y,30);
    for(const e of live(g))if(dist(h.x,h.y,e.x,e.y)<30+e.r)g.damageEnemy(e,h,.9,120,ang(h.x,h.y,e.x,e.y));
    if(prev&&!prev.dead)prev.receiveHeal(Math.max(1,Math.round(prev.maxHp*.12)),{silentChain:true});
    g.fx.damageNumber(h.x,h.y-26,"HOLY PULSE!","#7dffa8",true);
  }
};

/* ---------- CHAIN ATTACK ---------- */
TT.chainOpen=(g,ch)=>{
  if(g.state!=="playing")return false;
  if(ch.sel>0){ch.sel=0;ch.run=0;g.notify("Chain dibatalkan");return false}
  if(ch.run>0)return false;
  if(ch.gauge<100){g.notify(`Chain ${Math.floor(ch.gauge)}%`);return false}
  if(ch.cd>0){g.notify(`Chain cooldown ${Math.ceil(ch.cd)}s`);return false}
  if(!live(g).length){g.notify("Tidak ada musuh");return false}
  if(g.party.aliveCount()<2){g.notify("Butuh karakter lain");return false}
  ch.sel=CHAIN_SEL;ch.run=CHAIN_SEL;g.notify("CHAIN! Pilih 1/2/3/4");g.events.emit("chainStart");
  return true;
};
TT.chainTick=(g,ch,dt)=>{
  for(const h of g.heroes)h.swCd=Math.max(0,(h.swCd||0)-dt);
  if(ch.sel>0){
    ch.sel-=dt;ch.run=Math.max(ch.sel,.001);
    if(ch.sel<=0){ch.sel=0;ch.run=0;g.notify("Chain dibatalkan")}
  }else if(ch.run>0)ch.run=Math.max(0,ch.run-dt);
  for(let i=q.length-1;i>=0;i--){q[i].t-=dt;if(q[i].t<=0){const f=q[i].f;q.splice(i,1);f()}}
};
TT.chainPick=(g,idx)=>{
  const p=g.party,ch=g.chain,h=p.heroes[idx];
  if(!h||h.dead){g.notify("Karakter tidak tersedia");return false}
  if(idx===p.activeIndex){g.notify("Pilih karakter lain");return false}
  const prev=p.active;
  ch.sel=0;ch.run=CHAIN_FLOUR;ch.gauge=0;ch.cd=CHAIN_CD;
  p.switchTo(idx,{silent:true});
  if(prev){h.x=prev.x+(prev.faceRight?-6:6);h.y=prev.y}
  h.atkState=null;h.castT=.5;h.flash=1;h.invuln=Math.max(h.invuln,.8);
  g.events.emit("swap",{hero:h,silent:false});
  chainStrike(g,h,prev);
  return true;
};
TT.chainStrike=chainStrike;
function chainStrike(g,h,prev){
  g.chain.fl=.14;g.camera.shake(3,.25);g.hitStop=Math.max(g.hitStop,.08);
  
  const ens=live(g);
  if(h.id==="bronya"&&window.__bronyaKit){window.__bronyaKit.chain(g,h)}else if(h.id==="seele"&&window.__seeleKit){window.__seeleKit.chain(g,h)}else if((h.id==="assassin"||h.id==="seele")){ /* Shadow Chain: tebasan beruntun ke 5 musuh terdekat */
    ens.sort((a,b)=>dist(h.x,h.y,a.x,a.y)-dist(h.x,h.y,b.x,b.y));
    for(const e of ens.slice(0,5)){
      const a=ang(h.x,h.y,e.x,e.y);
      
      window.__sinFx&&window.__sinFx.impact(g.fx,e.x,e.y-6,a,22);g.damageEnemy(e,h,3,160,a,true);
    }
    g.fx.damageNumber(h.x,h.y-30,"SHADOW CHAIN!","#ff6b5e",true);
  }else if(h.id==="mage"){ /* Meteor Chain: pada kerumunan terpadat */
    let c=null,best=-1;
    for(const e of ens){const n=ens.filter(o=>dist(o.x,o.y,e.x,e.y)<46).length;if(n>best){best=n;c=e}}
    if(c){
      window.__mageFx&&window.__mageFx.meteorBoom(g.fx,c.x,c.y,46);
      for(const e of ens)g.damageEnemy(e,h,dist(c.x,c.y,e.x,e.y)<=46+e.r?3.4:1.4,150,ang(c.x,c.y,e.x,e.y),true);
    }
    g.fx.damageNumber(h.x,h.y-30,"METEOR CHAIN!","#ff9a3c",true);
  }else if(h.id==="gilgamesh"&&window.__gilMech&&window.__gilMech.chain){window.__gilMech.chain(g,h,ens)}else{ /* Holy Chain: ledakan cahaya + pulihkan + buff tim */
    window.__healFx&&window.__healFx.chain(g.fx,h.x,h.y,56);
    for(const e of ens)if(dist(h.x,h.y,e.x,e.y)<56+e.r)g.damageEnemy(e,h,2.2,150,ang(h.x,h.y,e.x,e.y),true);
    for(const a of g.heroes)if(!a.dead){a.receiveHeal(Math.round(a.maxHp*.25),{silentChain:true});buff(a,6);}
    g.fx.damageNumber(h.x,h.y-30,"HOLY CHAIN!","#7dffa8",true);
  }
}

/* ---------- ULTIMATE (tombol L) ---------- */
TT.ultimate=(g,h)=>{
  if(!h||h.dead||g.state!=="playing"||g.chain.run>0)return false;
  if(h.ult<100){g.notify(`ULT ${Math.floor(h.ult)}%`);return false}
  if(h.id!=="healer"&&!live(g).length){g.notify("Tidak ada musuh");return false}
  h.ult=0;h.atkState=null;h.castT=.6;h.flash=1;h.invuln=Math.max(h.invuln,1.6);
  g.events.emit("skill",{hero:h,id:h.id});
  g.chain.fl=.14;g.camera.shake(4,.4);g.hitStop=Math.max(g.hitStop,.1);
  if(h.id==="gilgamesh"){g.fx.ring(h.x,h.y,h.data.color,30,.6);g.fx.burst(h.x,h.y-8,h.data.color,16);}
  if(h.id==="seele"&&window.__seeleKit){window.__seeleKit.ult(g,h)}else if(h.id==="bronya"&&window.__bronyaKit){window.__bronyaKit.ult(g,h)}else if(h.id==="bronya"){g.fx.damageNumber(h.x,h.y-30,"THE BELOBOG MARCH!","#4fe8c4",true);h.skillCommand();for(const a of g.heroes)if(!a.dead)a.receiveHeal(Math.round(a.maxHp*.3))}else if((h.id==="assassin"||h.id==="seele")){ /* Shadow Execution */
    const t=live(g).sort((a,b)=>dist(h.x,h.y,a.x,a.y)-dist(h.x,h.y,b.x,b.y)).slice(0,6);
    g.fx.damageNumber(h.x,h.y-30,"SHADOW EXECUTION!","#ff6b5e",true);window.__sinFx&&window.__sinFx.cast(g.fx,h.x,h.y-4,44);
    t.forEach((e,i)=>later(i*.13,()=>{
      if(!e.targetable)return;const a=ang(h.x,h.y,e.x,e.y);
      h.x=e.x-Math.cos(a)*8;h.y=e.y-Math.sin(a)*8;h.faceRight=Math.cos(a)>=0;h.flash=.7;
      
      window.__sinFx&&window.__sinFx.dash(g.fx,e.x-Math.cos(a)*34,e.y-6-Math.sin(a)*34,a,68);window.__sinFx&&window.__sinFx.impact(g.fx,e.x,e.y-6,a,26);g.damageEnemy(e,h,2.6,120,a,true);g.camera.shake(2,.1);
    }));
    later(t.length*.13+.12,()=>{
      window.__sinFx&&window.__sinFx.finale(g.fx,h.x,h.y-6,64);for(const e of t)if(e.targetable)window.__sinFx&&window.__sinFx.impact(g.fx,e.x,e.y-6,0,24);g.camera.shake(4,.3);
      for(const e of t)if(e.targetable)g.damageEnemy(e,h,3.5,200,ang(h.x,h.y,e.x,e.y),true);
    });
  }else if(h.id==="mage"){ /* Meteor Storm */
    g.fx.damageNumber(h.x,h.y-30,"METEOR STORM!","#ff9a3c",true);window.__mageFx&&window.__mageFx.ultCast(g.fx,h.x,h.y-2);
    for(let i=0;i<6;i++)later(i*.22,()=>{
      const c=live(g),e=c.length?c[Math.floor(Math.random()*c.length)]:null;
      const x=e?e.x:h.x+(Math.random()-.5)*80,y=e?e.y:h.y+(Math.random()-.5)*60;
      window.__mageFx&&window.__mageFx.meteor(g.fx,x,y,.38);
      later(.38,()=>{
        window.__mageFx&&window.__mageFx.meteorBoom(g.fx,x,y,30);g.camera.shake(2,.12);g.hitStop=Math.max(g.hitStop,.03);
        for(const o of live(g))if(dist(x,y,o.x,o.y)<30+o.r)g.damageEnemy(o,h,2.8,150,ang(x,y,o.x,o.y),true);
      });
    });
    later(6*.22+.55,()=>{window.__mageFx&&window.__mageFx.ultEnd(g.fx,h.x,h.y-2)});
  }else{ /* Divine Sanctuary */
    g.fx.damageNumber(h.x,h.y-30,"DIVINE SANCTUARY!","#7dffa8",true);window.__healFx&&window.__healFx.ult(g.fx,h.x,h.y,84);
    for(const a of g.heroes)if(!a.dead){
      a.receiveHeal(Math.round(a.maxHp*.5),{silentChain:true});a.invuln=Math.max(a.invuln,2.5);buff(a,10);
      window.__healFx&&window.__healFx.bless(g.fx,a.x,a.y,10);
    }
    g.fx.ring(h.x,h.y,"#fff2a8",64,.6);
    for(const e of live(g))if(dist(h.x,h.y,e.x,e.y)<64+e.r)g.damageEnemy(e,h,2,180,ang(h.x,h.y,e.x,e.y),true);
    later(.45,()=>{
      g.fx.ring(h.x,h.y,"#7dffa8",84,.6);window.__healFx&&window.__healFx.wave(g.fx,h.x,h.y,84);
      for(const e of live(g))if(dist(h.x,h.y,e.x,e.y)<84+e.r)g.damageEnemy(e,h,1.4,160,ang(h.x,h.y,e.x,e.y),true);
    });
  }
  return true;
};

/* ---------- UI ---------- */
window.__initTag=g=>{
  const hud=document.getElementById("hud");if(!hud)return;
  const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  const ban=el("div","tag-chain");hud.appendChild(ban);
  const ind=el("div","tag-ind");hud.appendChild(ind);
  let key="",indT=0;
  const face=(id)=>{
    const c=el("canvas","tface");c.width=c.height=16;
    const s=g.assets.get(id==="gilgamesh"?"gil_sprite":window.__skinKey?.(id)||"characters"),x=c.getContext("2d");
    x.imageSmoothingEnabled=false;
    if(s)x.drawImage(s,(id==="gilgamesh"?0:({assassin:1,mage:3,healer:2,support:0})[id])*16,0,16,16,0,0,16,16);
    return c;
  };
  g.events.on("swap",({hero,silent})=>{
    if(silent)return;
    ind.textContent="▶ "+hero.name.toUpperCase();ind.style.setProperty("--c",hero.data.color);
    ind.classList.remove("show");void ind.offsetWidth;ind.classList.add("show");
    const i=g.heroes.indexOf(hero),card=document.querySelectorAll("#party .pcard")[i];
    if(card){card.classList.remove("swapin");void card.offsetWidth;card.classList.add("swapin")}
  });
  const ultBtn=document.getElementById("a-ult");
  if(ultBtn)ultBtn.addEventListener("pointerdown",e=>{e.preventDefault();TT.ultimate(g,g.player)});
  const loop=()=>{
    const ch=g.chain,playing=g.state==="playing";
    const mode=!playing?"":ch.sel>0?"sel":ch.ready?"ready":"";
    if(mode!==key){
      key=mode;ban.className="tag-chain"+(mode?" on "+mode:"");ban.replaceChildren();
      if(mode==="ready")ban.append(el("b",null,"⚡ CHAIN ATTACK SIAP"),el("span",null,"tekan F / tombol Chain"));
      if(mode==="sel"){
        ban.append(el("b",null,"CHAIN — PILIH KARAKTER"));
        const row=el("div","tchips");
        g.heroes.forEach((h,i)=>{
          const c=el("div","tchip"+(h.dead?" dead":i===g.party.activeIndex?" cur":""));
          c.style.setProperty("--c",h.data.color);
          c.append(face(h.id),el("span",null,`${i+1} ${h.name}`));
          c.addEventListener("pointerdown",e=>{e.preventDefault();g.party.switchTo(i)});
          row.appendChild(c);
        });
        const bar=el("div","tbar");bar.appendChild(el("i"));
        ban.append(row,bar);
      }
    }
    if(mode==="sel"){const f=ban.querySelector(".tbar i");if(f)f.style.width=Math.max(0,ch.sel/CHAIN_SEL*100)+"%"}
    if(ultBtn){
      const p=g.player,r=p?Math.min(1,p.ult/100):0;
      ultBtn.style.setProperty("--cd",1-r);ultBtn.classList.toggle("off",r<1);
      ultBtn.style.setProperty("--c",p?p.data.color:"#f2c14e");
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
};
})();
});

/* >>> blok #52 [town-raid-module] */
HC.add(52,"town-raid-module",function(){
/* ===== TOWN HUB UPDATE 1.2 — PHASE 14C/14D: BANDIT RAID + HADIAH & KONSEKUENSI =====
   Event penyerangan bandit di Town Hub memakai sistem Phase 14A (tipe bandit) + 14B (monster pendamping) apa adanya.
   ALUR   : PERSIAPAN (CFG.prep=15 dtk: countdown + status Warga/Penjaga/Hero, lonceng, panah arah gerbang, warga berlindung, penjaga ke pos; BANDIT BELUM ADA/MENYERANG) →
            GELOMBANG 1..N (3–5 gelombang; jeda 5 dtk atau saat gelombang hampir habis; maks 14 musuh hidup bersamaan) →
            HASIL: "SERANGAN DIPUKUL MUNDUR" (semua gelombang habis) atau "BALAI KOTA JATUH" (HP Balai Kota 0 → bandit mundur).
   VARIASI: 3 tingkat ancaman — Pengintai (3 gelombang, ±10 musuh) · Penyerbu (4 gelombang, ±22) · Pasukan Perang (5 gelombang, ±40 termasuk monster).
            Tiap gelombang disusun acak berbobot dari 5 formasi: Skirmish, Pemanah, Pengepungan (Brute), Monster liar, Elit (Captain);
            gerbang masuk (barat/timur/utara/selatan) 1–2 per gelombang; monster pendamping kadang dimatikan; gelombang terakhir selalu paling berat.
   PERTAHANAN: pemain Spasi = serang (tahan) · J = skill · K = dodge · R = senjata · L = ultimate · F = chain · Q/E/Tab/1-3 = ganti hero (kontrol & mekanik = dungeon, Phase 17); tombol sentuh ATK/GULING muncul saat raid.
            Penjaga kota ikut bertarung (HP 140) dan kembali ke pos setelah raid. Warga berlindung lalu keluar lagi. Masuk bangunan = raid ditahan sementara.
   JALUR   : peta ruang bebas 8 px + medan jarak (Dijkstra) ke target terdekat; bandit/monster memakai jalur itu hanya bila terhalang bangunan/sungai (steer hook di 14A).
   PEMICU : otomatis 150–210 dtk setelah Town Hub dibuka (lalu 240–320 dtk antar raid; hanya saat pemain di luar bangunan & tidak sedang dialog/layanan),
            F4 (tingkat berikut), atau URL  #raid  /  #raid1 #raid2 #raid3 , atau __townRaid.start({tier,seed}). Matikan otomatis: __townRaid.config.auto=false.
   PHASE 14D — HADIAH & KONSEKUENSI (Gold): MENANG = Gold (dasar per tingkat + bonus kill, Balai Kota utuh, tanpa jatuh, penjaga selamat, cepat; dikurangi biaya perbaikan
            Balai Kota). KALAH (Balai Kota jatuh) = bandit menjarah sebagian Gold di dompet (persen dari saldo, ada minimum & batas atas, lebih ringan bila banyak gelombang
            sudah dipukul mundur, tidak pernah membuat saldo minus). Kabur dari Town Hub saat raid berlangsung = dihitung kalah (penalti 50%). Raid beruntun cepat = hadiah dipotong.
            Hanya memakai dompet lama window.__wallet (get/set); tanpa key localStorage baru. Tes otomatis (selfTest) tidak membayar. Konfigurasi: __townRaid.econ.
   PHASE 15: hero & build (kartu/pet/senjata/stat) dipakai di raid lewat modul #town-raid-build (read-only, hook kecil di sini).
   PHASE 16: FASE PERSIAPAN — mode internal tetap "warning" (kompatibel dengan #town-raid-build); state.phase = "prep" → "battle". Spawn dikunci selama persiapan;
            waktu persiapan tidak dihitung ke stats.t (diganti konstanta lama CFG.prepClock=9 agar bonus Cepat & hadiah identik dengan Phase 15).
   PHASE 24 — PENGEPUNGAN APEP (menggantikan 3–5 gelombang): setiap raid = 10 RONDE di 3 tingkat (Brutal · Neraka · Kiamat). Musuh makin ganas per ronde, gerbang
            dungeon memuntahkan monster (ronde 3, 5–9), ronde 10 = bos Apep. KALAH bila Balai Kota jatuh ATAU party tumbang melebihi nyawa (CFG.lives). Modul: #town-raid-siege.
   TIDAK ADA: perubahan gameplay dungeon/kartu/pet/senjata, atau perubahan layout/aset kota.
   Hook kecil: 14A moveToward (steer), NPC modul (getter .all), wrapper __townNpc.update/visible/draw dan __townNav.overlay/reset (tanpa mengubah modul kota).
   API: window.__townRaid = { start(o), stop(), state, config, PLANS, plan(tier,seed), validate(), selfTest(o), version } */
(()=>{
"use strict";
const B=window.__bandits,TN=window.__town,NP=window.__townNpc,A=window.__townAssets;
if(!B||!B.companions||!TN||!NP||!A||window.__townRaid){console.warn("[TownRaid] modul prasyarat tidak lengkap; raid dilewati");return}
const ENV=()=>window.__townEnv,NAV=()=>window.__townNav,CP=B.companions,I=B._int;
const TS=16,G=8,R=Math.round,F=Math.floor,TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),ang=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
const mul=a=>()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const CFG={auto:true,firstDelay:[150,210],cooldown:[240,320],prep:15,prepClock:9,waveGap:6,waveMax:65,maxAlive:18,spawnStep:.4,
 playerHp:260,playerDef:2,atk:[24,30],atkCd:.32,atkRange:26,rollCd:.28,respawn:3,guardHp:180,guardAtk:14,hallHp:1800,hallDef:0,
 lives:{1:5,2:4,3:3},restHeal:.35,hallRepair:.08};
const COST={raider:2,archer:2,shaman:3,brute:4,captain:7};
/* ================= EKONOMI RAID (Phase 14D) — Gold lewat dompet lama window.__wallet ================= */
const ECON={
 /* acuan harga: 1 kartu 50-100 · pet 350-650 · senjata 2500-6000 → hadiah ~ 1-3 pull (T1) s/d ~ 1 pet (T3); penalti ≤ ~1/6 saldo */
 base:{1:320,2:650,3:1250},perKill:{1:2,2:3,3:4},killCap:{1:180,2:360,3:700},
 hallBonus:{1:90,2:180,3:360},        /* x (HP Balai Kota tersisa / maks) */
 noDownBonus:{1:60,2:120,3:240},      /* pemain tidak pernah jatuh */
 guardBonus:{1:20,2:45,3:90},         /* x (penjaga selamat / total) */
 speedBonus:{1:40,2:80,3:160},speedPar:{1:420,2:480,3:540}, /* selesai <= par detik: penuh, hingga 2x par: menurun */
 repairRate:{1:.10,2:.12,3:.15},     /* biaya perbaikan = persen x (kerusakan Balai Kota / maks) x hadiah kotor, dipotong dari hadiah */
 minWin:{1:200,2:420,3:850},          /* hadiah bersih minimum (menang selalu untung) */
 lossPct:{1:.08,2:.12,3:.16},lossMin:{1:30,2:70,3:140},lossCap:{1:150,2:400,3:900},
 lossRelief:.4,                      /* penalti turun hingga 40% bila semua ronde sebelumnya sudah dipukul mundur */
 abandonMul:.5,                      /* kabur dari kota saat raid berlangsung */
 spamWindow:120,spamMul:.35          /* raid kedua berselang < 120 dtk dari yang sebelumnya: hadiah x0.35 */
};
const lastPay={t:-1e9,since:1e9,info:null};
const walletOk=()=>{const w=window.__wallet;return !!(w&&typeof w.get==="function"&&typeof w.set==="function")};
/* hitung hadiah menang (murni, tanpa efek samping) */
function calcWin(st,extra){const t=st.tier,E=ECON,x=extra||{};
 const hallFrac=cl(x.hallFrac==null?1:x.hallFrac,0,1),gT=x.guardTotal||0,gAlive=x.guardAlive==null?gT:x.guardAlive;
 const kills=Math.min(E.killCap[t],st.kills*E.perKill[t]);
 const sp=cl(1-(st.t-E.speedPar[t])/E.speedPar[t],0,1),speed=R(E.speedBonus[t]*sp);
 const parts={base:E.base[t],kills,hall:R(E.hallBonus[t]*hallFrac),noDown:st.downs===0?E.noDownBonus[t]:0,guards:gT?R(E.guardBonus[t]*gAlive/gT):0,speed};
 const gross=parts.base+parts.kills+parts.hall+parts.noDown+parts.guards+parts.speed;
 const repair=R(gross*E.repairRate[t]*(1-hallFrac)*3);
 let net=Math.max(E.minWin[t],gross-repair);const spam=(x.sinceLast!=null&&x.sinceLast<E.spamWindow);if(spam)net=Math.max(10,R(net*E.spamMul));
 return{gross,repair,net:R(net),parts,spam}}
/* hitung penalti kalah (murni) */
function calcLoss(st,wallet,extra){const t=st.tier,E=ECON,x=extra||{};
 const prog=cl((x.wavesCleared||0)/Math.max(1,st.waves),0,1);
 let pct=E.lossPct[t]*(1-E.lossRelief*prog);let loss=R(wallet*pct);loss=cl(loss,E.lossMin[t],E.lossCap[t]);
 if(x.abandon)loss=R(loss*E.abandonMul);loss=Math.min(loss,Math.max(0,wallet));return{loss,pct:R(pct*1000)/10,prog}}
/* terapkan ke dompet; kembalikan ringkasan untuk ditampilkan */
function settle(win,abandon){const st=S.stats;if(!st||S.noPay)return null;
 if(!walletOk())return{skipped:true,reason:"Dompet Gold tidak tersedia — tidak ada hadiah/penalti."};
 const W=window.__wallet;let before=0;try{before=Math.max(0,Math.floor(+W.get()||0))}catch(e){return{skipped:true,reason:"Dompet tidak terbaca."}}
 const since=(performance.now()-lastPay.t)/1000;lastPay.since=since;let res;
 try{
  if(win){const hallFrac=S.hall?cl(S.hall.hp/S.hall.maxHp,0,1):0,gT=S.guardsTotal||0,gAlive=gT-st.guardsDown;
   const c=calcWin(st,{hallFrac,guardTotal:gT,guardAlive:Math.max(0,gAlive),sinceLast:lastPay.since});
   const gm=window.__raidBuild?window.__raidBuild.goldMul():1;if(gm>1)c.net=R(c.net*gm);
   W.set(before+c.net);res={win:true,delta:c.net,before,after:before+c.net,detail:c}}
  else{const wc=Math.max(0,S.wave-1),c=calcLoss(st,before,{wavesCleared:wc,abandon});
   W.set(before-c.loss);res={win:false,abandon:!!abandon,delta:-c.loss,before,after:before-c.loss,detail:c}}
 }catch(e){console.error("[TownRaid] ekonomi",e);return{skipped:true,reason:"Gagal memperbarui dompet."}}
 lastPay.info=res;lastPay.t=performance.now();return res}
const FORM={
 skirmish:{name:"Skirmish",w:{raider:5,archer:3,shaman:1}},
 marksmen:{name:"Pemanah",w:{archer:6,shaman:2,raider:2}},
 siege:{name:"Pengepungan",w:{brute:5,raider:3,archer:2}},
 monsters:{name:"Monster liar",w:{raider:2,archer:1},mon:true},
 elite:{name:"Elit",w:{raider:3,archer:2,brute:2,shaman:1},captain:true}};
const TIERS=[
 {id:1,name:"Brutal",waves:10,comp:.45,budget:1,scale:{hp:1.1,atk:1.1,spd:.06,aspd:.06},bossHp:5200},
 {id:2,name:"Neraka",waves:10,comp:.65,budget:1.2,scale:{hp:1.45,atk:1.35,spd:.12,aspd:.14},bossHp:8000},
 {id:3,name:"Kiamat",waves:10,comp:.85,budget:1.4,scale:{hp:1.85,atk:1.65,spd:.18,aspd:.22},bossHp:11500}];
const PLANS=TIERS;
const MONS=["hound","warden","caster","fiend"];
/* susunan 10 ronde: f = formasi (array = acak), b = anggaran bandit, g = jumlah arah masuk, p = gerbang dungeon, m = monster liar */
const ROUNDS=[
 {f:"skirmish",b:7,g:1,p:0,m:0},
 {f:"marksmen",b:9,g:2,p:0,m:0},
 {f:"skirmish",b:7,g:1,p:1,m:0,t:"Gerbang Pertama"},
 {f:["siege","marksmen"],b:13,g:2,p:0,m:1},
 {f:"elite",b:15,g:2,p:1,m:0,t:"Kapten Bandit"},
 {f:"monsters",b:7,g:1,p:2,m:2,t:"Retakan Dungeon"},
 {f:["siege","skirmish","marksmen"],b:17,g:2,p:1,m:1},
 {f:"elite",b:19,g:2,p:2,m:1,t:"Pasukan Elit"},
 {f:["elite","siege"],b:22,g:3,p:3,m:2,t:"Pengepungan Besar"},
 {boss:true,t:"APEP, SERPENT OF CHAOS"}];
/* ================= RENCANA RAID (deterministik per seed) ================= */
function plan(tier,seed){
 const T=TIERS[cl(tier,1,3)-1],rnd=mul(seed|0||1),waves=[];
 for(let i=0;i<ROUNDS.length;i++){
  const D=ROUNDS[i],isLast=i===ROUNDS.length-1;
  if(D.boss){waves.push({i:i+1,formation:"boss",label:D.t,units:[],mons:[],gates:[2],portals:0,boss:true,last:true});continue}
  const f=Array.isArray(D.f)?D.f[F(rnd()*D.f.length)]:D.f,fm=FORM[f];
  let bud=Math.max(5,R(D.b*T.budget*(.9+rnd()*.2))),units=[],mons=[];
  if(fm.captain){const nc=i>=8&&T.id>=2?2:1;for(let c=0;c<nc;c++){units.push({type:"captain",companion:T.id>=2});bud-=COST.captain}}
  const ws=Object.entries(fm.w),tw=ws.reduce((a,b)=>a+b[1],0);
  let guard=0;while((bud>=2||units.length<3)&&guard++<60){let r=rnd()*tw,pick=ws[0][0];for(const[k,v]of ws){r-=v;if(r<=0){pick=k;break}}
   if(COST[pick]>bud&&pick!=="raider"&&pick!=="archer"){pick=rnd()<.5?"raider":"archer"}
   units.push({type:pick,companion:rnd()<T.comp});bud-=COST[pick]}
  for(let k=0;k<D.m+(D.m?T.id-1:0);k++)mons.push(MONS[F(rnd()*3)]);
  if(i===8&&T.id>=2)mons.push("fiend");
  const first=F(rnd()*4),gates=[first];for(let k=1;k<D.g;k++)gates.push((first+k)%4);
  waves.push({i:i+1,formation:f,label:D.t||fm.name,units,mons,gates,portals:D.p?D.p+(T.id===3&&i>=5?1:0):0,boss:false,last:isLast})}
 return{tier:T.id,name:T.name,seed,scale:T.scale,bossHp:T.bossHp,waves,total:waves.reduce((a,w)=>a+(w.boss?1:0)+w.units.length+w.mons.length+w.units.filter(u=>u.companion&&u.type!=="brute").length,0)}}
const compLabel=w=>{if(w.boss)return"Hancurkan sang ular — hindari lingkaran merah";const c={};for(const u of w.units){const n=B.TYPES[u.type].name;c[n]=(c[n]||0)+1}for(const m of w.mons){const n=CP.MONS[m].name;c[n]=(c[n]||0)+1}return Object.entries(c).map(([k,v])=>k+" ×"+v).join(" · ")+(w.portals?" · Gerbang dungeon ×"+w.portals:"")};
const GATE_NAME=["Barat","Timur","Utara","Selatan"];
/* ================= PETA RUANG BEBAS + MEDAN JARAK ================= */
let GW=0,GH=0,OK=null,FLD=null,GATES=null;
function buildGrid(){const e=ENV(),b=TN.layout.bounds;GW=Math.ceil(b.w*TS/G);GH=Math.ceil(b.h*TS/G);OK=new Uint8Array(GW*GH);
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++)OK[j*GW+i]=e.freeAt(i*G+G/2,j*G+G/2+1)?1:0;
 FLD={d:new Float32Array(GW*GH),hk:new Float32Array(GW*GH*5),hv:new Int32Array(GW*GH*5),t:0,src:0};
 /* gerbang: sel terjangkau dari alun-alun dengan x/y ekstrem di dekat jalan utama */
 const sx=F(e.ST.x/G),sy=F(e.ST.y/G),seen=new Uint8Array(GW*GH),q=[sy*GW+sx];seen[q[0]]=1;
 for(let h=0;h<q.length;h++){const k=q[h],x=k%GW,y=F(k/GW);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<1||ny<1||nx>=GW-1||ny>=GH-1)continue;const n=ny*GW+nx;if(seen[n]||!OK[n])continue;seen[n]=1;q.push(n)}}
 const cx=sx*G,cy=sy*G;let W=null,E=null,N=null,S=null;
 for(const k of q){const x=(k%GW)*G+G/2,y=F(k/GW)*G+G/2;
  if(Math.abs(y-cy+82)<90&&(!W||x<W.x))W={x,y};if(Math.abs(y-cy+82)<90&&(!E||x>E.x))E={x,y};
  if(Math.abs(x-cx)<110&&(!N||y<N.y))N={x,y};if(Math.abs(x-cx)<110&&(!S||y>S.y))S={x,y}}
 const fb=[{x:cx-400,y:cy},{x:cx+400,y:cy},{x:cx,y:cy-300},{x:cx,y:cy+300}];
 GATES=[W||fb[0],E||fb[1],N||fb[2],S||fb[3]];GATES.reach=q.length;REACH=q}
/* titik terjangkau & lapang di sekitar Balai Kota (atau o.near) — untuk gerbang dungeon, Apep, dan relokasi musuh macet */
let REACH=null;
function spot(o){if(!REACH||!S.w)return null;const c=o.near||S.hall,rand=S.w.rand,clr=o.clear||10,pt=S.pt;
 const free=(x,y)=>{if(!okAt(x,y))return false;for(let k=0;k<8;k++){const a=k*TAU/8;if(!okAt(x+Math.cos(a)*clr,y+Math.sin(a)*clr*.6))return false}return true};
 const L=[];for(const k of REACH){const x=(k%GW)*G+G/2,y=F(k/GW)*G+G/2,d=Math.hypot(x-c.x,y-c.y);if(d<o.min||d>o.max)continue;if(o.south&&y<c.y+40)continue;L.push(x,y)}
 for(let n=0;n<160&&L.length;n++){const i=F(rand()*(L.length/2))*2,x=L[i],y=L[i+1];if(pt&&!o.near&&Math.hypot(x-pt.x,y-pt.y)<46)continue;if(o.avoid&&o.avoid.some(q=>Math.hypot(x-q.x,y-q.y)<o.gap))continue;if(free(x,y))return{x,y}}
 return L.length&&!o.south?{x:L[0],y:L[1]}:null}
const SG=()=>window.__raidSiege;
const okAt=(x,y)=>{const i=F(x/G),j=F(y/G);return i>=0&&j>=0&&i<GW&&j<GH&&OK[j*GW+i]===1};
const NB=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];
function field(srcs){ /* Dijkstra multi-sumber: jarak jalur (dalam sel) ke target hidup terdekat */
 const d=FLD.d,INF=1e9;d.fill(INF);const hk=FLD.hk,hv=FLD.hv;let n=0;
 const push=(k,v)=>{let i=n++;while(i>0){const p=(i-1)>>1;if(hk[p]<=k)break;hk[i]=hk[p];hv[i]=hv[p];i=p}hk[i]=k;hv[i]=v};
 const pop=()=>{const rv=hv[0];const k=hk[--n],v=hv[n];let i=0;while(true){let c=i*2+1;if(c>=n)break;if(c+1<n&&hk[c+1]<hk[c])c++;if(hk[c]>=k)break;hk[i]=hk[c];hv[i]=hv[c];i=c}hk[i]=k;hv[i]=v;return rv};
 for(const s of srcs){let i=cl(F(s.x/G),0,GW-1),j=cl(F(s.y/G),0,GH-1);
  if(!OK[j*GW+i]){let f=false;for(let r=1;r<5&&!f;r++)for(let y=-r;y<=r&&!f;y++)for(let x=-r;x<=r;x++){const a=i+x,b=j+y;if(a>=0&&b>=0&&a<GW&&b<GH&&OK[b*GW+a]){i=a;j=b;f=true;break}}}
  const k=j*GW+i;if(d[k]>0){d[k]=0;push(0,k)}}
 while(n>0){const k=pop(),x=k%GW,y=(k/GW)|0,dk=d[k];
  for(let t=0;t<8;t++){const nb=NB[t],nx=x+nb[0],ny=y+nb[1];if(nx<0||ny<0||nx>=GW||ny>=GH)continue;const m=ny*GW+nx;if(!OK[m])continue;
   if(t>=4&&(!OK[y*GW+nx]||!OK[ny*GW+x]))continue;const nd=dk+nb[2];if(nd<d[m]){d[m]=nd;push(nd,m)}}}}
function localD(u){const d=FLD.d,x=F(u.x/G),y=F(u.y/G);let b=1e9;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const a=x+i,c=y+j;if(a<0||c<0||a>=GW||c>=GH)continue;const v=d[c*GW+a];if(v<b)b=v}return b}
function steerDir(u){ /* arah menuruni medan jarak dari posisi u (sudut) atau null */
 const d=FLD.d,x=F(u.x/G),y=F(u.y/G);if(x<=1||y<=1||x>=GW-2||y>=GH-2)return null;const k=y*GW+x;
 if(OK[k]&&d[k]<1e8){let best=d[k],bt=-1;
  for(let t=0;t<8;t++){const nb=NB[t],nx=x+nb[0],ny=y+nb[1],m=ny*GW+nx;if(!OK[m])continue;if(t>=4&&(!OK[y*GW+nx]||!OK[ny*GW+x]))continue;if(d[m]<best){best=d[m];bt=t}}
  if(bt<0)return null;const nb=NB[bt];return Math.atan2(nb[1],nb[0])}
 /* berdiri di sel "tertutup": menuju sel terbuka terbaik radius 2 */
 let best=1e9,bx=0,by=0;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const a=x+i,c=y+j,m=c*GW+a;if(a<0||c<0||a>=GW||c>=GH||!OK[m])continue;if(d[m]<best){best=d[m];bx=a;by=c}}
 if(best>=1e8)return null;return Math.atan2(by*G+G/2-u.y,bx*G+G/2-u.x)}
/* ================= STATE ================= */
const S={mode:"idle",t:0,w:null,plan:null,wave:0,queue:[],pt:null,hall:null,guards:[],npcs:[],stats:null,raids:0,autoT:0,cool:0,wait:0,waveT:0,spawnT:0,fldT:0,
 pdown:0,atkT:0,roll:0,slash:0,flash:0,msg:null,result:null,tierNext:1,gateHint:[],alarmT:0,lastHash:"",keys:{}};
const rnd0=mul((Date.now()&0xffffff)|1);
S.autoT=CFG.firstDelay[0]+rnd0()*(CFG.firstDelay[1]-CFG.firstDelay[0]);
const alive=()=>S.w?S.w.units.filter(u=>!u.dead&&u.hp>0):[];
/* ================= AUDIO (sirene sederhana) ================= */
let AC=null;
function beep(f,d,v,type){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();const o=AC.createOscillator(),g=AC.createGain();o.type=type||"square";o.frequency.value=f;g.gain.value=v||.04;o.connect(g);g.connect(AC.destination);const t=AC.currentTime;g.gain.setValueAtTime(v||.04,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d)}catch(e){}}
/* ================= HUD (DOM) ================= */
let hud=null;
function css(){if(document.getElementById("raid-css"))return;const s=document.createElement("style");s.id="raid-css";s.textContent=
"#raid-vig{position:fixed;inset:0;z-index:100000;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 50% 50%,rgba(255,0,0,0) 40%,rgba(200,10,20,.55) 100%);transition:opacity .2s}"+
"#raid-top{position:fixed;left:50%;top:max(8px,env(safe-area-inset-top));transform:translateX(-50%);z-index:100001;pointer-events:none;text-align:center;font:800 13px/1.25 ui-monospace,Menlo,Consolas,monospace;color:#ffe9b8;text-shadow:1px 1px 0 #000;max-width:94vw}"+
"#raid-top .t1{display:inline-block;padding:6px 14px;background:rgba(40,8,12,.88);border:2px solid #ff5a4a;letter-spacing:.08em;font-size:15px}"+
"#raid-top.warn .t1{animation:rdblink .5s steps(2) infinite;color:#fff}"+
"#raid-top .t2{margin-top:4px;padding:3px 10px;background:rgba(14,8,24,.82);display:inline-block;font-size:11px;font-weight:600}"+
"@keyframes rdblink{50%{background:rgba(180,20,20,.95)}}"+
"#raid-top.prep .t1{border-color:#ffd24a;background:rgba(36,24,6,.9)}#raid-top.prep.go .t1{animation:rdblink .5s steps(2) infinite;color:#fff;border-color:#ff5a4a}"+
"#raid-top .pb{display:none;margin:5px auto 0;width:min(70vw,260px);height:6px;background:#241505;border:1px solid #000}#raid-top.prep .pb{display:block}#raid-top .pb i{display:block;height:100%;width:0;background:#ffd24a}#raid-top.prep.go .pb i{background:#ff5a4a}"+
"#raid-bars{position:fixed;left:8px;bottom:max(8px,env(safe-area-inset-bottom));z-index:100001;pointer-events:none;font:700 11px/1.2 ui-monospace,Menlo,monospace;color:#ffe9b8;text-shadow:1px 1px 0 #000;width:min(46vw,210px)}"+
"#raid-bars .bb{margin-top:4px}#raid-bars .bar{height:7px;background:#240c10;border:1px solid #000}#raid-bars .bar i{display:block;height:100%}"+
"#raid-btns{position:fixed;right:10px;bottom:max(14px,env(safe-area-inset-bottom));z-index:100002;display:none;gap:10px;flex-direction:column;align-items:flex-end}"+
"#raid-btns button{width:74px;height:74px;border-radius:50%;border:3px solid #ffd24a;background:rgba(60,30,10,.85);color:#fff;font:800 14px ui-monospace,monospace;touch-action:none}"+
"#raid-btns button.r{width:56px;height:56px;border-color:#7ec8ff;font-size:11px}"+
"#raid-res{position:fixed;inset:0;z-index:100005;display:none;align-items:center;justify-content:center;background:rgba(8,4,16,.72)}"+
"#raid-res .bx{min-width:min(86vw,340px);padding:16px 18px;background:#1b1030;border:3px solid #ffd24a;color:#ffe9b8;font:600 13px/1.5 ui-monospace,Menlo,monospace;text-align:center}"+
"#raid-startbox{position:fixed;left:8px;top:calc(max(8px,env(safe-area-inset-top)) + 38px);z-index:100003;display:none;gap:6px;font:800 12px ui-monospace,Menlo,Consolas,monospace}"+
"#raid-startbox button{padding:7px 11px;background:#5a1a1a;color:#ffe9b8;border:2px solid #ff5a4a;font:800 12px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.04em;cursor:pointer;touch-action:none;min-height:34px}"+
"#raid-startbox button.t{background:#2a1b40;border-color:#ffd24a;padding:7px 9px}#raid-startbox button:active{filter:brightness(1.3)}"+
"#raid-res h2{margin:0 0 8px;font-size:18px;letter-spacing:.06em}#raid-res button{margin-top:12px;padding:10px 18px;background:#ffd24a;color:#241505;border:0;font:800 13px ui-monospace,monospace}";
 document.head.appendChild(s)}
function ensureHud(){if(hud&&hud.vig.isConnected)return hud;css();
 const mk=(id,tag)=>{let e=document.getElementById(id);if(!e){e=document.createElement(tag||"div");e.id=id;document.body.appendChild(e)}return e};
 hud={vig:mk("raid-vig"),top:mk("raid-top"),bars:mk("raid-bars"),btns:mk("raid-btns"),res:mk("raid-res")};
 hud.btns.innerHTML='<button id="raid-atk" type="button">ATK<br>(J)</button><button id="raid-roll" class="r" type="button">DODGE<br>(K)</button><button id="raid-sk" class="r" type="button">SKILL<br>(U)</button><button id="raid-wp" class="r" type="button">SENJATA<br>(R)</button>';
 const tap=(id,fn)=>{const b=document.getElementById(id);b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();fn()}};{const b=document.getElementById("raid-atk");b.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();S.touchAtk=true;attack()};b.onpointerup=b.onpointercancel=b.onpointerleave=()=>{S.touchAtk=false}}tap("raid-roll",()=>roll());tap("raid-sk",()=>{try{window.__raidBuild.skill(S,ENV())}catch(x){}});tap("raid-wp",()=>{try{window.__raidBuild.weapon(S,ENV())}catch(x){}});
 hud.res.innerHTML='<div class="bx"><h2></h2><div class="d"></div><button type="button">Lanjut</button></div>';hud.res.querySelector("button").onclick=()=>{hud.res.style.display="none"};
 hud.vig.style.opacity=0;return hud}
function showHud(on){if(!hud)return;const v=on?"":"none";hud.top.style.display=v;hud.bars.style.display=v;hud.btns.style.display=on&&S.mode==="active"?"flex":"none"}
/* ================= SETUP / TEARDOWN ================= */
function hallPos(){const b=TN.layout.buildings.find(x=>x.id==="hall");return b?{x:b.entrance.x,y:b.entrance.y+26}:{x:896,y:560}}
function start(o){o=o||{};if(S.mode!=="idle"&&S.mode!=="over")return false;const e=ENV();if(!e||!e.running)return false;
 const nv=NAV();if(nv&&nv.inside)return false;
 try{window.__townDialogue&&window.__townDialogue.active&&window.__townDialogue.close();window.__townServices&&window.__townServices.active&&window.__townServices.close()}catch(x){}
 if(!OK)buildGrid();
 const seed=(o.seed||((Date.now()^0x5bd1e995)&0x7fffffff))|0,tier=cl(o.tier||S.tierNext,1,3);S.tierNext=tier;
 const pl=plan(tier,seed),ST=e.ST,hp=hallPos();
 const w=B.createWorld({seed,bounds:{x0:10,y0:10,x1:TN.layout.bounds.w*TS-10,y1:TN.layout.bounds.h*TS-10},blocked:(x,y)=>!e.freeAt(x,y),
  onEvent:(n,u,d)=>{if(n==="death"&&S.stats)S.stats.kills++},onHit:(u,t,n)=>{try{window.__raidBuild&&window.__raidBuild.onHit(S,u,t,n)}catch(x){console.error("[TownRaid] build onHit",x)}}});
 w.steer=steer;
 S.w=w;S.plan=pl;S.wave=0;S.queue=[];S.stats={kills:0,downs:0,t:0,hallDmg:0,guardsDown:0,waves:pl.waves.length,tier:pl.tier,name:pl.name,portals:0,boss:false,reached:0};S.lives=CFG.lives[pl.tier];S.why="";
 S.pt=B.addTarget(w,ST.x,ST.y,{hp:CFG.playerHp,maxHp:CFG.playerHp,def:CFG.playerDef,r:5,kind:"player"});
 try{window.__raidBuild&&window.__raidBuild.begin(S,w,e)}catch(x){console.error("[TownRaid] build begin",x)}   /* Phase 15: stat/kartu/pet/senjata hero */
 S.hall=B.addTarget(w,hp.x,hp.y,{hp:CFG.hallHp,maxHp:CFG.hallHp,def:CFG.hallDef,r:16,kind:"hall",id:"hall"});
 S.guards=[];S.npcs=[];S.guardsTotal=0;
 for(const n of NP.all){if(n.bad)continue;
  if(n.spr==="guard"){const gt=B.addTarget(w,n.x,n.y,{hp:CFG.guardHp,maxHp:CFG.guardHp,def:2,r:5,kind:"guard",npc:n,cd:0});n.talk=true;S.guards.push(gt);S.guardsTotal++}
  else{n.talk=true;S.npcs.push({n,t:0,flee:true})}}
 S.mode="warning";S.t=0;S.alarmT=CFG.prep;S.prepTotal=CFG.prep;S.prepBell=0;S.queue.length=0;S.stats.t=CFG.prepClock;S.msg=null;S.result=null;S.pdown=0;S.atkT=0;S.roll=0;S.fldT=0;
 S.gateHint=[...new Set(pl.waves[0].gates)];
 try{SG()&&SG().begin(S,{spot,alive,announce,CFG})}catch(x){console.error("[TownRaid] siege begin",x)}
 ensureHud();showHud(true);hud.res.style.display="none";
 return true}
function restoreNpcs(){for(const s of S.npcs){const n=s.n;n.bad=false;n.talk=false;n.x=n.hx;n.y=n.hy;n.tx=n.x;n.ty=n.y;n.state="idle";n.wait=1+Math.random()*2;n.esc=false}S.npcs=[];
 for(const g of S.guards){const n=g.npc;n.bad=false;n.talk=false;n.x=n.hx;n.y=n.hy;n.tx=n.x;n.ty=n.y;n.state="idle";n.wait=1}S.guards=[]}
function econLines(r){if(!r)return"";if(r.skipped)return"<br><span style='opacity:.7'>"+r.reason+"</span>";
 const f=n=>(n>=0?"+":"−")+Math.abs(R(n))+" Gold",d=r.detail;let h="<hr style='border:0;border-top:1px solid #5a3f78;margin:8px 0'>";
 if(r.win){const p=d.parts;h+="<b style='color:#7dffa8'>HADIAH "+f(r.delta)+"</b><br><span style='font-size:11px;opacity:.85'>Dasar "+p.base+" · Kill "+p.kills+" · Balai Kota "+p.hall+" · Tanpa jatuh "+p.noDown+" · Penjaga "+p.guards+" · Cepat "+p.speed+(d.repair?" · Perbaikan −"+d.repair:"")+(d.spam?" · Raid beruntun ×"+ECON.spamMul:"")+"</span>"}
 else{h+="<b style='color:#ff8a7a'>DIJARAH "+f(r.delta)+"</b><br><span style='font-size:11px;opacity:.85'>"+(r.abandon?"Kabur saat raid (separuh). ":"")+"Bandit merampas "+d.pct+"% dari dompet"+(r.before===0?" (dompet kosong — tidak ada yang dijarah)":"")+"</span>"}
 return h+"<br><span style='font-size:11px'>Dompet: "+r.before+" → <b>"+r.after+"</b> Gold</span>"}
function finish(win,abandon){if(S.mode==="over")return;S.mode="over";S.t=0;S.raids++;
 const pay=settle(win,abandon);
 try{SG()&&SG().stop(S)}catch(x){console.error("[TownRaid] siege stop",x)}
 for(const u of S.w.units)if(!u.dead&&!(u.boss&&!win)){u.hp=0;u.dead=true;u.state="dead";u.deadT=0}
 S.result=win?"win":"fail";S.cool=CFG.cooldown[0]+rnd0()*(CFG.cooldown[1]-CFG.cooldown[0]);S.autoT=S.cool;
 beep(win?660:180,.5,.05,"triangle");setTimeout(()=>beep(win?880:140,.7,.05,"triangle"),260);
 if(hud){const st=S.stats;hud.res.style.display="flex";hud.res.querySelector("h2").textContent=win?"APEP DIKALAHKAN!":S.why==="party"?"PARTY TUMBANG!":"BALAI KOTA JATUH!";hud.res.querySelector("h2").style.color=win?"#7dffa8":"#ff6b5e";
  hud.res.querySelector(".d").innerHTML="Tingkat: <b>"+st.name+"</b> · Ronde <b>"+st.reached+"/"+st.waves+"</b><br>Gerbang dungeon dihancurkan: <b>"+st.portals+"</b><br>Musuh dikalahkan: <b>"+st.kills+"</b><br>Waktu: <b>"+R(st.t)+" dtk</b><br>Pemain jatuh: <b>"+st.downs+"</b> · Penjaga jatuh: <b>"+st.guardsDown+"</b><br>Kerusakan Balai Kota: <b>"+R(st.hallDmg)+"</b> / "+CFG.hallHp+"<br><span style='opacity:.7'>"+(win?"Kota selamat. Warga kembali ke aktivitas mereka.":"Penyerbu mundur membawa jarahan. Warga kembali.")+"</span>"+econLines(pay)+(window.__raidBuild?window.__raidBuild.summary(S):"")}
 }
function cleanup(){ /* akhiri & kembalikan kota seperti semula */
 try{window.__raidBuild&&window.__raidBuild.end()}catch(x){}
 try{SG()&&SG().clear()}catch(x){}
 if(S.mode!=="idle"){restoreNpcs();if(S.w){S.w.units.length=0;S.w.projs.length=0;S.w.fx.length=0}}
 S.mode="idle";S.w=null;S.plan=null;S.queue=[];S.pt=null;S.hall=null;S.result=null;if(hud){showHud(false);hud.res.style.display="none";hud.vig.style.opacity=0}}
function stop(){cleanup();return true}
/* ================= STEER (hook 14A) ================= */
function nearestTarget(u){let b=null,bd=1e9;for(const t of S.w.targets){if(t.dead||t.hp<=0)continue;const d=Math.hypot(t.x-u.x,t.y-u.y);if(d<bd){bd=d;b=t}}return b}
function steer(u,a){
 if(!FLD||S.mode!=="active")return a;const t=nearestTarget(u);if(!t)return a;
 const ta=Math.atan2(t.y-u.y,t.x-u.x),eu=Math.hypot(t.x-u.x,t.y-u.y);
 if(Math.cos(a-ta)<.5)return a;                                                   /* mundur/mengitari: biarkan AI asli */
 const x=F(u.x/G),y=F(u.y/G);if(x<=0||y<=0||x>=GW-1||y>=GH-1)return a;
 const pd=localD(u)*G;if(pd>1e8||pd<eu*1.25+22)return a;                      /* jalur lurus cukup: AI asli */
 const sd=steerDir(u);if(sd==null)return a;
 let cur=u.__sa==null?sd:u.__sa;let df=sd-cur;while(df>Math.PI)df-=TAU;while(df<-Math.PI)df+=TAU;cur+=df*.35;u.__sa=cur;return cur}
/* ================= GELOMBANG ================= */
function gatePos(g,rand){const p=GATES[g];for(let k=0;k<12;k++){const x=p.x+(rand()-.5)*34,y=p.y+(rand()-.5)*34;if(okAt(x,y))return{x,y}}return{x:p.x,y:p.y}}
function queueWave(wv){const w=S.w,rand=w.rand;S.queue.length=0;let at=0;
 const gates=wv.gates;
 for(const u of wv.units){S.queue.push({at,kind:"unit",type:u.type,companion:u.companion?undefined:false,g:gates[S.queue.length%gates.length]});at+=CFG.spawnStep}
 for(const m of wv.mons){S.queue.push({at,kind:"mon",id:m,g:gates[S.queue.length%gates.length]});at+=CFG.spawnStep}
 S.spawnT=0;S.waveT=0}
function announce(txt,sub,t){S.msg={txt,sub,t:t||4.2}}
/* istirahat singkat antar ronde: hero & penjaga pulih, Balai Kota diperbaiki sebagian */
function rest(){try{window.__raidBuild&&window.__raidBuild.rest(S,CFG.restHeal)}catch(x){console.error(x)}
 for(const g of S.guards)if(!g.dead)g.hp=Math.min(g.maxHp,g.hp+R(g.maxHp*CFG.restHeal));
 if(S.hall.hp>0)S.hall.hp=Math.min(S.hall.maxHp,S.hall.hp+R(S.hall.maxHp*CFG.hallRepair))}
function nextWave(){if(S.wave>0)rest();S.wave++;S.stats.reached=S.wave;const wv=S.plan.waves[S.wave-1],left=S.queue.slice();queueWave(wv);
 if(!wv.boss)for(const j of left){j.at=0;S.queue.unshift(j)}   /* sisa antrean ronde lalu tidak hangus */
 S.gateHint=wv.boss?[]:[...new Set(wv.gates)];if(wv.boss)S.stats.boss=true;
 try{SG()&&SG().round(S,wv)}catch(x){console.error("[TownRaid] siege round",x)}
 announce("RONDE "+S.wave+"/"+S.plan.waves.length+(wv.last?" — BOS AKHIR":"")+" · "+wv.label,compLabel(wv)+(wv.boss?"":" — dari "+wv.gates.map(g=>GATE_NAME[g]).join(" & ")));
 beep(280,.35,.05,"sawtooth");setTimeout(()=>beep(210,.5,.05,"sawtooth"),240);S.wait=0;try{window.__raidBuild&&window.__raidBuild.wave(S)}catch(x){}}
function spawnTick(dt){if(S.mode!=="active"||!S.w)return;S.spawnT+=dt;const w=S.w;   /* Phase 16: tidak ada spawn selama persiapan */
 while(S.queue.length&&S.queue[0].at<=S.spawnT&&alive().length<CFG.maxAlive){const j=S.queue.shift(),p=gatePos(j.g,w.rand);
  const n0=w.units.length;if(j.kind==="unit")B.spawnPack(w,j.type,p.x,p.y,{companion:j.companion});else CP.spawnMon(w,j.id,p.x,p.y,null,{});
  for(let i=n0;i<w.units.length;i++){const u=w.units[i];u.__gate=j.g;try{SG()&&SG().scale(S,u)}catch(x){console.error(x)}}
  w.fx.push&&0;I.fxBurst&&I.fxBurst(w,p.x,p.y-4,"#b0a090",5)}}
function unstick(w){const e=ENV();for(const u of w.units){if(u.dead)continue;if(e.freeAt(u.x,u.y))continue;
  let ok=false;for(let r=4;r<=56&&!ok;r+=4){for(let k=0;k<12;k++){const a=k*TAU/12,x=u.x+Math.cos(a)*r,y=u.y+Math.sin(a)*r;if(e.freeAt(x,y)){u.x=x;u.y=y;ok=true;break}}}
  if(!ok){const g=GATES[u.__gate!=null?u.__gate:3];u.x=g.x;u.y=g.y}}}
/* ================= PEMAIN ================= */
function attack(){if(S.mode!=="active"&&S.mode!=="warning")return;try{window.__raidCombat&&window.__raidCombat.poke()}catch(x){console.error("[TownRaid] combat",x)}}   /* Phase 22: combat = __raidCombat (bot selfTest memakai poke) */
function roll(){if((S.mode!=="active"&&S.mode!=="warning")||S.roll>0||(S.dcd||0)>0||!S.pt||S.pt.dead)return;S.roll=.2;S.dcd=.9;S.pt.invuln=Math.max(S.pt.invuln,.32);
 const k=S.keys,e=ENV(),ST=e.ST,dx=(k.d||k.ArrowRight?1:0)-(k.a||k.ArrowLeft?1:0),dy=(k.s||k.ArrowDown?1:0)-(k.w||k.ArrowUp?1:0);const a=dx||dy?Math.atan2(dy,dx):(ST.face>0?0:Math.PI);S.rollA=a}
addEventListener("keydown",ev=>{const k=ev.key;S.keys[k]=1;const e=ENV();if(!e||!e.running||(NAV()&&NAV().inside))return;
 const RB=window.__raidBuild,go=(f,a)=>{try{if(RB&&RB.on)RB[f](S,e,a)}catch(x){console.error("[TownRaid] "+f,x)}};
 if(k==="k"||k==="K")roll();   /* J/Spasi/U/R/L ditangani combat Dungeon (__raidCombat) */
 else if(k==="f"||k==="F")go("chainOpen");
 else if(k==="q"||k==="Q")go("cycle",-1);else if(k==="1"||k==="2"||k==="3"||k==="4")go("pick",+k-1);
 else if(k==="F4"){ev.preventDefault();if(S.mode==="idle"||S.mode==="over")start()}});
addEventListener("keyup",ev=>{delete S.keys[ev.key]});
/* ================= TOMBOL MULAI RAID (layar) ================= */
let sbox=null,sbGo=null,sbTier=null,sbVis=null;
function syncStart(){
 const e=ENV(),run=!!(e&&e.running);
 if(!sbox){if(!run)return;css();sbox=document.createElement("div");sbox.id="raid-startbox";
  sbGo=document.createElement("button");sbGo.type="button";sbGo.id="raid-start";
  sbTier=document.createElement("button");sbTier.type="button";sbTier.id="raid-tier";sbTier.className="t";sbTier.title="Ganti tingkat ancaman";
  const tap=(b,fn)=>{b.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();fn()}};
  tap(sbGo,()=>{if(!start())return});
  tap(sbTier,()=>{S.tierNext=S.tierNext%3+1});
  sbox.appendChild(sbGo);sbox.appendChild(sbTier);document.body.appendChild(sbox)}
 const can=run&&S.mode==="idle"&&!(NAV()&&NAV().inside)&&!(window.__townDialogue&&window.__townDialogue.active)&&!(window.__townServices&&window.__townServices.active);
 const v=can?"flex":"none";if(sbVis!==v){sbVis=v;sbox.style.display=v}
 if(can){const t=TIERS[cl(S.tierNext,1,3)-1];const a="\u2694 MULAI RAID (F4)",b="\u25B8 "+t.name;if(sbGo.__t!==a){sbGo.textContent=a;sbGo.__t=a}if(sbTier.__t!==b){sbTier.textContent=b;sbTier.__t=b}}}
/* ================= UPDATE ================= */
function syncOut(t,x,y){return{dx:t.x-x,dy:t.y-y}}
function update(dt){
 try{syncStart()}catch(x){console.error("[TownRaid] tombol",x)}
 const e=ENV();if(!e||!e.running){if(S.mode!=="idle")cleanup();return}
 if(!S.w){ /* penjadwal otomatis */
  if(S.mode==="idle"&&CFG.auto&&!(NAV()&&NAV().inside)&&!(window.__townDialogue&&window.__townDialogue.active)&&!(window.__townServices&&window.__townServices.active)){S.autoT-=dt;if(S.autoT<=0){if(!start())S.autoT=5}}
  return}
 const w=S.w,ST=e.ST;S.t+=dt;S.stats.t+=(S.mode==="over"||S.mode==="warning")?0:dt;S.atkT=Math.max(0,S.atkT-dt);S.slash=Math.max(0,S.slash-dt);S.roll=Math.max(0,S.roll-dt);S.dcd=Math.max(0,(S.dcd||0)-dt);S.flash=Math.max(0,S.flash-dt);
 if(S.msg){S.msg.t-=dt;if(S.msg.t<=0)S.msg=null}
 if(S.mode==="over"){for(const s of S.npcs)s.flee=false;B.step(w,dt);if(S.t>6){cleanup()}return}
 /* sinkron posisi pemain & penjaga -> target dunia */
 const pt=S.pt;pt.x=ST.x;pt.y=ST.y;pt.face=ST.face;
 if(S.roll>0&&S.rollA!=null){const sp=235,nx=ST.x+Math.cos(S.rollA)*sp*dt,ny=ST.y+Math.sin(S.rollA)*sp*dt;if(e.freeAt(nx,ST.y))ST.x=nx;if(e.freeAt(ST.x,ny))ST.y=ny;ST.moving=true;pt.x=ST.x;pt.y=ST.y}
 for(const g of S.guards){if(!g.dead){g.x=g.npc.x;g.y=g.npc.y}}
 /* medan jarak */
 S.fldT-=dt;if(S.fldT<=0){S.fldT=.45;const src=[pt,S.hall,...S.guards].filter(t=>!t.dead&&t.hp>0);field(src.length?src:[S.hall])}
 /* mode */
 if(S.mode==="warning"){   /* ===== FASE PERSIAPAN (Phase 16): hitung mundur, bandit belum muncul ===== */
  const c0=Math.ceil(S.alarmT);S.alarmT-=dt;S.queue.length=0;
  if(!S.prepBell){S.prepBell=1;beep(520,.35,.05,"triangle");setTimeout(()=>beep(390,.45,.05,"triangle"),260)}   /* lonceng pembuka */
  const c1=Math.ceil(Math.max(0,S.alarmT));if(c1!==c0&&c1>=1&&c1<=5)beep(c1<=3?880:660,.12,.045,"square");      /* tik 5..1 */
  if(S.alarmT<=0){S.alarmT=0;S.queue.length=0;S.waveT=0;S.wait=0;S.spawnT=0;S.mode="active";S.t=0;nextWave();showHud(true);beep(330,.25,.05,"sawtooth")}}
 else if(S.mode==="active"){
  S.waveT+=dt;spawnTick(dt);const al=alive().length,pend=S.queue.length,gates=SG()?SG().busy():0;
  const wv=S.plan.waves[S.wave-1];
  if(S.hall.hp<=0){S.why="hall";finish(false)}
  else if(wv.boss){if(SG()?SG().bossDone():al===0)finish(true)}
  else{const clear=!pend&&al<=1&&!gates;
   if(clear||S.waveT>CFG.waveMax){S.wait+=dt;if(S.wait>=(clear?CFG.waveGap:3))nextWave()}else S.wait=0}}
 /* jatuh / bangkit pemain */
 if(pt.dead&&S.pdown<=0){try{if(window.__raidBuild&&window.__raidBuild.revive(S))S.flash=.5}catch(x){console.error(x)}}
 if(pt.dead&&S.mode==="active"&&S.pdown<=0&&S.stats.downs+1>=S.lives){S.stats.downs++;S.why="party";finish(false);return}
 if(pt.dead){if(S.pdown<=0){S.pdown=CFG.respawn;S.stats.downs++;S.flash=.5;if(S.mode==="active")announce("PARTY TUMBANG!","Sisa nyawa: "+Math.max(0,S.lives-S.stats.downs),2.6)}S.pdown-=dt;if(S.pdown<=0){pt.dead=false;pt.hp=R(pt.maxHp*.6);pt.invuln=2.5;e.ST.moving=false;try{w.fx.push&&0}catch(x){}}}
 else if(S.mode==="active"&&pt.hp<pt.maxHp&&S.t%1<dt){pt.hp=Math.min(pt.maxHp,pt.hp+1)}
 pt.invuln=Math.max(0,pt.invuln-dt);
 const hpb=pt.hp;
 /* penjaga & warga */
 guardAI(dt);npcFlee(dt);
 /* dunia bandit */
 const px=pt.x,py=pt.y,gxy=S.guards.map(g=>[g.x,g.y]);
 try{window.__raidBuild&&window.__raidBuild.tick(S,dt,e)}catch(x){console.error("[TownRaid] build tick",x)}
 unstick(w);
 for(const u of w.units){if(u.dead||u.spawnT>0)continue;const px2=u.__lx==null?u.x:u.__lx,py2=u.__ly==null?u.y:u.__ly;
  if(Math.hypot(u.x-px2,u.y-py2)>4||u.state==="act"){u.__idle=0;u.__lx=u.x;u.__ly=u.y}else{u.__idle=(u.__idle||0)+dt;
   if(u.__idle>12&&!u.boss){const t=nearestTarget(u);if(!t||Math.hypot(t.x-u.x,t.y-u.y)>90){const q=spot({near:t||S.hall,min:60,max:140,clear:8});if(q){I.fxBurst(w,u.x,u.y-6,"#b0a090",6);u.x=q.x;u.y=q.y;I.fxBurst(w,u.x,u.y-6,"#c04aff",8)}}u.__idle=0}}}
 B.step(w,dt);
 if(S.mode==="active")try{SG()&&SG().tick(S,dt)}catch(x){console.error("[TownRaid] siege tick",x)}
 /* kembalikan knockback ke pemain/penjaga dengan collision kota */
 {const dx=pt.x-px,dy=pt.y-py;if(dx||dy){if(e.freeAt(px+dx,py))ST.x=px+dx;if(e.freeAt(ST.x,py+dy))ST.y=py+dy;pt.x=ST.x;pt.y=ST.y}}
 S.guards.forEach((g,i)=>{const n=g.npc;if(!g.dead){const dx=g.x-gxy[i][0],dy=g.y-gxy[i][1];if(dx||dy){if(e.freeAt(gxy[i][0]+dx,gxy[i][1]))n.x=gxy[i][0]+dx;if(e.freeAt(n.x,gxy[i][1]+dy))n.y=gxy[i][1]+dy}g.x=n.x;g.y=n.y}
  else if(!g.hidden){g.hidden=true;n.bad=true;S.stats.guardsDown++}});
 if(pt.hp<hpb)S.flash=.35;
 S.stats.hallDmg=CFG.hallHp-Math.max(0,S.hall.hp);
 /* bangkai dihapus oleh 14A; pastikan daftar target tetap utuh */
}
function guardAI(dt){const w=S.w,foes=alive().filter(u=>u.spawnT<=0);
 for(const g of S.guards){if(g.dead)continue;const n=g.npc;g.cd=Math.max(0,(g.cd||0)-dt);let tgt=null,bd=150;
  for(const u of foes){const d=Math.hypot(u.x-n.x,u.y-n.y);if(d<bd){bd=d;tgt=u}}
  let gx,gy,sp=44;
  if(tgt){gx=tgt.x;gy=tgt.y;if(bd<=18+tgt.r){if(g.cd<=0){g.cd=1;B.damageUnit(w,tgt,CFG.guardAtk+w.rand()*4,g,{knock:30});n.face=tgt.x>=n.x?1:-1}gx=n.x;gy=n.y}}
  else{gx=n.hx;gy=n.hy;sp=34}
  const dx=gx-n.x,dy=gy-n.y,d=Math.hypot(dx,dy);n.state=d>2?"walk":"idle";
  if(d>2){const e=ENV(),ux=dx/d,uy=dy/d,nx=n.x+ux*sp*dt,ny=n.y+uy*sp*dt;if(Math.abs(ux)>.2)n.face=ux>0?1:-1;if(e.freeAt(nx,ny)){n.x=nx;n.y=ny}else if(e.freeAt(nx,n.y))n.x=nx;else if(e.freeAt(n.x,ny))n.y=ny}
  g.x=n.x;g.y=n.y}}
let DOORS=null;
function doors(){if(!DOORS)DOORS=TN.layout.buildings.map(b=>({x:b.entrance.x,y:b.entrance.y+10}));return DOORS}
function npcFlee(dt){const e=ENV();
 for(const s of S.npcs){const n=s.n;if(n.bad&&!s.flee)continue;if(!s.flee){continue}
  if(!s.door){let bd=1e9;for(const d of doors()){const k=Math.hypot(d.x-n.x,d.y-n.y);if(k<bd){bd=k;s.door=d}}}
  const dx=s.door.x-n.x,dy=s.door.y-n.y,d=Math.hypot(dx,dy);s.t+=dt;n.state="walk";n.esc=true;
  if(d<6||s.t>9||s.stuck>1.5){n.bad=true;s.flee=false;continue}
  const sp=42,ux=dx/d,uy=dy/d,nx=n.x+ux*sp*dt,ny=n.y+uy*sp*dt;if(Math.abs(ux)>.2)n.face=ux>0?1:-1;
  if(e.freeAt(nx,ny)){n.x=nx;n.y=ny;s.stuck=0}else if(e.freeAt(nx,n.y)){n.x=nx;s.stuck=(s.stuck||0)+dt*.4}else if(e.freeAt(n.x,ny)){n.y=ny;s.stuck=(s.stuck||0)+dt*.4}else s.stuck=(s.stuck||0)+dt}}
/* ================= GAMBAR (di dalam loop kota lewat wrapper) ================= */
const POOL=[];let poolN=0;
const ovVisible=NP.visible;NP.visible=function(ox,oy,vw,vh){const L=ovVisible.apply(this,arguments);if(!S.w)return L;poolN=0;
 for(const u of S.w.units){const m=u.boss?150:24;if(u.x<ox-m||u.x>ox+vw+m||u.y<oy-(u.boss?30:8)||u.y>oy+vh+(u.boss?150:30))continue;const p=POOL[poolN]||(POOL[poolN]={});poolN++;p.x=u.x;p.y=u.y;p.__raid=u;L.push(p)}
 for(let i=1;i<L.length;i++){const q=L[i];let j=i-1;while(j>=0&&L[j].y>q.y){L[j+1]=L[j];j--}L[j+1]=q}return L};
const ovDraw=NP.draw;NP.draw=function(c,n,t,ox,oy){if(n.__raid){c.save();c.translate(-ox,-oy);B._dbg.drawUnit(c,S.w,n.__raid);c.restore();return}return ovDraw.apply(this,arguments)};
const ovUpdate=NP.update;NP.update=function(dt,t){ovUpdate.apply(this,arguments);try{update(dt)}catch(e){console.error("[TownRaid]",e);cleanup()}};
function bar(c,x,y,w,v,col){c.fillStyle="#25131a";c.fillRect(R(x-w/2)-1,R(y)-1,w+2,4);c.fillStyle="#3a1a1a";c.fillRect(R(x-w/2),R(y),w,2);c.fillStyle=col;c.fillRect(R(x-w/2),R(y),R(w*cl(v,0,1)),2)}
function drawExtras(){
 const e=ENV();if(!e||!e.running){return}
 const c=e.ctx,ST=e.ST,ox=R(ST.cx),oy=R(ST.cy);updateHud();
 if(!S.w)return;const w=S.w;
 c.save();c.translate(-ox,-oy);
 for(const u of w.units)B._dbg.drawTele(c,w,u);
 B.draw(c,{units:[],targets:[],projs:w.projs,fx:w.fx,mark:w.mark,t:w.t,rand:w.rand},{noTele:true});
 /* pemain: tebasan, HP */
 const pt=S.pt;if(pt&&!pt.dead){if(S.slash>0){c.globalAlpha=S.slash/.18;c.fillStyle="#fff";const f=ST.face;c.fillRect(ST.x+f*6-(f<0?14:0),ST.y-11,14,2);c.fillRect(ST.x+f*10-(f<0?10:0),ST.y-8,10,2);c.globalAlpha=1}
  if(pt.invuln>0&&((S.t*20)|0)%2){c.fillStyle="rgba(255,255,255,.35)";c.fillRect(ST.x-6,ST.y-16,12,16)}
  bar(c,ST.x,ST.y-20,18,pt.hp/pt.maxHp,"#6ad07a")}
 else if(pt&&pt.dead){c.fillStyle="#ffe08a";c.font="7px monospace";c.fillText("JATUH "+Math.max(0,Math.ceil(S.pdown))+"s",ST.x-14,ST.y-20)}
 for(const g of S.guards)if(!g.dead&&g.hp<g.maxHp)bar(c,g.x,g.y-20,16,g.hp/g.maxHp,"#7ec8ff");
 for(const u of w.units){if(u.dead||u.spawnT>0||u.boss)continue;if(u.hp<u.maxHp)bar(c,u.x,u.y-(u.T.scale||1)*17-3,14*(u.T.scale||1),u.hp/u.maxHp,u.mon?"#e08a4a":"#e0504a")}
 try{window.__raidBuild&&window.__raidBuild.draw(c,S)}catch(x){console.error(x)}
 try{SG()&&SG().draw(c,S)}catch(x){console.error(x)}
 /* Balai Kota */
 const h=S.hall;if(h){const hp=h.hp/h.maxHp;c.strokeStyle="rgba(120,200,255,"+(.25+.2*Math.sin(S.t*3))+")";c.lineWidth=1;c.beginPath();c.arc(h.x,h.y,h.r+6,0,TAU);c.stroke();
  bar(c,h.x,h.y-30,34,hp,hp>.5?"#6ac8ff":hp>.25?"#ffd24a":"#ff5a4a")}
 c.restore();
 if(S.mode==="active")try{SG()&&SG().screen(c,S,ox,oy)}catch(x){console.error(x)}
 /* penunjuk arah gerbang saat alarm / gelombang baru */
 if(S.mode==="warning"||(S.msg&&S.mode==="active")){const vw=c.canvas.width,vh=c.canvas.height;
  for(const g of S.gateHint){const p=GATES[g],sx=p.x-ox,sy=p.y-oy;if(sx>14&&sx<vw-14&&sy>14&&sy<vh-14){continue}
   const ax=cl(sx,12,vw-12),ay=cl(sy,26,vh-26),a=Math.atan2(sy-(ay-0),sx-ax);c.save();c.translate(ax,ay);c.rotate(Math.atan2(sy-vh/2,sx-vw/2));
   c.globalAlpha=.6+.4*Math.sin(S.t*8);c.fillStyle="#ff4a3a";c.beginPath();c.moveTo(7,0);c.lineTo(-5,-6);c.lineTo(-5,6);c.fill();c.fillStyle="#fff";c.fillRect(-2,-1,5,2);c.restore()}}}
function updateHud(){if(!hud)return;const e=ENV(),inside=NAV()&&NAV().inside,on=!!S.w&&e&&e.running&&!inside;
 if(!S.w){hud.vig.style.opacity=0;hud.top.style.display="none";hud.bars.style.display="none";hud.btns.style.display="none";return}
 hud.top.style.display=on?"":"none";hud.bars.style.display=on?"":"none";hud.btns.style.display=on&&(S.mode==="active"||S.mode==="warning")?"flex":"none";
 if(!on){hud.vig.style.opacity=0;return}
 const pl=S.plan;let t1="",t2="",cls="";
 if(S.mode==="warning"){   /* Phase 16: status persiapan */
  const left=Math.max(0,Math.ceil(S.alarmT)),tot=S.npcs.length,safe=S.npcs.filter(q=>!q.flee).length,gT=S.guards.length,
   gOk=S.guards.filter(g=>!g.dead&&Math.hypot(g.x-g.npc.hx,g.y-g.npc.hy)<=6).length,ready=safe>=tot&&gOk>=gT,gates=S.gateHint.map(g=>GATE_NAME[g]).join(" & ");
  t1="⚙ PERSIAPAN · PENGEPUNGAN DALAM "+left+" DTK";
  t2=(ready?"✔ SIAP":"… BERSIAP")+" · "+pl.name+" · "+pl.waves.length+" ronde · Nyawa "+S.lives+" · Gerbang "+gates+" · Hero siap · Warga "+safe+"/"+tot+" berlindung · Penjaga "+gOk+"/"+gT+" di pos · Bandit belum menyerang";
  cls=S.alarmT<=3?"prep go":"prep";hud.vig.style.opacity=S.alarmT<=3?.3+.25*Math.sin(S.t*9):0}
 else if(S.mode==="active"){const al=alive().length+S.queue.length;
  const gn=SG()?SG().busy():0,lv="Nyawa "+Math.max(0,S.lives-S.stats.downs);if(S.msg){t1=S.msg.txt;t2=S.msg.sub}else{t1="RONDE "+S.wave+"/"+pl.waves.length;t2=lv+" · Musuh: "+al+(gn?" · Gerbang dungeon: "+gn+" (hancurkan!)":"")}
  hud.vig.style.opacity=S.flash>0?.5:0}
 else{t1=S.result==="win"?"APEP DIKALAHKAN":S.why==="party"?"PARTY TUMBANG":"BALAI KOTA JATUH";t2="";hud.vig.style.opacity=0}
 const h1=hud.top.querySelector(".t1"),h2=hud.top.querySelector(".t2");
 if(!h1){hud.top.innerHTML='<div class="t1"></div><br><div class="t2"></div><div class="pb"><i></i></div>'}
 hud.top.className=cls;hud.top.querySelector(".t1").textContent=t1;const q=hud.top.querySelector(".t2");q.textContent=t2;q.style.display=t2?"inline-block":"none";const pbi=hud.top.querySelector(".pb i");if(pbi)pbi.style.width=(S.mode==="warning"?cl(1-S.alarmT/(S.prepTotal||CFG.prep),0,1)*100:0)+"%";
 const pt=S.pt,hh=S.hall;if(pt&&hh)hud.bars.innerHTML='<div>Pemain '+Math.max(0,R(pt.hp))+'/'+pt.maxHp+'</div><div class="bar"><i style="width:'+cl(pt.hp/pt.maxHp,0,1)*100+'%;background:#6ad07a"></i></div><div class="bb">Balai Kota '+Math.max(0,R(hh.hp))+'/'+hh.maxHp+'</div><div class="bar"><i style="width:'+cl(hh.hp/hh.maxHp,0,1)*100+'%;background:#6ac8ff"></i></div>'+(window.__raidBuild?window.__raidBuild.hud(S):"")}
const ovOverlay=NAV().overlay;NAV().overlay=function(){ovOverlay.apply(this,arguments);try{drawExtras()}catch(e){console.error("[TownRaid] draw",e)}};
const ovReset=NAV().reset;NAV().reset=function(){ovReset.apply(this,arguments);
 if(S.w&&S.mode==="active"&&!S.noPay){try{settle(false,true)}catch(e){console.error("[TownRaid] abandon",e)}}   /* kabur dari kota saat raid = penalti separuh */
 cleanup();S.autoT=CFG.firstDelay[0]+rnd0()*(CFG.firstDelay[1]-CFG.firstDelay[0]);OK=null;DOORS=null};
setInterval(()=>{if(hud){const e=ENV(),inside=NAV()&&NAV().inside;if(!e||!e.running||inside){hud.top.style.display="none";hud.bars.style.display="none";hud.btns.style.display="none";hud.vig.style.opacity=0}}},250);
/* ================= URL ================= */
function hashStart(){const m=/raid(\d)?/.exec(location.hash);if(!m)return;const t=+m[1]||0;let n=0;const iv=setInterval(()=>{n++;const e=ENV();if(e&&e.running&&ENV().ST&&NP.all&&NP.all.length&&n>8){clearInterval(iv);start({tier:t||undefined})}if(n>80)clearInterval(iv)},400)}
setTimeout(hashStart,0);addEventListener("hashchange",hashStart);
/* ================= UJI ================= */
function selfTest(o){o=o||{};const e=ENV();if(!e||!e.running)return{ok:false,error:"Town Hub harus terbuka (#town)"};
 S.autoT=1e9;cleanup();S.noPay=true;const seed=o.seed||12345,tier=o.tier||1;if(!start({tier,seed})){S.noPay=false;return{ok:false,error:"gagal start"}}
 const log={prep:{seconds:0,spawned:0,hallDmg:0,sawBattle:false},tier,seed,issues:[],maxRound:0,waves:S.plan.waves.map(w=>({formation:w.formation,units:w.units.length,mons:w.mons.length})),maxAlive:0,kills:0,time:0,stuck:0};
 const dt=1/30,ST=e.ST,keep=[ST.x,ST.y];let tt=0,lastPos=new Map();
 while(tt<(o.seconds||900)&&S.mode!=="idle"){tt+=dt;log.maxRound=Math.max(log.maxRound,S.wave);
  /* pemain otomatis: dekati bandit terdekat, tebas, tetap di dekat Balai Kota */
  const foes=alive();let tg=null,bd=1e9;for(const u of foes){const d=Math.hypot(u.x-ST.x,u.y-ST.y);if(d<bd){bd=d;tg=u}}
  if(tg){const a=Math.atan2(tg.y-ST.y,tg.x-ST.x),sp=70*dt;ST.face=Math.cos(a)>=0?1:-1;if(bd>20){const nx=ST.x+Math.cos(a)*sp,ny=ST.y+Math.sin(a)*sp;if(e.freeAt(nx,ST.y))ST.x=nx;if(e.freeAt(ST.x,ny))ST.y=ny}
   if(bd<30&&S.atkT<=0)attack()}
  NP.update(dt,tt);
  if(S.mode==="warning"){log.prep.seconds=R(tt);if(alive().length||S.queue.length)log.prep.spawned++;if(S.hall&&S.hall.hp<S.hall.maxHp)log.prep.hallDmg++}
  else if(S.mode==="active")log.prep.sawBattle=true;
  const al=alive().length;log.maxAlive=Math.max(log.maxAlive,al);
  if(S.mode==="active"&&S.w){for(const u of S.w.units){if(u.dead)continue;if(!isFinite(u.x)||!isFinite(u.y)||!isFinite(u.hp))log.issues.push("NaN "+u.type);
    const p=lastPos.get(u.id);if(!p||Math.hypot(p.x-u.x,p.y-u.y)>3){lastPos.set(u.id,{x:u.x,y:u.y,t:tt})}else if(tt-p.t>10&&nearestTarget(u)&&Math.hypot(nearestTarget(u).x-u.x,nearestTarget(u).y-u.y)>90&&u.state!=="act"){log.stuck++;lastPos.set(u.id,{x:u.x,y:u.y,t:tt})}}}
  if(S.mode==="over"&&S.t>.5)break}
 log.result=S.result||S.mode;log.kills=S.stats?S.stats.kills:0;log.time=R(tt);log.stats=S.stats;log.hall=S.hall?R(S.hall.hp):null;
 cleanup();S.noPay=false;ST.x=keep[0];ST.y=keep[1];if(log.prep.spawned)log.issues.push("bandit muncul saat persiapan");if(log.prep.hallDmg)log.issues.push("Balai Kota rusak saat persiapan");if(!log.prep.sawBattle)log.issues.push("transisi persiapan → pertempuran gagal");
 log.ok=log.issues.length===0&&(log.result==='win'||log.result==='fail')&&log.maxAlive<=CFG.maxAlive+6;return log}
function validate(){const issues=[],info={};
 for(let t=1;t<=3;t++){const sizes=[];for(let s=1;s<=40;s++){const p=plan(t,s*7919);sizes.push(p.total);if(p.waves.length!==TIERS[t-1].waves)issues.push("jumlah gelombang tier "+t);
   const last=p.waves[p.waves.length-1];if(!last.boss)issues.push("ronde akhir tier "+t+" tanpa bos");
   for(const w of p.waves)if(!w.boss&&w.units.length+w.mons.length<2)issues.push("gelombang terlalu kecil tier "+t)}
  info["tier"+t]={min:Math.min(...sizes),max:Math.max(...sizes),avg:R(sizes.reduce((a,b)=>a+b,0)/sizes.length)}}
 const forms=new Set();for(let s=1;s<=60;s++)for(const w of plan(2,s*104729).waves)forms.add(w.formation);info.formations=[...forms];
 if(forms.size<4)issues.push("variasi formasi kurang");
 /* ekonomi: menang selalu untung, kalah tidak pernah minus, tingkat lebih tinggi lebih bernilai */
 const eco={};for(let t=1;t<=3;t++){const bad={kills:20,downs:0,t:9999,tier:t,waves:TIERS[t-1].waves},good={kills:20,downs:0,t:60,tier:t,waves:TIERS[t-1].waves};
  const wMin=calcWin(Object.assign({},bad,{downs:3}),{hallFrac:.02,guardTotal:4,guardAlive:0}).net,wMax=calcWin(good,{hallFrac:1,guardTotal:4,guardAlive:4}).net;
  if(wMin<ECON.minWin[t])issues.push("hadiah minimum tier "+t);if(wMax<=wMin)issues.push("hadiah maks <= min tier "+t);
  for(const w of[0,10,500,5000,1e6]){const l=calcLoss({tier:t,waves:TIERS[t-1].waves},w,{wavesCleared:0});if(l.loss>w||l.loss<0)issues.push("penalti melebihi dompet tier "+t+" @"+w)}
  eco["tier"+t]={winMin:wMin,winMax:wMax,loss500:calcLoss({tier:t,waves:TIERS[t-1].waves},500,{}).loss,loss5000:calcLoss({tier:t,waves:TIERS[t-1].waves},5000,{}).loss}}
 if(!(ECON.base[1]<ECON.base[2]&&ECON.base[2]<ECON.base[3]))issues.push("hadiah dasar tidak naik per tier");info.economy=eco;info.walletOk=walletOk();
 return{ok:!issues.length,issues,info}}
window.__townRaid={start,stop,get state(){return{mode:S.mode,phase:S.mode==="warning"?"prep":S.mode==="active"?"battle":S.mode,prepLeft:S.mode==="warning"?Math.ceil(S.alarmT):0,wave:S.wave,alive:S.w?alive().length:0,plan:S.plan&&{tier:S.plan.tier,waves:S.plan.waves.length,total:S.plan.total},hall:S.hall&&S.hall.hp,player:S.pt&&S.pt.hp,raids:S.raids,autoIn:Math.max(0,R(S.autoT))}},
 config:CFG,econ:ECON,calcWin,calcLoss,get lastSettle(){return lastPay.info},PLANS,plan,validate,selfTest,version:"24",ROUNDS,_S:S,_dbg:{localD,buildGrid,get GATES(){return GATES},field,get FLD(){return FLD},okAt,steerDir}};
})();
});

/* >>> blok #53 [town-raid-build] */
HC.add(53,"town-raid-build",function(){
/* ===== TOWN HUB — PHASE 15: RAID DEFENSE x HERO & BUILD DUNGEON =====
   Hero di raid = hero yang sedang dipilih di kota (Tab). Memakai build milik pemain, DIBACA SAJA dari sistem lama:
   stat dasar hero · kartu (__cards: deck aktif + duplikat) · efek Egypt/Dessert (totals) · pet + level bond (__pets) · senjata terpasang (__weapons.equipped).
   Tidak memanggil/mengubah dungeon (tidak ada onRun, tidak membungkus game.damageEnemy / hero.takeDamage, tidak menulis localStorage).
   Semua efek dihitung di dunia raid sendiri lewat hook kecil di modul raid (begin/attack/tick/onHit/revive/draw/end).
   Kontrol: J serang (gaya hero) · K guling · U skill hero · L skill senjata. HP raid = HP hero x CFG.hpMul (agar setara skala bandit).
   API: window.__raidBuild = { CFG, resolve(heroId), snapshot(), validate() } */
(()=>{"use strict";
const R=Math.round,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2,hyp=Math.hypot;
const CFG={hpMul:2.2,assist:56,speedRef:70};
const HERO={
 assassin:{name:"Assassin",hp:120,atk:18,def:4,speed:74,regen:7,at:{type:"melee",combo:[{m:1,range:22,arc:1.9,kb:70,dur:.24,lunge:55},{m:1.1,range:22,arc:1.9,kb:70,dur:.24,lunge:55},{m:1.8,range:27,arc:2.7,kb:150,dur:.38,lunge:95}]},sk:{n:"Blade Rush",cost:25,cd:4}},
 mage:{name:"Mage",hp:70,atk:22,def:1,speed:66,regen:7,at:{type:"proj",m:1,cd:.62,speed:165,range:125,hitR:3,kb:45,splash:{r:14,m:.55},color:"#ff9a3c"},sk:{n:"Arcane Burst",cost:30,cd:5}},
 healer:{name:"Healer",hp:85,atk:9,def:2,speed:64,regen:9,at:{type:"proj",m:1,cd:.95,speed:140,range:100,hitR:3,kb:25,color:"#fff2a8"},sk:{n:"Healing Light",cost:20,cd:3.2}},
 gilgamesh:{name:"Gilgamesh",hp:80,atk:20,def:2,speed:64,regen:7,at:{type:"proj",m:.85,cd:.7,speed:190,range:140,hitR:3,kb:40,color:"#fff0a0"},sk:{n:"Gate of Babylon",cost:35,cd:10}}};
const B=()=>window.__bandits,ELITE=u=>u.T&&(u.T.id==="brute"||u.T.id==="captain"||u.T.scale>1.3);
const num=(v,d)=>Number.isFinite(+v)?+v:(d||0);
/* ---------- resolusi build (baca saja) ---------- */
function resolve(heroId,o){
 const base=HERO[heroId]||HERO.assassin,K=window.__cards,P=window.__pets,W=window.__weapons,EG=window.__egypt,DS=window.__dessert;
 let ids=[];try{ids=(K&&K.cleanDeck?K.cleanDeck():(K&&K.S&&K.S.deck)||[]).slice()}catch(e){}
 const fx={};try{for(const id of ids){const c=K.CARDS.find(x=>x.id===id);if(!c)continue;const p=K.power(id);for(const k in c.fx){if(k==="eg")continue;const v=c.fx[k];fx[k]=(fx[k]||0)+(k==="revive"?v:(v>0?v*p:v))}}}catch(e){console.warn("[RaidBuild] kartu",e)}
 let eg={},ds={};try{const t=EG&&EG.totals&&EG.totals(ids);if(t&&typeof t==="object")eg=t}catch(e){}
 try{const t=DS&&DS.totals&&DS.totals(ids);ds=(t&&typeof t==="object"&&("crit"in t||"aspd"in t||"mult"in t))?t:(DS&&DS.T)||{}}catch(e){ds={}}
 const pet={id:null,lv:0};
 try{if(P&&P.current&&P.PETS&&P.PETS[P.current]){pet.id=P.current;pet.lv=P.bond?P.bond.lvOf(pet.id):1}}catch(e){}
 const C=(P&&P.CFG)||{},m=pet.lv||0,on=k=>pet.id===k,pc=(k,f)=>on(k)&&C[k]?num(C[k][f])*m:0;
 const pt={fox:pc("fox","dmg"),wolfA:pc("wolf","aspd"),wolfM:pc("wolf","move"),crit:Math.min(.9,pc("spirit","crit")),critM:on("spirit")?num(C.spirit.mult,1.75):1,
  red:Math.min(.8,pc("turtle","red")),dodge:Math.min(.95,pc("bat","dodge")),dodgeInv:on("bat")?num(C.bat.inv,.4):0,slimeF:pc("slime","regen"),slimeP:pc("slime","pct"),
  owlP:pc("owl","pct"),owlE:on("owl")?num(C.owl.every,4):0,phxP:pc("phoenix","pct"),phxE:on("phoenix")?num(C.phoenix.every,20):0,
  slow:on("frost")?Math.min(num(C.frost.cap,.9),num(C.frost.slow)*m):0,vuln:pc("frost","vuln"),scDef:pc("scarab","def"),scHp:pc("scarab","hp")};
 const wp=(W&&W.equipped)?W.equipped(heroId):null,ea=wp&&wp.id==="ea";
 let hp=R(base.hp*(1+(fx.hp||0)));hp=R(hp+hp*pt.scHp);hp=Math.max(10,R(hp*((o&&o.hpMul)||CFG.hpMul)));
 const def=Math.max(0,base.def+(fx.def||0)+pt.scDef);
 const atk=base.atk*(1+(fx.atk||0))*(ea?1.12:1);
 const spdMul=(1+(fx.spd||0))*(1+pt.wolfM);
 return{heroId,base,hp,def,atk,spdMul,moveBonus:cl(base.speed/CFG.speedRef*spdMul-1,-.2,1.5),aspd:1+pt.wolfA+num(ds.aspd),regenE:base.regen*(1+(fx.regen||0)),
  revive:num(fx.revive),gold:num(fx.gold),ids,pet,pt,eg,ds:{crit:num(ds.crit),mult:num(ds.mult,1),aspd:num(ds.aspd)},weapon:wp,ea,magic:ea?.2:0,eaCrit:ea?.12:0,
  txt:{cards:ids.length,pet:pet.id?pet.id+" Lv."+pet.lv:"-",weapon:wp?wp.name:"-"}}}
/* ---------- state ---------- */
const X={on:false,st:null,S:null,projs:[],q:[],viz:[],e:0,skCd:0,wpCd:0,cmb:0,cmbT:0,owl:0,phx:0,shield:0,reviveUsed:false,resUsed:false,inv:0,dom:null,holy:null,clones:null,maho:null,vd:null,ph:0,sum:{dmg:0,heal:0,dodge:0,crit:0}};
const alive=S=>S.w?S.w.units.filter(u=>!u.dead&&u.hp>0&&!(u.spawnT>0)):[];
const nearest=(S,x,y,r,skip)=>{let b=null,d=r;for(const u of alive(S)){if(u===skip)continue;const k=hyp(u.x-x,u.y-y);if(k<d){d=k;b=u}}return b};
const fxT=(S,x,y,t,c)=>B()._int.fxText(S.w,x,y,t,c),fxR=(S,x,y,r,c,d)=>B()._int.fxRing(S.w,x,y,r,c,d),fxB=(S,x,y,c,n)=>B()._int.fxBurst(S.w,x,y,c,n);
function heal(S,t,a,silent){if(!t||t.dead||a<=0)return 0;const o=t.hp;t.hp=Math.min(t.maxHp,t.hp+a);const g=t.hp-o;if(g>0&&t===S.pt){P.gain(g*.4);X.sum.heal+=g;if(!silent)fxT(S,t.x,t.y-16,"+"+R(g),"#7dffa8")}return g}
function reset(){X.projs.length=0;X.q.length=0;X.viz.length=0;Object.assign(X,{e:60,skCd:0,wpCd:0,cmb:0,cmbT:0,owl:0,phx:0,shield:0,reviveUsed:false,resUsed:false,inv:0,dom:null,holy:null,clones:null,maho:null,vd:null,ph:0,sum:{dmg:0,heal:0,dodge:0,crit:0}})}
/* ---------- damage ke bandit (dengan efek build) ---------- */
function hit(S,u,mult,o){o=o||{};if(!u||u.dead||u.spawnT>0)return 0;const st=X.st,p=st.pt,eg=st.eg;let a=st.atk*mult*(o.magic?1+st.magic:1)*(X.dom?1.25:1);
 if(!o.dot){let cm=1,crit=false;
  if(p.crit&&Math.random()<p.crit){cm*=p.critM;crit=true}
  if(eg.xdmg&&Math.random()<eg.xdmg.c){cm*=1+eg.xdmg.m;crit=true}
  if(st.ds.crit&&Math.random()<st.ds.crit){cm*=st.ds.mult;crit=true}
  if(st.eaCrit&&Math.random()<st.eaCrit){cm*=1.5;crit=true}
  a*=cm;if(crit){X.sum.crit++;fxT(S,u.x+5,u.y-26,"CRIT","#d58cff")}}
 if(p.fox)a*=1+p.fox;{const bm=P.on&&P.mem[st.heroId];if(bm&&bm.buff>0)a*=1.3}if(p.vuln&&u.__slow>0)a*=1+p.vuln;if(u.__mark>0)a*=1.3;
 const hp0=u.hp;let n;
 if(!o.dot&&eg.exec&&!ELITE(u)&&u.hp/u.maxHp<eg.exec.v){n=B().damageUnit(S.w,u,u.hp+999,S.pt,{knock:o.kb})}
 else n=B().damageUnit(S.w,u,a,S.pt,{knock:o.dot?0:o.kb});
 X.sum.dmg+=n||0;if(o.dot||!n)return n;
 X.e=Math.min(100,X.e+2);if(!o.chain&&P.on){P.gain(n*.5);const mm=mem();if(mm)mm.ult=Math.min(100,mm.ult+4)}
 if(eg.steal)heal(S,S.pt,n*eg.steal.v,true);
 if(!u.dead){
  if(eg.burn&&Math.random()<eg.burn.c)u.__burn={t:eg.burn.dur||3,d:eg.burn.d,k:0};
  if(eg.slow&&Math.random()<eg.slow.c)slow(u,1-eg.slow.f,eg.slow.dur||2);
  if(eg.stun&&Math.random()<eg.stun.c&&!ELITE(u))u.__fz=Math.max(u.__fz||0,eg.stun.dur||1);
  if(eg.mark&&Math.random()<eg.mark.c)u.__mark=eg.mark.dur||4;
  if(p.slow)slow(u,p.slow,2)}
 return n}
function slow(u,f,t){u.bf=u.bf||{};u.bf.rbslow={t,spd:-cl(f,0,.9)};u.__slow=Math.max(u.__slow||0,t)}
function freeze(u,t){if(ELITE(u))t*=.6;u.__fz=Math.max(u.__fz||0,t)}
function area(S,x,y,r,cm,em,o){o=o||{};let n=0;const L=alive(S).map(u=>({u,d:hyp(u.x-x,u.y-y)})).filter(k=>k.d<=r+k.u.r).sort((a,b)=>a.d-b.d).slice(0,o.max||16);
 for(const{u,d}of L){const f=Math.min(1,d/(r+u.r));hit(S,u,(cm+(em-cm)*f)*(o.part||1),{magic:true,kb:o.kb==null?90:o.kb});n++;if(o.fz)freeze(u,o.fz);if(o.burn)u.__burn={t:o.burn.t,d:X.st.atk*o.burn.m,k:0}}return n}
const later=(t,fn)=>X.q.push({t,fn}),ring=(S,x,y,r,c,d)=>X.viz.push({x,y,r,c,t:0,d:d||.5});
/* ---------- awal / akhir ---------- */
function begin(S,w,e){const hid=(e&&e.ST&&e.ST.hero)||"assassin",st=resolve(hid);X.st=st;X.S=S;X.on=true;reset();
 const pt=S.pt;pt.maxHp=pt.hp=st.hp;pt.def=st.def;pt.heroId=hid;X.baseDef=st.def;
 const h=X.st.eg.shield?R(st.hp*X.st.eg.shield.v):0;X.shield=h;X.shieldMax=h;
 X.owl=st.pt.owlE;X.phx=st.pt.phxE;try{partyInit(S,hid)}catch(er){console.error("[RaidBuild] party",er)}return st}
function end(){try{partyEnd()}catch(er){}X.on=false;X.S=null;X.projs.length=0;X.q.length=0;X.viz.length=0;X.dom=X.holy=X.clones=X.maho=X.vd=null}
function wave(S){const st=X.st;if(!st)return;if(st.eg.shield){X.shield=R(st.hp*st.eg.shield.v);X.shieldMax=X.shield}
 if(st.eg.waveHeal)heal(S,S.pt,st.hp*st.eg.waveHeal.v);}
/* istirahat antar ronde (Phase 24): hero jatuh bangkit, semua hero pulih sebagian */
function rest(S,f){const pt=S.pt;if(!X.on||!pt)return;if(!pt.dead){pt.hp=Math.min(pt.maxHp,pt.hp+R(pt.maxHp*f));if(P.on)for(const id of P.ids){const m=P.mem[id];if(id===X.st.heroId||!m)continue;if(m.dead){m.dead=false;m.hr=f}else m.hr=Math.min(1,m.hr+f)}}}
/* ---------- serangan dasar hero ---------- */
function attack(S,e){return false}   /* Phase 22: serangan dasar = combat Dungeon lewat __raidCombat (implementasi lama dihapus) */
/* ---------- skill hero (U) ---------- */
function skill(S,e){return false}     /* Phase 22: skill hero = Hero.castSkill Dungeon (U) */
/* ---------- skill senjata (L) ---------- */
function weapon(S,e){return false}    /* Phase 22: skill senjata = __weaponsRt.cast Dungeon (R) */
/* ---------- tick per frame ---------- */
function tick(S,dt,e){if(!X.on||!X.st)return;partyTick(S,dt,e);tick0(S,dt,e)}
function tick0(S,dt,e){if(!X.on||!X.st)return;const st=X.st,pt=S.pt,p=st.pt,ST=e.ST;if(!pt)return;
 X.skCd=Math.max(0,X.skCd-dt);X.wpCd=Math.max(0,X.wpCd-dt);X.cmbT=Math.max(0,X.cmbT-dt);X.e=Math.min(100,X.e+st.regenE*dt);
 if(!pt.dead){
  const hf=p.slimeF+p.slimeP*pt.maxHp;if(hf)heal(S,pt,hf*dt,true);
  if(p.owlE){X.owl-=dt;if(X.owl<=0){X.owl=p.owlE;const w=[pt,...S.guards.filter(g=>!g.dead)].sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];heal(S,w,w.maxHp*p.owlP)}}
  if(p.phxE){X.phx-=dt;if(X.phx<=0){X.phx=p.phxE;heal(S,pt,pt.maxHp*p.phxP);for(const g of S.guards)heal(S,g,g.maxHp*p.phxP)}}
  if(st.moveBonus&&ST.moving&&S.roll<=0){const vx=ST.vx||0,vy=ST.vy||0,nx=ST.x+vx*st.moveBonus*dt,ny=ST.y+vy*st.moveBonus*dt;if(e.freeAt(nx,ST.y))ST.x=nx;if(e.freeAt(ST.x,ny))ST.y=ny;pt.x=ST.x;pt.y=ST.y}}
 let def=X.baseDef;if(X.holy&&hyp(pt.x-X.holy.x,pt.y-X.holy.y)<90)def*=1.15;pt.def=def;
 if(X.vd)pt.invuln=Math.max(pt.invuln,.2);
 /* status musuh: beku / burn / slow */
 for(const u of S.w.units){if(u.dead)continue;
  if(u.__fz>0){u.__fz-=dt;u.act=null;u.state="hurt";u.hurtT=.12;u.kx=u.ky=0}
  if(u.__slow>0)u.__slow-=dt;if(u.__mark>0)u.__mark-=dt;
  if(u.__burn&&u.__burn.t>0){u.__burn.t-=dt;u.__burn.k+=dt;if(u.__burn.k>=1){u.__burn.k-=1;hit(S,u,u.__burn.d/st.atk,{dot:true})}}}
 /* efek terjadwal */
 for(let i=X.q.length-1;i>=0;i--){const q=X.q[i];q.t-=dt;if(q.t<=0){X.q.splice(i,1);try{q.fn()}catch(er){console.error("[RaidBuild]",er)}}}
 for(let i=X.viz.length-1;i>=0;i--){X.viz[i].t+=dt;if(X.viz[i].t>=X.viz[i].d)X.viz.splice(i,1)}
 if(X.zone){X.zone.t-=dt;if(X.zone.t<=0)X.zone=null;else for(const u of alive(S))if(hyp(u.x-X.zone.x,u.y-X.zone.y)<110&&!(u.__burn&&u.__burn.t>2))u.__burn={t:3,d:st.atk*.35,k:0}}
 if(X.clones){const c=X.clones;c.t-=dt;c.k+=dt;if(c.k>=.7){c.k=0;for(let i=0;i<2;i++){const u=nearest(S,pt.x+(i?-14:14),pt.y,70);if(u){hit(S,u,.55,{kb:30});fxB(S,u.x,u.y-6,"#d4453b",3)}}}if(c.t<=0)X.clones=null}
 if(X.dom){const d=X.dom;d.t-=dt;d.k+=dt;if(!d.u||d.u.dead||d.t<=0){X.dom=null}else if(d.k>=1){d.k=0;if(!ELITE(d.u)&&d.u.hp/d.u.maxHp<.2)hit(S,d.u,99,{kb:0});else hit(S,d.u,.6,{kb:0})}}
 if(X.holy){const h=X.holy;h.t-=dt;h.k+=dt;if(h.k>=1){h.k=0;for(const g of[pt,...S.guards])if(hyp(g.x-h.x,g.y-h.y)<90)heal(S,g,g.maxHp*.05,true)}if(h.t<=0)X.holy=null}
 if(X.maho){const m=X.maho;m.t-=dt;m.k+=dt;if(m.k>=.8){m.k=0;let n=0;for(const u of alive(S).sort((a,b)=>hyp(a.x-pt.x,a.y-pt.y)-hyp(b.x-pt.x,b.y-pt.y))){if(hyp(u.x-pt.x,u.y-pt.y)>70)break;hit(S,u,1,{magic:true,kb:40});if(++n>=3)break}}if(m.t<=0)X.maho=null}}
/* ---------- damage masuk ke pemain (dipanggil w.onHit) ---------- */
function onHit(S,u,t,n){if(!X.on||t!==S.pt||!X.st)return;const p=X.st.pt;let refund=0,dodged=false;
 if(p.dodge&&Math.random()<p.dodge){refund=n;dodged=true}
 else{if(p.red)refund+=Math.round(n*p.red);let left=n-refund;if(X.shield>0&&left>0){const a=Math.min(X.shield,left);X.shield-=a;refund+=a}}
 if(refund<=0)return;t.hp=Math.min(t.maxHp,t.hp+refund);if(t.hp>0)t.dead=false;
 if(dodged){X.sum.dodge++;t.invuln=Math.max(t.invuln,p.dodgeInv||.4);fxT(S,t.x,t.y-24,"DODGE","#b48cff")}}
function revive(S){const st=X.st,pt=S.pt;if(!X.on||!st||!pt)return false;
 if(st.revive>0&&!X.reviveUsed){X.reviveUsed=true;pt.dead=false;pt.hp=Math.max(1,R(pt.maxHp*st.revive));pt.invuln=2;fxT(S,pt.x,pt.y-26,"PHOENIX FEATHER!","#ffc83d");return true}
 if(st.weapon&&st.weapon.id==="resurrection_staff"&&!X.resUsed){X.resUsed=true;pt.dead=false;pt.hp=Math.max(1,R(pt.maxHp*.6));pt.invuln=3;fxT(S,pt.x,pt.y-26,"RESURRECTION!","#7dffa8");return true}
 return autoSwap(S)}
/* ---------- gambar & HUD ---------- */
function draw(c,S){if(!X.on)return;
 for(const v of X.viz){const k=v.t/v.d;c.globalAlpha=1-k;c.strokeStyle=v.c;c.lineWidth=1.5;c.beginPath();c.arc(v.x,v.y,v.r*(.4+.6*k),0,TAU);c.stroke()}c.globalAlpha=1;
 if(X.holy){c.strokeStyle="rgba(255,242,168,.6)";c.beginPath();c.arc(X.holy.x,X.holy.y,90,0,TAU);c.stroke()}
 if(X.zone){c.strokeStyle="rgba(255,90,26,.6)";c.beginPath();c.arc(X.zone.x,X.zone.y,110,0,TAU);c.stroke()}
 if(X.dom&&X.dom.u&&!X.dom.u.dead){c.strokeStyle="rgba(212,69,59,.8)";c.beginPath();c.arc(X.dom.u.x,X.dom.u.y,24,0,TAU);c.stroke()}
 if(X.clones&&S.pt){c.fillStyle="rgba(212,69,59,.7)";c.fillRect(S.pt.x+12,S.pt.y-12,4,8);c.fillRect(S.pt.x-16,S.pt.y-12,4,8)}
 if(X.maho&&S.pt){c.fillStyle="rgba(125,255,168,.7)";c.fillRect(S.pt.x-24,S.pt.y-18,5,10)}
 if(X.shield>0&&S.pt){c.strokeStyle="rgba(255,200,60,.7)";c.beginPath();c.arc(S.pt.x,S.pt.y-6,9,0,TAU);c.stroke()}}
function hud(S){const st=X.st;if(!X.on||!st)return"";if(window.__raidCombat&&window.__raidCombat.active())return window.__raidCombat.hud();const k=st.base.sk,m=P.on?mem():null,ch=P.chain;return'<div class="bb">'+st.base.name+' \u00b7 Energi '+R(X.e)+'/100'+(X.shield>0?' \u00b7 Perisai '+R(X.shield):'')+'</div><div class="bar"><i style="width:'+X.e+'%;background:#c58cff"></i></div><div class="bb" style="font-size:10px">J '+k.n+(X.skCd>0?' ('+Math.ceil(X.skCd)+'s)':'')+(st.weapon?' \u00b7 R '+st.weapon.short+(X.wpCd>0?' ('+Math.ceil(X.wpCd)+'s)':''):'')+'</div>'+(m?'<div class="bb" style="font-size:10px">L ULT '+Math.floor(m.ult)+'% \u00b7 F CHAIN '+(ch.cd>0?Math.ceil(ch.cd)+'s':Math.floor(ch.g)+'%')+'</div>':'')}
function summary(S){const st=X.st;if(!st)return"";const p=st.pt;return"<hr style='border:0;border-top:1px solid #5a3f78;margin:8px 0'><span style='font-size:11px;opacity:.9'><b>Build: "+st.base.name+"</b> · HP "+st.hp+" · ATK "+R(st.atk)+" · DEF "+R(st.def)+"<br>Kartu "+st.txt.cards+" · Pet "+st.txt.pet+" · Senjata "+st.txt.weapon+"<br>Damage "+R(X.sum.dmg)+" · Crit "+X.sum.crit+" · Heal "+R(X.sum.heal)+(p.dodge?" · Dodge "+X.sum.dodge:"")+(st.gold?" · Bonus Gold kartu +"+R(st.gold*100)+"%":"")+"</span>"}
const goldMul=()=>X.on&&X.st?1+X.st.gold:1;
function snapshot(h){const s=resolve(h||(window.__townEnv&&window.__townEnv.ST.hero)||"assassin");return{hero:s.heroId,hp:s.hp,def:R(s.def*10)/10,atk:R(s.atk*10)/10,aspd:s.aspd,moveBonus:s.moveBonus,revive:s.revive,gold:s.gold,cards:s.ids,pet:s.pet,weapon:s.weapon&&s.weapon.id,egypt:Object.keys(s.eg),dessert:s.ds}}
function validate(){const issues=[],info={};for(const h of Object.keys(HERO)){try{const s=resolve(h);if(!(s.hp>0&&s.atk>0&&Number.isFinite(s.def)&&s.aspd>0))issues.push("stat tidak valid "+h);info[h]={hp:s.hp,atk:R(s.atk),def:s.def}}catch(e){issues.push("resolve "+h+": "+e.message)}}
 info.deps={cards:!!window.__cards,pets:!!window.__pets,weapons:!!(window.__weapons&&window.__weapons.equipped),egypt:!!(window.__egypt&&window.__egypt.totals),dessert:!!window.__dessert};return{ok:!issues.length,issues,info}}
/* ---------- PHASE 17: SINKRON MEKANIK DUNGEON — party tag team · chain (F) · ultimate (L) · ganti hero (Q/E/Tab/1-3) ---------- */
HERO.seele={...HERO.assassin,name:"Seele"};HERO.bronya={...HERO.mage,name:"Bronya"};
const DEFPARTY=["assassin","healer","mage"],SW_CD=2.5,CHAIN_SEL=3,CHAIN_CD=10,partyList=()=>{let l=[];try{l=window.__roster.party().filter(i=>HERO[i])}catch(e){}return(l.length?l:DEFPARTY).slice(0,4)};
const PNAME={seele:"Seele",bronya:"Bronya",assassin:"Assassin",healer:"Healer",mage:"Mage",gilgamesh:"Gilgamesh"},PCOL={seele:"#7a5cff",bronya:"#4fe8c4",assassin:"#d4453b",healer:"#7dffa8",mage:"#ff9a3c",gilgamesh:"#f2c14e"},MSLOW={seele:.4,bronya:.6,assassin:.4,mage:.55,healer:.6,gilgamesh:.55};
const P={on:false,mem:{},ids:DEFPARTY.slice(),chain:{g:0,cd:0,sel:0},allDown:false,noGain:false};
const partyBuff=sec=>{for(const k of P.ids){const o=P.mem[k];if(o&&!o.dead)o.buff=Math.max(o.buff||0,sec)}};
P.gain=v=>{if(P.on&&!P.noGain&&v>0)P.chain.g=Math.min(100,P.chain.g+v)};
const penv=()=>window.__townEnv,mem=()=>P.mem[X.st.heroId];
let HUD=null,hudKey="";
function partyInit(S,hid){P.on=true;P.mem={};P.allDown=false;P.noGain=false;P.chain={g:0,cd:0,sel:0};const pl=partyList();P.ids=pl.includes(hid)?pl:[hid].concat(pl).slice(0,4);
 for(const id of P.ids){const st=id===X.st.heroId?X.st:resolve(id);P.mem[id]={st,hr:1,e:60,ult:0,skCd:0,wpCd:0,swCd:0,buff:0,dead:false}}}
function partyEnd(){P.on=false;P.mem={};if(HUD){HUD.remove();HUD=null;hudKey=""}}
function partyHeal(S,f){for(const id of P.ids){const m=P.mem[id];if(id!==X.st.heroId&&m&&!m.dead)m.hr=Math.min(1,m.hr+f)}}
/* ganti hero (tag team): HP / energi / cooldown tiap hero tersimpan; switch attack hanya bila cooldown 2.5 dtk habis (sama dgn dungeon) */
function swapHero(S,id,o){o=o||{};const pt=S&&S.pt,e=o.e||penv();if(!P.on||!pt||!e||!P.mem[id]||id===X.st.heroId)return false;
 const cur=mem(),m=P.mem[id];if(m.dead)return false;
 cur.hr=pt.maxHp>0?cl(pt.hp/pt.maxHp,0,1):0;cur.e=X.e;cur.skCd=X.skCd;cur.wpCd=X.wpCd;const prev=X.st.heroId;
 X.st=m.st;X.baseDef=m.st.def;pt.maxHp=m.st.hp;pt.hp=Math.max(1,R(m.hr*m.st.hp));pt.def=m.st.def;pt.heroId=id;pt.dead=false;
 X.e=m.e;X.skCd=m.skCd;X.wpCd=m.wpCd;X.cmb=0;X.cmbT=0;X.owl=m.st.pt.owlE;X.phx=m.st.pt.phxE;
 if(e.ST&&e.ST.hero!==id)e.ST.hero=id;
 if(!o.silent&&(m.swCd||0)<=0)switchAttack(S,id,prev,e);
 return true}
function switchAttack(S,id,prev,e){const pt=S.pt,m=P.mem[id],ST=e.ST;m.swCd=SW_CD;pt.invuln=Math.max(pt.invuln,.35);
 if((id==="assassin"||id==="seele")){const t=nearest(S,pt.x,pt.y,95),a=t?Math.atan2(t.y-pt.y,t.x-pt.x):(ST.face>0?0:Math.PI);
  for(const u of alive(S)){const dx=u.x-pt.x,dy=u.y-pt.y,al=dx*Math.cos(a)+dy*Math.sin(a),pp=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a));if(al>-4&&al<58&&pp<u.r+9)hit(S,u,1.7,{kb:130})}
  const nx=ST.x+Math.cos(a)*30,ny=ST.y+Math.sin(a)*30;if(e.freeAt(nx,ny)){ST.x=nx;ST.y=ny;pt.x=nx;pt.y=ny}
  ring(S,pt.x,pt.y,30,"#ff6b5e",.3);fxT(S,pt.x,pt.y-30,"SHADOW STEP!","#ff6b5e")}
 else if(id==="mage"){ring(S,pt.x,pt.y,34,"#ff9a3c",.4);area(S,pt.x,pt.y,34,1.4,1.4,{kb:170,max:12});fxT(S,pt.x,pt.y-30,"NOVA!","#ff9a3c")}
 else{ring(S,pt.x,pt.y,30,"#fff2a8",.4);area(S,pt.x,pt.y,30,.9,.9,{kb:120,max:12});const p=P.mem[prev];if(p&&!p.dead)p.hr=Math.min(1,p.hr+.12);fxT(S,pt.x,pt.y-30,"HOLY PULSE!","#7dffa8")}}
/* hero jatuh -> otomatis diganti hero hidup berikutnya (tanpa hukuman); semua jatuh -> bangkit 3 dtk seperti sebelumnya */
function autoSwap(S){if(!P.on||!S.pt)return false;const pt=S.pt,cur=mem();cur.dead=true;cur.hr=0;
 const nx=P.ids.find(k=>k!==X.st.heroId&&!P.mem[k].dead);if(!nx){P.allDown=true;return false}
 if(!swapHero(S,nx,{silent:true,e:penv()}))return false;pt.dead=false;pt.invuln=Math.max(pt.invuln,1.5);fxT(S,pt.x,pt.y-30,"GANTI! "+(PNAME[nx]||nx),"#ffd27a");return true}
function pickIdx(S,e,i){if(!P.on||!S||!S.pt)return false;if(P.chain.sel>0)return chainPick(S,e,i);const id=P.ids[i];if(!id)return false;return swapHero(S,id,{e})}
function cycle(S,e,d){if(!P.on||!S||!S.pt||P.chain.sel>0)return false;const n=P.ids.length;let i=P.ids.indexOf(X.st.heroId);for(let k=0;k<n;k++){i=(i+d+n)%n;if(!P.mem[P.ids[i]].dead)return swapHero(S,P.ids[i],{e})}return false}
/* ---------- CHAIN ATTACK (F): gauge 100% -> pilih hero 1/2/3 dalam 3 dtk ---------- */
function chainOpen(S,e){const ch=P.chain,pt=S&&S.pt;if(!P.on||!pt||pt.dead||(S.mode!=="active"&&S.mode!=="warning"))return false;
 if(ch.sel>0){ch.sel=0;fxT(S,pt.x,pt.y-30,"Chain dibatalkan","#9ab");return false}
 if(ch.g<100){fxT(S,pt.x,pt.y-30,"Chain "+Math.floor(ch.g)+"%","#9ab");return false}
 if(ch.cd>0){fxT(S,pt.x,pt.y-30,"Chain cooldown "+Math.ceil(ch.cd)+"s","#9ab");return false}
 if(!alive(S).length){fxT(S,pt.x,pt.y-30,"Tidak ada musuh","#9ab");return false}
 if(!P.ids.some(k=>k!==X.st.heroId&&!P.mem[k].dead)){fxT(S,pt.x,pt.y-30,"Butuh karakter lain","#9ab");return false}
 ch.sel=CHAIN_SEL;fxT(S,pt.x,pt.y-34,"CHAIN! Pilih 1-"+P.ids.length,"#ffd27a");return true}
function chainPick(S,e,idx){const id=P.ids[idx],ch=P.chain,pt=S.pt,m=P.mem[id];
 if(!m||m.dead){fxT(S,pt.x,pt.y-30,"Karakter tidak tersedia","#9ab");return false}
 if(id===X.st.heroId){fxT(S,pt.x,pt.y-30,"Pilih karakter lain","#9ab");return false}
 ch.sel=0;ch.g=0;ch.cd=CHAIN_CD;swapHero(S,id,{silent:true,e});pt.invuln=Math.max(pt.invuln,.8);chainStrike(S,id);return true}
function chainStrike(S,id){const pt=S.pt,L=alive(S);S.flash=.2;ring(S,pt.x,pt.y,28,PCOL[id]||"#fff",.5);
 if((id==="assassin"||id==="seele")){L.sort((a,b)=>hyp(a.x-pt.x,a.y-pt.y)-hyp(b.x-pt.x,b.y-pt.y));for(const u of L.slice(0,5)){ring(S,u.x,u.y,18,id==="seele"?"#8b4dff":"#ff6b5e",.3);hit(S,u,3,{kb:160,chain:1})}fxT(S,pt.x,pt.y-34,"SHADOW CHAIN!",id==="seele"?"#8b4dff":"#ff6b5e")}
 else if(id==="mage"||id==="gilgamesh"){const gl=id==="gilgamesh",c1=gl?"#f2c14e":"#ff9a3c",c2=gl?"#fff0a0":"#ffe08a";let c=null,b=-1;for(const u of L){const n=L.filter(o=>hyp(o.x-u.x,o.y-u.y)<46).length;if(n>b){b=n;c=u}}
  if(c){ring(S,c.x,c.y,46,c1,.6);ring(S,c.x,c.y,28,c2,.4);for(const u of L)hit(S,u,hyp(c.x-u.x,c.y-u.y)<=46+u.r?3.4:1.4,{magic:true,kb:150,chain:1})}fxT(S,pt.x,pt.y-34,gl?"GATE CHAIN!":"METEOR CHAIN!",c1)}
 else{ring(S,pt.x,pt.y,56,"#fff2a8",.55);for(const u of L)if(hyp(u.x-pt.x,u.y-pt.y)<56+u.r)hit(S,u,2.2,{magic:true,kb:150,chain:1});
  P.noGain=true;for(const g of[pt].concat(S.guards))heal(S,g,g.maxHp*.25);partyHeal(S,.25);P.noGain=false;partyBuff(6);fxT(S,pt.x,pt.y-34,"HOLY CHAIN!","#7dffa8")}}
/* ---------- ULTIMATE (L): gauge ult hero aktif (+4 per hit) ---------- */
function ultimate(S,e){return false}  /* Phase 22: ultimate = __tag.ultimate Dungeon (L) */
/* ---------- tick party: sinkron hero aktif, regen cadangan, tahan-serang (Spasi), perlambatan gerak saat menyerang ---------- */
function partyTick(S,dt,e){const pt=S.pt,ST=e.ST;if(!P.on||!pt)return;const id=X.st.heroId,m=mem();for(const k of P.ids){const o=P.mem[k];if(o&&o.buff>0)o.buff=Math.max(0,o.buff-dt)}
 m.hr=pt.maxHp>0?cl(pt.hp/pt.maxHp,0,1):0;m.e=X.e;m.skCd=X.skCd;m.wpCd=X.wpCd;m.dead=!!pt.dead;m.swCd=Math.max(0,(m.swCd||0)-dt);
 if(!pt.dead&&P.allDown){P.allDown=false;for(const k of P.ids)if(k!==id&&P.mem[k].dead){P.mem[k].dead=false;P.mem[k].hr=.35}}
 for(const k of P.ids){if(k===id)continue;const o=P.mem[k];o.skCd=Math.max(0,o.skCd-dt);o.wpCd=Math.max(0,o.wpCd-dt);o.swCd=Math.max(0,(o.swCd||0)-dt);if(!o.dead)o.e=Math.min(100,o.e+(o.st.regenE||7)*dt)}
 const ch=P.chain;ch.cd=Math.max(0,ch.cd-dt);if(ch.sel>0){ch.sel-=dt;if(ch.sel<=0){ch.sel=0;fxT(S,pt.x,pt.y-30,"Chain dibatalkan","#9ab")}}
 if(ST.hero&&ST.hero!==id&&!swapHero(S,ST.hero,{e}))ST.hero=id;          /* Tab / E dari kota juga mengganti hero */
 const nav=window.__townNav,live=(S.mode==="active"||S.mode==="warning")&&!pt.dead&&!(nav&&nav.inside);
 partyHud(S)}
function partyCss(){if(document.getElementById("raid-party-css"))return;const s=document.createElement("style");s.id="raid-party-css";
 s.textContent="#raid-party{position:fixed;left:8px;top:calc(env(safe-area-inset-top,0px) + 46px);z-index:100002;display:none;gap:4px;flex-wrap:wrap;max-width:min(94vw,330px);font:700 10px/1.15 ui-monospace,Menlo,monospace;color:#ffe9b8;text-shadow:1px 1px 0 #000}#raid-party .rp,#raid-party .rb{padding:3px 5px;min-width:52px;border:1px solid #5a3f78;background:rgba(20,10,34,.84);border-radius:4px;text-align:center;touch-action:manipulation;user-select:none;cursor:pointer}#raid-party .rp.a{border-color:#ffd27a;box-shadow:0 0 6px #ffd27a99}#raid-party .rp.x{opacity:.35}#raid-party .rp.p,#raid-party .rb.y{border-color:#ffd27a;animation:rpp .4s infinite alternate}#raid-party i{display:block;height:3px;margin-top:2px;background:#3a1a1a}#raid-party u{display:block;height:3px;text-decoration:none}@keyframes rpp{to{background:rgba(120,80,20,.92)}}";document.head.appendChild(s)}
function partyHud(S){const nav=window.__townNav,on=P.on&&(S.mode==="active"||S.mode==="warning")&&!(nav&&nav.inside);
 if(!HUD){if(!on)return;partyCss();HUD=document.createElement("div");HUD.id="raid-party";document.body.appendChild(HUD);
  HUD.addEventListener("pointerdown",ev=>{const b=ev.target.closest("[data-a]");if(!b)return;ev.preventDefault();ev.stopPropagation();const a=b.dataset.a,e=penv();try{if(a==="chain")chainOpen(S,e);else if(a==="ult")ultimate(S,e);else pickIdx(S,e,+a)}catch(x){console.error(x)}})}
 const v=on?"flex":"none";if(HUD.style.display!==v)HUD.style.display=v;if(!on)return;
 const ch=P.chain,am=mem();let h="";
 P.ids.forEach((id,i)=>{const m=P.mem[id],a=id===X.st.heroId,hr=a&&S.pt?cl(S.pt.hp/S.pt.maxHp,0,1):m.hr;
  h+='<div class="rp'+(a?" a":"")+(m.dead?" x":"")+(ch.sel>0&&!a&&!m.dead?" p":"")+'" data-a="'+i+'">'+(i+1)+" "+(PNAME[id]||id)+'<i><u style="width:'+Math.round(hr*100)+"%;background:"+(PCOL[id]||"#6ad07a")+'"></u></i></div>'});
 h+='<div class="rb'+(ch.g>=100&&ch.cd<=0?" y":"")+'" data-a="chain">CHAIN (F)<br>'+(ch.sel>0?"Pilih 1-"+P.ids.length:ch.cd>0?Math.ceil(ch.cd)+"s":Math.floor(ch.g)+"%")+'</div>';
 h+='<div class="rb'+(am&&am.ult>=100?" y":"")+'" data-a="ult">ULT (L)<br>'+Math.floor(am?am.ult:0)+"%</div>";
 if(h!==hudKey){HUD.innerHTML=h;hudKey=h}}

window.__raidBuild={rest,party:P,swap:swapHero,chainOpen,chainPick:pickIdx,pick:pickIdx,cycle,ultimate,CFG,resolve,snapshot,validate,begin,end,wave,attack,skill,weapon,tick,onHit,revive,draw,hud,summary,goldMul,get on(){return X.on},_X:X,version:"17-dungeon-sync"};
})();
});

/* >>> blok #55 [town-combat] */
HC.add(55,"town-combat",function(){
/* ===== TOWN HUB COMBAT — PHASE 1: BASIC ATTACK DUNGEON + STAT HERO BUILD =====
   Serangan dasar hero di Town Hub memakai parameter & rumus Dungeon yang sama (combo melee assassin, proyektil mage/healer/gilgamesh, windup, cooldown,
   aim-assist, lunge, arc/range hit detection, damage = ATK*mult*100/(100+DEF*4) ±8%, crit pet/kartu/Ea). Stat (HP, ATK, DEF, aspd, speed) dibaca dari
   __raidBuild.resolve(hero,{hpMul:1}) = Hero Build (kartu, pet, senjata) TANPA skala raid. Tidak mengubah dungeon/save/localStorage.
   Kontrol: J (tahan) atau tombol ATK (sentuh). Target uji: 3 Training Dummy di dekat spawn. Nonaktif saat di dalam bangunan, dialog/layanan, dan raid aktif (raid punya combat sendiri).
   API: window.__townCombat = { state, stats(), addTarget(t), validate() }
   PHASE 2: hook kecil untuk modul Skill/Ultimate (hit/busy/alive/hooks diekspor; hit() menerima angle/st/heavy/att; gain energi+ULT per hit non-heavy). */
(()=>{"use strict";
const TN=window.__town,NP=window.__townNpc,NV=window.__townNav,RB=window.__raidBuild;
if(!TN||!NP||!NV||!RB||window.__townCombat){console.warn("[TownCombat] prasyarat tidak lengkap");return}
const ENV=()=>window.__townEnv,hyp=Math.hypot,R=Math.round,TAU=Math.PI*2;
const WINDUP={seele:.06,bronya:.12,assassin:.06,mage:.12,healer:.15,gilgamesh:.12},MSLOW={seele:.4,bronya:.6,assassin:.4,mage:.55,healer:.6,gilgamesh:.55};
const C={on:false,hero:null,st:null,hp:1,maxHp:1,atkT:0,cmb:0,cmbT:0,pend:null,keys:{},touch:false,targets:[],projs:[],fx:[],nums:[],t:0,rs:0,mem:{},inited:false,sum:{hits:0,dmg:0},hooks:{}};
const DMG=(a,d,m)=>Math.max(1,R(a*m*(100/(100+d*4))*(.92+Math.random()*.16)));
const raidOn=()=>{const s=window.__townRaid&&window.__townRaid._S;return !!(s&&s.w&&(s.mode==="active"||s.mode==="warning")&&!(window.__raidCombat&&window.__raidCombat.active()))};   /* Phase 22: raid memakai combat ini lewat adapter (__raidCombat) */
const mineZone=()=>{const u=window.__undergroundMine;return !!(u&&u.combatOn&&u.combatOn())};   /* Tambang Bawah Tanah: combat Town aktif di dalam tambang (maps/underground.js blok #87) */
const busy=()=>{const e=ENV();return !e||!e.running||(NV.inside&&!mineZone())||NV.locked||raidOn()||(C.hooks.blocked&&C.hooks.blocked())||(window.__townDialogue&&window.__townDialogue.active)||(window.__townServices&&window.__townServices.active)};
const alive=()=>{const m=mineZone();return C.targets.filter(t=>!t.dead&&!!t.mine===m)};
function refresh(h){const e=ENV();h=h||e.ST.hero;if(C.hero&&C.mem[C.hero])C.mem[C.hero]=C.hp/C.maxHp;
 const st=RB.resolve(h,{hpMul:1});const same=C.hero===h;C.st=st;C.maxHp=st.hp;
 C.hp=same?Math.min(C.hp,st.hp):Math.max(1,R((C.mem[h]==null?1:C.mem[h])*st.hp));C.hero=h;C.cmb=0;C.cmbT=0;C.pend=null;C.atkT=0;hud(true)}
/* ---------- target ---------- */
function mkDummy(x,y){return{x,y,hx:x,hy:y,r:6,def:0,maxHp:400,hp:400,kx:0,ky:0,flash:0,dead:false,rt:0,dummy:true}}
function place(){/* Phase26: area latihan khusus di pojok kanan-bawah peta */
 for(const[x,y]of window.__trainSpot.dummies)C.targets.push(mkDummy(x,y));C.inited=true}
function dmgNum(x,y,t,c){C.nums.push({x,y,t:String(t),c:c||"#fff",a:0})}
/* ---------- damage (efek build = sama dengan dungeon: Flame Fox, crit pet/Egypt/Dessert/Ea) ---------- */
function hit(u,mult,o){o=o||{};if(u.__raid&&C.hooks.raidHit)return C.hooks.raidHit(u,mult,o);const st=o.st||C.st,p=st.pt,eg=st.eg;let m=mult,cm=1,crit=false;
 if(p.crit&&Math.random()<p.crit){cm*=p.critM;crit=true}
 if(eg.xdmg&&Math.random()<eg.xdmg.c){cm*=1+eg.xdmg.m;crit=true}
 if(st.ds.crit&&Math.random()<st.ds.crit){cm*=st.ds.mult;crit=true}
 if(st.eaCrit&&Math.random()<st.eaCrit){cm*=1.5;crit=true}
 m*=cm*(1+(p.fox||0))*(o.magic?1+st.magic:1);
 if(C.hooks.mult)m*=C.hooks.mult(u,o);
 const n=DMG(st.atk,u.def||0,m);u.hp=Math.max(0,u.hp-n);u.flash=1;
 const a=o.angle!=null?o.angle:Math.atan2(u.y-ENV().ST.y,u.x-ENV().ST.x),k=o.kb||0;u.kx+=Math.cos(a)*k*.9;u.ky+=Math.sin(a)*k*.9;
 C.sum.hits++;C.sum.dmg+=n;dmgNum(u.x+(Math.random()*8-4),u.y-16,crit?n+"!":n,crit?"#d58cff":"#fff");
 if(!o.heavy&&!o.noGain&&C.hooks.gain)C.hooks.gain(u,n,o);
 if(u.onHit)u.onHit(n);if(u.hp<=0&&!u.dead){u.dead=true;u.rt=3;if(u.onDie)u.onDie()}return n}
/* ---------- serangan dasar (mirror Hero.startAttack/updateAttack/performMelee/performRanged) ---------- */
function aim(S,at){let a=S.face>0?0:Math.PI;const mv=S.moving&&(S.vx||S.vy);if(mv)a=Math.atan2(S.vy,S.vx);
 const range=at.type==="melee"?56:at.range;let b=null,d=range;for(const u of alive()){const k=hyp(u.x-S.x,u.y-S.y);if(k<d){d=k;b=u}}
 return b?Math.atan2(b.y-S.y,b.x-S.x):a}
function start(){const e=ENV(),S=e.ST,at=C.st.base.at,asp=C.st.aspd,a=aim(S,at);if(Math.cos(a)!==0)S.face=Math.cos(a)>=0?1:-1;
 if(at.type==="melee"){C.cmb=C.cmbT>0?(C.cmb+1)%at.combo.length:0;const c=at.combo[C.cmb];C.pend={t:0,w:.06/asp,dir:a,c,melee:true};C.atkT=c.dur*.85/asp;C.cmbT=c.dur+.65;
  const L=c.lunge*.09,nx=S.x+Math.cos(a)*L,ny=S.y+Math.sin(a)*L;if(e.freeAt(nx,S.y))S.x=nx;if(e.freeAt(S.x,ny))S.y=ny}
 else{C.cmb=0;C.pend={t:0,w:(WINDUP[C.hero]||.12)/asp,dir:a,c:at};C.atkT=at.cd/asp}}
function perform(p){const S=ENV().ST,a=p.dir,c=p.c;
 if(p.melee){if((C.hero==="assassin"||C.hero==="seele"))((C.hero==="seele"?window.__seeleFx:window.__sinFx)&&(C.hero==="seele"?window.__seeleFx:window.__sinFx).slash(C,S.x+Math.cos(a)*5,S.y-5+Math.sin(a)*5,a,c.range*.9,c.arc,C.cmb===2));C.fx.push({k:"slash",x:S.x+Math.cos(a)*5,y:S.y-5+Math.sin(a)*5,a,r:c.range*.85,arc:c.arc,t:0,d:(C.hero==="assassin"||C.hero==="seele")?.4:.18,col:C.cmb===2?"#ffd27a":"#fff",w:C.cmb===2?4:3});
  for(const u of alive()){const d=hyp(u.x-S.x,u.y-S.y);if(d>c.range+u.r)continue;let da=Math.atan2(u.y-S.y,u.x-S.x)-a;while(da>Math.PI)da-=TAU;while(da<-Math.PI)da+=TAU;if(Math.abs(da)<=c.arc/2||d<10)hit(u,c.m,{kb:c.kb})}}
 else C.projs.push({x:S.x+Math.cos(a)*6,y:S.y-4+Math.sin(a)*6,a,sp:c.speed,range:c.range,hitR:c.hitR||3,m:c.m,kb:c.kb||40,splash:c.splash,col:c.color||"#fff",d:0})}
function tick(dt){const e=ENV(),S=e.ST;C.t+=dt;
 for(const u of C.targets){u.flash=Math.max(0,u.flash-dt*6);if(Math.abs(u.kx)+Math.abs(u.ky)>1){const nx=u.x+u.kx*dt,ny=u.y+u.ky*dt;if(e.freeAt(nx,u.y))u.x=nx;if(e.freeAt(u.x,ny))u.y=ny;const f=Math.exp(-9*dt);u.kx*=f;u.ky*=f}else{u.kx=u.ky=0;if(u.dummy&&!u.dead){u.x+=(u.hx-u.x)*Math.min(1,dt*3);u.y+=(u.hy-u.y)*Math.min(1,dt*3)}}
  if(u.dead){u.rt-=dt;if(u.rt<=0&&u.dummy){u.dead=false;u.hp=u.maxHp;u.x=u.hx;u.y=u.hy}}}
 for(let i=C.fx.length-1;i>=0;i--){C.fx[i].t+=dt;if(C.fx[i].t>=C.fx[i].d)C.fx.splice(i,1)}
 for(let i=C.nums.length-1;i>=0;i--){const n=C.nums[i];n.a+=dt;n.y-=dt*14;if(n.a>.8)C.nums.splice(i,1)}
 if(busy()){C.pend=null;hud();return}
 if(!C.inited)place();
 if(S.hero!==C.hero||!C.st)refresh();else if((C.rs+=dt)>3){C.rs=0;const f=C.hp/C.maxHp;C.st=RB.resolve(C.hero,{hpMul:1});C.maxHp=C.st.hp;C.hp=Math.max(1,R(f*C.maxHp))}
 C.atkT=Math.max(0,C.atkT-dt);C.cmbT=Math.max(0,C.cmbT-dt);
 C.hp=Math.min(C.maxHp,C.hp+(C.hooks.raidSync?0:((C.st.pt.slimeF+C.st.pt.slimeP*C.maxHp)||0)*dt));
 if(C.hooks.tick)C.hooks.tick(dt);
 if(C.pend){C.pend.t+=dt;if(C.pend.t>=C.pend.w){const p=C.pend;C.pend=null;perform(p)}}
 if(!C.hooks.dungeonAtk&&(C.keys.KeyJ||C.touch)&&C.atkT<=0&&!C.pend)start();   /* Phase 20: serangan dasar dijalankan combat Dungeon (town-hero-anim); start() Town hanya fallback */
 if(C.atkT>0&&S.moving){const k=(MSLOW[C.hero]||.55)-1,nx=S.x+(S.vx||0)*k*dt,ny=S.y+(S.vy||0)*k*dt;if(e.freeAt(nx,S.y))S.x=nx;if(e.freeAt(S.x,ny))S.y=ny}
 for(let i=C.projs.length-1;i>=0;i--){const q=C.projs[i],s=q.sp*dt;q.x+=Math.cos(q.a)*s;q.y+=Math.sin(q.a)*s;q.d+=s;let gone=q.d>=q.range||!e.freeAt(q.x,q.y+6);
  if(!gone)for(const u of alive())if(hyp(u.x-q.x,(u.y-6)-q.y)<=q.hitR+u.r+2){hit(u,q.m,{kb:q.kb,magic:false});if(q.splash)for(const o of alive())if(o!==u&&hyp(o.x-u.x,o.y-u.y)<=(q.splash.r||q.splash.radius)+o.r)hit(o,q.m*q.splash.m,{kb:20});C.fx.push({k:"burst",x:q.x,y:q.y,t:0,d:.2,col:q.col});gone=true;break}
  if(gone)C.projs.splice(i,1)}
 hud()}
/* ---------- gambar ---------- */
function drawT(c,u,ox,oy){c.save();c.translate(-ox,-oy);const a=u.dead?Math.max(0,u.rt/3):1;c.globalAlpha=a;c.fillStyle="rgba(8,4,16,.45)";c.beginPath();c.ellipse(u.x,u.y+1,6,2,0,0,TAU);c.fill();
 c.fillStyle="#5a3a22";c.fillRect(R(u.x)-1,R(u.y)-14,2,14);c.fillStyle=u.flash>0?"#fff":"#c9a56a";c.fillRect(R(u.x)-5,R(u.y)-16,10,10);c.fillStyle="#d4453b";c.fillRect(R(u.x)-3,R(u.y)-14,6,6);c.fillStyle="#fff";c.fillRect(R(u.x)-1,R(u.y)-12,2,2);
 if(!u.dead&&u.hp<u.maxHp){c.fillStyle="#000";c.fillRect(R(u.x)-8,R(u.y)-21,16,3);c.fillStyle="#d4453b";c.fillRect(R(u.x)-7,R(u.y)-20,14*u.hp/u.maxHp,1)}c.restore()}
function drawFx(c,ox,oy){c.save();c.translate(-ox,-oy);
 window.__sinFx&&window.__sinFx.draw(c,C);window.__seeleFx&&window.__seeleFx.draw(c,C);
 for(const f of C.fx){const k=f.t/f.d;c.globalAlpha=1-k;if(f.k==="slash"){c.strokeStyle=f.col;c.lineWidth=f.w;c.beginPath();c.arc(f.x,f.y,f.r*(.6+.4*k),f.a-f.arc/2,f.a+f.arc/2);c.stroke()}else{c.fillStyle=f.col;c.beginPath();c.arc(f.x,f.y,2+k*6,0,TAU);c.fill()}}
 c.globalAlpha=1;for(const q of C.projs){c.fillStyle=q.col;c.beginPath();c.arc(q.x,q.y,2.2,0,TAU);c.fill();c.fillStyle="rgba(255,255,255,.7)";c.fillRect(q.x-1,q.y-1,2,2)}
 c.font="bold 7px monospace";c.textAlign="center";for(const n of C.nums){c.globalAlpha=Math.max(0,1-n.a/.8);c.fillStyle="#000";c.fillText(n.t,n.x+.5,n.y+.5);c.fillStyle=n.c;c.fillText(n.t,n.x,n.y)}if(C.hooks.draw)try{C.hooks.draw(c,ox,oy)}catch(er){console.error("[TownSkill]",er)}c.restore()}
const ovVis=NP.visible;NP.visible=function(ox,oy,vw,vh){const L=ovVis.apply(this,arguments);if(!L||busy())return L;
 let any=false;for(const u of C.targets){if(u.__raid||u.mine||u.x<ox-20||u.x>ox+vw+20||u.y<oy-30||u.y>oy+vh+20)continue;u.__cmb=true;L.push(u);any=true}
 if(any||C.fx.length||C.projs.length||C.nums.length||(C.hooks.active&&C.hooks.active())){(C.fxEnt||(C.fxEnt={x:0,y:1e9,__cmbfx:true,type:"cmb"}));L.push(C.fxEnt)}
 if(any||C.fxEnt)L.sort((a,b)=>a.y-b.y);return L};
const ovDraw=NP.draw;NP.draw=function(c,n,t,ox,oy){if(n.__cmbfx){drawFx(c,ox,oy);return}if(n.__cmb){drawT(c,n,ox,oy);return}return ovDraw.apply(this,arguments)};
const ovUpd=NP.update;NP.update=function(dt,t){ovUpd.apply(this,arguments);try{tick(dt)}catch(er){console.error("[TownCombat]",er)}};
/* ---------- HUD (HP/ATK/DEF dari build) + tombol sentuh ---------- */
let H=null,hk="";
function hud(force){const show=!busy()&&C.st;if(!H){if(!show)return;const s=document.createElement("style");s.textContent="#tc-hud{position:fixed;left:8px;bottom:calc(env(safe-area-inset-bottom,0px) + 8px);z-index:100001;font:700 10px/1.3 ui-monospace,Menlo,monospace;color:#ffe9b8;text-shadow:1px 1px 0 #000;background:rgba(20,10,34,.84);border:1px solid #5a3f78;border-radius:4px;padding:4px 6px;pointer-events:none;min-width:120px}#tc-hud i{display:block;height:5px;background:#000;margin-top:2px}#tc-hud b{display:block;height:100%;background:#d4453b}#tc-atk{position:fixed;right:calc(env(safe-area-inset-right,0px) + 16px);bottom:calc(env(safe-area-inset-bottom,0px) + 24px);z-index:100001;width:72px;height:72px;border-radius:50%;border:3px solid #120b1e;background:#f2c14ed1;color:#120b1e;font:800 14px ui-monospace,monospace;touch-action:none;user-select:none}#tc-atk.d{filter:brightness(1.25);transform:scale(.94)}";document.head.appendChild(s);
  H=document.createElement("div");H.id="tc-hud";document.body.appendChild(H);const b=document.createElement("button");b.id="tc-atk";b.type="button";b.textContent="ATK";H.after(b);H.__b=b;
  const dn=ev=>{ev.preventDefault();ev.stopPropagation();C.touch=true;b.classList.add("d")},up=()=>{C.touch=false;b.classList.remove("d")};b.addEventListener("pointerdown",dn);b.addEventListener("pointerup",up);b.addEventListener("pointercancel",up);b.addEventListener("pointerleave",up)}
 H.style.display=show?"block":"none";H.__b.style.display=show&&matchMedia("(pointer:coarse)").matches?"block":"none";if(!show){C.touch=false;return}
 const st=C.st,k=[C.hero,R(C.hp),C.maxHp,R(st.atk),R(st.def)].join();if(k===hk&&!force)return;hk=k;
 const pr=C.hp/C.maxHp,col=pr>.5?"#6fd36a":pr>.25?"#e8b04a":"#d4453b";H.innerHTML="<div class='tn'><span>"+st.base.name+"</span><span>"+R(C.hp)+"/"+C.maxHp+"</span></div><i><b style='width:"+(100*pr)+"%;background:"+col+"'></b></i><div class='ts'>ATK "+R(st.atk)+" · DEF "+R(st.def)+"</div>"}
addEventListener("keydown",e=>{if(e.code==="KeyJ"&&!busy()){C.keys.KeyJ=true;e.preventDefault()}},true);
addEventListener("keyup",e=>{if(e.code==="KeyJ")C.keys.KeyJ=false},true);
addEventListener("blur",()=>{C.keys={};C.touch=false});
window.__townCombat={state:C,hit,busy,alive,tick,zone:mineZone,hooks:C.hooks,stats:()=>C.st,addTarget(t){t.def=t.def||0;t.r=t.r||6;t.kx=t.ky=t.flash=0;t.dead=false;C.targets.push(t);return t},
 validate(){const o={ok:true,errs:[]};try{const s=RB.resolve("assassin",{hpMul:1});if(!(s.hp>0&&s.atk>0))throw 0}catch(e){o.ok=false;o.errs.push("resolve")}
  const d=DMG(18,0,1);if(d<16||d>20){o.ok=false;o.errs.push("dmg "+d)}return o}};
})();
});

/* >>> blok #56 [town-skill] */
HC.add(56,"town-skill",function(){
/* ===== TOWN HUB COMBAT — PHASE 2: SKILL AKTIF + ULTIMATE (SISTEM ASLI DUNGEON) =====
   Tidak ada logika skill baru. Skill & ultimate dijalankan oleh KODE DUNGEON YANG SAMA lewat adapter "dunia Dungeon mini" (DG):
     · Skill aktif  : Hero.castSkill() asli  -> Blade Rush (Assassin), Arcane Burst (Mage), Healing Light (Healer), Gate of Babylon (Gilgamesh, __gilMech.cast)
     · Ultimate     : __tag.ultimate() asli  -> Shadow Execution, Meteor Storm, Divine Sanctuary, Treasury of the King (Gilgamesh, __gilMech.ultimate)
     · Energi/CD    : Hero.tickSystems() asli (regen 7/dtk, Healer 9/dtk, bonus kartu; cooldown; status ATK+ / RAPUH; dash & jejak Blade Rush)
     · Gauge ULT    : +4 per hit (hero aktif) / +2 (cadangan), Healing Light +10, reset 0 saat dipakai, kebal 1.6 dtk — semua dari kode Dungeon
     · Animasi & FX : kelas FX Dungeon (ring, slash, burst, angka), pose/sparkle cast & jejak dash hero, gate/hujan senjata Gilgamesh (__gilMech.drawFx)
   Adapter hanya menerjemahkan: game.enemies = target Town, game.damageEnemy = hit() Phase 1 (rumus ATK*mult*100/(100+DEF*4), crit/pet/kartu/Ea),
   game.heroes = party Town (aktif + cadangan, HP tersimpan per hero), game.fx/camera/events = FX Dungeon + getar kamera Town + SFX Dungeon.
   Kontrol: U = skill · L = ultimate · J = serang (Phase 1). Sentuh: tombol SKILL & ULT di atas tombol ATK. Aktif hanya di Town (kunci diabaikan di Dungeon/bangunan/dialog/raid).
   Tidak menulis localStorage, tidak mengubah Dungeon/raid. API: window.__townSkill = { state, cast(), ult(), hero(id), game, validate() } */
(()=>{"use strict";
const TC=window.__townCombat,RB=window.__raidBuild,TAG=window.__tag,GM=window.__gilMech,ENV=()=>window.__townEnv;
if(!TC||!RB||!TAG||!TC.hooks||window.__townSkill){console.warn("[TownSkill] prasyarat tidak lengkap");return}
const C=TC.state,hyp=Math.hypot,R=Math.round,TAU=Math.PI*2;
const E=(h,k)=>!!(h&&h.st&&(h.st[k]||0)>0);                       /* status (sama dengan E() Dungeon) */
const ATKM=1.3,MARKM=1.3;                                           /* Oe & He Dungeon */
const COST={seele:25,bronya:25,assassin:25,mage:30,healer:20,gilgamesh:35,support:25}; /* hanya untuk tampilan HUD; biaya sebenarnya diputuskan Hero.castSkill */
const SKN={seele:"Sergap Sabit",bronya:"Combat Redeployment",assassin:"Blade Rush",mage:"Arcane Burst",healer:"Healing Light",gilgamesh:"Gate of Babylon",support:"Battle Command"};
const ULN={seele:"Pusaran Sabit",bronya:"Bidikan Belobog",assassin:"Shadow Execution",mage:"Meteor Storm",healer:"Divine Sanctuary",gilgamesh:"Treasury of the King",support:"-"};
const COL={seele:"#7a5cff",bronya:"#4fe8c4",assassin:"#d4453b",mage:"#ff9a3c",healer:"#7dffa8",gilgamesh:"#f2c14e",support:"#c58cff"};
const PARTY=window.__roster?window.__roster.party():["assassin","healer","mage","gilgamesh"];
const S0={want:{skill:0,ult:0},casts:{skill:0,ult:0},fails:0};
let DG=null,Ht=null,real=null,drawGil=null,gilUsed=false;
const HL=[],M={},SC={};
let lastX=0,lastY=0,shakeT=0,shakeD=1,shakeM=0,shakeOn=true;
try{const s=JSON.parse(localStorage.getItem("hollow-crypt-settings")||"null");if(s&&s.shake===false)shakeOn=false}catch(e){}
const cur=()=>M[C.hero]||null;
function statOf(id){if(id===C.hero&&C.st)return C.st;const c=SC[id];if(!c||C.t-c.t>3)SC[id]={st:RB.resolve(id,{hpMul:1}),t:C.t};return SC[id].st}
function prep(t){if(t.__sk)return t;Object.defineProperty(t,"targetable",{configurable:true,get(){return!this.dead&&this.hp>0}});
 if(!t.st)t.st={};if(!t.state)t.state="chase";t.__sk=1;
 /* Ult Bronya memakai takeDamage(nilai tetap, -30% HP maks). Boneka tes (HP tak terbatas) dihitung seperti dummy 400 HP. */
 if(!t.takeDamage)t.takeDamage=function(n){if(this.skel)n=120;this.hp=Math.max(0,this.hp-n);this.flash=1;DG.fx.damageNumber(this.x,this.y-16,n,"#4dffb4",true);
  if(this.onHit)this.onHit(n);if(this.hp<=0&&!this.dead){this.dead=true;this.rt=3;if(this.onDie)this.onDie()}};
 return t}
function hero(id){let h=M[id];if(!h){h=new Ht(DG,id);M[id]=h;HL.push(h)}return h}
/* ---------- Phase 23: PENGUAT FX (khusus tampilan Town; logika/damage Dungeon tidak berubah) ----------
   FX Dungeon digambar untuk kamera dekat (garis 1px, partikel 1-2px). Di kamera Town (480x300 dunia) hampir tak terlihat. Setiap ring/burst/slash yang dibuat
   skill, ultimate & weapon juga digambar ulang sebagai glow aditif + garis tebal + partikel besar; zona weapon (Domain, Sanctuary, Cataclysm, Void) diberi glow. */
const BF=[],RGBC={};
const rgb=c=>{let r=RGBC[c];if(r)return r;const m=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(c||"#fff"));if(!m)r="255,255,255";else{let h=m[1];if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];r=parseInt(h.slice(0,2),16)+","+parseInt(h.slice(2,4),16)+","+parseInt(h.slice(4,6),16)}return RGBC[c]=r};
const FK=()=>{const v=window.__townZoomView;return Math.max(1,Math.min(3,((v&&v.w)||480)/320))};
function boostInit(fx){if(!fx||fx.__boost)return;fx.__boost=1;
 const oR=fx.ring.bind(fx),oB=fx.burst.bind(fx),oS=fx.slash.bind(fx);
 fx.ring=(x,y,col,r,life)=>{oR(x,y,col,r,life);if(BF.length<240)BF.push({k:"ring",x,y,c:rgb(col),r:r==null?16:r,l:life||.35,t:0})};
 fx.burst=(x,y,col,n)=>{oB(x,y,col,n);if(BF.length>=240)return;const c=rgb(col),m=Math.min(14,Math.ceil((n==null?6:n)*1.2));
  for(let i=0;i<m;i++){const a=Math.random()*TAU,sp=28+Math.random()*60;BF.push({k:"sp",x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp*.7,c,sz:2+Math.random()*2,l:.4+Math.random()*.25,t:0})}};
 fx.slash=(x,y,a,r,arc,col,w)=>{oS(x,y,a,r,arc,col,w);if(BF.length<240)BF.push({k:"sl",x,y,a,r,arc,c:rgb(col),w:w||3,l:.28,t:0})}}
function boostStep(dt){for(let i=BF.length-1;i>=0;i--){const f=BF[i];f.t+=dt;if(f.k==="sp"){f.x+=f.vx*dt;f.y+=f.vy*dt;const d=Math.exp(-3*dt);f.vx*=d;f.vy*=d}if(f.t>=f.l)BF.splice(i,1)}}
function zoneGlow(c,x,y,r,col,a,K,t,dash){x=Math.round(x);y=Math.round(y);const g=c.createRadialGradient(x,y,r*.25,x,y,r);g.addColorStop(0,"rgba("+col+",0)");g.addColorStop(.8,"rgba("+col+","+(a*.7).toFixed(3)+")");g.addColorStop(1,"rgba("+col+","+a.toFixed(3)+")");
 c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
 c.strokeStyle="rgba("+col+",.22)";c.lineWidth=Math.min(9,5*K);c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();
 c.strokeStyle="rgba("+col+",.9)";c.lineWidth=Math.min(4.5,2*K);if(dash){c.setLineDash([7,4]);c.lineDashOffset=-t*26}c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.setLineDash([])}
function drawBoost(c){const K=FK(),t=performance.now()/1000,Rr=window.__weaponsRt&&window.__weaponsRt.R;
 c.save();c.globalCompositeOperation="lighter";
 if(Rr){try{const d=Rr.dom,h=Rr.holy,v=Rr.vd;
  if(d)zoneGlow(c,d.x,d.y,d.R,"255,70,60",.2+.06*Math.sin(t*5),K,t,true);
  if(h)zoneGlow(c,h.x,h.y,90,"125,255,168",.18+.06*Math.sin(t*4),K,t,false);
  if(v)zoneGlow(c,v.x,v.y,80,"181,124,255",.2+.08*Math.sin(t*6),K,t,true);
  for(const k of Rr.cata||[]){const p=Math.max(0,Math.min(1,1-k.t/1.2));zoneGlow(c,k.x,k.y,64,"255,154,60",.14+.3*p,K,t,true);c.fillStyle="rgba(255,230,150,"+(.25*p).toFixed(3)+")";c.beginPath();c.arc(Math.round(k.x),Math.round(k.y),64*p,0,TAU);c.fill()}}catch(er){}}
 for(const f of BF){const s=Math.min(1,f.t/f.l),e=1-s;
  if(f.k==="ring"){const rr=f.r*(.35+.65*s)*(1+.12*(K-1)),x=Math.round(f.x),y=Math.round(f.y);
   c.save();c.translate(x,y);c.scale(1,.5);const g=c.createRadialGradient(0,0,rr*.3,0,0,rr);g.addColorStop(0,"rgba("+f.c+",0)");g.addColorStop(.8,"rgba("+f.c+","+(.3*e).toFixed(3)+")");g.addColorStop(1,"rgba("+f.c+",0)");
   c.fillStyle=g;c.beginPath();c.arc(0,0,rr,0,TAU);c.fill();
   if(s<.4){c.fillStyle="rgba("+f.c+","+((1-s/.4)*.5).toFixed(3)+")";c.beginPath();c.arc(0,0,f.r*.5,0,TAU);c.fill()}c.restore();
   c.strokeStyle="rgba("+f.c+","+(.2*e).toFixed(3)+")";c.lineWidth=Math.min(8,4*K);c.beginPath();c.ellipse(x,y,rr,rr*.5,0,0,TAU);c.stroke();
   c.strokeStyle="rgba("+f.c+","+(.9*e).toFixed(3)+")";c.lineWidth=Math.min(4,1.5*K);c.beginPath();c.ellipse(x,y,rr,rr*.5,0,0,TAU);c.stroke()}
  else if(f.k==="sp"){const sz=Math.max(2,Math.round(f.sz*Math.sqrt(K)));c.fillStyle="rgba("+f.c+","+(.3*e).toFixed(3)+")";c.beginPath();c.arc(f.x,f.y,sz*1.8,0,TAU);c.fill();c.fillStyle="rgba("+f.c+","+(.95*e).toFixed(3)+")";c.fillRect(Math.round(f.x-sz/2),Math.round(f.y-sz/2),sz,sz)}
  else{const rad=f.r*(1.1-e*.15);c.strokeStyle="rgba("+f.c+","+(.35*e).toFixed(3)+")";c.lineWidth=Math.min(9,(f.w+3)*Math.sqrt(K)*1.3);c.beginPath();c.arc(f.x,f.y,rad,f.a-f.arc/2,f.a+f.arc/2);c.stroke();
   c.strokeStyle="rgba("+f.c+","+(.8*e).toFixed(3)+")";c.lineWidth=Math.min(5,f.w*Math.sqrt(K)*.9);c.beginPath();c.arc(f.x,f.y,rad,f.a-f.arc/2,f.a+f.arc/2);c.stroke()}}
 c.restore();c.globalAlpha=1}
/* ---------- adapter: "dunia Dungeon" mini di atas Town ---------- */
function build(){
 real=window.__hcGame;if(!real||!real.heroes||!real.heroes[0]||!real.fx||!real.assets)return false;
 Ht=Object.getPrototypeOf(real.heroes[0]).constructor;const FXc=Object.getPrototypeOf(real.fx).constructor;
 DG={state:"playing",time:0,hitStop:0,uiLock:false,assets:real.assets,fx:new FXc(),
  events:{emit(n,d){if(n==="skill"||n==="dodge"){try{real.events.emit(n,d)}catch(e){}}},on(){return()=>{}},off(){}},
  stats:{kills:0,gold:0,healed:0,damageTaken:0,ko:0,time:0},
  waves:{level:1,scale:{hp:1,atk:1,def:1,spd:1,speed:1,gold:1,xp:1}},   /* Phase 23: Mahoraga (Resurrection Staff) membaca g.waves.scale */
  chain:{run:0,sel:0,gauge:0,cd:0,fl:0,add(){},get ready(){return false}},
  projectiles:{list:[],spawn(){return{}},clear(){}},enemyProjectiles:{list:[]},
  camera:{shake(m,d){if(!shakeOn)return;if(m>=shakeM*(shakeT/shakeD)){shakeM=m;shakeT=d;shakeD=d}}},
  map:{isSolid:()=>false,isSolidAtPixel:(x,y)=>!ENV().freeAt(x,y)},
  get enemies(){const m=TC.zone();const L=C.targets.filter(t=>!!t.mine===m);for(const t of L)prep(t);return L},
  get heroes(){return HL},get player(){return cur()},
  party:{get heroes(){return HL},get active(){return cur()},get activeIndex(){return HL.indexOf(cur())},aliveCount:()=>HL.filter(h=>!h.dead).length,
   healTargetFor(t){const r=t.data.heal.range;let s=null,i=.9999;for(const a of HL){if(a.dead||hyp(a.x-t.x,a.y-t.y)>r)continue;if(a.hpRatio<i){i=a.hpRatio;s=a}}return s}},
  notify(t){const a=cur();if(a)this.fx.damageNumber(a.x,a.y-34,t,"#9ab")},
  nearestHero(x,y){let b=null,d=1e9;for(const h of HL){if(h.dead)continue;const k=hyp(x-h.x,y-h.y);if(k<d){d=k;b=h}}return b},
  /* = Game.damageEnemy Dungeon: rumus/efek build lewat hit() Phase 1; gain energi & ULT lewat hook gain (hanya serangan non-heavy) */
  damageEnemy(t,e,s,i,a,o){if(t.immune){this.fx.damageNumber(t.x,t.y-30,"KEBAL","#c58cff");return}
   TC.hit(t,s,{kb:i,angle:a,heavy:!!o,att:e,st:e&&e.id?statOf(e.id):undefined})}};
 /* __gilMech memasang pembungkus gambar di fx.draw milik game yang di-attach. Pakai objek probe agar G (state __gilMech) segera
    dikembalikan ke game Dungeon asli dan peluru Triple Gate Dungeon tidak pernah salah masuk ke adapter ini. */
 boostInit(DG.fx);
 if(GM){const probe={events:{on(){},off(){},emit(){}},fx:{draw(){}}};try{GM.attach(probe);drawGil=probe.fx.draw}catch(e){console.error("[TownSkill] gil attach",e)}restoreG()}
 for(const id of PARTY)hero(id);
 {const pd=TC.hooks.draw,pa=TC.hooks.active;   /* Phase27: rantai ke hook modul lain (senjata/Mahoraga/Ea/objek raid) — sebelumnya tertimpa */
 TC.hooks.draw=(c,ox,oy)=>{draw(c,ox,oy);if(pd&&pd!==draw)pd(c,ox,oy)};TC.hooks.active=()=>!!(active()||(pa&&pa&&pa!==active&&pa()))}return true}
const DEAD={dead:true};
function restoreG(){if(GM&&real){try{GM.cast(real,DEAD,{})}catch(e){}}}       /* cast() hanya menyetel G lalu menolak (hero mati): tanpa efek lain */
function useG(){if(GM&&DG){try{GM.cast(DG,DEAD,{})}catch(e){}gilUsed=true}}
const gilFx=()=>!!(GM&&(GM.rains.length||GM.ults.length));
/* ---------- hook Phase 1: gain energi/ULT, pengali status ---------- */
TC.hooks.gain=(u,n,o)=>{const A=(o&&o.att&&o.att.maxEnergy!==undefined?o.att:null)||cur();if(!A)return;A.energy=Math.min(A.maxEnergy,A.energy+2);A.ult=Math.min(100,A.ult+(A===cur()?4:2))};
TC.hooks.mult=(u,o)=>{const A=(o&&o.att)||cur();return(E(A,"atk")?ATKM:1)*(E(u,"mark")?MARKM:1)};
/* ---------- input ---------- */
function keyDir(S,e){const k=(e&&e.keys)||{};const dx=(k.ArrowRight||k.KeyD?1:0)-(k.ArrowLeft||k.KeyA?1:0),dy=(k.ArrowDown||k.KeyS?1:0)-(k.ArrowUp||k.KeyW?1:0);return{moveX:dx,moveY:dy}}
const now=()=>performance.now();
function ask(k){if(TC.busy())return false;S0.want[k]=now();return true}
addEventListener("keydown",e=>{if(e.repeat||TC.busy())return;
 if(e.code==="KeyU"){e.preventDefault();ask("skill")}else if(e.code==="KeyL"){e.preventDefault();ask("ult")}},true);
/* ---------- tick per frame (dipanggil Phase 1 saat Town aktif & tidak sibuk) ---------- */
function tick(dt){
 if(!DG&&!build())return;const e=ENV(),S=e.ST,id=C.hero;if(!id||!C.st)return;
 const A=hero(id);
 if(id!==tick.prev){const P=M[tick.prev];if(P){P.dashT=0;P.dashKind=""}tick.prev=id}
 /* sinkron masuk: HP/ATK/DEF/regen dari Hero Build; hero cadangan = HP tersimpan (C.mem) */
 for(const h of HL){const st=h.id===id?C.st:statOf(h.id);h.maxHp=st.hp;h.atk=st.atk;h.def=st.def;h.regen=st.regenE||h.regen;if(!(window.__townParty&&window.__townParty.owns(h.id,id))){h.x=S.x;h.y=S.y}h.dead=false;
  if(h.id===id)h.hp=Math.max(0,Math.min(h.maxHp,C.hp));else{const r=C.mem[h.id];h.hp=Math.max(1,R((r==null?1:r)*st.hp))}}
 DG.time+=dt;DG.hitStop=0;DG.chain.fl=Math.max(0,DG.chain.fl-dt);
 const kd=keyDir(S,e);if(kd.moveX||kd.moveY)A.aim=Math.atan2(kd.moveY,kd.moveX);else if(!A.__aimInit){A.aim=S.face>0?0:Math.PI;A.__aimInit=1}
 for(const t of C.targets){prep(t);for(const k in t.st)if(t.st[k]>0)t.st[k]=Math.max(0,t.st[k]-dt)}
 /* tick sistem Dungeon: antrean efek ULT, cooldown, regen energi, status, dash/jejak Blade Rush */
 TAG.chainTick(DG,DG.chain,dt);
 for(const h of HL){h.tickSystems(dt);h.invuln=Math.max(0,h.invuln-dt);h.flash=Math.max(0,h.flash-dt*6);h.healCd=Math.max(0,h.healCd-dt);h.castT=Math.max(0,h.castT-dt)}
 A.anim.update(dt);if(!(A.dashT>0))A.faceRight=S.face>0;
 /* Seele: diam saat pusaran / menerkam, lari lebih cepat saat sergap (sama seperti Dungeon) */
 if(A.vortex||(A.sk&&A.sk.leap>0)){S.x=lastX;S.y=lastY;A.x=S.x;A.y=S.y}
 else if(A.sk&&window.__seeleKit){const k=window.__seeleKit.CFG.speed-1,mx=S.x-lastX,my=S.y-lastY;
  if(hyp(mx,my)<6){if(e.freeAt(S.x+mx*k,S.y))S.x+=mx*k;if(e.freeAt(S.x,S.y+my*k))S.y+=my*k;A.x=S.x;A.y=S.y}}
 /* gerak dash (Blade Rush): kecepatan penuh searah dash, input kota diabaikan seperti di Dungeon */
 if(A.dashT>0&&A.dashKind){S.x=lastX;S.y=lastY;const d=A.dashV*dt,n=Math.max(1,Math.ceil(d/2)),cx=Math.cos(A.dashDir)*d/n,cy=Math.sin(A.dashDir)*d/n;
  for(let i=0;i<n;i++){const nx=S.x+cx,ny=S.y+cy;if(e.freeAt(nx,S.y))S.x=nx;if(e.freeAt(S.x,ny))S.y=ny;if(!e.freeAt(nx,ny)&&!e.freeAt(S.x+cx,S.y)&&!e.freeAt(S.x,S.y+cy))break}
  A.x=S.x;A.y=S.y}
 /* permintaan cast */
 const t0=now();
 if(S0.want.skill&&t0-S0.want.skill<350){S0.want.skill=0;doSkill(A,S,e,kd)}
 if(S0.want.ult&&t0-S0.want.ult<350){S0.want.ult=0;doUlt(A)}
 /* timer skill/ult Seele & Bronya untuk semua hero party (pemimpin & pengikut) */
 for(const h of HL){if(h.id==="seele"&&window.__seeleKit)window.__seeleKit.step(h,dt);else if(h.id==="bronya"&&window.__bronyaKit)window.__bronyaKit.step(h,dt)}
 if(GM){if(gilFx())gilUsed=true;else if(gilUsed){gilUsed=false;restoreG()}}
 /* sinkron keluar: posisi (teleport Shadow Execution), HP (heal), HP cadangan */
 if(hyp(A.x-S.x,A.y-S.y)>.01){if(e.freeAt(A.x,A.y)){S.x=A.x;S.y=A.y}else if(e.freeAt(A.x,S.y))S.x=A.x;else if(e.freeAt(S.x,A.y))S.y=A.y}
 C.hp=Math.max(1,Math.min(C.maxHp,A.hp));
 for(const h of HL)if(h.id!==id)C.mem[h.id]=h.maxHp>0?Math.max(.01,Math.min(1,h.hp/h.maxHp)):1;
 DG.fx.update(dt);boostStep(dt);
 if(shakeT>0){shakeT-=dt;const m=Math.max(0,shakeT/shakeD)*shakeM;S.cx+=(Math.random()*2-1)*m;S.cy+=(Math.random()*2-1)*m}
 lastX=S.x;lastY=S.y;ui()}
function doSkill(A,S,e,kd){const ok=A.castSkill(kd);
 if(A.id==="gilgamesh")useG();
 if(ok){S0.casts.skill++;return true}S0.fails++;
 if(A.skillCd>0)DG.fx.damageNumber(A.x,A.y-24,"Skill "+Math.ceil(A.skillCd)+"s","#9ab");
 else if(A.energy<(COST[A.id]||0))DG.fx.damageNumber(A.x,A.y-24,"Energi kurang","#9ab");
 return false}
function doUlt(A){const ok=TAG.ultimate(DG,A);if(A.id==="gilgamesh")useG();if(ok)S0.casts.ult++;else S0.fails++;return ok}
/* ---------- gambar (dipanggil Phase 1 di lapisan FX dunia, koordinat dunia Town) ---------- */
function active(){if(!DG)return false;const f=DG.fx,A=cur();return !!(window.__sinFx&&window.__sinFx.busy(f)||f.numbers.length||f.slashes.length||f.rings.length||f.sparks.length||(f.__nh&&f.__nh.length)||BF.length||gilFx()||(A&&(A.trail.length||A.castT>0||E(A,"atk")))||DG.chain.fl>0)}
function draw(c,ox,oy){if(!DG)return;c.globalAlpha=1;const A=cur();
 if(A){A.drawTrail(c);A.drawCastFx(c)}
 drawBoost(c);DG.fx.draw(c);if(drawGil&&gilFx()){try{drawGil(c)}catch(er){console.error("[TownSkill] gil fx",er)}}
 if(DG.chain.fl>0){const w=c.canvas.width,h=c.canvas.height;c.globalAlpha=Math.min(.5,DG.chain.fl*3);c.fillStyle="#fff";c.fillRect(ox,oy,w,h);c.globalAlpha=1}}
/* ---------- HUD: energi, skill, ULT + tombol sentuh ---------- */
let H=null,hk="",BS=null,BU=null;
function mkUi(){const s=document.createElement("style");s.textContent="#ts-hud{position:fixed;left:8px;bottom:calc(env(safe-area-inset-bottom,0px) + 62px);z-index:100001;font:700 10px/1.35 ui-monospace,Menlo,monospace;color:#ffe9b8;text-shadow:1px 1px 0 #000;background:rgba(20,10,34,.84);border:1px solid #5a3f78;border-radius:4px;padding:4px 6px;pointer-events:none;min-width:150px}#ts-hud .r{display:flex;justify-content:space-between;gap:8px}#ts-hud u{text-decoration:none;color:#fff}#ts-hud .rd{color:#7dffa8}#ts-hud i{display:block;height:5px;background:#000;margin:2px 0 3px}#ts-hud i b{display:block;height:100%}#ts-hud .e{background:#4aa8ff}#ts-hud .u{background:linear-gradient(90deg,#c58cff,#ffe08a)}#ts-hud.ur{box-shadow:0 0 8px 1px #ffe08a}"+
 ".ts-b{position:fixed;z-index:100001;border-radius:50%;border:3px solid #120b1e;color:#120b1e;font:800 11px ui-monospace,monospace;touch-action:none;user-select:none;overflow:hidden;padding:0;background:var(--c,#f2c14e)}.ts-b i{position:absolute;left:0;bottom:0;width:100%;height:calc(var(--cd,0)*100%);background:#120b1e9e}.ts-b span{position:relative}.ts-b.d{filter:brightness(1.25);transform:scale(.94)}.ts-b.off{filter:saturate(.35) brightness(.75)}#ts-skill{width:60px;height:60px;right:calc(env(safe-area-inset-right,0px) + 100px);bottom:calc(env(safe-area-inset-bottom,0px) + 34px)}#ts-ult{width:54px;height:54px;right:calc(env(safe-area-inset-right,0px) + 24px);bottom:calc(env(safe-area-inset-bottom,0px) + 108px)}";document.head.appendChild(s);
 H=document.createElement("div");H.id="ts-hud";document.body.appendChild(H);
 const mk=(id,t,k)=>{const b=document.createElement("button");b.id=id;b.type="button";b.className="ts-b";b.innerHTML="<i></i><span>"+t+"</span>";
  const dn=ev=>{ev.preventDefault();ev.stopPropagation();b.classList.add("d");ask(k)},up=()=>b.classList.remove("d");b.addEventListener("pointerdown",dn);b.addEventListener("pointerup",up);b.addEventListener("pointercancel",up);b.addEventListener("pointerleave",up);document.body.appendChild(b);return b};
 BS=mk("ts-skill","SKILL","skill");BU=mk("ts-ult","ULT","ult")}
function ui(){const show=!TC.busy()&&C.st&&DG&&cur();if(!H){if(!show)return;mkUi()}
 const coarse=matchMedia("(pointer:coarse)").matches;H.style.display=show?"block":"none";BS.style.display=BU.style.display=show&&coarse?"block":"none";if(!show)return;
 const A=cur(),id=A.id,cost=COST[id]||25,cd=A.skillCd,rdy=cd<=0&&A.energy>=cost,ur=A.ult>=100;
 const k=[id,Math.ceil(cd*2),R(A.energy),Math.floor(A.ult),E(A,"atk")?1:0].join();if(k===hk)return;hk=k;
 H.classList.toggle("ur",ur);
 H.innerHTML='<div class="r"><span style="color:'+COL[id]+'">'+SKN[id]+' [U]</span><u class="'+(rdy?"rd":"")+'">'+(cd>0?Math.ceil(cd)+"s":A.energy>=cost?"SIAP":"EN "+cost)+'</u></div>'+
  '<div class="r"><span>ENERGI</span><u>'+R(A.energy)+'/100</u></div><i><b class="e" style="width:'+A.energy+'%"></b></i>'+
  '<div class="r"><span>'+ULN[id]+' [L]</span><u class="'+(ur?"rd":"")+'">'+(ur?"SIAP":Math.floor(A.ult)+"%")+'</u></div><i><b class="u" style="width:'+A.ult+'%"></b></i>'+(E(A,"atk")?'<div class="r"><span>ATK+</span><u>'+Math.ceil(A.st.atk)+'s</u></div>':"");
 BS.style.setProperty("--c",COL[id]);BS.style.setProperty("--cd",cd>0?Math.min(1,cd/(A.skillMax||1)):0);BS.classList.toggle("off",!rdy);
 BU.style.setProperty("--c",COL[id]);BU.style.setProperty("--cd",1-Math.min(1,A.ult/100));BU.classList.toggle("off",!ur)}
TC.hooks.tick=tick;
/* ---------- API ---------- */
window.__townSkill={state:S0,get game(){return DG},get ready(){return!!DG},hero:id=>M[id]||null,
 cast(){return ask("skill")},ult(){return ask("ult")},
 validate(){const o={ok:true,errs:[],info:{}};try{if(!DG&&!build())throw new Error("adapter belum siap (game belum dimuat)");
  for(const id of["assassin","healer","mage","gilgamesh"]){const h=hero(id);if(typeof h.castSkill!=="function"||typeof h.tickSystems!=="function"||!(h.skillMax>0)){o.ok=false;o.errs.push("hero "+id)}o.info[id]={cd:h.skillMax,energy:h.energy,regen:h.regen}}
  if(typeof TAG.ultimate!=="function"){o.ok=false;o.errs.push("__tag.ultimate")}if(!GM||typeof GM.cast!=="function"||typeof GM.ultimate!=="function"){o.ok=false;o.errs.push("__gilMech")}}
  catch(e){o.ok=false;o.errs.push(String(e&&e.message||e))}return o}};
})();
});

/* >>> blok #59 [town-chain] */
HC.add(59,"town-chain",function(){
/* ===== TOWN HUB — PHASE 27: CHAIN ATTACK (F) untuk 4 hero =====
   Gauge terisi tiap serangan party kena target. Gauge 100% + tekan F (atau tombol CHAIN): keempat hero berantai menyerang
   (Shadow Chain / Meteor Chain / Holy Chain / Gilgamesh Chain milik Dungeon asli, via window.__tag.chainStrike) + finisher.
   API: window.__townChain = { st, fire(), cfg, add(n) } */
(()=>{"use strict";
const TC=window.__townCombat,TS=window.__townSkill,TAG=window.__tag,ENV=()=>window.__townEnv;
if(!TC||!TS||!TAG||!TAG.chainStrike||window.__townChain){console.warn("[TownChain] prasyarat tidak lengkap");return}
const C=TC.state,hyp=Math.hypot;
const CFG={gain:1.5,cd:12,gap:.5,lead:.25};
const ST={g:0,cd:0,q:[],run:false};
const ids=()=>{try{const P=window.__townParty;const l=P?P.ids():[];return [C.hero].concat(l.filter(i=>i!==C.hero))}catch(e){return[C.hero]}};
const add=n=>{if(!ST.run&&ST.cd<=0)ST.g=Math.min(100,ST.g+n)};
const og=TC.hooks.gain;TC.hooks.gain=(u,n,o)=>{if(og)og(u,n,o);if(!TC.busy())add(CFG.gain)};
function say(t,col){const g=TS.game,a=g&&TS.hero(C.hero);if(g&&a)g.fx.damageNumber(a.x,a.y-34,t,col||"#9ab",true)}
function fire(){
 if(TC.busy()||!TS.ready||!C.st)return false;
 if(ST.run)return false;
 if(ST.cd>0){say("Chain cooldown "+Math.ceil(ST.cd)+"s");return false}
 if(ST.g<100){say("Chain "+Math.floor(ST.g)+"%");return false}
 if(!TC.alive().length){say("Tidak ada musuh");return false}
 const g=TS.game;ST.g=0;ST.run=true;ST.q=[];
 say("CHAIN ATTACK!","#ffd27a");
 ids().forEach((id,i)=>{const h=TS.hero(id);if(!h)return;ST.q.push({t:CFG.lead+i*CFG.gap,f:()=>strike(g,h)})});
 ST.q.push({t:CFG.lead+ids().length*CFG.gap+.15,f:()=>{finish(g);ST.run=false;ST.cd=CFG.cd}});
 return true}
function strike(g,h){
 if(!TC.alive().length)return;
 h.invuln=Math.max(h.invuln||0,1);h.flash=.6;
 if(h.id==="gilgamesh"&&window.__gilMech){try{window.__gilMech.cast(g,{dead:true},{})}catch(e){}}
 try{TAG.chainStrike(g,h,null)}catch(e){console.warn("[TownChain] strike",e)}}
function finish(g){const a=TS.hero(C.hero);if(!a)return;
 g.fx.ring(a.x,a.y,"#ffd27a",70,.6);g.fx.burst(a.x,a.y-8,"#ffd27a",22);g.camera.shake(4,.3);
 g.fx.damageNumber(a.x,a.y-46,"CHAIN COMBO x"+ids().length+"!","#ffd27a",true)}
const ot=TC.hooks.tick;TC.hooks.tick=dt=>{if(ot)ot(dt);
 if(ST.cd>0)ST.cd=Math.max(0,ST.cd-dt);
 if(TC.busy()){ST.q.length=0;ST.run=false;return}
 for(let i=ST.q.length-1;i>=0;i--){const e=ST.q[i];e.t-=dt;if(e.t<=0){ST.q.splice(i,1);try{e.f()}catch(er){console.warn("[TownChain]",er)}}}
 hud()};
/* ---------- input + HUD ---------- */
addEventListener("keydown",e=>{if(e.code!=="KeyF"||e.repeat||TC.busy()||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||""))return;e.preventDefault();fire()},true);
let H=null,B=null,hk="";
function mk(){const s=document.createElement("style");s.textContent="#tch-hud{position:fixed;left:8px;bottom:calc(env(safe-area-inset-bottom,0px) + 138px);z-index:100001;font:700 10px/1.35 ui-monospace,Menlo,monospace;color:#ffe9b8;text-shadow:1px 1px 0 #000;background:rgba(20,10,34,.84);border:1px solid #5a3f78;border-radius:4px;padding:4px 6px;pointer-events:none;min-width:150px}#tch-hud .b{height:5px;background:#2a1a3d;margin-top:2px}#tch-hud .b i{display:block;height:100%;background:#ffd27a}#tch-hud.rdy{border-color:#ffd27a;animation:tchp .7s infinite alternate}@keyframes tchp{to{box-shadow:0 0 8px #ffd27a}}#tch-btn{position:fixed;z-index:100001;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 200px);width:50px;height:50px;border-radius:50%;border:3px solid #120b1e;background:#ffd27a;color:#120b1e;font:800 10px ui-monospace,monospace;touch-action:none;user-select:none;padding:0}#tch-btn.off{filter:saturate(.3) brightness(.7)}";document.head.appendChild(s);
 H=document.createElement("div");H.id="tch-hud";document.body.appendChild(H);
 B=document.createElement("button");B.id="tch-btn";B.type="button";B.textContent="CHAIN";B.addEventListener("pointerdown",ev=>{ev.preventDefault();ev.stopPropagation();fire()});document.body.appendChild(B)}
function hud(){const show=!TC.busy()&&TS.ready&&C.st&&ENV()&&ENV().running;if(!H){if(!show)return;mk()}
 H.style.display=B.style.display=show?"":"none";if(!show)return;
 const rdy=ST.g>=100&&ST.cd<=0&&!ST.run,k=Math.floor(ST.g)+"|"+Math.ceil(ST.cd)+"|"+ST.run;if(k===hk)return;hk=k;
 H.classList.toggle("rdy",rdy);B.classList.toggle("off",!rdy);
 H.innerHTML='<div>F CHAIN · '+(ST.run?'BERANTAI...':ST.cd>0?'cooldown '+Math.ceil(ST.cd)+'s':rdy?'SIAP! tekan F':Math.floor(ST.g)+'%')+'</div><div class="b"><i style="width:'+ST.g+'%"></i></div>'}
window.__townChain={st:ST,cfg:CFG,fire,add:n=>{ST.g=Math.min(100,ST.g+n)}};
})();
});

/* >>> blok #61 [town-test-doll] */
HC.add(61,"town-test-doll",function(){
/* ===== TOWN HUB — BONEKA TES (Skeleton T-Pose, HP tak terbatas + meter DPS) =====
   Target latihan untuk menguji skill/ultimate/senjata. HP selalu dipulihkan tiap kena (tidak pernah mati), kena semua sistem damage Town
   (serangan dasar, skill U, ultimate L, senjata R, burn/DOT). Meter DPS (3 dtk terakhir) + total damage tampil di atas boneka; reset otomatis 6 dtk tanpa hit.
   API: window.__townDoll = { doll, spawn(), reset() } · Tidak menyentuh dungeon/save. */
(()=>{"use strict";
const TC=window.__townCombat,NP=window.__townNpc,ENV=()=>window.__townEnv;
if(!TC||!NP||window.__townDoll){console.warn("[TownDoll] prasyarat tidak lengkap");return}
const R=Math.round,TAU=Math.PI*2,C=TC.state,now=()=>performance.now();
let D=null;
function reset(){if(!D)return;D.log.length=0;D.total=0;D.hits=0;D.peak=0}
function spawn(){const e=ENV(),S=e.ST;if(D&&C.targets.includes(D)){D.dead=false;D.hp=D.maxHp;return D}
 const p=window.__trainSpot.doll;
 D=TC.addTarget({x:p[0],y:p[1],hx:p[0],hy:p[1],r:7,def:0,maxHp:1e7,hp:1e7,dummy:true,rt:0,skel:true,log:[],total:0,hits:0,peak:0,last:0});
 D.onHit=n=>{D.hp=D.maxHp;D.dead=false;const t=now();D.log.push([t,n]);D.total+=n;D.hits++;D.last=t};   /* HP infinite: dipulihkan sebelum cek mati */
 return D}
function dps(){if(!D)return 0;const t=now();while(D.log.length&&t-D.log[0][0]>3000)D.log.shift();let s=0;for(const l of D.log)s+=l[1];const d=s/3;if(d>D.peak)D.peak=d;return d}
/* spawn otomatis + reset idle */
const ot=TC.hooks.tick;TC.hooks.tick=dt=>{if(ot)ot(dt);if(!TC.busy()){if(!D||!C.targets.includes(D))spawn();else{D.hp=D.maxHp;D.dead=false;if(D.hits&&now()-D.last>6000)reset()}}};
/* gambar: kerangka T-pose di tiang kayu */
function draw(c,u,ox,oy){const x=R(u.x-ox),y=R(u.y-oy),f=u.flash>0,B=f?"#ffffff":"#e8e0c8",S=f?"#ffffff":"#b8ab8c",K="#2a2230";
 c.save();c.fillStyle="rgba(8,4,16,.45)";c.beginPath();c.ellipse(x,y+1,8,3,0,0,TAU);c.fill();
 c.fillStyle="#6b4a2c";c.fillRect(x-1,y-24,2,24);c.fillStyle="#4a3220";c.fillRect(x-4,y-1,8,2);              /* tiang & dudukan */
 c.fillStyle=B;c.fillRect(x-12,y-17,24,1);                                                                  /* lengan lurus (T-pose) */
 c.fillStyle=S;c.fillRect(x-12,y-16,24,1);c.fillStyle=B;c.fillRect(x-7,y-18,1,3);c.fillRect(x+6,y-18,1,3);   /* siku */
 c.fillStyle=B;c.fillRect(x-14,y-18,2,3);c.fillRect(x+12,y-18,2,3);c.fillStyle=S;c.fillRect(x-15,y-19,1,2);c.fillRect(x+14,y-19,1,2); /* tangan */
 c.fillStyle=B;c.fillRect(x,y-20,1,12);                                                                     /* tulang belakang */
 c.fillRect(x-4,y-15,8,1);c.fillRect(x-3,y-13,6,1);c.fillRect(x-3,y-11,6,1);c.fillStyle=S;c.fillRect(x-4,y-14,1,3);c.fillRect(x+3,y-14,1,3); /* tulang rusuk */
 c.fillStyle=B;c.fillRect(x-3,y-9,6,2);c.fillRect(x-3,y-7,1,6);c.fillRect(x+2,y-7,1,6);c.fillStyle=S;c.fillRect(x-4,y-2,3,1);c.fillRect(x+1,y-2,3,1); /* panggul, kaki */
 c.fillStyle=B;c.fillRect(x-4,y-29,8,7);c.fillRect(x-3,y-22,6,2);                                           /* tengkorak + rahang */
 c.fillStyle=K;c.fillRect(x-3,y-27,2,2);c.fillRect(x+1,y-27,2,2);c.fillRect(x,y-24,1,1);c.fillRect(x-2,y-21,1,1);c.fillRect(x,y-21,1,1);c.fillRect(x+2,y-21,1,1); /* mata, hidung, gigi */
 c.fillStyle="#d4453b";c.fillRect(x-2,y-20,4,1);c.fillRect(x,y-19,1,2);                                      /* syal merah penanda target */
 const d=dps();c.font="bold 7px monospace";c.textAlign="center";const L=["DPS "+R(d),"Total "+R(u.total)];
 for(let i=0;i<2;i++){c.fillStyle="#000";c.fillText(L[i],x+.5,y-34+i*8+.5);c.fillStyle=i?"#ffe08a":"#7dffa8";c.fillText(L[i],x,y-34+i*8)}
 c.restore()}
const ov=NP.draw;NP.draw=function(c,n,t,ox,oy){if(n&&n.skel&&n.__cmb){draw(c,n,ox,oy);return}return ov.apply(this,arguments)};
window.__townDoll={get doll(){return D},spawn,reset,dps};
})();
});

/* >>> blok #62 [town-ui-fix] */
HC.add(62,"town-ui-fix",function(){
/* ===== TOWN HUB — PERBAIKAN UI: HP HUD ringkas (kiri-atas), kamera lebih jauh, tombol combat disembunyikan =====
   · HP HUD (#tc-hud) dipindah ke kiri-atas, ringkas: nama + HP, bar HP berwarna, ATK/DEF kecil. Baris petunjuk tombol dihapus.
   · Tombol/panel combat Town disembunyikan: ATK, SKILL, ULT, SENJATA + panel energi/ULT/senjata. Keyboard (J/U/L/R) tetap berfungsi.
   · Kamera: zoom dihitung dari area dunia yang ingin terlihat (default 480x300 px dunia, snap ke piksel perangkat). Tombol [-] / [=] mengatur jarak kamera.
   API: window.__townUi = { combatButtons(bool), setView(w,h), zoomOut(), zoomIn() } */
(()=>{"use strict";
const st=document.createElement("style");st.textContent=
"#tc-hud{left:calc(env(safe-area-inset-left,0px) + 8px)!important;top:calc(env(safe-area-inset-top,0px) + 8px)!important;bottom:auto!important;width:136px;min-width:0!important;padding:4px 6px!important;box-sizing:border-box}"+
"#tc-hud .tn{display:flex;justify-content:space-between;gap:6px;font-size:11px}#tc-hud i{height:7px!important;border:1px solid #120b1e;margin:3px 0 2px!important;box-sizing:content-box}#tc-hud i b{display:block;height:100%}#tc-hud .ts{font-size:9px;opacity:.8}";
document.head.appendChild(st);
const hide=document.createElement("style");hide.id="tui-hide";hide.textContent="#tc-atk,#ts-skill,#ts-ult,#tw-btn,#ts-hud,#tw-hud{display:none!important}";document.head.appendChild(hide);
const V=()=>window.__townZoomView||(window.__townZoomView={w:480,h:300});
function apply(){window.dispatchEvent(new Event("resize"))}
const api={combatButtons(on){hide.disabled=!!on},
 setView(w,h){const v=V();v.w=Math.max(240,Math.min(960,w));v.h=Math.max(150,Math.min(600,h||w*.625));apply()},
 zoomOut(){const v=V();api.setView(v.w*1.15,v.h*1.15)},zoomIn(){const v=V();api.setView(v.w/1.15,v.h/1.15)}};
addEventListener("keydown",e=>{const en=window.__townEnv;if(!en||!en.running||e.repeat||/INPUT|TEXTAREA/.test((e.target||{}).tagName||""))return;
 if(e.code==="Minus"||e.code==="NumpadSubtract"){api.zoomOut()}else if(e.code==="Equal"||e.code==="NumpadAdd"){api.zoomIn()}});
window.__townUi=api;
})();
});

/* >>> blok #63 [town-raid-combat] */
HC.add(63,"town-raid-combat",function(){
/* ===== TOWN HUB — PHASE 22: COMBAT RAID = COMBAT DUNGEON (ADAPTER RAID) =====
   Raid Defense memakai SISTEM COMBAT YANG SAMA dengan Town/Dungeon (town-combat + town-skill + town-hero-anim), bukan implementasi terpisah:
     · Serangan dasar (combo/pola/proyektil/animasi/hit detection) = Hero.startAttack/updateAttack Dungeon     · J / tombol ATK
     · Skill hero = Hero.castSkill Dungeon (U) · Ultimate = __tag.ultimate (L) · Skill senjata = __weaponsRt.cast (R) · energi, cooldown, status ATK+/mark, gauge ULT
     · Damage = ATK x mult x crit(pet/kartu/Egypt/Dessert/Ea) x Flame Fox x ±8%, lalu dikurangi DEF bandit oleh B.damageUnit (rumus DEF yang sama 100/(100+DEF*4))
   ADAPTER (satu-satunya hal khusus Raid):
     · target   : unit hidup di dunia raid (bandit + monster) dibungkus sebagai target Town (getter langsung ke unit) -> game.enemies milik adapter Dungeon
     · damage   : TC.hit() mengalihkan target raid ke raidHit(): crit/efek build sama, lalu B.damageUnit (knockback, poise, enrage, kill-count, angka damage raid)
     · efek build di bandit: execute, steal, burn, slow/frost, stun, mark (diproses tick modul build yang ada)
     · HP       : HP raid = HP hero x CFG.hpMul. Adapter memetakan ke skala hero (rasio) dan mengembalikan heal/kebal-ULT ke HP raid. Damage masuk, dodge, perisai, revive tetap oleh modul build.
     · input    : J = serangan (tahan; Spasi dipakai interaksi Town), U skill, L ULT, R senjata, K guling (raid). Tombol sentuh raid dihubungkan ke sistem yang sama + tombol ULT.
     · gambar   : sprite & FX hero Dungeon (__townHeroDraw) aktif di raid; wrapper target tidak digambar (raid menggambar unitnya sendiri).
   COMBAT LAMA RAID SUDAH DIHAPUS (attack/skill/weapon/ultimate/proyektil/Gilgamesh di modul build jadi stub; input & fallback serangan modul raid didelegasikan ke sini).
   RC.enabled=false = matikan combat hero di raid (debug). Objek raid yang bisa dihancurkan: RC.addObject({x,y,r,maxHp,def,name,onDie}).
   Tidak menulis localStorage, tidak mengubah musuh dungeon / ekonomi raid / hadiah. API: window.__raidCombat = { active(), enabled, failed, state, targets(), hud(), validate() } */
(()=>{"use strict";
const TC=window.__townCombat,TS=window.__townSkill,THA=window.__townHeroAnim,RB=window.__raidBuild,TR=window.__townRaid,B=window.__bandits,NP=window.__townNpc;
if(!TC||!TS||!THA||!RB||!TR||!TR._S||!B||!NP||window.__raidCombat){console.warn("[RaidCombat] prasyarat tidak lengkap; combat raid lama dipakai");return}
const C=TC.state,R=Math.round,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const RC={enabled:true,failed:false,errs:0,swaps:0,sum:{hits:0,dmg:0,crit:0}};
const RS=()=>TR._S,inRaid=()=>{const s=RS();return !!(s&&s.w&&s.pt&&s.mode!=="idle")};
const active=()=>RC.enabled&&!RC.failed&&inRaid();
const ELITE=u=>u.T&&(u.T.id==="brute"||u.T.id==="captain"||u.T.scale>1.3);
/* ---------- wrapper target: unit raid -> target Town ---------- */
const map=new Map(),list=[],objs=[];let saved=null,swapped=false;
function wrap(U,isObj){let W=map.get(U);if(W)return W;W={__raid:U,__obj:!!isObj,kx:0,ky:0,rt:0,flash:0,def:0,st:{},state:"chase"};
 const ro=(k,f)=>Object.defineProperty(W,k,{get:f,set(){},enumerable:true,configurable:true});
 ro("x",()=>U.x);ro("y",()=>U.y);ro("r",()=>U.r||5);ro("radius",()=>U.r||5);ro("hp",()=>U.hp);ro("maxHp",()=>U.maxHp);ro("dead",()=>!!U.dead||U.hp<=0);ro("isBoss",()=>!!U.boss);
 map.set(U,W);return W}
function sync(){const w=RS().w;
 if(!swapped){saved=C.targets;C.targets=list;swapped=true;C.hooks.raidSync=true;C.pend=null;C.cmb=0}
 list.length=0;for(const U of w.units){if(U.dead||U.hp<=0||U.spawnT>0)continue;list.push(wrap(U))}
 for(const O of objs)if(!O.dead)list.push(wrap(O,true))
 if(map.size>list.length+40)for(const k of map.keys())if(k.dead)map.delete(k)}
function unsync(){objs.length=0;if(!swapped)return;C.targets=saved||[];saved=null;swapped=false;C.hooks.raidSync=false;map.clear();list.length=0;C.pend=null}
function fail(e){RC.errs++;if(RC.errs<=5)console.error("[RaidCombat]",e)}   /* error dihitung & dicatat; tidak ada combat ganda untuk fallback */
/* ---------- objek raid yang bisa dihancurkan hero (kereta suplai, panji, kamp...) ---------- */
function addObject(o){if(!inRaid())return null;const O=Object.assign({x:0,y:0,r:8,def:0,maxHp:200,name:"Objek",color:"#c9a56a"},o||{});O.hp=o&&o.hp!=null?o.hp:O.maxHp;O.dead=false;objs.push(O);return O}
function objHit(W,mult,o){const O=W.__raid,w=RS().w;if(O.dead||!C.st)return 0;const st=o.st||C.st,p=st.pt,eg=st.eg;let m=mult,cm=1;
 if(p.crit&&Math.random()<p.crit)cm*=p.critM;if(eg.xdmg&&Math.random()<eg.xdmg.c)cm*=1+eg.xdmg.m;if(st.ds.crit&&Math.random()<st.ds.crit)cm*=st.ds.mult;if(st.eaCrit&&Math.random()<st.eaCrit)cm*=1.5;
 m*=cm*(1+(p.fox||0))*(o.magic?1+st.magic:1);if(C.hooks.mult)m*=C.hooks.mult(W,o);
 const n=Math.max(1,R(st.atk*m*(100/(100+(O.def||0)*4))*(.92+Math.random()*.16)));O.hp=Math.max(0,O.hp-n);O.flash=.16;
 try{B._int.fxText(w,O.x+(Math.random()*8-4),O.y-18,String(n),"#ffffff");B._int.fxBurst(w,O.x,O.y-6,"#ffe08a",3)}catch(e){}
 RC.sum.hits++;RC.sum.dmg+=n;C.sum.hits++;C.sum.dmg+=n;if(!o.heavy&&!o.noGain&&C.hooks.gain)C.hooks.gain(W,n,o);
 if(O.hp<=0){O.dead=true;try{B._int.fxBurst(w,O.x,O.y-6,O.color,10);B._int.fxText(w,O.x,O.y-26,(O.name||"Objek")+" hancur!","#ffe08a")}catch(e){}if(O.onDie)try{O.onDie(O)}catch(e){console.error(e)}}
 return n}
function drawObjs(c){for(const O of objs){if(O.dead||O.noDraw)continue;O.flash=Math.max(0,(O.flash||0)-.016);const x=R(O.x),y=R(O.y);
 c.fillStyle="rgba(8,4,16,.4)";c.beginPath();c.ellipse(x,y+1,O.r,O.r/3,0,0,6.2832);c.fill();c.fillStyle=O.flash>0?"#fff":O.color;c.fillRect(x-O.r,y-O.r*1.4,O.r*2,O.r*1.4);c.fillStyle="rgba(0,0,0,.35)";c.fillRect(x-O.r,y-O.r*.7,O.r*2,2);
 c.fillStyle="#000";c.fillRect(x-10,y-O.r*1.4-6,20,3);c.fillStyle="#d4453b";c.fillRect(x-9,y-O.r*1.4-5,18*cl(O.hp/O.maxHp,0,1),1)}}
const od0=TC.hooks.draw,oa0=TC.hooks.active;
TC.hooks.draw=(c,ox,oy)=>{if(od0)od0(c,ox,oy);if(objs.length)drawObjs(c)};
TC.hooks.active=()=>!!((oa0&&oa0())||objs.some(o=>!o.dead));
/* ---------- damage ke unit raid (dipanggil TC.hit) ---------- */
function slow(U,f,t){U.bf=U.bf||{};U.bf.rbslow={t,spd:-cl(f,0,.9)};U.__slow=Math.max(U.__slow||0,t)}
function raidHit(W,mult,o){o=o||{};if(W.__obj)return objHit(W,mult,o);const U=W.__raid,S=RS(),w=S.w;if(!U||U.dead||U.hp<=0||U.spawnT>0||!C.st)return 0;
 const st=o.st||C.st,p=st.pt,eg=st.eg,pt=S.pt;let m=mult,cm=1,crit=false;
 if(!o.dot){
  if(p.crit&&Math.random()<p.crit){cm*=p.critM;crit=true}
  if(eg.xdmg&&Math.random()<eg.xdmg.c){cm*=1+eg.xdmg.m;crit=true}
  if(st.ds.crit&&Math.random()<st.ds.crit){cm*=st.ds.mult;crit=true}
  if(st.eaCrit&&Math.random()<st.eaCrit){cm*=1.5;crit=true}}
 m*=cm*(1+(p.fox||0))*(o.magic?1+st.magic:1);
 if(C.hooks.mult)m*=C.hooks.mult(W,o);
 if(p.vuln&&U.__slow>0)m*=1+p.vuln;if(U.__mark>0)m*=1.3;
 const a=st.atk*m*(.92+Math.random()*.16),kb=o.dot?0:(o.kb||0);let n;
 if(!o.dot&&eg.exec&&!ELITE(U)&&U.hp/U.maxHp<eg.exec.v)n=B.damageUnit(w,U,U.hp+999,pt,{knock:kb});
 else n=B.damageUnit(w,U,a,pt,{knock:kb});
 if(!n)return 0;RC.sum.hits++;RC.sum.dmg+=n;C.sum.hits++;C.sum.dmg+=n;
 if(crit){RC.sum.crit++;try{B._int.fxText(w,U.x+5,U.y-26,"CRIT","#d58cff")}catch(e){}}
 if(!o.heavy&&!o.noGain&&!o.dot&&C.hooks.gain)C.hooks.gain(W,n,o);
 if(!o.dot){
  if(eg.steal&&pt&&!pt.dead)pt.hp=Math.min(pt.maxHp,pt.hp+n*eg.steal.v);
  if(!U.dead){
   if(eg.burn&&Math.random()<eg.burn.c)U.__burn={t:eg.burn.dur||3,d:eg.burn.d,k:0};
   if(eg.slow&&Math.random()<eg.slow.c)slow(U,1-eg.slow.f,eg.slow.dur||2);
   if(eg.stun&&Math.random()<eg.stun.c&&!ELITE(U))U.__fz=Math.max(U.__fz||0,eg.stun.dur||1);
   if(eg.mark&&Math.random()<eg.mark.c)U.__mark=eg.mark.dur||4;
   if(p.slow)slow(U,p.slow,2)}}
 return n}
C.hooks.raidHit=raidHit;
C.hooks.blocked=()=>active()&&!!(RS().pt&&RS().pt.dead);
/* ---------- loop: sinkron target + HP sebelum/sesudah sistem Town ---------- */
let pokeT=0;function poke(){C.touch=true;pokeT=.25}
const prev=NP.update;
NP.update=function(dt,t){let on=false,pt=null,k=1,hp0=0,mx0=0;
 try{if(active()){on=true;sync();pt=RS().pt;const st=C.st;
   if(st&&st.hp>0&&pt.maxHp>0&&!pt.dead){k=pt.maxHp/st.hp;C.maxHp=st.hp;C.hp=Math.max(1,pt.hp/k);hp0=C.hp;mx0=C.maxHp}}
  else if(swapped)unsync()}catch(e){fail(e)}
 const r=prev.apply(this,arguments);
 try{if(on&&pt&&mx0&&!pt.dead&&C.maxHp===mx0){const d=C.hp-hp0;if(d>.01)pt.hp=Math.min(pt.maxHp,pt.hp+d*k);   /* heal skill hero -> HP raid */
   const a=TS.hero(C.hero);if(a&&a.invuln>pt.invuln)pt.invuln=a.invuln}   /* kebal ULT -> kebal raid */
  if(on&&pt){const el=document.querySelector("#tc-hud .tn span:last-child");if(el)el.textContent=R(pt.hp)+"/"+R(pt.maxHp)}   /* HUD: skala HP raid */
 }catch(e){fail(e)}
 if(pokeT>0){pokeT-=dt;if(pokeT<=0)C.touch=false}
 return r};
/* dummy/Boneka Tes tidak boleh masuk daftar target raid */
const add0=TC.addTarget;TC.addTarget=function(t){if(swapped){t.def=t.def||0;return t}return add0.apply(this,arguments)};
/* ---------- tombol sentuh raid -> sistem yang sama ---------- */
function bind(){const bx=document.getElementById("raid-btns");if(!bx)return;
 const hook=(id,down,up)=>{const b=document.getElementById(id);if(!b||b.__rc)return;b.__rc=1;const od=b.onpointerdown,ou=b.onpointerup;
  b.onpointerdown=ev=>{if(active()){ev.preventDefault();ev.stopPropagation();down()}else if(od)od.call(b,ev)};
  if(up){const f=ev=>{if(active())up();else if(ou)ou.call(b,ev)};b.onpointerup=b.onpointercancel=b.onpointerleave=f}};
 hook("raid-atk",()=>{C.touch=true},()=>{C.touch=false});
 hook("raid-sk",()=>{TS.cast()});hook("raid-wp",()=>{THA.cast()});
 if(!document.getElementById("raid-ult")){const b=document.createElement("button");b.id="raid-ult";b.type="button";b.className="r";b.innerHTML="ULT<br>(L)";b.style.borderColor="#ffe08a";bx.appendChild(b);
  b.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();if(active())TS.ult()}}}
setInterval(()=>{try{if(inRaid())bind()}catch(e){}},400);
/* ---------- HUD raid (energi/skill/senjata/ULT dari sistem Dungeon) ---------- */
function hud(){const a=TS.hero(C.hero);if(!a||!C.st)return"";const W=window.__weapons,WR=window.__weaponsRt,eq=W&&W.equipped?W.equipped(C.hero):null,cd=eq&&WR&&WR.R?(WR.R.cd[eq.id]||0):0,P=RB.party,ch=P&&P.on?P.chain:null;
 return '<div class="bb">'+C.st.base.name+' \u00b7 Energi '+R(a.energy)+'/100</div><div class="bar"><i style="width:'+cl(a.energy,0,100)+'%;background:#c58cff"></i></div>'+
  '<div class="bb" style="font-size:10px">U Skill '+(a.skillCd>0?'('+Math.ceil(a.skillCd)+'s)':'SIAP')+(eq?' \u00b7 R '+(eq.short||eq.name||eq.id)+(cd>0?' ('+Math.ceil(cd)+'s)':' SIAP'):'')+'</div>'+
  '<div class="bb" style="font-size:10px">L ULT '+Math.floor(a.ult)+'%'+(ch?' \u00b7 F CHAIN '+(ch.cd>0?Math.ceil(ch.cd)+'s':Math.floor(ch.g)+'%'):'')+'</div>'}
function validate(){const o={ok:true,errs:[]};
 if(typeof TC.hooks.raidHit!=="function")o.errs.push("raidHit");if(!TS.ready&&!TS.game)o.errs.push("adapter Dungeon belum siap");
 try{const s=RB.resolve("assassin",{hpMul:1});if(!(s.atk>0))o.errs.push("resolve")}catch(e){o.errs.push("resolve")}
 o.ok=!o.errs.length;return o}
Object.assign(RC,{active,hud,validate,poke,addObject,targets:()=>list.slice(),objects:()=>objs.slice()});
Object.defineProperties(RC,{swapped:{get:()=>swapped},state:{get:()=>({active:active(),swapped,targets:list.length,errs:RC.errs,failed:RC.failed,sum:RC.sum})}});
window.__raidCombat=RC;
})();
});

/* >>> blok #64 [town-raid-siege] */
HC.add(64,"town-raid-siege",function(){
/* ===== TOWN HUB — PHASE 24: PENGEPUNGAN APEP (10 ronde · bandit ganas · gerbang dungeon · bos akhir) =====
   Dipakai modul raid lewat hook kecil: begin · round · scale · tick · draw · screen · busy · bossDone · stop · clear.
   · GANAS   : HP/ATK/gerak/kecepatan serang musuh naik per tingkat & per ronde; mulai ronde 6 musuh sekarat MENGAMUK.
   · GERBANG : portal dungeon muncul di dalam kota, memuntahkan monster (Hound/Warden/Mage/Fiend) sampai dihancurkan hero atau isinya habis.
   · APEP    : bos ronde 10, sprite dari __apepDesign (desain boss dungeon, dibaca saja). Serpent Strike · Chaos Venom · Devour · Darkness;
               Fase II (HP <= 50%) lebih cepat/kuat dan membuka gerbang dungeon. Tidak memanggil modul boss dungeon (__apep) & tidak menulis localStorage.
   API: window.__raidSiege = { CFG, begin, round, scale, tick, draw, screen, busy, bossDone, stop, clear, boss, portals, openPortal, validate } */
(()=>{"use strict";
const B=window.__bandits,TR=window.__townRaid,NP=window.__townNpc,D=window.__apepDesign;
if(!B||!B.companions||!TR||!NP||!D||window.__raidSiege){console.warn("[RaidSiege] prasyarat tidak lengkap");return}
const CP=B.companions,I=B._int,TAU=Math.PI*2,R=Math.round,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;
const CFG={
 frenzyRound:6,frenzyAt:.35,
 portal:{r:11,hp:200,hpRound:.09,open:1.6,every:4.6,everyTier:.6,count:4,linger:6},
 apep:{r:22,speed:20,def:7,atk:42,spawn:2.8,death:2.8,shift:1.8,gap:[1.5,1.0],
  strike:{wind:1.1,n:[3,4],r:[26,30],int:.45,reach:175,mult:1.5,cap:.32,rec:.8},
  venom:{wind:.9,n:[5,7],spread:.85,speed:105,range:230,mult:.7,cap:.22,cd:[8,6],rec:.7,poison:{dur:4,tick:.5,frac:.015}},
  devour:{wind:1.35,r:[24,28],reach:200,lock:.68,mult:2.6,cap:.55,cd:[11,8],rec:1.1},
  dark:{wind:1.2,dur:[7,9],cd:[24,18],first:12,vision:62},
  portal:{cd:17,max:2,count:3}}};
const Q={S:null,api:null,portals:[],boss:null,done:false,t:0};
const live=S=>S.w.targets.filter(t=>!t.dead&&t.hp>0);
/* ---------- ganas: skala stat per tingkat & ronde ---------- */
function scale(S,u){const k=S.plan&&S.plan.scale;if(!k||u.__sc||(u.T&&u.T.boss))return u;const r=Math.max(0,S.wave-1);
 const hp=R(u.T.hp*k.hp*(1+.085*r));
 u.T=Object.assign({},u.T,{hp,atk:u.T.atk*k.atk*(1+.055*r),speed:u.T.speed*(1+k.spd+.012*r)});
 u.hp=u.maxHp=hp;u.fero=k.aspd+.018*r;u.__sc=1;u.siege=true;return u}
/* ---------- gerbang dungeon ---------- */
function openPortal(S,o){o=o||{};if(!S.w)return null;const C=CFG.portal,k=S.plan.scale,tier=S.plan.tier,r=Math.max(0,S.wave-1);
 const p=Q.api.spot({min:o.min||90,max:o.max||250,clear:14,avoid:Q.portals.filter(q=>!q.gone),gap:62});if(!p)return null;
 const hp=R(C.hp*k.hp*(1+C.hpRound*r));
 const P={x:p.x,y:p.y,r:C.r,hp,maxHp:hp,t:0,next:C.open+.4,left:o.count||C.count+Math.floor(r/3)+(tier-1),every:C.every-C.everyTier*(tier-1),linger:C.linger,gone:false,goneT:0,obj:null,smashed:false};
 Q.portals.push(P);I.fxRing(S.w,P.x,P.y-12,34,"#c04aff",.9);return P}
function attach(P){const RC=window.__raidCombat;if(P.obj||!RC||!RC.addObject||!RC.active())return;
 P.obj=RC.addObject({x:P.x,y:P.y,r:P.r,hp:P.hp,maxHp:P.maxHp,def:2,name:"Gerbang Dungeon",color:"#c04aff",noDraw:true,onDie:()=>{P.smashed=true;shut(Q.S,P);if(Q.S&&Q.S.stats)Q.S.stats.portals++}})}
function shut(S,P){if(P.gone)return;P.gone=true;P.goneT=0;if(P.obj){P.obj.dead=true}if(S&&S.w){I.fxRing(S.w,P.x,P.y-12,30,"#e0b0ff",.6);I.fxBurst(S.w,P.x,P.y-12,"#c04aff",14)}}
function monsterId(S){const r=S.wave,x=S.w.rand();
 if(r>=6&&x<.12)return"fiend";if(r>=4&&x<.4)return"caster";return x<.7?"hound":"warden"}
function portalTick(S,dt){const w=S.w;
 for(let i=Q.portals.length-1;i>=0;i--){const P=Q.portals[i];P.t+=dt;
  if(P.gone){P.goneT+=dt;if(P.goneT>.6)Q.portals.splice(i,1);continue}
  if(P.t>=CFG.portal.open)attach(P);if(P.obj)P.hp=P.obj.hp;
  if(P.left>0){P.next-=dt;
   if(P.next<=0&&Q.api.alive().length<Q.api.CFG.maxAlive){P.next=P.every;P.left--;
    const m=CP.spawnMon(w,monsterId(S),P.x+(w.rand()-.5)*14,P.y+6,null,{});if(m){scale(S,m);m.__gate=3}
    I.fxRing(w,P.x,P.y-10,20,"#7cff3a",.4);I.fxBurst(w,P.x,P.y-8,"#c04aff",8)}}
  else{P.linger-=dt;if(P.linger<=0)shut(S,P)}}}
const busy=()=>Q.portals.filter(p=>!p.gone).length;
function drawPortal(c,P){const x=R(P.x),y=R(P.y),t=P.t,open=cl(t/CFG.portal.open,0,1),k=P.gone?cl(1-P.goneT/.6,0,1):1;
 const px=(a,b,w,h,col)=>{c.fillStyle=col;c.fillRect(x+a,y+b,w,h)};
 c.save();c.globalAlpha=k;
 c.fillStyle="rgba(120,30,180,"+(.28+.1*Math.sin(t*5)).toFixed(2)+")";c.beginPath();c.ellipse(x,y+2,22*open,7*open,0,0,TAU);c.fill();
 const rise=R((1-open)*30);c.beginPath();c.rect(x-24,y-50,48,52);c.clip();c.translate(0,rise);
 /* pusaran */
 c.fillStyle="#0b0414";c.fillRect(x-9,y-28,18,28);
 for(let i=0;i<4;i++){const s=(t*.7+i/4)%1;c.strokeStyle=(i&1?"rgba(124,255,58,":"rgba(192,74,255,")+(1-s).toFixed(2)+")";c.lineWidth=1.5;c.beginPath();c.ellipse(x,y-14,9*(1-s)+1,13*(1-s)+1,t*2+i,0,TAU*.78);c.stroke()}
 px(-1,-15,2,2,"#f4e0ff");
 /* lengkungan batu */
 for(const sx of[-15,9]){px(sx-1,-31,8,32,"#171020");px(sx,-30,6,30,"#5b5470");px(sx,-30,2,30,"#7a7292");for(let j=-24;j<0;j+=8)px(sx,j,6,1,"#37304a");px(sx-1,-2,8,3,"#443c5c")}
 px(-17,-39,34,11,"#171020");px(-16,-38,32,9,"#5b5470");px(-16,-38,32,2,"#7a7292");px(-12,-31,24,3,"#443c5c");
 for(const hx of[-17,13]){px(hx,-43,4,5,"#171020");px(hx+1,-42,2,4,"#d9d2c0")}
 px(-4,-39,8,8,"#d9d2c0");px(-3,-37,2,2,"#171020");px(1,-37,2,2,"#171020");px(-2,-33,4,1,"#171020");
 const glow=Math.sin(t*6)>0?"#7cff3a":"#c04aff";px(-3,-37,1,1,glow);px(1,-37,1,1,glow);px(-13,-20,2,3,glow);px(11,-20,2,3,glow);
 c.restore();
 if(!P.gone&&open>=1){c.fillStyle="#000";c.fillRect(x-14,y-49,28,4);c.fillStyle="#c04aff";c.fillRect(x-13,y-48,R(26*cl(P.hp/P.maxHp,0,1)),2)}}
/* ---------- APEP ---------- */
function spawnApep(S){const w=S.w,A=CFG.apep,k=S.plan.scale;
 const p=Q.api.spot({min:120,max:230,clear:20,south:true})||Q.api.spot({min:90,max:300,clear:10});
 const hp=S.plan.bossHp;
 const T={id:"apep",type:"apep",name:"Apep",boss:true,scale:3,r:A.r,hp,speed:A.speed*(1+k.spd),def:A.def,atk:A.atk*k.atk,poise:1e9,moves:{}};
 const u={id:"apep"+(w.nextId++),type:"apep",T,faction:"bandit",mon:true,boss:true,x:p.x,y:p.y,r:A.r,hp,maxHp:hp,face:S.pt.x>=p.x?1:-1,dir:0,state:"idle",act:null,cd:{},bf:{},flash:0,kx:0,ky:0,hurtT:0,dead:false,deadT:0,
  spawnT:A.spawn,t:0,vulnT:0,enrage:false,sa:true,poise:1e9,hover:0,bow:0,siege:true,__bx:p.x,__by:p.y,
  ai:{st:"idle",t:0,gap:1,pat:null,ph:0,cd:{venom:3,devour:6,dark:A.dark.first,portal:6},last:null,far:0,areas:[],strikes:[],projs:[],bite:null,dark:null,poison:null,dieT:0,rec:0}};
 w.units.push(u);Q.boss=u;
 I.fxRing(w,p.x,p.y-20,80,"#c04aff",1.2);I.fxRing(w,p.x,p.y-20,46,"#7cff3a",.9);w.shake=Math.max(w.shake,6);return u}
function hurt(S,u,t,mult,cap,o){o=o||{};if(!t||t.dead||t.invuln>0)return false;const a=u.ai;
 let n=u.T.atk*(a.ph?1.3:1)*mult*(100/(100+(t.def||0)*4))*(.92+S.w.rand()*.16);if(cap&&t.kind!=="hall")n=Math.min(n,Math.ceil(t.maxHp*cap));n=Math.max(1,R(n));
 t.hp=Math.max(0,t.hp-n);t.flash=.15;t.invuln=o.iframes==null?.3:o.iframes;
 if(o.knock&&t.kind!=="hall"){const d=Math.atan2(t.y-o.fy,t.x-o.fx);t.kx+=Math.cos(d)*o.knock;t.ky+=Math.sin(d)*o.knock}
 I.fxText(S.w,t.x,t.y-14,"-"+n,"#ff6a5a");I.fxBurst(S.w,t.x,t.y-6,"#ff6a5a",4);if(t.hp<=0){t.dead=true;I.fxText(S.w,t.x,t.y-22,"K.O.","#ffe08a")}
 if(S.w.onHit)S.w.onHit(u,t,n);return true}
const reach=(u,t,r)=>hyp(t.x-u.x,t.y-u.y)<=r+(t.r||5);
const mouth=u=>({x:u.x+u.face*34,y:u.y-10});
function choose(S,u){const a=u.ai,A=CFG.apep,L=live(S);if(!L.length)return null;const pt=S.pt,c=[];
 if(a.cd.dark<=0&&!a.dark)c.push(["darkness",3]);
 if(a.cd.devour<=0&&!pt.dead&&reach(u,pt,A.devour.reach))c.push(["devour",3]);
 if(a.cd.venom<=0&&L.some(t=>reach(u,t,A.venom.range*.85)))c.push(["venom",2.4]);
 if(L.some(t=>reach(u,t,A.strike.reach)))c.push(["strike",3]);
 const f=c.filter(q=>q[0]!==a.last),M=f.length?f:c;if(!M.length)return null;let sum=0;for(const q of M)sum+=q[1];let r=S.w.rand()*sum;for(const q of M){r-=q[1];if(r<=0)return q[0]}return M[0][0]}
const windOf=(a,p)=>(CFG.apep[p==="darkness"?"dark":p].wind)*(a.ph?.85:1);
function begin1(S,u,p){const a=u.ai,A=CFG.apep,w=S.w;a.pat=p;a.last=p;a.st="windup";a.t=0;a.areas=[];
 const L=live(S),pt=S.pt;
 if(p==="strike"){const n=A.strike.n[a.ph],r=A.strike.r[a.ph],pool=L.filter(t=>reach(u,t,A.strike.reach));
  pool.sort((x,y)=>(x===pt?-1:y===pt?1:x.kind==="hall"?-1:y.kind==="hall"?1:0));
  for(let i=0;i<n;i++){const t=pool[i%pool.length],j=i>=pool.length?{x:(w.rand()-.5)*70,y:(w.rand()-.5)*50}:{x:0,y:0};a.areas.push({x:t.x+j.x,y:t.y+j.y,r})}}
 else if(p==="venom"){const m=mouth(u),near=!pt.dead&&reach(u,pt,A.venom.range)?pt:L.slice().sort((x,y)=>hyp(x.x-u.x,x.y-u.y)-hyp(y.x-u.x,y.y-u.y))[0];
  const dir=Math.atan2(near.y-6-m.y,near.x-m.x),n=A.venom.n[a.ph];u.face=near.x>=u.x?1:-1;
  for(let i=0;i<n;i++)a.areas.push({a:dir+(i/(n-1)-.5)*A.venom.spread*2})}
 else if(p==="devour"){a.areas.push({x:pt.x,y:pt.y,r:A.devour.r[a.ph],lock:false});u.face=pt.x>=u.x?1:-1}}
function fire(S,u){const a=u.ai,A=CFG.apep,w=S.w,p=a.pat;a.st="recover";a.t=0;
 if(p==="strike"){a.strikes=a.areas.map((z,i)=>({x:z.x,y:z.y,r:z.r,at:i*A.strike.int+.1,t:0,done:false}));a.rec=(a.areas.length-1)*A.strike.int+.35+A.strike.rec;Q.api.announce("SERPENT STRIKE","Menghindar dari lingkaran merah!",1.4)}
 else if(p==="venom"){const m=mouth(u),V=A.venom;for(const z of a.areas)a.projs.push({x:m.x,y:m.y,vx:Math.cos(z.a)*V.speed,vy:Math.sin(z.a)*V.speed,life:V.range/V.speed});a.cd.venom=V.cd[a.ph];a.rec=.45+V.rec;I.fxBurst(w,m.x,m.y,"#7cff3a",10)}
 else if(p==="devour"){const z=a.areas[0];a.bite={x:z.x,y:z.y,r:z.r,t:0,done:false};a.cd.devour=A.devour.cd[a.ph];a.rec=.45+A.devour.rec}
 else{a.dark={t:0,dur:A.dark.dur[a.ph]};a.cd.dark=A.dark.cd[a.ph];a.rec=1.3;I.fxRing(w,u.x,u.y-60,90,"#c04aff",.9);w.shake=Math.max(w.shake,4);Q.api.announce("DARKNESS","Jarak pandang menyempit",1.8)}}
function die(S,u){Q.api.announce("APEP TUMBANG!","Ular kekacauan runtuh — kota selamat",3);const w=S.w;
 for(const o of w.units)if(o!==u&&!o.dead){o.hp=0;o.dead=true;o.state="dead";o.deadT=0}
 w.projs.length=0;for(const P of Q.portals)shut(S,P);w.shake=Math.max(w.shake,8);I.fxRing(w,u.x,u.y-30,110,"#7cff3a",1.2);S.queue.length=0}
function apepTick(S,u,dt){const a=u.ai,A=CFG.apep,w=S.w;
 if(u.dead){if(!a.dieT){a.strikes.length=a.projs.length=a.areas.length=0;a.bite=a.dark=a.poison=null;die(S,u)}a.dieT+=dt;u.deadT=Math.min(u.deadT,1);if(a.dieT>=A.death)Q.done=true;return}
 /* kebal beku/lambat/dorong */
 u.__fz=0;u.__slow=0;delete u.bf.rbslow;u.kx=u.ky=0;u.state="idle";u.hurtT=0;u.x=u.__bx;u.y=u.__by;
 if(u.spawnT>0)return;
 const pt=S.pt;
 if(!a.ph&&u.hp<=u.maxHp*.5){a.ph=1;a.st="shift";a.t=0;a.areas=[];a.strikes.length=0;a.bite=null;
  I.fxRing(w,u.x,u.y-40,100,"#ff4adf",1);I.fxBurst(w,u.x,u.y-50,"#c04aff",20);w.shake=Math.max(w.shake,6);Q.api.announce("FASE II — CHAOS DEVOURER","Apep mengamuk & membuka gerbang dungeon!",3)}
 for(const k in a.cd)a.cd[k]=Math.max(0,a.cd[k]-dt);
 if(a.ph&&a.cd.portal<=0&&busy()<A.portal.max){if(openPortal(S,{count:A.portal.count,min:70,max:230}))a.cd.portal=A.portal.cd}
 if(a.dark){a.dark.t+=dt;if(a.dark.t>=a.dark.dur+1)a.dark=null}
 const L=live(S);let near=null,nd=1e9;for(const t of L){const d=hyp(t.x-u.x,t.y-u.y)*(t===pt?.8:1);if(d<nd){nd=d;near=t}}
 a.t+=dt;
 if(a.st==="idle"){a.gap-=dt;
  if(near){const d=hyp(near.x-u.x,near.y-u.y);if(Math.abs(near.x-u.x)>6)u.face=near.x>u.x?1:-1;
   if(d>105){I.moveToward(w,u,Math.atan2(near.y-u.y,near.x-u.x),u.T.speed*(a.ph?1.3:1),dt)}
   /* target terlalu jauh terlalu lama: Apep menyelam & muncul dekat hero */
   a.far=d>A.strike.reach?a.far+dt:0;
   if(a.far>5&&!pt.dead){const q=Q.api.spot({near:pt,min:70,max:130,clear:10});if(q){I.fxRing(w,u.x,u.y-20,60,"#c04aff",.7);u.x=q.x;u.y=q.y;I.fxRing(w,u.x,u.y-20,60,"#7cff3a",.7);w.shake=Math.max(w.shake,4);a.far=0;a.gap=.8}}}
  if(a.gap<=0){const p=choose(S,u);if(p)begin1(S,u,p)}}
 else if(a.st==="windup"){const W=windOf(a,a.pat);
  if(a.pat==="devour"){const z=a.areas[0];if(!z.lock){if(!pt.dead){z.x=pt.x;z.y=pt.y}if(a.t>=W*A.devour.lock){z.lock=true;I.fxRing(w,z.x,z.y,z.r,"#ff2a8a",.3)}}}
  if(a.t>=W)fire(S,u)}
 else if(a.st==="recover"){if(a.t>=a.rec){a.st="idle";a.t=0;a.gap=A.gap[a.ph];a.pat=null;a.areas=[]}}
 else if(a.st==="shift"){if(a.t>=A.shift){a.st="idle";a.t=0;a.gap=.6;a.pat=null}}
 u.__bx=u.x;u.__by=u.y;
 /* hantaman, gigitan, racun */
 for(let i=a.strikes.length-1;i>=0;i--){const z=a.strikes[i];z.t+=dt;
  if(!z.done&&z.t>=z.at){z.done=true;I.fxRing(w,z.x,z.y,z.r,"#ff5a9a",.35);I.fxBurst(w,z.x,z.y-4,"#2c1a4a",10);w.shake=Math.max(w.shake,3);
   for(const t of live(S))if(reach(z,t,z.r))hurt(S,u,t,A.strike.mult,A.strike.cap,{knock:60,fx:z.x,fy:z.y})}
  if(z.done&&z.t>=z.at+.35)a.strikes.splice(i,1)}
 if(a.bite){const z=a.bite;z.t+=dt;
  if(!z.done&&z.t>=.28){z.done=true;I.fxRing(w,z.x,z.y,z.r+8,"#ff2a8a",.4);I.fxBurst(w,z.x,z.y-4,"#f4f0dc",12);w.shake=Math.max(w.shake,5);
   for(const t of live(S))if(reach(z,t,z.r))hurt(S,u,t,A.devour.mult,A.devour.cap,{knock:90,fx:u.x,fy:u.y,iframes:.5})}
  if(z.t>=.8)a.bite=null}
 for(let i=a.projs.length-1;i>=0;i--){const q=a.projs[i];q.x+=q.vx*dt;q.y+=q.vy*dt;q.life-=dt;let gone=q.life<=0;
  if(!gone)for(const t of live(S))if(hyp(t.x-q.x,(t.y-6)-q.y)<=(t.r||5)+4){if(hurt(S,u,t,A.venom.mult,A.venom.cap,{iframes:.2})){gone=true;if(t===S.pt)a.poison={t:A.venom.poison.dur,k:0};I.fxBurst(w,t.x,t.y-6,"#7cff3a",6)}break}
  if(gone)a.projs.splice(i,1)}
 if(a.poison){const V=a.poison,C=A.venom.poison;if(pt.dead)a.poison=null;else{V.t-=dt;V.k+=dt;if(V.k>=C.tick){V.k-=C.tick;const n=Math.min(Math.ceil(pt.maxHp*C.frac),Math.max(0,Math.floor(pt.hp)-1));if(n>0){pt.hp-=n;I.fxText(w,pt.x,pt.y-18,"-"+n,"#9dff5a")}}if(V.t<=0)a.poison=null}}}
function pose(u){const a=u.ai,A=CFG.apep,P={ph:!!a.ph,t:u.t,mv:!!u.moving,pat:null,p:0,a:0,r:0,d:0};
 if(u.dead){P.d=cl(a.dieT/A.death,0,1);return P}
 if(u.spawnT>0){P.pat="darkness";P.p=cl(1-u.spawnT/A.spawn,0,1);return P}
 if(a.st==="shift"){P.pat="darkness";const k=a.t/A.shift;if(k<.7)P.p=cl(k/.7,0,1);else{P.p=1;P.a=cl((k-.7)/.3,0,1)}}
 else if(a.st==="windup"){P.pat=a.pat;P.p=cl(a.t/windOf(a,a.pat),.01,1)}
 else if(a.st==="recover"&&a.pat){P.pat=a.pat;P.p=1;const f=cl(a.t/a.rec,0,1);
  if(a.pat==="strike"&&a.strikes.length){const k=(a.t%A.strike.int)/A.strike.int;P.a=cl(k<.6?k/.6:1-(k-.6)/.4,.01,1)}
  else if(f<.45)P.a=cl(f/.45,.01,1);else{P.a=1;P.r=cl((f-.45)/.55,0,1)}}
 return P}
function drawApep(c,u,ox,oy){const x=R(u.x-ox),y=R(u.y-oy),a=u.ai;
 const gl=D.render(pose(u),Math.min(.75,u.flash*4));
 const em=u.spawnT>0?cl(1-u.spawnT/CFG.apep.spawn,0,1):1;
 c.save();c.fillStyle="rgba(0,0,0,.45)";c.beginPath();c.ellipse(x,y+4,60*em,13*em,0,0,TAU);c.fill();
 c.fillStyle=a.ph?"rgba(255,74,223,.14)":"rgba(124,255,58,.10)";c.beginPath();c.ellipse(x,y+3,72*em,18*em,0,0,TAU);c.fill();
 if(em<1){c.beginPath();c.rect(x-150,y-180,300,188);c.clip()}
 D.blit(c,x,y+R((1-em)*110),u.face>0,1,gl,1);c.restore()}
/* ---------- hook modul raid ---------- */
function begin(S,api){clear();Q.S=S;Q.api=api;Q.t=0}
function round(S,wv){Q.S=S;
 if(wv.boss){for(const o of S.w.units)if(!o.dead){o.hp=0;o.dead=true;o.state="dead";o.deadT=0}S.w.projs.length=0;for(const P of Q.portals)shut(S,P);spawnApep(S);return}
 for(let i=0;i<wv.portals;i++)openPortal(S)}
function tick(S,dt){if(!S.w||!Q.api)return;Q.t+=dt;portalTick(S,dt);if(Q.boss)apepTick(S,Q.boss,dt);
 if(S.wave>=CFG.frenzyRound)for(const u of S.w.units){if(u.dead||u.enrage||u.boss||u.spawnT>0||u.hp>u.maxHp*CFG.frenzyAt)continue;u.enrage=true;I.fxText(S.w,u.x,u.y-30,"AMUK!","#ff5a3a");I.fxRing(S.w,u.x,u.y,18,"#ff5a3a",.45)}
 hudBoss(S)}
/* raid selesai: hentikan serangan & gerbang (Apep yang menang tetap berdiri) */
function stop(S){for(const P of Q.portals)shut(S,P);Q.portals.length=0;if(Q.boss){const a=Q.boss.ai;a.strikes.length=a.projs.length=a.areas.length=0;a.bite=a.dark=a.poison=null;a.st="idle";a.pat=null}hideBoss()}
function clear(){for(const P of Q.portals)if(P.obj)P.obj.dead=true;Q.portals.length=0;Q.boss=null;Q.done=false;hideBoss()}
/* ---------- telegraf & efek dunia (di atas sprite) ---------- */
function ring(c,x,y,r,fill,line,w){c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.strokeStyle=line;c.lineWidth=w||1.5;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}
function teles(c,u){const a=u.ai,A=CFG.apep,t=u.t;
 if(a.st==="windup"){const q=cl(a.t/windOf(a,a.pat),0,1);
  if(a.pat==="strike")for(const z of a.areas){ring(c,z.x,z.y,z.r,"rgba(160,30,90,"+(.1+.2*q).toFixed(2)+")","rgba(255,80,140,.85)",1.5);ring(c,z.x,z.y,z.r*q,"rgba(255,120,180,"+(.2+.25*q).toFixed(2)+")","rgba(0,0,0,0)")}
  if(a.pat==="devour"){const z=a.areas[0];ring(c,z.x,z.y,z.r,"rgba(255,42,138,"+(z.lock?.2+.3*q:.1).toFixed(2)+")",z.lock?"#ff2a8a":"rgba(255,160,230,.85)",z.lock?3:1.5);c.beginPath();c.moveTo(z.x-z.r-7,z.y);c.lineTo(z.x+z.r+7,z.y);c.moveTo(z.x,z.y-z.r-7);c.lineTo(z.x,z.y+z.r+7);c.stroke()}
  if(a.pat==="venom"){const m=mouth(u);c.strokeStyle="rgba(124,255,58,"+(.2+.55*q).toFixed(2)+")";c.lineWidth=1.5;c.setLineDash([5,5]);for(const z of a.areas){c.beginPath();c.moveTo(m.x,m.y);c.lineTo(m.x+Math.cos(z.a)*A.venom.range*.7,m.y+Math.sin(z.a)*A.venom.range*.7);c.stroke()}c.setLineDash([])}}
 for(const z of a.strikes)if(!z.done)ring(c,z.x,z.y,z.r,"rgba(255,80,140,.35)","#ff5a9a",2);
 if(a.bite&&!a.bite.done)ring(c,a.bite.x,a.bite.y,a.bite.r,"rgba(255,42,138,.5)","#ff2a8a",3);
 for(const p of a.projs){c.fillStyle="rgba(124,255,58,.35)";c.beginPath();c.arc(p.x,p.y,6,0,TAU);c.fill();c.fillStyle="#3bbf2a";c.fillRect(R(p.x)-3,R(p.y)-3,6,6);c.fillStyle="#d8ff8a";c.fillRect(R(p.x)-1,R(p.y)-2,3,3)}
 if(a.poison&&Q.S&&Q.S.pt){c.fillStyle="rgba(124,255,58,.25)";c.beginPath();c.arc(Q.S.pt.x,Q.S.pt.y-8,12+Math.sin(t*8)*1.5,0,TAU);c.fill()}}
function draw(c,S){if(Q.boss&&!Q.boss.dead)teles(c,Q.boss)}
const DKc=document.createElement("canvas"),DX=DKc.getContext("2d");
function screen(c,S,ox,oy){const vw=c.canvas.width,vh=c.canvas.height,u=Q.boss;
 if(u&&!u.dead&&u.ai.dark&&S.pt){const d=u.ai.dark,F=CFG.apep.dark,k=d.t<.7?d.t/.7:d.t>d.dur?cl(1-(d.t-d.dur),0,1):1;
  if(DKc.width!==vw||DKc.height!==vh){DKc.width=vw;DKc.height=vh}
  DX.globalCompositeOperation="source-over";DX.clearRect(0,0,vw,vh);DX.fillStyle="rgba(3,0,8,"+(.93*k).toFixed(3)+")";DX.fillRect(0,0,vw,vh);DX.globalCompositeOperation="destination-out";
  const x=S.pt.x-ox,y=S.pt.y-oy-8,r=F.vision+(420-F.vision)*(1-k),g=DX.createRadialGradient(x,y,r*.5,x,y,r);g.addColorStop(0,"rgba(0,0,0,1)");g.addColorStop(1,"rgba(0,0,0,0)");DX.fillStyle=g;DX.fillRect(x-r,y-r,r*2,r*2);
  c.drawImage(DKc,0,0);
  c.save();c.translate(-ox,-oy);teles(c,u);c.fillStyle="#e8ff3a";c.fillRect(R(u.x+u.face*14),R(u.y-100),3,2);c.fillRect(R(u.x+u.face*22),R(u.y-99),3,2);c.restore()}
 /* penunjuk arah gerbang dungeon & Apep di luar layar */
 const arrow=(wx,wy,col)=>{const sx=wx-ox,sy=wy-oy;if(sx>8&&sx<vw-8&&sy>8&&sy<vh-8)return;const ax=cl(sx,14,vw-14),ay=cl(sy,30,vh-30);c.save();c.translate(ax,ay);c.rotate(Math.atan2(sy-vh/2,sx-vw/2));c.globalAlpha=.65+.35*Math.sin(Q.t*7);c.fillStyle=col;c.beginPath();c.moveTo(8,0);c.lineTo(-5,-6);c.lineTo(-2,0);c.lineTo(-5,6);c.fill();c.restore()};
 for(const P of Q.portals)if(!P.gone)arrow(P.x,P.y-16,"#d07aff");
 if(u&&!u.dead)arrow(u.x,u.y-40,"#7cff3a")}
/* ---------- bar HP bos ---------- */
let el=null,key="";
function hudBoss(S){const u=Q.boss;if(!u){hideBoss();return}
 if(!el){const s=document.createElement("style");s.textContent="#raid-boss{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 10px);transform:translateX(-50%);z-index:100001;pointer-events:none;width:min(46vw,420px);text-align:center;font:800 11px/1.3 ui-monospace,Menlo,Consolas,monospace;color:#e8ffd0;text-shadow:1px 1px 0 #000}"+
  "#raid-boss .b{position:relative;height:12px;margin-top:3px;background:#170a24;border:2px solid #7cff3a}#raid-boss .b i{display:block;height:100%;background:linear-gradient(#b8ff3a,#3bbf2a)}#raid-boss .b s{position:absolute;left:50%;top:0;bottom:0;width:2px;background:#fff}#raid-boss.p2 .b{border-color:#ff4adf}#raid-boss.p2 .b i{background:linear-gradient(#ff6ae8,#8a1ab0)}";
  document.head.appendChild(s);el=document.createElement("div");el.id="raid-boss";el.innerHTML='<div class="n"></div><div class="b"><i></i><s></s></div>';document.body.appendChild(el)}
 const nav=window.__townNav,on=!(nav&&nav.inside);el.style.display=on?"":"none";if(!on)return;
 const f=cl(u.hp/u.maxHp,0,1),k=[u.ai.ph,R(f*1000),R(u.hp)].join();if(k===key)return;key=k;el.className=u.ai.ph?"p2":"";
 el.querySelector(".n").textContent="APEP — "+(u.ai.ph?"CHAOS DEVOURER":"SERPENT OF CHAOS")+" · "+Math.ceil(u.hp)+"/"+u.maxHp;el.querySelector(".b i").style.width=(f*100)+"%"}
function hideBoss(){if(el){el.style.display="none";key=""}}
setInterval(()=>{const e=window.__townEnv,S=Q.S,nv=window.__townNav;if(el&&(!e||!e.running||!S||!S.w||S.mode==="over"||(nv&&nv.inside)))hideBoss()},250);
/* ---------- gambar dalam urutan-y kota ---------- */
const ovVis=NP.visible;NP.visible=function(ox,oy,vw,vh){const L=ovVis.apply(this,arguments);if(!L||!Q.S||!Q.S.w)return L;let n=0;
 for(const P of Q.portals){if(P.x<ox-30||P.x>ox+vw+30||P.y<oy-10||P.y>oy+vh+60)continue;L.push({x:P.x,y:P.y,__portal:P});n++}
 if(n)L.sort((a,b)=>a.y-b.y);return L};
const ovDraw=NP.draw;NP.draw=function(c,n,t,ox,oy){
 if(n.__portal){c.save();c.translate(-ox,-oy);drawPortal(c,n.__portal);c.restore();return}
 if(n.__raid&&n.__raid.boss){drawApep(c,n.__raid,ox,oy);return}
 return ovDraw.apply(this,arguments)};
function validate(){const issues=[];if(!D.render||!D.blit)issues.push("desain Apep");for(const id of["hound","warden","caster","fiend"])if(!CP.MONS[id])issues.push("monster "+id);return{ok:!issues.length,issues}}
window.__raidSiege={CFG,begin,round,scale,tick,draw,screen,busy,stop,clear,openPortal,validate,boss:()=>Q.boss,portals:()=>Q.portals.slice(),bossDone:()=>Q.done,version:"24"};
})();
});

/* >>> blok #65 [town-ui-scope] */
HC.add(65,"town-ui-scope",function(){
/* ===== TOWN HUB — PERBAIKAN UI TUMPANG TINDIH: UI DUNGEON = satu-satunya UI combat =====
   1) KEBOCORAN KE DUNGEON: elemen khusus Town (#tc-hud, #tch-hud, #tch-btn, #raid-startbox, #btn-tmap, dll.) disembunyikan bila Town tidak terbuka
      (class body.town-open diatur dari __townEnv.running; sebelumnya elemen itu tertinggal di layar dungeon setelah Town ditutup).
   2) COMBAT DI TOWN/RAID: tombol raid lama (ATK/GULING/SKILL/SENJATA/ULT = #raid-btns), chip party raid (#raid-party) dan baris hero di #raid-bars dihilangkan;
      combat memakai tombol/kartu/chain bar Dungeon (#hud #touch #actions #chain). Tombol Dash (K) di raid juga memicu guling raid seperti tombol K di keyboard.
   3) INFO RAID (banner persiapan/gelombang, HP Pemain & Balai Kota, bar boss) dipindah ke kolom kiri DI BAWAH panel zona Dungeon agar tidak menimpa kartu party.
   Tanpa perubahan combat, ekonomi, atau data. Bila UI Dungeon di Town tidak aktif (tanpa body.th-on), tombol raid lama tetap tampil sebagai cadangan. */
(()=>{"use strict";
const st=document.createElement("style");st.id="town-ui-scope-css";st.textContent=
"body:not(.town-open) #tc-hud,body:not(.town-open) #tch-hud,body:not(.town-open) #tch-btn,body:not(.town-open) #raid-startbox,body:not(.town-open) #raid-btns,body:not(.town-open) #raid-top,body:not(.town-open) #raid-bars,body:not(.town-open) #raid-party,body:not(.town-open) #raid-boss,body:not(.town-open) #raid-stack,body:not(.town-open) #raid-vig,body:not(.town-open) #raid-res,body:not(.town-open) #tc-atk,body:not(.town-open) #ts-skill,body:not(.town-open) #ts-ult,body:not(.town-open) #tw-btn,body:not(.town-open) #ts-hud,body:not(.town-open) #tw-hud{display:none!important}"+
"body:not(.th-on) #btn-tmap{display:none!important}"+
"body.th-on #raid-btns,body.th-on #raid-party{display:none!important}"+
"body.th-on #raid-stack{position:fixed;left:max(14px,env(safe-area-inset-left));top:calc(max(14px,env(safe-area-inset-top)) + 206px);z-index:100004;display:flex;flex-direction:column;align-items:flex-start;gap:6px;width:min(calc(100vw - 28px),330px);pointer-events:none}"+
"body.th-on #raid-stack>*{position:static!important;transform:none!important;left:auto!important;top:auto!important;bottom:auto!important;max-width:none!important;text-align:left!important}"+
"body.th-on #raid-stack>#raid-bars{width:min(60vw,220px)!important}body.th-on #raid-stack>#raid-boss{width:100%!important}"+
"body:not(.th-on) #raid-stack{display:contents}";
document.head.appendChild(st);
let stack=null;
function adopt(){
 const e=window.__townEnv,on=!!(e&&e.running);
 if(document.body.classList.contains("town-open")!==on)document.body.classList.toggle("town-open",on);
 if(!stack){stack=document.createElement("div");stack.id="raid-stack";document.body.appendChild(stack)}
 for(const id of["raid-top","raid-boss","raid-bars"]){const x=document.getElementById(id);if(x&&x.parentElement!==stack)stack.appendChild(x)}}
function loop(){try{adopt()}catch(x){}requestAnimationFrame(loop)}requestAnimationFrame(loop);
/* baris hero (energi/skill/ult/chain) di #raid-bars sudah ada di kartu & tombol Dungeon -> kosongkan saat UI Dungeon aktif */
function patchHud(){const RC=window.__raidCombat;if(!RC||RC.__uiScope||typeof RC.hud!=="function")return false;RC.__uiScope=1;const h0=RC.hud;RC.hud=function(){return document.body.classList.contains("th-on")?"":h0.apply(this,arguments)};return true}
const iv=setInterval(()=>{if(patchHud())clearInterval(iv)},300);
/* Dash (K) di raid = guling raid juga (sama seperti tombol K keyboard) */
document.addEventListener("pointerdown",ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest("#a-dash");if(!b||!document.body.classList.contains("th-on"))return;
 try{const m=window.__townRaid&&window.__townRaid.state&&window.__townRaid.state.mode;if(m!=="active"&&m!=="warning")return;
  window.dispatchEvent(new KeyboardEvent("keydown",{code:"KeyK",key:"k",bubbles:true,cancelable:true}));window.dispatchEvent(new KeyboardEvent("keyup",{code:"KeyK",key:"k",bubbles:true}))}catch(x){}},true);
window.__townUiScope={adopt,get stack(){return stack}};
})();
});

/* >>> blok #72 [town-gil-fix] */
HC.add(72,"town-gil-fix",function(){
/* ===== PERBAIKAN: musuh Dungeon tidak mati setelah memakai Gilgamesh di Town =====
   Penyebab: saat Gilgamesh memakai skill/ULT di Town, town-skill mengarahkan state privat __gilMech (variabel G) ke adapter Town (DG).
   State itu hanya dikembalikan ke game Dungeon bila loop Town masih berjalan. Jika pemain keluar Town lebih dulu, G tertinggal di DG:
   serangan/skill Gilgamesh di Dungeon lalu mengenai target Town (bukan musuh Dungeon) -> musuh tidak pernah mati.
   Perbaikan: saat Town berhenti, dan saat Dungeon mulai "playing", kembalikan G ke game asli (cara yang sama dengan restoreG milik town-skill).
   Manual (konsol): __townGFix.fix() */
(()=>{"use strict";const GM=window.__gilMech;if(!GM||window.__townGFix)return;const DEAD={dead:true};let was=false,ps=false;
const fix=()=>{const r=window.__hcGame;if(r){try{GM.cast(r,DEAD,{})}catch(e){}}};
setInterval(()=>{const e=window.__townEnv,run=!!(e&&e.running);if(was&&!run)fix();was=run;
 const r=window.__hcGame,pl=!!(r&&r.state==="playing");if(pl&&!ps&&!run)fix();ps=pl},200);
window.__townGFix={fix};})();
});
