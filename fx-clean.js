/* Sembunyikan efek lama (ring/slash/burst bawaan) pada aksi yang sudah punya VFX baru: Assassin, Mage, Healer.
   Hanya visual. Angka damage, efek musuh, debu dash, dan Gilgamesh tidak diubah. */
(()=>{"use strict";
let muted=0,done=false;
function install(){const g=window.__hcGame;if(done||!g||!g.heroes||!g.heroes[0]||!g.fx||!g.projectiles)return;done=true;clearInterval(iv);
 const H=Object.getPrototypeOf(g.heroes[0]).constructor.prototype,F=Object.getPrototypeOf(g.fx),PJ=Object.getPrototypeOf(g.projectiles);
 const wrap=(o,n,fn)=>{const old=o[n];if(typeof old==="function")o[n]=function(...a){return fn.call(this,old,a)}};
 const run=(ctx,old,a,v)=>{const was=muted;muted=v;try{return old.apply(ctx,a)}finally{muted=was}};
 for(const n of["ring","burst","slash"])wrap(F,n,function(old,a){if(!muted)return old.apply(this,a)});
 const hide=(n,ids)=>wrap(H,n,function(old,a){return ids.includes(this.id)?run(this,old,a,1):old.apply(this,a)});
 hide("performMelee",["assassin","seele"]);hide("rushStep",["assassin","seele"]);hide("performRanged",["mage","bronya"]);
 hide("castSkill",["assassin","mage","healer","seele","bronya"]);hide("castHeal",["healer"]);
 /* heal kecil tidak punya efek baru (ambang sama dengan healer-fx), jadi efek lamanya dipertahankan */
 wrap(H,"receiveHeal",function(old,a){const big=Math.min(a[0],this.maxHp-this.hp)>=Math.max(6,this.maxHp*.08);return run(this,old,a,big?1:0)});
 wrap(PJ,"impact",function(old,a){const p=a[0];return p&&p.owner&&p.owner.id==="mage"?run(this,old,a,1):old.apply(this,a)});
 /* reaksi musuh saat terkena tetap tampil */
 wrap(g,"damageEnemy",function(old,a){return run(this,old,a,0)});
}
const iv=setInterval(install,200);
})();
