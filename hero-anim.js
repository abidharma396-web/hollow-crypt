/* ===== ANIMASI HERO v2 — Assassin · Healer · Mage (set animasi sama seperti Gilgamesh) =====
   Gilgamesh punya set animasi lengkap: idle 8 frame, walk 6, attack 5, skill 6, ult 6, hold 4, cast 2.
   Hero lama hanya punya 2 frame (idle/walk). Modul ini membuat set yang sama untuk Assassin, Healer, Mage
   langsung dari sprite aslinya (rig piksel: kepala / badan / lengan / senjata / kaki), jadi desain karakter,
   palet, dan SKIN KOSMETIK tetap sama (lembar animasi dibuat dari sprite skin yang sedang dipakai).
   Hanya visual: damage, cooldown, hitbox, timing serangan/skill TIDAK diubah.
   Sinkron timer game (sama seperti Gilgamesh): serangan dasar = atkState, skill/ult = castT, ult-hold = setelah ult.
   Berlaku di Dungeon DAN Town Hub (kedua mode memakai objek Hero yang sama).
   API: window.__heroAnim = { on, sheet(id,key), preview(id,key), version } ; set __heroAnim.on=false untuk kembali ke animasi lama. */
(()=>{"use strict";
const M=Math,R=M.round,TAU=M.PI*2;
const CW=24,CH=24,OX=4,OY=8,COLS=8,MARK=0xd4ab62;        /* sel 24x24: sprite 16x16 diletakkan di (4,8) -> ada ruang untuk lunge/lengan/efek */
const ORDER=["idle","walk","attack","skill","ult","hold","cast"];
/* sama dengan roster.gilSet(): frame, fps, loop */
const SET={idle:[8,6,true],walk:[6,13,true],attack:[5,16,false],skill:[6,12,false],ult:[6,10,false],hold:[4,6,true],cast:[2,4,true]};
const HERO={
 assassin:{col:1,melee:true,acc:["#ff6b5e","#ffb0a0"],eyes:[[7,4],[10,4]],wpn:{x0:12,y0:3,y1:11},armL:{x1:3},armR:null,mid:7},
 healer:{col:2,melee:false,acc:["#7dffa8","#eafff2"],eyes:[[8,4],[11,4]],wpn:null,armL:{x1:4},armR:{x0:11},mid:7},
 mage:{col:3,melee:false,acc:["#ffb04c","#fff0c8"],eyes:[[8,4],[11,4]],wpn:null,armL:{x1:4},armR:{x0:11},mid:7},
 /* Seele: sumber = sprite desain barunya sendiri (nh-heroes.js) */
 seele:{col:0,own:true,melee:true,acc:["#8b4dff","#8fc0ff"],eyes:[[7,5],[10,5]],wpn:null,armL:{x1:4},armR:null,mid:7},
 bronya:{col:0,own:true,melee:false,acc:["#4dffb4","#8fe8ff"],eyes:[[8,5],[11,5]],wpn:null,armL:{x1:4},armR:null,mid:7}
};
const hs=n=>{const v=M.sin(n*127.1)*43758.5453;return v-M.floor(v)};
const pack=(r,g,b)=>(255<<24)|(b<<16)|(g<<8)|r;                /* ABGR little-endian */
const hex=h=>{const n=parseInt(h.slice(1),16);return pack(n>>16&255,n>>8&255,n&255)};

/* ---------- baca sprite sumber (frame A & B) -> daftar piksel ---------- */
function readFrame(src,col,y0){
 const c=document.createElement("canvas");c.width=c.height=16;const x=c.getContext("2d",{willReadFrequently:true});
 x.drawImage(src,col*16,y0,16,16,0,0,16,16);const d=x.getImageData(0,0,16,16).data,px=[];
 for(let y=0;y<16;y++)for(let i=0;i<16;i++){const k=(y*16+i)*4;if(d[k+3]<128)continue;px.push([i,y,pack(d[k],d[k+1],d[k+2])])}
 return px}
const isMark=c=>(c&0xffffff)===MARK;
function mostCommon(arr,skip){const m=new Map();for(const c of arr)if(c!==skip)m.set(c,(m.get(c)||0)+1);let b=0,n=0;for(const[k,v]of m)if(v>n){n=v;b=k}return b}

/* ---------- kanvas piksel 24x24 ---------- */
const newBuf=()=>new Uint32Array(CW*CH);
const put=(b,x,y,c)=>{if(x>=0&&x<CW&&y>=0&&y<CH)b[y*CW+x]=c};
const get=(b,x,y)=>x>=0&&x<CW&&y>=0&&y<CH?b[y*CW+x]:0;
function line(b,x0,y0,x1,y1,col,out){
 const pts=[];let dx=M.abs(x1-x0),dy=M.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx-dy,x=x0,y=y0;
 for(let g=0;g<64;g++){pts.push([x,y]);if(x===x1&&y===y1)break;const e2=2*e;if(e2>-dy){e-=dy;x+=sx}if(e2<dx){e+=dx;y+=sy}}
 if(out)for(const[px,py]of pts)for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]])if(!get(b,px+a,py+c))put(b,px+a,py+c,out);
 for(const[px,py]of pts)put(b,px,py,col)}

