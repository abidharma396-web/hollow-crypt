/* ===== maps/underground-water.js — AIR DI TAMBANG BAWAH TANAH (desain + interaksi) =====
   Lapisan KOSMETIK + INTERAKSI di atas interior tambang (maps/underground.js). Tidak mengubah labirin, collision, spawn, urat bijih, combat, atau save.
   DESAIN (digambar tiap frame di atas ruangan, hanya area kamera):
     · REMBESAN DINDING : ~17% dinding yang menghadap lorong meneteskan aliran air tipis berkilau (animasi mengalir turun), noda basah, & genangan kecil beriak di kaki dinding.
     · TETESAN          : ~10% dinding punya manik air di ujung stalaktit → membesar, jatuh, percikan & riak (+ bunyi "plink" halus bila dekat pemain).
     · AIR TERJUN MINI  : tirai air 3 tile di dinding terdekat dari pintu masuk, berkabut & berbuih, jatuh ke KOLAM HARAPAN.
     · KOLAM GUA        : di tiap ruang besar kolam bercahaya toska (gelombang, kaustik, pinggir batu, tetesan dari atap, riak saat pemain melewatinya).
   INTERAKSI (tombol H atau tombol di layar):
     · 💧 MINUM          : di kolam gua → pulihkan 20% HP hero aktif (jeda 40 dtk per kolam; tidak terpakai bila HP penuh).
     · 🪣 TAMPUNG AIR    : di rembesan dinding → tahan 2 dtk → Air Gua (item baru, pulihkan 12% HP) / kadang Lumut Cahaya / Embun Peri. Aliran mengering 50 dtk lalu mengalir lagi.
     · 🪙 LEMPAR KOIN    : di Kolam Harapan → bayar 10 gold (dompet lama) → hadiah acak (Air Gua, Lumut Cahaya, Embun Peri, Mutiara, Kristal) atau hanya riak.
   Layout dihitung ulang otomatis tiap labirin baru (regen). API: __undergroundMine.water = { seeps, pools, rescan(), drink(), validate() } */
