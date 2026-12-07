/* ===== maps/dungeon.js — Map Dungeon acak + jebakan + pilihan tema =====
   Dipecah dari HollowCrypt_TownHub_Phase53_DeepForest.html. Nomor blok = urutan eksekusi asli. */

/* >>> blok #8 [blok-8] */
HC.add(8,"blok-8",function(){
/* ===== RANDOM MAP GENERATION + RANDOM TRAPS (dibuat sekali per run baru) =====
   - window.__dg    : generator labirin (lorong 2 tile, ruangan, percabangan, loop) + painter tile + dekor
   - window.__nav   : pathfinding BFS (flow field) supaya musuh/hero/boss tidak tersangkut di labirin
   - window.__traps : jebakan acak (spike / fire / poison) + efeknya pada hero
   Modul ini TIDAK mengubah rumus combat, boss, gacha, deck, shop, maupun skin. */
(()=>{
"use strict";
const TS=16;
const DX=[1,-1,0,0],DY=[0,0,1,-1];

/* ---------------- KONFIGURASI ---------------- */
const CFG={
 map:{nwMin:10,nwMax:12,nhMin:8,nhMax:9,rooms:[5,8],loop:.12,minPath:32,maxPath:150},
 traps:{
  min:10,max:16,spacing:3.2,startSafe:8,
  lethal:false,                       // false = jebakan tidak pernah membunuh hero (sisa minimal 1 HP)
  weights:{spike:.4,fire:.3,poison:.3},
  spike:{dmg:.12,cdMin:2.4,cdMax:3.4,warn:.55,up:.6},
  fire:{dmg:.07,cdMin:3.8,cdMax:5,warn:.8,up:.9,r:14,burnT:3,burnDmg:.03},
  poison:{cloudR:24,cloudT:4.5,rearm:8,grow:.45,tickDmg:.03,statusT:3,slow:.7}
 },
 lvScale:.12                          // damage jebakan naik 12% tiap level
};

function mkRng(a){a>>>=0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}

function bfsGrid(W,H,open,sx,sy,blocked){
 const n=W*H,dist=new Int32Array(n).fill(-1),prev=new Int32Array(n).fill(-1),q=new Int32Array(n);
 let h=0,t=0;const s=sy*W+sx;
 if(!open[s]||(blocked&&blocked[s]))return{dist,prev};
 dist[s]=0;q[t++]=s;
 while(h<t){const c=q[h++],x=c%W,y=(c/W)|0;
  for(let k=0;k<4;k++){const nx=x+DX[k],ny=y+DY[k];
   if(nx<0||ny<0||nx>=W||ny>=H)continue;const ni=ny*W+nx;
   if(!open[ni]||dist[ni]>=0||(blocked&&blocked[ni]))continue;
   dist[ni]=dist[c]+1;prev[ni]=c;q[t++]=ni}}
 return{dist,prev}}

/* ---------------- GENERATOR LABIRIN ----------------
   Grid node 2x2 tile, dinding antar-node 2 tile. Ruangan = gabungan beberapa node.
   Koneksi = random Kruskal (spanning tree -> semua area pasti tersambung, ada banyak cabang buntu)
   + beberapa dinding tambahan dibuka (loop). Ruang start & ruang boss selalu ada di sudut peta. */
function tryGen(seed,relax){
 const R=mkRng(seed),ri=(a,b)=>a+Math.floor(R()*(b-a+1)),M=CFG.map,TR=CFG.traps;
 const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const NW=ri(M.nwMin,M.nwMax),NH=ri(M.nhMin,M.nhMax),W=NW*4,H=NH*4,NN=NW*NH;
 const nodeRoom=new Int16Array(NN).fill(-1),rooms=[];
 const fits=(nx,ny,w,h,mg)=>{
  if(nx<0||ny<0||nx+w>NW||ny+h>NH)return false;
  for(const r of rooms)if(nx<r.nx+r.w+mg&&nx+w+mg>r.nx&&ny<r.ny+r.h+mg&&ny+h+mg>r.ny)return false;
  return true};
 const addRoom=(nx,ny,w,h,kind)=>{const id=rooms.length;rooms.push({id,nx,ny,w,h,kind});
  for(let y=ny;y<ny+h;y++)for(let x=nx;x<nx+w;x++)nodeRoom[y*NW+x]=id;return rooms[id]};
 const rectOf=r=>({x0:1+4*r.nx,x1:2+4*(r.nx+r.w-1),y0:1+4*r.ny,y1:2+4*(r.ny+r.h-1)});

 /* ruang start (2x2) & boss (3x3) di sudut acak */
 const cs=[[0,0],[1,0],[0,1],[1,1]],sc=cs[ri(0,3)];
 let bc;if(R()<.6)bc=[1-sc[0],1-sc[1]];else bc=R()<.5?[1-sc[0],sc[1]]:[sc[0],1-sc[1]];
 const put=(c,w,h)=>[c[0]?NW-w:0,c[1]?NH-h:0];
 let p=put(sc,2,2);const rs=addRoom(p[0],p[1],2,2,"start");
 p=put(bc,3,3);const rb=addRoom(p[0],p[1],3,3,"boss");
 /* ruangan acak lain */
 const want=ri(M.rooms[0],M.rooms[1]);
 for(let t=0;t<90&&rooms.length<2+want;t++){const w=ri(2,3),h=ri(2,3);const nx=ri(0,NW-w),ny=ri(0,NH-h);if(fits(nx,ny,w,h,1))addRoom(nx,ny,w,h,"room")}

 /* koneksi: random Kruskal + loop */
 const par=new Int32Array(NN);for(let i=0;i<NN;i++)par[i]=i;
 const find=a=>{while(par[a]!==a){par[a]=par[par[a]];a=par[a]}return a};
 const uni=(a,b)=>{a=find(a);b=find(b);if(a===b)return false;par[a]=b;return true};
 for(const r of rooms){const f=r.ny*NW+r.nx;for(let y=r.ny;y<r.ny+r.h;y++)for(let x=r.nx;x<r.nx+r.w;x++)uni(f,y*NW+x)}
 const edges=[];for(let y=0;y<NH;y++)for(let x=0;x<NW;x++){if(x+1<NW)edges.push([x,y,0]);if(y+1<NH)edges.push([x,y,1])}
 shuf(edges);
 const openH=new Uint8Array(NN),openV=new Uint8Array(NN);
 for(const [x,y,d] of edges){
  const a=y*NW+x,b=d?(y+1)*NW+x:y*NW+x+1,arr=d?openV:openH;
  if(nodeRoom[a]>=0&&nodeRoom[a]===nodeRoom[b]){arr[a]=1;continue}
  if(uni(a,b))arr[a]=1;else if(R()<M.loop)arr[a]=1}

 /* ukir ke grid tile */
 const floor=new Uint8Array(W*H);
 const carve=(x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)floor[y*W+x]=1};
 for(let y=0;y<NH;y++)for(let x=0;x<NW;x++){const i=y*NW+x;
  carve(1+4*x,1+4*y,2+4*x,2+4*y);
  if(openH[i])carve(3+4*x,1+4*y,4+4*x,2+4*y);
  if(openV[i])carve(1+4*x,3+4*y,2+4*x,4+4*y)}
 for(const r of rooms)for(let y=r.ny;y<r.ny+r.h-1;y++)for(let x=r.nx;x<r.nx+r.w-1;x++)carve(3+4*x,3+4*y,4+4*x,4+4*y);

 /* posisi start & boss */
 const rS=rectOf(rs),rB=rectOf(rb);
 const start={x:(rS.x0+rS.x1+1)/2*TS,y:(rS.y0+rS.y1+1)/2*TS},boss={x:(rB.x0+rB.x1+1)/2*TS,y:(rB.y0+rB.y1+1)/2*TS};
 start.tx=start.x/TS|0;start.ty=start.y/TS|0;boss.tx=boss.x/TS|0;boss.ty=boss.y/TS|0;

 /* jalur utama start -> boss (BFS terpendek) */
 const bf=bfsGrid(W,H,floor,start.tx,start.ty),bi=boss.ty*W+boss.tx,plen=bf.dist[bi];
 if(plen<0)return null;
 if(!relax&&(plen<M.minPath||plen>M.maxPath))return null;
 const path=[];for(let c=bi;c>=0;c=bf.prev[c])path.push(c);path.reverse();

 /* area terlarang untuk crate/jebakan: sekitar jalur utama (radius 1) */
 const band=new Uint8Array(W*H);
 for(const i of path){const x=i%W,y=(i/W)|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const a=x+dx,b=y+dy;if(a>=0&&b>=0&&a<W&&b<H)band[b*W+a]=1}}

 /* crate (rintangan dekoratif) di ruangan biasa, tidak di jalur utama */
 const crates=[],crateSet=new Set();
 for(const r of rooms){if(r.kind!=="room")continue;const q=rectOf(r);let n=ri(1,3);
  for(let t=0;t<14&&n>0;t++){const x=ri(q.x0+1,q.x1-1),y=ri(q.y0+1,q.y1-1),i=y*W+x;
   if(band[i]||crateSet.has(i))continue;
   if(crates.some(c=>Math.hypot((c%W)-x,((c/W)|0)-y)<3))continue;
   crates.push(i);crateSet.add(i);n--}}
 {const open=Uint8Array.from(floor);for(const i of crates)open[i]=0;
  const r2=bfsGrid(W,H,open,start.tx,start.ty);let tot=0,got=0;
  for(let i=0;i<W*H;i++)if(open[i]){tot++;if(r2.dist[i]>=0)got++}
  if(tot!==got){crates.length=0;crateSet.clear()}}

 /* jebakan acak */
 const noTrap=Uint8Array.from(band);
 const markRect=(q,m)=>{for(let y=q.y0-m;y<=q.y1+m;y++)for(let x=q.x0-m;x<=q.x1+m;x++)if(x>=0&&y>=0&&x<W&&y<H)noTrap[y*W+x]=1};
 markRect(rS,2);markRect(rB,2);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(Math.hypot(x-start.tx,y-start.ty)<TR.startSafe)noTrap[y*W+x]=1;
 const cand=[];for(let i=0;i<W*H;i++)if(floor[i]&&!noTrap[i]&&!crateSet.has(i))cand.push(i);
 shuf(cand);
 const wK=TR.weights,pickKind=()=>{const v=R();return v<wK.spike?"spike":v<wK.spike+wK.fire?"fire":"poison"};
 const traps=[],tWant=ri(TR.min,TR.max);
 for(const i of cand){if(traps.length>=tWant)break;const x=i%W,y=(i/W)|0;
  if(traps.some(t=>Math.hypot(t.tx-x,t.ty-y)<TR.spacing))continue;
  traps.push({kind:pickKind(),tx:x,ty:y})}
 /* validasi: jalur ke boss harus tetap ada walau semua jebakan (+1 tile sekeliling) dianggap penghalang */
 const validate=()=>{const bl=new Uint8Array(W*H);
  for(const t of traps)for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const a=t.tx+dx,b=t.ty+dy;if(a>=0&&b>=0&&a<W&&b<H)bl[b*W+a]=1}
  for(const i of crates)bl[i]=1;
  return bfsGrid(W,H,floor,start.tx,start.ty,bl).dist[bi]>=0};
 while(traps.length&&!validate())traps.pop();

 const occupied=crates.map(i=>[i%W,(i/W)|0]);
 return{seed,w:W,h:H,nw:NW,nh:NH,floor,rooms:rooms.map(r=>({...r,rect:rectOf(r)})),start,boss,bossRoom:rB,startRoom:rS,
  path,pathLen:plen,band,crates,occupied,traps,minPath:plen}}

function generate(seed){
 seed=(seed==null?Math.floor(Math.random()*4294967296):seed)>>>0;
 let L=null;for(let a=0;a<80&&!L;a++)L=tryGen((seed+a*7919)>>>0,false);
 if(!L)L=tryGen(seed,true);
 return L}

/* ---------------- PAINTER TILE + TITIK SPAWN + OBOR ---------------- */
function build(dg,D){
 const L=dg.layout,m=dg.map,W=L.w,H=L.h,rnd=mkRng(L.seed^0x5bd1e995);
 const pick=a=>a[Math.floor(rnd()*a.length)];
 const fl=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&L.floor[y*W+x]===1,DEEP=[8,7];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;
  if(L.floor[i]){m.ground[i]=pick(D.floor);continue}
  m.solid[i]=1;
  m.ground[i]=fl(x,y+1)?D.wallTop[x%4]:fl(x,y-1)?D.wallBottom[x%4]:fl(x+1,y)?D.wallLeft[y%3]:fl(x-1,y)?D.wallRight[y%3]:
   (fl(x+1,y+1)||fl(x-1,y+1))?D.wallTop[x%4]:(fl(x+1,y-1)||fl(x-1,y-1))?D.wallBottom[x%4]:DEEP}
 for(const i of L.crates){m.props[i]=D.crate;m.solid[i]=1}
 const open=(x,y)=>fl(x,y)&&!m.solid[y*W+x];
 dg.floorPoints=[];dg.spawnPts=[];
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(!open(x,y))continue;
  const c={x:x*TS+TS/2,y:y*TS+TS/2,tx:x,ty:y};dg.spawnPts.push(c);
  if(open(x-1,y)&&open(x+1,y)&&open(x,y-1)&&open(x,y+1))dg.floorPoints.push({x:c.x,y:c.y})}
 /* obor di dinding (sel dinding yang menghadap lantai di selatannya) */
 const faces=[];for(let y=0;y<H-1;y++)for(let x=1;x<W-1;x++)if(!fl(x,y)&&fl(x,y+1))faces.push([x,y]);
 const tor=[],near=(x,y,d)=>tor.some(t=>Math.hypot(t[0]-x,t[1]-y)<d);
 for(const r of L.rooms){const q=r.rect,cx=(q.x0+q.x1)>>1,y=q.y0-1;
  if(y>=0&&!fl(cx,y)&&fl(cx,y+1))tor.push([cx,y]);
  if(r.w>=3){const x2=q.x1-1;if(!fl(x2,y)&&fl(x2,y+1)&&!near(x2,y,5))tor.push([x2,y])}}
 for(let i=faces.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[faces[i],faces[j]]=[faces[j],faces[i]]}
 for(const f of faces){if(tor.length>=30)break;if(!near(f[0],f[1],7))tor.push(f)}
 dg.torches=tor.map(t=>({x:t[0]*TS,y:t[1]*TS+1}));
 dg.faces=faces}

