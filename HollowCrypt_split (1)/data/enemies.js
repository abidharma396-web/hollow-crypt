/* ===== data/enemies.js — Musuh: spawn tower, skeleton baru, bandit & pendamping =====
   Dipecah dari HollowCrypt_TownHub_Phase53_DeepForest.html. Nomor blok = urutan eksekusi asli. */

/* >>> blok #11 [blok-11] */
HC.add(11,"blok-11",function(){
/* ===== WAVE 4 — ENEMY SPAWN TOWER =====
   Modul mandiri (pola sama dengan modul lain). Hanya aktif di Wave 4 tiap level.
   Hook kecil di game inti:
     - Lt.spawnWave  -> window.__spawnTower.begin(game, level) pada Wave 4
     - Zt HUD        -> hitungan "Musuh" tidak menghitung tower
     - Lighting      -> tower memancarkan cahaya ungu
     - ks()          -> window.__initTower(game) untuk bar HP tower di HUD
   Tower adalah entitas turunan kelas Enemy (et) yang masuk ke game.enemies, sehingga
   serangan hero (melee, proyektil, skill, chain) memakai damageEnemy/takeDamage yang sama.
   Musuh yang dihasilkan memakai game.spawnEnemy (HP/ATK ikut skala level). */
(()=>{
const CFG={
  maxActive:20,            /* batas musuh aktif bersamaan (tidak termasuk tower) */
  hp:800, def:4, r:10,     /* HP dasar (dikali skala level, sama seperti musuh lain) */
  buildTime:.9,            /* animasi tower muncul dari tanah */
  firstDelay:1.6,          /* jeda sebelum spawn pertama */
  openingBurst:4,          /* spawn pertama = beberapa musuh sekaligus */
  interval:4.0,            /* detik antar spawn (level 1) */
  intervalMin:2.4,         /* batas bawah interval di level tinggi */
  intervalPerLevel:.3,     /* percepatan interval per level */
  batch:2,                 /* musuh per spawn (dikali skala jumlah level) */
  spawnDist:[16,30],       /* jarak musuh muncul dari tower */
  mix:["skeleton","skeleton","skeleton","skeleton","archer","archer","archer","warrior","warrior","skeletonTank","skeletonMage"],
  dyingTime:1.3,           /* lama tower runtuh sebelum dihapus */
  reward:{coins:8,hpPotion:true}
};
const TS=16,EMPTY=Object.freeze([]);
let Tower=null;

/* ---------- util ---------- */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function activeCount(g){            /* musuh aktif = hidup (termasuk yang sedang muncul), bukan tower/boss */
  let n=0;
  for(const e of g.enemies){if(e.isTower||e.isBoss||e.remove||e.state==="dying")continue;n++}
  return n}
function findTower(g){for(const e of g.enemies)if(e.isTower&&!e.remove)return e;return null}
function clear8(map,x,y,r){         /* area di sekitar titik bebas dinding (8 arah) */
  if(map.isSolidAtPixel(x,y))return false;
  for(let i=0;i<8;i++){const a=i*Math.PI/4;if(map.isSolidAtPixel(x+Math.cos(a)*r,y+Math.sin(a)*r))return false}
  return true}

/* ---------- pilih lokasi tower: ruangan lapang, bisa dijangkau, tidak menempel hero ---------- */
function pickSpot(g){
  const dg=g.dungeon,map=g.map,hs=g.heroes.filter(h=>!h.dead);
  const ld=(g.player&&!g.player.dead)?g.player:hs[0];
  if(!dg||!map||!ld)return null;
  const pts=(dg.spawnPts&&dg.spawnPts.length)?dg.spawnPts:dg.floorPoints;
  if(!pts||!pts.length)return null;
  const nav=window.__nav;let field=null,W=0;
  try{if(nav){nav._sync(g);field=nav.field(ld.x/TS|0,ld.y/TS|0);W=nav.W}}catch(e){field=null}
  const bs=dg.bossSpawn;
  const far=p=>hs.every(h=>Math.hypot(p.x-h.x,p.y-h.y)>=90)&&(!bs||Math.hypot(p.x-bs.x,p.y-bs.y)>=60);
  const pd=p=>{if(!field)return 0;const tx=p.tx!=null?p.tx:(p.x/TS|0),ty=p.ty!=null?p.ty:(p.y/TS|0);return field[ty*W+tx]};
  for(const [rad,lo,hi] of [[26,10,28],[22,6,45],[18,0,9998],[12,0,9998]]){
    const cand=[];
    for(const p of pts){
      const d=pd(p);if(field&&(d>=65535||d<lo||d>hi))continue;
      if(far(p)&&clear8(map,p.x,p.y,rad))cand.push(p)}
    if(cand.length){const p=cand[Math.floor(Math.random()*cand.length)];return {x:p.x,y:p.y+4}}}
  return null}

/* ---------- kelas tower (dibuat lazy supaya et sudah ada) ---------- */
function build(D){
  return class SpawnTower extends D.Enemy{
    constructor(game,x,y,level){
      super(game,{id:"spawnTower",name:"Enemy Spawn Tower",sprite:"skeleton1",hp:CFG.hp,atk:0,def:CFG.def,speed:0,
        r:CFG.r,stagger:0,superArmor:true,
        attack:{kind:"circle",range:0,reach:0,radius:0,windup:1,recover:1,cooldown:99}},x,y);
      this._st="idle";this.isTower=true;this.hx=x;this.hy=y;
      this.age=0;this.fade=1;this.charge=0;this.spawnFlash=0;this.capped=false;this.bag=[];
      this.level=level||1;
      const sc=game.waves.scale;
      this.maxHp=this.hp=Math.round(CFG.hp*sc.hp);
      this.interval=Math.max(CFG.intervalMin,CFG.interval-CFG.intervalPerLevel*(this.level-1));
      this.batch=Math.max(1,Math.round(CFG.batch*sc.cnt));
      this.opening=Math.max(2,CFG.openingBurst);
      this.timer=CFG.firstDelay;this.introT=1.3;this.first=true}

    /* state dikunci: efek stun/hurt dari modul lain tidak boleh membekukan tower */
    get state(){return this._st}
    set state(v){if(this._st==="dying")return;if(v==="dying"||v==="idle")this._st=v}
    get telegraphs(){return EMPTY}

    takeDamage(dmg,ang,kb){
      if(this._st==="dying")return;
      const g=this.game;
      this.hp=Math.max(0,this.hp-dmg);this.flash=1;this.lastHitTimer=2.5;
      g.fx.damageNumber(this.x+(Math.random()*6-3),this.y-36,dmg,"#ffffff");
      g.fx.burst(this.x+(Math.random()*12-6),this.y-14-Math.random()*12,"#8a6bb0",4);
      if(this.hp<=0)this.die()}

    die(silent=false){
      if(this._st==="dying")return;
      const g=this.game;
      this._st="dying";this.hp=0;this.fade=1;this.deathT=0;this.tele=null;
      g.events.emit("enemyDie",{enemy:this,silent:!!silent});
      if(silent)return;
      const x=this.hx,y=this.hy;
      g.fx.ring(x,y-12,"#c58cff",64,.8);g.fx.ring(x,y-12,"#ffffff",34,.5);g.fx.ring(x,y,"#ff5a6e",46,.7);
      g.fx.burst(x,y-26,"#c58cff",18);g.fx.burst(x,y-12,"#8a6bb0",14);g.fx.burst(x,y-8,"#ffd27a",8);
      g.camera.shake(4,.6);g.hitStop=Math.max(g.hitStop,.09);
      const R=CFG.reward,pk=g.rewards&&g.rewards.pickups,cv=D.coinValue||5;
      if(pk){
        for(let i=0;i<R.coins;i++){const c=pk.spawn("coin",x,y-6,cv);c.vx=(Math.random()-.5)*90;c.vy=(Math.random()-.5)*50;c.vz=90+Math.random()*60}
        if(R.hpPotion)pk.spawn("hp",x+10,y-6)}
      const left=activeCount(g);
      g.notify(left>0?"Tower hancur! Habisi sisa musuh":"Tower hancur!")}

    update(dt){
      const g=this.game;
      D.tick(this,dt);
      this.flash=Math.max(0,this.flash-dt*6);
      this.lastHitTimer=Math.max(0,this.lastHitTimer-dt);
      this.age+=dt;this.spawnFlash=Math.max(0,this.spawnFlash-dt*3);
      this.x=this.hx;this.y=this.hy;this.kx=this.ky=0;      /* tower tidak bisa terdorong */
      if(this._st==="dying"){
        this.deathT+=dt;
        if(Math.random()<dt*14)g.fx.burst(this.hx+(Math.random()*20-10),this.hy-10-Math.random()*26,"#8a6bb0",2);
        this.fade=1-this.deathT/CFG.dyingTime;
        if(this.fade<=0)this.remove=true;
        return}
      if(this.introT>0){this.introT-=dt;if(this.introT<=0)g.notify("Hancurkan Enemy Spawn Tower!")}
      /* spawn berkala */
      const ws=g.waves;
      if(this.age<CFG.buildTime||!ws||ws.state!=="active")return;
      this.timer-=dt;
      this.charge=clamp(1-this.timer/(this.first?CFG.firstDelay:this.interval),0,1);
      this.capped=activeCount(g)>=CFG.maxActive;
      if(this.timer>0)return;
      const opening=this.first;
      this.timer=this.interval;this.charge=0;this.first=false;
      if(this.capped)return;                                  /* penuh: lewati giliran ini */
      this.spawnGroup(opening?this.opening:this.batch)}

    nextType(){
      if(!this.bag.length){
        this.bag=CFG.mix.slice();
        for(let i=this.bag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[this.bag[i],this.bag[j]]=[this.bag[j],this.bag[i]]}}
      return this.bag.pop()}

    spawnGroup(n){
      const g=this.game;let made=0;
      for(let i=0;i<n;i++){
        if(activeCount(g)>=CFG.maxActive)break;               /* penjaga keras: tidak pernah melewati batas */
        const p=this.spawnPoint();
        g.spawnEnemy(this.nextType(),p.x,p.y);
        g.fx.ring(p.x,p.y,"#c58cff",12,.5);made++}
      if(made){
        this.spawnFlash=1;
        g.fx.ring(this.hx,this.hy-4,"#c58cff",22,.45);
        g.fx.burst(this.hx,this.hy-6,"#c58cff",6)}
      return made}

    spawnPoint(){
      const g=this.game,[lo,hi]=CFG.spawnDist;
      for(let n=0;n<18;n++){
        const a=Math.random()*Math.PI*2,d=lo+Math.random()*(hi-lo);
        const x=this.hx+Math.cos(a)*d,y=this.hy+Math.sin(a)*d*.8;
        if(D.walkable(g.map,x,y,7)&&!g.enemies.some(e=>!e.isTower&&e.state!=="dying"&&Math.hypot(e.x-x,e.y-y)<8))return {x,y}}
      for(const [dx,dy] of [[0,20],[0,-20],[20,0],[-20,0]]){
        if(D.walkable(g.map,this.hx+dx,this.hy+dy,7))return {x:this.hx+dx,y:this.hy+dy}}
      return {x:this.hx,y:this.hy}}

    /* ---------- visual ---------- */
    drawGround(c){
      const x=Math.round(this.hx),y=Math.round(this.hy),t=this.game.time;
      c.fillStyle="rgba(8,4,16,0.5)";c.beginPath();c.ellipse(x,y+1,15,5,0,0,Math.PI*2);c.fill();
      if(this._st==="dying")return;
      c.lineWidth=1;
      c.strokeStyle=this.capped?"rgba(150,150,175,.35)":`rgba(197,140,255,${.28+.22*Math.sin(t*3)})`;
      c.beginPath();c.ellipse(x,y+1,19,7,0,0,Math.PI*2);c.stroke();
      if(this.charge>0&&!this.capped){
        const r=10+this.charge*16;
        c.strokeStyle=`rgba(255,90,110,${.15+.6*this.charge})`;
        c.beginPath();c.ellipse(x,y+1,r,r*.38,0,0,Math.PI*2);c.stroke()}}

    draw(c){
      const g=this.game,t=g.time,dead=this._st==="dying";
      const x=Math.round(this.hx),y=Math.round(this.hy);
      const build=clamp(this.age/CFG.buildTime,0,1),ease=1-(1-build)*(1-build);
      const hit=this.flash>.35,ch=this.charge,hr=this.hpRatio;
      const P=(n)=>hit?"#f6eeff":n;
      const shk=dead?Math.round(Math.sin(t*60)*1.5):0;
      c.save();
      c.globalAlpha=dead?Math.max(0,this.fade):1;
      c.translate(x+shk,y);
      c.beginPath();c.rect(-26,-80,52,81);c.clip();           /* muncul dari tanah */
      c.translate(0,Math.round((1-ease)*40));
      const R=(col,rx,ry,w,h)=>{c.fillStyle=col;c.fillRect(rx,ry,w,h)};
      /* alas */
      R(P("#2a1a3d"),-13,-6,26,6);R("#b9854f",-13,-6,26,1);R("#120b1e",-13,-1,26,1);
      /* badan */
      R(P("#3b2656"),-9,-27,18,21);R(P("#2a1a3d"),-9,-27,3,21);R(P("#4d3373"),7,-27,2,21);
      for(let r=0;r<4;r++){
        const by=-26+r*5;R("#2a1a3d",-9,by,18,1);
        for(let j=0;j<3;j++)R("#2a1a3d",-6+(r%2)*3+j*6,by+1,1,4)}
      /* gerbang tempat musuh keluar */
      R("#0b0614",-4,-6,8,5);R(`rgba(197,140,255,${.25+.6*this.spawnFlash})`,-3,-5,6,4);
      /* celah rune bercahaya */
      R("#120b1e",-2,-22,4,10);
      R(ch>.75?"#ff5a6e":`rgba(197,140,255,${.55+.45*Math.sin(t*4)})`,-1,-21,2,8);
      /* parapet */
      R(P("#4a2f6e"),-12,-31,24,4);R("#b9854f",-12,-31,24,1);
      R(P("#4a2f6e"),-12,-35,5,4);R(P("#4a2f6e"),-3,-35,6,4);R(P("#4a2f6e"),7,-35,5,4);
      R("#5d3d85",-12,-35,5,1);R("#5d3d85",-3,-35,6,1);R("#5d3d85",7,-35,5,1);
      /* retakan makin banyak saat HP turun */
      if(hr<.7){R("#120b1e",-6,-21,1,5);R("#120b1e",-5,-16,2,1);R("#120b1e",-4,-15,1,4)}
      if(hr<.4){R("#120b1e",4,-25,1,6);R("#120b1e",3,-19,2,1);R("#120b1e",5,-18,1,5);
        R(`rgba(255,138,60,${.5+.4*Math.sin(t*9)})`,-6,-19,1,2);R(`rgba(255,138,60,${.5+.4*Math.sin(t*7+1)})`,4,-23,1,2)}
      if(hr<.2){R(`rgba(255,138,60,${.6+.4*Math.sin(t*11)})`,-8,-12,2,2);R(`rgba(255,138,60,${.6+.4*Math.sin(t*8+2)})`,6,-9,2,2)}
      /* kristal inti melayang */
      const cy=-46+Math.round(Math.sin(t*2.2)*2);
      c.globalAlpha=(dead?Math.max(0,this.fade):1)*(.16+.2*ch);
      c.fillStyle=ch>.75?"#ff5a6e":"#c58cff";c.beginPath();c.arc(0,cy,13,0,Math.PI*2);c.fill();
      c.globalAlpha=dead?Math.max(0,this.fade):1;
      R(`rgba(197,140,255,.35)`,0,cy+6,1,-31-(cy+6)+0);
      const cc=P(ch>.75?"#ff5a6e":"#c58cff");
      R(cc,-1,cy-6,2,2);R(cc,-3,cy-4,6,2);R(cc,-4,cy-2,8,4);R(cc,-3,cy+2,6,2);R(cc,-1,cy+4,2,2);
      R("#f0dcff",-1,cy-2,2,3);
      for(let i=0;i<3;i++){const a=t*2+i*2.094;R("#f0dcff",Math.round(Math.cos(a)*9)-1,cy+Math.round(Math.sin(a)*3)-1,2,2)}
      c.restore();
      if(dead)return;
      /* bar HP tower (di atas kristal) */
      const bw=38,bh=4,bx=x-bw/2,by=y-66+Math.round((1-ease)*40);
      c.globalAlpha=ease;
      c.fillStyle="#000";c.fillRect(bx-1,by-1,bw+2,bh+2);
      c.fillStyle="#2a1a3d";c.fillRect(bx,by,bw,bh);
      c.fillStyle=hr>.5?"#d4453b":hr>.25?"#ff7b4a":"#ffb02e";c.fillRect(bx,by,Math.round(bw*hr),bh);
      c.fillStyle="rgba(255,255,255,.3)";c.fillRect(bx,by,Math.round(bw*hr),1);
      c.strokeStyle="#b9854f";c.lineWidth=1;c.strokeRect(bx-.5,by-.5,bw+1,bh+1);
      c.fillStyle="#c58cff";c.fillRect(bx-6,by-1,4,2);c.fillRect(bx-5,by-2,2,4);   /* ikon berlian kecil */
      c.globalAlpha=1;
      this.drawPointer(c,t)}

    /* panah penunjuk arah saat tower di luar layar */
    drawPointer(c,t){
      const cam=this.game.camera,m=12;
      const l=cam.x+m,r=cam.x+cam.viewW-m,tp=cam.y+Math.max(0,cam.padTop)+m,b=cam.y+cam.viewH-Math.max(0,cam.padBottom)-m;
      const tx=this.hx,ty=this.hy-24;
      if(tx>=l&&tx<=r&&ty>=tp&&ty<=b)return;
      const px=clamp(tx,l,r),py=clamp(ty,tp,b),a=Math.atan2(ty-py,tx-px);
      c.save();c.translate(Math.round(px),Math.round(py));c.rotate(a);
      c.globalAlpha=.65+.35*Math.sin(t*6);
      c.beginPath();c.moveTo(7,0);c.lineTo(-4,-5);c.lineTo(-1,0);c.lineTo(-4,5);c.closePath();
      c.fillStyle="#c58cff";c.fill();c.strokeStyle="#120b1e";c.lineWidth=1;c.stroke();
      c.restore();c.globalAlpha=1}
  }}

/* ---------- API untuk Lt.spawnWave ---------- */
window.__spawnTower={
  cfg:CFG,
  activeCount,
  find:findTower,
  /* mengembalikan true bila tower dibuat (Wave 4 diganti objektif tower) */
  begin(g,level){
    const D=window.__towerDeps;if(!D)return false;
    try{
      if(!Tower)Tower=build(D);
      const spot=pickSpot(g);if(!spot)return false;
      const tw=new Tower(g,spot.x,spot.y,level);
      g.enemies.push(tw);
      g.fx.ring(spot.x,spot.y,"#c58cff",40,.9);g.fx.burst(spot.x,spot.y-8,"#c58cff",12);
      return true}
    catch(err){console.warn("[Tower] gagal dibuat, Wave 4 memakai spawn biasa",err);return false}}
};

/* ---------- HUD: bar HP tower + jumlah musuh aktif ---------- */
window.__initTower=function(g){
  const hud=document.getElementById("hud");if(!hud||document.getElementById("tower-hud"))return;
  const st=document.createElement("style");
  st.textContent=`#tower-hud{position:absolute;left:50%;transform:translate(-50%);top:calc(max(14px,env(safe-area-inset-top)) + 70px);width:min(46vw,360px);pointer-events:none}
#tower-hud .boss-head{color:#d9b8ff}
#tower-hud .bar.tw{position:relative;height:12px;box-shadow:0 0 0 2px #000,0 0 0 4px var(--bronze)}
#tower-hud .bar-fill.tw{background:linear-gradient(180deg,#e0a8ff,#8a4bd0);box-shadow:inset 0 2px #ffffff40;transition:width .2s steps(6)}
#tower-hud.low .bar-fill.tw{background:linear-gradient(180deg,#ffb86b,#d4453b)}
#tower-hud.full .tw-cnt{color:#ff8f9a}
@media(max-width:640px){#tower-hud{top:calc(max(14px,env(safe-area-inset-top)) + 190px);left:max(14px,env(safe-area-inset-left));transform:none;width:min(calc(100vw - 28px),320px)}}`;
  document.head.appendChild(st);
  const el=document.createElement("div");el.id="tower-hud";el.className="hidden";
  el.innerHTML='<div class="boss-head"><span>SPAWN TOWER</span><span class="tw-cnt"></span></div><div class="bar tw"><div class="bar-fill tw"></div></div>';
  hud.appendChild(el);
  const fill=el.querySelector(".bar-fill"),cnt=el.querySelector(".tw-cnt"),cache={};
  const loop=()=>{
    const on=g.state==="playing"||g.state==="paused",tw=on?findTower(g):null,show=!!tw&&tw.state!=="dying";
    if(cache.show!==show){cache.show=show;el.classList.toggle("hidden",!show)}
    if(show){
      const w=`${(tw.hpRatio*100).toFixed(1)}%`;if(cache.w!==w){cache.w=w;fill.style.width=w}
      const low=tw.hpRatio<.3;if(cache.low!==low){cache.low=low;el.classList.toggle("low",low)}
      const n=activeCount(g),full=n>=CFG.maxActive,txt=`Musuh aktif ${n}/${CFG.maxActive}${full?" MAX":""}`;
      if(cache.t!==txt){cache.t=txt;cnt.textContent=txt;el.classList.toggle("full",full)}}
    requestAnimationFrame(loop)};
  requestAnimationFrame(loop)};
})();
});

