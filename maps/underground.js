/* ===== maps/underground.js — Tambang Bawah Tanah (Underground Mine) =====
   Map baru: goa tambang di Town Hub (timur laut, di tepi lahan kosong dekat Jalur Hutan Timur). Masuk lewat pintu goa
   (berjalan ke mulut goa lalu tekan ↑ / W — sama seperti masuk bangunan lain). Di dalam: jaringan terowongan + 9 ruang
   (Aula Masuk, Aula Utama, Galeri Barat/Timur, Ruang Dalam Utara, kantong NW/NE/SW/SE) penuh urat batu, batu bara,
   bijih besi, bijih tembaga, bijih emas, kristal, dan mineral langka, ditambah peti harta & perlengkapan tambang.
   Menambang: dekati urat bijih → tombol "⛏ TAMBANG" (atau tekan G) → tunggu bar selesai → item masuk tas (__townItems.add).
   Urat yang sudah ditambang menjadi puing dan tumbuh lagi setelah beberapa menit.
   Dipasang lewat dua blok:  #41.9 [underground-exterior]  (kanvas mulut goa, dipakai buildLayout kota)
                             #45.5 [underground-mine]      (ruangan __townInterior.ROOMS.underground_mine + mining)
   Pintu goa = bangunan "cave" di kota (maps/town.js: bld("cave",…)); navigasi masuk/keluar memakai modul town-navigation.
   API: window.__undergroundMine = { exterior(), room, nodes, validate(), enter(), state } */

/* >>> blok #41.9 [underground-exterior] */
HC.add(41.9,"underground-exterior",function(){
(()=>{"use strict";
const UG=window.__undergroundMine=window.__undergroundMine||{};
const mul=a=>()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
/* Mulut goa 112x80 px (7x5 tile): gundukan batu, bingkai kayu penyangga, papan "TAMBANG", rel, lentera, tumpukan bijih. */
UG.exterior=function(){
 const W=112,H=80,cv=document.createElement("canvas");cv.width=W;cv.height=H;
 const x=cv.getContext("2d");x.imageSmoothingEnabled=false;const rn=mul(4242);
 const P=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a|0,b|0,w|0,h|0)};
 /* siluet gundukan */
 const top=[];for(let i=0;i<W;i++){const t=(i+.5)/W,dome=Math.pow(Math.sin(Math.PI*t),.7);top[i]=Math.max(4,Math.round(5+(1-dome)*36+(Math.sin(i*.9)+Math.sin(i*.37+2))*1.6))}
 for(let i=0;i<W;i++)for(let j=top[i];j<H;j++){const d=j-top[i];let col;
  if(d===0)col="#2b2433";else if(d<=2)col="#a49cb2";else if(d<=4)col="#8d859c";
  else{const r=rn();col=r<.12?"#6c6479":r<.2?"#9a92a8":r<.26?"#5d5569":"#7f7790"}
  if(j>H-9)col=rn()<.5?"#5a5266":"#4f485b";
  P(i,j,1,1,col)}
 for(let i=1;i<W;i++){const a=top[i-1],b=top[i];if(a!==b){const y0=Math.min(a,b),y1=Math.max(a,b);P(a>b?i:i-1,y0,1,y1-y0+1,"#2b2433")}}
 /* lapisan & retakan */
 for(let k=0;k<9;k++){const y=14+((rn()*52)|0),x0=((rn()*W)|0),len=6+((rn()*16)|0);for(let i=x0;i<Math.min(W,x0+len);i++)if(y>top[i]+5)P(i,y,1,1,"#4f485b")}
 for(let k=0;k<7;k++){let cx=6+((rn()*100)|0),cy=18+((rn()*40)|0);for(let s=0;s<5;s++){const nx=cx+((rn()*5)|0)-2,ny=cy+1+((rn()*3)|0);if(cy>top[Math.min(W-1,Math.max(0,cx))]+5)P(cx,cy,1,1,"#3a3342");cx=nx;cy=ny}}
 /* rumput di puncak */
 for(let i=2;i<W-2;i++)if(rn()<.16&&top[i]<36){P(i,top[i]-1,1,2,"#5da04a");if(rn()<.5)P(i+1,top[i]-1,1,1,"#3f7d38")}
 /* kilau bijih tertanam di batu */
 for(const[a,b,c]of[[22,46,"#6fe0ff"],[90,50,"#ffd34a"],[30,30,"#ffd34a"],[82,30,"#6fe0ff"],[14,58,"#e0883a"],[98,60,"#d27bff"],[64,24,"#6fe0ff"]]){if(b>top[a]+4){P(a,b,2,2,c);P(a,b,1,1,"#ffffff")}}
 /* rongga goa */
 const ox0=40,ox1=72,oy0=44;
 for(let j=oy0;j<H;j++){const k=(j-oy0)/(H-oy0),g=Math.round(5+k*16);P(ox0,j,ox1-ox0,1,"rgb("+g+","+(g-2)+","+(g+7)+")")}
 const gl=x.createRadialGradient(56,60,1,56,60,16);gl.addColorStop(0,"rgba(255,170,80,.22)");gl.addColorStop(1,"rgba(255,170,80,0)");x.fillStyle=gl;x.fillRect(ox0,oy0,ox1-ox0,H-oy0);
 for(let y=58;y<H;y++){const t=(y-58)/21,xl=Math.round(52-6*t),xr=Math.round(60+6*t);P(xl,y,1,1,"#a8a0b6");P(xr,y,1,1,"#a8a0b6");P(xl+1,y,1,1,"#3a3342");P(xr-1,y,1,1,"#3a3342")}
 for(const y of[60,64,69,75])P(Math.round(52-6*((y-58)/21))-1,y,Math.round(8+12*((y-58)/21))+3,1,"#5a3b21");
 /* bingkai penyangga kayu */
 P(36,44,5,36,"#6a4524");P(36,44,1,36,"#8a5d31");P(40,44,1,36,"#4a2f17");
 P(72,44,5,36,"#6a4524");P(72,44,1,36,"#8a5d31");P(76,44,1,36,"#4a2f17");
 P(33,39,46,6,"#7a4f28");P(33,39,46,1,"#a06a36");P(33,44,46,1,"#3f2812");P(33,39,1,6,"#3f2812");P(78,39,1,6,"#3f2812");
 for(let k=0;k<7;k++){P(41+k,52-k,2,1,"#5a3a1c");P(70-k,52-k,2,1,"#5a3a1c")}
 for(const[a,b]of[[37,48],[37,66],[74,48],[74,66],[38,41],[74,41]])P(a,b,1,1,"#c7b27a");
 /* papan nama */
 P(41,26,31,12,"#2f1d0e");P(42,27,29,10,"#5a3b21");P(42,27,29,1,"#7a5230");for(const y of[31,34])P(42,y,29,1,"#4a3019");
 P(44,37,1,3,"#8a8498");P(68,37,1,3,"#8a8498");
 x.font="bold 7px monospace";x.textAlign="center";x.textBaseline="alphabetic";x.fillStyle="#1d1006";x.fillText("TAMBANG",57,35);x.fillStyle="#f2dfae";x.fillText("TAMBANG",56,34);
 /* lentera */
 for(const lx of[30,78]){P(lx+2,40,1,7,"#6b6b72");P(lx,47,5,7,"#2b2b2f");P(lx+1,48,3,5,"#ffd36a");P(lx+2,48,1,2,"#fff3b8");
  const g2=x.createRadialGradient(lx+2.5,50.5,1,lx+2.5,50.5,12);g2.addColorStop(0,"rgba(255,200,90,.38)");g2.addColorStop(1,"rgba(255,200,90,0)");x.fillStyle=g2;x.fillRect(lx-10,38,25,25)}
 /* tumpukan bijih (kanan) */
 const chunk=(cx,cy,r,col,hi,dk)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+1)P(cx+i,cy+j,1,1,(i+j<-r*.4)?hi:(i+j>r*.5)?dk:col);P(cx-r,cy,1,1,"#1a1420")};
 chunk(88,74,4,"#2a2630","#5c5767","#111016");chunk(95,76,3,"#2a2630","#5c5767","#111016");chunk(100,72,3,"#7e7a88","#aaa6b5","#56525f");
 chunk(92,69,3,"#e0b53a","#fff0a0","#a07a14");chunk(84,78,2,"#e0883a","#f3b36a","#8a4a1a");chunk(104,77,2,"#6fe0ff","#c8f8ff","#2a8fb0");
 /* peti kayu & gerobak kecil (kiri) */
 P(7,62,15,16,"#2f1d0e");P(8,63,13,14,"#7a4f28");P(8,63,13,1,"#a06a36");P(8,69,13,1,"#4a2f17");P(14,63,1,14,"#4a2f17");P(8,76,13,1,"#3f2812");
 P(10,58,2,5,"#8a8498");P(10,56,1,3,"#6b4423");P(9,56,4,1,"#8a8498");   /* beliung disandarkan */
 return cv};
})();
});

