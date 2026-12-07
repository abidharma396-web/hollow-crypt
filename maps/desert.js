/* ===== maps/desert.js — Tema Desert =====
   Dipecah dari HollowCrypt_TownHub_Phase53_DeepForest.html. Nomor blok = urutan eksekusi asli. */

/* >>> blok #13 [theme-desert] */
HC.add(13,"theme-desert",function(){
/* ===== DESERT DUNGEON THEME (kosmetik: hanya gambar tile & dekorasi) =====
   Menambah satu tema ke pemilih tema yang sudah ada (window.__theme). Layout map, collision, spawn, pathfinding,
   Random Map Generation, wave, boss, tower, trap, kartu tidak disentuh. Memakai pemetaan indeks tile yang SAMA
   dengan Dungeon_Tileset.png (floor [1-4,1-3], wallTop [1-4,0], wallBottom [1-4,4], wallLeft [0,1-3], wallRight [5,1-3],
   deep [8,7], crate [8,3], dekor [8,6] [7,7] [9,4] [9,5] [4,6] [5,6]); tileset 160x160 digambar saat dibutuhkan.
   Tema Original & Dessert tidak diubah sama sekali. */
(()=>{"use strict";
const TH=window.__theme;if(!TH||!TH.list)return;
const KEY="hollowCrypt.dungeonTheme",ID="desert";
const P=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const rng=a=>()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const C={s0:"#5e4121",s1:"#a67c3d",s2:"#c9a05a",s3:"#dfba78",s4:"#efd29a",s5:"#f8e6bb",
 b0:"#26170a",b1:"#3d2611",b2:"#58381b",b3:"#774d24",b4:"#946236",
 g0:"#a8761a",g1:"#d9a21f",g2:"#f2c14e",g3:"#ffe48a",t1:"#2fb5a6",bl:"#2a56c6",bd:"#1b3a8a"};
/* glyph hieroglif 'X' = piksel */
const G={
 ankh:[".XXX.","X...X","X...X",".XXX.","..X..","XXXXX","..X..","..X.."],
 eye:[".XXXXX.","X.XXX.X",".XXXXX.","...X...","...XX.."],
 wave:[".X...X...X.","X.X.X.X.X.X","...........",".X...X...X.","X.X.X.X.X.X"],
 sun:[".XXX.","X...X","X.X.X","X...X",".XXX."],
 pyramid:["...X...","..X.X..",".X...X.","XXXXXXX"],
 scarab:[".X.X.","..X..","XXXXX","XXXXX",".XXX."]};

function paint(){
 const S=160,px=new Uint8ClampedArray(S*S*4);let ox=0,oy=0;
 const dot=(x,y,c)=>{if(x<0||y<0||x>15||y>15)return;const k=((oy+y)*S+ox+x)*4,q=P(C[c]);px[k]=q[0];px[k+1]=q[1];px[k+2]=q[2];px[k+3]=255};
 const R=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)dot(x+i,y+j,c)};
 const cell=(cx,cy,fn)=>{ox=cx*16;oy=cy*16;fn(rng((cx*131+cy*977+29)>>>0))};
 const gl=(n,x,y,c,sh)=>{const g=G[n];if(sh)g.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==="X")dot(x+i+1,y+j+1,sh)});
  g.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==="X")dot(x+i,y+j,c)})};
 const gw=n=>G[n][0].length,gh=n=>G[n].length;
 const grain=(r,n,x0,y0,w,h,cs)=>{for(let i=0;i<n;i++)dot(x0+(r()*w|0),y0+(r()*h|0),cs[r()*cs.length|0])};

 /* ---- lantai reruntuhan: lempeng batu pasir 8x8; baris = pilihan glyph, kolom = variasi ---- */
 const FL=[["ankh",0],["pyramid",1],["eye",0]];
 for(let v=0;v<12;v++)cell(1+v%4,1+(v/4|0),r=>{
  const t=v%4,row=v/4|0;
  if(t===3){
   /* lempeng besar berukir */
   R(0,0,16,16,"s0");R(1,1,14,14,"s3");R(1,1,14,1,"s5");R(1,1,1,14,"s4");R(1,14,14,1,"s2");R(14,1,1,14,"s2");
   R(3,3,10,10,"s2");R(3,3,10,1,"s1");R(3,3,1,10,"s1");R(4,12,9,1,"s4");R(12,4,1,9,"s4");
   const n=FL[row][0],x=(16-gw(n))>>1,y=(16-gh(n))>>1;
   if(FL[row][1])gl(n,x,y,"g1","s0");else gl(n,x,y,"s0","s4");
   grain(r,3,2,2,12,12,["s3","s1"]);return}
  R(0,0,16,16,"s0");
  for(let i=0;i<16;i+=8)for(let j=0;j<16;j+=8){
   R(i+1,j+1,7,7,"s3");R(i+1,j+1,7,1,"s4");R(i+1,j+1,1,7,"s4");R(i+7,j+1,1,7,"s2");R(i+1,j+7,7,1,"s2");
   grain(r,3,i+2,j+2,5,5,["s2","s4","s1"])}
  if(t===2){ /* pasir tertiup di atas lempeng */
   grain(r,9,1,1,14,14,["s4","s4","s2","s5"]);const x=2+(r()*8|0),y=2+(r()*8|0);R(x,y,4,2,"s4");R(x+1,y-1,2,1,"s5");R(x,y+2,5,1,"s2")}
  if(t===1){ /* retak */
   let x=2+(r()*10|0),y=1;for(;y<15;y++){dot(x,y,y%3?"s1":"s0");if(r()<.45)x+=r()<.5?-1:1;x=Math.max(1,Math.min(14,x));if(y%5===0)dot(x+1,y,"s1")}}});

 /* ---- dinding menghadap selatan: tutup batu pasir, pita hieroglif emas, balok ---- */
 const FR=["eye","sun","scarab","wave"];
 for(let k=0;k<4;k++)cell(1+k,0,r=>{
  R(0,0,16,16,"b3");
  R(0,0,16,2,"s4");R(0,0,16,1,"s5");R(0,2,16,1,"s2");
  R(0,3,16,6,"b1");R(0,3,16,1,"g0");R(0,8,16,1,"g0");
  if(k===3){ /* pita piramida bergerigi */
   for(let x=0;x<16;x++){const h=1+Math.abs((x%8)-4)*5/4|0;const hh=Math.min(4,5-h+0);R(x,7-Math.min(hh,4)+1,1,Math.min(hh,4),"g2");}
  }else{const n=FR[k],w=gw(n),h=gh(n);gl(n,(16-w)>>1,4+((5-h)>>1),"g2");}
  R(0,9,16,1,"b2");R(0,10,16,1,"b4");
  for(const x of[(k*3+3)%16,(k*3+11)%16]){R(x,10,1,4,"b1")}
  R(0,13,16,1,"b2");R(0,14,16,2,"b0");
  grain(r,3,0,10,16,3,["b2","b4"])});

 /* ---- dinding menghadap utara: permukaan atas batu pasir ---- */
 for(let k=0;k<4;k++)cell(1+k,4,r=>{
  R(0,0,16,16,"s2");R(0,0,16,1,"s5");R(0,1,16,2,"s4");R(0,3,16,1,"s3");R(0,12,16,1,"s1");R(0,13,16,3,"b2");R(0,15,16,1,"b0");
  R(7,3,1,9,"s1");R(0,7,16,1,"s1");
  if(k%2){ /* motif piramida bertingkat */
   for(let i=0;i<4;i++){R(7-i,4+i,2*i+2,1,"g1");dot(7-i,4+i,"g3");dot(8+i,4+i,"g0")}
  }else grain(r,4,1,4,14,7,["s3","s1","s4"])});

 /* ---- dinding samping: tepi berpita emas ---- */
 for(let j=0;j<3;j++){
  cell(0,1+j,r=>{R(0,0,16,16,"s2");R(0,(j*3+5)%16,12,1,"s1");R(0,(j*3+12)%16,12,1,"s1");R(0,0,1,16,"s3");
   R(11,0,1,16,"s0");R(12,0,2,16,"s4");R(14,0,1,16,"g2");R(15,0,1,16,"g0");
   if(j===1)gl("wave",1,6,"s1");grain(r,3,1,1,9,14,["s3","s1"])});
  cell(5,1+j,r=>{R(0,0,16,16,"s2");R(4,(j*3+5)%16,12,1,"s1");R(4,(j*3+12)%16,12,1,"s1");R(15,0,1,16,"s3");
   R(4,0,1,16,"s0");R(2,0,2,16,"s4");R(1,0,1,16,"g2");R(0,0,1,16,"g0");
   if(j===1)gl("wave",6,6,"s1");grain(r,3,6,1,9,14,["s3","s1"])})}
 /* dinding dalam */
 cell(8,7,()=>{R(0,0,16,16,"b0");for(let i=0;i<16;i+=8){R(i,0,1,16,"b1");R(0,i,16,1,"b1")}R(3,3,1,1,"g0");R(11,11,1,1,"g0")});
 /* crate: peti emas */
 cell(8,3,()=>{R(1,5,14,10,"b1");R(2,6,12,8,"b3");R(2,6,12,1,"b4");R(1,3,14,4,"g0");R(2,4,12,2,"g2");R(2,4,12,1,"g3");
  R(7,3,2,12,"g1");R(2,10,12,1,"g1");R(7,9,2,3,"g3");dot(7,10,"b1");R(2,14,12,1,"b0")});
 /* dekor */
 cell(8,6,()=>{gl("ankh",5,4,"g2","b1");dot(7,5,"g3")}); // ankh emas
 cell(7,7,()=>{ // topeng firaun mini
  R(3,3,10,11,"bd");for(let y=4;y<14;y++){dot(3,y,y%2?"g2":"bl");dot(12,y,y%2?"g2":"bl");dot(4,y,y%2?"bl":"g2");dot(11,y,y%2?"bl":"g2")}
  R(4,2,8,2,"g1");R(5,2,6,1,"g3");R(5,4,6,8,"g2");R(5,4,6,1,"g3");
  R(6,6,2,1,"b0");R(9,6,2,1,"b0");dot(8,8,"g0");dot(8,9,"g0");R(7,10,3,1,"b3");R(7,12,2,1,"bl");R(7,13,2,1,"bl")});
 cell(9,4,r=>{for(const[x,y]of[[3,8],[8,5],[9,10],[5,12]]){R(x,y,3,2,"s3");dot(x,y+1,"s1");dot(x+1,y+1,"s1");dot(x+2,y+1,"s2");dot(x,y,"s5")}dot(6,8,"s0");dot(10,11,"s0")}); // puing batu pasir
 cell(9,5,()=>{R(3,9,5,4,"b3");R(3,9,5,1,"b4");R(3,11,5,1,"g1");R(8,6,4,4,"b2");R(8,6,4,1,"b4");R(8,8,4,1,"g1");R(9,12,4,1,"s3");R(5,13,5,1,"s2")}); // pecahan tembikar
 cell(4,6,r=>{for(let y=0;y<9;y++)for(let x=0;x<9;x++)if(x+y<9&&(x+y<4||r()>.4))dot(x,y,(x+y)%3===0?"s4":(x+y)%3===1?"s3":"s2")}); // tumpukan pasir sudut
 cell(5,6,r=>{for(let y=0;y<5;y++)for(let x=0;x<5;x++)if(x+y<5&&(x+y<2||r()>.4))dot(x,y,(x+y)%2?"s3":"s4")});
 return px}

