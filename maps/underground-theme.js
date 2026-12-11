/* ===== maps/underground-theme.js — Tema Underground (gua bawah tanah) =====
   Tema keempat di pemilih tema (Original / Dessert / Desert / UNDERGROUND). Sama seperti Desert: KOSMETIK saja — hanya gambar tile,
   dekorasi, dan warna skeleton. Layout map, collision, spawn, pathfinding, Random Map Generation, wave, boss, tower, trap, kartu,
   statistik & AI tidak disentuh. Memakai pemetaan indeks tile yang SAMA dengan Dungeon_Tileset.png (tileset 160x160):
   floor [1-4,1-3], wallBottom [1-4,0], wallTop [1-4,4], wallLeft [0,1-3], wallRight [5,1-3], deep [8,7], crate [8,3],
   dekor [8,6] [7,7] [9,4] [9,5] [4,6] [5,6].
   Isi: lantai batu gua (kerikil, retak, lumut, lempeng berurat kristal), dinding batu dengan stalaktit & kristal tertanam / bijih emas,
   peti tambang bermuatan kristal, jamur menyala, gugus kristal, tulang, stalagmit. Musuh skeleton diberi skin "tulang berlumut cave".
   Tema Original, Dessert, Desert tidak diubah. */

/* >>> blok #13.5 [theme-underground] */
HC.add(13.5,"theme-underground",function(){
(()=>{"use strict";
const TH=window.__theme;if(!TH||!TH.list)return;
const KEY="hollowCrypt.dungeonTheme",ID="underground";
const P=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const rng=a=>()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const C={r0:"#0c0a14",r1:"#171322",r2:"#241e33",r3:"#342c47",r4:"#4a4062",r5:"#655a82",r6:"#8478a2",
 f0:"#15121d",f1:"#221d2d",f2:"#2f283d",f3:"#3d364d",f4:"#4f4762",
 m0:"#1f4128",m1:"#2f6a3a",m2:"#4a9650",m3:"#7acb6e",
 c0:"#0a3b57",c1:"#1788b4",c2:"#45cdf2",c3:"#c4f4ff",
 p0:"#2e1458",p1:"#5c34a8",p2:"#9a6cf0",p3:"#d4b8ff",
 g0:"#9a6a14",g1:"#d9a21f",g2:"#ffe48a",
 u1:"#2fe8bc",u2:"#bafff0",st:"#cdbf9f",st2:"#8f8368",
 w0:"#3a2514",w1:"#5c3b1e",w2:"#7e5429",w3:"#a0743a",ir:"#59596b",ir2:"#8a8aa0",
 b1:"#b8b19a",b2:"#e4decb",b0:"#6c6656"};
function paint(){
 const S=160,px=new Uint8ClampedArray(S*S*4);let ox=0,oy=0;
 const dot=(x,y,c)=>{if(x<0||y<0||x>15||y>15)return;const k=((oy+y)*S+ox+x)*4,q=P(C[c]);px[k]=q[0];px[k+1]=q[1];px[k+2]=q[2];px[k+3]=255};
 const R=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)dot(x+i,y+j,c)};
 const cell=(cx,cy,fn)=>{ox=cx*16;oy=cy*16;fn(rng((cx*131+cy*977+53)>>>0))};
 const grain=(r,n,x0,y0,w,h,cs)=>{for(let i=0;i<n;i++)dot(x0+(r()*w|0),y0+(r()*h|0),cs[r()*cs.length|0])};
 /* kristal kecil: batang runcing (warna set a: 0=cyan 1=ungu) */
 const crys=(x,y,h,set)=>{const s=set?["p0","p1","p2","p3"]:["c0","c1","c2","c3"];
  for(let j=0;j<h;j++){const w=j<2?1:j<h-1?2:3;const xo=w===3?-1:0;R(x+xo,y+j,w+(w===1?0:0),1,j%2?s[1]:s[2])}
  R(x,y,1,h,s[3]);dot(x+1,y+h-1,s[0]);dot(x,y-1,s[3])};
 /* ---- lantai batu gua: kerikil/lempeng tak beraturan, 12 variasi ---- */
 for(let v=0;v<12;v++)cell(1+v%4,1+(v/4|0),r=>{
  const t=v%4,row=v/4|0;
  R(0,0,16,16,"f0");
  /* lempeng tak beraturan: potong 16x16 menjadi blok-blok kecil dengan sambungan gelap */
  const bx=[0,5+(r()*3|0),11+(r()*2|0),16],by=[0,6+(r()*3|0),12+(r()*2|0),16];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){const x0=bx[i],y0=by[j],w=bx[i+1]-x0-1,h=by[j+1]-y0-1;
   R(x0+1,y0+1,w,h,((i+j+v)%3)?"f2":"f3");R(x0+1,y0+1,w,1,"f4");R(x0+1,y0+1,1,h,"f4");R(x0+1,y0+h,w,1,"f1")}
  grain(r,10,1,1,14,14,["f1","f4","f3"]);
  if(t===1){let x=2+(r()*11|0),y=0;for(;y<16;y++){dot(x,y,y%3?"f0":"f1");if(r()<.4)x+=r()<.5?-1:1;x=Math.max(1,Math.min(14,x))}}
  if(t===2){ /* lumut + tetes air */
   for(let k=0;k<3;k++){const x=1+(r()*11|0),y=1+(r()*11|0);R(x,y,4,2,"m1");R(x+1,y-1,2,1,"m2");dot(x+1,y,"m3");R(x,y+2,3,1,"m0")}
   grain(r,2,1,1,14,14,["c2"])}
  if(t===3){ /* lempeng besar urat kristal */
   R(0,0,16,16,"f0");R(1,1,14,14,"f3");R(1,1,14,1,"f4");R(1,1,1,14,"f4");R(1,14,14,1,"f1");R(14,1,1,14,"f1");R(3,3,10,10,"f2");
   const set=row===1;const a=set?"p2":"c2",b=set?"p1":"c1",d=set?"p3":"c3";
   if(row===0){R(7,3,2,10,b);R(3,7,10,2,b);R(7,3,2,10,b);dot(7,7,d);dot(8,8,d);R(7,5,1,1,a);R(8,10,1,1,a)}
   else if(row===1){for(let i=0;i<5;i++){R(3+i*2,12-i*2,2,2,b);dot(3+i*2,12-i*2,a)}dot(8,7,d)}
   else{for(const[x,y]of[[4,4],[11,4],[4,11],[11,11],[7,7]]){R(x,y,2,2,b);dot(x,y,d)}}
   grain(r,3,2,2,12,12,["f4","f1"])}});
 /* ---- dinding menghadap selatan: muka batu + stalaktit + kristal/bijih tertanam ---- */
 for(let k=0;k<4;k++)cell(1+k,0,r=>{
  R(0,0,16,16,"r2");R(0,0,16,2,"r6");R(0,0,16,1,"r5");R(0,2,16,1,"r4");
  for(let x=0;x<16;x++){const h=3+((r()*5)|0);R(x,3,1,h,x%2?"r3":"r2")}       /* strata vertikal */
  R(0,10,16,1,"r1");R(0,11,16,3,"r2");R(0,14,16,2,"r0");
  for(let i=0;i<3;i++){const x=(k*5+i*6+2)%14,h=2+((r()*3)|0);R(x,3,2,1,"r4");R(x,4,2,h,"r3");R(x,4+h,1,1,"r2");dot(x,3+h+1,"c2")}   /* stalaktit */
  if(k===1)crys(5,5,6,0);if(k===2){crys(10,5,5,1);crys(4,6,4,1)}
  if(k===3){for(const[x,y]of[[3,6],[9,5],[11,8],[6,9]]){R(x,y,2,2,"g1");dot(x,y,"g2");dot(x+1,y+1,"g0")}}
  if(k===0){R(2,8,5,2,"m1");R(3,7,3,1,"m2");R(9,9,4,2,"m0");dot(10,8,"m2")}
  grain(r,4,0,4,16,7,["r1","r4"])});
 /* ---- dinding menghadap utara: permukaan atas batu ---- */
 for(let k=0;k<4;k++)cell(1+k,4,r=>{
  R(0,0,16,16,"r4");R(0,0,16,1,"r6");R(0,1,16,2,"r5");R(0,3,16,1,"r4");R(0,12,16,1,"r2");R(0,13,16,3,"r1");R(0,15,16,1,"r0");
  R(5,3,1,9,"r3");R(11,3,1,9,"r3");R(0,7,16,1,"r3");
  if(k%2){crys(7,4,6,k===3?1:0)}else grain(r,6,1,4,14,7,["r5","r3","r6"])});
 /* ---- dinding samping ---- */
 for(let j=0;j<3;j++){
  cell(0,1+j,r=>{R(0,0,16,16,"r4");R(0,(j*3+5)%16,12,1,"r3");R(0,(j*3+12)%16,12,1,"r3");R(0,0,1,16,"r5");R(11,0,1,16,"r1");R(12,0,2,16,"r2");R(14,0,2,16,"r0");
   for(let y=0;y<16;y++)if(r()<.5)dot(10,y,"r2");if(j===1){R(2,6,3,3,"c1");dot(2,6,"c3");dot(3,7,"c2")}grain(r,4,1,1,9,14,["r5","r3"])});
  cell(5,1+j,r=>{R(0,0,16,16,"r4");R(4,(j*3+5)%16,12,1,"r3");R(4,(j*3+12)%16,12,1,"r3");R(15,0,1,16,"r5");R(4,0,1,16,"r1");R(2,0,2,16,"r2");R(0,0,2,16,"r0");
   for(let y=0;y<16;y++)if(r()<.5)dot(5,y,"r2");if(j===1){R(11,6,3,3,"p1");dot(12,6,"p3");dot(11,7,"p2")}grain(r,4,6,1,9,14,["r5","r3"])})}
 /* dinding dalam */
 cell(8,7,r=>{R(0,0,16,16,"r0");for(let i=0;i<16;i+=8){R(i,0,1,16,"r1");R(0,i,16,1,"r1")}grain(r,5,0,0,16,16,["r1","r2"]);dot(4,4,"c0");dot(12,11,"p0")});
 /* crate: peti tambang bermuatan kristal */
 cell(8,3,()=>{R(1,6,14,9,"w0");R(2,7,12,7,"w2");R(2,7,12,1,"w3");R(2,10,12,1,"w1");R(2,13,12,1,"w1");
  R(1,6,14,1,"ir");R(1,14,14,1,"ir");R(1,6,1,9,"ir");R(14,6,1,9,"ir");dot(2,7,"ir2");dot(13,7,"ir2");
  crys(4,2,5,0);crys(8,1,6,1);crys(11,3,4,0);R(3,6,10,1,"w1")});
 /* dekor */
 cell(8,6,()=>{ /* jamur menyala */
  for(const[x,y,h]of[[4,9,4],[8,7,6],[11,10,3]]){R(x+1,y+h,1,3,"st");R(x-1,y,5,2,"u1");R(x,y-1,3,1,"u1");dot(x,y,"u2");dot(x+3,y+1,"m2")}R(2,14,12,1,"r1");R(3,13,2,1,"m1");R(10,13,2,1,"m1")});
 cell(7,7,()=>{crys(5,4,9,0);crys(9,7,6,1);crys(3,9,5,0);R(2,14,12,1,"r1");R(3,13,10,1,"r2")});          /* gugus kristal */
 cell(9,4,r=>{for(const[x,y]of[[3,8],[8,5],[9,10],[5,12]]){R(x,y,3,2,"r4");dot(x,y,"r6");dot(x+1,y+1,"r2");dot(x+2,y+1,"r3")}dot(6,8,"r1");dot(10,11,"r1")}); /* kerikil */
 cell(9,5,()=>{R(3,9,6,2,"b2");R(2,9,2,2,"b1");R(8,9,2,2,"b1");R(5,6,4,4,"b2");R(6,7,1,1,"r0");R(8,7,1,1,"r0");R(6,9,2,1,"r0");R(9,13,5,1,"b1");R(10,12,1,1,"b2")}); /* tulang */
 cell(4,6,r=>{for(let y=0;y<9;y++)for(let x=0;x<9;x++)if(x+y<9&&(x+y<4||r()>.4))dot(x,y,(x+y)%3===0?"r5":(x+y)%3===1?"r4":"r3")}); /* stalagmit sudut */
 cell(5,6,r=>{for(let y=0;y<5;y++)for(let x=0;x<5;x++)if(x+y<5&&(x+y<2||r()>.4))dot(x,y,(x+y)%2?"r4":"r5")});
 return px}
let cache=null;
function ugSheet(){if(cache)return cache;const px=paint(),c=document.createElement("canvas");c.width=c.height=160;
 c.getContext("2d").putImageData(new ImageData(px,160,160),0,0);return cache=c}
if(!TH.list.some(t=>t.id===ID))TH.list.push({id:ID,name:"Underground Dungeon",sub:"Gua batu gelap, kristal & jamur menyala"});
const baseTileset=TH.tileset;
TH.tileset=function(assets){return TH.get()===ID?ugSheet():baseTileset.call(TH,assets)};
TH._paintUnderground=paint;
try{if(localStorage.getItem(KEY)===ID)TH.set(ID)}catch(e){}
})();
});