/* ---------- komposisi satu frame dari spesifikasi pose ----------
   S.head / S.torso / S.legs / S.aL / S.aR / S.wpn = daftar piksel per bagian (dipisah sekali di buildSheet).
   sp: sq=hentak(baris 10 dihapus) · hdx=geser kepala tambahan · bdx=geser badan · dy=melayang · lL/lR=[dx,dy] kaki
       wp=[dx,dy] senjata · aL/aR=[dx,dy] lengan dipindah (disambung lengan baju) · blink · fx=[efek] */
function compose(S,sp){
 if(S.cfg.own)sp={...sp,aL:null};                             /* Seele: lengan tetap menempel, sabit diayun weapon-sprites.js */
 const H=S.cfg,b=newBuf(),oy=sp.dy||0,sq=sp.sq?1:0,bd=sp.bdx||0,hd=bd+(sp.hdx||0),ld=R(bd/2);
 const row=y=>y<10?y+sq:y;                                  /* hentak: baris 10 dihapus, kepala+bahu turun 1px */
 const P=(x,y,c)=>put(b,x+OX,y+OY+oy,c);
 const sleeve=S.sleeve,out=S.out;
 /* 1. kaki: blok bawah ikut separuh geseran badan; angkat satu sisi saat melangkah */
 for(const[x,y,c]of S.legs){const o=x<=H.mid?sp.lL:sp.lR;P(x+ld+(o?o[0]:0),y+(o?o[1]:0),c)}
 /* 2. badan */
 for(const[x,y,c]of S.torso){if(y===10&&sq)continue;P(x+bd,row(y),c)}
 for(const[x,y,c]of S.aL)if(!sp.aL&&!(y===10&&sq))P(x+bd,row(y),c);
 for(const[x,y,c]of S.aR)if(!sp.aR&&!(y===10&&sq))P(x+bd,row(y),c);
 /* tepi badan yang terbuka saat lengan dipindah */
 if(sp.aL)for(let y=9;y<=11;y++){if(y===10&&sq)continue;P(H.armL.x1+bd,row(y),out)}
 if(sp.aR&&H.armR)for(let y=9;y<=11;y++){if(y===10&&sq)continue;P(H.armR.x0+bd,row(y),out)}
 /* 3. lengan yang dipindah + penyambung lengan baju dari bahu */
 const arm=(A,list,sx,sy)=>{if(!A||!list.length)return;const ax=A[0]+bd,ay=A[1];
  let tx=0,ty=0;for(const[x,y]of list){tx+=x;ty+=y}tx/=list.length;ty/=list.length;
  const tmp=newBuf();line(tmp,sx+OX+bd,row(sy)+OY+oy,R(tx+ax)+OX,R(row(R(ty))+ay)+OY+oy,sleeve,out);
  for(let i=0;i<tmp.length;i++)if(tmp[i]&&!b[i])b[i]=tmp[i];
  for(const[x,y,c]of list)P(x+ax,row(y)+ay,c);
  /* tangan (warna kulit dari wajah hero, jadi ikut skin) di ujung lengan yang terulur/terangkat */
  if(M.abs(ax-bd)+M.abs(ay)>=3){const hx=R(tx+ax)+OX+(sx<tx?-1:1)*0+(ax-bd>0?1:ax-bd<0?-1:0),hy=R(row(R(ty))+ay)+OY+oy-(ay<-2?1:0);
   for(let j=-1;j<=2;j++)for(let i=-1;i<=2;i++){const edge=i<0||i>1||j<0||j>1;if(edge){if(!get(b,hx+i,hy+j))put(b,hx+i,hy+j,out)}}
   for(let j=0;j<=1;j++)for(let i=0;i<=1;i++)put(b,hx+i,hy+j,S.skin)}};
 arm(sp.aL,S.aL,H.armL.x1,8);if(H.armR)arm(sp.aR,S.aR,H.armR.x0,8);
 /* 4. senjata: ikut badan + offset sendiri, disambung ke bahu bila menjauh */
 if(S.wpn.length){const wx=bd+(sp.wp?sp.wp[0]:0),wy=sp.wp?sp.wp[1]:0;
  if(M.abs(wx-bd)+M.abs(wy)>=2){const tmp=newBuf();line(tmp,H.wpn.x0-1+OX+bd,row(9)+OY+oy,H.wpn.x0+1+wx+OX,row(10)+wy+OY+oy,sleeve,out);for(let i=0;i<tmp.length;i++)if(tmp[i]&&!b[i])b[i]=tmp[i]}
  for(const[x,y,c]of S.wpn)P(x+wx,row(y)+wy,c)}
 /* 5. kepala */
 for(const[x,y,c]of S.head)P(x+hd,y+sq,c);
 /* 6. kedip: piksel mata diganti warna piksel di bawahnya */
 if(sp.blink)for(const[ex,ey]of H.eyes){const X=ex+hd+OX,Y=ey+sq+OY+oy,below=get(b,X,Y+1);if(below)put(b,X,Y,below)}
 if(sp.fx)for(const f of sp.fx)f(b,S,sp,oy);
 return b}