/* >>> blok #45.5 [underground-mine] */
HC.add(45.5,"underground-mine",function(){
(()=>{"use strict";
const TI=window.__townInterior,NV=window.__townNav,A=window.__townAssets;
if(!TI||!NV||!A||!TI.ROOMS||TI.ROOMS.underground_mine){console.warn("[Underground] prasyarat tidak lengkap / sudah terpasang");return}
const UG=window.__undergroundMine=window.__undergroundMine||{};
const TS=16,W=63,H=48,C=31,ID="underground_mine",F=Math.floor,R=Math.round,TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const rng=a=>()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const hs=(x,y,s)=>{let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,2246822519))>>>0;h=Math.imul(h^h>>>13,1274126177)>>>0;return((h^h>>>16)>>>0)/4294967296};
const vn=(x,y,s)=>{const xi=F(x),yi=F(y),fx=x-xi,fy=y-yi,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy);return(hs(xi,yi,s)*(1-sx)+hs(xi+1,yi,s)*sx)*(1-sy)+(hs(xi,yi+1,s)*(1-sx)+hs(xi+1,yi+1,s)*sx)*sy};
const fbm=(x,y,s)=>vn(x,y,s)*.6+vn(x*2.1,y*2.1,s+1)*.3+vn(x*4.3,y*4.3,s+2)*.1;
const EV=()=>window.__townEnv,IT=()=>window.__townItems;

/* =====================================================================================================
   1) GENERASI GOA (deterministik): 0 = lantai, 1 = dinding batu, 2 = padat (urat bijih / properti)
   ===================================================================================================== */
const g=Array.from({length:H},()=>Array(W).fill(1));
const protect=new Uint8Array(W*H);                       /* jalur terowongan: tidak boleh ditutup urat/properti */
const inb=(x,y)=>x>=1&&y>=1&&x<=W-2&&y<=H-2;
const carve=(x,y)=>{if(inb(x,y))g[y][x]=0};
function blob(cx,cy,rx,ry,s){for(let y=F(cy-ry-3);y<=cy+ry+3;y++)for(let x=F(cx-rx-3);x<=cx+rx+3;x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry,d=dx*dx+dy*dy,th=1+(fbm(x*.23,y*.23,s)-.5)*.95;if(d<th)carve(x,y)}}
function tunnel(pts,hw,s){for(let k=0;k+1<pts.length;k++){const[x0,y0]=pts[k],[x1,y1]=pts[k+1],n=Math.ceil(Math.hypot(x1-x0,y1-y0)*2);
 for(let i=0;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t,w=hw+(fbm(x*.35,y*.35,s)-.5)*.9;
  for(let yy=F(y-w-1);yy<=y+w+1;yy++)for(let xx=F(x-w-1);xx<=x+w+1;xx++){const d2=(xx+.5-x)**2+(yy+.5-y)**2;if(d2<=w*w){carve(xx,yy);if(d2<=(hw+.6)**2&&inb(xx,yy))protect[yy*W+xx]=1}}}}}
/* ruang-ruang */
blob(C,41,10,4.6,11);                                   /* Aula Masuk */
blob(C,28,12,6.2,21);                                   /* Aula Utama */
blob(10,28,7.5,10.5,31);                                /* Galeri Barat (batu bara) */
blob(52,28,7.5,10.5,41);                                /* Galeri Timur (besi & tembaga) */
blob(C,9,13,5,51);                                      /* Ruang Dalam Utara (emas, kristal) */
blob(11,9,6.5,4.2,61);blob(52,9,6.5,4.2,71);            /* kantong NW / NE */
blob(10,41,6.5,4,81);blob(52,41,6.5,4,91);              /* kantong SW / SE (batu) */
/* terowongan */
tunnel([[C,38],[C,30]],1.8,101);tunnel([[22,28],[14,28]],1.6,102);tunnel([[40,28],[48,28]],1.6,103);tunnel([[C,24],[C,13]],1.8,104);
tunnel([[10,19],[11,12]],1.6,105);tunnel([[52,19],[52,12]],1.6,106);tunnel([[19,9],[16,9]],1.5,107);tunnel([[44,9],[47,9]],1.5,108);
tunnel([[10,37],[10,41]],1.6,109);tunnel([[52,37],[52,41]],1.6,110);tunnel([[21,41],[15,41]],1.5,111);tunnel([[41,41],[47,41]],1.5,112);
/* vestibula pintu keluar */
for(let y=H-5;y<=H-2;y++)for(let x=C-2;x<=C+2;x++)g[y][x]=0;
for(let y=H-8;y<=H-2;y++)for(let x=C-1;x<=C+1;x++)protect[y*W+x]=1;
g[H-1][C]=0;

/* tes lokal: apakah sel bebas (x,y) boleh ditutup tanpa memutus jalur? */
const RING=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];
function canBlock(x,y){const fr=RING.map(([dx,dy])=>{const xx=x+dx,yy=y+dy;return xx>=0&&yy>=0&&xx<W&&yy<H&&g[yy][xx]===0});
 const comp=new Array(8).fill(-1);let id=0;
 for(let i=0;i<8;i++){if(!fr[i])continue;const p=(i+7)%8;if(fr[p]&&comp[p]>=0)comp[i]=comp[p];else comp[i]=id++}
 if(fr[0]&&fr[7]&&comp[0]!==comp[7]){const a=comp[0],b=comp[7];for(let i=0;i<8;i++)if(comp[i]===b)comp[i]=a}
 const orth=[0,2,4,6].filter(i=>fr[i]);if(!orth.length)return false;return orth.every(i=>comp[i]===comp[orth[0]])}