let cache=null;
function desertSheet(){
 if(cache)return cache;
 const px=paint(),c=document.createElement("canvas");c.width=c.height=160;
 c.getContext("2d").putImageData(new ImageData(px,160,160),0,0);return cache=c}

/* daftar tema -> tombol di layar judul dibuat oleh modul tema (mount) saat DOMContentLoaded */
if(!TH.list.some(t=>t.id===ID))TH.list.push({id:ID,name:"Desert Dungeon",sub:"Pasir, batu pasir & emas Mesir"});
const baseTileset=TH.tileset;
TH.tileset=function(assets){return TH.get()===ID?desertSheet():baseTileset.call(TH,assets)};
TH._paintDesert=paint;
try{if(localStorage.getItem(KEY)===ID)TH.set(ID)}catch(e){}
})();
});

/* >>> blok #15 [desert-mummy-skin] */
HC.add(15,"desert-mummy-skin",function(){
/* ===== MUMI MESIR (tema Desert) =====
   Hanya di tema "desert": sprite sheet skeleton1/skeleton2 diwarnai ulang per piksel menjadi mumi berperban kuno
   (balutan linen, ikat kepala emas-lapis, kalung usekh, mata turquoise menyala, senjata perunggu-emas, ikat pinggang turquoise).
   Ukuran sheet, ukuran frame (32x32), jumlah & urutan frame TIDAK berubah, jadi animasi, hitbox, statistik, AI, dan combat tetap sama.
   Tema Dessert (skin kue) dan map original tidak disentuh: untuk tema selain desert, hook sebelumnya dipanggil apa adanya. */
(()=>{"use strict";
const T=window.__theme;if(!T)return;
const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const K=(r,g,b)=>r+","+g+","+b;
const BONE={[K(103,96,87)]:0,[K(179,178,161)]:1,[K(230,230,230)]:2};
const STEEL={[K(109,117,141)]:0,[K(179,185,209)]:1,[K(218,224,234)]:2};
const WOOD={[K(75,55,38)]:0,[K(121,89,63)]:1};
const OUT=K(37,19,26),CLOTH=K(155,83,74);
const LINEN=["#a8936a","#e6d7ae","#fbf3d6"];                 // bayangan / dasar / terang perban
const SEAM="#7d6844",STAIN="#bfa574",TAN=["#7a5a2a","#c8923a","#ffe08a"]; // celah perban, noda, perunggu-emas
const H=(x,y)=>{let h=(Math.imul(x+11,374761393)+Math.imul(y+7,668265263))>>>0;h=Math.imul(h^h>>>13,1274126177)>>>0;return(h^h>>>16)>>>0};

function mummyPixels(d,W,Hh,FW){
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
    const head=y<=ymin+6;
    /* balutan: celah perban diagonal (kepala lebih rapat), noda usang acak */
    const seam=head?((x+2*y)%5===0):((x+2*y)%7===0||((x*2-y+64)%11===0&&c.s>0));
    let col=LINEN[c.s];
    if(seam&&c.s>0)col=SEAM;
    else if(c.s>0&&H(x,y)%29===0)col=STAIN;
    set(x,y,col)}
   else if(c.t==="s")set(x,y,TAN[c.s]);                          // khopesh/kapak perunggu-emas
   else if(c.t==="w")set(x,y,c.s?"#8a5a2b":"#3b2616");           // kayu eboni
   else if(c.t==="r")set(x,y,"#18a8b8");                         // ikat pinggang turquoise
   else if(c.t==="o")set(x,y,"#2b1a10");
   else{const k=((y*W+ox+x)*4);out[k]=c.k[0];out[k+1]=c.k[1];out[k+2]=c.k[2];out[k+3]=255}}
  if(ymin>1e8)continue;
  /* 2) ikat kepala emas-lapis di dahi */
  for(let x=0;x<FW;x++)if(isB(x,ymin+1))set(x,ymin+1,x%3===0?"#2a64c8":"#f2c542");
  /* 3) kalung usekh lebar di leher/bahu: emas + lapis + turquoise */
  for(let x=0;x<FW;x++){
   if(isB(x,ymin+7))set(x,ymin+7,x%2?"#f2c542":"#b88a1e");
   if(isB(x,ymin+8))set(x,ymin+8,x%3===0?"#2a64c8":x%3===1?"#18a8b8":"#2a64c8")}
  /* 4) mata: rongga gelap di balik perban, hanya 2 piksel turquoise menyala di tengah (alis gelap di atasnya) */
  const groups=[];
  for(let y=ymin;y<=ymin+7&&y<Hh;y++)for(let x=0;x<FW;x++){
   const c=at(x,y);if(!c||c.t!=="o"||(at(x-1,y)&&at(x-1,y).t==="o"))continue;
   let x1=x;while(at(x1+1,y)&&at(x1+1,y).t==="o")x1++;
   const n=x1-x+1;if(n<2||n>6||!isB(x-1,y)||!isB(x1+1,y))continue;
   let g=groups.find(q=>q.last===y-1&&x<=q.x1+1&&x1>=q.x-1);
   if(g){g.rows.push({y,x,x1});g.last=y;g.x=Math.min(g.x,x);g.x1=Math.max(g.x1,x1)}else groups.push({rows:[{y,x,x1}],last:y,x,x1})}
  for(const g of groups){const mid=g.rows[g.rows.length>>1];
   for(const r of g.rows)for(let i=r.x;i<=r.x1;i++)set(i,r.y,"#160a06");
   const cx=(mid.x+mid.x1)>>1;set(cx,mid.y,"#8dfff0");if(mid.x1-mid.x>=2)set(cx+1,mid.y,"#1fd6c2");
   if(g.rows.length>1&&isB(g.rows[0].x,g.rows[0].y-1))set(g.rows[0].x,g.rows[0].y-1,"#2b1a10")}}
 return out}

const cache=new Map(),prev=T.skin;
T.skin=function(name,img){
 if(T.get()==="desert"&&/^skeleton[12]_/.test(name)&&img&&img.width){
  let c=cache.get(name);if(c&&c.src===img)return c.cv;
  try{const w=img.width,h=img.height,a=document.createElement("canvas");a.width=w;a.height=h;
   const g=a.getContext("2d");g.drawImage(img,0,0);const id=g.getImageData(0,0,w,h);
   const px=mummyPixels(id.data,w,h,32),b=document.createElement("canvas");b.width=w;b.height=h;
   b.getContext("2d").putImageData(new ImageData(px,w,h),0,0);cache.set(name,{src:img,cv:b});return b}
  catch(e){console.warn("[theme] skin mumi gagal, pakai sprite asli",e);return img}}
 return prev?prev.call(T,name,img):img};
T._mummyPixels=mummyPixels;
})();
});