/* dekor: sarang laba-laba di sudut, tulang/puing, bendera, lilin + cahaya */
function decor(map,torches,occ,spawn,N){
 const L=map.layout,W=map.w,H=map.h,rnd=mkRng(L.seed^0x2545F491);
 const pick=a=>a[Math.floor(rnd()*a.length)];
 const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const o={static:[],animated:[],lights:[]};
 const fl=(x,y)=>!map.isSolid(x,y);
 const used=new Set(L.traps.map(t=>t.ty*W+t.tx));
 const sp={x:spawn.x/TS,y:spawn.y/TS};
 const corners=[];
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(!fl(x,y))continue;
  const n=!fl(x,y-1),s=!fl(x,y+1),w=!fl(x-1,y),e=!fl(x+1,y);
  if(n&&w)corners.push([x,y,0,0]);else if(n&&e)corners.push([x,y,1,0]);else if(s&&w)corners.push([x,y,0,1]);else if(s&&e)corners.push([x,y,1,1])}
 for(const c of shuf(corners).slice(0,14))o.static.push({tile:N.webCorner,x:c[0],y:c[1],flipX:!!c[2],flipY:!!c[3],a:.85});
 const flo=[];for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++)if(fl(x,y)&&!used.has(y*W+x)&&Math.hypot(x-sp.x,y-sp.y)>4)flo.push([x,y]);
 shuf(flo);
 const deco=[N.bones,N.bones,N.skull,N.rubbleA,N.rubbleB];
 for(const c of flo.slice(0,24))o.static.push({tile:pick(deco),x:c[0],y:c[1],flipX:rnd()<.5,a:.9});
 /* bendera di dinding */
 const tset=new Set(torches.map(t=>(t.x/TS)+","+((t.y-1)/TS)));
 const fcs=(map.layout&&L.faceCells)||null;
 const faces=[];for(let y=0;y<H-1;y++)for(let x=2;x<W-2;x++)if(map.isSolid(x,y)&&fl(x,y+1)&&!tset.has(x+","+y)&&!map.props[y*W+x])faces.push([x,y]);
 for(const f of shuf(faces).slice(0,10))o.animated.push({set:"flag",x:f[0]*TS,y:f[1]*TS,fps:5});
 /* lilin di lantai dekat dinding */
 const cand=flo.filter(c=>!fl(c[0],c[1]-1)||!fl(c[0]-1,c[1])||!fl(c[0]+1,c[1]));
 cand.slice(0,12).forEach((c,i)=>{o.animated.push({set:i%2?"candle2":"candle1",x:c[0]*TS,y:c[1]*TS-2,fps:6});
  o.lights.push({x:c[0]*TS+8,y:c[1]*TS+4,r:34,color:"255,190,90",flicker:.12})});
 for(const k of torches)o.lights.push({x:k.x+8,y:k.y+7,r:72,color:"255,150,60",flicker:.18});
 o.lights.push({x:L.boss.x,y:L.boss.y,r:96,color:"170,90,255",flicker:.08});
 o.lights.push({x:L.start.x,y:L.start.y,r:60,color:"255,210,140",flicker:.06});
 return o}

