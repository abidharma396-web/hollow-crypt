/* ===== PENGAMAN STABILITAS GERAK (jaring pengaman) =====
   Beberapa modul (kartu, item, pet, boss) sama-sama mengubah kecepatan/posisi. Bila salah satu pernah menghasilkan nilai rusak
   (NaN/Infinity) atau hero terlempar keluar peta, modul ini memperbaikinya di akhir tiap frame TANPA mengubah gameplay normal:
   · musuh: speed rusak -> kembali ke baseSpeed; posisi rusak -> posisi valid terakhir (atau musuh dibuang bila tak ada)
   · hero : speed rusak -> kecepatan dasar; posisi rusak / di luar peta -> posisi valid terakhir (velocity direset)
   Penyebab utama bug (slow kartu bertabrakan dengan slow item) sudah diperbaiki di sumbernya (inventory.js/items.js);
   ini hanya pengaman. window.__stab = { on, repairs } (repairs harus tetap 0 pada permainan normal). */
(()=>{"use strict";
const fin=Number.isFinite,api=window.__stab={on:true,repairs:0,last:null};
const note=(w,id)=>{api.repairs++;api.last=w+":"+id;if(api.repairs<=3)console.warn("[stability] memperbaiki",w,id)};
function enemy(e){
 if(!fin(e.speed)){note("enemy-speed",e.typeId||"?");const b=e.baseSpeed;e.speed=fin(b)?b:(e.cfg&&fin(e.cfg.speed)?e.cfg.speed:30)}
 if(!fin(e.x)||!fin(e.y)){note("enemy-pos",e.typeId||"?");if(fin(e.__gx)&&fin(e.__gy)){e.x=e.__gx;e.y=e.__gy}else{e.hp=0;e.remove=true;e.x=e.y=0}}
 else{e.__gx=e.x;e.__gy=e.y}}
function hero(h,g){
 const m=g.map,W=m&&fin(m.pixelW)?m.pixelW:1e9,H=m&&fin(m.pixelH)?m.pixelH:1e9;
 if(!fin(h.speed)){note("hero-speed",h.id);h.speed=fin(h._cb)?h._cb:(h.data&&h.data.speed)||66}
 if(!fin(h.vx))h.vx=0;if(!fin(h.vy))h.vy=0;
 if(!fin(h.x)||!fin(h.y)||h.x<-8||h.y<-8||h.x>W+8||h.y>H+8){
  note("hero-pos",h.id);
  if(fin(h.__gx)&&fin(h.__gy)){h.x=h.__gx;h.y=h.__gy}
  else{const a=g.party&&g.party.active;if(a&&a!==h&&fin(a.x)&&fin(a.y)){h.x=a.x;h.y=a.y}else if(g.dungeon&&g.dungeon.playerSpawn){h.x=g.dungeon.playerSpawn.x;h.y=g.dungeon.playerSpawn.y}}
  h.vx=0;h.vy=0}
 else{h.__gx=h.x;h.__gy=h.y}}
function sweep(g){if(!api.on)return;
 const hs=g.heroes;if(hs)for(const h of hs)hero(h,g);
 const es=g.enemies;if(es)for(let i=es.length-1;i>=0;i--)enemy(es[i])}
let done=false;
function install(){const g=window.__hcGame;if(done||!g||!g.update||g.__stab)return;done=true;g.__stab=1;clearInterval(iv);
 const u=g.update.bind(g);g.update=function(dt){const r=u(dt);try{sweep(g)}catch(e){}return r}}
const iv=setInterval(install,200);install();
})();