/* >>> blok #18 [new-foes] */
HC.add(18,"new-foes",function(){
/* ===== NEW FOES: Skeleton Tank & Skeleton Mage (muncul hanya di Wave 2-4) =====
   Data musuh (Re) dan sprite (Te) ditambahkan di bundle; modul ini hanya berisi: generator sprite sheet (recolor sheet skeleton
   yang sudah ada, ukuran/frame sama), aura pelindung tank, dan efek visual. Musuh lama tidak diubah. */
window.__newFoes=(()=>{"use strict";
const K=(r,g,b)=>r+","+g+","+b;
const BONE={[K(103,96,87)]:0,[K(179,178,161)]:1,[K(230,230,230)]:2},STEEL={[K(109,117,141)]:0,[K(179,185,209)]:1,[K(218,224,234)]:2},WOOD={[K(75,55,38)]:0,[K(121,89,63)]:1};
const OUT=K(37,19,26),CLOTH=K(155,83,74);
const PAL={
 original:{
  tank:{helm:["#46526e","#8a9bc0","#c4d2ee"],armor:["#3a4560","#6e7fa3","#a9bbdd"],iron:["#2e3340","#626b80","#a3adc4"],wood:["#3a2414","#7a4f2a"],cloth:"#c2303a",rivet:"#e0b050",band:"#e0b050",eye:"#ffb020",eyeTop:"#ffe08a",crest:["#c2303a","#ef5a5a"]},
  mage:{armor:["#2f1d55","#5f3aa8","#9468e6"],iron:["#5b3fb5","#9f7bff","#e0f8ff"],wood:["#3a2414","#8a5a2e"],cloth:"#e8c24a",hat:["#3b2270","#5a35a8","#8a5ee0"],band:"#e8c24a",eye:"#ff4df0",eyeTop:"#9ff4ff"}},
 dessert:{ /* ksatria wafer-cokelat & penyihir strawberry */
  tank:{helm:["#5b3624","#9a6340","#d99f58"],armor:["#3d2318","#7b4b30","#b9783a"],iron:["#7b4b30","#d99f58","#fff2de"],wood:["#3d2318","#7b4b30"],cloth:"#e0364a",rivet:"#fff2de",band:"#fff2de",eye:"#ff3a3a",eyeTop:"#ffd0d0",crest:["#e0364a","#ff7a8a"]},
  mage:{armor:["#b04a79","#f58db4","#ffc2d9"],iron:["#e0364a","#ff9ec4","#ffffff"],wood:["#7b4b30","#d99f58"],cloth:"#fff2de",hat:["#d55f8e","#f58db4","#ffc2d9"],band:"#fff2de",eye:"#ff4df0",eyeTop:"#ffd0f6"}},
 desert:{ /* prajurit perunggu-emas & pendeta lapis */
  tank:{helm:["#8a6a1f","#d4a72c","#ffe08a"],armor:["#6b4a1e","#b8862d","#e8c25a"],iron:["#8a6a1f","#d4a72c","#ffe08a"],wood:["#4a2a14","#8a5a2e"],cloth:"#1f6fb8",rivet:"#2fd4c8",band:"#2fd4c8",eye:"#2fe0d0",eyeTop:"#d8fffb",crest:["#1f6fb8","#2fd4c8"]},
  mage:{armor:["#1f3f7a","#3a6fd1","#7fb2ff"],iron:["#127a7a","#2fd4c8","#d8fffb"],wood:["#4a2a14","#8a5a2e"],cloth:"#d4a72c",hat:["#b8962a","#e8d4a0","#fff3c8"],band:"#2fb8b0",eye:"#2fe0d0",eyeTop:"#d8fffb"}}};
function make(kind,th,d,base,W,H){
 const P=(PAL[th]||PAL.original)[kind],out=new Uint8ClampedArray(base);const FR=Math.floor(W/32);
 for(let f=0;f<FR;f++){
  const ox=f*32,cls=[];let ymin=1e9;
  const put=(x,y,c)=>{if(x<0||y<0||x>31||y>=H)return;const k=(y*W+ox+x)*4;out[k]=parseInt(c.slice(1,3),16);out[k+1]=parseInt(c.slice(3,5),16);out[k+2]=parseInt(c.slice(5,7),16);out[k+3]=255};
  for(let y=0;y<H;y++){cls[y]=[];for(let x=0;x<32;x++){const k=(y*W+ox+x)*4;if(d[k+3]<10){cls[y][x]=null;continue}
   const key=K(d[k],d[k+1],d[k+2]);let c;
   if(key in BONE){c={t:"b",s:BONE[key]};if(y<ymin)ymin=y}else if(key in STEEL)c={t:"s",s:STEEL[key]};else if(key in WOOD)c={t:"w",s:WOOD[key]};
   else if(key===CLOTH)c={t:"r"};else if(key===OUT)c={t:"o"};else c={t:"x"};cls[y][x]=c}}
  const at=(x,y)=>(y>=0&&y<H&&x>=0&&x<32)?cls[y][x]:null,isB=(x,y)=>{const c=at(x,y);return!!c&&c.t==="b"};
  if(ymin>1e8)continue;
  /* 1) badan */
  for(let y=0;y<H;y++)for(let x=0;x<32;x++){const c=cls[y][x];if(!c)continue;
   if(c.t==="b"&&y>ymin+4){put(x,y,P.armor[c.s]);if(kind==="tank"&&(x*3+y*5)%11===0)put(x,y,P.rivet);if(kind==="mage"&&y%5===0&&c.s>0)put(x,y,P.band)}
   else if(c.t==="s")put(x,y,P.iron[c.s]);else if(c.t==="w")put(x,y,P.wood[c.s]);else if(c.t==="r")put(x,y,P.cloth)}
  /* kolom kepala */
  let xl=99,xr=-1;for(let y=ymin;y<=ymin+2;y++)for(let x=0;x<32;x++)if(isB(x,y)){if(x<xl)xl=x;if(x>xr)xr=x}
  const cx=Math.round((xl+xr)/2);
  /* 2) mata menyala */
  for(let y=ymin;y<=ymin+7&&y<H;y++)for(let x=0;x<32;x++){const c=at(x,y);if(!c||c.t!=="o"||(at(x-1,y)&&at(x-1,y).t==="o"))continue;
   let x1=x;while(at(x1+1,y)&&at(x1+1,y).t==="o")x1++;const n=x1-x+1;if(n<2||n>3||!isB(x-1,y)||!isB(x1+1,y))continue;
   const top=!(at(x,y-1)&&at(x,y-1).t==="o");for(let i=x;i<=x1;i++)put(i,y,top?P.eyeTop:P.eye)}
  if(kind==="tank"){
   /* helm baja + pipi + jambul */
   for(let y=ymin;y<=ymin+1;y++)for(let x=xl-1;x<=xr+1;x++){const c=at(x,y);if(c&&c.t==="b")put(x,y,P.helm[c.s])}
   for(let y=ymin+2;y<=ymin+4;y++){if(isB(xl,y))put(xl,y,P.helm[0]);if(isB(xr,y))put(xr,y,P.helm[0])}
   for(let k=1;k<=2;k++)for(let x=cx;x<=cx+1;x++)if(ymin-k>=0&&!at(x,ymin-k))put(x,ymin-k,P.crest[k-1])}
  else{
   /* topi penyihir lancip */
   const w0=Math.max(5,xr-xl+1),Hh=Math.min(6,ymin-1);
   if(Hh>=2){for(let x=xl-1;x<=xr+1;x++)put(x,ymin-1,P.hat[0]);
    for(let x=xl-1;x<=xr+1;x++)put(x,ymin-1,x===xl-1?P.hat[1]:P.band);
    for(let r=1;r<=Hh;r++){const w=Math.max(1,w0-1-2*Math.floor(r/1.3)),sx=cx-Math.floor(w/2)+(r>=Hh-1?1:0);
     for(let i=0;i<w;i++)put(sx+i,ymin-1-r,i===0?P.hat[2]:r===1?P.hat[1]:P.hat[0])}}}
 }
 return out}
const cache=new Map();
function sheet(name,images){
 const m=/^(skeletonTank|skeletonMage)_(.+)$/.exec(name);if(!m)return null;
 const TH=window.__theme,th=TH&&TH.get?TH.get():"original",key=th+"|"+name,hit=cache.get(key);
 const baseName=(m[1]==="skeletonTank"?"skeleton1_":"skeleton2_")+m[2],raw=images.get(baseName);
 if(!raw||!raw.width)return null;
 if(hit&&hit.src===raw)return hit.cv;
 try{ /* sprite dasar mengikuti tema: original = skeleton asli, dessert = lapisan kue, desert = mumi */
  let themed=raw;if(th!=="original"&&TH.skin){const t=TH.skin(baseName,raw);if(t)themed=t}
  const rd=c=>{const a=document.createElement("canvas");a.width=raw.width;a.height=raw.height;const g=a.getContext("2d");g.drawImage(c,0,0);return g.getImageData(0,0,a.width,a.height).data};
  const d=rd(raw),base=themed===raw?d:rd(themed),px=make(m[1]==="skeletonTank"?"tank":"mage",th,d,base,raw.width,raw.height),b=document.createElement("canvas");
  b.width=raw.width;b.height=raw.height;b.getContext("2d").putImageData(new ImageData(px,raw.width,raw.height),0,0);cache.set(key,{src:raw,cv:b});return b}
 catch(e){console.warn("[newFoes] gagal membuat sprite",name,e);return null}}
/* kurangi damage musuh biasa di dekat Skeleton Tank (tank sendiri, boss, tower tidak terpengaruh) */
function guard(e,dmg){
 if(!e||!e.cfg||e.cfg.guard||e.isBoss||e.isTower||e.isMirror||e.isClone||e.state==="dying"||!e.game)return dmg;
 let best=0;for(const o of e.game.enemies){const gd=o.cfg&&o.cfg.guard;if(!gd||o===e||o.remove||o.state==="dying"||o.state==="spawn")continue;
  if(Math.hypot(o.x-e.x,o.y-e.y)<=gd.radius&&gd.reduce>best)best=gd.reduce}
 if(!best)return dmg;
 const now=performance.now();if(now-(e._gfx||0)>350){e._gfx=now;e.game.fx.ring(e.x,e.y-6,"#8fb4ff",7,.25)}
 return Math.max(1,Math.round(dmg*(1-best)))}
function ground(e,c){
 const cf=e.cfg;if(!cf||e.state==="dying")return;const t=performance.now()/1000,x=Math.round(e.x),y=Math.round(e.y)+1;
 if(cf.guard){const r=cf.guard.radius;c.save();c.fillStyle="rgba(8,4,16,0.35)";c.beginPath();c.ellipse(x,y,9,3,0,0,7);c.fill();
  c.globalAlpha=.5;c.strokeStyle="#8fb4ff";c.lineWidth=1;c.setLineDash([3,3]);c.lineDashOffset=-t*6;c.beginPath();c.ellipse(x,y,r,r*.8,0,0,7);c.stroke();
  c.globalAlpha=.07;c.fillStyle="#8fb4ff";c.fill();c.restore()}
 if(cf.float){c.save();c.globalAlpha=.6;c.strokeStyle="#b469ff";c.lineWidth=1;c.beginPath();c.ellipse(x,y,8,3,0,0,7);c.stroke();
  c.fillStyle="#e0b8ff";for(let i=0;i<3;i++){const a=t*2.2+i*2.094;c.fillRect(Math.round(x+Math.cos(a)*8),Math.round(y+Math.sin(a)*3),1,1)}c.restore()}}
const bob=e=>Math.sin(performance.now()/240+e.x*.1)*1.4-3;
return{sheet,guard,ground,bob,_make:make}})();
});