/* ---------------- NAVIGASI (flow field BFS) ---------------- */
const nav={
 map:null,W:0,H:0,fields:new Map(),
 setMap(m){this.map=m;this.W=m.w;this.H=m.h;this.fields.clear()},
 _sync(g){if(this.map!==g.map)this.setMap(g.map)},
 field(tx,ty){
  const W=this.W,H=this.H,m=this.map;
  tx=Math.max(0,Math.min(W-1,tx));ty=Math.max(0,Math.min(H-1,ty));
  if(m.solid[ty*W+tx]){let b=-1;for(let k=0;k<4;k++){const nx=tx+DX[k],ny=ty+DY[k];if(nx>=0&&ny>=0&&nx<W&&ny<H&&!m.solid[ny*W+nx]){b=ny*W+nx;break}}
   if(b>=0){tx=b%W;ty=(b/W)|0}}
  const key=ty*W+tx;let f=this.fields.get(key);
  if(f){this.fields.delete(key);this.fields.set(key,f);return f}
  f=new Uint16Array(W*H).fill(65535);const q=new Int32Array(W*H);let h=0,t=0;
  f[key]=0;q[t++]=key;
  while(h<t){const c=q[h++],x=c%W,y=(c/W)|0,nd=f[c]+1;
   if(x>0&&!m.solid[c-1]&&f[c-1]===65535){f[c-1]=nd;q[t++]=c-1}
   if(x<W-1&&!m.solid[c+1]&&f[c+1]===65535){f[c+1]=nd;q[t++]=c+1}
   if(y>0&&!m.solid[c-W]&&f[c-W]===65535){f[c-W]=nd;q[t++]=c-W}
   if(y<H-1&&!m.solid[c+W]&&f[c+W]===65535){f[c+W]=nd;q[t++]=c+W}}
  this.fields.set(key,f);
  if(this.fields.size>120)this.fields.delete(this.fields.keys().next().value);
  return f},
 seg(x1,y1,x2,y2,r){
  const m=this.map,dx=x2-x1,dy=y2-y1,n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/4));
  for(let i=0;i<=n;i++){const x=x1+dx*i/n,y=y1+dy*i/n;
   if(m.isSolidAtPixel(x,y)||m.isSolidAtPixel(x+r,y)||m.isSolidAtPixel(x-r,y)||m.isSolidAtPixel(x,y+r)||m.isSolidAtPixel(x,y-r))return false}
  return true},
 _best(f,cx,cy){
  const W=this.W,H=this.H,m=this.map;let best=-1,bd=f[cy*W+cx];
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;
   const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;
   if(m.solid[ny*W+nx])continue;
   if(dx&&dy&&(m.solid[cy*W+nx]||m.solid[ny*W+cx]))continue;
   const v=f[ny*W+nx];if(v<bd){bd=v;best=ny*W+nx}}
  return best},
 /* sudut menuju titik (tx,ty) lewat jalur terpendek; null = langsung saja */
 _pathAng(ent,tx,ty){
  const W=this.W,f=this.field(tx/TS|0,ty/TS|0),cx=Math.max(0,Math.min(W-1,ent.x/TS|0)),cy=Math.max(0,Math.min(this.H-1,ent.y/TS|0)),c=cy*W+cx,d=f[c];
  const nv=ent.__nv;nv.pd=d===65535?9999:d*TS;
  if(d===65535||d===0)return null;
  const n1=this._best(f,cx,cy);if(n1<0)return null;
  let ax=(n1%W)*TS+TS/2,ay=((n1/W)|0)*TS+TS/2;
  const n2=this._best(f,n1%W,(n1/W)|0);
  if(n2>=0){const bx=(n2%W)*TS+TS/2,by=((n2/W)|0)*TS+TS/2;if(this.seg(ent.x,ent.y,bx,by,Math.max(3,ent.r*.85))){ax=bx;ay=by}}
  return Math.atan2(ay-ent.y,ax-ent.x)},
 angXY(g,ent,tx,ty,dflt){
  this._sync(g);
  let nv=ent.__nv;if(!nv)nv=ent.__nv={t:-9,los:true,pd:0,a:null};
  const now=g.time;
  if(now-nv.t>.1){nv.t=now;nv.los=this.seg(ent.x,ent.y,tx,ty,Math.max(3,ent.r*.85));
   if(nv.los){nv.pd=Math.hypot(tx-ent.x,ty-ent.y)}}
  if(nv.los)return dflt;
  const a=this._pathAng(ent,tx,ty);
  return a===null?dflt:a},
 ang(g,ent,target,dflt){return target?this.angXY(g,ent,target.x,target.y,dflt):dflt},
 move(ent,t,dx,dy,dist,target){
  let a=Math.atan2(dy,dx);a=this.ang(ent.game,ent,target,a);
  ent.x+=Math.cos(a)*ent.speed*t;ent.y+=Math.sin(a)*ent.speed*t},
 /* boss berlari kencang saat masih jauh (lewat labirin), normal saat sudah dekat */
 rush(g,ent){const nv=ent.__nv;if(!nv||nv.los)return 1;return Math.max(1,Math.min(3,(nv.pd||0)/180))},
 /* boss baru memulai pola serangan kalau hero sudah cukup dekat */
 inRange(g,ent,target){
  this._sync(g);const nv=ent.__nv;
  const d=Math.hypot(target.x-ent.x,target.y-ent.y);
  if(nv&&nv.los)return d<=300;
  return !!nv&&nv.pd<=130},
 /* titik spawn wave: dekat hero (lewat jalur) tapi tidak menempel */
 spawnPoint(g){
  const dg=g.dungeon,pts=dg.spawnPts&&dg.spawnPts.length?dg.spawnPts:dg.floorPoints;
  const hs=g.heroes.filter(h=>!h.dead),ld=(g.player&&!g.player.dead)?g.player:hs[0];
  if(!ld||!dg.spawnPts)return pts[Math.floor(Math.random()*pts.length)];
  this._sync(g);
  const f=this.field(ld.x/TS|0,ld.y/TS|0),W=this.W;
  const free=p=>!hs.some(h=>Math.hypot(p.x-h.x,p.y-h.y)<90)&&!g.enemies.some(e=>Math.hypot(p.x-e.x,p.y-e.y)<18);
  for(const [lo,hi] of [[7,22],[5,34],[0,9998]]){
   const cand=[];for(const p of pts){const d=f[p.ty*W+p.tx];if(d>=lo&&d<=hi&&free(p))cand.push(p)}
   if(cand.length)return cand[Math.floor(Math.random()*cand.length)]}
  return pts[Math.floor(Math.random()*pts.length)]}
};