HC.add(45.7,"underground-water",function(){
(()=>{"use strict";
const UG=window.__undergroundMine,TI=window.__townInterior,NV=window.__townNav,EV=()=>window.__townEnv;
if(!UG||!UG.room||!TI||!NV||UG.water){console.warn("[UGWater] prasyarat tidak lengkap");return}
const room=UG.room,ID=room.id,TAU=Math.PI*2,R=Math.round,F=Math.floor,hyp=Math.hypot,rd=Math.random;
const inMine=()=>!!(NV.inside&&NV.roomId===ID);
const hs=(x,y,s)=>{let h=(Math.imul(x+13,374761393)+Math.imul(y+7,668265263)+Math.imul(s+1,2246822519))>>>0;h=Math.imul(h^h>>>13,1274126177)>>>0;return((h^h>>>16)>>>0)/4294967296};
const CFG={drinkPct:.2,drinkCd:40,tapTime:2,tapDry:50,wishCost:10};
let SIG="",SEEPS=[],POOLS=[],CASC=null;const RP=[],PT=[];
/* ---------- pemindaian layout ---------- */
function scan(force){const M=UG.maze,g=room.grid,W=room.W,H=room.H,C=room.door.tx;const c0=M.chambers&&M.chambers[0];
 const sig=(M.seed||0)+":"+(M.chambers?M.chambers.length:0)+":"+(c0?c0.x+","+c0.y:"")+":"+(UG.nodes?UG.nodes.length:0);if(!force&&sig===SIG)return;SIG=sig;SEEPS=[];POOLS=[];CASC=null;RP.length=0;PT.length=0;
 const fl=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&g[y][x]===0,wl=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&g[y][x]===1;
 /* air terjun mini + kolam harapan: dinding 3 tile terdekat dari pintu dengan lantai bebas di bawahnya */
 let best=1e9;for(let y=3;y<H-4;y++)for(let x=2;x<W-6;x++){let ok=true;for(let i=0;i<3&&ok;i++)ok=wl(x+i,y)&&fl(x+i,y+1);if(!ok)continue;
  for(let i=-1;i<4&&ok;i++)for(let j=1;j<=2&&ok;j++)ok=fl(x+i,y+j);if(!ok)continue;const d=hyp(x+1-C,y-(H-2));if(d<best){best=d;CASC={x,y}}}
 if(CASC){POOLS.push({x:(CASC.x+1.5)*16,y:(CASC.y+2)*16,rx:34,ry:14,wish:true,cd:0,ph:.3})}
 else{const px=C+7,py=H-4;let ok=true;for(let i=-2;i<=2&&ok;i++)for(let j=-1;j<=0&&ok;j++)ok=fl(px+i,py+j);if(ok)POOLS.push({x:px*16+8,y:py*16,rx:34,ry:14,wish:true,cd:0,ph:.3})}
 /* kolam gua di ruang besar */
 for(const ch of M.chambers||[]){const cx=ch.x*16,cy=ch.y*16,rx=35,ry=14;let ok=true;
  for(let tx=F((cx-rx)/16);tx<=F((cx+rx)/16)&&ok;tx++)for(let ty=F((cy-ry)/16);ty<=F((cy+ry)/16)&&ok;ty++)ok=fl(tx,ty);
  if(ok&&!POOLS.some(p=>hyp(p.x-cx,p.y-cy)<70))POOLS.push({x:cx,y:cy,rx,ry,cd:0,ph:hs(F(ch.x),F(ch.y),3)*6})}
 /* rembesan & tetesan di dinding yang menghadap lorong */
 for(let y=2;y<H-2;y++)for(let x=1;x<W-1;x++){if(!(g[y][x]===1&&g[y+1][x]===0))continue;if(CASC&&y===CASC.y&&x>=CASC.x&&x<CASC.x+3)continue;
  const h=hs(x,y,1);if(h>.27)continue;const ph=hs(x,y,2);
  SEEPS.push({x,y,ox:3+F(hs(x,y,5)*10),ph,sp:hs(x,y,6),wide:hs(x,y,7)<.35,drop:h>.17,per:1.7+hs(x,y,8)*1.8,dry:0,last:0})}}
/* ---------- gambar ---------- */
function puddle(c,x,y,rx,t,ph){c.fillStyle="rgba(30,85,130,.55)";c.beginPath();c.ellipse(x,y,rx,rx*.38,0,0,TAU);c.fill();c.fillStyle="rgba(170,225,250,.28)";c.beginPath();c.ellipse(x-rx*.2,y-1,rx*.55,rx*.18,0,0,TAU);c.fill();
 const k=((t*.7+ph)%1);c.globalAlpha=(1-k)*.7;c.strokeStyle="#cfeeff";c.lineWidth=1;c.beginPath();c.ellipse(x,y,1+k*rx*.9,(1+k*rx*.9)*.38,0,0,TAU);c.stroke();c.globalAlpha=1}
function seep(c,s,t,u){const x0=s.x*16+s.ox,top=s.y*16,k=s.dry>0?.28:1;
 c.fillStyle="rgba(15,45,85,"+(.3*k)+")";c.fillRect(x0-2,top+3,5,13);
 if(s.drop){c.fillStyle="rgba(120,200,240,"+(.35*k)+")";c.fillRect(x0,top+7,1,8);
  const gx=x0,gy=top+15,fy=(s.y+1)*16+6,uu=((t+s.ph*s.per)%s.per);
  if(uu<.9&&s.dry<=0){const sz=uu>.55?2:1;c.fillStyle="#9fe0ff";c.fillRect(gx,gy,sz,sz);if(sz===2){c.fillStyle="#fff";c.fillRect(gx,gy,1,1)}}
  else if(uu<1.2&&s.dry<=0){const q=(uu-.9)/.3,y=gy+q*q*(fy-gy);c.fillStyle="#d8f4ff";c.fillRect(gx,R(y),1,3)}
  else if(uu<1.65&&s.dry<=0){const q=(uu-1.2)/.45;c.globalAlpha=1-q;c.strokeStyle="#d8f4ff";c.lineWidth=1;c.beginPath();c.ellipse(gx,fy,1+q*7,(1+q*7)*.38,0,0,TAU);c.stroke();c.fillStyle="#d8f4ff";c.fillRect(R(gx-2-q*3),R(fy-2-q*3),1,1);c.fillRect(R(gx+2+q*3),R(fy-2-q*3),1,1);c.globalAlpha=1}
  puddle(c,gx,fy-1,4,t,s.ph)}
 else{for(let y=top+3;y<top+16;y++){const v=Math.sin((y-t*(14+s.sp*6))*.9+s.ph*6)*.5+.5;c.fillStyle=v>.72?"#e6fbff":v>.38?"#8fdcff":"#2f93c4";c.globalAlpha=.9*k;c.fillRect(x0,y,1,1);if(s.wide)c.fillRect(x0+1,y,1,1)}
  c.globalAlpha=1;c.fillStyle="#bfe8f8";c.fillRect(x0-1,top+3,3,1);puddle(c,x0,(s.y+1)*16+4,s.wide?7:5,t,s.ph)}}
function cascade(c,K,t,g){const X=K.x*16,Y=(K.y-(g[K.y-1]&&g[K.y-1][K.x]===1?1:0))*16+6,B=K.y*16+16;
 c.fillStyle="rgba(15,45,85,.35)";c.fillRect(X-2,Y,52,B-Y);
 for(let px=X+2;px<X+46;px+=2){const sw=Math.sin(px*1.7)*.5+.5;for(let y=Y;y<B;y++){const v=Math.sin((y-t*(34+sw*12))*.55+px*.9)*.5+.5;c.fillStyle=v>.7?"#effcff":v>.35?"#9fe3ff":"#3a9fcf";c.globalAlpha=.88;c.fillRect(px,y,2,1)}}
 c.globalAlpha=1;c.fillStyle="#d8f4ff";c.fillRect(X+1,Y,46,1);
 for(let i=0;i<10;i++){const fx=X+3+((i*4.7+t*6)%42),fy=B-1-Math.abs(Math.sin(t*5+i))*2;c.fillStyle="rgba(255,255,255,.8)";c.fillRect(R(fx),R(fy),2,1)}}
function pool(c,p,t){c.save();c.beginPath();c.ellipse(p.x,p.y,p.rx,p.ry,0,0,TAU);c.clip();
 const gr=c.createRadialGradient(p.x,p.y,2,p.x,p.y,p.rx);gr.addColorStop(0,"rgba(30,140,170,.78)");gr.addColorStop(1,"rgba(12,60,100,.82)");c.fillStyle=gr;c.fillRect(p.x-p.rx,p.y-p.ry,p.rx*2,p.ry*2);
 for(let k=0;k<4;k++){const y=p.y-p.ry+(k+.6)*(p.ry*2/4)+Math.sin(t*1.3+k+p.ph)*.8,w=p.rx*(.55+.25*Math.sin(t*.6+k*2));c.strokeStyle="rgba(170,235,255,"+(.18+.1*Math.sin(t+k))+")";c.lineWidth=1;c.beginPath();c.moveTo(p.x-w+Math.sin(t*.8+k)*5,y);c.lineTo(p.x+w+Math.sin(t*.8+k)*5,y);c.stroke()}
 for(let i=0;i<9;i++){const x=p.x+Math.sin(t*.55+i*2.3+p.ph)*p.rx*.75,y=p.y+Math.cos(t*.7+i*1.7)*p.ry*.6;c.fillStyle="rgba(225,252,255,"+(.25+.35*Math.max(0,Math.sin(t*2+i*3)))+")";c.fillRect(R(x),R(y),1,1)}
 if(p.wish)for(let i=0;i<5;i++){const x=p.x-p.rx*.55+i*p.rx*.28+((i*7)%5),y=p.y+((i*5)%7)-3;if(Math.sin(t*2.2+i*4)>.2){c.fillStyle="#ffd34a";c.fillRect(x,y,2,1)}}
 c.restore();c.strokeStyle="rgba(200,238,255,.38)";c.lineWidth=1;c.beginPath();c.ellipse(p.x,p.y,p.rx,p.ry,0,0,TAU);c.stroke();
 for(let i=0;i<16;i++){const a=i/16*TAU+p.ph,x=p.x+Math.cos(a)*(p.rx+1),y=p.y+Math.sin(a)*(p.ry+1);if(hs(i,F(p.x),9)<.55){c.fillStyle=i%2?"#6b6578":"#8a8498";c.fillRect(R(x)-1,R(y)-1,3,2)}}
 /* tetes dari atap */const u=((t+p.ph)%2.6);if(u<.55){const y=p.y-p.ry-22+(u/.55)*(22);c.fillStyle="#d8f4ff";c.fillRect(R(p.x+p.rx*.3),R(y),1,3)}else if(u<1.05){const q=(u-.55)/.5;c.globalAlpha=1-q;c.strokeStyle="#d8f4ff";c.beginPath();c.ellipse(p.x+p.rx*.3,p.y-2,2+q*10,(2+q*10)*.38,0,0,TAU);c.stroke();c.globalAlpha=1}}
function drawWater(ctx,t){scan();const E=EV(),cm=NV.state&&NV.state.cam,cc=E&&E.ctx.canvas;let vx=0,vy=0,vx1=room.W*16,vy1=room.H*16;
 if(cm&&cc){vx=F(cm.x-24);vy=F(cm.y-24);vx1=Math.ceil(cm.x+cc.width+24);vy1=Math.ceil(cm.y+cc.height+24)}
 const vis=(x,y,m)=>x>vx-m&&x<vx1+m&&y>vy-m&&y<vy1+m,g=room.grid;ctx.save();ctx.imageSmoothingEnabled=false;
 for(const s of SEEPS){if(vis(s.x*16+8,s.y*16+8,24))seep(ctx,s,t)}
 if(CASC&&vis(CASC.x*16+24,CASC.y*16,40))cascade(ctx,CASC,t,g);
 for(const p of POOLS)if(vis(p.x,p.y,p.rx+8))pool(ctx,p,t);
 for(const r of RP){const k=r.t/r.d;ctx.globalAlpha=(1-k)*.8;ctx.strokeStyle="#e4f6ff";ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(r.x,r.y,1+k*r.mx,(1+k*r.mx)*.4,0,0,TAU);ctx.stroke()}ctx.globalAlpha=1;
 for(const q of PT){ctx.globalAlpha=Math.min(1,q.l*3);ctx.fillStyle=q.c;ctx.fillRect(R(q.x),R(q.y),1,1)}ctx.globalAlpha=1;
 ctx.globalCompositeOperation="lighter";
 for(const p of POOLS)if(vis(p.x,p.y,p.rx+30)){const gr=ctx.createRadialGradient(p.x,p.y,2,p.x,p.y,p.rx*1.5);gr.addColorStop(0,"rgba(80,210,240,"+(.16+.04*Math.sin(t*1.7+p.ph))+")");gr.addColorStop(1,"rgba(80,210,240,0)");ctx.fillStyle=gr;ctx.fillRect(p.x-p.rx*1.5,p.y-p.rx*1.5,p.rx*3,p.rx*3)}
 if(CASC){const mx=CASC.x*16+24,my=CASC.y*16+14;for(let i=0;i<6;i++){const q=((t*.5+i/6)%1);ctx.fillStyle="rgba(190,235,255,"+(.16*(1-q))+")";ctx.beginPath();ctx.arc(mx+Math.sin(i*5+t)*14,my-q*18,4+q*5,0,TAU);ctx.fill()}}
 ctx.restore()}
const r0=TI.render;TI.render=function(ctx,id,o){const r=r0.apply(this,arguments);if(id===ID){try{drawWater(ctx,(o&&o.t)||0)}catch(e){console.error("[UGWater]",e)}}return r};
/* ---------- audio: plink halus ---------- */
let AC=null;const wake=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){}};for(const ev of["pointerdown","keydown","touchend"])addEventListener(ev,wake,true);
function plink(v,f){if(!AC||AC.state!=="running"||v<.01)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type="sine";o.frequency.setValueAtTime(f||1500,t);o.frequency.exponentialRampToValueAtTime((f||1500)*.6,t+.09);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(1e-4,t+.12);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.14)}
/* ---------- interaksi ---------- */
let btn=null,tbx=null,cssOn=false,TAP=null,wcd=0;
function css(){if(cssOn)return;cssOn=true;const s=document.createElement("style");s.textContent="#ugw-act{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 252px);z-index:100040;display:none;min-width:190px;padding:7px 14px 9px;font:800 12px ui-monospace,Menlo,monospace;background:#1f5a7a;color:#e6fbff;border:2px solid #8fdcff;border-radius:6px;box-shadow:0 3px 0 #0b2f44;cursor:pointer;touch-action:manipulation;overflow:hidden}#ugw-act i{position:absolute;left:0;bottom:0;height:3px;width:0;background:#e6fbff}#ugw-t{position:fixed;left:50%;transform:translateX(-50%);top:calc(max(14px,env(safe-area-inset-top)) + 140px);z-index:100062;pointer-events:none;font:700 11px ui-monospace,Menlo,monospace;color:#d8f4ff;background:rgba(10,30,50,.92);border:1px solid #3a9fcf;border-radius:4px;padding:3px 9px;opacity:0;transition:opacity .2s}";document.head.appendChild(s)}
function toast(m){css();if(!tbx||!tbx.isConnected){tbx=document.createElement("div");tbx.id="ugw-t";document.body.appendChild(tbx)}tbx.textContent=m;tbx.style.opacity="1";clearTimeout(tbx.__t);tbx.__t=setTimeout(()=>{tbx.style.opacity="0"},2600)}
function ensureBtn(){css();if(btn&&btn.isConnected)return;btn=document.createElement("button");btn.id="ugw-act";btn.type="button";btn.innerHTML="<span></span><i></i>";document.body.appendChild(btn);btn.addEventListener("click",act);for(const ev of["pointerdown","pointerup","touchstart"])btn.addEventListener(ev,e=>e.stopPropagation())}
const IT=()=>window.__townItems,WL=()=>window.__wallet,TC=()=>window.__townCombat&&window.__townCombat.state;
function ripple(x,y,mx){RP.push({x,y,mx:mx||9,t:0,d:.7})}
function sparks(x,y,n,col){for(let i=0;i<n;i++)PT.push({x:x+(rd()-.5)*8,y:y+(rd()-.5)*4,vx:(rd()-.5)*40,vy:-18-rd()*30,l:.5+rd()*.4,c:col||"#cfeeff"})}
function near(){const E=EV();if(!E)return null;const S=E.ST;
 for(const p of POOLS){const dx=(S.x-p.x)/(p.rx+14),dy=(S.y-4-p.y)/(p.ry+12);if(dx*dx+dy*dy<1)return{k:p.wish?"wish":"pool",p}}
 let b=null,bd=22;for(const s of SEEPS){const d=hyp(S.x-(s.x*16+s.ox),S.y-((s.y+1)*16+2));if(d<bd){bd=d;b=s}}return b?{k:"seep",s:b}:null}
function give(id,n){const I=IT();if(I&&I.add)try{return I.add(id,n,"cave")}catch(e){}return 0}
function drink(p){if(p.cd>0){toast("\uD83D\uDCA7 Kolam masih keruh ("+Math.ceil(p.cd)+" dtk)");return false}const C=TC();
 if(!C||!(C.maxHp>0)){toast("Tidak ada hero aktif untuk minum.");return false}if(C.hp>=C.maxHp){toast("HP sudah penuh.");return false}
 const add=Math.round(C.maxHp*CFG.drinkPct),before=C.hp;C.hp=Math.min(C.maxHp,C.hp+add);p.cd=CFG.drinkCd;ripple(p.x+(rd()-.5)*20,p.y,12);sparks(p.x,p.y-4,10);plink(.05,1200);
 toast("\uD83D\uDCA7 Air gua yang dingin: +"+Math.round(C.hp-before)+" HP");if(rd()<.06&&give("fairy_dew",1))toast("\u2728 Setetes Embun Peri ikut terambil!");return true}
function wish(p){if(wcd>0)return;const W=WL();if(!W||typeof W.get!=="function"){toast("Dompet tidak tersedia.");return}
 if(W.get()<CFG.wishCost){toast("\uD83E\uDE99 Butuh "+CFG.wishCost+" gold untuk melempar koin.");return}W.set(W.get()-CFG.wishCost);wcd=1.2;
 ripple(p.x,p.y,24);ripple(p.x+6,p.y-2,14);sparks(p.x,p.y-6,14,"#ffd34a");plink(.06,1800);
 const r=rd();let res=null;if(r<.45)res=null;else if(r<.67)res=["cave_water",2,"Air Gua \u00d72"];else if(r<.82)res=["glow_moss",1,"Lumut Cahaya"];else if(r<.92)res=["fairy_dew",1,"Embun Peri"];else if(r<.97)res=["pearl",1,"Mutiara"];else res=["crystal",1,"Kristal"];
 if(!res)toast("\uD83E\uDE99 Koin tenggelam... riak air tenang saja.");else{give(res[0],res[1]);toast("\uD83C\uDF1F Kolam Harapan menjawab: "+res[2]+"!");sparks(p.x,p.y-8,16,"#bafff0")}}
function startTap(s){if(TAP)return;if(s.dry>0){toast("\uD83C\uDF31 Aliran sedang mengering ("+Math.ceil(s.dry)+" dtk)");return}TAP={s,t:CFG.tapTime}}
function finishTap(){const s=TAP.s;TAP=null;s.dry=CFG.tapDry;const r=rd();let id="cave_water",n=1+(rd()<.3?1:0),nm="Air Gua";if(r>.94){id="fairy_dew";n=1;nm="Embun Peri"}else if(r>.8){id="glow_moss";n=1;nm="Lumut Cahaya"}
 give(id,n);const x=s.x*16+s.ox,y=(s.y+1)*16+4;ripple(x,y,10);sparks(x,y-4,8);plink(.05,1300);toast("\uD83E\uDEA3 Menampung "+nm+" \u00d7"+n)}
function act(){if(!inMine()||NV.locked)return;const t=near();if(!t)return;if(t.k==="pool")drink(t.p);else if(t.k==="wish")wish(t.p);else if(t.k==="seep")startTap(t.s)}
addEventListener("keydown",e=>{if(e.code!=="KeyH"||e.repeat||/INPUT|TEXTAREA/.test((e.target||{}).tagName||""))return;if(inMine()){e.preventDefault();act()}},true);
/* ---------- tick ---------- */
let lastStep=0;
function tick(dt){const E=EV(),inside=inMine()&&E&&E.running;if(!inside){TAP=null;if(btn)btn.style.display="none";return}scan();const S=E.ST,t=performance.now()/1000;
 for(const p of POOLS)if(p.cd>0)p.cd=Math.max(0,p.cd-dt);for(const s of SEEPS)if(s.dry>0)s.dry=Math.max(0,s.dry-dt);if(wcd>0)wcd-=dt;
 for(let i=RP.length-1;i>=0;i--){RP[i].t+=dt;if(RP[i].t>=RP[i].d)RP.splice(i,1)}for(let i=PT.length-1;i>=0;i--){const q=PT[i];q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=120*dt;q.l-=dt;if(q.l<=0)PT.splice(i,1)}
 /* bunyi & riak tetesan di dekat pemain */
 for(const s of SEEPS){if(!s.drop||s.dry>0)continue;const gx=s.x*16+s.ox,gy=(s.y+1)*16+6;if(Math.abs(gx-S.x)>150||Math.abs(gy-S.y)>110)continue;
  const u=((t+s.ph*s.per)%s.per);if(s.last<1.2&&u>=1.2){const d=hyp(gx-S.x,gy-S.y);plink(Math.max(0,.035*(1-d/150)),1300+s.sp*600);ripple(gx,gy,7)}s.last=u}
 /* langkah di air: riak & percikan saat melintasi kolam / genangan */
 if(t-lastStep>.22){for(const p of POOLS){const dx=(S.x-p.x)/p.rx,dy=(S.y-4-p.y)/p.ry;if(dx*dx+dy*dy<1.05&&(Math.abs(S.x-(S.__lx||S.x))+Math.abs(S.y-(S.__ly||S.y)))>.3){lastStep=t;ripple(S.x,S.y-2,9);sparks(S.x,S.y-3,2);break}}}
 S.__lx=S.x;S.__ly=S.y;
 /* tombol */
 ensureBtn();const tg=NV.locked?null:near();let show=false,txt="",pr=0;
 if(TAP){const s=TAP.s,d=hyp(S.x-(s.x*16+s.ox),S.y-((s.y+1)*16+2));if(NV.locked||d>34){TAP=null;toast("\uD83E\uDEA3 Dibatalkan (terlalu jauh).")}else{TAP.t-=dt;show=true;txt="menampung air... "+Math.ceil(TAP.t)+"s";pr=1-TAP.t/CFG.tapTime;if(TAP.t<=0)finishTap()}}
 else if(tg){show=true;if(tg.k==="pool")txt=tg.p.cd>0?"\uD83D\uDCA7 KOLAM KERUH ("+Math.ceil(tg.p.cd)+"s)":"\uD83D\uDCA7 MINUM AIR GUA  [H]";else if(tg.k==="wish")txt="\uD83E\uDE99 LEMPAR KOIN ("+CFG.wishCost+"g)  [H]";else txt=tg.s.dry>0?"\uD83C\uDF31 MENGERING ("+Math.ceil(tg.s.dry)+"s)":"\uD83E\uDEA3 TAMPUNG AIR  [H]"}
 btn.style.display=show?"block":"none";if(show){btn.firstChild.textContent=txt;btn.lastChild.style.width=100*pr+"%"}}
const fr0=NV.frame;NV.frame=function(dt,t){const r=fr0.apply(this,arguments);try{tick(dt)}catch(e){console.error("[UGWater]",e)}return r};
UG.water={get seeps(){return SEEPS},get pools(){return POOLS},get cascade(){return CASC},cfg:CFG,rescan(){scan(true);return{seeps:SEEPS.length,pools:POOLS.length,cascade:!!CASC}},drink:()=>{const t=near();return t&&t.p?drink(t.p):false},
 validate(){const o={ok:true,issues:[]};scan();if(!SEEPS.length){o.ok=false;o.issues.push("tidak ada rembesan dinding")}if(!POOLS.length){o.ok=false;o.issues.push("tidak ada kolam")}
  const g=room.grid;for(const p of POOLS){if(g[F(p.y/16)]&&g[F(p.y/16)][F(p.x/16)]!==0){o.ok=false;o.issues.push("kolam di atas tile padat")}}o.seeps=SEEPS.length;o.pools=POOLS.length;o.cascade=!!CASC;return o},version:"1"};
})();
});
