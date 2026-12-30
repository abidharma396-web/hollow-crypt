/* ===== engine.js — Core game: aset, bundle engine, mode, plus sisa sistem (Town: NPC, dialog, layanan, cuaca/kehidupan, chores, dll) =====
   Dipecah dari HollowCrypt_TownHub_Phase53_DeepForest.html. Nomor blok = urutan eksekusi asli. */
/* ---- Loader modul: tiap blok didaftarkan lalu dijalankan menurut URUTAN ASLI (nomor blok) lewat HC.run() di index.html ---- */
window.HC=window.HC||(function(){var list=[];return{
  add:function(n,name,fn){list.push({n:n,name:name,fn:fn})},
  run:function(){list.sort(function(a,b){return a.n-b.n});
    for(var i=0;i<list.length;i++){try{list[i].fn()}catch(e){console.error("[HC] blok #"+list[i].n+" ("+list[i].name+") gagal:",e)}}
    list.length=0}}})();

/* >>> blok #0 [blok-0] */
HC.add(0,"blok-0",function(){
globalThis.__ASSET_INLINE__=(location.protocol==="file:"&&window.__SPRITE_DATA)?window.__SPRITE_DATA:{"enemies/boss-demonA_idle.png":"assets/sprites/enemies/boss-demonA_idle.png","enemies/boss-demonA_move.png":"assets/sprites/enemies/boss-demonA_move.png","enemies/boss-demonA_attack.png":"assets/sprites/enemies/boss-demonA_attack.png","enemies/boss-demonA_hurt.png":"assets/sprites/enemies/boss-demonA_hurt.png","enemies/boss-demonA_death.png":"assets/sprites/enemies/boss-demonA_death.png","enemies/boss-bloodA_idle.png":"assets/sprites/enemies/boss-bloodA_idle.png","enemies/boss-bloodA_move.png":"assets/sprites/enemies/boss-bloodA_move.png","enemies/boss-bloodA_attack.png":"assets/sprites/enemies/boss-bloodA_attack.png","enemies/boss-bloodA_hurt.png":"assets/sprites/enemies/boss-bloodA_hurt.png","enemies/boss-bloodA_death.png":"assets/sprites/enemies/boss-bloodA_death.png","characters/Dungeon_Character.png":"assets/sprites/characters/Dungeon_Character.png","enemies/enemies-skeleton1_attack.png":"assets/sprites/enemies/enemies-skeleton1_attack.png","enemies/enemies-skeleton1_death.png":"assets/sprites/enemies/enemies-skeleton1_death.png","enemies/enemies-skeleton1_idle.png":"assets/sprites/enemies/enemies-skeleton1_idle.png","enemies/enemies-skeleton1_movement.png":"assets/sprites/enemies/enemies-skeleton1_movement.png","enemies/enemies-skeleton1_take_damage.png":"assets/sprites/enemies/enemies-skeleton1_take_damage.png","enemies/enemies-skeleton2_attack.png":"assets/sprites/enemies/enemies-skeleton2_attack.png","enemies/enemies-skeleton2_death.png":"assets/sprites/enemies/enemies-skeleton2_death.png","enemies/enemies-skeleton2_death2.png":"assets/sprites/enemies/enemies-skeleton2_death2.png","enemies/enemies-skeleton2_idle.png":"assets/sprites/enemies/enemies-skeleton2_idle.png","enemies/enemies-skeleton2_movemen.png":"assets/sprites/enemies/enemies-skeleton2_movemen.png","enemies/enemies-skeleton2_take_damage.png":"assets/sprites/enemies/enemies-skeleton2_take_damage.png","enemies/enemies-vampire_attack.png":"assets/sprites/enemies/enemies-vampire_attack.png","enemies/enemies-vampire_death.png":"assets/sprites/enemies/enemies-vampire_death.png","enemies/enemies-vampire_idle.png":"assets/sprites/enemies/enemies-vampire_idle.png","enemies/enemies-vampire_movement.png":"assets/sprites/enemies/enemies-vampire_movement.png","enemies/enemies-vampire_take_damage.png":"assets/sprites/enemies/enemies-vampire_take_damage.png","fx/torch_1.png":"assets/sprites/fx/torch_1.png","fx/torch_2.png":"assets/sprites/fx/torch_2.png","fx/torch_3.png":"assets/sprites/fx/torch_3.png","fx/torch_4.png":"assets/sprites/fx/torch_4.png","items/chest_closed.png":"assets/sprites/items/chest_closed.png","items/chest_open_1.png":"assets/sprites/items/chest_open_1.png","items/chest_open_2.png":"assets/sprites/items/chest_open_2.png","items/chest_open_3.png":"assets/sprites/items/chest_open_3.png","items/chest_open_4.png":"assets/sprites/items/chest_open_4.png","items/coin_1.png":"assets/sprites/items/coin_1.png","items/coin_2.png":"assets/sprites/items/coin_2.png","items/coin_3.png":"assets/sprites/items/coin_3.png","items/coin_4.png":"assets/sprites/items/coin_4.png","items/potion_en_1.png":"assets/sprites/items/potion_en_1.png","items/potion_en_2.png":"assets/sprites/items/potion_en_2.png","items/potion_en_3.png":"assets/sprites/items/potion_en_3.png","items/potion_en_4.png":"assets/sprites/items/potion_en_4.png","items/potion_hp_1.png":"assets/sprites/items/potion_hp_1.png","items/potion_hp_2.png":"assets/sprites/items/potion_hp_2.png","items/potion_hp_3.png":"assets/sprites/items/potion_hp_3.png","items/potion_hp_4.png":"assets/sprites/items/potion_hp_4.png","projectiles/arrow.png":"assets/sprites/projectiles/arrow.png","props/candlestick_1_1.png":"assets/sprites/props/candlestick_1_1.png","props/candlestick_1_2.png":"assets/sprites/props/candlestick_1_2.png","props/candlestick_1_3.png":"assets/sprites/props/candlestick_1_3.png","props/candlestick_1_4.png":"assets/sprites/props/candlestick_1_4.png","props/candlestick_2_1.png":"assets/sprites/props/candlestick_2_1.png","props/candlestick_2_2.png":"assets/sprites/props/candlestick_2_2.png","props/candlestick_2_3.png":"assets/sprites/props/candlestick_2_3.png","props/candlestick_2_4.png":"assets/sprites/props/candlestick_2_4.png","props/flag_1.png":"assets/sprites/props/flag_1.png","props/flag_2.png":"assets/sprites/props/flag_2.png","props/flag_3.png":"assets/sprites/props/flag_3.png","props/flag_4.png":"assets/sprites/props/flag_4.png","props/flasks_1_1.png":"assets/sprites/props/flasks_1_1.png","props/flasks_1_2.png":"assets/sprites/props/flasks_1_2.png","props/flasks_1_3.png":"assets/sprites/props/flasks_1_3.png","props/flasks_1_4.png":"assets/sprites/props/flasks_1_4.png","props/flasks_2_1.png":"assets/sprites/props/flasks_2_1.png","props/flasks_2_2.png":"assets/sprites/props/flasks_2_2.png","props/flasks_2_3.png":"assets/sprites/props/flasks_2_3.png","props/flasks_2_4.png":"assets/sprites/props/flasks_2_4.png","props/keys_1_1.png":"assets/sprites/props/keys_1_1.png","props/keys_1_2.png":"assets/sprites/props/keys_1_2.png","props/keys_1_3.png":"assets/sprites/props/keys_1_3.png","props/keys_1_4.png":"assets/sprites/props/keys_1_4.png","props/peaks_1.png":"assets/sprites/props/peaks_1.png","props/peaks_2.png":"assets/sprites/props/peaks_2.png","props/peaks_3.png":"assets/sprites/props/peaks_3.png","props/peaks_4.png":"assets/sprites/props/peaks_4.png","props/side_torch_1.png":"assets/sprites/props/side_torch_1.png","props/side_torch_2.png":"assets/sprites/props/side_torch_2.png","props/side_torch_3.png":"assets/sprites/props/side_torch_3.png","props/side_torch_4.png":"assets/sprites/props/side_torch_4.png","tiles/Dungeon_Tileset.png":"assets/tiles/Dungeon_Tileset.png"};
});

/* >>> blok #17 [blok-17] */
HC.add(17,"blok-17",function(){
/* ===== PILIH BOSS DI RANDOM MODE (modul mandiri) =====
   Di layar Pilih Mode > Random Mode: pilih boss mana saja yang akan dilawan (preview + nama).
   Tidak ada yang dipilih = perilaku asli (5 boss acak). Ada pilihan = hanya boss itu yang diacak urutannya, tanpa kembar;
   jumlah ronde otomatis = jumlah boss dipilih (maks 5). Memilih 1 boss = melawan boss itu saja.
   Tidak mengubah HP/damage/mekanik boss. Hook: __initBossSelect(game,assets) dari bootstrap; __mode.pick dipakai __mode.roll. */
(()=>{
const $=id=>document.getElementById(id);
const BOSSES=[
 {id:"placeholderBoss",name:"Blood Phantom",img:"vampire_idle",fw:32,tint:"rgba(220,30,60,0.38)",col:"#e0405a"},
 {id:"bossLv2",name:"Greed Emperor",img:"demonA_idle",fw:100,tint:null,col:"#c9a227"},
 {id:"bossLv3",name:"Blood Fiend",img:"bloodA_idle",fw:100,tint:null,col:"#ff3b5c"},
 {id:"bossLv4",name:"The Mirror Skull",img:"demonA_idle",fw:100,tint:"rgba(80,60,255,0.38)",col:"#7a6bff"},
 {id:"bossLv5",name:"Void Reaper",img:"bloodA_idle",fw:100,tint:"rgba(10,0,30,0.85)",col:"#8a3cff"},
 {id:"bossLv6",name:"The Clown",img:"demonA_idle",fw:100,tint:"rgba(190,60,220,0.30)",col:"#c24ad0"},
 {id:"bossLv7",name:"Dio Brando",img:"vampire_idle",fw:32,tint:"rgba(255,210,40,0.35)",col:"#f2c823"},
 {id:"bossLv8",name:"Ra",img:"demonA_idle",fw:100,tint:"rgba(255,150,30,0.35)",col:"#ff9a2a"},
 {id:"bossLv9",name:"Set",img:"demonA_idle",fw:100,tint:"rgba(190,70,40,0.38)",col:"#d9743a"},
 {id:"bossLv10",name:"Apep",img:"demonA_idle",fw:100,tint:"rgba(120,40,200,0.38)",col:"#b94aff"}];
window.__initBossSelect=function(g,assets){try{
 const M=window.__mode,UI=window.__modeUI,box=$("mode-bosses"),clr=$("mode-bosses-clear"),scr=$("screen-mode");
 if(!M||!UI){setTimeout(()=>window.__initBossSelect(g,assets),50);return}   /* modul Mode dimuat setelah bootstrap: coba lagi */
 if(!box||!scr)return;
 let frame=0;
 const items=BOSSES.map(b=>{const el=document.createElement("button");el.type="button";el.className="btn mb-item";el.setAttribute("aria-pressed","false");el.style.setProperty("--bc",b.col);
  el.innerHTML='<canvas width="32" height="32"></canvas><span>'+b.name+'</span>';
  el.onclick=()=>{const i=M.pick.indexOf(b.id);i>=0?M.pick.splice(i,1):M.pick.push(b.id);if(M.pick.length)M.rounds=Math.min(5,M.pick.length);UI.sync()};
  box.appendChild(el);return{b,el,cv:el.querySelector("canvas")}});
 clr.onclick=()=>{M.pick.length=0;UI.sync()};
 function paint(){for(const it of items){const b=it.b,c=it.cv.getContext("2d"),img=assets&&assets.get(b.img),f=frame%6;
  c.imageSmoothingEnabled=false;c.clearRect(0,0,32,32);
  if(window.__dio&&window.__dio.preview(c,b.id,frame))continue;
  if(window.__ra&&window.__ra.preview(c,b.id,frame))continue;
  if(window.__setgod&&window.__setgod.preview(c,b.id,frame))continue;
  if(window.__apep&&window.__apep.preview(c,b.id,frame))continue;
  if(window.__bossVis&&window.__bossVis.preview(c,b.id,frame))continue;
  if(img){if(b.fw===100)c.drawImage(img,f*100+36,32,32,32,0,0,32,32);else c.drawImage(img,f*32,0,32,32,0,0,32,32);
   if(b.tint){c.globalCompositeOperation="source-atop";c.fillStyle=b.tint;c.fillRect(0,0,32,32);c.globalCompositeOperation="source-over"}}
  else{c.fillStyle=b.col;c.fillRect(10,8,12,18)}}}
 window.__bossPickSync=function(){
  const n=M.pick.length,cap=Math.min(5,n);
  if(n&&M.rounds>cap)M.rounds=cap;
  document.querySelectorAll("#mode-rounds .mr-chip").forEach(c=>{const v=+c.dataset.n;c.disabled=n>0&&v>cap;c.setAttribute("aria-checked",String(v===M.rounds))});
  items.forEach(it=>it.el.setAttribute("aria-pressed",String(M.pick.includes(it.b.id))));
  clr.disabled=n===0;
  const h=$("mr-hint"),nm=M.pick.map(id=>BOSSES.find(b=>b.id===id).name);
  if(h&&n)h.textContent=n===1?"Melawan "+nm[0]+" (1 ronde).":M.rounds+" ronde dari "+n+" boss pilihan ("+nm.join(", ")+"). Urutan diacak, tanpa kembar.";
  else if(h&&!n)h.textContent=h.textContent+" Atau pilih boss sendiri di bawah.";
  paint()};
 setInterval(()=>{if(!scr.classList.contains("hidden")&&!$("mode-rounds").classList.contains("hidden")){frame++;paint()}},140);
 window.__bossPickSync();
}catch(err){console.warn("[BossPick] gagal inisialisasi:",err)}};
})();
});

/* >>> blok #19 [blok-19] */
HC.add(19,"blok-19",function(){
(()=>{var m={BASE_URL:"./"};var mt=class{constructor(t){this.manifest=t,this.images=new Map,this.failed=[]}async loadAll(t=()=>{}){let e=Object.entries(this.manifest),s=0;return await Promise.all(e.map(([i,a])=>new Promise(o=>{let r=new Image,n=()=>{s++,t(s/e.length),o()};r.onload=()=>{this.images.set(i,r),n()},r.onerror=()=>{console.warn(`[AssetLoader] gagal memuat "${i}" (${a}); memakai placeholder.`),this.failed.push(i),n()},r.src=a}))),this}get(t){let i=this.images.get(t)||null;!i&&window.__newFoes&&(i=window.__newFoes.sheet(t,this.images));return i&&window.__theme&&window.__theme.skin?window.__theme.skin(t,i):i}};var Je=m?.BASE_URL??"./",c=h=>globalThis.__ASSET_INLINE__?.[h]??`${Je}assets/${h}`,be={demonA_idle:c("enemies/boss-demonA_idle.png"),demonA_move:c("enemies/boss-demonA_move.png"),demonA_attack:c("enemies/boss-demonA_attack.png"),demonA_hurt:c("enemies/boss-demonA_hurt.png"),demonA_death:c("enemies/boss-demonA_death.png"),bloodA_idle:c("enemies/boss-bloodA_idle.png"),bloodA_move:c("enemies/boss-bloodA_move.png"),bloodA_attack:c("enemies/boss-bloodA_attack.png"),bloodA_hurt:c("enemies/boss-bloodA_hurt.png"),bloodA_death:c("enemies/boss-bloodA_death.png"),tileset:c("tiles/Dungeon_Tileset.png"),characters:c("characters/Dungeon_Character.png"),skeleton1_idle:c("enemies/enemies-skeleton1_idle.png"),skeleton1_move:c("enemies/enemies-skeleton1_movement.png"),skeleton1_attack:c("enemies/enemies-skeleton1_attack.png"),skeleton1_hurt:c("enemies/enemies-skeleton1_take_damage.png"),skeleton1_death:c("enemies/enemies-skeleton1_death.png"),skeleton2_idle:c("enemies/enemies-skeleton2_idle.png"),skeleton2_move:c("enemies/enemies-skeleton2_movemen.png"),skeleton2_attack:c("enemies/enemies-skeleton2_attack.png"),skeleton2_hurt:c("enemies/enemies-skeleton2_take_damage.png"),skeleton2_death:c("enemies/enemies-skeleton2_death.png"),vampire_idle:c("enemies/enemies-vampire_idle.png"),vampire_move:c("enemies/enemies-vampire_movement.png"),vampire_attack:c("enemies/enemies-vampire_attack.png"),vampire_hurt:c("enemies/enemies-vampire_take_damage.png"),vampire_death:c("enemies/enemies-vampire_death.png"),torch_1:c("fx/torch_1.png"),torch_2:c("fx/torch_2.png"),torch_3:c("fx/torch_3.png"),torch_4:c("fx/torch_4.png"),coin_1:c("items/coin_1.png"),coin_2:c("items/coin_2.png"),coin_3:c("items/coin_3.png"),coin_4:c("items/coin_4.png"),potion_hp_1:c("items/potion_hp_1.png"),potion_hp_2:c("items/potion_hp_2.png"),potion_hp_3:c("items/potion_hp_3.png"),potion_hp_4:c("items/potion_hp_4.png"),potion_en_1:c("items/potion_en_1.png"),potion_en_2:c("items/potion_en_2.png"),potion_en_3:c("items/potion_en_3.png"),potion_en_4:c("items/potion_en_4.png"),chest_closed:c("items/chest_closed.png"),chest_open_1:c("items/chest_open_1.png"),chest_open_2:c("items/chest_open_2.png"),chest_open_3:c("items/chest_open_3.png"),chest_open_4:c("items/chest_open_4.png"),arrow:c("projectiles/arrow.png"),candlestick_1_1:c("props/candlestick_1_1.png"),candlestick_2_1:c("props/candlestick_2_1.png"),side_torch_1:c("props/side_torch_1.png"),flag_1:c("props/flag_1.png"),keys_1_1:c("props/keys_1_1.png"),flasks_1_1:c("props/flasks_1_1.png"),flasks_2_1:c("props/flasks_2_1.png"),candlestick_1_2:c("props/candlestick_1_2.png"),candlestick_2_2:c("props/candlestick_2_2.png"),side_torch_2:c("props/side_torch_2.png"),flag_2:c("props/flag_2.png"),keys_1_2:c("props/keys_1_2.png"),flasks_1_2:c("props/flasks_1_2.png"),flasks_2_2:c("props/flasks_2_2.png"),candlestick_1_3:c("props/candlestick_1_3.png"),candlestick_2_3:c("props/candlestick_2_3.png"),side_torch_3:c("props/side_torch_3.png"),flag_3:c("props/flag_3.png"),keys_1_3:c("props/keys_1_3.png"),flasks_1_3:c("props/flasks_1_3.png"),flasks_2_3:c("props/flasks_2_3.png"),candlestick_1_4:c("props/candlestick_1_4.png"),candlestick_2_4:c("props/candlestick_2_4.png"),side_torch_4:c("props/side_torch_4.png"),flag_4:c("props/flag_4.png"),keys_1_4:c("props/keys_1_4.png"),flasks_1_4:c("props/flasks_1_4.png"),flasks_2_4:c("props/flasks_2_4.png")},D={floor:[[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[4,2],[1,3],[2,3],[3,3],[4,3]],wallTop:[[1,0],[2,0],[3,0],[4,0]],wallBottom:[[1,4],[2,4],[3,4],[4,4]],wallLeft:[[0,1],[0,2],[0,3]],wallRight:[[5,1],[5,2],[5,3]],cornerTL:[0,0],cornerTR:[5,0],cornerBL:[0,4],cornerBR:[5,4],crate:[8,3]};var u=Object.freeze({LOADING:"loading",TITLE:"title",PLAYING:"playing",PAUSED:"paused",VICTORY:"victory",DEFEAT:"defeat"});var ft=class{constructor(){this.map=new Map}on(t,e){let s=this.map.get(t);return s||this.map.set(t,s=[]),s.push(e),()=>this.off(t,e)}off(t,e){let s=this.map.get(t);if(!s)return;let i=s.indexOf(e);i>=0&&s.splice(i,1)}emit(t,e){let s=this.map.get(t);if(s)for(let i=0;i<s.length;i++)try{s[i](e)}catch(a){console.error(`[EventBus] handler "${t}" error`,a)}}};var ve="hollow-crypt-settings",V=Object.freeze({master:.8,music:.55,sfx:.85,muted:!1,shake:!0,damageNumbers:!0,haptics:!0,lighting:!0,showFps:!1}),re=class{constructor(){this.values={...V},this.listeners=new Set;try{let t=JSON.parse(localStorage.getItem(ve)||"null");if(t&&typeof t=="object")for(let e of Object.keys(V))typeof t[e]==typeof V[e]&&(this.values[e]=t[e])}catch{}}get(t){return this.values[t]}set(t,e){if(!(!(t in V)||this.values[t]===e)){this.values[t]=e,this.save();for(let s of this.listeners)s(t,e)}}reset(){for(let t of Object.keys(V))this.set(t,V[t])}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}save(){try{localStorage.setItem(ve,JSON.stringify(this.values))}catch{}}},w=new re;var Qe=.5,we=new Map;function ke(h,t){let e=`${h}|${t}`,s=we.get(e);if(s)return s;s=document.createElement("canvas"),s.width=s.height=h*2;let i=s.getContext("2d"),a=i.createRadialGradient(h,h,0,h,h,h);return a.addColorStop(0,`rgba(${t},1)`),a.addColorStop(.35,`rgba(${t},0.55)`),a.addColorStop(1,`rgba(${t},0)`),i.fillStyle=a,i.fillRect(0,0,h*2,h*2),we.set(e,s),s}var ne=h=>{let t=parseInt(h.slice(1),16);return`${t>>16&255},${t>>8&255},${t&255}`},gt=class{constructor(t){this.game=t,this.dark=document.createElement("canvas"),this.dctx=this.dark.getContext("2d"),this.vig=null,this.hurt=0,this.lights=[],t.events.on("heroHurt",({hero:e})=>{e.isPlayer&&(this.hurt=1)})}update(t){this.hurt=Math.max(0,this.hurt-t*2.4)}collect(t){let e=this.game,s=e.time;t.length=0;let i=e.dungeon?.decor;if(i)for(let o of i.lights)t.push({x:o.x,y:o.y,r:o.r*(1+Math.sin(s*11+o.x*.7)*o.flicker*.5+Math.sin(s*23+o.y)*o.flicker*.25),rgb:o.color,a:.9,glow:.22});for(let o of e.heroes)o.dead||t.push({x:o.x,y:o.y-6,r:o.isPlayer?54:34,rgb:ne(o.data.color),a:o.isPlayer?1:.8,glow:o.isPlayer?.2:.12});for(let o of e.enemies)o.isTower?(o.state!=="dying"&&t.push({x:o.x,y:o.y-26,r:52,rgb:"197,140,255",a:.9,glow:.25})):o.isBoss&&o.state!=="dying"?t.push({x:o.x,y:o.y-14,r:58,rgb:"197,140,255",a:.9,glow:.2}):o.state==="windup"&&t.push({x:o.x,y:o.y-8,r:26,rgb:"255,80,70",a:.6,glow:.18});for(let o of e.projectiles.list)t.push({x:o.x,y:o.y-6,r:20,rgb:ne(o.color),a:.9,glow:.35});for(let o of e.enemyProjectiles.list)t.push({x:o.x,y:o.y-6,r:20,rgb:ne(o.color),a:.8,glow:.35});let a=e.rewards.chest;a&&t.push({x:a.x,y:a.y-6,r:40,rgb:"255,210,110",a:.9,glow:.3});for(let o of e.rewards.pickups.list)t.push({x:o.x,y:o.y-6,r:14,rgb:o.kind==="coin"?"255,215,110":o.kind==="hp"?"255,110,110":"110,170,255",a:.6,glow:.3});window.__traps.lights(t,e);return t}draw(t,e){let s=t.canvas.width,i=t.canvas.height,a=w.get("lighting");if(t.save(),t.setTransform(1,0,0,1,0,0),t.imageSmoothingEnabled=!0,a){(this.dark.width!==s||this.dark.height!==i)&&(this.dark.width=s,this.dark.height=i);let o=this.dctx,r=this.collect(this.lights),n=-Math.round(e.x)+e.ox,l=-Math.round(e.y)+e.oy;o.globalCompositeOperation="source-over",o.globalAlpha=1,o.clearRect(0,0,s,i),o.fillStyle=`rgba(12,6,26,${Qe})`,o.fillRect(0,0,s,i),o.globalCompositeOperation="destination-out";for(let p of r){let d=Math.max(4,Math.round(p.r));o.globalAlpha=p.a,o.drawImage(ke(96,"255,255,255"),p.x+n-d,p.y+l-d,d*2,d*2)}o.globalAlpha=1,t.drawImage(this.dark,0,0),t.globalCompositeOperation="lighter";for(let p of r){let d=Math.max(4,Math.round(p.r));t.globalAlpha=p.glow,t.drawImage(ke(96,p.rgb),p.x+n-d,p.y+l-d,d*2,d*2)}t.globalAlpha=1,t.globalCompositeOperation="source-over"}this.drawVignette(t,s,i),t.restore()}drawVignette(t,e,s){if(!this.vig||this.vig.width!==e||this.vig.height!==s){let o=document.createElement("canvas");o.width=e,o.height=s;let r=o.getContext("2d"),n=r.createRadialGradient(e/2,s/2,Math.min(e,s)*.32,e/2,s/2,Math.hypot(e,s)*.55);n.addColorStop(0,"rgba(6,2,14,0)"),n.addColorStop(1,"rgba(6,2,14,0.72)"),r.fillStyle=n,r.fillRect(0,0,e,s),this.vig=o}t.drawImage(this.vig,0,0);let i=this.game.player,a=this.hurt*.45;if(i&&!i.dead&&i.hpRatio<.3&&(a=Math.max(a,(.18+.12*Math.sin(this.game.time*6))*(1-i.hpRatio/.3))),a>.01){let o=t.createRadialGradient(e/2,s/2,Math.min(e,s)*.25,e/2,s/2,Math.hypot(e,s)*.55);o.addColorStop(0,"rgba(200,20,30,0)"),o.addColorStop(1,`rgba(200,20,30,${a})`),t.fillStyle=o,t.fillRect(0,0,e,s)}}};var W=(h,t,e)=>Math.max(t,Math.min(e,h)),Ze=(h,t,e)=>h+(t-h)*e,y=(h,t,e,s)=>Math.hypot(e-h,s-t),M=(h,t)=>h+Math.random()*(t-h),Me=(h,t)=>Math.floor(M(h,t+1)),b=(h,t,e,s)=>Math.atan2(s-t,e-h);function ht(h,t){let e=t-h;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}var B=(h,t,e,s)=>Ze(h,t,1-Math.exp(-e*s));function ut(h){return function(){h|=0,h=h+1831565813|0;let t=Math.imul(h^h>>>15,1|h);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ts=34,es=28,xt=class{constructor(t){this.game=t,this.dust=Array.from({length:ts},()=>({x:Math.random(),y:Math.random(),vx:M(-2,2),vy:M(-5,-1.5),ph:M(0,6.28),s:Math.random()<.25?2:1})),this.embers=Array.from({length:es},()=>({on:!1,x:0,y:0,vx:0,vy:0,t:0,life:1})),this.emberT=0}update(t){let e=this.game.dungeon?.torches;for(let s of this.dust)s.x+=s.vx*t/300,s.y+=s.vy*t/200,s.ph+=t*1.5,s.y<-.02&&(s.y=1.02,s.x=Math.random()),s.x<-.02&&(s.x=1.02),s.x>1.02&&(s.x=-.02);if(this.emberT-=t,e&&this.emberT<=0){this.emberT=M(.12,.3);let s=this.embers.find(a=>!a.on),i=e[Math.floor(Math.random()*e.length)];s&&i&&Object.assign(s,{on:!0,x:i.x+8+M(-2,2),y:(i.y||1)+5,vx:M(-6,6),vy:M(10,20),t:0,life:M(.8,1.6)})}for(let s of this.embers)s.on&&(s.t+=t,s.x+=(s.vx+Math.sin(s.t*6)*4)*t,s.y+=s.vy*t,s.vy*=.99,s.t>=s.life&&(s.on=!1))}drawWorld(t){t.fillStyle="#ffb35a";for(let e of this.embers)e.on&&(t.globalAlpha=(1-e.t/e.life)*.9,t.fillRect(Math.round(e.x),Math.round(e.y),1,1));t.globalAlpha=1}drawScreen(t,e,s){t.save(),t.setTransform(1,0,0,1,0,0),t.fillStyle="#ffe6c0";for(let i of this.dust)t.globalAlpha=.1+.15*(.5+.5*Math.sin(i.ph)),t.fillRect(Math.round(i.x*e),Math.round(i.y*s),i.s,i.s);t.restore()}};var rt=(h,t,e,s=!0,i=1)=>({image:h,fw:32,fh:32,frames:Array.from({length:t},(a,o)=>[o*32,0]),fps:e,loop:s,scale:i,anchor:{x:15,y:29}}),nt=(h,t,e,{tint:s=null,scale:i=1}={})=>({placeholderColor:e,tint:s,idle:rt(`${h}_idle`,t.idle,8,!0,i),move:rt(`${h}_move`,t.move,12,!0,i),attack:rt(`${h}_attack`,t.attack,12,!1,i),hurt:rt(`${h}_hurt`,t.hurt,20,!1,i),death:rt(`${h}_death`,t.death,16,!1,i)}),nb=(h,t,e,{tint:s=null,scale:i=1}={})=>{let a=(o,r,n,l)=>({image:`${h}_${o}`,fw:100,fh:100,frames:Array.from({length:r},(p,d)=>[d*100,0]),fps:n,loop:l,scale:i,anchor:{x:52,y:t}});return{placeholderColor:e,tint:s,idle:a("idle",6,8,!0),move:a("move",8,10,!0),attack:a("attack",t==58?7:8,12,!1),hurt:a("hurt",4,20,!1),death:a("death",4,6,!1)}},lt={skeleton1:{idle:6,move:10,attack:9,hurt:5,death:17},skeleton2:{idle:6,move:10,attack:15,hurt:5,death:15},vampire:{idle:6,move:8,attack:16,hurt:5,death:14}},Te={skeleton1:nt("skeleton1",lt.skeleton1,"#c9b79c"),skeleton2:nt("skeleton2",lt.skeleton2,"#a58b6a"),archer:nt("skeleton1",lt.skeleton1,"#6fd36a",{tint:"rgba(90,210,110,0.42)"}),vampire:nt("vampire",lt.vampire,"#7a3b5e"),vampireBoss:nt("vampire",lt.vampire,"#7a3b5e",{scale:2}),bossDemon:nb("demonA",58,"#b02a2a",{scale:2}),bossBlood:nb("bloodA",57,"#8a1c24",{scale:2}),bossDemonV:nb("demonA",58,"#5a2ab0",{scale:3,tint:"rgba(80,60,255,0.38)"}),bossBloodV:nb("bloodA",57,"#c9a227",{scale:3,tint:"rgba(255,200,40,0.30)"}),bossVoidReaper:nb("bloodA",57,"#2a1050",{scale:3,tint:"rgba(10,0,30,0.85)"}),bossPhantom:nt("vampire",lt.vampire,"#8a1c24",{scale:2,tint:"rgba(220,30,60,0.38)"})},yt={assassin:1,mage:3,healer:2,support:0,gilgamesh:0},_e=(h,t,im)=>({image:im||"characters",fw:16,fh:16,frames:[[h*16,0],[h*16,32]],fps:t,loop:!0,scale:1,anchor:{x:8,y:15}}),Se=(h,t)=>window.__nh&&window.__nh.has(h)?window.__nh.set(h,t):h==="gilgamesh"&&window.__roster&&window.__roster.gilSet?window.__roster.gilSet():({placeholderColor:t,tint:null,idle:_e(yt[h],3,window.__skinKey?.(h)),walk:_e(yt[h],9,window.__skinKey?.(h))}),le=["torch_1","torch_2","torch_3","torch_4"],bt={coin:["coin_1","coin_2","coin_3","coin_4"],potionHp:["potion_hp_1","potion_hp_2","potion_hp_3","potion_hp_4"],potionEn:["potion_en_1","potion_en_2","potion_en_3","potion_en_4"],chestClosed:["chest_closed"],chestOpen:["chest_open_1","chest_open_2","chest_open_3","chest_open_4"]},Ee={flag:[1,2,3,4].map(h=>`flag_${h}`),candle1:[1,2,3,4].map(h=>`candlestick_1_${h}`),candle2:[1,2,3,4].map(h=>`candlestick_2_${h}`)};var ss=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),vt=class{constructor(t=window){this.target=t,this.keys=new Set,this.pressed=new Set,this._down=e=>{ss.has(e.code)&&e.preventDefault(),e.repeat||this.pressed.add(e.code),this.keys.add(e.code)},this._up=e=>this.keys.delete(e.code),this._blur=()=>this.keys.clear(),t.addEventListener("keydown",this._down),t.addEventListener("keyup",this._up),window.addEventListener("blur",this._blur)}isDown(...t){return t.some(e=>this.keys.has(e))}wasPressed(t){return this.pressed.has(t)}endFrame(){this.pressed.clear()}getState(){let t=(this.isDown("KeyD","ArrowRight")?1:0)-(this.isDown("KeyA","ArrowLeft")?1:0),e=(this.isDown("KeyS","ArrowDown")?1:0)-(this.isDown("KeyW","ArrowUp")?1:0);return t&&e&&(t*=Math.SQRT1_2,e*=Math.SQRT1_2),{moveX:t,moveY:e,attack:this.isDown("Space"),skill:this.isDown("KeyJ"),dodge:this.isDown("KeyK")}}dispose(){this.target.removeEventListener("keydown",this._down),this.target.removeEventListener("keyup",this._up),window.removeEventListener("blur",this._blur)}};var wt=class{constructor(){this.release()}getState(){return{moveX:this.moveX,moveY:this.moveY,attack:this.attack,skill:this.skill,dodge:this.dodge}}release(){this.moveX=0,this.moveY=0,this.attack=!1,this.skill=!1,this.dodge=!1}};var kt=class{constructor(){this.x=0,this.y=0,this.viewW=320,this.viewH=180,this.shakeT=0,this.shakeDur=1,this.shakeMag=0,this.ox=0,this.oy=0,this.padTop=0,this.padBottom=0}setView(t,e){this.viewW=t,this.viewH=e}snapTo(t,e){this.x=t.x-this.viewW/2,this.y=t.y-this.viewH/2,this.clampTo(e)}clampTo(t){this.x=t.pixelW<=this.viewW?(t.pixelW-this.viewW)/2:W(this.x,0,t.pixelW-this.viewW),this.y=t.pixelH<=this.viewH?(t.pixelH-this.viewH)/2:W(this.y,-this.padTop,t.pixelH-this.viewH+this.padBottom)}shake(t,e){w.get("shake")&&t>=this.shakeMag*(this.shakeT/this.shakeDur)&&(this.shakeMag=t,this.shakeT=e,this.shakeDur=e)}update(t,e,s){if(e&&(this.x=B(this.x,e.x-this.viewW/2,9,t),this.y=B(this.y,e.y-this.viewH/2,9,t)),this.clampTo(s),this.shakeT>0){this.shakeT-=t;let i=Math.max(0,this.shakeT/this.shakeDur)*this.shakeMag;this.ox=Math.round((Math.random()*2-1)*i),this.oy=Math.round((Math.random()*2-1)*i)}else this.ox=0,this.oy=0}apply(t){t.translate(-Math.round(this.x)+this.ox,-Math.round(this.y)+this.oy)}};var R=class{constructor(t,e=()=>{}){this.factory=t,this.reset=e,this.free=[]}acquire(...t){let e=this.free.pop()||this.factory();return this.reset(e,...t),e}release(t){this.free.push(t)}};var Mt=class{constructor(){this.numbers=[],this.slashes=[],this.sparks=[],this.rings=[],this.numPool=new R(()=>({}),(t,e,s,i,a,o)=>Object.assign(t,{x:e,y:s,text:i,color:a,big:o,t:0,life:o?.9:.7,vy:-28})),this.slashPool=new R(()=>({}),(t,e,s,i,a,o,r,n)=>Object.assign(t,{x:e,y:s,a:i,r:a,arc:o,color:r,w:n,t:0,life:.14})),this.ringPool=new R(()=>({}),(t,e,s,i,a,o)=>Object.assign(t,{x:e,y:s,color:i,r:a,t:0,life:o})),this.sparkPool=new R(()=>({}),(t,e,s,i,a,o)=>Object.assign(t,{x:e,y:s,vx:i,vy:a,color:o,t:0,life:.28}))}clear(){for(let t of[this.numbers,this.slashes,this.sparks,this.rings])t.length=0}damageNumber(t,e,s,i="#fff",a=!1){w.get("damageNumbers")&&this.numbers.push(this.numPool.acquire(t,e,String(s),i,a))}slash(t,e,s,i,a,o="#fff",r=3){this.slashes.push(this.slashPool.acquire(t,e,s,i,a,o,r))}ring(t,e,s="#fff",i=16,a=.35){this.rings.push(this.ringPool.acquire(t,e,s,i,a))}burst(t,e,s="#fff",i=6){for(let a=0;a<i;a++){let o=Math.random()*Math.PI*2,r=30+Math.random()*50;this.sparks.push(this.sparkPool.acquire(t,e,Math.cos(o)*r,Math.sin(o)*r,s))}}_step(t,e,s,i){for(let a=t.length-1;a>=0;a--){let o=t[a];o.t+=s,o.t>=o.life?(e.release(o),t[a]=t[t.length-1],t.pop()):i(o,s)}}update(t){this._step(this.numbers,this.numPool,t,e=>{e.y+=e.vy*t,e.vy*=.92}),this._step(this.slashes,this.slashPool,t,()=>{}),this._step(this.rings,this.ringPool,t,()=>{}),this._step(this.sparks,this.sparkPool,t,e=>{e.x+=e.vx*t,e.y+=e.vy*t,e.vx*=.9,e.vy*=.9})}draw(t){for(let e of this.slashes){let s=1-e.t/e.life;t.save(),t.globalAlpha=s,t.strokeStyle=e.color,t.lineWidth=e.w*(.4+s*.6),t.lineCap="butt",t.beginPath(),t.arc(Math.round(e.x),Math.round(e.y),e.r*(1.1-s*.15),e.a-e.arc/2,e.a+e.arc/2),t.stroke(),t.restore()}for(let e of this.rings){let s=e.t/e.life,i=e.r*(.35+.65*s);t.globalAlpha=1-s,t.strokeStyle=e.color,t.lineWidth=1,t.beginPath(),t.ellipse(Math.round(e.x),Math.round(e.y),i,i*.5,0,0,Math.PI*2),t.stroke()}for(let e of this.sparks)t.globalAlpha=1-e.t/e.life,t.fillStyle=e.color,t.fillRect(Math.round(e.x),Math.round(e.y),1,1);t.globalAlpha=1,t.font="bold 8px ui-monospace, Menlo, Consolas, monospace",t.textAlign="center",t.textBaseline="middle";for(let e of this.numbers){t.globalAlpha=Math.min(1,(e.life-e.t)*4);let s=Math.round(e.x),i=Math.round(e.y);t.fillStyle="#120b1e",t.fillText(e.text,s+1,i+1),t.fillStyle=e.color,t.fillText(e.text,s,i)}t.globalAlpha=1}};var pe=Math.PI,U=["assassin","healer","mage","gilgamesh"],_t={assassin:{name:"Assassin",role:"Melee DPS",color:"#d4453b",hp:120,atk:18,def:4,speed:74,r:4,attack:{type:"melee",moveSlow:.4,combo:[{mult:1,range:22,arc:1.9,kb:70,dur:.24,lunge:55},{mult:1.1,range:22,arc:1.9,kb:70,dur:.24,lunge:55},{mult:1.8,range:27,arc:2.7,kb:150,dur:.38,lunge:95}],assist:{range:56,cone:1.3}},ai:{style:"melee",engage:120,leash:150,retreatHp:.22,slotTol:10}},mage:{name:"Mage",role:"Ranged DPS",color:"#ff9a3c",hp:70,atk:22,def:1,speed:66,r:4,attack:{type:"projectile",mult:1,dur:.3,cd:.62,windup:.12,moveSlow:.55,speed:165,range:125,hitR:3,kb:45,color:"#ff9a3c",glow:"#ffe08a",splash:{radius:14,mult:.55},assist:{range:125,cone:pe}},ai:{style:"ranged",engage:150,leash:160,keepMin:48,keepMax:90,attackRange:115,retreatHp:.3,slotTol:14}},healer:{name:"Healer",role:"Support Healer",color:"#7dffa8",hp:85,atk:9,def:2,speed:64,r:4,attack:{type:"projectile",mult:1,dur:.34,cd:.95,windup:.15,moveSlow:.6,speed:140,range:100,hitR:3,kb:25,color:"#fff2a8",glow:"#ffffff",assist:{range:100,cone:pe}},heal:{cd:3.2,amount:.22,range:90,color:"#7dffa8"},ai:{style:"healer",engage:110,leash:120,keepMin:60,keepMax:100,attackRange:95,healBelow:.7,calmHealBelow:.95,retreatHp:.3,slotTol:16}},support:{name:"Support",role:"Tactical Support",color:"#c58cff",hp:100,atk:11,def:5,speed:68,r:4,attack:{type:"projectile",mult:1,dur:.3,cd:.8,windup:.12,moveSlow:.6,speed:150,range:105,hitR:3,kb:25,color:"#c58cff",glow:"#f0dcff",assist:{range:105,cone:pe}},ai:{style:"support",engage:120,leash:130,keepMin:48,keepMax:85,attackRange:100,retreatHp:.3,slotTol:14,priority:"strongest"}},gilgamesh:{name:"Gilgamesh",role:"Arsenal Caster",color:"#f2c14e",hp:80,atk:20,def:2,speed:64,r:4,attack:{type:"projectile",mult:.85,dur:.3,cd:.7,windup:.12,moveSlow:.55,speed:190,range:140,hitR:3,kb:40,color:"#fff0a0",glow:"#f2c14e",assist:{range:140,cone:pe}},ai:{style:"ranged",engage:150,leash:160,keepMin:55,keepMax:100,attackRange:120,retreatHp:.3,slotTol:14}}},O={assassin:{name:"Blade Rush",short:"Rush",cost:25,cd:4,color:"#d4453b"},mage:{name:"Arcane Burst",short:"Burst",cost:30,cd:5,color:"#ff9a3c"},healer:{name:"Healing Light",short:"Heal",cost:20,cd:3.2,color:"#7dffa8"},support:{name:"Battle Command",short:"Command",cost:25,cd:9,color:"#c58cff"},gilgamesh:{name:"Gate of Babylon",short:"Gate",cost:35,cd:10,color:"#f2c14e"}},_nh=(_t.seele={..._t.assassin,name:"Seele",color:"#7a5cff"},_t.bronya={..._t.support,name:"Bronya",color:"#cfe4f0"},O.seele={...O.assassin,name:"Sheathed Blade",short:"Blade",color:"#7a5cff"},O.bronya={...O.support,name:"Redeployment",short:"Redeploy",color:"#cfe4f0"}),Tt=.9,Ae=.06,Ce=.65;var E=(h,t)=>(h.st[t]||0)>0,Y=(h,t,e)=>{h.st[t]=Math.max(h.st[t]||0,e)};function X(h,t){for(let e in h.st)h.st[e]>0&&(h.st[e]=Math.max(0,h.st[e]-t))}var de=10,is=[.15,.6,1.05,1.5],Ie=2,as=["SLASH!","METEOR!","HEAL!","BUFF!"],St=class{constructor(t){this.g=t,this.reset()}reset(){this.gauge=0,this.cd=0,this.run=0,this.step=0,this.fl=0,this.sel=0,window.__tag&&window.__tag.reset()}get ready(){return this.gauge>=100&&this.cd<=0&&this.run<=0}add(t){if(this.run>0||t<=0)return;let e=this.gauge<100;this.gauge=Math.min(100,this.gauge+t),e&&this.gauge>=100&&(this.g.notify("CHAIN ATTACK siap!"),this.g.events.emit("chainReady"))}activate(){return window.__tag.chainOpen(this.g,this)}update(t){this.cd=Math.max(0,this.cd-t),this.fl=Math.max(0,this.fl-t),window.__tag.chainTick(this.g,this,t)}fire(t){this.g.events.emit("chainStep",{step:t});let e=this.g,s=e.heroes.find(a=>a.id===U[t]);if(!s||s.dead)return;this.fl=.12,e.camera.shake(3,.25),e.fx.ring(s.x,s.y,s.data.color,26,.5),e.fx.burst(s.x,s.y-8,s.data.color,10);let i=e.enemies.filter(a=>a.targetable);if(t===0){i.sort((a,o)=>y(s.x,s.y,a.x,a.y)-y(s.x,s.y,o.x,o.y));for(let a of i.slice(0,4)){let o=b(s.x,s.y,a.x,a.y);e.fx.slash(a.x,a.y-6,o,20,2.8,"#ffd27a",4),e.fx.ring(a.x,a.y,"#ffd27a",18,.3),e.damageEnemy(a,s,2.8,170,o,!0)}}else if(t===1){let a=null,o=-1;for(let r of i){let n=i.filter(l=>y(l.x,l.y,r.x,r.y)<46).length;n>o&&(o=n,a=r)}if(a){e.fx.ring(a.x,a.y,"#ff9a3c",46,.6),e.fx.ring(a.x,a.y,"#ffe08a",28,.4),e.fx.burst(a.x,a.y-6,"#ff9a3c",16);for(let r of i)e.damageEnemy(r,s,y(a.x,a.y,r.x,r.y)<=46+r.r?3:1,140,b(a.x,a.y,r.x,r.y),!0)}}else if(t===2)for(let a of e.heroes)a.dead||a.receiveHeal(Math.round(a.maxHp*.45),{silentChain:!0});else{for(let a of e.heroes)a.dead||(Y(a,"atk",10),a.energy=Math.min(a.maxEnergy,a.energy+30),e.fx.ring(a.x,a.y,"#c58cff",18,.5));for(let a of i)Y(a,"mark",8),e.fx.damageNumber(a.x,a.y-26,"RAPUH","#c58cff")}e.fx.damageNumber(s.x,s.y-26,as[t],s.data.color,!0)}draw(t,e){this.run<=0||(t.fillStyle=`rgba(24,10,48,${Math.min(.35,this.run*.3)})`,t.fillRect(0,0,e.width,e.height),this.fl>0&&(t.fillStyle=`rgba(255,255,255,${Math.min(.5,this.fl*3)})`,t.fillRect(0,0,e.width,e.height)))}};var J=class{constructor(t,e,s){this.x=t,this.y=e,this.r=s,this.hp=1,this.maxHp=1,this.atk=1,this.def=0,this.speed=0,this.kx=0,this.ky=0,this.flash=0,this.invuln=0,this.faceRight=!0,this.dead=!1,this.st={}}get hpRatio(){return W(this.hp/this.maxHp,0,1)}knock(t,e){this.kx+=Math.cos(t)*e,this.ky+=Math.sin(t)*e}stepKnockback(t){if(Math.abs(this.kx)+Math.abs(this.ky)>1){this.x+=this.kx*t,this.y+=this.ky*t;let e=Math.exp(-9*t);this.kx*=e,this.ky*=e}else this.kx=0,this.ky=0}drawShadow(t,e=5,s=2){t.fillStyle="rgba(8,4,16,0.45)",t.beginPath(),t.ellipse(Math.round(this.x),Math.round(this.y)+1,e,s,0,0,Math.PI*2),t.fill()}};var Re={skeleton:{name:"Skeleton",sprite:"skeleton1",hp:46,atk:12,def:0,speed:34,r:5,stagger:.32,superArmor:!1,attack:{kind:"circle",range:17,reach:11,radius:15,windup:.6,recover:.55,cooldown:1.1},drops:{coins:[1,2],coinChance:.7,hpChance:.07,enChance:.05}},warrior:{name:"Skeleton Warrior",sprite:"skeleton2",hp:90,atk:20,def:5,speed:30,r:6,stagger:.25,superArmor:!0,attack:{kind:"charge",range:78,length:84,width:13,windup:.85,speed:215,duration:.3,recover:.8,cooldown:2.2},drops:{coins:[2,4],coinChance:.9,hpChance:.16,enChance:.1}},archer:{name:"Skeleton Archer",sprite:"archer",hp:38,atk:13,def:0,speed:40,r:5,stagger:.3,superArmor:!1,ranged:{keepMin:62,keepMax:105},attack:{kind:"shot",range:125,length:125,width:3,windup:.85,aimLockAt:.45,recover:.5,cooldown:2,projSpeed:120,projR:3,mult:1},drops:{coins:[2,3],coinChance:.85,hpChance:.12,enChance:.12}}};Re.skeletonTank={name:"Skeleton Tank",sprite:"skeletonTank",hp:360,atk:30,def:8,speed:15,r:8,stagger:.12,superArmor:!0,guard:{radius:36,reduce:.3},attack:{kind:"circle",range:20,reach:13,radius:20,windup:.95,recover:.9,cooldown:2},drops:{coins:[3,5],coinChance:.95,hpChance:.2,enChance:.12}};
Re.skeletonMage={name:"Skeleton Mage",sprite:"skeletonMage",hp:30,atk:16,def:0,speed:32,r:5,stagger:.3,superArmor:!1,float:!0,ranged:{keepMin:72,keepMax:112},attack:{kind:"shot",proj:"magic",color:"#b469ff",glow:"#f3dcff",aoe:14,range:118,length:118,width:3,windup:.95,aimLockAt:.5,recover:.6,cooldown:3.2,projSpeed:90,projR:3.5,mult:1},drops:{coins:[2,4],coinChance:.9,hpChance:.12,enChance:.16}};
Te.skeletonTank=nt("skeletonTank",lt.skeleton1,"#6e7fa3",{scale:1.45});Te.skeletonMage=nt("skeletonMage",lt.skeleton2,"#7a4fd1");
Te.skeletonTank.idle.fps=5;Te.skeletonTank.move.fps=7;Te.skeletonTank.attack.fps=9;Te.skeletonMage.idle.fps=10;Te.skeletonMage.move.fps=14;Te.skeletonMage.attack.fps=14;
var Et=document.createElement("canvas"),Q=Et.getContext("2d"),Pe=new Map;function os(h,t,e){let s=`${t}|${e}|${window.__theme?window.__theme.get():""}`,i=Pe.get(s);if(i)return i;i=document.createElement("canvas"),i.width=h.width,i.height=h.height;let a=i.getContext("2d");return a.drawImage(h,0,0),a.globalCompositeOperation="source-atop",a.fillStyle=e,a.fillRect(0,0,i.width,i.height),Pe.set(s,i),i}var Z=class{constructor(t,e){this.set=t,this.assets=e,this.name=null,this.anim=null,this.t=0,this.finished=!1,this.fpsOverride=0,this.play("idle")}play(t,{restart:e=!1,duration:s=0}={}){if(this.name===t&&!e)return;let i=this.set[t];i&&(this.name=t,this.anim=i,this.t=0,this.finished=!1,this.fpsOverride=s>0?i.frames.length/s:0)}update(t){!this.anim||this.finished||(this.t+=t,!this.anim.loop&&this.frameFloat()>=this.anim.frames.length&&(this.finished=!0))}frameFloat(){return this.t*(this.fpsOverride||this.anim.fps)}frameIndex(){let t=this.anim.frames.length,e=Math.floor(this.frameFloat());return this.anim.loop?e%t:Math.min(e,t-1)}draw(t,e,s,{flip:i=!1,flash:a=0,alpha:o=1}={}){let r=this.anim;if(!r)return;let n=r.scale||1,l=this.assets.get(r.image),p=l&&this.set.tint?os(l,r.image,this.set.tint):l;e=Math.round(e),s=Math.round(s),t.save(),t.globalAlpha=o,t.translate(e,s),i&&t.scale(-1,1);let d=-r.anchor.x*n,x=-r.anchor.y*n,v=r.fw*n,_=r.fh*n;if(!p)t.fillStyle=this.set.placeholderColor||"#f0f",t.fillRect(d+v*.25,x+_*.4,v*.5,_*.6);else{let[k,S]=r.frames[this.frameIndex()];a>0?(Et.width=r.fw,Et.height=r.fh,Q.clearRect(0,0,r.fw,r.fh),Q.drawImage(p,k,S,r.fw,r.fh,0,0,r.fw,r.fh),Q.globalCompositeOperation="source-atop",Q.fillStyle=`rgba(255,255,255,${Math.min(1,a)})`,Q.fillRect(0,0,r.fw,r.fh),Q.globalCompositeOperation="source-over",t.drawImage(Et,0,0,r.fw,r.fh,d,x,v,_)):t.drawImage(p,k,S,r.fw,r.fh,d,x,v,_)}t.restore()}};var P=16;function I(h,t){let e=t.r,s=Math.floor((t.x-e)/P),i=Math.floor((t.x+e)/P),a=Math.floor((t.y-e)/P),o=Math.floor((t.y+e)/P),r=!1;for(let n=a;n<=o;n++)for(let l=s;l<=i;l++){if(!h.isSolid(l,n))continue;let p=l*P,d=n*P,x=Math.max(p,Math.min(t.x,p+P)),v=Math.max(d,Math.min(t.y,d+P)),_=t.x-x,k=t.y-v,S=_*_+k*k;if(!(S>=e*e))if(r=!0,S>1e-6){let A=Math.sqrt(S),ot=e-A;t.x+=_/A*ot,t.y+=k/A*ot}else{let A=t.x-p,ot=p+P-t.x,ye=t.y-d,Ue=d+P-t.y,he=Math.min(A,ot,ye,Ue);he===A?t.x=p-e:he===ot?t.x=p+P+e:he===ye?t.y=d-e:t.y=d+P+e}}return r}var At=(h,t)=>Math.hypot(h.x-t.x,h.y-t.y)<h.r+t.r;function Le(h,t,e,s,i,a){let o=Math.hypot(a.x-h,a.y-t);if(o>s+a.r)return!1;if(o<a.r)return!0;let r=b(h,t,a.x,a.y),n=Math.atan2(a.r,Math.max(o,1));return Math.abs(ht(e,r))<=i+n}function De(h,t=.5){for(let e=0;e<h.length;e++){let s=h[e];for(let i=e+1;i<h.length;i++){let a=h[i],o=a.x-s.x,r=a.y-s.y,n=s.r+a.r,l=o*o+r*r;if(l>=n*n)continue;let p=Math.sqrt(l)||.001,d=(n-p)/2*t,x=l>1e-6?o/p:1,v=l>1e-6?r/p:0;s.x-=x*d,s.y-=v*d,a.x+=x*d,a.y+=v*d}}}function G(h,t,e,s){return!(h.isSolidAtPixel(t,e)||h.isSolidAtPixel(t+s,e)||h.isSolidAtPixel(t-s,e)||h.isSolidAtPixel(t,e+s)||h.isSolidAtPixel(t,e-s))}function ce(h,t,e,s,i){let a=Math.hypot(s-t,i-e),o=Math.ceil(a/6);for(let r=1;r<o;r++){let n=r/o;if(h.isSolidAtPixel(t+(s-t)*n,e+(i-e)*n))return!1}return!0}function tt(h,t,e,s,i,a=10){for(let o of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4]){let r=i+o;if(G(h,t+Math.cos(r)*a,e+Math.sin(r)*a,s*.8))return r}return i}function $(h,t=0,e=1,s=.08){let i=h*e*(100/(100+t*4));return Math.max(1,Math.round(i*M(1-s,1+s)))}var Oe=1.3,He=1.3;function me(h,t,e){h.save(),h.translate(Math.round(t.x),Math.round(t.y));let s=.55+.25*Math.sin(e*30);h.strokeStyle=`rgba(255,70,60,${s})`,h.fillStyle=`rgba(255,60,50,${.18+.35*e})`,h.lineWidth=1,t.kind==="circle"?(h.beginPath(),h.arc(0,0,t.r,0,Math.PI*2),h.stroke(),h.beginPath(),h.arc(0,0,t.r*e,0,Math.PI*2),h.fill()):(h.rotate(t.angle),h.strokeRect(.5,-t.width/2+.5,t.length,t.width),h.fillRect(.5,-t.width/2+.5,t.length*e,t.width)),h.restore()}var et=class extends J{constructor(t,e,s,i){let a=typeof e=="string"?Re[e]:e;super(s,i,a.r),this.game=t,this.typeId=a.id||e,this.cfg=a,this.name=a.name,this.isBoss=!1,this.maxHp=this.hp=a.hp,this.atk=a.atk,this.def=a.def,this.speed=a.speed,this.anim=new Z(Te[a.sprite],t.assets),this.state="spawn",this.stateT=.7,this.spawnT=.7,this.attackCd=.4+Math.random()*.6,this.tele=null,this.fade=1,this.remove=!1,this.hitDone=!1,this.lastHitTimer=0,this.immune=!1,this.strafeSign=Math.random()<.5?-1:1}get targetable(){return this.state!=="dying"&&this.state!=="spawn"}get telegraphs(){return this.state==="windup"&&this.tele?[this.tele]:hs}takeDamage(t,e,s){let i=this.game;t=window.__newFoes?window.__newFoes.guard(this,t):t;this.hp=Math.max(0,this.hp-t),this.flash=1,this.lastHitTimer=2.5,i.fx.damageNumber(this.x+(Math.random()*6-3),this.y-20,t,"#ffffff"),i.fx.burst(this.x,this.y-8,"#e8d3a8",4);let a=this.cfg.superArmor&&(this.state==="windup"||this.state==="charge");if(this.knock(e,a?s*.25:s),this.hp<=0){this.die();return}a||(this.state="hurt",this.stateT=this.cfg.stagger,this.tele=null,this.attackCd=Math.max(this.attackCd,.45),this.anim.play("hurt",{restart:!0,duration:this.cfg.stagger}))}die(t=!1){this.state!=="dying"&&(this.state="dying",this.tele=null,this.hp=0,this.anim.play("death",{restart:!0}),this.fade=1,this.game.events.emit("enemyDie",{enemy:this,silent:t}),t||this.game.onEnemyKilled(this))}update(t){let e=this.game,s=this.cfg,i=s.attack;e.boss&&!this.isBoss&&!this.rushed&&(this.rushed=1,this.speed*=1.3,this.cdMul=1.4);if(X(this,t),this.flash=Math.max(0,this.flash-t*6),this.lastHitTimer=Math.max(0,this.lastHitTimer-t),this.anim.update(t),this.stepKnockback(t),this.state==="dying"){this.anim.finished&&(this.fade-=t*1.6,this.fade<=0&&(this.remove=!0)),I(e.map,this);return}this.attackCd=Math.max(0,this.attackCd-t*((this.cdMul||1)*(window.__dAs||1)));let a=window.__mahoraga?window.__mahoraga.target(e,this):e.nearestHero(this.x,this.y),o=a?a.x-this.x:0,r=a?a.y-this.y:0,n=Math.hypot(o,r);switch(a&&Math.abs(o)>2&&this.state!=="charge"&&(this.faceRight=o>0),this.state){case"spawn":this.stateT-=t,this.stateT<=0&&(this.state="chase");break;case"chase":if(!a){this.anim.play("idle");break}s.ranged?this.chaseRanged(t,a,n,o,r):(n>i.range*.85?(window.__nav.move(this,t,o,r,n,a),this.anim.play("move")):this.anim.play("idle"),n<=i.range&&this.attackCd<=0&&(i.kind!=="charge"||ce(e.map,this.x,this.y,a.x,a.y))&&this.startWindup(a));break;case"windup":this.stateT-=t,i.kind==="shot"&&a&&this.stateT>i.windup*(1-i.aimLockAt)&&this.aimTele(a),this.stateT<=0&&this.fire(a);break;case"charge":{this.stateT-=t;let l=this.tele;if(this.x+=Math.cos(l.angle)*i.speed*t,this.y+=Math.sin(l.angle)*i.speed*t,!this.hitDone)for(let p of e.heroes)!p.dead&&At(this,p)&&(this.hitDone=!0,this.damageHero(p,1.3));!this.hitDone&&window.__mahoraga&&window.__mahoraga.charge(this)&&(this.hitDone=!0);this.stateT<=0&&(this.state="recover",this.stateT=i.recover,this.tele=null,this.anim.play("idle"));break}case"recover":this.stateT-=t,this.stateT<=0&&(this.state="chase",this.attackCd=i.cooldown*(s.ranged?.8+Math.random()*.5:1));break;case"hurt":this.stateT-=t,this.stateT<=0&&(this.state="chase");break}I(e.map,this)}chaseRanged(t,e,s,i,a){let o=this.cfg,r=o.attack,n=this.game.map,l=b(this.x,this.y,e.x,e.y),p=0,d=l;s<o.ranged.keepMin?(d=tt(n,this.x,this.y,this.r,l+Math.PI),p=1):s>o.ranged.keepMax||!ce(n,this.x,this.y,e.x,e.y)?(d=tt(n,this.x,this.y,this.r,window.__nav.ang(this.game,this,e,l)),p=.85):(d=tt(n,this.x,this.y,this.r,l+Math.PI/2*this.strafeSign),p=.35),this.x+=Math.cos(d)*this.speed*p*t,this.y+=Math.sin(d)*this.speed*p*t,this.anim.play(p>.3?"move":"idle"),s<=r.range&&this.attackCd<=0&&ce(n,this.x,this.y,e.x,e.y)&&this.startWindup(e)}aimTele(t){let e=b(this.x,this.y,t.x,t.y);this.tele.angle=e,this.tele.x=this.x,this.tele.y=this.y-6}startWindup(t){this.game.events.emit("enemyWindup",{enemy:this});let e=this.cfg.attack,s=b(this.x,this.y,t.x,t.y);this.state="windup",this.stateT=e.windup,this.hitDone=!1,e.kind==="circle"?this.tele={kind:"circle",angle:s,x:this.x+Math.cos(s)*e.reach,y:this.y+Math.sin(s)*e.reach,r:e.radius}:e.kind==="shot"?this.tele={kind:"line",angle:s,x:this.x,y:this.y-6,length:e.length,width:e.width}:this.tele={kind:"line",angle:s,x:this.x,y:this.y,length:e.length,width:e.width},this.anim.play("attack",{restart:!0,duration:e.windup+.25})}fire(){this.game.events.emit("enemyAttack",{enemy:this,kind:this.cfg.attack.kind});let t=this.cfg.attack,e=this.tele;if(t.kind==="circle"){for(let s of this.game.heroes)!s.dead&&Math.hypot(s.x-e.x,s.y-e.y)<=e.r+s.r&&this.damageHero(s,1);window.__mahoraga&&window.__mahoraga.circle(this,e,1);this.game.fx.burst(e.x,e.y-2,"#ff8a6b",6),this.state="recover",this.stateT=t.recover,this.tele=null}else t.kind==="shot"?(this.game.enemyProjectiles.spawn({x:this.x+Math.cos(e.angle)*6,y:this.y-6+Math.sin(e.angle)*6+6,angle:e.angle,speed:t.projSpeed,range:t.length+20,atk:this.atk,mult:t.mult,hitR:t.projR,kind:t.proj||"arrow",color:t.color,glow:t.glow,aoe:t.aoe}),this.state="recover",this.stateT=t.recover,this.tele=null,this.anim.play("idle")):(this.state="charge",this.stateT=t.duration,this.tele={angle:e.angle})}damageHero(t,e){t.takeDamage($(this.atk,t.def,e),this.x,this.y)}drawGround(t){this.drawShadow(t,6,2),window.__newFoes&&window.__newFoes.ground(this,t),!(this.state!=="windup"||!this.tele)&&me(t,this.tele,1-this.stateT/this.cfg.attack.windup)}draw(t){E(this,"mark")&&(t.fillStyle="#c58cff",t.fillRect(Math.round(this.x)-2,Math.round(this.y)-31,4,4),t.fillStyle="#f0dcff",t.fillRect(Math.round(this.x)-1,Math.round(this.y)-30,2,2));let e=1;if(this.state==="spawn"&&(e=.25+.75*(1-this.stateT/this.spawnT)),this.state==="dying"&&(e=Math.max(0,this.fade)),this.anim.draw(t,this.x,this.y+(this.cfg.float?window.__newFoes.bob(this):0),{flip:!this.faceRight,flash:this.flash,alpha:e}),this.state!=="dying"&&this.state!=="spawn"&&(this.lastHitTimer>0||this.hp<this.maxHp)){let s=Math.round(this.x-7),i=Math.round(this.y-24);t.fillStyle="#120b1e",t.fillRect(s-1,i-1,16,4),t.fillStyle="#d4453b",t.fillRect(s,i,Math.round(14*this.hpRatio),2)}}},hs=Object.freeze([]);var Be={vampireLord:{id:"vampireLord",name:"Vampire Lord",sprite:"vampireBoss",hp:4500,atk:28,def:6,speed:26,r:9,stagger:0,superArmor:!0,attack:{kind:"boss",windup:1},gold:120,phases:[{at:1,speedMul:1,atkMul:1,windMul:1,gap:1.5,patterns:["slam","charge","bolts"],slams:1,volleys:1,bolts:3,charges:1},{at:.66,speedMul:1.15,atkMul:1.1,windMul:.85,gap:1.15,patterns:["slam","charge","bolts","summon"],slams:2,volleys:1,bolts:5,charges:1},{at:.33,speedMul:1.3,atkMul:1.2,windMul:.7,gap:.85,patterns:["slam","charge","bolts","summon","nova"],slams:3,volleys:2,bolts:5,charges:2}],slam:{radius:26,windup:1,recover:.95,mult:1.5},charge:{windup:.9,length:150,width:18,speed:270,duration:.5,recover:1,mult:1.6},bolts:{windup:.9,spread:.34,speed:100,range:175,mult:1,lineLen:120},summon:{windup:1.1,recover:.7,maxAdds:4},nova:{windup:1,count:12,speed:85,range:145,mult:.9,lineLen:120}}},Ct=2;Be.placeholderBoss=(()=>{const AS=1.8;return{...Be.vampireLord,id:"placeholderBoss",name:"BLOOD PHANTOM",phantom:1,sprite:"bossPhantom",aspd:AS,hpMul:.75,def:6*.65,speed:26*2.2,
phases:[{at:1,speedMul:1,atkMul:1,windMul:1,gap:1.9,patterns:["dash","triple"],combo:0,passes:1},
{at:.66,speedMul:1.08,atkMul:1.1,windMul:.93,gap:1.6,patterns:["dash","triple","rush"],combo:.35,passes:1},
{at:.33,speedMul:1.15,atkMul:1.2,windMul:.86,gap:1.35,patterns:["dash","triple","rush"],combo:.5,passes:2}],
dash:{windup:1/AS,w2:.4,speed:340,maxLen:150,width:24,mult:.9,recover:.9/AS},
triple:{windup:.85/AS,w2:.6/AS,reach:16,radius:21,lunge:9,mults:[.7,.7,1],recover:2/AS},
rush:{windup:1.25/AS,w2:.75/AS,speed:330,len:230,width:24,mult:.9,recover:1.8/AS}}})();Be.bossLv2={...Be.vampireLord,id:"bossLv2",name:"GREED EMPEROR",sprite:"bossDemon",greed:1,spin:{cd:10,dur:2.6,hold:.9,frac:.5}};Te.bossBloodClone=nb("bloodA",57,"#8a1c24",{scale:1.5,tint:"rgba(255,60,90,0.35)"});Be.bossLv3={...Be.vampireLord,id:"bossLv3",name:"Blood Fiend",sprite:"bossBlood",split:{cd:10,max:10,mult:1.3,clone:{id:"bloodClone",name:"Blood Clone",sprite:"bossBloodClone",hp:260,atk:16,def:2,speed:34,r:7,stagger:.3,superArmor:!1,attack:{kind:"circle",range:22,reach:13,radius:20,windup:.7,recover:.6,cooldown:1.6}}}};Be.bossLv4={...Be.vampireLord,id:"bossLv4",name:"The Mirror Skull",sprite:"bossDemonV",mirror:{first:5,cd:5,max:2}};Be.bossLv5={...Be.vampireLord,id:"bossLv5",name:"Void Reaper",sprite:"bossVoidReaper",voidR:{first:7,cd:20,tele:1.2,dur:5}};Te.bossClown=nb("demonA",58,"#c24ad0",{scale:2,tint:"rgba(190,60,220,0.30)"});Be.bossLv6={...Be.vampireLord,id:"bossLv6",name:"THE CLOWN",sprite:"bossClown",clown:1,phases:Be.vampireLord.phases.map(p=>({...p,patterns:p.patterns.filter(x=>x!=="summon")})),ebal:{windup:.9},pie:{windup:.7},killer:{windup:.9},music:{windup:2.4}};Te.bossDio=nb("demonA",58,"#f2c823",{scale:2});Be.bossLv7={...Be.vampireLord,id:"bossLv7",name:"DIO BRANDO",sprite:"bossDio",dio:1,phases:[{...Be.vampireLord.phases[0],at:1,speedMul:1.15,atkMul:1,windMul:.85,gap:1,patterns:["muda","energy"]},{...Be.vampireLord.phases[1],at:.5,speedMul:1.25,atkMul:1.2,windMul:.8,gap:.9,patterns:["wslam","stop"]}],muda:{windup:.55},energy:{windup:.6},wslam:{windup:.85},stop:{windup:1.2}};Te.bossRa=nb("demonA",58,"#ffb020",{scale:2});Be.bossLv8={...Be.vampireLord,id:"bossLv8",name:"RA — GOD OF THE SUN",sprite:"bossRa",ra:1,r:10,phases:[{...Be.vampireLord.phases[0],at:1,speedMul:1.05,atkMul:1,windMul:.9,gap:1.05,patterns:["fireball","laser","meteor"]},{...Be.vampireLord.phases[1],at:.5,speedMul:1.2,atkMul:1.3,windMul:.85,gap:.95,patterns:["solarwave","eclipse"]}],fireball:{windup:.65},laser:{windup:1.15},meteor:{windup:.95},solarwave:{windup:1.1},eclipse:{windup:1.9}};Te.bossSet=nb("demonA",58,"#c8902a",{scale:2});Be.bossLv9={...Be.vampireLord,id:"bossLv9",name:"SET — GOD OF CHAOS",sprite:"bossSet",setg:1,r:10,phases:[{...Be.vampireLord.phases[0],at:1,speedMul:1.05,atkMul:1,windMul:.9,gap:1,patterns:["sandstorm","tornado","chaoswave"]},{...Be.vampireLord.phases[1],at:.5,speedMul:1.25,atkMul:1.3,windMul:.85,gap:.9,patterns:["sandstorm","tornado","chaoswave"]}],sandstorm:{windup:.7},tornado:{windup:1},chaoswave:{windup:1.15},duststorm:{windup:1.1},summon:{windup:1.2}};Te.bossApep=nb("demonA",58,"#7a2cae",{scale:2});Be.bossLv10={...Be.vampireLord,id:"bossLv10",name:"APEP — SERPENT OF CHAOS",sprite:"bossApep",apep:1,r:12,def:8,speed:24,stagger:0,superArmor:!0,phases:[{...Be.vampireLord.phases[0],at:1,speedMul:1,atkMul:1,windMul:1,gap:1.4,patterns:["strike","venom","devour","darkness"]},{...Be.vampireLord.phases[1],at:.5,speedMul:1.25,atkMul:1.3,windMul:.85,gap:1.2,patterns:["strike","venom","devour","darkness"]}],strike:{windup:1.1},venom:{windup:.9},devour:{windup:1.3},darkness:{windup:1.2}};var BOSS_BY_LEVEL={2:"bossLv2",3:"bossLv3",4:"bossLv4",5:"bossLv5",6:"bossLv6",7:"bossLv7",8:"bossLv8",9:"bossLv9",10:"bossLv10"},bossDef=(g,e)=>{const M=window.__mode;if(e==="placeholderBoss"&&M&&M.mode==="random"){const id=M.order[(g.waves?.level||1)-1];if(id&&Be[id])return Be[id]}return e==="placeholderBoss"&&BOSS_BY_LEVEL[g.waves?.level]?Be[BOSS_BY_LEVEL[g.waves.level]]:Be[e]};var CSP={LAB:["SEMUA","AKTIF","ACAK","TERKUAT","SEMUA","AKTIF","ACAK","TERKUAT"],FULL:["SEMUA HERO","HERO AKTIF","HERO ACAK","HERO TERKUAT"],el:null,owner:null,
ensure(g){if(this.el)return;const d=document.createElement("div");d.style.cssText="position:fixed;left:50%;top:24%;transform:translateX(-50%);width:min(56vw,220px);z-index:8;pointer-events:none;text-align:center;font:800 13px ui-monospace,Menlo,Consolas,monospace;color:#f2c14e;text-shadow:2px 2px 0 #120b1e;display:none";d.innerHTML='<div class="cs-t">CURSED SPIN</div><canvas width="220" height="236" style="width:100%;display:block"></canvas><div class="cs-r" style="min-height:18px;margin-top:2px"></div>';document.body.appendChild(d);const f=document.createElement("div");f.style.cssText="position:fixed;inset:0;z-index:9;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,rgba(255,40,70,.15),rgba(180,10,40,.75))";document.body.appendChild(f);this.el=d;this.cv=d.querySelector("canvas");this.cx=this.cv.getContext("2d");this.res=d.querySelector(".cs-r");this.fl=f;g.events.on("state",e=>{this.owner&&(e==="title"||e==="victory"||e==="defeat"||!g.enemies.includes(this.owner))&&this.hide()})},
show(g,b){this.ensure(g);this.owner=b;this.res.textContent="";this.el.style.display="block"},
hide(){this.owner=null;this.el&&(this.el.style.display="none")},
flash(){this.fl&&this.fl.animate&&this.fl.animate([{opacity:.65},{opacity:0}],{duration:750})},
draw(th,hl){const c=this.cx,R=100,n=8,sg=6.28319/n;c.clearRect(0,0,220,236);c.save();c.translate(110,128);c.save();c.rotate(th);for(let i=0;i<n;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,R,i*sg,(i+1)*sg);c.closePath();c.fillStyle=i%2?"#4a1a6b":"#8a1c24";c.fill();c.strokeStyle=hl===i?"#ffffff":"#f2c14e";c.lineWidth=hl===i?4:2;c.stroke();c.save();c.rotate(i*sg+sg/2);c.fillStyle="#ffe9a8";c.font="bold 11px monospace";c.textAlign="right";c.fillText(this.LAB[i],R-8,4);c.restore()}c.restore();c.beginPath();c.arc(0,0,12,0,6.283);c.fillStyle="#f2c14e";c.fill();c.strokeStyle="#120b1e";c.lineWidth=3;c.stroke();c.fillStyle="#ff4a6a";c.beginPath();c.moveTo(-10,-R-12);c.lineTo(10,-R-12);c.lineTo(0,-R+8);c.closePath();c.fill();c.strokeStyle="#120b1e";c.stroke();c.restore()}};
var MCE=Object.freeze([]),MCATK={assassin:{kind:"circle",range:20,reach:12,radius:17,windup:.55,recover:.45,cooldown:1.3},mage:{kind:"shot",range:115,length:115,width:3,windup:.8,aimLockAt:.45,recover:.4,cooldown:1.9,projSpeed:165,projR:3,mult:1},healer:{kind:"shot",range:95,length:95,width:3,windup:.85,aimLockAt:.45,recover:.4,cooldown:2.4,projSpeed:140,projR:3,mult:.8}},MCRNG={assassin:null,mage:{keepMin:48,keepMax:90},healer:{keepMin:60,keepMax:100}};
var MC=class extends et{
constructor(g,cfg,x,yy,boss){super(g,cfg,x,yy);this.isMirror=!0;this.boss=boss;this.mid=cfg.mid;this.skCd=2.5;this.sk=null;this.hitSet=new Set()}
get telegraphs(){return(this.state==="windup"||this.state==="skwind")&&this.tele?[this.tele]:MCE}
drawGround(t){if(this.state==="skwind"&&this.tele){this.drawShadow(t,6,2);me(t,this.tele,1-this.stateT/this.sk.wind);return}super.drawGround(t)}
fire(a){const L=this.game.enemyProjectiles.list,n=L.length;super.fire(a);if(this.mid!=="assassin"&&L.length>n){const P=L[L.length-1],d=_t[this.mid].attack;P.kind="orb";P.color=d.color;P.glow=d.glow}}
update(t){if(this.state==="skwind"||this.state==="skdash"){super.update(t);this.skStep(t);return}
this.skCd=Math.max(0,this.skCd-t*((this.cdMul||1)*(window.__dAs||1)));super.update(t);if(this.state!=="chase"||this.skCd>0)return;this.skTry()}
skTry(){const g=this.game,m=this.mid;if(m==="healer"){this.healTry();return}
const h=g.nearestHero(this.x,this.y);if(!h)return;const d=y(this.x,this.y,h.x,h.y),a=b(this.x,this.y,h.x,h.y);
if(m==="assassin"){if(d>34&&d<105){this.tele={kind:"line",x:this.x,y:this.y-4,angle:a,length:78,width:14};this.sk={k:"rush",wind:.6,ang:a};this.skCd=O.assassin.cd*1.8;this.beginSk(.6)}}
else if(d<125){this.tele={kind:"circle",x:h.x,y:h.y,r:34};this.sk={k:"burst",wind:.9};this.skCd=O.mage.cd*2;this.beginSk(.9)}}
beginSk(w){this.state="skwind";this.stateT=w;this.anim.play("attack",{restart:!0,duration:w+.25});this.game.events.emit("enemyWindup",{enemy:this})}
healTry(){const g=this.game,H=_t.healer.heal;let best=null,r=.85;for(const e of g.enemies){if(e.state==="dying"||e.state==="spawn"||e.hpRatio>=r||y(this.x,this.y,e.x,e.y)>H.range*1.6)continue;r=e.hpRatio;best=e}
if(!best)return;const amt=Math.max(1,Math.round(best.maxHp*(best.isBoss?.025:H.amount)));best.hp=Math.min(best.maxHp,best.hp+amt);this.skCd=H.cd*1.6;
g.fx.ring(this.x,this.y,H.color,12,.3);g.fx.ring(best.x,best.y,H.color,16,.4);g.fx.burst(best.x,best.y-8,H.color,4);g.fx.damageNumber(best.x,best.y-(best.isBoss?40:22),"+"+amt,H.color)}
skStep(t){const g=this.game,s=this.sk;if(!s){this.state="chase";this.tele=null;return}
if(this.state==="skwind"){this.stateT-=t;if(this.stateT>0)return;
if(s.k==="rush"){this.state="skdash";this.stateT=.22;this.hitSet.clear();this.tele=null;this.anim.play("move");g.fx.burst(this.x,this.y-4,"#c58cff",5)}
else{const z=this.tele;for(const h of g.heroes)!h.dead&&y(h.x,h.y,z.x,z.y)<=z.r+h.r&&this.damageHero(h,1.8);g.fx.ring(z.x,z.y,"#ff9a3c",z.r+4,.4);g.fx.ring(z.x,z.y,"#ffe08a",z.r*.6,.3);g.fx.burst(z.x,z.y-6,"#ff9a3c",12);g.camera.shake(2,.15);this.tele=null;this.state="recover";this.stateT=.5;this.anim.play("idle")}
return}
this.stateT-=t;const ang=s.ang;this.x+=Math.cos(ang)*340*t;this.y+=Math.sin(ang)*340*t;
for(const h of g.heroes)if(!h.dead&&!this.hitSet.has(h)&&At(this,h)){this.hitSet.add(h);this.damageHero(h,1.6);h.knock(ang,60);g.fx.slash(h.x,h.y-6,ang,16,2.6,"#c58cff",3)}
I(g.map,this);if(this.stateT<=0){this.state="recover";this.stateT=.5;this.anim.play("idle")}}
};
var It=class extends et{constructor(t,e,s,i){super(t,bossDef(t,e),s,i),this.isBoss=!0,this.def_=this.def,this.baseAtk=this.atk,this.baseSpeed=this.speed,this.phase=0,this.teles=[],this.pattern=null,this.lastPattern=null,this.chainLeft=0,this.windTotal=1,this.novaOffset=0,this.state="spawn",this.stateT=this.spawnT=2,this.immune=!0,this.deathT=0,this.chargeDir=0,this.ghosts=[],this.ghostT=0,this.trails=[],this.trailT=0,this.pdir=0,this.pdist=0,this.pstep=0,this.rushHit=new Set,this.cfg.phantom&&(this.phantom=!0,this.aspd=this.cfg.aspd,Object.defineProperty(this,"name",{get:()=>"BLOOD PHANTOM",set(v){},configurable:!0,enumerable:!0})),this.cfg.greed&&(this.greed=!0,Object.defineProperty(this,"name",{get:()=>"GREED EMPEROR",set(v){},configurable:!0,enumerable:!0}),this.sp={clock:0,nextAt:this.cfg.spin.cd,active:!1,t:0,res:0,th0:0,th1:0,resolved:!1,log:[]}),this.cfg.clown&&(this.clown=!0,Object.defineProperty(this,"name",{get:()=>"THE CLOWN",set(v){},configurable:!0,enumerable:!0})),this.cfg.dio&&(this.dio=!0,Object.defineProperty(this,"name",{get:()=>"DIO BRANDO",set(v){},configurable:!0,enumerable:!0})),this.cfg.ra&&(this.ra=!0,Object.defineProperty(this,"name",{get:()=>"RA — GOD OF THE SUN",set(v){},configurable:!0,enumerable:!0})),this.cfg.setg&&(this.setg=!0,Object.defineProperty(this,"name",{get:()=>"SET — GOD OF CHAOS",set(v){},configurable:!0,enumerable:!0})),this.cfg.apep&&(this.apep=!0,Object.defineProperty(this,"name",{get:()=>this.phase>=1?"APEP — CHAOS DEVOURER":"APEP — SERPENT OF CHAOS",set(v){},configurable:!0,enumerable:!0})),this.cfg.voidR&&(this.voidR=!0,Object.defineProperty(this,"name",{get:()=>"VOID REAPER",set(v){},configurable:!0,enumerable:!0})),this.applyPhase()}get ph(){return this.cfg.phases[this.phase]}get targetable(){return this.state!=="dying"&&this.state!=="spawn"}get telegraphs(){const a=this.state==="windup"?this.teles:rs;return this.apep&&window.__apep?window.__apep.tele(this,a):this.setg&&window.__setgod?window.__setgod.tele(this,a):this.ra&&window.__ra?window.__ra.tele(this,a):this.dio&&window.__dio?window.__dio.tele(this,a):this.clown&&window.__clown?window.__clown.tele(this,a):a}applyPhase(){this.speed=this.baseSpeed*this.ph.speedMul,this.atk=Math.round(this.baseAtk*this.ph.atkMul)}takeDamage(t,e,s){let i=this.game;if(this.hp=Math.max(0,this.hp-t),this.flash=1,this.lastHitTimer=2.5,i.fx.damageNumber(this.x+(Math.random()*10-5),this.y-40,t,"#ffffff"),i.fx.burst(this.x,this.y-14,"#e8d3a8",4),this.knock(e,s*.12),this.hp<=0){this.die();return}let a=this.cfg.phases[this.phase+1];a&&this.hpRatio<=a.at&&this.startPhaseShift()}startPhaseShift(){this.game.events.emit("bossPhase",this);let t=this.game;this.phase++,this.state="phaseshift",this.stateT=Ct,this.teles=[],this.tele=null,this.pattern=null,this.chainLeft=0,this.immune=!0,t.enemyProjectiles.clear(),this.applyPhase(),this.anim.play("attack",{restart:!0,duration:Ct}),t.fx.ring(this.x,this.y,"#c58cff",70,.8),t.fx.ring(this.x,this.y,"#ff5a5a",46,.6),t.fx.burst(this.x,this.y-16,"#c58cff",18),t.camera.shake(4,.5),t.hitStop=Math.max(t.hitStop,.1),t.notify(this.phase===1?this.name+" murka!":"FASE TERAKHIR!");for(let e of t.heroes)!e.dead&&y(e.x,e.y,this.x,this.y)<90&&e.knock(b(this.x,this.y,e.x,e.y),190)}die(){if(this.state==="dying")return;this.game.events.emit("bossDie",this);let t=this.game;this.state="dying",this.teles=[],this.tele=null,this.hp=0,this.immune=!0,this.anim.play("death",{restart:!0}),this.fade=1,this.deathT=0,t.enemyProjectiles.clear();for(let e of t.enemies)e!==this&&e.state!=="dying"&&e.die(!0);t.fx.ring(this.x,this.y,"#ffd27a",80,.9),t.camera.shake(5,.6),t.hitStop=Math.max(t.hitStop,.25),t.onBossDefeated(this)}update(t){let e=this.game;this.rushed||(this.rushed=1,this.baseSpeed*=1.3,this.applyPhase(),this.cdMul=1.4);window.__bossCards&&window.__bossCards.tick(this,t);this.phantom&&this.phantomTick(t);this.greed&&this.spinTick(t);this.voidR&&window.__voidReaper&&window.__voidReaper.tick(this,t);this.voidR&&window.__domainSanity&&window.__domainSanity.tick(this,t);this.clown&&window.__clown&&window.__clown.tick(this,t);this.dio&&window.__dio&&window.__dio.tick(this,t);this.ra&&window.__ra&&window.__ra.tick(this,t);this.setg&&window.__setgod&&window.__setgod.tick(this,t);this.apep&&window.__apep&&window.__apep.tick(this,t);this.cfg.split&&this.splitTick(t);this.cfg.mirror&&this.mirrorTick(t);if(X(this,t),this.flash=Math.max(0,this.flash-t*6),this.lastHitTimer=Math.max(0,this.lastHitTimer-t),this.anim.update(t),this.stepKnockback(t),this.state==="dying"){this.deathT+=t,Math.random()<t*14&&e.fx.burst(this.x+M(-12,12),this.y-M(4,24),Math.random()<.5?"#c58cff":"#ffd27a",4),this.anim.finished&&(!this.apep||this.deathT>=2.7)&&(this.fade-=t*1.2,this.fade<=0&&(this.remove=!0)),I(e.map,this);return}let s=e.nearestHero(this.x,this.y);switch(s&&Math.abs(s.x-this.x)>2&&this.state!=="charge"&&(this.faceRight=s.x>this.x),this.state){case"spawn":this.stateT-=t,Math.random()<t*10&&e.fx.burst(this.x+M(-10,10),this.y-M(0,20),"#c58cff",2),this.stateT<=0&&(this.state="idle",this.stateT=.7,this.immune=!1,e.camera.shake(3,.3),e.fx.ring(this.x,this.y,"#c58cff",50,.6));break;case"idle":{if(this.stateT-=t,s){let i=y(this.x,this.y,s.x,s.y),a=b(this.x,this.y,s.x,s.y);if(i>(this.phantom?32:60)){let o=tt(e.map,this.x,this.y,this.r,window.__nav.ang(e,this,s,a),14),K=window.__nav.rush(e,this);this.x+=Math.cos(o)*this.speed*t*K,this.y+=Math.sin(o)*this.speed*t*K,this.anim.play("move")}else this.anim.play("idle")}else this.anim.play("idle");this.stateT<=0&&s&&window.__nav.inRange(e,this,s)&&this.beginPattern(this.choosePattern(),s);break}case"windup":this.stateT-=t,this.stateT<=0&&this.fire(s);break;case"charge":{this.stateT-=t;let i=this.cfg.charge,a=this.x,o=this.y;if(this.x+=Math.cos(this.chargeDir)*i.speed*t,this.y+=Math.sin(this.chargeDir)*i.speed*t,Math.random()<t*40&&e.fx.burst(this.x,this.y-6,"#c58cff",1),!this.hitDone)for(let n of e.heroes)!n.dead&&At(this,n)&&(this.hitDone=!0,this.damageHero(n,i.mult),n.knock(this.chargeDir,60));I(e.map,this);let r=y(a,o,this.x,this.y)<i.speed*t*.3;(this.stateT<=0||r)&&this.endCharge(s,r);break}case"pdash":this.updPDash(t,s);break;case"prush":this.updPRush(t,s);break;case"recover":this.stateT-=t,this.anim.play("idle"),this.stateT<=0&&(this.state="idle",this.stateT=this.ph.gap/((this.aspd||1)*((this.cdMul||1)*(window.__dAs||1))));break;case"phaseshift":this.stateT-=t,Math.random()<t*20&&e.fx.burst(this.x+M(-8,8),this.y-M(0,22),"#c58cff",2),this.stateT<=0&&(this.immune=!1,this.state="idle",this.stateT=.6,this.dio||this.ra||this.setg||this.apep||this.spawnAdds(this.phase===1?[["skeleton",2]]:[["skeleton",2],["archer",1]],!0));break}I(e.map,this)}choosePattern(){if(this.phantom)return this.phantomChoose();if(this.ra){const c=window.__ra&&window.__ra.choose(this);if(c)return c}if(this.apep){const c=window.__apep&&window.__apep.choose(this);if(c)return c}if(this.setg){const c=window.__setgod&&window.__setgod.choose(this);if(c)return c}if(this.dio){const c=window.__dio&&window.__dio.choose(this);if(c)return c}if(this.clown){const c=window.__clown&&window.__clown.choose(this);if(c)return c}let t=this.game.enemies.filter(s=>!s.isBoss&&!s.isClone&&!s.isMirror&&s.state!=="dying").length,e=this.ph.patterns.filter(s=>s!==this.lastPattern);return t>=this.cfg.summon.maxAdds&&(e=e.filter(s=>s!=="summon")),e[Math.floor(Math.random()*e.length)]}beginPattern(t,e){if(this.phantom){this.lastPattern=t;this.pstep=0;this.chainLeft=t==="triple"?2:t==="rush"?(this.ph.passes||1)-1:0;this.callout(t);return this.windUp(t,e,1)}this.lastPattern=t;let s=this.ph;t==="slam"?this.chainLeft=0:t==="bolts"?this.chainLeft=s.volleys-1:t==="charge"?this.chainLeft=s.charges-1:t==="nova"&&(this.chainLeft=1,this.novaOffset=Math.random()*Math.PI),this.windUp(t,e,1)}windUp(t,e,s){this.game.events.emit("bossWindup",{pattern:t});let i=this.cfg,a=this.ph;this.pattern=t,this.windTotal=i[t].windup*a.windMul*s,this.state="windup",this.stateT=this.windTotal,this.hitDone=!1,this.teles=this.buildTelegraphs(t,e),this.tele=this.teles[0]||null,this.anim.play("attack",{restart:!0,duration:this.windTotal+.3})}buildTelegraphs(t,e){if(this.phantom)return this.phantomTele(t,e);if(this.ra&&window.__ra){const r=window.__ra.build(this,t,e);if(r)return r}if(this.apep&&window.__apep){const r=window.__apep.build(this,t,e);if(r)return r}if(this.setg&&window.__setgod){const r=window.__setgod.build(this,t,e);if(r)return r}if(this.dio&&window.__dio){const r=window.__dio.build(this,t,e);if(r)return r}if(this.clown&&window.__clown){const r=window.__clown.build(this,t,e);if(r)return r}let s=this.cfg,i=this.ph,a=this.game,o=[],r=e?b(this.x,this.y,e.x,e.y):0;if(t==="slam"){let n=a.heroes.filter(l=>!l.dead).sort((l,p)=>y(l.x,l.y,this.x,this.y)-y(p.x,p.y,this.x,this.y));for(let l=0;l<i.slams;l++){let p=n[l%n.length]||e,d=l>=n.length?22:0;o.push({kind:"circle",x:p.x+M(-d,d),y:p.y+M(-d,d),r:s.slam.radius+this.phase*2})}}else if(t==="charge")o.push({kind:"line",x:this.x,y:this.y-4,angle:r,length:s.charge.length,width:s.charge.width}),this.chargeDir=r;else if(t==="bolts"){let n=i.bolts,l=s.bolts.spread;for(let p=0;p<n;p++)o.push({kind:"line",x:this.x,y:this.y-10,angle:r+(p-(n-1)/2)*l,length:s.bolts.lineLen,width:4})}else if(t==="nova"){let n=s.nova.count;for(let l=0;l<n;l++)o.push({kind:"line",x:this.x,y:this.y-8,angle:this.novaOffset+l*Math.PI*2/n,length:s.nova.lineLen,width:5})}return o}fire(t){if(this.phantom&&this.phantomFire(t))return;if(this.ra&&window.__ra&&window.__ra.fire(this,t))return;if(this.apep&&window.__apep&&window.__apep.fire(this,t))return;if(this.setg&&window.__setgod&&window.__setgod.fire(this,t))return;if(this.dio&&window.__dio&&window.__dio.fire(this,t))return;if(this.clown&&window.__clown&&window.__clown.fire(this,t))return;this.game.events.emit("bossAttack",{pattern:this.pattern});let e=this.game,s=this.cfg,i=this.pattern;if(i==="slam"){for(let a of this.teles){for(let o of e.heroes)!o.dead&&y(o.x,o.y,a.x,a.y)<=a.r+o.r&&this.damageHero(o,s.slam.mult);e.fx.ring(a.x,a.y,"#ff5a5a",a.r+6,.35),e.fx.burst(a.x,a.y-2,"#ff8a6b",8)}e.camera.shake(3,.2),this.finish(s.slam.recover)}else if(i==="charge")this.state="charge",this.stateT=s.charge.duration,this.teles=[],this.tele=null,this.hitDone=!1,this.anim.play("move");else if(i==="bolts"){for(let a of this.teles)e.enemyProjectiles.spawn({x:this.x,y:this.y,angle:a.angle,speed:s.bolts.speed,range:s.bolts.range,atk:this.atk,mult:s.bolts.mult,hitR:3,kind:"orb",color:"#ff4a6a",glow:"#ffd0d8"});e.fx.ring(this.x,this.y-8,"#ff4a6a",20,.3),this.teles=[],this.tele=null,this.chainLeft>0?(this.chainLeft--,this.windUp("bolts",e.nearestHero(this.x,this.y),.55)):this.finish(.8)}else if(i==="summon")this.spawnAdds(this.phase>=2?[["skeleton",2],["archer",1]]:[["skeleton",2]],!1),this.teles=[],this.tele=null,this.finish(s.summon.recover);else if(i==="nova"){let a=s.nova.count;for(let o of this.teles)e.enemyProjectiles.spawn({x:this.x,y:this.y,angle:o.angle,speed:s.nova.speed,range:s.nova.range,atk:this.atk,mult:s.nova.mult,hitR:3,kind:"orb",color:"#c58cff",glow:"#f0dcff"});e.fx.ring(this.x,this.y,"#c58cff",40,.4),e.camera.shake(2,.2),this.teles=[],this.tele=null,this.chainLeft>0?(this.chainLeft--,this.novaOffset+=Math.PI/a,this.windUp("nova",t,.7)):this.finish(.9)}}endCharge(t,e){let s=this.cfg.charge;if(e&&(this.game.camera.shake(2,.15),this.game.fx.burst(this.x,this.y-8,"#e8d3a8",8)),this.chainLeft>0&&t&&!e){this.chainLeft--,this.windUp("charge",t,.55);return}this.finish(e?s.recover+.6:s.recover)}
rayLen(a,m){let x=this.x,y0=this.y,mp=this.game.map,d=0;for(;d<m;d+=6)if(mp.isSolidAtPixel(x+Math.cos(a)*d,y0+Math.sin(a)*d))break;return Math.max(0,d-10)}
bestDir(a,min){let b=a,bl=-1;for(const o of[0,.6,-.6,1.2,-1.2,1.9,-1.9,Math.PI]){const l=this.rayLen(a+o,min*2);if(l>=min)return a+o;if(l>bl){bl=l;b=a+o}}return b}
callout(t){const L={dash:"QUICK DASH!",triple:"TRIPLE STRIKE!",rush:"PHANTOM RUSH!"};this.game.fx.damageNumber(this.x,this.y-42,L[t]||"",t==="rush"?"#ff4a6a":"#ff9aa8",!0)}
phantomChoose(){const g=this.game,s=g.nearestHero(this.x,this.y),d=s?y(this.x,this.y,s.x,s.y):0,L=this.ph.patterns;let w=[];for(const p of L){let k=p==="triple"?(d<=75?3:0):p==="dash"?(d>45?3:1):2;p===this.lastPattern&&(k*=.15);k>0&&w.push([p,k])}if(!w.length)return L[0];let tot=w.reduce((a,b)=>a+b[1],0),r=Math.random()*tot;for(const[p,k]of w){if((r-=k)<=0)return p}return w[0][0]}
phantomTele(t,e){const c=this.cfg,g=this.game,o=[];let a=e?b(this.x,this.y,e.x,e.y):0;if(t==="dash"){const L=Math.min(c.dash.maxLen,(e?y(this.x,this.y,e.x,e.y):60)+10);a=this.bestDir(a,40);const l=Math.max(30,Math.min(L,this.rayLen(a,c.dash.maxLen)));this.pdir=a;this.pdist=l;o.push({kind:"line",x:this.x,y:this.y-2,angle:a,length:l,width:c.dash.width})}else if(t==="triple"){this.pdir=a;o.push({kind:"circle",x:this.x+Math.cos(a)*c.triple.reach,y:this.y+Math.sin(a)*c.triple.reach,r:c.triple.radius})}else if(t==="rush"){const al=g.heroes.filter(h=>!h.dead);let cx=e?e.x:this.x,cy=e?e.y:this.y;if(al.length){cx=al.reduce((q,h)=>q+h.x,0)/al.length;cy=al.reduce((q,h)=>q+h.y,0)/al.length}a=this.bestDir(b(this.x,this.y,cx,cy),90);const l=Math.max(60,this.rayLen(a,c.rush.len));this.pdir=a;this.pdist=l;o.push({kind:"line",x:this.x,y:this.y-2,angle:a,length:l,width:c.rush.width})}return o}
phantomFire(t){const g=this.game,c=this.cfg,p=this.pattern;if(p==="dash"){g.events.emit("bossAttack",{pattern:"charge"});this.state="pdash";this.stateT=this.pdist/c.dash.speed;this.teles=[];this.tele=null;this.hitDone=!1;this.ghostT=0;this.anim.play("move");return!0}
if(p==="rush"){g.events.emit("bossAttack",{pattern:"charge"});this.state="prush";this.stateT=this.pdist/c.rush.speed;this.teles=[];this.tele=null;this.rushHit.clear();this.ghostT=0;this.trailT=0;this.anim.play("move");g.camera.shake(2,.2);return!0}
if(p==="triple"){g.events.emit("bossAttack",{pattern:"slam"});const T=c.triple,k=this.pstep,z=this.teles[0];if(z){for(const h of g.heroes)!h.dead&&y(h.x,h.y,z.x,z.y)<=z.r+h.r&&this.damageHero(h,T.mults[k]);g.fx.ring(z.x,z.y,"#ff4a6a",z.r+6,.3);g.fx.slash(z.x,z.y-6,this.pdir,z.r,2.4,k===2?"#ffd0d8":"#ff4a6a",k===2?4:3);g.fx.burst(z.x,z.y-2,"#ff7a8a",6)}
this.x+=Math.cos(this.pdir)*T.lunge;this.y+=Math.sin(this.pdir)*T.lunge;I(g.map,this);this.pushGhost(.25);g.camera.shake(k===2?3:2,.15);this.teles=[];this.tele=null;
if(this.chainLeft>0){this.chainLeft--;this.pstep++;const s=g.nearestHero(this.x,this.y);s?this.windUp("triple",s,T.w2/T.windup):this.finish(T.recover)}else this.finish(T.recover);return!0}return!1}
pushGhost(life){const a=this.anim;this.ghosts.length<26&&this.ghosts.push({x:this.x,y:this.y,flip:!this.faceRight,at:a.t,n:a.name,fo:a.fpsOverride,t:life,life})}
ghostStep(t,tr){this.ghostT-=t;this.ghostT<=0&&(this.ghostT=.03,this.pushGhost(.34));if(tr){this.trailT-=t;this.trailT<=0&&(this.trailT=.04,this.trails.length<70&&this.trails.push({x:this.x,y:this.y,t:1.1,life:1.1}))}Math.random()<t*30&&this.game.fx.burst(this.x,this.y-8,"#ff4a6a",1)}
updPDash(t,s){const g=this.game,c=this.cfg.dash,x0=this.x,y0=this.y;this.stateT-=t;this.x+=Math.cos(this.pdir)*c.speed*t;this.y+=Math.sin(this.pdir)*c.speed*t;Math.cos(this.pdir)!==0&&(this.faceRight=Math.cos(this.pdir)>0);this.ghostStep(t,!1);let hit=!1;if(!this.hitDone)for(const n of g.heroes)!n.dead&&At(this,n)&&(this.hitDone=hit=!0,this.damageHero(n,c.mult),n.knock(this.pdir,70),g.fx.burst(n.x,n.y-6,"#ff4a6a",6),g.camera.shake(2,.15));I(g.map,this);const blk=y(x0,y0,this.x,this.y)<c.speed*t*.3;if(this.stateT<=0||blk||hit){g.fx.ring(this.x,this.y,"#ff4a6a",20,.3);const near=s&&y(this.x,this.y,s.x,s.y)<60;if(!blk&&near&&Math.random()<(this.ph.combo||0)){this.chainLeft=2;this.pstep=0;this.lastPattern="triple";this.callout("triple");this.windUp("triple",s,1)}else this.finish(c.recover)}}
updPRush(t,s){const g=this.game,c=this.cfg.rush,x0=this.x,y0=this.y;this.stateT-=t;this.x+=Math.cos(this.pdir)*c.speed*t;this.y+=Math.sin(this.pdir)*c.speed*t;Math.cos(this.pdir)!==0&&(this.faceRight=Math.cos(this.pdir)>0);this.ghostStep(t,!0);for(const n of g.heroes)!n.dead&&!this.rushHit.has(n)&&y(this.x,this.y,n.x,n.y)<this.r+n.r-1&&(this.rushHit.add(n),this.damageHero(n,c.mult),n.knock(this.pdir+Math.PI/2*(Math.random()<.5?1:-1),70),g.fx.burst(n.x,n.y-6,"#ff4a6a",6),g.camera.shake(2,.15));I(g.map,this);const blk=y(x0,y0,this.x,this.y)<c.speed*t*.3;if(this.stateT<=0||blk){g.fx.ring(this.x,this.y,"#ff4a6a",24,.35);if(this.chainLeft>0&&!blk){this.chainLeft--;const n=g.nearestHero(this.x,this.y);n?this.windUp("rush",n,c.w2/c.windup):this.finish(c.recover)}else this.finish(c.recover)}}
phantomTick(t){if(!this._ps){this._ps=1;this.maxHp=Math.round(this.maxHp*this.cfg.hpMul);this.hp=this.maxHp}for(let i=this.ghosts.length-1;i>=0;i--)(this.ghosts[i].t-=t)<=0&&this.ghosts.splice(i,1);for(let i=this.trails.length-1;i>=0;i--)(this.trails[i].t-=t)<=0&&this.trails.splice(i,1)}
drawPhantomGround(c){for(const q of this.trails){const f=q.t/q.life;c.globalAlpha=f*.4;c.fillStyle="#8a1228";c.beginPath();c.ellipse(Math.round(q.x),Math.round(q.y)+1,6*f+2,3*f+1,0,0,6.283);c.fill();c.globalAlpha=f*.5;c.fillStyle="#ff4a6a";c.fillRect(Math.round(q.x)-1,Math.round(q.y)-1,2,1)}c.globalAlpha=1;const a=this.anim,o={an:a.anim,t:a.t,f:a.fpsOverride};for(const q of this.ghosts){a.anim=a.set[q.n]||o.an;a.t=q.at;a.fpsOverride=q.fo;a.draw(c,q.x,q.y,{flip:q.flip,flash:.15,alpha:Math.max(0,q.t/q.life)*.5})}a.anim=o.an;a.t=o.t;a.fpsOverride=o.f;if(this.state==="windup"){const p=1-this.stateT/this.windTotal;c.strokeStyle="rgba(255,74,106,"+(.45+.4*Math.sin(p*40))+")";c.lineWidth=1;c.beginPath();c.ellipse(Math.round(this.x),Math.round(this.y)+1,12+p*8,(12+p*8)*.5,0,0,6.283);c.stroke()}}
spinStart(){const g=this.game,p=this.cfg.spin,S=this.sp,sg=6.28319/8;S.active=!0;S.resolved=!1;S.t=0;S.res=Math.floor(Math.random()*8);S.th0=0;const c=(S.res+.5+(Math.random()-.5)*.6)*sg;S.th1=-1.5708-c+6.28319*5;S.nextAt=S.clock+p.cd;S.log.push({start:S.clock,resolve:null,res:S.res,targets:[]});g.events.emit("cursedSpin",{phase:"start",boss:this});CSP.show(g,this);CSP.draw(0,-1);g.notify("CURSED SPIN!")}
spinResolve(){const g=this.game,p=this.cfg.spin,S=this.sp,L=S.log[S.log.length-1],al=g.heroes.filter(h=>!h.dead),k=S.res%4;let T=[];if(k===0)T=al;else if(k===1)T=g.player&&!g.player.dead?[g.player]:[];else if(k===2)T=al.length?[al[Math.floor(Math.random()*al.length)]]:[];else if(al.length)T=[al.reduce((a,h)=>h.hp>a.hp?h:a,al[0])];S.resolved=!0;L.resolve=S.clock;for(const h of T){if(h.dead)continue;const before=h.hp,loss=Math.floor(before*p.frac);if(loss<=0)continue;h.invuln=0;if(h.takeDamage(loss,this.x,this.y)){h.kx=h.ky=0;L.targets.push({id:h.id,before,after:h.hp,loss});g.fx.damageNumber(h.x,h.y-30,"CURSED -50%","#ff3b5c",!0);g.fx.ring(h.x,h.y,"#ff3b5c",26,.6);g.fx.ring(h.x,h.y,"#f2c14e",16,.4);g.fx.burst(h.x,h.y-8,"#f2c14e",14);g.fx.burst(h.x,h.y-8,"#ff3b5c",10)}}CSP.flash();g.camera.shake(4,.4);CSP.res.textContent=CSP.FULL[k]+" -50% HP";CSP.draw(S.th1,S.res);g.events.emit("cursedSpin",{phase:"resolve",boss:this,targets:L.targets})}
spinTick(t){const S=this.sp,p=this.cfg.spin;if(this.state==="dying"){S.active&&(S.active=!1,CSP.hide());return}if(this.state==="spawn")return;S.clock+=t;if(S.active){S.t+=t;if(S.t<p.dur){const f=S.t/p.dur,e=1-Math.pow(1-f,3);CSP.draw(S.th0+(S.th1-S.th0)*e,-1)}else{if(!S.resolved){if(this.game.chain.run>0)return;this.spinResolve()}if(S.t>=p.dur+p.hold){S.active=!1;CSP.hide()}}return}if(S.clock>=S.nextAt-1e-9&&this.state!=="phaseshift")this.spinStart()}
mirrorTick(t){const g=this.game,c=this.cfg.mirror,S=this.mir||(this.mir={clock:0,next:c.first,last:""});
if(this.state==="dying"||this.state==="spawn"||this.state==="phaseshift")return;S.clock+=t;if(S.clock<S.next)return;
S.next=S.clock+c.cd;if(g.enemies.filter(e=>e.isMirror&&e.state!=="dying").length>=c.max)return;this.doMirror()}
doMirror(){const g=this.game,S=this.mir,ids=["assassin","mage","healer"].filter(i=>i!==S.last),id=ids[Math.floor(Math.random()*ids.length)],d=_t[id],sc=g.waves.scale;S.last=id;
const sk=Se(id,d.color);Te["mirror_"+id]={...sk,tint:"rgba(197,140,255,0.38)",move:sk.walk,attack:sk.walk,hurt:{...sk.idle,fps:20},death:{...sk.idle,fps:5,loop:!1}};
const cfg={id:"mirror_"+id,mid:id,name:"Mirror "+d.name,sprite:"mirror_"+id,hp:Math.round(d.hp*2.2),atk:d.atk,def:d.def,speed:d.speed*.55,r:d.r+1,stagger:.25,superArmor:!1,attack:MCATK[id],ranged:MCRNG[id]};
let p=null;for(let n=0;n<14&&!p;n++){const a=Math.random()*Math.PI*2,r=24+Math.random()*16,px=this.x+Math.cos(a)*r,py=this.y+Math.sin(a)*r;G(g.map,px,py,8)&&(p={x:px,y:py})}
p||(p={x:this.x,y:this.y+22});const e=new MC(g,cfg,p.x,p.y,this);e.maxHp=e.hp=Math.round(e.maxHp*sc.hp);e.atk=Math.round(e.atk*sc.atk);g.enemies.push(e);
g.fx.ring(this.x,this.y,"#8fd0ff",44,.5);g.fx.ring(p.x,p.y,"#8fd0ff",18,.6);g.fx.burst(p.x,p.y-8,"#c58cff",12);
g.fx.damageNumber(this.x,this.y-42,"MIRROR!","#8fd0ff",!0);g.notify("Boss meniru "+d.name+"!")}
splitTick(t){const g=this.game,c=this.cfg.split,S=this.spl||(this.spl={clock:0,next:c.cd,pend:0});if(this.state==="dying"||this.state==="spawn"||this.state==="phaseshift")return;S.clock+=t;if(S.pend>0&&g.chain.run<=0){S.pend--;this.sureHit()}if(S.clock<S.next)return;S.next=S.clock+c.cd;if(1+g.enemies.filter(e=>e.isClone&&e.state!=="dying").length>=c.max)return;this.doSplit()}doSplit(){const g=this.game,c=this.cfg.split,S=this.spl;let p=null;for(let n=0;n<14&&!p;n++){const a=Math.random()*Math.PI*2,d=22+Math.random()*16,x=this.x+Math.cos(a)*d,y=this.y+Math.sin(a)*d;G(g.map,x,y,8)&&(p={x,y})}p||(p={x:this.x,y:this.y+20});const e=g.spawnEnemy(c.clone,p.x,p.y);e.isClone=!0;g.fx.ring(this.x,this.y,"#ff3b5c",44,.5);g.fx.ring(p.x,p.y,"#ff3b5c",16,.5);g.fx.burst(p.x,p.y-8,"#ff3b5c",10);g.notify("Blood Fiend membelah diri!");S.pend++}sureHit(){const g=this.game,c=this.cfg.split;let h=g.player;(!h||h.dead)&&(h=g.nearestHero(this.x,this.y));if(!h||h.dead)return;h.invuln=0;this.damageHero(h,c.mult);g.fx.ring(h.x,h.y,"#ff3b5c",24,.45);g.fx.slash(h.x,h.y-6,b(this.x,this.y,h.x,h.y),18,2.6,"#ff3b5c",4);g.fx.damageNumber(h.x,h.y-30,"SURE HIT","#ff3b5c",!0)}finish(t){this.state="recover",this.stateT=t*(.8+.2*this.ph.windMul)/((this.cdMul||1)*(window.__dAs||1)),this.teles=[],this.tele=null,this.pattern=null}spawnAdds(t,e){let s=this.game;for(let[i,a]of t)for(let o=0;o<a;o++){let r=null;for(let n=0;n<12&&!r;n++){let l=Math.random()*Math.PI*2,p=26+Math.random()*18,d=this.x+Math.cos(l)*p,x=this.y+Math.sin(l)*p;G(s.map,d,x,7)&&(r={x:d,y:x})}r||(r={x:this.x,y:this.y+20}),s.spawnEnemy(i,r.x,r.y),s.fx.ring(r.x,r.y,"#c58cff",14,.5)}e||s.fx.ring(this.x,this.y,"#c58cff",36,.5),s.notify("Minion dipanggil!")}damageHero(t,e){t.takeDamage($(this.atk,t.def,e),this.x,this.y)}drawGround(t){this.phantom&&this.drawPhantomGround(t);this.voidR&&window.__voidReaper&&window.__voidReaper.ground(t,this);this.voidR&&window.__domainSanity&&window.__domainSanity.ground(t,this);this.clown&&window.__clown&&window.__clown.ground(t,this);this.dio&&window.__dio&&window.__dio.ground(t,this);this.ra&&window.__ra&&window.__ra.ground(t,this);this.setg&&window.__setgod&&window.__setgod.ground(t,this);this.apep&&window.__apep&&window.__apep.ground(t,this);if(this.drawShadow(t,12,4),window.__bossCards&&window.__bossCards.draw(t,this),this.state==="windup"){let e=1-this.stateT/this.windTotal;for(let s of this.teles)me(t,s,e);this.pattern==="summon"&&(t.strokeStyle=`rgba(197,140,255,${.4+.4*Math.sin(e*30)})`,t.beginPath(),t.ellipse(Math.round(this.x),Math.round(this.y)+1,14+e*24,(14+e*24)*.5,0,0,Math.PI*2),t.stroke())}else if(this.state==="phaseshift"){let e=1-this.stateT/Ct;t.strokeStyle=`rgba(197,140,255,${.9-e*.5})`,t.beginPath(),t.ellipse(Math.round(this.x),Math.round(this.y)+1,18+e*34,(18+e*34)*.5,0,0,Math.PI*2),t.stroke()}this.phase>=2&&this.state!=="dying"&&(t.strokeStyle=`rgba(255,70,90,${.45+.25*Math.sin(this.game.time*8)})`,t.beginPath(),t.ellipse(Math.round(this.x),Math.round(this.y)+1,15,6,0,0,Math.PI*2),t.stroke())}draw(t){E(this,"mark")&&(t.fillStyle="#c58cff",t.fillRect(Math.round(this.x)-2,Math.round(this.y)-64,4,4),t.fillStyle="#f0dcff",t.fillRect(Math.round(this.x)-1,Math.round(this.y)-63,2,2));let e=1,s=0;this.state==="spawn"&&(e=.15+.85*(1-this.stateT/this.spawnT)),this.state==="dying"&&(e=Math.max(0,this.fade)),this.state==="phaseshift"?s=Math.round(Math.sin(this.game.time*60)*1):this.state==="windup"&&this.pattern==="summon"&&(s=Math.round(Math.sin(this.game.time*40)*.5)),(this.apep&&window.__apep&&window.__apep.sprite(t,this,e,s)||this.setg&&window.__setgod&&window.__setgod.sprite(t,this,e,s)||this.ra&&window.__ra&&window.__ra.sprite(t,this,e,s)||this.dio&&window.__dio&&window.__dio.sprite(t,this,e,s)||window.__bossVis&&window.__bossVis.draw(t,this,e,s)||this.anim.draw(t,this.x+s,this.y,{flip:!this.faceRight,flash:this.immune&&this.state==="phaseshift"?.35+.25*Math.sin(this.game.time*20):this.flash,alpha:e})),this.voidR&&window.__voidReaper&&window.__voidReaper.body(t,this,e),this.clown&&window.__clown&&window.__clown.body(t,this,e),this.dio&&window.__dio&&window.__dio.body(t,this,e),this.ra&&window.__ra&&window.__ra.body(t,this,e),this.setg&&window.__setgod&&window.__setgod.body(t,this,e),this.apep&&window.__apep&&window.__apep.body(t,this,e)}},rs=Object.freeze([]);window.__towerDeps={Enemy:et,tick:X,walkable:G,coinValue:ge};var Rt=[{title:"Wave 1",groups:[{type:"skeleton",count:4}]},{title:"Wave 2",groups:[{type:"skeleton",count:4},{type:"archer",count:2,delay:1.5},{type:"skeletonMage",count:1,delay:3}]},{title:"Wave 3",groups:[{type:"skeleton",count:3},{type:"warrior",count:2},{type:"archer",count:2,delay:2},{type:"skeletonTank",count:1,delay:1},{type:"skeletonMage",count:1,delay:3.5}]},{title:"Wave 4",groups:[{type:"warrior",count:3},{type:"archer",count:3,delay:1.5},{type:"skeleton",count:3,delay:3},{type:"skeletonTank",count:1,delay:.5},{type:"skeletonMage",count:2,delay:4}]}],LEVELS=[{hp:1,atk:1,cnt:1,boss:1500},{hp:1.15,atk:1.1,cnt:1.2,boss:2250},{hp:1.3,atk:1.2,cnt:1.35,boss:3000},{hp:1.45,atk:1.3,cnt:1.5,boss:3750},{hp:1.6,atk:1.4,cnt:1.65,boss:4500},{hp:1.75,atk:1.5,cnt:1.8,boss:5250},{hp:1.9,atk:1.6,cnt:1.95,boss:6000},{hp:2.05,atk:1.7,cnt:2.1,boss:6750},{hp:2.2,atk:1.8,cnt:2.25,boss:7500},{hp:2.35,atk:1.9,cnt:2.4,boss:8250}],Pt={id:"placeholderBoss",spawnTile:{x:16,y:5},introDelay:3.2},Lt=class{constructor(t){this.game=t,this.reset()}reset(){this.level=1,this.index=-1,this.state="delay",this.timer=1.2,this.queue=[],this.clock=0}get total(){return Rt.length+1}get scale(){const s=LEVELS[this.level-1];return window.__difficulty?window.__difficulty.apply(s):s}get waveNumber(){return Math.min(Rt.length,Math.max(1,this.index+1))}get done(){return this.state==="done"}get inBoss(){return this.state==="bossDelay"||this.state==="boss"||this.state==="reward"||this.state==="levelClear"||this.state==="done"}get maxLv(){const M=window.__mode;return M&&M.mode==="random"?M.rounds:LEVELS.length}get label(){return`${(window.__mode&&window.__mode.mode==="random")?"Ronde":"Lv"} ${this.level}/${this.maxLv} \u00b7 `+(this.inBoss?`Wave ${this.total}/${this.total} BOSS`:`Wave ${this.waveNumber}/${this.total}`)}finish(){this.state="done"}bossDefeated(){this.level>=this.maxLv?this.state="reward":(this.state="levelClear",this.timer=3.2)}update(t){let e=this.game;switch(this.state){case"delay":this.timer-=t,this.timer<=0&&this.spawnWave();break;case"active":{this.clock+=t;for(let s=this.queue.length-1;s>=0;s--)this.queue[s].t<=this.clock&&(this.spawnOne(this.queue[s].type),this.queue.splice(s,1));this.queue.length===0&&e.enemies.length===0&&this.waveCleared();break}case"bossDelay":this.timer-=t,this.timer<=0&&this.spawnBoss();break;case"levelClear":this.timer-=t,this.timer<=0&&!e.boss&&this.nextLevel();break;default:break}}nextLevel(){let t=this.game;this.level++,this.index=-1,this.state="delay",this.timer=2.4,this.queue.length=0,this.clock=0,t.enemyProjectiles.clear(),t.events.emit("levelStart",{level:this.level}),t.notify(`Level ${this.level}`)}spawnWave(){this.game.events.emit("waveStart",{index:this.index+2});let t=this.game,e=Rt[++this.index];this.state="active",this.clock=0,this.queue.length=0,t.notify(`Lv ${this.level} - ${e.title}`);if(this.index===Rt.length-1&&window.__spawnTower&&window.__spawnTower.begin(t,this.level))return;for(let s of e.groups)for(let i=0,c=Math.max(1,Math.round(s.count*this.scale.cnt));i<c;i++)this.queue.push({t:(s.delay||0)+i*.25,type:s.type})}spawnOne(t){let e=this.pickSpawnPoint();this.game.spawnEnemy(t,e.x,e.y),this.game.fx.ring(e.x,e.y,"#c58cff",12,.5)}waveCleared(){this.game.events.emit("waveClear");let t=this.game;t.stats.wavesCleared=(this.level-1)*Rt.length+this.index+1,t.rewards.onWaveCleared(this.index),this.index>=Rt.length-1?(this.state="bossDelay",this.timer=Pt.introDelay,t.notify("Gerbang boss terbuka...")):(this.state="delay",this.timer=2.4,t.notify("Wave cleared"))}spawnBoss(){let t=this.game,e=16,l=this.scale;this.state="boss";let s=new It(t,Pt.id,t.dungeon.bossSpawn.x,t.dungeon.bossSpawn.y);s.name=(window.__mode&&window.__mode.mode==="random")?s.cfg.name:`Boss Level ${this.level}`,s.maxHp=s.hp=l.boss,s.baseAtk=Math.round(s.baseAtk*(l.batk!=null?l.batk:l.atk)),l.bm&&(s.def=s.def_=Math.round(s.def*l.bm)),s.applyPhase(),t.events.emit("bossIntro",{name:s.name,level:this.level}),t.enemies.push(s),t.boss=s,t.fx.ring(s.x,s.y,"#c58cff",60,1.2),t.camera.shake(3,.6),t.notify(`BOSS: ${s.name}`)}pickSpawnPoint(){return window.__nav.spawnPoint(this.game)}};var ns={assassin:{back:16,side:-20},mage:{back:26,side:22},healer:{back:36,side:-8},support:{back:8,side:36},gilgamesh:{back:46,side:16}},_nh2=(ns.seele=ns.assassin,ns.bronya=ns.support,yt.seele=1,yt.bronya=0,MCATK.seele=MCATK.assassin,MCRNG.seele=null,MCATK.bronya=MCATK.mage,MCRNG.bronya=MCRNG.mage),Dt=class{constructor(t){this.game=t,this.fx=0,this.fy=-1}reset(){this.fx=0,this.fy=-1}update(t,e){if(!e)return;let s=Math.hypot(e.vx,e.vy);if(s>14){this.fx=B(this.fx,e.vx/s,3,t),this.fy=B(this.fy,e.vy/s,3,t);let i=Math.hypot(this.fx,this.fy)||1;this.fx/=i,this.fy/=i}}slot(t,e,s={x:0,y:0}){let i=ns[t.id]||{back:24,side:0},a=-this.fy,o=this.fx,r=this.game.map;for(let n=1;n>=.25;n-=.25){let l=e.x-this.fx*i.back*n+a*i.side*n,p=e.y-this.fy*i.back*n+o*i.side*n;if(G(r,l,p,t.r))return s.x=l,s.y=p,s}return s.x=e.x,s.y=e.y,s}};var Ne={Digit1:0,Digit2:1,Digit3:2,Digit4:3,Numpad1:0,Numpad2:1,Numpad3:2,Numpad4:3},Ot=class{constructor(t){this.party=t}handleInput(t){t.wasPressed("KeyQ")&&this.party.cycle(-1),t.wasPressed("KeyE")&&this.party.cycle(1);for(let e in Ne)t.wasPressed(e)&&this.party.switchTo(Ne[e])}};var Ht=class extends J{constructor(t,e){let s=_t[e];super(0,0,s.r),this.game=t,this.id=e,this.data=s,this.name=s.name,this.maxHp=this.hp=s.hp,this.atk=s.atk,this.def=s.def,this.speed=s.speed,this.vx=0,this.vy=0,this.aim=-Math.PI/2,this.moving=!1,this.atkState=null,this.attackCd=0,this.comboIdx=-1,this.comboTimer=0,this.healCd=0,this.castT=0,this.walkT=0,this.skCd=0,this.energy=60,this.maxEnergy=100,this.ult=0,this.swCd=0,this.regen=e==="healer"?9:7,this.dashT=0,this.dashDir=0,this.dashV=0,this.dashKind="",this.dodgeCd=0,this.rushHit=new Set,this.trail=[],this.noteT=0,this.ai=null,this.anim=new Z(Se(e,s.color),t.assets)}get isPlayer(){return this.game.player===this}get skillCd(){return this.id==="healer"?this.healCd:this.skCd}get skillMax(){return this.id==="healer"?this.data.heal.cd:O[this.id].cd}tickSystems(t){if(X(this,t),!this.dead){this.skCd=Math.max(0,this.skCd-t),this.dodgeCd=Math.max(0,this.dodgeCd-t),this.noteT=Math.max(0,this.noteT-t),this.energy=Math.min(this.maxEnergy,this.energy+this.regen*t);for(let e=this.trail.length-1;e>=0;e--)this.trail[e].t-=t,this.trail[e].t<=0&&this.trail.splice(e,1);this.dashT>0&&(this.dashT-=t,this.trail.push({x:this.x,y:this.y,t:.25,flip:!this.faceRight}),this.dashKind==="rush"&&this.rushStep(),this.dashT<=0&&(this.dashKind=""))}}update(t,e){let s=this.game;if(this.tickSystems(t),this.invuln=Math.max(0,this.invuln-t),this.flash=Math.max(0,this.flash-t*6),this.attackCd=Math.max(0,this.attackCd-t),this.comboTimer=Math.max(0,this.comboTimer-t),this.healCd=Math.max(0,this.healCd-t),this.castT=Math.max(0,this.castT-t),this.dead)return;e.dodge&&this.dashT<=0&&this.dodgeCd<=0&&s.chain.run<=0&&this.startDodge(e);let i=this.atkState?this.data.attack.moveSlow??.4:1,a=e.moveX,o=e.moveY;this.dashT>0?(this.vx=Math.cos(this.dashDir)*this.dashV,this.vy=Math.sin(this.dashDir)*this.dashV):(this.vx=B(this.vx,a*this.speed*i,24,t),this.vy=B(this.vy,o*this.speed*i,24,t)),this.x+=this.vx*t,this.y+=this.vy*t,this.stepKnockback(t),I(s.map,this),this.moving=Math.hypot(this.vx,this.vy)>8,(a!==0||o!==0)&&(this.aim=Math.atan2(o,a)),Math.abs(a)>.2&&(this.faceRight=a>0),e.skill&&this.castSkill(e),e.attack&&!this.atkState&&this.attackCd<=0&&this.dashT<=0&&this.startAttack(e),this.atkState&&this.updateAttack(t),this.walkT+=t*(this.moving?1:0),this.anim.play(this.moving?"walk":"idle"),this.anim.update(t)}startDodge(t){this.game.events.emit("dodge",this);let e=t.moveX||t.moveY?Math.atan2(t.moveY,t.moveX):this.aim;this.dashKind="dodge",this.dashDir=e,this.dashV=235,this.dashT=.2,this.dodgeCd=Tt,this.invuln=Math.max(this.invuln,.32),this.atkState=null,Math.cos(e)!==0&&(this.faceRight=Math.cos(e)>0),this.game.fx.burst(this.x,this.y-2,"#d9cfe8",5)}aimFor(t,e,s){let i=t&&t.aim!==void 0?t.aim:t&&(t.moveX||t.moveY)?Math.atan2(t.moveY,t.moveX):this.aim,a=null,o=e;for(let r of this.game.enemies){if(!r.targetable)continue;let n=Math.hypot(r.x-this.x,r.y-this.y);n<o&&Math.abs(ht(i,b(this.x,this.y,r.x,r.y)))<s&&(o=n,a=r)}return a?b(this.x,this.y,a.x,a.y):i}castSkill(t){let e=this.game,s=O[this.id];if(this.dead||this.dashT>0||e.chain.run>0)return!1;if(this.id==="gilgamesh")return window.__gilMech?window.__gilMech.cast(e,this,t):!1;if(this.id==="healer"){if(this.healCd>0||this.energy<s.cost)return!1;let i=t.healTarget||e.party.healTargetFor(this);return i?this.castHeal(i):(this.isPlayer&&this.noteT<=0&&(this.noteT=.8,e.fx.damageNumber(this.x,this.y-18,"HP penuh","#7dffa8")),!1)}return this.skCd>0||this.energy<s.cost?!1:(this.energy-=s.cost,this.skCd=s.cd,this.atkState=null,this.castT=.3,this.id==="assassin"||this.id==="seele"?this.skillRush(t):this.id==="mage"?this.skillBurst(t):this.skillCommand(),!0)}skillRush(t){this.game.events.emit("skill",{hero:this,id:"assassin"});let e=this.aimFor(t,110,1.6);this.aim=e,Math.cos(e)!==0&&(this.faceRight=Math.cos(e)>0),this.dashKind="rush",this.dashDir=e,this.dashV=340,this.dashT=.2,this.rushHit.clear(),this.invuln=Math.max(this.invuln,.25),this.game.fx.burst(this.x,this.y-6,"#ff6b5e",6)}rushStep(){let t=this.game;for(let e of t.enemies)!e.targetable||this.rushHit.has(e)||Math.hypot(e.x-this.x,e.y-this.y)<=this.r+e.r+7&&(this.rushHit.add(e),t.damageEnemy(e,this,2.2,150,this.dashDir),t.fx.slash(e.x,e.y-6,this.dashDir,16,2.6,"#ff8a7a",3),t.hitStop=Math.max(t.hitStop,.05),t.camera.shake(2,.12))}skillBurst(t){this.game.events.emit("skill",{hero:this,id:"mage"});let e=this.game,s=null,i=120;for(let n of e.enemies){if(!n.targetable)continue;let l=Math.hypot(n.x-this.x,n.y-this.y);l<i&&(i=l,s=n)}let a=this.aimFor(t,120,1.6),o=s?s.x:this.x+Math.cos(a)*40,r=s?s.y:this.y+Math.sin(a)*40;this.aim=b(this.x,this.y,o,r),this.faceRight=o>=this.x,e.fx.ring(o,r,"#ff9a3c",34,.45),e.fx.ring(o,r,"#ffe08a",20,.3),e.fx.burst(o,r-6,"#ff9a3c",12);for(let n of e.enemies)n.targetable&&Math.hypot(n.x-o,n.y-r)<=34+n.r&&e.damageEnemy(n,this,2.4,130,b(o,r,n.x,n.y));e.camera.shake(2,.15),e.hitStop=Math.max(e.hitStop,.04)}skillCommand(){this.game.events.emit("skill",{hero:this,id:"support"});let t=this.game;for(let e of t.heroes)e.dead||(Y(e,"atk",8),t.fx.ring(e.x,e.y,"#c58cff",16,.4),t.fx.damageNumber(e.x,e.y-18,"ATK+","#c58cff"));t.chain.add(6)}castHeal(t){let e=this.data.heal;return!e||this.dead||t.dead||this.healCd>0||this.energy<O.healer.cost?!1:(this.energy-=O.healer.cost,this.healCd=e.cd,this.castT=.3,this.aim=b(this.x,this.y,t.x,t.y),Math.abs(t.x-this.x)>1&&(this.faceRight=t.x>this.x),this.game.events.emit("skill",{hero:this,id:"healer",target:t}),(this.ult=Math.min(100,this.ult+10),t.receiveHeal(Math.max(1,Math.round(t.maxHp*e.amount)))),this.game.fx.ring(this.x,this.y,e.color,12,.3),!0)}receiveHeal(t,{silentChain:e=!1}={}){if(this.dead)return 0;let s=Math.min(t,this.maxHp-this.hp);if(s<=0)return 0;this.hp+=s;let i=this.game;return e||i.chain.add(s*.4),i.fx.damageNumber(this.x,this.y-16,`+${s}`,"#7dffa8"),i.fx.ring(this.x,this.y,"#7dffa8",14,.4),i.fx.burst(this.x,this.y-8,"#7dffa8",4),i.stats.healed+=s,s}startAttack(t){let e=this.game,s=this.data.attack,i;if(t.aim!==void 0)i=t.aim;else{i=t.moveX!==0||t.moveY!==0?Math.atan2(t.moveY,t.moveX):this.aim;let a=s.assist||{range:56,cone:1.3},o=null,r=a.range;for(let n of e.enemies){if(!n.targetable)continue;let l=Math.hypot(n.x-this.x,n.y-this.y);l<r&&Math.abs(ht(i,b(this.x,this.y,n.x,n.y)))<a.cone&&(o=n,r=l)}o&&(i=b(this.x,this.y,o.x,o.y))}if(this.aim=i,Math.cos(i)!==0&&(this.faceRight=Math.cos(i)>0),s.type==="melee"){this.comboIdx=this.comboTimer>0?(this.comboIdx+1)%s.combo.length:0;let a=s.combo[this.comboIdx];this.atkState={t:0,hit:!1,dir:i,c:a},this.attackCd=a.dur*.85,this.comboTimer=a.dur+Ce,this.knock(i,a.lunge)}else this.comboIdx=0,this.atkState={t:0,hit:!1,dir:i,c:s},this.attackCd=s.cd}updateAttack(t){let e=this.atkState;e.t+=t,!e.hit&&e.t>=(e.c.windup??Ae)&&(e.hit=!0,this.data.attack.type==="melee"?this.performMelee(e):this.performRanged(e)),e.t>=e.c.dur&&(this.atkState=null)}performMelee(t){this.game.events.emit("swing",{combo:this.comboIdx,hero:this});let e=this.game,s=t.c,i=this.x+Math.cos(t.dir)*5,a=this.y-5+Math.sin(t.dir)*5;e.fx.slash(i,a,t.dir,s.range*.85,s.arc,this.comboIdx===2?"#ffd27a":"#ffffff",this.comboIdx===2?4:3);let o=0;for(let r of e.enemies)r.targetable&&Le(this.x,this.y,t.dir,s.range,s.arc/2,r)&&(e.damageEnemy(r,this,s.mult,s.kb,b(this.x,this.y,r.x,r.y)),o++);o&&(e.hitStop=Math.max(e.hitStop,this.comboIdx===2?.075:.04),e.camera.shake(this.comboIdx===2?2:1,.12))}performRanged(t){this.game.events.emit("shoot",{hero:this});let e=this.game,s=t.c,i=this.x+Math.cos(t.dir)*6,a=this.y+Math.sin(t.dir)*6;e.projectiles.spawn({x:i,y:a,angle:t.dir,speed:s.speed,range:s.range,owner:this,mult:s.mult,kb:s.kb,color:s.color,glow:s.glow,hitR:s.hitR,splash:s.splash}),e.fx.burst(i,a-6,s.color,3)}takeDamage(t,e,s){if(this.dead||this.invuln>0||this.game.chain.run>0)return!1;this.hp=Math.max(0,this.hp-t),this.invuln=.8,this.flash=1,this.knock(b(e,s,this.x,this.y),110),this.atkState=null;let i=this.game;return i.stats.damageTaken+=t,i.fx.damageNumber(this.x,this.y-16,t,"#ff6b5e",!0),i.fx.burst(this.x,this.y-6,"#ff6b5e",5),i.camera.shake(this.isPlayer?3:1.5,.2),i.events.emit("heroHurt",{hero:this,dmg:t}),this.hp<=0&&(this.dead=!0,i.events.emit("heroDown",this),i.stats.ko++,i.notify(`${this.name} jatuh!`)),!0}drawTrail(t){for(let e of this.trail)this.anim.draw(t,e.x,e.y,{flip:e.flip,flash:.6,alpha:Math.max(0,e.t/.25)*.5});t.globalAlpha=1,!this.dead&&E(this,"atk")&&(t.strokeStyle="#c58cff",t.lineWidth=1,t.beginPath(),t.ellipse(Math.round(this.x),Math.round(this.y)+1,8,3.5,0,0,Math.PI*2),t.stroke())}drawGround(t){if(this.drawTrail(t),this.drawShadow(t,5,2),!this.dead&&(t.globalAlpha=this.isPlayer?.9:.5,t.strokeStyle=this.data.color,t.lineWidth=1,t.beginPath(),t.ellipse(Math.round(this.x),Math.round(this.y)+1,6,2.5,0,0,Math.PI*2),t.stroke(),t.globalAlpha=1,this.isPlayer)){let e=.6+.4*Math.sin(this.game.time*6);t.strokeStyle=`rgba(242,193,78,${e})`,t.lineWidth=1,t.beginPath(),t.ellipse(Math.round(this.x),Math.round(this.y)+1,9,4,0,0,Math.PI*2),t.stroke()}}drawCastFx(t){let e=this.data.color;if(this.castT>0){let s=this.castT/.3;t.fillStyle=e;for(let i=0;i<6;i++){let a=this.game.time*9+i*Math.PI/3,o=9+(1-s)*4;t.globalAlpha=.4+.6*s,t.fillRect(Math.round(this.x+Math.cos(a)*o),Math.round(this.y-6+Math.sin(a)*o*.5),2,2)}t.globalAlpha=1}if(!this.dead&&E(this,"atk")){t.fillStyle="#ffd36b";let s=this.game.time*4;t.fillRect(Math.round(this.x+Math.cos(s)*8),Math.round(this.y-14+Math.sin(s*1.3)*3),1,2),t.fillRect(Math.round(this.x+Math.cos(s+3.14)*8),Math.round(this.y-10+Math.sin(s*1.3+2)*3),1,2)}}draw(t){if(this.dead){t.save(),t.globalAlpha=.55,t.translate(Math.round(this.x),Math.round(this.y)),t.rotate(this.faceRight?-Math.PI/2:Math.PI/2),this.anim.draw(t,0,4,{flip:!this.faceRight,flash:0,alpha:1}),t.restore(),t.globalAlpha=1;return}let e=this.moving?-Math.round(Math.abs(Math.sin(this.walkT*14))*1.5):0,s=0,i=e;this.atkState&&(s=Math.round(Math.cos(this.atkState.dir)*2),i+=Math.round(Math.sin(this.atkState.dir)*1.5)),this.castT>0&&(i-=1);let a=this.invuln>0&&Math.floor(this.invuln*14)%2===0;if(this.anim.draw(t,this.x+s,this.y+i,{flip:!this.faceRight,flash:this.flash,alpha:a?.45:1}),t.globalAlpha=1,this.drawCastFx(t),window.__skinFx&&window.__skinFx(t,this,this.x+s,this.y+i),window.__traps.heroFx(t,this,this.x+s,this.y+i),!this.dead&&!this.isPlayer&&this.hp<this.maxHp){let o=Math.round(this.x-6),r=Math.round(this.y-21);t.fillStyle="#120b1e",t.fillRect(o-1,r-1,14,4),t.fillStyle=this.hpRatio<.3?"#ff7b4a":"#6fd36a",t.fillRect(o,r,Math.round(12*this.hpRatio),2)}}};var L=Object.freeze({IDLE:"idle",FOLLOW:"follow",ATTACK:"attack",RETREAT:"retreat",HEAL:"heal",DODGE:"dodge"}),ls=.12,ps=230,ds=2.6,Bt=class{constructor(t,e){this.hero=t,this.game=e,this.cfg=t.data.ai,this.slot={x:t.x,y:t.y},this.reset()}reset(){this.state=L.IDLE,this.target=null,this.healTarget=null,this.decideT=0,this.cautious=!1,this.strafeSign=Math.random()<.5?-1:1,this.strafeT=1,this.stuckT=0,this.avoidT=0,this.avoidSign=1,this.px=this.hero.x,this.py=this.hero.y,this.progT=0,this.nearD=1/0,this.nearE=null}nearestEnemy(t,e,s=1/0){let i=null,a=s;for(let o of this.game.enemies){if(!o.targetable)continue;let r=y(t,e,o.x,o.y);r<a&&(a=r,i=o)}return i?{e:i,d:a}:null}hasLOS(t,e,s,i){let a=this.game.map,o=y(t,e,s,i),r=Math.ceil(o/6);for(let n=1;n<r;n++){let l=n/r;if(a.isSolidAtPixel(t+(s-t)*l,e+(i-e)*l))return!1}return!0}pickTarget(t){let e=this.hero,s=this.cfg,i=null,a=-1/0;for(let o of this.game.enemies){if(!o.targetable)continue;let r=y(e.x,e.y,o.x,o.y);if(r>s.engage||y(t.x,t.y,o.x,o.y)>s.leash+30)continue;let n=-r;s.priority==="strongest"&&(n=o.maxHp*.5-r),o===this.target&&(n+=12),n>a&&(a=n,i=o)}return i}pickHealTarget(t){let e=null,s=t;for(let i of this.game.heroes)i.dead||i.hpRatio<s&&(s=i.hpRatio,e=i);return e}threatEscape(){let t=this.hero;for(let e of this.game.enemies)for(let s of e.telegraphs)if(s.kind==="circle"){let i=y(t.x,t.y,s.x,s.y);if(i<s.r+t.r+5)return i>.5?b(s.x,s.y,t.x,t.y):Math.random()*Math.PI*2}else{let i=t.x-s.x,a=t.y-s.y,o=Math.cos(-s.angle),r=Math.sin(-s.angle),n=i*o-a*r,l=i*r+a*o;if(n>-6&&n<s.length+6&&Math.abs(l)<s.width/2+t.r+4)return s.angle+(l>=0?Math.PI/2:-Math.PI/2)}for(let e of this.game.enemyProjectiles.list){let s=t.x-e.x,i=t.y-e.y,a=e.vx*e.vx+e.vy*e.vy;if(a<1)continue;let o=(s*e.vx+i*e.vy)/a;if(o<0||o>.6)continue;let r=e.x+e.vx*o-t.x,n=e.y+e.vy*o-t.y;if(Math.hypot(r,n)<t.r+e.hitR+5){let l=Math.atan2(e.vy,e.vx),p=s*-e.vy+i*e.vx>=0?1:-1;return l+p*(Math.PI/2)}}return null}steer(t){let e=this.hero,s=this.game.map,i=9+e.r,a=this.avoidT>0?[0,this.avoidSign*.6,this.avoidSign*1.2,this.avoidSign*1.9,-this.avoidSign*.6,-this.avoidSign*1.2]:[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4];for(let o of a){let r=t+o;if(G(s,e.x+Math.cos(r)*i,e.y+Math.sin(r)*i,e.r*.8)&&!window.__traps.avoid(e.x+Math.cos(r)*i,e.y+Math.sin(r)*i,e.x,e.y))return r}return t}moveTo(t,e,s,i=1){let a=this.steer(window.__nav.angXY(this.game,this.hero,e,s,b(this.hero.x,this.hero.y,e,s)));t.moveX=Math.cos(a)*i,t.moveY=Math.sin(a)*i}moveAway(t,e,s,i,a,o){let r=this.hero,n=r.x-e,l=r.y-s,p=Math.hypot(n,l)||1;if(n/=p,l/=p,o>0){let x=i-r.x,v=a-r.y,_=Math.hypot(x,v)||1;n+=x/_*o,l+=v/_*o}let d=this.steer(Math.atan2(l,n));t.moveX=Math.cos(d),t.moveY=Math.sin(d)}warpToSlot(){let t=this.hero,e=this.game.fx;e.burst(t.x,t.y-6,t.data.color,4),t.x=this.slot.x,t.y=this.slot.y,t.vx=t.vy=t.kx=t.ky=0,e.burst(t.x,t.y-6,t.data.color,4),this.stuckT=0,this.avoidT=0}decide(t){let e=this.hero,s=this.cfg,i=e.hpRatio;s.retreatHp&&(i<s.retreatHp?this.cautious=!0:i>s.retreatHp+.2&&(this.cautious=!1)),this.target=this.pickTarget(t);let a=this.nearestEnemy(e.x,e.y,140);this.nearD=a?a.d:1/0,this.nearE=a?a.e:null;let o=s.keepMin&&a&&a.d<s.keepMin&&s.style!=="melee",r=this.cautious&&a&&a.d<(s.style==="melee"?60:95);if(o||r){this.state=L.RETREAT;return}if(e.data.heal){let n=!a||a.d>110,l=this.pickHealTarget(n?s.calmHealBelow:s.healBelow);if(l){this.healTarget=l,this.state=L.HEAL;return}}if(this.healTarget=null,this.target&&!(this.cautious&&s.style==="melee")){this.state=L.ATTACK;return}this.state=y(e.x,e.y,this.slot.x,this.slot.y)>s.slotTol?L.FOLLOW:L.IDLE}update(t){let e=this.hero,s=this.game,i=s.player,a={moveX:0,moveY:0,attack:!1,skill:!1,dodge:!1};if(e.dead||!i||e===i)return a;s.party.formation.slot(e,i,this.slot);let o=y(e.x,e.y,i.x,i.y);o>ps&&this.warpToSlot(),this.decideT-=t,this.decideT<=0&&(this.decideT=ls,this.decide(i)),this.target&&!this.target.targetable&&(this.target=null),this.avoidT=Math.max(0,this.avoidT-t),this.strafeT-=t,this.strafeT<=0&&(this.strafeT=.9+Math.random()*1.2,this.strafeSign*=-1);let r=this.threatEscape();if(r!==null){this.state=L.DODGE;let n=this.steer(r);return a.dodge=!0,a.moveX=Math.cos(n),a.moveY=Math.sin(n),this.trackStuck(t,a,o),a}switch(this.state===L.DODGE&&(this.decideT=0),this.state){case L.ATTACK:this.doAttack(a,i,o);break;case L.RETREAT:this.doRetreat(a,i,o);break;case L.HEAL:this.doHeal(a,i);break;case L.FOLLOW:this.doFollow(a);break;default:break}return this.useSkill(a),this.trackStuck(t,a,o),a}doFollow(t){let e=this.hero,s=y(e.x,e.y,this.slot.x,this.slot.y);s<=3||this.moveTo(t,this.slot.x,this.slot.y,s>40?1:W(s/22,.35,1))}doAttack(t,e,s){let i=this.hero,a=this.cfg,o=this.target;if(!o){this.doFollow(t);return}let r=y(i.x,i.y,o.x,o.y),n=b(i.x,i.y,o.x,o.y);if(a.style==="melee"){let p=i.data.attack.combo[0].range-3+o.r;r>p*.85&&this.moveTo(t,o.x,o.y,1),r<=p&&(t.attack=!0,t.aim=n);return}let l=this.hasLOS(i.x,i.y,o.x,o.y);if(r<=a.attackRange&&l&&(t.attack=!0,t.aim=n),!l||r>a.keepMax)this.moveTo(t,o.x,o.y,r>a.keepMax+20?1:.6);else if(r<a.keepMin+8)this.moveAway(t,o.x,o.y,e.x,e.y,.3);else{let p=this.steer(n+Math.PI/2*this.strafeSign);t.moveX=Math.cos(p)*.35,t.moveY=Math.sin(p)*.35}y(i.x,i.y,e.x,e.y)>a.leash&&(t.attack=!1,this.moveTo(t,this.slot.x,this.slot.y,1))}doRetreat(t,e,s){let i=this.hero,a=this.cfg,o=this.nearE;if(!o){this.doFollow(t);return}this.moveAway(t,o.x,o.y,e.x,e.y,s>40?.6:0);let r=this.target||o;a.style!=="melee"&&r&&i.attackCd<=0&&y(i.x,i.y,r.x,r.y)<=a.attackRange&&this.hasLOS(i.x,i.y,r.x,r.y)&&(t.attack=!0,t.aim=b(i.x,i.y,r.x,r.y))}doHeal(t,e){let s=this.hero,i=this.healTarget,a=s.data.heal.range;if(!i||i.dead){this.healTarget=null;return}let o=y(s.x,s.y,i.x,i.y);o<=a*.9&&this.hasLOS(s.x,s.y,i.x,i.y)?(t.skill=!0,t.healTarget=i,o>a*.5&&i!==s&&this.moveTo(t,i.x,i.y,.35)):this.moveTo(t,i.x,i.y,1);let r=this.nearE;s.healCd>0&&r&&s.attackCd<=0&&y(s.x,s.y,r.x,r.y)<=this.cfg.attackRange&&this.hasLOS(s.x,s.y,r.x,r.y)&&(t.attack=!0,t.aim=b(s.x,s.y,r.x,r.y))}useSkill(t){let e=this.hero,s=this.game,i=e.id;if(i==="healer"||e.skCd>0||e.dashT>0||s.chain.run>0||e.energy<O[i].cost+10)return;let a=this.target;if(i==="assassin"||i==="seele"){if(a&&!this.cautious){let o=y(e.x,e.y,a.x,a.y);o>22&&o<85&&(t.skill=!0,t.aim=b(e.x,e.y,a.x,a.y))}}else if(i==="mage"){if(a){let o=y(e.x,e.y,a.x,a.y),r=s.enemies.filter(n=>n.targetable&&y(n.x,n.y,a.x,a.y)<36).length>1;o<110&&(e.energy>=70||r||a.isBoss)&&(t.skill=!0,t.aim=b(e.x,e.y,a.x,a.y))}}else if(i==="gilgamesh"){if(a){let o=y(e.x,e.y,a.x,a.y),r=s.enemies.filter(n=>n.targetable&&y(n.x,n.y,a.x,a.y)<36).length>1;o<130&&(e.energy>=70||r||a.isBoss)&&(t.skill=!0,t.aim=b(e.x,e.y,a.x,a.y))}}else i==="support"&&this.nearD<130&&!E(s.player,"atk")&&(t.skill=!0)}trackStuck(t,e,s){let i=this.hero,a=Math.hypot(e.moveX,e.moveY)>.3;if(this.progT+=t,this.progT>=.4){let o=y(i.x,i.y,this.px,this.py);a&&o<3?(this.stuckT+=this.progT,this.avoidT<=0&&(this.avoidT=.7,this.avoidSign=Math.random()<.5?-1:1)):this.stuckT=Math.max(0,this.stuckT-this.progT),this.px=i.x,this.py=i.y,this.progT=0}this.stuckT>ds&&s>40&&this.warpToSlot()}};var Nt=class{constructor(t){this.game=t,this.heroes=[],this.activeIndex=0,this.formation=new Dt(t),this.switcher=new Ot(this)}get active(){return this.heroes[this.activeIndex]}reset(t){let e=this.game;this.heroes.length=0,this.activeIndex=0,this.formation.reset();for(let a of(window.__roster?window.__roster.party():U)){let o=new Ht(e,a);o.ai=new Bt(o,e),this.heroes.push(o)}let s=this.heroes[0];s.x=t.x,s.y=t.y;let i={x:0,y:0};for(let a of this.heroes)a!==s&&(this.formation.slot(a,s,i),a.x=i.x,a.y=i.y,a.ai.reset(),a.faceRight=!0)}handleInput(t){this.switcher.handleInput(t)}update(t,e){let s=this.active;this.formation.update(t,s);for(let i of this.heroes)i.update(t,i===s?e:i.ai.update(t))}switchTo(t,{silent:e=!1}={}){if(!e&&this.game.chain.sel>0)return window.__tag.chainPick(this.game,t);let s=this.heroes[t];if(!s||s.dead||t===this.activeIndex)return!1;let i=this.active;this.activeIndex=t,i&&i.ai.reset(),s.ai.reset();let a=this.game;return a.fx.ring(s.x,s.y,"#f2c14e",18,.35),a.fx.burst(s.x,s.y-8,s.data.color,5),e||a.notify(s.name),a.events.emit("swap",{hero:s,silent:e}),window.__tag.onSwitch(a,s,i,e),!0}cycle(t){let e=this.heroes.length;for(let s=1;s<e;s++){let i=(this.activeIndex+t*s+e*4)%e;if(!this.heroes[i].dead)return this.switchTo(i)}return!1}ensureActiveAlive(){if(!this.active.dead)return;let t=-1,e=-1;this.heroes.forEach((s,i)=>{!s.dead&&s.hpRatio>e&&(e=s.hpRatio,t=i)}),t>=0&&this.switchTo(t)}aliveCount(){return this.heroes.filter(t=>!t.dead).length}healTargetFor(t){let e=t.data.heal.range,s=null,i=.9999;for(let a of this.heroes)a.dead||Math.hypot(a.x-t.x,a.y-t.y)>e||a.hpRatio<i&&(i=a.hpRatio,s=a);return s}};var $e=6,$t=class{constructor(t){this.game=t,this.list=[],this.pool=new R(()=>({}),(e,s)=>Object.assign(e,{x:s.x,y:s.y,vx:Math.cos(s.angle)*s.speed,vy:Math.sin(s.angle)*s.speed,angle:s.angle,left:s.range,owner:s.owner,mult:s.mult,kb:s.kb||0,color:s.color,glow:s.glow||"#fff",hitR:s.hitR||3,splash:s.splash||null,t:0}))}spawn(t){let e=this.pool.acquire(t);return this.list.push(e),e}clear(){for(let t of this.list)this.pool.release(t);this.list.length=0}update(t){let e=this.game;for(let s=this.list.length-1;s>=0;s--){let i=this.list[s],a=Math.hypot(i.vx,i.vy)*t,o=Math.max(1,Math.ceil(a/3)),r=!1;for(let n=0;n<o&&!r;n++){if(i.x+=i.vx*t/o,i.y+=i.vy*t/o,e.map.isSolidAtPixel(i.x,i.y)){this.impact(i,null),r=!0;break}for(let l of e.enemies)if(l.targetable&&Math.hypot(i.x-l.x,i.y-l.y)<=l.r+i.hitR){this.impact(i,l),r=!0;break}}r||(i.left-=a,i.t+=t,i.left<=0&&(this.impact(i,null),r=!0)),r&&(this.pool.release(i),this.list[s]=this.list[this.list.length-1],this.list.pop())}}impact(t,e){let s=this.game;if(s.fx.burst(t.x,t.y-$e,t.color,e?5:3),!e)return;let i=Math.atan2(t.vy,t.vx);if(s.damageEnemy(e,t.owner,t.mult,t.kb,i),t.splash){s.fx.ring(t.x,t.y,t.color,t.splash.radius,.22);for(let a of s.enemies)a===e||!a.targetable||Math.hypot(t.x-a.x,t.y-a.y)<=t.splash.radius+a.r&&s.damageEnemy(a,t.owner,t.mult*t.splash.mult,t.kb*.6,Math.atan2(a.y-t.y,a.x-t.x))}s.hitStop=Math.max(s.hitStop,.03),s.camera.shake(1,.08)}draw(t){for(let e of this.list){let s=Math.round(e.x),i=Math.round(e.y-$e),a=Math.cos(e.angle),o=Math.sin(e.angle);for(let r=3;r>=1;r--)t.globalAlpha=.5-r*.12,t.fillStyle=e.color,t.fillRect(Math.round(s-a*r*2.5),Math.round(i-o*r*2.5),2,2);t.globalAlpha=1,t.fillStyle=e.color,t.fillRect(s-1,i-1,3,3),t.fillStyle=e.glow,t.fillRect(s,i,1,1)}t.globalAlpha=1}},fe=6,Ft=class{constructor(t){this.game=t,this.list=[],this.pool=new R(()=>({}),(e,s)=>Object.assign(e,{x:s.x,y:s.y,ox:s.x,oy:s.y,angle:s.angle,vx:Math.cos(s.angle)*s.speed,vy:Math.sin(s.angle)*s.speed,left:s.range,atk:s.atk,mult:s.mult||1,hitR:s.hitR||3,kind:s.kind||"orb",color:s.color||"#ff5a5a",glow:s.glow||"#ffd0d0",aoe:s.aoe||0,hit:null,t:0}))}spawn(t){let e=this.pool.acquire(t);return this.list.push(e),e}clear(){for(let t of this.list)this.pool.release(t);this.list.length=0}update(t){let e=this.game;for(let s=this.list.length-1;s>=0;s--){let i=this.list[s],a=Math.hypot(i.vx,i.vy)*t,o=Math.max(1,Math.ceil(a/3)),r=!1;for(let n=0;n<o&&!r;n++){if(i.x+=i.vx*t/o,i.y+=i.vy*t/o,e.map.isSolidAtPixel(i.x,i.y)){e.fx.burst(i.x,i.y-fe,i.color,3),r=!0;break}for(let l of e.heroes)if(!(l.dead||Math.hypot(i.x-l.x,i.y-(l.y-4))>l.r+i.hitR+2)&&l.takeDamage($(i.atk,l.def,i.mult),i.ox,i.oy)){i.hit=l,e.fx.burst(i.x,i.y-fe,i.color,5),r=!0;break}}r||(i.left-=a,i.t+=t,i.left<=0&&(r=!0)),r&&(i.aoe&&this.boom(i),this.pool.release(i),this.list[s]=this.list[this.list.length-1],this.list.pop())}}boom(i){let g=this.game,R=i.aoe;g.fx.ring(i.x,i.y-fe,i.color,R,.35),g.fx.burst(i.x,i.y-fe,i.glow,8);for(let h of g.heroes)!h.dead&&h!==i.hit&&Math.hypot(i.x-h.x,i.y-(h.y-4))<=R+h.r&&h.takeDamage($(i.atk,h.def,i.mult*.75),i.x,i.y)}draw(t,e){let s=e.get("arrow");for(let i of this.list){let a=Math.round(i.x),o=Math.round(i.y-fe);if(i.kind==="arrow"&&s)t.save(),t.translate(a,o),t.rotate(i.angle-Math.PI/2),t.drawImage(s,-8,-8),t.restore();else{let r=1+Math.floor(i.t*12)%2;t.fillStyle=i.color,t.globalAlpha=.35,t.fillRect(a-3-r+1,o-3-r+1,6+r*2-2,6+r*2-2),t.globalAlpha=1,t.fillRect(a-2,o-2,5,5),t.fillStyle=i.glow,t.fillRect(a-1,o-1,3,3)}}t.globalAlpha=1}};var zt={coin:{life:25,magnet:34,frames:"coin",fps:8},hp:{life:30,magnet:28,frames:"potionHp",fps:6,healSelf:.35,healOthers:.12},en:{life:30,magnet:28,frames:"potionEn",fps:6,energySelf:40,energyOthers:15}},ge=5,qt={coins:4,hpPotion:!0,enPotion:!1,goldPerWave:10},cs={gold:150,coinBurst:14,hpPotions:1,relic:"Golden Crypt Key"},pt={spawnDelay:1.8,openRadius:14,autoOpen:14,openTime:.7},st={perKill:10,boss:500,perAlive:100,timeBase:420,timeFactor:2,damagePenalty:.25},ms=[{min:2700,rank:"S"},{min:2200,rank:"A"},{min:1600,rank:"B"},{min:0,rank:"C"}],fs=70,ue=class{constructor(t){this.game=t,this.list=[],this.pool=new R(()=>({r:3}),(e,s,i,a,o)=>Object.assign(e,{kind:s,x:i,y:a,value:o,z:6,vz:70,vx:(Math.random()-.5)*50,vy:(Math.random()-.5)*30,t:0,life:zt[s].life,grounded:!1,r:3}))}clear(){for(let t of this.list)this.pool.release(t);this.list.length=0}spawn(t,e,s,i=1){this.list.length>=fs&&this.pool.release(this.list.shift());let a=this.pool.acquire(t,e,s,i);return this.list.push(a),a}update(t){let e=this.game;for(let s=this.list.length-1;s>=0;s--){let i=this.list[s],a=zt[i.kind];i.t+=t;let o=i.t>=i.life;i.grounded||(i.vz-=260*t,i.z+=i.vz*t,i.x+=i.vx*t,i.y+=i.vy*t,i.vx*=.96,i.vy*=.96,I(e.map,i),i.z<=0&&(i.z=0,i.vz<-40?i.vz=-i.vz*.35:(i.grounded=!0,i.vz=0)));let r=e.nearestHero(i.x,i.y);if(r&&i.t>.35){let n=y(i.x,i.y,r.x,r.y);if(n<a.magnet){let l=40+(a.magnet-n)*5,p=b(i.x,i.y,r.x,r.y);i.x+=Math.cos(p)*l*t,i.y+=Math.sin(p)*l*t,i.z=Math.max(0,i.z-20*t)}n<r.r+6&&(this.collect(i,r),o=!0)}o&&(this.pool.release(i),this.list[s]=this.list[this.list.length-1],this.list.pop())}}collect(t,e){this.game.events.emit("pickup",{kind:t.kind,x:t.x,y:t.y});let s=this.game,i=zt[t.kind];if(t.kind==="coin")s.stats.gold+=t.value,s.fx.damageNumber(e.x,e.y-18,`+${t.value}`,"#f2c14e");else if(t.kind==="hp"){for(let a of s.heroes)a.dead||a.receiveHeal(Math.max(1,Math.round(a.maxHp*(a===e?i.healSelf:i.healOthers))),{silentChain:!0});s.notify("Potion HP")}else if(t.kind==="en"){for(let a of s.heroes)a.dead||(a.energy=Math.min(a.maxEnergy,a.energy+(a===e?i.energySelf:i.energyOthers)),s.fx.ring(a.x,a.y,"#4aa8ff",12,.35));s.fx.damageNumber(e.x,e.y-18,"ENERGY+","#4aa8ff")}s.fx.burst(t.x,t.y-4,t.kind==="coin"?"#f2c14e":t.kind==="hp"?"#ff6b5e":"#4aa8ff",4),s.stats.pickups++}draw(t,e,s){for(let i of this.list){let a=zt[i.kind];if(i.life-i.t<4&&Math.floor(i.t*10)%2===0)continue;let o=bt[a.frames],r=e.get(o[Math.floor((s+i.x)*a.fps)%o.length]),n=Math.round(i.x),l=Math.round(i.y);t.fillStyle="rgba(8,4,16,0.4)",t.beginPath(),t.ellipse(n,l,3,1.2,0,0,Math.PI*2),t.fill();let p=i.grounded?Math.round(Math.sin(s*4+i.x)*1):0;r?t.drawImage(r,n-8,l-14-Math.round(i.z)+p):(t.fillStyle=i.kind==="coin"?"#f2c14e":"#ff6b5e",t.fillRect(n-2,l-6-Math.round(i.z),4,4))}}},Wt=class{constructor(t){this.game=t,this.pickups=new ue(t),this.reset()}reset(){this.pickups.clear(),this.chest=null,this.chestTimer=0,this.pendingChest=null,this.result=null}onEnemyKilled(t){let e=t.cfg.drops;if(!e)return;let s=this.game;if(Math.random()<e.coinChance){let i=Me(e.coins[0],e.coins[1]);for(let a=0;a<i;a++)this.pickups.spawn("coin",t.x,t.y-2,ge)}Math.random()<e.hpChance&&this.pickups.spawn("hp",t.x,t.y-2),Math.random()<e.enChance&&this.pickups.spawn("en",t.x,t.y-2),s.stats.enemyTypes[t.typeId]=(s.stats.enemyTypes[t.typeId]||0)+1}onWaveCleared(t){let e=this.game,s=e.player;if(!s)return;let i=qt.goldPerWave*(t+1);e.stats.gold+=i,e.fx.damageNumber(s.x,s.y-28,`Wave bonus +${i}`,"#f2c14e",!0);for(let a=0;a<qt.coins;a++)this.pickups.spawn("coin",s.x+(Math.random()-.5)*30,s.y-14+(Math.random()-.5)*10,ge);qt.hpPotion&&this.pickups.spawn("hp",s.x+14,s.y-12),qt.enPotion&&this.pickups.spawn("en",s.x-14,s.y-12)}onBossDefeated(t){let e=this.game;e.stats.gold+=t.cfg.gold,e.stats.bossGold+=t.cfg.gold,e.waves.level>=e.waves.maxLv&&(e.stats.bossDefeated=!0,this.pendingChest={x:t.x,y:t.y,t:pt.spawnDelay})}update(t){let e=this.game;this.pickups.update(t),this.pendingChest&&(this.pendingChest.t-=t,this.pendingChest.t<=0&&this.spawnChest(this.pendingChest));let s=this.chest;s&&(s.age+=t,s.state==="closed"?(e.heroes.some(i=>!i.dead&&y(i.x,i.y,s.x,s.y)<pt.openRadius)||s.age>pt.autoOpen)&&this.openChest():s.state==="opening"?(s.openT+=t,s.openT>=pt.openTime&&this.giveChestRewards()):s.state==="open"&&(s.doneT-=t,s.doneT<=0&&!s.finished&&(s.finished=!0,e.waves.finish())))}spawnChest({x:t,y:e}){this.game.events.emit("chestAppear");let s=this.game,i=16;this.pendingChest=null;let a={x:t,y:e},o=1/0;for(let r of s.dungeon.floorPoints){let n=y(r.x,r.y,t,e);n<o&&(o=n,a=r)}this.chest={x:a.x,y:a.y+i/2,state:"closed",age:0,openT:0,doneT:1.6,finished:!1},s.fx.ring(a.x,a.y,"#f2c14e",30,.8),s.fx.burst(a.x,a.y-8,"#f2c14e",16),s.notify("Peti harta muncul! Ambil hadiahmu")}openChest(){let t=this.chest,e=this.game;t.state==="closed"&&(t.state="opening",t.openT=0,e.fx.ring(t.x,t.y-4,"#f2c14e",26,.5))}giveChestRewards(){this.game.events.emit("chestOpen");let t=this.chest,e=this.game,s=cs;t.state="open",e.stats.gold+=s.gold,e.stats.chestRewards=[{icon:"coin_1",text:`${s.gold} Gold`},{icon:"potion_hp_1",text:`${s.hpPotions}x Potion HP (party pulih)`},{icon:"keys_1_1",text:s.relic}];for(let i=0;i<s.coinBurst;i++){let a=this.pickups.spawn("coin",t.x,t.y-6,ge);a.vx=(Math.random()-.5)*90,a.vy=(Math.random()-.5)*50,a.vz=90+Math.random()*60}for(let i of e.heroes)i.dead||i.receiveHeal(Math.round(i.maxHp*.5),{silentChain:!0});e.fx.ring(t.x,t.y-4,"#ffd27a",40,.7),e.fx.burst(t.x,t.y-10,"#ffd27a",22),e.camera.shake(2,.25),e.notify("Hadiah diterima!")}computeResult(t){let e=this.game,s=e.stats,i=e.heroes.filter(d=>!d.dead).length,a=t?Math.max(0,Math.round((st.timeBase-s.time)*st.timeFactor)):0,o=s.bossDefeated?st.boss:0,r=t?i*st.perAlive:0,n=Math.round(s.damageTaken*st.damagePenalty),l=Math.max(0,Math.round(s.gold+s.kills*st.perKill+o+a+r-n)),p=t?ms.find(d=>l>=d.min).rank:"-";return this.result={victory:t,score:l,rank:p,alive:i,timeBonus:a,bossBonus:o,aliveBonus:r,penalty:n,stats:{...s}},this.result}draw(t,e,s){this.pickups.draw(t,e,s);let i=this.chest;if(!i)return;let a=i.state==="closed"?bt.chestClosed:bt.chestOpen,o=0;i.state==="opening"?o=Math.min(a.length-1,Math.floor(i.openT/pt.openTime*a.length)):i.state==="open"&&(o=a.length-1);let r=e.get(a[o]),n=Math.round(i.x),l=Math.round(i.y);t.fillStyle="rgba(8,4,16,0.45)",t.beginPath(),t.ellipse(n,l,7,2.5,0,0,Math.PI*2),t.fill(),i.state==="closed"&&(t.strokeStyle=`rgba(242,193,78,${.5+.4*Math.sin(s*6)})`,t.beginPath(),t.ellipse(n,l,11,4.5,0,0,Math.PI*2),t.stroke()),r?t.drawImage(r,n-8,l-15):(t.fillStyle="#b9854f",t.fillRect(n-6,l-10,12,10))}};var Yt=class{constructor(t,e,s=1/20){this.update=t,this.render=e,this.maxDt=s,this.running=!1,this.last=0,this._frame=this._frame.bind(this)}start(){this.running||(this.running=!0,this.last=performance.now(),this.raf=requestAnimationFrame(this._frame))}stop(){this.running=!1,cancelAnimationFrame(this.raf)}_frame(t){if(!this.running)return;let e=Math.min(this.maxDt,Math.max(0,(t-this.last)/1e3));this.last=t,this.update(e),this.render(),this.raf=requestAnimationFrame(this._frame)}};var Gt=class{constructor(t,e){this.w=t,this.h=e,this.ground=new Array(t*e).fill(null),this.props=new Array(t*e).fill(null),this.solid=new Uint8Array(t*e),this.pixelW=t*16,this.pixelH=e*16,this.decor=null,this.baked=null}idx(t,e){return e*this.w+t}inBounds(t,e){return t>=0&&e>=0&&t<this.w&&e<this.h}isSolid(t,e){return!this.inBounds(t,e)||this.solid[this.idx(t,e)]===1}isSolidAtPixel(t,e){return this.isSolid(Math.floor(t/16),Math.floor(e/16))}bake(t){let e=document.createElement("canvas");e.width=this.pixelW,e.height=this.pixelH;let s=e.getContext("2d");s.imageSmoothingEnabled=!1;let i=(a,o,r,n=!1,l=!1,p=1)=>{s.save(),s.globalAlpha=p,s.translate(o*16+(n?16:0),r*16+(l?16:0)),s.scale(n?-1:1,l?-1:1),s.drawImage(t,a[0]*16,a[1]*16,16,16,0,0,16,16),s.restore()};for(let a=0;a<this.h;a++)for(let o=0;o<this.w;o++){let r=this.idx(o,a);for(let n of[this.ground[r],this.props[r]])n&&i(n,o,a)}if(this.decor)for(let a of this.decor.static)i(a.tile,a.x,a.y,a.flipX,a.flipY,a.a??1);this.baked=e}draw(t,e,s){let i=window.__theme?window.__theme.tileset(e):e.get("tileset");if(!i){for(let l=0;l<this.h;l++)for(let p=0;p<this.w;p++)t.fillStyle=this.solid[this.idx(p,l)]?"#5a3d2b":"#2b1d3a",t.fillRect(p*16,l*16,16,16);return}this.baked&&this.bakedFor===i||(this.bake(i),this.bakedFor=i);let a=Math.max(0,Math.floor(s.x)),o=Math.max(0,Math.floor(s.y)),r=Math.min(this.pixelW-a,Math.ceil(s.viewW)+1),n=Math.min(this.pixelH-o,Math.ceil(s.viewH)+1);r>0&&n>0&&t.drawImage(this.baked,a,o,r,n,a,o,r,n)}};var N={bones:[8,6],skull:[7,7],rubbleA:[9,4],rubbleB:[9,5],webCorner:[4,6],webSmall:[5,6]},j=16;function Fe(h,t,e,s){return window.__dg.decor(h,t,e,s,N)}var F=16,z=32,it=28,ze=[[8,6],[9,6],[22,6],[23,6],[8,15],[23,15],[24,15],[15,10],[16,10],[15,11],[16,11],[5,10],[26,11],[11,20],[20,20],[6,18],[27,18],[14,23],[17,23],[8,3],[24,3]],jt=class{constructor(){const L=window.__dg.generate();this.layout=L;this.map=new Gt(L.w,L.h);this.map.layout=L;this.floorPoints=[];this.spawnPts=[];this.torches=[];this.playerSpawn={x:L.start.x,y:L.start.y};this.bossSpawn={x:L.boss.x,y:L.boss.y};this.build()}build(){window.__dg.build(this,D);this.decor=Fe(this.map,this.torches,this.layout.occupied,this.playerSpawn),this.map.decor=this.decor}};var gs={landscape:[480,270],portrait:[270,480]},us={landscape:[320,180],portrait:[180,320]},xs=.15,qe=()=>({kills:0,gold:0,pickups:0,damageTaken:0,healed:0,ko:0,time:0,wavesCleared:0,bossDefeated:!1,bossGold:0,chestRewards:[],enemyTypes:{}}),Kt=class{constructor(t,e){this.events=new ft,this.canvas=t,this.ctx=t.getContext("2d"),this.assets=e,this.state=u.LOADING,this.input=new vt,this.touch=new wt,this.camera=new kt,this.fx=new Mt,this.lighting=new gt(this),this.atmosphere=new xt(this),this.chain=new St(this),this.waves=new Lt(this),this.enemies=[],this.boss=null,this.party=new Nt(this),this.projectiles=new $t(this),this.enemyProjectiles=new Ft(this),this.rewards=new Wt(this),this.stats=qe(),this.result=null,this.time=0,this.hitStop=0,this.endTimer=0,this.debug=location.search.includes("debug"),this.onStateChange=null,this.onNotify=null,this._sortBuf=[],this.loop=new Yt(s=>this.update(s),()=>this.render()),this._onResize=()=>this.resize(),this._onVisibility=()=>{document.hidden&&this.state===u.PLAYING&&this.pause()},window.addEventListener("resize",this._onResize),window.addEventListener("orientationchange",this._onResize),document.addEventListener("visibilitychange",this._onVisibility),this.resize(),this.newRun(),this.setState(u.TITLE),this.loop.start()}newRun(){window.__roster&&window.__roster.bind(this);this.dungeon=new jt,this.map=this.dungeon.map,this.fx.clear(),this.projectiles.clear(),this.enemyProjectiles.clear(),this.enemies.length=0,this.boss=null,this.stats=qe(),this.result=null,this.chain.reset(),this.rewards.reset(),this.party.reset(this.dungeon.playerSpawn),this.waves.reset(),this.hitStop=0,this.endTimer=0,this.camera.snapTo(this.party.active,this.map),window.__traps.onRun(this),window.__cards&&window.__cards.onRun(this)}start(){window.__mode&&window.__mode.roll(),this.newRun(),this.setState(u.PLAYING)}restart(){this.start()}toTitle(){this.newRun(),this.setState(u.TITLE)}pause(){this.state===u.PLAYING&&this.setState(u.PAUSED)}resume(){this.state===u.PAUSED&&this.setState(u.PLAYING)}setState(t){this.state=t,t!==u.PLAYING&&this.touch.release(),(t===u.VICTORY||t===u.DEFEAT)&&(this.result=this.rewards.computeResult(t===u.VICTORY)),this.events.emit("state",t),this.onStateChange&&this.onStateChange(t)}notify(t){this.onNotify&&this.onNotify(t)}dispose(){this.loop.stop(),this.input.dispose(),window.removeEventListener("resize",this._onResize),window.removeEventListener("orientationchange",this._onResize),document.removeEventListener("visibilitychange",this._onVisibility)}get heroes(){return this.party.heroes}get player(){return this.party.active}nearestHero(t,e){let s=null,i=1/0;for(let a of this.heroes){if(a.dead)continue;let o=y(t,e,a.x,a.y);o<i&&(i=o,s=a)}return s}spawnEnemy(t,e,s){let i=new et(this,t,e,s),a=this.waves.scale;return i.maxHp=i.hp=Math.round(i.maxHp*a.hp),i.atk=Math.round(i.atk*a.atk),this.enemies.push(i),i}damageEnemy(t,e,s,i,a,o=!1){if(t.immune){this.fx.damageNumber(t.x,t.y-30,"KEBAL","#c58cff");return}let r=s*(E(e,"atk")?Oe:1)*(E(t,"mark")?He:1),n=$(e.atk,t.def,r),l=E(t,"mark");t.takeDamage(n,a,i),this.events.emit("enemyHit",{enemy:t,dmg:n,heavy:!!o||n>=45,attacker:e,angle:a}),!o&&(this.chain.add(n*.5),e.energy!==void 0&&(e.energy=Math.min(e.maxEnergy,e.energy+2),e.ult=Math.min(100,e.ult+(e===this.player?4:2))),e.id==="support"&&(Y(t,"mark",5),l||(this.chain.add(3),this.fx.damageNumber(t.x,t.y-26,"RAPUH","#c58cff"))))}onEnemyKilled(t){this.stats.kills++,this.rewards.onEnemyKilled(t)}onBossDefeated(t){this.waves.bossDefeated(),this.rewards.onBossDefeated(t),this.notify(`${t.name} dikalahkan!`)}update(t){let e=this.input;this.time+=t,this.updateAmbient(t),e.wasPressed("Escape")&&!this.uiLock&&(this.state===u.PLAYING?this.pause():this.state===u.PAUSED&&this.resume()),this.state===u.PLAYING?(this.party.handleInput(e),e.wasPressed("KeyF")&&this.chain.activate(),e.wasPressed("KeyL")&&window.__tag.ultimate(this,this.player),this.updateWorld(t)):(this.state===u.VICTORY||this.state===u.DEFEAT)&&this.fx.update(t),e.endFrame()}updateWorld(t){let e=t;if(this.hitStop>0&&(this.hitStop-=t,e=0),e>0){this.stats.time+=e;let s=this.input.getState(),i=this.touch.getState(),a=s.moveX!==0||s.moveY!==0,o={moveX:a?s.moveX:i.moveX,moveY:a?s.moveY:i.moveY,attack:s.attack||i.attack,skill:s.skill||i.skill,dodge:s.dodge||i.dodge},r=this.chain.run>0?e*xs:e;this.chain.update(e),this.party.update(e,o),window.__traps.update(this,e);for(let l of this.enemies)l.update(r);this.projectiles.update(e),this.enemyProjectiles.update(r),this.party.ensureActiveAlive();let n=this._sortBuf;n.length=0;for(let l of this.heroes)l.dead||n.push(l);for(let l of this.enemies)l.targetable&&n.push(l);De(n,.5);for(let l of n)I(this.map,l);for(let l=this.enemies.length-1;l>=0;l--)this.enemies[l].remove&&(this.enemies[l]===this.boss&&(this.boss=null),this.enemies.splice(l,1));this.waves.update(e),this.rewards.update(e)}this.fx.update(t),this.camera.update(t,this.player,this.map),this.endTimer>0?(this.endTimer-=t,this.endTimer<=0&&this.setState(this.heroes.every(s=>s.dead)?u.DEFEAT:u.VICTORY)):this.heroes.every(s=>s.dead)?this.endTimer=1.1:this.waves.done&&(this.endTimer=1)}resize(){let t=window.innerWidth,e=window.innerHeight,s=t>=e?"landscape":"portrait",[i,a]=us[s],[o,r]=gs[s],n=Math.max(1,Math.floor(Math.min(t/i,e/a)));for(;(t/n>o||e/n>r)&&n<16;)n++;let l=Math.ceil(t/n),p=Math.ceil(e/n);this.canvas.width=l,this.canvas.height=p,this.canvas.style.width=`${l*n}px`,this.canvas.style.height=`${p*n}px`,this.ctx.imageSmoothingEnabled=!1,this.camera.setView(l,p),this.applyCameraPadding(s,p),this.scale=n}applyCameraPadding(t,e){let s=window.matchMedia&&matchMedia("(pointer: coarse)").matches||/[?&]touch\b/.test(location.search),[i,a]=s?t==="portrait"?[.2,.22]:[.17,.1]:[.1,.1];this.camera.padTop=Math.round(e*i),this.camera.padBottom=Math.round(e*a)}render(){let{ctx:t,canvas:e,camera:s}=this;if(t.setTransform(1,0,0,1,0,0),t.imageSmoothingEnabled=!1,t.fillStyle="#0d0814",t.fillRect(0,0,e.width,e.height),!this.map)return;t.save(),s.apply(t),this.map.draw(t,this.assets,s),this.drawTorches(t),this.drawDecor(t),window.__traps.draw(t,this);for(let a of this.enemies)a.drawGround(t);for(let a of this.heroes)a.drawGround(t);this.rewards.draw(t,this.assets,this.time);let i=this._sortBuf;i.length=0;for(let a of this.heroes)i.push(a);for(let a of this.enemies)i.push(a);i.sort((a,o)=>a.y-o.y);for(let a of i)a.draw(t);window.__egypt&&window.__egypt.draw(t,this);window.__clown&&window.__clown.draw(t,this);window.__dio&&window.__dio.draw(t,this);window.__ra&&window.__ra.draw(t,this);window.__setgod&&window.__setgod.draw(t,this);window.__apep&&window.__apep.draw(t,this);this.enemyProjectiles.draw(t,this.assets),this.projectiles.draw(t),this.atmosphere.drawWorld(t),this.lighting.draw(t,s),window.__ra&&window.__ra.top(t,this),window.__setgod&&window.__setgod.top(t,this),window.__apep&&window.__apep.top(t,this),this.fx.draw(t),this.debug&&this.drawDebug(t,i),t.restore(),(window.__dio&&window.__dio.post(t,e),this.atmosphere.drawScreen(t,e.width,e.height)),this.chain.draw(t,e)}updateAmbient(t){if(this.atmosphere.update(t),this.lighting.update(t),!(this.state===u.PLAYING||!this.map)){for(let e of this.heroes)e.anim.update(t);if(this.state===u.TITLE){let e=this.camera,s=this.dungeon.playerSpawn;e.x=s.x-e.viewW/2+Math.sin(this.time*.2)*26,e.y=s.y-e.viewH/2-34+Math.cos(this.time*.15)*8,e.clampTo(this.map),e.ox=e.oy=0}}}drawDecor(t){let e=this.dungeon.decor;if(e)for(let s of e.animated){let i=Ee[s.set],a=i&&this.assets.get(i[Math.floor(this.time*s.fps+s.x*.01)%i.length]);a&&t.drawImage(a,s.x,s.y)}}drawTorches(t){let e=this.assets.get(le[Math.floor(this.time*8)%le.length]);if(e)for(let s of this.dungeon.torches)t.drawImage(e,s.x,s.y??1)}drawDebug(t,e){t.strokeStyle="#00ff88",t.lineWidth=1,t.font="5px monospace",t.textAlign="center",t.fillStyle="#00ff88";for(let s of e)t.beginPath(),t.arc(s.x,s.y,s.r,0,Math.PI*2),t.stroke(),s.ai&&!s.isPlayer&&t.fillText(s.ai.state,Math.round(s.x),Math.round(s.y)-26),s.isBoss&&t.fillText(`${s.state}/${s.pattern||"-"}/P${s.phase+1}`,Math.round(s.x),Math.round(s.y)-50)}};var at=null;function ys(h){if(at&&at.sampleRate===h.sampleRate)return at;let t=h.sampleRate*1.5;at=h.createBuffer(1,t,h.sampleRate);let e=at.getChannelData(0);for(let s=0;s<t;s++)e[s]=Math.random()*2-1;return at}function C(h,t,e,{type:s="square",f0:i=440,f1:a=i,dur:o=.15,vol:r=.2,attack:n=.004,delay:l=0,detune:p=0}){let d=h.createOscillator(),x=h.createGain(),v=e+l;d.type=s,d.detune.value=p,d.frequency.setValueAtTime(Math.max(20,i),v),a!==i&&d.frequency.exponentialRampToValueAtTime(Math.max(20,a),v+o),x.gain.setValueAtTime(1e-4,v),x.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),v+n),x.gain.exponentialRampToValueAtTime(1e-4,v+o),d.connect(x).connect(t),d.start(v),d.stop(v+o+.02)}function K(h,t,e,{dur:s=.12,vol:i=.2,type:a="bandpass",f0:o=1500,f1:r=o,q:n=1,attack:l=.003,delay:p=0}){let d=h.createBufferSource();d.buffer=ys(h),d.loop=!0;let x=h.createBiquadFilter(),v=h.createGain(),_=e+p;x.type=a,x.Q.value=n,x.frequency.setValueAtTime(Math.max(30,o),_),r!==o&&x.frequency.exponentialRampToValueAtTime(Math.max(30,r),_+s),v.gain.setValueAtTime(1e-4,_),v.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),_+l),v.gain.exponentialRampToValueAtTime(1e-4,_+s),d.connect(x).connect(v).connect(t),d.start(_,Math.random()),d.stop(_+s+.02)}var H=h=>440*Math.pow(2,(h-69)/12),dt=[0,3,7,10],bs=[0,3,6,9],We={title:{bpm:68,chords:[[45,dt],[41,[0,4,7,11]],[43,[0,4,7,10]],[40,[0,4,7,10]]],step(h,t,e,s,i,a,o){let[r,n]=a;if(s===0)for(let l of n)C(h,t,e,{type:"triangle",f0:H(r+12+l),dur:o*15,vol:.05,attack:.25});s%4===0&&C(h,t,e,{type:"sine",f0:H(r-12),dur:o*4,vol:.12,attack:.02}),s%2===0&&(s+i)%3!==0&&C(h,t,e,{type:"square",f0:H(r+24+n[(s/2+i)%n.length]),dur:o*2.2,vol:.035})}},dungeon:{bpm:96,chords:[[45,dt],[45,dt],[41,[0,4,7,11]],[43,[0,4,7,10]],[45,dt],[40,[0,3,7,10]],[41,[0,4,7,11]],[38,[0,3,7,10]]],step(h,t,e,s,i,a,o){let[r,n]=a;s%4===0&&C(h,t,e,{type:"triangle",f0:H(r-12),dur:o*3,vol:.2}),s%4===2&&C(h,t,e,{type:"sine",f0:H(r-12+7),dur:o*2,vol:.08}),s%2===1&&K(h,t,e,{dur:.03,vol:.025,type:"highpass",f0:7e3}),(s===0||s===8)&&K(h,t,e,{dur:.11,vol:.07,type:"lowpass",f0:500,f1:70});let l=[0,2,1,3,2,1,3,2];if(s%2===0&&C(h,t,e,{type:"square",f0:H(r+12+n[l[s/2%8]%n.length]+(l[s/2%8]>3?12:0)),dur:o*1.6,vol:.04}),s===0&&i%2===0)for(let p of n)C(h,t,e,{type:"sawtooth",f0:H(r+p),dur:o*15,vol:.022,attack:.3})}},boss:{bpm:132,chords:[[45,bs],[45,dt],[46,[0,4,7,10]],[44,[0,4,7,10]]],step(h,t,e,s,i,a,o){let[r,n]=a;if(s%2===0&&C(h,t,e,{type:"sawtooth",f0:H(r-12+(s%8===6?7:0)),dur:o*1.7,vol:.14}),s%4===0&&C(h,t,e,{type:"sine",f0:110,f1:40,dur:.14,vol:.32}),s%4===2&&K(h,t,e,{dur:.1,vol:.09,type:"bandpass",f0:1800,q:.8}),s%2===1&&K(h,t,e,{dur:.025,vol:.03,type:"highpass",f0:8e3}),s===0||s===6||s===10)for(let l of n)C(h,t,e,{type:"square",f0:H(r+12+l),dur:o*2.5,vol:.04});s%4===3&&C(h,t,e,{type:"square",f0:H(r+24+n[(s+i)%n.length]),dur:o*1.4,vol:.035})}}},Vt=class{constructor(t){this.m=t,this.current=null,this.timer=null,this.nextTime=0,this.step=0,this.bar=0}play(t){this.current!==t&&(this.stop(),We[t]&&(this.current=t,this.step=0,this.bar=0,this.m.ctx&&(this.nextTime=this.m.ctx.currentTime+.08,this.timer=setInterval(()=>this.pump(),40))))}resume(){this.current&&!this.timer&&this.m.ctx&&(this.nextTime=this.m.ctx.currentTime+.08,this.timer=setInterval(()=>this.pump(),40))}stop(){clearInterval(this.timer),this.timer=null,this.current=null}pump(){let t=this.m.ctx,e=We[this.current];if(!t||!e)return;let s=60/e.bpm/4,i=0;for(;this.nextTime<t.currentTime+.2&&i++<16;){let a=e.chords[this.bar%e.chords.length];e.step(t,this.m.musicGain,this.nextTime,this.step,this.bar,a,s),this.nextTime+=s,++this.step>=16&&(this.step=0,this.bar++)}this.nextTime<t.currentTime-.5&&(this.nextTime=t.currentTime+.05)}};var T=(h,t,e,s)=>K(h,t,e,s),g=(h,t,e,s)=>C(h,t,e,s),Ye={trap_spike:{gap:.12,play:(h,t,e)=>{T(h,t,e,{dur:.07,vol:.18,f0:3e3,f1:900,q:1.5}),g(h,t,e,{type:"square",f0:240,f1:90,dur:.1,vol:.14})}},trap_fire:{gap:.2,play:(h,t,e)=>{T(h,t,e,{dur:.45,vol:.2,type:"lowpass",f0:2400,f1:260}),g(h,t,e,{type:"sawtooth",f0:110,f1:55,dur:.4,vol:.12})}},trap_poison:{gap:.2,play:(h,t,e)=>{[300,260,220].forEach((s,i)=>g(h,t,e,{type:"triangle",f0:s,f1:s*.7,dur:.18,vol:.1,delay:i*.07})),T(h,t,e,{dur:.3,vol:.08,f0:1200,f1:500,q:2})}},ui_click:{gap:.03,play:(h,t,e)=>{g(h,t,e,{type:"square",f0:660,f1:880,dur:.06,vol:.12})}},ui_back:{gap:.03,play:(h,t,e)=>{g(h,t,e,{type:"square",f0:520,f1:340,dur:.08,vol:.12})}},ui_start:{gap:.2,play:(h,t,e)=>{[392,523,659,784].forEach((s,i)=>g(h,t,e,{type:"square",f0:s,dur:.14,vol:.13,delay:i*.07}))}},swing:{gap:.04,play:(h,t,e,s)=>{T(h,t,e,{dur:.13,vol:.14,f0:1200*s.rate,f1:3800*s.rate,q:1.5})}},swing_heavy:{gap:.05,play:(h,t,e)=>{T(h,t,e,{dur:.2,vol:.2,f0:700,f1:3e3,q:1.2}),g(h,t,e,{type:"sawtooth",f0:220,f1:90,dur:.16,vol:.1})}},shoot:{gap:.04,play:(h,t,e,s)=>{g(h,t,e,{type:"sawtooth",f0:520*s.rate,f1:180,dur:.14,vol:.13}),T(h,t,e,{dur:.09,vol:.08,f0:2500,f1:900})}},shoot_soft:{gap:.05,play:(h,t,e,s)=>{g(h,t,e,{type:"triangle",f0:880*s.rate,f1:1320*s.rate,dur:.12,vol:.12})}},arrow:{gap:.06,play:(h,t,e)=>{T(h,t,e,{dur:.11,vol:.12,f0:3200,f1:900,q:2}),g(h,t,e,{type:"triangle",f0:300,f1:160,dur:.08,vol:.08})}},hit:{gap:.03,play:(h,t,e,s)=>{T(h,t,e,{dur:.08,vol:.2*s.intensity,type:"lowpass",f0:1800,f1:300}),g(h,t,e,{type:"square",f0:160*s.rate,f1:70,dur:.07,vol:.12*s.intensity})}},hit_heavy:{gap:.05,play:(h,t,e)=>{T(h,t,e,{dur:.18,vol:.28,type:"lowpass",f0:2200,f1:180}),g(h,t,e,{type:"square",f0:120,f1:40,dur:.16,vol:.2})}},enemy_die:{gap:.05,play:(h,t,e)=>{g(h,t,e,{type:"square",f0:300,f1:60,dur:.28,vol:.14}),T(h,t,e,{dur:.25,vol:.12,type:"lowpass",f0:1500,f1:200})}},hero_hurt:{gap:.1,play:(h,t,e)=>{g(h,t,e,{type:"sawtooth",f0:260,f1:90,dur:.22,vol:.18}),T(h,t,e,{dur:.12,vol:.14,type:"lowpass",f0:1200,f1:200})}},hero_down:{gap:.3,play:(h,t,e)=>{[330,262,196,147].forEach((s,i)=>g(h,t,e,{type:"triangle",f0:s,f1:s*.9,dur:.22,vol:.18,delay:i*.14}))}},dodge:{gap:.1,play:(h,t,e)=>{T(h,t,e,{dur:.2,vol:.16,f0:500,f1:2600,q:.8})}},rush:{gap:.1,play:(h,t,e)=>{T(h,t,e,{dur:.22,vol:.2,f0:400,f1:3500,q:1}),g(h,t,e,{type:"sawtooth",f0:180,f1:420,dur:.18,vol:.12})}},burst:{gap:.1,play:(h,t,e)=>{g(h,t,e,{type:"sawtooth",f0:90,f1:30,dur:.4,vol:.28}),T(h,t,e,{dur:.35,vol:.26,type:"lowpass",f0:3e3,f1:150}),g(h,t,e,{type:"triangle",f0:880,f1:440,dur:.18,vol:.1})}},heal:{gap:.12,play:(h,t,e)=>{[523,659,784,1047].forEach((s,i)=>g(h,t,e,{type:"triangle",f0:s,dur:.22,vol:.12,delay:i*.06}))}},buff:{gap:.12,play:(h,t,e)=>{[392,494,587].forEach((s,i)=>g(h,t,e,{type:"square",f0:s,f1:s*1.5,dur:.18,vol:.09,delay:i*.07}))}},swap:{gap:.06,play:(h,t,e)=>{g(h,t,e,{type:"square",f0:440,f1:880,dur:.07,vol:.12}),g(h,t,e,{type:"square",f0:660,f1:1320,dur:.07,vol:.09,delay:.05})}},empty:{gap:.2,play:(h,t,e)=>{g(h,t,e,{type:"square",f0:140,f1:120,dur:.07,vol:.1})}},chain_ready:{gap:.5,play:(h,t,e)=>{[523,659,784,1047,1319].forEach((s,i)=>g(h,t,e,{type:"square",f0:s,dur:.16,vol:.12,delay:i*.06}))}},chain_start:{gap:.5,play:(h,t,e)=>{g(h,t,e,{type:"sawtooth",f0:60,f1:240,dur:.5,vol:.2}),T(h,t,e,{dur:.5,vol:.16,f0:300,f1:4e3,q:.7})}},chain_step:{gap:.05,play:(h,t,e,s)=>{let i=[262,330,392,523][s.step|0]||330;g(h,t,e,{type:"square",f0:i,dur:.3,vol:.18}),g(h,t,e,{type:"sawtooth",f0:i*2,dur:.25,vol:.09}),T(h,t,e,{dur:.22,vol:.18,type:"lowpass",f0:4e3,f1:200})}},coin:{gap:.045,play:(h,t,e,s)=>{g(h,t,e,{type:"square",f0:988*s.rate,dur:.07,vol:.1}),g(h,t,e,{type:"square",f0:1319*s.rate,dur:.14,vol:.1,delay:.06})}},potion:{gap:.1,play:(h,t,e)=>{[392,523,659].forEach((s,i)=>g(h,t,e,{type:"triangle",f0:s,f1:s*1.2,dur:.16,vol:.14,delay:i*.06}))}},chest_appear:{gap:.5,play:(h,t,e)=>{[659,784,988,1319].forEach((s,i)=>g(h,t,e,{type:"triangle",f0:s,dur:.3,vol:.12,delay:i*.09}))}},chest_open:{gap:.5,play:(h,t,e)=>{T(h,t,e,{dur:.3,vol:.14,f0:800,f1:300}),[523,659,784,1047,1319,1568].forEach((s,i)=>g(h,t,e,{type:"square",f0:s,dur:.22,vol:.12,delay:.1+i*.07}))}},wave_start:{gap:.5,play:(h,t,e)=>{g(h,t,e,{type:"sawtooth",f0:110,f1:110,dur:.4,vol:.18}),g(h,t,e,{type:"sawtooth",f0:165,f1:165,dur:.4,vol:.12,delay:.12})}},wave_clear:{gap:.5,play:(h,t,e)=>{[523,659,784].forEach((s,i)=>g(h,t,e,{type:"square",f0:s,dur:.2,vol:.12,delay:i*.1})),g(h,t,e,{type:"square",f0:1047,dur:.4,vol:.12,delay:.3})}},enemy_windup:{gap:.15,play:(h,t,e)=>{g(h,t,e,{type:"triangle",f0:180,f1:320,dur:.25,vol:.06})}},boss_intro:{gap:1,play:(h,t,e)=>{g(h,t,e,{type:"sawtooth",f0:55,f1:40,dur:1.6,vol:.3}),g(h,t,e,{type:"sawtooth",f0:82,f1:60,dur:1.4,vol:.18,delay:.1}),T(h,t,e,{dur:1.4,vol:.14,type:"lowpass",f0:200,f1:1600})}},boss_windup:{gap:.25,play:(h,t,e)=>{g(h,t,e,{type:"sawtooth",f0:90,f1:210,dur:.6,vol:.14})}},boss_slam:{gap:.1,play:(h,t,e)=>{g(h,t,e,{type:"sine",f0:120,f1:30,dur:.45,vol:.4}),T(h,t,e,{dur:.35,vol:.3,type:"lowpass",f0:1800,f1:100})}},boss_charge:{gap:.2,play:(h,t,e)=>{T(h,t,e,{dur:.45,vol:.2,f0:300,f1:1800,q:.8}),g(h,t,e,{type:"sawtooth",f0:70,f1:140,dur:.4,vol:.2})}},boss_bolt:{gap:.1,play:(h,t,e)=>{g(h,t,e,{type:"square",f0:700,f1:200,dur:.2,vol:.14}),g(h,t,e,{type:"sawtooth",f0:1100,f1:300,dur:.18,vol:.08})}},boss_summon:{gap:.3,play:(h,t,e)=>{[196,233,277,311].forEach((s,i)=>g(h,t,e,{type:"sawtooth",f0:s,dur:.5,vol:.11,delay:i*.08}))}},boss_phase:{gap:1,play:(h,t,e)=>{g(h,t,e,{type:"sawtooth",f0:80,f1:400,dur:1.2,vol:.28}),T(h,t,e,{dur:1.2,vol:.22,f0:200,f1:5e3,q:.6})}},boss_die:{gap:1,play:(h,t,e)=>{g(h,t,e,{type:"sawtooth",f0:220,f1:30,dur:1.6,vol:.3}),T(h,t,e,{dur:1.6,vol:.25,type:"lowpass",f0:3500,f1:80})}},victory:{gap:1,play:(h,t,e)=>{[523,659,784,659,784,1047].forEach((s,i)=>g(h,t,e,{type:"square",f0:s,dur:.24,vol:.14,delay:i*.13})),g(h,t,e,{type:"triangle",f0:262,dur:.9,vol:.16})}},defeat:{gap:1,play:(h,t,e)=>{[392,349,311,262].forEach((s,i)=>g(h,t,e,{type:"triangle",f0:s,f1:s*.95,dur:.5,vol:.18,delay:i*.28}))}}};var xe=class{constructor(){this.ctx=null,this.master=null,this.sfxGain=null,this.musicGain=null,this.lastPlay=new Map,this.music=new Vt(this),this.pendingMusic=null,this._unlock=()=>this.unlock();for(let t of["pointerdown","keydown","touchend"])window.addEventListener(t,this._unlock,{passive:!0});w.subscribe(()=>this.applyVolumes()),document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}let e=this.ctx.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=6,this.master=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain.connect(this.master),this.musicGain.connect(this.master),this.master.connect(e).connect(this.ctx.destination),this.applyVolumes(),this.music.resume()}this.ctx.state==="suspended"&&this.ctx.resume()}applyVolumes(){if(!this.ctx)return;let t=this.ctx.currentTime,e=w.get("muted")?0:w.get("master");this.master.gain.setTargetAtTime(e,t,.03),this.sfxGain.gain.setTargetAtTime(w.get("sfx"),t,.03),this.musicGain.gain.setTargetAtTime(w.get("music")*.7,t,.05)}play(t,e={}){let s=Ye[t],i=this.ctx;if(!s||!i||i.state!=="running"||w.get("muted"))return;let a=i.currentTime,o=this.lastPlay.get(t)||0;if(a-o<s.gap)return;this.lastPlay.set(t,a);let r={rate:1,intensity:1,step:0,...e};try{s.play(i,this.sfxGain,a+.001,r)}catch(n){console.warn("[Audio] gagal memainkan",t,n)}}playMusic(t){this.pendingMusic=t,this.music.play(t)}stopMusic(){this.pendingMusic=null,this.music.stop()}},f=new xe;var q=h=>{if(!(!w.get("haptics")||!navigator.vibrate))try{navigator.vibrate(h)}catch{}},Ut=(h=.92,t=1.1)=>h+Math.random()*(t-h),Xt=class{constructor(t){this.game=t;let e=(s,i)=>t.events.on(s,i);e("state",s=>this.onState(s)),e("bossIntro",()=>{f.play("boss_intro"),f.playMusic("boss")}),e("bossDie",()=>{f.play("boss_die"),f.stopMusic(),q([40,40,120])}),e("bossWindup",()=>f.play("boss_windup")),e("bossPhase",()=>{f.play("boss_phase"),q([60,30,60])}),e("bossAttack",({pattern:s})=>{s==="slam"?(f.play("boss_slam"),q(70)):s==="charge"?f.play("boss_charge"):s==="summon"?f.play("boss_summon"):f.play("boss_bolt")}),e("swing",({combo:s})=>f.play(s===2?"swing_heavy":"swing",{rate:Ut(.95,1.05)+s*.04})),e("shoot",({hero:s})=>{s.id==="mage"?f.play("shoot",{rate:Ut()}):f.play("shoot_soft",{rate:s.id==="healer"?1.15:.9})}),e("skill",({id:s})=>{s==="assassin"?f.play("rush"):s==="mage"?f.play("burst"):s==="healer"?f.play("heal"):f.play("buff")}),e("dodge",()=>f.play("dodge")),e("swap",({silent:s})=>!s&&f.play("swap")),e("enemyHit",({heavy:s,dmg:i})=>{s?f.play("hit_heavy"):f.play("hit",{rate:Ut(),intensity:Math.min(1.4,.7+i/60)})}),e("enemyDie",({silent:s})=>!s&&f.play("enemy_die")),e("enemyWindup",()=>f.play("enemy_windup")),e("enemyAttack",({kind:s})=>s==="shot"&&f.play("arrow")),e("heroHurt",({hero:s})=>{f.play("hero_hurt"),s.isPlayer&&q(35)}),e("heroDown",()=>f.play("hero_down")),e("chainReady",()=>f.play("chain_ready")),e("chainStart",()=>{f.play("chain_start"),q([30,20,30])}),e("chainStep",({step:s})=>{f.play("chain_step",{step:s}),q(25)}),e("pickup",({kind:s})=>s==="coin"?f.play("coin",{rate:Ut(.95,1.2)}):f.play("potion")),e("chestAppear",()=>f.play("chest_appear")),e("chestOpen",()=>f.play("chest_open")),e("waveStart",()=>f.play("wave_start")),e("levelStart",()=>f.playMusic("dungeon")),e("waveClear",()=>f.play("wave_clear")),e("trap",({kind:s})=>f.play("trap_"+s)),this.onState(t.state),document.addEventListener("click",s=>{let i=s.target.closest?.("button, .btn, .pcard, .abtn, .chip");i&&f.play(i.dataset.sfx||"ui_click")},!0)}onState(t){t===u.TITLE?f.playMusic("title"):t===u.PLAYING?f.playMusic(this.game.boss?"boss":"dungeon"):t===u.VICTORY?(f.stopMusic(),f.play("victory"),q([60,40,60,40,120])):t===u.DEFEAT&&(f.stopMusic(),f.play("defeat"),q(200))}};function ct(h,t){let e=null,s=i=>{i.pointerId===e&&(e=null,t(!1),h.classList.remove("down"))};return h.addEventListener("pointerdown",i=>{if(e===null){i.preventDefault(),e=i.pointerId,t(!0),h.classList.add("down");try{h.setPointerCapture(i.pointerId)}catch{}}}),h.addEventListener("pointerup",s),h.addEventListener("pointercancel",s),h.addEventListener("lostpointercapture",s),()=>{e=null,t(!1),h.classList.remove("down")}}function Jt(h,t){h.addEventListener("pointerdown",e=>{e.preventDefault(),t(e)})}var Qt=class{constructor(t,e){this.game=t,this.cards=U.map((s,i)=>{let a=_t[s],o=document.createElement("div");return o.className="pcard",o.style.setProperty("--c",a.color),o.setAttribute("role","button"),o.setAttribute("aria-label",`Pilih ${a.name}`),o.innerHTML=`<canvas class="pface" width="16" height="16"></canvas><div class="pinfo"><div class="pname">${a.name}</div><div class="bar"><div class="bar-fill hp"></div></div><div class="bar en"><div class="bar-fill en"></div></div><div class="bar ult"><div class="bar-fill ult"></div></div><div class="ptext"></div><div class="pst"></div></div><span class="ptag"></span><span class="pkey">${i+1}</span>`,Jt(o,()=>t.party.switchTo(i)),e.appendChild(o),this.drawFace(o.querySelector("canvas"),s,a.color),{el:o,fill:o.querySelector(".bar-fill.hp"),en:o.querySelector(".bar-fill.en"),ult:o.querySelector(".bar-fill.ult"),tag:o.querySelector(".ptag"),st:o.querySelector(".pst"),text:o.querySelector(".ptext"),cache:{}}})}drawFace(t,e,s){let i=t.getContext("2d"),a=this.game.assets.get(e==="gilgamesh"?"gil_sprite":window.__skinKey?.(e)||"characters");i.imageSmoothingEnabled=!1,a?i.drawImage(a,yt[e]*16,0,16,16,0,0,16,16):(i.fillStyle=s,i.fillRect(4,3,8,11))}update(){let t=this.game;this.cards.forEach((e,s)=>{let i=t.heroes[s];if(!i)return;e.hid!==i.id&&window.__roster&&window.__roster.card(this,e,i);let a=e.cache,o=t.player===i,r=i.dead,n=`${Math.round(i.hpRatio*100)}%`,l=r?"KO":`${Math.ceil(i.hp)}/${i.maxHp}`;a.active!==o&&(a.active=o,e.el.classList.toggle("active",o)),a.dead!==r&&(a.dead=r,e.el.classList.toggle("dead",r)),a.pct!==n&&(a.pct=n,e.fill.style.width=n,e.fill.classList.toggle("low",i.hpRatio<.3)),a.txt!==l&&(a.txt=l,e.text.textContent=l);let p=`${Math.round(i.energy/i.maxEnergy*100)}%`;a.en!==p&&(a.en=p,e.en.style.width=p);let ug=Math.round(i.ult)+"%";a.ul!==ug&&(a.ul=ug,e.ult.style.width=ug,e.el.classList.toggle("ultrdy",i.ult>=100));let tg=r?"KO":o?"AKTIF":"STANDBY";a.tg!==tg&&(a.tg=tg,e.tag.textContent=tg);let d=r?"":i.skillCd>0?`${Math.ceil(i.skillCd)}s`:i.energy>=O[i.id].cost?"OK":"EN",x=r?"":`J:${d} L:${i.ult>=100?"OK":Math.floor(i.ult)+"%"}${E(i,"atk")?" ATK+":""}`;a.st!==x&&(a.st=x,e.st.textContent=x)})}};var Zt=class{constructor(t){this.game=t;let e=s=>document.getElementById(s);this.el=e("hud"),this.party=new Qt(t,e("party")),this.wave=e("hud-wave"),this.enemies=e("hud-enemies"),this.gold=e("hud-gold"),this.bossEl=e("boss"),this.bossName=e("boss-name"),this.bossPhase=e("boss-phase"),this.bossFill=e("boss-fill"),this.toastEl=e("toast"),this.cache={},t.onNotify=s=>this.toast(s),this._tick=this._tick.bind(this),requestAnimationFrame(this._tick)}set(t,e,s,i="textContent"){this.cache[t]!==s&&(this.cache[t]=s,e[i]=s)}_tick(){let t=this.game,e=t.state===u.PLAYING||t.state===u.PAUSED,tw=window.__townHud&&window.__townHud.on();if(this.el.classList.toggle("hidden",!(e||tw)),e){this.party.update(),this.set("wave",this.wave,t.waves.label),this.set("enemies",this.enemies,`Musuh: ${t.enemies.filter(i=>!i.isBoss&&!i.isTower&&(i.targetable||i.state==="spawn")).length}`),this.set("gold",this.gold,`Gold: ${t.stats.gold}`);let s=t.boss;if(this.bossEl.classList.toggle("hidden",!s),s){this.set("bname",this.bossName,s.name),this.set("bphase",this.bossPhase,s.state==="spawn"?"":`${(s.dio||s.ra||s.setg)?"PHASE ":"Fase "}${s.phase+1}/${s.cfg.phases.length}`);let i=`${(s.hpRatio*100).toFixed(1)}%`;this.cache.bfillw!==i&&(this.cache.bfillw=i,this.bossFill.style.width=i),this.bossEl.classList.toggle("immune",!!s.immune&&s.state!=="spawn")}}requestAnimationFrame(this._tick)}toast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("show"),this.toastEl.offsetWidth,this.toastEl.classList.add("show")}};var Ge=[["master","Volume Utama"],["music","Musik"],["sfx","Efek Suara"]],je=[["muted","Bisukan semua suara"],["shake","Getar layar"],["damageNumbers","Angka damage"],["lighting","Pencahayaan dinamis"],["haptics","Getar perangkat (mobile)"],["showFps","Tampilkan FPS"]],te=class{constructor(t){this.game=t,this.root=document.getElementById("screen-settings"),this.fpsEl=document.getElementById("fps"),this.build(),w.subscribe(i=>{this.sync(),i==="showFps"&&this.fpsEl.classList.toggle("hidden",!w.get("showFps"))}),this.fpsEl.classList.toggle("hidden",!w.get("showFps"));let e=document.getElementById("btn-mute"),s=()=>{e.innerHTML=w.get("muted")?"&#9835;&#215;":"&#9835;",e.classList.toggle("off",w.get("muted"))};e.onclick=()=>w.set("muted",!w.get("muted")),w.subscribe(s),s(),window.addEventListener("keydown",i=>{i.code==="Escape"&&this.isOpen()&&(i.preventDefault(),this.close())}),this.trackFps()}isOpen(){return!this.root.classList.contains("hidden")}open(){this.game.uiLock=!0,this.sync(),this.root.classList.remove("hidden"),this.root.querySelector("input,button")?.focus()}close(){this.root.classList.add("hidden"),setTimeout(()=>this.game.uiLock=!1,120)}build(){let t=document.createElement("div");t.className="card settings-card",t.innerHTML="<h2>Pengaturan</h2>",this.inputs={};for(let[i,a]of Ge){let o=document.createElement("label");o.className="set-row",o.innerHTML=`<span>${a}</span><input type="range" min="0" max="100" step="1" /><b></b>`;let r=o.querySelector("input");r.addEventListener("input",()=>{w.set(i,Number(r.value)/100),f.unlock()}),r.addEventListener("change",()=>f.play(i==="music"?"ui_click":"hit")),this.inputs[i]={input:r,out:o.querySelector("b")},t.append(o)}for(let[i,a]of je){let o=document.createElement("label");o.className="set-row toggle",o.innerHTML=`<span>${a}</span><input type="checkbox" />`;let r=o.querySelector("input");r.addEventListener("change",()=>w.set(i,r.checked)),this.inputs[i]={input:r},t.append(o)}if(document.fullscreenEnabled){let i=document.createElement("button");i.className="btn ghost",i.textContent="Layar Penuh",i.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}),t.append(i)}let e=document.createElement("button");e.className="btn ghost",e.textContent="Kembalikan Default",e.onclick=()=>w.reset();let s=document.createElement("button");s.className="btn",s.textContent="Kembali",s.dataset.sfx="ui_back",s.onclick=()=>this.close(),t.append(e,s),this.root.replaceChildren(t),this.root.addEventListener("pointerdown",i=>i.target===this.root&&this.close())}sync(){for(let[t]of Ge){let{input:e,out:s}=this.inputs[t];e.value=Math.round(w.get(t)*100),s.textContent=`${e.value}%`}for(let[t]of je)this.inputs[t].input.checked=w.get(t)}trackFps(){let t=0,e=performance.now(),s=i=>{t++,i-e>=500&&(w.get("showFps")&&(this.fpsEl.textContent=`${Math.round(t*1e3/(i-e))} FPS`),t=0,e=i),requestAnimationFrame(s)};requestAnimationFrame(s)}};var Ve="hollow-crypt-best",Ke=()=>{try{return Number(localStorage.getItem(Ve))||0}catch{return 0}},vs=h=>{try{localStorage.setItem(Ve,String(h))}catch{}},ws=h=>`${Math.floor(h/60)}:${String(Math.floor(h%60)).padStart(2,"0")}`,ee=class{constructor(t){this.game=t,this.settingsPanel=new te(t);let e=s=>document.getElementById(s);this.screens={title:e("screen-title"),pause:e("screen-pause"),end:e("screen-end")},this.endTitle=e("end-title"),this.endText=e("end-text"),this.rankEl=e("end-rank"),this.statsEl=e("end-stats"),this.rewardsEl=e("end-rewards"),this.rewardList=e("end-reward-list"),this.bestEl=e("end-best"),this.titleBest=e("best-score"),e("btn-start").onclick=()=>window.__modeUI?window.__modeUI.open(()=>t.start()):t.start(),e("btn-resume").onclick=()=>t.resume(),e("btn-restart-pause").onclick=()=>t.restart(),e("btn-restart-end").onclick=()=>t.restart(),e("btn-pause").onclick=()=>t.pause(),e("btn-title-pause").onclick=()=>t.toTitle(),e("btn-title-end").onclick=()=>t.toTitle(),e("btn-howto").onclick=()=>e("howto").classList.toggle("hidden"),e("btn-settings-title").onclick=()=>this.settingsPanel.open(),e("btn-settings-pause").onclick=()=>this.settingsPanel.open(),t.onStateChange=s=>this.show(s),this.show(t.state)}show(t){let e=this.screens;e.title.classList.toggle("hidden",t!==u.TITLE),e.pause.classList.toggle("hidden",t!==u.PAUSED);let s=t===u.VICTORY||t===u.DEFEAT;e.end.classList.toggle("hidden",!s);let i=Ke();this.titleBest.textContent=i?`Skor terbaik: ${i}`:"",s&&this.renderEnd(t===u.VICTORY)}renderEnd(t){let e=this.game,s=e.result,i=s.stats;window.__bankGold&&window.__bankGold(s,i.gold);this.endTitle.textContent=t?"Dungeon Cleared":"Defeated",this.endTitle.className=t?"win":"lose",this.endText.textContent=t?(window.__mode&&window.__mode.mode==="random")?`${window.__mode.rounds} ronde selesai. Crypt kembali sunyi.`:"Keenam boss tumbang. Crypt kembali sunyi.":i.bossDefeated?"Party jatuh.":`Party jatuh di ${e.waves.label}.`,this.rankEl.textContent=s.rank,this.rankEl.className=`rank-${s.rank==="-"?"x":s.rank.toLowerCase()}`;let a=[["Waktu",ws(i.time)],["Musuh dikalahkan",i.kills],["Gold terkumpul (masuk Shop)",i.gold],["Hero gugur",i.ko],["Damage diterima",Math.round(i.damageTaken)]];t&&a.push(["Bonus boss",`+${s.bossBonus}`],["Bonus waktu",`+${s.timeBonus}`],["Bonus hero hidup",`+${s.aliveBonus}`]),a.push(["SKOR",s.score]),this.statsEl.replaceChildren(...a.map(([n,l],p)=>{let d=document.createElement("li");p===a.length-1&&(d.className="total");let x=document.createElement("span");x.textContent=n;let v=document.createElement("b");return v.textContent=String(l),d.append(x,v),d}));let o=t?i.chestRewards:[];this.rewardsEl.classList.toggle("hidden",o.length===0),this.rewardList.replaceChildren(...o.map(n=>{let l=document.createElement("li"),p=document.createElement("img");p.alt="",p.src=this.iconUrl(n.icon);let d=document.createElement("span");return d.textContent=n.text,l.append(p,d),l}));let r=Ke();t&&s.score>r?(vs(s.score),this.bestEl.textContent="Skor terbaik baru!"):this.bestEl.textContent=r?`Skor terbaik: ${r}`:""}iconUrl(t){let e=this.game.assets.get(t);return e?e.src:""}};var se=class{constructor(t,e,s,i){this.zone=t,this.base=e,this.knob=s,this.touch=i,this.id=null,this.ox=0,this.oy=0,this._down=a=>{if(this.id===null){a.preventDefault(),this.id=a.pointerId,this.ox=a.clientX,this.oy=a.clientY;try{t.setPointerCapture(a.pointerId)}catch{}e.style.left=`${this.ox}px`,e.style.top=`${this.oy}px`,e.classList.add("on"),this._move(a)}},this._moveEv=a=>{a.pointerId===this.id&&(a.preventDefault(),this._move(a))},this._up=a=>{a.pointerId===this.id&&this.release()},t.addEventListener("pointerdown",this._down),t.addEventListener("pointermove",this._moveEv),t.addEventListener("pointerup",this._up),t.addEventListener("pointercancel",this._up),t.addEventListener("lostpointercapture",this._up)}_move(t){let e=t.clientX-this.ox,s=t.clientY-this.oy,i=Math.hypot(e,s);i>46&&(e=e/i*46,s=s/i*46),this.knob.style.transform=`translate(${e}px, ${s}px)`;let a=Math.min(1,i/46);if(a<.12){this.touch.moveX=0,this.touch.moveY=0;return}let o=(a-.12)/(1-.12),r=Math.hypot(e,s)||1;this.touch.moveX=e/r*o,this.touch.moveY=s/r*o}release(){this.id=null,this.touch.moveX=0,this.touch.moveY=0,this.knob.style.transform="translate(0px, 0px)",this.base.classList.remove("on")}dispose(){let t=this.zone;t.removeEventListener("pointerdown",this._down),t.removeEventListener("pointermove",this._moveEv),t.removeEventListener("pointerup",this._up),t.removeEventListener("pointercancel",this._up),t.removeEventListener("lostpointercapture",this._up)}};var ie=class{constructor(t){this.game=t,this.touch=t.touch,this.root=document.getElementById("touch"),this.atk=document.getElementById("btn-atk"),this.enabled=/[?&]touch\b/.test(location.search)||window.matchMedia&&matchMedia("(pointer: coarse)").matches,this.joy=new se(document.getElementById("joy-zone"),document.getElementById("joy-base"),document.getElementById("joy-knob"),this.touch),this.forceUpAtk=ct(this.atk,e=>{this.touch.attack=e}),this._first=e=>{e.pointerType==="touch"&&(this.enabled=!0,window.removeEventListener("pointerdown",this._first,!0))},this.enabled||window.addEventListener("pointerdown",this._first,!0),this.cache={},this._tick=this._tick.bind(this),requestAnimationFrame(this._tick)}_tick(){let t=this.game,e=this.enabled&&t.state===u.PLAYING;this.cache.show!==e&&(this.cache.show=e,this.root.classList.toggle("hidden",!e),e||(this.joy.release(),this.forceUpAtk(),this.touch.release())),t.touchOn=this.enabled,requestAnimationFrame(this._tick)}};var ae=class{constructor(t){this.g=t;let e=s=>document.getElementById(s);this.root=e("actions"),this.chainEl=e("chain"),this.fill=e("chain-fill"),this.txt=e("chain-text"),this.b={skill:e("a-skill"),dash:e("a-dash"),chain:e("a-chain")},this.c={},this.force=[ct(this.b.skill,s=>{t.touch.skill=s}),ct(this.b.dash,s=>{t.touch.dodge=s})],Jt(this.b.chain,()=>t.chain.activate()),this._t=this._t.bind(this),requestAnimationFrame(this._t)}set(t,e,s,i){this.c[t]!==s&&(this.c[t]=s,i(e,s))}_t(){let t=this.g,e=t.player,s=t.chain,i=t.state===u.PLAYING,a=this.b.skill;if(this.c.pl!==i&&(this.c.pl=i,i||this.force.forEach(l=>l())),this.set("t",this.root,!!t.touchOn,(l,p)=>{l.classList.toggle("t",p),this.chainEl.classList.toggle("t",p)}),e){let l=O[e.id];this.set("id",a,e.id,d=>{d.querySelector(".al").textContent=l.short,d.style.setProperty("--c",l.color)});let p=e.skillCd>0?e.skillCd/e.skillMax:0;this.set("scd",a,Math.round(p*50),(d,x)=>d.style.setProperty("--cd",x/50)),this.set("soff",a,e.skillCd>0||e.energy<l.cost,(d,x)=>d.classList.toggle("off",x)),this.set("dcd",this.b.dash,Math.round(e.dodgeCd/Tt*50),(d,x)=>{d.style.setProperty("--cd",x/50),d.classList.toggle("off",x>0)})}let o=s.run>0?1:s.cd>0?s.cd/de:1-s.gauge/100;this.set("ccd",this.b.chain,Math.round(o*50),(l,p)=>l.style.setProperty("--cd",p/50)),this.set("crdy",this.b.chain,s.ready,(l,p)=>l.classList.toggle("ready",p));let r=Math.floor(s.gauge);this.set("gw",this.fill,r,(l,p)=>{l.style.width=`${p}%`});let n=s.run>0?"CHAIN ATTACK!":s.gauge>=100&&s.cd>0?`Chain cooldown ${Math.ceil(s.cd)}s`:s.ready?t.touchOn?"CHAIN ATTACK SIAP!":"CHAIN ATTACK siap - tekan F":`CHAIN ATTACK ${r}%`;this.set("gt",this.txt,n,(l,p)=>{l.textContent=p,this.chainEl.classList.toggle("full",s.gauge>=100)}),requestAnimationFrame(this._t)}};var oe=class{constructor(t){this.game=t,this.top=document.getElementById("cine-top"),this.bottom=document.getElementById("cine-bottom"),this.banner=document.getElementById("banner"),this.title=document.getElementById("banner-title"),this.sub=document.getElementById("banner-sub"),this.timer=0;let e=t.events;e.on("bossIntro",({name:s,level:i})=>this.show(s.toUpperCase(),`${(window.__mode&&window.__mode.mode==="random")?"Ronde":"Level"} ${i}`,"boss",2600)),e.on("levelStart",({level:s})=>this.show(`${(window.__mode&&window.__mode.mode==="random")?"RONDE":"LEVEL"} ${s}`,"","wave",1100)),e.on("bossPhase",b=>b&&b.apep?this.show("PHASE 2","CHAOS DEVOURER","phase",2200):b&&b.setg?this.show("PHASE 2","CHAOS UNLEASHED","phase",2200):b&&b.ra?this.show("PHASE 2","SOLAR ECLIPSE","phase",2200):b&&b.dio?this.show("PHASE 2","THE WORLD","phase",2200):this.show("AMUK!","Sang Vampir memasuki fase baru","phase",1800)),e.on("waveStart",({index:s})=>s>1&&this.show(`WAVE ${s}`,"","wave",1100)),e.on("chainStart",()=>this.bars(!0)),e.on("state",()=>this.bars(!1))}bars(t){this.top.classList.toggle("on",t),this.bottom.classList.toggle("on",t),clearTimeout(this.barTimer),t&&(this.barTimer=setTimeout(()=>this.bars(!1),2600))}show(t,e,s,i){this.title.textContent=t,this.sub.textContent=e,this.banner.className=`banner show ${s}`,clearTimeout(this.timer),this.timer=setTimeout(()=>this.banner.className="banner",i)}};async function ks(){let h=document.getElementById("loading-fill"),t=document.getElementById("screen-loading"),e=new mt(be);await e.loadAll(i=>{h.style.width=`${Math.round(i*100)}%`});window.__prepSkins&&window.__prepSkins(e);let s=new Kt(document.getElementById("game"),e);new Xt(s),window.__hcUI={Qt,Jt,ct,O,z:new Zt(s)},new ee(s),new ie(s),window.__hcUI.a=new ae(s),new oe(s),window.__initShop&&window.__initShop(s,e),window.__initTag&&window.__initTag(s),window.__initTower&&window.__initTower(s),window.__initCards&&window.__initCards(s,e),window.__initBossSelect&&window.__initBossSelect(s,e),t.classList.add("hidden"),e.failed.length&&console.warn("Aset gagal dimuat (placeholder dipakai):",e.failed),window.__hcGame=s,/debug|test/.test(location.search)&&(window.__game=s,window.__audio=f)}ks().catch(h=>{console.error(h),document.getElementById("loading-text").textContent="Gagal memulai game. Lihat console."});})();
});

/* >>> blok #20 [blok-20] */
HC.add(20,"blok-20",function(){
/* ===== GAME MODE SELECTION (modul mandiri) =====
   Normal  : alur lama (Level 1-5 berurutan, boss per level).
   Random  : 1-5 ronde; tiap ronde = satu level (wave + skala kesulitan ronde ke-n) dengan boss acak
             dari 5 boss yang sudah ada, tanpa duplikat. Urutan diacak ulang tiap permainan baru.
   Hook ke game: bossDef (pemilih boss), Lt.maxLv (jumlah ronde), Game.start (acak urutan), tombol Start di title. */
(()=>{
const POOL=["placeholderBoss","bossLv2","bossLv3","bossLv4","bossLv5"],ALLB=POOL.concat(["bossLv6","bossLv7","bossLv8","bossLv9","bossLv10"]),KEY="hc_mode_v1";
const M=window.__mode={mode:"normal",rounds:5,order:[],pick:[],
 roll(){this.order=[];if(this.mode!=="random")return;
  while(this.order.length<this.rounds){const p=(this.pick&&this.pick.length?this.pick:POOL).slice();
   for(let i=p.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[p[i],p[j]]=[p[j],p[i]]}
   if(this.order.length&&p[0]===this.order[this.order.length-1])p.push(p.shift());
   for(const id of p){if(this.order.length<this.rounds)this.order.push(id)}}}};
try{const o=JSON.parse(localStorage.getItem(KEY)||"null");if(o){if(o.mode==="random")M.mode="random";if(o.rounds>=1&&o.rounds<=5)M.rounds=o.rounds|0;if(Array.isArray(o.pick))M.pick=o.pick.filter((id,i,a)=>ALLB.includes(id)&&a.indexOf(id)===i)}}catch(e){}
const $=id=>document.getElementById(id);
let onGo=null;
function sync(){
 const rnd=M.mode==="random";
 $("mode-normal").setAttribute("aria-checked",String(!rnd));$("mode-random").setAttribute("aria-checked",String(rnd));
 $("mode-rounds").classList.toggle("hidden",!rnd);
 document.querySelectorAll("#mode-rounds .mr-chip").forEach(b=>b.setAttribute("aria-checked",String(+b.dataset.n===M.rounds)));
 $("mr-hint").textContent=M.rounds===1?"1 ronde: 1 boss acak.":`${M.rounds} ronde: ${M.rounds} boss berbeda, urutan diacak. Kesulitan naik tiap ronde.`;
 try{localStorage.setItem(KEY,JSON.stringify({mode:M.mode,rounds:M.rounds,pick:M.pick}))}catch(e){}
 window.__bossPickSync&&window.__bossPickSync();
}
function show(on){$("screen-mode").classList.toggle("hidden",!on);$("screen-title").classList.toggle("hidden",on)}
window.__modeUI={sync,
 open(cb){onGo=cb;sync();show(true);const f=$(M.mode==="random"?"mode-random":"mode-normal");f&&f.focus()},
 close(){show(false)}};
$("mode-normal").onclick=()=>{M.mode="normal";sync()};
$("mode-random").onclick=()=>{M.mode="random";sync()};
document.querySelectorAll("#mode-rounds .mr-chip").forEach(b=>b.onclick=()=>{M.rounds=+b.dataset.n;sync()});
$("mode-back").onclick=()=>show(false);
$("mode-go").onclick=()=>{$("screen-mode").classList.add("hidden");const cb=onGo;onGo=null;cb&&cb()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("screen-mode").classList.contains("hidden"))show(false)});
sync();
})();
});

/* >>> blok #46 [town-interact-module] */
HC.add(46,"town-interact-module",function(){
/* ===== TOWN HUB UPDATE 1.2 — PHASE 10: INTERACTION SYSTEM =====
   Interaksi objek di Town Hub (kota + interior). (PHASE 12: interaksi "Bicara" dengan NPC ditambahkan lewat sistem ini — lihat town-dialogue-module.) TIDAK membuat NPC, dialog, atau toko; tidak mengubah movement, kontrol lama, combat,
   kartu/pet/senjata, maupun save (tidak ada key localStorage baru; status peti hanya di memori selama Town Hub terbuka).
   TOMBOL : Space = aksi/interaksi (tombol aksi utama game; di kota tidak dipakai untuk hal lain). E/Tab tetap ganti hero, ↑ di pintu tetap masuk.
            Layar sentuh: ketuk petunjuk "KETUK ..." di bawah layar. Space tidak menggerakkan pemain; semua interaksi non-modal.
   INDIKATOR: gelembung emas melayang di atas objek (↑/↓ pintu, i papan, ! peti, ? dekorasi) + petunjuk di bawah layar "[SPACE] Periksa: Sumur".
   OBJEK  : • PINTU  — semua bangunan ber-interior (masuk) dan pintu keluar interior (memakai navigasi Phase 8); Gerbang Portal = pesan info.
            • PETI   — peti di semua interior: buka/tutup dengan animasi (aset peti game); isi belum dapat diambil.
            • PAPAN  — papan penunjuk (signpost): panel arah+jarak ke 7 bangunan penting; menutup otomatis jika menjauh / Space / Esc.
            • DEKOR  — sumur, air mancur, kotak surat, bangku, api unggun, orang-orangan sawah, kios, tong/peti kayu, panji, lentera, gerobak, bedeng bunga;
                       interior: rak, meja peta, rak senjata, zirah, perapian, kuali, ranjang, keranjang pet, landasan, tungku, tangga, dll → pesan singkat + efek kilau.
   Hook (patch kecil di modul kota & navigasi): __townEnv.objs, nav.afterStep/frame/overlay/escape/reset/prompt/sprite. API: window.__townInteract = { target, validate, DEF, KEY } */
(()=>{
"use strict";
const NAV=()=>window.__townNav,ENV=()=>window.__townEnv,TI=window.__townInterior,TN=window.__town;
if(!TI||!TN){console.warn("[TownInteract] modul kota/interior tidak ditemukan; interaksi dilewati");return}
const TS=16,R=Math.round,TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),KEY="Space";
const RD=11,HB={hw:5,h:6},NRD=22;                    /* NRD: jangkauan bicara dengan NPC (PHASE 12) */
/* ---------- tabel interaksi ---------- */
const DEF={
 /* luar ruangan */
 signpost:{kind:"board",label:"Papan Informasi",verb:"Baca",g:"i"},
 well:{kind:"deco",label:"Sumur",msg:"Air sumur terasa dingin dan jernih.",fx:"#7cc4f0"},
 fountain:{kind:"deco",label:"Air Mancur",msg:"Percikan air mancur membuat alun-alun terasa sejuk.",fx:"#d6f1ff"},
 mailbox:{kind:"deco",label:"Kotak Surat",msg:"Kosong. Belum ada surat untuk Anda.",fx:"#f2c14e"},
 bench:{kind:"deco",label:"Bangku",msg:"Bangku kayu yang nyaman untuk beristirahat.",fx:"#c79257"},
 campfire:{kind:"deco",label:"Api Unggun",msg:"Bara api unggun masih hangat.",fx:"#e8892d"},
 scarecrow:{kind:"deco",label:"Orang-orangan Sawah",msg:"Jerami tua dan topi lusuh. Burung-burung tampak tidak takut.",fx:"#f0c968"},
 market_stall:{kind:"deco",label:"Kios Pasar",msg:"Kios ini sedang tutup.",fx:"#d4453b"},
 barrel:{kind:"deco",label:"Tong",msg:"Tong kayu tertutup rapat.",fx:"#c79257"},
 crate:{kind:"deco",label:"Peti Kayu",msg:"Hanya berisi perlengkapan biasa.",fx:"#c79257"},
 sacks:{kind:"deco",label:"Karung",msg:"Karung berisi bahan kasar.",fx:"#d2c3a6"},
 banner_pole:{kind:"deco",label:"Panji Kota",msg:"Lambang kota berkibar tertiup angin.",fx:"#f2c14e"},
 stone_lantern:{kind:"deco",label:"Lentera Batu",msg:"Lentera batu menyala lembut.",fx:"#f0c968"},
 cart:{kind:"deco",label:"Gerobak",msg:"Gerobak jerami milik pedagang keliling.",fx:"#d9a441"},
 flowerbed:{kind:"deco",label:"Bedeng Bunga",msg:"Bunga-bunga tumbuh subur dan wangi.",fx:"#e58aa8"},
 anvil:{kind:"deco",label:"Landasan",msg:"Penuh bekas pukulan palu.",fx:"#adc1cf"},
 forge:{kind:"deco",label:"Tungku",msg:"Tungku menyala panas.",fx:"#e8892d"},
 /* interior */
 chest:{kind:"chest",label:"Peti",verb:"Buka",g:"!"},
 shelf_books:{kind:"deco",label:"Rak Buku",msg:"Buku-buku tua tentang sejarah dan petualangan.",fx:"#f2c14e"},
 shelf_goods:{kind:"deco",label:"Rak Barang",msg:"Barang-barang tersusun rapi.",fx:"#f2c14e"},
 shelf_potions:{kind:"deco",label:"Rak Ramuan",msg:"Botol-botol ramuan berkilau.",fx:"#8a5ad0"},
 map_table:{kind:"deco",label:"Meja Peta",msg:"Peta wilayah dengan penanda merah di beberapa titik.",fx:"#f2c14e"},
 weapon_rack:{kind:"deco",label:"Rak Senjata",msg:"Senjata-senjata terawat dan siap pakai.",fx:"#adc1cf"},
 armor_stand:{kind:"deco",label:"Patung Zirah",msg:"Zirah baja yang mengilap.",fx:"#adc1cf"},
 fireplace:{kind:"deco",label:"Perapian",msg:"Api berderak hangat di dalam perapian.",fx:"#e8892d"},
 cauldron:{kind:"deco",label:"Kuali",msg:"Cairan hijau menggelegak pelan.",fx:"#5cbf6a"},
 bed:{kind:"deco",label:"Tempat Tidur",msg:"Tempat tidur rapi dengan selimut hangat.",fx:"#7d9bc7"},
 pet_basket:{kind:"deco",label:"Keranjang Pet",msg:"Keranjang empuk, masih terasa hangat.",fx:"#d96a52"},
 pet_bowl:{kind:"deco",label:"Mangkuk Pet",msg:"Mangkuk makanan pet.",fx:"#adc1cf"},
 stairs:{kind:"deco",label:"Tangga",msg:"Tangga ini belum bisa dinaiki.",fx:"#aaa8b4"},
 bar_counter:{kind:"deco",label:"Meja Bar",msg:"Bekas mug masih basah.",fx:"#f2c14e"}};
const CHEST_TXT={town_hall:"Arsip dokumen kota tersimpan di dalamnya.",general_shop:"Persediaan cadangan toko.",blacksmith:"Besi tempa dan perkakas.",tavern:"Persediaan bekal tavern.",pet_house:"Mainan dan makanan pet.",hero_hall:"Perlengkapan latihan para hero.",house_a:"Barang pribadi milik penghuni.",house_b:"Barang pribadi milik penghuni.",house_c:"Barang pribadi milik penghuni."};
const GLYPH={"!":["..#..","..#..","..#..",".....","..#.."],"i":["..#..",".....",".##..","..#..",".###."],"t":[".....",".....","#.#.#",".....","....."],"?":[".###.","#...#","..##.",".....","..#.."],"u":["..#..",".###.","#.#.#","..#..","..#.."],"d":["..#..","..#..","#.#.#",".###.","..#.."]};
const LAND=[["hall","Balai Kota"],["shop","Toko Umum"],["forge","Pandai Besi"],["tavern","Tavern"],["pet","Pet House"],["hero","Hero Hall"],["portal","Gerbang Portal"]];
const ARROW=["→","↘","↓","↙","←","↖","↑","↗"];

/* ---------- state ---------- */
const S={cur:null,show:0,cd:0,pressed:false,navText:"",sig:"",out:null,fx:[],open:{},msgT:0,board:null,boardObj:null,prompt:null,msg:null,boardEl:null,coarse:false};
let installed=false;
function css(){if(document.getElementById("town-interact-css"))return;const st=document.createElement("style");st.id="town-interact-css";
 st.textContent="#town-map .tm-prompt.ix{pointer-events:auto;cursor:pointer;bottom:34px}#town-map .tm-prompt kbd{background:#ffe9a8;color:#25131a;border:1px solid #25131a;border-bottom-width:3px;border-radius:3px;padding:0 6px;margin-right:7px;font:800 10px ui-monospace,Menlo,Consolas,monospace}"+
 "#town-map .tm-msg{position:absolute;left:50%;bottom:78px;transform:translateX(-50%);max-width:min(440px,88vw);background:rgba(26,15,34,.92);border:2px solid #8a5a2b;color:#efe8fa;font:12px/1.45 ui-monospace,Menlo,Consolas,monospace;padding:7px 12px;pointer-events:none;opacity:0;transition:opacity .25s;text-align:center}#town-map .tm-msg.on{opacity:1}#town-map .tm-msg b{display:block;color:#ffe9a8;letter-spacing:.04em;margin-bottom:2px}"+
 "#town-map .tm-board{position:absolute;left:50%;top:46px;transform:translateX(-50%);width:min(430px,92vw);background:rgba(26,15,34,.95);border:2px solid #e8b04d;color:#efe8fa;font:12px/1.5 ui-monospace,Menlo,Consolas,monospace;padding:9px 14px;pointer-events:none;opacity:0;transition:opacity .2s;display:none}#town-map .tm-board.on{opacity:1;display:block}"+
 "#town-map .tm-board h3{margin:0 0 6px;font-size:13px;color:#ffe9a8;letter-spacing:.06em;border-bottom:1px solid #8a5a2b;padding-bottom:4px}#town-map .tm-board .r{display:flex;gap:8px}#town-map .tm-board .r i{font-style:normal;width:16px;color:#e8b04d;text-align:center}#town-map .tm-board .r s{text-decoration:none;flex:1}#town-map .tm-board .r u{text-decoration:none;color:#b9a9d0}#town-map .tm-board p{margin:7px 0 0;font-size:11px;color:#b9a9d0}";
 document.head.appendChild(st)}
function dom(){const env=ENV();if(!env||!env.ov)return false;css();
 if(!S.prompt||!S.prompt.isConnected){S.prompt=document.createElement("div");S.prompt.className="tm-prompt ix";S.prompt.setAttribute("role","button");
  S.prompt.addEventListener("pointerdown",e=>{e.stopPropagation()});S.prompt.addEventListener("click",e=>{e.stopPropagation();S.pressed=true});env.ov.appendChild(S.prompt)}
 if(!S.msg||!S.msg.isConnected){S.msg=document.createElement("div");S.msg.className="tm-msg";env.ov.appendChild(S.msg)}
 if(!S.boardEl||!S.boardEl.isConnected){S.boardEl=document.createElement("div");S.boardEl.className="tm-board";env.ov.appendChild(S.boardEl)}
 return true}

/* ---------- geometri ---------- */
const rectD=(px,py,x0,y0,x1,y1)=>Math.hypot(Math.max(0,x0-px,px-x1),Math.max(0,y0-py,py-y1));
const foot=(cx,by,w,h)=>[cx-w/2,by-Math.min(h,8),cx+w/2,by];
function outList(){const env=ENV();if(!env||!env.objs)return[];if(S.out&&S.out.src===env.objs)return S.out.list;
 const list=[];for(const o of env.objs){const d=DEF[o.n];if(!d||d.kind==="chest"||o.n==="stairs")continue;const f=foot(o.x,o.sy,o.w,o.h);
  list.push({key:"o"+list.length,n:o.n,d,x0:f[0],y0:f[1],x1:f[2],y1:f[3],x:o.x,y:o.sy,bub:{x:o.x,y:o.sy-o.h-4}})}
 S.out={src:env.objs,list};return list}
function inList(){const st=NAV().state;if(!st.room)return[];if(S.in&&S.in.room===st.room)return S.in.list;
 const list=[];for(const it of st.room.items){const d=DEF[it.n];if(!d||it.floor)continue;const f=foot(it.cx,it.by,it.w,it.h);
  list.push({key:"i"+it.tx+","+it.ty+it.n,n:it.n,d,it,x0:f[0],y0:f[1],x1:f[2],y1:f[3],x:it.cx,y:it.by,bub:{x:it.cx,y:it.by-it.h-4}})}
 S.in={room:st.room,list};return list}
function portalTarget(){const env=ENV(),ST=env.ST;for(const b of TN.layout.buildings){if(b.type!=="portal")continue;
  if(Math.hypot(ST.x-b.x,ST.y-(b.y+8))<=24)return{key:"portal",n:"portal",d:{kind:"deco",label:"Gerbang Portal Dungeon",msg:"Portal berdenyut pelan. Jalur ke dungeon belum dibuka dari kota ini.",fx:"#8a5ad0"},x:b.x,y:b.y+8,bub:{x:b.x,y:b.entrance.y-30}}}
 return null}
function pick(inside){const env=ENV(),ST=env.ST;let best=null,bd=1e9;
 const list=inside?inList():outList(),keep=S.cur&&S.cur.key;
 for(const t of list){const d=rectD(ST.x,ST.y,t.x0,t.y0,t.x1,t.y1)-(t.key===keep?3:0);if(d<=RD&&(d<bd||(d===bd&&t.y>(best?best.y:-1)))){bd=d;best=t}}
 if(!best&&!inside)best=portalTarget();
 /* PHASE 12: NPC dalam jangkauan bicara didahulukan (memakai tombol & petunjuk interaksi yang sama) */
 const NPm=window.__townNpc,DG=window.__townDialogue;
 if(NPm&&NPm.near&&DG){let n=NPm.near(ST.x,ST.y,inside,NRD+(keep&&keep==="npc:"+(S.cur&&S.cur.npc&&S.cur.npc.id)?3:0));
  /* PHASE 13: penjaga layanan berdiri di balik meja (26–29 px) → jangkauan bicara mereka diperluas +14 px */
  if(!n&&inside&&window.__townServices&&NPm.inside){let bk=1e9;for(const q of NPm.inside()){if(!window.__townServices.KEEP[q.id])continue;const dq=Math.hypot(ST.x-q.x,ST.y-q.y);if(dq<=NRD+14&&dq<bk){bk=dq;n=q}}}
  if(n){const inf=DG.info(n);return{key:"npc:"+n.id,kind:"npc",npc:n,d:{kind:"npc",label:inf.name+" ("+inf.title+")",g:"t"},x:n.x,y:n.y,x0:n.x,y0:n.y,x1:n.x,y1:n.y,bub:{x:n.x,y:n.y-20}}}}
 return best}
function doorBub(inside){const nv=NAV();if(inside){const r=nv.state.room;return{x:(r.c+.5)*TS,y:(r.H-1)*TS-6}}const b=nv.nearDoor();return b?{x:b.x,y:b.entrance.y-26}:{x:0,y:0}}

/* ---------- aksi ---------- */
function msg(title,text){if(!dom())return;S.msg.innerHTML="<b></b><span></span>";S.msg.firstChild.textContent=title;S.msg.lastChild.textContent=text;S.msg.classList.add("on");S.msgT=2.8}
function hideMsg(){S.msgT=0;if(S.msg)S.msg.classList.remove("on")}
function spark(t,col){S.fx.push({x:t.x,y:t.y-Math.min(10,(t.y1!==undefined?t.y1-t.y0:8)),t:0,col:col||"#ffe9a8"})}
function closeBoard(){if(S.boardEl)S.boardEl.classList.remove("on");S.boardObj=null}
function openBoard(t){if(!dom())return;const bd=TN.layout.buildings,rows=[];
 for(const[type,name]of LAND){const b=bd.find(x=>x.type===type);if(!b)continue;const dx=b.x-t.x,dy=b.entrance.y-t.y,dist=Math.round(Math.hypot(dx,dy)/TS),a=Math.atan2(dy,dx),ar=dist<4?"•":ARROW[((Math.round(a/(TAU/8))%8)+8)%8];
  rows.push("<div class='r'><i>"+ar+"</i><s>"+name+"</s><u>"+(dist<4?"di dekat sini":dist+" petak")+"</u></div>")}
 S.boardEl.innerHTML="<h3>PAPAN INFORMASI · ARAH</h3>"+rows.join("")+"<p>Space: interaksi · ↑ di depan pintu: masuk · Esc: tutup/keluar</p>";
 S.boardEl.classList.add("on");S.boardObj=t;hideMsg()}
function act(t){
 S.cd=.25;const nv=NAV();
 if(window.__townSit&&window.__townSit.act(t))return;   /* PHASE 33: duduk/berdiri */
 if(t.kind==="door"){if(nv.inside)nv.exit();else{const b=nv.nearDoor();if(b)nv.enter(b.id)}return}
 if(t.kind==="npc"){if(window.__townDialogue){hideMsg();closeBoard();window.__townDialogue.open(t.npc)}return}   /* PHASE 12 */
 const d=t.d;
 if(d.kind==="board"){if(S.boardObj&&S.boardObj.key===t.key)closeBoard();else{openBoard(t);spark(t,"#ffe9a8")}return}
 if(d.kind==="chest"){const k=nv.roomId+":"+t.it.tx+","+t.it.ty,o=S.open[k];
  if(o&&o.state>0){o.state=-1;o.t=0;msg(d.label,"Peti ditutup.")}
  else{S.open[k]={state:1,t:0};msg("Peti terbuka",(CHEST_TXT[nv.roomId]||"Hanya berisi barang lama.")+" Isi belum dapat diambil.");spark(t,"#ffe9a8");spark(t,"#f2c14e")}
  return}
 msg(d.label,d.msg);spark(t,d.fx)}
function prompt(t,txt){if(!dom())return;const el=S.prompt;
 if(!t){el.classList.remove("on");el.dataset.k="";return}
 const key=S.coarse?"KETUK":"SPACE",html=key+"|"+txt;
 if(el.dataset.k!==html){el.dataset.k=html;el.innerHTML="<kbd></kbd><span></span>";el.firstChild.textContent=key;el.lastChild.textContent=txt}
 el.classList.add("on")}
function verb(t){{const sv=window.__townSit&&window.__townSit.verb(t);if(sv)return sv}if(t.kind==="door")return S.navText;if(t.kind==="npc")return"Bicara: "+t.d.label;const d=t.d;if(d.kind==="chest"){const o=S.open[NAV().roomId+":"+t.it.tx+","+t.it.ty];return(o&&o.state>0?"Tutup: ":"Buka: ")+d.label}
 if(d.kind==="board")return"Baca: "+d.label;return"Periksa: "+d.label}

/* ---------- per frame ---------- */
function update(dt){
 const env=ENV(),nv=NAV();if(!env||!env.running||!nv)return;if(!installed)return;
 if(!dom())return;S.coarse=matchMedia("(pointer:coarse)").matches;
 if(S.cd>0)S.cd-=dt;
 const inside=nv.inside,locked=nv.locked,sig=inside?"in:"+nv.roomId:"out";
 if(sig!==S.sig){S.sig=sig;closeBoard();hideMsg();S.cur=null;S.show=0;S.fx.length=0;if(window.__townDialogue)window.__townDialogue.close(true)}
 /* PHASE 12: selama dialog, Space = lanjut; petunjuk & gelembung disembunyikan */
 {const DG=window.__townDialogue;if(DG&&DG.active){if(locked)DG.close();else{if(S.pressed){S.pressed=false;if(S.cd<=0){S.cd=.12;DG.next()}}DG.update(dt);S.cur=null;S.show=0;prompt(null);S.navText="";return}}}
 {const SV=window.__townServices;if(SV&&SV.active){S.cur=null;S.show=0;prompt(null);S.navText="";return}}   /* PHASE 13: panel layanan terbuka */
 let nt=null;
 if(!locked){if(S.navText)nt={key:"door",kind:"door",bub:doorBub(inside),x:0,y:0};else nt=pick(inside)}
 if(!nt||!S.cur||S.cur.key!==nt.key)S.show=0;
 S.cur=nt;S.show=nt?Math.min(1,S.show+dt*7):0;
 if(S.pressed){S.pressed=false;if(S.cur&&S.cd<=0&&!locked)act(S.cur)}
 /* panel papan menutup bila menjauh */
 if(S.boardObj){const ST=env.ST;if(locked||rectD(ST.x,ST.y,S.boardObj.x0,S.boardObj.y0,S.boardObj.x1,S.boardObj.y1)>RD+16)closeBoard()}
 /* peti: animasi */
 for(const k in S.open){const o=S.open[k];if(o.state===1&&o.t<.5)o.t+=dt;if(o.state===-1){o.t+=dt;if(o.t>=.3)delete S.open[k]}}
 if(S.msgT>0){S.msgT-=dt;if(S.msgT<=0&&S.msg)S.msg.classList.remove("on")}
 for(let i=S.fx.length-1;i>=0;i--){S.fx[i].t+=dt;if(S.fx[i].t>.6)S.fx.splice(i,1)}
 prompt(S.cur,S.cur?verb(S.cur):"");S.navText=""}

/* ---------- gambar ---------- */
function offs(){const env=ENV(),nv=NAV();if(nv.inside){const c=nv.state.cam;return[R(c.x),R(c.y)]}return[R(env.ST.cx),R(env.ST.cy)]}
function bubble(c,x,y,g,a){c.save();c.globalAlpha=a;x=R(x);y=R(y);
 c.fillStyle="#25131a";c.fillRect(x-7,y-7,14,14);c.fillRect(x-1,y+7,3,2);
 c.fillStyle="#e8b04d";c.fillRect(x-6,y-6,12,12);c.fillStyle="#ffe9a8";c.fillRect(x-5,y-5,10,10);c.fillStyle="#e8b04d";c.fillRect(x-1,y+6,1,1);c.fillRect(x,y+7,1,1);
 c.fillStyle="#25131a";const gl=GLYPH[g]||GLYPH["?"];for(let j=0;j<5;j++)for(let i=0;i<5;i++)if(gl[j][i]==="#")c.fillRect(x-2+i,y-2+j,1,1);c.restore()}
function glyphOf(t){if(t.kind==="door")return NAV().inside?"d":"u";return t.d.g||(t.d.kind==="chest"?"!":"?")}
function draw(t){
 const env=ENV(),nv=NAV();if(!env||!env.ctx||!installed)return;const c=env.ctx;t=t||performance.now()/1000;
 const[ox,oy]=offs();
 for(const f of S.fx){const p=f.t/.6,e=1-(1-p)*(1-p);c.fillStyle=f.col;c.globalAlpha=1-p;for(let i=0;i<8;i++){const a=i*TAU/8+.4,r=3+e*11;c.fillRect(R(f.x-ox+Math.cos(a)*r),R(f.y-oy+Math.sin(a)*r*.8),2,2)}c.globalAlpha=1}
 if(S.cur&&S.show>0&&!nv.locked){const b=S.cur.bub;bubble(c,b.x-ox,b.y-oy-(S.cur.kind==="door"?0:0)+Math.sin(t*5)*1.4-6,glyphOf(S.cur),S.show)}}
function frameOf(o){if(o.state===1)return Math.min(3,Math.floor(o.t/.12));if(o.state===-1)return Math.max(0,3-Math.floor(o.t/.08));return 3}
function chestImg(it){const a=window.__hcGame&&window.__hcGame.assets;if(!a||it.n!=="chest"||!NAV().inside)return null;const o=S.open[NAV().roomId+":"+it.tx+","+it.ty];if(!o)return null;return a.get("chest_open_"+(frameOf(o)+1))}
function drawOpened(c,ox,oy){const nv=NAV(),st=nv.state;if(!st.room)return;
 for(const it of st.room.items){if(it.n!=="chest")continue;const im=chestImg(it);if(im)c.drawImage(im,R(it.cx-8-ox),R(it.by-oy-16))}}

/* ---------- input & siklus hidup ---------- */
function onKey(e){const env=ENV();if(!env||!env.running)return;
 if(e.code!==KEY)return;e.preventDefault();e.stopImmediatePropagation();
 if(e.type==="keydown"&&!e.repeat)S.pressed=true}
function install(){if(installed)return;installed=true;window.addEventListener("keydown",onKey,true);window.addEventListener("keyup",onKey,true)}
function reset(){if(window.__townDialogue)window.__townDialogue.reset();if(window.__townServices)window.__townServices.close(true);S.cur=null;S.show=0;S.pressed=false;S.navText="";S.sig="";S.out=null;S.in=null;S.fx.length=0;S.open={};S.cd=0;S.msgT=0;S.boardObj=null;
 for(const k of["prompt","msg","boardEl"]){if(S[k]){S[k].remove();S[k]=null}}}
function escape(){if(window.__townServices&&window.__townServices.active){window.__townServices.close();return true}const DG=window.__townDialogue;if(DG&&DG.active){DG.close();return true}if(S.boardObj){closeBoard();return true}return false}
install();

/* ---------- validasi ---------- */
function freeIn(r,x,y){const a=Math.floor((x-HB.hw)/TS),b=Math.floor((y-HB.h)/TS),c=Math.floor((x+HB.hw-.001)/TS),d=Math.floor((y-.001)/TS);
 if(a<0||b<0||c>=r.W||d>=r.H)return false;for(let j=b;j<=d;j++)for(let i=a;i<=c;i++)if(r.grid[j][i])return false;return true}
function reachable(free,t){for(let r=0;r<=RD;r+=2)for(let k=0;k<16;k++){const a=k*TAU/16,x=((t.x0+t.x1)/2)+Math.cos(a)*(r+(t.x1-t.x0)/2),y=((t.y0+t.y1)/2)+Math.sin(a)*(r+(t.y1-t.y0)/2+2);
  if(free(x,y)&&rectD(x,y,t.x0,t.y0,t.x1,t.y1)<=RD)return true}return false}
function validate(){
 const env=ENV(),out={key:KEY,ok:true,outdoor:null,rooms:{},issues:[]};
 if(env&&env.objs){const list=outList(),by={},bad=[];for(const t of list){by[t.n]=(by[t.n]||0)+1;if(!reachable(env.freeAt,t))bad.push(t.n+"@"+Math.round(t.x)+","+Math.round(t.y))}
  out.outdoor={total:list.length,byType:by,unreachable:bad.length};if(bad.length){out.issues.push("luar: tidak terjangkau "+bad.slice(0,5).join(" ")+(bad.length>5?"…":""))}}
 else out.issues.push("kota belum dibuka (jalankan __town.open())");
 for(const id in TI.ROOMS){const r=TI.ROOMS[id],list=[];let ch=0,bad=[];
  for(const it of r.items){const d=DEF[it.n];if(!d||it.floor)continue;const f=foot(it.cx,it.by,it.w,it.h),t={n:it.n,x0:f[0],y0:f[1],x1:f[2],y1:f[3]};list.push(t);if(d.kind==="chest")ch++;if(!reachable((x,y)=>freeIn(r,x,y),t))bad.push(it.n+"@"+it.tx+","+it.ty)}
  out.rooms[id]={interactables:list.length,chests:ch,unreachable:bad};if(bad.length)out.issues.push(id+": tidak terjangkau "+bad.join(" "));if(!ch)out.issues.push(id+": tidak ada peti")}
 out.ok=!out.issues.length;return out}

window.__townInteract={KEY,DEF,update,draw,drawOpened,chestImg,escape,reset,validate,navPrompt(t){S.navText=t||""},get target(){return S.cur},get state(){return S},get open(){return S.open}};
})();
});

/* >>> blok #47 [town-npc-module] */
HC.add(47,"town-npc-module",function(){
/* ===== TOWN HUB UPDATE 1.2 — PHASE 11: NPC POPULATION (+ 11b: PENATAAN POSISI & RUTE NPC) =====
   11b: posisi & rute NPC ditata ulang agar (1) tidak ada NPC yang bertumpuk — area jelajah/rute tiap NPC tidak saling tumpang tindih, target jalan dipilih jauh dari NPC lain,
        NPC berhenti bila berpapasan, dan posisi awal yang terlalu dekat digeser otomatis; (2) NPC tidak menghalangi pemain — NPC tidak pernah berdiri di celah sempit (<±24 px),
        pelataran pintu, titik spawn interior, maupun di dekat objek interaksi (bangku, sumur, papan, dll.), dan NPC yang bergerak MENGALAH (melangkah menjauh) bila pemain mendekat.
        NPC tetap non-solid (pemain tidak pernah tertahan). Tidak ada aset/NPC baru, dialog, interaksi NPC, atau perubahan layout/collision/kontrol. validate() memuat blok "phase11b".
   Menempatkan NPC di seluruh Town Hub (kota + interior) dengan animasi idle dan gerak sederhana.
   TIDAK ada dialog, toko aktif, interaksi dengan NPC, bandit aktif, sistem baru, maupun key localStorage baru. Layout, collision, jalan, zona, bangunan, interior,
   kontrol, dan interaksi Phase 10 tidak berubah. NPC tidak menghalangi pemain (non-solid); NPC yang berpapasan dengan pemain berhenti sejenak.
   ASET   : hanya sprite Phase 1 yang sudah ada (npc_villager_m / villager_f / elder / guard / merchant × idle & walk, 2 frame). Tidak ada aset baru; bandit tidak dipakai.
   PERAN  : penduduk (villager_m/f, elder), penjaga (guard), pedagang (merchant).
   PERILAKU: stand = diam di pos (idle, kadang menoleh) · wander = jalan acak di area kecil lalu berhenti · pace = bolak-balik dua titik · patrol = keliling titik jaga.
             Gerak memakai collision kota (freeAt) / grid interior; NPC tidak keluar dari area jelajahnya, tidak menempati pelataran pintu, dan menghindari pemain & NPC lain.
   PERFORMA: data statis kecil; hanya NPC di sekitar layar yang diperbarui; tanpa alokasi per frame (array dipakai ulang); gambar lewat sprite cache Phase 1.
   HOOK (patch kecil): kota.render (urutan kedalaman objek–NPC–pemain), kota.loop (update), kota.debugDraw (F3: area NPC), nav.frame/drawInside/reset (interior).
   API: window.__townNpc = { POSTS, count, list(), validate(), bench(), update, updateIn, visible, inside, draw, debug, reset } */
(()=>{
"use strict";
const A=window.__townAssets,TN=window.__town,TI=window.__townInterior;
if(!A||!TN||!TI){console.warn("[TownNpc] modul kota/interior tidak ditemukan; NPC dilewati");return}
const TS=16,R=Math.round,F=Math.floor,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const ENV=()=>window.__townEnv,NAV=()=>window.__townNav;
const SPR={villager_m:"villager",villager_f:"villager",elder:"villager",guard:"guard",merchant:"merchant"};
const LABEL={villager_m:"Penduduk",villager_f:"Penduduk",elder:"Tetua",guard:"Penjaga",merchant:"Pedagang"};
const H=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
function rngOf(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=(t+Math.imul(t^t>>>7,61|t))^t;return((t^t>>>14)>>>0)/4294967296}}

/* ---------- data pos NPC (px dunia; kaki NPC). S=stand W=wander P=pace T=patrol ---------- */
const S_=(id,spr,place,x,y,face,o)=>Object.assign({id,spr,place,mode:"stand",x,y,face,look:true},o||{});
const W_=(id,spr,place,x0,y0,x1,y1,o)=>Object.assign({id,spr,place,mode:"wander",x:(x0+x1)/2,y:(y0+y1)/2,rx0:x0,ry0:y0,rx1:x1,ry1:y1,face:1,spd:16},o||{});
const P_=(id,spr,place,ax,ay,bx,by,o)=>Object.assign({id,spr,place,mode:"pace",x:ax,y:ay,pts:[[ax,ay],[bx,by]],face:1,spd:20},o||{});
const T_=(id,spr,place,pts,o)=>Object.assign({id,spr,place,mode:"patrol",x:pts[0][0],y:pts[0][1],pts,face:1,spd:22},o||{});
const G={look:false};                                     /* penjaga di pos: tidak menoleh */
const OUT=[
 /* --- PUSAT KOTA --- */
 S_("g_portal_l","guard","Gerbang Portal",862,300,1,G),S_("g_portal_r","guard","Gerbang Portal",930,300,-1,G),
 S_("g_hall_l","guard","Balai Kota",858,544,1,G),S_("g_hall_r","guard","Balai Kota",934,544,-1,G),
 T_("g_patrol_c","guard","Patroli Pusat Kota",[[800,642],[992,642],[992,782],[800,782]]),
 W_("v_plaza_w","villager_m","Plaza Pusat (barat)",744,612,792,700),W_("v_plaza_e","villager_f","Plaza Pusat (timur)",1010,612,1060,700),
 W_("e_plaza_s","elder","Plaza Pusat (selatan)",820,796,980,828,{spd:12}),W_("v_plaza_n","villager_f","Plaza Pusat (utara)",796,556,836,598),
 W_("v_park_w","villager_m","Taman Utara (barat)",728,205,808,262),W_("v_park_e","villager_f","Taman Utara (timur)",1000,205,1080,262),
 /* --- AREA KOMERSIAL --- */
 S_("m_stall_1","merchant","Pasar — kios 1",1248,784,1),S_("m_stall_2","merchant","Pasar — kios 2",1376,784,-1),
 S_("m_stall_3","merchant","Pasar — kios 3",1568,784,1),S_("m_stall_4","merchant","Pasar — kios 4",1632,784,-1),
 W_("v_market_a","villager_f","Pasar (tengah)",1330,734,1560,756),W_("v_market_b","villager_m","Pasar (selatan)",1400,824,1540,860),W_("v_market_c","villager_f","Pasar (timur)",1560,800,1700,840),
 P_("g_patrol_m","guard","Patroli Pasar",1360,716,1560,716),
 S_("v_yard_a","villager_m","Halaman Tavern",1272,1064,1),S_("v_yard_b","villager_f","Halaman Tavern",1432,1064,-1),
 W_("m_yard_e","merchant","Halaman Tavern (timur)",1490,1060,1620,1084),
 S_("g_ge_1","guard","Pos Jaga Gerbang Timur",1690,648,-1,G),P_("g_ge_2","guard","Pos Jaga Gerbang Timur",1690,676,1690,700),
 S_("v_smith_out","villager_m","Pandai Besi (luar)",1532,642,-1),W_("v_shop_out","villager_f","Depan Toko",1235,646,1330,690),W_("v_pet_out","villager_m","Depan Toko Peliharaan",1570,650,1650,690),
 /* --- PEMUKIMAN --- */
 S_("v_well_a","villager_f","Sumur Warga",420,936,1),S_("v_well_b","villager_m","Sumur Warga",478,936,-1),S_("e_well","elder","Sumur Warga",516,926,-1),
 W_("v_lane_a","villager_m","Lorong Warga Utara",390,484,600,508),W_("v_lane_b","villager_f","Pemukiman (timur)",180,552,400,584),
 P_("f_north_a","villager_m","Ladang Utara",170,262,580,262,{spd:14}),P_("f_north_b","villager_f","Ladang Utara",260,284,470,284,{spd:14}),
 W_("f_south","villager_m","Ladang Selatan",190,1140,620,1192),
 S_("g_gw_1","guard","Pos Jaga Gerbang Barat",130,652,1,G),P_("g_gw_2","guard","Pos Jaga Gerbang Barat",120,678,120,702),
 /* --- PINGGIRAN KOTA --- */
 S_("g_s_1","guard","Pos Jaga Selatan",872,1152,1,G),P_("g_s_2","guard","Pos Jaga Selatan",892,1184,952,1184),
 S_("m_cara_a","merchant","Perhentian Karavan",1430,1178,1),S_("m_cara_b","merchant","Perhentian Karavan",1526,1180,-1),S_("v_cara","villager_m","Perhentian Karavan",1474,1194,1)];
/* ---------- NPC interior: per tipe ruangan; rumah per id bangunan ---------- */
const IN_ROOM={
 town_hall:[S_("g_in_l","guard","Balai Kota (dalam)",126,198,1,G),S_("g_in_r","guard","Balai Kota (dalam)",242,198,-1,G),S_("e_clerk","elder","Meja Balai Kota",172,78,1),
  W_("v_hall_a","villager_f","Balai Kota (dalam)",140,122,230,178),S_("v_hall_b","villager_m","Meja Peta",72,178,1)],
 general_shop:[S_("m_shop","merchant","Toko (kasir)",176,92,-1),W_("v_shop_in","villager_f","Toko (pelanggan)",60,114,140,140)],
 blacksmith:[S_("m_smith","merchant","Pandai Besi (landasan)",118,108,-1),W_("v_smith_in","villager_m","Pandai Besi (pelanggan)",60,134,200,150)],
 tavern:[P_("m_inn","merchant","Kedai (meja bar)",136,80,176,80),S_("v_tav_a","villager_m","Kedai (meja barat)",44,166,1),S_("v_tav_b","villager_f","Kedai (meja timur)",256,170,-1),
  S_("e_tav","elder","Kedai (perapian)",264,88,-1),W_("v_tav_c","villager_m","Kedai (tengah)",110,130,200,190)],
 pet_house:[S_("v_pet_keep","villager_f","Toko Pet (kasir)",192,92,-1),W_("v_pet_in","villager_m","Toko Pet (keranjang)",30,92,110,150)],
 hero_hall:[S_("e_trainer","elder","Meja Strategi",150,100,1),S_("g_hero","guard","Hero Hall (dalam)",250,196,-1,G),W_("v_hero_in","villager_m","Hero Hall (aula)",100,150,230,200)]};
const HOUSE={a:[["villager_f",152,92,-1],["villager_m",96,102,1]],b:[["elder",100,102,1]],c:[["villager_f",140,102,-1]]};
const EMPTY_HOUSES=[5,8,11,14];                                /* penghuninya sedang di luar */
const roomOf=b=>NAV()&&NAV().roomOf?NAV().roomOf(b):null;

/* ---------- state ---------- */
const OUTN=[],INN={};let ready=false;
const spritesFor=(spr,id)=>({idle:"npc_"+spr+"_idle",walk:"npc_"+spr+"_walk"});
function mkNpc(d,scope,i){
 const n=Object.assign({},d);n.scope=scope;n.hx=d.x;n.hy=d.y;n.rn=rngOf(H(scope+d.id)+i);n.state="idle";n.wait=.3+n.rn()*3;n.ph=n.rn()*10;n.tx=n.x;n.ty=n.y;n.stuck=0;n.pi=0;n.walkT=0;n.nm=spritesFor(d.spr);
 n.spd=d.spd||18;n.face=d.face||1;if(d.pts)n.pi=1;return n}

/* ---------- collision ---------- */
const freeOut=(x,y)=>{const e=ENV();return !!e&&e.freeAt(x,y)};
const IH={hw:4,h:5};
function freeIn(r,x,y){const a=F((x-IH.hw)/TS),b=F((y-IH.h)/TS),c=F((x+IH.hw-.001)/TS),d=F((y-.001)/TS);
 if(a<0||b<0||c>=r.W||d>=r.H)return false;for(let j=b;j<=d;j++)for(let i=a;i<=c;i++)if(r.grid[j][i])return false;return true}
let DOORS=null;
function doors(){if(DOORS)return DOORS;DOORS=[];for(const b of TN.layout.buildings){const e=b.entrance;DOORS.push([e.x-e.w/2-12,e.y-6,e.x+e.w/2+12,e.y+30])}return DOORS}
const nearDoorOut=(x,y)=>{for(const d of doors())if(x>=d[0]&&x<=d[2]&&y>=d[1]&&y<=d[3])return true;return false};
/* PHASE 11b — peta ruang bebas NPC: sel 4 px; "sempit" = lebar jalur bebas < 14 px (celah ±1 tile); "hit" = zona interaksi objek (bangku, sumur, papan, dll.) */
let CLR=null;
function runs(fr,gw,gh){const rh=new Uint16Array(gw*gh),rv=new Uint16Array(gw*gh);
 for(let j=0;j<gh;j++){let i=0;while(i<gw){if(!fr[j*gw+i]){i++;continue}let k=i;while(k<gw&&fr[j*gw+k])k++;for(let q=i;q<k;q++)rh[j*gw+q]=k-i;i=k}}
 for(let i=0;i<gw;i++){let j=0;while(j<gh){if(!fr[j*gw+i]){j++;continue}let k=j;while(k<gh&&fr[k*gw+i])k++;for(let q=j;q<k;q++)rv[q*gw+i]=k-j;j=k}}
 const nar=new Uint8Array(gw*gh);for(let i=0;i<nar.length;i++)if(fr[i]&&Math.min(rh[i],rv[i])*4<14)nar[i]=1;return nar}
function clearance(){
 if(CLR)return CLR;const e=ENV();if(!e)return null;const gw=MWp/4,gh=MHp/4,fr=new Uint8Array(gw*gh);
 for(let j=0;j<gh;j++)for(let i=0;i<gw;i++)fr[j*gw+i]=e.freeAt(i*4+2,j*4+2)?1:0;
 const nar=runs(fr,gw,gh),hit=new Uint8Array(gw*gh),D=window.__townInteract&&window.__townInteract.DEF||{};
 for(const o of e.objs){if(!D[o.n])continue;const hx=Math.max(13,o.w*.5+5),hy=13,cx=o.x,cy=o.y-3;
  for(let y=F((cy-hy)/4);y<=F((cy+hy)/4);y++)for(let x=F((cx-hx)/4);x<=F((cx+hx)/4);x++)if(x>=0&&y>=0&&x<gw&&y<gh){const dx=(x*4+2-cx)/hx,dy=(y*4+2-cy)/hy;if(dx*dx+dy*dy<=1)hit[y*gw+x]=1}}
 CLR={gw,gh,nar,hit,fr};return CLR}
const MWp=112*16,MHp=100*16;
const narrowOut=(x,y)=>{const c=clearance();if(!c)return false;const k=F((y-1)/4)*c.gw+F(x/4);return !!(c.nar[k]||c.hit[k])};
const okOut=(x,y)=>freeOut(x,y)&&!nearDoorOut(x,y)&&!narrowOut(x,y);
function nearSpawnIn(r,x,y){const sx=(r.spawn.tx+.5)*TS,sy=r.spawn.ty*TS+11,dx=(r.c+.5)*TS;return Math.hypot(x-sx,y-sy)<20||(Math.abs(x-dx)<20&&y>(r.H-3)*TS)}
function narrowIn(r,x,y){
 if(!r.__nar){const gw=r.W*4,gh=r.H*4,fr=new Uint8Array(gw*gh);for(let j=0;j<gh;j++)for(let i=0;i<gw;i++)fr[j*gw+i]=freeIn(r,i*4+2,j*4+2)?1:0;r.__nar={gw,nar:runs(fr,gw,gh)}}
 const q=r.__nar;return !!q.nar[F((y-1)/4)*q.gw+F(x/4)]}
const okIn=(r,x,y)=>freeIn(r,x,y)&&!nearSpawnIn(r,x,y)&&!narrowIn(r,x,y);
function snap(ok,x,y){if(ok(x,y))return[x,y];for(let rad=2;rad<=48;rad+=2)for(let a=0;a<16;a++){const tx=x+Math.cos(a*Math.PI/8)*rad,ty=y+Math.sin(a*Math.PI/8)*rad;if(ok(R(tx),R(ty)))return[R(tx),R(ty)]}return null}

/* ---------- PHASE 11b: jarak antar NPC ---------- */
const SEPX=10,SEPY=12;                                  /* dua sprite 16×16 dianggap bertumpuk bila |dx|<SEPX dan |dy|<SEPY (skala k=1) */
const tooClose=(ax,ay,bx,by,k)=>{const dx=(ax-bx)/(SEPX*k),dy=(ay-by)/(SEPY*k);return dx*dx+dy*dy<1};
let RELOC=0;
const unionL=(L,p)=>[Math.min(L[0],p[0]-2),Math.min(L[1],p[1]-2),Math.max(L[2],p[0]+2),Math.max(L[3],p[1]+2)];
function spread(arr,ok){                                /* posisi awal terlalu dekat → geser NPC yang belakangan ke titik bebas terdekat */
 for(let i=0;i<arr.length;i++){const a=arr[i];if(a.bad||a.pts)continue;
  for(let j=0;j<i;j++){const b=arr[j];if(b.bad)continue;
   if(tooClose(a.x,a.y,b.x,b.y,1.7)){const p=snap((x,y)=>{if(!ok(x,y))return false;for(const o of arr)if(o!==a&&!o.bad&&tooClose(x,y,o.x,o.y,1.7))return false;return true},a.x,a.y);
    if(p){a.x=a.hx=p[0];a.y=a.hy=p[1];a.leash=unionL(a.leash,p);RELOC++}break}}}}
function clearOf(n,x,y,others,px,py){                   /* titik tujuan jauh dari pemain & NPC lain (posisi sekarang maupun tujuan mereka) */
 if(Math.hypot(x-px,y-py)<28)return false;
 for(let i=0;i<others.length;i++){const o=others[i];if(o===n||o.bad)continue;if(tooClose(x,y,o.x,o.y,2)||(o.state==="walk"&&tooClose(x,y,o.tx,o.ty,2)))return false}
 return true}
const inL=(n,x,y,g)=>{g=g||1;return x>=n.leash[0]-g&&x<=n.leash[2]+g&&y>=n.leash[1]-g&&y<=n.leash[3]+g};

/* ---------- inisialisasi ---------- */
function init(){
 ready=true;RELOC=0;OUTN.length=0;for(const k in INN)delete INN[k];
 OUT.forEach((d,i)=>{const n=mkNpc(d,"out",i),p=snap(okOut,n.x,n.y);if(p){n.x=n.hx=p[0];n.y=n.hy=p[1]}else n.bad=true;
  if(n.pts)n.pts=n.pts.map(q=>snap(okOut,q[0],q[1])||q);
  n.leash=n.mode==="wander"?[n.rx0,n.ry0,n.rx1,n.ry1]:n.pts?bbox(n.pts):[n.hx-2,n.hy-2,n.hx+2,n.hy+2];OUTN.push(n)});spread(OUTN,okOut)}
const bbox=pts=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of pts){a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])}return[a-2,b-2,c+2,d+2]};
function roomNpcs(bid,rid){
 const key=bid+"|"+rid;if(INN[key])return INN[key];const r=TI.ROOMS[rid],arr=[];INN[key]=arr;if(!r)return arr;
 let defs=[];
 if(IN_ROOM[rid])defs=IN_ROOM[rid];
 else if(rid.startsWith("house_")){const n=parseInt(String(bid).replace(/\D/g,""),10)||1;if(EMPTY_HOUSES.includes(n))return arr;
  const k=rid.slice(6),alt=n%2;let list=HOUSE[k].map(x=>x.slice());
  if(k==="a"&&alt){const t=list[0][0];list[0][0]=list[1][0];list[1][0]=t}
  if(k==="b"&&alt)list[0][0]="villager_m";if(k==="c"&&alt)list[0][0]="elder";
  defs=list.map((q,j)=>S_("h"+n+"_"+j,q[0],"Rumah warga #"+n,q[1],q[2],q[3]))}
 defs.forEach((d,i)=>{const n=mkNpc(d,key,i),p=snap((x,y)=>okIn(r,x,y),n.x,n.y);if(p){n.x=n.hx=p[0];n.y=n.hy=p[1]}else n.bad=true;
  if(n.pts)n.pts=n.pts.map(q=>snap((x,y)=>okIn(r,x,y),q[0],q[1])||q);
  n.leash=n.mode==="wander"?[n.rx0,n.ry0,n.rx1,n.ry1]:n.pts?bbox(n.pts):[n.hx-2,n.hy-2,n.hx+2,n.hy+2];n.room=r;arr.push(n)});spread(arr,(x,y)=>okIn(r,x,y));
 return arr}

/* ---------- perilaku ---------- */
const sub=(n,ok)=>ok;
function pathClear(ok,x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),st=Math.max(1,Math.ceil(d/3));for(let i=1;i<=st;i++){if(!ok(x0+(x1-x0)*i/st,y0+(y1-y0)*i/st))return false}return true}
function pickTarget(n,ok,others,px,py){
 if(n.mode==="wander"){for(let k=0;k<14;k++){const x=n.rx0+n.rn()*(n.rx1-n.rx0),y=n.ry0+n.rn()*(n.ry1-n.ry0);
   if(Math.hypot(x-n.x,y-n.y)>10&&ok(x,y)&&clearOf(n,x,y,others,px,py)&&pathClear(ok,n.x,n.y,x,y)){n.tx=x;n.ty=y;n.state="walk";n.stuck=0;n.esc=false;return}}n.wait=.8+n.rn()*1.2;return}
 const p=n.pts[n.pi%n.pts.length];n.pi++;n.tx=p[0];n.ty=p[1];n.state="walk";n.stuck=0;n.esc=false}
function yieldTo(n,ok,others,px,py){                    /* pemain terlalu dekat → NPC melangkah menjauh (di dalam area jelajahnya) */
 const dx=n.x-px,dy=n.y-py,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;
 for(const g of[1,14])for(const ang of[0,.7,-.7,1.4,-1.4]){const c=Math.cos(ang),s=Math.sin(ang),vx=ux*c-uy*s,vy=ux*s+uy*c;
  for(const len of[24,14]){const x=n.x+vx*len,y=n.y+vy*len;
   if(inL(n,x,y,g)&&ok(x,y)&&Math.hypot(x-px,y-py)>d&&pathClear(ok,n.x,n.y,x,y)){let free=true;for(let i=0;i<others.length;i++){const o=others[i];if(o!==n&&!o.bad&&tooClose(x,y,o.x,o.y,1.2)){free=false;break}}
    if(free){n.tx=x;n.ty=y;n.state="walk";n.esc=true;n.stuck=0;return true}}}}
 return false}
function updateOne(n,dt,ok,others,px,py){
 if(n.talk||n.act)return;                               /* PHASE 31: n.act = dikendalikan modul kehidupan */ /* PHASE 12: NPC diam saat diajak bicara */
 if(n.mode==="stand"){n.wait-=dt;if(n.wait<=0){if(n.look&&n.rn()<.5)n.face=-n.face;n.wait=2.5+n.rn()*5}return}
 if(!n.esc&&Math.hypot(n.x-px,n.y-py)<15&&yieldTo(n,ok,others,px,py)){}
 if(n.state==="idle"){n.wait-=dt;if(n.wait<=0)pickTarget(n,ok,others,px,py);return}
 const dx=n.tx-n.x,dy=n.ty-n.y,d=Math.hypot(dx,dy);
 if(d<1.6){n.state="idle";n.esc=false;n.wait=(n.mode==="wander"?1.6+n.rn()*3.8:1+n.rn()*2.2);return}
 const sp=Math.min(d,n.spd*(n.esc?1.35:1)*dt),ux=dx/d,uy=dy/d,nx=n.x+ux*sp,ny=n.y+uy*sp;
 if(Math.abs(ux)>.2)n.face=ux>0?1:-1;
 /* berhenti sejenak bila NPC lain di depan (jarak menyempit); NPC tidak pernah menembus NPC lain */
 let hold=false;
 for(let i=0;i<others.length;i++){const o=others[i];if(o===n||o.bad)continue;if(tooClose(nx,ny,o.x,o.y,1.25)&&Math.hypot(nx-o.x,ny-o.y)<Math.hypot(n.x-o.x,n.y-o.y)){hold=true;break}}
 if(hold){n.stuck+=dt;if(n.stuck>1.2){n.state="idle";n.esc=false;n.wait=.6+n.rn()*1.2;n.stuck=0}return}
 if(ok(nx,ny)){n.x=nx;n.y=ny;n.stuck=0}
 else if(ok(nx,n.y)){n.x=nx;n.stuck+=dt*.5}else if(ok(n.x,ny)){n.y=ny;n.stuck+=dt*.5}
 else n.stuck+=dt;
 if(n.stuck>.7){n.state="idle";n.esc=false;n.wait=.5+n.rn()*1.2;n.stuck=0}
 n.walkT+=dt}

/* ---------- update / gambar ---------- */
const VIS=[],INS=[];let actOut=0;
const byY=(arr)=>{for(let i=1;i<arr.length;i++){const q=arr[i];let j=i-1;while(j>=0&&arr[j].y>q.y){arr[j+1]=arr[j];j--}arr[j+1]=q}};
function update(dt,t){
 const e=ENV();if(!e||e.running===false)return;if(!ready)init();
 const ST=e.ST,cx=ST.cx,cy=ST.cy,w=e.ctx?e.ctx.canvas.width:320,h=e.ctx?e.ctx.canvas.height:213,M=160;actOut=0;
 for(let i=0;i<OUTN.length;i++){const n=OUTN[i];if(n.bad||n.x<cx-M||n.x>cx+w+M||n.y<cy-M||n.y>cy+h+M)continue;actOut++;updateOne(n,dt,okOut,OUTN,ST.x,ST.y)}}
function updateIn(dt){
 const nv=NAV();if(!nv||!nv.inside)return;const S=nv.state,e=ENV();if(!S.b||!S.room||!e)return;
 const arr=roomNpcs(S.b.id,S.id),r=S.room,ok=(x,y)=>okIn(r,x,y);
 for(let i=0;i<arr.length;i++)updateOne(arr[i],dt,ok,arr,e.ST.x,e.ST.y)}
function visible(ox,oy,vw,vh){
 VIS.length=0;if(!ready)init();
 for(let i=0;i<OUTN.length;i++){const n=OUTN[i];if(n.bad)continue;if(n.x>=ox-16&&n.x<=ox+vw+16&&n.y>=oy&&n.y<=oy+vh+22)VIS.push(n)}
 byY(VIS);return VIS}
function inside(){
 INS.length=0;const nv=NAV();if(!nv||!nv.inside)return INS;const S=nv.state;if(!S.b||!S.room)return INS;
 const arr=roomNpcs(S.b.id,S.id);for(let i=0;i<arr.length;i++)if(!arr[i].bad)INS.push(arr[i]);byY(INS);return INS}
function draw(c,n,t,ox,oy){
 const x=R(n.x-ox),y=R(n.y-oy),moving=n.mode!=="stand"&&n.state==="walk",img=A.get(moving?n.nm.walk:n.nm.idle,t+n.ph);if(!img)return;
 c.fillStyle="rgba(0,0,0,.28)";c.beginPath();c.ellipse(x,y-1,6,2.6,0,0,Math.PI*2);c.fill();
 if(n.face<0){c.save();c.translate(x,0);c.scale(-1,1);c.translate(-x,0);c.drawImage(img,x-8,y-15);c.restore()}else c.drawImage(img,x-8,y-15)}
function debug(c,ox,oy){
 c.lineWidth=1;c.font="7px monospace";
 for(const n of OUTN){if(n.x<ox-40||n.x>ox+340||n.y<oy-40||n.y>oy+240)continue;
  c.strokeStyle=n.spr==="guard"?"#f66":n.spr==="merchant"?"#fc4":"#6f6";const L=n.leash;c.strokeRect(L[0]-ox+.5,L[1]-oy+.5,Math.max(2,L[2]-L[0]),Math.max(2,L[3]-L[1]));
  c.fillStyle="#fff";c.fillText(n.id,n.x-ox-10,n.y-oy-17)}}
function reset(){ready=false;OUTN.length=0;for(const k in INN)delete INN[k];DOORS=null}

/* ---------- validasi + simulasi ---------- */
const ZN=(x,y)=>{const Z=TN.ZONES;for(let i=0;i<3;i++){const z=Z[i];if(x/TS>=z.x&&y/TS>=z.y&&x/TS<z.x+z.w&&y/TS<z.y+z.h)return Z[i].id}return"outskirts"};
function inRect(n,L,m){return n.x>=L[0]-m&&n.x<=L[2]+m&&n.y>=L[1]-m&&n.y<=L[3]+m}
function ovl(a,sim){for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const p=a[i],q=a[j];if(p.bad||q.bad)continue;if(tooClose(p.x,p.y,q.x,q.y,.9))sim.overlaps++;const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<sim.minSep)sim.minSep=d}}
/* uji: pemain tidak terhalang - flood-fill dari spawn dengan NPC dianggap rintangan (cakram 8 px) di beberapa saat simulasi; semua pintu bangunan & gerbang harus tetap terjangkau */
function blockTest(){
 const c=clearance(),gw=c.gw,gh=c.gh,base=c.fr,tg=[];
 for(const b of TN.layout.buildings)tg.push([b.id,b.entrance.x,b.entrance.y+6]);
 for(const s of TN.layout.spots)if(s.kind==='guard')tg.push([s.id,(s.x+s.w/2)*TS,(s.y+s.h/2)*TS]);
 const sx=TN.state.x,sy=TN.state.y,res={samples:0,lostDoors:{},maxEnclosed:0};
 const fill=(blk)=>{const seen=new Uint8Array(gw*gh),q=[F(sx/4)+F(sy/4)*gw];seen[q[0]]=1;
  for(let h=0;h<q.length;h++){const k=q[h],x=k%gw,y=F(k/gw);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=gw||ny>=gh)continue;const j=ny*gw+nx;if(blk[j]&&!seen[j]){seen[j]=1;q.push(j)}}}return seen};
 const b0=fill(base);
 for(let t=0;t<8;t++){
  for(let f=0;f<450;f++)for(const n of OUTN)updateOne(n,1/30,okOut,OUTN,sx,sy);
  const blk=new Uint8Array(base),cov=new Uint8Array(gw*gh);
  for(const o of OUTN){for(let y=F((o.y-12)/4);y<=F(o.y/4);y++)for(let x=F((o.x-8)/4);x<=F((o.x+8)/4);x++){if(x<0||y<0||x>=gw||y>=gh)continue;const dx=x*4+2-o.x,dy=y*4+2-(o.y-4);if(dx*dx+dy*dy<=64){blk[y*gw+x]=0;cov[y*gw+x]=1}}}
  const s2=fill(blk);res.samples++;
  for(const[id,x,y]of tg){const k=F(x/4)+F(y/4)*gw;if(b0[k]&&!s2[k]&&!cov[k])res.lostDoors[id]=(res.lostDoors[id]||0)+1}
  let enc=0;for(let k=0;k<gw*gh;k++)if(b0[k]&&!s2[k]&&!cov[k])enc++;if(enc>res.maxEnclosed)res.maxEnclosed=enc}
 return res}
function validate(){
 const own=!ready;if(own)init();else init();                 /* selalu dari kondisi awal */
 TN.layout;const issues=[],bySpr={},byRole={},byZone={},rooms={};
 const A_=a=>{for(const n of a){bySpr[n.spr]=(bySpr[n.spr]||0)+1;const ro=SPR[n.spr];byRole[ro]=(byRole[ro]||0)+1}};
 A_(OUTN);
 for(const n of OUTN){if(n.bad)issues.push(n.id+": tidak ada titik bebas");byZone[ZN(n.x,n.y)]=(byZone[ZN(n.x,n.y)]||0)+1;
  if(!A.has(n.nm.idle)||!A.has(n.nm.walk))issues.push(n.id+": sprite tidak ada");if(n.spr==="bandit")issues.push(n.id+": bandit tidak boleh aktif");
  if(n.mode==="wander"){let okc=0;for(let k=0;k<200;k++){const x=n.rx0+n.rn()*(n.rx1-n.rx0),y=n.ry0+n.rn()*(n.ry1-n.ry0);if(okOut(x,y))okc++}if(okc<4)issues.push(n.id+": area jelajah terlalu sempit ("+okc+"/200 titik bebas)")}
  if(n.pts)for(const q of n.pts)if(!okOut(q[0],q[1]))issues.push(n.id+": titik rute terblokir")}
 /* tidak ada dua NPC menumpuk di pos awal */
 for(let i=0;i<OUTN.length;i++)for(let j=i+1;j<OUTN.length;j++)if(Math.hypot(OUTN[i].x-OUTN[j].x,OUTN[i].y-OUTN[j].y)<9)issues.push("menumpuk: "+OUTN[i].id+" × "+OUTN[j].id);
 /* interior: semua bangunan ber-interior */
 const B=TN.layout.buildings;let inTotal=0,withNpc=0,emptyH=0;
 for(const b of B){const rid=NAV().roomOf(b);if(!rid)continue;const arr=roomNpcs(b.id,rid);const r=TI.ROOMS[rid];inTotal++;if(arr.length)withNpc++;else emptyH++;
  rooms[b.id]=arr.length;A_(arr);
  for(const n of arr){if(n.bad)issues.push(b.id+"/"+n.id+": tidak ada titik bebas");if(!okIn(r,n.x,n.y))issues.push(b.id+"/"+n.id+": posisi terblokir");
   if(n.mode==="wander"){let okc=0;for(let k=0;k<100;k++){const x=n.rx0+n.rn()*(n.rx1-n.rx0),y=n.ry0+n.rn()*(n.ry1-n.ry0);if(okIn(r,x,y))okc++}if(okc<3)issues.push(b.id+"/"+n.id+": area jelajah interior sempit")}}
  for(let i=0;i<arr.length;i++)for(let j=i+1;j<arr.length;j++)if(Math.hypot(arr[i].x-arr[j].x,arr[i].y-arr[j].y)<9)issues.push("menumpuk di "+b.id+": "+arr[i].id+" × "+arr[j].id)}
 /* simulasi: 90 detik luar + 60 detik tiap interior; NPC tidak boleh terblokir/keluar area; hitung berapa kali macet */
 const sim={outFrames:0,leaks:0,blocked:0,moved:0,walkers:0,overlaps:0,narrowHits:0,minSep:99};
 const px=TN.state.x,py=TN.state.y,t0=OUTN.map(n=>[n.x,n.y]);
 for(let f=0;f<2700;f++){for(const n of OUTN)updateOne(n,1/30,okOut,OUTN,px,py);sim.outFrames++;if(f%3===0)ovl(OUTN,sim);if(f%30===0)for(const n of OUTN)if(n.mode!=='stand'&&narrowOut(n.x,n.y))sim.narrowHits++;
  if(f%30===0)for(const n of OUTN){if(!okOut(n.x,n.y)&&!freeOut(n.x,n.y))sim.blocked++;if(!inRect(n,n.leash,3))sim.leaks++}}
 OUTN.forEach((n,i)=>{const d=Math.hypot(n.x-t0[i][0],n.y-t0[i][1]);if(n.mode!=="stand"){sim.walkers++;if(d>1||n.walkT>0)sim.moved++}});
 for(const b of B){const rid=NAV().roomOf(b);if(!rid)continue;const arr=roomNpcs(b.id,rid),r=TI.ROOMS[rid];if(!arr.length)continue;
  for(let f=0;f<1800;f++){for(const n of arr)updateOne(n,1/30,(x,y)=>okIn(r,x,y),arr,(r.spawn.tx+.5)*TS,r.spawn.ty*TS+11);if(f%3===0)ovl(arr,sim);if(f%30===0)for(const n of arr){if(!freeIn(r,n.x,n.y))sim.blocked++;if(!inRect(n,n.leash,3))sim.leaks++}}}
 if(sim.blocked)issues.push("simulasi: NPC masuk sel terblokir "+sim.blocked+"×");if(sim.leaks)issues.push("simulasi: NPC keluar area jelajah "+sim.leaks+"×");
 const total=Object.values(bySpr).reduce((a,v)=>a+v,0);
 init();const bt=blockTest();
 const leashOv=[];for(let i=0;i<OUTN.length;i++)for(let j=i+1;j<OUTN.length;j++){const p=OUTN[i],q=OUTN[j],a=p.leash,c2=q.leash;if(p.mode==='stand'&&q.mode==='stand')continue;if(a[0]-6<c2[2]&&c2[0]-6<a[2]&&a[1]-6<c2[3]&&c2[1]-6<a[3])leashOv.push(p.id+' x '+q.id)}
 if(leashOv.length)issues.push('area/rute NPC saling tumpang tindih: '+leashOv.join(', '));
 if(sim.overlaps)issues.push('simulasi: NPC bertumpuk '+sim.overlaps+'x');if(sim.narrowHits)issues.push('simulasi: NPC berdiri di celah sempit '+sim.narrowHits+'x');
 if(Object.keys(bt.lostDoors).length)issues.push('NPC menutup akses pintu/gerbang: '+Object.keys(bt.lostDoors).join(', '));if(bt.maxEnclosed>16)issues.push('NPC mengurung area jelajah ('+bt.maxEnclosed+' sel)');
 const p11b={startRelocated:RELOC,leashOverlaps:leashOv.length,simOverlaps:sim.overlaps,minSeparationPx:+sim.minSep.toFixed(1),narrowHits:sim.narrowHits,blockTest:bt,playerYield:'NPC bergerak menjauh bila pemain <15 px',nonSolid:true};
 reset();   /* kembalikan ke posisi awal untuk sesi berikutnya */
 return{ok:!issues.length,total,outdoor:OUT.length,indoor:total-OUT.length,bySprite:bySpr,byRole,outdoorByZone:byZone,interiors:{buildingsWithRoom:inTotal,populated:withNpc,empty:emptyH,perBuilding:rooms},
  simulation:Object.assign({seconds:{outdoor:90,perInterior:60}},sim),phase11b:p11b,banditUsed:false,newAssets:0,issues}}
function bench(){
 if(!ENV()||!ENV().ctx)return{note:"buka kota dulu (#town)"};
 init();const c=ENV().ctx,N=300,w=c.canvas.width,h=c.canvas.height;let tu=0,td=0;
 for(let i=0;i<N;i++){const t=i/60,a=performance.now();update(1/60,t);const b=performance.now();const v=visible(0,0,1792,1280);for(let k=0;k<v.length;k++)draw(c,v[k],t,0,0);tu+=b-a;td+=performance.now()-b}
 const r={npcs:OUTN.length,updatePerFrameMs:+(tu/N).toFixed(4),drawAllNpcsPerFrameMs:+(td/N).toFixed(4),activeNearView:actOut,note:"draw = seluruh NPC digambar (kasus terburuk); normal hanya yang terlihat"};reset();return r}
const list=()=>{if(!ready)init();return OUTN.map(n=>({id:n.id,sprite:n.spr,place:n.place,mode:n.mode,x:R(n.x),y:R(n.y),zone:ZN(n.x,n.y)}))};
function near(px,py,inside,maxD){            /* PHASE 12: NPC terdekat dalam jangkauan bicara (kaki ke kaki) */
 if(!ready)init();let arr=OUTN;if(inside){const nv=NAV(),S=nv&&nv.state;arr=S&&S.b&&S.room?roomNpcs(S.b.id,S.id):[]}
 let best=null,bd=maxD;for(let i=0;i<arr.length;i++){const n=arr[i];if(n.bad)continue;const d=Math.hypot(n.x-px,n.y-py);if(d<bd){bd=d;best=n}}return best}
window.__townNpc={get all(){if(!ready)init();return OUTN},near,POSTS:{outdoor:OUT.length,indoorRooms:Object.keys(IN_ROOM).length,houses:Object.keys(HOUSE).length},OUT,IN_ROOM,HOUSE,count:()=>OUT.length,list,validate,bench,update,updateIn,visible,inside,draw,debug,reset,narrow:narrowOut,get state(){return{ready,active:actOut,outdoor:OUTN.length}}};
})();
});

/* >>> blok #48 [town-dialogue-module] */
HC.add(48,"town-dialogue-module",function(){
/* ===== TOWN HUB UPDATE 1.2 — PHASE 12: NPC DIALOGUE =====
   Dialog sederhana dengan NPC Town Hub (kota + interior) lewat SISTEM INTERAKSI Phase 10 (tombol Space / ketuk petunjuk).
   TIDAK ada quest, hadiah, toko aktif, atau fitur gameplay baru; tidak ada key localStorage/save baru (hitungan percakapan hanya di memori sesi).
   KONTROL : dekat NPC (≤ 22 px) muncul gelembung "…" + petunjuk "[SPACE] Bicara: <nama>". Space / Enter / tombol "Lanjut ▶" = baris berikutnya
             (pertama menyelesaikan ketikan, lalu pindah baris); "Tutup ✕" atau Esc = tutup. Pemain berhenti & NPC diam menghadap pemain selama dialog.
   ISI     : tiap NPC punya nama + profesi (dari id/posisi/sprite) dan 2–3 percakapan pendek yang bergilir tiap diajak bicara; potret = aset Phase 1 (portrait_*).
   API     : window.__townDialogue = { active, open(npc), next(), close(), update(dt), reset(), info(npc), validate(), PERSONAS } */
(()=>{
"use strict";
const NP=window.__townNpc,TI=window.__townInteract,A=window.__townAssets;
if(!NP||!TI||!A){console.warn("[TownDialogue] modul NPC/interaksi tidak ditemukan; dialog dilewati");return}
const ENV=()=>window.__townEnv;
const H=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
/* ---------- data: nama per jenis & persona (profesi + percakapan) ---------- */
const NAMES={
 guard:["Joran","Bram","Kaelen","Torvald","Hesta","Mirek","Darian","Olgar","Brenna","Roderik","Sigrun","Halvard","Tessa","Garrick","Ulfa","Maddox","Ronan","Hilda","Varric","Edda","Lothar","Ingrid","Cassian","Dorna"],
 merchant:["Selma","Wulan","Barros","Tamsin","Okka","Nuri","Pasha","Lenka","Rustam","Imelda","Hakim","Orla","Zainal","Marta","Dalil","Fenna"],
 elder:["Tetua Hamish","Nenek Ratna","Tetua Orwen","Kakek Basri","Nenek Ilsa","Tetua Maelor","Nenek Wirda","Kakek Odo","Tetua Berran","Nenek Sulis","Kakek Halim","Nenek Aldith"],
 villager_m:["Arlo","Dimas","Fenn","Gani","Rowan","Tobin","Yusuf","Edric","Bagas","Corin","Hugo","Lukas","Nolan","Rizal","Soren","Taro","Wira","Alden","Bayu","Ceto","Dafin","Evan","Farel","Galen"],
 villager_f:["Mira","Sari","Lina","Aveline","Dewi","Nessa","Tika","Wren","Ayu","Brisa","Citra","Elin","Fiona","Gita","Hana","Indah","Jelita","Kirana","Lila","Maya","Nadia","Oriel","Putri","Rina"]};
const COL={guard:"#7cc4f0",merchant:"#f2c14e",elder:"#c9a8ff",villager_m:"#8fd35e",villager_f:"#8fd35e"};
const PERSONAS={
 guard_portal:{t:"Penjaga Gerbang Portal",talks:[
  ["Berhenti sebentar, Pahlawan. Ini Gerbang Portal — jalan menuju Hollow Crypt.","Kami berjaga siang dan malam supaya tak ada yang masuk tanpa persiapan.","Periksa perlengkapanmu sebelum melangkah ke sana."],
  ["Cahaya ungu itu berdenyut lebih kuat saat malam. Jangan terlalu lama menatapnya.","Nasihatku cuma satu: jangan remehkan lorong yang gelap."]]},
 guard_hall:{t:"Penjaga Balai Kota",talks:[
  ["Selamat datang di Balai Kota. Urusan kota diputuskan di dalam sana.","Tolong jangan berlari di dekat pintu — dokumen penting sering dibawa keluar-masuk."],
  ["Kata kapten, tugas penjaga terbaik adalah membuat warga merasa aman tanpa mereka sadar.","Jadi kalau hari ini semuanya tenang, berarti aku bekerja dengan baik."]]},
 guard_patrol:{t:"Penjaga Patroli Kota",talks:[
  ["Aku mengelilingi alun-alun setiap hari. Rutenya sama, tapi selalu ada yang baru untuk dilihat.","Sejak jembatan-jembatan kayu itu berdiri, jalur patroli jadi lebih rapi."],
  ["Air sungai tenang hari ini. Anak-anak suka melempar kerikil dari jembatan, jadi aku sering berhenti di sana.","Kalau butuh arah, baca saja papan petunjuk di persimpangan."]]},
 guard_market:{t:"Penjaga Pasar",talks:[
  ["Pasar seramai ini membuatku harus awas. Kantong yang longgar mengundang tangan jahil.","Tapi kebanyakan pedagang di sini jujur, kok."],
  ["Para pedagang kios itu sudah berjualan di sini sejak sebelum aku bertugas.","Kalau ada yang mengganggumu, panggil saja aku."]]},
 guard_east:{t:"Penjaga Gerbang Timur",talks:[
  ["Gerbang Timur. Dari sini jalan karavan menuju negeri-negeri jauh.","Jalannya panjang dan berdebu, tapi para pedagang tak pernah kapok."],
  ["Aku berjaga sejak subuh. Matahari terbit dari arah sana, indah sekali.","Sayang aku tak boleh meninggalkan pos untuk menikmatinya lebih lama."]]},
 guard_west:{t:"Penjaga Gerbang Barat",talks:[
  ["Gerbang Barat menghadap hutan dan ladang. Lebih sepi, tapi aku suka suasananya.","Kadang petani menitipkan buah segar padaku. Tugas ini tak seburuk yang kukira."],
  ["Kalau kamu dengar suara aneh dari arah hutan, itu biasanya cuma burung hantu.","...kurasa begitu."]]},
 guard_south:{t:"Penjaga Pos Selatan",talks:[
  ["Pos Selatan. Karavan sering singgah di dekat sini, jadi jalannya ramai roda dan kuda.","Aku mencatat setiap rombongan yang lewat."],
  ["Dari pos ini, sungai terlihat mengalir keluar dari kota. Menenangkan sekali di sore hari."]]},
 guard_in:{t:"Penjaga Balai Kota",talks:[
  ["Di dalam sini aku menjaga arsip dan ruang rapat. Semuanya harus tetap rapi.","Silakan melihat-lihat, tapi tolong jangan sentuh dokumen di meja."]]},
 guard_hero:{t:"Penjaga Hero Hall",talks:[
  ["Ini Hero Hall, tempat para pahlawan menyusun strategi dan berlatih.","Kalau kamu pahlawan baru, suasananya mungkin terasa menegangkan. Terbiasalah — kami semua pernah begitu."]]},
 merchant_stall:{t:"Pedagang Pasar",talks:[
  ["Selamat datang! Buah segar, rempah, dan manisan — semuanya dari hasil kebun kota!","Kiosku belum melayani transaksi hari ini, tapi mampirlah lagi nanti."],
  ["Orang bilang pasar ini paling ramai di seluruh wilayah. Aku tak keberatan membenarkan.","Kuncinya cuma dua: senyum ramah dan timbangan yang jujur."]]},
 merchant_yard:{t:"Pedagang Keliling",talks:[
  ["Aku berkeliling dari kota ke kota membawa kabar dan barang dagangan.","Halaman tavern ini tempat terbaik untuk melepas lelah setelah perjalanan jauh."],
  ["Setiap kota punya cerita. Kota ini punya sungai dengan jembatan kayu yang rapi — jarang kulihat."]]},
 merchant_cara:{t:"Pedagang Karavan",talks:[
  ["Karavan kami baru tiba semalam. Roda gerobak masih penuh debu jalanan.","Kami berangkat lagi setelah kuda-kuda cukup beristirahat."],
  ["Dari jauh kami membawa kain, garam, dan kabar terbaru.","Kota ini ramah pada pendatang. Itu jarang, tahu?"]]},
 merchant_shop:{t:"Pemilik Toko Umum",talks:[
  ["Selamat datang di Toko Umum! Kami menyediakan segala kebutuhan petualang.","Rak-raknya masih kami tata ulang, jadi mohon bersabar."],
  ["Ramuan di rak itu jangan diguncang — yang hijau gampang meledak.","...bercanda! Mungkin."]]},
 merchant_smith:{t:"Pandai Besi",talks:[
  ["Hmph. Dentang palu ini sudah jadi musik hidupku.","Senjata yang baik lahir dari api, kesabaran, dan tangan yang tidak gemetar."],
  ["Kalau senjatamu tumpul, tak perlu malu. Semua pedang pernah tumpul.","Datanglah lagi saat tungku sudah siap melayani."]]},
 merchant_inn:{t:"Pemilik Kedai",talks:[
  ["Selamat datang di kedai! Duduklah — di sini selalu hangat.","Sup kami terkenal di seluruh kota. Resepnya rahasia keluarga."],
  ["Para petualang sering bercerita di sini sampai larut. Aku cuma menuang minuman dan mendengarkan.","Itu cara terbaik mengetahui kabar kota."]]},
 elder_town:{t:"Tetua Kota",talks:[
  ["Ah, anak muda. Aku sudah melihat kota ini tumbuh dari beberapa gubuk saja.","Dulu tak ada jembatan. Kami menyeberangi sungai dengan batu pijakan dan doa."],
  ["Hollow Crypt sudah ada sebelum kakekku lahir. Ia tak pernah benar-benar tidur.","Meski begitu, kota ini tetap berdiri karena orang-orangnya saling menjaga."]]},
 elder_well:{t:"Tetua Sumur",talks:[
  ["Air sumur ini selalu dingin, bahkan di musim terpanas. Sejak aku kecil.","Para tetangga berkumpul di sini bertukar kabar. Sumur ini seperti papan pengumuman kami."],
  ["Jangan terburu-buru, Nak. Orang yang tergesa sering melewatkan hal indah di sekitarnya."]]},
 elder_clerk:{t:"Juru Tulis Balai Kota",talks:[
  ["Hmm? Oh, maaf, aku sedang mencatat. Setiap peristiwa kota harus tertulis rapi.","Siapa yang menjaga catatan, dialah yang menjaga ingatan kota."],
  ["Tintanya habis lagi... Sudah kubilang pada para pegawai, tapi mereka sibuk memandangi peta."]]},
 elder_tavern:{t:"Kakek di Kedai",talks:[
  ["Duduk dekat perapian membuat tulang tuaku nyaman.","Dulu aku petualang juga. Lalu lututku mengeluh, dan di sinilah aku sekarang."],
  ["Dengarkan nasihat orang tua: bawa bekal, dan jangan menantang kegelapan sendirian.","...atau setidaknya, bawalah teman."]]},
 elder_trainer:{t:"Pelatih Hero Hall",talks:[
  ["Pahlawan sejati tidak hanya kuat, tapi juga tahu kapan harus mundur.","Di meja ini kami menyusun strategi. Peta, posisi, dan waktu — itulah kuncinya."],
  ["Latihan keras hari ini akan menjadi napas panjang di dalam dungeon besok.","Ingat itu."]]},
 elder_house:{t:"Penghuni Rumah",talks:[
  ["Oh, ada tamu. Masuklah, masuklah. Rumah ini sederhana tapi hangat.","Tak banyak yang bisa kutawarkan selain cerita lama."],
  ["Setiap pagi aku mendengar palu dari pandai besi dan mencium roti dari kedai. Hidup yang baik."]]},
 villager_plaza:{t:"Warga",talks:[
  ["Alun-alun ini tempat favoritku. Air mancurnya selalu membuat hatiku ringan.","Kalau lelah, duduklah di bangku. Tak ada yang akan mengusirmu."],
  ["Hari yang cerah, ya? Enak jalan-jalan sebentar sebelum kembali bekerja."]]},
 villager_park:{t:"Pengunjung Taman",talks:[
  ["Taman di dekat balai kota ini enak untuk beristirahat. Pohonnya rindang.","Banyak orang janjian di sini, tapi aku cuma suka suasana tenangnya."],
  ["Lihat bunga-bunga itu? Mekar bergantian sepanjang musim, tak pernah sepi warna."]]},
 villager_market:{t:"Pembeli di Pasar",talks:[
  ["Aku sedang membandingkan harga. Kios ujung biasanya paling murah, tapi antreannya panjang.","Berbelanja itu seni tersendiri, tahu."],
  ["Wah, rempah di kios itu harum sekali! Sayang dompetku belum setuju."]]},
 villager_yard:{t:"Pengunjung Tavern",talks:[
  ["Aku sedang menunggu teman. Tavern ini selalu ramai menjelang sore.","Aku sih lebih suka menikmati udara luar."],
  ["Katanya sup di dalam enak sekali. Aku masih memutuskan mau masuk atau tidak."]]},
 fisher:{t:"Pemancing Sungai",talks:[["Sst, jangan berisik. Nanti ikannya kabur.","Kalau hujan deras aku langsung pulang. Joran basah itu merepotkan."],["Katanya ada ikan besar di dekat Jembatan Niaga. Belum pernah kena umpanku."]]},
 poultry:{t:"Peternak Ayam",talks:[["Ayam-ayamku rajin bertelur kalau perutnya kenyang. Kuberi jagung pagi dan sore.","Kalau hujan mereka kusuruh masuk kandang. Bulu basah bikin mereka murung."],["Hati-hati, ayam jantanku galak. Tapi dia takut padamu, lihat saja."]]},
 villager_smith_out:{t:"Tukang Tempa",talks:[["Panaskan, palu, panaskan lagi. Satu bilah pedang butuh kesabaran.","Kalau hujan aku berhenti menempa. Percikan api dan air hujan tidak cocok."]]},
 villager_shop_out:{t:"Warga Depan Toko",talks:[
  ["Toko Umum menjual hampir segalanya. Kalau barangnya tak ada, pemiliknya bilang 'sedang dipesan'.","Itu jawabannya setiap hari."]]},
 villager_pet_out:{t:"Warga Dekat Toko Hewan",talks:[
  ["Aku cuma mampir untuk melihat hewan-hewan lucu di Pet House. Siapa yang tahan?","Setiap aku lewat, selalu ada yang menggonggong atau mengeong menyapa."]]},
  villager_well:{t:"Penimba Air",talks:[["Aku menimba air untuk tetangga. Embernya berat, tapi airnya dingin dan segar."],
  ["Sumur ini tempat bergosip yang sempurna. Eh, maksudku, tempat bertukar kabar.","Kamu pendatang? Selamat datang di kota kami."],
  ["Airnya segar sekali. Katanya sumur ini tak pernah kering sejak dulu."]]},
 villager_lane:{t:"Warga Pemukiman",talks:[
  ["Pemukiman ini tenang. Anak-anak bermain di gang, orang tua duduk di beranda.","Tinggal dekat sungai membuat pagi kami dihiasi bunyi gemericik."],
  ["Rumahku yang bercat biru itu. Eh, bukan, yang di sebelahnya. Semuanya mirip, ya?"]]},
 farmer:{t:"Petani",talks:[
  ["Tanahnya subur tahun ini. Wortel dan bawang tumbuh lebat.","Bekerja di ladang itu berat, tapi hasilnya nyata di meja makan."],
  ["Orang-orangan sawah itu tak pernah mengusir burung. Tapi ia setia, jadi kubiarkan saja."],
  ["Kalau lapar, kedai dekat plaza menjual sup dari hasil panen kami. Rasanya enak."]]},
 villager_cara:{t:"Pelancong Karavan",talks:[
  ["Aku ikut karavan ke sini karena katanya ada kota dengan sungai dan jembatan kayu.","Ternyata benar. Cantik."]]},
 hall_staff:{t:"Pegawai Balai Kota",talks:[
  ["Maaf, aku sedang membawa berkas. Balai Kota sibuk hari ini.","Untuk informasi umum, papan petunjuk di luar bisa membantu."]]},
 hall_map:{t:"Penelaah Peta",talks:[
  ["Peta ini memperlihatkan wilayah sekitar kota. Titik merahnya menandai area yang diawasi.","Sekilas tampak sederhana, tapi memetakannya butuh bertahun-tahun."]]},
 shop_cust:{t:"Pelanggan Toko",talks:[
  ["Hmm, mana yang lebih berguna, ramuan atau perban? Aku sulit memilih.","Pemilik toko selalu menyarankan yang lebih mahal. Tentu saja."]]},
 smith_cust:{t:"Pelanggan Pandai Besi",talks:[
  ["Aku menunggu pedangku diasah. Katanya sebentar, tapi 'sebentar' versi pandai besi itu relatif.","Sambil menunggu, melihat percikan api ternyata menyenangkan."]]},
 tav_guest:{t:"Tamu Kedai",talks:[
  ["Kedai ini nyaman. Bunyi api dan tawa orang-orang membuat lelah hilang.","Pesan sup, dan jangan lupa roti hangatnya."],
  ["Tadi ada yang bercerita tentang lorong gelap di bawah kota. Seram, tapi aku tetap mendengarkan."]]},
 pet_keep:{t:"Penjaga Pet House",talks:[
  ["Selamat datang di Pet House! Semua hewan di sini sudah makan dan dimanja.","Pet bisa jadi teman setia dalam petualanganmu. Mereka lebih mengerti kita daripada yang dikira."]]},
 pet_visitor:{t:"Pecinta Hewan",talks:[
  ["Lihat keranjang itu, ada yang tertidur pulas! Aku bisa menontonnya seharian.","Hewan punya cara sendiri untuk mengatakan sayang."]]},
 hero_student:{t:"Murid Hero Hall",talks:[
  ["Aku masih berlatih di sini. Kata pelatih, aku harus lebih sabar.","Suatu hari aku akan masuk Hollow Crypt dan pulang dengan kepala tegak."]]},
 resident:{t:"Penghuni Rumah",talks:[
  ["Oh, halo! Maaf rumahnya agak berantakan. Kami tak menyangka ada tamu.","Rumah kecil ini sederhana, tapi di sinilah hati kami."],
  ["Dari jendela aku suka melihat orang berlalu-lalang. Seperti menonton pertunjukan tanpa karcis."]]},
 g_guard:{t:"Penjaga",talks:[["Tetap waspada dan jaga dirimu, Pahlawan."]]},
 g_merchant:{t:"Pedagang",talks:[["Selamat datang! Semoga harimu menyenangkan."]]},
 g_elder:{t:"Tetua",talks:[["Selamat datang, Nak. Semoga langkahmu selalu ringan."]]},
 g_villager:{t:"Warga",talks:[["Halo! Semoga harimu menyenangkan."]]}};
/* id → persona (urutan penting: yang spesifik lebih dulu) */
const RULES=[[/^n_fish/,"fisher"],[/^n_chicken/,"poultry"],[/^g_portal/,"guard_portal"],[/^g_hall/,"guard_hall"],[/^g_patrol_c/,"guard_patrol"],[/^g_patrol_m/,"guard_market"],[/^g_ge_/,"guard_east"],[/^g_gw_/,"guard_west"],[/^g_s_/,"guard_south"],[/^g_in_/,"guard_in"],[/^g_hero/,"guard_hero"],
 [/^m_stall/,"merchant_stall"],[/^m_yard/,"merchant_yard"],[/^m_cara/,"merchant_cara"],[/^m_shop/,"merchant_shop"],[/^m_smith/,"merchant_smith"],[/^m_inn/,"merchant_inn"],
 [/^e_plaza/,"elder_town"],[/^e_well/,"elder_well"],[/^e_clerk/,"elder_clerk"],[/^e_tav/,"elder_tavern"],[/^e_trainer/,"elder_trainer"],
 [/^v_plaza/,"villager_plaza"],[/^v_park/,"villager_park"],[/^v_market/,"villager_market"],[/^v_yard/,"villager_yard"],[/^v_smith_out/,"villager_smith_out"],[/^v_shop_out/,"villager_shop_out"],[/^v_pet_out/,"villager_pet_out"],
 [/^v_well/,"villager_well"],[/^v_lane/,"villager_lane"],[/^f_/,"farmer"],[/^v_cara/,"villager_cara"],[/^v_hall_a/,"hall_staff"],[/^v_hall_b/,"hall_map"],[/^v_shop_in/,"shop_cust"],[/^v_smith_in/,"smith_cust"],
 [/^v_tav_/,"tav_guest"],[/^v_pet_keep/,"pet_keep"],[/^v_pet_in/,"pet_visitor"],[/^v_hero_in/,"hero_student"]];
const SPRK={guard:"guard",merchant:"merchant",elder:"elder",villager_m:"villager_m",villager_f:"villager_f"};
function personaKey(n){for(const[re,k]of RULES)if(re.test(n.id))return k;
 if(/^h\d+_/.test(n.id))return n.spr==="elder"?"elder_house":"resident";
 return n.spr==="guard"?"g_guard":n.spr==="merchant"?"g_merchant":n.spr==="elder"?"g_elder":"g_villager"}
const nameOf=n=>{const p=NAMES[n.spr]||NAMES.villager_m;return p[H(n.id)%p.length]};
function info(n){const pk=personaKey(n),P=PERSONAS[pk];return{key:pk,name:nameOf(n),title:P.t,talks:P.talks,col:COL[n.spr]||"#8fd35e"}}
/* ---------- state & DOM ---------- */
const S={npc:null,info:null,talk:0,line:0,chars:0,full:false,el:null,tx:null,nm:null,sub:null,pg:null,nx:null,pt:null,count:{}};
let cssDone=false;
function css(){if(cssDone&&document.getElementById("town-dialogue-css"))return;cssDone=true;const st=document.createElement("style");st.id="town-dialogue-css";
 st.textContent="#town-map .tm-dlg{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);width:min(580px,94vw);display:flex;gap:10px;align-items:stretch;background:rgba(26,15,34,.96);border:2px solid #e8b04d;box-shadow:0 0 0 2px #25131a,0 6px 18px rgba(0,0,0,.5);color:#efe8fa;font:13px/1.5 ui-monospace,Menlo,Consolas,monospace;padding:8px 10px;pointer-events:auto;z-index:6;user-select:none}"+
 "#town-map .tm-dlg .pt{width:64px;height:64px;flex:none;image-rendering:pixelated;border:2px solid #8a5a2b;background:#3d253b;align-self:flex-start}"+
 "#town-map .tm-dlg .bd{flex:1;min-width:0;display:flex;flex-direction:column}"+
 "#town-map .tm-dlg .nm{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:baseline;margin-bottom:3px}#town-map .tm-dlg .nm b{font-size:14px;letter-spacing:.03em}#town-map .tm-dlg .nm i{font-style:normal;font-size:11px;color:#b9a9d0}"+
 "#town-map .tm-dlg .tx{margin:0;min-height:44px;color:#fff3d6;white-space:normal;word-break:break-word}"+
 "#town-map .tm-dlg .ft{display:flex;align-items:center;gap:8px;margin-top:6px}#town-map .tm-dlg .pg{flex:1;font-size:11px;color:#b9a9d0}"+
 "#town-map .tm-dlg button{font:700 12px ui-monospace,Menlo,Consolas,monospace;padding:6px 12px;min-height:32px;cursor:pointer;background:#3b2658;color:#efe8fa;border:2px solid #8a5a2b}#town-map .tm-dlg button:hover,#town-map .tm-dlg button:focus-visible{background:#5a3a86;outline:none}"+
 "#town-map .tm-dlg button.nx{background:#e8b04d;color:#25131a;border-color:#25131a}#town-map .tm-dlg button.nx:hover,#town-map .tm-dlg button.nx:focus-visible{background:#ffe9a8}"+
 "@media(max-width:520px){#town-map .tm-dlg .pt{width:48px;height:48px}#town-map .tm-dlg{font-size:12px}}";
 document.head.appendChild(st)}
function build(){const env=ENV();if(!env||!env.ov)return false;css();if(S.el&&S.el.isConnected)return true;
 const d=document.createElement("div");d.className="tm-dlg";d.setAttribute("role","dialog");d.setAttribute("aria-label","Dialog NPC");
 d.innerHTML="<canvas class='pt' width='32' height='32'></canvas><div class='bd'><div class='nm'><b></b><i></i></div><p class='tx' aria-live='polite'></p><div class='ft'><span class='pg'></span><button type='button' class='cl'>Tutup ✕</button><button type='button' class='nx'>Lanjut ▶</button></div></div>";
 for(const ev of["pointerdown","pointerup","click","touchstart"])d.addEventListener(ev,e=>e.stopPropagation());
 d.querySelector(".nx").addEventListener("click",()=>next());d.querySelector(".cl").addEventListener("click",()=>close());
 d.querySelector(".tx").addEventListener("click",()=>next());
 env.ov.appendChild(d);S.el=d;S.pt=d.querySelector(".pt");S.nm=d.querySelector(".nm b");S.sub=d.querySelector(".nm i");S.tx=d.querySelector(".tx");S.pg=d.querySelector(".pg");S.nx=d.querySelector(".nx");return true}
function portrait(n){const c=S.pt.getContext("2d");c.imageSmoothingEnabled=false;c.clearRect(0,0,32,32);const im=A.get("portrait_"+n.spr,0);if(im)c.drawImage(im,0,0,32,32)}
function curLines(){return S.info.talks[S.talk]}
function showLine(){const L=curLines(),last=S.line>=L.length-1;S.chars=0;S.full=false;S.tx.textContent="";
 S.pg.textContent=(S.line+1)+" / "+L.length;S.nx.textContent=last?"Selesai ✓":"Lanjut ▶"}
/* ---------- aksi ---------- */
function open(n){if(!n||!build())return false;if(S.npc)close(true);
 S.npc=n;S.info=info(n);const c=S.count[n.id]||0;S.talk=c%S.info.talks.length;S.count[n.id]=c+1;S.line=0;
 n.talk=true;n.state="idle";n.esc=false;const e=ENV();if(e&&e.ST)n.face=e.ST.x<n.x?-1:1;
 S.nm.textContent=S.info.name;S.nm.style.color=S.info.col;S.sub.textContent=S.info.title;portrait(n);showLine();S.el.style.display="flex";return true}
function next(){if(!S.npc)return;if(!S.full){S.full=true;S.chars=curLines()[S.line].length;S.tx.textContent=curLines()[S.line];return}
 if(S.line>=curLines().length-1){close();return}S.line++;showLine()}
function close(silent){const n=S.npc;if(n){n.talk=false;n.wait=1+(n.rn?n.rn()*2:0)}S.npc=null;S.info=null;if(S.el)S.el.style.display="none";if(!silent&&S.nx)try{S.nx.blur()}catch(e){}}
function update(dt){if(!S.npc||!S.tx)return;if(!S.full){S.chars+=dt*58;const L=curLines()[S.line],k=Math.min(L.length,Math.floor(S.chars));S.tx.textContent=L.slice(0,k);if(k>=L.length)S.full=true}}
function reset(){close(true);S.count={};if(S.el){S.el.remove();S.el=null}}
/* Enter juga melanjutkan dialog (Space ditangani sistem interaksi Phase 10) */
window.addEventListener("keydown",e=>{if(!S.npc)return;if(e.code==="Enter"||e.code==="NumpadEnter"){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)next()}},true);
/* ---------- validasi ---------- */
function allNpcs(){const out=NP.OUT.map(d=>({id:d.id,spr:d.spr}));
 for(const k in NP.IN_ROOM)for(const d of NP.IN_ROOM[k])out.push({id:d.id,spr:d.spr});
 for(let n=1;n<=24;n++)for(const k in NP.HOUSE)NP.HOUSE[k].forEach((q,j)=>out.push({id:"h"+n+"_"+j,spr:q[0]}));
 for(let n=1;n<=24;n++)for(const s of["elder","villager_m","villager_f"])out.push({id:"h"+n+"_x",spr:s});
 return out}
function validate(){const issues=[],used={},lines=[];let total=0,maxLen=0;
 const bad=/\b(quest|misi|hadiah|carikan|antarkan|kerjakan|selesaikan)\b/i;
 for(const n of allNpcs()){total++;const pk=personaKey(n),P=PERSONAS[pk];if(!P){issues.push(n.id+": persona '"+pk+"' tidak ada");continue}used[pk]=(used[pk]||0)+1;
  if(!A.has("portrait_"+n.spr))issues.push(n.id+": potret portrait_"+n.spr+" tidak ada");if(!NAMES[n.spr])issues.push(n.id+": daftar nama untuk "+n.spr+" tidak ada")}
 for(const k in PERSONAS){const P=PERSONAS[k];if(!P.t)issues.push(k+": tanpa judul");if(!P.talks||!P.talks.length)issues.push(k+": tanpa percakapan");
  for(const t of P.talks||[]){if(!t.length)issues.push(k+": percakapan kosong");for(const l of t){lines.push(l);if(!l||!l.trim())issues.push(k+": baris kosong");if(l.length>140)issues.push(k+": baris terlalu panjang ("+l.length+")");if(bad.test(l))issues.push(k+": kata quest/hadiah → "+l);maxLen=Math.max(maxLen,l.length)}}}
 for(const k of Object.keys(PERSONAS)){if(!used[k]&&!k.startsWith("g_"))issues.push("persona tidak dipakai: "+k)}
 const env=ENV();const hasUi=!!(env&&env.ov);
 return{ok:!issues.length,npcChecked:total,personas:Object.keys(PERSONAS).length,usedPersonas:Object.keys(used).length,talks:Object.values(PERSONAS).reduce((a,p)=>a+p.talks.length,0),lines:lines.length,maxLineLen:maxLen,questWords:0,uiReady:hasUi,issues}}
window.__townDialogue={get active(){return !!S.npc},get npc(){return S.npc},open,next,close,update,reset,info,validate,PERSONAS,personaKey,get state(){return S}};
})();
});

/* >>> blok #49 [town-services-module] */
HC.add(49,"town-services-module",function(){
/* ===== TOWN HUB UPDATE 1.2 — PHASE 13: SHOPS & SERVICES =====
   Layanan di 5 bangunan Town Hub, dibuka lewat NPC penjaga (sistem dialog Phase 12): tombol "Layanan ▸" di kotak dialog (atau tombol L).
     General Shop (kasir)    → Toko Umum   : beli Paket Kartu x1 / x10 + inventaris kartu
     Blacksmith (pandai besi)→ Pandai Besi : layanan senjata Legendary per hero (beli / pakai / lepas)
     Pet House (penjaga)     → Pet House   : beli, pakai, lepas pet + level Bond
     Tavern (pemilik kedai)  → Tavern      : papan kabar (cara bermain & rekor) + deck kartu 7 slot
     Hero Hall (pelatih)     → Hero Hall   : info & statistik hero, senjata/pet aktif, skin per hero
   MEMAKAI SISTEM LAMA (tidak ada logika/ data ganda): dompet __wallet, Card Gacha __cards (doPull/toggleDeck), Weapon Collection __weapons,
   Pet __pets (buy/select), Skin __skinApi, statistik __totalStats, party __roster. Harga, rate, pity, batas deck sama persis dengan menu utama.
   TIDAK ada key localStorage baru, tidak ada item/mekanik/balancing baru; Esc / "Tutup ✕" menutup panel; pembelian mahal memakai konfirmasi 2 langkah.
   Hook kecil: dialog (tombol Layanan), movement/interaksi/escape/reset (pemain berhenti saat panel terbuka), __weapons (list/buy/equip), __skinApi.
   API: window.__townServices = { KEEP, TITLE, open(kind,npc), close(), active, validate() } */
(()=>{
"use strict";
const DGm=window.__townDialogue,TIx=window.__townInteract,A=window.__townAssets;
if(!DGm||!TIx||!A){console.warn("[TownServices] modul dialog/interaksi tidak ditemukan; layanan dilewati");return}
const ENV=()=>window.__townEnv;
const KEEP={m_shop:"shop",m_smith:"smith",v_pet_keep:"pet",m_inn:"tavern",e_trainer:"hero"};
const TITLE={shop:"Toko Umum",smith:"Pandai Besi",pet:"Pet House",tavern:"Tavern",hero:"Hero Hall"};
const RC={common:"#9aa3b2",rare:"#4aa3ff",epic:"#b46bff",legendary:"#ffc83d"},RL={common:"Common",rare:"Rare",epic:"Epic",legendary:"Legendary"},RO={common:0,rare:1,epic:2,legendary:3};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const WP=()=>window.__weapons,CD=()=>window.__cards,PT=()=>window.__pets,SK=()=>window.__skinApi,WL=()=>window.__wallet,RS=()=>window.__roster;
const gold=()=>{const w=WL();return w?w.get():0};
const n0=v=>Math.round(+v||0),r1=v=>Math.round((+v||0)*10)/10,pc=v=>Math.round((+v||0)*100);
const S={el:null,ui:null,kind:null,tab:0,npc:null,conf:null,res:null,msgT:0,confT:0};
const active=()=>!!(S.el&&S.el.isConnected);
let cssDone=false;
function css(){if(cssDone&&document.getElementById("town-services-css"))return;cssDone=true;const st=document.createElement("style");st.id="town-services-css";
 st.textContent="#town-map .tm-svc{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:40;width:min(640px,96vw);max-height:min(92vh,640px);display:flex;flex-direction:column;background:#1a0f22;border:2px solid #e8b04d;box-shadow:0 0 0 2px #25131a,0 8px 28px rgba(0,0,0,.6);color:#efe8fa;font:13px/1.45 ui-monospace,Menlo,Consolas,monospace;padding:8px 10px;outline:none}"+
 "#town-map .tm-svc .hd{display:flex;align-items:center;gap:10px;margin-bottom:6px}#town-map .tm-svc .pt{width:48px;height:48px;flex:none;image-rendering:pixelated;border:2px solid #8a5a2b;background:#3d253b}"+
 "#town-map .tm-svc .ti{flex:1;min-width:0}#town-map .tm-svc .ti b{display:block;font-size:16px;color:#ffe9a8;letter-spacing:.03em}#town-map .tm-svc .ti i{font-style:normal;font-size:11px;color:#b9a9d0}"+
 "#town-map .tm-svc .gd{display:flex;align-items:center;gap:5px;font-weight:700;color:#ffe9a8;white-space:nowrap}#town-map .tm-svc .gd img{width:16px;height:16px;image-rendering:pixelated}"+
 "#town-map .tm-svc .tabs{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px}#town-map .tm-svc .tabs button{flex:1 1 auto}"+
 "#town-map .tm-svc button{font:700 12px ui-monospace,Menlo,Consolas,monospace;padding:6px 10px;min-height:32px;cursor:pointer;background:#3b2658;color:#efe8fa;border:2px solid #8a5a2b;pointer-events:auto}"+
 "#town-map .tm-svc button:hover,#town-map .tm-svc button:focus-visible{background:#5a3a86;outline:none}#town-map .tm-svc button.on,#town-map .tm-svc button.pri{background:#e8b04d;color:#25131a;border-color:#25131a}"+
 "#town-map .tm-svc button.pri:hover,#town-map .tm-svc button.pri:focus-visible,#town-map .tm-svc button.on:hover{background:#ffe9a8}#town-map .tm-svc button.sec{background:#3b2658;color:#efe8fa;border-color:#8a5a2b}"+
 "#town-map .tm-svc button.warn{background:#d4453b;color:#fff;border-color:#25131a}#town-map .tm-svc button:disabled{opacity:.55;cursor:default}"+
 "#town-map .tm-svc .bd{flex:1;min-height:80px;overflow-y:auto;padding-right:2px;touch-action:pan-y;overscroll-behavior:contain}"+
 "#town-map .tm-svc .sub{margin:0 0 6px;font-size:11px;color:#b9a9d0}#town-map .tm-svc .row{display:flex;gap:8px;align-items:center;background:#2c1b3a;border:2px solid #4a3170;padding:6px;margin-bottom:6px}"+
 "#town-map .tm-svc .row.eq{border-color:#e8b04d}#town-map .tm-svc .row.dim{opacity:.72}#town-map .tm-svc .ic{width:48px;height:48px;flex:none;display:flex;align-items:center;justify-content:center;background:#1a0f22;border:2px solid #25131a;image-rendering:pixelated}"+
 "#town-map .tm-svc .ic canvas{width:44px;height:44px;image-rendering:pixelated}#town-map .tm-svc .in{flex:1;min-width:0}#town-map .tm-svc .nm{font-weight:700;font-size:13px}#town-map .tm-svc .ds{font-size:11px;color:#cdbfe3;margin:2px 0}"+
 "#town-map .tm-svc .pr{display:flex;align-items:center;gap:4px;font-size:12px;color:#ffe9a8}#town-map .tm-svc .pr img{width:14px;height:14px;image-rendering:pixelated}"+
 "#town-map .tm-svc .tg{display:inline-block;font-size:10px;padding:1px 6px;margin-top:2px;border:1px solid #8a5a2b;color:#ffe9a8}#town-map .tm-svc .tg.use{background:#e8b04d;color:#25131a;border-color:#25131a}#town-map .tm-svc .tg.lock{opacity:.75}"+
 "#town-map .tm-svc .news{background:#2c1b3a;border-left:3px solid #e8b04d;padding:6px 8px;margin-bottom:6px;font-size:12px}#town-map .tm-svc .res{background:#2c1b3a;border:2px solid #e8b04d;padding:6px;margin-top:4px}"+
 "#town-map .tm-svc .res .rs{display:flex;justify-content:space-between;gap:8px;font-size:12px;padding:1px 0}#town-map .tm-svc .shh{font-weight:700;color:#ffe9a8;margin:4px 0}"+
 "#town-map .tm-svc .slots{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:8px}#town-map .tm-svc .slot{min-height:44px;border:2px solid #4a3170;background:#1a0f22;padding:2px;font-size:10px;text-align:center;overflow:hidden}#town-map .tm-svc .slot small{display:block;color:#b9a9d0;font-size:9px}"+
 "#town-map .tm-svc .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:6px 0}#town-map .tm-svc .stats div{background:#1a0f22;border:2px solid #4a3170;padding:3px 5px;font-size:11px}#town-map .tm-svc .stats b{display:block;font-size:14px;color:#ffe9a8}"+
 "#town-map .tm-svc .ms{min-height:18px;margin-top:4px;font-size:12px;color:#8fd35e}#town-map .tm-svc .ms.bad{color:#ff8a7a}#town-map .tm-svc .ft{display:flex;justify-content:flex-end;margin-top:4px}"+
 "#town-map .tm-dlg button.svc{background:#5cbf6a;color:#25131a;border-color:#25131a}#town-map .tm-dlg button.svc:hover,#town-map .tm-dlg button.svc:focus-visible{background:#9be8a6}"+
 "@media(max-width:520px){#town-map .tm-svc{font-size:12px;max-height:94vh}#town-map .tm-svc .slots{grid-template-columns:repeat(4,1fr)}#town-map .tm-svc .stats{grid-template-columns:repeat(2,1fr)}}";
 document.head.appendChild(st)}
/* ---------- util UI ---------- */
function say(t,bad){if(!S.ui)return;S.ui.ms.textContent=t;S.ui.ms.className="ms"+(bad?" bad":"");clearTimeout(S.msgT);S.msgT=setTimeout(()=>{if(S.ui)S.ui.ms.textContent=""},3200)}
const coinSrc=()=>{try{const g=window.__hcGame,im=g&&g.assets&&g.assets.get("coin_1");return im&&im.src||""}catch(e){return""}};
function priceEl(v,free){const p=el("div","pr");if(v>0){const s=coinSrc();if(s){const i=el("img");i.alt="";i.src=s;p.append(i)}p.append(el("span",null,v+" Gold"))}else p.append(el("span",null,free||"GRATIS"));return p}
function confirmBtn(key,label,okLabel,fn){const b=el("button","pri");
 if(S.conf===key){b.textContent=okLabel;b.classList.add("warn");b.onclick=()=>{S.conf=null;clearTimeout(S.confT);fn()}}
 else{b.textContent=label;b.onclick=()=>{S.conf=key;clearTimeout(S.confT);S.confT=setTimeout(()=>{if(S.conf===key){S.conf=null;render()}},3500);render()}}
 return b}
const note=t=>el("p","sub",t);
function tag(cls,t){return el("span","tg "+cls,t)}
/* ---------- TOKO UMUM ---------- */
function viewShop(bd){const C=CD();if(!C){bd.append(note("Sistem kartu tidak tersedia."));return}
 if(S.tab===1){const ids=Object.keys(C.S.owned).filter(id=>C.S.owned[id]>0&&C.CARDS.some(c=>c.id===id)).map(id=>C.CARDS.find(c=>c.id===id)).sort((a,b)=>RO[b.r]-RO[a.r]||a.name.localeCompare(b.name));
  bd.append(note(`Kartu dimiliki: ${ids.length} jenis · duplikat menambah kekuatan kartu (maks +${pc(C.CFG.dupBonus*C.CFG.dupCap)}%). Pasang kartu di Tavern.`));
  if(!ids.length)bd.append(el("div","news","Belum ada kartu. Beli paket kartu di tab Paket Kartu."));
  for(const c of ids){const r=el("div","row"),inf=el("div","in"),nm=el("div","nm",c.name);nm.style.color=RC[c.r];
   let fx="";try{fx=C.fxText(c.fx||{},C.power(c.id))}catch(e){}
   inf.append(nm,el("div","ds",(fx||c.flavor||"")));r.append(inf,el("b",null,"×"+C.S.owned[c.id]));bd.append(r)}
  return}
 const F=C.CFG;bd.append(note("Paket kartu buff — sama dengan Card Gacha menu utama: rate, pity, dan dompet Gold yang sama."));
 for(const [n,cost,name] of [[1,F.pullCost,"Paket ×1"],[F.multiCount,F.multiCost,"Paket ×"+F.multiCount]]){
  const r=el("div","row"+(gold()<cost?" dim":"")),inf=el("div","in");
  inf.append(el("div","nm",name),el("div","ds",n>1?`${n} kartu · hemat ${n*F.pullCost-cost} Gold dibanding satuan.`:"1 kartu acak."),priceEl(cost));
  let b;if(n>1)b=confirmBtn("pull"+n,"Beli","Yakin? −"+cost,()=>pull(n));else{b=el("button","pri","Beli");b.onclick=()=>pull(1)}
  r.append(inf,b);bd.append(r)}
 const W=WP(),pl=[`Epic dijamin tiap ${F.pity.epic} tarikan (${C.S.sE}/${F.pity.epic})`,`Legendary dijamin tiap ${F.pity.legendary} tarikan (${C.S.sL}/${F.pity.legendary})`];
 if(W&&W.state)pl.push(`Legendary Weapon: pity ${W.state().pity||0}/${W.pityMax}`);
 bd.append(note("Pity — "+pl.join(" · ")));
 if(S.res){const box=el("div","res");box.append(el("div","shh","Hasil tarikan"));
  for(const x of S.res){const c=x.c,li=el("div","rs"),n=el("b",null,c.name);n.style.color=RC[c.r]||"#fff";li.append(n,el("span",null,(RL[c.r]||c.r)+(x.isNew?" · BARU":"")));box.append(li)}bd.append(box)}}
function pull(n){const C=CD(),r=C.doPull(n);if(r.err){say(r.err,1);return}S.res=r.res;say(`${n} kartu didapat!`);render()}
/* ---------- PANDAI BESI ---------- */
function viewSmith(bd){const W=WP();if(!W||!W.list){bd.append(note("Sistem senjata tidak tersedia."));return}
 const cls=W.classes[S.tab]||W.classes[0],own=W.list.filter(w=>W.owns(w.id)).length;
 bd.append(note(`Legendary ${own} / ${W.list.length} dimiliki · 1 senjata per hero · dapatkan lewat Card Gacha (pity ${W.pityMax}) atau beli di sini.`));
 for(const w of W.list.filter(x=>x.cls===cls)){const has=W.owns(w.id),eq=has&&W.state().equipped[cls]===w.id,price=w.price||W.price;
  const r=el("div","row"+(eq?" eq":"")+(has?"":" dim")),ic=el("div","ic");ic.innerHTML=`<svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true">${has?w.svg:'<g opacity=".4">'+w.svg+"</g>"}</svg>`;
  const inf=el("div","in"),nm=el("div","nm",w.name);nm.style.color=w.color||"#efe8fa";inf.append(nm,el("div","ds",w.desc));
  for(const s of w.stats||[])inf.append(el("div","ds",s));
  inf.append(tag(eq?"use":has?"":"lock",eq?"DIPAKAI":has?"DIMILIKI":"TERKUNCI"));if(!has)inf.append(priceEl(price));
  let b;if(has){b=el("button",(eq?"sec":"pri"),eq?"Lepas":"Pakai");b.onclick=()=>{if(eq){W.equip(cls,null);say(`${w.name} dilepas.`)}else if(W.equip(cls,w.id))say(`${w.name} dipakai.`);else say("Senjata tidak dapat dipakai.",1);render()}}
  else b=confirmBtn("w"+w.id,"Beli","Yakin? −"+price,()=>{const x=W.buy(w.id);if(x.ok)say(`${w.name} dibeli! Tekan Pakai untuk memasangnya.`);else say(x.err,1);render()});
  r.append(ic,inf,b);bd.append(r)}}
/* ---------- PET HOUSE ---------- */
function petIcon(P,id){const ic=el("div","ic"),fr=P.sprites&&P.sprites[id],s=fr&&fr[0];
 if(s&&s.width){const cv=el("canvas");cv.width=s.width;cv.height=s.height;const g=cv.getContext("2d");g.imageSmoothingEnabled=false;g.drawImage(s,0,0);ic.append(cv)}else{const d=P.PETS[id];ic.textContent=d?d.name[0]:"?"}return ic}
function viewPet(bd){const P=PT();if(!P||!P.PETS){bd.append(note("Sistem pet tidak tersedia."));return}
 bd.append(note("Satu pet pendamping aktif untuk seluruh party. Koleksi, harga, dan Bond sama dengan Shop menu utama."));
 if(P.current){const r=el("div","row"),inf=el("div","in");inf.append(el("div","nm","Tanpa Pet"),el("div","ds","Lepas pet yang sedang dipakai."));const b=el("button","sec","Lepas");b.onclick=()=>{P.select(null);say("Pet dilepas.");render()};r.append(inf,b);bd.append(r)}
 for(const id of P.ORDER){const d=P.PETS[id];if(!d)continue;const has=P.has(id),eq=P.current===id,price=P.priceOf(id);
  const r=el("div","row"+(eq?" eq":"")+(has?"":" dim")),inf=el("div","in"),nm=el("div","nm",d.name);nm.style.color=d.color;
  let ds="";try{ds=`${d.role} — ${d.desc()}`}catch(e){ds=d.role||""}
  inf.append(nm,el("div","ds",ds));
  if(has){let lv=1,ex=0;try{lv=P.bond.lvOf(id);ex=P.bond.expOf(id)}catch(e){}inf.append(el("div","ds",`Bond Lv.${lv}/${P.bond.BOND.maxLv} · EXP ${ex}`))}
  inf.append(tag(eq?"use":has?"":"lock",eq?"DIPAKAI":has?"DIMILIKI":"BELUM DIMILIKI"));if(!has)inf.append(priceEl(price));
  let b;if(eq){b=el("button","sec","Dipakai");b.disabled=true}
  else if(has){b=el("button","pri","Pakai");b.onclick=()=>{if(P.select(id))say(`${d.name} dipakai.`);else say("Pet tidak dapat dipakai.",1);render()}}
  else b=confirmBtn("p"+id,"Beli","Yakin? −"+price,()=>{const x=P.buy(id);if(x.ok)say(`${d.name} dibeli! Tekan Pakai untuk memasangnya.`);else say(x.err,1);render()});
  r.append(petIcon(P,id),inf,b);bd.append(r)}}
/* ---------- TAVERN ---------- */
function deckSlots(C){const dk=C.S.deck.map(id=>C.CARDS.find(c=>c.id===id)).filter(Boolean),L=dk.filter(c=>c.r==="legendary"),E=dk.filter(c=>c.r==="epic"),O=dk.filter(c=>c.r!=="legendary"&&c.r!=="epic");
 return[L[0],E[0],E[1],O[0],O[1],O[2],O[3]]}
function viewTavern(bd){
 if(S.tab===0){bd.append(note("Papan kabar para petualang — ringkasan cara bermain dari game."));
  const ps=[...document.querySelectorAll("#howto p")].map(p=>p.textContent.trim()).filter(Boolean);
  for(const t of ps)bd.append(el("div","news",t));
  if(!ps.length)bd.append(el("div","news","Belum ada kabar hari ini."));
  const bs=document.getElementById("best-score"),t=bs&&bs.textContent.trim();if(t)bd.append(el("div","news","Rekor: "+t));return}
 const C=CD();if(!C){bd.append(note("Sistem kartu tidak tersedia."));return}
 const F=C.CFG,sl=deckSlots(C),lab=["Legendary","Epic","Epic","Rare/Com","Rare/Com","Rare/Com","Rare/Com"];
 bd.append(note(`Deck pertempuran ${C.S.deck.length}/${F.maxSlots} slot · maks ${F.maxLegendary} Legendary · tanpa duplikat. Aturan sama dengan Card Collection.`));
 const g=el("div","slots");sl.forEach((c,i)=>{const s=el("div","slot");s.append(el("small",null,"Slot "+(i+1)+" · "+lab[i]));const n=el("b",null,c?c.name:"—");if(c)n.style.color=RC[c.r];s.append(n);g.append(s)});bd.append(g);
 const ids=Object.keys(C.S.owned).filter(id=>C.S.owned[id]>0&&C.CARDS.some(c=>c.id===id)).map(id=>C.CARDS.find(c=>c.id===id)).sort((a,b)=>RO[b.r]-RO[a.r]||a.name.localeCompare(b.name));
 if(!ids.length)bd.append(el("div","news","Belum ada kartu untuk dipasang. Beli paket kartu di Toko Umum."));
 for(const c of ids){const inDeck=C.S.deck.includes(c.id),r=el("div","row"+(inDeck?" eq":"")),inf=el("div","in"),nm=el("div","nm",c.name);nm.style.color=RC[c.r];
  let fx="";try{fx=C.fxText(c.fx||{},C.power(c.id))}catch(e){}
  inf.append(nm,el("div","ds",(RL[c.r]||c.r)+" · ×"+C.S.owned[c.id]+(fx?" · "+fx:"")));
  const b=el("button",(inDeck?"sec":"pri"),inDeck?"Lepas":"Pasang");b.onclick=()=>{const e=C.toggleDeck(c.id);if(e)say(e,1);else say(inDeck?`${c.name} dilepas.`:`${c.name} dipasang.`);render()};
  r.append(inf,b);bd.append(r)}}
/* ---------- HERO HALL ---------- */
function heroSprite(id,cv){const g=cv.getContext("2d");g.imageSmoothingEnabled=false;g.clearRect(0,0,cv.width,cv.height);
 const I=RS()&&RS().INFO[id];
 if(id==="gilgamesh"&&window.__gilDesign){try{g.save();window.__gilDesign.portrait(g,cv.width);g.restore();return}catch(e){g.restore()}}
 try{const G=window.__hcGame,as=G&&G.assets,sh=as&&as.get((window.__skinKey&&window.__skinKey(id))||"characters");if(sh&&I){g.drawImage(sh,I.col*16,0,16,16,0,0,cv.width,cv.height);return}}catch(e){}
 g.fillStyle=I?I.color:"#8a5a2b";g.fillRect(8,8,cv.width-16,cv.height-16)}
function viewHero(bd){const R=RS();if(!R){bd.append(note("Sistem hero tidak tersedia."));return}
 const id=R.ALL[S.tab]||R.ALL[0],I=R.INFO[id];let s=null;try{const a=window.__totalStats&&window.__totalStats.compute();s=a&&a.find(x=>x.h&&x.h.id===id)}catch(e){}
 const hd=el("div","row"),ic=el("div","ic"),cv=el("canvas");cv.width=cv.height=64;ic.append(cv);heroSprite(id,cv);
 const inf=el("div","in"),nm=el("div","nm",I.name);nm.style.color=I.color;inf.append(nm,el("div","ds",I.role+(I.isNew?" · hero baru":"")));hd.append(ic,inf);bd.append(hd);
 if(s&&s.h){const h=s.h,st=el("div","stats"),add=(l,v)=>{const d=el("div",null,l);d.append(el("b",null,v));st.append(d)};
  add("Max HP",n0(h.maxHp));add("Attack",n0(h.atk));add("Defense",n0(h.def));add("Move Speed",r1(h.speed));add("Crit Chance",pc(s.critChance)+"%");add("Redaman Damage",pc(s.totRed)+"%");bd.append(st);
  bd.append(note("Statistik total termasuk bonus kartu, pet, dan senjata yang sedang dipakai."))}
 else bd.append(note("Statistik hero belum tersedia."));
 const W=WP(),P=PT(),C=CD();let wn="Belum ada (lihat Pandai Besi)";
 if(W&&W.list){const eid=W.state().equipped[id],w=eid&&W.list.find(x=>x.id===eid);if(w&&W.owns(w.id))wn=w.name}
 let pn="Tanpa pet";if(P&&P.current&&P.PETS[P.current])pn=P.PETS[P.current].name;
 const eqr=el("div","row"),ei=el("div","in");ei.append(el("div","nm","Perlengkapan"),el("div","ds","Senjata: "+wn),el("div","ds","Pet pendamping (seluruh party): "+pn),el("div","ds","Deck kartu: "+(C?C.S.deck.length+"/"+C.CFG.maxSlots:"—")));eqr.append(ei);bd.append(eqr);
 const K=SK(),sk=K&&K.list(id)||[];bd.append(el("div","shh","Skin"));
 if(!sk.length)bd.append(note("Belum ada skin untuk hero ini."));
 for(const k of sk){const own=K.owned(id,k.id),eq=K.equipped(id)===k.id,r=el("div","row"+(eq?" eq":"")+(own?"":" dim")),i2=el("div","in");
  i2.append(el("div","nm",k.name),el("div","ds",k.desc||""),tag(eq?"use":own?"":"lock",eq?"DIPAKAI":own?"DIMILIKI":"BELUM DIMILIKI"));if(!own)i2.append(priceEl(k.price));
  let b;if(eq){b=el("button","sec","Dipakai");b.disabled=true}
  else if(own){b=el("button","pri","Pakai");b.onclick=()=>{const x=K.equip(id,k.id);if(x.ok)say(`${x.name} dipakai.`);else say(x.err,1);render()}}
  else b=confirmBtn("s"+id+k.id,"Beli","Yakin? −"+k.price,()=>{const x=K.buy(id,k.id);if(x.ok)say(`${x.name} dibeli! Tekan Pakai untuk memakainya.`);else say(x.err,1);render()});
  r.append(i2,b);bd.append(r)}}
const VIEW={shop:viewShop,smith:viewSmith,pet:viewPet,tavern:viewTavern,hero:viewHero};
function tabsOf(kind){try{if(kind==="shop")return["Paket Kartu","Inventaris Kartu"];if(kind==="tavern")return["Papan Kabar","Deck Kartu"];
 if(kind==="smith"){const W=WP();return W&&W.classes?W.classes.map(c=>W.classNames[c]):[]}
 if(kind==="hero"){const R=RS();return R?R.ALL.map(i=>R.INFO[i].name):[]}}catch(e){}return[]}
/* ---------- panel ---------- */
function render(keepScroll){if(!active())return;const u=S.ui,sc=u.bd.scrollTop;
 const gd=[];const s=coinSrc();if(s){const i=el("img");i.alt="";i.src=s;gd.push(i)}gd.push(el("b",null,String(gold())),el("span",null,"Gold"));u.gd.replaceChildren(...gd);
 const tb=tabsOf(S.kind);u.tabs.style.display=tb.length>1?"flex":"none";
 u.tabs.replaceChildren(...tb.map((t,i)=>{const b=el("button",i===S.tab?"on":"sec",t);b.type="button";b.onclick=()=>{S.tab=i;S.conf=null;S.res=null;render(false)};return b}));
 const bd=el("div");try{VIEW[S.kind](bd)}catch(e){console.error("[TownServices] gagal render",e);bd.append(note("Layanan sedang tidak tersedia."))}
 u.bd.replaceChildren(...bd.childNodes);u.bd.scrollTop=keepScroll===false?0:sc}
function openService(kind,npc){const env=ENV();if(!VIEW[kind]||!env||!env.ov)return false;css();close(true);
 S.kind=kind;S.tab=0;S.npc=npc||null;S.conf=null;S.res=null;
 const d=el("div","tm-svc");d.setAttribute("role","dialog");d.setAttribute("aria-label",TITLE[kind]);d.tabIndex=-1;
 d.innerHTML="<div class='hd'><canvas class='pt' width='32' height='32'></canvas><div class='ti'><b></b><i></i></div><div class='gd'></div></div><div class='tabs' role='tablist'></div><div class='bd'></div><div class='ms' role='status' aria-live='polite'></div><div class='ft'><button type='button' class='pri cl'>Tutup ✕</button></div>";
 for(const ev of["pointerdown","pointerup","pointermove","click","touchstart","touchmove","wheel"])d.addEventListener(ev,e=>e.stopPropagation());
 d.querySelector(".cl").addEventListener("click",()=>close());
 env.ov.appendChild(d);S.el=d;S.ui={tabs:d.querySelector(".tabs"),bd:d.querySelector(".bd"),gd:d.querySelector(".gd"),ms:d.querySelector(".ms")};
 let nm="",ti="";try{if(npc){const i=DGm.info(npc);nm=i.name;ti=i.title;const c=d.querySelector(".pt").getContext("2d");c.imageSmoothingEnabled=false;const im=A.get("portrait_"+npc.spr,0);if(im)c.drawImage(im,0,0,32,32)}}catch(e){}
 d.querySelector(".ti b").textContent=TITLE[kind];d.querySelector(".ti i").textContent=nm?nm+" — "+ti:"";
 if(window.__townEnv&&window.__townEnv.keys)for(const k in window.__townEnv.keys)window.__townEnv.keys[k]=false;
 render(false);try{d.focus()}catch(e){}return true}
function close(silent){clearTimeout(S.msgT);clearTimeout(S.confT);if(S.el){S.el.remove()}S.el=null;S.ui=null;S.kind=null;S.npc=null;S.conf=null;S.res=null}
/* ---------- tombol "Layanan" di kotak dialog (Phase 12) ---------- */
function decorate(n){try{const st=DGm.state,ft=st&&st.el&&st.el.querySelector(".ft");if(!ft)return;
 let b=ft.querySelector(".svc");
 if(!b){b=el("button","svc");b.type="button";ft.insertBefore(b,ft.querySelector(".cl"));
  b.addEventListener("click",e=>{e.stopPropagation();const npc=DGm.npc,k=npc&&KEEP[npc.id];if(!k)return;DGm.close();openService(k,npc)})}
 const k=n&&KEEP[n.id];b.style.display=k?"":"none";if(k)b.textContent="Layanan: "+TITLE[k]+" ▸ (L)"}catch(e){console.warn("[TownServices] dekorasi dialog",e)}}
const origOpen=DGm.open;
DGm.open=function(n){const ok=origOpen.apply(this,arguments);if(ok)decorate(n);return ok};
window.addEventListener("keydown",e=>{
 if(active()){if(e.code==="Escape"){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)close();return}
  if(e.code!=="Tab")e.stopImmediatePropagation();return}
 if(e.code==="KeyL"&&!e.repeat&&DGm.active&&DGm.npc&&KEEP[DGm.npc.id]){e.preventDefault();e.stopImmediatePropagation();const npc=DGm.npc,k=KEEP[npc.id];DGm.close();openService(k,npc)}},true);
/* ---------- validasi ---------- */
function validate(){const issues=[],NP=window.__townNpc,sys={};
 for(const[id,k]of Object.entries(KEEP)){let f=false;if(NP&&NP.IN_ROOM)for(const r in NP.IN_ROOM)if(NP.IN_ROOM[r].some(d=>d.id===id))f=true;if(!f)issues.push("NPC layanan tidak ada: "+id+" ("+k+")")}
 const need={wallet:()=>WL()&&WL().get&&WL().set,cards:()=>CD()&&CD().doPull&&CD().toggleDeck,weapons:()=>WP()&&WP().list&&WP().buy&&WP().equip&&WP().classes,pets:()=>PT()&&PT().buy&&PT().select&&PT().ORDER,skins:()=>SK()&&SK().list,roster:()=>RS()&&RS().INFO};
 for(const k in need){sys[k]=!!need[k]();if(!sys[k])issues.push("sistem lama tidak ditemukan: "+k)}
 const sv={kind:S.kind,tab:S.tab,conf:S.conf,res:S.res},views={};
 for(const kind of Object.keys(VIEW)){const tb=tabsOf(kind),n=Math.max(1,tb.length);views[kind]=0;
  for(let t=0;t<n;t++){S.kind=kind;S.tab=t;S.conf=null;const bd=el("div");try{VIEW[kind](bd);if(!bd.children.length)issues.push(kind+"/"+t+": tampilan kosong");else views[kind]++}catch(e){issues.push(kind+"/"+t+": error "+e.message)}}}
 S.kind=sv.kind;S.tab=sv.tab;S.conf=sv.conf;S.res=sv.res;
 return{ok:!issues.length,services:Object.keys(TITLE).length,keepers:KEEP,systems:sys,views,uiReady:!!(ENV()&&ENV().ov),issues}}
window.__townServices={KEEP,TITLE,open:openService,close,get active(){return active()},validate,get state(){return S}};
})();
});

/* >>> blok #68 [town-life] */
HC.add(68,"town-life",function(){
/* ===== TOWN HUB — PHASE 31: KEHIDUPAN PENDUDUK (PEKERJAAN & BERTEDUH SAAT HUJAN) =====
   Pandai besi menempa senjata (panaskan di tungku -> palu di landasan -> pamerkan bilah), warga menimba air di sumur lalu mengantar ember ke rumah,
   3 pemancing di tepi sungai (lempar, tunggu, ikan menyambar, tarik), peternak memberi makan ayam & mengumpulkan telur (ayam bertelur di sarang, kabur bila pemain mendekat).
   HUJAN: bila cuaca Gerimis/Hujan Lebat, penduduk (kecuali penjaga & pedagang kios) berjalan (pathfinding A*) ke rumah/bangunan terdekat, masuk, dan terlihat di dalam saat pemain masuk.
   Cerah lagi: mereka keluar bergantian dan kembali bekerja/ke pos. Ayam masuk kandang saat hujan. Aset baru: tidak ada (semua digambar prosedural). Tidak menulis localStorage.
   API: window.__townLife = { state, doors(), pen(), step(dt), validate() } */
(()=>{"use strict";
const NP=window.__townNpc,TN=window.__town,AS=window.__townAssets,TI=window.__townInterior;
if(!NP||!TN||!AS||window.__townLife){console.warn("[TownLife] prasyarat tidak lengkap");return}
const EV=()=>window.__townEnv,NV=()=>window.__townNav,WE=()=>window.__townWeather;
const R=Math.round,F=Math.floor,TAU=Math.PI*2,hyp=Math.hypot,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rd=Math.random;
const NEW=[{id:"n_fish_1",spr:"villager_m",place:"Tepi Sungai (barat)",x:1118,y:736,face:1},{id:"n_fish_2",spr:"elder",place:"Tepi Sungai (timur)",x:1178,y:784,face:-1},
 {id:"n_fish_3",spr:"villager_f",place:"Tepi Sungai (selatan)",x:1134,y:944,face:1},{id:"n_chicken",spr:"villager_f",place:"Kandang Ayam",x:330,y:1090,face:1}];
for(const d of NEW)if(!NP.OUT.some(o=>o.id===d.id))NP.OUT.push(Object.assign({mode:"stand",look:false},d));
NP.reset();
const JOB={v_smith_out:"smith",v_well_a:"well",v_well_b:"well",n_fish_1:"fish",n_fish_2:"fish",n_fish_3:"fish",n_chicken:"keeper"};
let LT=0,SM=null,WL=null,PEN=null,CK=[],FISH={},bound=false;
const Wt={rain:false,cand:0,first:true,raid:false};
const free=(x,y)=>{const e=EV();return !!e&&e.freeAt(x,y)};
/* ---------- audio sintetis kecil (jarak ke pemain) ---------- */
let AC=null,NB=null,lastS={};
const unlock=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}}if(AC.state==="suspended")AC.resume()};
for(const k of["pointerdown","keydown","touchend"])addEventListener(k,unlock,{passive:true});
function sfx(k,x,y,inside){if(!AC||AC.state!=="running")return;const w=WE();if(w&&w.muted)return;let v=1;const e=EV();if(!inside&&e)v=Math.pow(cl(1-hyp(x-e.ST.x,y-e.ST.y)/200,0,1),2);if(v<.05)return;
 const t=AC.currentTime;if(t-(lastS[k]||0)<.09)return;lastS[k]=t;
 const tone=(f0,f1,d,g,ty,dl)=>{const o=AC.createOscillator(),G=AC.createGain();o.type=ty||"sine";o.frequency.setValueAtTime(f0,t+(dl||0));o.frequency.exponentialRampToValueAtTime(f1,t+(dl||0)+d);G.gain.setValueAtTime(g*v,t+(dl||0));G.gain.exponentialRampToValueAtTime(1e-4,t+(dl||0)+d);o.connect(G).connect(AC.destination);o.start(t+(dl||0));o.stop(t+(dl||0)+d+.02)};
 const noise=(f,d,g)=>{if(!NB){NB=AC.createBuffer(1,AC.sampleRate*.4,AC.sampleRate);const a=NB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const s=AC.createBufferSource();s.buffer=NB;const b=AC.createBiquadFilter();b.type="bandpass";b.frequency.value=f;const G=AC.createGain();G.gain.setValueAtTime(g*v,t);G.gain.exponentialRampToValueAtTime(1e-4,t+d);s.connect(b).connect(G).connect(AC.destination);s.start(t);s.stop(t+d)};
 try{if(k==="clink"){tone(2600,2300,.14,.07,"triangle");tone(3900,3500,.1,.04,"sine");noise(3000,.05,.05)}else if(k==="splash")noise(900,.28,.09);else if(k==="cluck"){tone(520,330,.07,.03,"square");tone(480,300,.07,.03,"square",.11)}else if(k==="bucket")noise(500,.2,.06)}catch(e){}}
/* ---------- pathfinding A* (sel 8 px, memakai freeAt kota) ---------- */
const GC=8,GW=224,GH=160;let WALK=null;
function grid(){if(WALK)return WALK;if(!EV())return null;WALK=new Uint8Array(GW*GH);for(let j=0;j<GH;j++)for(let i=0;i<GW;i++)WALK[j*GW+i]=free(i*GC+4,j*GC+7)?1:0;return WALK}
function lineFree(x0,y0,x1,y1){const n=Math.max(1,Math.ceil(hyp(x1-x0,y1-y0)/3));for(let i=1;i<=n;i++)if(!free(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n))return false;return true}
function cellOf(g,x,y){const ci=cl(F(x/GC),0,GW-1),cj=cl(F((y-1)/GC),0,GH-1);if(g[cj*GW+ci])return cj*GW+ci;for(let r=1;r<9;r++)for(let dj=-r;dj<=r;dj++)for(let di=-r;di<=r;di++){if(Math.max(Math.abs(di),Math.abs(dj))!==r)continue;const i=ci+di,j=cj+dj;if(i>=0&&j>=0&&i<GW&&j<GH&&g[j*GW+i])return j*GW+i}return -1}
function findPath(x0,y0,x1,y1){const g=grid();if(!g)return null;if(lineFree(x0,y0,x1,y1))return[[x1,y1]];const s=cellOf(g,x0,y0),t=cellOf(g,x1,y1);if(s<0||t<0)return null;
 const N=GW*GH,G=new Float32Array(N).fill(1e9),P=new Int32Array(N).fill(-1),C=new Uint8Array(N),H=[];
 const push=(k,f)=>{H.push([f,k]);let i=H.length-1;while(i>0){const p=(i-1)>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}};
 const pop=()=>{const top=H[0],last=H.pop();if(H.length){H[0]=last;let i=0;for(;;){const l=2*i+1,r=l+1;let m=i;if(l<H.length&&H[l][0]<H[m][0])m=l;if(r<H.length&&H[r][0]<H[m][0])m=r;if(m===i)break;[H[m],H[i]]=[H[i],H[m]];i=m}}return top[1]};
 const tx=t%GW,ty=F(t/GW);G[s]=0;push(s,0);let ok=false,it=0;
 while(H.length&&it++<60000){const k=pop();if(C[k])continue;C[k]=1;if(k===t){ok=true;break}const x=k%GW,y=F(k/GW);
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=GW||ny>=GH)continue;const nk=ny*GW+nx;if(!g[nk]||C[nk])continue;if(dx&&dy&&(!g[y*GW+nx]||!g[ny*GW+x]))continue;
   const ng=G[k]+(dx&&dy?1.414:1);if(ng<G[nk]){G[nk]=ng;P[nk]=k;push(nk,ng+hyp(nx-tx,ny-ty))}}}
 if(!ok)return null;const pts=[];for(let k=t;k>=0;k=P[k]){pts.push([(k%GW)*GC+4,F(k/GW)*GC+7]);if(k===s)break}pts.reverse();
 const out=[];let ax=x0,ay=y0,i=0;while(i<pts.length){let j=pts.length-1;while(j>i&&!lineFree(ax,ay,pts[j][0],pts[j][1]))j--;out.push(pts[j]);ax=pts[j][0];ay=pts[j][1];i=j+1}
 if(lineFree(ax,ay,x1,y1))out.push([x1,y1]);return out}
function goTo(n,dt,x,y,spd){const d=n.__dst;
 if(!d||d[0]!==x||d[1]!==y){n.__dst=[x,y];n.__fail=0;n.__p=findPath(n.x,n.y,x,y);if(!n.__p){n.x=x;n.y=y;n.__dst=null;return true}}
 if(hyp(n.x-x,n.y-y)<2.5){n.__dst=null;n.__p=null;return true}
 const p=n.__p;if(!p||!p.length){if(hyp(n.x-x,n.y-y)<10){n.__dst=null;return true}n.__p=[[x,y]];return false}
 const q=p[0],dx=q[0]-n.x,dy=q[1]-n.y,dd=hyp(dx,dy);if(dd<1.6){p.shift();return false}
 const s=Math.min(dd,spd*dt),ux=dx/dd,uy=dy/dd,nx=n.x+ux*s,ny=n.y+uy*s;if(Math.abs(ux)>.25)n.face=ux>0?1:-1;
 if(free(nx,ny)){n.x=nx;n.y=ny;n.__stk=0}else if(free(nx,n.y)){n.x=nx;n.__stk=(n.__stk||0)+dt*.5}else if(free(n.x,ny)){n.y=ny;n.__stk=(n.__stk||0)+dt*.5}else n.__stk=(n.__stk||0)+dt;
 if(n.__stk>1.2){n.__stk=0;if(++n.__fail>3){n.x=x;n.y=y;n.__dst=null;n.__p=null;return true}n.__p=findPath(n.x,n.y,x,y)||[[x,y]]}
 return false}
const snapFree=(x,y)=>{if(free(x,y))return[x,y];for(let r=2;r<40;r+=2)for(let a=0;a<12;a++){const px=x+Math.cos(a*TAU/12)*r,py=y+Math.sin(a*TAU/12)*r;if(free(px,py))return[R(px),R(py)]}return[x,y]};
const below=(o,dy,dx)=>{for(let d=dy;d<dy+30;d+=2)for(const k of[0,-4,4])if(free(o.x+(dx||0)+k,o.y+d))return[o.x+(dx||0)+k,o.y+d];return[o.x,o.y+dy]};
/* ---------- pintu bangunan untuk berteduh ---------- */
let DR=null;
function doors(){if(DR)return DR;DR=[];for(const b of TN.layout.buildings){if(b.type==="portal"||b.type==="hall")continue;const e=b.entrance;let ty=null;for(let y=e.y+8;y<=e.y+44;y+=2)if(free(e.x,y)){ty=y;break}if(ty==null)continue;
 DR.push({id:b.id,b,type:b.type,x:e.x,y:ty,load:0,cap:b.type==="house"?3:b.type==="tavern"?6:4,in:[]})}return DR}
const pickDoor=n=>{let b=null,bs=1e9;for(const d of doors()){if(d.load>=d.cap)continue;const s=hyp(d.x-n.x,d.y-n.y)*(d.type==="house"?.75:1)+d.load*35;if(s<bs){bs=s;b=d}}return b};
/* PHASE 43: NPC pemberi quest yang belum selesai tetap di posnya saat hujan (agar bisa ditemui) */
const questGiver=n=>{if(n.id==="n_ranger"){const q2=window.__townQuest2;return !q2||q2.state.s!=="done"}const q=window.__townQuest,D=q&&q.defs,st=q&&q.state;if(st&&st.s==="done")return false;if(D){for(const k in D)if(D[k].giver===n.id)return true;return false}return n.id==="n_chicken"};
const eligible=n=>!n.bad&&n.spr!=="guard"&&n.spr!=="merchant"&&!questGiver(n);
const rainNow=()=>{const w=WE();return !!w&&w.level>=1};
function hide(n,d){n.hid=true;n.__sx=n.x;n.__sy=n.y;n.x=n.y=-9999;d.in.push(n)}
function show(n,d){n.hid=false;n.x=d.x;n.y=d.y;const i=d.in.indexOf(n);if(i>=0)d.in.splice(i,1)}
function startShelter(n,inst){if(n.__sh||!eligible(n))return;const d=pickDoor(n);if(!d)return;d.load++;n.act=1;n.__bound=1;n.__v={};n.__dst=null;n.__sh={ph:inst?"in":"wait",t:0,delay:.4+rd()*6.5,d};if(inst){n.x=d.x;n.y=d.y;hide(n,d)}}
function leaveShelter(n){const s=n.__sh;if(!s)return;s.leave=true;s.t=0;s.delay=rd()*7;if(s.ph==="wait"){endShelter(n,true)}else if(s.ph==="go"){s.ph="back";if(!s.dc){s.dc=1;s.d.load=Math.max(0,s.d.load-1)}}}
function endShelter(n,fromWait){const s=n.__sh;if(s&&!s.dc){s.dc=1;s.d.load=Math.max(0,s.d.load-1)}n.__sh=null;if(n.__job){n.__j={ph:"start"};n.__v={}}else{n.act=0;n.__bound=0;n.state="idle";n.wait=1+rd()*2;n.__v=null}}
function shelterTick(n,dt){const s=n.__sh,d=s.d,v=n.__v;if(n.talk)return;v.walk=false;v.alpha=1;
 if(s.ph==="wait"){s.t+=dt;if(s.t>=s.delay)s.ph="go"}
 else if(s.ph==="go"){v.walk=true;if(goTo(n,dt,d.x,d.y,n.spd*1.7)){s.ph="fadeout";s.t=0;v.walk=false}}
 else if(s.ph==="fadeout"){s.t+=dt;v.alpha=1-s.t/.35;if(s.t>=.35){hide(n,d);s.ph="in";s.t=0}}
 else if(s.ph==="in"){s.t+=dt;if(s.leave&&s.t>=s.delay){show(n,d);s.ph="fadein";s.t=0;v.alpha=0}}
 else if(s.ph==="fadein"){s.t+=dt;v.alpha=Math.min(1,s.t/.35);if(s.t>=.35){if(!s.dc){s.dc=1;d.load=Math.max(0,d.load-1)}if(n.__job){n.__sh=null;n.__j={ph:"start"};n.__v={}}else s.ph="back"}}
 else if(s.ph==="back"){v.walk=true;if(goTo(n,dt,n.hx,n.hy,n.spd*1.3))endShelter(n)}}
/* ---------- pekerjaan ---------- */
function bind(){const objs=EV().objs;
 const fo=objs.find(o=>o.n==="forge"),an=objs.find(o=>o.n==="anvil"),we=objs.find(o=>o.n==="well");
 if(fo&&an){const f=below(fo,12),a=below(an,12);SM={fx:f[0],fy:f[1],ax:a[0],ay:a[1],fox:fo.x,foy:fo.y,anx:an.x,any:an.y-9}}
 if(we){const d15=doors().find(d=>d.id==="house_15"),d16=doors().find(d=>d.id==="house_16"),A=below(we,14,-10),B=below(we,14,12);
  const da=d15?snapFree(d15.x-12,d15.y):[A[0],A[1]+40],db=d16?snapFree(d16.x+12,d16.y):[B[0],B[1]+40];
  WL={x:we.x,y:we.y,a:{x:A[0],y:A[1],dx:da[0],dy:da[1],r0:0},b:{x:B[0],y:B[1],dx:db[0],dy:db[1],r0:6}}}
 for(const d of NEW)if(d.id.startsWith("n_fish")){const p=snapFree(d.x,d.y),f=d.face;let wx=p[0]+f*16;for(let k=6;k<44;k+=2)if(!free(p[0]+f*k,p[1]+2)){wx=p[0]+f*(k+6);break}FISH[d.id]={x:p[0],y:p[1],f,wx,wy:p[1]+2}}
 findPen();bound=true}
function findPen(){const C=[[330,1084],[300,1084],[360,1084],[200,1084],[480,1084],[560,1084],[250,1076]];for(let y=1050;y<1110;y+=10)for(let x=140;x<700;x+=20)C.push([x,y+24]);
 for(const[cx,cy]of C){const x0=cx-40,x1=cx+40,y0=cy-24,y1=cy+24;let ok=true;
  for(let y=y0-10;y<=y1+16&&ok;y+=6)for(let x=x0-4;x<=x1+4;x+=6)if(!free(x,y)){ok=false;break}
  if(ok)for(const d of doors())if(Math.abs(d.x-cx)<64&&d.y>y0-70&&d.y<y1+30){ok=false;break}
  if(ok){PEN={cx,x0,x1,y0,y1,gx:cx,gy:y1+10,eggs:[],grain:[]};
   CK=[];for(let i=0;i<6;i++)CK.push({i,x:cx+(i-2.5)*10,y:y0+24+(i%2)*8,face:1,st:"idle",t:rd()*2,eggT:15+rd()*30,hid:false,react:0,tx:0,ty:0,ph:rd()*9,pal:i===0?2:i%2,ent:{__ent:"ck",x:0,y:0}});
   for(const c of CK)c.ent.c=c;return}}}
function setup(n){const k=JOB[n.id];if(!k||n.__job)return;n.__job=k;n.act=1;n.__bound=1;n.__v={};n.__j={ph:"start"};
 if(k==="fish"&&FISH[n.id]){const H=FISH[n.id];n.x=n.hx=H.x;n.y=n.hy=H.y;n.face=H.f}
 if(k==="keeper"&&PEN){n.x=n.hx=PEN.gx;n.y=n.hy=PEN.gy}
 if(k==="well"){n.__j={ph:"start"}}}
function jobTick(n,dt){const k=n.__job,j=n.__j,v=n.__v;if(n.talk)return;j.t=(j.t||0)+dt;v.walk=false;v.dy=0;
 if(k==="smith"&&SM){switch(j.ph){
  case"start":case"toForge":v.walk=true;if(goTo(n,dt,SM.fx,SM.fy,n.spd)){j.ph="heat";j.t=0}break;
  case"heat":n.face=SM.fox>n.x?1:-1;if(j.t>=2.8){j.ph="toAnvil";j.t=0}break;
  case"toAnvil":v.walk=true;if(goTo(n,dt,SM.ax,SM.ay,n.spd)){j.ph="hammer";j.t=0;j.hit=0}break;
  case"hammer":{n.face=SM.anx>n.x?1:-1;const ph=j.t%.55;if(ph>=.33&&!j.hit){j.hit=1;j.last=LT;sfx("clink",SM.anx,SM.any)}if(ph<.33)j.hit=0;if(j.t>=.55*9){j.ph="show";j.t=0}break}
  case"show":if(j.t>=1.8){j.ph="rest";j.t=0}break;
  case"rest":if(j.t>=2.2){j.ph="toForge";j.t=0}break}}
 else if(k==="well"&&WL){const me=n.id==="v_well_a"?WL.a:WL.b;switch(j.ph){
  case"start":v.walk=true;if(goTo(n,dt,me.x,me.y,n.spd)){j.ph=me.r0?"rest":"draw";j.t=0;j.rest=me.r0;me.r0=0}break;
  case"draw":n.face=WL.x>n.x?1:-1;v.dy=Math.sin(j.t*5.2)>0&&j.t>1.2&&j.t<4.4?1:0;if(j.t>=5.2){j.ph="carry";j.t=0;sfx("bucket",WL.x,WL.y)}break;
  case"carry":v.walk=true;v.bucket=1;if(goTo(n,dt,me.dx,me.dy,n.spd*.85)){j.ph="pour";j.t=0}break;
  case"pour":v.bucket=2;if(j.t>=1.6){j.ph="back";v.bucket=0;sfx("bucket",n.x,n.y)}break;
  case"back":v.walk=true;if(goTo(n,dt,me.x,me.y,n.spd)){j.ph="rest";j.t=0;j.rest=3+rd()*5}break;
  case"rest":if(j.t>=(j.rest||3)){j.ph="draw";j.t=0}break}}
 else if(k==="fish"&&FISH[n.id]){const H=FISH[n.id];switch(j.ph){
  case"start":v.walk=true;if(goTo(n,dt,H.x,H.y,n.spd)){j.ph="cast";j.t=0}break;
  case"cast":n.face=H.f;if(j.t>=.8){j.ph="wait";j.t=0;j.w=4+rd()*6;sfx("splash",H.wx,H.wy)}break;
  case"wait":if(j.t>=j.w){j.ph="bite";j.t=0}break;
  case"bite":if(j.t>=1){j.ph="reel";j.t=0}break;
  case"reel":if(j.t>=1){j.ph="catch";j.t=0;j.col=F(rd()*3);j.n=(j.n||0)+1;sfx("splash",H.wx,H.wy)}break;
  case"catch":if(j.t>=1.8){j.ph="rest";j.t=0;j.rs=1+rd()*2}break;
  case"rest":if(j.t>=j.rs){j.ph="cast";j.t=0}break}}
 else if(k==="keeper"&&PEN){const P=PEN,go=(x,y,s)=>{if(n.y>P.y1+1&&y<P.y1&&hyp(n.x-P.gx,n.y-P.gy)>4)return goTo(n,dt,P.gx,P.gy,s)&&false;return goTo(n,dt,x,y,s)};switch(j.ph){
  case"start":v.walk=true;if(goTo(n,dt,P.gx,P.gy,n.spd)){j.ph="feed";j.t=0;j.k=0;n.face=1}break;
  case"feed":{const k2=F(j.t/.55);if(k2>j.k&&j.k<5){j.k=k2;P.grain.push({x:P.x0+8+rd()*(P.x1-P.x0-16),y:P.y0+18+rd()*(P.y1-P.y0-22),t:LT})}v.toss=(j.t%.55)<.25;n.face=P.cx>n.x?1:-1;if(j.t>=.55*5+4.5){j.ph="eggs";j.t=0}break}
  case"eggs":{if(!j.egg||j.egg.gone){j.egg=P.eggs.find(e=>!e.taken);if(!j.egg){j.ph="patrol";j.t=0;j.pi=0;break}j.egg.taken=1}v.walk=true;if(go(j.egg.x,j.egg.y+9,n.spd)){j.ph="pick";j.t=0}break}
  case"pick":v.bend=1;if(j.t>=.9){j.egg.gone=1;P.eggs=P.eggs.filter(e=>e!==j.egg);j.egg=null;n.basket=Math.min(6,(n.basket||0)+1);j.ph="eggs";j.t=0}break;
  case"patrol":{const tp=[[P.x0+10,P.y1+9],[P.x1-10,P.y1+9]][j.pi%2];v.walk=true;if(go(tp[0],tp[1],n.spd*.9)){j.pi++;if(j.pi>=3){j.ph="rest";j.t=0;j.rest=5+rd()*4}}break}
  case"rest":n.face=P.cx>n.x?1:-1;if(j.t>=j.rest){j.ph="feed";j.t=0;j.k=0;if(n.basket>=6)n.basket=0}break}}}
/* ---------- ayam ---------- */
function chickTick(c,dt){const P=PEN,e=EV(),pl=e.ST;c.t+=dt;c.eggT-=dt;if(c.react>0)c.react-=dt;
 const clampIn=()=>{c.x=cl(c.x,P.x0+5,P.x1-5);c.y=cl(c.y,P.y0+4,P.y1-3);if(c.y<P.y0+13&&Math.abs(c.x-P.cx)<17&&c.st!=="in")c.y=P.y0+13};
 if(Wt.rain){if(c.hid)return;if(c.st!=="in"&&c.st!=="goin"&&c.react<=0){c.st="goin";c.tx=P.cx+(rd()*8-4);c.ty=P.y0+13}}
 else if(c.hid){if(c.react<=0){c.hid=false;c.st="idle";c.x=P.cx;c.y=P.y0+15;c.t=0}return}
 else if(c.st==="goin"||c.st==="in"){c.st="idle"}
 if(c.st==="goin"){const dx=c.tx-c.x,dy=c.ty-c.y,d=hyp(dx,dy);if(d<2){c.hid=true;c.st="in"}else{c.x+=dx/d*34*dt;c.y+=dy/d*34*dt;c.face=dx>0?1:-1}return}
 const dp=hyp(pl.x-c.x,pl.y-c.y);
 if(dp<22&&c.st!=="flee"){c.st="flee";c.t=0;const a=Math.atan2(c.y-pl.y,c.x-pl.x)+(rd()-.5);c.tx=c.x+Math.cos(a)*30;c.ty=c.y+Math.sin(a)*20;if(rd()<.5)sfx("cluck",c.x,c.y)}
 if(c.st==="idle"){if(P.grain.length&&rd()<.02){let g=null,bd=1e9;for(const q of P.grain){const d=hyp(q.x-c.x,q.y-c.y);if(d<bd){bd=d;g=q}}if(g){c.st="feed";c.g=g}}
  else if(c.eggT<=0&&P.eggs.length<4&&c.i>0){const slot=[-9,0,9].map(o=>({x:P.cx+o,y:P.y0+17})).find(s=>!P.eggs.some(e=>e.x===s.x)&&!CK.some(o=>o.slot===s.x));if(slot){c.st="tonest";c.slot=slot.x;c.tx=slot.x;c.ty=slot.y}else c.eggT=10}
  else if(c.t>1+rd()*2){c.st="walk";c.t=0;c.tx=P.x0+8+rd()*(P.x1-P.x0-16);c.ty=P.y0+16+rd()*(P.y1-P.y0-20)}}
 const mv=(tx,ty,s)=>{const dx=tx-c.x,dy=ty-c.y,d=hyp(dx,dy);if(d<1.5)return true;c.x+=dx/d*s*dt;c.y+=dy/d*s*dt;if(Math.abs(dx)>.5)c.face=dx>0?1:-1;return false};
 if(c.st==="walk"){if(mv(c.tx,c.ty,14)){c.st="peck";c.t=0}}
 else if(c.st==="peck"){if(c.t>1.2+c.ph%1)c.st="idle",c.t=0}
 else if(c.st==="flee"){if(mv(c.tx,c.ty,52)||c.t>1)c.st="idle",c.t=0}
 else if(c.st==="feed"){if(!c.g||!P.grain.includes(c.g)){c.st="idle";c.t=0}else if(mv(c.g.x,c.g.y,26)){P.grain.splice(P.grain.indexOf(c.g),1);c.st="peck";c.t=0}}
 else if(c.st==="tonest"){if(mv(c.tx,c.ty,18)){c.st="sit";c.t=0}}
 else if(c.st==="sit"){if(c.t>5){P.eggs.push({x:c.slot,y:P.y0+17});c.slot=null;c.eggT=25+rd()*30;c.st="idle";c.t=0;sfx("cluck",c.x,c.y)}}
 if(c.st!=="sit")clampIn();c.ent.x=c.x;c.ent.y=c.y}
/* ---------- tick ---------- */
function suspend(all){for(const n of all){if(n.__sh||n.hid){if(n.hid){n.hid=false;n.x=n.hx;n.y=n.hy}n.__sh=null}if(n.__bound){n.act=0;n.__bound=0;n.__job=null;n.__v=null}}for(const d of doors()){d.load=0;d.in.length=0}}
function tick(dt){const e=EV();if(!e||!e.running)return;dt=Math.min(dt,.05);LT+=dt;const all=NP.all;if(!all||!all.length)return;
 const r=window.__townRaid&&window.__townRaid.state;const raid=!!(r&&r.w&&(r.mode==="active"||r.mode==="warning"));
 if(raid){if(!Wt.raid){Wt.raid=true;suspend(all);bound=false}return}Wt.raid=false;
 if(!bound)bind();
 for(const n of all)if(JOB[n.id]&&!n.__job)setup(n);
 const want=rainNow();Wt.cand=want===Wt.rain?0:Wt.cand+dt;
 if(Wt.first||Wt.cand>=(want?1.2:3)){const ch=Wt.rain!==want;Wt.rain=want;Wt.cand=0;if(ch||Wt.first){
   for(const n of all){if(Wt.rain)startShelter(n,Wt.first);else leaveShelter(n)}
   for(const c of CK)c.react=Wt.first?0:.3+rd()*5;
   if(Wt.first&&Wt.rain)for(const c of CK){c.hid=true;c.st="in"}}Wt.first=false}
 for(const n of all){if(!n.__bound||n.bad)continue;if(n.__sh)shelterTick(n,dt);else if(n.__job){if(!n.__j)n.__j={ph:"start"};jobTick(n,dt)}}
 if(PEN){for(const c of CK)chickTick(c,dt);for(let i=PEN.grain.length-1;i>=0;i--)if(LT-PEN.grain[i].t>25)PEN.grain.splice(i,1)}}
/* ---------- gambar ---------- */
const px=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
function body(c,n,t,ox,oy,dy,alpha){const sx=R(n.x-ox),sy=R(n.y-oy),v=n.__v||{},img=AS.get(v.walk?n.nm.walk:n.nm.idle,t+n.ph);if(!img)return;
 c.save();c.globalAlpha=alpha==null?1:alpha;c.fillStyle="rgba(0,0,0,.28)";c.beginPath();c.ellipse(sx,sy-1,6,2.6,0,0,TAU);c.fill();
 if(n.face<0){c.translate(sx,0);c.scale(-1,1);c.translate(-sx,0)}c.drawImage(img,sx-8,sy-15+(dy||0));c.restore()}
function line(c,x0,y0,x1,y1,col){c.strokeStyle=col;c.lineWidth=1;c.beginPath();c.moveTo(x0+.5,y0+.5);c.lineTo(x1+.5,y1+.5);c.stroke()}
function blade(c,x,y,f,len,col){line(c,x,y,x+f*len,y-2,col);px(c,x+f*2,y-3,1,4,"#d9b44a")}
function sparks(c,ax,ay,dt){if(dt<0||dt>.4)return;for(let i=0;i<6;i++){const a=-Math.PI*(.12+.76*i/5),s=24+(i%3)*9,x=ax+Math.cos(a)*s*dt,y=ay+Math.sin(a)*s*dt+60*dt*dt;c.globalAlpha=1-dt/.4;px(c,R(x),R(y),1,1,i%2?"#ffd36b":"#fff");}c.globalAlpha=1}
function drawNpc(c,n,t,ox,oy){const v=n.__v||(n.__v={}),j=n.__j||{},k=n.__sh?null:n.__job,f=n.face>=0?1:-1;
 const dy=v.bend?1:v.dy||0;body(c,n,t,ox,oy,dy,v.alpha);if(!k)return;const x=R(n.x-ox),y=R(n.y-oy);
 if(k==="smith"&&SM){const fx=R(SM.fox-ox),fy=R(SM.foy-oy),axx=R(SM.anx-ox),ayy=R(SM.any-oy);
  if(j.ph==="heat"){const g=.5+.4*Math.sin(t*14);c.globalAlpha=g;px(c,fx-5,fy-9,10,5,"#ff8a30");c.globalAlpha=1;blade(c,x+f*3,y-7,f,10,"#ff7a2a")}
  else if(j.ph==="toAnvil")blade(c,x+f*3,y-7,f,10,"#ff6a20");
  else if(j.ph==="hammer"){const pr=Math.min(1,j.t/(.55*9)),bc=pr<.5?"#ff7a2a":pr<.8?"#c9885a":"#b8b8c8";px(c,axx-5,ayy-1,10,2,bc);px(c,axx+4,ayy-2,2,3,"#d9b44a");const ph=j.t%.55;
   if(ph<.33){line(c,x+f*4,y-8,x+f*4,y-17+R(ph*8),"#8a5a2b");px(c,x+f*4-1,y-19+R(ph*8),3,2,"#9aa")}else{line(c,x+f*4,y-8,x+f*11,y-5,"#8a5a2b");px(c,x+f*11,y-6,3,2,"#9aa")}sparks(c,axx,ayy-1,LT-(j.last||-9))}
  else if(j.ph==="show"){blade(c,x+f*2,y-14,0,0,"#fff");line(c,x+f*3,y-9,x+f*3,y-24,"#dfe6ee");px(c,x+f*3-2,y-12,5,1,"#d9b44a");if(Math.sin(t*12)>.3)px(c,x+f*3+2,y-22,1,1,"#fff")}}
 else if(k==="well"&&WL){const wx=R(WL.x-ox),wy=R(WL.y-oy);
  if(j.ph==="draw"){const u=j.t<1.2?j.t/1.2:j.t<4.4?1-(j.t-1.2)/3.2:0,by=wy-8-R((1-u)*14);line(c,x+f*3,y-9,wx,wy-27,"#caa56a");line(c,wx,wy-27,wx,by,"#caa56a");px(c,wx-2,by,5,4,"#6b4a2a");px(c,wx-2,by,5,1,"#6fb7ff")}
  if(v.bucket){const bx=x+f*6,by=y-(v.bucket===2?10:5)+(v.walk?R(Math.sin(t*10)):0);px(c,bx-2,by,5,4,"#6b4a2a");px(c,bx-2,by,5,1,"#6fb7ff");if(v.bucket===2)for(let i=0;i<4;i++){const d=(j.t*30+i*5)%12;px(c,bx+f*3,by+2+R(d),1,1,"#9fd6ff")}}}
 else if(k==="fish"&&FISH[n.id]){const H=FISH[n.id],hx=x+f*5,hy=y-8,wx=R(H.wx-ox),wy=R(H.wy-oy);let tx=x+f*17,ty=y-19,fl=true,fx2=wx,fy2=wy,bite=false;
  if(j.ph==="cast"){const p=j.t/.8;tx=x+f*(-6+23*p);ty=y-24+6*p;fl=p>.6;fx2=R(x+f*(10+(H.wx-H.x)*0+6)*0+hx+(wx-hx)*Math.min(1,p*1.2));fy2=wy-R(Math.sin(p*Math.PI)*8)}
  else if(j.ph==="wait")ty=y-19+R(Math.sin(t*1.5));
  else if(j.ph==="bite"){bite=true;ty=y-16+(j.t<.6?R(Math.sin(j.t*40)*1.4):0);fy2=wy+(j.t<.6?1:0)}
  else if(j.ph==="reel"){tx=x+f*11;ty=y-24;fx2=R(wx+(hx-wx)*j.t);fy2=R(wy+(y-6-wy)*j.t)}
  else if(j.ph==="catch"||j.ph==="rest"||j.ph==="start"){fl=false;tx=x+f*9;ty=y-16}
  line(c,hx,hy,tx,ty,"#8a5a2b");if(fl&&j.ph!=="catch")line(c,tx,ty,fx2,fy2,"rgba(230,230,240,.7)");
  if(fl&&(j.ph==="wait"||j.ph==="bite"||j.ph==="cast")){px(c,fx2-1,fy2-1+(bite&&j.t>.2?1:0),2,2,"#e04a3a");px(c,fx2-1,fy2-2,2,1,"#fff");if(bite){c.globalAlpha=.6;c.strokeStyle="#cfeaff";c.beginPath();c.ellipse(fx2+.5,fy2+1,3+j.t*7,1.5+j.t*3,0,0,TAU);c.stroke();c.globalAlpha=1;c.font="bold 8px monospace";c.textAlign="center";c.fillStyle="#000";c.fillText("!",x+1,y-24);c.fillStyle="#ffd36b";c.fillText("!",x,y-25)}}
  if(j.ph==="catch"){const col=["#e8a23a","#6fb7ff","#c9c9d4"][j.col||0],fy3=y-26-R(Math.sin(j.t*3)*1.5);px(c,x-3,fy3,6,3,col);px(c,x+(f>0?3:-5),fy3,2,3,col);px(c,x+f*1-1,fy3+1,1,1,"#000");if(Math.sin(j.t*14)>.4)px(c,x+5,fy3-2,1,1,"#fff")}
  px(c,x-f*9-2,y-4,5,4,"#6b4a2a");for(let i=0;i<Math.min(3,j.n||0);i++)px(c,x-f*9-2+i*2,y-6,2,2,["#e8a23a","#6fb7ff","#c9c9d4"][i])}
 else if(k==="keeper"&&PEN){if(v.toss){line(c,x+f*3,y-8,x+f*9,y-12,"#caa56a");px(c,x+f*10,y-13,1,1,"#ffd36b")}if(n.basket>0){px(c,x-f*7,y-5,5,4,"#a9743c");for(let i=0;i<Math.min(3,n.basket);i++)px(c,x-f*7+i*2,y-6,2,2,"#fff")}}}
function ckDraw(c,k,t,ox,oy){const x=R(k.x-ox),y=R(k.y-oy),f=k.face>=0?1:-1,pal=[["#f4f1e6","#d8d2bf"],["#b97a3c","#8e5a28"],["#e8e0d0","#c0392b"]][k.pal],pk=k.st==="peck"||k.st==="feed"&&hyp(k.x-(k.g?k.g.x:0),k.y-(k.g?k.g.y:0))<3,sit=k.st==="sit",w=k.st==="walk"||k.st==="flee"||k.st==="feed"||k.st==="tonest"||k.st==="goin",bob=w?R(Math.sin(t*16+k.ph)):0;
 c.fillStyle="rgba(0,0,0,.25)";c.beginPath();c.ellipse(x,y,4,1.5,0,0,TAU);c.fill();
 const X=(dx,w2)=>f>0?x+dx:x-dx-w2+1,bY=y-5+(sit?1:0)+bob;
 px(c,X(-4,2),bY-1,2,3,pal[1]);px(c,X(-3,6),bY,6,4,pal[0]);px(c,X(-1,3),bY+3,3,1,pal[1]);
 const hY=pk?bY+2:bY-3;px(c,X(2,3),hY,3,3,pal[0]);px(c,X(3,1),hY-1,1,1,"#d4453b");px(c,X(5,1),hY+1,1,1,"#e8a23a");px(c,X(4,1),hY+1,1,1,"#000");
 if(!sit&&!w){px(c,X(-1,1),y-1,1,1,"#e8a23a");px(c,X(1,1),y-1,1,1,"#e8a23a")}else if(!sit){const s=(F(t*10+k.ph)%2);px(c,X(-1+s,1),y-1,1,1,"#e8a23a");px(c,X(1-s,1),y-1,1,1,"#e8a23a")}}
function penDraw(c,k,ox,oy,t){const P=PEN;if(!P)return;const X=v=>R(v-ox),Y=v=>R(v-oy),post=(x,y)=>{px(c,X(x),Y(y)-7,2,8,"#6b4423");px(c,X(x),Y(y)-7,2,1,"#a9743c")};
 if(k==="ground"){c.globalAlpha=.32;px(c,X(P.x0),Y(P.y0),P.x1-P.x0,P.y1-P.y0,"#8a6a3a");c.globalAlpha=1;for(const o of[-9,0,9]){c.fillStyle="#d9b44a";c.beginPath();c.ellipse(X(P.cx+o),Y(P.y0+17),4,2,0,0,TAU);c.fill()}
  for(const g of P.grain){px(c,X(g.x),Y(g.y),1,1,"#ffd36b");px(c,X(g.x)+2,Y(g.y)+1,1,1,"#e8a23a")}for(const e of P.eggs){c.fillStyle="#fff8ea";c.beginPath();c.ellipse(X(e.x),Y(e.y),2,2.5,0,0,TAU);c.fill()}}
 else if(k==="back"){px(c,X(P.x0),Y(P.y0)-5,P.x1-P.x0,1,"#8a5a2b");px(c,X(P.x0),Y(P.y0)-2,P.x1-P.x0,1,"#8a5a2b");for(let x=P.x0;x<=P.x1;x+=10)post(x,P.y0);
  for(let y=P.y0;y<=P.y1;y+=10){post(P.x0,y);post(P.x1,y)}px(c,X(P.x0),Y(P.y0),1,P.y1-P.y0,"#8a5a2b");px(c,X(P.x1),Y(P.y0),1,P.y1-P.y0,"#8a5a2b");
  const cx=X(P.cx),by=Y(P.y0)+9;px(c,cx-13,by-18,26,18,"#a9743c");px(c,cx-13,by-18,26,2,"#c8935a");for(let i=-12;i<13;i+=4)px(c,cx+i,by-16,1,16,"#8e5d2c");
  for(let i=0;i<9;i++)px(c,cx-15+i*1,by-24+i*0,30-i*2,1,"#9c3b2e");px(c,cx-14,by-24,28,6,"#b5473a");px(c,cx-14,by-24,28,1,"#d9654f");px(c,cx-3,by-9,6,9,"#2a1a10");px(c,cx-3,by-1,6,1,"#c8935a")}
 else if(k==="front"){const y=P.y1;for(let x=P.x0;x<=P.x1;x+=10)if(Math.abs(x-P.cx)>8)post(x,y);px(c,X(P.x0),Y(y)-5,(P.cx-8)-P.x0,1,"#8a5a2b");px(c,X(P.cx+8),Y(y)-5,P.x1-P.cx-8,1,"#8a5a2b");px(c,X(P.x0),Y(y)-2,(P.cx-8)-P.x0,1,"#8a5a2b");px(c,X(P.cx+8),Y(y)-2,P.x1-P.cx-8,1,"#8a5a2b");post(P.cx-8,y);post(P.cx+8,y)}}
function smithIn(c,n,t,ox,oy){const x=R(n.x-ox),y=R(n.y-oy),f=n.face>=0?1:-1,ph=(t%1.1)/1.1,ax=x+f*13,ay=y-4;px(c,ax-5,ay,10,2,"#7a7a88");px(c,ax-4,ay-1,8,1,ph>.4&&ph<.75?"#ff9a3c":"#b8b8c8");
 if(ph<.5){line(c,x+f*4,y-8,x+f*5,y-17+R(ph*10),"#8a5a2b");px(c,x+f*5-1,y-19+R(ph*10),3,2,"#9aa")}else{line(c,x+f*4,y-8,x+f*11,y-5,"#8a5a2b");px(c,x+f*11,y-6,3,2,"#9aa")}
 if(ph>=.5&&ph<.5+.35/1.1){sparks(c,ax,ay-1,(ph-.5)*1.1);if(!n.__s){n.__s=1;sfx("clink",0,0,true)}}else n.__s=0}
const ovV=NP.visible;NP.visible=function(ox,oy,vw,vh){const L=ovV.apply(this,arguments);if(!L||!PEN||Wt.raid)return L;
 if(PEN.x1+20<ox||PEN.x0-20>ox+vw||PEN.y1+30<oy||PEN.y0-30>oy+vh)return L;
 L.push(TEN.g,TEN.b,TEN.f);for(const c of CK)if(!c.hid){c.ent.x=c.x;c.ent.y=c.y;L.push(c.ent)}L.sort((a,b)=>a.y-b.y);return L};
const TEN={g:{__ent:"ground",x:0,y:-1e5},b:{__ent:"back",x:0,y:0},f:{__ent:"front",x:0,y:0}};
const ovD=NP.draw;NP.draw=function(c,n,t,ox,oy){
 if(n.__ent){if(n.__ent==="ck")ckDraw(c,n.c,t,ox,oy);else{if(PEN){TEN.b.y=PEN.y0+11;TEN.f.y=PEN.y1+3}penDraw(c,n.__ent,ox,oy,t)}return}
 if(n.__bound&&!n.hid){drawNpc(c,n,t,ox,oy);return}
 if(n.id==="m_smith"){ovD.apply(this,arguments);try{smithIn(c,n,t,ox,oy)}catch(e){}return}
 return ovD.apply(this,arguments)};
const ovU=NP.update;NP.update=function(dt,t){ovU.apply(this,arguments);try{tick(dt)}catch(e){console.error("[TownLife]",e)}};
/* ---------- warga yang berteduh terlihat di dalam rumah ---------- */
const proxies={};
const freeIn=(r,x,y)=>{const a=F((x-4)/16),b=F((y-5)/16),c=F((x+3.99)/16),d=F((y-.001)/16);if(a<0||b<0||c>=r.W||d>=r.H)return false;for(let j=b;j<=d;j++)for(let i=a;i<=c;i++)if(r.grid[j][i])return false;return true};
function proxyOf(n,r,L,taken){let p=proxies[n.id];if(p&&p.rid===r)return p;const cand=[];for(let y=40;y<r.H*16-16;y+=12)for(let x=24;x<r.W*16-16;x+=12)if(freeIn(r,x,y))cand.push([x,y]);
 const sx=(r.spawn.tx+.5)*16,sy=r.spawn.ty*16+11;cand.sort((a,b)=>((a[0]*7+a[1]*13+n.ph*100)%97)-((b[0]*7+b[1]*13+n.ph*100)%97));
 let pos=cand.find(q=>hyp(q[0]-sx,q[1]-sy)>28&&!(Math.abs(q[0]-(r.c+.5)*16)<20&&q[1]>(r.H-3)*16)&&![...L,...taken].some(o=>hyp(o.x-q[0],o.y-q[1])<16))||[sx+30,sy-20];
 p=proxies[n.id]={x:pos[0],y:pos[1],face:rd()<.5?-1:1,nm:n.nm,ph:n.ph,mode:"stand",state:"idle",id:n.id+"@in",spr:n.spr,rid:r};return p}
const ovI=NP.inside;NP.inside=function(){const L=ovI.apply(this,arguments);const nv=NV();if(!nv||!nv.inside||!nv.state||!nv.state.b||!nv.state.room)return L;
 const d=doors().find(x=>x.id===nv.state.b.id);if(!d||!d.in.length)return L;const taken=[];for(const n of d.in){const p=proxyOf(n,nv.state.room,L,taken);taken.push(p);L.push(p)}L.sort((a,b)=>a.y-b.y);return L};
window.__townLife={state:Wt,doors:()=>doors(),pen:()=>PEN,chickens:()=>CK,fish:()=>FISH,smith:()=>SM,well:()=>WL,step:dt=>tick(dt),path:findPath,
 sheltered:()=>doors().reduce((a,d)=>a+d.in.length,0),
 validate(){const iss=[];if(!EV()||!EV().running)return{ok:false,issues:["buka kota dulu (#town)"]};if(!bound)bind();
  if(doors().length<12)iss.push("pintu berteduh < 12");if(!SM)iss.push("forge/anvil tidak ditemukan");if(!WL)iss.push("sumur tidak ditemukan");if(!PEN)iss.push("lahan kandang tidak ditemukan");
  for(const k in FISH){const H=FISH[k];if(!free(H.x,H.y))iss.push(k+": titik pancing terblokir");if(free(H.wx,H.wy))iss.push(k+": titik air bukan air")}
  for(const n of NP.all)if(eligible(n)){const d=pickDoor(n);if(!d||!findPath(n.x,n.y,d.x,d.y))iss.push(n.id+": tidak ada jalur ke tempat berteduh")}
  return{ok:!iss.length,issues:iss,doors:doors().length,pen:!!PEN,fishers:Object.keys(FISH).length}}};
})();
});

/* >>> blok #69 [town-chores-module] */
HC.add(69,"town-chores-module",function(){
/* ===== TOWN HUB — PHASE 31B: KEGIATAN HARIAN WARGA (SERING) =====
   Menambah 4 kegiatan yang sering dilakukan warga yang berkeliaran (villager/elder bermode wander/pace; penjaga, pedagang kios, dan warga
   pekerja—pandai besi, sumur, pemancing, peternak—tidak ikut):
     1) MENYAPU JALAN  : berjalan ke 2–3 titik di sekitar, menyapu dengan sapu (debu beterbangan).
     2) MENGOBROL      : dua warga berdekatan bertemu di titik tengah, saling menghadap, gelembung bicara bergantian.
     3) BERBELANJA     : ke kios pasar / General Shop / Pet House / Tavern, melihat-lihat (gelembung barang), membawa keranjang belanjaan pulang.
     4) MEMBAWA BARANG : mengambil peti/karung di satu toko, mengantarnya ke toko lain, lalu pulang (jalan lebih lambat saat memanggul).
   Frekuensi SERING: jeda antar kegiatan hanya 1,5–4,5 dtk; bobot sapu 30% · mengobrol 25% · belanja 25% · bawa barang 20%.
   Aman: berhenti & melepas warga saat hujan (modul Life yang mengatur berteduh), saat raid, dan saat dialog; tidak menyentuh job Life.
   Tanpa aset baru (digambar prosedural), tanpa localStorage. API: window.__townChores = { state, stats, config, force(id,act), release(), validate() } */
(()=>{"use strict";
const NP=window.__townNpc,TN=window.__town,LF=window.__townLife;
if(!NP||!TN||!LF||window.__townChores){console.warn("[TownChores] prasyarat tidak lengkap");return}
const EV=()=>window.__townEnv,R=Math.round,F=Math.floor,TAU=Math.PI*2,hyp=Math.hypot,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rd=Math.random;
const CFG={rest:[1.5,4.5],weights:{sweep:.25,chat:.30,shop:.25,carry:.20},chatRange:420,maxChat:4,enabled:true};
const free=(x,y)=>{const e=EV();return !!e&&e.freeAt(x,y)};
const ST={sweep:0,chat:0,shop:0,carry:0,active:0,released:0};
const BAGS=[["#d9a441","#c0392b","#6fae4a"],["#e8c37a","#e8c37a","#a9743c"],["#e05a4a","#e05a4a","#f2c14e"]];
const snap=(x,y)=>{if(free(x,y))return[x,y];for(let r=3;r<60;r+=3)for(let a=0;a<12;a++){const px=x+Math.cos(a*TAU/12)*r,py=y+Math.sin(a*TAU/12)*r;if(free(px,py))return[R(px),R(py)]}return[x,y]};
const eligible=n=>!n.bad&&!n.hid&&!n.__sh&&!n.__bound&&!n.__job&&(n.spr==="villager_m"||n.spr==="villager_f"||n.spr==="elder")&&(n.mode==="wander"||n.mode==="pace")&&n.x>-5000;
const pool=()=>NP.all.filter(eligible);
/* ---------- gerak (A* milik modul Life) ---------- */
function go(n,dt,x,y,spd){const c=n.__c;
 if(!c.dst||c.dst[0]!==x||c.dst[1]!==y){c.dst=[x,y];c.fail=0;c.path=LF.path(n.x,n.y,x,y);if(!c.path){n.x=x;n.y=y;c.dst=null;return true}}
 if(hyp(n.x-x,n.y-y)<2.5){c.dst=null;c.path=null;return true}
 const p=c.path;if(!p||!p.length){if(hyp(n.x-x,n.y-y)<10){c.dst=null;return true}c.path=[[x,y]];return false}
 const q=p[0],dx=q[0]-n.x,dy=q[1]-n.y,dd=hyp(dx,dy);if(dd<1.6){p.shift();return false}
 const s=Math.min(dd,spd*dt),ux=dx/dd,uy=dy/dd,nx=n.x+ux*s,ny=n.y+uy*s;if(Math.abs(ux)>.25)n.face=ux>0?1:-1;
 if(free(nx,ny)){n.x=nx;n.y=ny;c.stk=0}else if(free(nx,n.y)){n.x=nx;c.stk=(c.stk||0)+dt*.5}else if(free(n.x,ny)){n.y=ny;c.stk=(c.stk||0)+dt*.5}else c.stk=(c.stk||0)+dt;
 if(c.stk>1.2){c.stk=0;if(++c.fail>3){n.x=x;n.y=y;c.dst=null;c.path=null;return true}c.path=LF.path(n.x,n.y,x,y)||[[x,y]]}
 return false}
/* ---------- tujuan ---------- */
let SPOTS=null;
function spots(){if(SPOTS)return SPOTS;const e=EV(),S={stalls:[],doors:{}};
 for(const o of e.objs)if(o.n==="market_stall"){let p=null;for(let y=o.y+12;y<o.y+44&&!p;y+=2)if(free(o.x,y))p=[o.x,y];if(p)S.stalls.push({x:p[0],y:p[1],fx:o.x})}
 for(const d of LF.doors())if(["shop","pet","tavern","forge"].includes(d.type))S.doors[d.type]=d;
 return SPOTS=S}
const NAMES={shop:"General Shop",pet:"Pet House",tavern:"Tavern",forge:"Blacksmith"};
/* ---------- penjadwal ---------- */
function pick(){const w=CFG.weights;let r=rd()*(w.sweep+w.chat+w.shop+w.carry);for(const k of["sweep","chat","shop","carry"]){r-=w[k];if(r<=0)return k}return"sweep"}
function begin(n,act,partner){const c=n.__c;c.act=act;c.ph="start";c.t=0;c.dst=null;c.path=null;c.bag=0;c.crate=0;c.k=0;ST[act]++;
 if(act==="sweep"){c.pts=[];let bx=n.x,by=n.y;for(let i=0;i<2+F(rd()*2);i++){const p=snap(bx+(rd()-.5)*110,by+(rd()-.5)*50);c.pts.push(p);bx=p[0];by=p[1]}c.i=0}
 else if(act==="chat"){c.partner=partner;const m=[(n.x+partner.x)/2,(n.y+partner.y)/2];c.meet=snap(m[0],m[1]);c.side=n.x<=partner.x?-1:1;c.dur=6+rd()*5;
  const pc=partner.__c;pc.act="chatP";pc.ph="start";pc.t=0;pc.dst=null;pc.path=null;pc.partner=n;pc.meet=snap(c.meet[0]+16,c.meet[1]);c.meet=snap(c.meet[0]-8,c.meet[1]);pc.dur=c.dur;pc.side=1;pc.bag=0;pc.crate=0;c.side=-1}
 else if(act==="shop"){const S=spots(),opts=[];for(const s of S.stalls)opts.push({x:s.x,y:s.y,face:0,fx:s.fx,w:3,name:"Kios"});for(const k in S.doors)opts.push({x:S.doors[k].x,y:S.doors[k].y,face:0,fx:S.doors[k].x,w:k==="shop"?3:1,name:NAMES[k]});
  const tw=opts.reduce((a,o)=>a+o.w,0);let r=rd()*tw,t=opts[0];for(const o of opts){r-=o.w;if(r<=0){t=o;break}}c.tgt=t;c.item=F(rd()*3)}
 else if(act==="carry"){const S=spots(),ks=Object.keys(S.doors);if(ks.length<2){c.act=null;return}const a=ks[F(rd()*ks.length)];let b=a;while(b===a)b=ks[F(rd()*ks.length)];c.A=S.doors[a];c.B=S.doors[b];c.sack=rd()<.5}}
function release(n){if(!n.__c)return;n.talk=false;n.__c=null;n.state="idle";n.wait=1+rd()*2;ST.released++}
function idleTick(n,dt){const c=n.__c;c.t+=dt;n.state="idle";if(c.t<c.rest)return;
 let act=pick();
 if(act==="chat"){let best=null,bd=CFG.chatRange;for(const m of pool()){if(m===n||(m.__c&&m.__c.act&&m.__c.act!=="idle"))continue;if(m.__c&&m.__c.ph==="rest"?false:false)continue;const d=hyp(m.x-n.x,m.y-n.y);if(d<bd){bd=d;best=m}}
  if(!best||ST.activeChats>=CFG.maxChat){act=rd()<.5?"sweep":"shop"}else{if(!best.__c)adopt(best);if(best.__c.act==="idle"||!best.__c.act){begin(n,"chat",best);return}act="sweep"}}
 begin(n,act)}
function adopt(n){n.talk=true;n.__c={act:"idle",ph:"rest",t:0,rest:CFG.rest[0]+rd()*(CFG.rest[1]-CFG.rest[0])}}
function done(n){const c=n.__c;c.act="idle";c.ph="rest";c.t=0;c.rest=CFG.rest[0]+rd()*(CFG.rest[1]-CFG.rest[0]);c.bag=0;c.crate=0;c.talk=0}
function actTick(n,dt){const c=n.__c;c.t+=dt;const sp=n.spd||30,v=c;n.state="idle";c.walk=false;
 switch(c.act){
 case"sweep":{if(c.ph==="start"||c.ph==="move"){c.walk=true;const p=c.pts[c.i];if(go(n,dt,p[0],p[1],sp*.9)){c.ph="work";c.t=0;c.walk=false}}
  else if(c.ph==="work"){n.state="idle";c.sw=Math.sin(c.t*9);if(c.t>2.6+rd()*0.001){c.i++;if(c.i>=c.pts.length){c.ph="end";c.t=0}else{c.ph="move";c.t=0}}}
  else if(c.ph==="end"){done(n)}break}
 case"chat":case"chatP":{const o=c.partner;if(!o||!o.__c||(o.__c.act!=="chat"&&o.__c.act!=="chatP")){done(n);break}
  if(c.ph==="start"){c.walk=true;if(go(n,dt,c.meet[0],c.meet[1],sp*1.1)||c.t>14){c.ph="wait";c.t=0;c.walk=false;if(c.t>14){}}}
  else if(c.ph==="wait"){n.face=o.x>=n.x?1:-1;if(o.__c.ph==="talk"||o.__c.ph==="wait"&&c.t>.5||c.t>10){const both=(o.__c.ph==="wait"||o.__c.ph==="talk");if(both||c.t>10){c.ph="talk";c.t=0}}}
  else if(c.ph==="talk"){n.face=o.x>=n.x?1:-1;const turn=c.act==="chat"?0:1;c.talk=((F(c.t/1.3)+turn)%2===0)?1:0;if(c.t>c.dur){c.ph="end"}}
  else if(c.ph==="end"){c.talk=0;done(n)}break}
 case"shop":{const t=c.tgt;if(c.ph==="start"){c.walk=true;if(go(n,dt,t.x,t.y,sp)){c.ph="browse";c.t=0;c.walk=false;n.face=t.fx>=n.x?1:-1}}
  else if(c.ph==="browse"){n.face=t.fx>=n.x?1:-1;if(c.t>2.8){c.ph="buy";c.t=0;c.bag=1+c.item}}
  else if(c.ph==="buy"){if(c.t>.9){c.ph="home";c.t=0}}
  else if(c.ph==="home"){c.walk=true;if(go(n,dt,n.hx,n.hy,sp*.95)){c.ph="drop";c.t=0;c.walk=false}}
  else if(c.ph==="drop"){if(c.t>.9){c.bag=0;done(n)}}break}
 case"carry":{if(c.ph==="start"){c.walk=true;if(go(n,dt,c.A.x,c.A.y,sp)){c.ph="lift";c.t=0;c.walk=false}}
  else if(c.ph==="lift"){c.bend=1;if(c.t>.9){c.crate=1;c.bend=0;c.ph="haul";c.t=0}}
  else if(c.ph==="haul"){c.walk=true;if(go(n,dt,c.B.x,c.B.y,sp*.78)){c.ph="put";c.t=0;c.walk=false}}
  else if(c.ph==="put"){c.bend=1;if(c.t>.9){c.crate=0;c.bend=0;c.ph="back";c.t=0}}
  else if(c.ph==="back"){c.walk=true;if(go(n,dt,n.hx,n.hy,sp)){c.walk=false;done(n)}}break}
 default:done(n)}
 if(c.walk)n.state="walk";n.walkT=(n.walkT||0)+(c.walk?dt:0)}
/* ---------- tick ---------- */
let LT=0,live=false;
function suspend(){for(const n of NP.all)if(n.__c)release(n);live=false}
function tick(dt){const e=EV();if(!e||!e.running||!CFG.enabled)return;dt=Math.min(dt,.05);LT+=dt;
 const r=window.__townRaid&&window.__townRaid.state,raid=!!(r&&(r.mode==="active"||r.mode==="warning")),rain=LF.state&&LF.state.rain;
 if(raid||rain||(window.__townDialogue&&window.__townDialogue.active)){if(live&&(raid||rain))suspend();return}
 live=true;ST.activeChats=0;ST.active=0;
 for(const n of NP.all){if(n.__c&&(!eligible(n)&&!(n.__c&&n.hid===false&&n.bad===false&&!n.__sh&&!n.__bound&&!n.__job&&n.x>-5000))){release(n);continue}
  if(n.__c&&(n.__c.act==="chat"||n.__c.act==="chatP"))ST.activeChats++}
 ST.activeChats=Math.floor(ST.activeChats/2);
 for(const n of pool()){if(!n.__c)adopt(n);if(!n.talk)n.talk=true;const c=n.__c;
  if(!c.act||c.act==="idle")idleTick(n,dt);else{actTick(n,dt);ST.active++}}}
/* ---------- gambar ---------- */
const px=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
function bubble(c,x,y,kind,t){const w=11,h=8;c.globalAlpha=.95;px(c,x-w/2,y-h,w,h,"#fff");px(c,x-w/2+1,y-h-1,w-2,1,"#fff");px(c,x-w/2+1,y,w-2,1,"#fff");px(c,x-1,y+1,2,2,"#fff");px(c,x-w/2,y-h,w,1,"#cfc3a8");
 if(kind==="dots"){for(let i=0;i<3;i++)px(c,x-3+i*3,y-4-(((t*6)|0)%3===i?1:0),1,2,"#555")}
 else if(kind==="bread"){px(c,x-3,y-6,6,3,"#d9a441");px(c,x-2,y-7,4,1,"#e8c37a")}
 else if(kind==="apple"){px(c,x-2,y-6,4,3,"#d4453b");px(c,x,y-7,1,1,"#5a8a3a")}
 else if(kind==="coin"){px(c,x-2,y-6,4,4,"#f2c14e");px(c,x-1,y-5,2,2,"#c78a12")}
 c.globalAlpha=1}
function extras(c,n,t,ox,oy){const k=n.__c;if(!k||!k.act||k.act==="idle"||n.hid)return;const x=R(n.x-ox),y=R(n.y-oy),f=n.face>=0?1:-1;
 if(k.act==="sweep"){const sw=k.ph==="work"?Math.sin(k.t*9)*5:0,bx=x+f*(7+sw),by=y-2;
  c.strokeStyle="#8a5a2b";c.lineWidth=1;c.beginPath();c.moveTo(x+f*3+.5,y-10+.5);c.lineTo(bx+.5,by+.5);c.stroke();px(c,bx-2+(f<0?-1:0),by,5,2,"#d9b44a");px(c,bx-2+(f<0?-1:0),by+1,5,1,"#a9743c");
  if(k.ph==="work"){for(let i=0;i<5;i++){const d=((k.t*3+i*.37)%1),dx=bx+f*(2+d*8)-1,dy=by-d*5;c.globalAlpha=.7*(1-d);px(c,R(dx),R(dy),1,1,"#cdbd9a");c.globalAlpha=1}}}
 else if(k.act==="chat"||k.act==="chatP"){if(k.ph==="talk"&&k.talk)bubble(c,x+f*4,y-18,"dots",t);else if(k.ph==="talk"){c.globalAlpha=.6;px(c,x+f*2,y-14,1,1,"#aaa");c.globalAlpha=1}}
 else if(k.act==="shop"){if(k.ph==="browse"){bubble(c,x,y-19,["bread","apple","coin"][k.item||0],t)}
  if(k.bag){const cols=BAGS[(k.bag-1)%3],bx=x+f*6,by=y-6+(k.walk?Math.round(Math.sin(t*10)*.6):0);px(c,bx-3,by,6,4,"#a9743c");px(c,bx-3,by,6,1,"#c8935a");px(c,bx-2,by-1,1,1,cols[0]);px(c,bx,by-2,1,2,cols[1]);px(c,bx+1,by-1,1,1,cols[2]);c.strokeStyle="#8a5a2b";c.beginPath();c.moveTo(bx-2+.5,by+.5);c.lineTo(bx+.5,by-3+.5);c.lineTo(bx+2+.5,by+.5);c.stroke()}}
 else if(k.act==="carry"){if(k.crate){const bx=x+f*5,by=y-12+(k.walk?Math.round(Math.sin(t*8)*.6):0);
   if(k.sack){px(c,bx-4,by-1,8,8,"#c9b38a");px(c,bx-4,by-1,8,1,"#e0cfa5");px(c,bx-2,by-3,4,2,"#a9936a");px(c,bx-1,by+2,2,1,"#8a7650")}
   else{px(c,bx-5,by,10,8,"#a9743c");px(c,bx-5,by,10,1,"#d9a066");px(c,bx-5,by+7,10,1,"#6b4423");px(c,bx-1,by,2,8,"#8e5d2c");px(c,bx-5,by+3,10,1,"#8e5d2c")}}
  else if(k.ph==="lift"||k.ph==="put"){const by=y-4;if(k.sack)px(c,x+f*8-3,by,6,5,"#c9b38a");else px(c,x+f*8-4,by,8,6,"#a9743c")}}}
const ovD=NP.draw;NP.draw=function(c,n,t,ox,oy){const r=ovD.apply(this,arguments);try{if(!n.__ent&&!n.__raid)extras(c,n,t,ox,oy)}catch(e){}return r};
const ovU=NP.update;NP.update=function(dt,t){ovU.apply(this,arguments);try{tick(dt)}catch(e){console.error("[TownChores]",e)}};
const oi=NP.reset;if(typeof oi==="function")NP.reset=function(){const r=oi.apply(this,arguments);live=false;SPOTS=null;return r};
window.__townChores={state:ST,get stats(){return{...ST}},config:CFG,release:suspend,
 force(id,act){const n=NP.all.find(o=>o.id===id);if(!n||!eligible(n))return false;if(!n.__c)adopt(n);if(n.__c.act&&n.__c.act!=="idle")return false;begin(n,act==="chat"?"sweep":act);return true},
 validate(){const iss=[],p=pool();if(!EV()||!EV().running)return{ok:false,issues:["buka kota dulu (#town)"]};const S=spots();
  if(!S.stalls.length)iss.push("kios pasar tidak ditemukan");if(Object.keys(S.doors).length<3)iss.push("pintu toko < 3");if(p.length<6)iss.push("warga berkeliaran < 6 (hujan/berteduh?)");
  return{ok:!iss.length,issues:iss,eligible:p.length,stalls:S.stalls.length,doors:Object.keys(S.doors)}}};
})();
});

/* >>> blok #70 [town-chores2-module] */
HC.add(70,"town-chores2-module",function(){
/* ===== TOWN HUB — PHASE 31C: KEGIATAN WARGA TAMBAHAN =====
   Menambah 3 kegiatan untuk warga yang berkeliaran (villager/elder bermode wander/pace; penjaga, pedagang, dan warga pekerja tidak ikut):
     1) DUDUK DI BANGKU      : berjalan ke bangku kota yang kosong, duduk (maks 2 orang per bangku), melihat sekeliling / mengobrol bila ada teman di sebelahnya, lalu berdiri dan pergi.
     2) MEMASAK DI DEPAN RUMAH: berjalan ke depan rumah (pintu terdekat dari rumahnya), menyalakan api unggun + panci tripod, mengaduk (uap & asap), mencicipi, makan semangkuk, lalu memadamkan api & membereskan.
     3) MEMBERI MAKAN HEWAN   : di depan Pet House; 2 pet keluar dari pintu (memakai sprite pet yang SUDAH ADA di game: window.__pets.sprites — fox, wolf, turtle, slime, scarab, frost),
                                warga menuang makanan ke mangkuk, pet makan, warga mengelus pet (hati), lalu pet kembali masuk dan mangkuk dibereskan.
   Aman: seluruh kegiatan berhenti & melepas warga saat hujan (modul Life mengatur berteduh), saat raid, dan membeku saat dialog. Tidak menyentuh job Life maupun jadwal Chores (warga yang dipakai ditandai __bound
   sehingga modul Chores melepasnya). Tanpa aset baru (props digambar prosedural), tanpa localStorage.
   API: window.__townChores2 = { state, config, force(id,act), release(), validate() }  act: "sit" | "cook" | "feed" */
(()=>{"use strict";
const NP=window.__townNpc,TN=window.__town,LF=window.__townLife,CH=window.__townChores,AS=window.__townAssets;
if(!NP||!TN||!LF||!CH||!AS||window.__townChores2){console.warn("[TownChores2] prasyarat tidak lengkap");return}
const EV=()=>window.__townEnv,PT=()=>window.__pets,R=Math.round,F=Math.floor,TAU=Math.PI*2,hyp=Math.hypot,rd=Math.random;
const CFG={gap:[4,9],max:{sit:4,cook:2,feed:1},weights:{sit:.4,cook:.3,feed:.3},sitLift:3,sitTime:[14,32],cookTime:[13,19],feedTime:[7,10],enabled:true,
 petIds:["fox","wolf","turtle","slime","scarab","frost"]};
const free=(x,y)=>{const e=EV();return !!e&&e.freeAt(x,y)};
const ST={sit:0,cook:0,feed:0,active:0,released:0};
const FLIPS=new Set(["fox","scarab","frost","wolf","turtle"]);
/* ---------- gerak (A* milik modul Life) ---------- */
function go(n,dt,x,y,spd){const c=n.__k;
 if(!c.dst||c.dst[0]!==x||c.dst[1]!==y){c.dst=[x,y];c.fail=0;c.path=LF.path(n.x,n.y,x,y);if(!c.path){n.x=x;n.y=y;c.dst=null;return true}}
 if(hyp(n.x-x,n.y-y)<2.5){c.dst=null;c.path=null;return true}
 const p=c.path;if(!p||!p.length){if(hyp(n.x-x,n.y-y)<10){c.dst=null;return true}c.path=[[x,y]];return false}
 const q=p[0],dx=q[0]-n.x,dy=q[1]-n.y,dd=hyp(dx,dy);if(dd<1.6){p.shift();return false}
 const s=Math.min(dd,spd*dt),ux=dx/dd,uy=dy/dd,nx=n.x+ux*s,ny=n.y+uy*s;if(Math.abs(ux)>.25)n.face=ux>0?1:-1;
 if(free(nx,ny)){n.x=nx;n.y=ny;c.stk=0}else if(free(nx,n.y)){n.x=nx;c.stk=(c.stk||0)+dt*.5}else if(free(n.x,ny)){n.y=ny;c.stk=(c.stk||0)+dt*.5}else c.stk=(c.stk||0)+dt;
 if(c.stk>1.2){c.stk=0;if(++c.fail>3){n.x=x;n.y=y;c.dst=null;c.path=null;return true}c.path=LF.path(n.x,n.y,x,y)||[[x,y]]}
 return false}
/* ---------- sumber daya: bangku, depan rumah, depan Pet House ---------- */
let BEN=null,COOK={},PETSPOT=undefined;
function benches(){if(BEN)return BEN;BEN=[];const e=EV();if(!e)return BEN;
 for(const o of e.objs)if(o.n==="bench"){let ap=null;for(let y=o.y+3;y<o.y+36&&!ap;y+=2)if(free(o.x,y))ap=[o.x,y];if(ap)BEN.push({o,ap,seat:[null,null]})}
 return BEN}
function cookSpot(d){if(COOK[d.id]!==undefined)return COOK[d.id];let best=null;
 for(const dx of[28,-28,38,-38,20,-20,48,-48])for(const dy of[12,20,28]){const fx=d.x+dx,fy=d.y+dy,sx=fx+(dx>0?-12:12),sy=fy+2;
  if(free(fx,fy)&&free(fx,fy+5)&&free(sx,sy)&&free(sx,sy+3)&&hyp(sx-d.x,sy-d.y)>14){const sc=Math.abs(dx)+dy*.3;if(!best||sc<best.sc)best={sc,fx,fy,sx,sy,face:fx>sx?1:-1,d,busy:false,k:null}}}
 return COOK[d.id]=best}
function petSpot(){if(PETSPOT!==undefined)return PETSPOT;const d=LF.doors().find(o=>o.type==="pet");if(!d)return PETSPOT=null;let best=null;
 for(const dx of[34,-34,46,-46,26,-26])for(const dy of[14,24,34]){const bx=d.x+dx,by=d.y+dy,side=dx>0?1:-1,sx=bx+side*20,sy=by+3,s1=bx-9,s2=bx+9;
  if(free(bx,by)&&free(sx,sy)&&free(s1,by+3)&&free(s2,by+3)){const sc=Math.abs(dx)+dy*.3;if(!best||sc<best.sc)best={sc,bx,by,sx,sy,s1,s2,d,busy:false,k:null,face:bx>sx?1:-1}}}
 return PETSPOT=best}
const petOk=()=>{const P=PT();return !!(P&&P.sprites)&&CFG.petIds.filter(i=>P.sprites[i]).length>=2};
/* ---------- warga ---------- */
const idleC=n=>!n.__c||!n.__c.act||n.__c.act==="idle";
const eligible=n=>!n.bad&&!n.hid&&!n.__sh&&!n.__bound&&!n.__job&&!n.__k&&(n.spr==="villager_m"||n.spr==="villager_f"||n.spr==="elder")&&(n.mode==="wander"||n.mode==="pace"||(n.__c&&n.__c.act==="idle"))&&n.x>-5000&&idleC(n);
const pool=()=>NP.all.filter(eligible);
const nearest=(list,x,y,f)=>{let b=null,bd=1e9;for(const o of list){const d=hyp(f(o)[0]-x,f(o)[1]-y);if(d<bd){bd=d;b=o}}return b};
function claim(n,act){n.__c=null;n.__bound=1;n.talk=true;n.__v={walk:false};n.__dst=null;n.__k={act,ph:"go",t:0,ents:[],dst:null,path:null};ST[act]++;return n.__k}
function release(n){const k=n.__k;if(!k)return;
 if(k.pose==="sit"&&k.ap){n.x=k.ap[0];n.y=k.ap[1]}
 if(k.b&&k.si!=null&&k.b.seat[k.si]===n)k.b.seat[k.si]=null;
 if(k.spot){k.spot.busy=false;k.spot.k=null}
 n.__k=null;n.talk=false;n.state="idle";n.wait=1+rd()*2;n.__v=null;if(!n.__sh&&!n.__job)n.__bound=0;ST.released++}
function begin(n,act){
 if(act==="sit"){const L=benches().filter(b=>!b.seat[0]||!b.seat[1]);const b=nearest(L,n.x,n.y,o=>[o.o.x,o.o.y]);if(!b||hyp(b.o.x-n.x,b.o.y-n.y)>900)return false;
  const k=claim(n,"sit");k.b=b;k.si=b.seat[0]?1:(b.seat[1]?0:(rd()<.5?0:1));b.seat[k.si]=n;k.ap=b.ap;k.dur=CFG.sitTime[0]+rd()*(CFG.sitTime[1]-CFG.sitTime[0]);return true}
 if(act==="cook"){const hs=LF.doors().filter(d=>d.type==="house"),S=hs.map(cookSpot).filter(s=>s&&!s.busy);if(!S.length)return false;
  const s=nearest(S,n.hx!=null?n.hx:n.x,n.hy!=null?n.hy:n.y,o=>[o.d.x,o.d.y]);const k=claim(n,"cook");s.busy=true;s.k=k;k.spot=s;k.dish=F(rd()*3);k.fire=0;k.dur=CFG.cookTime[0]+rd()*(CFG.cookTime[1]-CFG.cookTime[0]);
  k.ents.push({__ent:"k2cook",x:s.fx,y:s.fy,k,s});return true}
 if(act==="feed"){const s=petSpot();if(!s||s.busy||!petOk())return false;const P=PT().sprites,ids=CFG.petIds.filter(i=>P[i]).sort(()=>rd()-.5).slice(0,2);
  const k=claim(n,"feed");s.busy=true;s.k=k;k.spot=s;k.fill=0;k.bowl=0;k.dur=CFG.feedTime[0]+rd()*(CFG.feedTime[1]-CFG.feedTime[0]);
  k.pets=ids.map((id,i)=>({__ent:"k2pet",id,x:s.d.x+(i?6:-6),y:s.d.y-1,face:s.face,alpha:0,st:"wait",ph:rd()*9,slot:i?s.s2:s.s1,heart:0,t:0,dead:false}));
  for(const p of k.pets){p.y2=p.y;k.ents.push(p)}k.ents.push({__ent:"k2bowl",x:s.bx,y:s.by-1,k,s});return true}
 return false}
/* ---------- mesin fase ---------- */
function actTick(n,dt){const k=n.__k,v=n.__v||(n.__v={}),sp=n.spd||30;k.t+=dt;v.walk=false;v.dy=0;n.state="idle";
 if(k.act==="sit"){const b=k.b;
  if(k.ph==="go"){v.walk=true;if(go(n,dt,k.ap[0],k.ap[1],sp*.95)){k.ph="down";k.t=0;v.walk=false}}
  else if(k.ph==="down"){v.dy=1;if(k.t>.35){n.x=b.o.x+(k.si?6:-6);n.y=b.o.y+1;k.pose="sit";k.ph="sit";k.t=0;k.look=2+rd()*3}}
  else if(k.ph==="sit"){const o=b.seat[1-k.si];k.mate=o&&o.__k&&o.__k.pose==="sit"?o:null;
   if(k.mate){n.face=k.mate.x>=n.x?1:-1;k.talk=((F(k.t/1.4)+k.si)%2===0)}
   else{k.talk=false;if(k.t>k.look){k.t=0;k.look=2.5+rd()*4;n.face=-n.face||1}}
   if(k.ph==="sit"&&(k.dur-=dt)<=0){k.ph="up";k.t=0;k.talk=false}}
  else if(k.ph==="up"){if(k.t>.35){n.x=k.ap[0];n.y=k.ap[1];k.pose=null;k.ph="end"}}
  else release(n)}
 else if(k.act==="cook"){const s=k.spot;
  if(k.ph==="go"){v.walk=true;if(go(n,dt,s.sx,s.sy,sp*.95)){k.ph="setup";k.t=0;v.walk=false}}
  else if(k.ph==="setup"){n.face=s.face;v.dy=1;k.fire=Math.min(1,k.t/1.2);if(k.t>1.2){k.ph="stir";k.t=0}}
  else if(k.ph==="stir"){n.face=s.face;k.fire=1;if(k.t>k.dur){k.ph="taste";k.t=0}}
  else if(k.ph==="taste"){n.face=s.face;if(k.t>2){k.ph="eat";k.t=0}}
  else if(k.ph==="eat"){n.face=s.face;if(k.t>3.6){k.ph="clean";k.t=0}}
  else if(k.ph==="clean"){n.face=s.face;v.dy=1;k.fire=Math.max(0,1-k.t/1.4);if(k.t>1.4){k.ph="end"}}
  else release(n)}
 else if(k.act==="feed"){const s=k.spot,P=k.pets;
  if(k.ph==="go"){v.walk=true;if(go(n,dt,s.sx,s.sy,sp*.95)){k.ph="call";k.t=0;v.walk=false;k.bowl=0}}
  else if(k.ph==="call"){n.face=s.face>0?-1:1;k.bowl=Math.min(1,k.t/.8);if(k.t>1.0){k.ph="pour";k.t=0;for(const p of P)p.st="out"}}
  else if(k.ph==="pour"){n.face=s.face>0?-1:1;k.bowl=1;k.fill=Math.min(1,k.t/1.2);if(k.t>1.5){k.ph="eat";k.t=0}}
  else if(k.ph==="eat"){n.face=s.face>0?-1:1;if(k.t>k.dur){k.ph="pet";k.t=0;if(P[0])P[0].heart=1}}
  else if(k.ph==="pet"){n.face=s.face>0?-1:1;k.fill=Math.max(0,k.fill-dt*.5);if(k.t>2.4){k.ph="bye";k.t=0;for(const p of P){p.heart=0;p.st="back"}}}
  else if(k.ph==="bye"){n.face=s.face>0?-1:1;if(P.every(p=>p.dead)){k.ph="clean";k.t=0}}
  else if(k.ph==="clean"){k.bowl=Math.max(0,1-k.t/.8);if(k.t>.8)k.ph="end"}
  else release(n);
  for(const p of P)petTick(p,k,dt)}
 if(v.walk)n.state="walk";n.walkT=(n.walkT||0)+(v.walk?dt:0)}
function petTick(p,k,dt){const s=k.spot;if(p.dead)return;p.t+=dt;
 const mv=(tx,ty,sp)=>{const dx=tx-p.x,dy=ty-p.y,d=hyp(dx,dy);if(d<1.5)return true;const m=Math.min(d,sp*dt);p.x+=dx/d*m;p.y+=dy/d*m;if(Math.abs(dx)>.3)p.face=dx>0?1:-1;return false};
 if(p.st==="wait"){p.alpha=0}
 else if(p.st==="out"){p.alpha=Math.min(1,p.alpha+dt*3);if(mv(p.slot,s.by+3,22)){p.st="eat";p.t=0;p.face=p.slot<s.bx?1:-1}}
 else if(p.st==="eat"){p.alpha=1}
 else if(p.st==="back"){if(mv(s.d.x,s.d.y-1,24)){p.alpha=Math.max(0,p.alpha-dt*3);if(p.alpha<=0)p.dead=true}}}
/* ---------- penjadwal ---------- */
function schedule(){const cnt={sit:0,cook:0,feed:0};for(const n of NP.all)if(n.__k)cnt[n.__k.act]++;
 const opts=["sit","cook","feed"].filter(a=>cnt[a]<CFG.max[a]);if(!opts.length)return;
 const w=opts.reduce((a,x)=>a+CFG.weights[x],0);let r=rd()*w,act=opts[0];for(const a of opts){r-=CFG.weights[a];if(r<=0){act=a;break}}
 const P=pool();if(!P.length)return;const order=[act].concat(opts.filter(a=>a!==act));
 for(const a of order){const n=P[F(rd()*P.length)];if(begin(n,a))return}}
let LT=0,nextAt=2,live=false;
function suspend(){for(const n of NP.all)if(n.__k)release(n);live=false}
function tick(dt){const e=EV();if(!e||!e.running||!CFG.enabled)return;dt=Math.min(dt,.05);LT+=dt;
 const r=window.__townRaid&&window.__townRaid.state,raid=!!(r&&(r.mode==="active"||r.mode==="warning")),rain=LF.state&&LF.state.rain;
 if(raid||rain){if(live)suspend();return}
 if(window.__townDialogue&&window.__townDialogue.active)return;
 live=true;ST.active=0;
 for(const n of NP.all){const k=n.__k;if(!k)continue;if(n.hid||n.__sh||n.__job||n.bad||n.x<-5000){release(n);continue}n.talk=true;actTick(n,dt);ST.active++}
 if(LT>=nextAt){nextAt=LT+CFG.gap[0]+rd()*(CFG.gap[1]-CFG.gap[0]);schedule()}}
/* ---------- gambar ---------- */
const px=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const line=(c,x0,y0,x1,y1,col)=>{c.strokeStyle=col;c.lineWidth=1;c.beginPath();c.moveTo(x0+.5,y0+.5);c.lineTo(x1+.5,y1+.5);c.stroke()};
function bubble(c,x,y,kind,t){const w=11,h=8;c.globalAlpha=.95;px(c,x-w/2,y-h,w,h,"#fff");px(c,x-w/2+1,y-h-1,w-2,1,"#fff");px(c,x-w/2+1,y,w-2,1,"#fff");px(c,x-1,y+1,2,2,"#fff");px(c,x-w/2,y-h,w,1,"#cfc3a8");
 if(kind==="dots"){for(let i=0;i<3;i++)px(c,x-3+i*3,y-4-(((t*6)|0)%3===i?1:0),1,2,"#555")}
 else if(kind==="heart"){heart(c,x,y-4,"#e0485a")}
 else if(kind==="food"){px(c,x-3,y-6,6,3,"#d9a441");px(c,x-2,y-7,4,1,"#e8c37a");px(c,x-2,y-4,4,1,"#a9743c")}
 else if(kind==="note"){px(c,x-1,y-7,1,5,"#555");px(c,x-3,y-3,3,2,"#555");px(c,x,y-7,3,1,"#555")}
 else if(kind==="bone"){px(c,x-3,y-5,6,2,"#f0e6d2");px(c,x-4,y-6,2,2,"#f0e6d2");px(c,x-4,y-4,2,2,"#f0e6d2");px(c,x+2,y-6,2,2,"#f0e6d2");px(c,x+2,y-4,2,2,"#f0e6d2")}
 c.globalAlpha=1}
function heart(c,x,y,col){px(c,x-3,y-2,2,2,col);px(c,x+1,y-2,2,2,col);px(c,x-3,y-1,6,2,col);px(c,x-2,y+1,4,1,col);px(c,x-1,y+2,2,1,col)}
function sitDraw(c,n,t,ox,oy){const k=n.__k,v=n.__v||{},img=AS.get(v.walk?n.nm.walk:n.nm.idle,t+n.ph);if(!img)return;const sx=R(n.x-ox),sy=R(n.y-oy);
 c.save();if(n.face<0){c.translate(sx,0);c.scale(-1,1);c.translate(-sx,0)}c.drawImage(img,sx-8,sy-15-3-(CFG.sitLift||0)+(k.ph==="down"||k.ph==="up"?1:0));c.restore();   /* sitLift: naik 3px agar pas di atas bangku */
 const bi=AS.get("bench",0);if(bi){const bx=R(k.b.o.x-ox),by=R(k.b.o.y-oy);c.drawImage(bi,0,7,bi.width,bi.height-7,bx-F(bi.width/2),by-bi.height+7,bi.width,bi.height-7)}}
function cookDraw(c,e,t,ox,oy){const k=e.k,s=e.s,a=k.fire;if(a<=0)return;const x=R(s.fx-ox),y=R(s.fy-oy);c.save();c.globalAlpha=a;
 c.fillStyle="rgba(0,0,0,.22)";c.beginPath();c.ellipse(x,y+1,9,3,0,0,TAU);c.fill();
 c.globalAlpha=a*(.14+.04*Math.sin(t*9));c.fillStyle="#ff9a3c";c.beginPath();c.ellipse(x,y-2,17,9,0,0,TAU);c.fill();c.globalAlpha=a;
 for(const[dx,dy,w,h]of[[-6,0,12,2],[-5,1,10,2]])px(c,x+dx,y+dy-2,w,h,"#6b4423");px(c,x-6,y-2,12,1,"#8a5a2b");
 const fl=Math.sin(t*12)*1.2,fl2=Math.sin(t*17+1)*1;
 px(c,x-4,y-6,8,4,"#e8531e");px(c,x-3,y-8-R(fl),6,3,"#ff8a30");px(c,x-1,y-10-R(fl2),3,3,"#ffd36b");px(c,x-6,y-5,2,3,"#ff6a20");px(c,x+4,y-5,2,3,"#ff6a20");
 line(c,x-7,y,x-1,y-17,"#5a3a1f");line(c,x+7,y,x+1,y-17,"#5a3a1f");line(c,x,y+2,x,y-17,"#4a2f18");
 px(c,x-6,y-15,12,9,"#34343d");px(c,x-6,y-15,12,2,"#5a5a66");px(c,x-7,y-15,1,3,"#5a5a66");px(c,x+6,y-15,1,3,"#5a5a66");
 const sc=["#c9602a","#6fae4a","#d9a441"][k.dish||0];px(c,x-5,y-14,10,2,sc);for(let i=0;i<3;i++)px(c,x-3+i*3+R(Math.sin(t*5+i)),y-15,1,1,"#fff4c8");
 if(a>.5){for(let i=0;i<5;i++){const d=((t*.7+i*.21)%1);c.globalAlpha=a*.5*(1-d);px(c,x-3+R(Math.sin(t*2+i*2)*3)+i%3,y-18-R(d*14),2,2,i%2?"#fff":"#e8e8f0")}
  for(let i=0;i<4;i++){const d=((t*.45+i*.27)%1);c.globalAlpha=a*.35*(1-d);px(c,x+R(Math.sin(t+i*3)*4),y-24-R(d*20),2,2,"#9a9aa8")}}
 c.restore()}
function bowlDraw(c,e,t,ox,oy){const k=e.k,s=e.s,a=k.bowl;if(a<=0)return;const x=R(s.bx-ox),y=R(s.by-oy);c.save();c.globalAlpha=a;
 c.fillStyle="rgba(0,0,0,.22)";c.beginPath();c.ellipse(x,y+1,7,2.5,0,0,TAU);c.fill();
 px(c,x-5,y-3,10,4,"#a9743c");px(c,x-6,y-4,12,2,"#c8935a");px(c,x-4,y+1,8,1,"#6b4423");
 if(k.fill>0){c.globalAlpha=a;px(c,x-4,y-5,8,2,"#d9a441");px(c,x-3,y-6,6,1,"#e8c37a");px(c,x-2,y-7,3,1,"#f2d58a")}
 c.restore()}
function petDraw(c,p,t,ox,oy){const S=PT()&&PT().sprites,fr=S&&S[p.id];if(!fr||p.alpha<=0)return;const mv=p.st==="out"||p.st==="back",eat=p.st==="eat";
 const s=fr[F(t*(mv?7:eat?4:2)+p.ph)%fr.length];if(!s)return;const x=R(p.x-ox),y=R(p.y-oy),w=s.width,h=s.height,
  hop=mv?R(Math.abs(Math.sin(t*10+p.ph))*1.5):0,dip=eat&&Math.sin(t*9+p.ph)>0?1:0;
 c.save();c.globalAlpha=p.alpha;c.fillStyle="rgba(0,0,0,.25)";c.beginPath();c.ellipse(x,y,w*.4,2,0,0,TAU);c.fill();
 c.translate(x,y-hop+dip);if(FLIPS.has(p.id))c.scale(p.face>=0?1:-1,1);c.drawImage(s,-F(w/2),-h);c.restore();
 if(p.heart){for(let i=0;i<3;i++){const d=((t*.8+i*.33)%1);c.globalAlpha=1-d;heart(c,x+R(Math.sin(t*3+i*2)*4),y-h-3-R(d*12),"#ff5a7a")}c.globalAlpha=1}}
function entDraw(c,e,t,ox,oy){const k=e.__ent;if(k==="k2cook")cookDraw(c,e,t,ox,oy);else if(k==="k2bowl")bowlDraw(c,e,t,ox,oy);else if(k==="k2pet")petDraw(c,e,t,ox,oy)}
function extras(c,n,t,ox,oy){const k=n.__k,v=n.__v||{};if(!k||n.hid)return;const x=R(n.x-ox),y=R(n.y-oy),f=n.face>=0?1:-1;
 if(k.act==="sit"){if(k.ph==="sit"){if(k.mate){if(k.talk)bubble(c,x+f*4,y-21,"dots",t)}else if(((t*.5+n.ph)%6)<1.6)bubble(c,x+f*3,y-21,"note",t)}}
 else if(k.act==="cook"){const s=k.spot,px0=R(s.fx-ox),py0=R(s.fy-oy),hx=x+f*4,hy=y-8;
  if(k.ph==="stir"){const o=Math.sin(t*5)*2.5;line(c,hx,hy,px0+R(o),py0-17,"#8a5a2b");px(c,px0+R(o)-1,py0-18,2,2,"#a9743c")}
  else if(k.ph==="taste"){const up=k.t<1.2?k.t/1.2:1;line(c,hx,hy,hx+f*2,hy-R(5*up),"#8a5a2b");px(c,hx+f*2-1,hy-R(5*up)-1,3,2,"#a9743c");if(k.t>1.2)bubble(c,x+f*2,y-21,"food",t)}
  else if(k.ph==="eat"){const dip=Math.sin(t*6)>0?1:0;px(c,hx+f*1-2,hy-3-dip*3,5,3,"#c8935a");px(c,hx+f*1-2,hy-4-dip*3,5,1,["#c9602a","#6fae4a","#d9a441"][k.dish||0]);
   c.globalAlpha=.6;px(c,hx+f*1,hy-8-R((t*6)%4),1,1,"#fff");c.globalAlpha=1;if(k.t>2.4)bubble(c,x+f*2,y-21,"heart",t)}}
 else if(k.act==="feed"){const s=k.spot;
  if(k.ph==="call"){line(c,x+f*3,y-9,x+f*8,y-16-R(Math.sin(t*10)),"#8a5a2b");if(((t*4)|0)%2===0)bubble(c,x+f*2,y-21,"bone",t)}
  else if(k.ph==="pour"){const bx=R(s.bx-ox),by=R(s.by-oy),hx=x+f*6,hy=y-10;px(c,hx-3,hy-1,6,6,"#c9b38a");px(c,hx-3,hy-1,6,1,"#e0cfa5");px(c,hx-2,hy-3,4,2,"#a9936a");
   line(c,x+f*3,y-9,hx-f*1,hy+1,"#8a5a2b");for(let i=0;i<5;i++){const d=((t*2.2+i*.2)%1);c.globalAlpha=1-d*.4;px(c,R(hx+(bx-hx)*d),R(hy+3+(by-5-hy-3)*d*d),1,1,i%2?"#d9a441":"#e8c37a")}c.globalAlpha=1}
  else if(k.ph==="pet"){const p=k.pets[0];if(p&&!p.dead){const tx=R(p.x-ox),ty=R(p.y-oy)-(p.sprH||10);const sw=Math.sin(t*8)*2;line(c,x+f*3,y-9,tx-f*3+R(sw),ty+2,"#8a5a2b");px(c,tx-f*3+R(sw)-1,ty+1,3,2,"#e0b78a")}}}}
/* ---------- hook render ---------- */
const ovV=NP.visible;NP.visible=function(ox,oy,vw,vh){const L=ovV.apply(this,arguments);if(!L||!live)return L;let add=0;
 for(const n of NP.all){const k=n.__k;if(!k||!k.ents.length)continue;for(const e of k.ents){if(e.dead||e.x+40<ox||e.x-40>ox+vw||e.y+40<oy||e.y-60>oy+vh)continue;L.push(e);add++}}
 if(add)L.sort((a,b)=>a.y-b.y);return L};
const ovD=NP.draw;NP.draw=function(c,n,t,ox,oy){
 if(n.__ent&&typeof n.__ent==="string"&&n.__ent.slice(0,2)==="k2"){entDraw(c,n,t,ox,oy);return}
 const k=n.__k;
 if(k&&!n.hid){if(k.pose==="sit"){sitDraw(c,n,t,ox,oy);try{extras(c,n,t,ox,oy)}catch(e){}return}
  const r=ovD.apply(this,arguments);try{extras(c,n,t,ox,oy)}catch(e){}return r}
 return ovD.apply(this,arguments)};
const ovU=NP.update;NP.update=function(dt,t){ovU.apply(this,arguments);try{tick(dt)}catch(e){console.error("[TownChores2]",e)}};
const oi=NP.reset;if(typeof oi==="function")NP.reset=function(){const r=oi.apply(this,arguments);live=false;BEN=null;COOK={};PETSPOT=undefined;return r};
window.__townChores2={state:ST,get stats(){return{...ST}},config:CFG,release:suspend,
 force(id,act){const n=NP.all.find(o=>o.id===id);if(!n)return false;if(n.__k)release(n);if(!eligible(n)&&!(n.spr==="villager_m"||n.spr==="villager_f"||n.spr==="elder"))return false;
  if(n.__c)n.__c=null;if(n.__bound&&!n.__sh&&!n.__job)n.__bound=0;return begin(n,act)},
 validate(){const iss=[];if(!EV()||!EV().running)return{ok:false,issues:["buka kota dulu (#town)"]};
  const b=benches().length,hs=LF.doors().filter(d=>d.type==="house"),cs=hs.map(cookSpot).filter(Boolean).length,ps=petSpot();
  if(b<4)iss.push("bangku bisa dipakai < 4");if(cs<4)iss.push("titik masak depan rumah < 4");if(!ps)iss.push("titik mangkuk Pet House tidak ditemukan");if(!petOk())iss.push("sprite pet tidak tersedia");
  if(pool().length<4)iss.push("warga berkeliaran < 4 (hujan/berteduh?)");
  return{ok:!iss.length,issues:iss,benches:b,cookSpots:cs,petSpot:!!ps,eligible:pool().length}}};
})();
});

/* >>> blok #71 [town-chores3-module] */
HC.add(71,"town-chores3-module",function(){
/* ===== TOWN HUB — PHASE 31D: PERTUNJUKAN MUSIK & MENGEJAR AYAM =====
   NPC BARU "Bard Kota" (desain + sprite 16x16 baru, digambar prosedural: topi lebar teal berbulu merah, tunik ungu berhias emas, sabuk emas, lute). Berdiri di panggung kecil (karpet) di plaza pusat.
   1) PERTUNJUKAN MUSIK : Bard memanggil warga (maks 4), memetik lute (nada warna-warni melayang), warga menonton dari setengah lingkaran: bergoyang / bertepuk tangan / menari / bergelembung nada & hati.
                          Di akhir Bard membungkuk, penonton bertepuk tangan & melempar koin ke topi di depan panggung (koin melayang masuk), lalu bubar.
   2) MENGEJAR AYAM     : seekor ayam kandang (milik modul Life) kabur dari kandang; satu warga (kadang dibantu warga kedua) berlari mengejar - ayam berkelit, mengepak, bulu beterbangan,
                          makin lelah; setelah tertangkap diangkat, digendong pulang ke gerbang kandang, lalu dilepas masuk kembali (ayam asli muncul lagi di kandang).
   Aman: berhenti & melepas semua saat hujan (Life yang mengatur berteduh) dan raid; membeku saat dialog; tidak menyentuh job Life / Chores / Chores2 (warga yang dipakai ditandai __bound & kunci __m). Tanpa localStorage.
   API: window.__townChores3 = { state, config, force(act,id), release(), validate() }  act: "concert" | "chase" */
(()=>{"use strict";
const NP=window.__townNpc,TN=window.__town,LF=window.__townLife,AS=window.__townAssets;
if(!NP||!TN||!LF||!AS||window.__townChores3){console.warn("[TownChores3] prasyarat tidak lengkap");return}
const EV=()=>window.__townEnv,R=Math.round,F=Math.floor,TAU=Math.PI*2,hyp=Math.hypot,rd=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const CFG={rest:[9,16],play:[20,28],maxAud:4,audRange:460,chaseGap:[40,75],chaseMax:22,run:42,walk:26,helperChance:.6,enabled:true};
const ST={concerts:0,audience:0,chases:0,caught:0,active:0,released:0};
const free=(x,y)=>{const e=EV();return !!e&&e.freeAt(x,y)};
/* ---------- sprite Bard (16x16: idle 2f + walk 2f) ---------- */
const PALB={".":"#25131a",h:"#2f7a6a",H:"#1f5648",g:"#e8c34a",r:"#e0485a",R:"#a82a3c",a:"#8a3f1e",s:"#e8b78a",S:"#c98f64",e:"#25131a",m:"#a85a4a",t:"#7a45b0",T:"#52307f",y:"#e8c34a",p:"#3a3a5a",b:"#4a2c18"};
const BASE=["         .rr.   ","     ....hh.rR. ","    .hhhhhhhh.  ","   .hggggggggh. ","  .HHHHHHHHHHHH.","   ..aassssaa.. ","    .ssesses.   ","    .sssmsss.   ","   ..tyyyyyyt.. ","  .TttttttttttT.","  .sTttttttttTs.","   ..yyyyyyyy.. ","    .pppppppp.  ","    .pp..pp.    ","    .bb..bb.    ","    ...  ...    "];
const LEG_A=["    .pp..pp.    ","    .pp..bb.    ","    .bb. ...    ","    ...         "],LEG_B=["    .pp..pp.    ","    .bb..pp.    ","    ... .bb.    ","        ....    "];
function paint(rows){const cv=document.createElement("canvas");cv.width=cv.height=16;const c=cv.getContext("2d");
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){const ch=rows[y][x];if(ch===" ")continue;c.fillStyle=PALB[ch]||"#f0f";c.fillRect(x,y,1,1)}return cv}
const IDLE_B=[" ".repeat(16)].concat(BASE.slice(0,11)).concat(BASE.slice(12));
const FR={idle:[paint(BASE),paint(IDLE_B)],walk:[paint(BASE.slice(0,12).concat(LEG_A)),paint(BASE.slice(0,12).concat(LEG_B))]};
/* ---------- NPC Bard ---------- */
const BID="n_bard";
if(!NP.OUT.some(o=>o.id===BID)){NP.OUT.push({id:BID,spr:"villager_m",place:"Panggung Plaza (Bard Kota)",mode:"stand",x:896,y:744,face:1,look:false});NP.reset()}
let BN=null;const bard=()=>BN&&NP.all.includes(BN)?BN:(BN=NP.all.find(n=>n.id===BID)||null);
/* ---------- panggung ---------- */
let STG=null;
function stage(){if(STG)return STG;if(!EV())return null;let best=null;
 for(let y=690;y<=810;y+=8)for(let x=790;x<=1010;x+=8){if(!free(x,y)||!free(x,y-8))continue;let ok=true;for(let a=0;a<16&&ok;a++)if(!free(x+Math.cos(a*TAU/16)*34,y+Math.sin(a*TAU/16)*24))ok=false;
  if(ok){const sc=hyp(x-896,y-748);if(!best||sc<best.sc)best={sc,x,y}}}
 if(!best){let bx=896,by=748;if(!free(bx,by))for(let r=4;r<80&&!free(bx,by);r+=4)for(let a=0;a<12;a++){const px=896+Math.cos(a*TAU/12)*r,py=748+Math.sin(a*TAU/12)*r;if(free(px,py)){bx=px;by=py;break}}best={x:bx,y:by}}
 STG={x:R(best.x),y:R(best.y),hat:{x:R(best.x),y:R(best.y)+19},slots:[[-30,16],[30,16],[-14,28],[16,28],[-42,30],[44,30]].map(o=>[best.x+o[0],best.y+o[1]]).filter(p=>free(p[0],p[1]))};
 STG.rug={__ent:"k3rug",x:STG.x,y:STG.y-10};STG.hatE={__ent:"k3hat",x:STG.hat.x,y:STG.hat.y};return STG}
/* ---------- gerak ---------- */
function go(n,dt,x,y,spd){const c=n.__m;
 if(!c.dst||c.dst[0]!==x||c.dst[1]!==y){c.dst=[x,y];c.fail=0;c.path=LF.path(n.x,n.y,x,y);if(!c.path){n.x=x;n.y=y;c.dst=null;return true}}
 if(hyp(n.x-x,n.y-y)<2.5){c.dst=null;c.path=null;return true}
 const p=c.path;if(!p||!p.length){if(hyp(n.x-x,n.y-y)<10){c.dst=null;return true}c.path=[[x,y]];return false}
 const q=p[0],dx=q[0]-n.x,dy=q[1]-n.y,dd=hyp(dx,dy);if(dd<1.6){p.shift();return false}
 const s=Math.min(dd,spd*dt),ux=dx/dd,uy=dy/dd,nx=n.x+ux*s,ny=n.y+uy*s;if(Math.abs(ux)>.25)n.face=ux>0?1:-1;
 if(free(nx,ny)){n.x=nx;n.y=ny;c.stk=0}else if(free(nx,n.y)){n.x=nx;c.stk=(c.stk||0)+dt*.5}else if(free(n.x,ny)){n.y=ny;c.stk=(c.stk||0)+dt*.5}else c.stk=(c.stk||0)+dt;
 if(c.stk>1.2){c.stk=0;if(++c.fail>3){n.x=x;n.y=y;c.dst=null;c.path=null;return true}c.path=LF.path(n.x,n.y,x,y)||[[x,y]]}
 return false}
function steer(o,tx,ty,spd,dt){const dx=tx-o.x,dy=ty-o.y,d=hyp(dx,dy)||1,s=Math.min(d,spd*dt),ux=dx/d,uy=dy/d,nx=o.x+ux*s,ny=o.y+uy*s;
 if(Math.abs(ux)>.2)o.face=ux>0?1:-1;if(free(nx,ny)){o.x=nx;o.y=ny}else if(free(nx,o.y))o.x=nx;else if(free(o.x,ny))o.y=ny;return d}
/* ---------- warga ---------- */
const workable=n=>!n.bad&&!n.hid&&!n.__sh&&!n.__bound&&!n.__job&&!n.__k&&!n.__m&&n.id!==BID&&(n.spr==="villager_m"||n.spr==="villager_f"||n.spr==="elder")&&(n.mode==="wander"||n.mode==="pace"||(n.__c&&n.__c.act==="idle"))&&n.x>-5000&&(!n.__c||!n.__c.act||n.__c.act==="idle");
function claim(n,act){n.__c=null;n.__bound=1;n.talk=true;n.__v={walk:false};n.__m={act,ph:"go",t:0,dst:null,path:null,mood:F(rd()*4),ph0:rd()*9};return n.__m}
function relW(n){if(!n.__m)return;n.__m=null;n.talk=false;n.state="idle";n.wait=1+rd()*2;n.__v=null;if(!n.__sh&&!n.__job)n.__bound=0;ST.released++}
/* ---------- konser ---------- */
const B={n:null,ph:"rest",t:0,rest:6,aud:[],coins:[],hat:0,dur:22,ready:false};
function bardClaim(n){const s=stage();if(!s)return false;if(!n.__m||n.__m.act!=="bard"){n.__c=null;n.__bound=1;n.talk=true;n.__v={walk:false};n.__m={act:"bard",ph:"rest",t:0,dst:null,path:null};
  B.ph="rest";B.t=0;B.rest=4+rd()*5;B.aud.length=0;B.coins.length=0;B.hat=0;n.hx=s.x;n.hy=s.y;if(hyp(n.x-s.x,n.y-s.y)>200||n.x<-5000){n.x=s.x;n.y=s.y}}return true}
function endConcert(n){for(const a of B.aud)relW(a);B.aud.length=0;B.coins.length=0;B.hat=0;B.ph="rest";B.t=0;B.rest=CFG.rest[0]+rd()*(CFG.rest[1]-CFG.rest[0])}
function recruit(n){const s=stage(),L=NP.all.filter(a=>workable(a)&&hyp(a.x-s.x,a.y-s.y)<CFG.audRange).sort((a,b)=>hyp(a.x-s.x,a.y-s.y)-hyp(b.x-s.x,b.y-s.y)).slice(0,Math.min(CFG.maxAud,s.slots.length));
 L.forEach((a,i)=>{const k=claim(a,"watch");k.slot=s.slots[i];k.ph="go";B.aud.push(a);ST.audience++})}
function bardTick(n,dt){const k=n.__m,v=n.__v||(n.__v={}),s=stage();B.t+=dt;v.walk=false;v.dy=0;n.state="idle";
 B.aud=B.aud.filter(a=>a.__m&&a.__m.act==="watch");
 if(B.ph==="rest"){if(hyp(n.x-s.x,n.y-s.y)>3){v.walk=true;go(n,dt,s.x,s.y,CFG.walk)}else{n.x=s.x;n.y=s.y;if(((B.t*.4)%5)<1.2)v.dy=0;if(((B.t*.5)%1)<.03)n.face=-n.face||1}
  if(B.t>B.rest){B.ph="call";B.t=0;recruit(n);n.face=1}}
 else if(B.ph==="call"){if(B.t>1.8){B.ph="wait";B.t=0}}
 else if(B.ph==="wait"){const here=B.aud.filter(a=>a.__m.ph==="watch").length;if(here>=B.aud.length||B.t>9){B.ph="play";B.t=0;B.dur=CFG.play[0]+rd()*(CFG.play[1]-CFG.play[0]);ST.concerts++;B.face0=0}}
 else if(B.ph==="play"){if(((B.t/4.5)|0)!==B.f4){B.f4=(B.t/4.5)|0;n.face=-n.face||1}if(B.t>B.dur){B.ph="bow";B.t=0}}
 else if(B.ph==="bow"){v.dy=B.t<1.5?1:0;if(B.t>1.7){B.ph="thanks";B.t=0;for(const a of B.aud)if(rd()<.7)B.coins.push({t:-rd()*1.2,a,x0:0,y0:0})}}
 else if(B.ph==="thanks"){if(B.t>3.2){endConcert(n)}}}
function watchTick(a,dt){const k=a.__m,v=a.__v||(a.__v={}),s=stage();k.t+=dt;v.walk=false;v.dy=0;a.state="idle";
 if(k.ph==="go"){v.walk=true;if(go(a,dt,k.slot[0],k.slot[1],CFG.walk*1.1)){k.ph="watch";k.t=0}}
 else{a.face=s.x>=a.x?1:-1;const pl=B.ph==="play";
  if(pl){if(k.mood===0)v.dy=Math.sin(k.t*3+k.ph0)>.3?1:0;else if(k.mood===2)v.dy=Math.sin(k.t*9+k.ph0)>0?-1:0;else if(k.mood===3&&Math.sin(k.t*2+k.ph0)>.7)a.face=-a.face}
  else if(B.ph==="bow"||B.ph==="thanks")v.dy=Math.sin(k.t*14+k.ph0)>.4?-1:0}}
/* ---------- ayam kabur ---------- */
let CH=null;
function henDraw(c,h,t,ox,oy,held){const x=R(h.x-ox),y=R(h.y-oy)-(held?0:0),f=h.face>=0?1:-1,pal=[["#f4f1e6","#d8d2bf"],["#b97a3c","#8e5a28"],["#e8e0d0","#c0392b"]][h.pal],run=h.st==="flee"||held,bob=run?R(Math.sin(t*22+h.ph)):0;
 c.globalAlpha=h.alpha==null?1:h.alpha;if(!held){c.fillStyle="rgba(0,0,0,.25)";c.beginPath();c.ellipse(x,y,4,1.5,0,0,TAU);c.fill()}
 const X=(dx,w2)=>f>0?x+dx:x-dx-w2+1,bY=y-5+bob,wing=run&&Math.sin(t*26+h.ph)>0;
 px(c,X(-4,2),bY-1,2,3,pal[1]);px(c,X(-3,6),bY,6,4,pal[0]);px(c,X(-1,3),bY+3,3,1,pal[1]);
 if(run){px(c,X(-1,3),bY-(wing?2:0),3,2,pal[1]);if(wing)px(c,X(-2,1),bY-3,1,1,pal[0])}
 const hY=bY-3;px(c,X(2,3),hY,3,3,pal[0]);px(c,X(3,1),hY-1,1,1,"#d4453b");px(c,X(5,1),hY+1,1,1,"#e8a23a");px(c,X(4,1),hY+1,1,1,"#000");
 if(!held){const s=run?(F(t*14+h.ph)%2):0;px(c,X(-1+s,1),y-1,1,1,"#e8a23a");px(c,X(1-s,1),y-1,1,1,"#e8a23a")}c.globalAlpha=1}
function chaseStart(main){const P=LF.pen();if(!P||CH||!main)return false;const ck=LF.chickens().filter(o=>!o.hid&&o.st==="idle");if(!ck.length)return false;const rc=ck[F(rd()*ck.length)];
 rc.hid=true;rc.react=9999;rc.st="in";
 const hen={__ent:"k3hen",x:P.gx+(rd()*14-7),y:P.gy+8,face:1,pal:rc.pal,ph:rd()*9,st:"loiter",alpha:1,stam:1,t:0,tt:0,dir:rd()*TAU,dash:0,ft:[]};
 const k=claim(main,"chase");k.ph="go";CH={hen,rc,main,helper:null,P,state:"on",t:0,fe:[]};k.role="main";ST.chases++;
 if(rd()<CFG.helperChance){const h=NP.all.filter(a=>workable(a)&&a!==main).sort((a,b)=>hyp(a.x-P.gx,a.y-P.gy)-hyp(b.x-P.gx,b.y-P.gy))[0];if(h&&hyp(h.x-P.gx,h.y-P.gy)<800){const kk=claim(h,"chase2");kk.ph="go";CH.helper=h}}
 return true}
function chaseEnd(){if(!CH)return;const rc=CH.rc,P=CH.P,rn=!!(LF.state&&LF.state.rain);if(rn){rc.hid=true;rc.st="in";rc.react=0}else{rc.hid=false;rc.react=0;rc.st="idle";rc.t=0;rc.x=P.cx;rc.y=P.y0+15}CH=null}
function henTick(dt){const h=CH.hen,P=CH.P;h.t+=dt;h.tt+=dt;
 const ch=[CH.main,CH.helper].filter(a=>a&&a.__m&&a.__m.ph!=="done"),near=ch.reduce((b,a)=>{const d=hyp(a.x-h.x,a.y-h.y);return !b||d<b.d?{d,a}:b},null);
 if(h.st==="loiter"){h.alpha=1;if(((h.tt*.8)%1)<.04){h.dir=rd()*TAU}const s=7;steer(h,h.x+Math.cos(h.dir)*8,h.y+Math.sin(h.dir)*5,s,dt);if(near&&near.d<95||h.t>9){h.st="flee";h.tt=0;h.dash=0;CH.fe.push({k:"!",x:h.x,y:h.y,t:0})}}
 else if(h.st==="flee"){h.stam=Math.max(0,h.stam-dt*.06);if(CH.t>CFG.chaseMax)h.stam=0;
  let a;if(near){a=Math.atan2(h.y-near.a.y,h.x-near.a.x)+Math.sin(h.tt*3.1+h.ph)*.9}else a=h.dir;
  const gd=hyp(h.x-P.gx,h.y-P.gy);if(gd>300)a=a*.35+Math.atan2(P.gy-h.y,P.gx-h.x)*.65;
  if(near&&near.d<20&&h.dash<=0&&rd()<.04){h.dash=.3;a+=(rd()<.5?1:-1)*1.4}
  h.dash=Math.max(0,h.dash-dt);const sp=(22+30*h.stam)*(h.dash>0?1.7:1);let tries=0,mv=false;
  while(tries<7&&!mv){const aa=a+(tries%2?1:-1)*Math.ceil(tries/2)*.9,nx=h.x+Math.cos(aa)*sp*dt,ny=h.y+Math.sin(aa)*sp*dt;if(free(nx,ny)&&nx>10&&ny>10){h.x=nx;h.y=ny;if(Math.abs(Math.cos(aa))>.2)h.face=Math.cos(aa)>0?1:-1;mv=true;h.dir=aa}tries++}
  if(((h.tt*14)|0)%7===0&&rd()<.2)h.ft.push({x:h.x,y:h.y-5,t:0})}
 for(let i=h.ft.length-1;i>=0;i--){h.ft[i].t+=dt;if(h.ft[i].t>.6)h.ft.splice(i,1)}
 for(let i=CH.fe.length-1;i>=0;i--){CH.fe[i].t+=dt;if(CH.fe[i].t>1)CH.fe.splice(i,1)}}
function chaseTick(n,dt){const k=n.__m,v=n.__v||(n.__v={}),h=CH.hen,P=CH.P;k.t+=dt;v.walk=false;v.dy=0;n.state="idle";
 if(k.ph==="go"){v.walk=true;if(go(n,dt,P.gx,P.gy+16,CFG.walk*1.3)||hyp(n.x-h.x,n.y-h.y)<95){k.ph="notice";k.t=0;v.walk=false;n.face=h.x>=n.x?1:-1}}
 else if(k.ph==="notice"){n.face=h.x>=n.x?1:-1;if(k.t>.8){k.ph="chase";k.t=0}}
 else if(k.ph==="chase"){CH.t+=dt;v.walk=true;const d=steer(n,h.x,h.y,CFG.run,dt);if(d<8&&(h.st==="flee"||h.st==="loiter")){k.ph="catch";k.t=0;h.st="caught";v.walk=false;for(let i=0;i<8;i++)h.ft.push({x:h.x+rd()*6-3,y:h.y-4-rd()*4,t:-rd()*.2});if(CH.helper)CH.helper.__m.ph="cheer",CH.helper.__m.t=0;ST.caught++}}
 else if(k.ph==="catch"){v.dy=1;h.x=n.x+n.face*3;h.y=n.y;if(k.t>.9){k.ph="hold";k.t=0;h.st="held"}}
 else if(k.ph==="hold"){h.x=n.x;h.y=n.y;if(k.t>1.8){k.ph="back";k.t=0}}
 else if(k.ph==="back"){v.walk=true;h.x=n.x;h.y=n.y;if(go(n,dt,P.gx,P.gy+10,CFG.walk)){k.ph="put";k.t=0;v.walk=false}}
 else if(k.ph==="put"){v.dy=1;n.face=h.x>=P.cx?-1:1;if(k.t>1.0){h.st="in";k.ph="relief";k.t=0}}
 else if(k.ph==="relief"){if(k.t===dt)chaseEnd();if(k.t>1.8){k.ph="done";relW(n)}}}
function chase2Tick(n,dt){const k=n.__m,v=n.__v||(n.__v={}),h=CH.hen,P=CH.P;k.t+=dt;v.walk=false;v.dy=0;n.state="idle";
 if(k.ph==="go"){v.walk=true;if(go(n,dt,P.gx+(rd()<.5?-14:14),P.gy+18,CFG.walk*1.3)||hyp(n.x-h.x,n.y-h.y)<110){k.ph="chase";k.t=0}}
 else if(k.ph==="chase"){v.walk=true;const d=hyp(n.x-h.x,n.y-h.y);if(d>20)steer(n,h.x,h.y,CFG.run*.8,dt);else{steer(n,n.x+(n.x-h.x),n.y+(n.y-h.y),CFG.run*.5,dt)}}
 else if(k.ph==="cheer"){n.face=CH.main.x>=n.x?1:-1;v.dy=Math.sin(k.t*12)>0?-1:0;if(k.t>3.2){k.ph="done";relW(n)}}}
/* ---------- penjadwal & tick ---------- */
let LT=0,nextChase=25,live=false;
function suspend(){for(const n of NP.all)if(n.__m)relW(n);B.aud.length=0;B.coins.length=0;B.hat=0;B.ph="rest";B.t=0;B.rest=6;chaseEnd();live=false}
function tick(dt){const e=EV();if(!e||!e.running||!CFG.enabled)return;dt=Math.min(dt,.05);LT+=dt;
 const r=window.__townRaid&&window.__townRaid.state,raid=!!(r&&(r.mode==="active"||r.mode==="warning")),rain=LF.state&&LF.state.rain;
 if(raid||rain){if(live)suspend();return}
 if(window.__townDialogue&&window.__townDialogue.active)return;
 live=true;ST.active=0;const bn=bard();
 if(bn){if(bn.__sh||bn.hid||bn.bad){if(bn.__m)suspend()}else if(bn.__bound&&!(bn.__m&&bn.__m.act==="bard")){}else if(bardClaim(bn)){bardTick(bn,dt);ST.active++}}
 for(const n of NP.all){const k=n.__m;if(!k||k.act==="bard")continue;
  if(n.hid||n.__sh||n.__job||n.bad||n.x<-5000){relW(n);continue}n.talk=true;ST.active++;
  if(k.act==="watch")watchTick(n,dt);else if(k.act==="chase"&&CH)chaseTick(n,dt);else if(k.act==="chase2"&&CH)chase2Tick(n,dt);else relW(n)}
 if(CH){henTick(dt);if(CH&&CH.hen.st==="in"&&!CH.main.__m)chaseEnd();if(CH&&!CH.main.__m)chaseEnd()}
 for(const c of B.coins){c.t+=dt}B.coins=B.coins.filter(c=>c.t<.9);
 if(B.ph==="thanks"||B.ph==="bow"){}
 if(LT>=nextChase){nextChase=LT+CFG.chaseGap[0]+rd()*(CFG.chaseGap[1]-CFG.chaseGap[0]);if(!CH){const P=LF.pen(),m=P&&NP.all.filter(workable).sort((a,b)=>hyp(a.x-P.gx,a.y-P.gy)-hyp(b.x-P.gx,b.y-P.gy))[0];if(m&&hyp(m.x-P.gx,m.y-P.gy)<900)chaseStart(m)}}}
/* ---------- gambar ---------- */
const px=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const line=(c,x0,y0,x1,y1,col)=>{c.strokeStyle=col;c.lineWidth=1;c.beginPath();c.moveTo(x0+.5,y0+.5);c.lineTo(x1+.5,y1+.5);c.stroke()};
function heart(c,x,y,col){px(c,x-3,y-2,2,2,col);px(c,x+1,y-2,2,2,col);px(c,x-3,y-1,6,2,col);px(c,x-2,y+1,4,1,col);px(c,x-1,y+2,2,1,col)}
function note(c,x,y,col){px(c,x+2,y-6,1,6,col);px(c,x,y-1,3,2,col);px(c,x+3,y-6,2,1,col)}
function bubble(c,x,y,kind,t){const w=11,h=8;c.globalAlpha=.95;px(c,x-w/2,y-h,w,h,"#fff");px(c,x-w/2+1,y-h-1,w-2,1,"#fff");px(c,x-w/2+1,y,w-2,1,"#fff");px(c,x-1,y+1,2,2,"#fff");px(c,x-w/2,y-h,w,1,"#cfc3a8");
 if(kind==="heart")heart(c,x,y-4,"#e0485a");else if(kind==="note")note(c,x-2,y-1,"#7a45b0");else if(kind==="!"){px(c,x-1,y-7,2,4,"#d4453b");px(c,x-1,y-2,2,1,"#d4453b")}
 else if(kind==="dots"){for(let i=0;i<3;i++)px(c,x-3+i*3,y-4-(((t*6)|0)%3===i?1:0),1,2,"#555")}c.globalAlpha=1}
function bardDraw(c,n,t,ox,oy){const k=n.__m,v=n.__v||{},x=R(n.x-ox),y=R(n.y-oy),f=n.face>=0?1:-1,moving=!!v.walk,playing=B.ph==="play"&&k&&k.act==="bard";
 const fr=FR[moving?"walk":"idle"],img=fr[F(t*(moving?6:2)+n.ph)%2],bow=v.dy||0;
 c.fillStyle="rgba(0,0,0,.28)";c.beginPath();c.ellipse(x,y-1,6,2.6,0,0,TAU);c.fill();
 c.save();if(f<0){c.translate(x,0);c.scale(-1,1);c.translate(-x,0)}c.drawImage(img,x-8,y-15+bow);
 /* lute */
 const sw=playing?Math.sin(t*14):0,lx=x+3,ly=y-6+bow;
 if(playing||B.ph==="call"||B.ph==="bow"||B.ph==="thanks"||B.ph==="wait"){px(c,lx-1,ly-1,7,6,"#7a4520");px(c,lx,ly-2,5,6,"#c47a3a");px(c,lx+1,ly,3,3,"#4a2c18");line(c,lx+5,ly-2,lx+11,ly-9,"#6b4423");px(c,lx+11,ly-11,3,2,"#4a2c18");
  if(playing){line(c,x+1,y-8,lx+2+R(sw*2),ly+1,"#e8b78a");px(c,lx+1+R(sw*2),ly,2,2,"#e8b78a")}}
 else if(!moving){px(c,x-6,y-11,2,8,"#7a4520");px(c,x-7,y-5,4,4,"#c47a3a")}else{px(c,x-6,y-11,2,8,"#7a4520");px(c,x-7,y-5,4,4,"#c47a3a")}
 c.restore();
 if(playing||B.ph==="wait"){for(let i=0;i<5;i++){const d=((t*.55+i*.2)%1),cols=["#ffd36b","#9fd6ff","#ff9ec4","#b9f0a0","#c9a0ff"];c.globalAlpha=Math.min(1,(1-d)*1.4);note(c,x+R(Math.sin(t*3+i*1.7)*7)+(i-2)*4,y-24-R(d*22),cols[i%5])}c.globalAlpha=1}
 if(B.ph==="call"){bubble(c,x+f*3,y-23,"note",t)}if(B.ph==="bow"&&B.t>.2){bubble(c,x+f*3,y-23,"heart",t)}}
function extras(c,n,t,ox,oy){const k=n.__m;if(!k||n.hid||k.act==="bard")return;const x=R(n.x-ox),y=R(n.y-oy),f=n.face>=0?1:-1,v=n.__v||{};
 if(k.act==="watch"&&k.ph==="watch"){const pl=B.ph==="play",fin=B.ph==="bow"||B.ph==="thanks";
  if(fin||(pl&&k.mood===1)){const o=Math.sin(t*(fin?16:10)+k.ph0)>0?1:0;px(c,x-2+o,y-9,2,2,"#e8b78a");px(c,x+1-o,y-9,2,2,"#e8b78a");if(o)px(c,x,y-12,1,1,"#fff")}
  if(pl&&k.mood===3&&((t*.5+k.ph0)%5)<1.3)bubble(c,x+f*2,y-21,"note",t);if(fin&&((t+k.ph0)%2)<1)bubble(c,x+f*2,y-21,"heart",t);
  if(pl&&k.mood===0&&((t*.4+k.ph0)%6)<1)bubble(c,x+f*2,y-21,"dots",t)}
 else if(k.act==="chase"||k.act==="chase2"){if(k.ph==="notice")bubble(c,x+f*2,y-21,"!",t);
  if(CH&&k.act==="chase"){const h=CH.hen;if(k.ph==="catch"||k.ph==="hold"||k.ph==="back"){}
   if(k.ph==="hold"||k.ph==="back"||k.ph==="put"){henDraw(c,{x:n.x+f*4,y:n.y-6,face:f,pal:h.pal,ph:h.ph,st:"held",alpha:1},t,ox,oy,true)}
   if(k.ph==="hold"&&k.t>.4)bubble(c,x+f*2,y-24,"heart",t);if(k.ph==="relief")bubble(c,x+f*2,y-21,"note",t)}
  if(k.ph==="cheer"){bubble(c,x+f*2,y-21,Math.sin(k.t*3)>0?"heart":"note",t);const o=Math.sin(t*14)>0?1:0;px(c,x-3,y-14-o,2,2,"#e8b78a");px(c,x+2,y-14-(1-o),2,2,"#e8b78a")}
  if(k.ph==="chase"&&k.act==="chase"&&(((t*8)|0)%2===0)){px(c,x-f*7,y-3,2,1,"#cdbd9a");px(c,x-f*10,y-2,2,1,"#cdbd9a")}}}
function rugDraw(c,e,t,ox,oy){const x=R(e.x-ox),y=R(e.y-oy+10);c.fillStyle="rgba(0,0,0,.18)";c.beginPath();c.ellipse(x,y+1,25,9,0,0,TAU);c.fill();
 const L=[["#8f2f2d",24,8],["#d9b44a",21,7],["#b8433a",19,6],["#e8c37a",11,3.6],["#8f2f2d",8,2.6]];for(const[col,rx,ry]of L){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill()}}
function hatDraw(c,e,t,ox,oy){if(B.ph==="rest"&&!B.aud.length&&B.hat<=0)return;const x=R(e.x-ox),y=R(e.y-oy),open=B.ph!=="rest";if(!open&&B.hat<=0)return;
 c.fillStyle="rgba(0,0,0,.2)";c.beginPath();c.ellipse(x,y+1,8,2.5,0,0,TAU);c.fill();px(c,x-7,y-2,14,2,"#4a2c18");px(c,x-5,y-5,10,3,"#2f7a6a");px(c,x-4,y-4,8,1,"#1f5648");px(c,x-5,y-6,10,1,"#6b4423");
 for(let i=0;i<Math.min(6,B.hat);i++)px(c,x-4+i*1.5,y-6-(i%2),2,1,i%2?"#ffd36b":"#f2c14e");if(B.hat>0&&Math.sin(t*8)>.6)px(c,x+R(Math.sin(t)*3),y-8,1,1,"#fff");
 for(const co of B.coins){if(co.t<0||!co.a||!co.a.__m)continue;const p=co.t/.9,sx0=co.a.x-ox,sy0=co.a.y-oy-9,cx2=sx0+(x-sx0)*p,cy2=sy0+(y-6-sy0)*p-Math.sin(p*Math.PI)*12;px(c,R(cx2),R(cy2),2,2,"#ffd36b");px(c,R(cx2),R(cy2),1,1,"#fff");
  if(p>.9&&!co.d){co.d=1;B.hat++}}}
function henEntDraw(c,e,t,ox,oy){if(e.st==="held"||e.st==="in")return;henDraw(c,e,t,ox,oy,false);
 for(const f of e.ft){if(f.t<0)continue;c.globalAlpha=Math.max(0,1-f.t/.6);px(c,R(f.x-ox)+R(Math.sin(f.t*9)*3),R(f.y-oy)+R(f.t*14),1,1,"#f4f1e6")}c.globalAlpha=1;
 for(const q of CH?CH.fe:[])if(q.k==="!"){bubble(c,R(e.x-ox),R(e.y-oy)-12,"!",t)}}
function entDraw(c,e,t,ox,oy){const k=e.__ent;if(k==="k3rug")rugDraw(c,e,t,ox,oy);else if(k==="k3hat")hatDraw(c,e,t,ox,oy);else if(k==="k3hen")henEntDraw(c,e,t,ox,oy)}
const ovV=NP.visible;NP.visible=function(ox,oy,vw,vh){const L=ovV.apply(this,arguments);if(!L)return L;let add=0;const s=stage(),inV=(x,y)=>x+60>ox&&x-60<ox+vw&&y+60>oy&&y-80<oy+vh;
 if(s&&inV(s.x,s.y)&&bard()&&!(bard().__sh)){L.push(s.rug);add++;if(live){L.push(s.hatE);add++}}
 if(CH&&inV(CH.hen.x,CH.hen.y)){L.push(CH.hen);add++}
 if(add)L.sort((a,b)=>a.y-b.y);return L};
const ovD=NP.draw;NP.draw=function(c,n,t,ox,oy){
 if(typeof n.__ent==="string"&&n.__ent.slice(0,2)==="k3"){entDraw(c,n,t,ox,oy);return}
 if(n.id===BID&&!n.hid){if(!n.__v)n.__v={};bardDraw(c,n,t,ox,oy);return}
 if(n.__m&&!n.hid){const r=ovD.apply(this,arguments);try{extras(c,n,t,ox,oy)}catch(e){}return r}
 return ovD.apply(this,arguments)};
const ovU=NP.update;NP.update=function(dt,t){ovU.apply(this,arguments);try{tick(dt)}catch(e){console.error("[TownChores3]",e)}};
const oi=NP.reset;if(typeof oi==="function")NP.reset=function(){const r=oi.apply(this,arguments);live=false;STG=null;BN=null;CH=null;return r};
window.__townChores3={state:ST,get stats(){return{...ST,phase:B.ph,audience:B.aud.length,chasing:!!CH}},config:CFG,release:suspend,sprite:FR,
 force(act,id){if(act==="concert"){const n=bard();if(!n||!n.__m)return false;if(B.ph==="rest"){B.t=B.rest+1}return true}
  if(act==="chase"){const P=LF.pen();if(!P)return false;const n=id?NP.all.find(o=>o.id===id):NP.all.filter(workable).sort((a,b)=>hyp(a.x-P.gx,a.y-P.gy)-hyp(b.x-P.gx,b.y-P.gy))[0];if(!n)return false;if(n.__k)n.__k=null;if(n.__bound&&!n.__sh&&!n.__job&&!n.__m)n.__bound=0;return chaseStart(n)}return false},
 validate(){const iss=[],s=stage();if(!EV()||!EV().running)return{ok:false,issues:["buka kota dulu (#town)"]};if(!bard())iss.push("NPC Bard tidak ada");if(!s)iss.push("panggung tidak ditemukan");else if(s.slots.length<3)iss.push("slot penonton < 3");
  if(!LF.pen())iss.push("kandang ayam tidak ditemukan");if(NP.all.filter(workable).length<3)iss.push("warga berkeliaran < 3 (hujan/berteduh?)");
  return{ok:!iss.length,issues:iss,stage:s&&[s.x,s.y],slots:s&&s.slots.length,eligible:NP.all.filter(workable).length}}};
})();
});

/* >>> blok #73 [town-bard-music] */
HC.add(73,"town-bard-music",function(){
/* ===== TOWN HUB — PHASE 31E: MUSIK KLASIK BARD KOTA =====
   Saat Bard Kota tampil (fase "play" modul Chores3) lagu klasik (Starostin - Classical, 2:07) diputar dari panggung.
   · Volume mengikuti jarak pemain ke panggung (penuh <=140px, hilang >=520px), fade-in/out halus saat pertunjukan mulai/berakhir/membungkuk.
   · Lagu BERLANJUT dari posisi terakhir pada pertunjukan berikutnya (loop), bukan mengulang dari awal.
   · Di dalam bangunan teredam (lowpass); senyap saat tab tidak aktif, hujan/raid (Life menghentikan pertunjukan) atau saat suara kota di-mute (tombol suara cuaca).
   · MP3 disematkan (96 kbps, base64) -> file tetap mandiri. Audio dibuat saat pertama dibutuhkan; konteks audio dibangunkan oleh klik/tombol pertama.
   Tanpa localStorage, tanpa mengubah modul Bard. API: window.__townBardMusic = { cfg, state, force(), stop(), validate() } */
(()=>{"use strict";
const CH=()=>window.__townChores3,NP=window.__townNpc,EV=()=>window.__townEnv,NV=()=>window.__townNav,WX=()=>window.__townWeather;
if(!CH()||!NP||window.__townBardMusic){console.warn("[TownBardMusic] prasyarat tidak lengkap");return}
const CFG={enabled:true,volume:.8,near:140,far:520,fadeIn:1.2,fadeOut:.7,inside:.35,insideLP:850};
const S={ready:false,failed:false,playing:false,vol:0,target:0,dist:0,phase:"-",started:0};
const SONG_B64=window.__AUDIO_B64.song;
let AC=null,el=null,src=null,gain=null,lp=null,url=null,idle=0;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function build(){if(S.ready||S.failed)return;
 try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();
  const bin=atob(SONG_B64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  url=URL.createObjectURL(new Blob([u],{type:"audio/mpeg"}));
  el=new Audio();el.src=url;el.loop=true;el.preload="auto";el.crossOrigin="anonymous";
  src=AC.createMediaElementSource(el);lp=AC.createBiquadFilter();lp.type="lowpass";lp.frequency.value=18000;gain=AC.createGain();gain.gain.value=0;
  src.connect(lp);lp.connect(gain);gain.connect(AC.destination);S.ready=true}
 catch(e){S.failed=true;console.warn("[TownBardMusic] audio gagal dibuat",e)}}
function wake(){if(!CFG.enabled)return;if(!AC&&!S.failed){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){S.failed=true;return}}
 if(AC&&AC.state==="suspended")AC.resume().catch(()=>{})}
for(const ev of["pointerdown","keydown","touchstart"])addEventListener(ev,wake,{passive:true,capture:true});
const bardNpc=()=>NP.all.find(n=>n.id==="n_bard")||null;
function target(){const E=EV(),c=CH(),st=c&&c.stats;if(!CFG.enabled||!E||!E.running||!st||document.hidden)return 0;
 const w=WX();if(w&&w.muted)return 0;
 S.phase=st.phase;if(st.phase!=="play")return 0;
 const b=bardNpc();if(!b||b.hid)return 0;
 const P=E.ST,d=Math.hypot(P.x-b.x,P.y-b.y);S.dist=d;
 let v=clamp(1-(d-CFG.near)/(CFG.far-CFG.near),0,1);v=v*v*(3-2*v);   /* smoothstep */
 const nv=NV();if(nv&&nv.inside)v*=CFG.inside;
 return v*CFG.volume}
function step(){const t=target();S.target=t;
 if(t>.005&&!S.ready&&!S.failed)build();
 if(!S.ready)return;
 const nv=NV(),inn=!!(nv&&nv.inside),now=AC.currentTime,tc=(t>S.vol?CFG.fadeIn:CFG.fadeOut)/3;
 gain.gain.setTargetAtTime(t,now,tc);lp.frequency.setTargetAtTime(inn?CFG.insideLP:18000,now,.25);
 S.vol+=(t-S.vol)*clamp(.1/(tc*3),0,1);   /* perkiraan untuk status/HUD */
 if(t>.005){idle=0;if(el.paused&&AC.state==="running"){el.play().then(()=>{S.playing=true;S.started++}).catch(()=>{})}}
 else{idle+=.1;if(idle>2.5&&!el.paused){el.pause();S.playing=false}}}
setInterval(()=>{try{step()}catch(e){if(!S.failed){S.failed=true;console.warn("[TownBardMusic]",e)}}},100);
window.__townBardMusic={cfg:CFG,state:S,force(){wake();return CH()&&CH().force?CH().force("concert",null):false},stop(){if(el){el.pause();S.playing=false}},
 get position(){return el?el.currentTime:0},get duration(){return el?el.duration:0},
 validate(){const o={ok:true,issues:[]};if(!EV()||!EV().running){o.ok=false;o.issues.push("buka kota dulu (#town)")}if(!bardNpc()){o.ok=false;o.issues.push("NPC Bard tidak ada")}if(S.failed){o.ok=false;o.issues.push("audio gagal dibuat")}
  o.phase=CH().stats.phase;o.vol=+S.vol.toFixed(2);o.dist=Math.round(S.dist);o.playing=S.playing;return o}};
})();
});

/* >>> blok #74 [town-sit] */
HC.add(74,"town-sit",function(){
/* ===== TOWN HUB — PHASE 33: DUDUK DI KURSI / BANGKU / STOOL =====
   Dekati bangku (luar ruangan) atau kursi/bangku/stool (interior) -> petunjuk "[SPACE] Duduk: ..." -> pemain meluncur ke tempat duduk dan duduk
   (badan turun 3px, kaki tersembunyi di balik perabot). Berdiri: tekan Space lagi, atau gerakkan pemain (WASD/panah/sentuh) -> kembali ke posisi semula.
   Saat duduk: gerak & lunge serangan dikunci. Otomatis berdiri bila kota ditutup atau pindah ruangan.
   Memakai sistem interaksi Phase 10 (hook kecil di act/verb) + hook kecil stepPlayer/drawPlayer. Tanpa localStorage, tanpa menyentuh combat/dungeon.
   API: window.__townSit = { seated, state, SEATS, sit(t), stand(), validate() } */
(()=>{"use strict";
const ENV=()=>window.__townEnv,NAV=()=>window.__townNav,IX=()=>window.__townInteract;
const SEATS=new Set(["bench","chair","stool"]),LABEL={bench:"Bangku",chair:"Kursi",stool:"Bangku Kecil"};
const S={seated:false,t:0,from:null,seat:null,n:null,room:null,inside:false,count:0};
const R=Math.round,ease=k=>k*k*(3-2*k),CFG={lift:3,seatDy:1};   /* lift: tinggi badan saat duduk (px, naik dari pose lama) */
/* daftarkan ke sistem interaksi agar muncul petunjuk & gelembung */
function reg(){const I=IX();if(!I||!I.DEF)return false;for(const k of SEATS)if(!I.DEF[k]||I.DEF[k].kind!=="deco"||I.DEF[k].verb!=="Duduk")I.DEF[k]={kind:"deco",label:LABEL[k],verb:"Duduk",msg:"Tempat duduk yang nyaman.",fx:"#c79257",g:"?"};return true}
reg();document.addEventListener("DOMContentLoaded",reg);const rt=setInterval(()=>{if(reg())clearInterval(rt)},500);
const here=()=>{const n=NAV();return{room:n&&n.inside?n.roomId:null,inside:!!(n&&n.inside)}};
function free(x,y){const e=ENV();return !!e&&e.freeAt(x,y)}
function sit(t){const e=ENV();if(!e||!t||!SEATS.has(t.n))return false;const P=e.ST,h=here();
 S.seated=true;S.t=0;S.from={x:P.x,y:P.y};S.seat={x:t.x,y:t.y+CFG.seatDy};   /* y >= dasar perabot -> urutan gambar: pemain di DEPAN kursi/bangku */S.n=t.n;S.room=h.room;S.inside=h.inside;S.count++;P.moving=false;
 if(t.x!==P.x)P.face=t.x>P.x?P.face:P.face;return true}
function exitSpot(){const f=S.from,e=ENV();if(free(f.x,f.y))return f;
 for(let r=4;r<64;r+=4)for(let a=0;a<8;a++){const x=S.seat.x+Math.cos(a*Math.PI/4)*r,y=S.seat.y+Math.sin(a*Math.PI/4)*r;if(free(x,y))return{x,y}}return f}
function stand(){const e=ENV();if(!S.seated)return;const p=exitSpot();S.seated=false;if(e){e.ST.x=p.x;e.ST.y=p.y;e.ST.moving=false}}
function release(){S.seated=false}
/* hook interaksi */
function act(t){if(S.seated){stand();return true}if(!t||!SEATS.has(t.n))return false;return sit(t)}
function verb(t){if(S.seated)return"Berdiri";if(t&&SEATS.has(t.n))return"Duduk: "+LABEL[t.n];return null}
/* hook gerak: dipanggil menggantikan stepPlayer selagi duduk */
function update(dt,keys,ptr){const e=ENV();if(!e||!e.running){release();return}const P=e.ST,h=here();
 if(h.inside!==S.inside||h.room!==S.room){release();return}
 S.t+=dt;const k=Math.min(1,S.t/.22),q=ease(k);
 P.x=S.from.x+(S.seat.x-S.from.x)*q;P.y=S.from.y+(S.seat.y-S.from.y)*q;P.moving=false;
 if(S.t>.4){const mv=keys&&(keys.ArrowUp||keys.ArrowDown||keys.ArrowLeft||keys.ArrowRight||keys.KeyW||keys.KeyA||keys.KeyS||keys.KeyD);if(mv||ptr)stand()}}
/* hook gambar: badan turun & kaki terpotong (di balik perabot) */
function pre(c,ox,oy){const P=ENV().ST,px=R(P.x-ox),py=R(P.y-oy);c.save();c.beginPath();const cp=CFG.seatDy+1;   /* kompensasi: titik duduk lebih ke depan, posisi visual badan tetap */
 c.rect(px-24,py-52,48,51-CFG.lift-cp);c.clip();c.translate(0,3-CFG.lift-cp)}
window.__townSit={get seated(){return S.seated},state:S,cfg:CFG,SEATS,sit,stand,act,verb,update,pre,release,
 validate(){const o={ok:true,issues:[]};const e=ENV();if(!e||!e.running){o.ok=false;o.issues.push("buka kota dulu (#town)")}const I=IX();if(!I||!I.DEF)o.issues.push("sistem interaksi tidak ditemukan");else for(const k of SEATS)if(I.DEF[k]&&I.DEF[k].verb!=="Duduk")o.issues.push("DEF."+k+" belum terdaftar");
  if(e&&e.objs)o.benches=e.objs.filter(x=>SEATS.has(x.n)).length;o.ok=!o.issues.length;return o}};
})();
});

/* >>> blok #78 [town-fps] */
HC.add(78,"town-fps",function(){
/* ===== TOWN HUB — PHASE 42: INDIKATOR FPS =====
   Chip kecil di kiri-bawah layar Town Hub: FPS (rata-rata 0,5 dtk), waktu frame (ms), FPS terendah 1 dtk terakhir, + grafik mini 60 frame.
   Warna: hijau ≥50 · kuning 30–49 · merah <30. Ketuk chip atau tekan F3 untuk menyembunyikan/menampilkan (disimpan di localStorage "ht_town_fps", gagal-aman).
   Mengukur frame lewat hook NV.overlay (dipanggil tiap frame saat kota berjalan) — tidak menyentuh gameplay, render, atau save. Tersembunyi saat kota ditutup.
   API: window.__townFps = { fps, ms, min, show(v), toggle() } */
(()=>{"use strict";
const NV=window.__townNav,EV=()=>window.__townEnv;
if(!NV||window.__townFps){console.warn("[TownFps] prasyarat tidak lengkap");return}
const LSK="ht_town_fps",N=60;let vis=true;
try{if(localStorage.getItem(LSK)==="0")vis=false}catch(e){}
const buf=new Float32Array(N);let bi=0,filled=0,last=0,seen=0,acc=0,cnt=0,fps=0,ms=0,mn=0,el=null,cv=null,tx=null,k="";
function frame(){const now=performance.now();seen=now;if(last){const d=now-last;if(d>0&&d<1000){buf[bi]=d;bi=(bi+1)%N;if(filled<N)filled++;acc+=d;cnt++}}last=now;
 if(acc>=500){ms=acc/cnt;fps=1000/ms;acc=0;cnt=0;let worst=0;const n=Math.min(filled,60);for(let i=0;i<n;i++)if(buf[i]>worst)worst=buf[i];mn=worst?1000/worst:0;paint()}}
function ui(){const E=EV(),ov=E&&E.ov;if(!ov)return false;if(el&&el.isConnected)return true;
 el=document.createElement("div");el.id="fps-chip";
 el.style.cssText="position:absolute;left:8px;bottom:calc(env(safe-area-inset-bottom,0px) + 8px);z-index:4;display:none;padding:3px 6px 4px;background:rgba(18,10,28,.78);border:1px solid #4a3a5e;font:700 10px/1.25 ui-monospace,Menlo,monospace;color:#cfe;cursor:pointer;user-select:none;touch-action:manipulation;pointer-events:auto";
 tx=document.createElement("div");cv=document.createElement("canvas");cv.width=60;cv.height=12;cv.style.cssText="display:block;width:60px;height:12px;margin-top:2px;image-rendering:pixelated";
 el.append(tx,cv);el.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();toggle()});for(const ev of["pointerup","click","touchstart"])el.addEventListener(ev,e=>e.stopPropagation());ov.appendChild(el);return true}
const col=f=>f>=50?"#7dffa8":f>=30?"#ffd27a":"#ff7a7a";
function paint(){if(!el||!vis)return;const c=col(fps),key=Math.round(fps)+"|"+ms.toFixed(1)+"|"+Math.round(mn);
 if(key!==k){k=key;tx.innerHTML="<span style='color:"+c+"'>"+Math.round(fps)+" FPS</span> · "+ms.toFixed(1)+" ms<br><span style='color:#9fb2c8'>min "+Math.round(mn)+"</span>"}
 const g=cv.getContext("2d");g.clearRect(0,0,60,12);g.fillStyle="rgba(255,255,255,.12)";g.fillRect(0,12-Math.min(12,(1000/60)/33.3*12),60,1);
 const n=Math.min(filled,N);for(let i=0;i<n;i++){const d=buf[(bi-n+i+N)%N],h=Math.max(1,Math.min(12,d/33.3*12));g.fillStyle=col(1000/d);g.fillRect(60-n+i,12-h,1,h)}}
function show(v){vis=v!==false;try{localStorage.setItem(LSK,vis?"1":"0")}catch(e){}if(el)el.style.display=vis&&performance.now()-seen<400?"block":"none";return vis}
function toggle(){return show(!vis)}
addEventListener("keydown",e=>{if(e.code==="F3"&&!e.repeat){const E=EV();if(E&&E.running){e.preventDefault();toggle()}}},true);
const ov0=NV.overlay;NV.overlay=function(){try{frame();if(ui())el.style.display=vis?"block":"none"}catch(e){console.error("[TownFps]",e)}return ov0.apply(this,arguments)};
setInterval(()=>{if(performance.now()-seen>400){last=0;if(el)el.style.display="none"}},300);
window.__townFps={get fps(){return fps},get ms(){return ms},get min(){return mn},show,toggle,version:"42"};
})();
});