const freeOrth=(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>g[y+dy]&&g[y+dy][x+dx]===0);
function flood(){const seen=Array.from({length:H},()=>Array(W).fill(false)),q=[[C,H-2]];seen[H-2][C]=true;let n=0;
 while(q.length){const[x,y]=q.pop();n++;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H||seen[ny][nx]||g[ny][nx]!==0)continue;seen[ny][nx]=true;q.push([nx,ny])}}
 return{seen,n}}
/* pulau batu dekoratif di aula-aula besar */
for(const[ix,iy,iw,ih]of[[24,26,2,2],[38,31,2,2],[26,32,2,1],[37,24,2,2],[20,12,2,2],[41,6,2,2],[27,5,2,2],[7,24,2,2],[56,32,1,2],[8,33,2,1],[54,23,2,1]]){
 for(let y=iy;y<iy+ih;y++)for(let x=ix;x<ix+iw;x++){if(!inb(x,y)||g[y][x]!==0||protect[y*W+x])continue;if(canBlock(x,y))g[y][x]=1}}
/* buang kantong lantai yang terisolasi */
{const{seen}=flood();for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g[y][x]===0&&!seen[y][x])g[y][x]=1}
const BASE=g.map(r=>r.slice());                          /* dinding statis (untuk render) */
const isWall=(x,y)=>x<0||y<0||x>=W||y>=H||BASE[y][x]===1;
const SPAWN_BAN=(x,y)=>x>=C-4&&x<=C+4&&y>=H-8;

/* =====================================================================================================
   2) PROPERTI (item ruangan) — peti harta, tong, peti kayu, karung, gerobak, obor
   ===================================================================================================== */
const items=[];
function mkItem(n,tx,ty,o){o=o||{};const info=A.has(n)?A.info(n):null,w=info?info.w:16,h=info?info.h:16,left=tx*TS,cx=left+w/2,by=(ty+1)*TS-(o.ra||0);
 let box=null;if(!o.nobox){const x0=F(left/TS+1e-6),x1=Math.max(x0,Math.ceil((left+w)/TS-1e-6)-1);box={x0,x1,y0:ty,y1:ty}}
 return{n,tx,ty,cx,by,w,h,flip:!!o.flip,floor:false,box,ra:o.ra||0,s:n+"@"+tx+","+ty+(o.nobox?"~":"")}}
function placeProp(n,tx,ty,o){o=o||{};const w=(A.has(n)?A.info(n).w:16),span=Math.max(1,Math.ceil(w/TS));
 for(let rad=0;rad<=5;rad++)for(let dy=-rad;dy<=rad;dy++)for(let dx=-rad;dx<=rad;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==rad)continue;
  const x=tx+dx,y=ty+dy;let ok=true;
  for(let i=0;i<span&&ok;i++){const xx=x+i;if(!inb(xx,y)||g[y][xx]!==0||protect[y*W+xx]||SPAWN_BAN(xx,y))ok=false}
  if(!ok)continue;
  /* ujung kiri/kanan harus menyentuh dinding / tepi agar tidak melayang di tengah jalur */
  const done=[];let fine=true;
  for(let i=0;i<span;i++){if(!canBlock(x+i,y)||!freeOrth(x+i,y)&&i===0&&span===1){fine=false;break}g[y][x+i]=2;done.push(x+i)}
  if(fine&&(!o.access||span>1||freeOrth(x,y))){const it=mkItem(n,x,y,o);items.push(it);return it}
  for(const xx of done)g[y][xx]=0}
 return null}
const PROPS=[["barrel",C-7,H-6],["crate",C+7,H-6],["sacks",C+8,H-7],["barrel",C-8,H-7],["cart",C+4,36],
 ["chest",C-7,6,1],["chest",C+7,6,1],["chest",7,19,1],["chest",55,19,1],["chest",7,7,1],["chest",56,43,1],
 ["barrel",6,35],["crate",7,36],["crate",56,35],["sacks",55,36],["barrel",24,33],["crate",39,23],["barrel",14,6],["crate",48,7],["sacks",30,6]];
for(const[n,x,y,ch]of PROPS)placeProp(n,x,y,{access:!!ch});
/* obor dinding: dipasang pada sel dinding yang menghadap lantai di selatannya */
{const r=rng(88),cand=[];for(let y=1;y<H-2;y++)for(let x=1;x<W-1;x++)if(BASE[y][x]===1&&BASE[y+1][x]===0&&!(Math.abs(x-C)<=1&&y>=H-3))cand.push([x,y]);
 for(let i=cand.length-1;i>0;i--){const j=F(r()*(i+1));[cand[i],cand[j]]=[cand[j],cand[i]]}
 const chosen=[],near=(x,y,d)=>chosen.some(c=>Math.hypot(c[0]-x,c[1]-y)<d);
 for(const[tx,ty]of[[C-3,H-6],[C+3,H-6],[C-3,31],[C+3,31]]){let best=null,bd=1e9;for(const c of cand){const d=Math.hypot(c[0]-tx,c[1]-ty);if(d<bd){bd=d;best=c}}if(best&&!near(best[0],best[1],4))chosen.push(best)}
 for(const c of cand){if(chosen.length>=34)break;if(!near(c[0],c[1],8.5))chosen.push(c)}
 for(const[x,y]of chosen)items.push(mkItem("torch",x,y,{nobox:true}))}

/* =====================================================================================================
   3) URAT BIJIH (node tambang)
   ===================================================================================================== */
const ZONE={W:[2,16,17,38],E:[45,16,60,38],N:[18,3,44,15],NW:[2,3,17,15],NE:[45,3,60,15],HUB:[18,18,44,35],ENTR:[18,36,44,46],SW:[2,37,17,46],SE:[45,37,60,46]};
const VEINS=[
 ["coal","W",6,[4,6]],["stone","W",2,[2,3]],["iron","W",1,[3,4]],
 ["iron","E",4,[3,4]],["copper","E",3,[3,4]],["stone","E",1,[2,3]],["coal","E",1,[4,5]],
 ["gold","N",3,[2,3]],["crystal","N",2,[2,3]],["mineral","N",1,[2,2]],["coal","N",1,[3,4]],["stone","N",2,[2,3]],
 ["coal","NW",3,[4,5]],["copper","NW",1,[3,3]],["stone","NW",1,[2,3]],
 ["copper","NE",2,[3,4]],["crystal","NE",1,[2,3]],["iron","NE",1,[3,3]],["gold","NE",1,[2,2]],["mineral","NE",1,[2,2]],
 ["stone","HUB",4,[2,3]],["coal","HUB",1,[3,4]],["iron","HUB",1,[3,3]],
 ["stone","ENTR",3,[2,3]],["coal","ENTR",1,[3,3]],
 ["stone","SW",3,[2,3]],["coal","SW",2,[3,5]],
 ["stone","SE",2,[2,3]],["iron","SE",1,[3,3]],["copper","SE",1,[3,3]]];
