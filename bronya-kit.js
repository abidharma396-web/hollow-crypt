/* ===== bronya-kit.js — BA tembakan & Skill buff party memakai kode engine; di sini Chain (dorong) dan Ult (bidik, -30% HP) */
(()=>{"use strict";
const CFG={chainR:120,chainDmg:.5,chainKb:600,ultN:5,ultR:240,aim:.8,cut:.3};
const M=Math,live=g=>g.enemies.filter(e=>e.targetable),dist=(a,b)=>M.hypot(a.x-b.x,a.y-b.y),ang=(a,b)=>M.atan2(b.y-a.y,b.x-a.x);
function chain(g,h){window.__bronyaFx&&window.__bronyaFx.wave(g.fx,h.x,h.y,CFG.chainR);
 for(const e of live(g))if(dist(h,e)<=CFG.chainR+e.r)g.damageEnemy(e,h,CFG.chainDmg,CFG.chainKb,ang(h,e),true);
 g.camera.shake(3,.2);g.fx.damageNumber(h.x,h.y-30,"DORONG!","#4fe8c4",true)}
function ult(g,h){const list=live(g).filter(e=>dist(h,e)<=CFG.ultR).sort((a,b)=>dist(h,a)-dist(h,b)).slice(0,CFG.ultN);
 h.lock={t:CFG.aim,list};for(const e of list)window.__bronyaFx&&window.__bronyaFx.lock(g.fx,e,CFG.aim);
 g.fx.damageNumber(h.x,h.y-30,"BIDIK!","#4dffb4",true)}
function fire(h){const g=h.game;for(const e of h.lock.list){if(!e.targetable)continue;const a=ang(h,e);
  window.__bronyaFx&&window.__bronyaFx.shot(g.fx,h.x,h.y-6,e.x,e.y-6);
  if(e.immune){g.fx.damageNumber(e.x,e.y-30,"KEBAL","#c58cff");continue}
  e.takeDamage(M.max(1,M.round(e.maxHp*CFG.cut)),a,60)}
 h.lock=null;g.camera.shake(4,.3);g.hitStop=M.max(g.hitStop,.08)}
const iv=setInterval(()=>{const g=window.__hcGame;if(!g||!g.heroes||!g.heroes[0])return;clearInterval(iv);
 const H=Object.getPrototypeOf(g.heroes[0]).constructor.prototype,up=H.update;
 H.update=function(dt){const r=up.apply(this,arguments);
  if(this.id==="bronya"&&this.lock){if(this.dead||this.game.state==="dead")this.lock=null;
   else if(this.game.state==="playing"&&(this.lock.t-=dt)<=0)fire(this)}return r}},200);
/* dipakai Town Hub (hero.update tidak dipanggil di sana) */
function step(h,dt){if(h.lock&&(h.lock.t-=dt)<=0)fire(h)}
window.__bronyaKit={chain,ult,step,CFG};
})();