/* ---------------- JEBAKAN ---------------- */
const rr=(R,a,b)=>a+(b-a)*R();
function mkTrap(t,R){
 const c=CFG.traps[t.kind],p={kind:t.kind,tx:t.tx,ty:t.ty,x:t.tx*TS+TS/2,y:t.ty*TS+TS/2,t:0,hit:new Set(),cr:0,seed:R()};
 if(t.kind==="poison"){p.s="armed"}
 else{p.s=t.kind==="spike"?"down":"idle";p.cd=rr(R,c.cdMin,c.cdMax)+R()*2.5}
 return p}
const st$=h=>h.__ts||(h.__ts={burn:0,bt:0,poi:0,pt:0,slow:false});
const cap=(h,d)=>CFG.traps.lethal?d:Math.max(0,Math.min(d,Math.floor(h.hp)-1));
const inBox=(h,p,r)=>Math.abs(h.x-p.x)<r&&Math.abs(h.y-p.y)<r;
const near=(g,p,d)=>{const l=g.player;return l&&Math.hypot(l.x-p.x,l.y-p.y)<d};
const sfx=(g,p,kind)=>{if(near(g,p,230))g.events.emit("trap",{kind})};

function strike(g,h,p,frac,label,col){
 if(h.dead||h.invuln>0||g.chain.run>0)return false;
 const d=cap(h,Math.max(1,Math.round(h.maxHp*frac)));
 if(d<=0){h.knock(Math.atan2(h.y-p.y,h.x-p.x),90);return true}
 const ok=h.takeDamage(d,p.x,p.y);
 if(ok)g.fx.damageNumber(h.x,h.y-27,label,col,true);
 return ok}
function dot(g,h,amt,col){
 const d=cap(h,amt);if(d<=0||h.dead)return;
 h.hp=Math.max(0,h.hp-d);h.flash=Math.max(h.flash,.6);g.stats.damageTaken+=d;
 g.fx.damageNumber(h.x+(Math.random()*6-3),h.y-16,d,col);
 if(h.hp<=0&&!h.dead){h.dead=true;g.events.emit("heroDown",h);g.stats.ko++;g.notify(`${h.name} jatuh!`)}}

function stepTrap(g,p,hs,lv){
 const T=CFG.traps;
 if(p.kind==="spike"){const c=T.spike;
  if(p.s==="down"){if(p.t>=p.cd){p.s="warn";p.t=0}}
  else if(p.s==="warn"){if(p.t>=c.warn){p.s="up";p.t=0;p.hit.clear();sfx(g,p,"spike")}}
  else{for(const h of hs){if(h.dead||p.hit.has(h)||!inBox(h,p,9))continue;
    if(strike(g,h,p,c.dmg*lv,"SPIKE!","#e6e2f4"))p.hit.add(h)}
   if(p.t>=c.up){p.s="down";p.t=0;p.cd=rr(Math.random,c.cdMin,c.cdMax)}}}
 else if(p.kind==="fire"){const c=T.fire;
  if(p.s==="idle"){if(p.t>=p.cd){p.s="warn";p.t=0}}
  else if(p.s==="warn"){if(p.t>=c.warn){p.s="burst";p.t=0;p.hit.clear();sfx(g,p,"fire")}}
  else{for(const h of hs){if(h.dead||p.hit.has(h)||Math.hypot(h.x-p.x,h.y-p.y)>c.r)continue;
    if(strike(g,h,p,c.dmg*lv,"BURN!","#ff9a3c")){p.hit.add(h);const s=st$(h);if(s.burn<=0)s.bt=1;s.burn=Math.max(s.burn,c.burnT)}}
   if(p.t>=c.up){p.s="idle";p.t=0;p.cd=rr(Math.random,c.cdMin,c.cdMax)}}}
 else{const c=T.poison;
  if(p.s==="armed"){for(const h of hs){if(!h.dead&&inBox(h,p,8)){p.s="cloud";p.t=0;p.cr=8;sfx(g,p,"poison");g.fx.damageNumber(p.x,p.y-14,"GAS!","#7dff8a",true);break}}}
  else if(p.s==="cloud"){
   p.cr=Math.min(c.cloudR,8+(c.cloudR-8)*p.t/c.grow);
   for(const h of hs){if(h.dead||Math.hypot(h.x-p.x,(h.y-p.y)*1.5)>p.cr+h.r*.5)continue;
    const s=st$(h);if(s.poi<=0){s.pt=1;g.fx.damageNumber(h.x,h.y-27,"POISON","#7dff8a",true)}s.poi=Math.max(s.poi,c.statusT)}
   if(p.t>=c.cloudT){p.s="cool";p.t=0}}
  else if(p.t>=c.rearm-c.cloudT){p.s="armed";p.t=0}}}