const KIND={
 stone:{n:"BATU",t:1.5,rs:70,rw:[["stone",1,3,1],["coal",1,1,.08]],glow:null},
 coal:{n:"BATU BARA",t:1.8,rs:80,rw:[["coal",1,3,1],["stone",1,1,.06]],glow:null},
 iron:{n:"BIJIH BESI",t:2.3,rs:100,rw:[["iron_ore",1,2,1],["coal",1,1,.15]],glow:null},
 copper:{n:"BIJIH TEMBAGA",t:2.3,rs:100,rw:[["copper_ore",1,2,1],["stone",1,1,.1]],glow:null},
 gold:{n:"BIJIH EMAS",t:3.1,rs:150,rw:[["gold_ore",1,1,1],["gold_ore",1,1,.3]],glow:"255,205,80"},
 crystal:{n:"KRISTAL",t:3.5,rs:170,rw:[["crystal",1,1,1],["mineral",1,1,.2]],glow:"110,225,255"},
 mineral:{n:"MINERAL LANGKA",t:3.5,rs:170,rw:[["mineral",1,1,1],["crystal",1,1,.25]],glow:"215,120,255"}};
const NODES=[],NM=new Uint8Array(W*H);
function tryNode(kind,x,y){
 if(!inb(x,y)||g[y][x]!==0||protect[y*W+x]||SPAWN_BAN(x,y)||!canBlock(x,y))return null;
 g[y][x]=2;NM[y*W+x]=1;
 let ok=freeOrth(x,y);
 if(ok)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(NM[ny*W+nx]&&!freeOrth(nx,ny)){ok=false;break}}
 if(!ok){g[y][x]=0;NM[y*W+x]=0;return null}
 const nd={kind,tx:x,ty:y,x:x*TS+8,y:y*TS+8,cd:0,v:F(hs(x,y,5)*4),ph:hs(x,y,6)};NODES.push(nd);return nd}
{const r=rng(777),wallAdj=(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>isWall(x+dx,y+dy));
 const D8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]];
 for(const[kind,zk,count,[mn,mx]]of VEINS){const Z=ZONE[zk];
  for(let v=0;v<count;v++){
   const cand=[];for(let y=Z[1];y<=Z[3];y++)for(let x=Z[0];x<=Z[2];x++)if(g[y][x]===0&&!protect[y*W+x]&&wallAdj(x,y))cand.push([x,y]);
   let seed=null;for(let k=0;k<40&&cand.length&&!seed;k++){const[x,y]=cand[F(r()*cand.length)];seed=tryNode(kind,x,y)}
   if(!seed)continue;
   const size=mn+F(r()*(mx-mn+1)),vein=[seed];
   for(let k=0;k<size*14&&vein.length<size;k++){const b=vein[F(r()*vein.length)],d=D8[F(r()*8)],nd=tryNode(kind,b.tx+d[0],b.ty+d[1]);if(nd)vein.push(nd)}}}}
/* pengaman: semua lantai harus tetap terjangkau dari titik masuk */
{const{seen}=flood();let fixed=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g[y][x]===0&&!seen[y][x]){g[y][x]=1;fixed++}if(fixed)console.warn("[Underground] kantong terisolasi ditutup:",fixed)}

/* =====================================================================================================
   4) RUANGAN (didaftarkan ke __townInterior.ROOMS → navigasi kota memakainya untuk masuk/keluar)
   ===================================================================================================== */
const room={id:ID,name:"Tambang Bawah Tanah",W,H,floor:"floor_stone",wall:"wall_int_plaster",ambient:[8,6,24,.36],c:C,
 objs:[],items,grid:g,door:{tx:C,ty:H-1},spawn:{tx:C,ty:H-2},conflicts:[],underground:true};
TI.ROOMS[ID]=room;

/* ---------- sprite urat bijih ---------- */
const PAL={stone:["#7e7a88","#56525f","#aaa6b5"],coal:["#3b3742","#211e27","#5c5767"],iron:["#726e7c","#4c4856","#9a96a6"],copper:["#706c7a","#4a4654","#9894a4"],
 gold:["#6d6776","#47424f","#968fa2"],crystal:["#4c4b66","#2f2e45","#75749a"],mineral:["#52476a","#352d49","#7a6e96"]};
const PROF=[[5,10],[3,12],[2,13],[1,14],[1,14],[1,14],[1,14],[1,14],[1,14],[2,13],[2,13],[3,12],[4,11]];   /* y = 3..15 */
const SPR={};
function nodeSprite(kind,v,dead){const key=kind+v+(dead?"d":"");if(SPR[key])return SPR[key];
 const cv=document.createElement("canvas");cv.width=16;cv.height=16;const c=cv.getContext("2d");c.imageSmoothingEnabled=false;
 const[pb,pd,ph]=PAL[kind],r=rng(v*97+kind.length*13+kind.charCodeAt(0)),P=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 if(dead){ /* puing */
  P(2,13,12,2,"rgba(10,6,16,.35)");
  for(let i=0;i<7;i++){const x=2+((r()*11)|0),y=9+((r()*5)|0),s=1+((r()*2)|0);P(x,y,s+1,s,i%2?pd:pb);P(x,y,s+1,1,ph)}
  P(5,12,3,2,"#1a1520");return SPR[key]=cv}
 const ext=PROF.map(([a,b],i)=>{const j=hs(i,v,kind.length)*2-.6;return[Math.max(0,Math.round(a+j)),Math.min(15,Math.round(b-j*.7))]});
 for(let i=0;i<ext.length;i++){const y=3+i,[a,b]=ext[i];
  for(let x=a;x<=b;x++){let col=pb;if(x+y*.6>b+4.2||i>10&&x>6)col=pd;if(i<=2&&x<=a+4)col=ph;else if(i<=4&&x===a+1)col=ph;P(x,y,1,1,col)}
  P(a,y,1,1,"#0d0a10");P(b,y,1,1,"#0d0a10")}
 {const[a,b]=ext[0];P(a,3,b-a+1,1,"#0d0a10");const[a2,b2]=ext[12];P(a2,15,b2-a2+1,1,"#0d0a10")}
 const spot=()=>[4+((r()*8)|0),5+((r()*7)|0)];
 if(kind==="stone"){P(6,8,1,3,"#3f3b48");P(7,10,2,1,"#3f3b48");P(5,6,3,1,pd);P(10,9,1,3,"#3f3b48");P(4,12,6,1,"#6a6674")}
 else if(kind==="coal"){for(let i=0;i<5;i++){const[x,y]=spot();P(x,y,2,2,"#0b090e");P(x,y,1,1,"#8a86a0")}P(10,6,1,1,"#9a96b0")}
 else if(kind==="iron"){for(let i=0;i<6;i++){const[x,y]=spot();P(x,y,2,1,["#b5683f","#8f4a2b","#d89a76"][i%3]);P(x,y+1,1,1,"#6a3a22")}}
 else if(kind==="copper"){for(let i=0;i<6;i++){const[x,y]=spot();P(x,y,2,1,["#e0883a","#f3b36a","#3fae93"][i%3]);P(x+1,y+1,1,1,"#a8571f")}}
 else if(kind==="gold"){for(let i=0;i<4;i++){const[x,y]=spot();P(x,y,2,2,"#ffd34a");P(x,y,1,1,"#fff2a8");P(x+1,y+1,1,1,"#b8860b")}}
 else{const body=kind==="crystal"?["#6fe0ff","#c8f8ff","#2a8fb0"]:["#d27bff","#f6d0ff","#7a3fb0"];
  for(const[x,y,h2]of[[4,6,5],[7,4,7],[10,6,5]]){for(let j=0;j<h2;j++){const w=j<2?1:j<4?2:3;P(x+(3-w>>1),y+j,w,1,body[0])}P(x,y+h2-2,1,2,body[1]);P(x+2,y+h2-1,1,1,body[2]);P(x+1,y,1,1,body[1])}}
 return SPR[key]=cv}