/* >>> blok #50 [town-bandit-module] */
HC.add(50,"town-bandit-module",function(){
/* ===== TOWN HUB UPDATE 1.2 — PHASE 14A: BANDIT TYPES (Raider · Archer · Shaman · Brute · Captain) =====
   HANYA definisi 5 tipe bandit: stat, skill, pola serangan (AI), dan animasi sesuai peran. Sprite = sprite bandit Phase 1 (npc_bandit_idle/walk, 16×16) yang diberi varian
   warna + atribut (topi, tabung panah, pelindung bahu, jubah, topeng) + animasi senjata prosedural; kamp memakai aset Phase 1 (api unggun, tong, peti, panji).
   TIDAK ADA: sistem raid, jadwal serangan, spawn otomatis, monster, interaksi kota, dialog, hadiah, save, atau perubahan ke fitur lama.
   Modul ini tidak aktif sendiri. Uji lewat  #bandits  di URL  atau  window.__bandits.openLab() . Tidak ada key localStorage baru.
   API: __bandits.TYPES · createWorld(opts) · spawn(w,type,x,y) · addTarget(w,x,y,o) · step(w,dt) · draw(ctx,w) · damageUnit(w,u,n,src) · selfTest() · validate() · openLab()/closeLab()
   Satuan = piksel peta (1 tile = 16 px). World bersifat mandiri: fase berikutnya cukup memberi world.blocked(x,y)/bounds dan daftar target. */
(()=>{
"use strict";
const A=window.__townAssets;if(!A||window.__bandits)return;
const TAU=Math.PI*2,R=Math.round,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),ang=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
const angDiff=(a,b)=>{let d=(a-b+Math.PI)%TAU;if(d<0)d+=TAU;return d-Math.PI};
const mulberry=a=>()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};

/* Phase 14B: titik sambung modul monster pendamping (kosong bila modul 14B tidak ada) */
const HOOK={};
/* ================= DEFINISI TIPE ================= */
/* kind: melee · dash · charge · shot · volley · hop · slam · heal · buff · mark   (waktu dalam detik, jarak dalam px) */
const TYPES={
 raider:{id:"raider",name:"Raider",role:"Penyerbu cepat — flanker jarak dekat",hp:46,speed:62,def:0,atk:9,r:5,scale:1,poise:0,style:"flank",
  passive:"Flank: memutar mengitari lawan sebelum menyerang · Mudah goyah (setiap pukulan menghentikan serangannya, kecuali saat menerjang)",
  moves:{
   twin:{name:"Twin Slash",kind:"melee",range:20,arc:2.1,hits:2,hitGap:.13,windup:.3,active:.28,recover:.4,cd:.9,dmg:.85,knock:26,desc:"Dua tebasan cepat berurutan"},
   lunge:{name:"Lunge",kind:"dash",min:46,range:118,speed:230,windup:.42,recover:.55,cd:5.5,dmg:1.35,knock:70,desc:"Menerjang & menusuk — penutup jarak, tampak garis merah di tanah"},
   knife:{name:"Throwing Knife",kind:"shot",proj:"knife",range:130,speed:190,windup:.34,active:.08,recover:.4,cd:3.6,dmg:.7,desc:"Lempar belati ke lawan yang menjauh"}}},
 archer:{id:"archer",name:"Archer",role:"Penembak jarak jauh — menjaga jarak",hp:30,speed:40,def:0,atk:10,r:5,scale:1,poise:0,style:"kite",keepMin:70,keepMax:118,
  passive:"Kite: menjaga jarak 70–118 px & mundur bila didekati · Memprioritaskan target yang ditandai Captain",
  moves:{
   aimed:{name:"Aimed Shot",kind:"shot",proj:"arrow",range:190,speed:270,windup:.62,active:.1,recover:.35,cd:2.6,dmg:1.55,lock:.55,desc:"Bidik lama (garis tipis) — satu panah berdamage besar"},
   volley:{name:"Volley",kind:"volley",proj:"arrow",range:150,speed:220,n:5,spread:.62,windup:.5,active:.14,recover:.5,cd:7,dmg:.6,lock:.5,desc:"Lima panah menyebar seperti kipas"},
   hop:{name:"Skirmish Hop",kind:"hop",speed:170,dur:.22,windup:.12,recover:.2,cd:6,dmg:.9,proj:"arrow",speed2:250,desc:"Melompat mundur lalu menembak balik — dipakai saat didekati"}}},
 shaman:{id:"shaman",name:"Shaman",role:"Pendukung — penyembuh, buff, dan sihir pelemah",hp:38,speed:34,def:0,atk:8,r:5,scale:1,poise:0,style:"support",keepMin:60,
  passive:"Support: berdiri di belakang rekan, kabur bila didekati · Mengutamakan menyembuhkan rekan yang lukanya paling parah",
  moves:{
   hex:{name:"Hex Bolt",kind:"shot",proj:"hex",range:130,speed:150,windup:.5,active:.08,recover:.45,cd:3,dmg:.8,slow:1.8,desc:"Bola sihir ungu — memperlambat lawan 1,8 dtk"},
   mend:{name:"Mend",kind:"heal",range:85,windup:.65,active:.1,recover:.4,cd:7,heal:.34,desc:"Cincin hijau — menyembuhkan 34% HP rekan terluka terdekat"},
   lust:{name:"Bloodlust",kind:"buff",range:95,windup:.75,active:.1,recover:.5,cd:15,dur:6,atk:.3,spd:.2,aspd:.25,desc:"Cincin oranye — rekan di sekitar +30% damage, +20% gerak, +25% kecepatan serang selama 6 dtk"}}},
 brute:{id:"brute",name:"Brute",role:"Tank bruiser — lambat, tahan banting, serangan area berat",hp:170,speed:24,def:6,dr:.3,atk:16,r:7,scale:1.4,poise:30,style:"bruiser",
  passive:"Thick Hide: damage diterima −30%, tidak goyah (super armor) saat bersiap menyerang · Enrage <35% HP: lebih cepat & windup lebih singkat",
  moves:{
   smash:{name:"Skull Crusher",kind:"slam",reach:22,radius:28,windup:.95,active:.14,recover:.75,cd:3,dmg:1.6,knock:120,sa:true,desc:"Menghantam tanah (lingkaran merah di depannya), knockback kuat & getaran layar"},
   rush:{name:"Bull Rush",kind:"charge",min:60,range:130,speed:175,windup:.6,recover:.9,cd:9,dmg:1.2,knock:150,sa:true,vuln:.25,desc:"Menyeruduk lurus & menerobos lawan; setelahnya terengah (damage diterima +25%)"}}},
 captain:{id:"captain",name:"Captain",role:"Pemimpin — komando, buff pasukan, duelis",hp:115,speed:38,def:3,atk:13,r:6,scale:1.2,poise:14,style:"leader",
  passive:"Last Stand: sekali, saat HP <30% langsung Rally gratis & pulih 15% HP · Goyah hanya jika pukulan ≥14 damage",
  moves:{
   combo:{name:"Blade Combo",kind:"melee",range:24,arc:2.2,hits:3,hitGap:.15,windup:.36,active:.46,recover:.5,cd:1.6,dmg:.95,knock:34,desc:"Tiga tebasan beruntun yang makin maju"},
   rally:{name:"Rally Cry",kind:"buff",range:110,windup:.7,active:.1,recover:.45,cd:13,dur:6,atk:.25,spd:.15,aspd:.15,self:true,desc:"Mengangkat pedang — pasukan di sekitar +25% damage, +15% gerak, +15% kecepatan serang"},
   mark:{name:"Mark Target",kind:"mark",range:170,windup:.4,active:.08,recover:.35,cd:11,dur:6,bonus:.25,desc:"Menandai lawan: semua bandit memberi +25% damage & Archer memprioritaskannya"}}}
};
const ORDER=["raider","archer","shaman","brute","captain"];

/* ================= SPRITE: varian dari npc_bandit ================= */
const FW=20,FH=22,OX=10,OY=22,BX=2,BY=6;               /* kanvas frame 20×22, tubuh 16×16 di (2,6), kaki di (10,22) */
const mk=(w,h)=>{const cv=document.createElement("canvas");cv.width=w;cv.height=h;const c=cv.getContext("2d",{willReadFrequently:true});c.imageSmoothingEnabled=false;return{cv,c}};
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const key=(r,g,b)=>[r,g,b].map(v=>v.toString(16).padStart(2,"0")).join("");
const OUTC="#25131a";
/* pemetaan warna sprite bandit asli -> varian */
const REMAP={
 raider:{"2a2a30":"#3b2a22","4a4a52":"#6a4630","373737":"#3a2a22","8a5a33":"#b0782e"},
 archer:{"2a2a30":"#2f5a2f","15151a":"#1c3a1c","4a4a52":"#4d6b3a","d4453b":"#c79257","8f2f2d":"#8a5a33","8a5a33":"#5a3a1f","373737":"#3a2f22","adc1cf":"#8a5a33"},
 shaman:{"2a2a30":"#4b2a73","15151a":"#2a1744","e1a171":"#e8e0d0","c48c64":"#c9bfae","4a4a52":"#6c3d9a","d4453b":"#35c9a0","8f2f2d":"#1f8c70","8a5a33":"#d9a441","373737":"#43286a","adc1cf":"#d9a441"},
 brute:{"2a2a30":"#7a3b2a","15151a":"#4a2318","e1a171":"#d49a78","c48c64":"#b07a5a","4a4a52":"#8a4a3a","d4453b":"#2a2a30","8f2f2d":"#15151a","8a5a33":"#d9d2c0","373737":"#3a2e24","adc1cf":"#8a5a33"},
 captain:{"2a2a30":"#241418","15151a":"#0f0a0c","4a4a52":"#34394d","d4453b":"#b3262e","8f2f2d":"#7a1a22","8a5a33":"#e0b050","373737":"#2a2a3a","adc1cf":"#eef3f8"}};
/* atribut tambahan per tipe (koordinat relatif tubuh 16×16) */
const DECO={
 raider:(P,u)=>{P(1,9,"#adc1cf");P(1,10,"#adc1cf");P(1,11,"#b0782e");P(3,5,"#d4453b")},                                    /* belati kedua + ikat kepala */
 archer:(P,u)=>{for(let y=2;y<8;y++){P(12,y,"#5a3a1f");P(13,y,"#8a5a33")}P(12,1,"#e8e0c8");P(13,1,"#d4453b");P(12,0,"#e8e0c8");P(13,0,"#d4453b");P(11,3,"#8a5a33")}, /* tabung panah + bulu */
 shaman:(P,u)=>{P(6,4,"#9ff4ff");P(9,4,"#9ff4ff");P(3,1,"#35c9a0");P(3,2,"#d4453b");P(12,1,"#35c9a0");P(12,2,"#e0b050");P(7,7,"#e0b050");P(8,7,"#e0b050");P(7,8,"#35c9a0")}, /* mata menyala + jimat */
 brute:(P,u)=>{for(const x of[1,2,3,12,13,14]){P(x,7,"#adc1cf");P(x,8,"#6d7885")}P(2,6,"#e8eef5");P(13,6,"#e8eef5");P(5,6,"#e8eef5");P(10,6,"#e8eef5");P(6,3,"#6b3a2a");P(9,3,"#6b3a2a")}, /* pelindung bahu bertaji + kalung taring */
 captain:(P,u)=>{for(let x=2;x<=13;x++)P(x,1,x<4||x>11?"#241418":"#0f0a0c");for(let x=4;x<=11;x++){P(x,0,"#0f0a0c");P(x,-1,"#241418")}for(let x=2;x<=13;x++)P(x,1,"#e0b050");   /* topi + hiasan emas */
  P(12,-2,"#d4453b");P(13,-1,"#d4453b");P(13,-2,"#e8eef5");P(2,8,"#e0b050");P(3,8,"#e0b050");P(12,8,"#e0b050");P(13,8,"#e0b050");P(4,9,"#e0b050");P(11,9,"#e0b050");
  for(let y=8;y<=13;y++){P(1,y,"#b3262e");P(14,y,"#b3262e");P(0,y+1,"#7a1a22");P(15,y+1,"#7a1a22")}}};  /* jubah merah di kedua sisi */
function bakeType(id){
 const out={idle:[],walk:[]},remap=REMAP[id];
 for(const kind of["idle","walk"])for(let k=0;k<2;k++){
  const src=A.get("npc_bandit_"+kind,k/(kind==="idle"?2:6)+.01),f=mk(FW,FH);
  /* salin tubuh dengan peta warna */
  const t=mk(16,16);t.c.drawImage(src,0,0);const id16=t.c.getImageData(0,0,16,16),d=id16.data;
  for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const m=remap[key(d[i],d[i+1],d[i+2])];if(m){const c=hex(m);d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2]}}
  f.c.putImageData(id16,BX,BY);
  const P=(x,y,col)=>{const X=BX+x,Y=BY+y;if(X<1||Y<1||X>=FW-1||Y>=FH)return;f.c.fillStyle=col;f.c.fillRect(X,Y,1,1)};
  DECO[id](P,k);
  /* garis tepi untuk piksel atribut baru */
  const im=f.c.getImageData(0,0,FW,FH),dd=im.data,solid=(x,y)=>x>=0&&y>=0&&x<FW&&y<FH&&dd[(y*FW+x)*4+3]>0,add=[];
  for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){if(solid(x,y))continue;if(solid(x-1,y)||solid(x+1,y)||solid(x,y-1)||solid(x,y+1))add.push([x,y])}
  const oc=hex(OUTC);for(const[x,y]of add){const i=(y*FW+x)*4;dd[i]=oc[0];dd[i+1]=oc[1];dd[i+2]=oc[2];dd[i+3]=255}
  f.c.putImageData(im,0,0);out[kind].push(f.cv)}
 return out}
const FR={};const frames=id=>FR[id]||(FR[id]=bakeType(id));

/* ================= WORLD ================= */
function createWorld(o){o=o||{};const w={t:0,units:[],targets:[],projs:[],fx:[],mark:null,rand:mulberry(o.seed||1337),bounds:o.bounds||{x0:8,y0:8,x1:312,y1:192},blocked:o.blocked||null,onHit:o.onHit||null,onEvent:o.onEvent||null,nextId:1,stats:{moves:{},hits:0,heals:0,buffs:0,marks:0,kills:0},shake:0};return w}
function addTarget(w,x,y,o){o=o||{};const t=Object.assign({id:"t"+(w.nextId++),faction:"hero",x,y,r:5,hp:220,maxHp:220,def:2,invuln:0,flash:0,kx:0,ky:0,slowT:0,markT:0,dead:false,face:1},o);t.maxHp=o.maxHp||t.hp;w.targets.push(t);return t}
function spawn(w,type,x,y,o){const T=TYPES[type];if(!T)throw new Error("tipe bandit tidak dikenal: "+type);o=o||{};
 const u={id:"b"+(w.nextId++),type,T,faction:"bandit",x,y,r:T.r,hp:T.hp,maxHp:T.hp,face:1,dir:0,state:"idle",act:null,cd:{},bf:{},flash:0,kx:0,ky:0,hurtT:0,dead:false,deadT:0,spawnT:o.instant?0:.5,t:Math.floor(w.rand()*100)/10,
  think:0,strafe:w.rand()<.5?1:-1,vulnT:0,enrage:false,lastStand:false,sa:false,poise:T.poise||0,hover:0,breath:0,bow:0};
 for(const k in T.moves)u.cd[k]=(T.moves[k].cd||1)*(.25+w.rand()*.35);
 w.units.push(u);return u}
const liveUnits=w=>w.units.filter(u=>!u.dead),liveTargets=w=>w.targets.filter(t=>!t.dead);
const fxText=(w,x,y,s,c)=>w.fx.push({k:"text",x,y,t:0,d:.8,s,c});
const fxRing=(w,x,y,r,c,d)=>w.fx.push({k:"ring",x,y,r,c,t:0,d:d||.4});
const fxBurst=(w,x,y,c,n)=>{for(let i=0;i<(n||6);i++){const a=w.rand()*TAU,s=20+w.rand()*50;w.fx.push({k:"spark",x,y:y-4,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,t:0,d:.35+w.rand()*.2,c})}};
const ev=(w,n,u,d)=>{if(w.onEvent)w.onEvent(n,u,d)};

/* ---------- buff / stat efektif ---------- */
const bfSum=(u,k)=>{let s=0;for(const n in u.bf)if(u.bf[n].t>0)s+=u.bf[n][k]||0;return s};
const atkMul=u=>1+bfSum(u,"atk")+(u.enrage?.2:0),spdMul=u=>(1+bfSum(u,"spd")+(u.enrage?.25:0))*(u.vulnT>0?.5:1),aspd=u=>1+bfSum(u,"aspd")+(u.enrage?.3:0)+(u.fero||0);

/* ---------- damage ke hero/target ---------- */
function hurtTarget(w,u,t,mult,o){o=o||{};if(t.dead||t.invuln>0)return false;
 let n=u.T.atk*atkMul(u)*mult*(100/(100+(t.def||0)*4))*(.92+w.rand()*.16);if(t.markT>0)n*=1+(w.markBonus||.25);n=Math.max(1,R(n));
 t.hp=Math.max(0,t.hp-n);t.flash=.15;t.invuln=o.iframes==null?.3:o.iframes;
 const a=o.kdir!=null?o.kdir:ang(u,t),kn=o.knock||0;if(kn){t.kx+=Math.cos(a)*kn;t.ky+=Math.sin(a)*kn}
 if(o.slow)t.slowT=Math.max(t.slowT||0,o.slow);
 fxText(w,t.x,t.y-14,"-"+n,"#ff6a5a");fxBurst(w,t.x,t.y-6,"#ff6a5a",4);w.stats.hits++;
 if(t.hp<=0){t.dead=true;fxText(w,t.x,t.y-22,"K.O.","#ffe08a")}
 if(HOOK.hit)HOOK.hit(w,u,t,n);
 if(w.onHit)w.onHit(u,t,n);return true}
/* damage ke bandit (dari hero) — menerapkan def/dr, poise, super armor, enrage, last stand */
function damageUnit(w,u,amount,src,o){o=o||{};if(u.dead||u.spawnT>0)return 0;
 let n=amount*(100/(100+(u.T.def||0)*4))*(1-Math.min(.85,(u.T.dr||0)+(u.guardT>0?.5:0)))*(u.vulnT>0?1.25:1);n=Math.max(1,R(n));
 u.hp=Math.max(0,u.hp-n);u.flash=.16;fxText(w,u.x,u.y-u.T.scale*16-4,String(n),"#ffffff");fxBurst(w,u.x,u.y-8,"#ffe08a",4);
 if(src){const a=ang(src,u),kn=(o.knock==null?40:o.knock)*(u.T.scale>1.3?.3:1);if(!(u.sa&&u.T.scale>1.3)){u.kx+=Math.cos(a)*kn;u.ky+=Math.sin(a)*kn}}
 if(u.hp<=0){u.dead=true;u.state="dead";u.deadT=0;u.act=null;w.stats.kills++;if(w.mark&&w.mark.id===u.id)w.mark=null;ev(w,"death",u);return n}
 if(u.T.id==="brute"&&!u.enrage&&u.hp/u.maxHp<.35){u.enrage=true;fxRing(w,u.x,u.y,26,"#ff5a3a",.6);fxText(w,u.x,u.y-34,"ENRAGE!","#ff8a5a");ev(w,"enrage",u)}
 if(u.T.id==="captain"&&!u.lastStand&&u.hp/u.maxHp<.3){u.lastStand=true;u.hp=Math.min(u.maxHp,u.hp+R(u.maxHp*.15));fxText(w,u.x,u.y-34,"LAST STAND!","#ffe08a");applyBuff(w,u,TYPES.captain.moves.rally,true);ev(w,"laststand",u)}
 /* goyah: serangan terputus kecuali super armor / poise cukup / sedang menerjang */
 const a=u.act,armor=a&&((a.mv.sa&&a.ph!=="recover")||a.mv.kind==="dash"&&a.ph==="active");
 if(!armor&&n>=(u.poise||0)&&u.T.id!=="brute"){u.act=null;u.state="hurt";u.hurtT=.26}
 else if(u.T.id==="brute"&&n>=u.poise&&!armor){u.act=null;u.state="hurt";u.hurtT=.2}
 return n}