/* ---------- efek piksel (aksen warna hero) ---------- */
const spark=(b,x,y,col)=>put(b,x,y,col);
function sparks(n,rx,ry,seed,cy){return(b,S,sp,oy)=>{
 for(let i=0;i<n;i++){const q=hs(seed+i*7)*TAU+(sp.t||0)*1.7,u=.55+hs(seed+i*3)*.45,x=R(12+M.cos(q)*rx*u),y=R((cy||12)+oy+M.sin(q)*ry*u);
  spark(b,x,y,i%3===0?0xffffffff:(i%2?S.acc[0]:S.acc[1]))}}}
function trailFx(n,len){return(b,S,sp,oy)=>{for(let i=0;i<n;i++){const y=R(14+oy+(hs(i*5+(sp.t||0))-.5)*8),x=R(4-hs(i*3)*len);spark(b,x+OX-2,y+OY-4,i%2?S.acc[1]:S.acc[0])}}}
function flashFx(k){return(b,S,sp,oy)=>{const c=S.acc[1];for(const[x,y]of[[2,8],[21,8],[12,2],[3,19],[20,19]])if(k)spark(b,x,y,c)}}

/* ---------- daftar pose (sp.t = fase berkelap-kelip) ---------- */
function poses(H){
 const idle=[{},{hdx:1},{sq:1},{sq:1,hdx:1},{},{blink:1},{sq:1},{hdx:-1}];
 const walk=[{sq:1},{lR:[0,-1],bdx:1},{bdx:1},{sq:1},{lL:[0,-1],bdx:-1},{bdx:-1}];
 let attack,skill,ult,hold;
 const up=(dy,fx,aL,aR,wp)=>{const o={dy,fx};if(aL)o.aL=aL;if(aR)o.aR=aR;if(wp)o.wp=wp;return o};
 if(H.melee){ /* Assassin: tusukan/tebasan — badan & senjata menerjang searah serangan */
  attack=[{sq:1,bdx:-1,wp:[-1,1]},{sq:1,bdx:-2,hdx:-1,wp:[-2,0]},{bdx:2,hdx:1,wp:[3,-1]},{sq:1,bdx:3,hdx:1,wp:[3,0]},{bdx:1,wp:[1,0]}];
  skill=[{sq:1,bdx:-2,hdx:-1,wp:[-2,1]},{sq:1,bdx:-3,hdx:-1,wp:[-3,1]},{bdx:2,hdx:1,wp:[3,0],fx:[trailFx(5,6)]},{bdx:3,hdx:1,wp:[3,0],fx:[trailFx(7,8)]},{sq:1,bdx:3,wp:[2,0],fx:[trailFx(4,5)]},{bdx:1,wp:[1,0]}];
  ult=[{sq:1,bdx:-1,wp:[-1,2]},{wp:[0,-1],aL:[-1,-3]},up(-1,[sparks(6,9,9,1)],[-2,-4],null,[0,-3]),up(-2,[sparks(9,10,10,4),flashFx(1)],[-3,-4],null,[0,-4]),up(-2,[sparks(10,11,11,8)],[-3,-5],null,[0,-4]),up(-1,[sparks(6,9,9,12)],[-2,-3],null,[0,-2])];
  hold=[up(-1,[sparks(7,10,10,20)],[-2,-4],null,[0,-3]),up(-2,[sparks(8,10,10,24)],[-3,-4],null,[0,-4]),up(-1,[sparks(7,10,10,28)],[-2,-4],null,[0,-3]),up(-2,[sparks(8,10,10,32)],[-3,-5],null,[0,-4])];
 }else{ /* Mage & Healer: lengan kanan terulur ke depan; ult = kedua tangan terangkat */
  attack=[{sq:1,bdx:-1,aR:[-1,0]},{aR:[1,-2]},{bdx:1,aR:[4,-3],fx:[(b,S)=>spark(b,R(12+OX+9),R(8+OY-4),S.acc[1])]},{bdx:1,aR:[4,-3],fx:[sparks(4,8,6,2,10)]},{aR:[2,-1]}];
  skill=[{sq:1,bdx:-1,aR:[-1,0]},{aR:[1,-3]},{bdx:1,aR:[3,-5],fx:[sparks(4,9,8,3,9)]},{bdx:1,aR:[4,-5],aL:[0,-1],fx:[sparks(8,10,9,6,9),flashFx(1)]},{aR:[3,-4],fx:[sparks(6,9,9,9,9)]},{aR:[1,-1]}];
  ult=[{sq:1,aL:[0,-1],aR:[0,-1]},{aL:[-1,-3],aR:[1,-3]},{dy:-1,aL:[-2,-4],aR:[2,-4],fx:[sparks(6,9,9,1)]},{dy:-2,aL:[-3,-5],aR:[3,-5],fx:[sparks(9,10,10,4),flashFx(1)]},{dy:-2,aL:[-3,-5],aR:[3,-5],fx:[sparks(10,11,11,8)]},{dy:-1,aL:[-2,-4],aR:[2,-4],fx:[sparks(6,9,9,12)]}];
  hold=[{dy:-1,aL:[-2,-4],aR:[2,-4],fx:[sparks(7,10,10,20)]},{dy:-2,aL:[-3,-5],aR:[3,-5],fx:[sparks(8,10,10,24)]},{dy:-1,aL:[-2,-4],aR:[2,-4],fx:[sparks(7,10,10,28)]},{dy:-2,aL:[-3,-5],aR:[3,-5],fx:[sparks(8,10,10,32)]}]}
 if(H.own&&!H.melee){ /* Bronya: bidik + hentakan senapan, lompatan komando, kuda-kuda bidik */
  attack=[{},{sq:1},{bdx:-2,hdx:-1},{bdx:-1,hdx:-1},{}];
  skill=[{sq:1},{dy:-1},{dy:-2,fx:[sparks(5,9,9,3)]},{dy:-2,fx:[sparks(8,10,10,6),flashFx(1)]},{dy:-1,fx:[sparks(5,9,9,9)]},{sq:1}];
  ult=[{sq:1},{sq:1,bdx:-1},{sq:1,bdx:-1,fx:[sparks(4,9,9,1)]},{sq:1,bdx:-1,hdx:1,fx:[sparks(7,10,10,4)]},{sq:1,bdx:-1,hdx:1,fx:[flashFx(1)]},{bdx:-2,hdx:-1}];
  hold=[0,1,2,3].map(i=>({sq:1,bdx:-1,hdx:1,fx:[sparks(3,9,9,20+i*4)]}))}
 const all={idle,walk,attack,skill,ult,hold};
 for(const k in all)all[k]=all[k].map((o,i)=>Object.assign({t:i},o));
 all.cast=[all.skill[2],all.skill[3]];
 return all}