const SPARK={gold:1,crystal:1,mineral:1};

/* ---------- bake lapisan statis (lantai, dinding, rel, pintu, dekor) ---------- */
let BK=null;
function bake(){
 const cv=document.createElement("canvas");cv.width=W*TS;cv.height=H*TS;const c=cv.getContext("2d");c.imageSmoothingEnabled=false;const rn=rng(2026);
 const P=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const FLC=["#3b3442","#383140","#3f3747","#352e3c"];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x*TS,Y=y*TS;
  if(!isWall(x,y)||(x===C&&y===H-1)){
   P(X,Y,16,16,FLC[(hs(x,y,3)*4)|0]);
   for(let k=0;k<6;k++){const px=(rn()*15)|0,py=(rn()*15)|0;P(X+px,Y+py,rn()<.3?2:1,1,rn()<.5?"#2e2835":"#4a4254")}
   if(hs(x,y,9)<.2){const px=2+((rn()*8)|0),py=2+((rn()*10)|0);P(X+px,Y+py,5,1,"#2a2430");P(X+px+4,Y+py+1,3,1,"#2a2430")}
   if(hs(x,y,10)<.1){P(X+3,Y+3,10,1,"#463e50");P(X+3,Y+4,1,9,"#463e50")}
  }else{
   const faceS=!isWall(x,y+1);
   if(faceS){ /* muka dinding yang menghadap selatan (terlihat dari atas) */
    const gr=c.createLinearGradient(0,Y,0,Y+16);gr.addColorStop(0,"#7b7087");gr.addColorStop(.35,"#5a4f66");gr.addColorStop(1,"#2e2637");c.fillStyle=gr;c.fillRect(X,Y,16,16);
    for(let k=0;k<5;k++){const px=(rn()*15)|0,y0=(rn()*6)|0,hh=4+((rn()*9)|0);P(X+px,Y+y0,1,hh,rn()<.5?"#463d52":"#8a7f96")}
    for(let k=0;k<4;k++)P(X+((rn()*13)|0),Y+3+((rn()*10)|0),2,1,"#352d40");
    P(X,Y,16,1,"#9a8fa6");P(X,Y+14,16,2,"#231c2b")
   }else{ /* massa batu (permukaan atas) */
    P(X,Y,16,16,"#1b1621");
    for(let k=0;k<7;k++)P(X+((rn()*7)|0)*2,Y+((rn()*7)|0)*2,2,2,rn()<.5?"#241d2b":"#15111a");
    if(!isWall(x,y-1))P(X,Y,16,2,"#4a4056");
    if(!isWall(x-1,y))P(X,Y,2,16,"#352d40");
    if(!isWall(x+1,y))P(X+14,Y,2,16,"#2a2333")}
  }}
 /* bayangan pada lantai di dekat dinding */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(isWall(x,y))continue;const X=x*TS,Y=y*TS;
  if(isWall(x,y-1)){const gr=c.createLinearGradient(0,Y,0,Y+8);gr.addColorStop(0,"rgba(8,4,14,.55)");gr.addColorStop(1,"rgba(8,4,14,0)");c.fillStyle=gr;c.fillRect(X,Y,16,8)}
  if(isWall(x-1,y)){const gr=c.createLinearGradient(X,0,X+6,0);gr.addColorStop(0,"rgba(8,4,14,.38)");gr.addColorStop(1,"rgba(8,4,14,0)");c.fillStyle=gr;c.fillRect(X,Y,6,16)}
  if(isWall(x+1,y)){const gr=c.createLinearGradient(X+16,0,X+10,0);gr.addColorStop(0,"rgba(8,4,14,.38)");gr.addColorStop(1,"rgba(8,4,14,0)");c.fillStyle=gr;c.fillRect(X+10,Y,6,16)}
  if(isWall(x,y+1))P(X,Y+14,16,2,"rgba(8,4,14,.28)")}
 /* kilau bijih tertanam di dinding (kosmetik, per zona) */
 const FL={W:[["#0b090e","#8a86a0"]],E:[["#b5683f","#d89a76"],["#e0883a","#3fae93"]],N:[["#ffd34a","#fff2a8"],["#6fe0ff","#c8f8ff"]],NW:[["#0b090e","#8a86a0"],["#e0883a","#f3b36a"]],NE:[["#e0883a","#3fae93"],["#d27bff","#f6d0ff"],["#ffd34a","#fff2a8"]],HUB:[["#0b090e","#8a86a0"],["#b5683f","#d89a76"]],ENTR:[["#0b090e","#8a86a0"]],SW:[["#0b090e","#8a86a0"]],SE:[["#b5683f","#d89a76"]]};
 const zoneAt=(x,y)=>{for(const k in ZONE){const z=ZONE[k];if(x>=z[0]&&x<=z[2]&&y>=z[1]&&y<=z[3])return k}return"HUB"};
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(!isWall(x,y))continue;const near=[[1,0],[-1,0],[0,1],[0,-1],[0,2],[2,0]].some(([dx,dy])=>!isWall(x+dx,y+dy));if(!near||hs(x,y,12)>.34)continue;
  const pal=FL[zoneAt(x,y)][F(hs(x,y,13)*FL[zoneAt(x,y)].length)],X=x*TS,Y=y*TS;const faceS=!isWall(x,y+1);
  for(let k=0;k<2+F(hs(x,y,14)*3);k++){const px=2+((hs(x,y,20+k)*11)|0),py=(faceS?3:2)+((hs(x,y,30+k)*(faceS?8:11))|0);P(X+px,Y+py,2,2,pal[0]);P(X+px,Y+py,1,1,pal[1])}}
 /* warna zona */
 const tint=(cx,cy,rx,ry,col)=>{c.save();c.translate(cx*TS,cy*TS);c.scale(rx*TS,ry*TS);const gr=c.createRadialGradient(0,0,0,0,0,1);gr.addColorStop(0,col);gr.addColorStop(1,col.replace(/[\d.]+\)$/,"0)"));c.fillStyle=gr;c.fillRect(-1,-1,2,2);c.restore()};
 tint(10,28,9,12,"rgba(0,0,16,.28)");tint(C,9,15,6,"rgba(40,120,210,.14)");tint(52,28,9,12,"rgba(210,110,40,.09)");tint(C,28,12,7,"rgba(255,190,110,.06)");tint(C,41,11,5,"rgba(255,200,130,.07)");
 /* rel tambang: dari pintu ke aula utama */
 for(let y=H-1;y>=30;y--){if(isWall(C,y)&&y<H-1)continue;const X=C*TS,Y=y*TS;
  P(X+1,Y+3,14,2,"#5a3b21");P(X+1,Y+3,14,1,"#7a5230");P(X+1,Y+11,14,2,"#5a3b21");P(X+1,Y+11,14,1,"#7a5230");
  P(X+3,Y,1,16,"#3a3342");P(X+4,Y,1,16,"#a8a0b6");P(X+11,Y,1,16,"#a8a0b6");P(X+12,Y,1,16,"#3a3342")}
 /* dekor: kerikil, stalagmit kecil, jamur bercahaya, genangan */
 const free=(x,y)=>!isWall(x,y);
 for(let y=3;y<H-2;y++)for(let x=1;x<W-1;x++){if(!free(x,y)||protect[y*W+x])continue;const X=x*TS,Y=y*TS,h=hs(x,y,40);
  const nearW=isWall(x-1,y)||isWall(x+1,y)||isWall(x,y-1);
  if(h<.11){const px=2+((rn()*10)|0),py=6+((rn()*8)|0);P(X+px,Y+py,2,1,"#5a5264");P(X+px+3,Y+py+1,2,1,"#6a6272");P(X+px+1,Y+py+1,1,1,"#2a2430")}
  else if(nearW&&h<.2){const px=3+((rn()*9)|0),py=8+((rn()*5)|0);for(let k=0;k<5;k++)P(X+px+(k>>1)-(k===0?0:0),Y+py-k+(k>2?1:0),Math.max(1,3-(k>>1)),1,k===0?"#2a2430":"#4a4254");P(X+px,Y+py-2,1,2,"#6a6272")}
  else if(h<.235&&y<17&&x>18&&x<44){const px=3+((rn()*9)|0),py=8+((rn()*5)|0);P(X+px,Y+py,2,3,"#d8f6ff");P(X+px+1,Y+py-1,1,2,"#6fe0ff");P(X+px-1,Y+py+1,1,1,"#2a8fb0");
   const gr=c.createRadialGradient(X+px+1,Y+py,0,X+px+1,Y+py,12);gr.addColorStop(0,"rgba(100,220,255,.22)");gr.addColorStop(1,"rgba(100,220,255,0)");c.fillStyle=gr;c.fillRect(X+px-11,Y+py-12,24,24)}}
 for(const[px,py,rx,ry]of[[24,30,2.4,1],[39,27,3,1.1],[C+7,37,2,.8],[8,22,1.8,.7],[54,30,2,.8]]){if(!free(F(px),F(py)))continue;
  c.fillStyle="rgba(40,80,120,.55)";c.beginPath();c.ellipse(px*TS,py*TS,rx*TS,ry*TS,0,0,TAU);c.fill();
  c.fillStyle="rgba(150,200,240,.25)";c.beginPath();c.ellipse(px*TS-4,py*TS-2,rx*TS*.55,ry*TS*.4,0,0,TAU);c.fill()}
 /* pintu keluar: bingkai kayu + cahaya siang dari luar */
 {const X=C*TS,Y=(H-1)*TS;const gr=c.createLinearGradient(0,Y,0,Y+16);gr.addColorStop(0,"#9fc4e8");gr.addColorStop(1,"#f2f8ff");c.fillStyle=gr;c.fillRect(X,Y,16,16);
  const sh=c.createLinearGradient(0,Y,0,Y-72);sh.addColorStop(0,"rgba(220,235,255,.30)");sh.addColorStop(1,"rgba(220,235,255,0)");c.fillStyle=sh;c.beginPath();c.moveTo(X,Y);c.lineTo(X+16,Y);c.lineTo(X+40,Y-72);c.lineTo(X-24,Y-72);c.closePath();c.fill();
  P(X-6,Y-8,6,24,"#6a4524");P(X-6,Y-8,1,24,"#8a5d31");P(X+16,Y-8,6,24,"#6a4524");P(X+21,Y-8,1,24,"#4a2f17");P(X-8,Y-12,40,5,"#7a4f28");P(X-8,Y-12,40,1,"#a06a36");P(X-8,Y-8,40,1,"#3f2812")}
 return BK=cv}