/* ---------- gerakan ---------- */
function clampWorld(w,u){const b=w.bounds;u.x=cl(u.x,b.x0,b.x1);u.y=cl(u.y,b.y0,b.y1)}
function tryMove(w,u,dx,dy){const nx=u.x+dx,ny=u.y+dy;if(!w.blocked||!w.blocked(nx,u.y,u))u.x=nx;if(!w.blocked||!w.blocked(u.x,ny,u))u.y=ny;clampWorld(w,u)}
function moveToward(w,u,a,sp,dt){if(w.steer)a=w.steer(u,a);tryMove(w,u,Math.cos(a)*sp*dt,Math.sin(a)*sp*dt);u.dir=a;if(Math.abs(Math.cos(a))>.2)u.face=Math.cos(a)>0?1:-1;u.moving=true}
const speedOf=u=>u.T.speed*spdMul(u);

/* ---------- buff & heal ---------- */
function applyBuff(w,u,mv,free){const range=mv.range;let n=0;
 for(const o of liveUnits(w)){if(o!==u&&dist(o,u)>range)continue;if(o===u&&mv.self===false)continue;o.bf[mv.name]={t:mv.dur,atk:mv.atk,spd:mv.spd,aspd:mv.aspd};n++;fxRing(w,o.x,o.y,10,"#ffb347",.5)}
 fxRing(w,u.x,u.y,range,"#ffb347",.6);w.stats.buffs++;ev(w,"buff",u,n);return n}
function pickHealTarget(w,u,range){let best=null,br=1;for(const o of liveUnits(w)){if(o===u&&false)continue;if(dist(o,u)>range+8)continue;const r=o.hp/o.maxHp;if(r<br){br=r;best=o}}return br<.95?best:null}

/* ---------- eksekusi move ---------- */
function startMove(w,u,k,tgt){const mv=u.T.moves[k];u.cd[k]=mv.cd;
 u.act={key:k,mv,ph:"windup",t:0,dir:tgt?ang(u,tgt):u.dir,tx:tgt?tgt.x:u.x,ty:tgt?tgt.y:u.y,tgt,hit:new Set(),n:0,fired:false,len:0,dur:0,from:{x:u.x,y:u.y}};
 u.state="act";u.sa=!!mv.sa;u.moving=false;w.stats.moves[u.type+"."+k]=(w.stats.moves[u.type+"."+k]||0)+1;ev(w,"move",u,k);
 if(Math.abs(Math.cos(u.act.dir))>.2)u.face=Math.cos(u.act.dir)>0?1:-1}
function projectile(w,u,a,mv,o){o=o||{};const hand={x:u.x+Math.cos(a)*7,y:u.y-6+Math.sin(a)*4};
 w.projs.push({x:hand.x,y:hand.y,fy:u.y,a,sp:o.speed||mv.speed,life:(mv.range||150)/(o.speed||mv.speed),kind:mv.proj||"arrow",dmg:o.dmg==null?mv.dmg:o.dmg,slow:mv.slow||0,r:3,from:u,age:0,knock:o.knock||12})}
function onActive(w,u,a){const mv=a.mv,k=mv.kind;
 if(k==="melee"){a.hitAt=0;a.n=0}
 else if(k==="dash"||k==="charge"){const d=dist(u,{x:a.tx,y:a.ty});a.len=cl(d+(k==="charge"?30:6),mv.min*.8,mv.range);a.dur=a.len/mv.speed;a.dist=0;a.dir=ang(u,{x:a.tx,y:a.ty});ev(w,"dash",u)}
 else if(k==="shot"){projectile(w,u,a.dir,mv);u.bow=-1;ev(w,"shot",u)}
 else if(k==="volley"){const n=mv.n;for(let i=0;i<n;i++)projectile(w,u,a.dir+(n===1?0:(i/(n-1)-.5)*mv.spread),mv);u.bow=-1;ev(w,"volley",u)}
 else if(k==="hop"){a.dir=(a.tgt?ang(a.tgt,u):a.dir+Math.PI);a.dur=mv.dur;a.shotDone=false;ev(w,"hop",u)}
 else if(k==="slam"){const c={x:u.x+Math.cos(a.dir)*mv.reach,y:u.y+Math.sin(a.dir)*mv.reach};a.c=c;fxRing(w,c.x,c.y,mv.radius,"#ff7a4a",.5);fxBurst(w,c.x,c.y,"#c9a070",10);w.shake=Math.max(w.shake,4);
  for(const t of liveTargets(w))if(dist(t,c)<=mv.radius+t.r)hurtTarget(w,u,t,mv.dmg,{knock:mv.knock,kdir:ang(c,t),iframes:.4});ev(w,"slam",u)}
 else if(k==="heal"){const t=pickHealTarget(w,u,mv.range)||u,amt=R(t.maxHp*mv.heal);t.hp=Math.min(t.maxHp,t.hp+amt);fxText(w,t.x,t.y-18,"+"+amt,"#7cff9a");fxRing(w,t.x,t.y,14,"#7cff9a",.5);fxBurst(w,t.x,t.y-6,"#7cff9a",6);fxRing(w,u.x,u.y,mv.range,"#7cff9a",.5);w.stats.heals++;ev(w,"heal",u,t)}
 else if(k==="buff"){applyBuff(w,u,mv)}
 else if(k==="mark"){const t=a.tgt;if(t&&!t.dead){t.markT=mv.dur;w.mark=t;w.markBonus=mv.bonus;fxText(w,t.x,t.y-24,"MARKED","#ff5a5a");fxRing(w,t.x,t.y,12,"#ff5a5a",.5);w.stats.marks++}}}
function meleeHit(w,u,a){const mv=a.mv;u.x+=Math.cos(a.dir)*3;u.y+=Math.sin(a.dir)*3;clampWorld(w,u);
 w.fx.push({k:"slash",x:u.x+Math.cos(a.dir)*10,y:u.y-6+Math.sin(a.dir)*5,a:a.dir+(a.n%2?-.5:.5),r:mv.range*.7,t:0,d:.16});
 for(const t of liveTargets(w)){const d=dist(u,t);if(d>mv.range+t.r)continue;if(Math.abs(angDiff(ang(u,t),a.dir))>mv.arc/2+.15)continue;hurtTarget(w,u,t,mv.dmg,{knock:mv.knock,iframes:.12})}}
function stepAct(w,u,dt){const a=u.act,mv=a.mv,k=aspd(u);a.t+=dt*k;
 if(a.ph==="windup"){
  if(a.tgt&&!a.tgt.dead&&mv.kind!=="heal"&&mv.kind!=="buff"&&a.t<mv.windup*(mv.lock||.7)){a.dir=ang(u,a.tgt);a.tx=a.tgt.x;a.ty=a.tgt.y}
  if(mv.kind==="slam"||mv.kind==="melee")if(a.tgt&&!a.tgt.dead&&a.t<mv.windup*.7)a.dir=ang(u,a.tgt);
  u.dir=a.dir;if(Math.abs(Math.cos(a.dir))>.2)u.face=Math.cos(a.dir)>0?1:-1;
  if(a.t>=mv.windup){a.ph="active";a.t=0;onActive(w,u,a);if(mv.kind==="melee"){meleeHit(w,u,a);a.n=1}}
 }else if(a.ph==="active"){
  const kd=mv.kind;
  if(kd==="melee"){const need=Math.floor(a.t/mv.hitGap)+1;while(a.n<Math.min(mv.hits,need)){a.dir=a.tgt&&!a.tgt.dead?ang(u,a.tgt):a.dir;meleeHit(w,u,a);a.n++}if(a.t>=mv.active&&a.n>=mv.hits){a.ph="recover";a.t=0}}
  else if(kd==="dash"||kd==="charge"){
   const step=mv.speed*dt*(kd==="charge"?1:1);const ox=u.x,oy=u.y;tryMove(w,u,Math.cos(a.dir)*step,Math.sin(a.dir)*step);a.dist+=Math.hypot(u.x-ox,u.y-oy);u.moving=true;
   if(w.rand()<.6)w.fx.push({k:"dust",x:u.x,y:u.y,t:0,d:.3});
   let stop=false;for(const t of liveTargets(w)){if(a.hit.has(t.id))continue;if(dist(u,t)<=u.r+t.r+3){a.hit.add(t.id);hurtTarget(w,u,t,mv.dmg,{knock:mv.knock,kdir:a.dir,iframes:.3});if(kd==="dash"){stop=true;fxBurst(w,t.x,t.y-6,"#ffffff",5)}}}
   if(stop||a.dist>=a.len-1||a.t>a.dur+.15){a.ph="recover";a.t=0;if(kd==="charge"&&mv.vuln){u.vulnT=mv.recover+.3}}
  }else if(kd==="hop"){
   const ox=u.x,oy=u.y;tryMove(w,u,Math.cos(a.dir)*mv.speed*dt,Math.sin(a.dir)*mv.speed*dt);u.moving=true;u.hover=Math.sin(cl(a.t/mv.dur,0,1)*Math.PI)*7;
   if(a.t>=mv.dur){u.hover=0;if(!a.shotDone&&a.tgt&&!a.tgt.dead){a.shotDone=true;projectile(w,u,ang(u,a.tgt),mv,{speed:mv.speed2});u.bow=-1}a.ph="recover";a.t=0}}
  else{if(a.t>=mv.active){a.ph="recover";a.t=0}}
 }else{
  if(a.t>=mv.recover){u.act=null;u.state="idle";u.sa=false}}}

/* ================= AI ================= */
function nearest(w,u,list){let b=null,bd=1e9;for(const t of list){const d=dist(u,t);if(d<bd){bd=d;b=t}}return b}
function pickTarget(w,u){const ts=liveTargets(w);if(!ts.length)return null;
 if(u.type==="archer"&&w.mark&&!w.mark.dead&&w.mark.markT>0&&dist(u,w.mark)<230)return w.mark;return nearest(w,u,ts)}
const ready=(u,k)=>u.cd[k]<=0;
function think(w,u,dt){if(u.mon)return;const T=u.T,tg=pickTarget(w,u);if(!tg){u.moving=false;return}
 const d=dist(u,tg),a=ang(u,tg),sp=speedOf(u),allies=liveUnits(w).filter(o=>o!==u);
 u.moving=false;u.dir=a;if(Math.abs(Math.cos(a))>.15)u.face=Math.cos(a)>0?1:-1;
 const go=(ang2,mul)=>moveToward(w,u,ang2,sp*(mul==null?1:mul),dt);
 switch(T.style){
  case"flank":{
   if(d>=98&&d<=T.moves.knife.range&&ready(u,"knife"))return startMove(w,u,"knife",tg);                 /* pembuka: lempar belati saat masih jauh */
   if(d<98&&d>=T.moves.lunge.min&&ready(u,"lunge"))return startMove(w,u,"lunge",tg);                      /* lalu menerjang menutup jarak */
   if(d<=T.moves.twin.range-2&&ready(u,"twin"))return startMove(w,u,"twin",tg);
   const orbit=d<90?u.strafe*Math.min(.9,(90-d)/60+.35):0;go(a+orbit,d<24?.4:1);break}
  case"kite":{
   if(d<T.keepMin-14&&ready(u,"hop"))return startMove(w,u,"hop",tg);
   if(d<=T.moves.volley.range&&d>40&&ready(u,"volley"))return startMove(w,u,"volley",tg);
   if(d<=T.moves.aimed.range&&ready(u,"aimed")&&d>=30)return startMove(w,u,"aimed",tg);
   if(d<T.keepMin)go(a+Math.PI+u.strafe*.35,1);else if(d>T.keepMax)go(a,.9);else go(a+u.strafe*Math.PI/2,.5);break}
  case"support":{
   const hurt=pickHealTarget(w,u,T.moves.mend.range);
   if(hurt&&hurt.hp/hurt.maxHp<.7&&ready(u,"mend"))return startMove(w,u,"mend",tg);
   const near=allies.filter(o=>dist(o,u)<T.moves.lust.range);
   if(near.length>=1&&d<200&&ready(u,"lust")&&allies.some(o=>o.state==="act"||dist(o,tg)<90))return startMove(w,u,"lust",tg);
   if(d>T.moves.hex.windup*0+50&&d<=T.moves.hex.range&&ready(u,"hex"))return startMove(w,u,"hex",tg);
   if(d<T.keepMin){go(a+Math.PI+u.strafe*.3,1.1);break}
   const anchor=nearest(w,u,allies.filter(o=>o.T.id==="brute"||o.T.id==="captain"||o.T.id==="raider"));
   if(anchor&&dist(anchor,u)>46)go(ang(u,anchor),.9);else if(d>115)go(a,.7);else u.moving=false;break}
  case"bruiser":{
   if(d>=T.moves.rush.min&&d<=T.moves.rush.range&&ready(u,"rush")&&u.vulnT<=0)return startMove(w,u,"rush",tg);
   if(d<=T.moves.smash.reach+T.moves.smash.radius*.7&&ready(u,"smash"))return startMove(w,u,"smash",tg);
   go(a,d<30?.5:1);break}
  case"leader":{
   if(ready(u,"mark")&&d<=T.moves.mark.range&&!(tg.markT>1)&&(d>45||allies.length))return startMove(w,u,"mark",tg);
   if(ready(u,"rally")&&allies.length&&(d<150||allies.some(o=>o.state==="act")))return startMove(w,u,"rally",tg);
   if(d<=T.moves.combo.range&&ready(u,"combo"))return startMove(w,u,"combo",tg);
   const hold=allies.some(o=>o.T.id==="brute"&&o.hp>0)&&d<58?0:1;go(a+(d<40?u.strafe*.5:0),d<34?.5:hold?1:.3);break}}}

/* ================= STEP ================= */
function step(w,dt){w.t+=dt;w.shake=Math.max(0,w.shake-dt*14);
 for(const t of w.targets){if(t.dead)continue;t.invuln=Math.max(0,t.invuln-dt);t.flash=Math.max(0,t.flash-dt);t.slowT=Math.max(0,(t.slowT||0)-dt);t.markT=Math.max(0,(t.markT||0)-dt);
  t.x+=t.kx*dt;t.y+=t.ky*dt;t.kx*=Math.pow(.02,dt);t.ky*=Math.pow(.02,dt);clampWorld(w,t)}
 if(w.mark&&(w.mark.dead||w.mark.markT<=0))w.mark=null;
 for(const u of w.units){
  u.t+=dt;u.flash=Math.max(0,u.flash-dt);u.vulnT=Math.max(0,u.vulnT-dt);u.bow=Math.min(0,u.bow+dt*6);
  for(const n in u.bf){u.bf[n].t-=dt;if(u.bf[n].t<=0)delete u.bf[n]}
  if(u.dead){u.deadT+=dt;continue}
  if(u.spawnT>0){u.spawnT-=dt;continue}
  for(const k in u.cd)u.cd[k]=Math.max(0,u.cd[k]-dt*aspd(u));
  u.x+=u.kx*dt;u.y+=u.ky*dt;u.kx*=Math.pow(.015,dt);u.ky*=Math.pow(.015,dt);clampWorld(w,u);u.moving=false;
  if(u.state==="hurt"){u.hurtT-=dt;if(u.hurtT<=0)u.state="idle"}
  else if(u.state==="act"&&u.act)stepAct(w,u,dt);
  else{u.state="idle";think(w,u,dt)}}
 if(HOOK.step)HOOK.step(w,dt);
 /* pisahkan unit yang bertumpuk */
 const L=liveUnits(w);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],d=dist(a,b),m=(a.r+b.r)*.9;if(d<m&&d>.001){const p=(m-d)/2,nx=(b.x-a.x)/d,ny=(b.y-a.y)/d;a.x-=nx*p*.5;a.y-=ny*p*.5;b.x+=nx*p*.5;b.y+=ny*p*.5}}
 /* proyektil */
 for(let i=w.projs.length-1;i>=0;i--){const p=w.projs[i];p.x+=Math.cos(p.a)*p.sp*dt;p.y+=Math.sin(p.a)*p.sp*dt;p.fy=p.y+6;p.life-=dt;p.age+=dt;let gone=p.life<=0;
  if(w.fx.length<400&&p.kind==="hex"&&w.rand()<.5)w.fx.push({k:"spark",x:p.x,y:p.y,vx:0,vy:-8,t:0,d:.3,c:"#c9a0ff"});
  if(!gone&&w.blocked&&w.blocked(p.x,p.y+6,p))gone=true;
  if(!gone)for(const t of liveTargets(w)){if(Math.hypot(t.x-p.x,(t.y-6)-p.y)<=p.r+t.r){if(hurtTarget(w,p.from,t,p.dmg,{knock:p.knock,kdir:p.a,slow:p.slow,iframes:.25})){gone=true;break}}}
  if(gone)w.projs.splice(i,1)}
 for(let i=w.fx.length-1;i>=0;i--){const f=w.fx[i];f.t+=dt;if(f.k==="spark"){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=90*dt}if(f.t>=f.d)w.fx.splice(i,1)}
 for(let i=w.units.length-1;i>=0;i--)if(w.units[i].dead&&w.units[i].deadT>1.6)w.units.splice(i,1)}