function status(g,h,dt,lv){
 const s=h.__ts;if(!s)return;const T=CFG.traps;
 if(h.dead){s.burn=0;s.poi=0}
 else if(g.chain.run<=0){
  if(s.burn>0){s.burn-=dt;s.bt-=dt;if(s.bt<=0){s.bt+=1;dot(g,h,Math.max(1,Math.round(h.maxHp*T.fire.burnDmg*lv)),"#ff9a3c")}}
  if(s.poi>0){s.poi-=dt;s.pt-=dt;if(s.pt<=0){s.pt+=1;dot(g,h,Math.max(1,Math.round(h.maxHp*T.poison.tickDmg*lv)),"#7dff8a")}}}
 const slow=s.poi>0&&!h.dead;
 if(slow!==s.slow){s.slow=slow;if(slow)h.speed*=T.poison.slow;else h.speed/=T.poison.slow}}

const traps={
 CFG,
 onRun(g){
  const L=g.dungeon.layout,R=mkRng(L.seed^0xA5A5A5A5);
  g.traps=L.traps.map(t=>mkTrap(t,R));
  nav.setMap(g.map);
  g.__trapHint=true;
  if(!g.__trapEv){g.__trapEv=1;g.events.on("state",s=>{
   if(s==="playing"&&g.__trapHint){g.__trapHint=false;setTimeout(()=>{try{g.notify("Labirin acak - awas jebakan!")}catch{}},700)}})}},
 update(g,dt){
  const L=g.traps;if(!L)return;
  const lv=1+CFG.lvScale*(((g.waves&&g.waves.level)||1)-1),hs=g.heroes;
  for(const p of L){p.t+=dt;stepTrap(g,p,hs,lv)}
  for(const h of hs)status(g,h,dt,lv)},
 /* dipakai AI hero: hindari melangkah ke area jebakan (kecuali sudah berada di dalamnya) */
 avoid(x,y,fx,fy){
  const g=this.g;if(!g||!g.traps)return false;
  for(const p of g.traps){
   const r=p.kind==="poison"&&p.s==="cloud"?p.cr+2:p.kind==="fire"?13:11;
   if(Math.hypot(x-p.x,y-p.y)<r&&Math.hypot(fx-p.x,fy-p.y)>=r-1)return true}
  return false},
 lights(arr,g){
  const L=g.traps;if(!L)return;
  for(const p of L){
   if(p.kind==="fire"&&p.s!=="idle")arr.push({x:p.x,y:p.y-4,r:p.s==="burst"?58:36,rgb:"255,140,50",a:.9,glow:.25});
   else if(p.kind==="poison"&&p.s==="cloud")arr.push({x:p.x,y:p.y-4,r:p.cr+10,rgb:"110,255,130",a:.6,glow:.16});
   else if(p.kind==="spike"&&p.s==="up")arr.push({x:p.x,y:p.y-4,r:22,rgb:"255,90,90",a:.5,glow:.12})}},
 draw(c,g){
  this.g=g;
  const cam=g.camera,L=g.traps,t=g.time;
  /* rune ruang boss */
  const B=g.dungeon.layout.boss;
  if(B.x>cam.x-60&&B.x<cam.x+cam.viewW+60&&B.y>cam.y-40&&B.y<cam.y+cam.viewH+40){
   c.save();c.translate(Math.round(B.x),Math.round(B.y)+2);
   c.strokeStyle=`rgba(190,90,255,${.35+.15*Math.sin(t*2)})`;c.lineWidth=1;
   for(const r of[38,24]){c.beginPath();c.ellipse(0,0,r,r*.5,0,0,6.2832);c.stroke()}
   c.fillStyle="rgba(220,150,255,.7)";
   for(let i=0;i<8;i++){const a=t*.5+i*.7854;c.fillRect(Math.round(Math.cos(a)*38),Math.round(Math.sin(a)*19),2,2)}
   c.restore()}
  if(!L)return;
  for(const p of L){
   if(p.x<cam.x-30||p.x>cam.x+cam.viewW+30||p.y<cam.y-30||p.y>cam.y+cam.viewH+30)continue;
   (p.kind==="spike"?dSpike:p.kind==="fire"?dFire:dPoison)(c,p,t)}},
 /* efek status di depan sprite hero (dipanggil dari Hero.draw) */
 heroFx(c,h,x,y){
  const s=h.__ts;if(!s||h.dead)return;const t=this.g?this.g.time:0;
  if(s.burn>0){for(let i=0;i<4;i++){const fx=x+Math.sin(t*9+i*1.9)*4,fy=y-3-((t*16+i*4.5)%11);
    c.fillStyle=i%2?"#ffb04a":"#ff5a1f";c.fillRect(Math.round(fx),Math.round(fy),1,2)}}
  if(s.poi>0){for(let i=0;i<3;i++){const fx=x+Math.sin(t*5+i*2.3)*5,fy=y-4-((t*9+i*4)%12);
    c.fillStyle=i%2?"#9dff9a":"#4fbf6a";c.fillRect(Math.round(fx),Math.round(fy),2,2)}}}
};

/* ---- gambar jebakan (pixel-art prosedural, tanpa aset baru) ---- */
function dSpike(c,p,t){
 const x=p.tx*TS,y=p.ty*TS,w=p.s==="warn",u=p.s==="up";
 c.fillStyle="#2a2238";c.fillRect(x+1,y+1,14,14);
 c.fillStyle=w?(Math.floor(t*12)%2?"#ff5a4a":"#7a2a2a"):"#6a6286";
 c.fillRect(x+1,y+1,14,1);c.fillRect(x+1,y+14,14,1);c.fillRect(x+1,y+1,1,14);c.fillRect(x+14,y+1,1,14);
 for(const[hx,hy]of[[4,4],[10,4],[4,10],[10,10]]){
  c.fillStyle="#0d0814";c.fillRect(x+hx,y+hy,2,2);
  if(w){c.fillStyle="#bdb8d0";c.fillRect(x+hx,y+hy-1,2,1)}
  else if(u){const h=Math.max(1,Math.round(7*Math.min(1,p.t/.07)));
   c.fillStyle="#e6e2f4";c.fillRect(x+hx,y+hy+2-h,2,h);c.fillStyle="#9a96b4";c.fillRect(x+hx+1,y+hy+2-h,1,h);
   c.fillStyle="#fff";c.fillRect(x+hx,y+hy+2-h,1,1)}}
 if(u){c.fillStyle="rgba(255,60,60,.2)";c.fillRect(x,y,16,16)}}