/* ---------- gambar properti (salinan logika spr() interior) ---------- */
function spr(c,it,t){
 if(A.has(it.n)){const tl=A.info(it.n).anchor==="tl";if(tl)A.draw(c,it.n,R(it.tx*TS),R(it.by-it.h),{t,flip:false});else A.draw(c,it.n,it.cx,it.by,{t,flip:it.flip});return}
 const img=A.reuse&&A.reuse(it.n,t);if(!img)return;c.drawImage(img,R(it.cx-8),R(it.by-16))}

/* =====================================================================================================
   5) RENDER + MINING
   ===================================================================================================== */
const MS={act:{on:false,node:null,t:0,d:0},cd:0,parts:[],motes:[],hint:"",banner:0,last:0,wasIn:false,mined:0,got:{}};
function renderMine(ctx,o){const t=o.t||0;if(!BK)bake();ctx.imageSmoothingEnabled=false;
 /* VIEWPORT CULLING: hanya area kamera (+margin 32px) yang digambar; urat/obor/cahaya di luar layar dilewati */
 const cm=NV.state&&NV.state.cam,cc=EV()&&EV().ctx.canvas;let vx=0,vy=0,vx1=W*TS,vy1=H*TS;
 if(cm&&cc){vx=Math.max(0,F(cm.x-32));vy=Math.max(0,F(cm.y-32));vx1=Math.min(W*TS,Math.ceil(cm.x+cc.width+32));vy1=Math.min(H*TS,Math.ceil(cm.y+cc.height+32))}
 const vis=(x,y,m)=>x>vx-m&&x<vx1+m&&y>vy-m&&y<vy1+m;
 ctx.drawImage(BK,vx,vy,vx1-vx,vy1-vy,vx,vy,vx1-vx,vy1-vy);
 for(const i of items)if(i.n==="torch"&&vis(i.cx,i.by,24))spr(ctx,i,t);
 /* urat bijih + properti diurutkan menurut Y agar tumpang tindih benar */
 const q=[];for(const n of NODES)if(vis(n.x,n.y,16))q.push({y:n.ty*TS+16,n});for(const i of items)if(i.n!=="torch"&&vis(i.cx,i.by,40))q.push({y:i.by,i});q.sort((a,b)=>a.y-b.y);
 for(const e of q){if(e.i){const sh=e.i.box&&e.i.h>=16;if(sh){ctx.fillStyle="rgba(10,5,20,.25)";ctx.beginPath();ctx.ellipse(e.i.cx,e.i.by-1,Math.min(e.i.w/2+1,14),2.2,0,0,TAU);ctx.fill()}spr(ctx,e.i,t);continue}
  const n=e.n,dead=n.cd>0,mining=MS.act.on&&MS.act.node===n;let dx=0,dy=0;
  if(mining){dx=Math.round(Math.sin(t*55)*.9);dy=Math.round(Math.cos(t*47)*.5)}
  if(!dead){ctx.fillStyle="rgba(10,5,20,.28)";ctx.beginPath();ctx.ellipse(n.x,n.ty*TS+14.5,6.5,2,0,0,TAU);ctx.fill()}
  ctx.drawImage(nodeSprite(n.kind,n.v,dead),n.tx*TS+dx,n.ty*TS+dy);
  if(!dead&&SPARK[n.kind]){const k=Math.sin(t*2.4+n.ph*TAU);if(k>.86){const sx=n.tx*TS+4+((n.ph*8)|0),sy=n.ty*TS+5+(((n.ph*37)%1)*6|0);ctx.fillStyle="#fff";ctx.fillRect(sx,sy,1,1);ctx.fillRect(sx-1,sy,3,1);ctx.fillRect(sx,sy-1,1,3)}}
  if(mining){const pr=1-MS.act.t/MS.act.d;ctx.fillStyle="rgba(0,0,0,.6)";ctx.fillRect(n.tx*TS,n.ty*TS-4,16,3);ctx.fillStyle="#ffd24a";ctx.fillRect(n.tx*TS+1,n.ty*TS-3,Math.round(14*pr),1)}}
 /* serpihan, cahaya lentera pemain, kilau kristal/emas, obor, corong sinar pintu, debu */
 for(const p of MS.parts){ctx.globalAlpha=Math.min(1,p.l*2.2);ctx.fillStyle=p.c;ctx.fillRect(R(p.x),R(p.y),2,2)}ctx.globalAlpha=1;
 ctx.save();ctx.globalCompositeOperation="lighter";
 const glow=(x,y,rad,rgb,a)=>{const gr=ctx.createRadialGradient(x,y,1,x,y,rad);gr.addColorStop(0,"rgba("+rgb+","+a+")");gr.addColorStop(1,"rgba("+rgb+",0)");ctx.fillStyle=gr;ctx.fillRect(x-rad,y-rad,rad*2,rad*2)};
 const E=EV(),P=E&&E.ST;
 if(P)glow(P.x,P.y-10,92,"255,196,120",.26+.03*Math.sin(t*7));
 for(const n of NODES){if(n.cd>0||!vis(n.x,n.y,34))continue;const K=KIND[n.kind];if(K.glow)glow(n.x,n.y,28+3*Math.sin(t*2+n.ph*TAU),K.glow,.34+.08*Math.sin(t*2.6+n.ph*9))}
 for(const i of items)if(i.n==="torch"&&vis(i.cx,i.by,70))glow(i.cx,i.by-8,66,"255,150,60",.16+.03*Math.sin(t*9+i.cx*.37));
 if(vis((C+.5)*TS,(H-1)*TS,76))glow((C+.5)*TS,(H-1)*TS+4,76,"190,220,255",.2);
 if(!MS.motes.length)for(let i=0;i<60;i++)MS.motes.push({x:Math.random()*W*TS,y:Math.random()*H*TS,ph:Math.random()*9,sp:.3+Math.random()*.6});
 for(const m of MS.motes){m.x+=Math.sin(t*m.sp+m.ph)*.08;m.y+=Math.cos(t*m.sp*.8+m.ph)*.05;if(!vis(m.x,m.y,0))continue;ctx.fillStyle="rgba(255,235,200,"+(.12+.18*(.5+.5*Math.sin(t*1.3+m.ph*3)))+")";ctx.fillRect(R(m.x),R(m.y),1,1)}
 ctx.restore();
 return true}