/* ---------- bangun lembar animasi (192x168) dari sprite sumber (default / skin) ---------- */
function buildSheet(id,src){
 const H=HERO[id],A=readFrame(src,H.col,0),B=readFrame(src,H.col,32);
 const body=A.filter(p=>!isMark(p[2])),marks=[A.filter(p=>isMark(p[2])),B.filter(p=>isMark(p[2]))];
 const out=mostCommon(body.map(p=>p[2]));
 const inW=(x,y)=>H.wpn&&x>=H.wpn.x0&&y>=H.wpn.y0&&y<=H.wpn.y1;
 const inner=new Set(body.filter(p=>p[1]>=8&&p[1]<=11&&p[0]>H.armL.x1&&(!H.armR||p[0]<H.armR.x0)).map(p=>p[2]));
 const stripL=(x,y)=>y>=9&&y<=11&&x<=H.armL.x1&&!inW(x,y),stripR=(x,y)=>H.armR&&y>=9&&y<=11&&x>=H.armR.x0&&!inW(x,y);
 /* piksel di jalur lengan dihitung "lengan" hanya jika warnanya warna badan/garis tepi (rambut/aksesori skin tidak ikut terangkat) */
 const isArm=(x,y,c)=>(stripL(x,y)||stripR(x,y))&&(c===out||inner.has(c));
 const S={cfg:H,out,acc:[hex(H.acc[0]),hex(H.acc[1])],head:[],torso:[],legs:[],aL:[],aR:[],wpn:[]};
 for(const q of body){const[x,y,c]=q;
  if(inW(x,y))S.wpn.push(q);else if(y>=12)S.legs.push(q);else if(y<=7)S.head.push(q);
  else if(isArm(x,y,c))(stripL(x,y)?S.aL:S.aR).push(q);else S.torso.push(q)}
 S.sleeve=mostCommon(S.aL.concat(S.aR).map(p=>p[2]),out)||out;
 {const e=H.eyes[0],eyeC=new Set(H.eyes.map(q=>(body.find(z=>z[0]===q[0]&&z[1]===q[1])||[0,0,0])[2]));
  S.skin=mostCommon(body.filter(q=>q[1]>=4&&q[1]<=6&&q[0]>=e[0]-1&&q[0]<=e[0]+2&&q[2]!==out&&!eyeC.has(q[2])).map(q=>q[2]),0)||S.sleeve}
 const cv=document.createElement("canvas");cv.width=COLS*CW;cv.height=ORDER.length*CH;const g=cv.getContext("2d"),img=g.createImageData(cv.width,cv.height),d32=new Uint32Array(img.data.buffer);
 const P=poses(H);
 ORDER.forEach((name,r)=>P[name].forEach((sp,i)=>{
  const buf=compose(S,sp),ph=(name==="idle"?(i>>1):i)&1;
  for(const[x,y,c]of marks[ph])put(buf,x+OX,y+OY,c);          /* tanda sudut sprite asli tetap seperti semula */
  for(let y=0;y<CH;y++)for(let x=0;x<CW;x++){const c=buf[y*CW+x];if(c)d32[(r*CH+y)*cv.width+i*CW+x]=c}}));
 g.putImageData(img,0,0);return cv}

