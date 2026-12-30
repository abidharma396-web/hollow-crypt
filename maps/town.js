/* ===== maps/town.js — Map Town Hub: aset, terrain, bangunan, interior, navigasi, siang-malam, cuaca, alam =====
   Dipecah dari HollowCrypt_TownHub_Phase53_DeepForest.html. Nomor blok = urutan eksekusi asli. */

/* >>> blok #39 [blok-39] */
HC.add(39,"blok-39",function(){
/* ===== TOWN HUB UPDATE 1.2 — PHASE 1: RESOURCES & ASSETS =====
   Modul aset mandiri (BELUM terhubung ke game: map kota = Phase 2, eksterior bangunan final = Phase 3, interior & interaksi = fase berikutnya).
   Tidak ada hook ke combat, kartu, pet, senjata, maupun save data. Tidak menambah key localStorage.
   Gaya: pixel art grid 16x16, outline #25131a (sama dengan hero/musuh lama), tanpa anti-alias, palet terbatas (lihat PAL).
   Semua gambar dibuat prosedural saat pertama kali diminta (lazy + cache), jadi tidak menambah beban render game.
   Aset lama yang dipakai ulang (lewat game.assets): tileset, characters, torch, coin, potion, chest, candlestick, flag, keys, flasks.
   API: window.__townAssets = { SPEC, PAL, list(cat), get(name,t), draw(ctx,name,x,y,opt), building(opts), validate(), atlas(), sheet(el), openPreview(), reuse(name) }
   Pratinjau visual: buka game dengan  #town-assets  di URL (mis. ...html#town-assets). Tanpa itu, tidak ada yang berubah di game. */
(()=>{
"use strict";
const TAU=Math.PI*2,R=Math.round;
const PAL={
 o:"#25131a",
 g0:"#2f6b2a",g1:"#3f8532",g2:"#4e9a3a",g3:"#6cb64a",g4:"#8fd35e",
 d0:"#8a5a2e",d1:"#a8703a",d2:"#c58b4d",d3:"#dba463",d4:"#edc383",
 c0:"#5e5e6c",c1:"#7c7c8a",c2:"#9a9aa6",c3:"#b9b9c4",c4:"#d8d8e0",
 p1:"#b4ac9a",p2:"#cfc8b8",p3:"#e6e0d2",
 w0:"#2d6fb8",w1:"#3f8fd8",w2:"#7cc4f0",w3:"#d6f1ff",
 k0:"#4a2c18",k1:"#6a4326",k2:"#8a5a33",k3:"#a8743f",k4:"#c79257",
 r1:"#8f2f2d",r2:"#b8433a",r3:"#d96a52",
 t1:"#b27f2a",t2:"#d9a441",t3:"#f0c968",
 b1:"#3a5278",b2:"#4f6d9a",b3:"#7d9bc7",
 m1:"#d2c3a6",m2:"#efe4cf",m3:"#fff6e4",
 s1:"#6f6d7a",s2:"#8e8c96",s3:"#aaa8b4",
 l0:"#1f4f26",l1:"#2e6f2d",l2:"#3d8b37",l3:"#66b34b",
 n0:"#215c36",n1:"#2f7a46",n2:"#4a9b5e",
 e1:"#5e6270",e2:"#90919e",e3:"#adc1cf",
 red:"#d4453b",blu:"#3f7fd0",grn:"#5cbf6a",yel:"#f2c14e",pur:"#8a5ad0",wht:"#f4efe6",gold:"#f2c14e",gold2:"#c78a12",
 skin:"#e1a171",skin2:"#c48c64",sk3:"#f0bd8f",
 pk:"#e58aa8",or:"#e8892d",dk:"#373737",dk2:"#4a4a52",
 /* tambahan khusus NPC & potret */
 v1:"#5c8f4a",v2:"#3f6b34",ha:"#b8582b",hb:"#8a3f1e",wh1:"#eeeef2",wh2:"#b8b8c4",ro1:"#6a5a8a",ro2:"#4a3c68",st1:"#7c8394",st2:"#8a96a8",dk3:"#2a1a10",mt1:"#a8503a",mt2:"#6f2f20",bk1:"#2a2a30",bk2:"#15151a",pb1:"#3d253b",pb2:"#4c2f49",pb3:"#362030"
};
const OUT=PAL.o;
/* ---------- primitif gambar (tanpa anti-alias) ---------- */
const mk=(w,h)=>{const cv=document.createElement("canvas");cv.width=w;cv.height=h;const c=cv.getContext("2d",{willReadFrequently:true});c.imageSmoothingEnabled=false;return{cv,c,w,h}};
const rc=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const px=(c,x,y,col)=>{c.fillStyle=col;c.fillRect(x,y,1,1)};
const el=(c,cx,cy,rx,ry,col)=>{c.fillStyle=col;for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy<=1)c.fillRect(x,y,1,1)}};
const ln=(c,x0,y0,x1,y1,col)=>{c.fillStyle=col;let dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx+dy;for(;;){c.fillRect(x0,y0,1,1);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}};
const tri=(c,x0,y0,x1,y1,x2,y2,col)=>{c.fillStyle=col;const minY=Math.min(y0,y1,y2),maxY=Math.max(y0,y1,y2);for(let y=minY;y<=maxY;y++)for(let x=Math.min(x0,x1,x2);x<=Math.max(x0,x1,x2);x++){const d=(y1-y2)*(x0-x2)+(x2-x1)*(y0-y2),a=((y1-y2)*(x+.5-x2)+(x2-x1)*(y+.5-y2))/d,b=((y2-y0)*(x+.5-x2)+(x0-x2)*(y+.5-y2))/d,g=1-a-b;if(a>=0&&b>=0&&g>=0)c.fillRect(x,y,1,1)}};
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=(t+Math.imul(t^t>>>7,61|t))^t;return((t^t>>>14)>>>0)/4294967296}}
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
/* outline dalam: piksel tepi (punya tetangga transparan) diganti warna outline */
function outline(m,col){
 const{c,w,h}=m,d=c.getImageData(0,0,w,h),a=d.data,A=(x,y)=>x<0||y<0||x>=w||y>=h?0:a[(y*w+x)*4+3],o=hex(col||OUT),edge=[];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(A(x,y)>0&&(!A(x-1,y)||!A(x+1,y)||!A(x,y-1)||!A(x,y+1)))edge.push([x,y]);
 for(const[x,y]of edge){const i=(y*w+x)*4;a[i]=o[0];a[i+1]=o[1];a[i+2]=o[2];a[i+3]=255}
 c.putImageData(d,0,0);return m}
const copy=(m)=>{const n=mk(m.w,m.h);n.c.drawImage(m.cv,0,0);return n};
const stamp=(dst,src,x,y)=>dst.c.drawImage(src.cv||src,R(x),R(y));

/* ---------- registri aset (lazy) ---------- */
const REG={},CACHE={};
/* def(kategori, nama, w, h, fn(m,k,rnd), {frames, fps, anchor:'tl'|'bc', outline:bool, fx:bool, desc}) */
function def(cat,name,w,h,fn,o){o=o||{};REG[name]={cat,name,w,h,fn,frames:o.frames||1,fps:o.fps||2,anchor:o.anchor||(cat==="tile"||cat==="itile"?"tl":"bc"),outline:o.outline!==undefined?o.outline:!(cat==="tile"||cat==="itile"||o.fx),fx:!!o.fx,desc:o.desc||"",seed:o.seed||(name.length*977+w*31+h)}}
function build(name){
 if(CACHE[name])return CACHE[name];
 const d=REG[name];if(!d)return null;
 const fr=[];
 for(let k=0;k<d.frames;k++){const m=mk(d.w,d.h),r=rng(d.seed+k*0);d.fn(m,k,rng(d.seed),d);if(d.outline)outline(m);fr.push(m.cv)}
 return CACHE[name]={def:d,frames:fr}}

/* ================= TERRAIN TILES (16x16, tanpa outline) ================= */
const speck=(m,r,base,cols,n)=>{rc(m.c,0,0,16,16,base);for(let i=0;i<n;i++)px(m.c,Math.floor(r()*16),Math.floor(r()*16),cols[Math.floor(r()*cols.length)])};
for(const[n,s]of[["a",11],["b",23],["c",37]])def("tile","grass_"+n,16,16,(m,k,r)=>{speck(m,r,PAL.g2,[PAL.g1,PAL.g1,PAL.g3,PAL.g3,PAL.g4],26)},{seed:s,desc:"rumput dasar (3 variasi untuk menghindari pola berulang)"});
def("tile","grass_tuft",16,16,(m,k,r)=>{const c=m.c,pts=[];
 for(let i=0;i<4;i++){let x,y,t=0;do{x=2+Math.floor(r()*11);y=5+Math.floor(r()*9);t++}while(t<9&&pts.some(p=>Math.abs(p[0]-x)<4&&Math.abs(p[1]-y)<3));pts.push([x,y])}
 for(const[x,y]of pts){const h=4+Math.floor(r()*2);
  for(const[dx,hh,lean]of[[0,h,0],[-1,h-1,-1],[1,h-2,1]])for(let i=0;i<hh;i++){const col=i===hh-1?PAL.g4:i>=hh-2?PAL.g3:dx<0?PAL.g1:PAL.g2;px(c,x+dx+(i>=hh-2?lean:0),y-1-i,col)}
  px(c,x-1,y,PAL.g0);px(c,x,y,PAL.g0);px(c,x+1,y,PAL.g0)}},{seed:5,desc:"overlay rumput tinggi v2 (3 bilah per rumpun, ujung terang, pangkal gelap; transparan)"});
for(const[n,cols]of[["white",[PAL.wht,PAL.yel]],["pink",[PAL.pk,PAL.wht]],["blue",[PAL.b3,PAL.wht]]])def("tile","flowers_"+n,16,16,(m,k,r)=>{for(let i=0;i<5;i++){const x=1+Math.floor(r()*13),y=2+Math.floor(r()*12);px(m.c,x,y+1,PAL.g1);px(m.c,x,y,cols[0]);if(i%2)px(m.c,x+1,y,cols[1])}},{seed:n.length*13,desc:"overlay bunga (transparan)"});
def("tile","dirt",16,16,(m,k,r)=>{const c=m.c,Dc=[PAL.d0,PAL.d1,PAL.d2,PAL.d3,PAL.d4],G=[];
 for(let j=0;j<4;j++)for(let i=0;i<4;i++)G.push(hs(i,j,41));
 const vn=(x,y)=>{const fx=x/4,fy=y/4,i=Math.floor(fx),j=Math.floor(fy),tx=fx-i,ty=fy-j,a=G[(j&3)*4+(i&3)],b=G[(j&3)*4+((i+1)&3)],e=G[((j+1)&3)*4+(i&3)],f=G[((j+1)&3)*4+((i+1)&3)],u=tx*tx*(3-2*tx),w=ty*ty*(3-2*ty);return a+(b-a)*u+(e-a)*w+(a-b-e+f)*u*w};
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){let v=.5+(vn(x,y)-.5)*.3+(hs(x,y,3)-.5)*.3;c.fillStyle=ramp(Dc,v,x,y);c.fillRect(x,y,1,1)}
 for(let i=0;i<2;i++){const x=2+Math.floor(r()*10),y=2+Math.floor(r()*10);rc(c,x,y,2,1,PAL.d3);rc(c,x,y+1,2,1,PAL.d1)}
 {const x=2+Math.floor(r()*10),y=2+Math.floor(r()*11);rc(c,x,y,2,1,PAL.d1);px(c,x,y-1,PAL.d3)}},{seed:41,desc:"jalan tanah v2 (bercak tanah halus yang menyambung, kerikil berbayang, retakan; tileable + flip)"});
/* tepi rumput di atas jalan tanah: overlay transparan, n/e/s/w + sudut */
const fringe=(m,side,r)=>{const c=m.c;for(let i=0;i<16;i++){const t=2+((i*7+3)%3)+(r()<.35?1:0);for(let j=0;j<t;j++){const[x,y]=side==="n"?[i,j]:side==="s"?[i,15-j]:side==="w"?[j,i]:[15-j,i];px(c,x,y,j===t-1?PAL.g1:PAL.g2)}}};
for(const s of["n","e","s","w"])def("tile","dirt_edge_"+s,16,16,(m,k,r)=>fringe(m,s,r),{seed:60+s.charCodeAt(0),desc:"transisi rumput→tanah, sisi "+s});
for(const[s,fx,fy]of[["nw",0,0],["ne",1,0],["sw",0,1],["se",1,1]])def("tile","dirt_corner_"+s,16,16,(m,k,r)=>{const c=m.c;for(let y=0;y<6;y++)for(let x=0;x<6;x++){const dd=Math.hypot(x+.5,y+.5);if(dd<=5.8){const X=fx?15-x:x,Y=fy?15-y:y;px(c,X,Y,dd>4.4?PAL.g1:PAL.g2)}}},{seed:70,desc:"sudut luar rumput→tanah, "+s});
/* batu jalan */
for(const[n,s]of[["a",81],["b",97]])def("tile","cobble_"+n,16,16,(m,k,r)=>{const c=m.c;rc(c,0,0,16,16,PAL.c1);const rows=[[0,5],[5,11],[11,16]];rows.forEach(([y0,y1],ri)=>{let x=ri%2?-3:0;while(x<16){const w=5+Math.floor(r()*3);const x0=Math.max(0,x+1),x1=Math.min(16,x+w);if(x1>x0){rc(c,x0,y0+1,x1-x0,y1-y0-1,PAL.c2);rc(c,x0,y0+1,x1-x0,1,PAL.c3);if(r()<.5)px(c,x0+1,y0+2,PAL.c4);rc(c,x0,y1-1,x1-x0,1,PAL.c1)}x+=w}});for(let i=0;i<4;i++)px(c,Math.floor(r()*16),Math.floor(r()*16),PAL.c0)},{seed:s,desc:"jalan batu "+n});
for(const[n,s]of[["a",111],["b",127]])def("tile","plaza_"+n,16,16,(m,k,r)=>{const c=m.c;rc(c,0,0,16,16,PAL.p1);for(const[x,y]of[[0,0],[8,0],[0,8],[8,8]]){rc(c,x+(n==="b"&&y?4:0)%16,y,7,7,PAL.p2);rc(c,x+(n==="b"&&y?4:0)%16,y,7,1,PAL.p3);rc(c,x+(n==="b"&&y?4:0)%16,y,1,7,PAL.p3);if(r()<.4)px(c,x+3,y+3,PAL.p1)}},{seed:s,desc:"lantai plaza batu terang "+n});
def("tile","water",16,16,(m,k)=>{const c=m.c;rc(c,0,0,16,16,PAL.w1);
 for(let x=0;x<16;x++){const sh=Math.round(1.2*Math.sin(TAU*x/8+k*Math.PI));for(const[yy,col]of[[4,PAL.w2],[5,PAL.w0],[12,PAL.w2],[13,PAL.w0]])px(c,x,((yy+sh)%16+16)%16,col)}
 for(let i=0;i<4;i++){const x=Math.floor(hs(i,0,7)*16),y=Math.floor(hs(i,1,7)*16),xs=(x+k*3)%16;for(let t=0;t<3;t++)px(c,(xs+t)%16,y,t===1?PAL.w3:PAL.w2)}
 for(let i=0;i<2;i++)px(c,(i*7+k*4)%16,(i*9+8)%16,PAL.w3)},{frames:2,fps:2,seed:7,desc:"air sungai/kolam v2 (pita gelombang bergeser, riak, kilau; 2 frame, tileable)"});
for(const s of["n","e","s","w"])def("tile","water_edge_"+s,16,16,(m,k,r)=>{const c=m.c;for(let i=0;i<16;i++){const wob=(i+k*2)%4<2?0:1;for(let j=0;j<3+wob;j++){const[x,y]=s==="n"?[i,j]:s==="s"?[i,15-j]:s==="w"?[j,i]:[15-j,i];px(c,x,y,j===0?PAL.d3:(j===1?PAL.d4:PAL.w3))}}},{frames:2,fps:2,seed:80,desc:"tepi pasir + buih untuk air, sisi "+s});
def("tile","soil",16,16,(m,k,r)=>{const c=m.c;
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){const off=Math.round(Math.sin(TAU*x/8)*.7),ph=(((y+off)%4)+4)%4;let col=ph===0?PAL.k2:ph===2?PAL.k0:PAL.k1;
  if(ph===0&&hs(x,y,9)<.16)col=PAL.k3;if(ph===1&&hs(x,y,9)<.1)col=PAL.k2;if(ph===2&&hs(x,y,11)<.1)col=PAL.k1;if(ph===3&&hs(x,y,13)<.08)col=PAL.k0;c.fillStyle=col;c.fillRect(x,y,1,1)}
 for(let i=0;i<3;i++){const x=1+Math.floor(r()*13),y=1+Math.floor(r()*13);rc(c,x,y,2,1,PAL.k3);px(c,x,y+1,PAL.k0)}},{seed:91,desc:"tanah ladang v2 (alur bergelombang, punggungan terang, bongkahan tanah; tileable)"});

/* ================= PROPS (anchor = tengah-bawah; outline otomatis) ================= */
/* pagar */
/* pohon */
/* ---------- ART PASS v2: helper bayangan & tekstur (pohon, kayu, api unggun). Ukuran/anchor/footprint aset TIDAK berubah ---------- */
const hs=(x,y,s)=>{let h=Math.imul(x+101,374761393)^Math.imul(y+211,668265263)^Math.imul((s||0)+7,2147483647);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],bay=(x,y)=>(BAY[(y&3)*4+(x&3)]+.5)/16;
const cl01=v=>v<0?0:v>1?1:v,sm=(a,b,x)=>{const t=cl01((x-a)/(b-a));return t*t*(3-2*t)};
/* nilai terang 0..1 -> warna palet, dengan dithering ordered yang sempit (pita keras + sedikit tekstur) */
function ramp(cols,v,x,y){const n=cols.length-1,f=cl01(v)*n;const i=Math.floor(f);if(i>=n)return cols[n];let fr=f-i;fr=cl01((fr-.5)*2.4+.5);return cols[fr>bay(x,y)?i+1:i]}
const mixc=(a,b,t)=>{const A=hex(a),B=hex(b);return "#"+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,"0")).join("")};

/* ================= POHON EK ================= */
const OAK=["#0f2f1a","#174524","#215c2b","#2d7633","#3f9040","#5aaa4a","#82c45e"];
const BARK=["#27130a","#432618","#62401f","#80552d","#a07038"];
/* ================= ALAM v2: massa daun & batu berfaset (semak, batu, tanaman pot, bedeng bunga). Ukuran/anchor/footprint TIDAK berubah ================= */
function foliage(c,lobes,seed,rag){
 for(const[cx,cy,rx,ry,lift]of lobes)for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){
  if(x<0||y<0)continue;const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry,d=dx*dx+dy*dy;if(d>1)continue;
  if(d>.74&&hs(x,y,seed+5)<rag)continue;
  let v=.54+(lift||0)-dx*.34-dy*.52-.22*sm(.5,1,d)+(hs(x,y,seed)-.5)*.2;
  if(hs(x>>1,y>>1,seed+9)<.1)v+=.22;
  c.fillStyle=ramp(OAK,v,x,y);c.fillRect(x,y,1,1)}}
const STN=["#25222e","#403e4e","#5e5c70","#82809a","#a6a4bb","#cfcde0"];
function stoneMass(c,lobes,seed,rag){
 for(const[cx,cy,rx,ry,lift]of lobes)for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){
  if(x<0||y<0)continue;const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry,d=dx*dx+dy*dy;if(d>1)continue;
  if(d>.8&&hs(x,y,seed+5)<rag)continue;
  const pl=Math.floor((Math.atan2(dy,dx)+Math.PI)/(Math.PI/3));
  let v=.58+(lift||0)-dx*.3-dy*.5+(hs(pl,Math.round(cx),seed)-.5)*.1-.18*sm(.6,1,d);
  if(dy<-.45&&dx<.35)v+=.14;if(hs(x,y,seed+2)<.04)v-=.1;
  c.fillStyle=ramp(STN,v,x,y);c.fillRect(x,y,1,1)}}
def("prop","tree_oak",32,40,(m)=>{const c=m.c,W=32;
 /* batang: akar melebar, teduh kanopi di atas, alur kulit kayu */
 const tx=y=>y<=33?[13,18]:y===34?[12,19]:y<=36?[11,20]:y===37?[10,21]:[9,22];
 for(let y=24;y<40;y++){const[xl,xr]=tx(y);for(let x=xl;x<=xr;x++){
  const nx=(x+.5-16)/Math.max(3,(xr-xl+1)/2);let v=.74-nx*.5;
  if(hs(x,y>>2,5)<.3&&y<37)v-=.22;if(hs(x,y,6)<.08)v+=.18;
  v-=.5*(1-sm(26,35,y));if(y>=37)v-=.08*(y-36);
  c.fillStyle=ramp(BARK,v,x,y);c.fillRect(x,y,1,1)}}
 for(const[x,y]of[[12,37],[12,38],[19,37],[19,38],[16,39],[15,38]])px(c,x,y,BARK[0]);
 px(c,14,34,BARK[4]);px(c,13,35,BARK[4]);
 /* kanopi: gugus besar bertumpuk (belakang -> depan), tiap gugus diterangi dari kiri-atas */
 const CL=[[4,13,3],[28,13,3],[11,5,3.5],[21,5,3.5],[3,20,2.8],[29,20,2.8],[16,10,9.5],[9,13,7.5],[23,13,7.5],[7,19,5.5],[25,19,5.5],[12,20,7.5],[20,20,7.5],[16,23.5,7]];
 const V=new Float32Array(W*40).fill(-9);
 for(let y=0;y<32;y++)for(let x=0;x<W;x++){let b=-1;
  for(let i=CL.length-1;i>=0;i--){const q=CL[i],dx=x+.5-q[0],dy=y+.5-q[1];if(dx*dx+dy*dy<=q[2]*q[2]){b=i;break}}
  if(b<0)continue;
  const q=CL[b],nx=(x+.5-q[0])/q[2],ny=(y+.5-q[1])/q[2],d2=nx*nx+ny*ny,nz=Math.sqrt(Math.max(0,1-d2));
  let v=.1+.95*Math.max(0,nx*-.5+ny*-.7+nz*.5);
  v+=.1*(1-y/28)-.05;v-=.22*sm(21,30,y);
  let over=false;for(let j=0;j<b;j++){const p=CL[j],ex=x+.5-p[0],ey=y+.5-p[1];if(ex*ex+ey*ey<=p[2]*p[2]){over=true;break}}
  if(over&&Math.sqrt(d2)>.78)v-=.34*sm(.78,1,Math.sqrt(d2));
  V[y*W+x]=v}
 /* gumpalan daun kecil: tiap gumpal punya sabit terang kiri-atas & sabit gelap kanan-bawah */
 for(let gy=3.5;gy<28;gy+=4.3)for(let gx=3.5;gx<29;gx+=4.6){
  const i=Math.round(gx*7+gy*13),cx=gx+(hs(i,1,21)-.5)*3,cy=gy+(hs(i,2,21)-.5)*3,r=2.3+hs(i,3,21)*1.3;
  if(V[Math.min(31,Math.max(0,Math.round(cy)))*W+Math.min(31,Math.max(0,Math.round(cx)))]<-8)continue;
  for(let y=Math.floor(cy-r);y<=Math.ceil(cy+r);y++)for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++){
   if(x<0||y<0||x>=W||y>=32||V[y*W+x]<-8)continue;const nx=(x+.5-cx)/r,ny=(y+.5-cy)/r;if(nx*nx+ny*ny>1)continue;
   const lit=nx*-.62+ny*-.78;V[y*W+x]+=lit>.3?.07+.2*(lit-.3)/.7:lit<-.3?-.26*(-lit-.3)/.7:0}}
 for(let y=0;y<32;y++)for(let x=0;x<W;x++){let v=V[y*W+x];if(v<-8)continue;v+=(hs(x,y,3)-.5)*.07;c.fillStyle=ramp(OAK,v,x,y);c.fillRect(x,y,1,1)}
 /* kilau daun tersebar */
 for(let i=0;i<26;i++){const x=3+Math.floor(hs(i,1,11)*26),y=2+Math.floor(hs(i,2,11)*22);if(V[y*W+x]<-8||V[y*W+x+1]<-8)continue;
  if(x+y<24&&V[y*W+x]>.5){px(c,x,y,"#b4e27c");if(hs(i,4,11)<.5)px(c,x+1,y,"#8ccb63")}}
},{desc:"pohon ek besar 32x40 (kanopi gugus bertumpuk, cahaya kiri-atas)"});

/* ================= POHON PINUS ================= */
const PINE=[["#0b2a21"],"#123b2c","#1b5238","#286e44","#3b8d56","#62b074"].flat();
def("prop","tree_pine",24,40,(m)=>{const c=m.c,W=24,V=new Float32Array(W*42).fill(-9),T=new Int8Array(W*42).fill(-1);
 for(let y=30;y<40;y++){const xl=y>=38?9:10,xr=y>=38?14:13;for(let x=xl;x<=xr;x++){const nx=(x+.5-12)/3;let v=.72-nx*.5;if(hs(x,y>>1,8)<.3)v-=.2;v-=.45*(1-sm(30,36,y));c.fillStyle=ramp(BARK,v,x,y);c.fillRect(x,y,1,1)}}
 /* tingkat cabang bawah -> atas (atas menutupi bawah); tepi bawah bergerigi bersih */
 const TI=[[22,34,11],[15,27,9.6],[8,20,7.8],[1,13,5.6]];
 TI.forEach(([ap,bs,hw0],ti)=>{
  const tooth=x=>{const p=(((x+ti*2)%4)+4)%4;return p<2?1:0};
  const hwAt=y=>.8+(hw0-.8)*Math.pow(Math.min(1,(y-ap)/(bs-ap)),.9);
  const put=(x,y)=>{const hw=hwAt(Math.min(y,bs)),dx=x+.5-12,nx=dx/Math.max(1,hw),t=Math.min(1,(y-ap)/(bs-ap));
   let v=.66-.5*nx;v-=.42*sm(.6,1.05,t);v+=.1*(1-t);
   if(nx<-.72)v+=.16;if(nx>.75)v-=.1;
   v+=((x+y*2)%5===0&&nx<.2&&hs(x,y,9)<.6?.1:0)+(hs(x,y,9)-.5)*.035;
   V[y*W+x]=v;T[y*W+x]=ti};
  for(let y=ap;y<=bs;y++){const hw=hwAt(Math.min(y,bs));
   for(let x=0;x<W;x++){if(Math.abs(x+.5-12)>hw)continue;
    if(y<=bs-1)put(x,y);else if(y===bs&&tooth(x)>=1)put(x,y)}}
  if(ti>0)for(let x=0;x<W;x++){let b=-1;for(let y=ap;y<=bs;y++)if(T[y*W+x]===ti)b=y;if(b<0)continue;
   for(let k=1;k<=2;k++){const i=(b+k)*W+x;if(b+k<40&&T[i]>=0&&T[i]<ti)V[i]-=k===1?.4:.2}}
 });
 for(let y=0;y<40;y++)for(let x=0;x<W;x++){const v=V[y*W+x];if(v<-8)continue;c.fillStyle=ramp(PINE,v,x,y);c.fillRect(x,y,1,1)}
},{desc:"pohon pinus 24x40 (4 tingkat cabang, cahaya kiri-atas)"});
def("prop","bush",16,16,(m)=>{const c=m.c;
 foliage(c,[[8,10.2,7.3,4.6,-.12],[4.6,8.4,4.2,3.5,-.04],[11.4,8.4,4.2,3.5,-.08],[8,6.4,4.8,3.8,.06],[6.4,9.6,3.4,2.3,.1]],3,.14);
 px(c,6,14,"#0f2f1a");px(c,9,14,"#0f2f1a");px(c,10,14,"#174524")},{desc:"semak v2 (5 gumpalan daun, cahaya kiri-atas, tepi bergerigi)"});
def("prop","bush_berry",16,16,(m)=>{const c=m.c;
 foliage(c,[[8,10.2,7.3,4.6,-.12],[4.6,8.4,4.2,3.5,-.04],[11.4,8.4,4.2,3.5,-.08],[8,6.4,4.8,3.8,.06],[9.4,9.6,3.4,2.3,.1]],17,.14);
 for(const[x,y]of[[4,8],[9,5],[11,9],[6,11],[12,6]]){rc(c,x,y,2,2,"#c8283a");px(c,x,y,"#ff8f86");rc(c,x,y+1,2,1,"#7a1626");px(c,x+1,y,"#e04a4a")}},{desc:"semak beri v2 (daun berlapis, 5 beri merah 2×2 berbayang)"});
/* ================= TUNGGUL: cincin tahun, kulit beralur, kaki melebar, lumut ================= */
def("prop","stump",16,16,(m)=>{const c=m.c,cx=8,rx=5.6,ty=5.4,ry=2.5,by=11.6;
 const B=["#2a160b","#46281a","#654020","#84592f","#a37439"];
 for(let y=0;y<16;y++){const fl=.9*sm(10,13.5,y+.5),r2=rx+fl;
  for(let x=0;x<16;x++){const dx=(x+.5-cx)/r2;if(Math.abs(dx)>1)continue;const yb=by+2.6*Math.sqrt(1-dx*dx);
   if(y+.5>ty&&y+.5<=yb){let v=.74-dx*.52;if(hs(x,y>>1,4)<.3&&y<12)v-=.26;if(hs(x,y,2)<.06)v+=.2;v-=.3*sm(by-1,by+2.6,y+.5);c.fillStyle=ramp(B,v,x,y);c.fillRect(x,y,1,1)}}}
 /* lumut kiri-bawah */
 for(const[x,y,k]of[[3,10,0],[4,11,1],[3,12,1],[5,12,0],[2,12,1],[4,13,0]])px(c,x,y,k?"#3f8532":"#6cb64a");px(c,4,10,"#8fd35e");
 /* permukaan atas bercincin */
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){const ex=(x+.5-cx)/rx,ey=(y+.5-ty)/ry,d=Math.hypot(ex,ey);if(d>1)continue;let col;
  if(d>.82)col=ex<0&&ey<.2?"#7a522b":"#5b3820";
  else{const ring=Math.floor(d*4.2);col=d<.18?"#8b5a2e":ring%2?"#cf9d58":"#e5bb78";if(ex+ey<-.5&&d>.3)col=ring%2?"#dcae6a":"#f1d093"}
  c.fillStyle=col;c.fillRect(x,y,1,1)}
 px(c,10,5,"#8b5a2e");px(c,11,6,"#8b5a2e");px(c,9,7,"#a8743f");
},{desc:"tunggul pohon (cincin tahun, kulit beralur, kaki melebar, lumut)"});

/* ================= TUMPUKAN KAYU GELONDONG: 6 gelondong besar (3-2-1), ujung ber-cincin ================= */
function logEnd(c,cx,cy,r,seed){
 const V=hs(seed,1,3);
 for(let y=Math.floor(cy-r);y<=Math.ceil(cy+r);y++)for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++){
  const dx=x+.5-cx,dy=y+.5-cy,d=Math.hypot(dx,dy);if(d>r)continue;let col;
  if(d>r-.95)col=dx+dy<-.9?"#94642f":dx+dy>1.2?"#3a2010":"#5e3b20";
  else if(d>1.05)col=dx+dy<-.8?"#f1cf90":"#e2b672";
  else col=d<.6?"#9a6a38":"#c99555";
  px(c,x,y,col)}
 if(hs(seed,2,3)<.5)px(c,Math.round(cx+1),Math.round(cy),"#9a6a38")}
def("prop","woodpile",16,16,(m)=>{const c=m.c;
 tri(c,8,0,0,15,16,15,"#24120a");rc(c,0,12,16,3,"#24120a");
 let s=1;for(const[cy,xs]of[[12.2,[2.8,8,13.2]],[7.4,[5.4,10.6]],[3.1,[8]]])for(const x of xs)logEnd(c,x,cy,2.85,s++);
 for(const[x,y]of[[1,15],[15,15]])px(c,x,y,"#c79257");
},{desc:"tumpukan kayu gelondong (6 gelondong, ujung ber-cincin, kulit kayu)"});
/* penerangan */
/* batu */
def("prop","rock_s",16,16,(m)=>{const c=m.c;
 stoneMass(c,[[8,10.8,5.4,3.8,0],[6.6,10,3,2.4,.12]],5,.12);
 ln(c,9,10,10,12,STN[1]);px(c,5,9,STN[5]);px(c,6,8,STN[4])},{desc:"batu kecil v2 (berfaset, retakan, kilau)"});
def("prop","rock_m",16,16,(m)=>{const c=m.c;
 stoneMass(c,[[8,9.8,6.9,5.5,0],[6.2,7.8,4.4,3.3,.1]],11,.03);
 ln(c,10,8,10,11,STN[1]);px(c,4,6,STN[5]);px(c,5,6,STN[4]);px(c,4,7,STN[4]);
 px(c,3,12,"#3f9040");px(c,4,12,"#5aaa4a");px(c,3,11,"#2d7633")},{desc:"batu sedang v2 (berfaset, retakan, lumut kecil)"});
def("prop","rock_l",24,24,(m)=>{const c=m.c;
 stoneMass(c,[[12,14.4,11,8.4,0],[8.4,11.4,7,5.4,.1],[16.6,15.6,5.6,5,-.1],[6,17.6,4,3.2,-.05]],23,.1);
 for(let y=6;y<=12;y++)for(let x=3;x<=14;x++){const dx=(x+.5-8.4)/7,dy=(y+.5-11.4)/5.4;if(dx*dx+dy*dy<.7&&dy<-.3&&hs(x,y,17)<.36){m.c.fillStyle=hs(x,y,19)<.5?"#2d7633":"#5aaa4a";m.c.fillRect(x,y,1,1)}}
 ln(c,14,9,14,12,STN[1]);ln(c,19,14,19,17,STN[1]);px(c,6,9,STN[5]);px(c,7,8,STN[5]);
 for(const[x,y]of[[5,21],[18,22]]){rc(c,x,y-2,1,2,"#2d7633");px(c,x+1,y-1,"#5aaa4a")}},{desc:"batu besar v2 (3 massa berfaset, lumut di puncak, retakan, rumput di dasar)"});
/* struktur kecil */
def("prop","flowerbed",16,16,(m)=>{const c=m.c,K=["#2a160b","#46281a","#654020","#84592f","#a37439"];
 rc(c,2,8,12,3,K[0]);for(let x=2;x<14;x++)if(hs(x,8,4)<.4)px(c,x,8+Math.floor(hs(x,9,4)*3),K[1]);
 rc(c,1,11,14,4,K[3]);rc(c,1,11,14,1,K[4]);rc(c,1,14,14,1,K[1]);rc(c,5,12,1,2,K[2]);rc(c,10,12,1,2,K[2]);
 rc(c,1,8,2,7,K[2]);rc(c,13,8,2,7,K[2]);rc(c,1,8,2,1,K[4]);rc(c,13,8,2,1,K[4]);rc(c,1,8,1,7,K[3]);px(c,2,12,K[0]);px(c,13,12,K[0]);
 outline(m);
 /* tanaman dilukis SETELAH outline supaya warna kelopak tidak tertelan garis tepi */
 for(let x=3;x<13;x++)if(hs(x,3,6)<.7)px(c,x,7,ramp(OAK,.3+hs(x,5,6)*.45,x,7));
 for(const[x,y,mid,hi,lo,ct]of[[4,4,"#d4453b","#f08a72","#8f2f2d","#f2c14e"],[8,2,"#f2c14e","#fff0a0","#c78a12","#c78a12"],[12,4,"#e58aa8","#f7c0d0","#b55a7a","#f2c14e"],[6,6,"#f4efe6","#ffffff","#b8b8c4","#f2c14e"],[10,6,"#5a8fe0","#a8c4f4","#3a5fb0","#f2c14e"]]){
  for(let yy=y+2;yy<=7;yy++)px(c,x,yy,yy%2?"#2d7633":"#215c2b");
  px(c,x,y-1,hi);px(c,x-1,y,mid);px(c,x+1,y,lo);px(c,x,y+1,mid);px(c,x,y,ct);
  px(c,x-1,y+3,"#5aaa4a");px(c,x+1,y+4,"#3f9040")}
 },{outline:false,desc:"bedeng bunga v2 (bingkai papan berbayang, tanah, 5 bunga berkelopak 3×3 dilukis setelah outline)"});
/* ================= PROPS KOTA v2 (revisi 23 aset: pagar, lampu, sumur, air mancur, kios, papan, bangku, meja, bendera, kotak surat,
   gerobak, tong, peti, karung, jerami, orang-orangan, landasan, tungku) =================
   Ukuran, anchor (tengah-bawah), jumlah frame, dan nama TIDAK berubah → penempatan/collision di peta kota tetap sama.
   Gaya: cahaya dari kiri-atas (kiri terang / kanan gelap), 3 nada + highlight, serat kayu & paku, tekstur bata/jerami/kain; outline #25131a otomatis. */
const hv=(x,y,s)=>hs(x,y,s||0);
/* papan kayu horizontal: sorot atas, bayangan bawah, serat & paku */
const plank=(c,x,y,w,h,s)=>{rc(c,x,y,w,h,PAL.k2);rc(c,x,y,w,1,PAL.k4);if(h>2)rc(c,x,y+h-1,w,1,PAL.k1);
 for(let i=0;i<w;i++){if(hv(x+i,y,s)<.16)px(c,x+i,y+1+((hv(x+i,y,s+1)*Math.max(1,h-2))|0),PAL.k3);if(h>2&&hv(x+i,y,s+2)<.09)px(c,x+i,y+(h>>1),PAL.k1)}};
/* papan kayu vertikal: sorot kiri, bayangan kanan */
const vplank=(c,x,y,w,h,s)=>{rc(c,x,y,w,h,PAL.k2);rc(c,x,y,1,h,PAL.k4);if(w>2)rc(c,x+w-1,y,1,h,PAL.k1);
 for(let j=0;j<h;j++){if(hv(x,y+j,s)<.16)px(c,x+1+((hv(x,y+j,s+1)*Math.max(1,w-2))|0),y+j,PAL.k3);if(w>2&&hv(x,y+j,s+2)<.09)px(c,x+(w>>1),y+j,PAL.k1)}};
const nail=(c,x,y)=>{px(c,x,y,PAL.e3)};

/* ---------- pagar ---------- */
def("prop","fence_h",16,16,(m)=>{const c=m.c;
 plank(c,0,5,16,3,1);plank(c,0,10,16,3,4);
 vplank(c,6,2,4,13,7);rc(c,6,2,4,1,PAL.k4);c.clearRect(6,2,1,1);c.clearRect(9,2,1,1);   /* tutup tiang bersudut */
 nail(c,7,6);nail(c,7,11);px(c,8,14,PAL.k0);px(c,7,14,PAL.k0)},{desc:"pagar kayu horizontal v2 (2 palang, tiang bertutup, paku; menyambung antar tile)"});
def("prop","fence_v",16,16,(m)=>{const c=m.c;
 vplank(c,6,0,4,16,2);
 for(const y0 of[1,10]){rc(c,5,y0,6,5,PAL.k2);rc(c,5,y0,6,1,PAL.k4);rc(c,5,y0,1,5,PAL.k3);rc(c,10,y0,1,5,PAL.k1);rc(c,5,y0+4,6,1,PAL.k1);nail(c,8,y0+2)}
 for(let y=6;y<10;y++)if(hv(7,y,5)<.5)px(c,7,y,PAL.k3)},{desc:"pagar kayu vertikal v2 (palang tegak + 2 tiang berpaku; menyambung antar tile)"});
def("prop","fence_post",16,16,(m)=>{const c=m.c;
 vplank(c,6,4,4,11,3);rc(c,5,2,6,2,PAL.k3);rc(c,5,2,6,1,PAL.k4);rc(c,5,3,6,1,PAL.k2);rc(c,10,2,1,2,PAL.k1);   /* tutup tiang menjorok */
 nail(c,7,7);px(c,8,10,PAL.k0);
 px(c,4,14,PAL.s2);px(c,5,14,PAL.s3);px(c,11,14,PAL.s2);px(c,11,13,PAL.s3);px(c,10,14,PAL.s1)},{desc:"tiang pagar tunggal / sudut v2 (tutup menjorok, batu pengganjal)"});
def("prop","fence_gate",32,16,(m)=>{const c=m.c;
 for(const x0 of[0,29]){vplank(c,x0,2,3,13,x0+3);rc(c,x0-(x0?1:0),1,4,2,PAL.k3);rc(c,x0-(x0?1:0),1,4,1,PAL.k4)}
 for(const x of[4,17]){plank(c,x,4,11,3,x);plank(c,x,10,11,3,x+1);vplank(c,x,4,2,9,x+2);vplank(c,x+9,4,2,9,x+3);
  ln(c,x+2,11,x+8,6,PAL.k3);ln(c,x+2,12,x+8,7,PAL.k1)}
 rc(c,14,7,4,4,PAL.e1);rc(c,14,7,4,1,PAL.e3);rc(c,15,8,2,2,PAL.e2);px(c,15,9,PAL.dk);nail(c,3,5);nail(c,3,11);nail(c,28,5);nail(c,28,11)},{desc:"gerbang pagar ganda v2 (diagonal penguat, palang gerbang besi)"});

/* ---------- lampu & lentera ---------- */
def("prop","lamp_post",16,32,(m,k)=>{const c=m.c;
 rc(c,4,30,8,2,PAL.e1);rc(c,5,29,6,1,PAL.e2);rc(c,6,26,4,3,PAL.e1);rc(c,6,26,1,3,PAL.e2);                /* kaki bertingkat */
 rc(c,7,12,2,15,PAL.e1);rc(c,7,12,1,15,PAL.e3);rc(c,6,20,4,1,PAL.e2);rc(c,6,14,4,1,PAL.e2);                /* tiang + cincin */
 ln(c,8,22,12,18,PAL.e1);ln(c,8,23,12,19,PAL.e1);px(c,12,17,PAL.e2);                                         /* lengan hias */
 rc(c,4,11,8,1,PAL.e2);rc(c,5,12,6,1,PAL.e1);                                                              /* dudukan lentera */
 rc(c,4,4,8,7,PAL.e1);rc(c,5,5,6,5,k?PAL.t3:PAL.t2);rc(c,6,6,4,3,k?PAL.m3:PAL.t3);rc(c,7,7,2,1,PAL.m3);   /* kaca menyala */
 rc(c,7,5,2,5,PAL.e1);px(c,7,5,k?PAL.t3:PAL.t2);                                                           /* sirip tengah */
 tri(c,8,0,3,4,13,4,PAL.e2);tri(c,8,0,3,4,8,4,PAL.e3);rc(c,3,3,10,1,PAL.e1);px(c,8,0,PAL.gold)},{frames:2,fps:3,desc:"tiang lampu besi v2 (kaki bertingkat, lengan hias, lentera berkaca; 2 frame kedip)"});
def("prop","lamp_glow",48,48,(m,k)=>{const c=m.c,cx=24,cy=24;
 for(let rr=23;rr>=3;rr-=2){const t=1-rr/23;c.fillStyle="rgba(255,206,108,"+((.012+.2*t*t)*(k?.88:1)).toFixed(3)+")";c.beginPath();c.arc(cx,cy,rr,0,TAU);c.fill()}
 c.fillStyle="rgba(255,240,190,"+(k?.34:.42)+")";c.beginPath();c.arc(cx,cy,3,0,TAU);c.fill()},{frames:2,fps:3,anchor:"c",fx:true,outline:false,desc:"cahaya hangat lampu v2 (gradasi halus + inti terang, efek aditif)"});
def("prop","stone_lantern",16,24,(m)=>{const c=m.c;
 rc(c,3,21,10,3,PAL.s2);rc(c,3,21,10,1,PAL.s3);rc(c,10,22,3,2,PAL.s1);                                      /* alas */
 rc(c,6,15,4,6,PAL.s3);rc(c,9,15,1,6,PAL.s2);rc(c,6,15,1,6,PAL.m1);                                        /* tiang */
 rc(c,2,13,12,2,PAL.s2);rc(c,2,13,12,1,PAL.s3);rc(c,11,14,3,1,PAL.s1);                                     /* piringan */
 rc(c,4,8,8,5,PAL.s2);rc(c,4,8,1,5,PAL.s3);rc(c,11,8,1,5,PAL.s1);                                          /* ruang api */
 rc(c,5,9,6,3,PAL.t2);rc(c,6,10,4,1,PAL.m3);px(c,5,9,PAL.t3);px(c,10,11,PAL.t1);                            /* jendela menyala */
 rc(c,1,6,14,2,PAL.s3);rc(c,1,6,14,1,PAL.p3);rc(c,12,7,3,1,PAL.s1);                                        /* atap melebar */
 tri(c,8,0,2,6,14,6,PAL.s2);tri(c,8,0,2,6,8,6,PAL.s3);rc(c,7,0,2,2,PAL.s3);px(c,8,0,PAL.p3)},{desc:"lentera batu v2 (atap melebar, jendela api, alas bertingkat)"});

/* ---------- sumur & air mancur ---------- */
def("prop","well",32,32,(m)=>{const c=m.c;
 el(c,16,25,14,6,PAL.s1);rc(c,2,17,28,8,PAL.s2);el(c,16,17,14,5.4,PAL.s3);                                  /* dinding + bibir batu */
 for(let y=19;y<25;y+=2)for(let x=(y%4?2:5);x<30;x+=6){rc(c,x,y,1,2,PAL.s1);rc(c,x+1,y,2,1,PAL.s3)}        /* pola batu */
 rc(c,2,24,28,1,PAL.s1);rc(c,24,18,6,6,PAL.s1);for(let y=18;y<24;y++)for(let x=24;x<30;x++)if(hv(x,y,9)<.4)px(c,x,y,PAL.s2);
 el(c,16,17,11,4,PAL.s1);el(c,16,17,10,3.5,PAL.w0);el(c,15,17,8,2.6,PAL.w1);el(c,13,16,4,1.2,PAL.w2);px(c,12,16,PAL.w3);
 el(c,5,22,2,1.2,PAL.g2);px(c,4,21,PAL.g3);px(c,6,22,PAL.g1);                                              /* lumut */
 vplank(c,5,6,3,14,3);vplank(c,24,6,3,14,6);nail(c,6,12);nail(c,25,12);                                    /* tiang */
 rc(c,5,10,22,1,PAL.k1);rc(c,13,9,7,3,PAL.k2);rc(c,13,9,7,1,PAL.k4);rc(c,24,9,3,3,PAL.e1);px(c,27,10,PAL.e2);px(c,28,10,PAL.k3);    /* balok kerekan + engkol */
 rc(c,15,12,1,5,PAL.m1);rc(c,16,12,1,5,PAL.m2);rc(c,14,16,4,3,PAL.k2);rc(c,14,16,4,1,PAL.k4);rc(c,14,18,4,1,PAL.k1);rc(c,14,16,4,1,PAL.k4);   /* tali + ember */
 tri(c,16,0,1,9,31,9,PAL.r2);tri(c,16,0,1,9,16,9,PAL.r3);tri(c,16,0,16,9,31,9,PAL.r1);                      /* atap pelana */
 for(let y=2;y<9;y++)for(let x=2;x<30;x++){const hw=(y/9)*15;if(Math.abs(x-16)<=hw&&((x+y*2)%5===0))px(c,x,y,x<16?PAL.r2:PAL.r2)}
 rc(c,1,9,30,1,PAL.r1);rc(c,1,10,30,1,PAL.k1);rc(c,8,3,1,0,PAL.r1);px(c,16,0,PAL.gold);px(c,16,1,PAL.k4)},{desc:"sumur berpelana atap merah v2 (batu bersusun, lumut, tali & ember, engkol)"});
def("prop","fountain",48,40,(m,k)=>{const c=m.c;
 el(c,24,31,22,8,PAL.s1);rc(c,2,24,44,9,PAL.s2);for(let x=4;x<46;x+=7){rc(c,x,25,1,8,PAL.s1);px(c,x+1,26,PAL.s3)}rc(c,2,31,44,2,PAL.s1);
 el(c,24,24,22,8,PAL.s3);el(c,24,24,20,7,PAL.p3);el(c,24,24,19,6.2,PAL.w0);el(c,24,25,17,5,PAL.w1);                    /* kolam bawah */
 el(c,18,24,9,2.6,PAL.w2);for(let i=0;i<5;i++)px(c,7+i*8+((k*3+i)%4),22+(i%3)*2,PAL.w3);
 for(const[rx,ry]of[[10,2.5],[15,4]])for(let a=0;a<12;a++){const t=a/12*TAU+k*.5;if(Math.sin(t)>.2)px(c,24+Math.round(Math.cos(t)*rx*1.4),26+Math.round(Math.sin(t)*ry),PAL.w3)}   /* riak */
 rc(c,21,12,6,13,PAL.s2);rc(c,21,12,2,13,PAL.s3);rc(c,26,12,1,13,PAL.s1);rc(c,20,22,8,3,PAL.s3);rc(c,20,24,8,1,PAL.s1);    /* tiang tengah */
 el(c,24,13,9,3.4,PAL.s3);el(c,24,13,7.5,2.6,PAL.w0);el(c,24,13,6,2,PAL.w1);px(c,20,12,PAL.w2);px(c,22,12,PAL.w3);        /* mangkuk atas */
 rc(c,23,3,2,9,PAL.w2);px(c,23,3,PAL.w3);px(c,24,2-(k?1:0),PAL.w3);px(c,24+(k?2:-2),1,PAL.w3);                         /* semburan */
 for(const[dx,dy]of[[-3,4],[3,4],[-5,6],[5,6]])px(c,24+dx,6+dy-k,PAL.w2);
 for(const sx of[16,32,24])for(let y=15;y<23;y++)if((y+k+sx)%3)px(c,sx,y,(y+k)%2?PAL.w2:PAL.w3);                         /* tirai air jatuh */
 },{frames:2,fps:3,desc:"air mancur pusat kota v2 (2 tingkat, tirai air jatuh, riak; 2 frame)"});

/* ---------- kios, papan, perabot ---------- */
def("prop","market_stall",32,32,(m)=>{const c=m.c;
 vplank(c,3,12,2,19,3);vplank(c,27,12,2,19,6);
 rc(c,4,19,24,2,PAL.k4);rc(c,4,21,24,9,PAL.k3);for(let x=8;x<27;x+=6)rc(c,x,22,1,7,PAL.k2);rc(c,4,29,24,1,PAL.k1);rc(c,27,21,1,9,PAL.k2);   /* meja */
 for(let i=0;i<9;i++){const x=2+Math.round(i*3.3);rc(c,x,3,3,8,i%2?PAL.wht:PAL.red);rc(c,x,10,3,1,i%2?PAL.m1:PAL.r1)}                 /* kain lurus */
 rc(c,2,3,28,1,PAL.r3);for(let i=0;i<9;i++){const x=2+Math.round(i*3.3);px(c,x,11,i%2?PAL.wht:PAL.red);px(c,x+1,11,i%2?PAL.wht:PAL.red);px(c,x+1,12,i%2?PAL.m1:PAL.r1)}   /* kelopak */
 rc(c,2,2,28,1,PAL.k1);
 for(const[x,col,hi]of[[7,PAL.red,PAL.r3],[13,PAL.grn,PAL.g4],[19,PAL.yel,PAL.t3],[24,PAL.or,PAL.t3]]){el(c,x+1,18,2.8,2.2,col);el(c,x,17,1.2,1,hi);px(c,x+2,19,PAL.dk2)}
 rc(c,5,17,3,2,PAL.k2);rc(c,5,17,3,1,PAL.k4)},{desc:"kios pasar v2 (kain bergerigi merah-putih, meja berpapan, dagangan berkilau)"});
def("prop","signpost",16,24,(m)=>{const c=m.c;
 vplank(c,7,3,2,20,5);rc(c,6,22,4,1,PAL.k1);px(c,5,22,PAL.s2);px(c,10,22,PAL.s3);
 rc(c,1,5,12,5,PAL.k3);rc(c,1,5,12,1,PAL.k4);rc(c,1,9,12,1,PAL.k2);tri(c,13,5,16,7,13,9,PAL.k3);px(c,13,5,PAL.k4);
 rc(c,3,7,6,1,PAL.k0);rc(c,3,7,1,2,PAL.k0);rc(c,5,8,3,1,PAL.k0);nail(c,2,6);
 rc(c,3,15,12,5,PAL.k2);rc(c,3,15,12,1,PAL.k3);rc(c,3,19,12,1,PAL.k1);tri(c,3,15,0,17,3,19,PAL.k2);
 rc(c,6,17,6,1,PAL.k0);rc(c,10,17,1,2,PAL.k0);rc(c,7,18,2,1,PAL.k0);nail(c,14,16)},{desc:"papan penunjuk arah v2 (dua papan berpaku, tulisan ukir)"});
def("prop","bench",24,16,(m)=>{const c=m.c;
 plank(c,2,2,20,2,3);plank(c,2,5,20,2,5);                                                                    /* sandaran 2 bilah */
 vplank(c,3,2,2,10,7);vplank(c,19,2,2,10,9);                                                                 /* tiang sandaran */
 plank(c,1,8,22,3,11);rc(c,1,10,22,1,PAL.k1);                                                                /* dudukan */
 vplank(c,3,11,3,4,2);vplank(c,18,11,3,4,6);rc(c,5,13,13,1,PAL.k1);rc(c,5,12,13,1,PAL.k2);                   /* kaki + palang */
 nail(c,4,3);nail(c,19,3);nail(c,3,9);nail(c,20,9)},{desc:"bangku taman v2 (sandaran 2 bilah, dudukan tebal, kaki berpalang)"});
def("prop","table_out",32,16,(m)=>{const c=m.c;
 plank(c,2,4,28,3,2);rc(c,2,7,28,2,PAL.k3);rc(c,2,8,28,1,PAL.k1);rc(c,2,6,28,1,PAL.k2);
 for(let x=8;x<28;x+=7)px(c,x,5,PAL.k1);
 vplank(c,4,9,3,6,4);vplank(c,25,9,3,6,8);rc(c,7,12,18,1,PAL.k1);rc(c,7,11,18,1,PAL.k2);
 el(c,9,4,3,1.6,PAL.t2);el(c,8,3,1.6,.9,PAL.t3);px(c,11,4,PAL.t1);                                           /* roti */
 rc(c,15,1,3,3,PAL.m2);rc(c,15,1,3,1,PAL.m3);px(c,18,2,PAL.e2);px(c,17,2,PAL.k1);                            /* cangkir */
 el(c,23,4,2.4,1.5,PAL.m2);px(c,23,3,PAL.red);px(c,24,3,PAL.r3)},{desc:"meja luar ruangan v2 (papan bersambung, roti, cangkir, apel)"});
def("prop","banner_pole",16,32,(m)=>{const c=m.c;
 rc(c,5,29,6,3,PAL.s2);rc(c,5,29,6,1,PAL.s3);rc(c,9,30,2,2,PAL.s1);
 vplank(c,7,3,2,27,5);plank(c,3,3,10,2,3);el(c,8,2,1.8,1.8,PAL.gold);px(c,7,1,PAL.t3);
 rc(c,4,5,8,15,PAL.red);for(let x=5;x<12;x+=2)rc(c,x,6,1,14,PAL.r2);rc(c,4,5,1,15,PAL.r3);rc(c,11,5,1,15,PAL.r1);       /* kain berlipat */
 tri(c,4,20,12,20,8,25,PAL.red);tri(c,8,20,12,20,8,25,PAL.r1);
 rc(c,4,5,8,1,PAL.r3);rc(c,5,7,6,1,PAL.gold);rc(c,5,18,6,1,PAL.gold);                                          /* list emas */
 tri(c,8,9,5,13,11,13,PAL.gold);tri(c,8,17,5,13,11,13,PAL.gold);px(c,8,13,PAL.wht);px(c,7,12,PAL.t3);           /* lambang berlian */
 px(c,3,5,PAL.gold);px(c,3,6,PAL.gold2);px(c,12,5,PAL.gold);px(c,12,6,PAL.gold2)},{desc:"tiang bendera kota v2 (kain berlipat, list & lambang emas, alas batu)"});
def("prop","mailbox",16,16,(m)=>{const c=m.c;
 vplank(c,7,8,2,7,5);rc(c,5,14,6,1,PAL.k1);
 rc(c,2,3,11,7,PAL.red);el(c,7.5,3,5.5,2.4,PAL.red);rc(c,2,3,11,1,PAL.r3);rc(c,2,4,1,5,PAL.r3);rc(c,12,4,1,5,PAL.r1);rc(c,2,9,11,1,PAL.r1);
 rc(c,3,5,7,3,PAL.r1);rc(c,4,6,5,1,PAL.dk);px(c,3,5,PAL.r2);                                                  /* pintu + celah surat */
 px(c,9,7,PAL.gold);rc(c,12,1,2,5,PAL.yel);rc(c,12,1,2,1,PAL.t3);px(c,12,6,PAL.t1);                           /* bendera */
 rc(c,5,2,3,1,PAL.wht)},{desc:"kotak surat v2 (atap bulat, pintu bercelah, bendera, surat mengintip)"});

/* ---------- barang & pertanian ---------- */
def("prop","cart",32,24,(m)=>{const c=m.c;
 rc(c,28,11,4,2,PAL.k1);rc(c,28,11,4,1,PAL.k3);                                                              /* gagang tarik */
 plank(c,3,8,26,8,2);for(let x=6;x<28;x+=5)rc(c,x,10,1,5,PAL.k1);rc(c,3,15,26,1,PAL.k0);rc(c,3,8,1,8,PAL.k3);rc(c,28,8,1,8,PAL.k1);
 el(c,10,8,7,3,PAL.t2);el(c,19,7,7,3.4,PAL.t3);el(c,24,8,4,2.4,PAL.t2);                                        /* tumpukan jerami */
 for(let i=0;i<26;i++){const x=4+((hv(i,3,21)*24)|0),y=4+((hv(i,4,21)*5)|0);px(c,x,y,hv(i,5,21)<.5?PAL.t1:PAL.m2)}
 for(const wx of[10,22]){el(c,wx,17,5.4,5.4,PAL.k0);el(c,wx,17,4.4,4.4,PAL.k2);el(c,wx,17,3.2,3.2,PAL.k1);
  ln(c,wx-3,17,wx+3,17,PAL.k3);ln(c,wx,14,wx,20,PAL.k3);ln(c,wx-2,15,wx+2,19,PAL.k3);ln(c,wx+2,15,wx-2,19,PAL.k3);el(c,wx,17,1.2,1.2,PAL.e2);px(c,wx-3,15,PAL.k4)}
 rc(c,3,19,26,1,PAL.k0)},{desc:"gerobak dagang v2 (papan berpaku, jerami bertekstur, roda berjari-jari, gagang)"});
def("prop","barrel",16,16,(m)=>{const c=m.c;
 rc(c,3,4,10,10,PAL.k2);rc(c,2,5,12,8,PAL.k2);rc(c,3,4,3,10,PAL.k3);rc(c,2,6,2,6,PAL.k3);rc(c,10,4,3,10,PAL.k1);rc(c,12,6,2,6,PAL.k1);   /* badan melengkung */
 for(const x of[6,9]){rc(c,x,4,1,10,PAL.k1)}px(c,4,5,PAL.k4);px(c,4,6,PAL.k4);
 el(c,8,4,5,2.2,PAL.k4);el(c,8,4,4,1.6,PAL.k3);el(c,7,3.6,2,.8,PAL.k4);px(c,10,5,PAL.k2);                        /* tutup atas */
 for(const y of[6,11]){rc(c,2,y,12,2,PAL.e1);rc(c,2,y,12,1,PAL.e3);rc(c,12,y+1,2,1,PAL.dk2)}rc(c,3,13,10,1,PAL.k0)},{desc:"tong kayu v2 (badan melengkung, tutup atas, 2 gelang besi)"});
def("prop","crate",16,16,(m)=>{const c=m.c;
 rc(c,1,3,14,12,PAL.k3);rc(c,1,3,14,3,PAL.k4);rc(c,1,6,14,1,PAL.k2);                                          /* tutup atas */
 rc(c,1,7,14,8,PAL.k3);rc(c,1,7,2,8,PAL.k2);rc(c,13,7,2,8,PAL.k1);rc(c,1,13,14,2,PAL.k2);rc(c,1,14,14,1,PAL.k1);
 ln(c,3,8,12,12,PAL.k1);ln(c,3,7,11,11,PAL.k2);ln(c,12,8,3,12,PAL.k1);
 for(const[x,y]of[[2,4],[13,4],[2,13],[13,13]])nail(c,x,y);for(let i=0;i<8;i++)px(c,4+((hv(i,1,31)*8)|0),4+((hv(i,2,31)*2)|0),PAL.k3)},{desc:"peti kayu v2 (tutup terpisah, rangka silang, paku sudut)"});
def("prop","sacks",16,16,(m)=>{const c=m.c;
 /* karung berdiri (kiri): bulat, bayangan di kanan-bawah */
 el(c,5,10.6,4.8,4.6,PAL.p1);el(c,4.6,10,4.3,4.2,PAL.m2);el(c,3.6,9,2.2,2.8,PAL.m3);
 rc(c,3,3,4,4,PAL.m1);rc(c,3,3,1,4,PAL.m2);rc(c,2,2,6,2,PAL.m2);px(c,4,2,PAL.m3);rc(c,3,5,4,1,PAL.k2);px(c,6,6,PAL.k2);px(c,7,4,PAL.p1);   /* leher + tali */
 for(const[x,y]of[[5,11],[6,13],[3,13]])px(c,x,y,PAL.p1);
 /* karung rebah (kanan, menumpang) */
 el(c,11.2,12,4.6,3.4,PAL.p1);el(c,10.8,11.6,4.1,3,PAL.m2);el(c,10,11,2,1.4,PAL.m3);
 rc(c,13,8,3,3,PAL.m1);rc(c,13,8,1,3,PAL.m2);rc(c,13,9,3,1,PAL.k2);px(c,15,7,PAL.m2);px(c,12,13,PAL.p1);px(c,9,12,PAL.p1)},{desc:"karung barang v2 (karung berdiri + rebah, leher terikat tali, bayangan bulat)"});
def("prop","haystack",16,16,(m)=>{const c=m.c;
 el(c,8,10,7.4,5.4,PAL.t2);el(c,8,6,5.4,5.4,PAL.t2);el(c,6,5,3.4,3.4,PAL.t3);rc(c,10,9,5,5,PAL.t1);el(c,12,11,2.4,2.6,PAL.t1);
 for(let i=0;i<34;i++){const x=1+((hv(i,0,41)*14)|0),y=2+((hv(i,1,41)*12)|0);const col=hv(i,2,41)<.5?PAL.t3:PAL.t1;px(c,x,y,col);if(hv(i,3,41)<.6)px(c,x+1,y-1,col)}
 rc(c,2,11,12,1,PAL.k2);rc(c,3,12,10,1,PAL.k1);px(c,8,3,PAL.t3);px(c,9,2,PAL.t3);px(c,1,13,PAL.t2);px(c,14,13,PAL.t2)},{desc:"tumpukan jerami v2 (helai bertekstur, tali pengikat)"});
def("prop","scarecrow",16,32,(m)=>{const c=m.c;
 vplank(c,7,10,2,21,4);rc(c,5,30,6,1,PAL.k1);
 plank(c,1,14,14,2,8);for(const x of[0,1,14,15]){rc(c,x,15,1,4,PAL.t3);px(c,x,18,PAL.t1)}                    /* lengan + jerami */
 rc(c,4,15,8,10,PAL.r2);rc(c,4,15,2,10,PAL.r3);rc(c,10,15,2,10,PAL.r1);rc(c,6,18,4,4,PAL.b2);rc(c,6,18,4,1,PAL.b3);rc(c,6,21,4,1,PAL.b1);px(c,7,19,PAL.m2);px(c,8,20,PAL.m2);   /* baju + tambalan */
 for(const x of[4,6,8,10])px(c,x,25,PAL.r1);px(c,5,26,PAL.r1);px(c,9,26,PAL.r1);rc(c,4,24,8,1,PAL.k1);                    /* ikat pinggang + sobekan */
 el(c,8,9,3.8,3.8,PAL.m2);el(c,7,8,1.8,1.8,PAL.m3);px(c,6,8,PAL.dk);px(c,9,8,PAL.dk);px(c,7,9,PAL.dk);px(c,10,9,PAL.dk);rc(c,6,11,4,1,PAL.k1);px(c,7,11,PAL.m2);px(c,9,11,PAL.m2);   /* wajah goni berjahit */
 rc(c,2,6,12,2,PAL.t1);rc(c,2,6,12,1,PAL.t2);tri(c,8,0,5,6,11,6,PAL.t2);tri(c,8,0,5,6,8,6,PAL.t3);rc(c,5,5,6,1,PAL.r1);   /* topi jerami lebar */
 px(c,13,13,PAL.dk);px(c,14,13,PAL.dk);px(c,14,12,PAL.dk);px(c,15,13,PAL.or)},{desc:"orang-orangan sawah v2 (baju bertambal, wajah berjahit, topi lebar, burung gagak)"});

/* ---------- pandai besi ---------- */
def("prop","anvil",16,16,(m)=>{const c=m.c;
 el(c,8,13.5,6.4,2.2,PAL.k2);rc(c,2,12,12,3,PAL.k2);rc(c,2,12,12,1,PAL.k4);rc(c,2,14,12,1,PAL.k1);              /* tunggul penyangga */
 rc(c,6,8,4,5,PAL.e1);rc(c,6,8,1,5,PAL.e2);rc(c,4,11,8,2,PAL.e1);rc(c,4,11,8,1,PAL.e2);                       /* pinggang + kaki */
 rc(c,2,3,12,4,PAL.e2);rc(c,2,3,12,1,PAL.e3);rc(c,13,4,1,3,PAL.e1);rc(c,2,6,12,1,PAL.e1);
 tri(c,14,3,15,5,14,7,PAL.e2);rc(c,0,4,3,2,PAL.e2);rc(c,0,4,3,1,PAL.e3);px(c,0,6,PAL.e1);                       /* tanduk */
 px(c,8,2,PAL.or);px(c,9,2,PAL.t3);px(c,7,3,PAL.t2)},{desc:"landasan pandai besi v2 (tanduk, muka datar, di atas tunggul, bara panas)"});
def("prop","forge",24,24,(m,k)=>{const c=m.c;
 rc(c,2,8,20,15,PAL.s2);rc(c,2,8,20,2,PAL.s3);rc(c,20,10,2,13,PAL.s1);
 for(let y=11;y<22;y+=3)for(let x=(y%2?2:5);x<22;x+=6){rc(c,x,y,1,3,PAL.s1);rc(c,x+1,y,4,1,PAL.s1)}                  /* pola bata */
 rc(c,8,0,8,9,PAL.s1);rc(c,8,0,2,9,PAL.s2);rc(c,9,0,1,8,PAL.s3);for(const y of[2,5])rc(c,8,y,8,1,PAL.dk2);rc(c,8,0,8,1,PAL.dk);   /* cerobong */
 rc(c,4,12,16,10,PAL.s1);rc(c,5,13,14,9,PAL.dk);rc(c,6,12,12,1,PAL.s3);                                         /* mulut tungku */
 el(c,12,20,6.4,3.6,PAL.r1);el(c,12,19,5.4,3,PAL.or);el(c,12,19,3.6,2.2,k?PAL.t3:PAL.yel);px(c,10,18,PAL.m3);
 const fl=[[10,16],[12,15],[14,16]];for(const[x,y]of fl){px(c,x,y-k,PAL.or);px(c,x,y+1,PAL.t2)}px(c,12,13-k,PAL.t3);px(c,15-k,14,PAL.t2);
 px(c,9,16+k,PAL.t3);px(c,16,15-k,PAL.or);rc(c,3,22,18,1,PAL.s1)},{frames:2,fps:4,desc:"tungku pandai besi v2 (bata bersusun, cerobong, mulut membara, api & bunga api; 2 frame)"});

/* ================= API UNGGUN: lingkar batu, kayu bakar bersilang, bara, api berlapis 4 frame ================= */
function flame(c,cx,base,h,w,sway,col){for(let i=0;i<=h;i++){const t=i/h,hw=w*Math.pow(1-t,.72),x0=cx+sway*t*t,y=base-i;
 const a=Math.round(x0-hw),b=Math.round(x0+hw);rc(c,a,y,Math.max(1,b-a+(hw<.5?1:0)),1,col)}}
def("prop","campfire",16,16,(m,k)=>{const c=m.c;
 const ST=["#4a4856","#6f6d7c","#9a98a8","#c3c1cf"];
 const stone=(x,y,w,h,warm)=>{rc(c,x,y,w,h,ST[1]);rc(c,x,y,w,1,ST[3]);rc(c,x,y,1,h,ST[2]);rc(c,x,y+h-1,w,1,ST[0]);if(warm){px(c,x+(warm>0?w-1:0),y+Math.floor(h/2),"#e8892d");px(c,x+(warm>0?w-1:0),y,"#f0a24a")}};
 /* batu belakang */
 stone(3,8,3,2,1);stone(6,6,3,2,1);stone(9,6,3,2,-1);stone(12,8,3,2,-1);
 /* hamparan abu & bara */
 el(c,8,11.2,5.4,2.4,"#2a140b");el(c,8,11.4,4,1.7,"#4a1d0c");
 /* kayu bakar bersilang */
 ln(c,3,13,11,9,"#5e3b20");ln(c,3,12,11,8,"#8a5a33");ln(c,12,13,4,9,"#46281a");ln(c,12,12,4,8,"#6a4326");
 ln(c,4,10,12,12,"#46281a");
 px(c,3,13,"#2a160b");px(c,12,13,"#2a160b");px(c,11,9,"#d9381e");px(c,4,9,"#d9381e");
 /* batu depan */
 stone(1,11,3,3,1);stone(4,13,3,2,1);stone(9,13,3,2,-1);stone(12,11,3,3,-1);
 outline(m);
 /* api: dilukis SETELAH outline supaya tepinya menyala (tanpa garis gelap) */
 const f=[[0,0,0,0],[1,-1,1,0],[0,1,-1,1],[-1,0,1,-1]][k%4],sw=f[0];
 const hC=[7,8,6,8][k%4],hL=[4,3,5,3][k%4],hR=[3,5,3,4][k%4];
 flame(c,5,11,hL,1.9,-1+f[1]*.7,"#c8341a");flame(c,11,11,hR,1.9,1+f[2]*.7,"#c8341a");
 flame(c,8,11,hC+1,3.7,sw*1.4,"#c8341a");
 flame(c,5,11,hL-1,1.2,-1+f[1]*.7,"#ee6a24");flame(c,11,11,hR-1,1.2,1+f[2]*.7,"#ee6a24");
 flame(c,8,11,hC,2.9,sw*1.4,"#ee6a24");
 flame(c,8,11,hC-2,2.1,sw*1.1,"#ffb53a");
 flame(c,8,11,hC-4,1.3,sw*.8,"#fff0a0");
 /* percikan api naik, berbeda tiap frame */
 const SP=[[[11,3],[4,5]],[[12,2],[3,4]],[[4,2],[12,4]],[[3,3],[11,1]]][k%4];
 SP.forEach(([x,y],i)=>{px(c,x,y,i?"#ffb53a":"#fff0a0")});
 px(c,7+(k%2)*2,13,"#ff9d3a");
},{frames:4,fps:8,outline:false,desc:"api unggun (lingkar batu, kayu bakar, api berlapis, 4 frame)"});
def("prop","potted_plant",16,16,(m)=>{const c=m.c,T=["#5a2410","#8a3a18","#b8561f","#d97a33","#f0a858"];
 foliage(c,[[4.4,6.4,4,3.4,-.08],[11.6,6.4,4,3.4,-.06],[8,4.2,4.8,4,.06],[6.2,7.4,2.8,2.2,.12]],29,.1);
 rc(c,4,9,8,1,"#3a2415");px(c,6,9,"#5a3a22");px(c,9,9,"#5a3a22");
 const rows=[[3,12,.82],[3,12,.7],[4,11,.6],[4,11,.55],[5,10,.5],[5,10,.44]];
 rows.forEach(([x0,x1,b],i)=>{for(let x=x0;x<=x1;x++){const v=b-(x-7.5)*.045+(i===1?.12:0);c.fillStyle=ramp(T,v,x,10+i);c.fillRect(x,10+i,1,1)}});
 rc(c,3,10,10,1,T[4]);rc(c,5,15,6,1,T[0]);
 outline(m);
 for(const[x,y]of[[4,4],[10,3]]){px(c,x,y,"#f7c0d0");px(c,x+1,y,"#e58aa8");px(c,x,y+1,"#e58aa8");px(c,x+1,y+1,"#f2c14e")}},{outline:false,desc:"tanaman pot v2 (daun berlapis, pot terakota berbayang, bunga kecil dilukis setelah outline)"});

/* ================= BUILDING KIT ================= */
/* tekstur atap/dinding 16x16 yang menyambung (tileable) */
/* ================= BUILDING KIT v3 (revisi: bayangan 3-4 tone, tekstur menyambung, detail tepi) ================= */
const wp=(c,x,y,col)=>px(c,((x%16)+16)%16,((y%16)+16)%16,col);          /* piksel dengan wrap 16x16 (tekstur menyambung) */
const wr=(c,x,y,w,h,col)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)wp(c,x+i,y+j,col)};
const rrect=(c,x,y,w,h,col)=>{rc(c,x+1,y,w-2,h,col);rc(c,x,y+1,w,h-2,col)};   /* kotak sudut terpotong */
const dither=(c,x,y,w,h,col,ph)=>{c.fillStyle=col;for(let j=0;j<h;j++)for(let i=0;i<w;i++)if((i+j+(ph||0))%2===0)c.fillRect(x+i,y+j,1,1)};
const GRT={cream:"#e9dcc2",stoneD:"#55535f",stoneM:"#9b99a6",moss:"#5f8a45",ironD:"#3f4350",wood0:"#2f1a0e",gold3:"#ffe08a"};
/* ----- ATAP ----- */
def("kit","roof_red",16,16,(m,k,r)=>{const c=m.c,T=["#a23a34",PAL.r2,"#c95c47"];rc(c,0,0,16,16,"#4e161c");
 for(let j=0;j<2;j++)for(let t=-1;t<3;t++){const X=t*8+j*4,Y=j*8,v=r(),tone=v<.22?0:v>.82?2:1;
  for(let dy=0;dy<8;dy++)for(let dx=0;dx<8;dx++){
   if(dy===7&&(dx<2||dx>5))continue;if(dy===6&&(dx<1||dx>6))continue;
   let col=T[tone];
   if(dy===0)col=PAL.r3;else if(dy===1&&dx<7)col=tone===0?PAL.r2:"#d8735b";
   if(dx===0&&dy>0&&dy<6)col=tone===0?PAL.r2:PAL.r3;
   if(dx===7||dy===5)col=tone===2?PAL.r2:PAL.r1;
   if(dy>=6||(dx===6&&dy>3))col=PAL.r1;
   if(dy===7||(dy===6&&(dx===1||dx===6)))col="#6e1f25";
   if(dy>1&&dy<5&&dx>0&&dx<7&&r()<.09)col=r()<.5?PAL.r3:PAL.r1;
   wp(c,X+dx,Y+dy,col)}
  wp(c,X+1,Y+1,"#f0a088")}},{outline:false,desc:"atap genteng terakota v3 (sisik melengkung, variasi tone, celah gelap)"});
def("kit","roof_thatch",16,16,(m,k,r)=>{const c=m.c;rc(c,0,0,16,16,PAL.t2);
 for(let row=0;row<4;row++){const y0=row*4;
  for(let x=0;x<16;x++){const v=r(),lean=(x%3===0)?1:0;
   for(let j=0;j<4;j++){let col=v<.28?PAL.t3:v>.72?PAL.t1:PAL.t2;
    if(j===0)col=v<.5?PAL.t3:PAL.t2;if(j===3)col=v<.5?PAL.t1:"#8a5f1c";if(j===2&&v>.55)col=PAL.t1;
    wp(c,x+(j>>1)*lean,y0+j,col)}}
  for(let x=(row%2)*4+1;x<16;x+=8){wp(c,x,y0+3,"#6e4a14");wp(c,x+1,y0+3,"#6e4a14")}}
 for(let i=0;i<6;i++)wp(c,(r()*16)|0,(r()*16)|0,"#fbe08a")},{outline:false,desc:"atap jerami v3 (berkas helai miring, ikatan, highlight)"});
def("kit","roof_slate",16,16,(m,k,r)=>{const c=m.c,T=[PAL.b1,PAL.b2,"#6585b4"];rc(c,0,0,16,16,"#25314b");
 for(let j=0;j<4;j++)for(let t=-1;t<3;t++){const X=t*8+(j%2)*4,Y=j*4,v=r(),tone=v<.2?0:v>.8?2:1;
  for(let dy=0;dy<4;dy++)for(let dx=0;dx<8;dx++){
   if(dy===3&&(dx<2||dx>5))continue;if(dy===2&&(dx<1||dx>6))continue;
   let col=T[tone];if(dy===0)col=PAL.b3;else if(dx===0)col=tone===0?PAL.b2:PAL.b3;if(dx===7||dy===3)col=PAL.b1;
   if(dy===3)col="#2f4066";if(dy===1&&dx>1&&dx<6&&r()<.25)col=PAL.b3;wp(c,X+dx,Y+dy,col)}
  wp(c,X+1,Y,"#a9c3e6")}},{outline:false,desc:"atap sirap biru v3 (sisik ikan, tone bervariasi)"});
def("kit","roof_shingle",16,16,(m,k,r)=>{const c=m.c,T=[PAL.k2,PAL.k3,"#7a4e2c","#946236"];rc(c,0,0,16,16,PAL.k0);
 for(let j=0;j<4;j++)for(let t=0;t<4;t++){const X=t*4+(j%2)*2,Y=j*4,tone=(r()*4)|0;
  for(let dy=0;dy<4;dy++)for(let dx=0;dx<4;dx++){let col=T[tone];
   if(dy===0)col=PAL.k4;if(dx===3)col=PAL.k1;if(dy===3)col=PAL.k1;if(dy===2&&dx<3&&r()<.3)col=PAL.k2;
   if(dy===1&&dx===1&&r()<.5)col=PAL.k4;wp(c,X+dx,Y+dy,col)}
  wp(c,X+1,Y+2,PAL.k1)}},{outline:false,desc:"atap sirap kayu v3 (papan bervariasi, alur & celah gelap)"});
/* ----- DINDING ----- */
def("kit","wall_plaster",16,16,(m,k,r)=>{const c=m.c;rc(c,0,0,16,16,PAL.m2);
 for(let i=0;i<5;i++){const x=(r()*16)|0,y=(r()*16)|0,w=2+((r()*3)|0);wr(c,x,y,w,1,i%2?PAL.m3:PAL.m1)}     /* goresan sendok plester */
 for(let i=0;i<10;i++)wp(c,(r()*16)|0,(r()*16)|0,PAL.m1);for(let i=0;i<4;i++)wp(c,(r()*16)|0,(r()*16)|0,PAL.m3);
 wp(c,11,3,"#bfae8e");wp(c,12,4,"#bfae8e");wp(c,12,5,"#bfae8e");wp(c,13,6,"#bfae8e");wp(c,4,12,GRT.cream);wp(c,5,12,GRT.cream)},{outline:false,desc:"dinding plester v3 (goresan, retak halus, noda)"});
def("kit","wall_stone",16,16,(m,k,r)=>{const c=m.c,T=[PAL.s2,GRT.stoneM,"#868491"],rows=[[7,9],[4,8,4],[9,7],[6,4,6]];rc(c,0,0,16,16,GRT.stoneD);
 rows.forEach((row,j)=>{let x=(j===1?-2:0)+(j===3?0:0);x=0;const y=j*4;
  for(const w of row){const tone=(r()*3)|0;
   for(let dy=0;dy<3;dy++)for(let dx=0;dx<w-1;dx++){let col=T[tone];if(dy===0)col=PAL.s3;else if(dx===0)col=tone===2?PAL.s2:PAL.s3;if(dy===2)col=tone===0?PAL.s1:T[2];
    if(dy===1&&dx>0&&dx<w-2&&r()<.12)col=r()<.5?PAL.s3:PAL.s1;wp(c,x+dx,y+dy+1,col)}
   x+=w}})
 wp(c,5,10,GRT.moss);wp(c,6,11,GRT.moss);wp(c,5,11,"#486f35");wp(c,13,2,GRT.moss)},{outline:false,desc:"dinding batu v3 (blok tak sama, tepi terang, mortar gelap, lumut)"});
def("kit","wall_wood",16,16,(m,k,r)=>{const c=m.c;rc(c,0,0,16,16,PAL.k1);
 for(let p=0;p<4;p++){const X=p*4,tone=[PAL.k3,"#9a6a38",PAL.k3,"#b07c45"][p],sy=(p*5+3)%16;
  for(let y=0;y<16;y++){wp(c,X,y,PAL.k4);wp(c,X+1,y,tone);wp(c,X+2,y,tone);wp(c,X+3,y,PAL.k1);if(r()<.22)wp(c,X+1+((r()*2)|0),y,PAL.k2)}
  wp(c,X+1,sy,PAL.k1);wp(c,X+2,sy,PAL.k1);wp(c,X+1,(sy+1)%16,PAL.k4);wp(c,X+1,(sy+2)%16,PAL.k0);wp(c,X+2,(sy+13)%16,PAL.k0)}
 wp(c,6,6,PAL.k1);wp(c,5,6,PAL.k2);wp(c,6,7,PAL.k2)},{outline:false,desc:"dinding papan v3 (papan bervariasi tone, serat, paku, mata kayu)"});
/* ----- JENDELA ----- */
const glass=(c,x,y,w,h)=>{for(let j=0;j<h;j++)rc(c,x,y+j,w,1,j<2?PAL.w2:j<h-3?PAL.b3:PAL.b2);rc(c,x,y,w,1,PAL.b1);rc(c,x,y,1,h,PAL.b1)};
def("kit","window_small",16,16,(m)=>{const c=m.c;rc(c,1,1,14,13,PAL.k1);rc(c,2,2,12,11,PAL.k3);rc(c,2,2,12,1,PAL.k4);rc(c,2,2,1,11,PAL.k4);rc(c,13,3,1,10,PAL.k2);
 glass(c,3,3,10,9);rc(c,7,3,2,9,PAL.k2);rc(c,7,3,1,9,PAL.k3);rc(c,3,7,10,1,PAL.k2);rc(c,3,8,10,1,PAL.k1);
 px(c,4,4,PAL.w3);px(c,5,5,PAL.w3);px(c,4,5,PAL.w2);px(c,10,8,PAL.w3);px(c,11,9,PAL.w2);px(c,12,10,PAL.w3);
 rc(c,0,13,16,2,PAL.k3);rc(c,0,13,16,1,PAL.k4);rc(c,0,15,16,1,PAL.k0);rc(c,1,14,14,1,PAL.k2)},{desc:"jendela kaca kecil v3 (bingkai bertingkat, kaca gradasi, kilau, ambang)"});
def("kit","window_shutter",16,16,(m)=>{const c=m.c;rc(c,3,2,10,11,PAL.k1);glass(c,4,3,8,9);rc(c,7,3,2,9,PAL.k1);
 rc(c,4,3,2,5,PAL.m2);rc(c,4,3,3,2,PAL.m2);px(c,6,5,PAL.m1);rc(c,10,3,2,5,PAL.m2);rc(c,9,3,3,2,PAL.m2);px(c,10,5,PAL.m1);px(c,5,6,PAL.m1);px(c,11,6,PAL.m1);
 for(const x0 of[0,13]){rc(c,x0,2,3,11,PAL.r2);rc(c,x0,2,3,1,PAL.r3);rc(c,x0+(x0?2:0),2,1,11,x0?PAL.r1:PAL.r3);rc(c,x0+(x0?1:1),3,1,9,PAL.r1);
  for(let y=4;y<12;y+=2)rc(c,x0,y,3,1,PAL.r1);rc(c,x0,12,3,1,PAL.r1);px(c,x0?13:2,4,PAL.e2);px(c,x0?13:2,10,PAL.e2)}
 rc(c,2,13,12,2,PAL.k3);rc(c,2,13,12,1,PAL.k4);rc(c,2,15,12,1,PAL.k0)},{desc:"jendela berdaun merah v3 (daun berpapan, engsel besi, tirai krem)"});
def("kit","window_lit",16,16,(m)=>{const c=m.c;rc(c,2,1,12,14,PAL.k1);el(c,8,5,4.6,4.6,PAL.k1);rc(c,3,5,10,8,PAL.k3);el(c,8,5,4,4,PAL.k3);
 rc(c,4,5,8,8,PAL.t2);el(c,8,5,3,3,PAL.t2);rc(c,5,6,6,6,PAL.t3);el(c,8,6,2.4,2.4,PAL.t3);rc(c,6,7,4,3,"#fff0b0");px(c,7,6,GRT.gold3);px(c,8,8,"#fffbe0");
 rc(c,4,11,8,2,PAL.t2);rc(c,7,3,2,10,PAL.k1);rc(c,4,8,8,1,PAL.k1);rc(c,7,3,1,10,PAL.k2);
 rc(c,3,12,10,1,PAL.k3);rc(c,1,13,14,2,PAL.k3);rc(c,1,13,14,1,PAL.k4);rc(c,1,15,14,1,PAL.k0)},{desc:"jendela lengkung menyala v3 (cahaya hangat berlapis, jeruji, ambang)"});
def("kit","planter",16,8,(m,k,r)=>{const c=m.c;rc(c,1,4,14,4,PAL.k2);rc(c,1,4,14,1,PAL.k4);rc(c,1,7,14,1,PAL.k1);rc(c,1,5,1,3,PAL.k3);rc(c,14,5,1,3,PAL.k1);
 for(let x=5;x<14;x+=4)rc(c,x,5,1,3,PAL.k1);px(c,3,6,PAL.k3);px(c,9,6,PAL.k3);px(c,7,5,PAL.k0);px(c,12,5,PAL.k0);rc(c,2,3,12,1,"#3a2415");
 for(const[x,col,hl]of[[3,PAL.red,"#ff9d8a"],[6,PAL.yel,PAL.m3],[9,PAL.pk,PAL.m3],[12,PAL.red,"#ff9d8a"]]){px(c,x,2,col);px(c,x+1,1,col);px(c,x,1,hl);px(c,x,3,PAL.l2);px(c,x+1,3,PAL.l1);px(c,x-1,3,PAL.l3)}
 px(c,1,3,PAL.l2);px(c,1,4,PAL.l1);px(c,14,3,PAL.l2);px(c,14,4,PAL.l1)},{desc:"pot bunga jendela v3 (papan bergaris, tanah, bunga beraneka, sulur)"});
/* ----- PINTU ----- */
const planksV=(c,x0,y0,w,h,pw)=>{rc(c,x0,y0,w,h,PAL.k2);for(let x=x0;x<x0+w;x+=pw){rc(c,x,y0,1,h,PAL.k4);rc(c,x+pw-1,y0,1,h,PAL.k1);rc(c,x+1,y0,1,h,PAL.k3);for(let y=y0+2;y<y0+h;y+=7)px(c,x+1+(x%2),y,PAL.k1)}};
const strap=(c,x,y,w)=>{rc(c,x,y,w,2,PAL.e1);rc(c,x,y,w,1,PAL.e3);px(c,x+1,y,PAL.m3);px(c,x+w-2,y,PAL.m3);px(c,x+1,y+1,PAL.dk);px(c,x+w-2,y+1,PAL.dk)};
const ring=(c,x,y)=>{rc(c,x,y,2,2,PAL.gold);px(c,x,y,GRT.gold3);px(c,x+1,y+1,PAL.gold2);px(c,x,y+2,PAL.gold2)};
def("kit","door_wood",16,24,(m)=>{const c=m.c;rc(c,0,6,16,18,PAL.s2);el(c,8,7,8,7,PAL.s2);rc(c,0,6,1,18,PAL.s3);rc(c,15,6,1,18,PAL.s1);
 for(const[x,y]of[[1,7],[3,3],[6,1],[9,1],[12,3],[14,7]])px(c,x,y,PAL.s3);px(c,7,0,PAL.s3);px(c,8,0,PAL.s3);rc(c,7,1,2,1,PAL.s1);for(const y of[12,18])rc(c,0,y,2,1,PAL.s1);for(const y of[15,21])rc(c,14,y,2,1,PAL.s1);
 rc(c,2,14,12,10,PAL.k0);el(c,8,14,6.6,6.6,PAL.k0);planksV(c,3,8,10,16,3);
 for(let y=8;y<14;y++)for(let x=2;x<14;x++){const dx=(x+.5-8)/5.8,dy=(y+.5-14)/6.2,bx=(x+.5-8)/6.6,by=(y+.5-14)/6.6;if(dx*dx+dy*dy>1)px(c,x,y,bx*bx+by*by>1?PAL.s2:PAL.k0)}
 strap(c,3,13,10);strap(c,3,19,10);ring(c,10,15);rc(c,2,22,12,1,PAL.s3);rc(c,2,23,12,1,PAL.s1);px(c,1,6,PAL.s3)},{desc:"pintu kayu lengkung v3 (kusen batu, papan berserat, strap besi, cincin emas)"});
const dleaf=(c,x0,y0,w,h)=>{rc(c,x0,y0,w,h,PAL.k0);planksV(c,x0+1,y0+1,w-2,h-1,3);strap(c,x0+1,y0+Math.round(h*.28),w-2);strap(c,x0+1,y0+Math.round(h*.72),w-2)};
def("kit","door_double",32,24,(m)=>{const c=m.c;rc(c,0,5,32,19,PAL.s2);el(c,16,6,16,6,PAL.s2);rc(c,0,5,32,1,PAL.s3);rc(c,0,6,1,18,PAL.s3);rc(c,31,6,1,18,PAL.s1);
 for(const x of[4,8,12,18,22,26])px(c,x,2+Math.abs(16-x)/4|0,PAL.s3);for(const y of[10,16,22]){rc(c,0,y,3,1,PAL.s1);rc(c,29,y,3,1,PAL.s1)}rc(c,15,0,2,2,PAL.s3);rc(c,15,1,2,1,PAL.s1);
 dleaf(c,3,7,13,17);dleaf(c,16,7,13,17);rc(c,15,7,2,17,PAL.k0);ring(c,12,15);ring(c,18,15);rc(c,3,22,26,1,PAL.s3);rc(c,3,23,26,1,PAL.s1);rc(c,3,7,26,1,PAL.k0)},{desc:"pintu ganda v3 (kusen batu bersambung, dua daun berstrap besi, 2 cincin emas)"});
def("kit","door_big",32,32,(m)=>{const c=m.c;rc(c,0,7,32,25,PAL.s2);el(c,16,9,16,9,PAL.s2);rc(c,0,7,32,1,PAL.s3);rc(c,0,8,2,24,PAL.s3);rc(c,30,8,2,24,PAL.s1);
 for(const x of[3,7,11,16,21,25,29])px(c,x,3+(Math.abs(16-x)/3|0),PAL.s3);for(const y of[12,18,24,30]){rc(c,0,y,3,1,PAL.s1);rc(c,29,y,3,1,PAL.s1)}
 rc(c,14,0,4,3,PAL.s3);rc(c,14,2,4,1,PAL.s1);
 for(const x0 of[4,17]){rc(c,x0,9,11,23,PAL.k0);el(c,x0+5.5,11,5.5,4,PAL.k0);planksV(c,x0+1,11,9,21,3);el(c,x0+5.5,12,4.5,3,PAL.k2);rc(c,x0+1,12,9,2,PAL.k2);planksV(c,x0+1,13,9,19,3);
  for(const y of[15,23]){strap(c,x0+1,y,9)}}
 rc(c,15,9,2,23,PAL.k0);ring(c,12,19);ring(c,18,19);rc(c,14,1,4,4,PAL.gold);rc(c,15,0,2,1,PAL.gold2);rc(c,14,1,4,1,GRT.gold3);px(c,15,2,PAL.gold2);px(c,16,3,PAL.gold2);rc(c,4,30,24,1,PAL.s3);rc(c,4,31,24,1,PAL.s1)},{desc:"pintu besar v3 (kusen batu, lambang emas, dua daun berstrap besi)"});
def("kit","door_portal",32,32,(m,k)=>{const c=m.c;rc(c,0,8,32,24,PAL.s2);el(c,16,10,16,10,PAL.s2);rc(c,0,8,5,24,PAL.s3);rc(c,27,8,5,24,PAL.s1);rc(c,4,8,1,24,PAL.s1);rc(c,27,8,1,24,PAL.s3);
 for(let y=10;y<32;y+=5){rc(c,0,y,4,1,PAL.s1);rc(c,28,y,4,1,PAL.s2)}
 for(const x of[3,7,11,16,21,25,29])px(c,x,3+(Math.abs(16-x)/3|0),PAL.s3);
 el(c,16,13,11,10,PAL.k0);rc(c,5,13,22,19,PAL.k0);
 el(c,16,20,10,10,"#2a1650");el(c,16,20,9,9,PAL.pur);el(c,16,20,7,7.5,"#6a3fb8");el(c,16,20,5,5.5,PAL.b2);el(c,16,20,3,3.6,PAL.b3);el(c,16,20,1.6,2,PAL.w3);
 for(let i=0;i<14;i++){const a=i*TAU/14+k*.45,rr=3.5+(i%4)*1.6;px(c,R(16+Math.cos(a)*rr),R(20+Math.sin(a)*rr*.95),i%2?PAL.w3:"#c8a0ff")}
 for(let i=0;i<5;i++){const a=i*1.26+k*.9;px(c,R(16+Math.cos(a)*10.5),R(20+Math.sin(a)*10.5),PAL.w3)}
 for(const x of[1,28])for(let y=13;y<32;y+=6){rc(c,x,y,2,3,PAL.s1);px(c,x,y,PAL.pur);px(c,x+(k?1:0),y+1,PAL.w3)}
 el(c,16,2,3.2,2.4,PAL.pur);px(c,16,2,PAL.w3);px(c,15,1,PAL.b3);rc(c,5,30,22,2,PAL.s1)},{frames:2,fps:3,desc:"gerbang portal v3 (pusaran ungu-biru berlapis, partikel berputar, rune di kusen; 2 frame)"});
/* ----- KANOPI / CEROBONG / ASAP / UNDAKAN ----- */
const awning=(c,A,D,sh)=>{for(let x=0;x<32;x+=4){const st=(x/4)%2===0;
  for(let i=0;i<4;i++){const edge=i===0?1:i===3?-1:0;let base=st?A:PAL.wht;
   for(let y=2;y<10;y++){let col=base;if(edge===1)col=st?sh[0]:PAL.m3;if(edge===-1)col=st?D:PAL.m1;if(y===2)col=st?sh[0]:PAL.m3;c.fillStyle=col;c.fillRect(x+i,y,1,1)}
   const sc=[0,1,1,0][i];for(let y=10;y<12+sc;y++){c.fillStyle=st?(i===3?D:A):(i===3?PAL.m1:PAL.wht);c.fillRect(x+i,y,1,1)}
   c.fillStyle=st?D:PAL.m1;c.fillRect(x+i,12+sc,1,1)}}
 rc(c,0,0,32,2,D);rc(c,0,0,32,1,sh[1]);for(let x=2;x<32;x+=4)px(c,x,1,sh[1]);
 for(let x=0;x<32;x+=8){px(c,x+1,5,PAL.m3);px(c,x+5,6,PAL.m1)}};
def("kit","awning_red",32,16,(m)=>{awning(m.c,PAL.red,PAL.r1,["#ee6f60","#6e1f25"]);rc(m.c,0,0,32,1,"#6e1f25")},{desc:"kanopi merah-putih v3 (lipatan kain, tepi bergelombang, bayangan)"});
def("kit","awning_blue",32,16,(m)=>{awning(m.c,PAL.blu,PAL.b1,["#6aa4e8","#25314b"]);rc(m.c,0,0,32,1,"#25314b")},{desc:"kanopi biru-putih v3 (lipatan kain, tepi bergelombang, bayangan)"});
def("kit","chimney",8,16,(m,k,r)=>{const c=m.c;rc(c,0,3,8,13,PAL.s2);rc(c,0,3,1,13,PAL.s3);rc(c,7,3,1,13,PAL.s1);
 for(let y=5;y<16;y+=3){rc(c,0,y,8,1,PAL.s1);const o=((y/3)|0)%2?2:5;px(c,o,y+1,PAL.s1);px(c,o,y+2,PAL.s1)}
 px(c,2,6,PAL.s3);px(c,4,10,PAL.s3);px(c,6,13,PAL.s3);rc(c,0,0,8,3,PAL.s3);rc(c,0,0,8,1,PAL.c4);rc(c,0,2,8,1,PAL.s1);rc(c,2,1,4,1,PAL.dk);rc(c,3,1,2,1,PAL.bk2)},{desc:"cerobong batu v3 (susunan bata, tutup menjorok, lubang berjelaga)"});
def("kit","smoke",16,16,(m,k)=>{const c=m.c,P=[PAL.p1,PAL.p2,PAL.p3];
 const puff=(x,y,rx,ry,hi)=>{el(c,x,y,rx,ry,P[0]);el(c,x-.4,y-.5,rx-.8,ry-.8,P[1]);if(hi)el(c,x-.8,y-1,rx-1.8,ry-1.8,P[2])};
 puff(8+k,13-k*2,3.2,2.6,1);puff(9-k,8-k*2,3,2.6,1);puff(7+k,3-k,2.4,2,0);dither(c,5,0,6,1,P[0],k)},{frames:2,fps:2,fx:true,outline:false,desc:"asap cerobong v3 (gumpalan berlapis 3 tone; 2 frame)"});
def("kit","steps",32,8,(m)=>{const c=m.c;rc(c,0,0,32,3,PAL.s3);rc(c,0,0,32,1,PAL.c4);rc(c,0,3,32,1,PAL.s1);rc(c,0,4,32,4,PAL.s2);rc(c,0,4,32,1,PAL.s3);rc(c,0,7,32,1,PAL.s1);
 for(const x of[7,15,26])rc(c,x,4,1,3,PAL.s1);for(const x of[3,19])rc(c,x,1,1,2,PAL.s2);px(c,11,2,PAL.s1);px(c,12,2,PAL.s1);px(c,24,1,PAL.s2)},{desc:"undakan pintu v3 (2 anak tangga, tepi terang, retakan)"});

/* jendela */
/* pintu */
/* papan nama gantung 16x24 */
const icon=(c,id)=>{const X=3,Y=9;
 if(id==="hall"){rc(c,X+1,Y,8,8,PAL.red);tri(c,X+1,Y+7,X+9,Y+7,X+5,Y+11,PAL.red);rc(c,X+3,Y+2,4,1,PAL.gold);rc(c,X+3,Y+3,1,2,PAL.gold);rc(c,X+5,Y+3,1,2,PAL.gold);rc(c,X+7,Y+3,1,2,PAL.gold);rc(c,X+3,Y+5,5,1,PAL.gold)}
 else if(id==="shop"){el(c,X+5,Y+6,4,4,PAL.m1);rc(c,X+3,Y+1,5,1,PAL.k2);el(c,X+5,Y+6,2,2,PAL.gold);px(c,X+5,Y+6,PAL.gold2)}
 else if(id==="forge"){rc(c,X+1,Y+2,9,3,PAL.e3);rc(c,X+4,Y+5,3,3,PAL.e2);rc(c,X+2,Y+8,7,2,PAL.e2);tri(c,X+10,Y+2,X+12,Y+3,X+10,Y+5,PAL.e3)}
 else if(id==="tavern"){rc(c,X+2,Y+3,6,8,PAL.yel);rc(c,X+2,Y+3,6,2,PAL.wht);rc(c,X+8,Y+5,3,4,PAL.t1);rc(c,X+9,Y+6,1,2,PAL.m2);rc(c,X+2,Y+10,6,1,PAL.t1)}
 else if(id==="pet"){el(c,X+5,Y+8,3,2.4,PAL.dk);for(const[dx,dy]of[[1,4],[4,2],[7,2],[10,4]])el(c,X+dx,Y+dy,1.3,1.6,PAL.dk)}
 else if(id==="hero"){el(c,X+5,Y+5,4,4,PAL.e3);rc(c,X+1,Y+5,9,4,PAL.e3);rc(c,X+4,Y+6,3,1,PAL.dk);rc(c,X+5,Y,2,3,PAL.red);rc(c,X+1,Y+8,9,1,PAL.e2)}
 else if(id==="portal"){el(c,X+5,Y+6,5,5.5,PAL.pur);el(c,X+5,Y+6,3,3.5,PAL.b3);px(c,X+5,Y+6,PAL.w3)}};
for(const id of["hall","shop","forge","tavern","pet","hero","portal"])def("kit","sign_"+id,16,24,(m)=>{const c=m.c;rc(c,0,0,3,24,PAL.k1);rc(c,0,0,16,2,PAL.k1);rc(c,3,2,1,4,PAL.e1);rc(c,13,2,1,4,PAL.e1);rc(c,2,6,13,16,PAL.k3);rc(c,2,6,13,1,PAL.k4);rc(c,3,8,11,12,PAL.m2);rc(c,3,8,11,1,PAL.m1);icon(c,id)},{desc:"papan nama gantung: "+id});

/* ----- komposer: merakit bangunan dari kit (contoh/validasi kit; bangunan final = Phase 3) ----- */
const texPix=(name)=>{const t=build(name).frames[0];return t.getContext("2d").getImageData(0,0,16,16).data};
const SHADE={red:PAL.r1,thatch:PAL.t1,slate:PAL.b1,shingle:PAL.k1},BEAM=PAL.k1;
const DOORS={wood:["door_wood",16,24],double:["door_double",32,24],big:["door_big",32,32],portal:["door_portal",32,32]};
const WINS={small:"window_small",shutter:"window_shutter",lit:"window_lit"};
function composeBuilding(o){
 o=Object.assign({w:5,wallH:2,roofH:2,roof:"red",wall:"plaster",door:"wood",win:"small",wins:2,sign:null,awning:null,chimney:false,planter:false},o);
 const W=o.w*16+8,wallPx=o.wallH*16,roofPx=o.roofH*16,H=roofPx+wallPx,m=mk(W,H),c=m.c;
 const d=DOORS[o.door]||DOORS.wood,dw=d[1],dh=d[2],dx=Math.round((W-dw)/2),dy=H-dh;
 /* cerobong (di belakang atap) */
 if(o.chimney)stamp(m,build("chimney").frames[0],W-24,Math.max(0,roofPx-30)+2);
 /* dinding */
 const wt=texPix("wall_"+o.wall),wy=roofPx-4,img=c.createImageData(1,1);
 for(let y=wy;y<H;y++)for(let x=4;x<W-4;x++){const i=((y%16)*16+(x%16))*4;c.fillStyle="rgb("+wt[i]+","+wt[i+1]+","+wt[i+2]+")";c.fillRect(x,y,1,1)}
 if(o.wall==="plaster"){ /* rangka kayu */
  for(let x=4;x<=W-4;x+=16)rc(c,Math.min(x,W-6),wy+4,2,H-wy-4,BEAM);
  for(let j=0;j<o.wallH;j++){const y=roofPx+j*16;if(y<H-6)rc(c,4,y,W-8,2,BEAM)}
  for(let i=0;i<o.w;i++)for(let j=0;j<o.wallH;j++)if((i+j)%3===1){const x0=4+i*16+3,y0=roofPx+j*16+3;ln(c,x0,y0+9,x0+9,y0,BEAM)}}
 rc(c,4,H-4,W-8,4,PAL.s2);rc(c,4,H-4,W-8,1,PAL.s3);for(let x=8;x<W-4;x+=12)rc(c,x,H-3,1,3,PAL.s1);
 /* jendela */
 const slots=[];for(let i=0;i<o.w;i++){const cx=4+i*16+8;if(Math.abs(cx-W/2)>=dw/2+6)slots.push(cx)}
 const pick=[];for(let i=0;i<o.wins&&slots.length;i++)pick.push(slots[Math.min(slots.length-1,Math.round(i*(slots.length-1)/Math.max(1,o.wins-1)))]);
 const wimg=build(WINS[o.win]||WINS.small).frames[0];
 for(const cx of[...new Set(pick)]){stamp(m,wimg,cx-8,H-3-dh+2);if(o.planter)stamp(m,build("planter").frames[0],cx-8,H-3-dh+16)}
 if(o.wallH>=3)for(let i=0;i<o.w;i++)if(i%2===0||o.w<4)stamp(m,wimg,4+i*16,roofPx+3);
 /* tangga + pintu */
 if(o.door==="big"||o.door==="portal")stamp(m,build("steps").frames[0],dx,H-8);
 stamp(m,build(d[0]).frames[0],dx,dy);
 /* kanopi */
 if(o.awning){const a=build("awning_"+o.awning).frames[0];for(let x=4;x<W-4;x+=32)stamp(m,a,Math.min(x,W-36),H-3-dh-8)}
 /* atap (trapesium bertekstur) */
 const rt=texPix("roof_"+o.roof),tw=Math.max(16,Math.round(W*.42)),tl=Math.round((W-tw)/2),shade=SHADE[o.roof];
 for(let y=0;y<roofPx;y++){const t=y/(roofPx-1),xl=Math.round(tl*(1-t)),xr=Math.round(W-tl*(1-t));
  for(let x=xl;x<xr;x++){const i=((y%16)*16+((x+(y>>4)*8)%16))*4;c.fillStyle="rgb("+rt[i]+","+rt[i+1]+","+rt[i+2]+")";c.fillRect(x,y,1,1)}
  if(y>=roofPx-3)rc(c,xl,y,xr-xl,1,shade)}
 rc(c,tl,0,tw,2,shade);
 /* papan nama */
 if(o.sign)stamp(m,build("sign_"+o.sign).frames[0],Math.min(W-18,dx+dw+3),H-3-dh-6);
 outline(m);return m.cv}
const bsize=(o)=>[(o.w||5)*16+8,(o.roofH||2)*16+(o.wallH||2)*16];
const SAMPLES={
 bld_house_s:{w:4,wallH:2,roofH:2,roof:"red",wall:"plaster",door:"wood",win:"shutter",wins:2,planter:true,chimney:true},
 bld_house_l:{w:5,wallH:3,roofH:2,roof:"thatch",wall:"plaster",door:"wood",win:"small",wins:2,planter:true},
 bld_shop:{w:5,wallH:2,roofH:2,roof:"slate",wall:"stone",door:"wood",win:"small",wins:2,awning:"blue",sign:"shop"},
 bld_inn:{w:7,wallH:3,roofH:2,roof:"thatch",wall:"plaster",door:"double",win:"lit",wins:4,chimney:true,sign:"tavern",planter:true},
 bld_hall:{w:8,wallH:3,roofH:3,roof:"red",wall:"stone",door:"big",win:"small",wins:4,sign:"hall"}};
for(const[n,o]of Object.entries(SAMPLES)){const[w,h]=bsize(o);def("sample",n,w,h,(m)=>{m.c.drawImage(composeBuilding(o),0,0)},{outline:false,desc:"contoh rakitan kit: "+n.slice(4)+" (bukan desain final Phase 3)"})}

/* ================= NPC (sprite 16x16 seperti hero: 2 frame idle + 2 frame walk) ================= */
const BASE=[
"     ......     ","    .HHHHHH.    ","   .HHHHHHHH.   ","   .HhssssHh.   ","   .sseSSess.   ","   .ssssssss.   ","    .SssssS.    ","   ..tttttt..   ",
"  .TtttttttTT.  ","  .TtttttttTT.  ","  .sTttttttTs.  ","   ..pppppp..   ","    .pp..pp.    ","    .pp..pp.    ","    .bb..bb.    ","    ...  ...    "];
const LEGS_A=["    .pp..pp.    ","    .pp..bb.    ","    .bb. ...    ","    ...         "];
const LEGS_B=["    .pp..pp.    ","    .bb..pp.    ","    ... .bb.    ","        ....    "];
const DRESS=["  .tttttttttt.  ","  .tttttttttt.  ","  .TTTTTTTTTT.  ","   .bb....bb.   "];
const DRESS_A=["  .tttttttttt.  ","  .tttttttttt.  ","  .TTTTTTTTTT.  ","   .bb....bb.   "],DRESS_B=["  .tttttttttt.  ","  .tttttttttt.  ","  .TTTTTTTTTT.  ","    .bb..bb.    "];
const ROBE_A=["   .tttttttt.   ","   .tttttttt.   ","   .TTTTTTTT.   ","   .bb....bb.   "],ROBE_B=["   .tttttttt.   ","   .tttttttt.   ","   .TTTTTTTT.   ","    .bb..bb.    "];
const put=(g,x,y,ch)=>{if(g[y]&&x>=0&&x<16)g[y][x]=ch};
const putRow=(g,y,s,x0)=>{for(let i=0;i<s.length;i++)if(s[i]!=="~")put(g,(x0||0)+i,y,s[i])};
const SK={s:PAL.skin,S:PAL.skin2,e:PAL.dk,".":PAL.o};
const NPCS={
 villager_m:{label:"Penduduk (pria)",role:"villager",pal:{H:"#6a4326",h:"#4a2c18",t:"#5c8f4a",T:"#3f6b34",p:"#4f6d9a",b:"#4a2c18",a:"#4a2c18"},mod:g=>{putRow(g,11,"..aaaaaa..",3)}},
 villager_f:{label:"Penduduk (wanita)",role:"villager",pal:{H:"#b8582b",h:"#8a3f1e",t:"#d4453b",T:"#8f2f2d",p:"#b8433a",b:"#4a2c18",w:"#fff6e4"},legs:[DRESS_A,DRESS_B],mod:g=>{for(const y of[4,5,6,7]){put(g,3,y,"H");put(g,12,y,"H");put(g,2,y,".");put(g,13,y,".")}put(g,2,3,".");put(g,13,3,".");putRow(g,11,"..tttttt..",3);for(let i=3;i<13;i++)put(g,i,7,i>=5&&i<11?"w":"t")}},
 elder:{label:"Tetua kota",role:"villager",pal:{H:"#eeeef2",h:"#b8b8c4",t:"#6a5a8a",T:"#4a3c68",b:"#4a2c18",k:"#6a4326"},legs:[ROBE_A,ROBE_B],mod:g=>{putRow(g,5,"HHhHHhHH",4);putRow(g,6,"HhHHHHhH",4);putRow(g,7,"~~HhhH~~",3);putRow(g,3,"HhHhhHhH",4);for(let y=8;y<15;y++)put(g,13,y,"k");put(g,13,7,"s");put(g,3,11,".")}},
 guard:{label:"Penjaga kota",role:"guard",pal:{m:"#adc1cf",M:"#7c8394",t:"#8a96a8",T:"#5e6270",r:"#d4453b",R:"#8f2f2d",p:"#4a4a52",b:"#373737",k:"#8a5a33",c:"#6a4326",H:"#adc1cf",h:"#7c8394"},mod:g=>{putRow(g,0,"~~~~.rrrr.",3);putRow(g,1,"~~~.mmmmmm.",2);putRow(g,2,"~~.mMmmmmMm.",1);putRow(g,3,"~~.MmssssmM.",1);put(g,7,3,"M");put(g,8,3,"M");putRow(g,4,"~~.sseMMess.",1);put(g,3,8,"M");put(g,12,8,"M");put(g,3,9,"M");put(g,12,9,"M");for(let y=8;y<12;y++)for(let x=6;x<10;x++)put(g,x,y,y===11?"R":"r");for(let y=3;y<15;y++)put(g,14,y,"k");put(g,14,1,"m");put(g,14,2,"m");put(g,13,2,"M");put(g,15,2,"M")}},
 merchant:{label:"Pedagang",role:"merchant",pal:{y:"#c79257",Y:"#8a5a33",H:"#4a2c18",h:"#2a1a10",t:"#a8503a",T:"#6f2f20",p:"#4a3c68",b:"#4a2c18",w:"#efe4cf",c:"#8a5a33",C:"#4a2c18",k:"#2a1a10"},mod:g=>{putRow(g,0,"~~~~.yyyyyy.",2);putRow(g,1,"~.yyyyyyyyyy.",1);putRow(g,2,"~~.yYyyyyYy.",1);putRow(g,3,"~~.HssssssH.",1);putRow(g,5,"~~.ssHkkHss.",1);put(g,7,6,"S");put(g,8,6,"S");for(let y=8;y<12;y++)for(let x=5;x<11;x++)put(g,x,y,y===11?"p":"w");for(let y=7;y<12;y++){put(g,2,y,"c");put(g,1,y,".")}put(g,2,7,"C");put(g,2,11,"C")}},
 bandit:{label:"Bandit",role:"bandit",pal:{k:"#2a2a30",K:"#15151a",t:"#4a4a52",T:"#2a2a30",p:"#373737",b:"#25131a",r:"#d4453b",R:"#8f2f2d",a:"#8a5a33",m:"#adc1cf",H:"#2a2a30",h:"#15151a"},mod:g=>{putRow(g,1,"~~~.kkkkkk.",2);putRow(g,2,"~~.kkkkkkkk.",1);putRow(g,3,"~~.kkssssKk.",1);putRow(g,5,"~~.rrrrrrrr.",1);putRow(g,6,"~~~.RrrrrR.",2);put(g,6,4,"e");put(g,9,4,"e");putRow(g,11,"..aaaaaa..",3);put(g,13,8,"m");put(g,13,9,"m");put(g,13,10,"m");put(g,13,11,"a");put(g,14,8,".");put(g,12,8,"s")}}
};
function npcFrames(n){
 const d=NPCS[n];let A=BASE.map(r=>r.split(""));d.mod(A);
 const rows=g=>g.map(r=>r.join(""));
 const up=A.slice(0,12).map(r=>r.slice()),legs=d.legs||[LEGS_A.map(r=>r),LEGS_B.map(r=>r)];
 const mapA=rows(A),idleB=[" ".repeat(16)].concat(mapA.slice(0,11)).concat(mapA.slice(12));
 const wA=rows(up).concat(legs[0].length===4?legs[0]:LEGS_A),wB=rows(up).concat(legs[1].length===4?legs[1]:LEGS_B);
 /* baris 11 dipakai ulang dari tubuh; kaki dari tabel walk */
 return{idle:[mapA,idleB],walk:[wA,wB]}}
function paintMap(c,map,pal){for(let y=0;y<16;y++)for(let x=0;x<16;x++){const ch=map[y][x];if(ch===" ")continue;c.fillStyle=ch==="."?OUT:(pal[ch]||SK[ch]||PAL.o);c.fillRect(x,y,1,1)}}
for(const n of Object.keys(NPCS)){
 const d=NPCS[n],pal=Object.assign({},SK,d.pal);
 for(const kind of["idle","walk"])def("npc","npc_"+n+"_"+kind,16,16,(m,k)=>{const f=npcFrames(n)[kind][k];paintMap(m.c,f,pal)},{frames:2,fps:kind==="idle"?2:6,outline:false,desc:d.label+" — "+kind+" (2 frame)"});
 def("portrait","portrait_"+n,32,32,(m)=>{const c=m.c,f=npcFrames(n).idle[0];rc(c,0,0,32,32,"#3d253b");rc(c,0,0,32,2,"#4c2f49");const t=mk(16,16);paintMap(t.c,f,pal);c.drawImage(t.cv,2,0,12,10,4,6,24,20);rc(c,0,28,32,4,"#362030")},{outline:false,anchor:"tl",desc:"potret dialog "+d.label});
}

/* ================= INTERIOR (untuk fase berikutnya; belum dipakai di game) ================= */
/* ================= INTERIOR v3 (revisi: lantai/dinding menyambung, perabot berbayang, detail kecil) ================= */
def("itile","floor_wood_a",16,16,(m,k,r)=>{const c=m.c,T=[PAL.k3,"#ad7a44","#9f6e3b"];rc(c,0,0,16,16,PAL.k2);
 for(let row=0;row<4;row++){const y=row*4,j=(row%2)*8+((row*5)%7);let x=0;
  for(const w of[j%16===0?16:null].filter(Boolean).length?[16]:[(j%16),16-(j%16)]){if(w<=0)continue;const tone=(r()*3)|0;
   for(let dy=0;dy<3;dy++)for(let dx=0;dx<w-1;dx++){let col=T[tone];if(dy===0)col=PAL.k4;if(dy===2)col=tone===2?PAL.k2:T[2];if(dy===1&&r()<.2)col=PAL.k2;wp(c,x+dx+((row*3)%16)*0,y+dy,col)}
   x+=w}
  wp(c,(j+14)%16,y+1,PAL.k1);wp(c,(j+15)%16,y+1,PAL.k1)}
 for(let row=0;row<4;row++){const x=(row%2)*8+((row*5)%7)+1;wp(c,x,row*4+1,PAL.e3);wp(c,x+4,row*4+2,PAL.k0)}},{seed:201,desc:"lantai papan kayu A v3 (papan bergeser, serat, paku)"});
def("itile","floor_wood_b",16,16,(m,k,r)=>{const c=m.c,T=[PAL.k2,"#8f5f35","#7a4e2c"];rc(c,0,0,16,16,PAL.k1);
 for(let p=0;p<4;p++){const X=p*4,sy=(p*6+2)%16,tone=(p+((r()*2)|0))%3;
  for(let y=0;y<16;y++){wp(c,X,y,PAL.k3);wp(c,X+1,y,T[tone]);wp(c,X+2,y,tone===2?PAL.k1:T[tone]);wp(c,X+3,y,PAL.k0);if(r()<.1)wp(c,X+1+((r()*2)|0),y,PAL.k1)}
  wp(c,X+1,sy,PAL.k1);wp(c,X+2,sy,PAL.k1);wp(c,X,(sy+1)%16,PAL.k4)}},{seed:203,desc:"lantai papan kayu B v3 (vertikal, tone bervariasi, paku)"});
def("itile","floor_stone",16,16,(m,k,r)=>{const c=m.c,T=[PAL.s2,GRT.stoneM,"#868491"];rc(c,0,0,16,16,GRT.stoneD);
 const sl=[[0,0,8,8],[8,0,8,8],[0,8,8,8],[8,8,8,8]];
 for(const[x,y,w,h]of sl){const tone=(r()*3)|0;for(let dy=1;dy<h;dy++)for(let dx=1;dx<w;dx++){let col=T[tone];if(dy===1||dx===1)col=PAL.s3;if(dy===h-1||dx===w-1)col=PAL.s1;if(dy>1&&dx>1&&dy<h-1&&dx<w-1&&r()<.13)col=r()<.5?PAL.s3:PAL.s1;wp(c,x+dx,y+dy,col)}}
 wp(c,3,12,PAL.s1);wp(c,4,13,PAL.s1);wp(c,5,13,PAL.s1);wp(c,11,14,PAL.s3);wp(c,6,5,PAL.s1)},{seed:207,desc:"lantai batu v3 (lempeng bevel, tone bervariasi, retak, lumut)"});
def("itile","wall_int_plaster",16,16,(m,k,r)=>{const c=m.c;rc(c,0,0,16,16,PAL.m2);
 for(let i=0;i<6;i++)wp(c,(r()*16)|0,3+((r()*7)|0),PAL.m1);for(let i=0;i<3;i++)wp(c,(r()*16)|0,3+((r()*7)|0),PAL.m3);
 rc(c,0,0,16,1,PAL.k3);rc(c,0,1,16,1,PAL.k2);rc(c,0,2,16,1,PAL.k1);rc(c,0,3,16,1,"#bfae8e");                          /* cornice + bayangan di bawahnya */
 rc(c,0,10,16,1,PAL.k4);rc(c,0,11,16,1,PAL.k3);rc(c,0,12,16,3,PAL.k2);rc(c,0,15,16,1,PAL.k0);                       /* chair rail + panel */
 for(const x of[0,8]){rc(c,x,12,1,3,PAL.k1);rc(c,x+1,12,6,1,PAL.k3);rc(c,x+7,12,1,3,PAL.k3);rc(c,x+1,14,6,1,PAL.k1)}
 for(let i=0;i<3;i++)wp(c,(r()*16)|0,13,PAL.k3)},{desc:"dinding dalam plester v3 (cornice, rel kursi, panel kayu)"});
def("itile","wall_int_wood",16,16,(m,k,r)=>{const c=m.c;rc(c,0,0,16,16,PAL.k2);
 for(let p=0;p<4;p++){const X=p*4,tone=p%2?PAL.k3:"#945f33";for(let y=2;y<14;y++){wp(c,X,y,PAL.k4);wp(c,X+1,y,tone);wp(c,X+2,y,tone);wp(c,X+3,y,PAL.k1);if(r()<.2)wp(c,X+1+((r()*2)|0),y,PAL.k2)}wp(c,X+1,(p*5+4)%12+2,PAL.k1)}
 rc(c,0,0,16,1,PAL.k3);rc(c,0,1,16,1,PAL.k1);rc(c,0,2,16,1,PAL.k0);rc(c,0,14,16,1,PAL.k0);rc(c,0,15,16,1,PAL.k1);rc(c,0,13,16,1,PAL.k1)},{desc:"dinding dalam papan v3 (tone bervariasi, balok atas & plint)"});
def("itile","wall_int_beam",16,16,(m,k,r)=>{const c=m.c,T=[PAL.s1,"#7b7987",PAL.s2];rc(c,0,0,16,16,GRT.stoneD);
 const rows=[[8,8],[4,8,4],[8,8]];rows.forEach((row,j)=>{let x=0;const y=4+j*4;for(const w of row){const tone=(r()*3)|0;for(let dy=0;dy<3;dy++)for(let dx=0;dx<w-1;dx++){let col=T[tone];if(dy===0)col=PAL.s2;if(dy===2)col=GRT.stoneD;if(dy===1&&r()<.15)col=PAL.s3;wp(c,x+dx,y+dy,col)}x+=w}});
 rc(c,0,0,16,4,PAL.k1);rc(c,0,0,16,1,PAL.k3);rc(c,0,1,16,1,PAL.k2);rc(c,0,3,16,1,PAL.k0);for(const x of[3,12]){px(c,x,2,PAL.e3)}
 for(let x=0;x<16;x++)wp(c,x,4,"#3e3c47")},{desc:"tepi dinding / balok v3 (balok kayu di atas pasangan batu, bayangan)"});
/* ----- PERABOT ----- */
def("interior","rug_large",48,32,(m,k,r)=>{const c=m.c;rc(c,0,0,48,32,PAL.r1);rc(c,2,2,44,28,PAL.gold2);rc(c,3,3,42,26,PAL.r1);rc(c,5,5,38,22,PAL.red);rc(c,6,6,36,20,PAL.r2);
 for(let x=7;x<41;x+=4){px(c,x,6,PAL.r3);px(c,x+1,6,PAL.r3);px(c,x,25,PAL.r1);px(c,x+1,25,PAL.r1)}rc(c,6,6,1,20,PAL.r3);
 rc(c,9,9,30,14,PAL.r1);rc(c,10,10,28,12,"#7a2427");
 for(let x=14;x<=34;x+=10){const cx=x;el(c,cx,16,4.5,4.5,PAL.gold2);el(c,cx,16,3.5,3.5,PAL.gold);el(c,cx,16,2,2,PAL.r1);px(c,cx,16,PAL.gold);px(c,cx-1,15,GRT.gold3);
  for(const[dx,dy]of[[0,-6],[0,6]])px(c,cx+dx,16+dy,PAL.gold)}
 for(const[x,y]of[[12,12],[36,12],[12,20],[36,20],[24,12],[24,20]]){px(c,x,y,PAL.gold);px(c,x+1,y,PAL.gold2)}
 for(const[x,y]of[[4,4],[43,4],[4,27],[43,27]]){rc(c,x-1,y-1,3,3,PAL.gold);px(c,x,y,PAL.r1)}
 for(let x=0;x<48;x+=2){px(c,x,0,PAL.gold);px(c,x,31,PAL.gold2);if(x%4===0){px(c,x,1,PAL.gold2);px(c,x,30,PAL.gold)}}
 for(let y=0;y<32;y+=2){px(c,0,y,PAL.gold);px(c,47,y,PAL.gold2)}},{outline:false,anchor:"tl",desc:"karpet besar v3 (bingkai emas, medali, pola sudut, rumbai)"});
def("interior","rug_small",32,16,(m)=>{const c=m.c;rc(c,0,0,32,16,"#25314b");rc(c,1,1,30,14,PAL.b2);rc(c,2,2,28,12,PAL.b1);rc(c,3,3,26,10,"#3a5278");
 rc(c,1,1,30,1,PAL.b3);for(let x=6;x<27;x+=6){rc(c,x-2,8,5,1,PAL.m2);rc(c,x,6,1,5,PAL.m2);rc(c,x-1,7,3,3,PAL.m2);px(c,x,8,PAL.b2)}
 for(let x=4;x<29;x+=4){px(c,x,4,PAL.m1);px(c,x,12,PAL.m1)}
 for(let x=0;x<32;x+=2){px(c,x,0,PAL.m2);px(c,x,15,PAL.m1)}},{outline:false,anchor:"tl",desc:"karpet kecil v3 (bingkai bertingkat, motif belah ketupat, rumbai)"});
def("interior","table_int",32,16,(m)=>{const c=m.c;rc(c,2,3,28,8,PAL.k3);rc(c,2,3,28,2,PAL.k4);rc(c,3,5,26,1,"#b8844d");rc(c,2,10,28,2,PAL.k1);rc(c,2,10,28,1,PAL.k2);
 for(const x of[7,13,19,24])px(c,x,7,PAL.k2);rc(c,4,12,3,3,PAL.k1);rc(c,4,12,1,3,PAL.k2);rc(c,25,12,3,3,PAL.k1);rc(c,25,12,1,3,PAL.k2);rc(c,4,14,3,1,PAL.k0);rc(c,25,14,3,1,PAL.k0);
 rc(c,10,2,12,6,PAL.m2);rc(c,10,2,12,1,PAL.m3);rc(c,10,7,12,1,PAL.m1);for(let x=10;x<22;x+=2)px(c,x,8,PAL.red);
 el(c,14,4.5,2.4,1.2,PAL.m3);el(c,14,4.5,1.4,.7,PAL.m1);rc(c,18,2,2,3,PAL.e3);rc(c,18,2,2,1,PAL.m3);px(c,18,1,PAL.yel);px(c,18,0,PAL.or)},{desc:"meja dalam ruangan v3 (papan berserat, taplak berumbai, piring & lilin kecil)"});
def("interior","chair",16,16,(m)=>{const c=m.c;rc(c,4,1,8,8,PAL.k2);rc(c,4,1,8,1,PAL.k4);rc(c,4,1,1,8,PAL.k3);rc(c,11,1,1,8,PAL.k1);for(const x of[6,9])rc(c,x,2,1,5,PAL.k1);rc(c,5,2,6,1,PAL.k3);
 rc(c,3,9,10,4,PAL.k3);rc(c,3,9,10,1,PAL.k4);rc(c,3,12,10,1,PAL.k1);rc(c,4,10,8,2,"#b8523f");rc(c,4,10,8,1,PAL.r3);rc(c,4,11,8,1,PAL.r1);
 rc(c,4,13,2,2,PAL.k1);rc(c,10,13,2,2,PAL.k1);px(c,4,13,PAL.k2);px(c,10,13,PAL.k2);rc(c,4,15,2,1,PAL.k0);rc(c,10,15,2,1,PAL.k0)},{desc:"kursi v3 (sandaran berjeruji, bantalan merah, kaki)"});
def("interior","stool",16,16,(m)=>{const c=m.c;el(c,8,8,5,2.8,PAL.k3);el(c,8,7.5,4.4,2.2,PAL.k4);el(c,8,8,2,1,PAL.k3);rc(c,3,8,10,2,PAL.k2);rc(c,3,9,10,1,PAL.k1);
 rc(c,4,10,2,5,PAL.k1);rc(c,4,10,1,5,PAL.k2);rc(c,10,10,2,5,PAL.k1);rc(c,7,12,3,1,PAL.k2);rc(c,4,15,2,1,PAL.k0);rc(c,10,15,2,1,PAL.k0)},{desc:"bangku bulat v3 (dudukan bundar berserat, palang kaki)"});
def("interior","bed",16,32,(m)=>{const c=m.c;rc(c,1,1,14,30,PAL.k2);rc(c,1,1,14,4,PAL.k1);rc(c,1,1,14,1,PAL.k3);rc(c,2,2,12,1,PAL.k2);for(const x of[3,7,11])px(c,x,3,PAL.k0);
 rc(c,2,5,12,25,PAL.m2);rc(c,2,5,12,11,PAL.wht);el(c,8,10,5,3.4,PAL.m3);el(c,8,11,5,2.6,PAL.m1);el(c,8,10,4,2.4,PAL.wht);rc(c,5,9,3,1,PAL.m1);
 rc(c,2,16,12,14,PAL.blu);rc(c,2,16,12,3,PAL.b3);rc(c,2,19,12,1,PAL.blu);rc(c,2,24,12,1,PAL.b2);rc(c,2,27,12,3,PAL.b2);rc(c,2,29,12,1,PAL.b1);rc(c,13,17,1,12,PAL.b1);
 for(let x=3;x<13;x+=3)px(c,x,22,PAL.b3);rc(c,0,28,3,4,PAL.k1);rc(c,13,28,3,4,PAL.k1);px(c,1,28,PAL.k3);px(c,14,28,PAL.k2);rc(c,0,0,2,3,PAL.k1);rc(c,14,0,2,3,PAL.k1)},{desc:"tempat tidur v3 (bantal, selimut berlipat, papan kepala berukir)"});
const shelfV=(c,body)=>{rc(c,0,0,32,24,PAL.k1);rc(c,0,0,32,1,PAL.k3);rc(c,0,0,1,24,PAL.k2);rc(c,1,1,30,21,PAL.k0);rc(c,1,1,30,2,"#24130a");
 for(const y of[8,16]){rc(c,1,y,30,2,PAL.k3);rc(c,1,y,30,1,PAL.k4);rc(c,1,y+2,30,1,"#24130a")}rc(c,0,22,32,2,PAL.k2);rc(c,0,22,32,1,PAL.k3);rc(c,0,23,32,1,PAL.k0);body(c)};
def("interior","shelf_goods",32,24,(m)=>shelfV(m.c,c=>{const A=[PAL.red,PAL.yel,PAL.grn,PAL.blu,PAL.or,PAL.pk],B=[PAL.m2,PAL.t2,PAL.red,PAL.pur,PAL.grn,PAL.b3];
 for(let i=0;i<6;i++){const x=3+i*5-(i>2?1:0);rc(c,x,5,4,3,A[i]);rc(c,x,5,4,1,PAL.m3);rc(c,x+3,5,1,3,PAL.k1);rc(c,x,13,4,3,B[i]);rc(c,x,13,4,1,PAL.m3);rc(c,x+3,13,1,3,PAL.k1)}
 for(let i=0;i<4;i++){const x=5+i*7;el(c,x,20,2.8,2,PAL.m1);el(c,x-.4,19.6,2.2,1.5,PAL.m2);px(c,x-1,19,PAL.m3);rc(c,x-2,21,5,1,PAL.k2)}}),{desc:"rak barang v3 (kotak berpita, karung kecil, bayangan antar-rak)"});
def("interior","shelf_books",32,24,(m)=>shelfV(m.c,c=>{const C=[PAL.r2,PAL.b2,PAL.l2,PAL.t2,PAL.pur,PAL.k4],D=[PAL.r1,PAL.b1,PAL.l1,PAL.t1,"#5a3a90",PAL.k2];
 for(const y of[2,10,18]){let x=2;for(let i=0;i<8;i++){const w=2+(i%3),h=6-(i%2),yy=y+(i%2),ci=(i+y)%6;if(x+w>30)break;rc(c,x,yy,w,h,C[ci]);rc(c,x+w-1,yy,1,h,D[ci]);rc(c,x,yy,w,1,PAL.m3);px(c,x,yy+1,PAL.m3);rc(c,x,yy+2,w,1,D[ci]);px(c,x+((i%2)?0:1),yy+4,PAL.gold);x+=w+(i===4?3:0)+(x>13&&x<17?3:1)}}}),{desc:"rak buku v3 (punggung buku berpita emas, tinggi beragam)"});
def("interior","shelf_potions",32,24,(m)=>shelfV(m.c,c=>{const CL=[PAL.red,PAL.b3,PAL.grn,PAL.pur,PAL.yel,PAL.pk];
 for(const y of[3,11,19])for(let i=0;i<6;i++){const col=CL[(i+y)%6],x=3+i*5-(i>2?1:0);rc(c,x,y+2,3,3,col);px(c,x,y+2,PAL.m3);rc(c,x+2,y+3,1,2,PAL.dk2);rc(c,x+1,y+1,1,1,PAL.m1);px(c,x+1,y,PAL.k4);px(c,x,y+3,PAL.w3)}}),{desc:"rak ramuan v3 (botol bersumbat, kilau kaca)"});
def("interior","counter",32,16,(m)=>{const c=m.c;rc(c,0,2,32,5,PAL.m2);rc(c,0,2,32,1,PAL.m3);rc(c,0,6,32,1,PAL.m1);rc(c,0,7,32,8,PAL.k2);rc(c,0,7,32,1,PAL.k4);rc(c,0,14,32,1,PAL.k1);rc(c,0,15,32,1,PAL.k0);
 for(let x=2;x<30;x+=8){rc(c,x,9,6,5,PAL.k1);rc(c,x+1,10,4,3,PAL.k2);rc(c,x+1,10,4,1,PAL.k3);px(c,x+3,12,PAL.gold)}
 el(c,6,2.4,2.4,1.5,PAL.gold);el(c,10,2.6,1.8,1.1,PAL.gold2);px(c,5,2,GRT.gold3);rc(c,17,1,5,3,PAL.m1);rc(c,18,0,3,1,PAL.k2);rc(c,22,0,4,3,PAL.e1);rc(c,22,0,4,1,PAL.e3);rc(c,23,1,2,1,PAL.red);px(c,24,2,PAL.t3)},{desc:"meja kasir v3 (laci berpegangan, koin, timbangan, mesin hitung)"});
def("interior","bar_counter",48,16,(m)=>{const c=m.c;rc(c,0,2,48,5,PAL.k4);rc(c,0,2,48,1,PAL.t3);rc(c,0,6,48,1,PAL.k3);rc(c,0,7,48,8,PAL.k1);rc(c,0,7,48,1,PAL.k3);rc(c,0,14,48,1,PAL.k0);
 for(let x=2;x<46;x+=8){rc(c,x,9,6,5,PAL.k2);rc(c,x+1,10,4,3,PAL.k1);rc(c,x+1,10,4,1,PAL.k3)}for(let x=5;x<46;x+=8)px(c,x,13,PAL.e3);
 for(const x of[6,16,34]){rc(c,x,0,3,3,PAL.t3);rc(c,x,0,3,1,PAL.wht);rc(c,x+3,1,1,2,PAL.t1);px(c,x,2,PAL.t1)}
 rc(c,26,0,2,4,PAL.e2);rc(c,25,0,4,1,PAL.e3);rc(c,24,3,6,1,PAL.e1);rc(c,41,0,5,3,PAL.m1);rc(c,42,0,3,1,PAL.m3);px(c,43,1,PAL.red)},{desc:"meja bar v3 (mug berbusa, keran besi, panel berpaku)"});
def("interior","fireplace",32,32,(m,k,r)=>{const c=m.c;rc(c,0,6,32,26,PAL.s2);rc(c,0,6,32,3,PAL.s3);rc(c,0,6,32,1,PAL.c4);rc(c,2,0,28,7,PAL.s1);rc(c,2,0,28,1,PAL.s3);rc(c,2,5,28,2,PAL.s2);
 for(let y=10;y<32;y+=5){rc(c,0,y,32,1,PAL.s1);for(let x=(y/5%2)*4;x<32;x+=8)rc(c,x,y+1,1,4,PAL.s1)}
 for(let i=0;i<14;i++)px(c,1+((hv(i,5,9)*30)|0),10+((hv(i,6,9)*21)|0),i%2?PAL.s3:PAL.s1);
 rc(c,5,11,22,21,PAL.s1);rc(c,6,12,20,20,PAL.bk1);el(c,16,12.5,10,4.2,PAL.bk1);rc(c,6,12,20,3,PAL.bk2);rc(c,7,16,2,16,PAL.bk2);rc(c,23,16,2,16,PAL.bk2);
 rc(c,6,30,20,2,PAL.s3);rc(c,6,30,20,1,PAL.c4);
 el(c,16,29,8,2,PAL.r1);ln(c,8,30,24,27,PAL.k0);ln(c,8,29,24,26,PAL.k1);ln(c,24,30,8,27,PAL.k0);ln(c,24,29,8,26,PAL.k2);px(c,11,28,PAL.red);px(c,20,28,PAL.red);
 const fl=[[16,-k,4.2,PAL.r2],[16,-k,3.4,PAL.or],[16,-k+2,2.4,PAL.t2],[16,-k+4,1.4,PAL.t3]];
 tri(c,16,15-k,9,28,23,28,PAL.r2);tri(c,16,17-k,10,28,22,28,PAL.or);tri(c,16,20-k,12,28,20,28,PAL.t2);tri(c,16,23-k,14,28,18,28,PAL.t3);tri(c,16,26,15,28,17,28,PAL.m3);
 tri(c,10,22+k,8,28,13,28,PAL.or);tri(c,22,23-k,19,28,24,28,PAL.or);void fl;
 px(c,11,18+k,PAL.t3);px(c,21,17-k,PAL.or);px(c,14,13+k*2,PAL.t3);px(c,19,14,PAL.yel)},{frames:2,fps:4,desc:"perapian v3 (bata, lengkung berjelaga, kayu bakar, api 5 lapis; 2 frame)"});
def("interior","cauldron",16,16,(m,k)=>{const c=m.c;el(c,8,10,7,5,PAL.dk2);rc(c,2,6,12,6,PAL.dk2);el(c,8,10,6.4,4.4,PAL.dk);rc(c,2,6,12,5,PAL.dk2);rc(c,2,6,2,6,PAL.e1);rc(c,4,9,1,3,PAL.e1);
 rc(c,1,5,14,2,PAL.e1);rc(c,1,5,14,1,PAL.e2);el(c,8,6,6,2.4,"#1d6b34");el(c,8,6,5,1.9,PAL.grn);el(c,8,5.6,3.6,1.2,"#8ef09b");
 if(k){px(c,5,5,PAL.m3);px(c,9,6,PAL.l3);px(c,11,5,PAL.m3);px(c,7,4,PAL.l3);px(c,8,3,PAL.m1)}else{px(c,6,6,PAL.m3);px(c,10,5,PAL.l3);px(c,8,6,PAL.m3);px(c,10,3,PAL.l3);px(c,11,2,PAL.m1)}
 rc(c,2,13,3,2,PAL.dk);rc(c,11,13,3,2,PAL.dk);rc(c,6,14,4,1,PAL.r1);px(c,7,14,PAL.or);px(c,9,14,PAL.t2);px(c,4,9,PAL.e3)},{frames:2,fps:3,desc:"kuali ramuan v3 (besi bertepi, cairan berkilau, gelembung beranimasi, bara di bawah)"});
def("interior","weapon_rack",16,24,(m)=>{const c=m.c;rc(c,1,4,14,17,PAL.k1);rc(c,2,5,12,15,PAL.k0);rc(c,1,4,14,2,PAL.k3);rc(c,1,4,14,1,PAL.k4);rc(c,1,4,1,17,PAL.k2);
 rc(c,3,1,2,17,PAL.e3);rc(c,3,1,1,17,PAL.m3);rc(c,3,0,2,1,PAL.e2);rc(c,2,17,4,1,PAL.gold2);rc(c,3,18,2,2,PAL.k2);
 rc(c,7,5,2,13,PAL.k2);rc(c,7,5,1,13,PAL.k3);tri(c,5,5,11,5,8,0,PAL.e3);rc(c,6,6,5,4,PAL.e2);rc(c,6,6,5,1,PAL.e3);px(c,6,9,PAL.e1);
 rc(c,12,3,1,16,PAL.k3);tri(c,12,0,10,4,14,4,PAL.e3);px(c,12,1,PAL.m3);rc(c,11,18,3,1,PAL.red);rc(c,2,20,12,3,PAL.k1);rc(c,2,20,12,1,PAL.k3);rc(c,2,22,12,1,PAL.k0)},{desc:"rak senjata v3 (pedang, kapak, tombak, panel kayu bertepi)"});
def("interior","armor_stand",16,24,(m)=>{const c=m.c;rc(c,7,16,2,7,PAL.k1);rc(c,7,16,1,7,PAL.k2);rc(c,3,22,10,2,PAL.k1);rc(c,3,22,10,1,PAL.k3);
 rc(c,4,6,8,10,PAL.e2);rc(c,4,6,8,2,PAL.e3);rc(c,4,6,1,10,PAL.e3);rc(c,11,7,1,9,PAL.e1);rc(c,6,8,4,8,PAL.red);rc(c,6,8,1,8,PAL.r3);rc(c,9,9,1,7,PAL.r1);rc(c,7,12,2,1,PAL.gold);rc(c,4,14,8,1,PAL.e1);
 el(c,8,3.2,3.6,3.2,PAL.e3);rc(c,5,2,6,2,PAL.e2);rc(c,5,4,6,1,PAL.dk);rc(c,7,0,2,2,PAL.red);px(c,6,1,PAL.m3);rc(c,2,6,3,5,PAL.e1);rc(c,2,6,3,1,PAL.e3);rc(c,11,6,3,5,PAL.e1);rc(c,11,6,3,1,PAL.e3);px(c,3,7,PAL.m3)},{desc:"patung zirah v3 (helm berjambul, jubah merah, pauldron, penyangga)"});
def("interior","pet_basket",16,16,(m,k,r)=>{const c=m.c;el(c,8,11,7,4,PAL.t1);el(c,8,10.6,6.6,3.6,PAL.t2);el(c,8,9,6,3,PAL.k3);el(c,8,9,5.2,2.4,PAL.red);el(c,8,8.6,4,1.6,PAL.r3);
 rc(c,3,10,10,1,PAL.t3);rc(c,3,12,10,1,PAL.t1);for(let x=3;x<13;x+=2){px(c,x,11,PAL.t3);px(c,x+1,12,PAL.t2)}px(c,6,8,PAL.m3);px(c,10,9,PAL.m3);rc(c,5,8,2,1,PAL.m2);rc(c,9,13,3,1,PAL.k1);rc(c,11,6,3,2,PAL.m2);px(c,13,6,PAL.m1);px(c,11,7,PAL.m1)},{desc:"keranjang pet v3 (anyaman rotan, bantal, tulang mainan)"});
def("interior","pet_bowl",16,16,(m)=>{const c=m.c;rc(c,3,9,10,5,PAL.e2);rc(c,3,9,10,1,PAL.e3);rc(c,3,13,10,1,PAL.e1);rc(c,3,9,1,5,PAL.e3);rc(c,12,9,1,5,PAL.e1);rc(c,4,14,8,1,PAL.e1);
 el(c,8,9,5,1.8,PAL.d2);for(const[x,y]of[[5,8],[7,7],[9,8],[11,8],[8,9],[6,9]]){px(c,x,y,y===7?PAL.d3:PAL.d1)}rc(c,7,11,2,1,PAL.red);px(c,6,12,PAL.e3);px(c,9,12,PAL.e3);rc(c,6,12,1,1,PAL.red);px(c,9,12,PAL.red)},{desc:"mangkuk pet v3 (logam bertepi, makanan, aksen nama)"});
def("interior","map_table",32,16,(m)=>{const c=m.c;rc(c,2,3,28,9,PAL.k2);rc(c,2,3,28,1,PAL.k4);rc(c,2,11,28,2,PAL.k1);rc(c,2,3,1,9,PAL.k3);rc(c,4,12,3,3,PAL.k1);rc(c,25,12,3,3,PAL.k1);rc(c,4,14,3,1,PAL.k0);rc(c,25,14,3,1,PAL.k0);
 rc(c,5,4,22,6,PAL.m1);rc(c,5,4,22,1,PAL.m3);rc(c,5,9,22,1,"#b8a784");for(let x=6;x<26;x+=5)px(c,x,5,"#c9b88f");
 ln(c,8,8,14,6,PAL.l1);ln(c,14,6,20,8,PAL.w1);ln(c,9,8,15,6,PAL.l2);ln(c,20,8,24,6,PAL.w1);px(c,20,8,PAL.red);px(c,11,6,PAL.red);px(c,24,6,PAL.blu);px(c,16,5,PAL.red);
 el(c,24,7,1.6,1.6,PAL.gold);px(c,24,6,PAL.gold2);px(c,24,7,PAL.k0);rc(c,6,9,3,1,PAL.k1)},{desc:"meja peta v3 (peta berwarna, kompas emas, penanda)"});
def("interior","banner_wall",16,24,(m)=>{const c=m.c;rc(c,0,0,16,2,PAL.k1);rc(c,0,0,16,1,PAL.k3);px(c,0,1,PAL.gold);px(c,15,1,PAL.gold);rc(c,2,2,12,17,PAL.blu);tri(c,2,19,14,19,8,23,PAL.blu);rc(c,2,2,12,1,PAL.b3);rc(c,2,2,1,17,PAL.b3);rc(c,13,3,1,16,PAL.b1);tri(c,12,19,13,19,8,22,PAL.b1);
 rc(c,3,3,10,1,PAL.gold);rc(c,3,3,1,15,PAL.gold2);rc(c,12,3,1,15,PAL.gold2);tri(c,3,18,12,18,8,21,PAL.gold2);tri(c,4,18,11,18,8,20,PAL.blu);
 rc(c,7,5,2,10,PAL.gold);rc(c,4,8,8,2,PAL.gold);rc(c,7,5,1,10,GRT.gold3);rc(c,4,8,8,1,GRT.gold3);rc(c,7,14,2,1,PAL.gold2);for(let x=3;x<13;x+=2)px(c,x,22-Math.abs(8-x)/2|0,PAL.gold)},{desc:"spanduk dinding v3 (bingkai emas, salib bersinar, ujung runcing)"});
def("interior","pillar",16,32,(m)=>{const c=m.c;rc(c,3,0,10,4,PAL.s3);rc(c,3,0,10,1,PAL.c4);rc(c,4,4,8,2,PAL.s2);rc(c,3,3,10,1,PAL.s1);
 rc(c,5,6,6,21,PAL.s2);rc(c,5,6,2,21,PAL.s3);rc(c,6,6,1,21,PAL.c4);rc(c,9,6,2,21,PAL.s1);rc(c,10,6,1,21,GRT.stoneD);rc(c,8,6,1,21,"#7a7886");
 for(const y of[11,17,23]){rc(c,5,y,6,1,PAL.s1)}px(c,6,13,PAL.s1);px(c,9,20,PAL.s3);
 rc(c,4,26,8,2,PAL.s2);rc(c,4,26,8,1,PAL.s3);rc(c,3,28,10,4,PAL.s3);rc(c,3,28,10,1,PAL.c4);rc(c,3,31,10,1,PAL.s1);rc(c,11,28,2,4,PAL.s2)},{desc:"pilar batu v3 (kolom beralur, kapital & alas bertingkat, bayangan kanan)"});
def("interior","stairs",16,32,(m,k,r)=>{const c=m.c;rc(c,0,0,16,32,GRT.stoneD);
 for(let y=0;y<32;y+=6){rc(c,1,y,14,3,PAL.s3);rc(c,1,y,14,1,PAL.c4);rc(c,1,y+3,14,3,PAL.s1);rc(c,1,y+3,14,1,PAL.s2);rc(c,1,y+5,14,1,GRT.stoneD);px(c,3+((y*3)%9),y+1,PAL.s2);px(c,9+((y*5)%4),y+4,PAL.s2)}
 rc(c,0,0,2,32,PAL.s2);rc(c,0,0,1,32,PAL.s3);rc(c,14,0,2,32,PAL.s1);rc(c,15,0,1,32,GRT.stoneD)},{outline:true,desc:"tangga batu v3 (pijakan terang, tegakan gelap, dinding sisi)"});
def("interior","portal_dais",32,32,(m,k)=>{const c=m.c;el(c,16,23,15,8,GRT.stoneD);el(c,16,22,15,8,PAL.s1);el(c,16,20,15,8,PAL.s2);el(c,16,19.4,14,7.4,PAL.s3);el(c,16,20,12,6,PAL.s2);el(c,16,20,11,5.4,PAL.s1);
 for(let i=0;i<16;i++){const a=i*TAU/16;px(c,R(16+Math.cos(a)*10.6),R(20+Math.sin(a)*5.2),i%2?PAL.pur:"#c8a0ff")}
 el(c,16,20,9,4.4,"#2a1650");el(c,16,20,8,4,PAL.pur);el(c,16,20,6,3,"#6a3fb8");el(c,16,20,4.4,2.4,PAL.b2);el(c,16,20,2.6,1.5,PAL.b3);el(c,16,20,1.2,.8,PAL.w3);
 for(let i=0;i<10;i++){const a=i*TAU/10+k*.6;px(c,R(16+Math.cos(a)*7),R(20+Math.sin(a)*3.4),i%2?PAL.w3:PAL.pur)}
 for(const x of[3,28]){rc(c,x-1,10,3,10,PAL.s2);rc(c,x-1,10,1,10,PAL.s3);rc(c,x+1,10,1,10,PAL.s1);rc(c,x-2,8,5,2,PAL.s3);rc(c,x-1,19,3,2,PAL.s3);el(c,x,5,1.6,2.4,PAL.pur);px(c,x,4+k,PAL.w3);px(c,x,6,"#c8a0ff")}},{frames:2,fps:3,desc:"altar portal v3 (cincin rune, pusaran berlapis, kristal di pilar; 2 frame)"});
def("interior","door_int",16,24,(m)=>{const c=m.c;rc(c,1,2,14,22,PAL.k1);rc(c,1,2,14,1,PAL.k3);rc(c,1,2,1,22,PAL.k2);rc(c,2,3,12,21,PAL.k0);rc(c,3,4,10,20,PAL.k2);rc(c,3,4,10,1,PAL.k4);rc(c,3,4,1,20,PAL.k3);rc(c,12,4,1,20,PAL.k1);
 for(const[x,y,w,h]of[[5,6,6,5],[5,13,6,9]]){rc(c,x,y,w,h,PAL.k1);rc(c,x+1,y+1,w-2,h-2,PAL.k3);rc(c,x,y,w,1,PAL.k0);rc(c,x,y,1,h,PAL.k0);rc(c,x+1,y+h-1,w-1,1,PAL.k4);rc(c,x+w-1,y+1,1,h-1,PAL.k4)}
 ring(c,10,15);rc(c,1,23,14,1,PAL.s2)},{desc:"pintu dalam v3 (kusen, panel timbul, cincin emas)"});
def("interior","exit_mat",16,8,(m)=>{const c=m.c;rc(c,0,1,16,6,PAL.d0);rc(c,1,2,14,4,PAL.d2);rc(c,1,2,14,1,PAL.d3);rc(c,1,5,14,1,PAL.d1);for(let x=2;x<14;x+=3){px(c,x,3,PAL.d0);px(c,x+1,4,PAL.d0)}for(let x=0;x<16;x+=2){px(c,x,0,PAL.d1);px(c,x+1,7,PAL.d1)}},{outline:false,anchor:"tl",desc:"keset pintu v3 (anyaman sabut, rumbai)"});
def("interior","light_shaft",16,32,(m)=>{const c=m.c;
 for(let y=0;y<32;y++){const x0=Math.floor(y/6),w=14-Math.floor(y/6),fade=.2-y*.0035;
  for(let x=0;x<w;x++){const e=Math.min(x,w-1-x),soft=e===0?.35:e===1?.7:1;let a=fade*soft;
   if(y<7&&(x===Math.floor(w/2)||x===Math.floor(w/2)-1))a*=.6;if(y>=4&&y<6)a*=.8;if(y>=10&&y<12&&x%2)a*=1.2;
   m.c.fillStyle="rgba(255,240,180,"+Math.max(a,0).toFixed(3)+")";m.c.fillRect(x0+x,y,1,1)}}
 for(const[x,y,a]of[[4,9,.5],[8,14,.45],[6,19,.4],[10,12,.35],[5,25,.3]]){m.c.fillStyle="rgba(255,252,220,"+a+")";m.c.fillRect(x,y,1,1)}},{fx:true,outline:false,anchor:"tl",desc:"berkas cahaya v3 (tepi lembut, bayangan kusen jendela, debu bercahaya)"});


/* ================= ASET LAMA YANG DIPAKAI ULANG (dari game.assets, tidak diubah) ================= */
const REUSE={
 chest:{keys:["chest_closed"],desc:"peti (toko / interior)"},
 chest_open:{keys:["chest_open_1","chest_open_2","chest_open_3","chest_open_4"],fps:6,desc:"peti terbuka (animasi)"},
 potion_hp:{keys:["potion_hp_1","potion_hp_2","potion_hp_3","potion_hp_4"],fps:4,desc:"ramuan HP (dagangan)"},
 potion_en:{keys:["potion_en_1","potion_en_2","potion_en_3","potion_en_4"],fps:4,desc:"ramuan energi (dagangan)"},
 coin:{keys:["coin_1","coin_2","coin_3","coin_4"],fps:6,desc:"koin (UI toko / hadiah)"},
 flasks_a:{keys:["flasks_1_1","flasks_1_2","flasks_1_3","flasks_1_4"],fps:3,desc:"labu ramuan (dekor)"},
 flasks_b:{keys:["flasks_2_1","flasks_2_2","flasks_2_3","flasks_2_4"],fps:3,desc:"labu ramuan B"},
 keys:{keys:["keys_1_1","keys_1_2","keys_1_3","keys_1_4"],fps:4,desc:"kunci (dekor Town Hall)"},
 candle_a:{keys:["candlestick_1_1","candlestick_1_2","candlestick_1_3","candlestick_1_4"],fps:5,desc:"kandelar (interior tavern)"},
 candle_b:{keys:["candlestick_2_1","candlestick_2_2","candlestick_2_3","candlestick_2_4"],fps:5,desc:"kandelar B"},
 flag:{keys:["flag_1","flag_2","flag_3","flag_4"],fps:5,desc:"bendera (Town Hall / dekor)"},
 side_torch:{keys:["side_torch_1","side_torch_2","side_torch_3","side_torch_4"],fps:6,desc:"obor dinding (interior)"},
 torch:{keys:["torch_1","torch_2","torch_3","torch_4"],fps:6,desc:"obor api (gerbang portal)"}};
const gameAssets=()=>{const g=window.__hcGame||window.__game;return g&&g.assets};
function reuseImg(name,t){const r=REUSE[name],a=gameAssets();if(!r||!a)return null;return a.get(r.keys[Math.floor((t||0)*(r.fps||1))%r.keys.length])}

/* ================= API ================= */
function get(name,t){const b=build(name);if(!b)return null;const n=b.frames.length;return n===1?b.frames[0]:b.frames[Math.floor((t||0)*b.def.fps)%n]}
function draw(c,name,x,y,o){o=o||{};const b=build(name);if(!b)return false;const d=b.def,f=o.frame!==undefined?b.frames[o.frame%b.frames.length]:get(name,o.t),s=o.scale||1,w=d.w*s,h=d.h*s;
 const ax=d.anchor==="tl"?0:w/2,ay=d.anchor==="tl"?0:(d.anchor==="c"?h/2:h);
 c.save();if(o.alpha!==undefined)c.globalAlpha=o.alpha;c.imageSmoothingEnabled=false;
 if(o.flip){c.translate(R(x),R(y-ay));c.scale(-1,1);c.drawImage(f,-w+ax,0,w,h)}else c.drawImage(f,R(x-ax),R(y-ay),w,h);c.restore();return true}
const CATS=[["tile","Terrain tile (16×16, tanpa outline)"],["prop","Properti luar ruangan (anchor tengah-bawah)"],["kit","Building kit: tekstur, pintu, jendela, papan nama, kanopi"],["sample","Contoh rakitan kit (validasi kit; desain final = Phase 3)"],["npc","NPC: penduduk, tetua, penjaga, pedagang, bandit"],["portrait","Potret dialog NPC (32×32)"],["itile","Interior: tile lantai & dinding"],["interior","Interior: furnitur & dekor"]];
const list=(cat)=>Object.values(REG).filter(d=>!cat||d.cat===cat).map(d=>d.name);
const SPEC={tileSize:16,outline:OUT,style:"pixel art, outline #25131a, tanpa anti-alias, palet terbatas",anchors:{tile:"top-left",prop:"bottom-center",lamp_glow:"center"},cats:CATS.map(x=>x[0]),
 npcRoles:Object.fromEntries(Object.entries(NPCS).map(([k,v])=>[k,v.role])),reuse:Object.keys(REUSE),
 note:"Phase 1 = hanya aset. Tidak ada hook ke game, tidak ada key localStorage baru."};
function validate(){
 const issues=[],used=new Set(),by={},allowed=new Set(Object.values(PAL).map(s=>s.toLowerCase()));let total=0,frames=0;
 for(const n of Object.keys(REG)){const b=build(n),d=b.def;total++;frames+=b.frames.length;by[d.cat]=(by[d.cat]||0)+1;
  if((d.cat==="tile"||d.cat==="itile"||d.cat==="npc")&&(d.w!==16||d.h!==16))issues.push(n+": ukuran harus 16×16");
  if(d.w%8||d.h%8)issues.push(n+": ukuran bukan kelipatan 8 ("+d.w+"×"+d.h+")");
  if(d.fx)continue;
  for(const f of b.frames){const dt=f.getContext("2d").getImageData(0,0,f.width,f.height).data;let op=0,ol=0;
   for(let i=0;i<dt.length;i+=4){if(dt[i+3]===0)continue;op++;const h="#"+[dt[i],dt[i+1],dt[i+2]].map(v=>v.toString(16).padStart(2,"0")).join("");used.add(h);if(h===OUT)ol++;if(dt[i+3]!==255&&dt[i+3]>0){issues.push(n+": piksel semi-transparan (anti-alias)");break}}
   if(!op)issues.push(n+": kosong");
   if(d.outline&&!ol)issues.push(n+": outline tidak ada")}}
 const unk=[...used].filter(h=>!allowed.has(h));
 if(unk.length)issues.push("warna di luar palet: "+unk.slice(0,6).join(", ")+(unk.length>6?"…":""));
 return{ok:!issues.length,total,frames,byCat:by,colorsUsed:used.size,paletteSize:allowed.size,unknownColors:unk,issues:[...new Set(issues)]}}
/* atlas satu gambar (semua frame) + peta koordinat */
function atlas(){
 const W=640,items=[];for(const[cat]of CATS)for(const n of list(cat)){const b=build(n);b.frames.forEach((f,i)=>items.push({name:b.frames.length>1?n+"#"+i:n,f,w:f.width,h:f.height}))}
 let x=0,y=0,rowH=0;const rects={};for(const it of items){if(x+it.w>W){x=0;y+=rowH+1;rowH=0}it.x=x;it.y=y;x+=it.w+1;rowH=Math.max(rowH,it.h)}
 const cv=document.createElement("canvas");cv.width=W;cv.height=y+rowH;const c=cv.getContext("2d");c.imageSmoothingEnabled=false;
 for(const it of items){c.drawImage(it.f,it.x,it.y);rects[it.name]={x:it.x,y:it.y,w:it.w,h:it.h}}
 return{canvas:cv,rects}}
/* ---------- pratinjau (hanya muncul dengan #town-assets) ---------- */
function sheet(root){
 root.innerHTML="";const anim=[];
 const sec=(t,sub)=>{const s=document.createElement("section");s.innerHTML="<h2>"+t+"</h2>"+(sub?"<p>"+sub+"</p>":"");const g=document.createElement("div");g.className="ta-grid";s.appendChild(g);root.appendChild(s);return g};
 const cell=(g,label,w,h,sc,src,desc,frames,fps)=>{const d=document.createElement("figure");d.title=desc||"";const cv=document.createElement("canvas");cv.width=w;cv.height=h;cv.style.width=w*sc+"px";cv.style.height=h*sc+"px";const c=cv.getContext("2d");c.imageSmoothingEnabled=false;
  const paint=t=>{c.clearRect(0,0,w,h);const f=src(t);if(f)c.drawImage(f,0,0)};paint(0);if(frames>1)anim.push({paint,fps});
  const cap=document.createElement("figcaption");cap.textContent=label+" · "+w+"×"+h;d.appendChild(cv);d.appendChild(cap);g.appendChild(d)};
 for(const[cat,title]of CATS){const g=sec(title);for(const n of list(cat)){const b=build(n),d=b.def,sc=d.w>=64?2:(d.w>=32?3:4);cell(g,n,d.w,d.h,d.cat==="sample"?2:sc,t=>get(n,t),d.desc,b.frames.length,d.fps)}}
 const g=sec("Aset lama yang dipakai ulang (dari game.assets)","Ditampilkan dari gambar game yang sudah ada; tidak ada file baru untuk item ini.");
 for(const n of Object.keys(REUSE)){const r=REUSE[n];cell(g,n,16,16,4,t=>reuseImg(n,t),r.desc,r.keys.length,r.fps||1)}
 let t0=performance.now();const tick=()=>{if(!root.isConnected)return;const t=(performance.now()-t0)/1000;for(const a of anim)a.paint(t);requestAnimationFrame(tick)};requestAnimationFrame(tick)}
let ov=null;
function openPreview(){
 if(ov)return;ov=document.createElement("div");ov.id="town-assets";
 const st=document.createElement("style");st.textContent="#town-assets{position:fixed;inset:0;z-index:99999;background:#1a0f22;color:#efe8fa;overflow:auto;font:13px/1.4 ui-monospace,Menlo,Consolas,monospace;padding:14px}#town-assets h1{font-size:20px;color:#f2c14e;margin:0 0 4px}#town-assets h2{font-size:15px;color:#f2c14e;margin:22px 0 6px;border-bottom:1px solid #4c2f49;padding-bottom:4px}#town-assets p{margin:2px 0 8px;color:#b9a9d0}.ta-grid{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}#town-assets figure{margin:0;background:#2a1a3a;border:1px solid #4c2f49;padding:6px;text-align:center}#town-assets figure canvas{image-rendering:pixelated;display:block;margin:0 auto;background:linear-gradient(45deg,#3d6b34 25%,#477a3c 25% 50%,#3d6b34 50% 75%,#477a3c 75%);background-size:16px 16px}#town-assets figcaption{font-size:10px;color:#b9a9d0;margin-top:4px;max-width:150px;word-break:break-all}#town-assets button{background:#f2c14e;color:#25131a;border:0;padding:6px 10px;margin-right:6px;font:inherit;cursor:pointer}";
 ov.appendChild(st);
 const head=document.createElement("div");const v=validate();
 head.innerHTML="<h1>Town Hub 1.2 — Phase 1: Resources &amp; Assets</h1><p>"+v.total+" aset ("+v.frames+" frame) · palet "+v.colorsUsed+"/"+v.paletteSize+" warna · konsistensi: <b style='color:"+(v.ok?"#7dffa8":"#ff8a7a")+"'>"+(v.ok?"OK":"ADA MASALAH")+"</b>"+(v.ok?"":" — "+v.issues.join("; "))+"</p><p>Belum terhubung ke game. Tutup pratinjau untuk kembali bermain.</p>";
 const b1=document.createElement("button");b1.textContent="Unduh atlas PNG";b1.onclick=()=>{const a=atlas().canvas.toDataURL("image/png"),l=document.createElement("a");l.href=a;l.download="town_atlas.png";l.click()};
 const b2=document.createElement("button");b2.textContent="Tutup";b2.onclick=closePreview;head.appendChild(b1);head.appendChild(b2);ov.appendChild(head);
 const root=document.createElement("div");ov.appendChild(root);document.body.appendChild(ov);sheet(root)}
function closePreview(){if(ov){ov.remove();ov=null}if(location.hash==="#town-assets")history.replaceState(null,"",location.pathname+location.search)}
const check=()=>{if(location.hash==="#town-assets")openPreview()};
window.addEventListener("hashchange",check);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(check,400));else setTimeout(check,400);

window.__townAssets={SPEC,PAL,NPCS:Object.fromEntries(Object.entries(NPCS).map(([k,v])=>[k,{label:v.label,role:v.role}])),REUSE,list,get,draw,building:composeBuilding,validate,atlas,sheet,openPreview,closePreview,reuse:reuseImg,has:n=>!!REG[n],info:n=>REG[n]&&{cat:REG[n].cat,w:REG[n].w,h:REG[n].h,frames:REG[n].frames,anchor:REG[n].anchor,desc:REG[n].desc}};
})();
});

/* >>> blok #40 [town-terrain-module] */
HC.add(40,"town-terrain-module",function(){
/* ===== TOWN HUB UPDATE 1.2 — PHASE 2: TERRAIN & TILESET =====
   Modul mandiri (BELUM terhubung ke game; map kota = fase berikutnya). Tidak ada hook ke combat/kartu/pet/senjata/save, tidak menambah key localStorage.
   Memakai Phase 1 (window.__townAssets) TANPA men-generate ulang: tile `dirt` dipakai apa adanya (+ varian flip), `grass_tuft` ditempel sebagai dekor rumput,
   palet PAL + SPEC.tileSize (16) dibaca langsung. Yang baru hanya tile dasar rumput/pasir/batu/jalan, 4 warna pasir (TP), dan set tepi transisi.
   TERRAIN: 0 dirt(tanah) · 1 sand(pasir) · 2 stone(batu) · 3 grass(rumput) · 4 road(jalan).  Urutan prioritas (bawah→atas) = ORDER.
   TRANSISI (dual-grid): tile transisi digambar di TITIK SUDUT antar 4 sel (offset -8,-8). Bentuk tepi ditentukan 4 sudut (mask TL=1,TR=2,BL=4,BR=8; 1..14 = tepi, 15 = penuh)
   dan lapisan digambar kumulatif per prioritas → setiap piksel selalu tertutup (tanpa celah), tepi antar-tile identik di batas 16px (tanpa jahitan), dan 3+ terrain bertemu tetap rapi.
   4 variasi tepi per bentuk + 4 variasi tile dasar (berbobot) memecah pola berulang.
   PERFORMA: semua gambar dibuat sekali (lazy) ke 1 atlas 256×320; map dirender per CHUNK 16×16 sel ke canvas cache, jadi per frame hanya beberapa drawImage (tanpa loop tile).
   API: window.__townTerrain = { TS, TERRAIN, NAMES, ORDER, atlas(), createMap(w,h,fill,seed), testPatch(w,h,seed), validate(), bench(), exportJSON(), openPreview(), closePreview() }
   Pratinjau: buka game dengan  #town-terrain  di URL. Tanpa itu, tidak ada yang berubah di game. */
(()=>{
"use strict";
const A=window.__townAssets;
if(!A){console.warn("[TownTerrain] Phase 1 (__townAssets) tidak ditemukan; modul dilewati");return}
const TS=A.SPEC.tileSize;                                   /* 16: sama dengan TS game */
const TP={sa0:"#cfae6e",sa1:"#e2c68a",sa2:"#efd9a3",sa3:"#f8e9c0"};   /* tambahan palet: ramp pasir */
const C=Object.assign({},A.PAL,TP);
const TERRAIN={dirt:0,sand:1,stone:2,grass:3,road:4},NAMES=["Tanah (dirt)","Pasir (sand)","Batu (stone)","Rumput (grass)","Jalan (road)"],KEYS=["dirt","sand","stone","grass","road"];
const ORDER=[0,1,2,3,4],PRIO=[];ORDER.forEach((t,i)=>PRIO[t]=i);
const RIM=[C.d1,C.sa0,C.c0,C.g1,C.s1];                      /* warna garis tepi tiap terrain */
const NV=4,NB=4;                                            /* variasi tepi / tile dasar */
const mk=(w,h)=>{const cv=document.createElement("canvas");cv.width=w;cv.height=h;const c=cv.getContext("2d",{willReadFrequently:true});c.imageSmoothingEnabled=false;return{cv,c}};
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=(t+Math.imul(t^t>>>7,61|t))^t;return((t^t>>>14)>>>0)/4294967296}}
const hash=(x,y,s)=>{let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,2246822519))>>>0;h=Math.imul(h^h>>>13,1274126177)>>>0;return(h^h>>>16)>>>0};
const W=n=>((n%TS)+TS)%TS;
const put=(c,x,y,col)=>{c.fillStyle=col;c.fillRect(W(x),W(y),1,1)};         /* wrap: tile dasar selalu tileable */
const fill=(c,col)=>{c.fillStyle=col;c.fillRect(0,0,TS,TS)};
const speck=(c,r,n,cols)=>{for(let i=0;i<n;i++)put(c,r()*TS|0,r()*TS|0,cols[r()*cols.length|0])};

/* ---------- Voronoi pada torus (untuk batu & cobble; wrap = mulus antar tile) ---------- */
function vor(seeds,ax){const id=new Int8Array(TS*TS);for(let y=0;y<TS;y++)for(let x=0;x<TS;x++){let b=0,bd=1e9;for(let i=0;i<seeds.length;i++){let dx=Math.abs(x+.5-seeds[i][0]);dx=Math.min(dx,TS-dx)*ax;let dy=Math.abs(y+.5-seeds[i][1]);dy=Math.min(dy,TS-dy);const d=dx*dx+dy*dy;if(d<bd){bd=d;b=i}}id[y*TS+x]=b}return id}
function stones(c,id,n,cols,joint,hi,lo,seed){
 const col=[];const r=rng(seed);for(let i=0;i<n;i++)col.push(r()*cols.length|0);
 const at=(x,y)=>id[W(y)*TS+W(x)];
 for(let y=0;y<TS;y++)for(let x=0;x<TS;x++){const me=at(x,y);let k;
  if(at(x+1,y)!==me||at(x,y+1)!==me)k=joint;
  else{const ci=col[me];k=cols[ci];if(at(x,y-1)!==me||at(x-1,y)!==me)k=hi[ci];else if(at(x,y+2)!==me&&at(x+2,y)!==me)k=lo[ci]}
  put(c,x,y,k)}}

/* ---------- tile dasar (4 variasi per terrain; semua tileable) ---------- */
function baseTile(t,v){
 const m=mk(TS,TS),c=m.c,r=rng(0x5eed+t*7919+v*131);
 if(t===0){                                                   /* TANAH: pakai tile Phase 1 `dirt` apa adanya + flip (tidak di-generate ulang) */
  const d=A.get("dirt",0);c.save();c.translate(v&1?TS:0,v&2?TS:0);c.scale(v&1?-1:1,v&2?-1:1);c.drawImage(d,0,0);c.restore()}
 else if(t===1){                                              /* PASIR */
  fill(c,C.sa1);speck(c,r,18+v*3,[C.sa0,C.sa2,C.sa2,C.sa0]);
  if(v===1||v===2)for(let k=0;k<2+(v===2);k++){const y=r()*TS|0,x0=r()*TS|0,len=4+(r()*3|0);for(let i=0;i<len;i++){put(c,x0+i,y,C.sa2);put(c,x0+i+1,y+1,C.sa0)}}
  if(v===3){const x=2+(r()*10|0),y=2+(r()*10|0);put(c,x,y,C.p2);put(c,x+1,y,C.p3);put(c,x,y+1,C.p1);put(c,x+1,y+1,C.p1);put(c,x+2,y+1,C.sa0);put(c,x+1,y+2,C.sa0)}}
 else if(t===2){                                              /* BATU: lempeng alami kelabu */
  const seeds=[];for(let j=0;j<2;j++)for(let i=0;i<3;i++)seeds.push([(i+.5)*TS/3+(r()-.5)*5,(j+.5)*TS/2+(r()-.5)*4+(i%2)*1.5]);
  const id=vor(seeds,1);stones(c,id,seeds.length,[C.c1,C.c2,C.c1,C.c2],C.c0,[C.c2,C.c3,C.c2,C.c3],[C.c0,C.c1,C.c0,C.c1],0x57+v*31);
  if(v===3)for(let i=0;i<5;i++)put(c,r()*TS|0,r()*TS|0,C.l2);
  if(v===2)for(let i=0;i<10;i++)put(c,r()*TS|0,r()*TS|0,r()<.5?C.c3:C.c0)}
 else if(t===3){                                              /* RUMPUT */
  fill(c,C.g2);speck(c,r,v===1?30:16,[C.g1,C.g1,C.g3,C.g3,C.g3,C.g4]);
  if(v===1)for(let i=0;i<4;i++){const x=r()*TS|0,y=r()*TS|0;put(c,x,y-1,C.g3);put(c,x,y,C.g3);put(c,x,y+1,C.g1)}
  if(v===2)c.drawImage(A.get("grass_tuft",0),0,0);              /* dekor: aset Phase 1 dipakai ulang */
  if(v===3)for(let i=0;i<3;i++){const x=2+(r()*11|0),y=2+(r()*11|0);put(c,x,y,[C.wht,C.yel,C.pk][i]);put(c,x,y+1,C.g1)}}
 else{                                                        /* JALAN: cobble berselang-seling */
  const seeds=[];for(let j=0;j<4;j++)for(let i=0;i<2;i++)seeds.push([2+8*i+(j%2)*4+(r()-.5)*2,2+4*j+(r()-.5)*1.4]);
  const id=vor(seeds,.72);stones(c,id,seeds.length,[C.p2,C.p2,C.m1,C.p3],C.s1,[C.m2,C.m2,C.m3,C.m3],[C.p1,C.p1,C.m1,C.p2],0x60+v*37)}
 return m.cv}

/* ---------- bentuk tepi: 4 sudut -> medan bilinear + gelombang (nol di batas tile) ---------- */
const LAT=[];for(let v=0;v<NV;v++){const r=rng(0xA11+v*977),a=[];for(let i=0;i<36;i++)a.push(r()*2-1);LAT.push(a)}
function nz(v,u,w){const L=LAT[v],x=u*5,y=w*5,xi=Math.min(4,x|0),yi=Math.min(4,y|0),fx=x-xi,fy=y-yi,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy);
 const g=(i,j)=>L[j*6+i];return(g(xi,yi)*(1-sx)+g(xi+1,yi)*sx)*(1-sy)+(g(xi,yi+1)*(1-sx)+g(xi+1,yi+1)*sx)*sy}
const SHAPE={};
function shape(mask,v){
 const k=mask*8+v;if(SHAPE[k])return SHAPE[k];
 const c=[mask&1,(mask>>1)&1,(mask>>2)&1,(mask>>3)&1],s=new Uint8Array(TS*TS),T1=TS-1;
 for(let y=0;y<TS;y++)for(let x=0;x<TS;x++){const u=x/T1,w=y/T1;
  const F=c[0]*(1-u)*(1-w)+c[1]*u*(1-w)+c[2]*(1-u)*w+c[3]*u*w,sw=Math.sin(Math.PI*u)*Math.sin(Math.PI*w);
  s[y*TS+x]=F+.2*nz(v,u,w)*sw>.5?1:0}
 return SHAPE[k]=s}
function edgeTile(t,mask,v,base){
 const s=shape(mask,v),m=mk(TS,TS),c=m.c,src=base.getContext("2d").getImageData(0,0,TS,TS).data,img=c.createImageData(TS,TS),d=img.data,rim=C_hex(RIM[t]);
 const on=(x,y)=>x<0||y<0||x>=TS||y>=TS?1:s[y*TS+x];
 for(let y=0;y<TS;y++)for(let x=0;x<TS;x++){if(!s[y*TS+x])continue;const i=(y*TS+x)*4,isRim=!on(x-1,y)||!on(x+1,y)||!on(x,y-1)||!on(x,y+1);
  if(isRim){d[i]=rim[0];d[i+1]=rim[1];d[i+2]=rim[2]}else{d[i]=src[i];d[i+1]=src[i+1];d[i+2]=src[i+2]}d[i+3]=255}
 c.putImageData(img,0,0);return m.cv}
function C_hex(h){return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}

/* ---------- atlas tunggal: tiap terrain 4 baris × 16 kolom (idx 0-3 dasar; 4+(mask-1)*4+varian tepi) ---------- */
const COLS=16,ROWS=5*4;let AT=null;
const tileXY=(t,n)=>({x:(n%COLS)*TS,y:(t*4+(n/COLS|0))*TS});
function atlas(){
 if(AT)return AT;
 const m=mk(COLS*TS,ROWS*TS),bases=[];
 for(let t=0;t<5;t++){bases[t]=[];for(let v=0;v<NB;v++){const b=baseTile(t,v);bases[t].push(b);const p=tileXY(t,v);m.c.drawImage(b,p.x,p.y)}
  for(let mask=1;mask<=14;mask++)for(let v=0;v<NV;v++){const p=tileXY(t,4+(mask-1)*4+v);m.c.drawImage(edgeTile(t,mask,v,bases[t][v%NB]),p.x,p.y)}}
 return AT={canvas:m.cv,bases,tileXY}}
const W_BASE=[.62,.82,.94,1];
const pickBase=h=>{const f=(h&1023)/1024;return f<W_BASE[0]?0:f<W_BASE[1]?1:f<W_BASE[2]?2:3};

/* ---------- gambar satu tile sudut: lapisan kumulatif berdasarkan prioritas ---------- */
function drawVertex(ctx,at,dx,dy,tl,tr,bl,br,h){
 const p0=PRIO[tl],p1=PRIO[tr],p2=PRIO[bl],p3=PRIO[br];let lo=p0,hi=p0;
 if(p1<lo)lo=p1;if(p2<lo)lo=p2;if(p3<lo)lo=p3;if(p1>hi)hi=p1;if(p2>hi)hi=p2;if(p3>hi)hi=p3;
 const cv=at.canvas;let q=tileXY(ORDER[lo],pickBase(h));ctx.drawImage(cv,q.x,q.y,TS,TS,dx,dy,TS,TS);
 const ev=(h>>>10)&3;
 for(let k=lo+1;k<=hi;k++){const mask=(p0>=k?1:0)|(p1>=k?2:0)|(p2>=k?4:0)|(p3>=k?8:0);
  q=mask===15?tileXY(ORDER[k],pickBase(h>>>4)):tileXY(ORDER[k],4+(mask-1)*4+ev);ctx.drawImage(cv,q.x,q.y,TS,TS,dx,dy,TS,TS)}}

/* ---------- map terrain + render per chunk ---------- */
const CH=16,CPX=CH*TS;
class TerrainMap{
 constructor(w,h,fillId,seed){this.w=w;this.h=h;this.seed=seed|0;this.data=new Uint8Array(w*h).fill(fillId===undefined?3:fillId);this.chunks=new Map();this.frame=0}
 get(x,y){x=x<0?0:x>=this.w?this.w-1:x;y=y<0?0:y>=this.h?this.h-1:y;return this.data[y*this.w+x]}
 set(x,y,t){if(x<0||y<0||x>=this.w||y>=this.h||this.data[y*this.w+x]===t)return;this.data[y*this.w+x]=t;this._dirty(x,y)}
 _dirty(x,y){for(let j=y-1;j<=y+1;j++)for(let i=x-1;i<=x+1;i++){const k=Math.floor(i/CH)+","+Math.floor(j/CH),c=this.chunks.get(k);if(c)c.dirty=true}}
 fillRect(x,y,w,h,t){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)this.set(i,j,t)}
 fillCircle(cx,cy,r,t){for(let j=Math.floor(cy-r);j<=cy+r;j++)for(let i=Math.floor(cx-r);i<=cx+r;i++)if((i+.5-cx)**2+(j+.5-cy)**2<=r*r)this.set(i,j,t)}
 _vertex(ctx,i,j,ox,oy,at){this.draw1(ctx,i,j,i*TS-8-ox,j*TS-8-oy,at)}
 draw1(ctx,i,j,dx,dy,at){drawVertex(ctx,at,dx,dy,this.get(i-1,j-1),this.get(i,j-1),this.get(i-1,j),this.get(i,j),hash(i,j,this.seed))}
 _chunk(cx,cy){const k=cx+","+cy;let c=this.chunks.get(k);
  if(!c){const m=mk(CPX,CPX);c={cv:m.cv,ctx:m.c,dirty:true,used:0};this.chunks.set(k,c);
   if(this.chunks.size>128){let old=null;for(const[kk,v]of this.chunks)if(!old||v.used<old[1].used)old=[kk,v];if(old&&old[0]!==k)this.chunks.delete(old[0])}}
  if(c.dirty){const at=atlas(),ctx=c.ctx;ctx.clearRect(0,0,CPX,CPX);
   for(let j=cy*CH;j<=cy*CH+CH;j++)for(let i=cx*CH;i<=cx*CH+CH;i++){if(i<0||j<0||i>this.w||j>this.h)continue;this._vertex(ctx,i,j,cx*CPX,cy*CPX,at)}
   c.dirty=false}
  c.used=++this.frame;return c.cv}
 /* gambar bagian yang terlihat: (camX,camY) = pojok kiri-atas viewport dalam piksel dunia */
 render(ctx,camX,camY,vw,vh){
  const x0=Math.max(0,Math.floor(camX/CPX)),y0=Math.max(0,Math.floor(camY/CPX)),x1=Math.min(Math.ceil(this.w/CH)-1,Math.floor((camX+vw-1)/CPX)),y1=Math.min(Math.ceil(this.h/CH)-1,Math.floor((camY+vh-1)/CPX));
  for(let cy=y0;cy<=y1;cy++)for(let cx=x0;cx<=x1;cx++)ctx.drawImage(this._chunk(cx,cy),Math.round(cx*CPX-camX),Math.round(cy*CPX-camY))}
 bake(){const m=mk(this.w*TS,this.h*TS),at=atlas();for(let j=0;j<=this.h;j++)for(let i=0;i<=this.w;i++)this.draw1(m.c,i,j,i*TS-8,j*TS-8,at);return m.cv}
 invalidate(){this.chunks.clear()}
}
const createMap=(w,h,fillId,seed)=>new TerrainMap(w,h,fillId,seed);

/* ---------- peta uji transisi (BUKAN map kota): noise tinggi/kelembapan + satu jalan berkelok ---------- */
function vn(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy),g=(i,j)=>hash(i,j,s)/4294967296;
 return(g(xi,yi)*(1-sx)+g(xi+1,yi)*sx)*(1-sy)+(g(xi,yi+1)*(1-sx)+g(xi+1,yi+1)*sx)*sy}
const fbm=(x,y,s)=>(vn(x,y,s)*.6+vn(x*2.1,y*2.1,s+1)*.3+vn(x*4.3,y*4.3,s+2)*.1);
function testPatch(w,h,seed){
 seed=seed|0;const m=createMap(w,h,3,seed);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const e=fbm(x/9,y/9,seed+11),mo=fbm(x/7,y/7,seed+77);m.data[y*w+x]=e<.40?1:e>.64?2:mo<.40?0:3}
 const ph=rng(seed+5)()*6;for(let x=0;x<w;x++){const y=Math.round(h*.5+Math.sin(x*.16+ph)*h*.2);m.data[y*w+x]=4;if(y+1<h)m.data[(y+1)*w+x]=4}
 const bx=Math.round(w*.55);for(let y=Math.round(h*.5);y<h;y++){m.data[y*w+bx]=4;m.data[y*w+bx+1]=4}
 return m}

/* ---------- validasi ---------- */
function validate(){
 const issues=[],allowed=new Set(Object.values(C).map(s=>s.toLowerCase())),used=new Set(),at=atlas();
 const rd=(cv)=>cv.getContext("2d").getImageData(0,0,cv.width,cv.height).data;
 /* 1) tile dasar: 16x16, opak, palet */
 let baseN=0;
 for(let t=0;t<5;t++)for(let v=0;v<NB;v++){const b=at.bases[t][v];baseN++;if(b.width!==TS||b.height!==TS)issues.push(KEYS[t]+" dasar "+v+": ukuran bukan "+TS);
  const d=rd(b);for(let i=0;i<d.length;i+=4){if(d[i+3]!==255){issues.push(KEYS[t]+" dasar "+v+": piksel tidak opak");break}used.add("#"+[d[i],d[i+1],d[i+2]].map(x=>x.toString(16).padStart(2,"0")).join(""))}}
 const unk=[...used].filter(h=>!allowed.has(h));if(unk.length)issues.push("warna di luar palet: "+unk.slice(0,6).join(", "));
 /* 2) bentuk tepi bersarang (mask lebih banyak sudut ⊇ mask lebih sedikit) → lapisan kumulatif tidak bisa menyisakan celah */
 let nestBad=0;for(let v=0;v<NV;v++)for(let a=1;a<=15;a++)for(let b=1;b<=15;b++){if((a&b)!==a)continue;const sa=shape(a,v),sb=shape(b,v);for(let i=0;i<TS*TS;i++)if(sa[i]&&!sb[i]){nestBad++;break}}
 if(nestBad)issues.push("bentuk tepi tidak bersarang: "+nestBad);
 /* 3) kesinambungan batas tile: piksel kolom/baris tepi dua tile bertetangga harus identik (semua variasi) */
 const bits=m=>[m&1,(m>>1)&1,(m>>2)&1,(m>>3)&1];let seamBad=0,seamChecked=0;
 for(let a=0;a<=15;a++)for(let b=0;b<=15;b++){const A_=bits(a),B_=bits(b);
  if(A_[1]===B_[0]&&A_[3]===B_[2]){for(let va=0;va<NV;va++)for(let vb=0;vb<NV;vb++){const sa=a?shape(a,va):new Uint8Array(256),sb=b?shape(b,vb):new Uint8Array(256);for(let y=0;y<TS;y++){seamChecked++;const ia=a===15?1:sa[y*TS+TS-1],ib=b===15?1:sb[y*TS];if(ia!==ib)seamBad++}}}
  if(A_[2]===B_[0]&&A_[3]===B_[1]){for(let va=0;va<NV;va++)for(let vb=0;vb<NV;vb++){const sa=a?shape(a,va):new Uint8Array(256),sb=b?shape(b,vb):new Uint8Array(256);for(let x=0;x<TS;x++){seamChecked++;const ia=a===15?1:sa[(TS-1)*TS+x],ib=b===15?1:sb[x];if(ia!==ib)seamBad++}}}}
 if(seamBad)issues.push("jahitan batas tile tidak cocok: "+seamBad+"/"+seamChecked);
 /* 4) peta acak 5 terrain: tidak boleh ada piksel transparan (celah) */
 const pm=testPatch(48,32,7);const px=rd(pm.bake());let holes=0;for(let i=3;i<px.length;i+=4)if(px[i]!==255)holes++;
 const rm=createMap(40,40,0,3);const rr=rng(99);for(let i=0;i<1600;i++)rm.data[i]=rr()*5|0;const rp=rd(rm.bake());for(let i=3;i<rp.length;i+=4)if(rp[i]!==255)holes++;
 if(holes)issues.push("celah (piksel transparan): "+holes);
 return{ok:!issues.length,tileSize:TS,gameTS:16,tileSizeMatchesGame:TS===16,terrains:5,baseTiles:baseN,edgeTiles:5*14*NV,atlas:{w:at.canvas.width,h:at.canvas.height,tiles:5*(NB+14*NV)},
  colorsUsed:used.size,nesting:{violations:nestBad},seams:{checked:seamChecked,mismatch:seamBad},holes,issues}}

/* ---------- benchmark (tidak mengubah apa pun) ---------- */
function bench(){
 const t0=performance.now();atlas();const tA=performance.now()-t0;
 const m=testPatch(128,128,3),t1=performance.now();for(let cy=0;cy<8;cy++)for(let cx=0;cx<8;cx++)m._chunk(cx,cy);const tB=performance.now()-t1;
 const cv=document.createElement("canvas");cv.width=960;cv.height=540;const c=cv.getContext("2d");c.imageSmoothingEnabled=false;
 const N=240,t2=performance.now();for(let i=0;i<N;i++)m.render(c,300+i*3,200+i*2,960,540);const fr=(performance.now()-t2)/N;
 return{atlasBuildMs:+tA.toFixed(1),bake128x128Ms:+tB.toFixed(1),chunks:m.chunks.size,chunkMemMB:+(m.chunks.size*CPX*CPX*4/1048576).toFixed(1),renderPerFrameMs:+fr.toFixed(3),drawImagePerFrame:"≈"+(Math.ceil(960/CPX)+1)*(Math.ceil(540/CPX)+1),viewport:"960×540"}}

/* ---------- ekspor ---------- */
function exportJSON(){
 const at=atlas();return{name:"town_terrain",phase:"Town Hub 1.2 — Phase 2",tileSize:TS,atlas:{file:"town_terrain_atlas.png",width:at.canvas.width,height:at.canvas.height,cols:COLS},
  grid:{type:"dual-grid",note:"tile sudut berukuran 16×16 digambar di (i*16-8, j*16-8) untuk titik sudut (i,j); 4 sel di sekitarnya: TL=(i-1,j-1) TR=(i,j-1) BL=(i-1,j) BR=(i,j)"},
  terrains:KEYS.map((k,t)=>({id:t,key:k,name:NAMES[t],priority:PRIO[t],rim:RIM[t],reuse:t===0?"Phase 1: dirt (+flip)":t===3?"Phase 1: grass_tuft (dekor varian 2)":null,
   base:Array.from({length:NB},(_,v)=>tileXY(t,v)),baseWeights:[.62,.20,.12,.06],edgeOrigin:tileXY(t,4)})),
  edge:{maskBits:{TL:1,TR:2,BL:4,BR:8},masks:"1..14 = tile tepi; 15 = tile dasar penuh; 0 = tidak digambar",index:"n = 4 + (mask-1)*4 + variant (variant 0..3)",xy:"col=n%16, row=terrainId*4+floor(n/16)"},
  layering:"kumulatif: gambar tile dasar terrain terendah di sudut, lalu untuk k=rendah+1..tertinggi gambar tepi terrain ORDER[k] dengan mask = sudut berprioritas >= k",
  order:ORDER.map(t=>KEYS[t]),chunk:{cells:CH,px:CPX}}}

/* ---------- pratinjau (#town-terrain) ---------- */
let ov=null;
function openPreview(){
 if(ov)return;const at=atlas();ov=document.createElement("div");ov.id="town-terrain";
 const st=document.createElement("style");st.textContent="#town-terrain{position:fixed;inset:0;z-index:99999;background:#1a0f22;color:#efe8fa;overflow:auto;font:13px/1.45 ui-monospace,Menlo,Consolas,monospace;padding:14px}#town-terrain h1{font-size:20px;color:#f2c14e;margin:0 0 4px}#town-terrain h2{font-size:15px;color:#f2c14e;margin:22px 0 6px;border-bottom:1px solid #4c2f49;padding-bottom:4px}#town-terrain p{margin:2px 0 8px;color:#b9a9d0}#town-terrain canvas{image-rendering:pixelated;background:#000}#town-terrain button{font:700 12px ui-monospace,monospace;margin:4px 6px 4px 0;padding:6px 10px;background:#3b2658;color:#efe8fa;border:2px solid #8a5a2b;cursor:pointer}.tt-row{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}.tt-f{background:#2a1a3a;border:1px solid #4c2f49;padding:6px;text-align:center;font-size:10px;color:#b9a9d0}.tt-f canvas{display:block;margin:0 auto 4px}.tt-pre{background:#120b1e;border:1px solid #4c2f49;padding:8px;font-size:11px;white-space:pre-wrap;overflow:auto;max-height:260px}.tt-grid{display:grid;gap:6px}";
 ov.appendChild(st);const el=(h)=>{const d=document.createElement("div");d.innerHTML=h;return d};
 const v=validate();
 ov.appendChild(el("<h1>Town Hub 1.2 — Phase 2: Terrain &amp; Tileset</h1><p>5 terrain · "+v.atlas.tiles+" tile (atlas "+v.atlas.w+"×"+v.atlas.h+") · grid "+v.tileSize+"px = TS game · konsistensi: <b style='color:"+(v.ok?"#7dffa8":"#ff8a7a")+"'>"+(v.ok?"OK":"ADA MASALAH")+"</b>"+(v.ok?"":" — "+v.issues.join("; "))+"</p><p>Belum terhubung ke game dan belum ada map kota. Tutup pratinjau untuk kembali bermain.</p>"));
 const bar=document.createElement("div");
 const mkBtn=(t,f)=>{const b=document.createElement("button");b.textContent=t;b.onclick=f;bar.appendChild(b);return b};
 const dl=(href,name)=>{const a=document.createElement("a");a.href=href;a.download=name;a.click()};
 mkBtn("Unduh atlas PNG",()=>dl(atlas().canvas.toDataURL("image/png"),"town_terrain_atlas.png"));
 mkBtn("Unduh atlas JSON",()=>dl("data:application/json,"+encodeURIComponent(JSON.stringify(exportJSON(),null,1)),"town_terrain_atlas.json"));
 mkBtn("Tutup",closePreview);ov.appendChild(bar);
 const canv=(w,h,sc,parent,draw,cap)=>{const f=document.createElement("div");f.className="tt-f";const cv=document.createElement("canvas");cv.width=w;cv.height=h;cv.style.width=w*sc+"px";cv.style.height=h*sc+"px";const c=cv.getContext("2d");c.imageSmoothingEnabled=false;draw(c);f.appendChild(cv);if(cap){const s=document.createElement("div");s.textContent=cap;f.appendChild(s)}parent.appendChild(f);return cv};
 /* 1 */
 ov.appendChild(el("<h2>1 · Tile dasar (4 variasi per terrain)</h2><p>Tanah = aset Phase 1 `dirt` (+flip). Rumput varian 3 memakai `grass_tuft` Phase 1. Semua tileable (wrap).</p>"));
 const r1=document.createElement("div");r1.className="tt-row";ov.appendChild(r1);
 for(let t=0;t<5;t++)for(let k=0;k<NB;k++)canv(TS,TS,5,r1,c=>c.drawImage(at.bases[t][k],0,0),KEYS[t]+" #"+k);
 /* 2 */
 ov.appendChild(el("<h2>2 · Set tepi transisi (14 bentuk × tiap terrain)</h2><p>Bentuk 1–14 menurut 4 sudut (TL=1,TR=2,BL=4,BR=8), digambar di atas terrain di bawahnya (variasi 0). Garis tepi = warna rim terrain.</p>"));
 for(let t=1;t<5;t++){const row=document.createElement("div");row.className="tt-row";ov.appendChild(el("<p>"+NAMES[t]+" di atas "+NAMES[t-1]+"</p>"));ov.appendChild(row);
  for(let mask=1;mask<=14;mask++)canv(TS,TS,3,row,c=>{c.drawImage(at.bases[t-1][0],0,0);const p=tileXY(t,4+(mask-1)*4);c.drawImage(at.canvas,p.x,p.y,TS,TS,0,0,TS,TS)},"m"+mask)}
 /* 3 */
 ov.appendChild(el("<h2>3 · Matriks transisi (semua pasangan terrain)</h2><p>Kolom = terrain latar, baris = terrain yang menimpa (lingkaran + garis). Semua kombinasi memakai bentuk tepi yang sama, jadi konsisten.</p>"));
 const mat=document.createElement("div");mat.className="tt-grid";mat.style.gridTemplateColumns="repeat(5,max-content)";ov.appendChild(mat);
 for(let b=0;b<5;b++)for(let a=0;a<5;a++){const m=createMap(10,7,a,5);if(a!==b){m.fillCircle(4.5,3.5,2.3,b);m.fillRect(0,5,10,2,b);m.fillRect(8,0,2,3,b)}canv(10*TS,7*TS,1,mat,c=>c.drawImage(m.bake(),0,0),NAMES[a].split(" ")[0]+" ← "+NAMES[b].split(" ")[0])}
 /* 4 */
 ov.appendChild(el("<h2>4 · Uji penyusunan tanpa celah — peta acak (BUKAN map kota)</h2><p>Noise tinggi/kelembapan + satu jalan berkelok. Dirender lewat sistem chunk. Centang untuk melihat grid 16px dan celah (magenta = piksel kosong; seharusnya tidak ada).</p>"));
 const ctl=document.createElement("div");ov.appendChild(ctl);let seed=7;
 const cg=document.createElement("label");cg.innerHTML="<input type='checkbox'> grid 16px ";const cgi=cg.firstChild;ctl.appendChild(cg);
 const sb=document.createElement("button");sb.textContent="Seed baru";ctl.appendChild(sb);
 const PW=44,PH=24,cv4=document.createElement("canvas");cv4.width=PW*TS;cv4.height=PH*TS;cv4.style.cssText="width:100%;max-width:1100px;display:block";ov.appendChild(cv4);
 const c4=cv4.getContext("2d");c4.imageSmoothingEnabled=false;
 const paint=()=>{const m=testPatch(PW,PH,seed);c4.fillStyle="#ff00ff";c4.fillRect(0,0,cv4.width,cv4.height);m.render(c4,0,0,cv4.width,cv4.height);
  if(cgi.checked){c4.strokeStyle="#ffffff55";c4.lineWidth=1;c4.beginPath();for(let x=0;x<=PW;x++){c4.moveTo(x*TS+.5,0);c4.lineTo(x*TS+.5,cv4.height)}for(let y=0;y<=PH;y++){c4.moveTo(0,y*TS+.5);c4.lineTo(cv4.width,y*TS+.5)}c4.stroke()}};
 cgi.onchange=paint;sb.onclick=()=>{seed=(seed*7919+13)%100000;paint()};paint();
 /* 5 */
 ov.appendChild(el("<h2>5 · Validasi &amp; performa</h2>"));const pre=document.createElement("div");pre.className="tt-pre";pre.textContent=JSON.stringify({validate:v,bench:bench()},null,1);ov.appendChild(pre);
 ov.appendChild(el("<h2>Atlas (256×320)</h2>"));const ac=document.createElement("canvas");ac.width=at.canvas.width;ac.height=at.canvas.height;ac.style.cssText="width:"+at.canvas.width*2+"px;max-width:100%;background:#2a1a3a";ac.getContext("2d").drawImage(at.canvas,0,0);ov.appendChild(ac);
 document.body.appendChild(ov)}
function closePreview(){if(ov){ov.remove();ov=null}if(location.hash==="#town-terrain")history.replaceState(null,"",location.pathname+location.search)}
const check=()=>{if(location.hash==="#town-terrain")openPreview()};
window.addEventListener("hashchange",check);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(check,500));else setTimeout(check,500);

window.__townTerrain={TS,TERRAIN,NAMES,KEYS,ORDER,PALETTE_ADD:TP,atlas,tileXY,createMap,testPatch,validate,bench,exportJSON,openPreview,closePreview,TerrainMap};
})();
});

/* >>> blok #41 [town-exterior-module] */
HC.add(41,"town-exterior-module",function(){
/* ===== TOWN HUB UPDATE 1.2 — PHASE 6: BUILDING EXTERIOR =====
   Menyempurnakan tampilan LUAR bangunan memakai aset Phase 1-5 (building kit: pintu, jendela, kanopi, papan gantung, tekstur dinding/atap; properti barrel/crate/sacks;
   palet PAL). Tiap bangunan tetap dirakit oleh A.building() Phase 1 (ukuran kanvas, pintu, atap = sama persis), lalu fasad dirapikan & dihias SATU KALI (baked, cache per spec):
   · papan nama bertulisan (font piksel 3x5) di garis atap · jendela disusun simetris · ornamen & identitas khas per bangunan · aura portal beranimasi ringan (4 frame).
   TIDAK mengubah posisi/ukuran/collision bangunan, jalan, zona, interior, interaksi, NPC, maupun gameplay. Tidak ada key localStorage/hook ke game.
   Aktif bila spec memuat  ext  (diisi town-map-module); tanpa ext, A.building() persis seperti sebelumnya. Gagal -> otomatis kembali ke tampilan Phase 5. */
(()=>{
"use strict";
const A=window.__townAssets;if(!A||!A.building||A.__ext6)return;A.__ext6=1;
const P=A.PAL,R=Math.round,OUT=P.o;
const mk=(w,h)=>{const cv=document.createElement("canvas");cv.width=w;cv.height=h;const c=cv.getContext("2d",{willReadFrequently:true});c.imageSmoothingEnabled=false;return{cv,c,w,h}};
const rc=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))};
const dot=(c,x,y,col)=>{c.fillStyle=col;c.fillRect(R(x),R(y),1,1)};
const spr=(c,name,x,y)=>{const f=A.get(name,0);if(f)c.drawImage(f,R(x),R(y))};
/* ---------- font piksel 3x5 (bit 4=kiri, 2=tengah, 1=kanan) ---------- */
const FONT={A:[2,5,7,5,5],B:[6,5,6,5,6],C:[3,4,4,4,3],D:[6,5,5,5,6],E:[7,4,6,4,7],G:[3,4,5,5,3],H:[5,5,7,5,5],I:[7,2,2,2,7],K:[5,5,6,5,5],L:[4,4,4,4,7],M:[5,7,7,5,5],N:[6,5,5,5,5],O:[2,5,5,5,2],P:[6,5,6,4,4],R:[6,5,6,5,5],S:[3,4,2,1,6],T:[7,2,2,2,2],U:[5,5,5,5,7],V:[5,5,5,5,2],W:[5,7,7,5,5],
 0:[7,5,5,5,7],1:[2,6,2,2,7],2:[6,1,2,4,7],3:[6,1,2,1,6],4:[5,5,7,1,1],5:[7,4,6,1,6],6:[3,4,7,5,7],7:[7,1,2,2,2],8:[7,5,7,5,7],9:[7,5,7,1,6]};
const tw=s=>s.length*4-1;
function txt(c,s,x,y,col){let cx=x;for(const ch of s){const g=FONT[ch];if(g)for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(g[j]&(4>>i))dot(c,cx+i,y+j,col);cx+=4}}
/* papan nama: bingkai + tulisan + dua rantai gantung */
function plaque(c,cx,y,s,p){
 const w=tw(s)+9,h=11,x=R(cx-w/2);
 rc(c,x,y,w,h,OUT);rc(c,x+1,y+1,w-2,h-2,p.edge);rc(c,x+2,y+2,w-4,h-4,p.bg);rc(c,x+2,y+2,w-4,1,p.hi||p.bg);
 dot(c,x+1,y+1,p.nail||p.edge);dot(c,x+w-2,y+1,p.nail||p.edge);dot(c,x+1,y+h-2,p.nail||p.edge);dot(c,x+w-2,y+h-2,p.nail||p.edge);
 txt(c,s,x+5,y+4,p.sh);txt(c,s,x+4,y+3,p.fg);return{x,y,w,h}}
const grad=(c,cx,cy,r,rgb,a0)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=Math.hypot(x,y)/r;if(d>1)continue;c.fillStyle="rgba("+rgb+","+(a0*(1-d)*(1-d)).toFixed(3)+")";c.fillRect(R(cx+x),R(cy+y),1,1)}};
/* ---------- dasar: shell Phase 1 + rapikan dinding ---------- */
const DOORS={wood:[16,24],double:[32,24],big:[32,32],portal:[32,32]};
function geo(o){const W=o.w*16+8,wallPx=o.wallH*16,roofPx=o.roofH*16,H=roofPx+wallPx,d=DOORS[o.door]||DOORS.wood;return{W,H,roofPx,wallPx,dw:d[0],dh:d[1],dx:R((W-d[0])/2),dy:H-d[1]}}
const noExt=o=>Object.assign({},o,{ext:undefined,num:undefined});
function shell(o,extra){const m=mk(1,1),g=geo(o);const base=A.__orig(Object.assign(noExt(o),extra||{}));
 const n=mk(base.width,base.height);n.c.drawImage(base,0,0);return{m:n,c:n.c,g}}
/* hapus jendela atas bawaan kit: dinding berulang tiap 16 px -> salin dari celah bersih x=20..35 (tanpa mengganggu pintu/tepi) */
function clearUpper(c,g){
 const id=c.getImageData(0,0,g.W,g.H),d=id.data;
 for(let y=g.roofPx+3;y<g.roofPx+19;y++)for(let x=5;x<g.W-5;x++){
  if(x>=g.dx-1&&x<g.dx+g.dw+1&&y>=g.dy-1)continue;
  const sx=20+(((x-20)%16)+16)%16,a=(y*g.W+x)*4,b=(y*g.W+sx)*4;d[a]=d[b];d[a+1]=d[b+1];d[a+2]=d[b+2];d[a+3]=d[b+3]}
 c.putImageData(id,0,0)}
const win=(c,name,cx,y)=>spr(c,name,cx-8,y);
/* bayangan atap di dinding + garis pelipit */
function eave(c,g,col){rc(c,5,g.roofPx,g.W-10,1,"rgba(0,0,0,.28)");rc(c,5,g.roofPx+1,g.W-10,1,"rgba(0,0,0,.14)");if(col)rc(c,2,g.roofPx-3,g.W-4,1,col)}
/* sudut batu (quoin) */
function quoins(c,g,y0,y1,a,b){for(const x of[5,g.W-9]){for(let y=y0,k=0;y<y1;y+=6,k++){const h=Math.min(6,y1-y);rc(c,x,y,4,h,k%2?a:b);rc(c,x,y,4,1,"rgba(255,255,255,.22)");rc(c,x,y+h-1,4,1,"rgba(0,0,0,.25)")}}}
/* spanduk gantung */
function banner(c,x,y,w,h,main,trim,icon){rc(c,x-1,y-1,w+2,2,P.k1);rc(c,x,y,w,h,main);rc(c,x,y,1,h,"rgba(255,255,255,.18)");rc(c,x+w-1,y,1,h,"rgba(0,0,0,.25)");rc(c,x,y+h-1,w,1,trim);
 for(let i=0;i<w;i+=2)dot(c,x+i,y+h,trim);if(icon)icon(c,x+R(w/2),y+R(h/2)-1)}
const gem=(c,x,y,col,hi)=>{dot(c,x,y,col);dot(c,x-1,y,col);dot(c,x+1,y,col);dot(c,x,y-1,hi);dot(c,x,y+1,col)};
/* lentera dinding menyala */
function lantern(c,x,y){rc(c,x,y-3,1,3,P.dk);rc(c,x-2,y,5,1,P.dk);rc(c,x-1,y+1,3,4,P.t3);rc(c,x,y+2,1,2,"#fff6c8");rc(c,x-2,y+5,5,1,P.dk);grad(c,x,y+3,7,"255,200,90",.38)}
/* garis dekor bata/rune */
const stripe=(c,x,y,w,cols)=>{for(let i=0;i<w;i++)dot(c,x+i,y,cols[i%cols.length])};

/* bingkai pintu: ambang atas + tiang samping (pintu kayu/ganda) */
function doorFrame(c,g,col,hi){rc(c,g.dx-2,g.dy-3,g.dw+4,3,col);rc(c,g.dx-2,g.dy-3,g.dw+4,1,hi);rc(c,g.dx-2,g.dy,2,g.dh-3,col);rc(c,g.dx+g.dw,g.dy,2,g.dh-3,col);rc(c,g.dx,g.H-4,g.dw,1,hi)}
const EXT={};
/* ---------- TOWN HALL: jam, spanduk merah-emas, bendera, pelipit emas ---------- */
EXT.hall=o=>{const{m,c,g}=shell(o,{wins:0,sign:null});clearUpper(c,g);const W=g.W,H=g.H;
 eave(c,g,P.t2);quoins(c,g,g.roofPx+1,H-5,P.c3,P.c2);
 for(const cx of[22,46,90,114]){win(c,"window_small",cx,g.roofPx+2);win(c,"window_small",cx,H-24)}
 /* jam di atas pintu */
 const kx=R(W/2),ky=g.roofPx+9;for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++){const d=Math.hypot(x,y);if(d<=6.4)dot(c,kx+x,ky+y,d>5.2?P.t2:P.m3)}
 for(let i=0;i<12;i++){const a=i*Math.PI/6;dot(c,kx+R(Math.sin(a)*4.4),ky-R(Math.cos(a)*4.4),i%3?P.k2:P.dk)}
 rc(c,kx,ky-4,1,4,P.dk);rc(c,kx,ky,3,1,P.dk);dot(c,kx,ky,P.r2);rc(c,kx-7,ky-7,15,1,P.t3);gem(c,kx,ky-9,P.r2,P.r3);
 /* spanduk */
 for(const x of[32,100])banner(c,x-3,g.roofPx+3,6,26,P.r2,P.t2,(c2,ix,iy)=>{gem(c2,ix,iy-3,P.t3,P.m3);rc(c2,ix-1,iy+2,3,5,P.t2);dot(c2,ix,iy+8,P.t3)});
 /* bendera di bubungan */
 rc(c,R(W/2),1,1,9,P.k1);rc(c,R(W/2)+1,1,7,5,P.r2);rc(c,R(W/2)+1,1,7,1,P.t3);rc(c,R(W/2)+1,5,7,1,P.t2);dot(c,R(W/2)+4,3,P.t3);gem(c,R(W/2),1,P.t3,P.m3);
 plaque(c,W/2,g.roofPx-9,"TOWN HALL",{edge:P.t2,bg:P.r1,hi:P.r2,fg:P.t3,sh:P.k0,nail:P.m3});
 return m.cv};
/* ---------- DUNGEON PORTAL: batu gelap, rune bercahaya, kristal, aura ---------- */
EXT.portal=o=>{const{m,c,g}=shell(o,{wins:0,sign:null});clearUpper(c,g);const W=g.W,H=g.H,cx=R(W/2);
 eave(c,g,"#8a5ad0");quoins(c,g,g.roofPx+1,H-5,P.c2,P.c1);
 /* dinding digelapkan + halo ungu di sekitar gerbang */
 rc(c,5,g.roofPx,W-10,H-g.roofPx-5,"rgba(24,10,48,.22)");grad(c,cx,H-18,40,"170,110,255",.8);grad(c,cx,H-18,24,"130,240,255",.5);rc(c,cx-17,H-7,34,1,"#9ff4ff");rc(c,cx-17,H-6,34,1,"rgba(190,130,255,.7)");
 for(const x of[22,W-22])win(c,"window_small",x,g.roofPx+4);
 for(const x of[22,W-22])rc(c,x-8,g.roofPx+4,16,16,"rgba(120,70,200,.35)");
 /* lengkung rune di atas gerbang */
 const rn=[P.w2,P.w3,"#c9a0ff","#8a5ad0"];for(let i=0;i<13;i++){const a=Math.PI*(i/12),x=cx+R(Math.cos(a)*19)*-1,y=g.dy-3-R(Math.sin(a)*13);if(y>g.roofPx+3)dot(c,x,y,rn[i%4])}
 /* kristal di sisi gerbang */
 for(const sx of[-1,1]){const x=cx+sx*27;for(let k=0;k<3;k++){const h=9-k*2+(k===1?2:0),xx=x+sx*(k-1)*3;rc(c,xx-1,H-6-h,3,h,k===1?"#c9a0ff":"#8a5ad0");dot(c,xx-1,H-6-h,P.w3);rc(c,xx,H-6-h,1,h,"#e6d0ff")}grad(c,x,H-14,9,"190,130,255",.5)}
 /* kristal di bubungan */
 for(const dx of[-9,0,9]){const h=dx?6:9;rc(c,cx+dx-1,3,3,h,dx?"#8a5ad0":"#c9a0ff");rc(c,cx+dx,3,1,h,"#e6d0ff");dot(c,cx+dx,2,P.w3)}
 plaque(c,W/2,g.roofPx-9,"DUNGEON PORTAL",{edge:"#8a5ad0",bg:"#2a1a48",hi:"#3d2866",fg:"#ffe08a",sh:"#12081f",nail:P.w2});
 return m.cv};
/* ---------- HERO HALL: perisai & pedang silang, panji biru-merah ---------- */
EXT.hero=o=>{const{m,c,g}=shell(o,{wins:0,sign:null});clearUpper(c,g);const W=g.W,H=g.H,cx=R(W/2);
 eave(c,g,P.b3);quoins(c,g,g.roofPx+1,H-5,P.c3,P.c2);doorFrame(c,g,P.c1,P.c3);
 for(const x of[20,W-20]){win(c,"window_small",x,g.roofPx+2);win(c,"window_small",x,H-22)}
 /* lambang: perisai dengan pedang bersilang di atas pintu */
 const sx=cx,sy=g.roofPx+9;
 for(const d of[-1,1])for(let i=0;i<13;i++){dot(c,sx+d*(i-6),sy-6+i,i%4?P.c4:P.m3);dot(c,sx+d*(i-6)+d,sy-6+i,P.c1)}
 for(const d of[-1,1]){rc(c,sx+d*7-1,sy-7,3,2,P.t2);rc(c,sx-d*7-1,sy+6,3,2,P.t2)}
 for(let y=-5;y<=6;y++){const hw=y<2?5:Math.max(0,5-(y-1));for(let x=-hw;x<=hw;x++)dot(c,sx+x,sy+y,x<0?P.b2:P.r2)}
 rc(c,sx-5,sy-5,11,1,P.t2);dot(c,sx,sy,P.t3);rc(c,sx,sy-4,1,8,P.t2);
 for(const x of[30,W-30])banner(c,x-3,g.roofPx+2,6,20,P.b2,P.t2,(c2,ix,iy)=>{rc(c2,ix-1,iy-3,3,1,P.m3);rc(c2,ix,iy-3,1,7,P.m3)});
 rc(c,R(W/2)-9,1,1,8,P.k1);rc(c,R(W/2)-8,1,6,4,P.b2);rc(c,R(W/2)-8,1,6,1,P.t3);
 plaque(c,W/2,g.roofPx-9,"HERO HALL",{edge:P.c3,bg:P.b1,hi:P.b2,fg:P.m3,sh:"#14203a",nail:P.t2});
 return m.cv};
/* ---------- GENERAL SHOP: kanopi biru-putih, etalase, barang dagangan ---------- */
EXT.shop=o=>{const{m,c,g}=shell(o,{wins:0,sign:null,awning:null});clearUpper(c,g);const W=g.W,H=g.H;
 eave(c,g,P.b3);quoins(c,g,g.roofPx+1,H-5,P.c3,P.c2);
 for(const x of[20,W-20])win(c,"window_small",x,g.roofPx+2);
 /* kanopi di atas pintu & jendela bawah */
 const a=A.get("awning_blue",0);for(let x=4;x<W-4;x+=32)spr(c,"awning_blue",Math.min(x,W-36),H-3-g.dh-8);
 doorFrame(c,g,P.b1,P.b3);
 /* barang dagangan: peti, tong, karung di kaki dinding */
 spr(c,"crate",6,H-18);spr(c,"crate",20,H-18);spr(c,"sacks",W-23,H-18);spr(c,"barrel",W-36,H-18);
 /* plakat koin di tengah atas */
 spr(c,"sign_shop",g.dx+g.dw+3,H-3-g.dh-6);
 plaque(c,W/2,g.roofPx-9,"GENERAL SHOP",{edge:P.b3,bg:P.m2,hi:P.m3,fg:P.b1,sh:P.m1,nail:P.b2});
 return m.cv};
/* ---------- BLACKSMITH: jelaga, jendela tungku menyala, palu & landasan ---------- */
EXT.forge=o=>{const{m,c,g}=shell(o,{wins:0,sign:null});clearUpper(c,g);const W=g.W,H=g.H,cx=R(W/2);
 eave(c,g,P.k3);
 rc(c,5,g.roofPx,W-10,H-g.roofPx-5,"rgba(40,22,10,.18)");rc(c,5,g.roofPx,W-10,6,"rgba(20,10,6,.25)");
 win(c,"window_lit",20,g.roofPx+2);win(c,"window_lit",W-20,g.roofPx+2);grad(c,20,g.roofPx+10,9,"255,140,40",.35);grad(c,W-20,g.roofPx+10,9,"255,140,40",.35);
 win(c,"window_lit",20,H-22);grad(c,20,H-14,10,"255,130,40",.4);
 /* emblem palu & landasan di atas pintu */
 const ex=cx,ey=g.dy-9;rc(c,ex-8,ey-8,17,13,OUT);rc(c,ex-7,ey-7,15,11,P.dk2);
 rc(c,ex-5,ey+1,11,2,P.e2);rc(c,ex-3,ey-1,7,2,P.e2);rc(c,ex-6,ey-1,3,1,P.e2);rc(c,ex-4,ey+3,9,1,P.e1);
 for(let i=0;i<6;i++){dot(c,ex+3+i-3,ey-5+i,P.k3);dot(c,ex+4+i-3,ey-5+i,P.k2)}rc(c,ex-4,ey-6,5,3,P.e2);rc(c,ex-4,ey-6,5,1,P.e3);
 dot(c,ex+3,ey-2,P.or);dot(c,ex+4,ey-3,P.yel);dot(c,ex+5,ey-2,P.or);
 doorFrame(c,g,P.dk2,P.e2);spr(c,"sign_forge",g.dx+g.dw+3,H-3-g.dh-6);
 plaque(c,W/2,g.roofPx-9,"BLACKSMITH",{edge:P.e1,bg:P.dk,hi:P.dk2,fg:"#ff9a3c",sh:"#000",nail:P.e2});
 return m.cv};
/* ---------- PET HOUSE: jejak kaki, kotak bunga, kanopi merah ---------- */
EXT.pet=o=>{const{m,c,g}=shell(o,{wins:0,sign:null,awning:null,planter:false});clearUpper(c,g);const W=g.W,H=g.H,cx=R(W/2);
 eave(c,g,P.r3);
 for(const x of[20,W-20]){win(c,"window_shutter",x,g.roofPx+2)}
 for(let x=4;x<W-4;x+=32)spr(c,"awning_red",Math.min(x,W-36),H-3-g.dh-8);
 for(const x of[20,W-20]){win(c,"window_shutter",x,H-22);spr(c,"planter",x-8,H-8)}
 /* medali jejak kaki */
 const px=cx,py=g.dy-9;rc(c,px-7,py-7,15,15,OUT);rc(c,px-6,py-6,13,13,P.t2);rc(c,px-6,py-6,13,1,P.t3);rc(c,px-6,py+6,13,1,P.t1);
 rc(c,px-3,py,7,5,P.k1);rc(c,px-3,py-1,7,1,P.k1);for(const[dx,dy]of[[-5,-3],[-2,-5],[2,-5],[5,-3]])rc(c,px+dx-1,py+dy,2,3,P.k1);
 doorFrame(c,g,P.k1,P.k3);spr(c,"sign_pet",g.dx+g.dw+3,H-3-g.dh-6);
 plaque(c,W/2,g.roofPx-9,"PET HOUSE",{edge:P.t1,bg:P.k2,hi:P.k3,fg:P.t3,sh:P.k0,nail:P.t3});
 return m.cv};
/* ---------- TAVERN: kayu & plester tetap, papan kedai, lentera, tong ---------- */
EXT.tavern=o=>{const{m,c,g}=shell(o,{sign:null});const W=g.W,H=g.H;
 eave(c,g,P.k2);
 spr(c,"barrel",5,H-18);spr(c,"barrel",W-21,H-18);
 lantern(c,g.dx-6,H-g.dh-2);lantern(c,g.dx+g.dw+6,H-g.dh-2);
 spr(c,"sign_tavern",g.dx+g.dw+11,H-3-g.dh-14);
 plaque(c,W/2,g.roofPx-9,"TAVERN",{edge:P.t1,bg:P.k1,hi:P.k2,fg:P.t3,sh:P.k0,nail:P.t3});
 return m.cv};
/* ---------- RUMAH WARGA: bingkai pintu, nomor rumah, bubungan ---------- */
EXT.house=o=>{const{m,c,g}=shell(o);const W=g.W,H=g.H;
 eave(c,g,null);
 rc(c,g.dx-2,g.dy-2,g.dw+4,2,P.k1);rc(c,g.dx-2,g.dy-1,2,g.dh,P.k1);rc(c,g.dx+g.dw,g.dy-1,2,g.dh,P.k1);
 rc(c,g.dx,H-4,g.dw,1,P.k3);
 if(o.num){const s=String(o.num),w=tw(s)+4,x=R(g.dx+g.dw/2-w/2),y=g.dy-12;if(y>g.roofPx+1){rc(c,x,y,w,7,OUT);rc(c,x+1,y+1,w-2,5,P.m2);txt(c,s,x+2,y+1,P.k1)}}
 return m.cv};

/* ---------- aura portal beranimasi (4 frame kecil, di-bake sekali) ---------- */
const AURA=[];
function makeAura(){const S=72;for(let f=0;f<4;f++){const m=mk(S,S),c=m.c,t=f/4*Math.PI*2,cx=36,cy=36;
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const dx=(x-cx)/1,dy=(y-cy)/1.1,d=Math.hypot(dx,dy);if(d>34)continue;
  const ring=Math.max(0,1-Math.abs(d-(23+Math.sin(t)*2))/6),core=Math.max(0,1-d/34);const a=Math.min(.55,ring*.38+core*core*.22);
  if(a>.03){c.fillStyle="rgba("+(d<24?"150,225,255":"180,120,255")+","+a.toFixed(3)+")";c.fillRect(x,y,1,1)}}
 for(let i=0;i<9;i++){const a=t+i*0.698,r=19+((i*7+f*3)%10),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.95;c.fillStyle=i%2?"#e6d0ff":"#9ff4ff";c.fillRect(R(x),R(y),1,1);if(i%3===0)c.fillRect(R(x)+1,R(y),1,1)}
 AURA.push(m.cv)}}
const og=A.get;A.get=function(n,t){if(n==="portal_aura"){if(!AURA.length)makeAura();return AURA[Math.floor((t||0)*6)%AURA.length]}return og.call(A,n,t)};
A.__orig=A.building;
A.building=function(o){if(!o||!o.ext||!EXT[o.ext])return A.__orig(o);try{return EXT[o.ext](o)}catch(e){console.warn("[TownExterior] fallback Phase 5:",o.ext,e);return A.__orig(o)}};
A.exterior={EXT:Object.keys(EXT),font:FONT,plaque,version:6};
})();
});

/* >>> blok #42 [town-map-module] */
HC.add(42,"town-map-module",function(){
/* ===== TOWN HUB UPDATE 1.2 — PHASE 3: TOWN MAP (+ PHASE 4: ROADS & ENVIRONMENT, ditandai "PHASE 4") (+ PHASE 5: BUILDING PLACEMENT) (+ PHASE 6: BUILDING EXTERIOR) =====
   PHASE 6: tampilan luar bangunan disempurnakan oleh modul town-exterior-module (papan nama, jendela simetris, ornamen khas tiap bangunan, nomor rumah, aura Dungeon Portal). Di sini hanya: spec bangunan diberi \"ext\" (+ \"num\" pada rumah) dan satu objek aura animasi di depan portal. Posisi, ukuran, collision, jalan, zona TIDAK berubah.
   PHASE 5: penempatan bangunan dirapikan. Shop, Blacksmith, Pet House disetarakan dengan Hero Hall (6 tile, dinding 3) agar proporsional terhadap rumah warga;
   Pet House bergeser 1 tile ke timur; properti Blacksmith (woodpile, anvil, tungku) digeser agar tidak menimpa bangunan. Tidak ada aset/NPC/interior/interaksi baru; jalan, zona, sungai tidak berubah. validate() memuat blok "phase5".
   PHASE 4: jalan dirapikan (kantong rumput & lekukan 1 tile ditutup), sungai + 4 jembatan, 4 area hijau, dekor tepi sungai & jalan, bunga/rumput sebagai decal ter-bake.
   Layout (bangunan, zona, jalan, titik terbuka) TIDAK berubah; tidak ada aset/bangunan/NPC/sistem baru.
   Satu map kota utama yang bisa dijelajahi. Memakai Phase 1 (window.__townAssets: bangunan dirakit dari building kit, properti, hero sprite game)
   dan Phase 2 (window.__townTerrain: tileset dual-grid + render per chunk). TIDAK ada aset baru, interior, sistem interaksi, NPC aktif, maupun bandit aktif.
   Tidak ada hook ke combat/kartu/pet/senjata/save dan tidak menambah key localStorage. Tanpa #town di URL tidak ada yang berubah di game.
   Buka: tambahkan  #town  di URL (mis. ...html#town)  atau  window.__town.open() .  Esc / tombol Tutup untuk keluar.
   Kontrol: WASD / panah = jalan · Tab = ganti hero (kosmetik) · M = minimap · F3 / ` = debug (collision, zona, pintu, titik NPC) · klik/tahan layar = jalan ke arah pointer.
   Peta: 112×80 tile (1792×1280 px) dibagi 4 zona: PUSAT KOTA · PEMUKIMAN · AREA KOMERSIAL · PINGGIRAN KOTA. Layout dibuat deterministik (seed tetap).
   PERFORMA: terrain = chunk 16×16 ter-bake sekali (35 chunk) → ±6 drawImage/frame; objek statis di-culling lewat bucket 64px dan hanya yang terlihat digambar;
   collision = grid 4 px (Uint8Array); tidak ada alokasi per frame. Loop render hanya jalan saat map dibuka.
   API: window.__town = { open, close, layout, validate, bench, SPOTS, BUILDINGS, ZONES, state } */
(()=>{
"use strict";
const A=window.__townAssets,T=window.__townTerrain;
if(!A||!T){console.warn("[TownMap] Phase 1/2 tidak ditemukan; modul dilewati");return}
const TS=16,MW=112,MH=100,CELL=4,BAND=4,SEED=1203,CW=MW*TS/CELL,CHh=MH*TS/CELL;
const R=Math.round,F=Math.floor,TAU=Math.PI*2;
const hash=(x,y,s)=>{let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,2246822519))>>>0;h=Math.imul(h^h>>>13,1274126177)>>>0;return(h^h>>>16)>>>0};
const h01=(x,y,s)=>hash(x,y,s)/4294967296;
function vn(x,y,s){const xi=F(x),yi=F(y),fx=x-xi,fy=y-yi,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy),g=(i,j)=>h01(i,j,s);
 return(g(xi,yi)*(1-sx)+g(xi+1,yi)*sx)*(1-sy)+(g(xi,yi+1)*(1-sx)+g(xi+1,yi+1)*sx)*sy}
const fbm=(x,y,s)=>vn(x,y,s)*.6+vn(x*2.1,y*2.1,s+1)*.3+vn(x*4.3,y*4.3,s+2)*.1;
const DIRT=0,SAND=1,STONE=2,GRASS=3,ROAD=4;

/* ---------- zona ---------- */
const ZONES=[
 {id:"center",name:"Pusat Kota",x:36,y:12,w:38,h:55,col:"#f2c14e"},
 {id:"commercial",name:"Area Komersial",x:74,y:22,w:34,h:46,col:"#e8892d"},
 {id:"residential",name:"Pemukiman",x:4,y:22,w:32,h:46,col:"#5cbf6a"},
 {id:"outskirts",name:"Pinggiran Kota",x:0,y:0,w:MW,h:MH,col:"#7d9bc7"}];
const zoneOf=(tx,ty)=>{for(let i=0;i<3;i++){const z=ZONES[i];if(tx>=z.x&&ty>=z.y&&tx<z.x+z.w&&ty<z.y+z.h)return i}return 3};

/* ---------- spesifikasi bangunan (dirakit dari building kit Phase 1) ---------- */
const BSPEC={
 hall:{w:8,wallH:3,roofH:3,roof:"red",wall:"stone",door:"big",win:"small",wins:4,sign:"hall",ext:"hall"},
 portal:{w:6,wallH:3,roofH:3,roof:"slate",wall:"stone",door:"portal",win:"small",wins:2,sign:"portal",ext:"portal"},
 hero:{w:6,wallH:3,roofH:2,roof:"red",wall:"stone",door:"double",win:"small",wins:3,sign:"hero",ext:"hero"},
 shop:{w:6,wallH:3,roofH:2,roof:"slate",wall:"stone",door:"wood",win:"small",wins:2,awning:"blue",sign:"shop",ext:"shop"},
 forge:{w:6,wallH:3,roofH:2,roof:"shingle",wall:"stone",door:"wood",win:"small",wins:1,sign:"forge",chimney:true,ext:"forge"},
 pet:{w:6,wallH:3,roofH:2,roof:"thatch",wall:"wood",door:"wood",win:"shutter",wins:2,awning:"red",sign:"pet",planter:true,ext:"pet"},
 tavern:{w:7,wallH:3,roofH:2,roof:"thatch",wall:"plaster",door:"double",win:"lit",wins:4,chimney:true,sign:"tavern",planter:true,ext:"tavern"}};
const BNAME={hall:"Balai Kota (Town Hall)",portal:"Gerbang Portal Dungeon",hero:"Rumah Pahlawan (Hero)",shop:"Toko",forge:"Pandai Besi (Forge)",pet:"Toko Peliharaan (Pet)",tavern:"Penginapan & Kedai (Tavern)",house:"Rumah Warga",cave:"Goa Tambang (Underground)"};
const HROOF=["red","thatch","slate","shingle"],HWALL=["plaster","plaster","wood","stone"],HWIN=["shutter","small","small","shutter"];

/* ---------- footprint collision properti [lebar, tinggi] px, berpusat di dasar (tanpa entri = tidak memblokir) ---------- */
const FP={tree_oak:[10,6],tree_pine:[8,6],bush:[12,6],bush_berry:[12,6],stump:[10,6],woodpile:[14,8],lamp_post:[6,6],stone_lantern:[8,6],rock_s:[10,6],rock_m:[12,8],rock_l:[20,10],
 well:[28,14],barrel:[12,8],crate:[12,8],sacks:[12,8],cart:[28,10],signpost:[6,6],bench:[20,8],table_out:[28,10],scarecrow:[8,6],haystack:[12,8],flowerbed:[14,8],
 fountain:[40,18],market_stall:[28,12],banner_pole:[6,6],mailbox:[6,6],anvil:[12,8],forge:[20,10],campfire:[12,8],potted_plant:[10,6],
 fence_h:[16,6],fence_v:[6,16],fence_post:[6,6],fence_gate:[32,8]};
const info=(()=>{const c={};return n=>c[n]||(c[n]=A.info(n))})();

/* ================= PHASE 4 — SUNGAI & JEMBATAN (aset Phase 1: water, wall_wood; tanpa aset baru) =================
   Sungai = satu lapisan piksel (koridor 32 tile × tinggi peta) yang di-bake sekali ke chunk terrain (tanpa drawImage tambahan per frame).
   Aliran utara→selatan di antara Pusat Kota dan Area Komersial; memotong 4 jalan yang sudah ada dan tiap perpotongan diberi jembatan kayu. */
const RX0=60*TS,RW=32*TS,RH=MH*TS;
const bump=t=>{t=Math.abs(t);return t>=1?0:(1-t*t)*(1-t*t)};
const rcx=y=>1160+17*Math.sin(y/64+.6)+8*Math.sin(y/23+1.9)-12*bump((y-760)/100)+12*bump((y-464)/70);
const rhw=y=>22+3*Math.sin(y/41+1)+25*bump((y-464)/58)+36*bump((y-150)/44);   /* PHASE 36: kolam air terjun */
const BRIDGES=[{id:"br_trail",name:"Jembatan Jalur Hutan",road:"trail_b",ty:15,th:2},{id:"br_main",name:"Jembatan Jalan Utama",road:"main",ty:40,th:4},
 {id:"br_niaga",name:"Jembatan Niaga",road:"niaga",ty:52,th:2},{id:"br_farm",name:"Jembatan Pertanian",road:"farm_lane",ty:66,th:2},{id:"br_deep",name:"Jembatan Hutan Dalam",road:"deep_b",ty:86,th:2}];
let RIV=null;
const wetAt=(px,py)=>{if(!RIV)return false;const x=px-RX0,y=py;if(x<0||y<0||x>=RW||y>=RH)return false;const k=(y|0)*RW+(x|0);return RIV.m[k]===1||RIV.dout[k]>0};
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
/* ================= PHASE 36 — AIR TERJUN UTARA (hulu sungai) =================
   Tebing batu besar (288×152 px ≈ 18×9 tile) di tepi utara dengan air terjun dua tingkat + air terjun kecil di kanan, kolam di kaki tebing,
   busa/percikan/kabut beranimasi (8 frame, di-bake sekali ke kanvas → 1 drawImage per frame), semak & pohon di puncak/tepi tebing.
   Sungai tidak lagi mengalir ke tepi peta: mulai dari kolam (baris WFG.Y0) dan melebar menjadi kolam di kaki tebing (rhw). Collision: tebing (blockPx) + air kolam (mask sungai).
   Objek "waterfall" memakai o.cvs (daftar frame) — diurutkan menurut y seperti objek lain. Tidak ada aset/NPC/sistem baru; layout bangunan/jalan/zona tidak berubah. */
const WFG={W:288,H:152,BASE:138,BYW:150,Y0:104};
let WFX=null;
function makeWaterfall(){
 const W=WFG.W,H=WFG.H,BASE=WFG.BASE,P=A.PAL,S0=SEED+3600,XC=R(rcx(WFG.BYW)),CX=144,TAU2=Math.PI*2;
 const hx=(a,b,s)=>hash(a|0,b|0,S0+(s|0)),hc=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
 const RK=["#2b2833","#45414f","#625d70","#837d91","#a39db0"].map(hc),BR=["#5a3a22","#7a5330","#9a6c3e"].map(hc),MS=[P.l1,P.l2,P.l3,P.g3].map(hc),
  FL=[P.l0,P.l1,P.l2,P.l3,P.g4].map(hc),PN=[P.n0,P.n1,P.n2].map(hc),OUT=hc(P.o),TK=[hc(P.k0),hc(P.k1)],WB=[hc("#1d4f91"),hc(P.w0),hc(P.w1),hc(P.w2),hc(P.w3)];
 const sm=t=>t*t*(3-2*t),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 const layer=()=>new Uint8ClampedArray(W*H*4);
 const put=(d,x,y,c)=>{x|=0;y|=0;if(x<0||y<0||x>=W||y>=H)return;const k=(y*W+x)*4;d[k]=c[0];d[k+1]=c[1];d[k+2]=c[2];d[k+3]=255};
 const has=(d,x,y)=>x>=0&&y>=0&&x<W&&y<H&&d[(y*W+x)*4+3]>0;
 const toCv=d=>{const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");x.putImageData(new ImageData(d,W,H),0,0);return c};
 /* ---- siluet puncak tebing ---- */
 const YT=new Int16Array(W);
 for(let x=0;x<W;x++){let y;
  if(x<24)y=76-sm(x/24)*40;else if(x<104)y=36;else if(x<118)y=36+sm((x-104)/14)*16;else if(x<170)y=52;else if(x<184)y=52-sm((x-170)/14)*22;else if(x<262)y=30;else y=30+sm((x-262)/26)*44;
  y+=(vn(x/7,2.1,S0+1)-.5)*((x>112&&x<176)?2:9);YT[x]=Math.round(y)}
 const lowHalf=s=>24+(s-92)*.38;
 const inCh=(x,s)=>{if(s>=52&&s<92)return x>=124&&x<164;if(s>=92&&s<BASE+3){const h=lowHalf(s);return x>=CX-h&&x<CX+h}return false};
 const inCh2=(x,s)=>x>=214&&x<222&&s>=70&&s<BASE;
 const BOT=x=>BASE+Math.round((vn(x/6,5.5,S0+2)-.5)*5);
 /* ---- lapisan belakang: batu ---- */
 const back=layer(),solid=new Uint8Array(W*H);
 for(let x=0;x<W;x++){const t=YT[x],b=BOT(x);for(let s=t;s<b;s++)if(!inCh(x,s)&&!inCh2(x,s))solid[s*W+x]=1}
 for(let x=0;x<W;x++)for(let s=YT[x];s<BASE+3;s++){if(!solid[s*W+x])continue;
  const t=YT[x],depth=(s-t)/Math.max(20,BASE-t),n=fbm(x/10,s/6,S0+3),band=Math.floor((s+Math.sin(x/17)*4)/8);
  const v=n*.7+(hx(band,x>>4,9)%100)/100*.22+(1-depth)*.18+(x<CX?.05:-.03);let col=RK[cl(Math.floor(v*5.2-.4),0,4)];
  if(band%4===1&&n>.5&&hx(x,s,11)%3===0)col=BR[v>.62?2:v>.45?1:0];
  if(s-t<34&&fbm(x/5,s/4,S0+7)>.66)col=MS[hx(x,s,13)%3];
  put(back,x,s,col)}
 for(let i=0;i<22;i++){const x=6+hx(i,1,21)%(W-12),s0=YT[x]+6+hx(i,2,21)%30,len=8+hx(i,3,21)%22;let xx=x;for(let k=0;k<len;k++){const s=s0+k;if(s>=BASE-2)break;if(hx(i,k,22)%5===0)xx+=(hx(i,k,23)%2?1:-1);if(solid[s*W+xx])put(back,xx,s,RK[0])}}
 const edge=new Uint8Array(W*H);
 for(let s=0;s<H;s++)for(let x=0;x<W;x++){if(!solid[s*W+x])continue;
  for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=s+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;if(solid[ny*W+nx])continue;
   if(inCh(nx,ny)||inCh2(nx,ny)||(ny>=40&&ny<52&&nx>=112&&nx<176))put(back,x,s,RK[0]);else edge[ny*W+nx]=1;
   if(dy===1&&!inCh(nx,ny))edge[ny*W+nx]=1}
  if(!solid[(s-1)*W+x]&&s>0)put(back,x,s,RK[4])}
 for(let i=0;i<W*H;i++)if(edge[i]&&!back[i*4+3])put(back,i%W,(i/W)|0,OUT);
 /* ---- lapisan depan: batu besar & dedaunan ---- */
 const front=layer();
 const boulder=(cx,cy,rx,ry,sd)=>{for(let y=Math.floor(cy-ry-1);y<=cy+ry+1;y++)for(let x=Math.floor(cx-rx-1);x<=cx+rx+1;x++){
   const dx=(x-cx)/rx,dy=(y-cy)/ry,rr=dx*dx+dy*dy,e=1+(hx(x,y,sd)%100/100-.5)*.18;if(rr>e)continue;
   let v=(-dx*.45-dy*.7)*.5+.5+(fbm(x/4,y/4,S0+sd)-.5)*.5,col=RK[cl(Math.floor(v*5),0,4)];
   if(dy>0&&rr>.7*e)col=RK[0];if(dy<-.25&&fbm(x/3,y/3,S0+sd+1)>.5)col=MS[hx(x,y,3)%3];if(rr>.88*e)col=OUT;put(front,x,y,col)}};
 const blob=(cx,cy,rx,ry,sd)=>{for(let y=Math.floor(cy-ry-2);y<=cy+ry+2;y++)for(let x=Math.floor(cx-rx-2);x<=cx+rx+2;x++){
   const dx=(x-cx)/rx,dy=(y-cy)/ry,rr=dx*dx+dy*dy,e=1+(hx(x,y,sd)%100/100-.5)*.34;if(rr>e)continue;
   let v=(-dx*.5-dy*.75)*.5+.5+(hx(x,y,sd+1)%100/100-.5)*.28,k=cl(Math.floor(v*5),0,4);if(rr>.78*e&&dy>-.1)k=0;put(front,x,y,FL[k])}};
 const pine=(x,yb,h,sd)=>{for(let y=yb-6;y<=yb;y++){put(front,x-1,y,TK[1]);put(front,x,y,TK[0])}
  const L=4,seg=(h-8)/L;for(let i=0;i<L;i++){const yt=yb-8-(i+1)*seg+2,yb2=yt+seg+5,hw=8.5-1.9*i;
   for(let y=Math.floor(yt);y<=yb2;y++){const half=(y-yt)/(yb2-yt)*hw+.5;for(let xx=Math.ceil(x-half);xx<=x+half;xx++){const u=(xx-x)/Math.max(1,half);let k=u<-.25?2:u>.55?0:1;if(y>=yb2-1)k=0;if(hx(xx,y,sd)%11===0&&k<2)k++;put(front,xx,y,PN[k])}}}};
 /* batu penjepit air terjun & dasar */
 boulder(108,94,13,11,8);boulder(180,93,14,12,9);boulder(96,128,12,10,1);boulder(114,135,9,7,2);boulder(186,129,13,11,3);boulder(172,136,8,6,4);boulder(78,134,10,7,5);boulder(206,135,9,6,6);
 boulder(52,136,8,5,10);boulder(236,137,9,6,11);boulder(124,143,7,4,12);boulder(166,144,8,4,13);
 /* pohon cemara & semak di puncak */
 for(const[x,h,sd]of[[34,36,1],[72,30,2],[214,34,3],[254,38,4],[16,24,5],[276,24,6]])pine(x,YT[x]+4,h,sd);
 for(const x of[8,24,42,60,80,98,192,208,226,244,262,280]){const r=hx(x,1,31);blob(x,YT[x]+3,8+r%6,6+(r>>3)%5,40+x)}
 for(const x of[112,174]){blob(x,YT[x]+2,7,5,90+x);blob(x+(x<CX?-6:6),YT[x]+7,5,4,95+x)}
 blob(120,62,5,4,101);blob(168,64,5,4,102);blob(60,118,6,4,103);blob(232,112,6,4,104);
 const bk=toCv(back),fr=toCv(front);
 /* ---- air: 8 frame ---- */
 const streak=(f,x,s,seed,spd)=>{const off=hx(x>>1,seed,5)%16,v=(((s-spd*f+off)%16)+16)%16;return v<2?4:v<5?3:v<11?2:1};
 const waterFrame=f=>{const d=layer();
  for(let s=38;s<52;s++){const half=10+(s-38)*1.4;for(let x=Math.ceil(CX-half);x<CX+half;x++){const v=(((x+f+(s&1)*5)%16)+16)%16;let k=v<2?4:v<9?3:2;if(s%3===0&&k===3)k=2;if(x<CX-half+2||x>=CX+half-2)k=1;put(d,x,s,WB[k])}}
  for(let s=52;s<92;s++)for(let x=124;x<164;x++){let k=streak(f,x,s,1,1);const dl=x-124,dr=163-x;if(dl===0)k=0;else if(dl===1)k=Math.min(k,1);else if(dr===0)k=2;else if(dr===1)k=Math.max(k,2);if(s<55)k=Math.max(k,3);put(d,x,s,WB[k])}
  for(let s=92;s<BASE;s++){const h=lowHalf(s),xl=Math.ceil(CX-h),xr=Math.floor(CX+h)-1;for(let x=xl;x<=xr;x++){let k=streak(f,x,s,2,2);const dl=x-xl,dr=xr-x;if(dl===0)k=0;else if(dl===1)k=Math.min(k,1);else if(dr===0)k=2;if(s>BASE-9&&k<3&&hx(x,s,f>>1)%4===0)k=4;if(s<95)k=Math.max(k,3);put(d,x,s,WB[k])}}
  for(let s=70;s<BASE;s++)for(let x=214;x<222;x++){let k=streak(f,x,s,3,1);if(x===214)k=0;else if(x===221)k=2;if(s<73)k=Math.max(k,3);put(d,x,s,WB[k])}
  return d};
 const frames=[];
 for(let f=0;f<16;f++){const c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");g.imageSmoothingEnabled=false;
  g.drawImage(bk,0,0);
  const wc=toCv(waterFrame(f));g.drawImage(wc,0,0);
  const fl=(x,y,w,h,col,a)=>{g.globalAlpha=a==null?1:a;g.fillStyle=col;g.fillRect(x|0,y|0,w,h)};
  for(let x=126;x<162;x+=2)if(hx(x>>1,f>>1,41)%3===0)fl(x,89+hx(x,7,41)%4,2,1,P.w3);                                   /* busa di bibir bawah tingkat atas */
  for(let i=0;i<30;i++){const bx=CX-46+hx(i,1,42)%92,by=BASE-4+hx(i,2,42)%12,r=1+(1+Math.sin((f/16+(hx(i,3,42)%100)/100)*TAU2))*1.5|0;
   fl(bx-r,by,r*2+1,r+1,i%2?P.p3:P.w3);fl(bx-r,by+r+1,r*2+1,1,P.w2,.8)}                                            /* gumpalan busa di kolam */
  for(let j=0;j<3;j++){const ph=((f+j*6)%16)/16,rx=14+ph*42,ry=3+ph*8;for(let a=0;a<TAU2;a+=.1){const x=CX+Math.cos(a)*rx,y=BASE+5+Math.sin(a)*ry;if(y>=BASE-1&&y<H)fl(x,y,1,1,P.w3,.8*(1-ph))}}   /* riak */
  for(let i=0;i<14;i++){const ph=((f+i*6)%16)/16,x=CX+(i-6.5)*6+(hx(i,5,43)%5-2),y=BASE-4-Math.sin(ph*Math.PI)*(6+hx(i,6,43)%8);fl(x,y,1,1,P.w3,.9)}   /* percikan */
  for(let i=0;i<10;i++){const ph=((f+i*2)%16)/16,y=BASE-6-ph*30,x=CX+(hx(i,8,44)%80-40)+Math.sin(ph*6+i)*3;fl(x,y,3,2,"#ffffff",.22*(1-ph))}                  /* kabut */
  for(let i=0;i<6;i++){const ph=((f+i*4)%16)/16;fl(218+hx(i,9,45)%5-2,BASE-3-ph*6,1,1,P.w3,.8*(1-ph))}                   /* percikan air terjun kecil */
  g.globalAlpha=1;g.drawImage(fr,0,0);frames.push(c)}
 return{XC,frames,W,H}}

/* PHASE 36b — ARUS SUNGAI: streak air bergaya sama dengan air terjun (palet w0..w3, kolom 2 px), bergerak ke selatan; cepat di keluaran kolam lalu melambat. */
function makeFlowTex(){const P=A.PAL,mk=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
 /* PHASE 37: streak vertikal 2px bergaya air terjun — kepala terang (w3) di sisi hilir, ekor w2→w1 memudar, sebagian streak gelap (w0) untuk kontras */
 const TH=64,tex=mk(32,TH),g=tex.getContext("2d");
 for(let cx=0;cx<16;cx++)for(let k=0;k<3;k++){
  const y0=(hash(cx,k,SEED+702)%TH+k*21)%TH,len=6+hash(cx,k,SEED+703)%10,kind=hash(cx,k,SEED+704)%4;
  for(let i=0;i<len;i++){const u=(len-1-i)/len;     /* u=0 di ujung bawah (arah aliran) */
   if(kind===3){g.fillStyle=P.w0;g.globalAlpha=.45*(1-u*.5)}
   else{g.fillStyle=u<.22?P.w3:u<.6?P.w2:P.w1;g.globalAlpha=(.95-.5*u)*(kind===0?1:.8)}
   g.fillRect(cx*2,(y0+i)%TH,2,1)}}
 const foam=mk(32,32),f=foam.getContext("2d");
 for(let i=0;i<10;i++){const x=hash(i,5,SEED+710)%28,y=hash(i,6,SEED+710)%30;f.globalAlpha=.95;f.fillStyle=i%2?P.p3:P.w3;f.fillRect(x,y,3,1);f.fillRect(x+1,y+1,3,1);f.globalAlpha=.6;f.fillStyle=P.w2;f.fillRect(x,y+2,3,1)}
 return{tex,foam}}
function flowSpeed(y){return 9+23*Math.exp(-Math.max(0,y-150)/170)}   /* px/dtk: sama dengan kecepatan air terjun di kolam (±32) lalu melambat ke hilir */
function makeRiver(){
 const PAL=A.PAL,m=new Uint8Array(RW*RH);
 for(let y=WFG.Y0;y<RH;y++){const c=rcx(y),h=rhw(y),wl=(vn(y/6,1.7,SEED+301)-.5)*6,wr=(vn(y/6,8.3,SEED+302)-.5)*6;
  const x0=Math.max(0,Math.ceil(c-h+wl-RX0)),x1=Math.min(RW-1,Math.floor(c+h+wr-RX0));for(let x=x0;x<=x1;x++)m[y*RW+x]=1}
 const din=new Uint8Array(RW*RH),dout=new Uint8Array(RW*RH),NB=[[1,0],[-1,0],[0,1],[0,-1]];
 for(let L=1;L<=3;L++)for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const k=y*RW+x,w=m[k]===1,D=w?din:dout;if(D[k])continue;
  for(const[dx,dy]of NB){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=RW||ny>=RH)continue;const nk=ny*RW+nx;
   if(L===1?(m[nk]===1)!==w:D[nk]===L-1){D[k]=L;break}}}
 /* jembatan: rentang tile dek dari lebar air pada baris jalan */
 const br=BRIDGES.map(b=>{let mn=RW,mx=-1;for(let y=b.ty*TS;y<(b.ty+b.th)*TS;y++)for(let x=0;x<RW;x++)if(m[y*RW+x]){if(x<mn)mn=x;if(x>mx)mx=x}
  return{...b,x0:F((RX0+mn-10)/TS),x1:Math.ceil((RX0+mx+11)/TS),y0:b.ty,y1:b.ty+b.th}});
 const onDeck=(px,py)=>br.some(b=>px>=b.x0*TS&&px<b.x1*TS&&py>=b.y0*TS&&py<b.y1*TS);
 /* gambar piksel */
 const cv=document.createElement("canvas");cv.width=RW;cv.height=RH;const c=cv.getContext("2d");c.imageSmoothingEnabled=false;
 const img=c.createImageData(RW,RH),d=img.data;
 const wt=document.createElement("canvas");wt.width=wt.height=TS;const wc=wt.getContext("2d");wc.drawImage(A.get("water",0),0,0);const td=wc.getImageData(0,0,TS,TS).data;
 const C={w0:rgb(PAL.w0),w1:rgb(PAL.w1),w2:rgb(PAL.w2),w3:rgb(PAL.w3),s3:rgb(PAL.d3),s4:rgb(PAL.d4)};
 const put=(k,col)=>{d[k*4]=col[0];d[k*4+1]=col[1];d[k*4+2]=col[2];d[k*4+3]=255};
 for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const k=y*RW+x,h=hash(x,y,SEED+404);
  if(m[k]){const a=din[k];let col;
   if(a===1)col=(h%5)?C.w3:C.w2;else if(a===2)col=(h%3)?C.w2:C.w1;
   else{col=h%11===0?C.w2:h%29===0?C.w0:C.w1}   /* Phase 37: dasar sungai polos berbintik; gerak datang dari lapisan arus */
   put(k,col)}
  else if(dout[k]===1)put(k,C.s4);
  else if(dout[k]===2&&h%7)put(k,C.s3)}
 c.putImageData(img,0,0);
 /* dek jembatan (wall_wood Phase 1 dipakai apa adanya) */
 const wood=A.get("wall_wood",0);
 for(const b of br){
  c.fillStyle="rgba(37,19,26,.38)";
  for(let y=b.y1*TS;y<b.y1*TS+3;y++)for(let x=b.x0*TS;x<b.x1*TS;x++){const kx=x-RX0;if(kx>=0&&kx<RW&&m[y*RW+kx])c.fillRect(kx,y,1,1)}
  for(let ty=b.y0;ty<b.y1;ty++)for(let tx=b.x0;tx<b.x1;tx++)c.drawImage(wood,tx*TS-RX0,ty*TS);
  c.fillStyle=PAL.k0;c.fillRect(b.x0*TS-RX0,b.y0*TS,(b.x1-b.x0)*TS,1);c.fillRect(b.x0*TS-RX0,b.y1*TS-1,(b.x1-b.x0)*TS,1);
  c.fillStyle=PAL.k1;for(const tx of[b.x0,b.x1-1])c.fillRect(tx*TS-RX0+(tx===b.x0?0:TS-2),b.y0*TS,2,(b.y1-b.y0)*TS)}
 /* kilau air (titik animasi ringan, tidak di atas dek) */
 const sx=[],sy=[],sp=[];
 for(let y=4;y<RH-4;y+=3)for(let x=2;x<RW-2;x+=3){const k=y*RW+x;if(m[k]&&din[k]!==1&&hash(x,y,SEED+505)%90<4&&!onDeck(RX0+x,y)){sx.push(RX0+x);sy.push(y);sp.push(hash(x,y,SEED+606)%628/100)}}
 const fm=document.createElement("canvas");fm.width=RW;fm.height=RH;{const g=fm.getContext("2d"),id=g.createImageData(RW,RH),dd=id.data;
  for(let y=WFG.Y0;y<RH;y++)for(let x=0;x<RW;x++){const k=y*RW+x;if(m[k]===1&&din[k]!==1&&!onDeck(RX0+x,y))dd[k*4+3]=255}   /* Phase 37: din=0 = bagian tengah sungai (sebelumnya terlewat oleh din>=2) */g.putImageData(id,0,0)}
 const ft=makeFlowTex();
 return{m,din,dout,cv,flow:{mask:fm,tex:ft.tex,foam:ft.foam,tmp:null,pt:null,pf:null},bridges:br,shimmer:{x:Int16Array.from(sx),y:Int16Array.from(sy),p:Float32Array.from(sp),n:sx.length}}}
function paintChunk(cv,cx,cy,DEC){
 const c=cv.getContext("2d"),ox=cx*256,oy=cy*256;
 if(RIV){const sx=Math.max(ox,RX0),ex=Math.min(ox+256,RX0+RW),hh=Math.min(256,RH-oy);if(ex>sx&&hh>0)c.drawImage(RIV.cv,sx-RX0,oy,ex-sx,hh,sx-ox,0,ex-sx,hh)}
 const l=DEC.get(cx+","+cy);if(l)for(const d of l)c.drawImage(d.img,d.x-ox,d.y-oy)}
function hookChunks(map,DEC){const orig=map._chunk;map._chunk=function(cx,cy){const c0=this.chunks.get(cx+","+cy),fresh=!c0||c0.dirty,cv=orig.call(this,cx,cy);if(fresh)paintChunk(cv,cx,cy,DEC);return cv}}
/* PHASE 38 — OPTIMASI ARUS SUNGAI (anti-drop FPS).
   Sebelumnya tiap frame: ~4 lapisan × (tinggi layar/4) fillRect berpola + alpha berubah + komposit penuh → berat di HP saat sungai terlihat.
   Sekarang: (1) tiap lapisan = 1 fillRect pola + 1 destination-in dengan kolom gradien alpha (1×RH, prabuat) — dari ±280 operasi jadi ±15;
   (2) hasil arus di-CACHE di ruang dunia (dengan margin) dan hanya dirender ulang pada laju animasi 24 Hz (turun ke 12 Hz otomatis bila frame lambat);
   frame di antaranya cukup 1 drawImage dari cache, jadi kamera/pemain bergerak tetap mulus;
   (3) laju arus tetap sama (px/dtk per lapisan) → air tetap "meluncur" mulus, tidak lambat/patah;
   (4) kilau air memakai pencarian biner pada y (titik terurut) + batch warna, bukan menyisir semua titik tiap frame. */
const FLOW_HI=24,FLOW_LO=12,FLOW_MARGIN=16;
function flowCol(fn){const cv=document.createElement("canvas");cv.width=1;cv.height=RH;const g=cv.getContext("2d"),id=g.createImageData(1,RH),d=id.data;
 for(let y=0;y<RH;y++){d[y*4+3]=Math.round(Math.max(0,Math.min(1,fn(y)))*255)}g.putImageData(id,0,0);return cv}
function flowInit(Fw){
 const wA=y=>Math.exp(-Math.max(0,y-150)/150);
 Fw.g1=flowCol(y=>.9*(1-wA(y)*.7));                       /* lapisan lambat (hilir) */
 Fw.g3=flowCol(y=>.95*wA(y));                             /* lapisan cepat (dekat kolam) */
 Fw.gf=flowCol(y=>y<420?Math.max(0,1-(y-150)/270):0);     /* busa memudar ke hilir */
 Fw.lay=document.createElement("canvas");Fw.acc=document.createElement("canvas");
 Fw.cx=Fw.cy=Fw.cw=Fw.ch=0;Fw.tq=-1;Fw.rate=FLOW_HI;Fw.dtE=1/60;Fw.lastT=0;Fw.ok=true}
function flowSize(Fw,w,h){
 if(Fw.lay.width<w||Fw.lay.height<h){const W=Math.max(w,Fw.lay.width),H=Math.max(h,Fw.lay.height);
  Fw.lay.width=Fw.acc.width=W;Fw.lay.height=Fw.acc.height=H;
  Fw.lg=Fw.lay.getContext("2d");Fw.ag=Fw.acc.getContext("2d");Fw.lg.imageSmoothingEnabled=false;Fw.ag.imageSmoothingEnabled=false;
  Fw.pt=Fw.lg.createPattern(Fw.tex,"repeat");Fw.pf=Fw.lg.createPattern(Fw.foam,"repeat");Fw.tq=-1}}
function flowRender(Fw,rx0,ry0,w,h,tt){
 flowSize(Fw,w,h);const lg=Fw.lg,ag=Fw.ag,tx=-(rx0&31);
 ag.setTransform(1,0,0,1,0,0);ag.globalCompositeOperation="source-over";ag.globalAlpha=1;ag.clearRect(0,0,w,h);
 /* tiap lapisan bergeser KAKU (satu offset) → tidak ada robekan; kecepatan beda antar-lapisan = paralaks arus */
 const layer=(pat,sp,xs,gr,al)=>{const ty=Math.floor(tt*sp)-ry0;
  lg.setTransform(1,0,0,1,0,0);lg.globalCompositeOperation="source-over";lg.globalAlpha=1;lg.clearRect(0,0,w,h);
  lg.setTransform(1,0,0,1,tx+xs,ty);lg.fillStyle=pat;lg.fillRect(-(tx+xs),-ty,w,h);
  lg.setTransform(1,0,0,1,0,0);
  if(gr){lg.globalCompositeOperation="destination-in";lg.drawImage(gr,0,ry0,1,h,0,0,w,h);lg.globalCompositeOperation="source-over"}
  ag.globalAlpha=al;ag.drawImage(Fw.lay,0,0,w,h,0,0,w,h)};
 layer(Fw.pt,13,11,Fw.g1,1);       /* lambat */
 layer(Fw.pt,22,17,null,.55);      /* menengah */
 layer(Fw.pt,36,0,Fw.g3,1);        /* cepat */
 layer(Fw.pf,29,5,Fw.gf,1);        /* busa */
 ag.globalAlpha=1;ag.globalCompositeOperation="destination-in";ag.drawImage(Fw.mask,rx0-RX0,ry0,w,h,0,0,w,h);ag.globalCompositeOperation="source-over";
 Fw.cx=rx0;Fw.cy=ry0;Fw.cw=w;Fw.ch=h}
function flowDraw(c,ox,oy,vw,vh,t){const Fw=RIV.flow;if(!Fw)return;
 const x0=Math.max(ox,RX0),x1=Math.min(ox+vw,RX0+RW),y0=Math.max(oy,WFG.Y0),y1=Math.min(oy+vh,RH),w=x1-x0,h=y1-y0;if(w<=0||h<=0)return;
 if(!Fw.lay)flowInit(Fw);
 /* adaptif: pantau waktu antar-frame; lambat → turunkan laju render arus (hysteresis), pulih bila lancar */
 const now=performance.now();if(Fw.lastT){const d=Math.min(.25,(now-Fw.lastT)/1000);Fw.dtE+=(d-Fw.dtE)*.08;Fw.rate=Fw.rate===FLOW_HI?(Fw.dtE>.026?FLOW_LO:FLOW_HI):(Fw.dtE<.019?FLOW_HI:FLOW_LO)}Fw.lastT=now;
 const tq=Math.floor(t*Fw.rate),inside=x0>=Fw.cx&&x1<=Fw.cx+Fw.cw&&y0>=Fw.cy&&y1<=Fw.cy+Fw.ch;
 if(tq!==Fw.tq||!inside){
  const rx0=Math.max(RX0,x0-FLOW_MARGIN),rx1=Math.min(RX0+RW,x1+FLOW_MARGIN),ry0=Math.max(WFG.Y0,y0-FLOW_MARGIN),ry1=Math.min(RH,y1+FLOW_MARGIN);
  flowRender(Fw,rx0,ry0,rx1-rx0,ry1-ry0,tq/Fw.rate);Fw.tq=tq}
 c.drawImage(Fw.acc,x0-Fw.cx,y0-Fw.cy,w,h,x0-ox,y0-oy,w,h)}
function shimmerDraw(c,ox,oy,vw,vh,t){
 if(!RIV)return;const S=RIV.shimmer;if(ox+vw<RX0||ox>RX0+RW)return;flowDraw(c,ox,oy,vw,vh,t);
 /* titik kilau terurut menurut y → cari batas atas dengan pencarian biner, berhenti begitu lewat bawah layar */
 let lo=0,hi=S.n;while(lo<hi){const m=(lo+hi)>>1;if(S.y[m]<oy)lo=m+1;else hi=m}
 let bright=null,mid=null;
 for(let k=lo;k<S.n;k++){const y=S.y[k]-oy;if(y>vh)break;const x=S.x[k]-ox;if(x<0||x>vw)continue;const s=Math.sin(t*2.2+S.p[k]);
  if(s>.8){(bright||(bright=[])).push(x,y)}else if(s>.55){(mid||(mid=[])).push(x,y)}}
 if(mid){c.fillStyle="#7cc4f0";c.beginPath();for(let i=0;i<mid.length;i+=2)c.rect(mid[i],mid[i+1],2,1);c.fill()}
 if(bright){c.fillStyle="#d6f1ff";c.beginPath();for(let i=0;i<bright.length;i+=2)c.rect(bright[i],bright[i+1],2,1);c.fill()}}

/* ================= LAYOUT (dibuat sekali, deterministik) ================= */
let L=null;
function buildLayout(){
 const map=T.createMap(MW,MH,GRASS,SEED),D=map.data,DEC=new Map();hookChunks(map,DEC);
 const used=new Uint8Array(MW*MH),nat=new Uint8Array(MW*MH).fill(1);       /* used = tile terpakai (tanpa flora acak); nat = boleh dipakai noise alam */
 const inb=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH;
 const ter=(x,y,t)=>{if(inb(x,y))D[y*MW+x]=t};
 const mark=(x,y,w,h)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(inb(i,j)){used[j*MW+i]=1;nat[j*MW+i]=0}};
 const rect=(x,y,w,h,t,u)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)ter(i,j,t);if(u!==false)mark(x,y,w,h)};
 const circ=(cx,cy,r,t,u)=>{for(let j=F(cy-r);j<=cy+r;j++)for(let i=F(cx-r);i<=cx+r;i++)if((i+.5-cx)**2+(j+.5-cy)**2<=r*r){ter(i,j,t);if(u!==false&&inb(i,j)){used[j*MW+i]=1;nat[j*MW+i]=0}}};
 const O=[],blk=new Uint8Array(CW*CHh);
 const blockPx=(x0,y0,x1,y1)=>{const a=Math.max(0,F(x0/CELL)),b=Math.max(0,F(y0/CELL)),c=Math.min(CW-1,F((x1-.001)/CELL)),d=Math.min(CHh-1,F((y1-.001)/CELL));
  for(let j=b;j<=d;j++)for(let i=a;i<=c;i++)blk[j*CW+i]=1};
 /* properti: (x,y) = tengah-bawah dalam satuan tile (boleh pecahan) */
 const P=(n,x,y,o)=>{o=o||{};const d=info(n);if(!d)return null;const px=x*TS,py=y*TS,fp=o.block===false?null:FP[n];
  if(RIV&&!o.water&&(wetAt(px,py-1)||wetAt(px-(FP[n]?FP[n][0]/2:0),py-1)||wetAt(px+(FP[n]?FP[n][0]/2:0),py-1)))return null;
  const ob={n,x:px,y:py,w:d.w,h:d.h,anim:d.frames>1,fl:!!o.flip};O.push(ob);
  if(fp)blockPx(px-fp[0]/2,py-fp[1],px+fp[0]/2,py);return ob};
 const PT=(n,i,j,o)=>P(n,i+.5,j+1,o);                                   /* di sel tile (i,j) */
 /* ---- 1) alam: noise tanah/pasir/batu hanya di pinggiran ---- */
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const e=fbm(x/8,y/8,SEED+11),m=fbm(x/7,y/7,SEED+77);let t=GRASS;
  if(e>.67)t=STONE;else if(e<.29&&(x>66||y>60))t=SAND;else if(m<.33)t=DIRT;D[y*MW+x]=t}
 /* ---- 2) zona bersih di dalam kota: rumput polos (noise tidak dipakai) ---- */
 for(const z of[ZONES[0],ZONES[1],ZONES[2]])for(let y=z.y;y<z.y+z.h;y++)for(let x=z.x;x<z.x+z.w;x++)D[y*MW+x]=GRASS;
 /* ---- 3) jalan & ruang terbuka ---- */
 const roads=[];
 const road=(id,name,x,y,w,h,t)=>{rect(x,y,w,h,t===undefined?ROAD:t);roads.push({id,name,x,y,w,h,t:t===undefined?ROAD:t})};
 road("main","Jalan Utama (barat–timur)",0,40,MW,4);
 road("avenue","Jalan Raya Selatan",54,44,4,23);
 road("farm_lane","Jalan Pertanian",4,66,104,2);
 road("niaga","Jalan Niaga",8,52,100,2);
 road("l1","Lorong Utara Pemukiman",8,30,39,2);
 road("v4","Lorong Warga",20,30,2,38);
 road("w_lane","Lorong Barat Balai",45,22,2,19);
 road("e_lane","Lorong Timur Balai",66,22,2,19);
 road("back","Jalan Belakang Balai",45,22,23,2);
 road("hall_court","Pelataran Balai Kota",47,32,19,3);
 road("portal_plaza","Plaza Portal",48,17,16,5);
 road("market","Pasar (alun-alun komersial)",76,44,30,8);
 road("guard_s","Jalan Pos Selatan",55,68,2,5);
 circ(56,42,9.5,ROAD);roads.push({id:"plaza",name:"Plaza Pusat (air mancur)",circle:[56,42,9.5]});
 /* jalan tanah (pinggiran) */
 road("farm_n","Jalan Ladang Utara",8,20,38,2,DIRT);road("farm_n2","Lorong Ladang",8,20,2,10,DIRT);
 road("trail_a","Jalur Hutan Timur",66,15,2,7,DIRT);road("trail_b","Jalur Hutan Timur",66,15,24,2,DIRT);
 /* PHASE 53: jalur Hutan Dalam (selatan; peta diperpanjang ke 100 tile) */
 road("deep_a","Jalur Hutan Dalam",60,76,3,12,DIRT);road("deep_b","Jalur Hutan Dalam",8,86,96,2,DIRT);road("deep_c","Jalur Hutan Dalam",22,80,2,14,DIRT);road("deep_d","Jalur Hutan Dalam",46,80,2,14,DIRT);road("deep_e","Jalur Hutan Dalam",88,78,2,16,DIRT);road("deep_f","Jalur Hutan Dalam",30,92,36,2,DIRT);
 circ(93,16,5,DIRT);mark(88,11,11,11);roads.push({id:"clearing",name:"Lahan Kosong NE (cadangan kamp)",circle:[93,16,5]});
 /* ---- 4) bangunan ---- */
 const bc={},bcv=(o)=>{const k=JSON.stringify(o);return bc[k]||(bc[k]=A.building(o))};
 const B=[];
 const bld=(type,bx,by,spec,id,zone,yard)=>{
  const cv=spec.cv||bcv(spec),W=cv.width,H=cv.height,x0=bx*TS-W/2,px=bx*TS,py=by*TS;
  const ob={n:null,cv,x:px,y:py,w:W,h:H,anim:false};O.push(ob);blockPx(x0+4,py-H,x0+W-4,py);
  const dw={wood:16,double:32,big:32,portal:32}[spec.door]||16;
  /* tanah di depan pintu */
  const tx0=F((px-W/2)/TS),tx1=Math.ceil((px+W/2)/TS);
  rect(tx0,by,tx1-tx0,2,yard===DIRT?DIRT:ROAD);
  mark(F((px-W/2)/TS),F((py-H)/TS)-1,tx1-tx0+1,Math.ceil(H/TS)+1);
  const b={id,type,name:BNAME[type],zone:ZONES[zone].id,x:px,y:py,w:W,h:H,tile:{x:F(x0/TS),y:F((py-H)/TS),w:Math.ceil(W/TS),h:Math.ceil(H/TS)},
   footprint:{x:x0+4,y:py-H,w:W-8,h:H},entrance:{x:px,y:py+10,w:dw,h:12},front:{x:tx0,y:by,w:tx1-tx0,h:2}};
  B.push(b);
  if(spec.chimney){const cx=x0+W-24+4,cy=py-H+Math.max(0,spec.roofH*16-30)+2;O.push({n:"smoke",x:cx,y:cy+1,w:16,h:16,anim:true,yb:py+.5})}
  if(type==="portal")O.push({n:"portal_aura",x:px,y:py+20,w:72,h:72,anim:true,yb:py+.5});   /* PHASE 6: aura gerbang portal (4 frame, di-bake sekali) */
  return b};
 /* pusat kota */
 bld("hall",56,32,BSPEC.hall,"hall",0);
 bld("portal",56,17,BSPEC.portal,"portal",0);
 bld("hero",41,38,BSPEC.hero,"hero",0);
 /* komersial */
 bld("shop",80,38,BSPEC.shop,"shop",1);bld("forge",90,38,BSPEC.forge,"forge",1);bld("pet",101,38,BSPEC.pet,"pet",1);
 bld("tavern",84,64,BSPEC.tavern,"tavern",1);
 /* pemukiman: 4 baris rumah */
 let hn=0;const hx=[9,16,26,33];
 for(const by of[28,38,50,64])for(let i=0;i<hx.length;i++){const hv=hash(hx[i],by,SEED);const big=(hv&1)===1;
  const spec={w:big?5:4,wallH:big?3:2,roofH:2,roof:HROOF[(hv>>2)&3],wall:HWALL[(hv>>4)&3],door:"wood",win:HWIN[(hv>>6)&3],wins:2,planter:(hv>>8&1)===1,chimney:(hv>>9&3)>0,ext:"house",num:hn+1};
  bld("house",hx[i]+(big?0:0),by,spec,"house_"+(++hn),2,DIRT)}
 /* UNDERGROUND: goa tambang di timur laut, menempel pada lahan kosong Jalur Hutan Timur (interior: maps/underground.js) */
 {const UGm=window.__undergroundMine,cvC=UGm&&UGm.exterior&&UGm.exterior();
  if(cvC){road("mine_path","Jalur Tambang",92,13,8,2,DIRT);bld("cave",100,12,{cv:cvC,door:"double"},"cave",3,DIRT)}}
 /* ---- 4b) PHASE 4: sungai, jembatan, rapikan jalan (layout bangunan/jalan/zona tidak berubah) ---- */
 if(!RIV)RIV=makeRiver();
 const RB=RIV.bridges;
 let tidy=0;
 {const NB4=[[1,0],[-1,0],[0,1],[0,-1]],seen=new Uint8Array(MW*MH);
  for(let pass=0;pass<2;pass++)for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){const k=y*MW+x;if(D[k]===ROAD||used[k])continue;
   if((D[k-1]===ROAD)+(D[k+1]===ROAD)+(D[k-MW]===ROAD)+(D[k+MW]===ROAD)>=3){D[k]=ROAD;mark(x,y,1,1);tidy++}}      /* lekukan 1 tile di tepi jalan */
  for(let s0=0;s0<MW*MH;s0++){if(seen[s0]||D[s0]===ROAD)continue;const comp=[s0];seen[s0]=1;
   for(let h=0;h<comp.length;h++){const k=comp[h],x=k%MW,y=(k/MW)|0;for(const[dx,dy]of NB4){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=MW||ny>=MH)continue;const nk=ny*MW+nx;if(!seen[nk]&&D[nk]!==ROAD){seen[nk]=1;comp.push(nk)}}}
   if(comp.length>30||comp.some(k=>used[k]||k%MW<2||k%MW>MW-3||((k/MW)|0)<2||((k/MW)|0)>MH-3))continue;           /* pulau rumput kecil yang terkurung jalan -> jadi jalan */
   for(const k of comp){D[k]=ROAD;mark(k%MW,(k/MW)|0,1,1)}tidy+=comp.length}}
 /* sungai: collision per sel 4 px, jembatan = dek bebas; tile sungai ditandai terpakai */
 for(let cj=0;cj<CHh;cj++)for(let ci=RX0/CELL;ci<(RX0+RW)/CELL;ci++){let w=0;
  for(let b=0;b<CELL&&!w;b++)for(let a=0;a<CELL;a++)if(RIV.m[(cj*CELL+b)*RW+ci*CELL+a-RX0]){w=1;break}
  if(w)blk[cj*CW+ci]=1}
 for(let j=0;j<MH;j++)for(let i=RX0/TS;i<(RX0+RW)/TS;i++){let u=0;for(let b=0;b<TS&&!u;b++)for(let a=0;a<TS;a++){const k=(j*TS+b)*RW+i*TS+a-RX0;if(RIV.m[k]||RIV.dout[k]){u=1;break}}if(u){used[j*MW+i]=1;nat[j*MW+i]=0}}
 for(const b of RB){for(let cj=b.y0*TS/CELL;cj<b.y1*TS/CELL;cj++)for(let ci=b.x0*TS/CELL;ci<b.x1*TS/CELL;ci++)blk[cj*CW+ci]=0;
  mark(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0)}
 /* pagar jembatan (fence_h/fence_post Phase 1) */
 for(const b of RB){for(let i=b.x0;i<b.x1;i++){P("fence_h",i+.5,b.y0+.28,{water:true,block:false});P("fence_h",i+.5,b.y1+.28,{water:true,block:false})}
  blockPx(b.x0*TS,b.y0*TS-4,b.x1*TS,b.y0*TS);blockPx(b.x0*TS,b.y1*TS,b.x1*TS,b.y1*TS+4);                 /* pagar = strip 4 px tepat di tepi dek */
  for(const px of[b.x0+.25,b.x1-.25])for(const py of[b.y0+.3,b.y1+.3])P("fence_post",px,py,{water:true,block:false})}
 /* ---- 5) alun-alun, taman, dekor ---- */
 const stalls=[[78,46.5],[82,46.5],[86,46.5],[98,46.5],[102,46.5]];
 for(const[sx,sy]of stalls)P("market_stall",sx,sy+1.5);
 P("market_stall",80,50.5);P("market_stall",100,50.5);
 P("fountain",56,43.6);
 for(let k=0;k<8;k++){const a=k*TAU/8+TAU/16,rx=56+Math.cos(a)*6.8,ry=42.2+Math.sin(a)*6.4;if(k%2===0)P("lamp_post",rx,ry+.6);else P("bench",rx,ry+.7,{flip:Math.cos(a)>0})}
 for(const[fx,fy]of[[52.5,36],[59.5,36],[52.5,48.2],[59.5,48.2]])P("flowerbed",fx,fy);
 P("banner_pole",50,34.8);P("banner_pole",62,34.8);
 for(const[lx,ly]of[[47.5,34.8],[64.5,34.8]])P("lamp_post",lx,ly);
 /* plaza portal */
 P("banner_pole",51,21);P("banner_pole",61,21);P("stone_lantern",49.5,21);P("stone_lantern",62.5,21);
 /* taman utara (di belakang balai kota) */
 for(const[bx,by]of[[47,14],[65,14],[47,19],[65,19]])P("bench",bx,by+.5);
 for(const[fx,fy]of[[46,12.5],[48,12.5],[64,12.5],[66,12.5],[46,16],[66,16]])PT("flowerbed",fx|0,fy|0);
 for(const[tx,ty]of[[45,13],[68,13],[44,18],[69,18],[47,24.6],[65,24.6]])P(hash(tx,ty,3)&1?"tree_oak":"tree_pine",tx,ty);
 for(const[lx,ly]of[[50,13],[62,13],[44.8,21.8],[67.2,21.8]])P("lamp_post",lx,ly);
 /* halaman balai (lawn sisi) */
 for(const[bx,by]of[[49,28],[63,28],[49,31],[63,31]])P("bush",bx,by);
 for(const[lx,ly]of[[48.6,26],[63.4,26]])P("lamp_post",lx,ly);
 P("bench",49,29.8);P("bench",63,29.8);
 for(const[tx,ty]of[[40,25],[70,25],[39,30],[71,30]])P(hash(tx,ty,5)&1?"tree_oak":"tree_pine",tx,ty);
 /* lampu jalan utama + rambu */
 for(let x=10;x<MW-8;x+=8){if(x>46&&x<66)continue;P("lamp_post",x+.5,39.9);P("lamp_post",x+4.5,44.9,{block:true})}
 P("signpost",44.2,39.9);P("signpost",67.8,39.9);P("signpost",53.3,52.9);P("signpost",19.5,39.9);
 /* ---- 6) pemukiman: pagar semak antar baris, sumur & taman warga, kebun ---- */
 for(let x=7;x<36;x++){const ln=x>=20&&x<22;if(!ln){PT("bush",x,32,{block:true});PT("bush",x,44)}}
 P("well",28,57);P("bench",24,56.6);P("bench",32,56.6);P("potted_plant",30.4,54.9);P("potted_plant",25.8,54.9);
 for(const[fx,fy]of[[22,58],[34,58],[22,54],[34,54]])PT("flowerbed",fx,fy);
 P("lamp_post",23,58.2);P("lamp_post",33,58.2);
 for(let i=0;i<4;i++)P("mailbox",hx[i]+3.3,28.4+0);
 /* ladang utara (pinggiran): petak tanah + pagar + orang-orangan */
 const plot=(x,y,w,h)=>{rect(x,y,w,h,DIRT);for(let i=x-1;i<=x+w;i++){PT("fence_h",i,y-1);PT("fence_h",i,y+h)}for(let j=y;j<y+h;j++){PT("fence_v",x-1,j);PT("fence_v",x+w,j)}
  P("scarecrow",x+w/2,y+h/2+1);P("haystack",x+1.5,y+h-.2);P("haystack",x+w-1.5,y+h-.2)};
 plot(12,9,8,5);plot(23,9,8,5);plot(34,9,7,5);
 plot(10,70,8,4);plot(22,70,8,4);plot(33,70,8,3);
 P("woodpile",8,17.4);P("woodpile",8.9,17.4);P("barrel",43,17.5);P("crate",44,17.6);P("cart",11.5,18.2);
 /* ---- 7) komersial: pasar, halaman tavern, gudang, forge ---- */
 P("woodpile",94,38.5);P("anvil",95.1,38.5);P("forge",96.35,38.4);P("barrel",84.7,38.5);P("crate",85.6,38.5);P("sacks",75.8,38.5);
 for(const[tx,ty]of[[78,65.4],[81,65.4],[88,65.4],[91,65.4]]){P("table_out",tx,ty);}
 P("barrel",90.5,63.8);P("crate",91.5,63.9);P("lamp_post",79.5,65.4);P("lamp_post",89.5,65.4);P("potted_plant",81.3,64.9);
 for(const[bx,by]of[[78,55.5],[80,55.8],[94,55.5],[98,55.9],[101,55.5]])P(["barrel","crate","sacks","barrel","crate"][F(bx)%5],bx,by);
 P("cart",90,57);P("cart",84,56.8);P("haystack",103,57);P("haystack",104.2,57.3);
 for(let x=76;x<106;x+=6)P("lamp_post",x+.5,51.9);
 /* ---- 8) pinggiran: pos jaga, karavan, kuari, kamp cadangan ---- */
 /* gerbang barat/timur (tertutup) */
 for(const gx of[5,MW-6]){for(let j=39;j<=43;j++)PT("fence_v",gx,j);PT("fence_post",gx,38);PT("fence_post",gx,44);
  P("campfire",gx+(gx<MW/2?-1.5:1.5),38.3);P("banner_pole",gx+(gx<MW/2?-1.5:1.5),44.5);P("signpost",gx+(gx<MW/2?2.2:-2.2),39.8)}
  /* pos jaga selatan */
 rect(52,71,8,4,DIRT);P("campfire",56,73);P("barrel",53,72.4);P("crate",59.2,72.4);P("banner_pole",54,74.2);P("banner_pole",58,74.2);
 /* karavan tenggara */
 circ(92,72,6,SAND);P("cart",88,72.6);P("cart",96,73);P("sacks",91,71.6);P("campfire",92,73.4);P("bench",93.8,74);P("haystack",86,74);
 /* kuari timur laut */
 circ(101,9,4.2,STONE);for(const[rx,ry,rn]of[[98,10,"rock_l"],[102,8,"rock_m"],[104,11,"rock_l"],[99,7,"rock_s"],[105,8,"rock_m"]])P(rn,rx,ry);
 /* kamp cadangan (hanya dekor: tidak ada bandit) */
 P("campfire",93,16.4);P("stump",90,17.6);P("stump",96,17.2);P("woodpile",91,14.6);P("crate",95.4,14.5);P("barrel",96.6,15);
 /* ---- 11) titik terbuka untuk NPC/aktivitas (hanya data; tidak ada NPC) ---- */
 const S=(id,name,kind,x,y,w,h)=>({id,name,kind,zone:ZONES[zoneOf(F(x+w/2),F(y+h/2))].id,x,y,w,h});
 const SPOTS=[
  S("plaza_n","Plaza Pusat — sisi utara","plaza",50,34,12,3),S("plaza_w","Plaza Pusat — sisi barat","plaza",46.5,38,3,6),S("plaza_e","Plaza Pusat — sisi timur","plaza",63,38,3,6),S("plaza_s","Plaza Pusat — sisi selatan","plaza",50,47,12,3),
  S("hall_court","Pelataran Balai Kota","court",49,32.2,15,2.4),S("portal_plaza","Plaza Portal","court",50,18,12,3),
  S("park_w","Taman Utara (barat)","park",45.5,12.5,5,4),S("park_e","Taman Utara (timur)","park",62.5,12.5,5,4),
  S("market_sq","Pasar (tengah)","market",84,45,14,6),S("market_e","Pasar (timur)","market",90,44.3,6,3),
  S("tavern_yard","Halaman Tavern","yard",76,66,8,1.5),S("tavern_yard_e","Halaman Tavern (timur)","yard",92,66,10,1.5),
  S("well_sq","Alun-alun Sumur Warga","square",23,55,10,3),S("res_lane_n","Lorong Warga Utara","lane",24,30,14,2),
  S("farm_n","Ladang Utara","farm",9,15,30,3),S("farm_s","Ladang Selatan","farm",9,66,6,2),
  S("guard_gw","Pos Jaga Gerbang Barat","guard",6,40,4,4),S("guard_ge","Pos Jaga Gerbang Timur","guard",MW-10,40,4,4),S("guard_s","Pos Jaga Selatan","guard",52,71,8,2),
  S("caravan","Perhentian Karavan","camp",87,69,10,3),S("camp_reserved","Lahan Kosong NE (cadangan kamp bandit; belum aktif)","camp",89,13,8,5)];
 /* ---- 8b) PHASE 4: lingkungan — area hijau, tepi sungai, dekor jalan (hanya aset Phase 1) ---- */
 const GREENS=[
  {id:"riverside",name:"Taman Tepi Sungai",x:70,y:21,w:10,h:17,col:"#5cbf6a"},
  {id:"meadow",name:"Padang Bunga Timur",x:80,y:19,w:26,h:14,col:"#e58aa8"},
  {id:"orchard",name:"Kebun Buah Selatan",x:59,y:55,w:9,h:10,col:"#d4453b"},
  {id:"garden",name:"Taman Warga Selatan",x:36,y:55,w:17,h:10,col:"#8fd35e"}];
 /* kc = tile yang harus tetap bebas: jalan, pelataran pintu, titik terbuka NPC, jembatan */
 const kc=new Uint8Array(MW*MH);
 const kcRect=(x,y,w,h)=>{for(let j=Math.max(0,F(y));j<Math.min(MH,Math.ceil(y+h));j++)for(let i=Math.max(0,F(x));i<Math.min(MW,Math.ceil(x+w));i++)kc[j*MW+i]=1};
 for(const r of roads){if(r.circle){const[cx,cy,rr]=r.circle;for(let j=F(cy-rr)-1;j<=cy+rr+1;j++)for(let i=F(cx-rr)-1;i<=cx+rr+1;i++)if(inb(i,j)&&(i+.5-cx)**2+(j+.5-cy)**2<=(rr+.6)**2)kc[j*MW+i]=1}else kcRect(r.x,r.y,r.w,r.h)}
 for(const b of B)kcRect(b.front.x-1,b.front.y,b.front.w+2,5);
 for(const s of SPOTS)kcRect(s.x,s.y,s.w,s.h);
 for(const b of RB)kcRect(b.x0-1,b.y0-1,b.x1-b.x0+2,b.y1-b.y0+2);
 const wetRect=(x0,y0,x1,y1)=>wetAt(x0,y0)||wetAt(x1,y0)||wetAt(x0,y1)||wetAt(x1,y1)||wetAt((x0+x1)/2,(y0+y1)/2);
 const okProp=(x,y,fp)=>{const px=x*TS,py=y*TS,hw=fp[0]/2,h=fp[1];
  if(px-hw<BAND*TS||px+hw>(MW-BAND)*TS||py-h<BAND*TS||py>(MH-BAND)*TS)return false;
  if(wetRect(px-hw-3,py-h-3,px+hw+3,py+3))return false;
  for(let j=F((py-h)/TS);j<=F((py-.01)/TS);j++)for(let i=F((px-hw)/TS);i<=F((px+hw-.01)/TS);i++){const k=j*MW+i;if(used[k]||kc[k])return false}
  for(let j=F((py-h)/CELL);j<=F((py-.01)/CELL);j++)for(let i=F((px-hw)/CELL);i<=F((px+hw-.01)/CELL);i++)if(blk[j*CW+i])return false;
  return true};
 let np=0;
 const place=(n,x,y,o)=>{if(!okProp(x,y,FP[n]||[8,6]))return null;const ob=P(n,x,y,o);if(ob){ob.p4=1;np++}return ob};
 const placeT=(n,i,j,o)=>place(n,i+.5,j+1,o);
 const TR=[],LP=[];for(const o of O){if(o.n==="tree_oak"||o.n==="tree_pine")TR.push(o.x/TS,o.y/TS);if(o.n==="lamp_post")LP.push(o.x/TS,o.y/TS)}
 const farFrom=(arr,x,y,d)=>{for(let k=0;k<arr.length;k+=2)if(Math.abs(arr[k]-x)<d&&Math.abs(arr[k+1]-y)<d)return false;return true};
 const treeAt=(x,y,kind,gap)=>{
  if(!okProp(x,y,[10,6]))return false;
  for(let j=F(y-2.4);j<=F(y-.01);j++)for(let i=F(x-1);i<=F(x+1);i++){if(i<0||j<0||i>=MW||j>=MH)return false;const k=j*MW+i;if(kc[k]||D[k]===ROAD||D[k]===DIRT&&used[k])return false}
  for(const b of B)if(x*TS>b.x-b.w/2-18&&x*TS<b.x+b.w/2+18&&y*TS>b.y-6&&y*TS<b.y+46)return false;      /* jangan menutupi bangunan / pintu */
  if(!farFrom(TR,x,y,gap||2.4))return false;
  const ob=P(kind,x,y);if(!ob)return false;ob.p4=1;np++;TR.push(x,y);return true};
 const lampAt=(x,y,d)=>{if(!farFrom(LP,x,y,d||5))return false;const ob=place("lamp_post",x,y);if(ob)LP.push(x,y);return !!ob};
 const hv=(i,j,s)=>hash(i,j,SEED+s);
 /* decal bunga & rumput: di-bake ke chunk terrain (tanpa objek, tanpa biaya per frame) */
 const FL=["flowers_white","flowers_pink","flowers_blue"].map(n=>A.get(n,0)),TUFT=A.get("grass_tuft",0);let nd=0;
 const FLS=[];window.__natureFlowers=FLS;const addDecal=(img,x,y)=>{if(!img)return;nd++;if(FL.includes(img))FLS.push(x+8,y+12);for(let cy=F(y/256);cy<=F((y+15)/256);cy++)for(let cx=F(x/256);cx<=F((x+15)/256);cx++){const k=cx+","+cy;let l=DEC.get(k);if(!l)DEC.set(k,l=[]);l.push({img,x,y})}};
 const flowerOK=(i,j)=>{if(i<BAND||j<BAND||i>=MW-BAND||j>=MH-BAND)return false;
  for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const k=(j+b)*MW+i+a;if(D[k]!==GRASS||used[k]||kc[k])return false}
  return !wetRect(i*TS-4,j*TS-4,i*TS+20,j*TS+20)};
 const flowers=(g,thr,gain,off)=>{for(let j=g.y;j<g.y+g.h;j++)for(let i=g.x;i<g.x+g.w;i++){if(!flowerOK(i,j))continue;const h=hv(i,j,off+1),n=fbm(i/4.5,j/4.5,SEED+off)+((h&255)/255-.5)*gain;
   if(n<thr)continue;const t=(h>>8)%3;addDecal(FL[t],i*TS+((h>>12)&7)-3,j*TS+((h>>16)&7)-3);if((h>>20)&1)addDecal(FL[(t+1)%3],i*TS+((h>>22)&7)-3,j*TS+((h>>25)&7)-3)}};
 const tufts=(g,p,off)=>{for(let j=g.y;j<g.y+g.h;j++)for(let i=g.x;i<g.x+g.w;i++){if(!flowerOK(i,j))continue;if((hv(i,j,off)&255)/255<p)addDecal(TUFT,i*TS+(hv(i,j,off+3)&7)-3,j*TS+(hv(i,j,off+4)&7)-3)}};
 const grove=(g,step,p0,off,thr,gap)=>{for(let j=g.y;j<g.y+g.h;j+=step)for(let i=g.x;i<g.x+g.w;i+=step){const h=hv(i,j,off);if(fbm(i/9,j/9,SEED+off)<thr||(h&255)/255>p0)continue;
   treeAt(i+.5+(((h>>8)&15)-8)/10,j+1+(((h>>12)&15)-8)/10,(h>>16)&3?"tree_oak":"tree_pine",gap)}};
 const bushes=(g,step,p0,off)=>{for(let j=g.y;j<g.y+g.h;j+=step)for(let i=g.x;i<g.x+g.w;i+=step){const h=hv(i,j,off);if((h&255)/255>p0)continue;
   place((h>>8)&3?"bush":"bush_berry",i+.5+(((h>>10)&7)-4)/10,j+1+(((h>>13)&3)-1)/10)}};
 const rocks=(g,step,p0,off)=>{for(let j=g.y;j<g.y+g.h;j+=step)for(let i=g.x;i<g.x+g.w;i+=step){const h=hv(i,j,off);if((h&255)/255>p0)continue;place(["rock_s","rock_s","rock_m","rock_l"][(h>>8)&3],i+.5,j+1)}};
 const G=id=>GREENS.find(g=>g.id===id);

 /* ===== (a) tepi sungai: batu, semak, bunga, pohon sepanjang bantaran ===== */
 for(let py=6*TS;py<(MH-6)*TS;py+=TS*3){const c=rcx(py),h=rhw(py);
  for(const side of[-1,1]){const hh=hv(py/TS|0,side,31),ex=c+side*(h+10+(hh&7)),x=ex/TS,y=py/TS;
   if((hh>>3)%4===0)place((hh>>6)&1?"rock_m":"rock_s",x,y);else if((hh>>3)%4===1)place("bush_berry",x,y);else if((hh>>3)%4===2)place("bush",x,y)}}
 for(let py=8*TS;py<(MH-8)*TS;py+=TS*7){const c=rcx(py),h=rhw(py);for(const side of[-1,1]){const hh=hv(py/TS|0,side,32);treeAt((c+side*(h+30+(hh&15)))/TS,py/TS+((hh>>4)&3)/4,(hh>>8)&1?"tree_oak":"tree_pine",3)}}
 for(let j=BAND;j<MH-BAND;j++)for(let i=F(RX0/TS);i<(RX0+RW)/TS;i++){const k=j*MW+i;if(D[k]!==GRASS||used[k]||kc[k])continue;const cx=rcx(j*TS+8),hw=rhw(j*TS+8),dist=Math.abs(i*TS+8-cx)-hw;
  if(dist>0&&dist<56&&flowerOK(i,j)){const h=hv(i,j,35);if((h&255)/255<.28){const t=(h>>8)%3;addDecal(FL[t],i*TS+((h>>12)&7)-3,j*TS+((h>>16)&7)-3)}}}

 /* ===== (b) Taman Tepi Sungai: bangku menghadap air, lampu, bedeng bunga, pohon ===== */
 {const gx=G("riverside");
  for(const by of[26.6,29.4,32.2]){const c=rcx(by*TS),h=rhw(by*TS);place("bench",(c+h+22)/TS,by)}
  for(const ly of[25.4,30.8,34.6]){const c=rcx(ly*TS),h=rhw(ly*TS);lampAt((c+h+14)/TS,ly,3.5)}
  for(const[fx,fy]of[[76,24],[79,24],[77,35.4],[80,35.2]])place("flowerbed",fx,fy);
  place("stone_lantern",(rcx(27*TS)+rhw(27*TS)+11)/TS,24.4);place("stone_lantern",(rcx(31*TS)+rhw(31*TS)+11)/TS,35.8);
  grove({x:gx.x,y:gx.y,w:gx.w+4,h:gx.h},2,.5,41,.38,3);bushes({x:gx.x,y:gx.y,w:gx.w+4,h:gx.h},2,.18,42);flowers({x:gx.x-1,y:gx.y,w:gx.w+6,h:gx.h},.5,.2,43)}

 /* ===== (c) Padang Bunga Timur: padang bunga lebat, rumpun pohon, batu & semak ===== */
 {const gm=G("meadow");flowers(gm,.43,.3,51);tufts(gm,.1,52);grove(gm,3,.5,53,.42,3);bushes(gm,3,.12,54);rocks(gm,6,.25,55);
  for(const[hx,hy]of[[84,31.6],[92,32.4],[100,30.8]])place("stump",hx,hy);
  place("signpost",80.6,32.2)}

 /* ===== (d) Kebun Buah Selatan: pohon berbaris, semak beri, pagar dengan 2 bukaan ===== */
 {const go=G("orchard");
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){treeAt(go.x+1.5+i*3,go.y+2.3+j*3,(i+j)%3?"tree_oak":"tree_pine",2.2);
   if(i<2)place("bush_berry",go.x+3+i*3,go.y+2.5+j*3);}
  for(let i=go.x;i<go.x+go.w;i++){if(i<62||i>63)placeT("fence_h",i,go.y-1);placeT("fence_h",i,go.y+go.h-.2)}
  for(let j=go.y;j<go.y+go.h-1;j++){if(j<go.y+3||j>go.y+5)placeT("fence_v",go.x-1,j)}
  flowers(go,.55,.2,56)}

 /* ===== (e) Taman Warga Selatan: bedeng bunga, bangku, lampu, pohon, pagar tanaman ===== */
 {const gg=G("garden");
  for(let k=0;k<5;k++){place("flowerbed",gg.x+2+k*3.2,gg.y+2.4);place("flowerbed",gg.x+2+k*3.2,gg.y+7.2)}
  for(const bx of[gg.x+3.6,gg.x+8.8,gg.x+13.6])place("bench",bx,gg.y+5.2);
  for(const[lx,ly]of[[gg.x+1,gg.y+5],[gg.x+16,gg.y+5],[gg.x+8.5,gg.y+3.6]])lampAt(lx,ly,3);
  for(const[px,py]of[[gg.x+6.4,gg.y+2.4],[gg.x+11.2,gg.y+7.2],[gg.x+1,gg.y+8]])place("potted_plant",px,py);
  for(let i=gg.x;i<gg.x+gg.w;i++)if(i<gg.x+7||i>gg.x+9)placeT("bush",i,gg.y+gg.h-1);
  grove({x:gg.x,y:gg.y,w:gg.w,h:gg.h},4,.5,57,.3,3);flowers(gg,.5,.25,58);tufts(gg,.08,59)}

 /* ===== (f) perabot jalan: lampu, bangku, tong, papan petunjuk ===== */
 for(const[x0,y0,x1,y1,st]of[[53.5,46,53.5,67,7],[58.5,46,58.5,67,7],[19.5,32,19.5,66,9],[22.5,32,22.5,66,9],[44.5,24,44.5,38,7],[67.5,24,67.5,38,7],
  [12,54.9,104,54.9,11],[12,68.9,104,68.9,12],[12,29.9,44,29.9,9],[12,51.8,104,51.8,11]]){
  const n=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)/st));for(let k=0;k<=n;k++)lampAt(x0+(x1-x0)*k/n,y0+(y1-y0)*k/n,4.5)}
 for(const[bx,by]of[[52.2,49],[59.4,49],[52.2,56.5],[52.2,62.5],[18.6,36],[23.4,36],[18.6,46],[23.4,46],[18.6,58],[23.4,62],[43.5,28.5],[68.5,28.5],[43.5,36.5],[68.5,36]])place("bench",bx,by);
 for(const b of B){if(b.type!=="house")continue;const h=hv(b.x|0,b.y|0,61);
  if(h%100<38){place(h&1?"barrel":"crate",(b.x+b.w/2)/TS+1.7,b.y/TS-.1);if(h&2)place("sacks",(b.x+b.w/2)/TS+2.6,b.y/TS-.15)}
  if((h>>8)%100<25)place("potted_plant",(b.x-b.w/2)/TS-1.2,b.y/TS-.15)}
 for(const[sx,sy]of[[19.4,51.9],[19.4,65.9],[19.4,29.9],[44.2,29.9],[67.8,29.9],[53.2,65.9],[58.6,52.2],[75.8,39.9]])place("signpost",sx,sy);
 for(const b of RB){place("signpost",b.x0-.7,b.y0-.12);place("lamp_post",b.x1+.6,b.y0-.12);place("lamp_post",b.x0-.6,b.y1+.5);place("barrel",b.x1+.7,b.y1+.45)}

 /* ===== (g) isi lahan kosong: rumpun pohon, semak, bunga & rumput tersebar ===== */
 const TOWN={x:6,y:17,w:100,h:58};
 grove(TOWN,3,.2,71,.5,3.2);bushes(TOWN,3,.07,72);rocks(TOWN,7,.06,73);flowers(TOWN,.6,.55,74);tufts(TOWN,.05,75);
 /* ---- batas Phase 4 selesai ---- */
 /* ---- 9) flora acak: hutan lebat di tepi + sebar semak/batu di pinggiran ---- */
 const isRoad=(x,y)=>inb(x,y)&&D[y*MW+x]===ROAD;
 const tree=(i,j,hv)=>{const jx=((hv>>4)&15)-8,jy=((hv>>8)&7)-4,kind=(hv>>12)&3?"tree_oak":"tree_pine";P(kind,i+1+jx/16,j+1.6+jy/16)};
 const forest=(x,y,w,h,dens,seedOff)=>{for(let j=y;j<y+h;j+=2)for(let i=x;i<x+w;i+=2){if(!inb(i,j))continue;const hv=hash(i,j,SEED+seedOff);if((hv&255)/255>dens)continue;
   let bad=false;for(let b=0;b<2&&!bad;b++)for(let a=0;a<2;a++)if(!inb(i+a,j+b)||used[(j+b)*MW+i+a]||isRoad(i+a,j+b)){bad=true;break}
   if(!bad)tree(i,j,hv)}};
 /* batas map: 3 baris pohon rapat (di luar area jelajah + tepi dalam) */
 forest(0,0,MW,6,.97,1);forest(0,MH-6,MW,6,.97,2);forest(0,6,6,MH-12,.97,3);forest(MW-6,6,6,MH-12,.97,4);
 /* hutan pinggiran */
 forest(6,6,MW-12,6,.55,5);forest(68,12,40,10,.5,6);forest(6,22,2,46,.5,7);forest(106,22,2,46,.5,8);forest(36,68,18,8,.5,9);forest(60,68,24,8,.5,10);
 forest(40,6,28,6,.12,11);
 for(let y=BAND;y<MH-BAND;y++)for(let x=BAND;x<MW-BAND;x++){const i=y*MW+x;if(!nat[i]||used[i])continue;const hv=hash(x,y,SEED+21);const t=D[i];
  if((hv&1023)<14){P(t===STONE?(hv>>10&1?"rock_m":"rock_s"):(hv>>10&3?"bush":(hv>>12&1?"bush_berry":"stump")),x+.5+((hv>>14&7)-4)/16,y+1)}}


 /* ---- 9d) PHASE 53: HUTAN DALAM — pohon rapat, 5 petak terbuka (glade) penuh bahan, semak beri, tunggul, api unggun ---- */
 {const GL=[[13,81,4.2],[35,90,4.6],[56,81,4.4],[82,90,5],[98,81,4.2]],X0=6,X1=106,Y0=77,Y1=95;
  window.__forestRect={x0:X0*TS,y0:Y0*TS,x1:X1*TS,y1:Y1*TS,glades:GL.map(g=>({x:g[0]*TS,y:g[1]*TS,r:g[2]*TS}))};
  const TR=[[60,76,3,12],[8,86,96,2],[22,80,2,14],[46,80,2,14],[88,78,2,16],[30,92,36,2]];
  const dirt=(i,j)=>{if(!inb(i,j))return true;for(const t of TR)if(i>=t[0]&&i<t[0]+t[2]&&j>=t[1]&&j<t[1]+t[3])return true;return false};
  const nearDirt=(i,j,m)=>{for(let b=-m;b<=m+1;b++)for(let a=-m;a<=m+1;a++)if(dirt(i+a,j+b))return true;return false};
  const inGl=(x,y,pad)=>GL.some(g=>Math.hypot(x-g[0],y-g[1])<g[2]+(pad||0));
  let nt=0;
  for(let lay=0;lay<2;lay++)for(let j=Y0+lay;j<Y1;j+=2)for(let i=X0+lay;i<X1;i+=2){const hv=hash(i,j,SEED+53+lay);const dens=(.5+.45*Math.min(1,(j-Y0)/5))*(lay?.7:1);if((hv&255)/255>dens)continue;
   if(inGl(i+1,j+1,.6)||nearDirt(i,j,1))continue;let bad=false;for(let b=0;b<2&&!bad;b++)for(let a=0;a<2;a++)if(!inb(i+a,j+b)||used[(j+b)*MW+i+a]){bad=true;break}
   if(!bad){tree(i,j,hv);nt++}}
  /* sub-tumbuhan: semak, semak beri, tunggul, batu kecil di seluruh hutan (kecuali jalur) */
  for(let j=Y0;j<Y1;j++)for(let i=X0;i<X1;i++){if(dirt(i,j)||used[j*MW+i]||(D[j*MW+i]!==GRASS&&D[j*MW+i]!==DIRT))continue;const hv=hash(i,j,SEED+54),r=(hv&1023)/1023;
   if(r<.045)P((hv>>10)&1?"bush_berry":"bush",i+.5+((hv>>12&7)-4)/16,j+1);else if(r<.055)P("stump",i+.5,j+1);else if(r<.065)P("rock_s",i+.5,j+1)}
  /* glade: lingkaran semak beri + tunggul + batu; glade tengah punya api unggun */
  GL.forEach((g,gi)=>{const[cx,cy,r]=g;for(let k=0;k<9;k++){if(k%3===0)continue;const a=k/9*6.283+gi,rr=r*(.55+.3*((hash(k,gi,SEED+55)&7)/7));P(k%3?"bush_berry":"bush",cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.8+1)}
   P("stump",cx-r*.35,cy+r*.3);P("stump",cx+r*.4,cy-r*.2);P("rock_s",cx+r*.1,cy+r*.55)});
  P("campfire",56,81.6);P("stump",54.4,82.4);P("stump",57.7,82.2);P("signpost",63.9,77.4);P("signpost",8.6,85.6);P("lamp_post",61.6,77.6);
  console.log("[DeepForest] pohon:",nt)}
 /* ---- 9b) PHASE 36: AIR TERJUN UTARA ---- */
 {const WX=WFX||(WFX=makeWaterfall()),x0=WX.XC-WX.W/2,x1=WX.XC+WX.W/2,top=WFG.BYW-WFG.BASE,XC=WX.XC;
  for(let i=O.length-1;i>=0;i--){const o=O[i];if(o.x>x0-4&&o.x<x1+4&&o.y>top+40&&o.y<WFG.BYW+16)O.splice(i,1)}   /* bersihkan pohon/properti yang menimpa tebing */
  O.push({n:"waterfall",x:XC,y:WFG.BYW+(WFG.H-WFG.BASE),w:WX.W,h:WFG.H,cvs:WX.frames,yb:WFG.BYW,fl:false});
  blockPx(x0+6,BAND*TS,x1-6,WFG.BYW+3);
  for(let ty=BAND;ty<=F(WFG.BYW/TS);ty++)for(let tx=F(x0/TS);tx<=F(x1/TS);tx++)if(tx>=0&&tx<MW)D[ty*MW+tx]=STONE;
  for(const[n,dx,y]of[["rock_l",-98,172],["rock_m",-86,190],["rock_m",92,176],["rock_l",100,194],["rock_s",-70,200],["rock_s",62,204],["bush",-118,160],["bush",116,162],["bush",-150,152],["bush",152,154],["bush_berry",-134,176],["bush",136,182],
    ["tree_oak",-172,152],["tree_pine",-184,128],["tree_oak",174,150],["tree_pine",186,126],["tree_pine",-160,110],["tree_oak",160,112]])P(n,(XC+dx)/TS,y/TS)}
 /* ---- 9c) PHASE 38: VARIASI ALAM — jamur, tanaman liar, batu kecil, daun jatuh (decal di-bake ke chunk; tanpa biaya per frame, tanpa collision) ---- */
 {const mk=(rows,pal)=>{const w=Math.max(...rows.map(r=>r.length)),cv=document.createElement("canvas");cv.width=w;cv.height=rows.length;const g=cv.getContext("2d");
   rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const k=r[x];if(k!=="."&&pal[k]){g.fillStyle=pal[k];g.fillRect(x,y,1,1)}}});return cv};
  const comp=(w,h,parts)=>{const cv=document.createElement("canvas");cv.width=w;cv.height=h;const g=cv.getContext("2d");for(const[im,x,y]of parts)g.drawImage(im,x,y);return cv};
  const PM={R:"#e0503c",r:"#b3342a",w:"#f7f0e0",d:"#7a2a22",s:"#eadfc4",e:"#c9b998"};
  const PB={B:"#b9813f",b:"#8a5a2b",t:"#dcb26e",s:"#eadfc4",e:"#c9b998"};
  const PP={P:"#c9a0e6",p:"#9a6cc4",s:"#eadfc4",e:"#c9b998"};
  const mRed=mk(["..RRRR..",".RwRRwR.","RRRwRRRR","rrrrrrrr",".dddddd.","...ss...","...se...","..ssee.."],PM);
  const mBrown=mk(["..BBBB..",".BtBBtB.","BBBBtBBB","bbbbbbbb","..ssss..","...se...","..ssee."],PB);
  const mTiny=mk([".RR.","RwRR","rrrr",".ss.",".se."],PM);
  const mPurple=mk(["..PPP..",".PPpPP.","PpPPPpP","ppppppp","..sss..","..sse.."],PP);
  const mClus=comp(15,9,[[mRed,0,1],[mBrown,7,2],[mTiny,5,4]]);
  const mClus2=comp(14,8,[[mBrown,0,1],[mTiny,8,3],[mTiny,5,3]]);
  const PG={g:"#4aa23f",G:"#2f7d33",D:"#1f5a28",l:"#7fcf5a"};
  const fern=mk(["....l.......","..l.g.l.....","...lgGg.l...",".l.gGgGg.l..","..gGgGgGg...",".gGgGDGgGg..","..gGgDgGg...","....gDg.....",".....D......"],PG);
  const grass=mk([".g...g....","gG..gGl.g.","gG.lgG.gG.","gGlgGgGgG.","gGgGGgGGGl","GGGGGGGGG.",".DDDDDDD.."],PG);
  const grass2=mk(["..l..l..","g.gl.g.g","gGgGgGgG","GGGGGGGG","DDDDDDDD"],PG);
  const clover=mk([".l.l.","lglgl",".gGg.","..D.."],PG);
  const dande=mk(["..yy..",".yYYy.","..yy..","...g..","...g..","..lg..","..gGl."],{y:"#f6d84a",Y:"#ffe97a",g:"#3f9a3a",G:"#2b7a2e",l:"#7fcf5a"});
  const bluebell=mk(["..b.b..",".bBbBb.","..bBb..","...g...","...g...","..lg.l.","..gGg.."],{b:"#6f8cff",B:"#a9bcff",g:"#3f9a3a",G:"#2b7a2e",l:"#7fcf5a"});
  const reed=mk(["..k..k.","..k..k.",".gk.gkg",".gg.gg.","ggggggg"],{k:"#8a5a2b",g:"#4aa23f"});
  const PS={g:"#9b9ba8",G:"#c6c6d0",d:"#5a5a68",h:"#e4e4ec"};
  const peb1=mk(["..hg...","ggGGgg.","gGGgggg","ddddddd"],PS);
  const peb2=mk(["..gg.....","hGGGg.gg.","gGgggGGGg","dddddddd."],PS);
  const peb3=mk(["..gg.","hGgg.","ddddd"],PS);
  const LF=["#c8742a","#a8501f","#d9a032","#8a3a1c","#7a8a2e"];
  const leafImg=LF.map(c=>mk([".cc.","cCCc",".cc."],{c,C:"#ffd98a"}));
  const big=im=>{const cv=document.createElement('canvas');cv.width=im.width*2;cv.height=im.height*2;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,0,0,cv.width,cv.height);return cv};const bRed=big(mRed),bBrown=big(mBrown),bClus=big(mClus);
  const MUSH=[mRed,mBrown,mTiny,mPurple],BIG=[bRed,bBrown,bClus],CLUS=[mClus,mClus2],PLANT=[fern,grass,grass2,clover],PEBS=[peb1,peb2,peb3];
  let n38=0;const mo=(v,n)=>((v%n)+n)%n;
  const put=(img,px,py)=>{const i=F(px/TS),j=F(py/TS);if(!flowerOK(i,j))return false;addDecal(img,Math.round(px-img.width/2),Math.round(py-img.height));n38++;return true};
  const edge=(i,j)=>{for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const t=D[(j+b)*MW+i+a];if(t===ROAD||t===DIRT)return true}return false};
  /* 1) di sekitar pohon, tunggul, semak & batu: jamur, pakis, rumput liar, batu kecil, daun jatuh */
  const lo=BAND+2,hiX=MW-BAND-2,hiY=MH-BAND-2;
  for(const o of O){const nm=o.n;if(nm!=="tree_oak"&&nm!=="tree_pine"&&nm!=="stump"&&nm!=="bush"&&nm!=="bush_berry"&&nm!=="rock_s"&&nm!=="rock_m"&&nm!=="rock_l")continue;
   const ti=F(o.x/TS),tj=F(o.y/TS);if(ti<lo||tj<lo||ti>hiX||tj>hiY)continue;const h=hv(ti,tj,90);
   const tree=nm==="tree_oak"||nm==="tree_pine",at=(k,r)=>{const a=((h>>(3+k*5))&63)/63*Math.PI*2;return[o.x+Math.cos(a)*r,o.y+3+Math.sin(a)*r*.55]};
   if(tree||nm==="stump"){
    if((h&255)/255<(nm==="stump"?.95:.7)){const c=1+((h>>8)&1)+(nm==="stump"?1:0);for(let k=0;k<c;k++){const[x,y]=at(k,9+((h>>(11+k))&7));put(((h>>(14+k))&7)===0?BIG[(h>>21)&1]:((h>>(14+k))&3)===1?CLUS[(h>>20)&1]:MUSH[(h>>(16+k))&3],x,y)}}
    if(((h>>22)&255)/255<.35){const[x,y]=at(5,12+((h>>6)&7));put(PLANT[(h>>10)&3],x,y)}
    if(nm==="tree_oak"&&((h>>5)&255)/255<.6){for(let k=0;k<2+((h>>9)&3);k++){const[x,y]=at(7+k,6+((h>>(12+k))&15));put(leafImg[mo(h>>(15+k),5)],x,y)}}
   }else{
    if(((h>>2)&255)/255<.55){const[x,y]=at(0,8+((h>>8)&7));put(PLANT[(h>>12)&3],x,y)}
    if(((h>>14)&255)/255<(nm.startsWith("rock")?.7:.25)){const[x,y]=at(2,10+((h>>10)&7));put(PEBS[mo(h>>18,3)],x,y)}
    if(nm==="bush_berry"&&((h>>20)&255)/255<.4){const[x,y]=at(3,9);put(MUSH[(h>>6)&3],x,y)}}}
  /* 2) tebaran di padang: petak tanaman liar, bercak lembap berjamur, kerikil di tepi jalan, bunga liar */
  for(let j=lo;j<=hiY;j++)for(let i=lo;i<=hiX;i++){
   if(D[j*MW+i]!==GRASS||used[j*MW+i])continue;const h=hv(i,j,95),r=(h&255)/255,px=i*TS+4+((h>>8)&7),py=j*TS+8+((h>>12)&7);
   if(r<.5){const w=fbm(i/5,j/5,SEED+96);if(w>.5&&((h>>16)&255)/255<.6){put(PLANT[(h>>24)&3],px,py);continue}
    const m=fbm(i/7,j/7,SEED+97);if(m>.55&&((h>>16)&255)/255<.3){put(((h>>25)&3)===0?CLUS[(h>>27)&1]:MUSH[(h>>25)&3],px,py);continue}}
   if(edge(i,j)){if(r<.16)put(PEBS[mo(h>>9,3)],px,py);else if(r<.24)put(PLANT[(h>>9)&3],px,py);continue}
   if(r<.03)put(PEBS[mo(h>>9,3)],px,py);else if(r<.065)put((h>>9)&1?dande:bluebell,px,py);else if(r<.085)put(clover,px,py)}
  /* 3) bantaran sungai: alang-alang, pakis & batu kecil */
  for(let py=8*TS;py<(MH-8)*TS;py+=TS){const c=rcx(py),hw=rhw(py);for(const side of[-1,1]){const h=hv(py/TS|0,side,98),ex=c+side*(hw+6+(h&15));
   if(((h>>4)&255)/255<.55)put(reed,ex,py+6);if(((h>>12)&255)/255<.35)put(PEBS[mo(h>>20,3)],ex+side*(8+((h>>16)&7)),py+10);if(((h>>22)&15)<5)put(fern,ex+side*(14+((h>>6)&7)),py+8)}}
  /* 4) PHASE 53: HUTAN DALAM — jamur, pakis, rumput liar & bunga lebat (terutama di glade) */
  {const FRr=window.__forestRect;if(FRr){const i0=F(FRr.x0/TS),i1=F(FRr.x1/TS),j0=F(FRr.y0/TS),j1=F(FRr.y1/TS);let nf=0;
   for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){if(D[j*MW+i]!==GRASS||used[j*MW+i])continue;const h=hv(i,j,120),r=(h&255)/255,px=i*TS+3+((h>>8)&9),py=j*TS+8+((h>>12)&7);
    let gl=0;for(const g of FRr.glades)if(Math.hypot(px-g.x,py-g.y)<g.r)gl=1;
    const m=fbm(i/4,j/4,SEED+121);
    if(gl){if(r<.34&&FL.length){nf+=put(FL[mo(h>>16,FL.length)],px,py)?1:0}else if(r<.5){put(PLANT[(h>>20)&3],px,py)}else if(r<.6){put(((h>>22)&3)===0?CLUS[(h>>24)&1]:MUSH[(h>>22)&3],px,py)}else if(r<.64)put(((h>>9)&1)?dande:bluebell,px,py)}
    else{if(r<.20+(m>.5?.18:0)){put(((h>>22)&7)===0?BIG[(h>>24)&1]:((h>>22)&3)===1?CLUS[(h>>24)&1]:MUSH[(h>>22)&3],px,py)}else if(r<.5+(m>.45?.12:0)){put(PLANT[(h>>20)&3],px,py)}else if(r<.54&&FL.length)put(FL[mo(h>>16,FL.length)],px,py);else if(r<.58)put(PEBS[mo(h>>9,3)],px,py);else if(r<.64)put(leafImg[mo(h>>14,5)],px,py)}}
   console.log("[DeepForest] bunga decal:",nf)}}
  console.log("[TownNature] decal variasi alam:",n38)}
 /* ---- 10) batas map ---- */
 blockPx(0,0,MW*TS,BAND*TS);blockPx(0,(MH-BAND)*TS,MW*TS,MH*TS);blockPx(0,0,BAND*TS,MH*TS);blockPx((MW-BAND)*TS,0,MW*TS,MH*TS);
 /* ---- 11) titik terbuka NPC: didefinisikan sebelum blok Phase 4 (lihat 8b) ---- */
 return{map,objs:O,blk,buildings:B,roads,spots:SPOTS,used,nat,D,kc,greens:GREENS,bridges:RB,decals:DEC,p4:{tidyTiles:tidy,props:np,decals:nd}}}

/* ================= SPATIAL INDEX untuk culling ================= */
const BK=64;
function indexObjs(Lt){
 const O=Lt.objs;for(const o of O)o.sy=o.yb!==undefined?o.yb:o.y;
 O.sort((a,b)=>a.sy-b.sy||a.x-b.x);
 const bw=Math.ceil(MW*TS/BK),bh=Math.ceil(MH*TS/BK),bk=new Array(bw*bh);for(let i=0;i<bk.length;i++)bk[i]=[];
 O.forEach((o,i)=>{o.i=i;const a=Math.max(0,F((o.x-o.w/2)/BK)),b=Math.max(0,F((o.y-o.h)/BK)),c=Math.min(bw-1,F((o.x+o.w/2)/BK)),d=Math.min(bh-1,F(o.y/BK));
  for(let j=b;j<=d;j++)for(let k=a;k<=c;k++)bk[j*bw+k].push(i)});
 Lt.bk=bk;Lt.bw=bw;Lt.bh=bh;Lt.seen=new Int32Array(O.length).fill(-1);Lt.vis=new Int32Array(O.length)}

/* ================= RUNTIME ================= */
let ov=null,cv=null,ctx=null,hud=null,raf=0,mini=null,running=false;
const ST={x:56*TS,y:46.5*TS,vx:0,vy:0,face:1,moving:false,hero:"assassin",cx:0,cy:0,zone:-1,debug:false,mini:true,frame:0,fps:0,fpsAcc:0,fpsN:0};
const keys={};let ptr=null,zoom=3,vw=320,vh=213,last=0,zoneT=0;
const HERO_COL={assassin:1,healer:2,mage:3,gilgamesh:0,seele:1,bronya:0},HEROES=["assassin","healer","mage","gilgamesh","seele","bronya"];
const hb={hw:5,h:6};
const freeAt=(x,y)=>{const a=F((x-hb.hw)/CELL),b=F((y-hb.h)/CELL),c=F((x+hb.hw-.001)/CELL),d=F((y-.001)/CELL),blk=L.blk;
 if(a<0||b<0||c>=CW||d>=CHh)return false;for(let j=b;j<=d;j++)for(let i=a;i<=c;i++)if(blk[j*CW+i])return false;return true};
/* ================= PHASE 60 — STREAMING WILAYAH (kota dipotong 4 bagian) =================
   4 wilayah: Barat Laut / Timur Laut / Barat Daya / Tenggara. Garis vertikal mengikuti SUNGAI (rcx) sehingga setiap jembatan = gerbang antar-wilayah;
   garis horizontal di tengah peta (tile 50). Hanya wilayah aktif + "apron" setengah layar yang disimpan di memori (chunk terrain 256×256);
   chunk lain DIBUANG. Kamera dikunci di area termuat, jadi pemain tidak pernah melihat bagian kosong.
   Menyeberang jembatan (atau garis tengah) → layar "Memuat wilayah…": chunk lama dibuang, chunk baru di-bake BERTAHAP (tanpa patah-patah), lalu fade-in.
   Koordinat dunia, collision, bangunan, NPC, interior, dan save TIDAK berubah. API: window.__townRegions */
const RG={H:10,SY:50*TS,all:false,cur:-1,want:-1,ph:"idle",t:0,total:1,queue:[],need:new Set(),LB:null,el:null,chip:null,bar:null,tt:null,ts:null,sxMin:0,sxMax:0,mid:0,
 names:[{n:"Barat Laut",d:"Balai Kota · Portal · Pemukiman utara"},{n:"Timur Laut",d:"Air Terjun · Goa Tambang · Pasar"},{n:"Barat Daya",d:"Ladang · Hutan Dalam barat"},{n:"Tenggara",d:"Penginapan · Hutan Dalam timur"}],
 init(){let a=1e9,b=-1e9;for(let y=0;y<=RH;y+=8){const v=rcx(y);if(v<a)a=v;if(v>b)b=v}RG.sxMin=a;RG.sxMax=b;RG.mid=(a+b)/2},
 rect(i){const e=i&1,s=i>>1,H=RG.H;return{x0:e?RG.sxMin-H:0,x1:e?MW*TS:RG.sxMax+H,y0:s?RG.SY-H:0,y1:s?MH*TS:RG.SY+H}},
 /* wilayah dari posisi; cur>=0 → histeresis H px agar tidak bolak-balik di garis batas */
 at(x,y,cur){const sx=rcx(Math.max(0,Math.min(RH,y))),H=RG.H,ce=cur>=0?cur&1:0,cs=cur>=0?cur>>1:0;
  const e=cur<0?(x>=sx?1:0):(x>=(ce?sx-H:sx+H)?1:0),s=cur<0?(y>=RG.SY?1:0):(y>=(cs?RG.SY-H:RG.SY+H)?1:0);return e|(s<<1)},
 apply(i){const r=RG.rect(i),ax=Math.ceil(vw/2)+8,ay=Math.ceil(vh/2)+8,CP=256,cxN=Math.ceil(MW/16),cyN=Math.ceil(MH/16);
  const LB={x0:Math.max(0,r.x0-ax),x1:Math.min(MW*TS,r.x1+ax),y0:Math.max(0,r.y0-ay),y1:Math.min(MH*TS,r.y1+ay)},need=new Set();
  for(let cy=F(LB.y0/CP);cy<=F((LB.y1-1)/CP)&&cy<cyN;cy++)for(let cx=F(LB.x0/CP);cx<=F((LB.x1-1)/CP)&&cx<cxN;cx++)need.add(cx+","+cy);
  for(const k of Array.from(L.map.chunks.keys()))if(!need.has(k))L.map.chunks.delete(k);          /* BUANG chunk di luar wilayah */
  RG.queue=Array.from(need).filter(k=>{const c=L.map.chunks.get(k);return !c||c.dirty});
  RG.cur=i;RG.LB=LB;RG.need=need;ST.reg=i;RG.label()},
 bake(ms){const t0=performance.now();while(RG.queue.length&&performance.now()-t0<ms){const k=RG.queue.shift().split(",");L.map._chunk(+k[0],+k[1])}},
 terrain(c,ox,oy){if(RG.all||RG.cur<0){L.map.render(c,ox,oy,vw,vh);return}
  const CP=256,x0=Math.max(0,F(ox/CP)),y0=Math.max(0,F(oy/CP)),x1=Math.min(Math.ceil(MW/16)-1,F((ox+vw-1)/CP)),y1=Math.min(Math.ceil(MH/16)-1,F((oy+vh-1)/CP));
  for(let cy=y0;cy<=y1;cy++)for(let cx=x0;cx<=x1;cx++)if(RG.need.has(cx+","+cy))c.drawImage(L.map._chunk(cx,cy),R(cx*CP-ox),R(cy*CP-oy))},
 label(){if(RG.chip&&RG.cur>=0)RG.chip.textContent="◈ "+RG.names[RG.cur].n},
 mount(host){const st=document.createElement("div");st.className="tm-reg";st.innerHTML='<div class="tm-reg-t"></div><div class="tm-reg-s"></div><div class="tm-reg-b"><i></i></div>';host.appendChild(st);
  RG.el=st;RG.tt=st.children[0];RG.ts=st.children[1];RG.bar=st.querySelector("i")},
 unmount(){RG.el=RG.chip=RG.bar=RG.tt=RG.ts=null;RG.cur=-1;RG.want=-1;RG.ph="idle";RG.queue=[];RG.need=new Set();RG.LB=null;if(L&&L.map)L.map.chunks.clear()},
 show(i){if(!RG.el)return;RG.tt.textContent="Memuat Wilayah "+RG.names[i].n+"…";RG.ts.textContent=RG.names[i].d;RG.bar.style.width="0%";RG.el.style.display="flex"},
 start(w){RG.want=w;RG.ph="out";RG.t=0;ST.moving=false;RG.show(w)},
 /* dipanggil tiap frame; true = frame ini dipakai memuat (dunia tidak digambar) */
 step(dt){if(RG.cur<0||!RG.el)return false;
  if(RG.ph==="idle"){const w=RG.at(ST.x,ST.y-2,RG.cur);if(w===RG.cur)return false;RG.start(w)}
  if(RG.ph==="out"){RG.t+=dt;RG.el.style.opacity=Math.min(1,RG.t/.22);if(RG.t>=.22){RG.ph="load";RG.t=0;RG.apply(RG.want);RG.total=Math.max(1,RG.queue.length)}return false}
  if(RG.ph==="load"){RG.el.style.opacity=1;RG.bake(10);RG.bar.style.width=Math.round((1-RG.queue.length/RG.total)*100)+"%";
   if(!RG.queue.length){camUpdate(0,true);RG.ph="in";RG.t=0}return true}
  if(RG.ph==="in"){RG.t+=dt;RG.el.style.opacity=Math.max(0,1-RG.t/.3);if(RG.t>=.3){RG.ph="idle";RG.el.style.display="none";RG.el.style.opacity=0}return false}
  return false},
 stats(){const n=L?L.map.chunks.size:0,tot=Math.ceil(MW/16)*Math.ceil(MH/16);return{region:RG.cur,name:RG.cur>=0?RG.names[RG.cur].n:null,phase:RG.ph,loadedChunks:n,totalChunks:tot,chunkMemMB:+(n*256*256*4/1048576).toFixed(1),fullMemMB:+(tot*256*256*4/1048576).toFixed(1),loadBounds:RG.LB}},
 trim(){if(RG.cur>=0)RG.apply(RG.cur)}};
RG.init();
function stepPlayer(dt){
 let dx=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0),dy=(keys.ArrowDown||keys.KeyS?1:0)-(keys.ArrowUp||keys.KeyW?1:0);
 if(ptr&&!dx&&!dy){const wx=ptr.x/zoom+ST.cx,wy=ptr.y/zoom+ST.cy,ex=wx-ST.x,ey=wy-(ST.y-8),d=Math.hypot(ex,ey);if(d>5){dx=ex/d;dy=ey/d}}
 const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}
 const sp=76*dt;ST.moving=!!(dx||dy);if(dx)ST.face=dx>0?1:-1;
 let nx=ST.x+dx*sp,ny=ST.y+dy*sp;
 if(freeAt(nx,ST.y))ST.x=nx;if(freeAt(ST.x,ny))ST.y=ny;
 if(!freeAt(ST.x,ST.y)){/* terjebak (tidak seharusnya): dorong ke tempat bebas terdekat */for(let r=2;r<64;r+=2){let ok=false;for(let a=0;a<8&&!ok;a++){const tx=ST.x+Math.cos(a*TAU/8)*r,ty=ST.y+Math.sin(a*TAU/8)*r;if(freeAt(tx,ty)){ST.x=tx;ST.y=ty;ok=true}}if(ok)break}}}
function resize(){
 const w=window.innerWidth,h=window.innerHeight;{const vv=window.__townZoomView||{w:480,h:300},dpr=window.devicePixelRatio||1,raw=Math.min(w/vv.w,h/vv.h);zoom=Math.max(1,Math.min(6,Math.floor(raw*dpr)/dpr))}   /* UI fix: kamera lebih jauh, snap ke piksel perangkat */
 vw=Math.ceil(w/zoom);vh=Math.ceil(h/zoom);cv.width=vw;cv.height=vh;cv.style.width=vw*zoom+"px";cv.style.height=vh*zoom+"px";ctx.imageSmoothingEnabled=false;
 if(RG.cur>=0&&RG.ph==="idle"){RG.apply(RG.cur);RG.bake(40)}}   /* PHASE 60: apron mengikuti ukuran layar */
const ZN=n=>ZONES[n].name;
function camUpdate(dt,snap){
 const tx=ST.x-vw/2,ty=ST.y-8-vh/2,k=snap?1:1-Math.exp(-dt*9);
 ST.cx+=(tx-ST.cx)*k;ST.cy+=(ty-ST.cy)*k;
 const B=RG.LB&&!RG.all?RG.LB:{x0:0,y0:0,x1:MW*TS,y1:MH*TS},bw=B.x1-B.x0,bh=B.y1-B.y0;   /* PHASE 60: kamera hanya di area termuat */
 ST.cx=bw<=vw?B.x0+(bw-vw)/2:Math.max(B.x0,Math.min(B.x1-vw,ST.cx));ST.cy=bh<=vh?B.y0+(bh-vh)/2:Math.max(B.y0,Math.min(B.y1-vh,ST.cy))}
function syncLead(){const L=window.__roster&&window.__roster.party();if(L&&!L.includes(ST.hero))ST.hero=L[0]}
function heroImg(){const g=window.__hcGame,a=g&&g.assets;if(!a)return null;return a.get(window.__skinKey&&window.__skinKey(ST.hero)||"characters")||a.get("characters")}
function drawPlayer(c,t,ox,oy){const SIT=window.__townSit;if(SIT&&SIT.seated){SIT.pre(c,ox,oy);try{drawPlayerBase(c,t,ox,oy)}finally{c.restore()}}else drawPlayerBase(c,t,ox,oy)}   /* PHASE 33: pose duduk */
function drawPlayerBase(c,t,ox,oy){
 syncLead();
 if(window.__townHeroDraw&&window.__townHeroDraw(c,t,ox,oy,ST))return;   /* Phase 3: animasi hero Dungeon */
 const x=R(ST.x-ox),y=R(ST.y-oy);
 c.fillStyle="rgba(0,0,0,.28)";c.beginPath();c.ellipse(x,y-1,6,2.6,0,0,TAU);c.fill();
 const im=heroImg(),fr=F(t*(ST.moving?9:3))%2;
 c.save();if(ST.face<0){c.translate(x,0);c.scale(-1,1);c.translate(-x,0)}
 const nh=window.__nh&&window.__nh.has(ST.hero)&&window.__hcGame.assets.get("nh_"+ST.hero);
 if(nh){c.drawImage(nh,F(t*(ST.moving?12:6))%(nh.width/16)*16,ST.moving?16:0,16,16,x-8,y-15,16,16);c.restore();return}
 const gs=window.__nh&&window.__nh.has(ST.hero)?window.__hcGame.assets.get("nh_"+ST.hero):ST.hero==="gilgamesh"&&window.__hcGame&&window.__hcGame.assets.get("gil_sprite");
 if(gs){const nf=ST.moving?6:8,fi=F(t*(ST.moving?13:6))%nf;c.drawImage(gs,fi*16,ST.moving?16:0,16,16,x-8,y-15,16,16)}else if(im)c.drawImage(im,HERO_COL[ST.hero]*16,fr?32:0,16,16,x-8,y-15,16,16);
 else{const g=A.get("npc_guard_"+(ST.moving?"walk":"idle"),t);if(g)c.drawImage(g,x-8,y-15)}
 c.restore()}
function drawObj(c,o,t,ox,oy){
 let img;if(o.cvs)img=o.cvs[F(t*16)%o.cvs.length];else if(o.cv)img=o.cv;else img=A.get(o.n,t);if(!img)return;
 if(o.fl){c.save();c.translate(R(o.x-ox),0);c.scale(-1,1);c.drawImage(img,-o.w/2,R(o.y-oy-o.h));c.restore()}
 else c.drawImage(img,R(o.x-o.w/2-ox),R(o.y-oy-o.h))}
function render(t){
 const c=ctx,ox=R(ST.cx),oy=R(ST.cy);
 c.fillStyle="#1a0f22";c.fillRect(0,0,vw,vh);
 RG.terrain(c,ox,oy);
 shimmerDraw(c,ox,oy,vw,vh,t);
 /* objek terlihat */
 const a=Math.max(0,F((ox-40)/BK)),b=Math.max(0,F((oy-48)/BK)),e=Math.min(L.bw-1,F((ox+vw+40)/BK)),d=Math.min(L.bh-1,F((oy+vh+24)/BK));
 const fr=++ST.frame,vis=L.vis,seen=L.seen;let n=0;
 for(let j=b;j<=d;j++)for(let i=a;i<=e;i++){const lst=L.bk[j*L.bw+i];for(let k=0;k<lst.length;k++){const id=lst[k];if(seen[id]!==fr){seen[id]=fr;vis[n++]=id}}}
 ST.nvis=n;const sub=vis.subarray(0,n);sub.sort();                                 /* indeks sudah terurut menurut y */
 let pd=false;const py=ST.y,NP=window.__townNpc,nl=NP?NP.visible(ox,oy,vw,vh):null,nn=nl?nl.length:0;let ni=0;   /* PHASE 11: NPC ikut diurutkan menurut y */
 for(let k=0;k<n;k++){const o=L.objs[sub[k]];
  while(ni<nn&&nl[ni].y<=o.sy){const q=nl[ni];if(!pd&&q.y>py){drawPlayer(c,t,ox,oy);pd=true}NP.draw(c,q,t,ox,oy);ni++}
  if(!pd&&o.sy>py){drawPlayer(c,t,ox,oy);pd=true}drawObj(c,o,t,ox,oy)}
 while(ni<nn){const q=nl[ni];if(!pd&&q.y>py){drawPlayer(c,t,ox,oy);pd=true}NP.draw(c,q,t,ox,oy);ni++}
 if(!pd)drawPlayer(c,t,ox,oy);
 if(ST.debug)debugDraw(c,ox,oy);
 if(ST.mini)miniDraw(c)}
function debugDraw(c,ox,oy){
 const a=F(ox/CELL),b=F(oy/CELL),e=Math.min(CW-1,a+F(vw/CELL)+1),d=Math.min(CHh-1,b+F(vh/CELL)+1);
 c.fillStyle="rgba(255,40,40,.35)";for(let j=b;j<=d;j++)for(let i=a;i<=e;i++)if(L.blk[j*CW+i])c.fillRect(i*CELL-ox,j*CELL-oy,CELL,CELL);
 c.lineWidth=1;
 for(let i=0;i<3;i++){const z=ZONES[i];c.strokeStyle=z.col;c.strokeRect(z.x*TS-ox+.5,z.y*TS-oy+.5,z.w*TS-1,z.h*TS-1);c.fillStyle=z.col;c.font="8px monospace";c.fillText(z.name,z.x*TS-ox+3,z.y*TS-oy+10)}
 c.strokeStyle="#4cf";for(const s of L.spots)c.strokeRect(s.x*TS-ox+.5,s.y*TS-oy+.5,s.w*TS-1,s.h*TS-1);
 c.strokeStyle="#6f6";for(const bd of L.buildings){const e2=bd.entrance;c.strokeRect(e2.x-e2.w/2-ox+.5,e2.y-oy+.5,e2.w,e2.h)}
 c.fillStyle="rgba(255,255,255,.9)";c.fillRect(R(ST.x-hb.hw-ox),R(ST.y-hb.h-oy),hb.hw*2,hb.h);if(window.__townNpc)window.__townNpc.debug(c,ox,oy)}
function miniDraw(c){
 const s=1,w=MW*s,h=MH*s,x=vw-w-4,y=4;c.globalAlpha=.88;c.drawImage(mini,x,y,w,h);c.globalAlpha=1;
 if(RG.cur>=0&&!RG.all){const mx=RG.mid/TS*s,my=RG.SY/TS*s;c.fillStyle="rgba(10,5,20,.5)";   /* PHASE 60: wilayah lain diredupkan + garis batas */
  for(let i=0;i<4;i++){if(i===RG.cur)continue;const e=i&1,so=i>>1;c.fillRect(x+(e?mx:0),y+(so?my:0),e?w-mx:mx,so?h-my:my)}
  c.strokeStyle="rgba(242,193,78,.9)";c.lineWidth=1;c.beginPath();c.moveTo(x+F(mx)+.5,y);c.lineTo(x+F(mx)+.5,y+h);c.moveTo(x,y+F(my)+.5);c.lineTo(x+w,y+F(my)+.5);c.stroke()}
 c.fillStyle="#fff";c.fillRect(x+F(ST.x/TS*s)-1,y+F(ST.y/TS*s)-1,3,3);c.strokeStyle="rgba(255,255,255,.6)";
 c.strokeRect(x+F(ST.cx/TS*s)+.5,y+F(ST.cy/TS*s)+.5,F(vw/TS*s),F(vh/TS*s))}
function buildMini(){
 const m=document.createElement("canvas");m.width=MW*2;m.height=MH*2;const c=m.getContext("2d");
 const col=["#a8703a","#cfae6e","#7c7c8a","#4e9a3a","#e6e0d2"];
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){c.fillStyle=col[L.D[y*MW+x]];c.fillRect(x*2,y*2,2,2)}
 c.fillStyle="#3f8fd8";for(let y=0;y<MH*2;y++)for(let x=F(RX0/TS)*2;x<(RX0+RW)/TS*2;x++){if(RIV.m[(y*8+4)*RW+x*8+4-RX0])c.fillRect(x,y,1,1)}
 c.fillStyle="#8a5a2b";for(const b of L.bridges)c.fillRect(b.x0*2,b.y0*2,(b.x1-b.x0)*2,(b.y1-b.y0)*2)
 for(const b of L.buildings){c.fillStyle=b.type==="house"?"#8f2f2d":b.type==="hall"?"#f2c14e":b.type==="portal"?"#8a5ad0":b.type==="cave"?"#b98a5a":"#3f8fd8";c.fillRect(F(b.tile.x*2),F(b.tile.y*2),b.tile.w*2,b.tile.h*2)}
 c.strokeStyle="#25131a";c.lineWidth=2;c.strokeRect(1,1,MW*2-2,MH*2-2);return m}

/* ---------- UI ---------- */
function mkHud(){
 const st=document.createElement("style");st.id="town-map-css";
 st.textContent="#town-map{position:fixed;inset:0;z-index:99999;background:#1a0f22;overflow:hidden;display:flex;align-items:center;justify-content:center;font-family:ui-monospace,Menlo,Consolas,monospace;color:#efe8fa}"+
 "#town-map canvas{image-rendering:pixelated;image-rendering:crisp-edges;touch-action:none}"+
 "#town-map .tm-top{position:absolute;left:8px;top:8px;display:flex;gap:6px;align-items:center;pointer-events:none}"+
 "#town-map .tm-z{background:rgba(26,15,34,.82);border:2px solid #8a5a2b;padding:4px 9px;font-size:12px;font-weight:700;letter-spacing:.05em;color:#ffe9a8;transition:opacity .4s}"+
 "#town-map button{pointer-events:auto;background:#3b2658;color:#efe8fa;border:2px solid #8a5a2b;font:700 11px ui-monospace,monospace;padding:4px 9px;cursor:pointer}"+
 "#town-map .tm-help{position:absolute;left:8px;bottom:8px;font-size:11px;opacity:.75;background:rgba(26,15,34,.7);padding:3px 7px;pointer-events:none}"+
 "#town-map .tm-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#1a0f22;font-size:14px;z-index:2}"+
 "#town-map .tm-fps{position:absolute;right:8px;bottom:8px;font-size:11px;background:rgba(26,15,34,.7);padding:3px 7px;display:none}"+
 "#town-map .tm-r{border-color:#5aa0d8;color:#cfeaff}"+
 "#town-map .tm-reg{position:absolute;inset:0;z-index:3;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:#1a0f22;opacity:0;pointer-events:none;color:#ffe9a8;text-align:center;padding:0 16px}"+
 "#town-map .tm-reg-t{font-size:15px;font-weight:700;letter-spacing:.05em}#town-map .tm-reg-s{font-size:11px;opacity:.7;color:#efe8fa}"+
 "#town-map .tm-reg-b{width:min(60vw,240px);height:8px;border:2px solid #8a5a2b;background:#25131a}#town-map .tm-reg-b i{display:block;height:100%;width:0;background:#f2c14e}";
 document.head.appendChild(st)}
const onKey=e=>{if(!running)return;const c=e.code;
 if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD","Tab","KeyM","F3","Backquote","Escape","KeyE"].includes(c)){
  e.preventDefault();e.stopImmediatePropagation();
  if(e.type==="keydown"){
   if(c==="Escape"){if(window.__townNav&&window.__townNav.escape())return;return close()}
   if(c==="Tab"||c==="KeyE"){if(!e.repeat){const L=window.__roster.party();ST.hero=L[(L.indexOf(ST.hero)+1)%L.length]}}
   else if(c==="KeyM"){if(!e.repeat)ST.mini=!ST.mini}
   else if(c==="F3"||c==="Backquote"){if(!e.repeat){ST.debug=!ST.debug;fpsEl.style.display=ST.debug?"block":"none"}}
   else keys[c]=true}
  else keys[c]=false}};
let fpsEl=null,zEl=null;
function setZone(z){ST.zone=z;zEl.textContent=ZN(z);zEl.style.opacity=1;clearTimeout(zoneT);zoneT=setTimeout(()=>{if(zEl)zEl.style.opacity=.55},2200)}
function loop(now){
 if(!running)return;raf=requestAnimationFrame(loop);if(!DGP&&(++DGPk&127)===0)pauseDungeon();
 const dt=Math.min(.05,(now-last)/1000||0);last=now;const t=now/1000;
 const NV=window.__townNav;if(NV&&NV.frame(dt,t))return;   /* PHASE 8: di dalam bangunan, navigasi mengambil alih frame */
 if(RG.step(dt))return;           /* PHASE 60: frame dipakai memuat wilayah baru */
 if(!(NV&&NV.locked)&&!(window.__townDialogue&&window.__townDialogue.active)&&!(window.__townServices&&window.__townServices.active)&&(RG.ph==="idle"||RG.ph==="in")){if(window.__townSit&&window.__townSit.seated)window.__townSit.update(dt,keys,ptr);else stepPlayer(dt)}if(NV)NV.afterStep(dt);if(window.__townNpc)window.__townNpc.update(dt,t);camUpdate(dt,false);
 const z=zoneOf(F(ST.x/TS),F((ST.y-2)/TS));if(z!==ST.zone)setZone(z);
 render(t);if(NV)NV.overlay();
 ST.fpsAcc+=dt;ST.fpsN++;if(ST.fpsAcc>=.5){ST.fps=ST.fpsN/ST.fpsAcc;ST.fpsAcc=0;ST.fpsN=0;if(ST.debug)fpsEl.textContent="FPS "+ST.fps.toFixed(0)+" · obj "+ST.nvis}}

function prebake(done,prog){   /* PHASE 60: hanya wilayah tempat pemain berada (bukan seluruh kota) */
 RG.apply(RG.at(ST.x,ST.y-2,-1));camUpdate(0,true);const total=Math.max(1,RG.queue.length);
 (function slice(){RG.bake(10);prog(1-RG.queue.length/total);if(RG.queue.length)requestAnimationFrame(slice);else done()})()}

/* OPTIMASI: selama Town Hub terbuka, loop game Dungeon di belakang (menu judul) tidak perlu jalan: overlay kota menutup penuh layar.
   Loop dijeda + canvas disembunyikan, lalu dipulihkan persis saat kota ditutup. Tidak menyentuh state/save/gameplay. */
let DGP=null,DGPk=0;
function pauseDungeon(){try{const g=window.__hcGame;if(DGP||!g||!g.loop||!g.loop.running||g.state!=="title")return;g.loop.stop();DGP=g;const c=document.getElementById("game");if(c){c.dataset.hcvis=c.style.visibility||"";c.style.visibility="hidden"}}catch(e){}}
function resumeDungeon(){try{const g=DGP;if(!g)return;DGP=null;const c=document.getElementById("game");if(c){c.style.visibility=c.dataset.hcvis||"";delete c.dataset.hcvis}if(!g.loop.running)g.loop.start()}catch(e){}}
function open(){
 if(running)return;running=true;pauseDungeon();
 if(!L){L=buildLayout();indexObjs(L);mini=buildMini()}
 mkHud();ov=document.createElement("div");ov.id="town-map";
 cv=document.createElement("canvas");ctx=cv.getContext("2d",{alpha:false});ov.appendChild(cv);
 const top=document.createElement("div");top.className="tm-top";zEl=document.createElement("div");zEl.className="tm-z";top.appendChild(zEl);
 RG.chip=document.createElement("div");RG.chip.className="tm-z tm-r";top.appendChild(RG.chip);
 const bt=document.createElement("button");bt.textContent="Tutup (Esc)";bt.onclick=close;top.appendChild(bt);ov.appendChild(top);
 const help=document.createElement("div");help.className="tm-help";help.textContent="WASD/panah: jalan · Tab: ganti hero · M: minimap · F3: debug · seberangi jembatan = muat wilayah baru";ov.appendChild(help);
 fpsEl=document.createElement("div");fpsEl.className="tm-fps";ov.appendChild(fpsEl);
 const ld=document.createElement("div");ld.className="tm-load";ld.textContent="Memuat kota…";ov.appendChild(ld);
 RG.mount(ov);document.body.appendChild(ov);
 resize();window.addEventListener("resize",resize);window.addEventListener("keydown",onKey,true);window.addEventListener("keyup",onKey,true);
 cv.addEventListener("pointerdown",e=>{ptr={x:e.offsetX*(vw*zoom/cv.clientWidth),y:e.offsetY*(vh*zoom/cv.clientHeight)};cv.setPointerCapture(e.pointerId)});
 cv.addEventListener("pointermove",e=>{if(ptr)ptr={x:e.offsetX*(vw*zoom/cv.clientWidth),y:e.offsetY*(vh*zoom/cv.clientHeight)}});
 const up=()=>{ptr=null};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
 ST.zone=-1;camUpdate(0,true);
 prebake(()=>{ld.remove();last=performance.now();raf=requestAnimationFrame(loop)},p=>{ld.textContent="Memuat kota… "+Math.round(p*100)+"%"})}
function close(){
 if(!running)return;running=false;cancelAnimationFrame(raf);resumeDungeon();if(window.__townNav)window.__townNav.reset();
 window.removeEventListener("resize",resize);window.removeEventListener("keydown",onKey,true);window.removeEventListener("keyup",onKey,true);
 for(const k in keys)keys[k]=false;ptr=null;
 RG.unmount();if(ov){ov.remove();ov=null}const s=document.getElementById("town-map-css");if(s)s.remove();
 if(location.hash==="#town"||location.hash==="#town-debug")history.replaceState(null,"",location.pathname+location.search)}

/* ---------- validasi tata letak ---------- */
function validate(){
 const own=!L;if(own){L=buildLayout();indexObjs(L);mini=buildMini()}
 const issues=[],B=L.buildings;
 /* 1) bangunan di dalam batas & tidak saling tumpang tindih (termasuk margin 4 px) */
 for(const b of B){const f=b.footprint;if(f.x<BAND*TS||f.y<BAND*TS||f.x+f.w>(MW-BAND)*TS||f.y+f.h>(MH-BAND)*TS)issues.push(b.id+": di luar area jelajah")}
 for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i].footprint,b=B[j].footprint;if(a.x<b.x+b.w+4&&b.x<a.x+a.w+4&&a.y<b.y+b.h+4&&b.y<a.y+a.h+4)issues.push("tumpang tindih: "+B[i].id+" × "+B[j].id)}
 /* 2) bangunan tidak berdiri di atas jalan */
 for(const b of B){const f=b.footprint;let on=0;for(let y=F(f.y/TS);y<Math.ceil((f.y+f.h)/TS);y++)for(let x=F(f.x/TS);x<Math.ceil((f.x+f.w)/TS);x++)if(L.D[y*MW+x]===ROAD)on++;if(on)issues.push(b.id+": berdiri di atas "+on+" tile jalan")}
 /* 3) keterjangkauan: flood-fill dari titik spawn pada grid 8px (sel bebas = 4 sub-sel bebas) */
 const G=8,gw=MW*TS/G,gh=MH*TS/G,free=new Uint8Array(gw*gh);
 for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){let ok=1;for(let b=0;b<2&&ok;b++)for(let a=0;a<2;a++)if(L.blk[(j*2+b)*CW+i*2+a]){ok=0;break}free[j*gw+i]=ok}
 const seen=new Uint8Array(gw*gh),q=[F(ST.x/G)+F(ST.y/G)*gw];seen[q[0]]=1;
 for(let h=0;h<q.length;h++){const c=q[h],x=c%gw,y=F(c/gw);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=gw||ny>=gh)continue;const n=ny*gw+nx;if(free[n]&&!seen[n]){seen[n]=1;q.push(n)}}}
 const reach=(x,y)=>!!seen[F(x/G)+F(y/G)*gw];
 for(const b of B)if(!reach(b.entrance.x,b.entrance.y+4))issues.push(b.id+": pintu tidak terjangkau");
 for(const s of L.spots){let ok=false;for(let y=s.y*TS;y<(s.y+s.h)*TS&&!ok;y+=G)for(let x=s.x*TS;x<(s.x+s.w)*TS;x+=G)if(free[F(x/G)+F(y/G)*gw]&&reach(x,y)){ok=true;break}if(!ok)issues.push("titik terbuka tidak terjangkau: "+s.id)}
 /* 4) batas: tidak ada sel terjangkau di pita tepi */
 let leak=0;for(let j=0;j<gh;j++)for(let i=0;i<gw;i++)if(seen[j*gw+i]&&(i*G<BAND*TS||j*G<BAND*TS||(i+1)*G>(MW-BAND)*TS||(j+1)*G>(MH-BAND)*TS))leak++;
 if(leak)issues.push("area jelajah bocor ke batas: "+leak+" sel");
 let reachable=0,total=0;for(let k=0;k<gw*gh;k++){if(free[k])total++;if(seen[k])reachable++}
 /* 5) spawn bebas, pintu gerbang tertutup */
 if(!freeAt(ST.x,ST.y))issues.push("titik spawn terblokir");
 /* 6) Phase 4: sungai tidak menyentuh bangunan/titik terbuka, tiap jalan yang terpotong punya jembatan, dekor tidak menutup jalur */
 const onDeck=(px,py)=>L.bridges.some(b=>px>=b.x0*TS&&px<b.x1*TS&&py>=b.y0*TS&&py<b.y1*TS);
 const rectWet=(x,y,w,h)=>{for(let yy=y;yy<=y+h;yy+=4)for(let xx=x;xx<=x+w;xx+=4)if(wetAt(xx,yy))return true;return false};
 for(const b of B){const f=b.footprint;if(rectWet(f.x-6,f.y,f.w+12,f.h+6))issues.push(b.id+": menyentuh sungai")}
 for(const s of L.spots)if(rectWet(s.x*TS,s.y*TS,s.w*TS,s.h*TS))issues.push("titik terbuka menyentuh sungai: "+s.id);
 const inRoad=(i,j)=>L.roads.some(r=>r.circle?(i+.5-r.circle[0])**2+(j+.5-r.circle[1])**2<=r.circle[2]**2:(i>=r.x&&j>=r.y&&i<r.x+r.w&&j<r.y+r.h));
 let cut=0;for(let j=0;j<MH;j++)for(let i=F(RX0/TS);i<(RX0+RW)/TS;i++){if(!inRoad(i,j))continue;let w=0;for(let b=0;b<TS&&!w;b++)for(let a=0;a<TS;a++)if(RIV.m[(j*TS+b)*RW+i*TS+a-RX0]){w=1;break}
  if(w&&!onDeck(i*TS+8,j*TS+8)){cut++;if(cut<4)issues.push("sungai memotong jalur tanpa jembatan di tile "+i+","+j)}}
 let blockedPath=0;for(const o of L.objs){if(!o.p4)continue;const fp=FP[o.n];if(!fp)continue;
  for(let j=F((o.y-fp[1])/TS);j<=F((o.y-.01)/TS);j++)for(let i=F((o.x-fp[0]/2)/TS);i<=F((o.x+fp[0]/2-.01)/TS);i++)if(L.kc[j*MW+i]&&!(L.bridges.some(b=>i>=b.x0-1&&i<=b.x1&&j>=b.y0-1&&j<=b.y1))){blockedPath++;if(blockedPath<4)issues.push("dekor Phase 4 menutup jalur: "+o.n+" di tile "+i+","+j)}}
 for(const b of L.bridges){let bad=0;for(let x=b.x0*TS-4;x<=b.x1*TS+4;x+=2){let any=false;for(let y=b.y0*TS+6;y<=b.y1*TS&&!any;y+=2)if(freeAt(x,y))any=true;if(!any)bad++}let walkBad=0;for(let r=0;r<b.y1-b.y0;r++)for(let x=b.x0*TS-14;x<=b.x1*TS+14;x+=2)if(!freeAt(x,(b.y0+r)*TS+10))walkBad++;   /* jalan lurus di setiap baris dek (hero 10x6 px) */
  if(bad||walkBad)issues.push(b.id+": dek jembatan terblokir ("+bad+" kolom, "+walkBad+" titik jalan lurus)")}
 /* 7) PHASE 5: bangunan wajib ada, hierarki ukuran, dan tidak ada properti yang menimpa sprite bangunan */
 const REQ=["hall","shop","forge","tavern","pet","hero","portal"],miss=REQ.filter(t=>!B.some(b=>b.type===t));
 for(const t of miss)issues.push("Phase 5: bangunan wajib hilang: "+t);
 if(B.filter(b=>b.type==="house").length<8)issues.push("Phase 5: rumah warga kurang dari 8");
 let propOver=0;for(const b of B){const br={x0:b.x-b.w/2,x1:b.x+b.w/2,y0:b.y-b.h,y1:b.y};
  for(const o of L.objs){if(o.cv||o.cvs||o.n==="smoke"||o.n==="portal_aura"||o.n==="lamp_post")continue;const ox0=o.x-o.w/2,ox1=o.x+o.w/2,oy0=o.y-o.h,oy1=o.y;
   const w=Math.min(br.x1,ox1)-Math.max(br.x0,ox0),h=Math.min(br.y1,oy1)-Math.max(br.y0,oy0);
   if(w>2&&h>2&&o.y>b.y-2){propOver++;if(propOver<4)issues.push("Phase 5: properti menimpa bangunan: "+o.n+" × "+b.id)}}}
 const bigH=Math.max(...B.filter(b=>b.type==="house").map(b=>b.w*b.h)),minPub=Math.min(...B.filter(b=>b.type!=="house").map(b=>b.w*b.h));
 if(minPub<bigH)issues.push("Phase 5: ada bangunan publik lebih kecil dari rumah warga terbesar");
 const zc=[0,0,0,0];for(const b of B)zc[ZONES.findIndex(z=>z.id===b.zone)]++;
 const res={ok:!issues.length,map:{tiles:MW+"×"+MH,px:MW*TS+"×"+MH*TS,playable:(MW-2*BAND)+"×"+(MH-2*BAND)+" tile"},zones:ZONES.map(z=>z.name),
  buildings:{total:B.length,byType:B.reduce((o,b)=>(o[b.type]=(o[b.type]||0)+1,o),{}),byZone:Object.fromEntries(ZONES.map((z,i)=>[z.id,zc[i]]))},
  roads:L.roads.length,spots:L.spots.length,objects:L.objs.length,animated:L.objs.filter(o=>o.anim).length,
  collision:{cell:CELL+"px",cells:CW*CHh,blocked:L.blk.reduce((a,v)=>a+v,0)},
  reach:{freeCells8px:total,reachable,pct:+(reachable/total*100).toFixed(1),note:"sel bebas yang tidak terjangkau = ruang tertutup dekor (mis. antara pagar & semak), bukan jalan"},
  phase4:{river:{corridorTiles:(RW/TS)+"×"+MH,bridges:L.bridges.map(b=>({id:b.id,road:b.road,tiles:(b.x1-b.x0)+"×"+(b.y1-b.y0)})),roadsCutWithoutBridge:cut},greens:L.greens.map(g=>g.name),tidyTiles:L.p4.tidyTiles,propsAdded:L.p4.props,groundDecals:L.p4.decals,blockedPathProps:blockedPath},
  phase5:{required:REQ,missing:miss,houses:B.filter(b=>b.type==="house").length,propOverBuilding:propOver,sizes:Object.fromEntries(B.filter(b=>b.type!=="house").map(b=>[b.id,b.w+"×"+b.h]))},
  phase6:{exterior:A.exterior?A.exterior.EXT:[],version:A.exterior?A.exterior.version:0,plaqueBuildings:B.filter(b=>b.type!=="house").map(b=>b.id),houseNumbers:B.filter(b=>b.type==="house").length,portalAura:L.objs.filter(o=>o.n==="portal_aura").length,sizes:Object.fromEntries(B.filter(b=>b.type!=="house").map(b=>[b.id,b.w+"×"+b.h]))},
  boundaryLeak:leak,issues};
 if(own){L=null}
 return res}

/* snapshot seluruh peta 1x (untuk pengecekan tata letak) */
function snapshot(debug){
 const own=!L;if(own){L=buildLayout();indexObjs(L);mini=buildMini()}
 const c0=document.createElement("canvas");c0.width=MW*TS;c0.height=MH*TS;const c=c0.getContext("2d");c.imageSmoothingEnabled=false;
 const sc=ctx,sv=[vw,vh],sd=ST.debug,sm=ST.mini,scx=ST.cx,scy=ST.cy,sx=ST.x,sy=ST.y;ctx=c;vw=MW*TS;vh=MH*TS;ST.cx=0;ST.cy=0;ST.mini=false;ST.debug=!!debug;ST.x=-999;ST.y=-999;
 RG.all=true;L.map.render(c,0,0,vw,vh);render(0);RG.all=false;ctx=sc;vw=sv[0];vh=sv[1];RG.trim();ST.debug=sd;ST.mini=sm;ST.cx=scx;ST.cy=scy;ST.x=sx;ST.y=sy;
 return c0.toDataURL("image/png")}
/* ---------- benchmark: jalan lintas kota otomatis, ukur waktu render ---------- */
function bench(frames){
 frames=frames||600;const own=!L;if(own){L=buildLayout();indexObjs(L);mini=buildMini()}
 const c0=document.createElement("canvas");c0.width=vw=320;c0.height=vh=213;const c=c0.getContext("2d");c.imageSmoothingEnabled=false;
 const sc=ctx,sv=[vw,vh];ctx=c;RG.all=true;
 const cols=Math.ceil(MW/16),rows=Math.ceil(MH/16);const t0=performance.now();for(let i=0;i<cols*rows;i++)L.map._chunk(i%cols,F(i/cols));const bakeMs=performance.now()-t0;
 const wps=[[56,46],[56,46],[20,41],[20,41],[56,41],[100,41],[88,47],[56,60],[56,20],[96,16],[56,46]],keep={...ST};
 let wi=0,ts=[],tt=performance.now(),mx=0;ST.mini=true;
 for(let f=0;f<frames;f++){const w=wps[wi%wps.length],tx=w[0]*TS,ty=w[1]*TS;
  ST.cx=Math.max(0,Math.min(MW*TS-vw,tx-vw/2+Math.sin(f*.01)*30));ST.cy=Math.max(0,Math.min(MH*TS-vh,ty-vh/2));ST.x=tx;ST.y=ty;if(f%60===59)wi++;
  const a=performance.now();render(f/60);const d=performance.now()-a;ts.push(d);if(d>mx)mx=d}
 ts.sort((a,b)=>a-b);Object.assign(ST,keep);ctx=sc;RG.all=false;
 const avg=ts.reduce((a,b)=>a+b,0)/ts.length;
 const res={frames,viewport:vw+"×"+vh,avgMs:+avg.toFixed(3),p95Ms:+ts[F(ts.length*.95)].toFixed(3),maxMs:+mx.toFixed(2),bakeAllChunksMs:+bakeMs.toFixed(1),chunks:L.map.chunks.size,chunkMemMB:+(L.map.chunks.size*256*256*4/1048576).toFixed(1)};
 if(own)L=null;return res}

const check=()=>{if(location.hash==="#town"||location.hash==="#town-debug"){open();if(location.hash==="#town-debug"){ST.debug=true;if(fpsEl)fpsEl.style.display="block"}}};
window.addEventListener("hashchange",check);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(check,0));else setTimeout(check,0);
window.__townEnv={ST,hb,keys,TS,CELL,freeAt,drawPlayer,get objs(){return L.objs},get ptr(){return ptr},get zoom(){return zoom},get ctx(){return ctx},get running(){return running},get ov(){return ov},get zEl(){return zEl}};   /* PHASE 8: akses runtime untuk navigasi interior */
window.__townRegions={get cur(){return RG.cur},names:RG.names.map(n=>n.n),at:(x,y)=>RG.at(x,y,-1),rect:RG.rect,stats:RG.stats,get phase(){return RG.ph},
 travel(i){const P=[[56,46.5],[92,42],[30,66.5],[80,66.5]][i];if(!P||!L)return false;ST.x=P[0]*TS;ST.y=P[1]*TS;return true}};   /* travel(i): teleport uji ke wilayah i (0 BL,1 TL,2 BD,3 Tenggara) */
window.__town={open,close,validate,bench,snapshot,get layout(){if(!L){L=buildLayout();indexObjs(L);mini=buildMini()}return{zones:ZONES,buildings:L.buildings,roads:L.roads,spots:L.spots,greens:L.greens,bridges:L.bridges.map(b=>({id:b.id,name:b.name,road:b.road,tile:{x:b.x0,y:b.y0,w:b.x1-b.x0,h:b.y1-b.y0}})),river:{x:RX0/TS,w:RW/TS,note:"sungai utara→selatan; air = koridor piksel (collision aktif), jembatan = dek bebas"},bounds:{w:MW,h:MH,band:BAND,tile:TS}}},
 get BUILDINGS(){return this.layout.buildings},get flow(){return RIV?RIV.flow:null},get waterfall(){return WFX?{x:WFX.XC,baseY:WFG.BYW,w:WFG.W,h:WFG.H,frames:WFX.frames.length,poolY0:WFG.Y0}:null},get SPOTS(){return L?L.spots:null},ZONES,state:ST,get running(){return running}};
})();
});

/* >>> blok #43 [town-link] */
HC.add(43,"town-link",function(){
/* ===== TOWN HUB — KONEKSI KE GAMEPLAY UTAMA =====
   Menambahkan tombol "Town Hub" di menu utama. Memakai window.__town apa adanya (peta, collision, kontrol WASD/panah/pointer, Tab ganti hero).
   Tidak mengubah akses dungeon lama (Start Game, mode, pause, dll), save, kartu, pet, senjata, maupun combat.
   Pemain selalu muncul di titik spawn kota (alun-alun pusat); Esc / "Tutup" kembali ke menu utama. #town di URL tetap berfungsi. */
(()=>{
"use strict";
const start=document.getElementById("btn-start"),T=window.__town;
if(!start||!T||!T.state||document.getElementById("btn-town"))return;
const S=T.state,SP={x:S.x,y:S.y};
const b=document.createElement("button");
b.id="btn-town";b.type="button";b.className="btn ghost";b.textContent="Town Hub";
b.setAttribute("aria-label","Masuk Town Hub (jelajahi kota)");
b.addEventListener("click",()=>{
 if(T.running)return;
 S.x=SP.x;S.y=SP.y;S.vx=0;S.vy=0;S.moving=false;S.face=1;   /* spawn kota */
 try{T.open()}catch(e){console.error("[TownLink] gagal membuka kota",e)}});
start.after(b);
})();
});

/* >>> blok #44 [town-interior-module] */
HC.add(44,"town-interior-module",function(){
/* ===== TOWN HUB UPDATE 1.2 — PHASE 7: INTERIOR DESIGN =====
   Modul mandiri: rancangan interior 7 jenis bangunan (Town Hall, General Shop, Blacksmith, Tavern, Pet House, Hero Hall, Rumah penduduk x3 varian).
   HANYA desain visual + data tata letak + peta collision untuk fase berikutnya. Belum ada interaksi, NPC, atau sistem masuk/keluar.
   Tidak mengubah eksterior, layout kota, gameplay, save data, maupun key localStorage. Tidak menambah aset gambar baru:
   semua furnitur/lantai/dinding dari window.__townAssets (itile, interior, prop, kit) + aset lama game (chest, koin, ramuan, lilin, obor, bendera).
   Tata letak: grid 16 px. Baris 0 = balok atas, baris 1-2 = dinding belakang, lantai mulai baris 3; kolom tepi + baris bawah = dinding;
   pintu di tengah baris bawah (hanya visual; titik spawn = tile di depan pintu). Lebar ruangan ganjil agar pintu & karpet simetris.
   API: window.__townInterior = { IDS, ROOMS, render(ctx,id,{x,y,scale,t,grid,collision,light}), info(id), validate(), sheet(canvas,opts), openPreview(id), closePreview() }
   Pratinjau: buka game dengan  #town-interiors  di URL. Tanpa itu, tidak ada yang berubah di game. */
(()=>{
"use strict";
const A=window.__townAssets;if(!A||window.__townInterior)return;
const TS=16,R=Math.round,TAU=Math.PI*2;
const FP={bed:[1,2],stairs:[1,2],fireplace:[2,1],forge:[2,1],bench:[2,1],counter:[2,1],bar_counter:[3,1],shelf_goods:[2,1],shelf_books:[2,1],shelf_potions:[2,1],map_table:[2,1],table_int:[2,1],
 rug_large:null,rug_small:null,exit_mat:null,light_shaft:null,banner_wall:null,door_int:null,candle_a:null,candle_b:null,coin:null,potion_hp:null,potion_en:null,flasks_a:null,flasks_b:null,keys:null,side_torch:null,torch:null,flag:null,window_lit:null,window_shutter:null};
const SZ=n=>{if(A.has(n)){const i=A.info(n);return[i.w,i.h]}return[16,16]};
/* ---------- parser objek: "nama@tx,ty^raise flags(f=flip, ~=tanpa collision, !=gambar sebelum lantai-objek)" ---------- */
const RX=/^(\w+)@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)(\^-?\d+)?([f~!]*)$/;
function obj(s){const m=RX.exec(s);if(!m)throw new Error("objek tidak valid: "+s);const n=m[1],tx=+m[2],ty=+m[3],ra=m[4]?+m[4].slice(1):0,fl=m[5]||"",[w,h]=SZ(n);
 const left=tx*TS,cx=left+w/2,by=(ty+1)*TS-ra;
 let fp=n in FP?FP[n]:[Math.ceil(w/TS),1];if(fl.includes("~"))fp=null;
 let box=null;if(fp){const x0=Math.floor(left/TS+1e-6),x1=Math.ceil((left+w)/TS-1e-6)-1;box={x0,x1:Math.max(x0,Math.min(x1,x0+Math.max(fp[0],Math.ceil(w/TS))-1)),y0:Math.floor(ty)-fp[1]+1,y1:Math.floor(ty)}}
 return{n,tx,ty,cx,by,w,h,flip:fl.includes("f"),floor:fl.includes("!"),box,ra,s}}
/* ---------- definisi ruangan ---------- */
const ROOMS={};
function room(id,o){ROOMS[id]=o}
/* TOWN HALL 23x15 — balai kota: aula batu, karpet merah menuju meja wali kota, panji, pilar, area rapat */
room("town_hall",{name:"Town Hall",W:23,H:15,floor:"floor_stone",wall:"wall_int_plaster",ambient:[26,12,30,.2],
 objs:[
  ...[5,7,9,11,13].map(y=>`rug_large@10,${y}!`),
  "counter@8.5,5","counter@10.5,5","counter@12.5,5","chair@11,4","coin@9,5^14~","keys@13.2,5^14~","candle_a@11.5,5^14~",
  "shelf_books@2,3","shelf_books@19,3","chest@1,5","chest@21,5",
  "pillar@6,7","pillar@16,7","pillar@6,11","pillar@16,11",
  "map_table@2,9","chair@2,10","chair@3,10","candle_a@2.6,9^13~",
  "table_int@18,9","chair@18,10","chair@19,10","candle_a@18.6,9^13~",
  "potted_plant@1,3","potted_plant@21,3","potted_plant@1,13","potted_plant@21,13","bench@4,13","bench@17,13",
  "banner_wall@3,2","banner_wall@7,2","banner_wall@15,2","banner_wall@19,2","flag@11,2","window_lit@5,2","window_lit@17,2","window_lit@9,2","window_lit@13,2",
  "side_torch@6.5,2","side_torch@15.5,2","side_torch@1.5,8","side_torch@20.5,8",
  "light_shaft@5,5~","light_shaft@17,5~"]});
/* GENERAL SHOP 17x11 — rak dagangan di dinding, konter kasir, peti & karung stok, karpet sambutan */
room("general_shop",{name:"General Shop",W:17,H:11,floor:"floor_wood_a",wall:"wall_int_plaster",ambient:[34,20,16,.14],
 objs:[
  "rug_small@7.5,9!","rug_large@6.5,6!",
  "shelf_goods@1,3","shelf_potions@3,3","shelf_goods@5,3","window_lit@7.5,2","shelf_goods@10,3","shelf_potions@12,3",
  "counter@9,6","counter@11,6","coin@9.5,6^13~","potion_hp@11.2,6^13~","keys@12.4,6^13~","flasks_a@10.2,6^13~","chair@13,5",
  "crate@1,8","crate@2,8","sacks@1,7","barrel@15,8","barrel@15,7","chest@15,4","crate@15,9",
  "potted_plant@1,9","potted_plant@15,5~","side_torch@2.5,2","side_torch@13.5,2","banner_wall@8.5,2^0",
  "light_shaft@7.5,5~"]});
/* BLACKSMITH 17x11 — tungku & landasan di belakang, rak senjata, patung zirah, karung arang */
room("blacksmith",{name:"Blacksmith",W:17,H:11,floor:"floor_stone",wall:"wall_int_beam",ambient:[30,14,10,.28],
 objs:[
  "rug_small@7.5,9!",
  "forge@7,3","anvil@5.5,5","anvil@10.5,5","barrel@9.5,3","sacks@11,3","sacks@12,3","crate@13,3",
  "weapon_rack@1,3","weapon_rack@2,3","weapon_rack@3,3","armor_stand@14,3","armor_stand@15,3",
  "counter@2,7","counter@4,7","flasks_a@2.4,7^13~","coin@4.6,7^13~","chest@15,6","barrel@1,9","crate@15,8","crate@14,8~",
  "side_torch@5.5,2","side_torch@11.5,2","torch@8.2,2~","campfire@8,6~"]});
/* TAVERN 21x13 — bar panjang di belakang, tong, perapian, meja-bangku, tangga ke penginapan */
room("tavern",{name:"Tavern",W:21,H:13,floor:"floor_wood_a",wall:"wall_int_wood",ambient:[34,18,10,.22],
 objs:[
  "rug_large@9,10!","rug_large@9,8!","rug_small@15.5,5!",
  "stairs@3,4","chest@5,3",
  "shelf_potions@7,3","shelf_potions@9,3","shelf_goods@11,3",
  "bar_counter@6.5,5","bar_counter@9.5,5","candle_a@7,5^12~","flasks_b@9.5,5^12~","flasks_a@11,5^12~",
  "barrel@1,3","barrel@2,3","barrel@1,4","barrel@18,3",
  "fireplace@15.5,3","stool@14,5","stool@17,5",
  "table_int@2,8","stool@1,8","stool@4,8","candle_a@2.6,8^13~",
  "table_int@2,11","stool@1,11","stool@4,11","candle_a@2.6,11^13~",
  "table_int@15,8","stool@14,8","stool@17,8","candle_a@15.6,8^13~",
  "table_int@15,11","stool@14,11","stool@17,11","candle_a@15.6,11^13~",
  "potted_plant@19,5","potted_plant@19,11",
  "window_lit@13,2","window_lit@3,2","side_torch@5.5,2","side_torch@12.5,2","side_torch@19.5,2","banner_wall@18,2"]});
/* PET HOUSE 17x11 — sudut keranjang & mangkuk hewan, jerami, rak pakan, konter */
room("pet_house",{name:"Pet House",W:17,H:11,floor:"floor_wood_b",wall:"wall_int_plaster",ambient:[28,22,14,.12],
 objs:[
  "rug_small@3.5,6!","rug_small@7.5,9!",
  "pet_basket@1,3","pet_bowl@2,3","pet_basket@3,3","pet_bowl@4,3","pet_basket@5,3",
  "haystack@7,3","haystack@8,3","haystack@7,4","window_lit@8.5,2",
  "shelf_goods@10,3","shelf_goods@12,3","counter@10,6","counter@12,6","flasks_a@10.4,6^13~","coin@12.6,6^13~","stool@14,5",
  "pet_basket@1,7","pet_bowl@2,7","pet_basket@1,8~","crate@15,3~","chest@14,3",
  "potted_plant@1,9","potted_plant@15,9","flowerbed@15,8","stool@5,7",
  "side_torch@2.5,2","side_torch@14.5,2","banner_wall@6,2","light_shaft@8.5,5~"]});
/* HERO HALL 21x13 — meja peta strategi, deretan senjata & zirah, panji biru, pilar, karpet panjang */
room("hero_hall",{name:"Hero Hall",W:21,H:13,floor:"floor_stone",wall:"wall_int_plaster",ambient:[22,14,34,.2],
 objs:[
  "rug_large@9,6!","rug_large@9,8!","rug_large@9,10!","rug_large@9,12!",
  "map_table@9.5,6","chair@8,6","chair@12,6","chair@10.5,7","candle_a@10.2,6^13~",
  "shelf_books@1,3","shelf_books@18,3",
  "weapon_rack@1,5","weapon_rack@1,6","weapon_rack@1,7","armor_stand@19,5","armor_stand@19,6","armor_stand@19,7",
  "pillar@5,7","pillar@15,7","pillar@5,11","pillar@15,11",
  "bench@3,11","table_int@16,10","chair@16,11","chair@17,11","potted_plant@1,11","potted_plant@19,11","chest@19,3~",
  "banner_wall@3,2","banner_wall@7,2","banner_wall@13,2","banner_wall@17,2","flag@10,2","window_lit@5,2","window_lit@15,2",
  "side_torch@8.5,2","side_torch@11.5,2","light_shaft@5,5~","light_shaft@15,5~"]});
/* RUMAH PENDUDUK 13x9 — tiga varian: A keluarga (2 ranjang+perapian), B pondok (dapur), C cendekiawan (rak buku & meja tulis) */
room("house_a",{name:"Rumah — Keluarga",W:13,H:9,floor:"floor_wood_a",wall:"wall_int_plaster",ambient:[34,20,14,.14],
 objs:[
  "rug_small@2.5,6!","rug_small@7.5,4!",
  "bed@1,4","bed@3,4","shelf_books@5,3","fireplace@8,3","candle_a@7.3,5^13~",
  "table_int@7,5","chair@7,6","chair@8,6","potted_plant@11,3","potted_plant@11,7","chest@1,7","stool@10,5~",
  "window_lit@3,2~","window_lit@10,2","side_torch@5.5,2"]});
room("house_b",{name:"Rumah — Pondok",W:13,H:9,floor:"floor_wood_b",wall:"wall_int_wood",ambient:[34,22,14,.12],
 objs:[
  "rug_small@5.5,5!","bed@1,4","cauldron@8,3","shelf_goods@4,3","shelf_goods@6,3","barrel@10,3","potted_plant@11,3",
  "table_int@3,6","stool@3,7","stool@4,7","candle_a@3.6,6^13~","chest@11,6","potted_plant@11,7","crate@10,4~",
  "window_lit@8,2~","window_lit@10.5,2~","side_torch@2.5,2"]});
room("house_c",{name:"Rumah — Cendekiawan",W:13,H:9,floor:"floor_wood_a",wall:"wall_int_plaster",ambient:[26,20,30,.16],
 objs:[
  "rug_small@6.5,6!","rug_small@2.5,4!",
  "bed@11,4","shelf_books@1,3","shelf_books@3,3","map_table@6.5,5","chair@7,6","candle_a@6.9,5^13~","chest@8,3","potted_plant@1,7",
  "window_lit@6,2","window_lit@9,2~","side_torch@5.5,2","side_torch@10.5,2~","stool@9.5,4~"]});
const IDS=Object.keys(ROOMS);
/* ---------- pra-proses: objek, collision, spawn ---------- */
for(const id of IDS){const r=ROOMS[id];r.id=id;r.c=(r.W-1)/2;r.items=r.objs.map(obj);
 r.door={tx:r.c,ty:r.H-1};r.spawn={tx:r.c,ty:r.H-2};
 const g=Array.from({length:r.H},(_,y)=>Array.from({length:r.W},(_,x)=>(x===0||x===r.W-1||y<3||y===r.H-1)?1:0));r.grid=g;
 g[r.H-1][r.c]=0;      /* celah pintu */
 r.conflicts=[];const own=Array.from({length:r.H},()=>Array(r.W).fill(null));
 for(const it of r.items){if(!it.box)continue;for(let y=it.box.y0;y<=it.box.y1;y++)for(let x=it.box.x0;x<=it.box.x1;x++){
  if(y<3||y>r.H-2||x<1||x>r.W-2){r.conflicts.push(it.s+" di luar lantai");continue}
  if(own[y][x]&&own[y][x]!==it){r.conflicts.push(it.s+" bertumpuk dengan "+own[y][x].s)}else own[y][x]=it;g[y][x]=2}}}
/* ---------- validasi ruang gerak ---------- */
function analyze(id){const r=ROOMS[id],g=r.grid;let floor=0,free=0;
 for(let y=3;y<r.H-1;y++)for(let x=1;x<r.W-1;x++){floor++;if(!g[y][x])free++}
 const seen=Array.from({length:r.H},()=>Array(r.W).fill(false)),q=[[r.c,r.H-2]];if(g[r.H-2][r.c]){return{id,floor,free,reach:0,pct:0,reachPct:0,narrow:99,conflicts:r.conflicts,ok:false}}
 seen[r.H-2][r.c]=true;let reach=0;
 while(q.length){const[x,y]=q.pop();reach++;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;
  if(nx<1||nx>r.W-2||ny<3||ny>r.H-2||seen[ny][nx]||g[ny][nx])continue;seen[ny][nx]=true;q.push([nx,ny])}}
 /* lebar celah: tile bebas yang punya tetangga bebas minimal 2 (kiri/kanan atau atas/bawah) -> deteksi lorong 1 tile */
 let narrow=0;for(let y=3;y<r.H-1;y++)for(let x=1;x<r.W-1;x++){if(g[y][x]||!seen[y][x])continue;
  const hw=(!g[y][x-1]&&x>1?1:0)+(!g[y][x+1]&&x<r.W-2?1:0),vw=(!g[y-1][x]&&y>3?1:0)+(!g[y+1][x]&&y<r.H-2?1:0);
  if(hw===0&&vw===0)narrow++}
 /* tile bebas yang terisolasi (tidak terjangkau) */
 let lost=0;for(let y=3;y<r.H-1;y++)for(let x=1;x<r.W-1;x++)if(!g[y][x]&&!seen[y][x])lost++;
 /* lebar kotak bebas terbesar */
 let best=0;for(let y=3;y<r.H-1;y++)for(let x=1;x<r.W-1;x++)for(let s=1;s<=8;s++){let ok=true;for(let j=0;j<s&&ok;j++)for(let i=0;i<s;i++){const yy=y+j,xx=x+i;if(yy>r.H-2||xx>r.W-2||g[yy][xx]){ok=false;break}}if(ok)best=Math.max(best,s);else break}
 return{id,floor,free,pct:Math.round(free/floor*100),reach,lost,narrow,open:best,conflicts:r.conflicts,items:r.items.length,ok:r.conflicts.length===0&&lost===0&&free/floor>=.55&&best>=3}}
function validate(){const out=IDS.map(analyze);return{ok:out.every(o=>o.ok),rooms:out}}
function info(id){const r=ROOMS[id];return r&&{id,name:r.name,w:r.W*TS,h:r.H*TS,tiles:[r.W,r.H],spawn:r.spawn,door:r.door,items:r.items.length,analysis:analyze(id)}}
/* ---------- render ---------- */
const tile=(c,n,x,y,t)=>{const f=A.get(n,t);if(f)c.drawImage(f,x,y)};
function spr(c,it,t,floorPass){
 if(A.has(it.n)){const tl=A.info(it.n).anchor==="tl";if(tl)A.draw(c,it.n,R(it.tx*TS),R(it.by-it.h),{t,flip:false});else A.draw(c,it.n,it.cx,it.by,{t,flip:it.flip});return}
 const img=A.reuse&&A.reuse(it.n,t);if(!img)return;
 if(it.flip){c.save();c.translate(R(it.cx),0);c.scale(-1,1);c.drawImage(img,-8,R(it.by-16));c.restore()}else c.drawImage(img,R(it.cx-8),R(it.by-16))}
function lightsOf(r){const L=[];
 for(const it of r.items){const n=it.n;
  if(n==="side_torch"||n==="torch")L.push([it.cx,it.by-8,34,"255,170,70",.55,1]);
  else if(n==="fireplace")L.push([it.cx,it.by-8,70,"255,140,50",.7,1]);
  else if(n==="forge")L.push([it.cx,it.by-8,76,"255,120,40",.8,1]);
  else if(n==="campfire")L.push([it.cx,it.by-6,34,"255,150,60",.45,1]);
  else if(n==="candle_a"||n==="candle_b")L.push([it.cx,it.by-8,20,"255,200,110",.5,1]);
  else if(n==="window_lit"&&!it.s.includes("~"))L.push([it.cx,it.by+14,30,"255,240,190",.22,0]);
  else if(n==="cauldron")L.push([it.cx,it.by-8,22,"140,255,150",.28,1])}
 return L}
function render(ctx,id,o){o=o||{};const r=ROOMS[id];if(!r)return false;const t=o.t||0,s=o.scale||1;
 ctx.save();ctx.translate(o.x||0,o.y||0);ctx.scale(s,s);ctx.imageSmoothingEnabled=false;
 const W=r.W,H=r.H;
 /* lantai */
 for(let y=3;y<H-1;y++)for(let x=1;x<W-1;x++)tile(ctx,(r.floor==="floor_wood_a"&&(x+y)%7===0)?"floor_wood_b":r.floor,x*TS,y*TS,t);
 /* dinding: balok atas, muka dinding belakang, tepi */
 for(let x=0;x<W;x++){tile(ctx,"wall_int_beam",x*TS,0,t);for(let y=1;y<=2;y++)tile(ctx,(x===0||x===W-1)?"wall_int_beam":r.wall,x*TS,y*TS,t)}
 for(let y=3;y<H;y++){tile(ctx,"wall_int_beam",0,y*TS,t);tile(ctx,"wall_int_beam",(W-1)*TS,y*TS,t)}
 for(let x=1;x<W-1;x++)tile(ctx,"wall_int_beam",x*TS,(H-1)*TS,t);
 /* bayangan dinding ke lantai */
 const sg=ctx.createLinearGradient(0,3*TS,0,3*TS+14);sg.addColorStop(0,"rgba(10,5,20,.38)");sg.addColorStop(1,"rgba(10,5,20,0)");ctx.fillStyle=sg;ctx.fillRect(TS,3*TS,(W-2)*TS,14);
 const sl=ctx.createLinearGradient(TS,0,TS+10,0);sl.addColorStop(0,"rgba(10,5,20,.28)");sl.addColorStop(1,"rgba(10,5,20,0)");ctx.fillStyle=sl;ctx.fillRect(TS,3*TS,10,(H-4)*TS);
 const sr=ctx.createLinearGradient((W-1)*TS,0,(W-1)*TS-10,0);sr.addColorStop(0,"rgba(10,5,20,.28)");sr.addColorStop(1,"rgba(10,5,20,0)");ctx.fillStyle=sr;ctx.fillRect((W-1)*TS-10,3*TS,10,(H-4)*TS);
 /* pintu (visual saja) + keset */
 const dx=r.c*TS+8;
 /* objek: lantai-level dulu, lalu dinding-deco, lalu urut Y */
 const flat=r.items.filter(i=>i.floor),rest=r.items.filter(i=>!i.floor&&i.n!=="light_shaft");
 for(const i of flat)spr(ctx,i,t);
 ctx.fillStyle="rgba(0,0,0,.0)";
 A.draw(ctx,"exit_mat",r.c*TS,(H-1)*TS-8,{});
 const wallDeco=rest.filter(i=>["banner_wall","window_lit","side_torch","torch","flag"].includes(i.n)),body=rest.filter(i=>!wallDeco.includes(i));
 for(const i of wallDeco)spr(ctx,i,t);
 A.draw(ctx,"door_int",dx,H*TS,{});
 body.sort((a,b)=>(a.by-b.by)||(a.cx-b.cx));
 for(const i of body){const sh=i.box&&!["chair","stool"].includes(i.n)&&i.h>=16;
  if(i.box&&i.n!=="rug_large"){ctx.fillStyle="rgba(10,5,20,.22)";ctx.beginPath();ctx.ellipse(i.cx,i.by-1,Math.min(i.w/2+1,14),2.2,0,0,TAU);ctx.fill()}
  spr(ctx,i,t)}
 /* cahaya */
 if(o.light!==false){
  const am=r.ambient;ctx.fillStyle="rgba("+am[0]+","+am[1]+","+am[2]+","+am[3]+")";ctx.fillRect(0,0,W*TS,H*TS);
  ctx.save();ctx.globalCompositeOperation="lighter";
  for(const[x,y,rad,rgb,a,fl]of lightsOf(r)){const f=fl?(.82+.18*Math.sin(t*9+x*.37)+.05*Math.sin(t*23+y)):1,g=ctx.createRadialGradient(x,y,1,x,y,rad);g.addColorStop(0,"rgba("+rgb+","+(a*f)+")");g.addColorStop(1,"rgba("+rgb+",0)");ctx.fillStyle=g;ctx.fillRect(x-rad,y-rad,rad*2,rad*2)}
  for(const i of r.items)if(i.n==="light_shaft")spr(ctx,i,t);
  ctx.restore();
  const vg=ctx.createRadialGradient(W*TS/2,H*TS/2,Math.min(W,H)*TS*.35,W*TS/2,H*TS/2,Math.max(W,H)*TS*.62);vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(6,2,14,.36)");ctx.fillStyle=vg;ctx.fillRect(0,0,W*TS,H*TS)}
 if(o.collision){for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=r.grid[y][x];if(!v)continue;ctx.fillStyle=v===2?"rgba(255,70,70,.38)":"rgba(70,120,255,.22)";ctx.fillRect(x*TS,y*TS,TS,TS)}
  ctx.fillStyle="rgba(80,255,140,.55)";ctx.fillRect(r.spawn.tx*TS+4,r.spawn.ty*TS+4,8,8)}
 if(o.grid){ctx.strokeStyle="rgba(255,255,255,.12)";ctx.lineWidth=.5;ctx.beginPath();for(let x=0;x<=W;x++){ctx.moveTo(x*TS,0);ctx.lineTo(x*TS,H*TS)}for(let y=0;y<=H;y++){ctx.moveTo(0,y*TS);ctx.lineTo(W*TS,y*TS)}ctx.stroke()}
 ctx.restore();return true}
/* ---------- contact sheet ---------- */
function sheet(cv,o){o=o||{};const sc=o.scale||2,pad=14,lab=14,cols=2,order=o.order||IDS;
 const cw=Math.max(...order.map(i=>ROOMS[i].W))*TS*sc,rows=Math.ceil(order.length/cols);
 const hs=[];for(let r=0;r<rows;r++){let m=0;for(let c=0;c<cols;c++){const id=order[r*cols+c];if(id)m=Math.max(m,ROOMS[id].H*TS*sc)}hs.push(m)}
 cv.width=cols*(cw+pad)+pad;cv.height=hs.reduce((a,b)=>a+b+lab+pad,0)+pad;const c=cv.getContext("2d");c.fillStyle="#120b1e";c.fillRect(0,0,cv.width,cv.height);
 let y=pad;for(let r=0;r<rows;r++){for(let k=0;k<cols;k++){const id=order[r*cols+k];if(!id)continue;const x=pad+k*(cw+pad);
  c.fillStyle="#ecd9ae";c.font="bold 11px monospace";c.fillText(ROOMS[id].name+"  ("+ROOMS[id].W+"×"+ROOMS[id].H+" tile)",x,y+10);
  render(c,id,{x,y:y+lab,scale:sc,t:o.t||1.2,collision:o.collision,grid:o.grid})}y+=hs[r]+lab+pad}return cv}
/* ---------- pratinjau ---------- */
let pv=null,raf=0;
function closePreview(){if(pv){cancelAnimationFrame(raf);pv.remove();pv=null}}
function openPreview(id){
 closePreview();id=id&&ROOMS[id]?id:IDS[0];let tg={grid:false,collision:false,light:true},t0=performance.now();
 pv=document.createElement("div");pv.id="town-interior-preview";
 pv.style.cssText="position:fixed;inset:0;z-index:99999;background:#120b1e;color:#ecd9ae;font:13px/1.4 ui-monospace,Menlo,Consolas,monospace;overflow:auto;padding:10px";
 const bar=document.createElement("div");bar.style.cssText="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px";pv.appendChild(bar);
 const cv=document.createElement("canvas");cv.style.cssText="width:100%;max-width:1100px;image-rendering:pixelated;background:#000;display:block;border:2px solid #3b2656";pv.appendChild(cv);
 const inf=document.createElement("div");inf.style.cssText="margin-top:8px;max-width:1100px;opacity:.9";pv.appendChild(inf);
 const mk=(t,fn,on)=>{const b=document.createElement("button");b.textContent=t;b.style.cssText="background:#2a1a3d;color:#ecd9ae;border:1px solid #3b2656;padding:8px 10px;font:inherit;cursor:pointer;min-height:38px";b.onclick=fn;bar.appendChild(b);return b};
 const tabs={};for(const k of IDS)tabs[k]=mk(ROOMS[k].name,()=>{id=k;draw()});
 const tb={};for(const[k,l]of[["light","Cahaya"],["grid","Grid"],["collision","Collision"]])tb[k]=mk(l,()=>{tg[k]=!tg[k];draw()});
 mk("Tutup",closePreview);
 function draw(){const r=ROOMS[id];for(const k in tabs){tabs[k].style.background=k===id?"#f2c14e":"#2a1a3d";tabs[k].style.color=k===id?"#120b1e":"#ecd9ae"}
  for(const k in tb){tb[k].style.background=tg[k]?"#7dffa8":"#2a1a3d";tb[k].style.color=tg[k]?"#120b1e":"#ecd9ae"}
  cv.width=r.W*TS;cv.height=r.H*TS;const a=analyze(id);
  inf.innerHTML="<b>"+r.name+"</b> · "+r.W+"×"+r.H+" tile ("+r.W*TS+"×"+r.H*TS+" px) · "+a.items+" objek · lantai bebas "+a.pct+"% · kotak bebas terbesar "+a.open+"×"+a.open+" tile · "+(a.ok?"<span style='color:#7dffa8'>OK</span>":"<span style='color:#ff6b6b'>PERIKSA</span>")+"<br>Spawn (tile): "+r.spawn.tx+","+r.spawn.ty+" · pintu: "+r.door.tx+","+r.door.ty+" (visual saja)"}
 draw();
 (function loop(now){raf=requestAnimationFrame(loop);render(cv.getContext("2d"),id,{t:(now-t0)/1000,grid:tg.grid,collision:tg.collision,light:tg.light})})(performance.now());
 return pv}
window.__townInterior={IDS,ROOMS,TS,render,info,validate,sheet,openPreview,closePreview,analyze,version:7};
if(/town-interiors/.test(location.hash)){const w=setInterval(()=>{if(A.reuse&&A.reuse("chest")){clearInterval(w);openPreview()}},300);setTimeout(()=>clearInterval(w),8000)}
})();
});

/* >>> blok #45 [town-navigation-module] */
HC.add(45,"town-navigation-module",function(){
/* ===== TOWN HUB UPDATE 1.2 — PHASE 8: INTERIOR NAVIGATION =====
   Navigasi keluar-masuk seluruh bangunan Town Hub. TIDAK mengubah desain interior/eksterior, layout kota, collision kota,
   NPC/dialog/toko (belum ada), maupun gameplay/save. Tidak menambah key localStorage.
   MASUK  : berjalan ke pintu bangunan lalu tekan ↑ / W (atau geser/ketuk pointer ke arah pintu) saat berada di depan pintu.
            Muncul petunjuk "↑ Masuk: <nama>". Transisi fade-out → fade-in; input dikunci selama transisi.
   DALAM  : kontrol/kecepatan/hitbox sama persis dengan kota (WASD/panah/pointer, Tab ganti hero). Collision memakai grid interior
            Phase 7 (dinding & furnitur). Pemain muncul di tile spawn Phase 7 (depan pintu). Urutan kedalaman: furnitur di depan pemain
            digambar menutupi pemain; pencahayaan diterapkan juga ke pemain.
   KELUAR : berjalan ke pintu (↓) atau Esc → pemain muncul tepat di depan pintu bangunan tadi di kota (kamera kembali ke lokasi sebelumnya).
            Esc di kota tetap menutup Town Hub seperti sebelumnya.
   Pemetaan: Town Hall→town_hall · Toko→general_shop · Pandai Besi→blacksmith · Tavern→tavern · Pet House→pet_house · Hero Hall→hero_hall ·
             16 rumah→house_a/b/c (bergilir). Gerbang Portal Dungeon tidak punya interior (tidak ada perubahan).
   Hook ke modul peta kota (patch kecil): loop (frame/afterStep/overlay), Esc, close(), dan window.__townEnv (ST, keys, freeAt, drawPlayer, dll).
   API: window.__townNav = { inside, locked, enter(buildingId), exit(), validate(), state } */
(()=>{
"use strict";
const TI=window.__townInterior,TN=window.__town,A=window.__townAssets;
if(!TI||!TN||!A){console.warn("[TownNav] modul kota/interior tidak ditemukan; navigasi dilewati");return}
const TS=16,F=Math.floor,R=Math.round,TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const MAP={hall:"town_hall",shop:"general_shop",forge:"blacksmith",tavern:"tavern",pet:"pet_house",hero:"hero_hall",cave:"underground_mine"},HOUSES=["house_a","house_b","house_c"];
const roomOf=b=>{if(MAP[b.type])return MAP[b.type];if(b.type==="house"){const n=parseInt(String(b.id).replace(/\D/g,""),10)||1;return HOUSES[(n-1)%3]}return null};
const HB={hw:5,h:6},SPEED=76;
const HELP_OUT="WASD/panah: jalan · Space: interaksi · ↑ di depan pintu: masuk · Tab: ganti hero · M: minimap · F3: debug";
const HELP_IN="WASD/panah: jalan · Space: interaksi · ↓ di pintu atau Esc: keluar · Tab: ganti hero · F3: debug";
const FRONT_SKIP=["banner_wall","window_lit","side_torch","torch","flag","light_shaft","rug_large","rug_small","exit_mat"];
const S={inside:false,locked:false,ph:"none",t:0,dur:.2,cb:null,cool:0,from:null,id:null,room:null,b:null,cam:{x:0,y:0},rc:null,rcx:null,front:[],lights:[],prompt:null,info:null};
let yMinCache=null;
const E=()=>window.__townEnv;
const css=document.createElement("style");css.id="town-nav-css";
css.textContent="#town-map .tm-prompt{position:absolute;left:50%;bottom:34px;transform:translateX(-50%);background:rgba(26,15,34,.88);border:2px solid #e8b04d;color:#ffe9a8;font:700 12px ui-monospace,Menlo,Consolas,monospace;padding:6px 12px;letter-spacing:.04em;pointer-events:none;opacity:0;transition:opacity .15s;white-space:nowrap}#town-map .tm-prompt.on{opacity:1}";
document.head.appendChild(css);

/* ---------- util ---------- */
function bldgs(){return TN.layout.buildings}
function yMinOf(b){ /* y kaki terkecil yang masih bisa dicapai di depan pintu = batas collision bangunan */
 if(!yMinCache)yMinCache={};const k=b.id;if(yMinCache[k]!=null)return yMinCache[k];
 const env=E();let y=b.y-2,found=b.y+6;for(;y<b.y+30;y+=.5){if(env.freeAt(b.x,y)){found=y;break}}
 return yMinCache[k]=found}
function frontSpot(b){const env=E(),m=yMinOf(b);
 for(const[dx,dy]of[[0,16],[0,22],[-14,16],[14,16],[0,28],[-14,24],[14,24]]){const x=b.x+dx,y=m+dy;if(env.freeAt(x,y))return{x,y}}
 return{x:b.x,y:m+16}}
function prompt(text){const IX=window.__townInteract;if(IX){IX.navPrompt(text);return}   /* PHASE 10: petunjuk ditampilkan oleh sistem interaksi */
 const env=E();if(!env||!env.ov)return;
 if(!S.prompt||!S.prompt.isConnected){S.prompt=document.createElement("div");S.prompt.className="tm-prompt";env.ov.appendChild(S.prompt)}
 if(text){if(S.prompt.textContent!==text)S.prompt.textContent=text;S.prompt.classList.add("on")}else S.prompt.classList.remove("on")}
function help(inside){const env=E();if(!env||!env.ov)return;const h=env.ov.querySelector(".tm-help");if(h){const t=inside?HELP_IN:HELP_OUT;if(h.textContent!==t)h.textContent=t}}

/* ---------- transisi ---------- */
function fade(cb){S.locked=true;S.ph="out";S.t=0;S.dur=.2;S.cb=cb}
function tickFade(dt){
 if(S.ph==="none")return;S.t+=dt;
 if(S.ph==="out"&&S.t>=S.dur){const cb=S.cb;S.cb=null;if(cb)cb();S.ph="in";S.t=0;S.dur=.24}
 else if(S.ph==="in"&&S.t>=S.dur){S.ph="none";S.locked=false}}
function alpha(){return S.ph==="out"?cl(S.t/S.dur,0,1):S.ph==="in"?1-cl(S.t/S.dur,0,1):0}
function drawFade(){const env=E();if(!env||!env.ctx)return;const a=alpha();if(a<=0)return;const c=env.ctx;c.fillStyle="rgba(8,3,16,"+a.toFixed(3)+")";c.fillRect(0,0,c.canvas.width,c.canvas.height)}

/* ---------- masuk / keluar ---------- */
function enter(b){
 const id=roomOf(b),env=E();if(!id||!TI.ROOMS[id]||S.inside||S.locked||!env)return false;
 fade(()=>{
  const ST=env.ST,r=TI.ROOMS[id];
  S.from={x:ST.x,y:ST.y,cx:ST.cx,cy:ST.cy,face:ST.face};S.b=b;S.id=id;S.room=r;S.inside=true;
  ST.x=(r.spawn.tx+.5)*TS;ST.y=r.spawn.ty*TS+11;ST.vx=0;ST.vy=0;ST.moving=false;
  S.rc=document.createElement("canvas");S.rc.width=r.W*TS;S.rc.height=r.H*TS;S.rcx=S.rc.getContext("2d");S.rcx.imageSmoothingEnabled=false;
  S.front=r.items.filter(i=>!i.floor&&!FRONT_SKIP.includes(i.n)).sort((a,c2)=>a.by-c2.by);
  S.lights=lightsOf(r);S.cool=.45;camTo(0,true);
  if(env.zEl){env.zEl.textContent=r.name;env.zEl.style.opacity=1}help(true);prompt("")});
 return true}
function exit(){
 const env=E();if(!S.inside||S.locked||!env)return false;
 fade(()=>restoreOutside(true));return true}
function restoreOutside(full){
 const env=E(),ST=env.ST,b=S.b;if(!b)return;
 const sp=frontSpot(b);ST.x=sp.x;ST.y=sp.y;ST.vx=0;ST.vy=0;ST.moving=false;
 if(full&&S.from){ST.cx=S.from.cx;ST.cy=S.from.cy}
 ST.zone=-1;S.inside=false;S.cool=.7;S.rc=S.rcx=null;S.front=[];S.lights=[];help(false)}
function reset(){ /* dipanggil saat Town Hub ditutup */
 if(window.__townInteract)window.__townInteract.reset();if(window.__townNpc)window.__townNpc.reset();
 if(S.inside&&E())restoreOutside(false);
 S.inside=false;S.locked=false;S.ph="none";S.cb=null;S.cool=0;S.rc=S.rcx=null;if(S.prompt){S.prompt.remove();S.prompt=null}}
function escape(){if(S.locked)return true;if(window.__townInteract&&window.__townInteract.escape())return true;if(S.inside){exit();return true}return false}

/* ---------- interior: gerak, collision, kamera ---------- */
function freeI(r,x,y){const a=F((x-HB.hw)/TS),b=F((y-HB.h)/TS),c=F((x+HB.hw-.001)/TS),d=F((y-.001)/TS);
 if(a<0||b<0||c>=r.W||d>=r.H)return false;for(let j=b;j<=d;j++)for(let i=a;i<=c;i++)if(r.grid[j][i])return false;return true}
function camTo(dt,snap){const env=E(),ST=env.ST,r=S.room,vw=env.ctx.canvas.width,vh=env.ctx.canvas.height,k=snap?1:1-Math.exp(-dt*9);
 const tx=ST.x-vw/2,ty=ST.y-8-vh/2;S.cam.x+=(tx-S.cam.x)*k;S.cam.y+=(ty-S.cam.y)*k;
 const mx=r.W*TS-vw,my=r.H*TS-vh+(r.camPadB||0);S.cam.x=mx<=0?mx/2:cl(S.cam.x,0,mx);S.cam.y=my<=0?my/2:cl(S.cam.y,0,my)}   /* camPadB: ruang kamera ekstra di bawah ruangan (Tambang: pemain di pintu tidak tertutup tombol aksi combat) */
function stepInside(dt){
 const env=E(),ST=env.ST,K=env.keys,r=S.room,doorX=(r.c+.5)*TS;
 let dx=(K.ArrowRight||K.KeyD?1:0)-(K.ArrowLeft||K.KeyA?1:0),dy=(K.ArrowDown||K.KeyS?1:0)-(K.ArrowUp||K.KeyW?1:0);
 const ptr=env.ptr;if(ptr&&!dx&&!dy){const wx=ptr.x/env.zoom+S.cam.x,wy=ptr.y/env.zoom+S.cam.y,ex=wx-ST.x,ey=wy-(ST.y-8),d=Math.hypot(ex,ey);if(d>5){dx=ex/d;dy=ey/d}}
 const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}
 const sp=SPEED*dt;ST.moving=!!(dx||dy);if(dx)ST.face=dx>0?1:-1;
 /* corong pintu: sedikit menuntun ke tengah pintu saat menuju keluar (celah pintu hanya 1 tile) */
 if(dy>0&&ST.y>(r.H-3)*TS+6&&Math.abs(ST.x-doorX)<28){const nx=ST.x+cl(doorX-ST.x,-sp*.9,sp*.9);if(freeI(r,nx,ST.y))ST.x=nx}
 let nx=ST.x+dx*sp,ny=ST.y+dy*sp;
 if(freeI(r,nx,ST.y))ST.x=nx;if(freeI(r,ST.x,ny))ST.y=ny;
 if(!freeI(r,ST.x,ST.y)){ST.x=(r.spawn.tx+.5)*TS;ST.y=r.spawn.ty*TS+11}   /* pengaman: tidak mungkin terjebak */
 /* keluar: kaki masuk tile pintu */
 const inDoor=ST.y>=(r.H-1)*TS+5&&Math.abs(ST.x-doorX)<=8;
 if(inDoor&&S.cool<=0&&!S.locked)exit();
 prompt(!S.locked&&ST.y>(r.H-2)*TS&&Math.abs(ST.x-doorX)<=18?"Keluar":"")}

/* ---------- cahaya interior (salinan logika render Phase 7, supaya pemain ikut terkena cahaya) ---------- */
function lightsOf(r){const L=[];
 for(const it of r.items){const n=it.n;
  if(n==="side_torch"||n==="torch")L.push([it.cx,it.by-8,34,"255,170,70",.55,1]);
  else if(n==="fireplace")L.push([it.cx,it.by-8,70,"255,140,50",.7,1]);
  else if(n==="forge")L.push([it.cx,it.by-8,76,"255,120,40",.8,1]);
  else if(n==="campfire")L.push([it.cx,it.by-6,34,"255,150,60",.45,1]);
  else if(n==="candle_a"||n==="candle_b")L.push([it.cx,it.by-8,20,"255,200,110",.5,1]);
  else if(n==="window_lit"&&!it.s.includes("~"))L.push([it.cx,it.by+14,30,"255,240,190",.22,0]);
  else if(n==="cauldron")L.push([it.cx,it.by-8,22,"140,255,150",.28,1])}
 return L}
function sprite(c,it,t,ox,oy){
 {const oi=window.__townInteract&&window.__townInteract.chestImg(it);if(oi){c.drawImage(oi,R(it.cx-8-ox),R(it.by-oy-16));return}}
 if(A.has(it.n)){const tl=A.info(it.n).anchor==="tl";if(tl)A.draw(c,it.n,R(it.tx*TS)-ox,R(it.by-it.h)-oy,{t,flip:false});else A.draw(c,it.n,it.cx-ox,it.by-oy,{t,flip:it.flip});return}
 const img=A.reuse&&A.reuse(it.n,t);if(!img)return;
 if(it.flip){c.save();c.translate(R(it.cx-ox),0);c.scale(-1,1);c.drawImage(img,-8,R(it.by-oy-16));c.restore()}else c.drawImage(img,R(it.cx-8-ox),R(it.by-oy-16))}
function lightPass(c,r,t,ox,oy,vw,vh){
 c.save();c.translate(-ox,-oy);const W=r.W,H=r.H,am=r.ambient;
 c.fillStyle="rgba("+am[0]+","+am[1]+","+am[2]+","+am[3]+")";c.fillRect(0,0,W*TS,H*TS);
 c.globalCompositeOperation="lighter";
 for(const[x,y,rad,rgb,a,fl]of S.lights){const f=fl?(.82+.18*Math.sin(t*9+x*.37)+.05*Math.sin(t*23+y)):1,g=c.createRadialGradient(x,y,1,x,y,rad);g.addColorStop(0,"rgba("+rgb+","+(a*f)+")");g.addColorStop(1,"rgba("+rgb+",0)");c.fillStyle=g;c.fillRect(x-rad,y-rad,rad*2,rad*2)}
 c.restore();c.save();c.globalCompositeOperation="lighter";
 for(const it of r.items)if(it.n==="light_shaft")sprite(c,it,t,ox,oy);
 c.restore();
 c.save();c.translate(-ox,-oy);const vg=c.createRadialGradient(W*TS/2,H*TS/2,Math.min(W,H)*TS*.35,W*TS/2,H*TS/2,Math.max(W,H)*TS*.62);vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(6,2,14,.36)");c.fillStyle=vg;c.fillRect(0,0,W*TS,H*TS);c.restore()}

/* ---------- frame interior (menggantikan update+render kota selama di dalam) ---------- */
function drawInside(t){
 const env=E(),c=env.ctx,ST=env.ST,r=S.room,vw=c.canvas.width,vh=c.canvas.height;
 c.fillStyle="#0a0612";c.fillRect(0,0,vw,vh);
 TI.render(S.rcx,S.id,{t,light:false});
 const ox=R(S.cam.x),oy=R(S.cam.y);c.imageSmoothingEnabled=false;c.drawImage(S.rc,-ox,-oy);
 if(window.__townInteract)window.__townInteract.drawOpened(c,ox,oy);
 const NPi=window.__townNpc,al=NPi?NPi.inside():null,an=al?al.length:0;let pdn=false;   /* PHASE 11: NPC interior diurutkan bersama pemain */
 for(let i=0;i<an;i++){const q=al[i];if(!pdn&&q.y>ST.y){env.drawPlayer(c,t,ox,oy);pdn=true}NPi.draw(c,q,t,ox,oy)}
 if(!pdn)env.drawPlayer(c,t,ox,oy);
 /* furnitur yang berada di depan pemain/NPC (kaki mereka lebih utara dari dasar objek) digambar ulang di atasnya */
 for(const it of S.front){const l=it.cx-it.w/2,rr=it.cx+it.w/2,tp=it.by-it.h;let hit=false;
  if(it.by>ST.y&&!(rr<ST.x-8||l>ST.x+8||tp>ST.y||it.by<ST.y-16))hit=true;
  for(let i=0;i<an&&!hit;i++){const q=al[i];if(it.by>q.y&&!(rr<q.x-8||l>q.x+8||tp>q.y||it.by<q.y-16))hit=true}
  if(hit)sprite(c,it,t,ox,oy)}
 lightPass(c,r,t,ox,oy,vw,vh);
 if(ST.debug){c.save();c.translate(-ox,-oy);for(let y=0;y<r.H;y++)for(let x=0;x<r.W;x++){const v=r.grid[y][x];if(!v)continue;c.fillStyle=v===2?"rgba(255,70,70,.35)":"rgba(70,120,255,.2)";c.fillRect(x*TS,y*TS,TS,TS)}
  c.fillStyle="#fff";c.fillRect(R(ST.x-HB.hw),R(ST.y-HB.h),HB.hw*2,HB.h);c.restore()}}
function frame(dt,t){
 tickFade(dt);if(S.cool>0)S.cool-=dt;
 if(!S.inside)return false;
 if(!S.locked&&!(window.__townDialogue&&window.__townDialogue.active)&&!(window.__townServices&&window.__townServices.active))stepInside(dt);
 if(window.__townInteract)window.__townInteract.update(dt);
 if(window.__townNpc&&!S.locked)window.__townNpc.updateIn(dt);
 camTo(dt,false);drawInside(t);if(window.__townInteract)window.__townInteract.draw(t);drawFade();
 return true}

/* ---------- di kota: deteksi pintu ---------- */
function nearDoor(){
 const env=E(),ST=env.ST;
 for(const b of bldgs()){if(!roomOf(b))continue;const e=b.entrance,m=yMinOf(b);
  if(Math.abs(ST.x-b.x)<=e.w/2+6&&ST.y>=m-2&&ST.y<=m+5)return b}
 return null}
function afterStep(dt){afterStep0(dt);if(window.__townInteract)window.__townInteract.update(dt)}
function afterStep0(dt){
 const env=E();if(!env||S.inside)return;
 if(S.locked||S.cool>0){prompt("");return}
 const b=nearDoor();
 if(!b){prompt("");return}
 prompt("Masuk: "+TI.ROOMS[roomOf(b)].name);help(false);
 const K=env.keys,ptr=env.ptr,ST=env.ST;
 let up=!!(K.ArrowUp||K.KeyW);
 if(!up&&ptr&&!(K.ArrowDown||K.KeyS||K.ArrowLeft||K.KeyA||K.ArrowRight||K.KeyD)){const wy=ptr.y/env.zoom+ST.cy;up=wy<ST.y-14}
 if(up)enter(b)}
function overlay(){if(window.__townInteract)window.__townInteract.draw();drawFade()}

/* ---------- validasi ---------- */
function validate(){
 const env=E(),out=[];if(!env)return{ok:false,note:"kota belum dibuka (jalankan __town.open() dulu)"};
 for(const b of bldgs()){const id=roomOf(b);if(!id){out.push({id:b.id,type:b.type,room:null,ok:true,note:"tanpa interior"});continue}
  const r=TI.ROOMS[id],m=yMinOf(b),sp=frontSpot(b),reach=env.freeAt(b.x,m),spawnOK=env.freeAt(sp.x,sp.y)&&sp.y>m+5;
  const ix=(r.spawn.tx+.5)*TS,iy=r.spawn.ty*TS+11,inOK=freeI(r,ix,iy),doorOK=freeI(r,(r.c+.5)*TS,(r.H-1)*TS+8);
  /* jalur lurus spawn→pintu bebas */
  let path=true;for(let y=iy;y<=(r.H-1)*TS+8;y+=1)if(!freeI(r,ix,y)){path=false;break}
  out.push({id:b.id,type:b.type,room:id,doorReach:reach,spawnOutFree:spawnOK,spawnInFree:inOK,doorGapFree:doorOK,pathToDoor:path,ok:reach&&spawnOK&&inOK&&doorOK&&path})}
 return{ok:out.every(o=>o.ok),count:out.length,withRoom:out.filter(o=>o.room).length,rooms:out}}

window.__townNav={frame,afterStep,overlay,escape,reset,nearDoor:()=>S.inside?null:nearDoor(),enter:id=>{const b=bldgs().find(x=>x.id===id);return b?enter(b):false},exit,validate,roomOf,
 get inside(){return S.inside},get locked(){return S.locked},get state(){return S},get roomId(){return S.id}};
})();
});

/* >>> blok #54 [town-train-spot] */
HC.add(54,"town-train-spot",function(){
window.__trainSpot={doll:[1650,1140],dummies:[[1620,1170],[1650,1172],[1680,1170]]};
});

/* >>> blok #66 [town-daynight] */
HC.add(66,"town-daynight",function(){
/* ===== TOWN HUB — PHASE 29: SIKLUS PAGI · SIANG · SORE · MALAM + RENDER PENCAHAYAAN =====
   Murni lapisan visual di atas kota (tidak mengubah gameplay, layout, NPC, raid, save, atau aset).
   WAKTU   : jam dunia 0-24; 1 hari = CFG.dayLen detik nyata (default 240 dtk). Mulai 07:00 (pagi). Berjalan hanya saat kota terbuka.
   RENDER  : lightmap kecil (resolusi kanvas kota) diisi warna ambient jam itu, lalu cahaya ditambah (additive) —
             lampu jalan, lentera, portal ungu, pintu bangunan, lentera pemain — lalu di-MULTIPLY ke layar kota.
             Halo hangat additive di atas lampu saat gelap. Siang hari = tanpa biaya render (dilewati).
   URUTAN  : dipasang sebelum __townNav.overlay → UI/prompt/HP bar raid tetap terang & terbaca.
   KONTROL : tombol T / ketuk jam di layar = lompat ke fase berikut · hash #pagi #siang #sore #malam · __townTime.set(jam)
   API     : window.__townTime = { hour, phase, set(h), next(), paused, config, sample(h), version } */
(()=>{"use strict";
const NV=window.__townNav,EV=()=>window.__townEnv;
if(!NV||window.__townTime){console.warn("[TownTime] prasyarat tidak lengkap");return}
const CFG={dayLen:240,start:7,lighting:true,hud:true,lampR:46,lanternR:30,portalR:64,doorR:34,playerR:34};
/* keyframe: [jam, warna ambient (multiply), intensitas lampu 0..1] — malam gelap kebiruan, fajar/senja jingga-ungu */
const KF=[[0,[40,50,96],1],[4.5,[46,56,106],1],[5.6,[140,104,132],.85],[6.6,[255,194,152],.5],[8,[255,245,226],.05],[11,[255,255,255],0],[15.5,[255,250,236],0],
 [17.2,[255,206,150],.25],[18.4,[236,140,104],.6],[19.4,[150,92,124],.85],[20.6,[62,68,124],1],[24,[40,50,96],1]];
const PH=[[5,"Pagi","\u26C5"],[11,"Siang","\u2600"],[16,"Sore","\uD83C\uDF05"],[19,"Malam","\uD83C\uDF19"]];
const PHT={"pagi":7,"siang":12,"sore":17.5,"malam":22,"dawn":6,"day":12,"night":22};
let hour=CFG.start,paused=false,last=performance.now(),seen=0,hudEl=null,hudKey="",hashDone=false,lights=null,lightN=-1,lm=null,lmc=null;
const lerp=(a,b,t)=>a+(b-a)*t,F=Math.floor,R=Math.round;
function sample(h){h=((h%24)+24)%24;let i=0;while(i<KF.length-2&&h>=KF[i+1][0])i++;const a=KF[i],b=KF[i+1],t=(h-a[0])/(b[0]-a[0]||1);
 const m=[R(lerp(a[1][0],b[1][0],t)),R(lerp(a[1][1],b[1][1],t)),R(lerp(a[1][2],b[1][2],t))];
 return{m,lamp:lerp(a[2],b[2],t),dark:1-Math.min(m[0],m[1],m[2])/255}}
function phase(h){h=((h??hour)%24+24)%24;let p=PH[PH.length-1];for(const x of PH)if(h>=x[0])p=x;return p}
const pad=n=>(n<10?"0":"")+n,clock=h=>pad(F(h))+":"+pad(F((h%1)*60));
/* sprite cahaya radial (di-cache per warna) */
const SP=new Map();
function spr(rgb){let s=SP.get(rgb);if(s)return s;s=document.createElement("canvas");s.width=s.height=64;const g=s.getContext("2d"),r=g.createRadialGradient(32,32,0,32,32,32);
 r.addColorStop(0,"rgba("+rgb+",1)");r.addColorStop(.35,"rgba("+rgb+",.6)");r.addColorStop(1,"rgba("+rgb+",0)");g.fillStyle=r;g.fillRect(0,0,64,64);SP.set(rgb,s);return s}
/* daftar sumber cahaya statis (dibuat sekali per jumlah objek) */
function build(E){const L=[],objs=E.objs||[];
 for(const o of objs){const n=o.n;
  if(n==="lamp_post")L.push({x:o.x,y:o.y-o.h*.85,r:CFG.lampR,c:"255,204,128",f:1,g:.5});
  else if(n==="stone_lantern")L.push({x:o.x,y:o.y-o.h*.6,r:CFG.lanternR,c:"255,190,110",f:1,g:.45});
  else if(n==="portal_aura")L.push({x:o.x,y:o.y-o.h*.5,r:CFG.portalR,c:"170,110,255",f:.6,g:.55,always:1})}
 try{const B=window.__town&&window.__town.layout&&window.__town.layout.buildings||[];
  for(const b of B){const e=b.entrance;if(!e)continue;const hall=b.type==="hall";L.push({x:e.x,y:e.y-6,r:hall?CFG.doorR*1.6:CFG.doorR,c:hall?"255,214,120":"255,176,96",f:2,g:.4})}}catch(x){}
 lightN=objs.length;return L}
function hud(E,p){if(!CFG.hud)return;const ov=E.ov;if(!ov)return;
 if(!hudEl||!hudEl.isConnected){hudEl=document.createElement("div");hudEl.id="tm-clock";
  hudEl.style.cssText="position:absolute;left:50%;top:8px;transform:translateX(-50%);z-index:3;background:rgba(26,15,34,.82);border:2px solid #8a5a2b;padding:4px 10px;font:700 12px ui-monospace,Menlo,monospace;color:#ffe9a8;letter-spacing:.05em;cursor:pointer;user-select:none;touch-action:manipulation";
  hudEl.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();next()};ov.appendChild(hudEl)}
 const k=p[2]+" "+p[1]+" "+clock(hour);if(k!==hudKey){hudKey=k;hudEl.textContent=k}hudEl.style.display="block"}
function next(){const i=PH.findIndex(x=>x[1]===phase()[1]);hour=PH[(i+1)%PH.length][0]+(i===PH.length-1?1:1)}
function set(h){hour=((+h||0)%24+24)%24;return hour}
function frame(){const E=EV();if(!E||!E.running||!E.ctx)return;
 const now=performance.now();let dt=(now-last)/1000;last=now;dt=Math.min(.1,Math.max(0,dt));seen=now;
 if(!hashDone){hashDone=true;const m=/#(pagi|siang|sore|malam|dawn|day|night)/i.exec(location.hash);if(m)hour=PHT[m[1].toLowerCase()]||hour}
 if(!paused)hour=(hour+dt*24/CFG.dayLen)%24;
 const p=phase();hud(E,p);if(!CFG.lighting)return;
 const k=sample(hour);if(k.m[0]>=250&&k.m[1]>=250&&k.m[2]>=250&&k.lamp<.02)return;                       /* siang: tanpa render */
 const c=E.ctx,cv=c.canvas,W=cv.width,H=cv.height,ST=E.ST,ox=R(ST.cx),oy=R(ST.cy);
 if(!lm||lm.width!==W||lm.height!==H){lm=document.createElement("canvas");lm.width=W;lm.height=H;lmc=lm.getContext("2d")}
 if(!lights||lightN!==(E.objs||[]).length)lights=build(E);
 const t=now/1000,I=k.lamp;
 lmc.globalCompositeOperation="source-over";lmc.globalAlpha=1;lmc.fillStyle="rgb("+k.m[0]+","+k.m[1]+","+k.m[2]+")";lmc.fillRect(0,0,W,H);
 lmc.globalCompositeOperation="lighter";
 const draws=[];
 for(const l of lights){const sx=l.x-ox,sy=l.y-oy,r=l.r;if(sx<-r||sy<-r||sx>W+r||sy>H+r)continue;
  const fl=1+Math.sin(t*9+l.x*.7)*.05+Math.sin(t*17+l.y)*.03,a=l.always?Math.max(.55,I):I;if(a<.03)continue;
  const rr=r*fl;lmc.globalAlpha=Math.min(1,a*l.f);lmc.drawImage(spr("255,255,255"),sx-rr,sy-rr,rr*2,rr*2);draws.push(l,sx,sy,rr,a)}
 if(I>.03){const px=ST.x-ox,py=ST.y-8-oy,rr=CFG.playerR*(1+Math.sin(t*7)*.04);lmc.globalAlpha=Math.min(1,I*.9);lmc.drawImage(spr("255,255,255"),px-rr,py-rr,rr*2,rr*2);draws.push({c:"255,208,140",g:.3},px,py,rr,I)}
 lmc.globalAlpha=1;lmc.globalCompositeOperation="source-over";
 c.save();c.setTransform(1,0,0,1,0,0);
 c.globalCompositeOperation="multiply";c.drawImage(lm,0,0);                                               /* gelapkan dunia, kecuali area bercahaya */
 c.globalCompositeOperation="lighter";                                                                      /* halo berwarna di atas sumber cahaya */
 for(let i=0;i<draws.length;i+=5){const l=draws[i],sx=draws[i+1],sy=draws[i+2],rr=draws[i+3]*.9,a=draws[i+4];c.globalAlpha=Math.min(.6,a*l.g*.6);c.drawImage(spr(l.c),sx-rr,sy-rr,rr*2,rr*2)}
 c.globalAlpha=1;c.globalCompositeOperation="source-over";c.restore()}
/* pasang SEBELUM overlay asli (UI, prompt, bar raid tetap terang) */
const ov0=NV.overlay;NV.overlay=function(){try{frame()}catch(e){console.error("[TownTime]",e);CFG.lighting=false}return ov0.apply(this,arguments)};
setInterval(()=>{if(hudEl&&performance.now()-seen>350)hudEl.style.display="none"},250);
addEventListener("keydown",ev=>{if(ev.repeat||!(ev.key==="t"||ev.key==="T"))return;const E=EV();if(!E||!E.running||(NV&&NV.inside))return;if(/INPUT|TEXTAREA/.test((ev.target||{}).tagName||""))return;next()});
window.__townTime={get hour(){return hour},get phase(){return phase()[1]},set,next,get paused(){return paused},set paused(v){paused=!!v},config:CFG,sample,clock:()=>clock(hour),version:"29"};
})();
});

/* >>> blok #67 [town-weather] */
HC.add(67,"town-weather",function(){
/* ===== TOWN HUB — PHASE 30: MUSIM HUJAN · ANGIN & DAUN GUGUR · GENANGAN AIR + SUARA HUJAN =====
   Lapisan visual/audio di atas kota (tanpa mengubah gameplay, save, layout, NPC, raid).
   HUJAN   : tetes 2 lapis miring mengikuti angin, percikan di tanah, langit mendung (multiply). Level: Cerah / Gerimis / Hujan Lebat (default Hujan Lebat).
   ANGIN   : hembusan naik-turun (gust); mengubah kemiringan hujan, kecepatan daun, dan suara angin. Daun gugur oranye/cokelat melayang & berputar.
   GENANGAN: muncul di tanah kosong (deterministik per sel, memakai freeAt) seiring tanah makin basah; riak saat hujan; percikan saat pemain melintas. Mengering saat cerah.
   SUARA   : lorenzobuczek-sleepy-rain (disematkan, loop mulus crossfade) + angin sintetis. Teredam saat di dalam bangunan. Mulai setelah interaksi pertama (aturan browser).
   KONTROL : ketuk chip cuaca di layar (ganti level) · ikon speaker (suara) · hash #hujan #gerimis #cerah · __townWeather.set(0|1|2)
   URUTAN  : dipasang sebelum __townTime sehingga hujan/daun ikut digelapkan oleh siklus siang-malam; UI tetap di atas. */
const RAIN_B64=window.__AUDIO_B64.rain;
(()=>{"use strict";
const NV=window.__townNav,EV=()=>window.__townEnv;
if(!NV||window.__townWeather){console.warn("[TownWeather] prasyarat tidak lengkap");return}
const CFG={level:2,sound:true,volume:1,dens:.0042,leafMax:34,cell:112,hud:true,wetRise:25,wetFall:60};
const LV=[{n:"Cerah",i:"\u2600",I:0},{n:"Gerimis",i:"\uD83C\uDF26",I:.4},{n:"Hujan Lebat",i:"\uD83C\uDF27",I:1}];
const R=Math.round,F=Math.floor,TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rd=Math.random;
const hs=(a,b,s)=>{const x=Math.sin(a*127.1+b*311.7+s*74.7)*43758.5453;return x-Math.floor(x)};
let level=CFG.level,I=0,wet=0,T=0,last=performance.now(),seen=0,gust=.5,px=null,py=null,stepT=0,sw=0,sh=0,chip=null,chipK="",btnS=null,muted=false;
const m=/#(hujan|gerimis|cerah)/i.exec(location.hash);if(m)level={cerah:0,gerimis:1,hujan:2}[m[1].toLowerCase()];
/* ---------- partikel ---------- */
const MAXD=900,dx=new Float32Array(MAXD),dy=new Float32Array(MAXD),dty=new Float32Array(MAXD),dsp=new Float32Array(MAXD),dln=new Float32Array(MAXD);
const splash=[],ripples=[],leaves=[],streaks=[],pud=new Map();
const LC=["#c8742a","#a8501f","#d9a032","#7a8a2e","#8a3a1c","#b5651d"];
function resetDrop(i,W,H,top){const sl=.22+gust*.5;dx[i]=rd()*(W+H*sl+20)-H*sl*.2-10;dy[i]=top?-rd()*20:rd()*H;const near=rd()<.4;dsp[i]=near?250+rd()*90:170+rd()*60;dln[i]=near?7+rd()*3:4+rd()*2;dty[i]=H*(.2+.8*rd())+(near?0:-8)}
function newLeaf(W,H,init){const z=.6+rd()*.7;return{x:init?rd()*W:(rd()<.65?-8:rd()*W),y:init?rd()*H:(rd()<.65?rd()*H*.8:-8),z,rot:rd()*TAU,vr:(rd()-.5)*5,ph:rd()*TAU,c:LC[F(rd()*LC.length)],vx:20*z,vy:12*z}}
/* ---------- genangan (deterministik per sel, divalidasi freeAt) ---------- */
function cellP(cx,cy,E){const k=cx+","+cy;let a=pud.get(k);if(a)return a;a=[];const S=CFG.cell,n=hs(cx,cy,1)<.45?1:hs(cx,cy,2)<.25?2:0;
 for(let j=0;j<n;j++){const x=cx*S+8+hs(cx,cy,3+j)*(S-16),y=cy*S+8+hs(cx,cy,9+j)*(S-16),rx=9+hs(cx,cy,15+j)*13,ry=rx*.42;
  if(E.freeAt(x,y)&&E.freeAt(x-rx,y)&&E.freeAt(x+rx,y)&&E.freeAt(x,y+ry)&&E.freeAt(x,y-ry))a.push({x,y,rx,ry,thr:.05+hs(cx,cy,21+j)*.5,ph:hs(cx,cy,27+j)*TAU})}
 pud.set(k,a);return a}
const sc=p=>cl((wet-p.thr)*2.2,0,1);
function drawPud(c,p,s,ox,oy,t){const x=p.x-ox,y=p.y-oy,rx=p.rx*(.55+.45*s),ry=p.ry*(.55+.45*s);
 c.globalAlpha=.5*s;c.fillStyle="#46586f";c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();
 c.globalAlpha=.3*s;c.fillStyle="#a9c8e6";c.beginPath();c.ellipse(x-rx*.15,y-ry*.2,rx*.7,ry*.6,0,0,TAU);c.fill();
 c.globalAlpha=.4*s;c.strokeStyle="#d8ecff";c.lineWidth=1;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.stroke();
 const gl=(Math.sin(t*1.7+p.ph)*.5+.5);c.globalAlpha=.35*s*gl;c.fillStyle="#fff";c.fillRect(R(x-rx*.35),R(y-ry*.3),R(rx*.5),1)}
function drawRip(c,r,ox,oy){const k=r.t/r.d;{const m=r.mx+2,sx=r.x-ox,sy=r.y-oy,cv=c.canvas;if(sx<-m||sy<-m||sx>cv.width+m||sy>cv.height+m)return}   /* viewport culling */
 c.globalAlpha=(1-k)*.8;c.strokeStyle="#e4f2ff";c.lineWidth=1;c.beginPath();c.ellipse(r.x-ox,r.y-oy,r.mx*k+1,(r.mx*k+1)*.42,0,0,TAU);c.stroke()}
/* ---------- frame ---------- */
function frame(){const E=EV();if(!E||!E.running||!E.ctx)return;const now=performance.now();let dt=cl((now-last)/1000,0,.1);last=now;seen=now;T+=dt;
 const tgt=LV[level].I;I+=(tgt-I)*Math.min(1,dt*.8);if(Math.abs(tgt-I)<.003)I=tgt;
 wet=cl(wet+(tgt>.3?dt/CFG.wetRise*(.4+tgt):-dt/CFG.wetFall),0,1);
 gust=cl(.5+.3*Math.sin(T*.23)+.2*Math.sin(T*.61+1.3)+.1*Math.sin(T*1.9),0,1);
 hud(E);audio(E,dt);if(NV.inside)return;
 const c=E.ctx,cv=c.canvas,W=cv.width,H=cv.height,ST=E.ST,ox=R(ST.cx),oy=R(ST.cy);sw=W;sh=H;
 c.save();c.setTransform(1,0,0,1,0,0);
 if(I>.02){c.globalCompositeOperation="multiply";c.globalAlpha=1;const k=I*.9,r=R(255-79*k),g=R(255-67*k),b=R(255-49*k);c.fillStyle="rgb("+r+","+g+","+b+")";c.fillRect(0,0,W,H);c.globalCompositeOperation="source-over"}
 /* genangan */
 if(wet>.03){const S=CFG.cell;for(let cx=F((ox-20)/S);cx<=F((ox+W+20)/S);cx++)for(let cy=F((oy-20)/S);cy<=F((oy+H+20)/S);cy++)for(const p of cellP(cx,cy,E)){const s=sc(p);if(s<=0)continue;
   const sx=p.x-ox,sy=p.y-oy;if(sx<-30||sy<-20||sx>W+30||sy>H+20)continue;drawPud(c,p,s,ox,oy,T);
   if(I>.3&&s>.3&&ripples.length<70&&rd()<I*dt*2.4)ripples.push({x:p.x+(rd()-.5)*p.rx,y:p.y+(rd()-.5)*p.ry,mx:4+rd()*5,t:0,d:.8});
   if(px!==null&&s>.4&&hyp2(ST.x-p.x,(ST.y-p.y)*2.4,p.rx*.9)){stepT-=dt;if(stepT<=0&&(Math.abs(ST.x-px)+Math.abs(ST.y-py))>.2){stepT=.16;ripples.push({x:ST.x,y:ST.y,mx:9,t:0,d:.55});for(let q=0;q<3;q++)splash.push({x:ST.x-ox+(rd()-.5)*8,y:ST.y-oy-1,t:0,v:1,vx:(rd()-.5)*30})}}}}
 px=ST.x;py=ST.y;
 for(let i=ripples.length-1;i>=0;i--){const r=ripples[i];r.t+=dt;if(r.t>=r.d){ripples.splice(i,1);continue}drawRip(c,r,ox,oy)}
 /* hujan */
 const N=Math.min(MAXD,F(W*H*CFG.dens*I));
 if(N>0){const sl=.22+gust*.5;c.lineWidth=1;
  for(let pass=0;pass<2;pass++){c.beginPath();c.strokeStyle=pass?"rgba(205,226,255,.62)":"rgba(170,195,235,.38)";
   for(let i=0;i<N;i++){const near=dsp[i]>245;if(near!==!!pass&&dsp[i]!==0)continue;if(dsp[i]===0){resetDrop(i,W,H,false)}
    const s=dsp[i]*dt;dy[i]+=s;dx[i]+=s*sl;
    if(dy[i]>=dty[i]){if(near&&splash.length<90&&rd()<.7)splash.push({x:dx[i],y:dty[i],t:0});resetDrop(i,W,H,true);continue}
    c.moveTo(R(dx[i]),R(dy[i]));c.lineTo(R(dx[i]-dln[i]*sl),R(dy[i]-dln[i]))}
   c.stroke()}}
 c.globalAlpha=1;
 for(let i=splash.length-1;i>=0;i--){const s=splash[i];s.t+=dt;if(s.t>.24){splash.splice(i,1);continue}const k=s.t/.24;c.globalAlpha=1-k;c.fillStyle="#dcecff";
  if(s.v){const x=s.x+s.vx*s.t,y=s.y-(18*s.t-60*s.t*s.t);c.fillRect(R(x),R(y),1,1)}else{c.fillRect(R(s.x-1-k*2),R(s.y-k*1.5),1,1);c.fillRect(R(s.x+1+k*2),R(s.y-k*1.5),1,1);if(k<.5)c.fillRect(R(s.x),R(s.y-1),1,1)}}
 c.globalAlpha=1;
 /* daun gugur */
 const want=R(CFG.leafMax*(.45+.55*gust)*(I>.7?.55:1));
 while(leaves.length<want)leaves.push(newLeaf(W,H,leaves.length<4||T<1));if(leaves.length>want&&rd()<.05)leaves.pop();
 for(const l of leaves){const wx=(16+85*gust)*l.z*(I>.7?.8:1),wy=(11+17*l.z)*(I>.5?1.25:1)+Math.sin(T*1.8+l.ph)*(8+10*gust);
  l.vx+=(wx+Math.sin(T*2.3+l.ph*2)*14-l.vx)*Math.min(1,dt*1.8);l.vy+=(wy-l.vy)*Math.min(1,dt*1.5);l.x+=l.vx*dt;l.y+=l.vy*dt;l.rot+=l.vr*dt*(.6+gust);
  if(l.x>W+10||l.y>H+10||l.x<-30){Object.assign(l,newLeaf(W,H,false));continue}
  c.save();c.translate(R(l.x),R(l.y));c.rotate(l.rot);c.globalAlpha=I>.7?.85:1;c.fillStyle=l.c;c.fillRect(R(-2*l.z),-1,R(4*l.z)+1,2);c.fillStyle="rgba(255,235,170,.45)";c.fillRect(R(-2*l.z),0,R(3*l.z),1);c.restore()}
 /* garis angin saat hembusan kuat */
 if(gust>.62){const a=(gust-.62)/.38;if(streaks.length<7&&rd()<dt*6*a)streaks.push({x:-30,y:rd()*H,l:20+rd()*30,t:0,sp:260+rd()*160});
  c.strokeStyle="#fff";c.lineWidth=1;for(let i=streaks.length-1;i>=0;i--){const s=streaks[i];s.x+=s.sp*dt;s.t+=dt;if(s.x>W+10){streaks.splice(i,1);continue}c.globalAlpha=.14*a;c.beginPath();c.moveTo(R(s.x),R(s.y));c.lineTo(R(s.x-s.l),R(s.y));c.stroke()}}
 c.globalAlpha=1;c.globalCompositeOperation="source-over";c.restore()}
function hyp2(a,b,r){return a*a+b*b<r*r}
/* ---------- HUD ---------- */
function hud(E){if(!CFG.hud)return;const ov=E.ov;if(!ov)return;
 if(!chip||!chip.isConnected){chip=document.createElement("div");chip.id="wx-chip";
  chip.style.cssText="position:absolute;left:50%;top:40px;transform:translateX(-50%);z-index:3;display:flex;gap:4px;user-select:none;touch-action:manipulation;font:700 11px ui-monospace,Menlo,monospace;color:#cfe6ff";
  const st="background:rgba(26,15,34,.82);border:2px solid #4a6a8c;padding:3px 8px;cursor:pointer;color:inherit;font:inherit";
  const b1=document.createElement("button");b1.type="button";b1.style.cssText=st;b1.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();set((level+1)%3)};
  btnS=document.createElement("button");btnS.type="button";btnS.style.cssText=st;btnS.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();muted=!muted;wake()};
  chip.append(b1,btnS);chip.__b=b1;ov.appendChild(chip)}
 const k=level+"|"+muted;if(k!==chipK){chipK=k;chip.__b.textContent=LV[level].i+" "+LV[level].n;btnS.textContent=muted?"\uD83D\uDD07":"\uD83D\uDD0A"}chip.style.display="flex"}
setInterval(()=>{if(chip&&performance.now()-seen>350)chip.style.display="none"},250);
function set(l){level=cl(l|0,0,2);return level}
/* ---------- audio ---------- */
let AC=null,master,rainG,rainLP,windG,loopBuf=null,rainSrc=null,au=0;
function loopify(b){const N=b.length,Fd=Math.min(F(b.sampleRate*1.5),F(N/3)),M=N-Fd,o=AC.createBuffer(b.numberOfChannels,M,b.sampleRate);
 for(let ch=0;ch<b.numberOfChannels;ch++){const s=b.getChannelData(ch),d=o.getChannelData(ch);for(let i=0;i<M;i++)d[i]=s[i];
  for(let i=0;i<Fd;i++){const w=i/Fd;d[i]=s[i]*Math.sin(w*Math.PI/2)+s[M+i]*Math.cos(w*Math.PI/2)}}return o}
function initAudio(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 master=AC.createGain();master.gain.value=0;master.connect(AC.destination);
 rainLP=AC.createBiquadFilter();rainLP.type="lowpass";rainLP.frequency.value=18000;rainG=AC.createGain();rainG.gain.value=0;rainG.connect(rainLP);rainLP.connect(master);
 const nb=AC.createBuffer(1,AC.sampleRate*3,AC.sampleRate),d=nb.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){b=(b+.02*(rd()*2-1))/1.02;d[i]=b*3.5}
 const ws=AC.createBufferSource();ws.buffer=nb;ws.loop=true;const bp=AC.createBiquadFilter();bp.type="bandpass";bp.frequency.value=420;bp.Q.value=.6;windG=AC.createGain();windG.gain.value=0;ws.connect(bp);bp.connect(windG);windG.connect(master);ws.start();
 try{const bin=atob(RAIN_B64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  AC.decodeAudioData(u.buffer,buf=>{loopBuf=loopify(buf);rainSrc=AC.createBufferSource();rainSrc.buffer=loopBuf;rainSrc.loop=true;rainSrc.connect(rainG);rainSrc.start()},e=>console.warn("[TownWeather] decode gagal",e))}catch(e){console.warn(e)}}
function wake(){initAudio();if(AC&&AC.state==="suspended")AC.resume()}
for(const ev of["pointerdown","keydown","touchend"])addEventListener(ev,wake,true);
function audio(E,dt){if(!AC)return;if((au+=dt)<.1)return;au=0;const t=AC.currentTime,inn=!!NV.inside,on=E.running&&CFG.sound&&!muted&&!document.hidden;
 master.gain.setTargetAtTime(on?1:0,t,.5);rainG.gain.setTargetAtTime((I>0?.1+.9*I:0)*CFG.volume*(inn?.45:1),t,.6);rainLP.frequency.setTargetAtTime(inn?700:18000,t,.3);
 windG.gain.setTargetAtTime((.03+.17*gust)*(.5+.5*I)*(inn?.3:1),t,.5)}
window.__townWeather={set,get level(){return level},get intensity(){return I},get wetness(){return wet},get wind(){return gust},get muted(){return muted},set muted(v){muted=!!v},config:CFG,get puddles(){let n=0;pud.forEach(a=>n+=a.length);return n},version:"30"};
/* pasang SEBELUM overlay __townTime agar hujan/daun ikut digelapkan malam; UI tetap di atas */
const ov0=NV.overlay;NV.overlay=function(){try{frame()}catch(e){console.error("[TownWeather]",e);set(0);CFG.hud=false}return ov0.apply(this,arguments)};
})();
});

/* >>> blok #75 [town-nature] */
HC.add(75,"town-nature",function(){
/* ===== TOWN HUB — PHASE 38: VARIASI ALAM (KUPU-KUPU · DAUN BERGUGURAN DARI POHON) =====
   Jamur, tanaman liar (pakis, rumput liar, semanggi, dandelion), dan batu kecil = decal yang di-bake di buildLayout (blok "9c").
   Modul ini menambah yang bergerak, digambar sebagai overlay dunia (di bawah siklus siang-malam, jadi ikut gelap/terang):
   · KUPU-KUPU : hinggap & berpindah antar bunga, kabur bila pemain mendekat; hanya siang & tidak hujan deras
   · DAUN      : jatuh dari tajuk pohon di sekitar layar, berayun mengikuti angin cuaca, mendarat lalu memudar
   Murni visual: tanpa collision, tanpa save. API: window.__townNature = { config, state } */
(()=>{"use strict";
const NV=window.__townNav,EV=()=>window.__townEnv;
if(!NV||window.__townNature){console.warn("[TownNature] prasyarat tidak lengkap");return}
const R=Math.round,F=Math.floor,TAU=Math.PI*2,hyp=Math.hypot,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rd=Math.random;
const CFG={butterflies:true,leaves:true,maxB:16,maxL:40,leafRate:2.4};
const COLS=[["#f6d84a","#e0a21c"],["#f6f6f0","#c9d2e6"],["#79b7ff","#3d6fd1"],["#ff9a4d","#d9561c"],["#ff8fc0","#d44f86"],["#b99cff","#7b55d6"]];
const LC={oak:["#6fa83a","#8fbf45","#d9a032","#c8742a","#a8501f"],pine:["#8a6a2e","#6e5424","#a07a38"]};
const B=[],LV=[];let T=0,last=performance.now(),trees=null,tn=-1,bAcc=0,lAcc=0,fade=1;
const day=()=>{const t=window.__townTime,h=t?t.hour:12;return h>=6.6&&h<=17.8};
const wetNow=()=>{const w=window.__townWeather;return w?w.intensity:0};
function pickFlower(x,y,r){const f=window.__natureFlowers;if(!f||!f.length)return null;let best=null,n=0;
 for(let k=0;k<f.length;k+=2){const dx=f[k]-x,dy=f[k+1]-y;if(dx*dx+dy*dy<r*r&&rd()<1/(1+n)){best=k;n++}}return best===null?null:[f[best],f[best+1]]}
function spawnB(ox,oy,W,H){const f=window.__natureFlowers;if(!f||!f.length)return;
 for(let t=0;t<12;t++){const k=F(rd()*f.length/2)*2,x=f[k],y=f[k+1];if(x<ox-30||x>ox+W+30||y<oy-30||y>oy+H+30)continue;
  B.push({x:x+(rd()-.5)*10,y:y+(rd()-.5)*6,z:4+rd()*8,tx:x,ty:y,st:"fly",rt:0,ph:rd()*TAU,sp:22+rd()*14,c:COLS[F(rd()*COLS.length)],a:0,sz:rd()<.35?1:0});return}}
function updB(b,dt,E,ox,oy,W,H){
 b.ph+=dt*(b.st==="rest"?3:15);b.a=Math.min(1,b.a+dt*1.5);
 const px=E.ST.x,py=E.ST.y,dp=hyp(b.x-px,b.y-py);
 if(dp<34&&b.st==="rest"){b.st="fly";b.tx=b.x+(b.x-px)*3+(rd()-.5)*40;b.ty=b.y+(b.y-py)*3+(rd()-.5)*40;b.z=Math.max(b.z,5)}
 if(b.st==="rest"){b.rt-=dt;b.z+=(1.5-b.z)*Math.min(1,dt*6);if(b.rt<=0){const fl=pickFlower(b.x,b.y,130);if(fl){b.tx=fl[0]+(rd()-.5)*8;b.ty=fl[1]+(rd()-.5)*4}else{b.tx=b.x+(rd()-.5)*90;b.ty=b.y+(rd()-.5)*60}b.st="fly";b.z=Math.max(b.z,4)}return}
 const dx=b.tx-b.x,dy=b.ty-b.y,d=hyp(dx,dy)||1;
 const wob=Math.sin(b.ph*.35)*14,sp=b.sp*(dp<60?1.8:1);
 b.x+=(dx/d*sp+(-dy/d)*wob)*dt;b.y+=(dy/d*sp+(dx/d)*wob*.6)*dt;
 b.z+=(7+Math.sin(b.ph*.22+1)*5+(dp<60?4:0)-b.z)*Math.min(1,dt*2.2);
 if(d<4){if(rd()<.7){b.st="rest";b.rt=2+rd()*5}else{const fl=pickFlower(b.x,b.y,130);if(fl){b.tx=fl[0];b.ty=fl[1]}else{b.tx=b.x+(rd()-.5)*80;b.ty=b.y+(rd()-.5)*50}}}}
function drawB(c,b,ox,oy){const x=R(b.x-ox),y=R(b.y-oy),zz=R(b.z),al=b.a*fade;if(al<=.02)return;
 if(b.st==="fly"){c.globalAlpha=.16*al;c.fillStyle="#000";c.fillRect(x-1,y,3,1)}
 const open=b.st==="rest"?.45+.55*Math.abs(Math.sin(b.ph)):Math.abs(Math.sin(b.ph)),w=Math.max(1,R((b.sz?3:2)*open+1));
 c.globalAlpha=al;const yy=y-zz;
 c.fillStyle=b.c[1];c.fillRect(x-w,yy-1,w,2);c.fillRect(x+1,yy-1,w,2);
 c.fillStyle=b.c[0];c.fillRect(x-w,yy-2,w,1);c.fillRect(x+1,yy-2,w,1);
 c.fillStyle="#2a1a22";c.fillRect(x,yy-1,1,2)}
function treeList(E){const o=E.objs;if(!o)return[];if(!trees||tn!==o.length){tn=o.length;trees=[];for(const t of o)if(t.n==="tree_oak"||t.n==="tree_pine")trees.push(t)}return trees}
function spawnL(E,ox,oy,W,H){const tl=treeList(E);if(!tl.length)return;
 for(let t=0;t<14;t++){const tr=tl[F(rd()*tl.length)];if(tr.x<ox-24||tr.x>ox+W+24||tr.y<oy+10||tr.y>oy+H+60)continue;
  const oak=tr.n==="tree_oak";if(!oak&&rd()<.7)continue;const pal=oak?LC.oak:LC.pine;
  LV.push({x:tr.x+(rd()-.5)*(oak?30:16),y:tr.y+(rd()-.3)*10,z:(oak?16+rd()*20:10+rd()*20),vx:0,rot:rd()*TAU,vr:(rd()-.5)*5,ph:rd()*TAU,c:pal[F(rd()*pal.length)],st:"fall",t:0,pine:!oak});return}}
function updL(l,dt,gust){
 if(l.st==="rest"){l.t+=dt;return l.t<5}
 const wind=(10+30*gust)*(l.pine?.5:1);l.vx+=((wind+Math.sin(T*2.2+l.ph)*16)-l.vx)*Math.min(1,dt*1.6);
 l.x+=l.vx*dt;l.z-=(11+Math.sin(T*1.7+l.ph)*5+(l.pine?5:0))*dt;l.rot+=l.vr*dt;l.y+=Math.sin(T*1.3+l.ph)*3*dt;
 if(l.z<=0){l.z=0;l.st="rest";l.t=0;l.rot=l.rot%TAU}return true}
function drawL(c,l,ox,oy){const x=R(l.x-ox),y=R(l.y-oy-l.z);{const cv=c.canvas;if(x<-8||y<-8||x>cv.width+8||y>cv.height+8)return}   /* viewport culling */
 let a=1;if(l.st==="rest")a=cl(1-(l.t-3.2)/1.8,0,1);if(a<=.02)return;
 c.globalAlpha=a*fade;c.save();c.translate(x,y);c.rotate(l.st==="rest"?l.rot*.3:l.rot);c.fillStyle=l.c;
 if(l.pine){c.fillRect(-2,0,4,1)}else{c.fillRect(-1,-1,3,2);c.fillStyle="rgba(255,235,170,.4)";c.fillRect(-1,-1,2,1)}
 c.restore();if(l.st==="fall"&&l.z>3){c.globalAlpha=.12*a;c.fillStyle="#000";c.fillRect(R(l.x-ox),R(l.y-oy),2,1)}}
function frame(){const E=EV();if(!E||!E.running||!E.ctx||NV.inside)return;
 const now=performance.now(),dt=cl((now-last)/1000,0,.1);last=now;T+=dt;
 const c=E.ctx,cv=c.canvas,W=cv.width,H=cv.height,ST=E.ST,ox=R(ST.cx),oy=R(ST.cy),wk=window.__townWeather,gust=wk?wk.wind:.5;
 const bOn=CFG.butterflies&&day()&&wetNow()<.35;fade+=((bOn?1:0)-fade)*Math.min(1,dt*1.2);
 if(bOn){bAcc+=dt;if(bAcc>.5){bAcc=0;let nv=0;for(const b of B)if(b.x>ox-40&&b.x<ox+W+40&&b.y>oy-40&&b.y<oy+H+40)nv++;if(nv<CFG.maxB&&B.length<CFG.maxB*2)spawnB(ox,oy,W,H)}}
 for(let i=B.length-1;i>=0;i--){const b=B[i];updB(b,dt,E,ox,oy,W,H);if(b.x<ox-220||b.x>ox+W+220||b.y<oy-220||b.y>oy+H+220||(!bOn&&fade<.03))B.splice(i,1)}
 if(CFG.leaves){lAcc+=dt*CFG.leafRate*(.5+gust);while(lAcc>1){lAcc-=1;if(LV.length<CFG.maxL)spawnL(E,ox,oy,W,H)}}
 for(let i=LV.length-1;i>=0;i--){const l=LV[i];if(!updL(l,dt,gust)||l.x>ox+W+260||l.x<ox-260||l.y<oy-260||l.y>oy+H+260)LV.splice(i,1)}
 c.save();c.setTransform(1,0,0,1,0,0);
 for(const l of LV)if(l.st==="rest"||l.x>ox-8&&l.x<ox+W+8)drawL(c,l,ox,oy);
 for(const b of B)if(b.x>ox-8&&b.x<ox+W+8&&b.y>oy-20&&b.y<oy+H+20)drawB(c,b,ox,oy);
 c.globalAlpha=1;c.restore()}
window.__townNature={config:CFG,get state(){return{butterflies:B.length,leaves:LV.length,flowers:(window.__natureFlowers||[]).length/2,trees:trees?trees.length:0}}};
const ov0=NV.overlay;NV.overlay=function(){try{frame()}catch(e){console.error("[TownNature]",e);CFG.butterflies=CFG.leaves=false}return ov0.apply(this,arguments)};
})();
});
