/* ===== seele-kit.js — kit Seele (Dungeon): Skill = lari cepat + sergap sabit · Chain = sama dengan Skill · Ult = pusaran sabit penyedot */
(()=>{"use strict";
const CFG={sprint:2.5,speed:1.9,range:80,leap:.14,hitR:26,dmg:3,
 ultDur:1.8,pullR:130,pull:95,tick:.22,tickDmg:.7,endR:60,endDmg:3.5};
const M=Math,live=g=>g.enemies.filter(e=>e.targetable),dist=(a,b)=>M.hypot(a.x-b.x,a.y-b.y),ang=(a,b)=>M.atan2(b.y-a.y,b.x-a.x);
function skill(g,h){h.sk={t:CFG.sprint,leap:0,tg:null};h.dashT=0;h.dashKind="";
 g.fx.damageNumber(h.x,h.y-26,"SERGAP!","#b36cff",true)}
function ult(g,h){h.sk=null;h.vortex={t:CFG.ultDur,tick:0};h.invuln=M.max(h.invuln,CFG.ultDur+.2);
 g.fx.damageNumber(h.x,h.y-30,"PUSARAN SABIT!","#b36cff",true)}
function strike(g,h,a){
 for(const e of live(g))if(dist(h,e)<=CFG.hitR+e.r)g.damageEnemy(e,h,CFG.dmg,150,a);
 g.fx.slash(h.x+M.cos(a)*8,h.y-6+M.sin(a)*8,a,26,3.4,"#8b4dff",4);g.camera.shake(3,.15);g.hitStop=M.max(g.hitStop,.06)}
function tickSkill(h,dt){const g=h.game,s=h.sk;
 if(s.leap>0){const e=s.tg,k=M.min(1,dt/s.leap),a=ang(h,e);
  h.x+=(e.x-M.cos(a)*(e.r+4)-h.x)*k;h.y+=(e.y-M.sin(a)*(e.r+4)-h.y)*k;
  h.aim=a;h.faceRight=M.cos(a)>=0;h.slashA=a;s.leap-=dt;
  if(s.leap<=0){h.sk=null;h.swing=.22;strike(g,h,a)}return}
 s.t-=dt;if(s.t<=0){h.sk=null;return}
 let best=null,d=CFG.range;for(const e of live(g)){const k=dist(h,e);if(k<d){d=k;best=e}}
 if(best){s.tg=best;s.leap=CFG.leap;h.invuln=M.max(h.invuln,.35)}
 else if(M.random()<dt*25)g.fx.burst(h.x,h.y-4,"#8a6cff",1)}
function tickVortex(h,dt){const g=h.game,v=h.vortex;v.t-=dt;v.tick-=dt;h.atkState=null;
 const hit=v.tick<=0;if(hit)v.tick=CFG.tick;
 for(const e of live(g)){const d=dist(h,e);if(d>CFG.pullR)continue;
  const m=M.min(M.max(0,d-e.r-6),CFG.pull*dt*(e.boss||e.isBoss?.2:1)),a=ang(e,h);e.x+=M.cos(a)*m;e.y+=M.sin(a)*m;
  if(hit&&d<CFG.endR+e.r)g.damageEnemy(e,h,CFG.tickDmg,0,a+M.PI)}
 if(v.t<=0){h.vortex=null;for(const e of live(g))if(dist(h,e)<=CFG.endR+e.r)g.damageEnemy(e,h,CFG.endDmg,220,ang(h,e));
  g.fx.ring(h.x,h.y,"#3d7bff",CFG.endR,.5);g.camera.shake(4,.3)}}
const iv=setInterval(()=>{const g=window.__hcGame;if(!g||!g.heroes||!g.heroes[0])return;clearInterval(iv);
 const H=Object.getPrototypeOf(g.heroes[0]).constructor.prototype,rush=H.skillRush,up=H.update;
 H.skillRush=function(t){if(this.id!=="seele")return rush.apply(this,arguments);skill(this.game,this)};
 H.update=function(dt){if(this.id!=="seele")return up.apply(this,arguments);
  if(this.dead||this.game.state!=="playing"){this.sk=this.vortex=null;return up.apply(this,arguments)}
  const sp=this.speed;if(this.vortex)this.speed=0;else if(this.sk)this.speed=sp*CFG.speed;
  try{return up.apply(this,arguments)}finally{this.speed=sp;this.swing=M.max(0,(this.swing||0)-dt);
   if(this.vortex)tickVortex(this,dt);else if(this.sk)tickSkill(this,dt)}};
},200);
/* dipakai Town Hub: di sana hero.update tidak dipanggil, jadi timer skill/ult dijalankan lewat step() */
function step(h,dt){h.swing=M.max(0,(h.swing||0)-dt);if(h.vortex)tickVortex(h,dt);else if(h.sk)tickSkill(h,dt)}
window.__seeleKit={skill,chain:skill,ult,step,CFG};
})();