function sheet(id,key,a){a=a||(window.__hcGame&&window.__hcGame.assets);if(!a||!a.images)return null;
 key=key||window.__skinKey?.(id)||"characters";const k="ha_"+id+"_"+key;
 if(a.images.has(k))return k;
 window.__heroDesign?.apply(a);
 const own=HERO[id].own,src=own?window.__nh?.img[id]:a.get(key)||a.get("characters");if(!src||(own&&!(src.complete&&src.naturalWidth)))return null;
 try{const sh=buildSheet(id,src);if(!own&&key==="characters")window.__heroDesign?.idle(id,sh);a.images.set(k,sh);return k}catch(e){console.error("[HeroAnim] gagal membuat lembar",id,key,e);return null}}

/* ---------- set animasi untuk animator hero ---------- */
function mkSet(id,assets){
 const set={};
 for(const n of ORDER){const[N,fps,loop]=SET[n],r=ORDER.indexOf(n);
  const spec={fw:CW,fh:CH,frames:Array.from({length:N},(_,i)=>[i*CW,r*CH]),fps,loop,scale:1,anchor:{x:OX+8,y:OY+15}};
  Object.defineProperty(spec,"image",{enumerable:true,get(){return sheet(id,null,assets)||"characters"}});   /* ikut skin yang sedang dipakai */
  set[n]=spec}
 return set}