/* ================= PENGGAMBARAN ================= */
const pxl=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(R(x),R(y),w,h)};
function pline(c,x0,y0,x1,y1,col,th){const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));c.fillStyle=col;for(let i=0;i<=n;i++){const t=i/n;c.fillRect(R(x0+(x1-x0)*t),R(y0+(y1-y0)*t),th||1,th||1)}}
/* pose: parameter animasi per keadaan & per tipe */
function poseOf(u){const T=u.T,a=u.act,id=T.id,p={ox:0,oy:0,sx:1,sy:1,rot:0,flash:u.flash>0,alpha:1,w:null,frame:"idle"};
 const bob=Math.sin(u.t*(u.moving?12:3))*(u.moving?.8:.4);p.oy=bob>0?-Math.abs(bob):0;
 if(u.moving)p.frame="walk";
 if(u.dead){const k=cl(u.deadT/.55,0,1);p.rot=k*1.45;p.oy=k*2;p.oy=0;p.alpha=u.deadT>1.1?cl(1-(u.deadT-1.1)/.5,0,1):1;p.frame="idle";p.sy=1-k*.1;p.w=null;p.dead=k;return p}
 if(u.spawnT>0){const k=1-u.spawnT/.5;p.alpha=k;p.sy=.6+.4*k;return p}
 if(u.state==="hurt"){const k=u.hurtT/.26;p.rot=-.25*k;p.ox=-2*k*u.face*0+(-1.5*k);p.flash=true;p.frame="idle";p.w={a:-.4,ext:0};return p}
 if(u.vulnT>0){p.rot=.18;p.oy=1;p.sy=.94}
 if(a){const mv=a.mv,k=mv.kind,ph=a.ph,t=a.t,pw=cl(t/mv.windup,0,1),ac=cl(t/Math.max(.01,mv.active||a.dur||.2),0,1),rc=cl(t/mv.recover,0,1);p.frame="idle";
  const W=(ang,ext,glow)=>{p.w={a:ang,ext:ext||0,glow:glow||0,ph,pw,ac,rc}};
  if(id==="raider"){
   if(k==="melee"){if(ph==="windup"){p.sy=1-.12*pw;p.rot=-.2*pw;p.ox=-1.5*pw;W(-2.2*pw)}else if(ph==="active"){const s=a.n%2;p.rot=.25;p.ox=1.5;W(s?1.2-ac*2.4:-1.2+ac*2.4)}else{p.rot=.1*(1-rc);W(.6*(1-rc))}}
   else if(k==="dash"){if(ph==="windup"){p.sy=1-.2*pw;p.sx=1+.12*pw;p.rot=-.3*pw;p.ox=-2*pw;W(-2.4*pw)}else if(ph==="active"){p.rot=.55;p.sx=1.25;p.sy=.85;W(0.2,5)}else{p.rot=.2*(1-rc);W(.3)}}
   else{if(ph==="windup"){p.rot=-.25*pw;W(-2.6*pw)}else if(ph==="active"){p.rot=.2;W(.4)}else W(0)}}
  else if(id==="archer"){
   if(k==="hop"){if(ph==="windup"){p.sy=1-.18*pw;p.rot=-.1*pw}else if(ph==="active"){p.oy=-u.hover;p.rot=-.45;p.sx=.92;p.sy=1.08}else p.rot=.1*(1-rc);W(0,0,0,1)}
   else{if(ph==="windup"){p.rot=-.12*pw;p.ox=-1*pw;p.draw=pw}else if(ph==="active"){p.rot=.12;p.ox=2;p.draw=0}else{p.rot=.05*(1-rc);p.draw=0}p.aim=ph==="windup"?pw:0}}
  else if(id==="shaman"){
   p.oy=-1.5-Math.abs(Math.sin(u.t*4))*1.2;
   if(ph==="windup"){p.oy-=3*pw;p.sy=1+.1*pw;p.rot=-.12*pw;p.cast=pw}else if(ph==="active"){p.oy-=3;p.sy=1.08;p.rot=.15;p.cast=1}else{p.oy-=3*(1-rc);p.cast=1-rc}
   p.castKind=k}
  else if(id==="brute"){
   if(k==="slam"){if(ph==="windup"){p.sy=1+.14*pw;p.sx=1-.06*pw;p.rot=-.35*pw;p.oy=-2*pw;W(-3.0*pw)}else if(ph==="active"){p.sy=.84;p.sx=1.12;p.rot=.3;W(.5)}else{p.rot=.15*(1-rc);p.sy=.9+.1*rc;W(.5*(1-rc))}}
   else{if(ph==="windup"){p.sy=1-.2*pw;p.rot=.3*pw;p.ox=-2.5*pw;W(-1.0*pw)}else if(ph==="active"){p.rot=.5;p.sx=1.1;p.sy=.9;W(.4)}else{p.rot=.25*(1-rc);p.sy=.88+.12*rc;W(0)}}}
  else if(id==="captain"){
   if(k==="melee"){if(ph==="windup"){p.rot=-.2*pw;p.ox=-1.5*pw;W(-2.4*pw)}else if(ph==="active"){const s=(a.n-1)%3;p.rot=.2+s*.05;p.ox=1+s;W(s===1?-1.3+ac*2.6*0+(1.3-ac*2.6):(-1.3+ac*2.6)*(s===2?-1:1))}else{p.rot=.1*(1-rc);W(.5*(1-rc))}}
   else if(k==="buff"){if(ph==="windup"){p.sy=1+.12*pw;p.oy=-1*pw;W(-2.9*pw+ -.0)}else if(ph==="active"){p.sy=1.12;W(-1.65)}else W(-1.65*(1-rc))}
   else{if(ph==="windup"){p.rot=-.1*pw;p.ox=-1*pw;W(-1.7*pw)}else if(ph==="active"){p.rot=.2;W(.2)}else W(.2*(1-rc))}}}
 return p}
/* senjata prosedural (koordinat lokal: kaki di (0,0), menghadap +x) */
function drawWeapon(c,u,p,frames){const id=u.T.id,w=p.w,t=u.t;
 if(id==="raider"){const a=w?w.a:(u.moving?-.3+Math.sin(t*12)*.4:-.2+Math.sin(t*2)*.1),ext=w?w.ext:0,hx=5,hy=-6;
  const x1=hx+Math.cos(a)*(6+ext),y1=hy+Math.sin(a)*(6+ext);pline(c,hx,hy,x1,y1,"#e8eef5");pxl(c,hx-1,hy,2,1,"#b0782e");if(p.w&&w.ph==="active"){pline(c,x1,y1,x1+Math.cos(a)*3,y1+Math.sin(a)*3,"rgba(255,255,255,.6)")}
  const a2=w?w.a*-.6:.5,hx2=-5,hy2=-6;pline(c,hx2,hy2,hx2-Math.cos(a2)*4,hy2+Math.sin(a2)*4,"#adc1cf")}
 else if(id==="archer"){const dr=p.draw||0,hx=6,hy=-7,bx=hx+2,top=hy-5,bot=hy+5;
  pline(c,bx,top,bx+2,hy-2,"#8a5a33",1);pline(c,bx+2,hy-2,bx+2,hy+2,"#8a5a33",1);pline(c,bx+2,hy+2,bx,bot,"#8a5a33",1);
  const pull=-(dr*5)+ (u.bow<0?-u.bow*2:0);pline(c,bx,top,bx+pull,hy,"#e8e0c8");pline(c,bx+pull,hy,bx,bot,"#e8e0c8");
  if(dr>0.05||u.state==="act"&&p.aim>0){pline(c,bx+pull,hy,bx+7,hy,"#c9a070");pxl(c,bx+7,hy,2,1,"#e8eef5")}}
 else if(id==="shaman"){const cast=p.cast||0,hx=6,top=-18-cast*3,col=p.castKind==="heal"?"#7cff9a":p.castKind==="buff"?"#ffb347":"#c9a0ff";
  pline(c,hx,-3,hx,top,"#8a5a33");pxl(c,hx-1,top-2,3,3,col);pxl(c,hx,top-1,1,1,"#ffffff");
  if(cast>0){c.globalAlpha=.25+.35*cast;pxl(c,hx-3,top-4,7,7,col);c.globalAlpha=1}
  pline(c,hx-1,top+3,hx+1,top+3,"#35c9a0")}
 else if(id==="brute"){const a=w?w.a:(u.moving?-.5+Math.sin(t*7)*.2:-.3),hx=6,hy=-7,L=9,x1=hx+Math.cos(a)*L,y1=hy+Math.sin(a)*L;
  pline(c,hx,hy,x1,y1,"#6b4a2a",2);pxl(c,x1-2,y1-2,5,5,"#5a3a1f");pxl(c,x1-1,y1-1,3,3,"#8a5a33");for(const[dx,dy]of[[-3,-1],[3,-1],[0,-3],[0,3]])pxl(c,x1+dx,y1+dy,1,1,"#e8eef5")}
 else if(id==="captain"){const a=w?w.a:(u.moving?-.5+Math.sin(t*8)*.2:-.35),hx=5,hy=-7,L=10,x1=hx+Math.cos(a)*L,y1=hy+Math.sin(a)*L;
  pline(c,hx,hy,x1,y1,"#eef3f8");pline(c,hx+Math.cos(a)*L*.4,hy+Math.sin(a)*L*.4,x1,y1,"#ffffff");pxl(c,hx-1,hy,2,1,"#e0b050");pline(c,hx-Math.sin(a)*2,hy+Math.cos(a)*2,hx+Math.sin(a)*2,hy-Math.cos(a)*2,"#e0b050");
  if(p.w&&w.ph!=="windup"&&u.act&&u.act.mv.kind==="buff"){pxl(c,x1,y1-6,6,4,"#b3262e");pxl(c,x1,y1-6,6,1,"#e0b050");pline(c,x1,y1,x1,y1-6,"#e0b050")}
  if(p.w&&w.ph==="active"&&u.act&&u.act.mv.kind==="melee"){pline(c,x1,y1,x1+Math.cos(a)*3,y1+Math.sin(a)*3,"rgba(255,255,255,.55)")}}}
function drawTele(c,w,u){const a=u.act;if(!a||a.ph!=="windup")return;const mv=a.mv,pw=cl(a.t/mv.windup,0,1),al=(.12+.28*pw),k=mv.kind;
 const col=k==="heal"?"122,255,154":k==="buff"?"255,179,71":k==="mark"?"255,90,90":"255,70,60";
 c.save();c.fillStyle="rgba("+col+","+al.toFixed(2)+")";c.strokeStyle="rgba("+col+","+(.35+.5*pw).toFixed(2)+")";c.lineWidth=1;
 if(k==="melee"){c.beginPath();c.moveTo(u.x,u.y);c.arc(u.x,u.y,mv.range+4,a.dir-mv.arc/2,a.dir+mv.arc/2);c.closePath();c.fill();c.stroke()}
 else if(k==="dash"||k==="charge"){const len=cl(dist(u,{x:a.tx,y:a.ty})+(k==="charge"?30:6),mv.min*.8,mv.range),wd=k==="charge"?u.r+4:6;c.save();c.translate(u.x,u.y);c.rotate(a.dir);c.fillRect(0,-wd,len,wd*2);c.strokeRect(0,-wd,len,wd*2);c.fillStyle="rgba(255,255,255,"+(.2+.4*pw).toFixed(2)+")";for(let x=6;x<len;x+=12)c.fillRect(x,-1,5,2);c.restore()}
 else if(k==="shot"){c.beginPath();c.moveTo(u.x,u.y-6);c.lineTo(u.x+Math.cos(a.dir)*mv.range,u.y-6+Math.sin(a.dir)*mv.range);c.strokeStyle="rgba("+(mv.proj==="hex"?"190,130,255":col)+","+(.25+.6*pw).toFixed(2)+")";c.stroke()}
 else if(k==="volley"){for(let i=0;i<mv.n;i++){const aa=a.dir+(i/(mv.n-1)-.5)*mv.spread;c.beginPath();c.moveTo(u.x,u.y-6);c.lineTo(u.x+Math.cos(aa)*mv.range,u.y-6+Math.sin(aa)*mv.range);c.stroke()}}
 else if(k==="slam"){const cx=u.x+Math.cos(a.dir)*mv.reach,cy=u.y+Math.sin(a.dir)*mv.reach;c.beginPath();c.arc(cx,cy,mv.radius,0,TAU);c.fill();c.stroke();c.beginPath();c.arc(cx,cy,mv.radius*pw,0,TAU);c.stroke()}
 else if(k==="heal"||k==="buff"){c.beginPath();c.arc(u.x,u.y,mv.range*pw,0,TAU);c.fill();c.stroke()}
 else if(k==="mark"&&a.tgt){c.beginPath();c.moveTo(u.x,u.y-6);c.lineTo(a.tgt.x,a.tgt.y-6);c.stroke();c.beginPath();c.arc(a.tgt.x,a.tgt.y,10+4*(1-pw),0,TAU);c.stroke()}
 c.restore()}
const COL={raider:"#d4453b",archer:"#7bbf5a",shaman:"#b07aff",brute:"#e0803a",captain:"#e0b050"};
function drawUnit(c,w,u){if(u.mon&&HOOK.drawUnit)return HOOK.drawUnit(c,w,u);const T=u.T,fr=frames(T.id),p=poseOf(u),sc=T.scale,x=R(u.x),y=R(u.y);
 /* bayangan */
 if(!u.dead||u.deadT<1){c.fillStyle="rgba(0,0,0,.35)";c.beginPath();c.ellipse(x,y+1,6*sc,2.4*sc,0,0,TAU);c.fill()}
 const kind=p.frame==="walk"?"walk":"idle",fi=Math.floor(u.t*(kind==="walk"?7:2.5))%2,img=fr[kind][fi];
 c.save();c.globalAlpha=p.alpha;c.translate(x+p.ox*sc*u.face,y+p.oy*sc);c.scale(u.face*sc*p.sx,sc*p.sy);c.rotate(p.rot);
 if(u.dead){c.rotate(0)}
 c.drawImage(img,-OX,-OY);
 if(p.flash){c.globalAlpha=.55*p.alpha;c.fillStyle="#fff";c.fillRect(-6,-18,12,17);c.globalAlpha=p.alpha}
 if(!u.dead&&u.spawnT<=0)drawWeapon(c,u,p,fr);
 c.restore();
 /* penanda status */
 if(u.dead)return;
 const top=y-T.scale*16-2;
 if(u.bf&&Object.keys(u.bf).length){c.fillStyle="#ffb347";c.fillRect(x-1,top-9,3,2);c.fillRect(x,top-11,1,2)}
 if(u.vulnT>0){c.fillStyle="#ffe08a";c.fillRect(x-4,top-8,2,2);c.fillRect(x+2,top-8,2,2)}
 if(u.enrage){c.fillStyle="rgba(255,70,40,.8)";c.fillRect(x-1,top-8,3,3)}
 if(u.guardT>0){c.fillStyle="#8fc4ff";c.fillRect(x-4,top-12,8,2)}
 /* bar HP */
 const bw=12,bx=x-bw/2,by=top-4;c.fillStyle="#25131a";c.fillRect(bx-1,by-1,bw+2,4);c.fillStyle="#5a1a1a";c.fillRect(bx,by,bw,2);c.fillStyle=COL[T.id];c.fillRect(bx,by,Math.max(0,R(bw*u.hp/u.maxHp)),2)}
function drawProj(c,p){if(HOOK.drawProj&&HOOK.drawProj(c,p))return;const x=R(p.x),y=R(p.fy-6);c.save();
 if(p.kind==="arrow"){c.translate(x,y);c.rotate(p.a);c.fillStyle="#c9a070";c.fillRect(-5,0,8,1);c.fillStyle="#e8eef5";c.fillRect(3,-1,2,3);c.fillStyle="#d4453b";c.fillRect(-6,-1,2,3)}
 else if(p.kind==="knife"){c.translate(x,y);c.rotate(p.a+p.age*18);c.fillStyle="#e8eef5";c.fillRect(-3,-1,6,2);c.fillStyle="#b0782e";c.fillRect(-4,-1,2,2)}
 else{c.fillStyle="rgba(190,130,255,.35)";c.fillRect(x-4,y-4,8,8);c.fillStyle="#c9a0ff";c.fillRect(x-2,y-2,5,5);c.fillStyle="#fff";c.fillRect(x-1,y-1,2,2)}
 c.restore()}
function drawFx(c,f){const k=f.t/f.d;
 if(f.k==="ring"){c.save();c.strokeStyle=f.c;c.globalAlpha=1-k;c.lineWidth=2;c.beginPath();c.arc(f.x,f.y,f.r*(.4+.6*k),0,TAU);c.stroke();c.restore()}
 else if(f.k==="spark"){c.fillStyle=f.c;c.globalAlpha=1-k;c.fillRect(R(f.x),R(f.y),2,2);c.globalAlpha=1}
 else if(f.k==="dust"){c.fillStyle="rgba(200,180,140,"+(.5*(1-k)).toFixed(2)+")";c.fillRect(R(f.x-1+k*2),R(f.y-k*5),3,3)}
 else if(f.k==="slash"){c.save();c.translate(f.x,f.y);c.rotate(f.a);c.fillStyle="rgba(255,255,255,"+(.8*(1-k)).toFixed(2)+")";c.fillRect(-f.r*.5,-1,f.r,2);c.restore()}
 else if(f.k==="text"){c.font="bold 6px monospace";c.textAlign="center";c.fillStyle="#000";c.globalAlpha=1-k*k;c.fillText(f.s,R(f.x)+.5,R(f.y-k*12)+.5);c.fillStyle=f.c;c.fillText(f.s,R(f.x),R(f.y-k*12));c.globalAlpha=1}}