/* bungkus TI.render: ruangan tambang digambar oleh modul ini, ruangan lain tetap oleh modul interior */
const render0=TI.render;
TI.render=function(ctx,id,o){if(id===ID)return renderMine(ctx,o||{});return render0.apply(this,arguments)};

/* ---------- UI: tombol tambang, banner, toast ---------- */
let btn=null,bnr=null,tbx=null,cssDone=false;
function css(){if(cssDone)return;cssDone=true;const s=document.createElement("style");
 s.textContent="#ug-act{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 196px);z-index:100040;display:none;min-width:170px;padding:7px 14px 9px;font:800 12px ui-monospace,Menlo,monospace;background:#8a5a2b;color:#fff3d6;border:2px solid #ffd28a;border-radius:6px;cursor:pointer;overflow:hidden;text-shadow:1px 1px 0 #3a210e}#ug-act i{position:absolute;left:0;bottom:0;height:4px;background:#ffd24a;width:0}"+
 "#ug-banner{position:fixed;left:50%;top:calc(max(14px,env(safe-area-inset-top)) + 70px);transform:translateX(-50%);z-index:100003;font:800 14px/1.2 ui-monospace,Menlo,monospace;color:#ffe2b0;letter-spacing:2px;text-shadow:2px 2px 0 #2a1608;background:rgba(30,18,10,.9);border:3px solid #2a1608;box-shadow:0 0 0 2px #c58a4a;padding:8px 18px;pointer-events:none;opacity:0;transition:opacity .6s;text-align:center}#ug-banner small{display:block;font-size:9px;letter-spacing:1px;color:#e0b887;margin-top:3px}"+
 "#ug-toast{position:fixed;left:50%;transform:translateX(-50%);top:calc(max(14px,env(safe-area-inset-top)) + 118px);z-index:100061;pointer-events:none;font:700 11px ui-monospace,Menlo,monospace;color:#ffb4a8;background:rgba(20,12,34,.9);border:1px solid #a8503a;border-radius:4px;padding:2px 8px;opacity:0;transition:opacity .3s}";
 document.head.appendChild(s)}