function dFire(c,p,t){
 const x=p.tx*TS,y=p.ty*TS,w=p.s==="warn",b=p.s==="burst";
 c.fillStyle="#2b1612";c.fillRect(x+1,y+1,14,14);
 c.fillStyle="#6a321c";c.fillRect(x+1,y+1,14,1);c.fillRect(x+1,y+14,14,1);c.fillRect(x+1,y+1,1,14);c.fillRect(x+14,y+1,1,14);
 const gl=w?.5+.5*Math.sin(t*22):b?1:.2+.12*Math.sin(t*3+p.seed*6);
 c.fillStyle=`rgba(255,${Math.round(100+gl*80)},40,${(.3+gl*.6).toFixed(2)})`;
 for(let i=0;i<3;i++)c.fillRect(x+3,y+4+i*4,10,2);
 if(b){const F=CFG.traps.fire,k=Math.min(1,p.t/.12)*(p.t>F.up-.2?Math.max(0,(F.up-p.t)/.2):1);
  for(let i=0;i<7;i++){const fx=x+2+i*2,h=Math.max(1,(6+Math.sin(t*25+i*1.7+p.seed*9)*3+(i%3)*2)*k);
   c.fillStyle="#ff5a1f";c.fillRect(fx,Math.round(y+14-h),2,Math.round(h));
   c.fillStyle="#ff9a3c";c.fillRect(fx,Math.round(y+14-h*.7),2,Math.round(h*.7));
   c.fillStyle="#ffe08a";c.fillRect(fx,Math.round(y+14-h*.4),2,Math.round(h*.4))}
  c.fillStyle=`rgba(255,120,40,${(.18*k).toFixed(2)})`;c.beginPath();c.ellipse(x+8,y+9,F.r,F.r*.65,0,0,6.2832);c.fill()}}
function dPoison(c,p,t){
 const x=p.tx*TS,y=p.ty*TS,on=p.s==="armed";
 c.fillStyle=on?"#1d3a26":"#23282a";c.fillRect(x+2,y+2,12,12);
 c.fillStyle=on?"#4fbf6a":"#566066";c.fillRect(x+2,y+2,12,1);c.fillRect(x+2,y+13,12,1);c.fillRect(x+2,y+2,1,12);c.fillRect(x+13,y+2,1,12);
 if(on){c.fillStyle="#9dff9a";c.fillRect(x+5,y+5,2,2);c.fillRect(x+9,y+5,2,2);c.fillRect(x+7,y+8,2,1);c.fillRect(x+6,y+10,4,1);
  c.fillStyle=`rgba(120,255,140,${(.1+.08*Math.sin(t*3+p.seed*6)).toFixed(2)})`;c.beginPath();c.ellipse(x+8,y+8,12,7,0,0,6.2832);c.fill()}
 if(p.s==="cloud"){const P=CFG.traps.poison,f=Math.min(1,(P.cloudT-p.t)/.7),r=p.cr;
  c.save();c.globalAlpha=.3*f;c.fillStyle="#58d66e";c.beginPath();c.ellipse(p.x,p.y,r,r*.62,0,0,6.2832);c.fill();
  c.globalAlpha=.22*f;c.fillStyle="#b8ffb0";c.beginPath();c.ellipse(p.x,p.y-1,r*.6,r*.38,0,0,6.2832);c.fill();
  c.globalAlpha=.8*f;c.fillStyle="#d4ffd0";
  for(let i=0;i<6;i++){const a=p.seed*20+i*1.05+t*.4,d=r*(.25+.6*((i*37%10)/10)),by=((t*10+i*5)%9);
   c.fillRect(Math.round(p.x+Math.cos(a)*d),Math.round(p.y+Math.sin(a)*d*.6-by),1,1)}
  c.restore()}}

window.__dg={generate,build,decor,CFG,TS};
window.__nav=nav;
window.__traps=traps;
})();
});