/* ---------- pemilih animasi (sinkron timer game, seperti castAnim Gilgamesh) ---------- */
const gt=h=>(h.game&&typeof h.game.time==="number")?h.game.time:performance.now()/1000;
function upgrade(h,an){
 if(!h||!an||an.__ha||!HERO[h.id]||!an.set)return;an.__ha=1;
 an.__mine=mkSet(h.id,an.assets);an.__old={idle:an.set.idle,walk:an.set.walk};
 const pl=an.play.bind(an);
 an.play=function(n,o){
  if(api.on!==an.__on){an.__on=api.on;const s=an.set,m=an.__mine,ol=an.__old;
   if(api.on)for(const k of ORDER)s[k]=m[k];else{s.idle=ol.idle;s.walk=ol.walk;for(const k of ORDER)if(k!=="idle"&&k!=="walk")delete s[k]}
   an.name=null}
  if(!api.on||h.dead)return pl(n,o);
  let name=n,p=null;
  const ct=h.castT||0;
  if(ct>0){const prev=h.__lc||0;if(ct>prev+1e-4)h.__cm=ct;h.__lc=ct;
   const cm=h.__cm||.3;
   if(cm>.45){name="ult";h.__ue=gt(h)+1.4}else name="skill";
   p=1-ct/cm}
  if(h.vortex||(h.id==="bronya"&&h.lock)){name="hold";p=null} /* Seele: pusaran sabit · Bronya: membidik */
  else if(h.id==="seele"&&h.swing>0){name="attack";p=1-h.swing/.22} /* Seele: sergapan */
  else if(ct<=0){h.__lc=0;
   const at=h.atkState;
   if(at){name="attack";const c=at.c||{},dur=c.dur||.3,w=(c.windup!=null?c.windup:.06),q=at.t<w?2*M.min(1,at.t/w):2+3*M.min(1,(at.t-w)/M.max(.01,dur-w));p=q/5}
   else if(n==="idle"&&h.__ue&&gt(h)<h.__ue)name="hold"}
  pl(name,o);
  if(p!=null&&an.anim){an.fpsOverride=0;an.t=M.min(.999,M.max(0,p))*an.anim.frames.length/an.anim.fps;an.finished=false}};
 an.__on=true;
 for(const k of ORDER)an.set[k]=an.__mine[k];
 an.name=null;an.play("idle")}

const api=window.__heroAnim={on:true,version:2,sheet,
 preview(id,key){const k=sheet(id,key),a=window.__hcGame.assets;return k?a.get(k):null},
 upgrade};

/* ---------- pasang ke kelas Hero (semua instance: Dungeon & Town Hub) ---------- */
let done=false;
function install(){const g=window.__hcGame;if(done||!g||!g.heroes||!g.heroes[0]||!g.assets||!g.assets.images)return;done=true;clearInterval(iv);
 const HP=Object.getPrototypeOf(g.heroes[0]);
 /* hero baru (party direset / hero Town Hub): animator di-upgrade saat dipasang ke hero */
 Object.defineProperty(HP,"anim",{configurable:true,get(){return this.__an},set(v){this.__an=v;try{upgrade(this,v)}catch(e){console.error("[HeroAnim]",e)}}});
 for(const h of g.heroes){const an=h.anim;if(an){delete h.anim;h.anim=an}}
 try{for(const id of Object.keys(HERO))sheet(id,null,g.assets)}catch(e){}}
const iv=setInterval(install,200);install();
})();