/* >>> blok #15.5 [underground-cave-skin] */
HC.add(15.5,"underground-cave-skin",function(){
/* ===== SKIN SKELETON GUA (tema Underground) =====
   Hanya di tema "underground": warna tulang skeleton1/skeleton2 diwarnai ulang per piksel menjadi tulang berlumut kehijauan
   dengan mata menyala turquoise. Ukuran sheet, frame (32x32), urutan frame, hitbox, statistik, AI & combat TIDAK berubah.
   Tema lain: hook sebelumnya dipanggil apa adanya. */
(()=>{"use strict";
const T=window.__theme;if(!T)return;
const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const K=(r,g,b)=>r+","+g+","+b;
const BONE={[K(103,96,87)]:0,[K(179,178,161)]:1,[K(230,230,230)]:2};
const MOSS=["#3b4a3a","#8fae86","#d2ecc6"];
const H=(x,y)=>{let h=(Math.imul(x+11,374761393)+Math.imul(y+7,668265263))>>>0;h=Math.imul(h^h>>>13,1274126177)>>>0;return(h^h>>>16)>>>0};
function recolor(d,W,Hh){const out=new Uint8ClampedArray(d);
 for(let y=0;y<Hh;y++)for(let x=0;x<W;x++){const k=(y*W+x)*4;if(d[k+3]<10)continue;const s=BONE[K(d[k],d[k+1],d[k+2])];if(s===undefined)continue;
  let c=MOSS[s];if(s>0&&H(x,y)%9===0)c="#4f8a52";else if(s===0&&H(x,y)%5===0)c="#2a3629";const q=hx(c);out[k]=q[0];out[k+1]=q[1];out[k+2]=q[2]}
 return out}
const cache=new Map(),prev=T.skin;
T.skin=function(name,img){
 if(T.get()==="underground"&&/^skeleton[12]_/.test(name)&&img&&img.width){
  let c=cache.get(name);if(c&&c.src===img)return c.cv;
  try{const w=img.width,h=img.height,a=document.createElement("canvas");a.width=w;a.height=h;
   const g=a.getContext("2d");g.drawImage(img,0,0);const id=g.getImageData(0,0,w,h),b=document.createElement("canvas");b.width=w;b.height=h;
   b.getContext("2d").putImageData(new ImageData(recolor(id.data,w,h),w,h),0,0);cache.set(name,{src:img,cv:b});return b}
  catch(e){console.warn("[theme] skin gua gagal, pakai sprite asli",e);return img}}
 return prev?prev.call(T,name,img):img};
T._caveRecolor=recolor;
})();
});