function draw(c,w,o){o=o||{};
 if(!o.noTele)for(const u of w.units)drawTele(c,w,u);
 const list=[];for(const u of w.units)list.push({y:u.y,u});for(const t of w.targets)list.push({y:t.y,t});list.sort((a,b)=>a.y-b.y);
 for(const e of list){if(e.u)drawUnit(c,w,e.u);else if(o.drawTarget)o.drawTarget(c,e.t)}
 for(const p of w.projs)drawProj(c,p);for(const f of w.fx)drawFx(c,f);
 if(w.mark&&!w.mark.dead){const t=w.mark,y=t.y-24-Math.sin(w.t*6)*1.5;c.fillStyle="#ff5a5a";c.fillRect(R(t.x)-2,R(y),5,4);c.fillStyle="#25131a";c.fillRect(R(t.x)-1,R(y)+1,1,1);c.fillRect(R(t.x)+1,R(y)+1,1,1)}}

/* ================= UJI MANDIRI (headless) ================= */
function selfTest(opts){opts=opts||{};const w=createWorld({seed:opts.seed||7,bounds:{x0:8,y0:8,x1:312,y1:192}});
 const hero=addTarget(w,160,100,{hp:4000,maxHp:4000,def:2});const log={issues:[]};
 const types=opts.types||ORDER;types.forEach((t,i)=>spawn(w,t,230+(i%2)*14,40+i*28,{instant:true}));
 let tt=0;const dt=1/60,T=opts.seconds||40;
 for(let i=0;i<T/dt;i++){tt+=dt;
  /* hero bergerak melingkar & melukai bandit terdekat agar heal/enrage/laststand teruji */
  hero.x=150+Math.cos(tt*.45)*120;hero.y=100+Math.sin(tt*.6)*62;hero.hp=Math.max(hero.hp,hero.maxHp*.5);hero.dead=false;
  if(i%75===0){const u=nearest(w,hero,liveUnits(w));if(u&&dist(u,hero)<40)damageUnit(w,u,24,hero,{knock:30})}
  if(opts.immortal){/* uji skill: bandit tak mati; sesekali ada rekan terluka (memicu Mend) */
   for(const u of w.units)if(!u.dead&&u.hp<u.maxHp*.5&&!u.lastStand&&!u.enrage)u.hp=u.maxHp;
   if(i%300===150){const L=liveUnits(w).filter(u=>u.type!=="shaman");if(L.length)L[(i/300|0)%L.length].hp=Math.max(1,R(L[(i/300|0)%L.length].maxHp*.45))}}
  step(w,dt);
  for(const u of w.units){if(!isFinite(u.x)||!isFinite(u.y)||!isFinite(u.hp))log.issues.push("NaN pada "+u.type);}}
 log.moves=w.stats.moves;log.stats=w.stats;log.units=w.units.map(u=>({type:u.type,hp:u.hp,dead:u.dead}));return log}
function validate(){const issues=[],info={types:ORDER.length};
 for(const id of ORDER){const T=TYPES[id];if(!T){issues.push("tipe hilang: "+id);continue}
  const mv=Object.keys(T.moves);if(mv.length<2)issues.push(id+": skill < 2");
  for(const k of mv){const m=T.moves[k];if(!(m.windup>0)||!(m.recover>0)||!m.desc)issues.push(id+"."+k+": timing/desc tidak lengkap")}
  try{const f=frames(id);if(f.idle.length!==2||f.walk.length!==2)issues.push(id+": frame sprite kurang")}catch(e){issues.push(id+": sprite gagal "+e.message)}}
 /* tiap tipe diuji sendiri (dengan rekan pembantu) melawan hero yang bergantian menjauh & mendekat: semua move harus terpakai */
 const usedAll={};let stats={heals:0,buffs:0,marks:0,hits:0};
 for(const id of ORDER){const w=createWorld({seed:11}),hero=addTarget(w,120,100,{hp:9e5,maxHp:9e5,def:2}),u=spawn(w,id,250,100,{instant:true});
  const helpers=id==="shaman"?["brute"]:id==="captain"||id==="archer"?["raider"]:[];helpers.forEach((h,k)=>spawn(w,h,260,70+k*40,{instant:true}));
  for(let i=0;i<60*45;i++){const tt=i/60,ph=(tt%10)/10;hero.x=u.x+(ph<.5?-Math.cos(ph*TAU)*0+(-150+ph*180):(-60+(ph-.5)*40));hero.y=u.y+Math.sin(tt*1.3)*14;
   hero.x=cl(hero.x,12,308);hero.hp=hero.maxHp;
   for(const o of w.units)if(!o.dead&&o.hp<o.maxHp*.5&&!o.lastStand&&!o.enrage)o.hp=o.maxHp;
   if(i%240===120){for(const o of w.units)if(o!==u&&!o.dead)o.hp=Math.max(1,R(o.maxHp*.4))}
   if(id==="shaman"&&i%240===120)u.hp=u.hp;
   step(w,1/60);for(const o of w.units)if(!isFinite(o.x)||!isFinite(o.y)||!isFinite(o.hp))issues.push("NaN pada "+o.type)}
  for(const k in w.stats.moves)if(k.startsWith(id+"."))usedAll[k]=w.stats.moves[k];
  stats.heals+=w.stats.heals;stats.buffs+=w.stats.buffs;stats.marks+=w.stats.marks;stats.hits+=w.stats.hits}
 for(const id of ORDER)for(const k of Object.keys(TYPES[id].moves))if(!usedAll[id+"."+k])issues.push("move tidak terpakai dalam uji: "+id+"."+k);
 info.moveUse=usedAll;info.stats=stats;
 const r=selfTest({seconds:25,immortal:true});if(r.issues.length)issues.push(...r.issues);
 /* uji khusus: Enrage Brute, Last Stand Captain, kematian */
 {const w=createWorld({seed:3});addTarget(w,100,100,{hp:9999,maxHp:9999});const b=spawn(w,"brute",140,100,{instant:true}),c=spawn(w,"captain",170,100,{instant:true}),ra=spawn(w,"raider",190,100,{instant:true});
  damageUnit(w,b,230,w.targets[0]);damageUnit(w,c,95,w.targets[0]);damageUnit(w,ra,999,w.targets[0]);
  if(!b.enrage)issues.push("brute: enrage tidak aktif <35% HP");if(!c.lastStand)issues.push("captain: last stand tidak aktif");if(!ra.dead)issues.push("raider: tidak mati");
  for(let i=0;i<150;i++)step(w,1/60);if(w.units.some(u=>u.id===ra.id))issues.push("bangkai tidak dibersihkan");info.special={enrage:b.enrage,lastStand:c.lastStand,deathCleanup:!w.units.some(u=>u.id===ra.id)}}
 info.note="Phase 14A: hanya tipe bandit. Tidak ada raid, spawn otomatis, atau monster.";return{ok:!issues.length,issues,info}}

/* ================= LAB UJI (hanya dibuka manual) ================= */
let lab=null;
const ARENA={w:320,h:200};
function openLab(){if(lab)return;
 const ov=document.createElement("div");ov.id="bandit-lab";ov.style.cssText="position:fixed;inset:0;z-index:2147483000;background:#150f1c;color:#efe4cf;font:12px/1.35 system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;overflow:auto;touch-action:none;-webkit-user-select:none;user-select:none";
 ov.innerHTML='<div style="width:100%;max-width:960px;padding:6px 8px;box-sizing:border-box"><div style="display:flex;gap:6px;align-items:center;justify-content:space-between"><b style="font-size:13px">BANDIT LAB · Phase 14A + 14B</b><span id="bl-st" style="opacity:.75;font-size:11px"></span><button id="bl-x" style="padding:6px 10px">Tutup</button></div><canvas id="bl-cv" width="'+ARENA.w+'" height="'+ARENA.h+'" style="width:100%;image-rendering:pixelated;background:#222;border:2px solid #4a2f5a;margin-top:6px;touch-action:none"></canvas><div id="bl-btns" style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px"></div><div id="bl-info" style="margin-top:6px;padding:7px 9px;background:#241a30;border:1px solid #4a2f5a;font-size:11.5px;white-space:pre-wrap;min-height:88px"></div></div>';
 document.body.appendChild(ov);
 const cv=ov.querySelector("#bl-cv"),c=cv.getContext("2d");c.imageSmoothingEnabled=false;
 const w=createWorld({seed:(Math.random()*1e9)|0}),hero=addTarget(w,70,110,{hp:260,maxHp:260,def:2});
 const S={w,hero,paused:false,slow:false,keys:{},ptr:null,last:0,raf:0,sel:"raider",atkT:0,roll:0,face:1,attackFx:0,t:0};lab=S;S.ov=ov;
 const info=ov.querySelector("#bl-info"),stEl=ov.querySelector("#bl-st");
 function showInfo(id){const T=TYPES[id],L=[T.name+" — "+T.role,"HP "+T.hp+" · Gerak "+T.speed+" · ATK "+T.atk+(T.def?" · DEF "+T.def:"")+(T.dr?" · −"+R(T.dr*100)+"% damage":""),"Pasif: "+T.passive];for(const k in T.moves){const m=T.moves[k];L.push("• "+m.name+" ["+m.kind+", cd "+m.cd+"s]: "+m.desc)}info.textContent=L.join("\n")}
 function sp(id){S.sel=id;const n=liveUnits(w).filter(u=>u.type===id).length;spawn(w,id,230+w.rand()*60,40+w.rand()*120);showInfo(id)}
 const bar=ov.querySelector("#bl-btns");
 const btn=(txt,fn,col)=>{const b=document.createElement("button");b.textContent=txt;b.style.cssText="padding:8px 10px;border:2px solid "+(col||"#6a4a7a")+";background:#2a1f38;color:#efe4cf;font-weight:700;border-radius:3px;flex:1 0 auto";b.onclick=fn;bar.appendChild(b);return b};
 for(const id of ORDER)btn("+ "+TYPES[id].name,()=>sp(id),COL[id]);
 btn("Pasukan (5)",()=>{for(const id of ORDER)spawn(w,id,230+w.rand()*70,30+ORDER.indexOf(id)*32);showInfo("captain")},"#e0b050");
 if(HOOK.labButtons)HOOK.labButtons(btn,w,S,info);
 btn("Bersihkan",()=>{w.units.length=0;w.projs.length=0;w.fx.length=0;w.mark=null;hero.hp=hero.maxHp;hero.dead=false},"#888");
 const bAtk=btn("ATK (J)",()=>heroAttack(),"#ffd24a"),bRoll=btn("Guling (K)",()=>heroRoll(),"#7ec8ff");
 const bP=btn("Jeda",()=>{S.paused=!S.paused;bP.textContent=S.paused?"Lanjut":"Jeda"},"#aaa"),bS=btn("Slow-mo",()=>{S.slow=!S.slow;bS.style.borderColor=S.slow?"#ffd24a":"#aaa"},"#aaa");
 function heroAttack(){if(hero.dead||S.atkT>0)return;S.atkT=.32;S.attackFx=.18;let hit=0;for(const u of liveUnits(w)){if(u.spawnT>0)continue;const d=dist(hero,u);if(d<=26+u.r&&(Math.abs(angDiff(ang(hero,u),S.face>0?0:Math.PI))<1.7||d<12)){damageUnit(w,u,24+w.rand()*6,hero,{knock:55});hit++}}if(!hit)fxRing(w,hero.x+S.face*14,hero.y-6,10,"#ffffff",.2)}
 function heroRoll(){if(hero.dead||S.roll>0)return;S.roll=.28;hero.invuln=Math.max(hero.invuln,.4);const dx=(S.keys.d||S.keys.ArrowRight?1:0)-(S.keys.a||S.keys.ArrowLeft?1:0),dy=(S.keys.s||S.keys.ArrowDown?1:0)-(S.keys.w||S.keys.ArrowUp?1:0);const a=dx||dy?Math.atan2(dy,dx):(S.face>0?0:Math.PI);hero.kx+=Math.cos(a)*190;hero.ky+=Math.sin(a)*190}
 const kd=e=>{S.keys[e.key]=1;if(e.key==="Escape")closeLab();else if(e.key==="j"||e.key==="J")heroAttack();else if(e.key==="k"||e.key==="K")heroRoll();else if(e.key>="1"&&e.key<="5")sp(ORDER[+e.key-1]);else if(e.key===" "){e.preventDefault();S.paused=!S.paused}};
 const ku=e=>{delete S.keys[e.key]};addEventListener("keydown",kd);addEventListener("keyup",ku);S.kd=kd;S.ku=ku;
 const toL=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*ARENA.w,y:(e.clientY-r.top)/r.height*ARENA.h}};
 cv.addEventListener("pointerdown",e=>{S.ptr=toL(e);cv.setPointerCapture&&cv.setPointerCapture(e.pointerId)});cv.addEventListener("pointermove",e=>{if(S.ptr)S.ptr=toL(e)});
 const up=()=>{S.ptr=null};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);cv.addEventListener("lostpointercapture",up);
 ov.querySelector("#bl-x").onclick=closeLab;
 /* peta kamp bandit: tile Phase 1 + properti */
 const bg=document.createElement("canvas");bg.width=ARENA.w;bg.height=ARENA.h;const bc=bg.getContext("2d");bc.imageSmoothingEnabled=false;
 for(let y=0;y<ARENA.h;y+=16)for(let x=0;x<ARENA.w;x+=16){const n=(x*7+y*13)%5,t=A.get(n===0?"grass_b":n===1?"grass_c":"grass_a",0);bc.drawImage(t,x,y)}
 for(let y=64;y<ARENA.h-40;y+=16)for(let x=24;x<ARENA.w-24;x+=16){const t=A.get("dirt",0);if((x+y)%32<24)bc.drawImage(t,x,y)}
 S.props=[["banner_pole",226,36],["banner_pole",300,36],["barrel",286,150],["crate",300,156],["sacks",262,160],["campfire",268,100],["stump",250,60],["tree_pine",20,60],["tree_pine",300,190],["rock_m",40,180],["tree_oak",16,150],["woodpile",296,100]];
 S.bg=bg;
 const guard=n=>A.get("npc_guard_"+n,S.t);
 function drawHero(ct,t){const f=guard(S.moving?"walk":"idle");ct.save();ct.globalAlpha=t.invuln>0&&((S.t*20)|0)%2?.5:1;ct.fillStyle="rgba(0,0,0,.35)";ct.beginPath();ct.ellipse(R(t.x),R(t.y)+1,6,2.4,0,0,TAU);ct.fill();ct.translate(R(t.x),R(t.y));ct.scale(S.face,1);if(S.roll>0)ct.rotate(S.roll*14);ct.drawImage(f,-8,-16);if(t.flash>0){ct.globalAlpha=.5;ct.fillStyle="#fff";ct.fillRect(-6,-16,12,16)}
  if(S.attackFx>0){ct.globalAlpha=S.attackFx/.18;ct.fillStyle="#fff";ct.fillRect(6,-10,14,2);ct.fillRect(10,-7,10,2)}ct.restore();
  if(t.slowT>0){ct.fillStyle="#c9a0ff";ct.fillRect(R(t.x)-3,R(t.y)-22,6,2)}
  ct.fillStyle="#25131a";ct.fillRect(R(t.x)-9,R(t.y)-21,18,4);ct.fillStyle="#3a1a1a";ct.fillRect(R(t.x)-8,R(t.y)-20,16,2);ct.fillStyle="#6ad07a";ct.fillRect(R(t.x)-8,R(t.y)-20,R(16*t.hp/t.maxHp),2)}
 function frame(ts){S.raf=requestAnimationFrame(frame);let dt=Math.min(.05,(ts-S.last)/1000||0);S.last=ts;if(S.paused)dt=0;else if(S.slow)dt*=.3;S.t+=dt;
  S.atkT=Math.max(0,S.atkT-dt);S.attackFx=Math.max(0,S.attackFx-dt);S.roll=Math.max(0,S.roll-dt);
  /* kontrol hero */
  let dx=(S.keys.d||S.keys.ArrowRight?1:0)-(S.keys.a||S.keys.ArrowLeft?1:0),dy=(S.keys.s||S.keys.ArrowDown?1:0)-(S.keys.w||S.keys.ArrowUp?1:0);
  if(S.ptr){const ddx=S.ptr.x-hero.x,ddy=S.ptr.y-hero.y,dd=Math.hypot(ddx,ddy);if(dd>5){dx=ddx/dd;dy=ddy/dd}}
  S.moving=false;if(!hero.dead&&(dx||dy)&&S.roll<=0){const m=Math.hypot(dx,dy),sp=70*(hero.slowT>0?.55:1);hero.x+=dx/m*sp*dt;hero.y+=dy/m*sp*dt;if(Math.abs(dx)>.2)S.face=dx>0?1:-1;S.moving=true;clampWorld(w,hero)}
  if(hero.dead){hero.hp=hero.maxHp;hero.dead=false;hero.x=70;hero.y=110}
  step(w,dt);
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,ARENA.w,ARENA.h);
  const sh=w.shake>0?(Math.random()-.5)*w.shake:0;c.save();c.translate(R(sh),R(sh*.7));c.drawImage(S.bg,0,0);
  const objs=S.props.map(p=>({y:p[2],p}));for(const o of objs)o.y=o.p[2];
  const pr=S.props.slice().sort((a,b)=>a[2]-b[2]);for(const p of pr){const f=A.get(p[0],S.t);if(f)c.drawImage(f,R(p[1]-f.width/2),R(p[2]-f.height))}
  draw(c,w,{drawTarget:drawHero});c.restore();
  stEl.textContent="bandit hidup: "+liveUnits(w).length+" · HP hero "+hero.hp+"/"+hero.maxHp+(w.mark?" · TERTANDAI":"")}
 S.raf=requestAnimationFrame(frame);showInfo("raider");
 for(const id of["raider","archer"])spawn(w,id,230+w.rand()*60,50+w.rand()*100)}