/* >>> blok #12 [blok-12] */
HC.add(12,"blok-12",function(){
/* ===== DUNGEON THEME SELECTION =====
   Hanya mengganti gambar tile (visual). Layout map, collision, spawn, pathfinding, wave, boss, tower, trap, kartu
   tidak disentuh. Tema = tabel pemetaan indeks tile (kolom,baris) yang SAMA dengan Dungeon_Tileset.png:
   floor [1-4,1-3] | wallTop [1-4,0] | wallBottom [1-4,4] | wallLeft [0,1-3] | wallRight [5,1-3] | deep [8,7]
   crate [8,3] | dekor bones [8,6] skull [7,7] rubbleA [9,4] rubbleB [9,5] webCorner [4,6] webSmall [5,6]
   Tema "original" memakai tileset bawaan; "dessert" memakai tileset 160x160 yang digambar saat dibutuhkan. */
(()=>{"use strict";
const KEY="hollowCrypt.dungeonTheme";
const THEMES=[{id:"original",name:"Original Dungeon",sub:"Batu & bata klasik"},{id:"dessert",name:"Dessert Dungeon",sub:"Cokelat, waffle, cake & permen"}];
let cur="original",cache=null;
try{const v=localStorage.getItem(KEY);if(THEMES.some(t=>t.id===v))cur=v}catch(e){}
const P=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const rng=a=>()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const C={k0:"#2a160f",k1:"#3d2318",k2:"#5b3624",k3:"#7b4b30",k4:"#9a6340",w0:"#b9783a",w1:"#d99f58",w2:"#efc27f",w3:"#f7d9a2",
 cr:"#fff2de",pk:"#f58db4",pd:"#d55f8e",mt:"#8fe3c4",rd:"#e0364a",yl:"#ffd95a",bl:"#7ec8ff"};

/* gambar ke buffer piksel -> mudah diuji di luar browser */
function paint(){
 const S=160,px=new Uint8ClampedArray(S*S*4);let ox=0,oy=0;
 const dot=(x,y,c)=>{if(x<0||y<0||x>15||y>15)return;const k=((oy+y)*S+ox+x)*4,q=P(C[c]);px[k]=q[0];px[k+1]=q[1];px[k+2]=q[2];px[k+3]=255};
 const R=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)dot(x+i,y+j,c)};
 const cell=(cx,cy,fn)=>{ox=cx*16;oy=cy*16;fn(rng((cx*131+cy*977+11)>>>0))};
 const spr=(r,n,x0,y0,w,h)=>{for(let i=0;i<n;i++)dot(x0+(r()*w|0),y0+(r()*h|0),["pk","mt","yl","cr","bl"][r()*5|0])};
 /* lantai: waffle */
 for(let v=0;v<12;v++)cell(1+v%4,1+(v/4|0),r=>{
  R(0,0,16,16,"w0");
  for(let i=0;i<16;i+=8)for(let j=0;j<16;j+=8){R(i+1,j+1,7,7,"w1");R(i+1,j+1,7,1,"w2");R(i+1,j+1,1,7,"w2");R(i+3,j+3,3,3,"w2");R(i+3,j+3,2,1,"w3")}
  const t=v%4;
  if(t===1)spr(r,5,1,1,14,14);
  if(t===2){const x=2+(r()*9|0),y=2+(r()*9|0);R(x,y,4,3,"k3");R(x+1,y+1,3,3,"k3");R(x+1,y,2,1,"k4")}
  if(t===3){const x=3+(r()*7|0),y=3+(r()*7|0);R(x,y,4,4,"cr");R(x+1,y+1,2,2,"pk")}});
 /* dinding menghadap selatan: bar cokelat + icing meleleh */
 for(let k=0;k<4;k++)cell(1+k,0,r=>{
  R(0,0,16,16,"k2");
  for(const[x,y]of[[0,3],[8,3],[4,9],[12,9],[0,9]])R(x,y,1,6,"k1");
  R(0,8,16,1,"k1");R(0,14,16,2,"k0");
  for(let x=0;x<16;x++){const d=((x*7+k*5)%5===0?3:(x+k)%3===0?1:0);R(x,0,1,4+d,"pk");dot(x,3+d,"pd");dot(x,0,"cr")}
  R(0,3,16,1,"pk");for(let x=0;x<16;x+=3)dot((x+k*2)%16,4+(x%2),"cr")});
 /* dinding menghadap utara: permukaan atas cokelat */
 for(let k=0;k<4;k++)cell(1+k,4,r=>{
  R(0,0,16,16,"k2");R(0,0,16,1,"k4");R(0,1,16,2,"k3");R(0,13,16,3,"k1");
  R(7,3,1,10,"k1");R(0,8,16,1,"k1");spr(r,3,1,4,14,8)});
 /* dinding samping */
 for(let j=0;j<3;j++){
  cell(0,1+j,r=>{R(0,0,16,16,"k2");R(0,(j*3+5)%16,14,1,"k1");R(0,(j*3+12)%16,14,1,"k1");R(11,0,1,16,"k3");R(12,0,2,16,"k4");R(14,0,2,16,"pk");R(15,0,1,16,"pd");spr(r,2,1,1,9,14)});
  cell(5,1+j,r=>{R(0,0,16,16,"k2");R(2,(j*3+5)%16,14,1,"k1");R(2,(j*3+12)%16,14,1,"k1");R(4,0,1,16,"k3");R(2,0,2,16,"k4");R(0,0,2,16,"pk");R(0,0,1,16,"pd");spr(r,2,6,1,9,14)})}
 /* dinding dalam */
 cell(8,7,()=>{R(0,0,16,16,"k0");for(let i=0;i<16;i+=8){R(i,0,1,16,"k1");R(0,i,16,1,"k1")}});
 /* crate: kotak hadiah */
 cell(8,3,()=>{R(1,4,14,11,"pd");R(2,5,12,9,"pk");R(2,5,12,1,"cr");R(1,3,14,3,"pd");R(2,4,12,1,"cr");R(2,5,12,1,"pk");
  R(7,3,2,12,"cr");R(2,9,12,2,"cr");R(5,1,3,3,"yl");R(8,1,3,3,"yl");R(7,2,2,2,"w0");R(2,13,12,1,"pd")});
 /* dekor */
 cell(8,6,()=>{for(let i=0;i<9;i++){const c=i%2?"rd":"cr";dot(3+i,12-i,c);dot(4+i,12-i,c)}R(10,3,3,1,"rd");dot(13,4,"cr");dot(13,5,"rd")}); // candy cane
 cell(7,7,()=>{R(3,3,10,9,"k0");R(4,4,8,7,"cr");R(5,3,6,1,"cr");R(4,4,8,1,"pk");R(5,3,6,1,"pk");dot(5,5,"pd");dot(10,5,"yl");dot(6,4,"cr");R(5,6,2,2,"rd");R(9,6,2,2,"rd");dot(5,6,"yl");dot(9,6,"yl");R(7,8,2,1,"k1");R(5,11,6,2,"cr");dot(6,12,"k1");dot(8,12,"k1");dot(10,12,"k1");dot(11,5,"mt")}); // tengkorak kue mini
 cell(9,4,r=>{for(const[x,y]of[[3,8],[8,5],[9,10],[5,12]]){R(x,y,3,2,"k3");dot(x,y+1,"k1");dot(x+2,y,"k4")}R(6,8,1,1,"k0");R(10,11,1,1,"k0")}); // remah cookie
 cell(9,5,()=>{R(3,8,5,5,"cr");R(3,12,5,1,"w3");R(4,9,1,1,"pk");R(9,6,4,4,"cr");R(9,9,4,1,"w3");R(10,7,1,1,"pk")}); // marshmallow
 cell(4,6,r=>{for(let y=0;y<9;y++)for(let x=0;x<9;x++)if(x+y<9&&(x+y<4||r()>.4))dot(x,y,(x+y)%2?"pk":"cr")}); // cotton candy sudut
 cell(5,6,r=>{for(let y=0;y<5;y++)for(let x=0;x<5;x++)if(x+y<5&&(x+y<2||r()>.4))dot(x,y,(x+y)%2?"cr":"pk")});
 return px}

function dessertSheet(){
 if(cache)return cache;
 const px=paint(),c=document.createElement("canvas");c.width=c.height=160;
 c.getContext("2d").putImageData(new ImageData(px,160,160),0,0);return cache=c}

window.__theme={
 list:THEMES,
 get:()=>cur,
 set(id){if(!THEMES.some(t=>t.id===id))return;cur=id;try{localStorage.setItem(KEY,id)}catch(e){}
  document.querySelectorAll("[data-theme-id]").forEach(b=>b.classList.toggle("on",b.dataset.themeId===id))},
 /* dipanggil TileMap.draw: kembalikan gambar tileset sesuai tema */
 tileset(assets){const o=assets.get("tileset");return cur==="dessert"?dessertSheet():o},
 _paint:paint};

/* UI pemilih tema di layar judul */
function mount(){
 const start=document.getElementById("btn-start");if(!start||document.getElementById("theme-pick"))return;
 const box=document.createElement("div");box.id="theme-pick";
 box.innerHTML='<div class="theme-t">Tema Dungeon</div><div class="theme-row"></div>';
 const row=box.querySelector(".theme-row");
 for(const t of THEMES){const b=document.createElement("button");b.type="button";b.className="theme-opt";b.dataset.themeId=t.id;
  b.innerHTML="<b></b><small></small>";b.firstChild.textContent=t.name;b.lastChild.textContent=t.sub;
  b.onclick=()=>window.__theme.set(t.id);row.appendChild(b)}
 start.parentNode.insertBefore(box,start);window.__theme.set(cur)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
});

/* >>> blok #14 [blok-14] */
HC.add(14,"blok-14",function(){
/* ===== CAKE MONSTER SKIN (tema Dessert) =====
   Mewarnai ulang sprite sheet skeleton1/skeleton2 per piksel. Ukuran sheet, ukuran frame (32x32), jumlah & urutan frame
   TIDAK berubah, jadi animasi, hitbox, statistik, dan combat tetap sama. Hanya warna/hiasan piksel yang diganti. */
(()=>{"use strict";
const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const K=(r,g,b)=>r+","+g+","+b;
const BONE={[K(103,96,87)]:0,[K(179,178,161)]:1,[K(230,230,230)]:2};
const STEEL={[K(109,117,141)]:0,[K(179,185,209)]:1,[K(218,224,234)]:2};
const WOOD={[K(75,55,38)]:0,[K(121,89,63)]:1};
const OUT=K(37,19,26),CLOTH=K(155,83,74);
const HEAD=["#8a4b36","#f6e2c8","#fff8ec"];                      // krim dengan bayangan cokelat
const LAYER=[["#c9a98a","#f2dcc0","#fff7ea"],                     // lapisan krim
 ["#2e170f","#5b3624","#8a5436"],                                  // lapisan cokelat
 ["#b04a79","#f58db4","#ffc2d9"]];                                 // lapisan strawberry
const SPR=["#7fe3c4","#ffd95a","#7ec8ff","#ff6fa5"];
const H=(x,y)=>{let h=(Math.imul(x+11,374761393)+Math.imul(y+7,668265263))>>>0;h=Math.imul(h^h>>>13,1274126177)>>>0;return(h^h>>>16)>>>0};

function skinPixels(d,W,Hh,FW){
 const out=new Uint8ClampedArray(d.length),FR=Math.floor(W/FW);
 for(let f=0;f<FR;f++){
  const ox=f*FW,cls=[],set=(x,y,c)=>{const q=hx(c),k=(y*W+ox+x)*4;out[k]=q[0];out[k+1]=q[1];out[k+2]=q[2];out[k+3]=255};
  let ymin=1e9;
  for(let y=0;y<Hh;y++){cls[y]=[];for(let x=0;x<FW;x++){const k=(y*W+ox+x)*4;
   if(d[k+3]<10){cls[y][x]=null;continue}
   const key=K(d[k],d[k+1],d[k+2]);let c;
   if(key in BONE){c={t:"b",s:BONE[key]};if(y<ymin)ymin=y}
   else if(key in STEEL)c={t:"s",s:STEEL[key]};else if(key in WOOD)c={t:"w",s:WOOD[key]};
   else if(key===CLOTH)c={t:"r"};else if(key===OUT)c={t:"o"};else c={t:"x",k:[d[k],d[k+1],d[k+2]]};
   cls[y][x]=c}}
  const at=(x,y)=>(y>=0&&y<Hh&&x>=0&&x<FW)?cls[y][x]:null,isB=(x,y)=>{const c=at(x,y);return!!c&&c.t==="b"};
  /* 1) warna dasar */
  for(let y=0;y<Hh;y++)for(let x=0;x<FW;x++){const c=cls[y][x];if(!c)continue;
   if(c.t==="b"){
    if(y<=ymin+6){set(x,y,HEAD[c.s])}
    else{const L=LAYER[[0,0,1,1,2,1][y%6]];set(x,y,L[c.s]);if(c.s>0&&H(x,y)%19===0)set(x,y,SPR[H(y,x)%4])}}
   else if(c.t==="s"){const st=((x+y)>>1)&1;set(x,y,c.s===0?(st?"#8f1f33":"#d9bcc4"):c.s===1?(st?"#e0364a":"#fff0f0"):(st?"#ff6b7f":"#ffffff"))}
   else if(c.t==="w")set(x,y,c.s?"#c4783a":"#4a2a14");
   else if(c.t==="r")set(x,y,"#d42a58");
   else if(c.t==="o")set(x,y,"#2a0f1e");
   else{const k=((y*W+ox+x)*4);out[k]=c.k[0];out[k+1]=c.k[1];out[k+2]=c.k[2];out[k+3]=255}}
  if(ymin>1e8)continue;
  /* 2) frosting meleleh di puncak kepala/bahu */
  for(let x=0;x<FW;x++){let y0=-1;for(let y=0;y<Hh;y++)if(isB(x,y)){y0=y;break}
   if(y0<0||y0>ymin+3)continue;
   set(x,y0,H(x,7)%4===0?"#ffffff":"#ff9cc4");
   if(H(x,f>>1)%3===0&&isB(x,y0+1))set(x,y0+1,"#f06fa3");
   if(H(x,5)%7===0&&isB(x,y0+2))set(x,y0+2,"#d55f8e")}
  /* 3) taring: baris terbawah kepala, selang-seling */
  for(let x=0;x<FW;x++){let yb=-1;for(let y=ymin;y<=ymin+6&&y<Hh;y++)if(isB(x,y))yb=y;
   if(yb>=ymin+4&&at(x,yb+1)&&at(x,yb+1).t==="o"&&x%2===0)set(x,yb,"#ffffff")}
  /* 4) mata bercahaya + alis marah: lubang mata = deretan outline 2-3 px diapit tulang */
  for(let y=ymin;y<=ymin+7&&y<Hh;y++)for(let x=0;x<FW;x++){
   const c=at(x,y);if(!c||c.t!=="o"||(at(x-1,y)&&at(x-1,y).t==="o"))continue;
   let x1=x;while(at(x1+1,y)&&at(x1+1,y).t==="o")x1++;
   const n=x1-x+1;if(n<2||n>3||!isB(x-1,y)||!isB(x1+1,y))continue;
   const top=!(at(x,y-1)&&at(x,y-1).t==="o");
   for(let i=x;i<=x1;i++)set(i,y,top?"#ffb347":"#ff1f35");
   if(top&&isB(x,y-1))set(x,y-1,"#2a0f1e")}}
 return out}

const cache=new Map();
window.__theme.skin=function(name,img){
 if(window.__theme.get()!=="dessert"||!/^skeleton[12]_/.test(name)||!img||!img.width)return img;
 let c=cache.get(name);if(c&&c.src===img)return c.cv;
 try{const w=img.width,h=img.height,a=document.createElement("canvas");a.width=w;a.height=h;
  const g=a.getContext("2d");g.drawImage(img,0,0);const id=g.getImageData(0,0,w,h);
  const px=skinPixels(id.data,w,h,32),b=document.createElement("canvas");b.width=w;b.height=h;
  b.getContext("2d").putImageData(new ImageData(px,w,h),0,0);cache.set(name,{src:img,cv:b});return b}
 catch(e){console.warn("[theme] skin monster kue gagal, pakai sprite asli",e);return img}};
window.__theme._skinPixels=skinPixels;
})();
});
