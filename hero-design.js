/* Desain baru Assassin & Healer (sprite 16x16 + idle 8 frame). Hanya visual, hanya skin default. */
(()=>{"use strict";
const PAL={o:"#1b1426",
 /* assassin */ H:"#2c2a58",h:"#46437c",V:"#9a7df0",e:"#8f5cff",s:"#f6d3c4",d:"#c99a92",k:"#2b2633",W:"#f1f0fa",c:"#3fd6e0",m:"#ee2f7c",M:"#9c1d5c",b:"#3a3fb0",
 /* healer */ A:"#cfc6cf",a:"#9a8ba6",Q:"#6f5d7e",u:"#2457b8",U:"#16306e",B:"#4f8ff0",t:"#8a6a4c",T:"#e0c08a",p:"#c94f6a"};
const ART={
assassin:[
"       V     oo ",
"     oooo   oho ",
"    ohhHHo oho  ",
"   oHhHHHHooo   ",
"   oHHsHHsHo mo ",
"  oVHsessesomWo ",
"  oVHodssdoomo  ",
" oVV okWWkommo  ",
" oV okkWWkkmbo  ",
"  oskkcckkombo  ",
" om okkkkko mo  ",
"omMookckkbo     ",
" oM osoosso     ",
"    osookso     ",
"    ooo ooo     ",
"    okk kko     "],
healer:[
"                ",
"      oooooo    ",
"     oAAAAAAo   ",
"    oAAAAAAAAo  ",
"    oAassassao  ",
"   oaAsssesseo  ",
"   oaQadssdaao  ",
"  oAaoWkkkWo oB ",
"  oAaWWkWuWWouB ",
"  oaoWkWWuWkotu ",
"   oskkkTkkssTo ",
"    ouuWkWuo tu ",
"    ouUoWUuoouUB",
"     okk okko  B",
"     okk okko   ",
"     ooo oooo   "]};
const art=id=>ART[id].map(r=>r.padEnd(16).slice(0,16).split(""));
/* 8 frame idle: napas, rambut berayun, kedip, kilau senjata */
function frame(id,i){
 const g=art(id),out=Array.from({length:24},()=>Array(24).fill(" "));
 const breath=[0,0,1,1,1,0,0,0][i],sway=[0,0,0,-1,-1,-1,0,0][i];
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){let ch=g[y][x];if(ch===" ")continue;
  if(i===5&&(ch==="e"))ch="d";
  const hair=id==="assassin"?(x<=3&&y>=5&&y<=8):(x<=4&&y>=6&&y<=10);
  const dx=hair?sway:0,dy=y<12?breath:0;
  out[y+8+dy][x+4+dx]=ch}
 const glint=id==="assassin"?[[14,5],[13,6],[13,7],[12,8],[12,9],[13,10]]:[[14,7],[14,8],[13,9],[13,11],[14,12],[15,13]];
 const [gx,gy]=glint[i%6];if(i<6&&out[gy+8+(gy<12?breath:0)][gx+4]!==" ")out[gy+8+(gy<12?breath:0)][gx+4]="W";
 return out}
function paint(c,rows,ox,oy){rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!==" "){c.fillStyle=PAL[ch];c.fillRect(ox+x,oy+y,1,1)}}))}
/* ganti sprite sumber (kolom 1 = assassin, 2 = healer; frame A di y=0, B di y=32) */
function apply(a){
 if(!a||!a.images||a.__design)return;const src=a.get("characters");if(!src||!src.width)return;
 const cv=document.createElement("canvas");cv.width=src.width;cv.height=src.height;const c=cv.getContext("2d");c.drawImage(src,0,0);
 for(const[id,col]of[["assassin",1],["healer",2]]){
  c.clearRect(col*16,0,16,16);c.clearRect(col*16,32,16,16);paint(c,art(id),col*16,0);
  paint(c,frame(id,3).slice(8).map(r=>r.slice(4,20)),col*16,32);a.images.delete("ha_"+id+"_characters")}
 a.images.set("characters",cv);a.__design=true}
function idle(id,sheet){
 if(!ART[id])return;const c=sheet.getContext("2d");
 for(let i=0;i<8;i++){c.clearRect(i*24,0,24,24);paint(c,frame(id,i),i*24,0)}}
window.__heroDesign={apply,idle,frame,PAL};
const iv=setInterval(()=>{const g=window.__hcGame;if(g&&g.assets){apply(g.assets);if(g.assets.__design)clearInterval(iv)}},50);
})();