function toast(t){css();if(!tbx||!tbx.isConnected){tbx=document.createElement("div");tbx.id="ug-toast";document.body.appendChild(tbx)}tbx.textContent=t;tbx.style.opacity="1";clearTimeout(tbx.__t);tbx.__t=setTimeout(()=>{tbx.style.opacity="0"},2400)}
function banner(show){css();if(!bnr||!bnr.isConnected){bnr=document.createElement("div");bnr.id="ug-banner";bnr.innerHTML="\u26CF TAMBANG BAWAH TANAH<small>batu · batu bara · bijih besi · tembaga · emas · kristal</small>";document.body.appendChild(bnr)}bnr.style.opacity=show?"1":"0"}
function ensureBtn(){css();if(btn&&btn.isConnected)return;btn=document.createElement("button");btn.id="ug-act";btn.type="button";btn.innerHTML="<span></span><i></i>";document.body.appendChild(btn);
 btn.addEventListener("click",startMine);for(const ev of["pointerdown","pointerup","touchstart"])btn.addEventListener(ev,e=>e.stopPropagation())}

/* ---------- logika mining ---------- */
const inMine=()=>!!(NV.inside&&NV.roomId===ID);
function cand(){const E=EV();if(!E)return null;const S=E.ST;let b=null,bd=28;for(const n of NODES){if(n.cd>0)continue;const d=Math.hypot(n.x-S.x,n.y-(S.y-4));if(d<bd){bd=d;b=n}}return b}
function startMine(){if(!inMine()||MS.act.on||NV.locked)return;const n=cand();if(!n)return;const K=KIND[n.kind];
 /* tas penuh: __townItems.add() sendiri memberi peringatan saat hasil tambang tidak muat */
 MS.act={on:true,node:n,t:K.t,d:K.t};MS.cd=0}
function burst(n,k,col){for(let i=0;i<k;i++)MS.parts.push({x:n.x+(Math.random()-.5)*8,y:n.y+(Math.random()-.5)*6,vx:(Math.random()-.5)*50,vy:-20-Math.random()*40,l:.5+Math.random()*.4,c:col[(Math.random()*col.length)|0]})}
const BCOL={stone:["#aaa6b5","#7e7a88"],coal:["#1a171d","#5c5767"],iron:["#b5683f","#9a96a6"],copper:["#e0883a","#3fae93"],gold:["#ffd34a","#fff2a8"],crystal:["#6fe0ff","#c8f8ff"],mineral:["#d27bff","#f6d0ff"]};
function finish(){const n=MS.act.node,K=KIND[n.kind];MS.act.on=false;MS.act.node=null;n.cd=K.rs;MS.mined++;burst(n,16,BCOL[n.kind]);
 const IA=IT();if(!IA)return;for(const[id,a,b,p]of K.rw){if(Math.random()>p)continue;const q=a+Math.floor(Math.random()*(b-a+1));IA.add(id,q,"mining");MS.got[id]=(MS.got[id]||0)+q}}

/* ---------- loop (hook NV.frame: saat di dalam bangunan loop kota hanya memanggil NV.frame) ---------- */
function tick(dt){
 const E=EV(),inside=inMine()&&E&&E.running;
 if(!inside){if(MS.wasIn){MS.wasIn=false;MS.act.on=false;MS.act.node=null;banner(false);if(btn)btn.style.display="none"}return}
 const S=E.ST;
 if(!MS.wasIn){MS.wasIn=true;MS.banner=3.4;banner(true);MS.parts.length=0}
 if(MS.banner>0){MS.banner-=dt;if(MS.banner<=0)banner(false)}
 for(const n of NODES)if(n.cd>0)n.cd=Math.max(0,n.cd-dt);
 /* bantuan kontrol */
 {const h=E.ov&&E.ov.querySelector(".tm-help");if(h){const tx="WASD/panah: jalan · G / tombol: tambang · Space: interaksi (peti) · ↓ di pintu atau Esc: keluar · Tab: ganti hero";if(h.textContent!==tx)h.textContent=tx}}
 /* aksi tambang */
 const near=NV.locked?null:cand();
 if(MS.act.on){const n=MS.act.node;if(NV.locked||!n||Math.hypot(n.x-S.x,n.y-(S.y-4))>44){MS.act.on=false;MS.act.node=null;toast("\u26CF Dibatalkan (terlalu jauh).")}
  else{MS.act.t-=dt;MS.cd-=dt;if(MS.cd<=0){MS.cd=.13;burst(n,2,BCOL[n.kind])}if(MS.act.t<=0)finish()}}
 ensureBtn();const show=!NV.locked&&(MS.act.on||near);btn.style.display=show?"block":"none";
 if(show){const k=MS.act.on?MS.act.node.kind:near.kind;btn.firstChild.textContent=MS.act.on?"menambang "+KIND[k].n.toLowerCase()+"... "+Math.ceil(MS.act.t)+"s":"\u26CF TAMBANG "+KIND[k].n+"  [G]";btn.lastChild.style.width=MS.act.on?100*(1-MS.act.t/MS.act.d)+"%":"0"}
 for(const p of MS.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=150*dt;p.l-=dt}MS.parts=MS.parts.filter(p=>p.l>0)}
const fr0=NV.frame;NV.frame=function(dt,t){const r=fr0.apply(this,arguments);try{tick(dt)}catch(e){console.error("[Underground]",e)}return r};
addEventListener("keydown",e=>{if(e.code!=="KeyG"||e.repeat||/INPUT|TEXTAREA/.test((e.target||{}).tagName||""))return;if(inMine()){e.preventDefault();startMine()}},true);

/* ---------- validasi & API ---------- */
function validate(){const out={ok:true,issues:[]},{seen,n}=flood();
 let floor=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g[y][x]===0)floor++;
 out.floor=floor;out.reach=n;if(n!==floor){out.ok=false;out.issues.push("lantai tidak terjangkau: "+(floor-n))}
 const by={};for(const nd of NODES){by[nd.kind]=(by[nd.kind]||0)+1;
  const ok=[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>g[nd.ty+dy]&&g[nd.ty+dy][nd.tx+dx]===0&&seen[nd.ty+dy][nd.tx+dx]);if(!ok){out.ok=false;out.issues.push("urat tidak bisa dijangkau @"+nd.tx+","+nd.ty)}}
 out.nodes=by;out.nodeTotal=NODES.length;
 const ch=items.filter(i=>i.n==="chest");out.chests=ch.length;for(const i of ch){const ok=[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>g[i.ty+dy]&&g[i.ty+dy][i.tx+dx]===0&&seen[i.ty+dy][i.tx+dx]);if(!ok){out.ok=false;out.issues.push("peti tidak terjangkau @"+i.tx+","+i.ty)}}
 out.props=items.length;out.door=g[H-1][C]===0&&g[H-2][C]===0;if(!out.door){out.ok=false;out.issues.push("pintu keluar terblokir")}
 for(const k in KIND)if(!by[k]){out.ok=false;out.issues.push("tidak ada urat "+k)}
 const IA=IT();if(IA)for(const k in KIND)for(const[id]of KIND[k].rw)if(!IA.ITEMS[id]){out.ok=false;out.issues.push("item tidak dikenal: "+id)}
 return out}
UG.room=room;UG.nodes=NODES;UG.validate=validate;UG.enter=()=>NV.enter("cave");UG.state=MS;UG.KIND=KIND;UG.bake=bake;
})();
});