function closeLab(){if(!lab)return;cancelAnimationFrame(lab.raf);removeEventListener("keydown",lab.kd);removeEventListener("keyup",lab.ku);lab.ov.remove();lab=null;if(location.hash==="#bandits")history.replaceState(null,"",location.pathname+location.search)}
const check=()=>{if(location.hash==="#bandits")openLab()};
window.addEventListener("hashchange",check);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(check,0));else setTimeout(check,0);
window.__bandits={TYPES,ORDER,createWorld,addTarget,spawn,step,draw,damageUnit,selfTest,validate,openLab,closeLab,frames,version:"14A",_dbg:{startMove,poseOf,drawUnit,drawTele},hooks:HOOK,_int:{startMove,moveToward,tryMove,applyBuff,fxText,fxRing,fxBurst,liveUnits,liveTargets,speedOf}};
})();
});

/* >>> blok #51 [bandit-companions] */
HC.add(51,"bandit-companions",function(){
/* ===== TOWN HUB UPDATE 1.2 — PHASE 14B: MONSTER PENDAMPING BANDIT =====
   Bandit tertentu membawa & mengendalikan monster pendamping (Raider→Blood Hound, Archer→Bone Warden, Shaman→Bone Mage, Captain→Infernal Fiend; Brute tidak membawa).
   Monster adalah unit dunia bandit (w.units, u.mon=true) sehingga otomatis ikut: kena Mend (Shaman), Bloodlust/Rally (buff), Mark Target (Captain), damageUnit, poise, knockback, penghapusan bangkai.
   Mesin 14A dipakai ulang (kind: melee·dash·charge·shot·slam·buff + 1 kind baru "ward"); monster punya skill, pola serangan (AI), dan animasi sendiri dari sprite-sheet game
   (skeleton1, skeleton2, vampire, boss-demonA — aset yang sudah ada, TANPA aset baru).
   KERJA SAMA: (1) fokus api: monster menyerang target pemiliknya / target yang ditandai Captain; (2) sinkron skill: Raider Lunge→Hound Pounce, Archer Volley→Warden Shield Wall,
   Shaman Hex→Mage Bone Bolt, Captain Mark→Fiend Inferno Slam; (3) perintah: ATTACK / GUARD / RECALL (tali kendali); (4) Warden menghadang ancaman di dekat pemilik;
   (5) Hound menyerap darah (separuhnya ke pemilik); (6) pemilik tewas → monster VENGEANCE (murka 9 dtk, lepas tali); monster tewas → pemilik GRIEF (buff 6 dtk).
   TIDAK ADA: sistem raid, jadwal serangan, spawn otomatis, interaksi kota, hadiah, save, atau key localStorage baru.
   API: __bandits.spawnPack(w,type,x,y,{companion:false|"id",count,instant}) · __bandits.companions = {MONS,CARRY,SYNC,spawnMon,spawnPack,validate,selfTest}. Uji: #bandits (tombol "& monster") atau __bandits.companions.validate(). */
(()=>{
"use strict";
const B=window.__bandits;
if(!B||!B.hooks||!B._int||B.companions)return;
const H=B.hooks,I=B._int,TAU=Math.PI*2,R=Math.round,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),ang=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
const INL=globalThis.__ASSET_INLINE__||{};

/* ================= SPRITE: sprite-sheet game (strip horizontal) ================= */
const SHEETS={
 vampire:{px:32,oy:.86,f:{idle:["enemies-vampire_idle",6],move:["enemies-vampire_movement",8],attack:["enemies-vampire_attack",16],hurt:["enemies-vampire_take_damage",5],death:["enemies-vampire_death",14]}},
 skeleton1:{px:32,oy:.86,f:{idle:["enemies-skeleton1_idle",6],move:["enemies-skeleton1_movement",10],attack:["enemies-skeleton1_attack",9],hurt:["enemies-skeleton1_take_damage",5],death:["enemies-skeleton1_death",17]}},
 skeleton2:{px:32,oy:.86,f:{idle:["enemies-skeleton2_idle",6],move:["enemies-skeleton2_movemen",10],attack:["enemies-skeleton2_attack",15],hurt:["enemies-skeleton2_take_damage",5],death:["enemies-skeleton2_death",15]}},
 demon:{px:100,oy:.9,f:{idle:["boss-demonA_idle",6],move:["boss-demonA_move",8],attack:["boss-demonA_attack",7],hurt:["boss-demonA_hurt",4],death:["boss-demonA_death",4]}}};
const cache={};
function sheet(id){
 if(cache[id])return cache[id];
 const S=SHEETS[id],o={st:{}};cache[id]=o;
 for(const st in S.f){
  const[name,n]=S.f[st],src=INL["enemies/"+name+".png"],e={n,img:null,flash:null};o.st[st]=e;
  if(!src||typeof Image==="undefined")continue;
  const im=new Image();
  im.onload=()=>{e.img=im;try{const cv=document.createElement("canvas");cv.width=im.width;cv.height=im.height;const c=cv.getContext("2d");c.imageSmoothingEnabled=false;c.drawImage(im,0,0);c.globalCompositeOperation="source-atop";c.fillStyle="#fff";c.fillRect(0,0,cv.width,cv.height);e.flash=cv}catch(x){}};
  im.src=src}
 return o}

/* ================= DEFINISI MONSTER =================
   kind sama seperti 14A; tambahan "ward" (efek ditangani modul ini). waktu: detik, jarak: px. */
const MONS={
 hound:{id:"hound",name:"Blood Hound",role:"Pemburu cepat — menerkam bersama pemiliknya",sheet:"vampire",ds:.75,col:"#e0507a",
  hp:52,speed:80,def:0,atk:8,r:5,scale:1,poise:6,style:"hunt",leash:115,hold:34,leech:.4,
  passive:"Pack Hunt: ikut menerkam saat Raider menerjang · Menyerap darah: 40% damage jadi HP (separuhnya untuk pemilik) · Murka bila pemilik tewas",
  moves:{
   bite:{name:"Rending Bite",kind:"melee",range:17,arc:1.9,hits:2,hitGap:.14,windup:.24,active:.3,recover:.35,cd:1.1,dmg:.8,knock:16,desc:"Dua gigitan cepat, menyerap darah"},
   pounce:{name:"Blood Pounce",kind:"dash",min:30,range:110,speed:260,windup:.32,recover:.5,cd:5,dmg:1.25,knock:60,desc:"Menerkam target (garis merah) — dipakai bersama Lunge Raider"},
   howl:{name:"Frenzy Howl",kind:"buff",range:70,windup:.55,active:.1,recover:.4,cd:16,dur:5,atk:.2,spd:.15,aspd:.2,self:true,desc:"Lolongan: dirinya & rekan sekitar +20% damage, +15% gerak, +20% kecepatan serang 5 dtk"}}},
 warden:{id:"warden",name:"Bone Warden",role:"Pengawal tulang — menghadang untuk melindungi pemilik",sheet:"skeleton1",ds:.85,col:"#8fc4ff",
  hp:110,speed:30,def:5,dr:.2,atk:11,r:6,scale:1.2,poise:20,style:"warden",leash:85,hold:30,guard:true,
  passive:"Interpose: berdiri di antara pemilik & ancaman · Damage diterima −20% (−70% saat Shield Wall) · Murka bila pemilik tewas",
  moves:{
   cleave:{name:"Bone Cleave",kind:"melee",range:23,arc:2.4,hits:1,windup:.5,active:.24,recover:.5,cd:2,dmg:1.2,knock:70,desc:"Tebasan lebar bertenaga"},
   bash:{name:"Shield Bash",kind:"charge",min:28,range:85,speed:150,windup:.5,recover:.8,cd:8,dmg:1,knock:120,sa:true,desc:"Menyeruduk lurus ke ancaman, knockback kuat"},
   wall:{name:"Shield Wall",kind:"ward",range:60,windup:.4,active:.15,recover:.4,cd:14,dur:4,desc:"Cincin biru — dirinya & pemilik −50% damage tambahan 4 dtk (pemilik harus dekat)"}}},
 caster:{id:"caster",name:"Bone Mage",role:"Penyihir tulang — sihir jarak jauh & pemberi kekuatan gelap",sheet:"skeleton2",ds:.8,col:"#64e0b8",
  hp:42,speed:32,def:0,atk:12,r:5,scale:1,poise:4,style:"caster",leash:100,hold:46,keepMin:55,keepMax:120,
  passive:"Soul Link: menembak target yang sama saat Shaman memakai Hex · Menjaga jarak 55–120 px · Murka bila pemilik tewas",
  moves:{
   bolt:{name:"Bone Bolt",kind:"shot",proj:"bone",range:150,speed:210,windup:.5,active:.08,recover:.4,cd:2.4,dmg:1,knock:14,lock:.5,desc:"Tulang berputar ditembakkan ke lawan"},
   spikes:{name:"Bone Spikes",kind:"slam",reach:48,radius:26,windup:1,active:.14,recover:.6,cd:8,dmg:1.5,knock:60,desc:"Duri tulang muncul di tanah (lingkaran merah) — damage area"},
   pact:{name:"Dark Pact",kind:"buff",range:90,windup:.7,active:.1,recover:.45,cd:15,dur:5,atk:.22,aspd:.15,self:true,desc:"Cincin gelap — rekan sekitar +22% damage, +15% kecepatan serang 5 dtk"}}},
 fiend:{id:"fiend",name:"Infernal Fiend",role:"Iblis perang — bruiser pendamping Captain",sheet:"demon",ds:.5,col:"#ff6a3a",
  hp:190,speed:30,def:4,dr:.15,atk:17,r:9,scale:1.8,poise:40,style:"fiend",leash:95,hold:40,
  passive:"Dominasi: menghantam target yang ditandai Captain · Damage diterima −15%, tidak goyah saat menyerang berat · Murka bila pemilik tewas",
  moves:{
   claw:{name:"Hellclaw",kind:"melee",range:32,arc:2.6,hits:2,hitGap:.2,windup:.5,active:.4,recover:.5,cd:2.2,dmg:1,knock:50,desc:"Dua cakaran api beruntun"},
   inferno:{name:"Inferno Slam",kind:"slam",reach:34,radius:42,windup:1,active:.15,recover:.8,cd:6.5,dmg:1.8,knock:150,sa:true,desc:"Menghantam tanah (lingkaran merah), knockback kuat & getaran layar"},
   roar:{name:"Infernal Roar",kind:"buff",range:120,windup:.8,active:.1,recover:.5,cd:18,dur:5,atk:.25,spd:.1,aspd:.2,self:true,desc:"Raungan — pasukan sekitar +25% damage, +10% gerak, +20% kecepatan serang 5 dtk"}}}};
const MORDER=["hound","warden","caster","fiend"];
const CARRY={raider:"hound",archer:"warden",shaman:"caster",captain:"fiend"};              /* Brute tidak membawa monster */
const SYNC={raider:{lunge:["pounce"]},archer:{volley:["wall"],hop:["wall"]},shaman:{hex:["bolt"]},captain:{mark:["inferno"]}};
const ORD={attack:["ATTACK!","#ff9a5a"],guard:["GUARD!","#8fc4ff"],recall:["RECALL!","#ffe08a"]};

/* ================= SPAWN ================= */
function spawnMon(w,id,x,y,owner,o){
 o=o||{};const T=MONS[id];if(!T)throw new Error("monster tidak dikenal: "+id);
 const b=w.bounds;
 const u={id:"m"+(w.nextId++),type:id,T,faction:"bandit",mon:true,owner:owner||null,x:cl(x,b.x0,b.x1),y:cl(y,b.y0,b.y1),r:T.r,hp:T.hp,maxHp:T.hp,face:owner?owner.face:1,dir:0,state:"idle",act:null,cd:{},bf:{},flash:0,kx:0,ky:0,hurtT:0,dead:false,deadT:0,
  spawnT:o.instant?0:.5,t:Math.floor(w.rand()*100)/10,think:0,strafe:w.rand()<.5?1:-1,vulnT:0,enrage:false,lastStand:false,sa:false,poise:T.poise||0,hover:0,breath:0,bow:0,guardT:0,order:"follow",shout:-9};
 for(const k in T.moves)u.cd[k]=(T.moves[k].cd||1)*(.25+w.rand()*.35);
 w.units.push(u);if(owner)(owner.pets||(owner.pets=[])).push(u);return u}
function spawnPack(w,type,x,y,o){
 o=o||{};const u=B.spawn(w,type,x,y,o);
 const id=o.companion===false?null:(typeof o.companion==="string"?o.companion:CARRY[type]);
 if(id){const n=Math.max(1,o.count||1);for(let i=0;i<n;i++)spawnMon(w,id,x-u.face*(12+i*9),y+4+i*7,u,o)}
 return u}

/* ================= AI ================= */
const cs=w=>w.stats.comp||(w.stats.comp={sync:0,guard:0,leech:0,vengeance:0,grief:0,orders:0});
const rd=(m,k)=>m.cd[k]<=0;
const st=(w,m,k,t)=>I.startMove(w,m,k,t);
function nearestT(w,u,max){let b=null,bd=max;for(const t of I.liveTargets(w)){const d=dist(u,t);if(d<bd){bd=d;b=t}}return b}
function focusOf(w,m,o){
 const ts=I.liveTargets(w);if(!ts.length)return null;
 if(w.mark&&!w.mark.dead&&w.mark.markT>0&&dist(m,w.mark)<260)return w.mark;
 if(o&&o.act&&o.act.tgt&&!o.act.tgt.dead&&ts.includes(o.act.tgt))return o.act.tgt;
 const ref=o||m;let b=null,bd=1e9;for(const t of ts){const d=dist(ref,t);if(d<bd){bd=d;b=t}}
 return b&&(bd<(o?190:260)||(m.siege&&!o))?b:null}
const actingAllies=(w,m)=>I.liveUnits(w).some(x=>x!==m&&x.state==="act");
function follow(m,o,go){if(!o){m.moving=false;return}const d=dist(m,o);if(d>m.T.hold)go(ang(m,o),d>m.T.leash?1.2:.7)}
const STYLE={
 hunt(w,m,o,f,go){const mv=m.T.moves;if(!f)return follow(m,o,go);
  const d=dist(m,f),a=ang(m,f);
  if(d>=mv.pounce.min&&d<=mv.pounce.range&&rd(m,"pounce")&&!(o&&!m.enrage&&o.cd.lunge<=2.5))return st(w,m,"pounce",f);   /* menunggu Lunge pemilik agar menerkam bersamaan */
  if(d<=mv.bite.range+f.r-1&&rd(m,"bite"))return st(w,m,"bite",f);
  if(rd(m,"howl")&&d<130&&actingAllies(w,m))return st(w,m,"howl",f);
  const orbit=d<60?m.strafe*Math.min(.9,(60-d)/45+.3):0;go(a+orbit,d<18?.4:1)},
 warden(w,m,o,f,go){const mv=m.T.moves;if(!f)return follow(m,o,go);
  const d=dist(m,f),a=ang(m,f);
  if(d>=mv.bash.min&&d<=mv.bash.range&&rd(m,"bash"))return st(w,m,"bash",f);
  if(d<=mv.cleave.range+f.r-2&&rd(m,"cleave"))return st(w,m,"cleave",f);
  go(a,d<30?.5:.9)},
 caster(w,m,o,f,go){const T=m.T,mv=T.moves;if(!f)return follow(m,o,go);
  const d=dist(m,f),a=ang(m,f);
  if(rd(m,"pact")&&d<200&&actingAllies(w,m))return st(w,m,"pact",f);
  if(d>=28&&d<=72&&rd(m,"spikes"))return st(w,m,"spikes",f);
  if(d>=40&&d<=mv.bolt.range&&rd(m,"bolt"))return st(w,m,"bolt",f);
  if(d<T.keepMin)go(a+Math.PI+m.strafe*.3,1.05);else if(d>T.keepMax)go(a,.8);else go(a+m.strafe*Math.PI/2,.4)},
 fiend(w,m,o,f,go){const mv=m.T.moves;if(!f)return follow(m,o,go);
  const d=dist(m,f),a=ang(m,f);
  if(rd(m,"roar")&&d<160&&(actingAllies(w,m)||m.hp<m.maxHp*.6))return st(w,m,"roar",f);
  if(d<=mv.inferno.reach+mv.inferno.radius*.7&&rd(m,"inferno"))return st(w,m,"inferno",f);
  if(d<=mv.claw.range+f.r-2&&rd(m,"claw"))return st(w,m,"claw",f);
  go(a,d<36?.5:1)}};
function ai(w,m,dt){
 const T=m.T,o=m.owner&&!m.owner.dead?m.owner:null,free=m.enrage||!o;
 const sp=I.speedOf(m),go=(a,k)=>I.moveToward(w,m,a,sp*(k==null?1:k),dt);
 const f=focusOf(w,m,o),threat=o&&T.guard?nearestT(w,o,80):null;
 let order=f?"attack":"follow";
 if(!free&&dist(m,o)>T.leash*(f?1.25:1))order="recall";
 else if(!free&&threat&&(o.hp/o.maxHp<.7||dist(threat,o)<60))order="guard";
 if(order!==m.order){m.order=order;if(order!=="follow"&&w.t-m.shout>2.5){m.shout=w.t;cs(w).orders++;I.fxText(w,m.x,m.y-T.scale*16-10,ORD[order][0],ORD[order][1])}}
 m.dir=f?ang(m,f):m.dir;
 if(order==="recall"){go(ang(m,o),1.2);return}
 if(order==="guard"){                                           /* menghadang: berdiri di antara pemilik & ancaman */
  const a0=ang(o,threat),px=o.x+Math.cos(a0)*22,py=o.y+Math.sin(a0)*22,dd=Math.hypot(px-m.x,py-m.y),d=dist(m,threat),mv=T.moves;
  m.dir=ang(m,threat);if(Math.abs(Math.cos(m.dir))>.15)m.face=Math.cos(m.dir)>0?1:-1;
  if(rd(m,"wall")&&dist(threat,o)<70&&(o.hp/o.maxHp<.6||d<60)){cs(w).guard++;return st(w,m,"wall",threat)}
  if(d<=mv.cleave.range+threat.r-2&&rd(m,"cleave"))return st(w,m,"cleave",threat);
  if(d>=mv.bash.min&&d<=mv.bash.range&&rd(m,"bash"))return st(w,m,"bash",threat);
  if(dd>5)go(Math.atan2(py-m.y,px-m.x),dd>30?1:.5);return}
 if(Math.abs(Math.cos(m.dir))>.15)m.face=Math.cos(m.dir)>0?1:-1;
 STYLE[T.style](w,m,o,f,go)}

/* sinkron skill pemilik → monster */
function syncCall(w,o,a,list){
 for(const k of list)for(const p of o.pets){
  const mv=p.T.moves[k];
  if(p.dead||p.spawnT>0||p.state!=="idle"||p.act||!(p.cd[k]<=(mv.kind==="dash"?2.5:0)))continue;let tgt=a.tgt&&!a.tgt.dead?a.tgt:(w.mark&&!w.mark.dead?w.mark:null);
  if(mv.kind==="ward"){const th=nearestT(w,o,110);if(!th)continue;tgt=th}
  else{if(!tgt)continue;const d=dist(p,tgt),reach=mv.kind==="slam"?mv.reach+mv.radius*.8+4:(mv.range||80);if(d>reach)continue}
  st(w,p,k,tgt);cs(w).sync++;I.fxText(w,p.x,p.y-p.T.scale*16-10,"PACK!","#ffe08a")}}
function wardEffect(w,m,mv){
 m.guardT=mv.dur;const o=m.owner;
 if(o&&!o.dead&&dist(m,o)<=mv.range+25){o.guardT=mv.dur;I.fxRing(w,o.x,o.y,14,"#8fc4ff",.6)}
 I.fxRing(w,m.x,m.y,mv.range,"#8fc4ff",.6);I.fxText(w,m.x,m.y-m.T.scale*16-6,"SHIELD WALL","#8fc4ff");w.taunt={u:m,until:w.t+mv.dur}}

/* ================= HOOK: step / hit ================= */
H.step=(w,dt)=>{
 const L=w.units;
 for(const u of L)if(u.guardT>0)u.guardT=Math.max(0,u.guardT-dt);
 for(const o of L){
  if(!o.pets||!o.pets.length)continue;
  const a=o.act;
  if(!o.dead&&a&&!a.sync){a.sync=true;const l=(SYNC[o.type]||{})[a.key];if(l)syncCall(w,o,a,l)}
  if(o.dead&&!o.vgDone){o.vgDone=true;
   for(const p of o.pets)if(!p.dead){p.enrage=true;p.bf.Vengeance={t:9,atk:.25,spd:.2,aspd:.2};p.order="rage";cs(w).vengeance++;I.fxText(w,p.x,p.y-p.T.scale*16-10,"VENGEANCE!","#ff5a3a");I.fxRing(w,p.x,p.y,22,"#ff5a3a",.6);if(w.onEvent)w.onEvent("vengeance",p,o)}}
  if(!o.dead)for(const p of o.pets)if(p.dead&&!p.grDone){p.grDone=true;o.bf.Grief={t:6,atk:.2,spd:.12,aspd:.1};cs(w).grief++;I.fxText(w,o.x,o.y-o.T.scale*16-10,"GRIEF!","#c9a0ff");I.fxRing(w,o.x,o.y,18,"#c9a0ff",.6);if(w.onEvent)w.onEvent("grief",o,p)}}
 for(const m of L){
  if(!m.mon||m.boss||m.dead||m.spawnT>0)continue;
  const a=m.act;
  if(a&&a.mv.kind==="ward"&&a.ph==="active"&&!a.did){a.did=true;wardEffect(w,m,a.mv)}
  if(m.state==="idle"&&!m.act)ai(w,m,dt)}};
H.hit=(w,u,t,n)=>{
 if(!u.mon||!u.T.leech||u.dead)return;
 const g=Math.max(1,R(n*u.T.leech)),own=u.owner&&!u.owner.dead&&dist(u,u.owner)<150?u.owner:null;
 u.hp=Math.min(u.maxHp,u.hp+(own?Math.ceil(g/2):g));if(own)own.hp=Math.min(own.maxHp,own.hp+Math.floor(g/2));
 cs(w).leech++;I.fxText(w,u.x,u.y-14,"+"+g,"#ff7aa0");I.fxBurst(w,u.x,u.y-6,"#ff7aa0",3)};

/* ================= PENGGAMBARAN ================= */
H.drawProj=(c,p)=>{
 if(p.kind!=="bone")return false;
 const x=R(p.x),y=R(p.fy-6);c.save();c.translate(x,y);c.rotate(p.age*14);
 c.fillStyle="rgba(120,255,200,.3)";c.fillRect(-6,-4,12,8);c.fillStyle="#e8e0c8";c.fillRect(-4,-1,8,2);c.fillRect(-5,-2,2,4);c.fillRect(3,-2,2,4);c.restore();return true};
H.drawUnit=(c,w,m)=>{
 const T=m.T,S=SHEETS[T.sheet],sh=sheet(T.sheet),x=R(m.x),y=R(m.y),ds=T.ds,px=S.px;
 /* tali kendali ke pemilik */
 if(!m.dead&&m.owner&&!m.owner.dead&&!m.enrage){const d=dist(m,m.owner);if(d>34){c.save();c.strokeStyle="rgba(236,217,174,.35)";c.lineWidth=1;c.setLineDash([2,3]);c.beginPath();c.moveTo(x,y-5);c.lineTo(R(m.owner.x),R(m.owner.y)-5);c.stroke();c.restore()}}
 if(!m.dead||m.deadT<1.2){c.fillStyle="rgba(0,0,0,.35)";c.beginPath();c.ellipse(x,y+1,7*T.scale,2.6*T.scale,0,0,TAU);c.fill()}
 let key="idle",fi=0;const a=m.act;
 if(m.dead)key="death";
 else if(m.state==="hurt")key="hurt";
 else if(m.state==="act"&&a)key="attack";
 else if(m.moving)key="move";
 const e=sh.st[key],n=e.n;
 if(key==="death")fi=Math.min(n-1,Math.floor(m.deadT/1.2*n));
 else if(key==="hurt")fi=Math.min(n-1,Math.floor((1-cl(m.hurtT/.26,0,1))*n));
 else if(key==="attack"){const mv=a.mv,p=a.ph==="windup"?.5*cl(a.t/mv.windup,0,1):a.ph==="active"?.5+.25*cl(a.t/Math.max(.08,mv.active||.1),0,1):.75+.25*cl(a.t/mv.recover,0,1);fi=Math.min(n-1,Math.floor(p*n))}
 else fi=Math.floor(m.t*(key==="move"?10:6))%n;
 let sy=1,sx=1;if(key==="attack"&&a.ph==="windup"){sy=1-.08*cl(a.t/a.mv.windup,0,1);sx=1+.05*cl(a.t/a.mv.windup,0,1)}
 c.save();
 if(m.spawnT>0)c.globalAlpha=1-cl(m.spawnT/.5,0,1)*.8;
 c.translate(x,y+(m.hover||0)*-1);c.scale(m.face*ds*sx,ds*sy);
 if(e.img){c.drawImage(e.img,fi*px,0,px,px,-px/2,-px*S.oy,px,px);
  if(m.flash>0&&e.flash){c.globalAlpha=.6;c.drawImage(e.flash,fi*px,0,px,px,-px/2,-px*S.oy,px,px)}}
 else{c.fillStyle=T.col;c.fillRect(-5,-14,10,14)}
 c.restore();
 if(m.dead)return;
 if(a&&a.mv.kind==="ward"&&a.ph==="windup"){c.save();c.strokeStyle="rgba(143,196,255,.8)";c.lineWidth=1;c.beginPath();c.arc(x,y-4,a.mv.range*cl(a.t/a.mv.windup,0,1),0,TAU);c.stroke();c.restore()}
 const top=y-Math.max(T.scale*16,px*ds*S.oy*.8)-2;
 if(m.guardT>0){c.fillStyle="#8fc4ff";c.fillRect(x-4,top-8,8,2)}
 if(m.enrage){c.fillStyle="rgba(255,70,40,.85)";c.fillRect(x-1,top-8,3,3)}
 else if(m.bf&&Object.keys(m.bf).length){c.fillStyle="#ffb347";c.fillRect(x-1,top-9,3,2);c.fillRect(x,top-11,1,2)}
 if(m.vulnT>0){c.fillStyle="#ffe08a";c.fillRect(x-4,top-8,2,2);c.fillRect(x+2,top-8,2,2)}
 const bw=T.scale>1.5?20:14,bx=x-bw/2,by=top-4;
 c.fillStyle="#25131a";c.fillRect(bx-1,by-1,bw+2,4);c.fillStyle="#5a1a1a";c.fillRect(bx,by,bw,2);c.fillStyle=T.col;c.fillRect(bx,by,Math.max(0,R(bw*m.hp/m.maxHp)),2)};

/* ================= LAB ================= */
H.labButtons=(btn,w,S,info)=>{
 const show=id=>{const T=MONS[id],L=[T.name+" — "+T.role,"HP "+T.hp+" · Gerak "+T.speed+" · ATK "+T.atk+(T.def?" · DEF "+T.def:"")+(T.dr?" · −"+R(T.dr*100)+"% damage":""),"Pasif: "+T.passive];
  for(const k in T.moves){const m=T.moves[k];L.push("• "+m.name+" ["+m.kind+", cd "+m.cd+"s]: "+m.desc)}info.textContent=L.join("\n")};
 for(const bt of Object.keys(CARRY)){const id=CARRY[bt];btn("+ "+B.TYPES[bt].name+" & "+MONS[id].name,()=>{spawnPack(w,bt,230+w.rand()*60,40+w.rand()*120);show(id)},MONS[id].col)}
 btn("Pasukan + Monster",()=>{B.ORDER.forEach((bt,i)=>spawnPack(w,bt,230+w.rand()*70,30+i*32));show("fiend")},"#e0b050")};

/* ================= VALIDASI & UJI MANDIRI (headless) ================= */
function pngW(src){try{const b=atob(src.split(",",2)[1].slice(0,48));return(b.charCodeAt(16)<<24|b.charCodeAt(17)<<16|b.charCodeAt(18)<<8|b.charCodeAt(19))>>>0}catch(e){return 0}}
function runScenario(opts){
 const w=B.createWorld({seed:opts.seed||21}),hero=B.addTarget(w,120,100,{hp:9e5,maxHp:9e5,def:2});
 const o=spawnPack(w,opts.type,250,100,{instant:true});
 if(opts.helper)B.spawn(w,opts.helper,262,70,{instant:true});
 const dt=1/60,T=(opts.seconds||50)*60;
 for(let i=0;i<T;i++){
  const tt=i/60,ph=(tt%10)/10;
  hero.x=cl(o.x+(ph<.5?-150+ph*180:-60+(ph-.5)*40),12,308);hero.y=o.y+Math.sin(tt*1.3)*14;hero.hp=hero.maxHp;
  for(const u of w.units){if(u.dead)continue;if(u.hp<u.maxHp*.5&&!u.lastStand&&!u.enrage&&u!==o)u.hp=u.maxHp}
  if(!o.dead&&(i%240===120))o.hp=Math.max(1,R(o.maxHp*.45));
  B.step(w,dt);
  for(const u of w.units)if(!isFinite(u.x)||!isFinite(u.y)||!isFinite(u.hp))return{w,o,bad:u.type}}
 return{w,o}}
function validate(){
 const issues=[],info={monsters:MORDER.length,carry:CARRY};
 for(const id of MORDER){
  const T=MONS[id],S=SHEETS[T.sheet];
  if(Object.keys(T.moves).length<3)issues.push(id+": skill < 3");
  for(const k in T.moves){const m=T.moves[k];if(!(m.windup>0)||!(m.recover>0)||!m.desc)issues.push(id+"."+k+": timing/desc tidak lengkap")}
  if(!STYLE[T.style])issues.push(id+": style AI tidak ada");
  for(const stt in S.f){const[name,n]=S.f[stt],src=INL["enemies/"+name+".png"];
   if(!src){issues.push(id+": aset hilang "+name);continue}
   const wd=pngW(src);if(wd&&wd!==n*S.px)issues.push(id+": "+name+" lebar "+wd+" ≠ "+n+"×"+S.px)}}
 for(const bt in CARRY)if(!B.TYPES[bt]||!MONS[CARRY[bt]])issues.push("carry tidak valid: "+bt);
 if(CARRY.brute)issues.push("brute tidak boleh membawa monster");
 /* tiap pasangan diuji sendiri: semua skill monster harus terpakai, tanpa NaN */
 const used={},sum={sync:0,guard:0,leech:0,orders:0};
 const helpers={raider:null,archer:"raider",shaman:"brute",captain:"raider"};
 for(const bt of Object.keys(CARRY)){
  const r=runScenario({type:bt,helper:helpers[bt],seconds:50});
  if(r.bad){issues.push("NaN pada "+r.bad);continue}
  for(const k in r.w.stats.moves)if(k.startsWith(CARRY[bt]+"."))used[k]=r.w.stats.moves[k];
  const c=r.w.stats.comp||{};for(const k in sum)sum[k]+=c[k]||0}
 for(const id of MORDER)for(const k in MONS[id].moves)if(!used[id+"."+k])issues.push("skill monster tidak terpakai dalam uji: "+id+"."+k);
 if(!sum.sync)issues.push("sinkron skill tidak pernah terjadi");if(!sum.leech)issues.push("lifesteal Hound tidak pernah terjadi");if(!sum.orders)issues.push("perintah (ATTACK/GUARD/RECALL) tidak pernah tampil");
 /* khusus: Vengeance & Grief, buff Shaman/Captain mengenai monster, brute tanpa monster, bangkai dibersihkan */
 {const w=B.createWorld({seed:5});B.addTarget(w,100,100,{hp:9999,maxHp:9999});
  const r=spawnPack(w,"raider",200,100,{instant:true}),h=r.pets[0],sh=spawnPack(w,"shaman",215,90,{instant:true}),bru=spawnPack(w,"brute",230,100,{instant:true});
  if(bru.pets&&bru.pets.length)issues.push("brute membawa monster");
  h.hp=Math.round(h.maxHp*.3);let healed=false;
  B.damageUnit(w,r,999,w.targets[0]);
  for(let i=0;i<30;i++)B.step(w,1/60);
  if(!h.enrage||!(h.bf.Vengeance&&h.bf.Vengeance.t>0))issues.push("Vengeance tidak aktif saat pemilik tewas");
  const w2=B.createWorld({seed:6});B.addTarget(w2,100,100,{hp:9999,maxHp:9999});
  const ca=spawnPack(w2,"captain",200,100,{instant:true}),fi=ca.pets[0];B.damageUnit(w2,fi,9999,w2.targets[0]);for(let i=0;i<10;i++)B.step(w2,1/60);
  if(!(ca.bf.Grief&&ca.bf.Grief.t>0))issues.push("Grief tidak aktif saat monster tewas");
  for(let i=0;i<150;i++)B.step(w2,1/60);if(w2.units.some(u=>u.id===fi.id))issues.push("bangkai monster tidak dibersihkan");
  /* Mend Shaman menyembuhkan monster, Rally/Bloodlust ikut ke monster */
  const w3=B.createWorld({seed:8});B.addTarget(w3,60,100,{hp:9e5,maxHp:9e5});
  const s3=spawnPack(w3,"shaman",200,100,{instant:true}),m3=s3.pets[0],c3=spawnPack(w3,"captain",212,96,{instant:true}),f3=c3.pets[0];
  m3.hp=Math.round(m3.maxHp*.4);const hp0=m3.hp;let buffed=false;
  for(let i=0;i<60*20;i++){w3.targets[0].hp=w3.targets[0].maxHp;B.step(w3,1/60);if(f3.bf["Rally Cry"]||m3.bf["Rally Cry"])buffed=true}
  if(m3.hp<=hp0&&!m3.dead)issues.push("Mend Shaman tidak menyembuhkan monster");if(!buffed)issues.push("Rally Cry tidak mengenai monster");
  info.special={vengeance:h.enrage,grief:!!ca.bf.Grief,mendHeal:m3.hp-hp0,rallyOnPets:buffed}}
 info.moveUse=used;info.comp=sum;info.version="14B";
 return{ok:!issues.length,issues,info}}
function selfTest(o){return runScenario(Object.assign({type:"captain",helper:"raider",seconds:30},o||{}))}

B.spawnPack=spawnPack;B.version="14B";
B.companions={MONS,MORDER,CARRY,SYNC,SHEETS,spawnMon,spawnPack,validate,selfTest,sheet};
})();
});
