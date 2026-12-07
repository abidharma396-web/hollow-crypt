/* ===== maps/forest.js — Hutan Dalam =====
   Dipecah dari HollowCrypt_TownHub_Phase53_DeepForest.html. Nomor blok = urutan eksekusi asli. */

/* >>> blok #87 [town-deepforest] */
HC.add(87,"town-deepforest",function(){
/* ===== TOWN HUB — PHASE 53: HUTAN DALAM (ambience) =====
   Area baru di selatan peta (peta diperpanjang 80 -> 100 tile; area dibangun di buildLayout: jalur tanah, pohon rapat, 5 petak terbuka (glade), jembatan
   "Jembatan Hutan Dalam", banyak herbal/jamur/bunga/beri). Modul ini hanya menambah suasana:
     · banner "🌲 HUTAN DALAM" saat masuk  · bayangan kanopi (lebih teduh, tepi halus)  · cahaya matahari menembus daun + kunang-kunang di dalam hutan
   API: window.__townDeepForest = { rect, inside(), state } */
(()=>{"use strict";
const NV=window.__townNav,EV=()=>window.__townEnv;let FR=null;
if(!NV||window.__townDeepForest){console.warn("[DeepForest] prasyarat tidak lengkap");return}
const R=Math.round,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rd=Math.random,sin=Math.sin;
const S={inside:false,t:0,banner:0,motes:[]};
const init=()=>{FR=window.__forestRect;if(!FR)return false;for(let i=0;i<46;i++)S.motes.push({x:FR.x0+rd()*(FR.x1-FR.x0),y:FR.y0+rd()*(FR.y1-FR.y0),ph:rd()*9,sp:.3+rd()*.6,k:rd()<.45?"fly":"dust"});window.__townDeepForest.rect=FR;return true};
const inside=(x,y)=>x>=FR.x0&&x<=FR.x1&&y>=FR.y0&&y<=FR.y1;
function banner(show){let el=document.getElementById("df-banner");if(!el){const st=document.createElement("style");st.textContent="#df-banner{position:fixed;left:50%;top:calc(max(14px,env(safe-area-inset-top)) + 70px);transform:translateX(-50%);z-index:100003;font:800 14px/1.2 ui-monospace,Menlo,monospace;color:#d9ffc8;letter-spacing:2px;text-shadow:2px 2px 0 #0b2a12;background:rgba(10,36,18,.88);border:3px solid #0b2a12;box-shadow:0 0 0 2px #6fbf5a;padding:8px 18px;pointer-events:none;opacity:0;transition:opacity .6s}#df-banner small{display:block;font-size:9px;letter-spacing:1px;color:#9fd88f;margin-top:3px}";document.head.appendChild(st);
  el=document.createElement("div");el.id="df-banner";el.innerHTML="🌲 HUTAN DALAM<small>herbal · jamur · bunga · buah beri</small>";document.body.appendChild(el)}
 el.style.opacity=show?"1":"0"}
let last=performance.now();
const ov0=NV.overlay;NV.overlay=function(){const E=EV();try{const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
 if(!FR&&!init())return ov0.apply(this,arguments);
 if(E&&E.running&&E.ctx&&!NV.inside){const P=E.ST,c=E.ctx,ox=R(P.cx),oy=R(P.cy),vw=c.canvas.width,vh=c.canvas.height;S.t+=dt;
  const ins=inside(P.x,P.y);if(ins!==S.inside){S.inside=ins;if(ins){S.banner=3.2;banner(true)}}
  if(S.banner>0){S.banner-=dt;if(S.banner<=0)banner(false)}
  /* intensitas naungan: halus di tepi utara */
  const x0=FR.x0-ox,y0=FR.y0-oy,x1=FR.x1-ox,y1=FR.y1-oy;
  if(x1>0&&y1>0&&x0<vw&&y0<vh){c.save();c.setTransform(1,0,0,1,0,0);
   const a=.2,fade=56,g=c.createLinearGradient(0,y0,0,y0+fade);g.addColorStop(0,"rgba(6,30,14,0)");g.addColorStop(1,"rgba(6,30,14,"+a+")");
   c.fillStyle=g;c.fillRect(Math.max(0,x0),Math.max(0,y0),Math.min(vw,x1)-Math.max(0,x0),Math.min(fade,Math.max(0,y1-y0)));
   c.fillStyle="rgba(6,30,14,"+a+")";const ys=Math.max(0,y0+fade),ye=Math.min(vh,y1);if(ye>ys)c.fillRect(Math.max(0,x0),ys,Math.min(vw,x1)-Math.max(0,x0),ye-ys);
   /* berkas cahaya */
   c.globalCompositeOperation="lighter";
   for(let k=0;k<9;k++){const bx=FR.x0+((k*977+130)%(FR.x1-FR.x0)),by=FR.y0+((k*431+40)%(FR.y1-FR.y0-60)),sx=bx-ox,sy=by-oy;if(sx<-40||sx>vw+40||sy<-80||sy>vh+10)continue;
    const al=.05+.03*sin(S.t*.7+k*1.7);c.fillStyle="rgba(255,244,190,"+al+")";c.beginPath();c.moveTo(sx,sy);c.lineTo(sx+10,sy);c.lineTo(sx+34,sy+70);c.lineTo(sx+20,sy+70);c.closePath();c.fill()}
   /* kunang-kunang & debu cahaya */
   for(const m of S.motes){m.x+=sin(S.t*m.sp+m.ph)*6*dt;m.y+=Math.cos(S.t*m.sp*.8+m.ph)*4*dt;const sx=m.x-ox,sy=m.y-oy;if(sx<-4||sx>vw+4||sy<-4||sy>vh+4)continue;
    const tw=.5+.5*sin(S.t*(m.k==="fly"?3:1.3)+m.ph*3);
    if(m.k==="fly"){c.fillStyle="rgba(200,255,120,"+(.2+.5*tw)+")";c.fillRect(R(sx),R(sy),2,2);c.fillStyle="rgba(200,255,120,"+(.08*tw)+")";c.fillRect(R(sx)-2,R(sy)-2,6,6)}
    else{c.fillStyle="rgba(255,250,210,"+(.15+.25*tw)+")";c.fillRect(R(sx),R(sy),1,1)}}
   c.restore()}}}catch(e){console.error("[DeepForest]",e)}
 return ov0.apply(this,arguments)};
window.__townDeepForest={rect:null,inside:()=>S.inside,state:S};
})();
});
