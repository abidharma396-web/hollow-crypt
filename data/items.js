/* ===== data/items.js — Senjata legendaris, Resurrection Staff, item Town =====
   Dipecah dari HollowCrypt_TownHub_Phase53_DeepForest.html. Nomor blok = urutan eksekusi asli. */

/* >>> blok #16 [weapons-phase2] */
HC.add(16,"weapons-phase2",function(){
/* ===== LEGENDARY WEAPONS — PHASE 2 (implementasi) + WEAPON EVOLUTION (Void Executioner, World Eater, Infernal Apocalypse) =====
   Modul mandiri. Hook: window.__initTag (dibungkus), game.damageEnemy (dibungkus), game.fx.draw (dibungkus),
   window.__tag.reset (dibungkus untuk reset per-run). Save: localStorage "hollow-crypt-weapons" (terpisah dari skin/kartu/gold).
   Phase 3 (gacha) cukup memanggil window.__weapons.grant(id) dan membaca window.__weapons.state().pity. */
(()=>{
"use strict";
const LS="hollow-crypt-weapons",LS_T="hollow-crypt-weapons-test";
const CFG={
 ea:{cd:28},
 split:{cd:22,dur:8,mult:.55,every:.7,reach:40,boss:.8},
 domain:{cd:45,dur:10,bossDur:6,R:56,pulse:.6,atk:1.25,bossAtk:1.15,exec:.2,perWave:2,perBoss:1},
 cata:{cd:28,delay:1.2,R:64,c:6,e:3,burn:.3,burnT:3,perBoss:3},
 frost:{cd:18,R:52,mult:2.2,frz:2.5,frzElite:1.5,shatter:1.2,max:12,slow:.6,slowT:3},
 holy:{cd:30,dur:8,R:90,heal:.05,def:.15},
 res:{chan:2,hp:.6,inv:3},
 vd:{cd:40,vanish:2,R:80,c:8,e:4.5,elite:1.25,boss:.7,max:16,range:160,hit2:.15,inv:.5,perBoss:2},
 rend:{max:5,dur:4,tick:.5,bleed:.08,burst:3,boss:.7},
 fang:{cd:30,range:90,R:46,hits:8,every:.14,mult:.45,final:4},
 dawn:{cd:30,dur:8,atk:1.25,heal:.1},
 we:{cd:50,R:120,grow:.8,total:6,swallowT:1,max:8,root:6,devour:14,eliteHold:3,heal:.25,healEach:.03,healMax:.24,perBoss:2},
 ia:{cd:60,charge:1.5,R:110,c:8,e:4,boss:.8,burn:.35,burnBoss:.2,burnT:20,zoneT:5,dur:20,perBoss:2}};
const WEAPONS=[
{id:"shadow_splitter",cls:"assassin",name:"Shadow Splitter",short:"Split",color:"#d4453b",cd:CFG.split.cd,
 desc:"Memanggil 2 bayangan yang menyerang musuh terdekat.",
 stats:["Damage 0.55×ATK per hit, tiap bayangan, tiap 0.7 dtk","Durasi 8 dtk · Cooldown 22 dtk · Jangkauan 40 px","Batas: 1 set aktif; damage ke boss ×0.8"],
 svg:'<image href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACCElEQVR4nM2XvWoCQRSFj9H0kYjNtrJFSBAsLLVLk1JYUuQBEhB9ATHoGxgEfYBUQkqbdAppUtgYUiy2NmLUtBHZFPEusz+zc2cxIafS3dn5zpx7nR2B/yQjYzq/Pb+fkRJvprMFAHAAYL60E4eGTw0Lpe0MABya/8g/8H32hqlhHTQNgidHTYyPc9EDV/mG87n5clb5hhMWmS7YyJjO+dm1Z05xTMr/UGk7w8v+874kgBCZDpyej1q1pwTzpZ1YLybYldueuNLZglZJ/PDkqIlduY2L+SDQW4EeAH5SiGtCBt83X0ChBmQmdKWChxqgMpAJUaoUouq+XkxCf9rSBEjcUuhGH2nAn4LKhAgHgtHLVi81EGaCK270SgN+yVKIGz1JubnIGisMQPc50ZOUCXBLoRs924DfhApe2s7YcLYBI2M693evLiAKriulARFeq/SlILpGY7hixSSaID083QZWL8JbvSKrDOxXLG08ohEyEReuZUA0UrdMnJw+eozUKn20ekUAesc59kYkwgFg83HjXic43dMR24AIB+BJQITXLVPr8KKVAKkzsF0w1Zuu6Zpg7wO0ws7AxnxpJwhM9fab4CrSAL1swmob1miiCUpBlUTgVCzCc+NnAMAQwFW36q4+akLSsNpFrrr/UrqUnqrZPcCF65YiVhMeUpErEusX549J3Gf/VN8UDXw1KSs2DgAAAABJRU5ErkJggg==" x="0" y="0" width="24" height="24" style="image-rendering:pixelated"/>'},
{id:"death_domain",cls:"assassin",name:"Death Domain",short:"Domain",color:"#d4453b",cd:CFG.domain.cd,
 desc:"Membuka arena duel 1 vs 1 dengan satu target.",
 stats:["Damage 0.6×ATK/dtk ke target; ATK caster +25% (boss +15%)","Durasi 10 dtk (boss 6) · CD 45 dtk · Radius 56 px","Batas: 2×/wave, 1×/boss; non-boss <20% HP langsung tewas"],
 svg:'<image href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAB1UlEQVR4nM2Xr1MCQRTHv6cYCAbxxnKF4NAsBoIB/gdUolmLYzR5A8nomEz+AY76P2AkUGgMwXKFQQgGAt6cQXfdW/btj+NuxpcWeLzP9/v23e6chwwR+LWE+i2ajjyXWqUs0E65TuaFPniejRhjAgProKSYRd8oRNuBwK8lKjArrAqW36pUgdlvvo+EEkEqk+EidBi0dbrRWI75+uqzxP+vErFRJBwA7ra/APx0RjW8K4pEuAtYhO8+3/LvPk6uAdCdSM0Atec6+Gbv5u/D0ZlRZKdcT80EOYThom8FjptdI5TVU5kjBajgolsV+G1rH43lmLedxXwyIIXxvZD3XhSgcnsQPaUKhRd93L+crwDmkwHfc5kRTUeesgMyXAUWi+7sHZJuTaeh9iAS4TJYjMvjh5R7l/uAFCDDVUVV7l0vo5WDqFWpWsFZyO5dg3cgmo680Edy2ntE3OxqWw64u1cNICB0IPBryTBoI2528Tp718JZrOs+JYAFg+tiHfdyeHIiW5sKis+9zfBRtVNPgc0EZ518Kkd5HZsij73PJCCP534tAUC+7p0EFOHeSQCQv3trAUW5txYAFOPeSkCR7q0EAMW5BwyvZkW7NwpgItg6b/i/iG9LZDy0d9bARAAAAABJRU5ErkJggg==" x="0" y="0" width="24" height="24" style="image-rendering:pixelated"/>'},
{id:"cataclysm_staff",cls:"mage",name:"Cataclysm Staff",short:"Cata",color:"#ff9a3c",cd:CFG.cata.cd,
 desc:"Ledakan sihir besar setelah charge 1.2 dtk.",
 stats:["Damage 6×ATK pusat → 3×ATK tepi; bakar 0.3×ATK/dtk 3 dtk","Cooldown 28 dtk · Radius 64 px","Batas: 3× per pertarungan boss"],
 svg:'<line x1="5" y1="20" x2="14" y2="11" stroke="#b9854f" stroke-width="2.5"/><circle cx="16" cy="8" r="4" fill="#ff9a3c"/><g stroke="#ffe08a" stroke-width="1.5"><line x1="16" y1="1" x2="16" y2="3"/><line x1="22" y1="8" x2="20" y2="8"/><line x1="20" y1="4" x2="19" y2="5"/></g>'},
{id:"frostbite_staff",cls:"mage",name:"Frostbite Staff",short:"Frost",color:"#ff9a3c",cd:CFG.frost.cd,
 desc:"Nova es membekukan musuh sementara.",
 stats:["Damage 2.2×ATK; beku 2.5 dtk (elite 1.5); pecah +20% dmg","Cooldown 18 dtk · Radius 52 px · maks 12 target","Boss tidak bisa beku: hanya slow 40% selama 3 dtk"],
 svg:'<line x1="5" y1="20" x2="13" y2="12" stroke="#b9854f" stroke-width="2.5"/><g stroke="#ff9a3c" stroke-width="1.8"><line x1="16" y1="3" x2="16" y2="13"/><line x1="11" y1="8" x2="21" y2="8"/><line x1="12" y1="4" x2="20" y2="12"/><line x1="20" y1="4" x2="12" y2="12"/></g>'},
{id:"holy_sanctuary",cls:"healer",name:"Holy Sanctuary",short:"Holy",color:"#7dffa8",cd:CFG.holy.cd,
 desc:"Area suci yang menyembuhkan sekutu di dalamnya.",
 stats:["Heal 5% max HP/dtk (total 40%); DEF +15% di dalam area","Durasi 8 dtk · Cooldown 30 dtk · Radius 90 px","Batas: 1 area aktif"],
 svg:'<image href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAB+klEQVR4nO2WPWsCQRCG54KVXWAhxbXHFWKRoKSxsw7YCOkEIWhpeuvUJqVBEGyTH5AmdrGQyKUQC7G1E3I2FjabItljbm9nd+8M2PhWx+7OzDMz+3EOpJDLfG6zbr1ZOrY+jQtx0I/XOyunlfrAGkY76TKf2wbVweggyAlVcJyZTio7CkI5iIOnKSe2l2EoiDMbhzaBsipG5DKfC0qbFpS7U/h8uE44pVqA/ScAXObzxWoOBa8IOgihTtCKvp+unskMcXDZPwBATjb4W8QBfnteqQ/IYzhq5gEAoDFsxSDkSongRrnM59twz73bN74N91zusct87jKf13ohr/VCvg330beYwzYmfwDEJpz1q1Bqj2Gxmic2Wrk7jWUvj+P2LVZzKLXHMOtXyaRjAOvN0il4RSOEUGO4S0CIKsjB5d4rAeRAMgSVvQxBZa5KJIcndRtFzDWGu0TmQjowYV/wirGjGFUAlx9LVMEUBI9TfVe1QbkHZBAZQidVcOHT6ipeb5aOqhoYQnX76YILnyqbVG8B3pRYo2beeNwoka+hbkN+fz0mxs4v78n1VPlJAAFBzaneB92/gu4ZT7wFJiMdWJp/wYMk7vhgEvBgEijveFsd9EPyHzoBnADIY2iS7dtg0tErcHSAzC146VxE3zfv2QEyX5349jvkCv4B/8hR90IFOC0AAAAASUVORK5CYII=" x="0" y="0" width="24" height="24" style="image-rendering:pixelated"/>'},
{id:"resurrection_staff",cls:"healer",name:"Resurrection Staff",short:"Maho",color:"#7dffa8",cd:45,
 desc:"Pasif: menghidupkan kembali hero yang tewas. Aktif: memanggil Mahoraga, bawahan Healer yang ikut menebas musuh dan boss.",
 stats:["Pasif Resurrection: otomatis, sigil 2 dtk, bangkit 60% HP, kebal 3 dtk · 1× per run (reset tiap run)","Aktif Mahoraga: 15 dtk · cooldown 45 dtk · tebasan busur hingga 3 musuh (×0,7 ke boss)","Mahoraga HP 240 (naik tiap level), hilang bila HP habis atau Healer tewas"],
 svg:'<image href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACDUlEQVR4nO1XMU/CQBR+NTg4mpSphgk7EAYnFwZM/Aem8QcAszI4mcDASBzQzQSYieEvmMDA4sRgGCoDITK1CTqZuJxL3/la79q7QsLilzTXu/Lufffe914LgCYs02afH9/8skyb6e5BkYlzhPcr3zV0SaraCglYps1m81c+L+SLTJWEru2eyqYUK981CvkirKcdKOSL3KnuPghpCkRAR5NhDegIAFByuqlISENDTzUZ1qDkdEMO41Byuvw+KXXKeY2clpOiJOlzVc0kakDkfOW7Bo0IzikZVV1oiRCdWqbNKl4LeuUcVLwWJ0lJpIJl2gwvnC9GbbYYtUNrDTbgjajBBqzBBok2dF+KDHUerV8RwYrXEpKveC3oZ5tCm7i+YMh+uJ52hI565ZxwHQCgOl4K1w9P6pRASKDSPoD5RKHhXBaBOJvZvC4z+SUQdLhQD4/mbOW7Rj/bFKahn21KbaL7StmIEBUVjig+FCB9TgWYBK0yxFILIgHV8ZKfXKdTKhGQlY2oyYiaFa4nERDmQ1A63HkSSk4XorZxeVd+GwZhDr0No47TQOt1jCo/rb8DAMBL5wjwfh/ElZOKgErpvI3ughHg+OxGy3ZjbPPDVPuTbNvQ0gDF4+3FVgjsPAL/BLRLxDJtdnD+8Gf96/kqVcntPAI7J5CqS1mmza4vbT6/f3JTd7zUbXKTf88UP0tUdT9XXFIAAAAAAElFTkSuQmCC" x="0" y="0" width="24" height="24" style="image-rendering:pixelated"/>'}
,
{id:"void_executioner",cls:"assassin",name:"Void Executioner",short:"Void",color:"#d4453b",cd:CFG.vd.cd,price:6000,
 desc:"Menghilang dalam bayangan, lalu muncul dan menebas area dengan damage besar.",
 stats:["Damage 8×ATK pusat → 4.5×ATK tepi (2 tebasan) · maks 16 target · elite +25%, boss ×0.7","Menghilang 2 dtk: tidak dapat ditargetkan dan kebal · Radius 80 px · Cooldown 40 dtk","Batas: 2× per pertarungan boss; butuh musuh dalam 160 px"],
 svg:'<image href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAB1klEQVR4nMWXPUvDUBiFT4rdFYNLJqFkK4hDBwsd/AEuQidxctBFEVxFOjo46FIRJ3Ex6F9wKNTBQYSKQwg4ZZGInVw6XJfemI/73Wt7pjQ37XPynve9SYEZyHN9MgsuPNcnnuuTq+MhoSacaYEB4D16AwDcnf0AADrdxv8a4IEpPE5CZ24a4ObaNvY3L9P1i4fd9NiqARYYQA5+eOpjubaefrYWgef6ZGFpFf2nmxQsg39/vqBiEw5ACGfJOILsLFN4VipwAGYV8FyfDLw2Bl6bua4KNzaQFevuefBi/sZjGCehU0dAZKWXwYEJItDJnQc3MmATrmyAdrxtuJIB2vG8R6gqnCfhTkjhVK1RZASnv1GPA/UIinAA6FVrWnAVaVWA6n7jSAlOc6fxsXpA+jASmZDBeVAtAyITrVGEj+iRCRflnpXyPnDdfC2d61Vr3DtXlVIEB+2/Uu/0V0rX0OnIzrood2UDRbjIhKzUPAnHkAU/D0LU46B0XrRZaRsQweMkdOIkdGyZSEuW/aIIXjTKmg6dONKGOdl7zi0Mv7aEcJ4J3V6osOAAML94K4UD45eTcRwmjSh8I5LBcyYQEKtToCsTOABU4iR0Ot1GaYH+d5vYmUS/KA86NxMF9NAAAAAASUVORK5CYII=" x="0" y="0" width="24" height="24" style="image-rendering:pixelated"/>'},
{id:"world_eater",cls:"healer",name:"World Eater",short:"Eater",color:"#7dffa8",cd:CFG.we.cd,price:6000,
 desc:"Pohon raksasa menangkap dan menelan musuh, lalu memulihkan seluruh tim.",
 stats:["Akar 6×ATK + tertelan 14×ATK · maks 8 musuh · radius 120 px","Elite hanya dijerat 3 dtk · boss: akar ×0.5 + slow 40% (tidak ditelan)","Heal tim 25% HP maks +3% per musuh tertelan (maks +24%) · Durasi 6 dtk · Cooldown 50 dtk · Batas 2× per boss"],
 svg:'<image href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACL0lEQVR4nL1Wq47bQBQ9rkoKKlVqjMJN+wf5gpUWRDIKCijYBfmAlQwihSwLCFlgtMhSQX8hf1BqbhRXWilgoQuS472+uTMex1GPFDn23Me5r5kBejCdJM3zw10znSRNn+w1OlGfoVWatO/bokRVlxHXtHxVl5Glw7VgAjQuDWmD33/+uFj7+/LH1NHkvQR0BNqI5TiUiJWNDgGXc1fU95s58jjD8rDG76dfQSRojyQ+90VDYVnz+838Qo7fJBESdxEBgE+WQwA47hYd54xeOs/jrPOU65Sv6jKiTSugNgPTSdIsD+uT8/O3VZpgWyB4/CxYZaWvPM6alkBVl1EeZy2Jr4+vY/yaOO4WWO663zolOJPoCPjqFwKpL23ncYaqLqOLHiAJWTfg1NVAt8mYLT7lOuUJ1l4HaE6B7npGwaLQiWxIPYauzLHUHMNBWzEAvH774lMBACze3jvvrl0wiAD/n7v2IxsGETrW5WNGLRLOjUiOpQUZJR1uhUMZgBw7TcJJQI+lbh5LfkgAxMUUGCTad9c5YaVW63LsBhGQhrilpumsT8VJwoK3CSXkRKTpDEWxB+DvcKnrkunNAKEPFWKVJubtSOu61oIJSBTFflApfBhEYEgWQi+xV2UAsLMwnSQNf8vDOohE741I45QFmFe3kLnXuDoDEtZJ55r70QR8t+aQuR9NgJB7gUUiJPpRBHwIdX4TAiE74c0I+Or/XwhIWPW/BoNTpzeXMekHgH/WqnmEbi/83AAAAABJRU5ErkJggg==" x="0" y="0" width="24" height="24" style="image-rendering:pixelated"/>'},
{id:"infernal_apocalypse",cls:"mage",name:"Infernal Apocalypse",short:"Apoc",color:"#ff9a3c",cd:CFG.ia.cd,price:6000,
 desc:"Ledakan api raksasa yang membakar seluruh area selama 20 detik.",
 stats:["Damage 8×ATK pusat → 4×ATK tepi · radius 110 px · charge 1.5 dtk","Burn 20 dtk: 0.35×ATK/dtk (boss 0.2×) · zona api 20 dtk membakar musuh yang masuk","Cooldown 60 dtk · 1 zona aktif · Batas 2× per pertarungan boss"],
 svg:'<line x1="5" y1="21" x2="13" y2="12" stroke="#2a1812" stroke-width="3"/><circle cx="16" cy="8" r="5" fill="#ff5a1a"/><circle cx="16" cy="8" r="2.6" fill="#ffe08a"/><polygon points="12,3 14,7 11,6" fill="#2a1812"/><polygon points="20,3 18,7 21,6" fill="#2a1812"/>'}
,
{id:"ea",cls:"gilgamesh",name:"Ea, Sword of Rupture",short:"Ea",color:"#b894ff",cd:28,price:6000,
 desc:"Pedang legendaris Gilgamesh yang membelah ruang. Pasif Retakan Dimensi + serangan spesial Rupture Vortex.",
 stats:["Bonus: Attack +12% · Magic Damage +20% (skill Gilgamesh & Ea) · Crit Rate +12% (crit ×1.5)","Pasif Retakan Dimensi: tiap hit +1 stack; 6 stack = ruang retak 1.0×ATK + 0.6×ATK ke 5 musuh sekitar","Aktif Rupture Vortex: 3 putaran energi ruang 1.2×ATK (tarik musuh) + Slam 4.0×ATK (+4%/musuh, maks +40%) · radius 72 px","Cooldown 28 dtk · Batas 3× per pertarungan boss · Boss ×0.85 · Hanya untuk Gilgamesh"],
 svg:'<polygon points="12,1 14,4 13.4,15 10.6,15 10,4" fill="#d4453b" stroke="#25131a" stroke-width=".6"/><path d="M10.6 5 Q12 7 13.4 9 M10.6 9 Q12 11 13.4 13" stroke="#f2c14e" stroke-width="1" fill="none"/><path d="M5 16 Q9 13 12 15 Q15 13 19 16 Q15 15.5 12 17.5 Q9 15.5 5 16Z" fill="#f2c14e" stroke="#c78a12" stroke-width=".5"/><rect x="11" y="17" width="2" height="5" fill="#1a0f14"/><circle cx="12" cy="22.4" r="1.3" fill="#4aa8ff"/><circle cx="12" cy="1.4" r="2.2" fill="#b894ff" opacity=".85"/><circle cx="12" cy="1.4" r=".9" fill="#ffffff"/>'}
,
{id:"taring_kelam",cls:"seele",name:"Taring Kelam",short:"Cabik",color:"#ff3b5c",cd:CFG.fang.cd,price:6000,
 desc:"Cakar kembar bergerigi. Setiap hit mengoyak musuh; aktifkan untuk mencabik-cabik satu area.",
 stats:["Pasif Robek: tiap hit +1 stack (maks 5), pendarahan 0.08×ATK per stack tiap 0.5 dtk, 4 dtk","5 stack = TERCABIK: ledakan 3×ATK (boss ×0.7), stack kembali 0","Aktif: 8 cabikan 0.45×ATK + penutup 4×ATK · radius 46 px · jarak 90 px · CD 30 dtk"],
 svg:'<g stroke="#17080f" stroke-width=".8"><path d="M3 21 L7 16 Q10 8 21 3 Q15 9 15 12 L13 12 L13 15 L11 15 L10 18 L6 22 Z" fill="#c9cfdd"/><path d="M10 22 L13 19 Q18 16 22 10 Q21 17 18 19 L17 18 L16 21 L14 20 L12 23 Z" fill="#ff3b5c"/></g>'},
{id:"panji_fajar",cls:"bronya",name:"Panji Fajar",short:"Fajar",color:"#f2c14e",cd:CFG.dawn.cd,price:6000,
 desc:"Panji komando yang membakar semangat seluruh tim.",
 stats:["Damage seluruh tim +25% selama 8 dtk","Memulihkan 10% max HP tiap hero saat diaktifkan","Cooldown 30 dtk · 1 efek aktif"],
 svg:'<line x1="6" y1="2" x2="6" y2="23" stroke="#b9854f" stroke-width="2"/><path d="M7 4 L21 4 L17 9 L21 14 L7 14 Z" fill="#f2c14e" stroke="#3a2208" stroke-width=".8"/><circle cx="12" cy="9" r="2.5" fill="#fff6d0"/>'}
];
const CLS=["assassin","mage","healer","gilgamesh","seele","bronya"],CLN={assassin:"ASSASSIN",mage:"MAGE",healer:"HEALER",gilgamesh:"GILGAMESH",seele:"SEELE",bronya:"BRONYA"};
const W=id=>WEAPONS.find(w=>w.id===id);
/* ---------- save ---------- */
let S=null;try{S=JSON.parse(localStorage.getItem(LS)||"null")}catch{}
S=S&&typeof S==="object"?S:{};
S={v:1,owned:S.owned&&typeof S.owned==="object"?S.owned:{},equipped:{assassin:null,mage:null,healer:null,gilgamesh:null,seele:null,bronya:null,...(S.equipped||{})},pity:+S.pity||0};
const TEST=false;
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch{}};
const owns=id=>!!W(id)&&(TEST||!!S.owned[id]);
const eqFor=cls=>{const id=S.equipped[cls],w=id&&W(id);return w&&w.cls===cls&&owns(id)?w:null};
window.__weapons={ids:WEAPONS.map(w=>w.id),runtime:()=>R,owns,equipped:eqFor,state:()=>S,
 grant(id){if(!W(id)||S.owned[id])return false;S.owned[id]=1;save();return true},
 price:2500,rate:.02,pityMax:30,
 left(){return WEAPONS.filter(w=>!S.owned[w.id])},
 pityLeft(){return this.left().length?Math.max(1,this.pityMax-S.pity):0},
 /* dipanggil sekali oleh setiap tarikan Card Gacha; mengembalikan {card} bila hadiah non-kartu, atau null */
 roll(){
  S.pity=(+S.pity||0)+1;
  if(!(S.pity>=this.pityMax||Math.random()<this.rate)){save();return null}
  S.pity=0;const L=this.left();
  if(!L.length){const wl=window.__wallet;if(wl)wl.set(wl.get()+300);save();
   return{card:{id:"w_gold",name:"Bonus Gold +300",r:"epic",icon:"coin",fx:{},flavor:"Semua Legendary Weapon sudah terkumpul."},reset:false}}
  const w=L[Math.floor(Math.random()*L.length)];S.owned[w.id]=1;save();
  return{card:{id:"w_"+w.id,name:w.name+" (Legendary Weapon)",r:"legendary",icon:"star",fx:{},flavor:w.desc},reset:true}}};
/* PHASE 13 (Town Hub): akses daftar/beli/pakai senjata untuk layanan Pandai Besi; logika sama dengan UI Weapon Collection */
Object.assign(window.__weapons,{list:WEAPONS,classes:CLS,classNames:CLN,
 buy(id){const w=W(id);if(!w)return{ok:false,err:"Senjata tidak dikenal."};if(S.owned[id])return{ok:false,err:"Senjata sudah dimiliki."};
  const wl=window.__wallet,P=w.price||window.__weapons.price;if(!wl||wl.get()<P)return{ok:false,err:"Gold tidak cukup! Butuh "+(P-(wl?wl.get():0))+" Gold lagi."};
  wl.set(wl.get()-P);S.owned[id]=1;save();return{ok:true,price:P}},
 equip(cls,id){if(id===null){S.equipped[cls]=null;save();return true}const w=W(id);if(!w||w.cls!==cls||!owns(id))return false;S.equipped[cls]=id;save();return true}});
/* ---------- runtime ---------- */
let G=null,T=0;
const R={fang:null,dawn:null,tears:[],cd:{},wave:{},boss:{},resUsed:false,clones:null,dom:null,cata:[],holy:null,res:null,defMod:new Map(),vd:null,vs:[],vk:[],tree:null,inf:null,dk:0,dkp:null};
const D=(a,b,c,d)=>Math.hypot(a-c,b-d),A=(x1,y1,x2,y2)=>Math.atan2(y2-y1,x2-x1);
const live=()=>G.enemies.filter(e=>e.targetable&&!e.remove);
const bossAlive=()=>G.enemies.some(e=>e.isBoss&&e.targetable);
const dead=e=>!e||e.state==="dying"||e.remove||e.hp<=0;
function nearest(x,y,r,skip){let b=null,d=r;for(const e of live()){if(e===skip)continue;const k=D(x,y,e.x,e.y);if(k<d){d=k;b=e}}return b}
function clearFx(){
 if(!G)return;
 for(const e of G.enemies){if(e.__fz){e.speed=e.__fz.sp0;e.__fz=null}if(e.__sl){if(e.__sl.sp0!=null)e.speed=e.__sl.sp0;else if(e.baseSpeed!=null)e.speed=e.baseSpeed;e.__sl=null}e.__burn=null}
 for(const[a,d]of R.defMod)a.def=Math.max(0,a.def-d);R.defMod.clear();
 for(const e of G.enemies)e.__rend=null;
 R.clones=null;R.dom=null;R.cata=[];R.holy=null;R.res=null;R.fang=null;R.dawn=null;R.tears=[];clearNew()}
function resetRun(){R.cd={};R.wave={};R.boss={};R.resUsed=false;clearFx();if(window.__mahoraga)window.__mahoraga.reset()}
const say=(h,t,c)=>G.fx.damageNumber(h.x,h.y-30,t,c||h.data.color,true);
const note=t=>G.notify(t);
/* ---------- cast tiap senjata ---------- */
const CAST={
 taring_kelam(g,h,w){
  const C=CFG.fang;if(R.fang){note("Cabikan masih aktif");return false}
  const t=nearest(h.x,h.y,C.range);if(!t){note("Tidak ada target");return false}
  hookRend(g);R.fang={h,t,x:t.x,y:t.y,n:0,cd:0};h.invuln=Math.max(h.invuln,C.hits*C.every+.2);
  say(h,"CABIK!",w.color);R.cd[w.id]=C.cd;return true},
 panji_fajar(g,h,w){
  const C=CFG.dawn;if(R.dawn){note("Panji masih berkibar");return false}
  hookRend(g);R.dawn={t:C.dur,age:0,x:h.x,y:h.y};
  for(const a of g.heroes){if(a.dead)continue;a.receiveHeal(Math.max(1,Math.round(a.maxHp*C.heal)),{silentChain:true});g.fx.ring(a.x,a.y,w.color,22,.5);g.fx.burst(a.x,a.y-10,"#fff6d0",6)}
  say(h,"PANJI FAJAR!",w.color);R.cd[w.id]=C.cd;return true},
 ea(g,h,w){const E=window.__eaMech;if(!E)return false;E.equip(g,h);const ok=E.special(g,h,{ownCd:false});if(ok)R.cd[w.id]=CFG.ea.cd;return ok},
 shadow_splitter(g,h,w){
  if(R.clones){note("Bayangan masih aktif");return false}
  R.clones={owner:h,t:CFG.split.dur,list:[-1,1].map((s,i)=>({x:h.x+s*12,y:h.y+4,cd:.2+i*.35,face:h.faceRight,s}))};
  g.fx.ring(h.x,h.y,"#b57cff",26,.4);g.fx.burst(h.x,h.y-8,"#3a3a55",10);g.fx.burst(h.x,h.y-8,"#b57cff",6);
  say(h,"SHADOW SPLIT!","#c9a0ff");R.cd[w.id]=CFG.split.cd;return true},
 death_domain(g,h,w){
  const C=CFG.domain,t=nearest(h.x,h.y,140);
  if(!t){note("Tidak ada target");return false}
  if((R.wave.dom||0)>=C.perWave){note("Death Domain: batas wave tercapai");return false}
  if(bossAlive()&&(R.boss.dom||0)>=C.perBoss){note("Death Domain: batas boss tercapai");return false}
  R.wave.dom=(R.wave.dom||0)+1;if(bossAlive())R.boss.dom=(R.boss.dom||0)+1;
  const a=A(t.x,t.y,h.x,h.y);h.x=t.x+Math.cos(a)*16;h.y=t.y+Math.sin(a)*16;h.invuln=Math.max(h.invuln,.5);
  R.dom={h,t,x:t.x,y:t.y,R:C.R,T:t.isBoss?C.bossDur:C.dur,pt:.6,boss:!!t.isBoss};
  g.fx.ring(t.x,t.y,"#d4453b",C.R,.5);g.fx.burst(t.x,t.y-6,"#d4453b",14);g.camera.shake(3,.25);
  say(h,"DEATH DOMAIN!","#ff6b5e");R.cd[w.id]=C.cd;return true},
 cataclysm_staff(g,h,w){
  const C=CFG.cata;
  if(bossAlive()&&(R.boss.cata||0)>=C.perBoss){note("Cataclysm: batas boss tercapai");return false}
  if(bossAlive())R.boss.cata=(R.boss.cata||0)+1;
  let best=null,bn=-1;
  for(const e of live()){if(D(h.x,h.y,e.x,e.y)>130)continue;const n=live().filter(o=>D(o.x,o.y,e.x,e.y)<C.R).length;if(n>bn){bn=n;best=e}}
  const x=best?best.x:h.x+Math.cos(h.aim||0)*50,y=best?best.y:h.y+Math.sin(h.aim||0)*50;
  R.cata.push({x,y,t:C.delay,h});h.castT=.5;h.flash=.8;
  say(h,"CATACLYSM!","#ff9a3c");R.cd[w.id]=C.cd;return true},
 frostbite_staff(g,h,w){
  const C=CFG.frost;
  const L=live().filter(e=>D(h.x,h.y,e.x,e.y)<C.R+e.r).sort((a,b)=>D(h.x,h.y,a.x,a.y)-D(h.x,h.y,b.x,b.y)).slice(0,C.max);
  g.fx.ring(h.x,h.y,"#ff9a3c",C.R,.45);g.fx.ring(h.x,h.y,"#ffe08a",C.R*.6,.3);g.fx.burst(h.x,h.y-6,"#ff9a3c",14);window.__mageFx&&window.__mageFx.nova(g.fx,h.x,h.y,C.R);
  g.camera.shake(2,.15);h.castT=.4;h.flash=.7;
  for(const e of L){
   g.damageEnemy(e,h,C.mult,80,A(h.x,h.y,e.x,e.y),true);
   if(dead(e)||e.immune)continue;
   if(e.isBoss){if(!e.__sl)e.__sl={t:C.slowT,sp0:e.speed};else e.__sl.t=C.slowT}
   else{const el=e.superArmor||e.isMirror,t=el?C.frzElite:C.frz;
    if(e.__fz)e.__fz.t=Math.max(e.__fz.t,t);else e.__fz={t,x:e.x,y:e.y,sp0:e.speed};}
   g.fx.burst(e.x,e.y-8,"#ffc84a",5);window.__mageFx&&window.__mageFx.amber(g.fx,e.x,e.y)}
  say(h,L.length?"FROSTBITE!":"FROSTBITE (kosong)","#ffc84a");R.cd[w.id]=C.cd;return true},
 holy_sanctuary(g,h,w){
  if(R.holy){note("Sanctuary masih aktif");return false}
  const C=CFG.holy;R.holy={x:h.x,y:h.y,T:C.dur,pt:0};
  g.fx.ring(h.x,h.y,"#fff2a8",C.R,.6);g.fx.ring(h.x,h.y,"#7dffa8",C.R*.6,.45);g.fx.burst(h.x,h.y-8,"#fff2a8",12);
  say(h,"HOLY SANCTUARY!","#7dffa8");R.cd[w.id]=C.cd;return true},
 resurrection_staff(g,h,w){
  const ok=window.__mahoraga?window.__mahoraga.cast(g,h,w):false;
  if(ok)R.cd[w.id]=window.__mahoraga.CFG.cd;return ok},
 void_executioner(g,h,w){
  const C=CFG.vd;
  if(R.vd||R.vs.length){note("Void Executioner masih aktif");return false}
  if(bossAlive()&&(R.boss.vd||0)>=C.perBoss){note("Void Executioner: batas boss tercapai");return false}
  const t=cluster(h,C.range,C.R);
  if(!t){note("Tidak ada target");return false}
  if(bossAlive())R.boss.vd=(R.boss.vd||0)+1;
  if(!h.__vw){h.__vw=1;const u=h.update;h.update=function(dt,e){if(this.__void){this.tickSystems(dt);this.atkState=null;return}return u.call(this,dt,e)}}
  R.vd={h,x:t.x,y:t.y,hx:h.x,hy:h.y,age:0,face:h.faceRight};h.__void=true;hide(h,true);
  g.fx.burst(h.x,h.y-8,"#2a1a3d",12);g.fx.burst(h.x,h.y-8,"#b57cff",8);g.fx.ring(h.x,h.y,"#b57cff",22,.35);
  say(h,"VOID EXECUTIONER!","#c9a0ff");R.cd[w.id]=C.cd;return true},
 world_eater(g,h,w){
  const C=CFG.we;
  if(R.tree){note("Pohon masih aktif");return false}
  if(bossAlive()&&(R.boss.we||0)>=C.perBoss){note("World Eater: batas boss tercapai");return false}
  if(bossAlive())R.boss.we=(R.boss.we||0)+1;
  R.tree={x:h.x,y:h.y,t:0,h,roots:[],tg:0,sw:0,healed:0,gulp:0,beam:0};h.castT=.5;h.flash=.8;
  g.fx.ring(h.x,h.y,"#7dffa8",C.R,.6);g.fx.burst(h.x,h.y-2,"#6a4426",14);g.fx.burst(h.x,h.y-4,"#3f8f4a",8);g.camera.shake(3,.3);
  say(h,"WORLD EATER!","#7dffa8");R.cd[w.id]=C.cd;return true},
 infernal_apocalypse(g,h,w){
  const C=CFG.ia;
  if(R.inf){note("Apocalypse masih aktif");return false}
  if(bossAlive()&&(R.boss.ia||0)>=C.perBoss){note("Infernal Apocalypse: batas boss tercapai");return false}
  if(bossAlive())R.boss.ia=(R.boss.ia||0)+1;
  const t=cluster(h,150,C.R),x=t?t.x:h.x+Math.cos(h.aim||0)*50,y=t?t.y:h.y+Math.sin(h.aim||0)*50;
  R.inf={x,y,h,t:C.charge,fire:0,age:0,boom:0,rf:0,cracks:cracks(x,y,C.R,10).l,
   flames:Array.from({length:36},()=>{const a=rnd(0,TAU),r=Math.sqrt(Math.random())*C.R*.95;return{x:Math.cos(a)*r,y:Math.sin(a)*r*.9,ph:rnd(0,6),s:rnd(.7,1.2),k:Math.random()}})};
  h.castT=.8;h.flash=.8;say(h,"INFERNAL APOCALYPSE!","#ff6a1a");R.cd[w.id]=C.cd;return true}
};
function cast(){
 const g=G;if(!g||g.state!=="playing"||g.chain.run>0)return false;
 const h=g.player;if(!h||h.dead)return false;
 const w=eqFor(h.id);if(!w)return false;
 if((R.cd[w.id]||0)>0){note(`${w.name} ${Math.ceil(R.cd[w.id])}s`);return false}
 return CAST[w.id](g,h,w)}
/* ---------- TARING KELAM (robek / cabik) + PANJI FAJAR ---------- */
let tearing=false;
/* bungkus damageEnemy milik game yang sedang aktif (Dungeon maupun adapter Town), sekali saja */
function hookRend(g){
 if(!g||g.__rendHook)return;g.__rendHook=true;const od=g.damageEnemy;
 g.damageEnemy=function(t,h,s,...r){
  if(R.dawn&&h&&g.heroes.includes(h))s*=CFG.dawn.atk;
  const before=t&&t.hp,out=od.call(this,t,h,s,...r);
  if(!tearing&&t&&h&&h.id==="seele"&&t.hp<before&&!dead(t)){const w=eqFor("seele");if(w&&w.id==="taring_kelam")addRend(g,t,h)}
  return out}}
function hurt(g,e,h,m,kb,a){const was=tearing;tearing=true;try{g.damageEnemy(e,h,m,kb,a,true)}finally{tearing=was}}
function claw(x,y,a,len,w,life){R.tears.push({k:"claw",x,y,a,len,w,t:0,l:life||.28})}
function shreds(x,y,n,sp){for(let i=0;i<n&&R.tears.length<260;i++){const a=rnd(0,TAU),v=rnd(.35,1)*sp;
 R.tears.push({k:"bit",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,s:Math.random()<.3?3:2,c:["#ff3b5c","#a3122f","#5e0a1c","#ffd0d8"][i%4],t:0,l:rnd(.3,.65)})}}
function addRend(g,e,h){
 const C=CFG.rend,m=e.__rend||(e.__rend={n:0,t:0,tk:C.tick,h});m.n++;m.t=C.dur;m.h=h;
 claw(e.x,e.y-8,rnd(.5,1.1)*(Math.random()<.5?1:-1),18,1.6);shreds(e.x,e.y-8,4,60);
 if(m.n<C.max)return;
 e.__rend=null;claw(e.x,e.y-8,.78,38,3.5,.42);claw(e.x,e.y-8,-.78,38,3.5,.42);shreds(e.x,e.y-8,24,120);
 g.fx.damageNumber(e.x,e.y-26,"TERCABIK!","#ff3b5c",true);g.camera.shake(3,.2);g.hitStop=Math.max(g.hitStop||0,.06);
 hurt(g,e,h,C.burst*(e.isBoss?C.boss:1),120,A(h.x,h.y,e.x,e.y))}
function tickRend(g,dt){
 hookRend(g);
 if(R.dawn){R.dawn.t-=dt;R.dawn.age+=dt;if(R.dawn.t<=0)R.dawn=null;
  else for(const a of g.heroes)if(!a.dead&&Math.random()<dt*5)g.fx.burst(a.x,a.y-10,"#f2c14e",1)}
 for(const e of g.enemies){const m=e.__rend;if(!m)continue;m.t-=dt;m.tk-=dt;
  if(dead(e)||m.t<=0){e.__rend=null;continue}
  if(m.tk<=0){m.tk+=CFG.rend.tick;shreds(e.x,e.y-8,m.n,35);hurt(g,e,m.h,CFG.rend.bleed*m.n*(e.isBoss?CFG.rend.boss:1),0,0)}}
 const F=R.fang;
 if(F){const C=CFG.fang;F.cd-=dt;
  if(F.h.dead)R.fang=null;
  else if(F.cd<=0){F.cd+=C.every;
   if(!dead(F.t)){F.x=F.t.x;F.y=F.t.y}
   const last=F.n>=C.hits;
   for(const e of live()){if(D(F.x,F.y,e.x,e.y)>C.R+e.r)continue;
    claw(e.x+rnd(-4,4),e.y-8+rnd(-4,4),rnd(0,Math.PI),last?44:24,last?3.5:2,last?.45:.25);shreds(e.x,e.y-8,last?18:5,last?130:80);
    hurt(g,e,F.h,(last?C.final:C.mult)*(e.isBoss?CFG.rend.boss:1),last?200:10,A(F.h.x,F.h.y,e.x,e.y));
    if(!last&&!dead(e))addRend(g,e,F.h)}
   g.camera.shake(last?5:1.5,last?.3:.1);
   if(last){g.fx.ring(F.x,F.y,"#ff3b5c",C.R,.4);g.hitStop=Math.max(g.hitStop||0,.1);R.fang=null}
   F.n++}}
 for(let i=R.tears.length-1;i>=0;i--){const p=R.tears[i];p.t+=dt;
  if(p.t>=p.l){R.tears.splice(i,1);continue}
  if(p.k==="bit"){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=220*dt}}}
function sliver(c,x,y,a,len,w,col){const cs=Math.cos(a),sn=Math.sin(a),h=len/2;c.fillStyle=col;c.beginPath();
 c.moveTo(x-cs*h,y-sn*h);c.lineTo(x-sn*w,y+cs*w);c.lineTo(x+cs*h,y+sn*h);c.lineTo(x+sn*w,y-cs*w);c.closePath();c.fill()}
/* Fajar: matahari terbit di titik aktivasi, lalu piringan cahaya di bawah tiap hero selama buff */
function drawDawn(c){
 const d=R.dawn;if(!d)return;
 c.save();c.globalCompositeOperation="lighter";
 if(d.age<1.2){const u=d.age/1.2,rise=1-(1-u)**3,y=d.y-4-30*rise;c.globalAlpha=1-u*u;
  c.fillStyle="rgba(255,190,70,.55)";for(let i=0;i<12;i++){const a=i*TAU/12+d.age*.8,r=18+70*rise;c.beginPath();c.moveTo(d.x,y);c.lineTo(d.x+Math.cos(a-.09)*r,y+Math.sin(a-.09)*r);c.lineTo(d.x+Math.cos(a+.09)*r,y+Math.sin(a+.09)*r);c.fill()}
  c.fillStyle="#ffd86a";c.beginPath();c.arc(d.x,y,11*rise+2,0,TAU);c.fill();c.fillStyle="#fff6d0";c.beginPath();c.arc(d.x,y,6*rise+1,0,TAU);c.fill()}
 const k=Math.min(1,d.age*3,d.t);
 for(const h of G.heroes){if(h.dead)continue;
  c.globalAlpha=.3*k;c.fillStyle="#ffb83c";c.beginPath();c.ellipse(h.x,h.y+1,13,5,0,0,TAU);c.fill();
  c.fillStyle="#fff0b0";for(let i=0;i<6;i++){const u=(d.age*.9+i/6)%1;c.globalAlpha=(1-u)*k;c.fillRect(Math.round(h.x+((i*11)%19)-9),Math.round(h.y-u*24),1,u<.5?4:2)}}
 c.restore()}
function drawRend(c){
 c.save();
 for(const e of G.enemies){const m=e.__rend;if(!m||dead(e))continue;
  for(let i=0;i<m.n;i++){const x=e.x+((i*7)%9)-4,y=e.y-13+i*3,a=i%2?-.6:.6;sliver(c,x,y,a,11,1.6,"#2a0610");sliver(c,x,y,a,9,.8,"#ff3b5c")}}
 for(const p of R.tears){const u=p.t/p.l;
  if(p.k==="bit"){c.globalAlpha=1-u*u;c.fillStyle=p.c;c.fillRect(Math.round(p.x),Math.round(p.y),p.s,p.s);continue}
  const len=p.len*Math.min(1,u*3.5),w=p.w*(1-u*.6),nx=-Math.sin(p.a),ny=Math.cos(p.a);c.globalAlpha=u<.6?1:(1-u)/.4;
  for(let i=-1;i<=1;i++){const x=p.x+nx*i*p.len*.17,y=p.y+ny*i*p.len*.17,l=i?len*.75:len;
   sliver(c,x,y,p.a,l+4,w+1.4,"#2a0610");sliver(c,x,y,p.a,l,w,"#ff3b5c");sliver(c,x,y,p.a,l*.7,w*.35,"#fff")}}
 c.restore()}
/* ---------- WEAPON EVOLUTION: Void Executioner · World Eater · Infernal Apocalypse ---------- */
const TAU=6.2832,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a);
function hide(o,on){
 if(!o.__dw){o.__dw=1;for(const k of["draw","drawGround","drawCastFx"]){const f=o[k];if(typeof f==="function")o[k]=function(...a){if(this.__hide)return;return f.apply(this,a)}}}
 o.__hide=on}
function burnOn(e,h,t,m,big){const b=e.__burn;if(!b||b.t<=t)e.__burn={t:Math.max(t,b?b.t:0),tk:b?b.tk:1,h,m,big}}
function cluster(h,rng,rad){let best=null,bn=0;const L=live();for(const e of L){if(D(h.x,h.y,e.x,e.y)>rng)continue;const n=L.filter(o=>D(o.x,o.y,e.x,e.y)<rad+o.r).length;if(n>bn){bn=n;best=e}}return best}
function cracks(x,y,R0,n){const l=[];for(let i=0;i<n;i++){let a=i*TAU/n+rnd(-.25,.25),r=0;const pl=[[0,0]];while(r<R0*.95){r+=rnd(8,16);a+=rnd(-.3,.3);pl.push([Math.cos(a)*r,Math.sin(a)*r*.8])}l.push(pl)}return{x,y,t:1.1,l}}
function clearNew(){
 if(!G)return;
 for(const e of G.enemies){if(e.__root){e.speed=e.__root.sp0;e.__root=null}if(e.__hide)e.__hide=false}
 for(const h of G.heroes){h.__void=false;if(h.__hide)h.__hide=false}
 R.vd=null;R.vs=[];R.vk=[];R.tree=null;R.inf=null;R.dk=0}
/* tebasan Void (2 tahap) */
function vStage(s){
 const C=CFG.vd,g=G,h=s.h;
 const L=live().map(e=>({e,k:D(s.x,s.y,e.x,e.y)})).filter(o=>o.k<=C.R+o.e.r).sort((a,b)=>a.k-b.k).slice(0,C.max);
 for(const{e,k}of L){const f=Math.min(1,k/(C.R+e.r)),m=(C.c+(C.e-C.c)*f)*s.half*(e.isBoss?C.boss:(e.superArmor||e.isMirror)?C.elite:1);
  g.damageEnemy(e,h,m,s.n?140:200,A(s.x,s.y,e.x,e.y),true);g.fx.burst(e.x,e.y-8,"#b57cff",3)}
 const a=s.n?.55:-.55;
 g.fx.slash(s.x,s.y-8,a,C.R*.8,2.6,"#b57cff",4);g.fx.slash(s.x,s.y-8,a+3.1416,C.R*.8,2.6,"#ff6b5e",3);
 g.fx.ring(s.x,s.y,"#b57cff",C.R,.45);g.fx.burst(s.x,s.y-6,"#2a1a3d",10);g.fx.burst(s.x,s.y-6,"#b57cff",6);
 if(!s.n){g.fx.ring(s.x,s.y,"#d4453b",C.R*.55,.35);R.vk.push(cracks(s.x,s.y,C.R,9));g.hitStop=Math.max(g.hitStop,.08);g.camera.shake(5,.35)}
 else{g.hitStop=Math.max(g.hitStop,.06);g.camera.shake(4,.25)}}
/* semua logika runtime senjata baru (dipanggil dari tick) */
function tickNew(dt){
 const g=G,C=CFG;
 /* Void Executioner */
 const V=R.vd;
 if(V){const h=V.h;V.age+=dt;
  if(h.dead){R.vd=null;h.__void=false;hide(h,false)}
  else if(V.age<C.vd.vanish){h.__void=true;hide(h,true);h.invuln=Math.max(h.invuln||0,.25);h.x=V.hx;h.y=V.hy;h.vx=h.vy=0;h.atkState=null;h.dashT=0;
   if(Math.random()<dt*24)g.fx.burst(V.x+rnd(-C.vd.R*.7,C.vd.R*.7),V.y+rnd(-20,20),Math.random()<.5?"#b57cff":"#2a1a3d",1)}
  else{R.vd=null;h.__void=false;hide(h,false);h.x=V.x;h.y=V.y;h.vx=h.vy=0;h.invuln=C.vd.inv;h.castT=.4;h.flash=.9;R.dk=1;
   R.vs=[{x:V.x,y:V.y,h,t:0,n:0,half:.5},{x:V.x,y:V.y,h,t:C.vd.hit2,n:1,half:.5}];
   g.fx.burst(V.x,V.y-8,"#b57cff",14);g.fx.ring(V.x,V.y,"#ffffff",20,.25)}}
 for(let i=R.vs.length-1;i>=0;i--){const s=R.vs[i];s.t-=dt;if(s.t<=0){R.vs.splice(i,1);vStage(s)}}
 for(const k of R.vk)k.t-=dt;R.vk=R.vk.filter(k=>k.t>0);
 R.dk=cl(R.dk+(R.vd?4:-2)*dt,0,1);
 /* World Eater */
 const E=R.tree;
 if(E){const K=C.we,h=E.h;E.t+=dt;E.gulp=Math.max(0,E.gulp-dt);E.beam=Math.max(0,E.beam-dt);
  if(!E.tg&&E.t>=K.grow){E.tg=1;
   E.roots=live().filter(e=>D(E.x,E.y,e.x,e.y)<=K.R+e.r&&!e.isBoss&&!e.isTower).sort((a,b)=>D(E.x,E.y,a.x,a.y)-D(E.x,E.y,b.x,b.y)).slice(0,K.max)
    .map((e,i)=>({e,t0:K.grow+i*.15,st:0,p:0,g:0,hold:!!(e.superArmor||e.isMirror)}));
   for(const e of live())if((e.isBoss||e.isTower)&&D(E.x,E.y,e.x,e.y)<=K.R+e.r)E.roots.push({e,t0:K.grow,st:0,p:0,g:0,big:true})}
  for(const r of E.roots){const e=r.e;
   if(r.st===0&&E.t>=r.t0)r.st=1;
   if(r.st===1){r.p=Math.min(1,(E.t-r.t0)/.35);
    if(r.p>=1){r.st=2;r.g=E.t;
     if(dead(e)){r.st=4;continue}
     g.damageEnemy(e,h,K.root*(r.big?.5:1),60,A(E.x,E.y,e.x,e.y),true);g.fx.burst(e.x,e.y-6,"#3f8f4a",5);
     if(dead(e)){r.st=4;continue}
     if(r.big){if(e.isBoss){if(e.__sl)e.__sl.t=3;else e.__sl={t:3,sp0:e.speed};e.__slc="#5fbf6a"}r.st=4}
     else{const f=e.__root||(e.__root={t:99,x:e.x,y:e.y,sp0:e.speed});f.t=r.hold?K.eliteHold:99;f.x=e.x;f.y=e.y}}}
   else if(r.st===2){
    if(dead(e)){r.st=4;continue}
    if(r.hold){if(!e.__root)r.st=4;continue}
    const f=e.__root;if(f){f.x+=(E.x-f.x)*cl(dt*4,0,1);f.y+=(E.y+3-f.y)*cl(dt*4,0,1)}
    if(E.t-r.g>=K.swallowT){r.st=3;E.sw++;E.gulp=.35;hide(e,true);
     g.damageEnemy(e,h,K.devour,0,0,true);
     g.fx.ring(E.x,E.y-12,"#a0204a",14,.3);g.fx.burst(E.x,E.y-12,"#7dffa8",6);g.fx.burst(E.x,E.y-12,"#7a1a3a",4);
     if(!dead(e))r.spit=E.t+.45}}
   else if(r.st===3&&r.spit&&E.t>=r.spit&&!dead(e)){
    r.st=4;hide(e,false);const f=e.__root||(e.__root={t:1,x:0,y:0,sp0:e.speed});f.t=1;f.x=E.x+rnd(-10,10);f.y=E.y+rnd(12,20);e.x=f.x;e.y=f.y;
    g.fx.burst(e.x,e.y-8,"#7dffa8",4)}}
  if(!E.healed&&E.t>=K.total-1){E.healed=1;E.beam=.7;const bonus=Math.min(K.healMax,K.healEach*E.sw);
   for(const a of g.heroes){if(a.dead)continue;a.receiveHeal(Math.max(1,Math.round(a.maxHp*(K.heal+bonus))),{silentChain:true});g.fx.burst(a.x,a.y-10,"#fff2a8",6)}
   g.fx.ring(E.x,E.y-55,"#7dffa8",70,.7);g.fx.ring(E.x,E.y-55,"#fff2a8",40,.5);g.fx.burst(E.x,E.y-55,"#7dffa8",16);g.camera.shake(2,.25)}
  if(E.t>=K.total){for(const r of E.roots)if(r.e.__hide&&!dead(r.e))hide(r.e,false);g.fx.burst(E.x,E.y-30,"#3f8f4a",12);R.tree=null}}
 for(const e of g.enemies){if(e.__root){const f=e.__root;f.t-=dt;
  if(dead(e)||f.t<=0){e.speed=f.sp0;e.__root=null}
  else{e.speed=0;e.x=f.x;e.y=f.y;e.attackCd=Math.max(e.attackCd||0,.25);if(e.skCd!=null)e.skCd=Math.max(e.skCd,.25)}}}
 /* Infernal Apocalypse */
 const I=R.inf;
 if(I){const K=C.ia;
  if(!I.fire){I.t-=dt;
   if(I.t<=0){I.fire=1;I.age=0;I.boom=.7;window.__mageFx&&window.__mageFx.apocBoom(g.fx,I.x,I.y,K.R);
    for(const e of live()){const k=D(I.x,I.y,e.x,e.y);if(k>K.R+e.r)continue;const f=Math.min(1,k/(K.R+e.r));
     g.damageEnemy(e,I.h,(K.c+(K.e-K.c)*f)*(e.isBoss?K.boss:1),240,A(I.x,I.y,e.x,e.y),true);
     if(!dead(e)&&!e.immune)burnOn(e,I.h,K.burnT,e.isBoss?K.burnBoss:K.burn,true)}
    g.fx.ring(I.x,I.y,"#ffe08a",K.R,.5);g.fx.ring(I.x,I.y,"#ff5a1a",K.R*.7,.4);g.fx.ring(I.x,I.y,"#7a1a0a",K.R*1.15,.8);
    g.fx.burst(I.x,I.y-8,"#ff5a1a",24);g.fx.burst(I.x,I.y-8,"#ffe08a",14);g.camera.shake(7,.5);g.hitStop=Math.max(g.hitStop,.1)}}
  else{I.age+=dt;I.boom=Math.max(0,I.boom-dt);I.rf=(I.rf||0)-dt;
   if(I.rf<=0){I.rf=.5;for(const e of live())if(!e.immune&&D(I.x,I.y,e.x,e.y)<=K.R+e.r)burnOn(e,I.h,K.zoneT,e.isBoss?K.burnBoss:K.burn,true)}
   if(I.age>=K.dur){g.fx.ring(I.x,I.y,"#8a8a8a",K.R,.5);R.inf=null}}}
}
/* gambar senjata baru */
function flameSpr(c,x,y,s,t,ph,al){
 const h=(9+Math.sin(t*14+ph)*2.5)*s,w=4.5*s,sw=Math.sin(t*9+ph)*1.5;c.globalAlpha=al;
 for(const[col,k,q]of[["#d4451a",1,1],["#ff9a3c",.65,.72],["#ffe08a",.3,.42]]){c.fillStyle=col;c.beginPath();c.moveTo(x-w*k,y);c.quadraticCurveTo(x-w*k*.9,y-h*q*.5,x+sw*k,y-h*q);c.quadraticCurveTo(x+w*k*.9,y-h*q*.5,x+w*k,y);c.closePath();c.fill()}
 c.globalAlpha=1}
function drawInf(c,I,t){
 const K=CFG.ia,x=Math.round(I.x),y=Math.round(I.y);c.save();
 if(!I.fire){const p=1-cl(I.t/K.charge,0,1);
  c.fillStyle="rgba(255,90,20,"+(.08+.14*p).toFixed(2)+")";c.strokeStyle="#ff9a3c";c.lineWidth=2;c.beginPath();c.arc(x,y,K.R,0,TAU);c.fill();c.stroke();
  c.strokeStyle="#ffe08a";c.lineWidth=1.5;c.beginPath();c.arc(x,y,Math.max(1,K.R*p),0,TAU);c.stroke();
  c.setLineDash([6,5]);c.lineDashOffset=-t*30;c.strokeStyle="#ff5a1a";c.lineWidth=1;c.beginPath();c.arc(x,y,K.R-6,0,TAU);c.stroke();c.setLineDash([]);
  const r=4+p*16,gr=c.createRadialGradient(x,y-10,1,x,y-10,r+8);gr.addColorStop(0,"#fff6c0");gr.addColorStop(.4,"rgba(255,154,60,.9)");gr.addColorStop(1,"rgba(255,60,10,0)");
  c.fillStyle=gr;c.beginPath();c.arc(x,y-10,r+8,0,TAU);c.fill();
  c.fillStyle="#ffb030";for(let i=0;i<14;i++){const u=(t*.9+i/14)%1,a=i*2.4+t*1.5,rr=K.R*(1-u)*.95;c.globalAlpha=u;c.fillRect(Math.round(x+Math.cos(a)*rr),Math.round(y+Math.sin(a)*rr*.6-u*8),2,2)}
  c.globalAlpha=1}
 else{
  const age=I.age,heat=1-age/K.dur,k=age<3?1:age<15?.75:.75*cl((K.dur-age)/5,0,1),bl=age>K.dur-3&&Math.sin(age*14)>0?.45:1;
  const gr=c.createRadialGradient(x,y,6,x,y,K.R);gr.addColorStop(0,"rgba(60,14,0,"+(.55*cl(heat+.3,0,1)).toFixed(2)+")");gr.addColorStop(1,"rgba(30,8,0,0)");
  c.globalAlpha=bl;c.fillStyle=gr;c.beginPath();c.arc(x,y,K.R,0,TAU);c.fill();
  c.strokeStyle="rgba(255,90,20,"+(.55*k).toFixed(2)+")";c.lineWidth=2;c.beginPath();c.arc(x,y,K.R-1,0,TAU);c.stroke();
  c.translate(x,y);c.lineJoin="round";
  const cc=heat>.6?"#ffb030":heat>.3?"#d4451a":"#5a2a1a";
  for(const[w,col]of[[3,"rgba(20,4,0,.7)"],[1.5,cc]]){c.lineWidth=w;c.strokeStyle=col;c.beginPath();for(const pl of I.cracks){c.moveTo(pl[0][0],pl[0][1]);for(let i=1;i<pl.length;i++)c.lineTo(pl[i][0],pl[i][1])}c.stroke()}
  c.translate(-x,-y);
  for(const f of I.flames){if(f.k>k)continue;flameSpr(c,x+f.x,y+f.y,f.s*(.6+.4*k),t,f.ph,bl)}
  c.fillStyle="#ffb030";
  for(let i=0;i<14&&i<I.flames.length;i++){const f=I.flames[i];if(f.k>k)continue;const u=(t*.8+f.ph)%1;c.globalAlpha=(1-u)*bl;c.fillRect(Math.round(x+f.x+Math.sin(t*3+f.ph)*3),Math.round(y+f.y-10-u*30),1,1)}
  c.globalAlpha=1;
  if(I.boom>0){const u=I.boom/.7,hh=130*Math.min(1,(1-u)*3.5),al=Math.min(1,u*1.6);c.globalAlpha=al;
   for(const[w,col]of[[44,"#d4451a"],[30,"#ff9a3c"],[16,"#ffe08a"]]){c.fillStyle=col;c.beginPath();c.rect(x-w/2*(.6+.4*(1-u)),y-hh,w*(.6+.4*(1-u)),hh);c.fill();c.beginPath();c.ellipse(x,y-hh,w*.9,w*.32,0,0,TAU);c.fill()}
   c.strokeStyle="#ffe08a";c.lineWidth=3;c.beginPath();c.arc(x,y,K.R*(1-u)*1.25+4,0,TAU);c.stroke();c.globalAlpha=1;
   c.fillStyle="rgba(255,200,120,"+(.5*u*u).toFixed(3)+")";c.fillRect(x-320,y-320,640,640)}}
 c.restore()}
function drawTree(c,E,t){
 const K=CFG.we,gp=cl(E.t/K.grow,0,1),ez=1-Math.pow(1-gp,3),fade=E.t>K.total-1?cl(K.total-E.t,0,1):1;
 const x=Math.round(E.x),y=Math.round(E.y),Hh=64*ez,sw=Math.sin(t*1.6)*1.5,bu=E.gulp>0?1+.12*Math.sin(E.gulp/.35*Math.PI):1;
 c.save();c.globalAlpha=.5*fade;c.strokeStyle="#7dffa8";c.lineWidth=1;c.setLineDash([5,4]);c.lineDashOffset=-t*12;
 c.beginPath();c.arc(x,y,K.R,0,TAU);c.stroke();c.setLineDash([]);c.fillStyle="rgba(20,60,30,.16)";c.fill();
 /* akar */
 c.globalAlpha=.95*fade;c.lineCap="round";
 for(const r of E.roots){if(r.st===0||r.st>=3)continue;const e=r.e,p=r.st===1?r.p:1,ex=r.st>=2?e.x:x+(e.x-x)*p,ey=r.st>=2?e.y:y+(e.y-y)*p;
  const mx=(x+ex)/2+Math.sin(t*6+r.t0*9)*5,my=(y+ey)/2-8;
  for(const[w,col]of[[3.5,"#4a2f1a"],[1.5,"#6a8a3a"]]){c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(mx,my,ex,ey);c.stroke()}
  if(r.st===1){c.fillStyle="#7dffa8";c.fillRect(Math.round(ex)-1,Math.round(ey)-1,3,3)}
  else if(!r.big&&e.__root){c.strokeStyle="#5a3a1a";c.lineWidth=2;for(let k=0;k<3;k++){c.beginPath();c.ellipse(e.x,e.y-3-k*4,e.r+2,3,0,0,TAU);c.stroke()}
   c.strokeStyle="#7dffa8";c.lineWidth=1;c.beginPath();c.moveTo(e.x-e.r-2,e.y-6);c.lineTo(e.x-e.r-5,e.y-9);c.moveTo(e.x+e.r+2,e.y-10);c.lineTo(e.x+e.r+5,e.y-13);c.stroke()}}
 /* batang */
 c.globalAlpha=.95*fade;c.fillStyle="rgba(8,20,10,.35)";c.beginPath();c.ellipse(x,y+1,20*ez,6*ez,0,0,TAU);c.fill();
 c.fillStyle="#4a2f1a";c.beginPath();c.moveTo(x-12*bu,y);c.lineTo(x-7,y-Hh);c.lineTo(x+7,y-Hh);c.lineTo(x+12*bu,y);c.closePath();c.fill();
 c.fillStyle="#6a4426";c.fillRect(x-4,y-Hh,2,Hh);c.fillRect(x+3,y-Hh*.8,2,Hh*.8);
 c.fillStyle="#4a2f1a";for(const s of[-1,1]){c.beginPath();c.moveTo(x+s*10,y);c.lineTo(x+s*(18+4*ez),y+2);c.lineTo(x+s*8,y-8);c.closePath();c.fill()}
 if(Hh>30){const ey=y-Hh*.62;c.fillStyle="#d8ff7a";c.fillRect(x-5,ey,3,2);c.fillRect(x+2,ey,3,2);
  c.fillStyle="#1a0a06";c.fillRect(x-6,ey-2,4,1);c.fillRect(x+2,ey-2,4,1);
  const mo=E.gulp>0?1:.35+.2*Math.sin(t*3),my=y-12*ez;
  c.fillStyle="#2a0614";c.beginPath();c.ellipse(x,my,7*bu,2+mo*5,0,0,TAU);c.fill();
  c.fillStyle="#ffffff";for(let i=-2;i<=2;i++){const tx=x+i*2.6;c.beginPath();c.moveTo(tx-1.2,my-2-mo*5);c.lineTo(tx+1.2,my-2-mo*5);c.lineTo(tx,my-mo*5+1.5);c.fill();c.beginPath();c.moveTo(tx-1.2,my+2+mo*5);c.lineTo(tx+1.2,my+2+mo*5);c.lineTo(tx,my+mo*5-1.5);c.fill()}}
 /* kanopi */
 const cy=y-Hh;c.globalAlpha=.78*fade;
 for(const[ox,oy,r,col]of[[-14,2,15,"#2f7a3e"],[14,2,15,"#2f7a3e"],[0,-8,19,"#3f8f4a"],[-8,-14,13,"#58b062"],[9,-13,13,"#58b062"]]){c.fillStyle=col;c.beginPath();c.arc(x+(ox+sw)*ez,cy+oy*ez,r*ez,0,TAU);c.fill()}
 c.fillStyle="#8fe08a";for(let i=0;i<7;i++){c.fillRect(Math.round(x+Math.sin(i*2.1+t)*16*ez),Math.round(cy-6+Math.cos(i*1.7)*12*ez),2,2)}
 if(E.healed){const g2=c.createRadialGradient(x,cy,4,x,cy,36);g2.addColorStop(0,"rgba(255,255,220,"+(.6*fade).toFixed(2)+")");g2.addColorStop(1,"rgba(125,255,168,0)");c.fillStyle=g2;c.beginPath();c.arc(x,cy,36,0,TAU);c.fill()}
 c.globalAlpha=fade;c.fillStyle="#9fe08a";for(let i=0;i<10;i++){const u=(t*.5+i*.1)%1;c.fillRect(Math.round(x+Math.sin(i*3.3+u*4)*26),Math.round(cy+u*(Hh+4)),2,1)}
 /* sulur penyembuh ke tiap hero */
 if(E.beam>0){c.globalAlpha=E.beam/.7;c.lineWidth=2;c.strokeStyle="#7dffa8";for(const a of G.heroes){if(a.dead)continue;c.beginPath();c.moveTo(x,cy);c.quadraticCurveTo((x+a.x)/2,Math.min(cy,a.y)-14,a.x,a.y-10);c.stroke()}}
 c.restore()}
function drawNew(c,t){
 const g=G,V=R.vd;
 if(V)R.dkp={x:V.x,y:V.y};
 if(R.dk>0&&R.dkp){c.save();c.fillStyle="rgba(10,0,20,"+(.38*R.dk).toFixed(3)+")";c.fillRect(R.dkp.x-320,R.dkp.y-320,640,640);c.restore()}
 if(V){const C=CFG.vd,p=cl(V.age/C.vanish,0,1),cx=Math.round(V.x),cy=Math.round(V.y);c.save();
  c.fillStyle="rgba(30,6,60,"+(.22+.25*p).toFixed(2)+")";c.beginPath();c.arc(cx,cy,C.R,0,TAU);c.fill();
  c.setLineDash([6,4]);c.lineDashOffset=-t*26;c.strokeStyle="#b57cff";c.lineWidth=2;c.beginPath();c.arc(cx,cy,C.R,0,TAU);c.stroke();
  c.lineDashOffset=t*20;c.strokeStyle="#d4453b";c.lineWidth=1;c.beginPath();c.arc(cx,cy,C.R-6,0,TAU);c.stroke();c.setLineDash([]);
  c.fillStyle="#b57cff";for(let i=0;i<8;i++){const a=i*TAU/8+t*.8;c.fillRect(Math.round(cx+Math.cos(a)*C.R*.82)-1,Math.round(cy+Math.sin(a)*C.R*.82)-1,3,3)}
  const vr=22+p*14,gr=c.createRadialGradient(cx,cy,2,cx,cy,vr);gr.addColorStop(0,"rgba(0,0,0,.85)");gr.addColorStop(1,"rgba(40,10,80,0)");c.fillStyle=gr;c.beginPath();c.arc(cx,cy,vr,0,TAU);c.fill();
  c.strokeStyle="rgba(181,124,255,"+(.3+.6*p).toFixed(2)+")";c.lineWidth=2;c.beginPath();c.arc(cx,cy,Math.max(4,C.R*(1-p)),0,TAU);c.stroke();
  c.setLineDash([2,5]);c.lineDashOffset=-t*30;c.strokeStyle="rgba(181,124,255,.6)";c.lineWidth=1;c.beginPath();c.moveTo(V.hx,V.hy-6);c.lineTo(cx,cy);c.stroke();c.setLineDash([]);
  if(V.age<.3){c.globalAlpha=1-V.age/.3;c.translate(Math.round(V.hx),Math.round(V.hy));try{V.h.anim.draw(c,0,4,{flip:!V.face,flash:.7,alpha:1-V.age/.3})}catch(e){}}
  c.restore()}
 for(const k of R.vk){const a=cl(k.t/1.1,0,1);c.save();c.translate(k.x,k.y);c.lineJoin="round";
  for(const[w,col]of[[5,"rgba(0,0,0,.6)"],[2,"#b57cff"]]){c.lineWidth=w;c.strokeStyle=col;c.globalAlpha=a;c.beginPath();for(const pl of k.l){c.moveTo(pl[0][0],pl[0][1]);for(let i=1;i<pl.length;i++)c.lineTo(pl[i][0],pl[i][1])}c.stroke()}
  c.restore()}
 if(R.inf)drawInf(c,R.inf,t);
 if(R.tree){if(window.__healFx&&window.__healFx.tree)window.__healFx.tree(c,R.tree,t,CFG.we,G);else drawTree(c,R.tree,t)}}
/* ---------- tick ---------- */
function tick(dt){
 const g=G;T+=dt;
 if(window.__mahoraga){window.__mahoraga.init(g);window.__mahoraga.tick(dt)}
 for(const k in R.cd)R.cd[k]=Math.max(0,R.cd[k]-dt);
 if(!bossAlive())R.boss={};
 /* Shadow Splitter */
 const K=R.clones;
 if(K){K.t-=dt;const o=K.owner;
  if(K.t<=0||o.dead){g.fx.burst(K.list[0].x,K.list[0].y-6,"#3a3a55",8);g.fx.burst(K.list[1].x,K.list[1].y-6,"#3a3a55",8);R.clones=null}
  else for(const c of K.list){
   c.cd-=dt;const e=nearest(c.x,c.y,90)||nearest(o.x,o.y,90);
   if(e){const d=D(c.x,c.y,e.x,e.y),a=A(c.x,c.y,e.x,e.y);c.face=Math.cos(a)>=0;
    if(d>26){c.x+=Math.cos(a)*95*dt;c.y+=Math.sin(a)*95*dt}
    if(d<=CFG.split.reach&&c.cd<=0){c.cd=CFG.split.every;
     g.damageEnemy(e,o,CFG.split.mult*(e.isBoss?CFG.split.boss:1),60,a);
     g.fx.slash(e.x,e.y-6,a,16,2.4,"#b57cff",3)}}
   else{const tx=o.x+c.s*14,ty=o.y+6;c.x+=(tx-c.x)*Math.min(1,dt*6);c.y+=(ty-c.y)*Math.min(1,dt*6)}}}
 /* Death Domain */
 const d=R.dom;
 if(d){d.T-=dt;d.pt-=dt;const h=d.h,t=d.t;
  if(d.T<=0||h.dead||dead(t)){g.fx.ring(d.x,d.y,"#d4453b",d.R,.4);g.fx.burst(d.x,d.y-6,"#2a1a3d",12);R.dom=null}
  else{
   if(d.pt<=0){d.pt=1;g.damageEnemy(t,h,CFG.domain.pulse,40,A(h.x,h.y,t.x,t.y));g.fx.ring(t.x,t.y,"#ff6b5e",14,.25)}
   if(!d.boss&&!t.immune&&t.hp/t.maxHp<CFG.domain.exec){g.fx.damageNumber(t.x,t.y-24,"EXECUTE!","#ff3b5c",true);g.damageEnemy(t,h,99,120,A(h.x,h.y,t.x,t.y),true)}
   const lim=(o,r)=>{const k=D(d.x,d.y,o.x,o.y);if(k>r&&k>0){o.x=d.x+(o.x-d.x)*r/k;o.y=d.y+(o.y-d.y)*r/k}};
   lim(h,d.R-4);
   if(!d.boss){lim(t,d.R-4);
    for(const e of live()){if(e===t)continue;const k=D(d.x,d.y,e.x,e.y),m=d.R+e.r+1;
     if(k<m){const a=k>0?A(d.x,d.y,e.x,e.y):Math.random()*6.28;e.x=d.x+Math.cos(a)*m;e.y=d.y+Math.sin(a)*m}}}}}
 /* Cataclysm */
 for(let i=R.cata.length-1;i>=0;i--){const c=R.cata[i];c.t-=dt;if(c.t>0)continue;R.cata.splice(i,1);
  const C=CFG.cata;window.__mageFx&&window.__mageFx.cataBoom(g.fx,c.x,c.y,C.R);g.fx.ring(c.x,c.y,"#ffe08a",C.R,.4);g.fx.ring(c.x,c.y,"#ff9a3c",C.R*.6,.3);g.fx.burst(c.x,c.y-6,"#ff9a3c",20);g.fx.burst(c.x,c.y-6,"#ffe08a",10);
  g.camera.shake(5,.4);g.hitStop=Math.max(g.hitStop,.08);
  for(const e of live()){const k=D(c.x,c.y,e.x,e.y);if(k>C.R+e.r)continue;
   const f=Math.min(1,k/(C.R+e.r));g.damageEnemy(e,c.h,C.c+(C.e-C.c)*f,200,A(c.x,c.y,e.x,e.y),true);
   if(!dead(e)&&!(e.__burn&&e.__burn.t>C.burnT))e.__burn={t:C.burnT,tk:1,h:c.h}}}
 tickNew(dt);tickRend(g,dt);
 for(const e of g.enemies){
  if(e.__burn){const b=e.__burn;b.t-=dt;b.tk-=dt;if(dead(e)||b.t<=0)e.__burn=null;else if(b.tk<=0){b.tk+=1;g.damageEnemy(e,b.h,b.m||CFG.cata.burn,0,0);g.fx.burst(e.x,e.y-8,b.big?"#ff5a1a":"#ff9a3c",b.big?3:2)}}
  if(e.__fz){const f=e.__fz;f.t-=dt;
   if(dead(e)||f.t<=0){e.speed=f.sp0;e.__fz=null;if(!dead(e)){g.fx.burst(e.x,e.y-8,"#ffc84a",6);g.fx.ring(e.x,e.y,"#ffc84a",12,.2)}}
   else{e.speed=0;e.x=f.x;e.y=f.y;e.attackCd=Math.max(e.attackCd||0,.25);if(e.skCd!=null)e.skCd=Math.max(e.skCd,.25)}}
  if(e.__sl){const s=e.__sl;s.t-=dt;if(dead(e)||s.t<=0){const b=e.baseSpeed||s.sp0;if(b!=null&&isFinite(b))e.speed=b;e.__sl=null;e.__slc=null}else{const b=s.sp0!=null?s.sp0:e.baseSpeed;if(b!=null&&isFinite(b))e.speed=b*CFG.frost.slow}}}
 /* Holy Sanctuary */
 const H=R.holy;
 if(H){H.T-=dt;H.pt-=dt;const C=CFG.holy;
  if(H.T<=0){R.holy=null;for(const[a,df]of R.defMod)a.def=Math.max(0,a.def-df);R.defMod.clear();g.fx.ring(H.x,H.y,"#fff2a8",C.R,.4)}
  else{
   const tickHeal=H.pt<=0;if(tickHeal)H.pt=1;
   for(const a of g.heroes){const inside=!a.dead&&D(H.x,H.y,a.x,a.y)<=C.R;
    if(inside&&!R.defMod.has(a)){const df=Math.max(1,Math.round(a.def*C.def));a.def+=df;R.defMod.set(a,df)}
    if(!inside&&R.defMod.has(a)){a.def=Math.max(0,a.def-R.defMod.get(a));R.defMod.delete(a)}
    if(inside&&tickHeal){a.receiveHeal(Math.max(1,Math.round(a.maxHp*C.heal)),{silentChain:true});g.fx.burst(a.x,a.y-8,"#7dffa8",4)}}}}
 /* Resurrection */
 const Z=R.res;
 if(Z){Z.T-=dt;const h=Z.h;
  if(h.dead){R.res=null}
  else if(Z.T<=0){R.res=null;const t=g.heroes.find(x=>x.dead);
   if(!t){note("Tidak ada hero yang tewas")}
   else{t.dead=false;t.hp=Math.max(1,Math.round(t.maxHp*CFG.res.hp));t.invuln=Math.max(t.invuln||0,CFG.res.inv);t.x=h.x+10;t.y=h.y+8;
    if(g.stats&&g.stats.ko>0)g.stats.ko--;if(t.ai&&t.ai.reset)t.ai.reset();
    R.resUsed=true;R.cd[eqFor(h.id)?eqFor(h.id).id:"resurrection_staff"]=0;
    g.fx.ring(t.x,t.y,"#fff2a8",30,.6);g.fx.burst(t.x,t.y-8,"#fff2a8",16);g.camera.shake(2,.2);
    say(t,"BANGKIT!","#fff2a8")}}
  else if(Math.random()<dt*14)g.fx.burst(h.x,h.y-10,"#fff2a8",2)}
}
/* ---------- gambar (koordinat dunia) ---------- */
function draw(c){
 if(!G||G.state!=="playing"&&G.state!=="paused")return;
 const t=T;
 const d=R.dom;
 if(d){c.save();c.beginPath();c.rect(d.x-320,d.y-320,640,640);c.arc(d.x,d.y,d.R,0,6.2832,true);c.fillStyle="rgba(12,0,14,.4)";c.fill("evenodd");
  c.setLineDash([6,4]);c.lineDashOffset=-t*24;c.strokeStyle="#d4453b";c.lineWidth=2;c.beginPath();c.arc(d.x,d.y,d.R,0,6.2832);c.stroke();
  c.lineDashOffset=t*18;c.strokeStyle="#ff8a7a";c.lineWidth=1;c.beginPath();c.arc(d.x,d.y,d.R-5,0,6.2832);c.stroke();c.restore()}
 for(const k of R.cata){const C=CFG.cata,p=1-k.t/C.delay;c.save();c.fillStyle="rgba(255,154,60,.16)";c.strokeStyle="#ff9a3c";c.lineWidth=1.5;
  c.beginPath();c.arc(k.x,k.y,C.R,0,6.2832);c.fill();c.stroke();c.strokeStyle="#ffe08a";c.beginPath();c.arc(k.x,k.y,C.R*p,0,6.2832);c.stroke();c.restore()}
 for(const e of G.enemies){
  if(e.__fz){c.save();c.globalAlpha=.55;c.fillStyle="#ff9a3c";c.strokeStyle="#ffe08a";c.lineWidth=1;c.beginPath();c.ellipse(e.x,e.y-8,e.r+3,12,0,0,6.2832);c.fill();c.stroke();c.restore()}
  if(e.__sl){c.save();c.globalAlpha=.4;c.strokeStyle=e.__slc||"#ff9a3c";c.lineWidth=2;c.beginPath();c.ellipse(e.x,e.y,e.r+4,e.r*.5+2,0,0,6.2832);c.stroke();c.restore()}
  if(e.__burn){c.save();c.fillStyle=Math.sin(t*30)>0?"#ff9a3c":"#ffe08a";c.fillRect(Math.round(e.x)-1,Math.round(e.y)-18-Math.round((t*20)%6),2,2);
   if(e.__burn.big){c.fillStyle="#ff5a1a";c.fillRect(Math.round(e.x)-4,Math.round(e.y)-12-Math.round((t*14+3)%7),2,3);c.fillRect(Math.round(e.x)+3,Math.round(e.y)-14-Math.round((t*17+5)%6),2,3);c.fillStyle="#ffe08a";c.fillRect(Math.round(e.x),Math.round(e.y)-22,1,3)}c.restore()}}
 const H=R.holy;
 if(H&&window.__healFx&&window.__healFx.holy){window.__healFx.holy(c,H,CFG.holy,t)}else if(H){const C=CFG.holy,p=.5+.5*Math.sin(t*4);c.save();c.fillStyle=`rgba(125,255,168,${.1+.05*p})`;c.strokeStyle="#fff2a8";c.lineWidth=2;
  c.beginPath();c.arc(H.x,H.y,C.R,0,6.2832);c.fill();c.stroke();c.strokeStyle="#7dffa8";c.lineWidth=1;c.beginPath();c.arc(H.x,H.y,C.R*(.5+.5*((t*.6)%1)),0,6.2832);c.stroke();
  c.fillStyle="#fff2a8";c.fillRect(Math.round(H.x)-1,Math.round(H.y)-5,2,10);c.fillRect(Math.round(H.x)-5,Math.round(H.y)-1,10,2);
  for(let i=0;i<8;i++){const a=i*.785+t*.4,r=C.R*.8,y=((t*14+i*9)%26);c.fillRect(Math.round(H.x+Math.cos(a)*r),Math.round(H.y+Math.sin(a)*r*.6-y),1,2)}c.restore()}
 const Z=R.res;
 if(Z){const dd=G.heroes.find(x=>x.dead);if(dd){const p=1-Z.T/CFG.res.chan;c.save();c.globalAlpha=.25+.4*p;c.fillStyle="#fff2a8";c.fillRect(Math.round(dd.x)-4,Math.round(dd.y)-60,8,60);c.strokeStyle="#fff2a8";c.lineWidth=1;c.beginPath();c.ellipse(dd.x,dd.y,10+6*p,5,0,0,6.2832);c.stroke();c.restore()}}
 const K=R.clones;
 if(K)for(const s of K.list){c.save();c.translate(Math.round(s.x),Math.round(s.y));c.globalAlpha=.55;
  try{K.owner.anim.draw(c,0,4,{flip:!s.face,flash:.6,alpha:.55})}catch(e){c.fillStyle="#3a3a55";c.fillRect(-4,-12,8,14)}
  c.globalAlpha=.3;c.fillStyle="#7a4bd0";c.beginPath();c.ellipse(0,2,7,3,0,0,6.2832);c.fill();c.restore()}
 if(window.__mahoraga)window.__mahoraga.draw(c);
 drawNew(c,t);drawRend(c);drawDawn(c)
}
/* ---------- UI: tombol HUD ---------- */
function initHud(){
 const act=document.getElementById("actions");if(!act)return null;
 const b=document.createElement("div");b.id="a-weapon";b.className="abtn hidden";b.setAttribute("role","button");b.setAttribute("aria-label","Skill Senjata");
 b.innerHTML='<i></i><span class="al">Wpn</span><span class="ak">R</span>';
 const ult=document.getElementById("a-ult");if(ult)ult.after(b);else act.appendChild(b);
 b.addEventListener("pointerdown",e=>{e.preventDefault();b.classList.add("down");cast()});
 const up=()=>b.classList.remove("down");b.addEventListener("pointerup",up);b.addEventListener("pointerleave",up);b.addEventListener("pointercancel",up);
 return b}
let btn=null,lastLbl="";
function updateBtn(){
 if(!btn)return;const g=G,p=g.player,w=p&&g.state==="playing"?eqFor(p.id):null;
 btn.classList.toggle("hidden",!w);if(!w)return;
 const cd=R.cd[w.id]||0,mx=w.cd||1;
 btn.style.setProperty("--cd",w.cd?Math.min(1,cd/mx):0);btn.style.setProperty("--c",w.color);
 let off=cd>0;
 if(w.id==="resurrection_staff")off=window.__mahoraga?window.__mahoraga.busy(g):true;
 if(w.id==="holy_sanctuary"&&R.holy)off=true;if(w.id==="shadow_splitter"&&R.clones)off=true;
 if(w.id==="void_executioner"&&(R.vd||R.vs.length))off=true;if(w.id==="taring_kelam"&&R.fang)off=true;if(w.id==="panji_fajar"&&R.dawn)off=true;if(w.id==="world_eater"&&R.tree)off=true;if(w.id==="infernal_apocalypse"&&R.inf)off=true;if(w.id==="ea"&&window.__eaMech&&window.__eaMech.vortex)off=true;
 btn.classList.toggle("off",off);
 if(lastLbl!==w.short){lastLbl=w.short;btn.querySelector(".al").textContent=w.short}}
/* ---------- UI: Weapon Collection ---------- */
function initCollection(){
 const title=document.getElementById("screen-title"),after=document.getElementById("screen-shop"),row=title&&title.querySelector(".cx-row");
 if(!title||!after||!row)return;
 const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
 const bOpen=el("button","btn ghost","Weapon Collection");bOpen.id="btn-weapons";row.after(bOpen);
 const root=el("section","screen hidden");root.id="screen-weapons";root.setAttribute("role","dialog");root.setAttribute("aria-label","Weapon Collection");after.after(root);
 const card=el("div","card shop-card"),sub=el("p","sub"),tabs=el("div","wk-tabs"),list=el("div"),msg=el("div","shop-msg"),back=el("button","btn ghost","Kembali");
  card.append(el("h2",null,"Weapon Collection"),sub,tabs,list,msg,back);root.replaceChildren(card);
 let cls="assassin",mt=0;
 const say2=(t,bad)=>{msg.textContent=t;msg.className="shop-msg"+(bad?" bad":"");clearTimeout(mt);mt=setTimeout(()=>{msg.textContent=""},2600)};
 function render(){
  const n=WEAPONS.filter(w=>owns(w.id)).length;
  sub.textContent=`Legendary ${n} / ${WEAPONS.length} dimiliki · 1 senjata per hero`;
  tabs.replaceChildren(...CLS.map(c=>{const b=el("button","btn ghost"+(c===cls?" on":""),CLN[c]);b.onclick=()=>{cls=c;render()};return b}));
  list.replaceChildren();
  for(const w of WEAPONS.filter(x=>x.cls===cls)){
   const own=owns(w.id),eq=eqFor(cls)===w;
   const it=el("div","skin"+(eq?" eq":""));if(!own)it.style.opacity=".75";
   const ic=el("div","wk-ic");ic.innerHTML=`<svg viewBox="0 0 24 24" width="96" height="96" aria-hidden="true">${own?w.svg:'<g opacity=".35">'+w.svg+"</g>"}</svg>`;
   const info=el("div");
   info.append(el("div","skin-n",w.name),el("div","skin-d",w.desc));
   for(const s of w.stats)info.append(el("div","wk-st",s));
   info.append(el("span","tag "+(eq?"use":own?"own":"lock"),eq?"DIPAKAI":own?"DIMILIKI":"TERKUNCI"));
   if(own){const b=el("button","btn"+(eq?" ghost":""),eq?"Lepas (Unequip)":"Pakai (Equip)");
    b.onclick=()=>{if(eq){S.equipped[cls]=null;say2(`${w.name} dilepas.`)}else{S.equipped[cls]=w.id;say2(`${w.name} dipakai.`)}save();render()};info.append(b)}
   else{const wl=window.__wallet,P=w.price||window.__weapons.price,b=el("button","btn",`Beli · ${P} Gold`);
    b.onclick=()=>{if(!wl||wl.get()<P){say2("Gold tidak cukup.",1);return}wl.set(wl.get()-P);S.owned[w.id]=1;save();say2(`${w.name} dibeli!`);render()};
    info.append(el("div","wk-st","Dapatkan lewat Card Gacha (pity 30) atau beli."),b)}
   it.append(ic,info);list.append(it)}}
 const open=()=>{title.classList.add("hidden");root.classList.remove("hidden");render()};
 const close=()=>{root.classList.add("hidden");title.classList.remove("hidden")};
 bOpen.onclick=open;back.onclick=close;
 document.addEventListener("keydown",e=>{if(e.code==="Escape"&&!root.classList.contains("hidden"))close()})}
/* ---------- init ---------- */
function init(g){
 G=g;
 const st=document.createElement("style");st.id="weapons-css";st.textContent=
 "#a-weapon{--c:#ffc83d}#actions.t #a-weapon{width:54px;height:54px;right:calc(max(18px,env(safe-area-inset-right)) + 12px);bottom:calc(max(26px,env(safe-area-inset-bottom)) + 250px)}"+
 ".wk-ic{width:96px;height:96px;background:radial-gradient(circle at 50% 70%,var(--plum-hi),var(--void));box-shadow:0 0 0 2px var(--void)}"+
 ".wk-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:6px}.wk-tabs .btn{flex:1 1 28%;margin-top:6px;padding:10px 4px;font-size:12px}.wk-tabs .btn.on{background:var(--gold);color:var(--void)}"+
 ".wk-st{font-size:11px;line-height:1.5;opacity:.9;margin:3px 0}.wk-test{margin-top:12px;font-size:11px;opacity:.8;display:flex;gap:8px;align-items:center;text-align:left;cursor:pointer}.wk-test input{width:20px;height:20px;accent-color:var(--gold);flex:none}";
 document.head.appendChild(st);
 btn=initHud();
 g.nearestHero=function(x,y){let s=null,i=1/0;for(const a of this.heroes){if(a.dead||a.__void)continue;const o=D(x,y,a.x,a.y);if(o<i){i=o;s=a}}return s};
 const od=g.damageEnemy.bind(g);
 g.damageEnemy=function(t,e,s,...r){
  if(t&&e){
   const dm=R.dom;if(dm&&e===dm.h&&t===dm.t)s*=dm.boss?CFG.domain.bossAtk:CFG.domain.atk;
   if(t.__fz&&t.__fz.t>0&&g.heroes.includes(e))s*=CFG.frost.shatter}
  return od(t,e,s,...r)};
 const fd=g.fx.draw.bind(g.fx);g.fx.draw=function(c){fd(c);try{draw(c)}catch(e){console.warn("[Weapons] draw",e)}};
 if(window.__tag){const or=window.__tag.reset;window.__tag.reset=function(...a){try{resetRun()}catch(e){}return or&&or.apply(this,a)}}
 g.events.on("waveStart",()=>{R.wave={}});
 g.events.on("bossDie",()=>{try{clearNew()}catch(e){}});
 document.addEventListener("keydown",e=>{if(e.code==="KeyR"&&!e.repeat&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||""))cast()});
 let last=performance.now();
 const loop=now=>{requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;
  try{if(g.state==="playing"&&g.chain.run<=0)tick(dt);updateBtn()}catch(e){console.warn("[Weapons] tick",e)}};
 requestAnimationFrame(loop);
 initCollection()}
const oi=window.__initTag;
window.__initTag=function(g){if(oi)oi(g);try{init(g)}catch(e){console.error("[Weapons] init gagal",e)}};
/* Town Hub Phase 3: handle runtime (hanya ekspor; logika tidak diubah) */
window.__weaponsRt={bind(g){G=g},cast,tick,draw,reset:resetRun,R,active(){return!!(R.clones||R.dom||R.cata.length||R.holy||R.res||R.vd||R.vs.length||R.vk.length||R.tree||R.inf||R.fang||R.dawn||R.tears.length||(G&&G.enemies.some(e=>e.__rend)))}};
})();
});

/* >>> blok #31 [mahoraga-summon] */
HC.add(31,"mahoraga-summon",function(){
/* ===== RESURRECTION STAFF — PASIF RESURRECTION + AKTIF MAHORAGA SUMMON (modul mandiri) =====
   Pasif : bila hero tewas (staff terpasang di Healer), sigil 2 dtk lalu bangkit 60% HP, kebal 3 dtk; 1x per run (reset tiap run baru);
           hero terakhir bangkit instan; Phoenix Feather punya jatah sendiri dan didahulukan.
   Aktif : Mahoraga (15 dtk, cooldown 45 dtk): 3.0 x ATK Healer x skala level tiap 0,8 dtk (x0,7 ke boss), tebasan busur hingga 3 musuh,
           HP 240 x skala HP level, DEF 6. Damage memakai penyerang semu (tanpa efek pet/kartu on-hit/Chain gauge).
   Hook: Resurrection Staff (modul weapons), enemy.update/fire/charge (target & damage ke Mahoraga). */
(()=>{
"use strict";
/* ===== MAHORAGA — rendering core (pixel art prosedural, pola sama dengan boss-visuals game) ===== */
const SC=2,W=112*SC,H=112*SC,OX=56*SC,OY=96*SC;   /* HD: sprite di-rasterisasi 2x lebih rapat (koordinat tetap satuan piksel dunia) */
const mk=()=>{const c=document.createElement("canvas");c.width=W;c.height=H;return c};
const A=mk(),O=mk(),T1=mk(),X=A.getContext("2d",{willReadFrequently:true}),XO=O.getContext("2d"),XT=T1.getContext("2d");
X.imageSmoothingEnabled=XO.imageSmoothingEnabled=XT.imageSmoothingEnabled=false;
const R=Math.round,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,TAU=Math.PI*2;
const ease=k=>k*k*(3-2*k),easeIn=k=>k*k,easeOut=k=>1-(1-k)*(1-k);
const hash=(x,y)=>{let h=(x*374761393+y*668265263)^(x<<13);h=(h^(h>>>7))*1274126177;return((h^(h>>>15))>>>0)/4294967295};
const C={sk:"#ece7d6",sk2:"#c3bda6",sk3:"#8f8a78",ash:"#4a4658",ash2:"#2a2736",cl:"#1f4a44",cl2:"#2f7a66",cl3:"#12302c",
 gd:"#ffd86b",gd2:"#b8891e",gd3:"#fff2a8",jd:"#7dffa8",jd2:"#3fbf7a",jd3:"#1c5b45",bl:"#e6efe9",bl2:"#a9bbb2",eye:"#c8ffe0",dk:"#0b1512",bone:"#f4efe0"};
const rc=(x,y,w,h,c)=>{const a=R(x*SC),b=R(y*SC),w2=R((x+w)*SC)-a,h2=R((y+h)*SC)-b;if(w2<=0||h2<=0)return;X.fillStyle=c;X.fillRect(OX+a,OY+b,w2,h2)};
const hf=(rx,ry,d)=>{const k=Math.sqrt(Math.max(0,1-d*d/((ry+.6)*(ry+.6))));return R(rx*k+.2)};
const el=(cx,cy,rx,ry,c)=>{X.fillStyle=c;const Rx=rx*SC+.2,Ry=ry*SC+.2,CX=OX+cx*SC,CY=OY+cy*SC;for(let yy=Math.ceil(CY-Ry);yy<=Math.floor(CY+Ry-.01);yy++){const d=(yy+.5-CY)/Ry,h=Rx*Math.sqrt(Math.max(0,1-d*d)),l=R(CX-h),w=R(CX+h)-l;if(w>0)X.fillRect(l,yy,w,1)}};
const spike=(x,by,h,w,c,dir)=>{dir=dir||0;for(let i=0;i<h*SC;i++){const u=i/SC,hw=(w/2)*(1-u/h)+.15;rc(x-hw+dir*u,by-u-1/SC,hw*2+.5,1/SC,c)}};
const ln=(x1,y1,x2,y2,th,c)=>{const n=Math.max(1,R(Math.max(Math.abs(x2-x1),Math.abs(y2-y1))*SC));for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n,y=y1+(y2-y1)*i/n;rc(x-th/2,y-th/2,th,th,c)}};
const ring=(cx,cy,r,c,a0,a1)=>{a0=a0||0;a1=a1===undefined?TAU:a1;const n=Math.max(24,R(r*7*SC));for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n;rc(cx+Math.cos(a)*r-.5,cy+Math.sin(a)*r-.5,1,1,c)}};

/* ---- Roda Adaptasi (halo 8 jari-jari emas) ---- */
function wheel(cx,cy,phi,sc,al){
 X.globalAlpha=al===undefined?1:al;
 ring(cx,cy,8*sc,C.gd2);ring(cx,cy,7*sc,C.gd);
 for(let i=0;i<8;i++){const a=phi+i*TAU/8,c=Math.cos(a),s=Math.sin(a);
  ln(cx+c*2,cy+s*2,cx+c*7*sc,cy+s*7*sc,1,i%2?C.gd:C.gd3);
  el(cx+c*9.5*sc,cy+s*9.5*sc,1,1,C.gd3)}
 el(cx,cy,2,2,C.gd2);rc(cx-1,cy-1,2,2,C.gd3);
 X.globalAlpha=1}
/* ---- pedang eksekusi ---- */
function sword(hx,hy,th,al){
 X.globalAlpha=al===undefined?1:al;
 const L=30,c=Math.cos(th),s=Math.sin(th),ex=hx+c*L,ey=hy+s*L;
 ln(hx-c*5,hy-s*5,hx,hy,2,C.ash2);                    /* gagang */
 ln(hx+c*1-s*3,hy+s*1+c*3,hx+c*1+s*3,hy+s*1-c*3,1,C.gd);rc(hx+c*1-1,hy+s*1-1,2,2,C.gd2); /* pelindung */
 ln(hx+c*3,hy+s*3,ex,ey,5,C.bl2);ln(hx+c*3,hy+s*3,ex,ey,3,C.bl);   /* bilah */
 ln(hx+c*3-s*1,hy+s*3+c*1,ex-s*1,ey+c*1,1,C.jd);       /* tepi jade */
 spike(0,0,0,0,C.bl);rc(ex-1,ey-1,3,3,C.bl);rc(ex+c*2,ey+s*2,2,2,C.jd);
 X.globalAlpha=1;return[ex,ey]}

/* ---- tubuh ---- */
function body(P){
 const t=P.t;let bob=Math.round(Math.sin(t*3)*.8),lean=0,wphi=t*.5,th=-1.15,hand=[19,-31],lgA=0,lgB=0,flinch=0,trail=null,wa=1,swa=1,sink=0;
 const an=P.anim,u=P.u;
 if(an==="walk"){const ph=t*9;bob=-Math.round(Math.abs(Math.sin(ph))*1.4);lgA=Math.sin(ph)*3;lgB=-lgA;th=-1.0+Math.sin(ph)*.12;lean=1}
 if(an==="attack"){
  if(u<.32){const k=ease(u/.32);th=lerp(-1.15,-2.55,k);hand=[lerp(19,5,k),lerp(-31,-52,k)];lean=-2*k}
  else if(u<.5){const k=(u-.32)/.18;th=lerp(-2.55,.55,easeIn(k));hand=[lerp(5,25,k),lerp(-52,-22,k)];lean=lerp(-2,4,k);trail={k,th0:-2.55};
   wphi+=Math.PI/4*ease(k)}
  else{const k=ease((u-.5)/.5);th=lerp(.55,-1.15,k);hand=[lerp(25,19,k),lerp(-22,-31,k)];lean=lerp(4,0,k);wphi+=Math.PI/4}}
 if(an==="adapt"){const k=ease(cl(u/.55,0,1));wphi+=Math.PI/4*k;flinch=u<.3?1:0;lean=-flinch}
 if(an==="summon"){wa=1;swa=1;th=-1.15;lean=0}
 if(an==="death"){const k=u;sink=R(easeIn(k)*10);lean=-R(k*4);th=lerp(-1.15,1.25,easeIn(cl(k*1.6,0,1)));hand=[lerp(19,22,k),lerp(-31,-14,k)];swa=1-cl((k-.55)/.3,0,1)}
 bob+=sink;
 const o=lean,sw=Math.sin(t*3.4)*1.6;
 /* kain compang-camping di belakang */
 for(let y=-36;y<=-8;y++){const k=(y+36)/28;rc(-11+o-k*8-sw*k,y+bob,5+k*3,1,(y&3)?C.cl3:C.cl)}
 for(let i=0;i<3;i++){const bx=-19+o-sw+i*3;rc(bx,-9+bob,2,5+(i%2)*3,C.cl3);rc(bx,-9+bob,1,5+(i%2)*3,C.cl)}
 /* kaki */
 rc(-9+lgA+o*.5,-19,7,16,C.sk2);rc(1+lgB+o*.5,-19,7,16,C.sk);
 rc(-9+lgA+o*.5,-19,2,16,C.sk3);rc(5+lgB+o*.5,-19,2,16,C.sk2);
 rc(-10+lgA+o*.5,-4,9,4,C.sk3);rc(0+lgB+o*.5,-4,9,4,C.sk3);rc(-10+lgA+o*.5,-4,9,1,C.ash);rc(0+lgB+o*.5,-4,9,1,C.ash);
 for(const lx of[-5+lgA,4+lgB])rc(lx+o*.5,-12,1,5,C.ash);
 /* cawat kain + sabuk emas */
 rc(-11+o,-26+bob,22,10,C.cl);rc(-11+o,-26+bob,22,2,C.gd2);rc(-2+o,-26+bob,4,3,C.gd);
 for(let i=0;i<6;i++){const hx=-10+i*4;rc(hx+o,-17+bob,3,3+((i*5)%3),C.cl);rc(hx+o,-17+bob,1,3,C.cl2)}
 /* torso */
 for(let y=-39;y<=-26;y++){const k=(y+39)/13,w=R(14-k*5);rc(-w+o,y+bob,w*2,1,(y&1)?C.sk:C.sk)}
 rc(-12+o,-37+bob,2,10,C.sk2);rc(10+o,-37+bob,2,10,C.sk2);rc(-6+o,-30+bob,12,1,C.sk2);
 rc(-6+o,-37+bob,5,4,C.bone);rc(1+o,-37+bob,5,4,C.bone);       /* dada */
 rc(-1+o,-33+bob,2,7,C.sk3);for(let y=-32;y<=-27;y+=2)rc(-5+o,y+bob,10,1,C.sk3);
 ln(-8+o,-38+bob,6+o,-28+bob,1,C.ash);ln(-3+o,-38+bob,9+o,-30+bob,1,C.ash);ln(-9+o,-33+bob,1+o,-27+bob,1,C.ash);   /* tanda abu */
 /* bahu & lengan belakang */
 el(-14+o,-38+bob,5,4,C.sk);spike(-16+o,-41+bob,5,4,C.bone,-.3);
 ln(-14+o,-37+bob,-19+o+(flinch?2:0),-28+bob,8,C.sk2);ln(-19+o,-28+bob,-18+o,-20+bob,6,C.sk);rc(-22+o,-33+bob,2,6,C.sk3);el(-18+o,-17+bob,3,3,C.sk3);rc(-21+o,-19+bob,6,1,C.ash);
 /* kepala: topeng tulang, empat mata jade */
 const hx=2+o,hy=-44+bob;
 ln(hx-2,hy-6,hx-9,hy-12,2,C.bone);ln(hx-9,hy-12,hx-12,hy-17,2,C.bone);rc(hx-12,hy-18,1,2,C.bone);     /* tanduk belakang */
 ln(hx+4,hy-6,hx+9,hy-12,2,C.bone);ln(hx+9,hy-12,hx+10,hy-17,2,C.bone);
 rc(hx-3,hy+4,6,3,C.sk3);                                                                   /* leher */
 el(hx,hy,6,7,C.bone);rc(hx-6,hy+2,12,5,C.sk2);rc(hx-4,hy+4,9,4,C.sk3);                       /* tengkorak + rahang */
 for(let i=0;i<5;i++)rc(hx-4+i*2,hy+5,1,2,C.bone);                                           /* gigi */
 rc(hx-1,hy-5,2,11,C.sk3);                                                                   /* alur topeng */
 rc(hx-4,hy-2,3,1,C.eye);rc(hx+1,hy-2,3,1,C.eye);rc(hx-3,hy,2,1,C.jd);rc(hx+1,hy,2,1,C.jd);   /* 4 mata */
 rc(hx-4,hy-3,3,1,C.ash);rc(hx+1,hy-3,3,1,C.ash);
 /* bahu & lengan depan memegang pedang */
 el(14+o,-38+bob,5,4,C.sk);spike(16+o,-41+bob,5,4,C.bone,.3);
 const hxp=hand[0]+o,hyp=hand[1]+bob;
 ln(14+o,-37+bob,(14+o+hxp)/2+1,(-37+bob+hyp)/2+2,8,C.sk);ln((14+o+hxp)/2+1,(-37+bob+hyp)/2+2,hxp,hyp,6,C.sk2);
 el(hxp,hyp,3,3,C.sk);rc(hxp-3,hyp-4,6,1,C.ash);
 let tip=null;if(swa>0)tip=sword(hxp,hyp,th,swa);
 return{wphi,bob,o,th,hand:[hxp,hyp],trail,tip,hx,hy}}

function glowFor(P,b){
 const f=.5+.5*Math.sin(P.t*4),a=[{x:b.o,y:-30,r:44,rgb:"125,255,168",a:.16+.08*f},{x:b.o,y:-62+b.bob,r:18,rgb:"255,216,107",a:.3+.12*f}];
 if(P.anim==="attack"&&P.u>.3&&P.u<.7)a.push({x:b.o+12,y:-34,r:40,rgb:"200,255,225",a:.35});
 if(P.anim==="adapt")a.push({x:b.o,y:-62,r:30,rgb:"255,216,107",a:.6*(1-P.u)});
 return a}

function render(P){
 X.globalAlpha=1;X.clearRect(0,0,W,H);
 const an=P.anim,u=P.u;
 let b;
 if(an==="summon"){
  /* roda turun dulu, lalu tubuh terbentuk dari kaki ke atas */
  const k=cl(u/.38,0,1),ry=R(lerp(-52,0,easeOut(k)));
  X.save();X.beginPath();const rev=cl((u-.2)/.55,0,1);X.rect(0,OY-R(rev*70*SC)-SC,W,R(rev*70*SC)+2*SC);X.clip();
  b=body(P);X.restore();
  wheel(b.o+2,-62+b.bob+ry*(1-rev)+0,b.wphi*(2-rev)*1,1,cl(u/.3,0,1)*cl(.4+rev,0,1));
 }
 else if(an==="death"){
  b=body(P);
  const k=u;if(k<.22)wheel(b.o+2,-62+b.bob,b.wphi,1,1-k/.4);
  else{ /* roda pecah: 8 pecahan emas melesat */
   const e=(k-.22)/.78;for(let i=0;i<8;i++){const a=i*TAU/8+.3,d=e*34,x=b.o+2+Math.cos(a)*(8+d),y=-62+b.bob-e*10+Math.sin(a)*(8+d*.7)+e*e*22;
    X.globalAlpha=1-e;rc(x-1,y-1,3,3,i%2?C.gd:C.gd3);rc(x,y,1,1,C.gd2);X.globalAlpha=1}}
  /* disolusi: dari kepala ke kaki, jadi kelopak jade */
  const front=cl((k-.18)/.7,0,1.2)*80;
  const id=X.getImageData(0,0,W,H),d=id.data;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4+3;if(!d[i])continue;
   const ny=(y/SC-(OY/SC-60+R(k*10)));if(ny<front-hash(x>>1,y>>1)*22)d[i]=0}
  X.putImageData(id,0,0);
  for(let i=0;i<26;i++){const seed=hash(i,7),sx=(seed-.5)*34,rise=(k*(36+seed*30)+i*3)%60,al=cl(1-(k-.1)*.7,0,1)*(k>.15?1:0);
   if(!al)continue;X.globalAlpha=al*(1-rise/70);rc(sx+Math.sin(k*8+i)*3,-8-rise-(seed*10),i%3?1:2,i%3?1:2,i%2?C.jd:C.bone);X.globalAlpha=1}
 }
 else{b=body(P);wheel(b.o+2,-62+b.bob,b.wphi,1,1)}
 /* tebasan */
 if(an==="attack"&&b&&b.trail){const k=b.trail.k,th0=b.trail.th0,thn=b.th,cx=b.hand[0],cy=b.hand[1];
  for(let j=0;j<=8;j++){const a=lerp(th0,thn,j/8),rr=30,al=j/8*.9*(1-Math.max(0,(P.u-.42)*8));if(al<=0)continue;
   X.globalAlpha=cl(al,0,1);const px=cx+Math.cos(a)*rr,py=cy+Math.sin(a)*rr;rc(px-1,py-1,3,3,j>5?C.bl:C.jd);rc(px,py,1,1,C.jd2)}X.globalAlpha=1}
 if(an==="attack"&&P.u>.44&&P.u<.62&&b){const k=(P.u-.44)/.18;for(let i=0;i<6;i++){const a=-.6+i*.35,d=4+k*14;X.globalAlpha=1-k;rc(b.hand[0]+22+Math.cos(a)*d,b.hand[1]+12+Math.sin(a)*d,2,2,i%2?C.jd:C.bl)}X.globalAlpha=1}
 X.globalAlpha=1;
 /* HD: rim light atas-kiri + bayangan bawah-kanan + gradasi vertikal, lalu outline tipis 8 arah */
 X.save();
 for(const[sx,sy,col]of[[SC,SC,"rgba(236,255,244,.55)"],[-SC,-SC,"rgba(4,16,14,.5)"]]){
  XT.globalCompositeOperation="source-over";XT.clearRect(0,0,W,H);XT.drawImage(A,0,0);
  XT.globalCompositeOperation="destination-out";XT.drawImage(A,sx,sy);XT.drawImage(A,sx*.5,sy*.5);
  XT.globalCompositeOperation="source-in";XT.fillStyle=col;XT.fillRect(0,0,W,H);
  X.globalCompositeOperation="source-atop";X.drawImage(T1,0,0)}
 const gr=X.createLinearGradient(0,OY-70*SC,0,OY);gr.addColorStop(0,"rgba(255,255,255,.10)");gr.addColorStop(1,"rgba(0,8,16,.22)");
 X.globalCompositeOperation="source-atop";X.fillStyle=gr;X.fillRect(0,0,W,H);X.restore();X.globalCompositeOperation="source-over";
 XO.globalCompositeOperation="source-over";XO.clearRect(0,0,W,H);
 for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]])XO.drawImage(A,dx,dy);
 XO.globalCompositeOperation="source-in";XO.fillStyle="#04100c";XO.fillRect(0,0,W,H);
 XO.globalCompositeOperation="source-over";XO.drawImage(A,0,0);
 return glowFor(P,b||{o:0,bob:0})}
function blit(c,x,y,right,gl,alpha){
 c.save();c.globalAlpha=alpha===undefined?1:alpha;c.translate(R(x),R(y));if(!right)c.scale(-1,1);
 if(gl){c.globalCompositeOperation="lighter";for(const o of gl){const g=c.createRadialGradient(o.x,o.y,1,o.x,o.y,o.r);g.addColorStop(0,"rgba("+o.rgb+","+o.a+")");g.addColorStop(1,"rgba("+o.rgb+",0)");c.fillStyle=g;c.fillRect(o.x-o.r,o.y-o.r,o.r*2,o.r*2)}c.globalCompositeOperation="source-over"}
 const kk=c.getTransform?c.getTransform().a:1;c.imageSmoothingEnabled=kk<1.5;c.drawImage(O,-OX/SC,-OY/SC,W/SC,H/SC);c.restore()}
const ANIMS={idle:{n:6,fps:6,loop:true,label:"Idle"},walk:{n:6,fps:10,loop:true,label:"Walk"},attack:{n:8,fps:14,loop:false,label:"Attack"},adapt:{n:4,fps:8,loop:false,label:"Adaptasi"},summon:{n:10,fps:9,loop:false,label:"Summon"},death:{n:10,fps:9,loop:false,label:"Dismiss / Death"}};
function pose(an,i,n,tt){return{anim:an,t:tt,u:n>1?i/(n-1):0}}

/* ================= LOGIKA GAME ================= */
const CFG={cd:45,dur:15,mult:3.0,every:.8,reach:32,arc:2.4,maxHit:3,boss:.7,hp:240,def:6,speed:70,leash:48,engage:120,castT:.4,spawnT:.9,spawnAnim:1.1,deathAnim:1.1,perBoss:2,r:7,
 atkAnim:.57,hitAt:.44,adaptStep:.06,adaptMax:5,
 res:{chan:2,hp:.6,inv:3}};
let G=null,T=0,M=null,RS={used:false,pend:[],chan:null,fx:[]};
const D=(a,b,c,d)=>Math.hypot(a-c,b-d),ANG=(x1,y1,x2,y2)=>Math.atan2(y2-y1,x2-x1);
const att={id:"mahoraga",name:"Mahoraga",atk:0,st:{},x:0,y:0,r:7,data:{color:"#7dffa8"}};
const W_=()=>window.__weapons;
const hasStaff=()=>{const w=W_();try{const e=w&&w.equipped("healer");return!!(e&&e.id==="resurrection_staff")}catch{return false}};
const live=()=>G.enemies.filter(e=>e.targetable&&!e.remove&&e.state!=="dying"&&e.hp>0);
const healer=()=>G.heroes.find(h=>h.id==="healer")||null;
const solid=(x,y)=>{try{return G.map.isSolidAtPixel(x,y)}catch{return false}};
const dmgf=(atk,def,m)=>Math.max(1,Math.round(atk*m*(100/(100+def*4))*(.92+Math.random()*.16)));
const note=t=>{try{G.notify(t)}catch{}};
function withoutChain(fn){ /* serangan summon tidak mengisi gauge Chain */
 const c=G.chain,own=Object.prototype.hasOwnProperty.call(c,"add"),old=c.add;c.add=()=>{};
 try{fn()}finally{if(own)c.add=old;else delete c.add}}

/* ---------- Mahoraga ---------- */
function cast(g,h,w){
 G=g;
 if(M){note("Mahoraga masih aktif");return false}
 if(!live().length){note("Tidak ada musuh");return false}
 const rt=W_()&&W_().runtime&&W_().runtime(),bossUp=g.enemies.some(e=>e.isBoss&&e.targetable);
 if(bossUp&&rt&&(rt.boss.maho||0)>=CFG.perBoss){note("Mahoraga: batas boss tercapai");return false}
 if(bossUp&&rt)rt.boss.maho=(rt.boss.maho||0)+1;
 const sc=g.waves.scale,f=h.faceRight?1:-1;let x=h.x+16*f,y=h.y+4;if(solid(x,y)){x=h.x;y=h.y}
 M={x,y,r:CFG.r,dead:false,hp:Math.round(CFG.hp*sc.hp),maxHp:Math.round(CFG.hp*sc.hp),def:CFG.def,face:h.faceRight,owner:h,
  state:"spawn",age:0,life:CFG.dur,cd:0,au:0,hitDone:true,tgt:null,adapt:{e:null,n:0},flash:0,du:0,moving:false,tick:0};
 h.castT=CFG.castT;h.flash=.6;
 g.fx.damageNumber(h.x,h.y-30,"MAHORAGA!","#7dffa8",true);
 g.fx.ring(x,y,"#7dffa8",30,.5);g.fx.burst(x,y-6,"#7dffa8",10);g.fx.burst(x,y-6,"#fff2a8",6);
 return true}
const busy=g=>!!M;
function dismiss(msg){if(!M||M.state==="death")return;M.state="death";M.du=0;M.hitDone=true;if(msg)G.fx.damageNumber(M.x,M.y-52,msg,"#ffd86b",true)}
function hurt(dmg){
 if(!M||M.state==="spawn"||M.state==="death")return false;
 M.hp-=dmg;M.flash=.3;G.fx.damageNumber(M.x+(Math.random()*6-3),M.y-50,String(dmg),"#ffb0b0");
 if(M.hp<=0){M.hp=0;dismiss("DISMISSED")}return true}
/* ----- hook musuh: target / serangan lingkaran / charge ----- */
function target(g,en){
 const h=g.nearestHero(en.x,en.y);
 if(!M||M.state==="spawn"||M.state==="death"||M.hp<=0)return h;
 const dm=D(en.x,en.y,M.x,M.y);if(!h)return M;
 return dm+6<D(en.x,en.y,h.x,h.y)?M:h}
function circle(en,te,mult){
 if(!M||M.state==="spawn"||M.state==="death")return;
 if(D(M.x,M.y,te.x,te.y)<=te.r+M.r)hurt(dmgf(en.atk,M.def,mult))}
function charge(en){
 if(!M||M.state==="spawn"||M.state==="death")return false;
 if(D(en.x,en.y,M.x,M.y)<=en.r+M.r+2){hurt(dmgf(en.atk,M.def,1.3));return true}return false}

function sweep(g,tg){
 const o=M.owner,sc=g.waves.scale;att.atk=Math.max(1,(o.atk||9)*sc.atk);att.x=M.x;att.y=M.y;
 const a0=ANG(M.x,M.y,tg.x,tg.y),hits=[tg];
 for(const e of live()){if(e===tg||hits.length>=CFG.maxHit)continue;
  if(D(M.x,M.y,e.x,e.y)>CFG.reach+e.r)continue;
  let da=ANG(M.x,M.y,e.x,e.y)-a0;while(da>Math.PI)da-=6.2832;while(da<-Math.PI)da+=6.2832;
  if(Math.abs(da)<=CFG.arc/2)hits.push(e)}
 const ad=M.adapt;if(ad.e!==tg){ad.e=tg;ad.n=0}
 const am=1+CFG.adaptStep*ad.n;
 withoutChain(()=>{for(const e of hits)g.damageEnemy(e,att,CFG.mult*am*(e.isBoss?CFG.boss:1),60,ANG(M.x,M.y,e.x,e.y))});
 for(const e of hits)g.fx.slash(e.x,e.y-6,ANG(M.x,M.y,e.x,e.y),18,2.6,"#7dffa8",3);
 if(ad.n<CFG.adaptMax){ad.n++;g.fx.ring(M.x,M.y-62,"#ffd86b",12,.25);g.fx.burst(M.x,M.y-62,"#ffd86b",3);
  if(ad.n===CFG.adaptMax)g.fx.damageNumber(M.x,M.y-70,"ADAPT MAX","#ffd86b",true)}
 g.camera.shake(1,.08)}
function aiTick(g,dt){
 const o=M.owner;let tg=null;
 const bs=live().find(e=>e.isBoss&&D(M.x,M.y,e.x,e.y)<=CFG.engage);
 tg=bs||null;if(!tg){let d=CFG.engage;for(const e of live()){const k=D(M.x,M.y,e.x,e.y);if(k<d){d=k;tg=e}}}
 M.moving=false;M.cd=Math.max(0,M.cd-dt);
 const step=(a,sp)=>{const nx=M.x+Math.cos(a)*sp*dt,ny=M.y+Math.sin(a)*sp*dt;
  if(!solid(nx,M.y))M.x=nx;if(!solid(M.x,ny))M.y=ny;M.moving=true};
 if(M.state==="attack"){
  M.au+=dt/CFG.atkAnim;
  if(!M.hitDone&&M.au>=CFG.hitAt){M.hitDone=true;const t2=(M.tgt&&!M.tgt.remove&&M.tgt.hp>0)?M.tgt:tg;if(t2)sweep(g,t2)}
  if(M.au>=1){M.state="idle";M.cd=Math.max(0,CFG.every-CFG.atkAnim)}
  return}
 if(tg){
  M.face=tg.x>=M.x;const d=D(M.x,M.y,tg.x,tg.y);
  if(d>CFG.reach*.8+tg.r*.3)step(ANG(M.x,M.y,tg.x,tg.y),CFG.speed);
  if(d<=CFG.reach+tg.r&&M.cd<=0){M.state="attack";M.au=0;M.hitDone=false;M.tgt=tg}
  else M.state=M.moving?"walk":"idle"}
 else{
  const d=D(M.x,M.y,o.x,o.y);
  if(d>CFG.leash)step(ANG(M.x,M.y,o.x,o.y),CFG.speed*(d>CFG.leash*3?1.8:1));
  M.state=M.moving?"walk":"idle";if(M.moving)M.face=o.x>=M.x}}

/* ---------- Resurrection (pasif) ---------- */
function onDown(h){
 if(!G||!hasStaff()||RS.used||RS.chan)return;
 if(!RS.pend.some(p=>p.h===h))RS.pend.push({h,t:.05})}
function revive(h,instant){
 h.dead=false;h.hp=Math.max(1,Math.round(h.maxHp*CFG.res.hp));h.invuln=Math.max(h.invuln||0,CFG.res.inv);
 if(G.stats&&G.stats.ko>0)G.stats.ko--;if(h.ai&&h.ai.reset)h.ai.reset();
 RS.used=true;RS.chan=null;if(G.endTimer>0&&!G.heroes.every(x=>x.dead))G.endTimer=0;
 G.fx.ring(h.x,h.y,"#fff2a8",34,.6);G.fx.ring(h.x,h.y,"#7dffa8",22,.5);G.fx.burst(h.x,h.y-8,"#fff2a8",18);G.fx.burst(h.x,h.y-8,"#7dffa8",10);G.camera.shake(2,.25);
 G.fx.damageNumber(h.x,h.y-30,"BANGKIT!","#fff2a8",true);
 RS.fx.push({x:h.x,y:h.y,t:0})}
function resTick(g,dt){
 for(let i=RS.pend.length-1;i>=0;i--){const p=RS.pend[i];p.t-=dt;if(p.t>0)continue;RS.pend.splice(i,1);
  const h=p.h;if(!h.dead||RS.used||RS.chan||!hasStaff())continue;          /* sudah dihidupkan sumber lain (mis. Phoenix Feather) */
  if(g.heroes.every(x=>x.dead))revive(h,true);                                 /* hero terakhir: bangkit instan, run tidak berakhir */
  else{RS.chan={h,T:CFG.res.chan,x:h.x,y:h.y};g.fx.damageNumber(h.x,h.y-30,"RESURRECTION...","#fff2a8",true)}}
 const c=RS.chan;if(!c)return;
 if(!c.h.dead||!hasStaff()){RS.chan=null;return}                               /* dibatalkan: tidak memakai jatah */
 c.T-=dt;
 if(g.heroes.every(x=>x.dead)||c.T<=0)revive(c.h)
 else if(Math.random()<dt*16)g.fx.burst(c.x+(Math.random()-.5)*8,c.y-6,Math.random()<.5?"#fff2a8":"#7dffa8",2)}

/* ---------- tick / draw / reset ---------- */
function tick(dt){
 const g=G;if(!g)return;T+=dt;
 if(g.hitStop>0)return;
 try{resTick(g,dt)}catch(e){console.warn("[Maho] res",e)}
 for(let i=RS.fx.length-1;i>=0;i--){RS.fx[i].t+=dt;if(RS.fx[i].t>1)RS.fx.splice(i,1)}
 if(!M)return;
 M.tick+=dt;M.flash=Math.max(0,M.flash-dt);
 const o=M.owner;
 if(M.state==="spawn"){M.age+=dt;if(M.age>=CFG.spawnT){M.state="idle";M.cd=.15}}
 else if(M.state==="death"){M.du+=dt/CFG.deathAnim;if(M.du>=1){M=null}return}
 else{
  M.life-=dt;
  if(o.dead){dismiss("DISMISSED")}
  else if(M.life<=0){dismiss()}
  else{
   aiTick(g,dt);
   /* peluru musuh yang mengenai Mahoraga */
   for(const p of g.enemyProjectiles.list){if(p.left<=0)continue;
    if(D(p.x,p.y-4,M.x,M.y-14)<=M.r+p.hitR+5){if(hurt(dmgf(p.atk,M.def,p.mult))){p.left=0;g.fx.burst(p.x,p.y-4,p.color,4)}}}}}}
function reset(){M=null;RS={used:false,pend:[],chan:null,fx:[]}}
function drawSigil(c,x,y,k,t,al){
 if(k<=0)return;if(window.__healFx&&window.__healFx.sigil)return window.__healFx.sigil(c,x,y,k,t,al);c.save();c.translate(x,y);c.scale(1,.38);c.globalAlpha=al;
 for(let i=0;i<2;i++){const r=Math.max(.5,(i?16:23)*k),dir=i?-1:1;c.strokeStyle=i?"#fff2a8":"#7dffa8";c.lineWidth=1.2;c.beginPath();c.arc(0,0,r,0,6.2832);c.stroke();
  c.setLineDash([3,3]);c.beginPath();c.arc(0,0,Math.max(.1,r-3),t*dir*.8,t*dir*.8+6);c.stroke();c.setLineDash([])}
 for(let i=0;i<8;i++){const a=t*.6+i*Math.PI/4;c.fillStyle=i%2?"#fff2a8":"#7dffa8";c.fillRect(Math.cos(a)*19*k-1,Math.sin(a)*19*k-1,2,2)}
 c.restore()}
function pillars(c,x,y,k,t,al){if(window.__healFx&&window.__healFx.pillars)return window.__healFx.pillars(c,x,y,k,t,al);c.save();c.globalCompositeOperation="lighter";
 for(let i=0;i<3;i++){const a=i*2.094+t*.5,px=x+Math.cos(a)*17,py=y+Math.sin(a)*6,h=54*k*(.6+.4*Math.sin(t*3+i));
  const gr=c.createLinearGradient(0,py-h,0,py);gr.addColorStop(0,"rgba(255,242,168,0)");gr.addColorStop(1,"rgba(125,255,168,"+(.5*al)+")");c.fillStyle=gr;c.fillRect(px-1,py-h,2,h)}c.restore()}
function draw(c){
 const g=G;if(!g||(g.state!=="playing"&&g.state!=="paused"))return;
 /* sigil + pilar kebangkitan di jenazah */
 const rc_=RS.chan;
 if(rc_){const p=1-rc_.T/CFG.res.chan;drawSigil(c,rc_.x,rc_.y,Math.min(1,p*3),T*3,1);pillars(c,rc_.x,rc_.y,p,T,1);
  c.save();c.globalAlpha=.25+.45*p;c.fillStyle="#fff2a8";c.fillRect(Math.round(rc_.x)-3,Math.round(rc_.y)-58*p,6,58*p);c.restore()}
 for(const f of RS.fx){drawSigil(c,f.x,f.y,1-f.t*.5,T*4,1-f.t)}
 if(!M)return;
 const an=M.state==="spawn"?"summon":M.state==="death"?"death":M.state==="attack"?"attack":M.state==="walk"?"walk":"idle";
 const u=M.state==="spawn"?Math.min(1,M.age/CFG.spawnAnim):M.state==="death"?Math.min(1,M.du):M.state==="attack"?Math.min(1,M.au):0;
 const x=Math.round(M.x),y=Math.round(M.y);
 if(M.state==="spawn"){const k=Math.min(1,M.age/.3);drawSigil(c,x,y,k,T*3,1);pillars(c,x,y,Math.min(1,Math.max(0,(M.age/CFG.spawnAnim-.15)/.4)),T,Math.max(0,1-Math.max(0,(M.age/CFG.spawnAnim-.75)/.25)))}
 if(M.state==="death")drawSigil(c,x,y,Math.min(1,.2+M.du*1.2)*(1-Math.max(0,(M.du-.7)/.3)),T*2,Math.max(0,.8-M.du*.6));
 c.save();c.globalAlpha=.4;c.fillStyle="#000";c.beginPath();c.ellipse(x,y+1,13,4,0,0,6.2832);c.fill();c.restore();
 const P={anim:an,t:T,u};const gl=render(P);
 if(window.__healFx&&window.__healFx.mahoGround)window.__healFx.mahoGround(c,x,y,M,T);
 blit(c,x,y,M.face,gl,1);
 if(window.__healFx&&window.__healFx.mahoSparks)window.__healFx.mahoSparks(c,x,y,M,T);
 if(M.flash>0){c.save();c.globalAlpha=Math.min(.5,M.flash*1.6);c.globalCompositeOperation="lighter";c.drawImage(O,0,0,W,H,x-OX/SC*(M.face?1:-1)-(M.face?0:W/SC),y-OY/SC,W/SC,H/SC);c.restore()}
 if(M.state!=="spawn"&&M.state!=="death"){
  const bw=24,bx=x-bw/2,by=y-79;c.fillStyle="#0b1512";c.fillRect(bx-1,by-1,bw+2,6);
  c.fillStyle="#3a1b1b";c.fillRect(bx,by,bw,3);c.fillStyle="#7dffa8";c.fillRect(bx,by,Math.round(bw*M.hp/M.maxHp),3);
  c.fillStyle="#2a2410";c.fillRect(bx,by+3,bw,1);c.fillStyle="#ffd86b";c.fillRect(bx,by+3,Math.round(bw*Math.max(0,M.life)/CFG.dur),1);
  const n=M.adapt.n;for(let i=0;i<CFG.adaptMax;i++){c.fillStyle=i<n?"#ffd86b":"#3a3320";c.fillRect(bx+i*5,by-3,4,1)}}}
window.__mahoraga={CFG,cast,busy,tick,draw,reset,target,circle,charge,onDown,
 frame(an,i,n,tt){render(pose(an,i,n,tt||0));const cv=document.createElement("canvas");cv.width=W;cv.height=H;cv.getContext("2d").drawImage(O,0,0);return cv},ANIMS,SC,
 init(g){G=g;if(!g.__mahoEv){g.__mahoEv=1;g.events.on("heroDown",onDown);g.events.on("levelStart",()=>{if(M)M=null});g.events.on("state",()=>{if(g.state!=="playing"&&g.state!=="paused"){M=null;RS.chan=null;RS.pend.length=0}})}},
 get active(){return M},get res(){return RS}};
const oi=window.__initTag;window.__initTag=function(g){if(oi)oi(g);try{window.__mahoraga.init(g)}catch(e){console.error("[Mahoraga] init gagal",e)}};

})();
});

/* >>> blok #84 [town-items] */
HC.add(84,"town-items",function(){
/* ===== TOWN HUB — PHASE 49: INVENTORI & ITEM ACQUISITION (9 cara memperoleh item) =====
   INVENTORI : tas GRID 9x5 = 45 slot ala Minecraft (stack maks 64, perlengkapan/senjata 1 per slot; slot terisi digambar sesuai tumpukan, jumlah di pojok, tooltip saat hover), disimpan di localStorage "ht_inventory_v1" (gagal-aman). Tombol 🎒 / tombol B.
               Tab Tas (filter kategori, detail, gunakan, jual) · Pedagang (beli/jual) · Pet (ekspedisi). Wallet memakai window.__wallet (existing).
   CARA MEMPEROLEH ITEM (mekanik quest yang sudah ada DIBIARKAN; ini tambahan umum di luar quest):
    1. MONSTER DROP     : musuh Dungeon (event enemyDie/bossDie) & bandit Raid Town menjatuhkan material/perlengkapan menurut jenis monster.
    2. TREASURE CHEST   : peti interior (sistem interaksi lama) kini berisi loot acak: Gold + material + konsumsi + senjata/perlengkapan. Pulih tiap 15 menit.
    3. FISHING          : di titik pemancing (tombol 🎣 / G): lempar -> tunggu strike -> TAHAN tombol untuk menarik (modul town-fishing): ikan biasa + material ikan (sisik, minyak, mutiara).
    4. ABNORMAL FISHING : ±9% umpan disambar IKAN MONSTER: kalahkan dengan serangan (J) dalam 30 dtk -> material khusus (sisik jurang, taring belut, inti ikan).
    5. MINING           : batu karang (rock_m/rock_l) -> batu, batu bara, besi, tembaga, emas, kristal, mineral langka. Tahan ±2 dtk. Pulih ±70 dtk.
    6. GATHERING        : POHON (tebang, 2,6 dtk; tumbuh lagi ±2 mnt) + tumpukan kayu/tunggul (kayu, getah) + titik hutan: herbal, jamur, bunga, buah beri. Tombol G / tombol aksi.
    7. QUEST            : tiap quest (01–06) yang selesai memberi item & material dari NPC (sekali per quest; quest lama diklaim saat pertama dimuat).
    8. MERCHANT         : beli/jual item di dekat pedagang (NPC "m_*") memakai wallet existing.
    9. PET EXPEDITION   : pet terpasang pergi 60 dtk lalu pulang membawa 2+ material otomatis (bonus per level Bond; opsi otomatis ulang). Tahan reload.
   Perlengkapan/senjata item = koleksi & barang dagangan (belum ada stat/equip baru). Konsumsi memulihkan HP hero di Town.
   API: window.__townItems = { ITEMS, add, remove, count, list, sell, buy, use, dropFor, roll, open, validate, state } */
(()=>{"use strict";
const NV=window.__townNav,NP=window.__townNpc;
if(!NV||!NP||window.__townItems){console.warn("[TownItems] prasyarat tidak lengkap");return}
const EV=()=>window.__townEnv,RD=()=>window.__townRaid,WL=()=>window.__wallet,TCm=()=>window.__townCombat,LF=()=>window.__townLife,IA=()=>window.__townInteract,PT=()=>window.__pets;
const F=Math.floor,R=Math.round,hyp=Math.hypot,rd=Math.random,LSK="ht_inventory_v1",COLS=9,ROWS=5,SLOTS=COLS*ROWS,STACK=64,RANGE=40,CHEST_CD=900000,RESPAWN=70;
/* ---------- DATA ITEM ---------- */
const CAT={mat:"Material",nat:"Alam",fish:"Ikan",mon:"Monster",use:"Konsumsi",gear:"Perlengkapan"};
const RC=["#cfd6c8","#6fd36a","#5aa8ff","#c58cff","#ffc83d"],RN=["Biasa","Tidak Umum","Langka","Epik","Legendaris"];
const I=(n,i,c,r,p,d,x)=>Object.assign({n,i,c,r,p,d},x||{});
const ITEMS={
 stone:I("Batu","\uD83E\uDEA8","mat",0,3,"Batu kasar untuk bangunan."),coal:I("Batu Bara","\u26AB","mat",0,5,"Bahan bakar tungku."),iron_ore:I("Bijih Besi","\uD83D\uDD29","mat",1,8,"Dilebur jadi besi."),
 copper_ore:I("Bijih Tembaga","\uD83D\uDFE0","mat",1,10,"Logam lunak berkilau."),gold_ore:I("Bijih Emas","\uD83D\uDFE1","mat",2,26,"Mengandung emas murni."),crystal:I("Kristal","\uD83D\uDC8E","mat",3,45,"Kristal bening bertenaga."),mineral:I("Mineral Langka","\uD83D\uDD2E","mat",2,30,"Mineral aneh dari dalam batu."),
 fiber:I("Serat Tanaman","\uD83E\uDDF5","mat",0,3,"Serat kuat untuk tali dan kain."),
 wood:I("Kayu","\uD83E\uDEB5","mat",0,4,"Kayu bakar & bahan bangunan."),resin:I("Getah Pohon","\uD83D\uDFE4","mat",1,6,"Lengket, bagus untuk perekat."),
 herb_mint:I("Daun Mint","\uD83C\uDF3F","nat",0,5,"Segar dan harum."),herb_ginger:I("Akar Jahe","\uD83E\uDEDA","nat",0,6,"Menghangatkan badan."),lavender:I("Lavender","\uD83D\uDC9C","nat",1,7,"Menenangkan."),glow_moss:I("Lumut Cahaya","\uD83D\uDFE2","nat",1,9,"Bersinar redup di gelap."),
 red_mushroom:I("Jamur Merah","\uD83C\uDF44","nat",1,8,"Berbintik putih, hati-hati."),ginseng:I("Ginseng Hutan","\uD83C\uDF31","nat",2,14,"Akar penambah tenaga."),fairy_dew:I("Embun Peri","\uD83D\uDCA7","nat",3,20,"Setetes embun ajaib."),
 berry:I("Buah Beri","\uD83E\uDED0","nat",0,4,"Manis dan asam."),mushroom:I("Jamur","\uD83C\uDF44","nat",0,5,"Jamur hutan yang bisa dimakan."),flower:I("Bunga","\uD83C\uDF38","nat",0,4,"Bunga liar yang cantik."),
 carp:I("Ikan Mas","\uD83D\uDC1F","fish",0,8,"Ikan sungai biasa."),tilapia:I("Ikan Nila","\uD83D\uDC20","fish",0,9,"Gurih jika digoreng."),catfish:I("Ikan Lele","\uD83D\uDC21","fish",0,11,"Berkumis panjang."),salmon:I("Salmon Sungai","\uD83C\uDF63","fish",2,20,"Langka di sungai ini."),
 fish_scale:I("Sisik Ikan","\u2728","fish",0,6,"Berkilau di bawah cahaya."),fish_oil:I("Minyak Ikan","\uD83E\uDDF4","fish",1,12,"Untuk lampu dan masakan."),pearl:I("Mutiara","\uD83E\uDDAA","fish",3,35,"Ditemukan di dalam kerang."),
 abyss_scale:I("Sisik Jurang","\uD83C\uDF0A","fish",3,60,"Dari ikan monster perairan dalam."),eel_fang:I("Taring Belut Listrik","\u26A1","fish",3,55,"Masih berdenyut listrik."),fish_core:I("Inti Ikan Monster","\uD83D\uDD37","fish",4,90,"Inti tenaga ikan monster."),
 bone:I("Tulang","\uD83E\uDDB4","mon",0,3,"Tulang kerangka."),skull_shard:I("Pecahan Tengkorak","\uD83D\uDC80","mon",1,6,"Retak tapi keras."),rusty_arrow:I("Anak Panah Karat","\uD83C\uDFF9","mon",0,4,"Masih bisa dilebur."),cursed_cloth:I("Kain Terkutuk","\uD83E\uDDE3","mon",1,8,"Dingin saat disentuh."),
 vampire_fang:I("Taring Vampir","\uD83E\uDDDB","mon",3,40,"Tajam dan dingin."),blood_vial:I("Tabung Darah","\uD83E\uDE78","mon",2,22,"Bahan ramuan gelap."),bandit_cloth:I("Kain Penyamun","\uD83E\uDDF5","mon",0,4,"Kain kasar berbau asap."),iron_scrap:I("Besi Rongsok","\u2699\uFE0F","mon",0,5,"Pecahan senjata."),bandit_badge:I("Lencana Penyamun","\uD83C\uDF96\uFE0F","mon",2,25,"Tanda pangkat kapten."),feather:I("Bulu","\uD83E\uDEB6","mon",0,5,"Ringan dan lembut."),egg:I("Telur","\uD83E\uDD5A","use",0,6,"Pulihkan sedikit HP.",{h:.08}),
 potion_s:I("Ramuan Kecil","\uD83E\uDDEA","use",0,35,"Pulihkan 35% HP.",{h:.35}),potion_m:I("Ramuan Sedang","\u2697\uFE0F","use",1,90,"Pulihkan 70% HP.",{h:.7}),bread:I("Roti","\uD83C\uDF5E","use",0,12,"Pulihkan 15% HP.",{h:.15}),berry_jam:I("Selai Beri","\uD83C\uDF53","use",1,18,"Pulihkan 25% HP.",{h:.25}),
 cave_water:I("Air Gua","\uD83D\uDCA7","use",0,10,"Air jernih & dingin dari mata air gua. Pulihkan 12% HP.",{h:.12}),
 fox_charm:I("Jimat Rubah","\uD83E\uDD8A","gear",2,40,"Kenang-kenangan dari hutan.",{ns:1}),
 hunter_cap:I("Topi Pemburu","\uD83E\uDDE2","gear",1,45,"Perlengkapan: topi.",{ns:1}),leather_vest:I("Rompi Kulit","\uD83E\uDDBA","gear",1,60,"Perlengkapan: rompi.",{ns:1}),iron_ring:I("Cincin Besi","\uD83D\uDC8D","gear",2,70,"Perlengkapan: cincin.",{ns:1}),
 iron_sword:I("Pedang Besi","\uD83D\uDDE1\uFE0F","gear",2,90,"Senjata: pedang tempa.",{ns:1}),hunter_bow:I("Busur Pemburu","\uD83C\uDFAF","gear",2,95,"Senjata: busur kayu.",{ns:1}),oak_staff:I("Tongkat Ek","\uD83E\uDE84","gear",2,85,"Senjata: tongkat sihir.",{ns:1}),steel_dagger:I("Belati Baja","\uD83D\uDD2A","gear",3,100,"Senjata: belati ringan.",{ns:1})};
const BUY={potion_s:40,potion_m:100,bread:14,berry_jam:22};
const pick=t=>{let s=0;for(const k in t)s+=t[k];let r=rd()*s;for(const k in t){r-=t[k];if(r<=0)return k}return Object.keys(t)[0]};
const rint=(a,b)=>a+F(rd()*(b-a+1));
/* ---------- STATE & SIMPAN ---------- */
let D={i:{},rw:{},ch:{},pet:null,auto:false,src:{}};
try{const j=JSON.parse(localStorage.getItem(LSK)||"null");if(j&&typeof j==="object"){D.i=j.i||{};D.rw=j.rw||{};D.ch=j.ch||{};D.pet=j.pet||null;D.auto=!!j.auto;D.src=j.src||{}}}catch(e){}
for(const k of Object.keys(D.i))if(!ITEMS[k]||!(D.i[k]>0))delete D.i[k];
const save=()=>{try{localStorage.setItem(LSK,JSON.stringify(D))}catch(e){}};
const count=id=>D.i[id]||0,stackOf=id=>ITEMS[id]&&ITEMS[id].ns?1:STACK;
const slotsUsed=()=>{let n=0;for(const k in D.i)n+=Math.ceil(D.i[k]/stackOf(k));return n};
const sortIds=()=>Object.keys(D.i).sort((a,b)=>ITEMS[b].r-ITEMS[a].r||ITEMS[a].c.localeCompare(ITEMS[b].c)||ITEMS[a].n.localeCompare(ITEMS[b].n));
function layout(){const L=[];for(const id of sortIds()){let n=D.i[id];const st=stackOf(id);while(n>0){const c=Math.min(st,n);L.push({id,n:c});n-=c}}return L}   /* tumpukan -> slot grid */
const listeners=[];
function add(id,n,src){n=n|0;if(!ITEMS[id]||n<=0)return 0;let ok=0;
 for(let k=0;k<n;k++){const have=D.i[id]||0,need=have%stackOf(id)===0?1:0;if(need&&slotsUsed()>=SLOTS)break;D.i[id]=have+1;ok++}
 if(ok<n)toast("\uD83C\uDF92 Tas penuh! "+ITEMS[id].n+" x"+(n-ok)+" tidak terbawa.",true);
 if(ok){D.src[src||"lain"]=(D.src[src||"lain"]||0)+ok;save();got(id,ok,src);for(const f of listeners)try{f(id,ok,src)}catch(e){}if(open_)render()}return ok}
function remove(id,n){n=n|0;if(!(D.i[id]>=n)||n<=0)return false;D.i[id]-=n;if(D.i[id]<=0)delete D.i[id];save();if(open_)render();return true}
const goldAdd=(g,src)=>{const w=WL();if(!w||g<=0)return 0;try{w.set(w.get()+g)}catch(e){return 0}D.src[src||"lain"]=(D.src[src||"lain"]||0)+0;pushT("\uD83E\uDE99 +"+g+" Gold");return g};
/* ---------- TOAST ---------- */
let tbox=null,tq=[];
function pushT(t,warn){if(!tbox){tbox=document.createElement("div");tbox.id="ti-toast";document.body.appendChild(tbox)}
 const d=document.createElement("div");d.textContent=t;if(warn)d.className="w";tbox.appendChild(d);while(tbox.children.length>6)tbox.removeChild(tbox.firstChild);setTimeout(()=>{d.style.opacity="0";setTimeout(()=>d.remove(),400)},warn?3200:2400)}
const toast=(t,w)=>pushT(t,w),got=(id,n,src)=>{const it=ITEMS[id];pushT(it.i+" +"+n+" "+it.n)};
/* ---------- 1. MONSTER DROP ---------- */
const DROPS={
 skeleton:[["bone",.65,1,2],["skull_shard",.18,1,1],["rusty_arrow",.1,1,1],["iron_scrap",.08,1,1],["potion_s",.03,1,1]],
 warrior:[["bone",.7,1,3],["skull_shard",.3,1,1],["iron_scrap",.3,1,2],["cursed_cloth",.12,1,1],["leather_vest",.02,1,1],["iron_sword",.015,1,1]],
 archer:[["bone",.5,1,1],["rusty_arrow",.7,1,3],["feather",.15,1,1],["hunter_cap",.02,1,1],["hunter_bow",.015,1,1]],
 vampire:[["blood_vial",.5,1,1],["vampire_fang",.2,1,1],["cursed_cloth",.3,1,2],["bone",.5,1,2]],
 vampirelord:[["blood_vial",1,2,4],["vampire_fang",1,1,2],["cursed_cloth",1,2,3],["iron_ring",.5,1,1],["steel_dagger",.25,1,1],["crystal",.4,1,1]],
 raider:[["bandit_cloth",.6,1,2],["iron_scrap",.25,1,1],["bread",.08,1,1]],bandit_archer:[["rusty_arrow",.5,1,2],["feather",.2,1,1],["bandit_cloth",.3,1,1]],
 brute:[["iron_scrap",.7,1,3],["bandit_cloth",.5,1,2],["leather_vest",.05,1,1]],captain:[["bandit_badge",.8,1,1],["iron_scrap",1,1,3],["iron_sword",.1,1,1],["potion_m",.3,1,1]],
 _:[["bone",.5,1,1],["skull_shard",.15,1,1]]};
function dropFor(key){const k=String(key||"").toLowerCase().replace(/[^a-z]/g,"");const t=DROPS[k]||(k.includes("vampirelord")?DROPS.vampirelord:k.includes("warrior")?DROPS.warrior:k.includes("archer")?DROPS.archer:k.includes("skeleton")?DROPS.skeleton:k.includes("vampire")||k.includes("blood")?DROPS.vampire:DROPS._);
 const out={};for(const[id,ch,a,b]of t)if(rd()<ch)out[id]=(out[id]||0)+rint(a,b);return out}
function giveDrops(key,src){const o=dropFor(key);for(const id in o)add(id,o[id],src||"monster")}
function hookDungeon(){const g=window.__hcGame;if(!g||!g.events||g.__tiHook)return;g.__tiHook=true;
 g.events.on("enemyDie",d=>{try{if(!d||d.silent||!d.enemy)return;const e=d.enemy,c=e.cfg||{};giveDrops(e.type||c.id||c.name,"monster")}catch(x){console.error("[TownItems]",x)}});
 g.events.on("bossDie",b=>{try{const c=(b&&b.cfg)||b||{};giveDrops((b&&(b.type||b.id))||c.id||c.name||"vampirelord","monster")}catch(x){console.error("[TownItems]",x)}})}
function raidDrops(){const r=RD(),S=r&&r.state;if(!S||!S.w||!S.w.units)return;for(const u of S.w.units){if((u.dead||u.hp<=0)&&!u.__tiDrop&&u.T){u.__tiDrop=1;giveDrops(u.T.id==="archer"?"bandit_archer":u.T.id,"monster")}}}
/* ---------- 2. TREASURE CHEST ---------- */
const CHEST={mat:{wood:6,iron_ore:5,copper_ore:4,coal:4,stone:3,herb_mint:3,gold_ore:2,resin:2},use:{potion_s:5,potion_m:2,bread:4,berry_jam:2},gear:{hunter_cap:2,leather_vest:2,iron_ring:1,iron_sword:1,hunter_bow:1,oak_staff:1,steel_dagger:.5},rare:{crystal:2,pearl:1,fairy_dew:1,mineral:2}};
function chestLoot(){const g=rint(25,110),items={};const rolls=rint(3,4);for(let i=0;i<rolls;i++){const g2=pick({mat:50,use:30,gear:14,rare:6}),id=pick(CHEST[g2]);items[id]=(items[id]||0)+(g2==="mat"||g2==="use"?rint(1,3):1)}return{gold:g,items}}
let chestSeen={};
function chests(){const ia=IA();if(!ia)return;const o=ia.open||{},now=Date.now();for(const k in o){const st=o[k]&&o[k].state>0;if(st&&!chestSeen[k]){chestSeen[k]=1;if(now-(D.ch[k]||0)<CHEST_CD){pushT("\uD83D\uDCE6 Peti ini sudah kosong.",true);continue}
  D.ch[k]=now;const L=chestLoot();goldAdd(L.gold,"chest");for(const id in L.items)add(id,L.items[id],"chest");pushT("\uD83D\uDCE6 Isi peti diambil!");save()}else if(!st)chestSeen[k]=0}}
/* ---------- util: titik & aksi lapangan ---------- */
const act={on:false,k:null,t:0,d:0,node:null,label:""};
let nodesG=null,rockN=null;
const rc=(o)=>({n:o,cd:0});
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function nodes(){if(nodesG)return nodesG;const e=EV();if(!e||!e.objs||!e.freeAt)return[];const r=rng(707),out=[];
 const trees=e.objs.filter(o=>o.n==="tree_oak"||o.n==="tree_pine").sort((a,b)=>a.x-b.x||a.y-b.y);
 const dens=t=>{let n=0;for(const o of trees)if(o!==t&&Math.abs(o.x-t.x)<90&&Math.abs(o.y-t.y)<90&&hyp(o.x-t.x,o.y-t.y)<90)n++;return n};
 const ranked=trees.map(t=>({t,d:dens(t)})).sort((a,b)=>b.d-a.d||a.t.x-b.t.x).map(k=>k.t);
 const avoid=[];for(const q of[window.__townQuest5,window.__townQuest6])try{for(const n of(q&&q.nodes?q.nodes():[]))avoid.push(n)}catch(x){}
 const ok=(x,y,gap)=>e.freeAt(x,y)&&e.freeAt(x,y-6)&&!out.some(n=>hyp(n.x-x,n.y-y)<gap)&&!avoid.some(n=>hyp(n.x-x,n.y-y)<30);
 const add=(k,x,y)=>out.push({k,x,y,cd:0,ph:r()*9,__ent:"tiN",lab:k});
 const quota={herb:5,mush:4,berry:4},order=["herb","berry","mush"];let oi=0,c={herb:0,mush:0,berry:0,flower:0};
 for(const t of ranked){if(c.herb>=quota.herb&&c.mush>=quota.mush&&c.berry>=quota.berry)break;const k=order[oi%3];if(c[k]>=quota[k]){oi++;continue}
  for(let a=0;a<8;a++){const ang=r()*6.2832,rr=14+r()*16,x=R(t.x+Math.cos(ang)*rr),y=R(t.y+Math.sin(ang)*rr*.7+4);if(ok(x,y,34)){add(k,x,y);c[k]++;oi++;break}}}
 const fl=window.__natureFlowers||[];const cand=[];for(let i=0;i+1<fl.length;i+=2)cand.push({x:fl[i],y:fl[i+1]});
 for(let i=cand.length-1;i>0;i--){const j=F(r()*(i+1));[cand[i],cand[j]]=[cand[j],cand[i]]}
 for(const q of cand){if(c.flower>=4)break;if(ok(q.x,q.y,70)){add("flower",R(q.x),R(q.y));c.flower++}}
  {const FR=window.__forestRect;if(FR){const Q={herb:20,mush:18,berry:16,flower:16,fiber:8},fc={herb:0,mush:0,berry:0,flower:0,fiber:0},inR=(x,y)=>x>=FR.x0&&x<=FR.x1&&y>=FR.y0&&y<=FR.y1;
   for(const q of cand){if(fc.flower>=Q.flower)break;if(inR(q.x,q.y)&&ok(q.x,q.y,22)){add("flower",R(q.x),R(q.y));fc.flower++}}
   const ks=["herb","mush","berry","fiber","herb","mush","berry","flower"];let ki=0;
   for(let t=0;t<9000;t++){const k=ks[ki%ks.length];if(fc[k]>=Q[k]){ki++;if(Object.keys(Q).every(z=>fc[z]>=Q[z]))break;continue}
    let x,y;if(r()<.6&&FR.glades.length){const g=FR.glades[F(r()*FR.glades.length)],a=r()*6.2832,rr=Math.sqrt(r())*g.r*.9;x=R(g.x+Math.cos(a)*rr);y=R(g.y+Math.sin(a)*rr*.8)}else{x=R(FR.x0+24+r()*(FR.x1-FR.x0-48));y=R(FR.y0+14+r()*(FR.y1-FR.y0-40))}
    if(ok(x,y,26)&&e.freeAt(x-12,y)&&e.freeAt(x+12,y)&&e.freeAt(x,y+12)&&e.freeAt(x-12,y+12)&&e.freeAt(x+12,y+12)){add(k,x,y);fc[k]++;ki++}}}}
 {const bs=e.objs.filter(o=>o.n==="bush"||o.n==="bush_berry"||o.n==="haystack"),cf=[];for(let i=bs.length-1;i>0;i--){const j=F(r()*(i+1));[bs[i],bs[j]]=[bs[j],bs[i]]}
  for(const b of bs){if(cf.length>=6)break;for(let a=0;a<6;a++){const ang=r()*6.2832,x=R(b.x+Math.cos(ang)*(12+r()*8)),y=R(b.y+Math.sin(ang)*8+3);if(ok(x,y,60)){add("fiber",x,y);cf.push(1);break}}}}
 for(const o of e.objs){if(o.n==="woodpile"||o.n==="stump")out.push({k:"wood",x:o.x,y:o.y,cd:0,ph:r()*9,__ent:"tiN"});else if(o.n==="rock_m"||o.n==="rock_l")out.push({k:o.n==="rock_l"?"rockL":"rockM",x:o.x,y:o.y,cd:0,ph:r()*9,__ent:"tiN"});else if(o.n==="tree_oak"||o.n==="tree_pine")out.push({k:"tree",x:o.x,y:o.y,cd:0,ph:r()*9,__ent:"tiN"})}
 nodesG=out;return out}
const ACT={herb:{t:1.4,b:"\uD83C\uDF3F PETIK HERBAL",v:"memetik herbal"},mush:{t:1.6,b:"\uD83C\uDF44 AMBIL JAMUR",v:"mengambil jamur"},berry:{t:1.4,b:"\uD83E\uDED0 PETIK BERI",v:"memetik beri"},flower:{t:1.1,b:"\uD83C\uDF38 PETIK BUNGA",v:"memetik bunga"},fiber:{t:1.3,b:"\uD83E\uDDF5 AMBIL SERAT",v:"mengambil serat tanaman"},wood:{t:1.6,b:"\uD83E\uDE93 KUMPULKAN KAYU",v:"mengumpulkan kayu"},tree:{t:2.6,b:"\uD83E\uDE93 TEBANG POHON",v:"menebang pohon"},rockM:{t:2,b:"\u26CF TAMBANG",v:"menambang"},rockL:{t:2.2,b:"\u26CF TAMBANG",v:"menambang"},fish:{t:4.5,b:"\uD83C\uDFA3 MANCING",v:"memancing"}};
const HERBS={herb_mint:30,herb_ginger:22,lavender:18,glow_moss:14,red_mushroom:9,ginseng:5,fairy_dew:2};
const ROCK={rockM:{stone:50,coal:15,iron_ore:20,copper_ore:12,mineral:3},rockL:{stone:30,iron_ore:25,copper_ore:20,gold_ore:10,crystal:7,mineral:8}};
const FISH={carp:30,tilapia:24,catfish:16,salmon:6,fish_scale:10,fish_oil:6,pearl:3};
function reward(k,src){const out=[];
 if(k==="herb")out.push([pick(HERBS),rint(1,2)]);else if(k==="mush")out.push([pick({mushroom:75,red_mushroom:20,glow_moss:5}),rint(1,2)]);
 else if(k==="berry"){out.push(["berry",rint(1,3)]);if(rd()<.1)out.push(["herb_mint",1])}else if(k==="flower")out.push([pick({flower:80,lavender:15,fairy_dew:5}),rint(1,2)]);
 else if(k==="fiber"){out.push(["fiber",rint(1,3)])}
 else if(k==="wood"){out.push(["wood",rint(1,3)]);if(rd()<.15)out.push(["resin",1])}else if(k==="tree"){out.push(["wood",rint(2,4)]);if(rd()<.3)out.push(["resin",1])}else if(k==="rockM"||k==="rockL"){out.push([pick(ROCK[k]),rint(1,k==="rockL"?3:2)])}
 for(const[id,n]of out)add(id,n,src)}
/* ---------- 3/4. FISHING & ABNORMAL FISHING ---------- */
function spots(){const f=LF()&&LF().fish&&LF().fish();return f?Object.values(f).map(h=>({x:h.x,y:h.y,wx:h.wx,wy:h.wy})):[]}
function nearSpot(){const S=EV()&&EV().ST;if(!S)return null;for(const p of spots())if(hyp(p.x-S.x,p.y-S.y)<RANGE||hyp(p.wx-S.x,p.wy-S.y)<RANGE)return p;return null}
let MF=null;
function spawnMonsterFish(p){const T=TCm();if(!T||MF)return false;const x=R(p.x+(p.wx-p.x)*.35),y=R(p.y+(p.wy-p.y)*.35);
 MF=T.addTarget({x,y,hx:x,hy:y,r:8,def:1,maxHp:220,hp:220,mfish:true,rt:0,life:30});pushT("\uD83D\uDC1F\u26A0 IKAN MONSTER menyambar! Kalahkan dalam 30 detik (serang dengan J).",true);return true}
function mfTick(dt){if(!MF)return;const T=TCm();if(MF.dead||MF.hp<=0){const o={};for(const[id,ch,a,b]of[["abyss_scale",.85,1,2],["eel_fang",.6,1,1],["fish_core",.25,1,1],["pearl",.5,1,1],["fish_oil",.8,1,2]])if(rd()<ch)o[id]=rint(a,b);if(!Object.keys(o).length)o.abyss_scale=1;
  for(const id in o)add(id,o[id],"abnormal");goldAdd(rint(30,70),"abnormal");pushT("\uD83C\uDFC6 Ikan monster dikalahkan!");rem()}else{MF.life-=dt;if(MF.life<=0){pushT("\uD83D\uDC1F Ikan monster kabur ke dasar sungai...",true);rem()}}
 function rem(){if(T&&T.state&&T.state.targets){const i=T.state.targets.indexOf(MF);if(i>=0)T.state.targets.splice(i,1)}MF=null}}
function fishResult(p){if(rd()<.09&&spawnMonsterFish(p))return;const id=pick(FISH);add(id,1,"fishing")}
/* ---------- aksi (tombol / G) ---------- */
let btn=null;
function q4busy(){const q=window.__townQuest4;return q&&q.state&&(q.state.s==="active"||q.state.s==="ready")}
function cand(){const S=EV()&&EV().ST;if(!S)return null;let b=null,bd=1e9;for(const n of nodes()){if(n.cd>0)continue;const d=hyp(n.x-S.x,n.y-S.y);if(d<RANGE&&d<bd){bd=d;b=n}}
 if(b)return{k:b.k,node:b};if(!q4busy()&&nearSpot())return{k:"fish",node:null};return null}
function startFish(){const FS=window.__townFishing;if(!FS||!FS.start)return false;if(FS.active)return true;const p=nearSpot();if(!p)return false;
 const mon=rd()<.09,id=pick(FISH),it=ITEMS[id],fish={id,n:mon?"Ikan Monster":it.n,i:mon?"\uD83D\uDC32":it.i,r:mon?4:it.r,monster:mon};
 return FS.start({spot:p,fish,onCatch:()=>{if(mon&&spawnMonsterFish(p))return;add(id,1,"fishing")},onFail:(w,m)=>pushT("\uD83C\uDFA3 "+(m||"Ikannya lepas..."),true)})}
function start(){if(act.on)return;const c=cand();if(!c)return;if(slotsUsed()>=SLOTS){pushT("\uD83C\uDF92 Tas penuh! Jual atau pakai item dulu.",true);return}if(c.k==="fish"&&startFish())return;act.on=true;act.k=c.k;act.node=c.node;act.t=act.d=ACT[c.k].t;pushT(ACT[c.k].v[0].toUpperCase()+ACT[c.k].v.slice(1)+"...")}
function finishAct(){const k=act.k,n=act.node;act.on=false;if(n)n.cd=k==="tree"?120:RESPAWN;if(k==="fish")fishResult(nearSpot()||spots()[0]);else reward(k,k==="rockM"||k==="rockL"?"mining":"gathering");act.node=null}
function tickAct(dt){const E=EV(),S=E.ST;for(const n of nodesG||[])if(n.cd>0)n.cd=Math.max(0,n.cd-dt);
 if(act.on){const ok=act.k==="fish"?!!nearSpot():act.node&&hyp(act.node.x-S.x,act.node.y-S.y)<RANGE+14;if(!ok){act.on=false;pushT("Dibatalkan (terlalu jauh).",true)}else{act.t-=dt;if(act.t<=0)finishAct()}}
 const show=!NV.inside&&!open_&&!(window.__townFishing&&window.__townFishing.active),c=show&&(act.on||cand());ensureBtn();btn.style.display=c?"block":"none";if(c){const k=act.on?act.k:c.k;btn.firstChild.textContent=act.on?ACT[k].v+"... "+Math.ceil(act.t)+"s":ACT[k].b+"  [G]";btn.lastChild.style.width=act.on?100*(1-act.t/act.d)+"%":"0"}}
function ensureBtn(){if(btn&&btn.isConnected)return;btn=document.createElement("button");btn.id="ti-act";btn.type="button";btn.innerHTML="<span></span><i></i>";document.body.appendChild(btn);btn.addEventListener("click",start);for(const ev of["pointerdown","pointerup","touchstart"])btn.addEventListener(ev,e=>e.stopPropagation())}
/* ---------- 7. QUEST REWARD ---------- */
const QR={q01:{s:()=>window.__townQuest,it:{egg:3,feather:2,potion_s:1},t:"Quest 01"},q02:{s:()=>window.__townQuest2,it:{herb_mint:2,fox_charm:1,potion_m:1},t:"Quest 02"},q03:{s:()=>window.__townQuest3,it:{potion_s:2,lavender:2,glow_moss:1},t:"Quest 03"},
 q04:{s:()=>window.__townQuest4,it:{bread:2,fish_oil:2,pearl:1},t:"Quest 04"},q05:{s:()=>window.__townQuest5,it:{iron_sword:1,iron_ore:3,copper_ore:2},t:"Quest 05"},q06:{s:()=>window.__townQuest6,it:{berry_jam:2,potion_m:2,crystal:1},t:"Quest 06"}};
function quests(){for(const id in QR){const q=QR[id].s(),st=q&&q.state&&q.state.s;if(st==="done"&&!D.rw[id]){D.rw[id]=1;save();for(const k in QR[id].it)add(k,QR[id].it[k],"quest");pushT("\uD83D\uDCDC Hadiah item "+QR[id].t+" diterima dari NPC!")}}}
/* ---------- 8. MERCHANT ---------- */
function nearMerchant(){const E=EV(),S=E&&E.ST;if(!S||!NP.all)return null;let b=null,bd=100;for(const n of NP.all){if(!n.id||!/^m_/.test(n.id))continue;const d=hyp(n.x-S.x,n.y-S.y);if(d<bd){bd=d;b=n}}return b}
const goldNow=()=>{const w=WL();try{return w?w.get():0}catch(e){return 0}};
function sell(id,n){const m=nearMerchant();if(!m){pushT("Dekati pedagang untuk menjual.",true);return 0}n=Math.min(n===undefined?1:n,count(id));if(!ITEMS[id]||n<=0)return 0;const g=ITEMS[id].p*n;if(!remove(id,n))return 0;const w=WL();if(w)w.set(w.get()+g);pushT("\uD83E\uDE99 Terjual "+ITEMS[id].n+" x"+n+" = +"+g);render();return g}
function buy(id,n){const m=nearMerchant();n=n||1;if(!m){pushT("Dekati pedagang untuk membeli.",true);return false}const c=BUY[id]*n,w=WL();if(!c||!w){return false}if(w.get()<c){pushT("Gold tidak cukup.",true);return false}
 if(slotsUsed()>=SLOTS&&count(id)%stackOf(id)===0){pushT("\uD83C\uDF92 Tas penuh!",true);return false}w.set(w.get()-c);add(id,n,"merchant");render();return true}
/* ---------- gunakan ---------- */
function use(id){const it=ITEMS[id];if(!it||!it.h||!count(id))return false;const T=TCm(),C=T&&T.state;if(!C||!C.maxHp){pushT("Tidak bisa dipakai sekarang.",true);return false}if(C.hp>=C.maxHp){pushT("HP sudah penuh.",true);return false}
 remove(id,1);C.hp=Math.min(C.maxHp,C.hp+C.maxHp*it.h);pushT(it.i+" "+it.n+" dipakai. HP dipulihkan.");render();return true}
/* ---------- 9. PET EXPEDITION ---------- */
const PET={dur:60000,table:{herb:25,forage:20,ore:15,wood:12,fishm:8,monm:10,rare:5}};
function petInfo(){const P=PT();if(!P||!P.current)return null;let lv=1;try{lv=P.bond?P.bond.lvOf(P.current):1}catch(e){}const nm=(P.PETS&&P.PETS[P.current]&&(P.PETS[P.current].name||P.PETS[P.current].n))||P.current;return{id:P.current,lv:lv||1,name:nm}}
function petLoot(lv){const out={},n=2+F(lv/3)+rint(0,2);for(let i=0;i<n;i++){const g=pick(PET.table);let id;
  if(g==="herb")id=pick(HERBS);else if(g==="forage")id=pick({berry:40,mushroom:30,flower:30});else if(g==="ore")id=pick({stone:35,coal:20,iron_ore:25,copper_ore:15,gold_ore:5});else if(g==="wood")id=pick({wood:80,resin:20});
  else if(g==="fishm")id=pick({fish_scale:60,fish_oil:30,pearl:10});else if(g==="monm")id=pick({bone:40,feather:30,skull_shard:20,rusty_arrow:10});else id=rd()<.5+lv*.02?pick({crystal:40,mineral:40,fairy_dew:20}):"gold_ore";
  out[id]=(out[id]||0)+1}return out}
function petSend(){const p=petInfo();if(!p){pushT("Pasang pet dulu di Pet House.",true);return false}if(D.pet){pushT("Pet sedang berekspedisi.",true);return false}D.pet={t0:Date.now(),dur:PET.dur,id:p.id,lv:p.lv,nm:p.name};save();pushT("\uD83D\uDC3E "+p.name+" berangkat mencari material!");render();return true}
function petTick(){if(!D.pet)return;if(Date.now()-D.pet.t0>=D.pet.dur){const L=petLoot(D.pet.lv),nm=D.pet.nm;D.pet=null;save();for(const id in L)add(id,L[id],"pet");pushT("\uD83D\uDC3E "+nm+" pulang membawa hasil ekspedisi!");if(D.auto)petSend();else if(open_)render()}}
/* ---------- UI ---------- */
let open_=false,tab="bag",cat="all",sel=null,qty=1,panel=null,fab=null;
const css=document.createElement("style");css.textContent="#ti-toast{position:fixed;right:10px;top:150px;z-index:100060;display:flex;flex-direction:column;gap:3px;align-items:flex-end;pointer-events:none;font:700 11px ui-monospace,Menlo,monospace}#ti-toast div{background:rgba(20,12,34,.9);color:#ffe9b8;border:1px solid #6a4a8a;border-radius:4px;padding:2px 7px;text-shadow:1px 1px 0 #000;transition:opacity .4s}#ti-toast div.w{color:#ffb4a8;border-color:#a8503a}"+
"#ti-act{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 196px);z-index:100040;display:none;min-width:150px;padding:7px 14px 9px;font:800 12px ui-monospace,Menlo,monospace;background:#2f5f9c;color:#fff;border:2px solid #a8d4ff;border-radius:6px;cursor:pointer;overflow:hidden}#ti-act i{position:absolute;left:0;bottom:0;height:4px;background:#ffd24a;width:0}"+
"#ti-fab{position:fixed;right:max(14px,env(safe-area-inset-right));top:calc(max(14px,env(safe-area-inset-top)) + 206px);z-index:100040;width:46px;height:46px;display:none;align-items:center;justify-content:center;background:#2a1a3d;color:#ffe9b8;border:3px solid #b9854f;border-radius:0;box-shadow:0 0 0 2px #120b1e;font:800 11px ui-monospace,Menlo,monospace;cursor:pointer;touch-action:manipulation;padding:0}#ti-fab:active{filter:brightness(1.25)}#ti-fab b{position:absolute;right:-5px;bottom:-5px;min-width:14px;padding:0 3px;background:#c0392b;color:#fff;border:1px solid #120b1e;font:800 8px/12px ui-monospace,monospace;text-align:center}"+
"#ti-panel{position:fixed;inset:0;z-index:100070;background:rgba(8,4,16,.78);display:none;align-items:center;justify-content:center;font:12px ui-monospace,Menlo,Consolas,monospace;color:#ecd9ae;touch-action:manipulation}"+
"#ti-panel .tib{width:min(94vw,430px);max-height:96vh;overflow:auto;display:block;background:#2a1a3d;border:3px solid #b9854f;border-radius:0;box-shadow:0 0 0 2px #120b1e,0 8px 30px #000;padding:10px 10px 12px}"+
"#ti-panel .tih{display:flex;align-items:center;gap:8px;margin-bottom:8px;padding:0;background:none}#ti-panel .tih b{font-size:16px;letter-spacing:.06em;flex:1;color:#ffd36b}#ti-panel .tih span{color:#f2c14e}"+
"#ti-panel .tih button{background:#5a1a1a;color:#ffe9b8;border:2px solid #ff5a4a;border-radius:0;font:800 14px ui-monospace,monospace;min-width:36px;min-height:34px;padding:0;cursor:pointer}"+
"#ti-panel .tit{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin-bottom:4px;padding:0}#ti-panel .tic{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin-bottom:4px;padding:0}"+
"#ti-panel .tb{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 0 3px;min-width:0;min-height:42px;background:#1a1028;border:2px solid #3b2656;border-radius:0;color:#cdb8ee;font:700 8px ui-monospace,Menlo,monospace;cursor:pointer;touch-action:manipulation;text-shadow:none}#ti-panel .tb.sec{flex-direction:row;justify-content:center;gap:5px;min-height:32px;padding:4px 0;font-size:11px}"+
"#ti-panel .tb i{font-style:normal;font-size:16px;line-height:1}#ti-panel .tb span{max-width:100%;overflow:hidden;white-space:nowrap}#ti-panel .tb.on{background:#4a2f6d;border-color:#ffd36b;color:#ffe9b8;box-shadow:0 0 0 1px #ffd36b inset}#ti-panel .tb.e{opacity:.55}#ti-panel .tb.e.on{opacity:1}"+
"#ti-panel .tb u{position:absolute;right:1px;top:-6px;min-width:14px;padding:0 3px;background:#c0392b;color:#fff;border:1px solid #120b1e;font-size:8px;line-height:12px;text-decoration:none;text-align:center}"+
"#ti-panel .tin{margin:0 2px 6px;font-size:11px;color:#f2c14e;font-weight:800}"+
"#ti-panel .tig{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;padding:0;background:none;min-height:0;max-height:min(52vh,440px);overflow-y:auto;overflow-x:hidden}"+
"#ti-panel .tis{position:relative;aspect-ratio:1/1.12;background:#1a1028;border:2px solid #3b2656;border-radius:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:2px;cursor:pointer;min-width:0;overflow:hidden;font-size:12px;user-select:none;-webkit-user-select:none}"+
"#ti-panel .tis.f{background:#33214d;border-color:#7a5aa0}#ti-panel .tis.sel{border-color:#ffd36b;box-shadow:0 0 0 1px #ffd36b inset}#ti-panel .tis.e{cursor:default}"+
"#ti-panel .tis i{font-style:normal;font-size:24px;line-height:1}#ti-panel .tis em{font-style:normal;font-size:8px;line-height:1.05;text-align:center;max-width:100%;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:break-word}"+
"#ti-panel .tis u{position:absolute;right:2px;top:1px;font-size:10px;font-weight:800;color:#ffd36b;text-decoration:none;text-shadow:0 1px 0 #000}"+
"#ti-panel .tid{margin-top:9px;min-height:92px;background:#1a1028;border:2px solid #3b2656;padding:8px;display:flex;gap:10px;color:#ecd9ae}"+
"#ti-panel .tid .ic{font-size:38px;line-height:1;flex:none}#ti-panel .tid h4{margin:0 0 3px;font-size:14px;color:#ffd36b}#ti-panel .tid p{margin:3px 0;font-size:11px;line-height:1.35}#ti-panel .tid .m{color:#b9a7d6;font-size:10px}#ti-panel .tid .ef{color:#8fe08f;font-size:11px;margin:3px 0}#ti-panel .tid .nt{color:#c9a3a3;font-size:10px}"+
"#ti-panel .tq{display:flex;align-items:center;gap:4px;margin:6px 0 2px}#ti-panel .tq span{min-width:34px;text-align:center;font-weight:800;color:#ffd36b;font-size:13px}#ti-panel .tq button,#ti-panel .tir button{margin:0;padding:3px 8px;min-height:28px;background:#3b2658;color:#efe8fa;border:2px solid #8a5a2b;border-radius:0;font:800 11px ui-monospace,monospace;cursor:pointer;text-shadow:none}"+
"#ti-panel .tac{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}#ti-panel .tac button{padding:6px 9px;min-height:34px;border:2px solid;border-radius:0;font:800 11px ui-monospace,monospace;cursor:pointer;color:#ffe9b8;text-shadow:none}"+
"#ti-panel .tac .use{background:#2b4a2b;border-color:#6fd36a}#ti-panel .tac .sel2{background:#4a3a14;border-color:#f2c14e}#ti-panel button:disabled{opacity:.4;cursor:not-allowed}"+
"#ti-panel .tibody{overflow:visible;background:none}#ti-panel .tix{padding:5px 2px;color:#b9a7d6;font-size:11px}#ti-panel .tir{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 8px;margin:4px 0 0;background:#1a1028;border:2px solid #3b2656;color:#ecd9ae}"+
"#ti-tip{position:fixed;z-index:100090;pointer-events:none;display:none;max-width:250px;padding:5px 8px;background:rgba(16,0,16,.95);border:2px solid #25005f;color:#fff;font:11px ui-monospace,Menlo,monospace;text-shadow:1px 1px 0 #000;line-height:1.35}";
document.head.appendChild(css);
function ensureUI(){if(panel&&panel.isConnected)return;panel=document.createElement("div");panel.id="ti-panel";panel.addEventListener("pointerdown",e=>{if(e.target===panel)close()});for(const ev of["pointerdown","pointerup","touchstart","click"])panel.addEventListener(ev,e=>e.stopPropagation());document.body.appendChild(panel);
 fab=document.createElement("button");fab.id="ti-fab";fab.type="button";fab.innerHTML="\uD83C\uDF92<b>0</b>";document.body.appendChild(fab);fab.addEventListener("click",()=>open_?close():openUI());for(const ev of["pointerdown","pointerup","touchstart"])fab.addEventListener(ev,e=>e.stopPropagation())}
const nm=id=>"<span style='color:"+RC[ITEMS[id].r]+"'>"+ITEMS[id].i+" "+ITEMS[id].n+"</span>";
function render(){if(!open_||!panel)return;const mer=nearMerchant();let h="<div class='tib'><div class='tih'><b>🎒 INVENTORY</b><span>🪙 "+goldNow()+"</span><button data-a='x' type='button' aria-label='Tutup'>X</button></div><div class='tit'>"+[["bag","🎒","Tas"],["mer","🛒","Pedagang"],["pet","🐾","Pet"]].map(([k,ic,l])=>"<button type='button' data-a='tab' data-v='"+k+"' class='tb sec"+(tab===k?" on":"")+"'><i>"+ic+"</i><span>"+l+"</span></button>").join("")+"</div><div class='tibody'>";
 if(tab==="bag"){
  const TB=[["all","🎒","Semua","Semua"],["mat","⛏️","Material","Material"],["nat","🌿","Alam","Alam"],["fish","🐟","Ikan","Ikan"],["mon","👹","Monster","Monster"],["use","🧪","Konsumsi","Consum."],["gear","⚔️","Perlengkapan","Gear"]];   /* tampilan ala Phase 44: tab ikon + lencana jumlah jenis */
  const ids=Object.keys(D.i).filter(id=>ITEMS[id]&&D.i[id]>0),cnt={all:ids.length};for(const id of ids)cnt[ITEMS[id].c]=(cnt[ITEMS[id].c]||0)+1;
  const L0=layout(),L=cat==="all"?L0:L0.filter(q=>ITEMS[q.id].c===cat),GC=5,tot=Math.max(cat==="all"?SLOTS:25,Math.ceil(L.length/GC)*GC),tb=TB.find(x=>x[0]===cat)||TB[0];
  if(!sel||!L.some(q=>q.id===sel))sel=L.length?L[0].id:null;
  h+="<div class='tic'>"+TB.map(([k,ic,nme,sh])=>"<button type='button' data-a='cat' data-v='"+k+"' class='tb"+(cat===k?" on":"")+(cnt[k]?"":" e")+"' title='"+nme+"'><i>"+ic+"</i><span>"+sh+"</span>"+(cnt[k]?"<u>"+cnt[k]+"</u>":"")+"</button>").join("")+"</div>";
  h+="<div class='tin'>"+tb[1]+" "+tb[2]+" · "+(cnt[cat]||0)+" jenis · "+slotsUsed()+"/"+SLOTS+" slot</div><div class='tig'>";
  for(let i=0;i<tot;i++){const q=L[i];if(!q){h+="<div class='tis e'></div>";continue}const it=ITEMS[q.id];
   h+="<div class='tis f"+(q.id===sel?" sel":"")+"' data-a='sel' data-v='"+q.id+"' data-tip='"+q.id+"'><i>"+it.i+"</i><em>"+it.n+"</em>"+(q.n>1?"<u>x"+q.n+"</u>":"")+"</div>"}
  h+="</div>";
  if(!sel||!D.i[sel])h+="<div class='tid'>"+(cat==="all"?"<div style='margin:auto;opacity:.7;text-align:center'>Inventory kosong.<br>Tangkap ikan atau kalahkan monster untuk mengisi.</div>":"<div style='margin:auto;opacity:.7;text-align:center'>Belum ada item di kategori<br><b>"+tb[2]+"</b>.</div>")+"</div>";
  else{const it=ITEMS[sel],have=D.i[sel];if(qty>have)qty=have;if(qty<1)qty=1;
   const qrow=have>1?"<div class='tq'><button data-a='q' data-v='-1' type='button' aria-label='Kurangi'>−</button><span>"+qty+"</span><button data-a='q' data-v='1' type='button' aria-label='Tambah'>+</button><button data-a='q' data-v='h' type='button'>½</button><button data-a='q' data-v='m' type='button'>Maks</button><span style='font-size:10px;color:#b9a7d6'>/ "+have+"</span></div>":"";
   let acts="";if(it.h)acts+="<button type='button' class='use' data-a='use' data-v='"+sel+"'>🧪 Pakai</button>";
   acts+="<button type='button' class='sel2' data-a='sellq' data-v='"+sel+"'"+(mer?"":" disabled")+">🪙 Jual "+(mer?"+"+it.p*qty:"")+"</button>";
   h+="<div class='tid'><div class='ic'>"+it.i+"</div><div style='flex:1;min-width:0'><h4>"+it.n+" ×"+have+"</h4><div class='m'>"+CAT[it.c]+" · "+RN[it.r]+" · nilai dasar "+it.p+" gold</div><p>"+it.d+"</p>"+(it.h?"<div class='ef'>✨ Efek: Pulihkan "+R(it.h*100)+"% HP</div>":"")+(mer?"":"<div class='nt'>Jual: datangi pedagang (NPC toko/kios).</div>")+qrow+"<div class='tac'>"+acts+"</div></div></div>"}} else if(tab==="mer"){h+="<div class='tix'>"+(mer?"Pedagang terdekat: <b>"+(mer.name||mer.nm||mer.id)+"</b>":"\u26A0 Dekati pedagang (NPC toko/kios) untuk beli & jual.")+"</div><div class='tix'><b>BELI</b></div>";
  for(const id in BUY)h+="<div class='tir'><span>"+nm(id)+" <small>("+ITEMS[id].d+")</small></span><button data-a='buy' data-v='"+id+"' "+(mer?"":"disabled style='opacity:.4'")+">\uD83E\uDE99 "+BUY[id]+"</button></div>";
  h+="<div class='tix'><b>JUAL</b></div>";const ids=Object.keys(D.i).sort((a,b)=>ITEMS[b].p-ITEMS[a].p);
  for(const id of ids)h+="<div class='tir'><span>"+nm(id)+" x"+D.i[id]+"</span><span><button data-a='sell' data-v='"+id+"' "+(mer?"":"disabled style='opacity:.4'")+">+"+ITEMS[id].p+"</button> <button data-a='sellall' data-v='"+id+"' "+(mer?"":"disabled style='opacity:.4'")+">Semua</button></span></div>";if(!ids.length)h+="<div class='tix'>Tidak ada item untuk dijual.</div>"}
 else{const p=petInfo();h+="<div class='tix'><b>\uD83D\uDC3E EKSPEDISI PET</b></div>";
  if(!p)h+="<div class='tix'>Belum ada pet terpasang. Beli/pasang di Pet House.</div>";
  else{h+="<div class='tix'>Pet: <b>"+p.name+"</b> \u00b7 Bond Lv."+p.lv+" \u00b7 hasil: "+(2+F(p.lv/3))+"\u2013"+(4+F(p.lv/3))+" material per perjalanan.</div>";
   if(D.pet){const left=Math.max(0,D.pet.dur-(Date.now()-D.pet.t0));h+="<div class='tix'>\u23F3 "+D.pet.nm+" sedang pergi... <b id='ti-pl'>"+Math.ceil(left/1000)+"</b> dtk</div>"}else h+="<div class='tir'><span>Kirim pet mencari material (60 dtk)</span><button data-a='send'>Kirim \u25B6</button></div>";
   h+="<div class='tir'><span>Otomatis ulang setelah pulang</span><button data-a='auto'>"+(D.auto?"AKTIF \u2714":"Mati")+"</button></div>"}
  const S=D.src;h+="<div class='tix'><b>Statistik perolehan</b><br>"+Object.keys(S).map(k=>k+": "+S[k]).join(" \u00b7 ")+"</div>"}
 h+="</div></div>";panel.innerHTML=h}
panelDelegate();
function panelDelegate(){document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("#ti-panel [data-a]");if(!t)return;const a=t.dataset.a,v=t.dataset.v;
 if(a==="x")close();else if(a==="tab"){tab=v;render()}else if(a==="cat"){cat=v;sel=null;qty=1;render()}else if(a==="sel"){sel=v;qty=1;render()}else if(a==="q"){const hv=D.i[sel]||1;qty=v==="m"?hv:v==="h"?Math.max(1,Math.ceil(hv/2)):Math.max(1,Math.min(hv,qty+ +v));render()}else if(a==="sellq"){if(sell(v,qty))qty=1;render()}else if(a==="use")use(v);else if(a==="sell")sell(v,1);else if(a==="sellall")sell(v,count(v));else if(a==="buy")buy(v,1);else if(a==="send")petSend();else if(a==="auto"){D.auto=!D.auto;save();render()}},true)}
let tipE=null;const tipOf=id=>{const it=ITEMS[id];return"<b style='color:"+RC[it.r]+"'>"+it.i+" "+it.n+"</b><br><span style='color:#aaa'>"+RN[it.r]+" \u00b7 "+CAT[it.c]+"</span><br>"+it.d+"<br><span style='color:#7fd0ff'>Jumlah: "+(D.i[id]||0)+"</span> \u00b7 <span style='color:#ffd24a'>Jual "+it.p+"</span>"};
document.addEventListener("mouseover",e=>{const t=e.target.closest&&e.target.closest("#ti-panel [data-tip]");if(!t||!ITEMS[t.dataset.tip])return;if(!tipE||!tipE.isConnected){tipE=document.createElement("div");tipE.id="ti-tip";document.body.appendChild(tipE)}tipE.innerHTML=tipOf(t.dataset.tip);tipE.style.display="block"});
document.addEventListener("mousemove",e=>{if(!tipE||tipE.style.display!=="block")return;const w=tipE.offsetWidth,h=tipE.offsetHeight;tipE.style.left=Math.min(innerWidth-w-6,e.clientX+14)+"px";tipE.style.top=Math.min(innerHeight-h-6,e.clientY+14)+"px"});
document.addEventListener("mouseout",e=>{const t=e.target.closest&&e.target.closest("#ti-panel [data-tip]");if(t&&tipE)tipE.style.display="none"});
function openUI(){ensureUI();open_=true;panel.style.display="flex";render()}
function close(){open_=false;if(panel)panel.style.display="none";if(tipE)tipE.style.display="none"}
addEventListener("keydown",e=>{const en=EV();if(e.repeat||/INPUT|TEXTAREA/.test((e.target||{}).tagName||""))return;
 if(e.code==="KeyB"&&en&&en.running){e.preventDefault();open_?close():openUI()}else if(e.code==="Escape"&&open_){close()}else if(e.code==="KeyG"&&en&&en.running&&!open_&&!NV.inside){start()}},true);
/* ---------- gambar titik ---------- */
const px=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
function nodeDraw(c,n,t,ox,oy){const x=R(n.x-ox),y=R(n.y-oy),av=n.cd<=0,tw=Math.sin(t*4+n.ph)>.3,sw=R(Math.sin(t*1.6+n.ph));
 if(n.k==="herb"){px(c,x-3,y-2,6,2,"rgba(0,0,0,.2)");px(c,x-3+sw,y-8,2,6,"#4fa63e");px(c,x+sw,y-10,2,8,"#6fc455");px(c,x+3+sw,y-7,2,5,"#4fa63e");if(av&&tw)px(c,x+sw,y-12,1,1,"#fff")}
 else if(n.k==="berry"){px(c,x-6,y-3,12,2,"rgba(0,0,0,.2)");px(c,x-5,y-8,10,6,"#3f8a32");px(c,x-4,y-10,8,3,"#4fa63e");if(av){px(c,x-3,y-7,2,2,"#d43a4a");px(c,x+1,y-8,2,2,"#d43a4a");px(c,x+2,y-5,2,2,"#8a3ad4")}}
 else if(n.k==="mush"){if(av){px(c,x-3,y-3,2,3,"#f0e6cc");px(c,x-5,y-6,5,3,"#c8683a");px(c,x-4,y-6,1,1,"#fff");px(c,x+2,y-2,2,2,"#f0e6cc");px(c,x+1,y-4,4,2,"#e8a03a")}else px(c,x-1,y-2,3,2,"#8a7a5a")}
 else if(n.k==="fiber"){px(c,x-4,y-2,8,2,"rgba(0,0,0,.2)");for(let i=-3;i<=3;i+=2){const h=7+((i+3)&2);px(c,x+i+(i>0?sw:-sw),y-h,1,h,i&2?"#c9c46a":"#9bb14a");px(c,x+i+(i>0?sw:-sw),y-h,1,2,"#e8e3a0")}if(av&&tw)px(c,x+sw,y-12,1,1,"#fff")}
 else if(n.k==="flower"){px(c,x-3+sw,y-7,1,5,"#4fa63e");px(c,x+2+sw,y-6,1,4,"#4fa63e");if(av){px(c,x-4+sw,y-9,3,3,"#ff9ad0");px(c,x+1+sw,y-8,3,3,"#fff4a8")}}
 else if(av&&tw){const dy=n.k==="wood"?-8:n.k==="tree"?-26:n.k==="rockL"?-16:-10;px(c,x-5,y+dy,1,1,"#fff");px(c,x+4,y+dy-3,1,1,"#ffe9a8")}}
function mfDraw(c,u,t,ox,oy){const x=R(u.x-ox),y=R(u.y-oy+Math.sin(t*6)*1.5),f=u.flash>0;px(c,x-9,y+2,18,3,"rgba(10,40,70,.35)");
 const B=f?"#fff":"#2f8aa8",D2=f?"#fff":"#1d5a78";px(c,x-8,y-8,14,8,B);px(c,x-10,y-6,3,5,D2);px(c,x+6,y-7,4,6,D2);px(c,x-3,y-11,6,3,D2);px(c,x-7,y-4,12,3,f?"#fff":"#7fd0e8");
 px(c,x-6,y-6,2,2,"#ff3a3a");px(c,x-8,y-2,2,2,"#fff");px(c,x-5,y-2,1,2,"#fff");px(c,x-3,y-2,1,2,"#fff");
 const pr=Math.max(0,u.hp/u.maxHp);px(c,x-10,y-16,20,3,"#000");px(c,x-9,y-15,R(18*pr),1,"#e8503a");c.font="bold 6px monospace";c.textAlign="center";c.fillStyle="#ffe08a";c.fillText("IKAN MONSTER "+Math.ceil(u.life)+"s",x,y-19)}
const ovV=NP.visible;NP.visible=function(ox,oy,vw,vh){const L=ovV.apply(this,arguments);if(!L||NV.inside)return L;let ad=0,gOK=-1;   /* OPTIMASI: cand() dihitung SEKALI per frame (dulu per node -> O(N^2)) */
 for(const n of nodes()){if(n.x+40<ox||n.x-40>ox+vw||n.y+40<oy||n.y-70>oy+vh)continue;
  if(n.k==="rockM"||n.k==="rockL"||n.k==="wood"||n.k==="tree"){if(gOK<0)gOK=(act.on||cand())?1:0;if(!gOK)continue}L.push({__ent:"tiN",x:n.x,y:n.y+(n.k==="rockM"||n.k==="rockL"||n.k==="wood"||n.k==="tree"?6:2),node:n});ad++}if(ad)L.sort((a,b)=>a.y-b.y);return L};
const ovD=NP.draw;NP.draw=function(c,n,t,ox,oy){if(n&&n.__ent==="tiN"&&n.node){nodeDraw(c,n.node,t,ox,oy);return}if(n&&n.mfish&&n.__cmb){mfDraw(c,n,t,ox,oy);return}return ovD.apply(this,arguments)};
/* ---------- loop ---------- */
setInterval(()=>{try{hookDungeon();petTick();if(open_&&tab==="pet"&&D.pet){const e=document.getElementById("ti-pl");if(e)e.textContent=Math.ceil(Math.max(0,D.pet.dur-(Date.now()-D.pet.t0))/1000)}
 const E=EV(),run=!!(E&&E.running);ensureUI();fab.style.display=run?"flex":"none";fab.lastChild.textContent=slotsUsed();if(!run){if(btn)btn.style.display="none";return}
 const r=RD(),m=r&&r.state&&r.state.mode;if(m==="active"||m==="warning"){raidDrops();if(btn)btn.style.display="none";return}raidDrops();
 nodes();chests();quests();mfTick(.1);tickAct(.1)}catch(e){console.error("[TownItems]",e)}},100);
window.__townItems={act,nodes:()=>nodes(),ITEMS,CAT,BUY,add,remove,count,list:()=>Object.assign({},D.i),sell,buy,use,dropFor,roll:{chest:chestLoot,fish:()=>pick(FISH),pet:petLoot},open:openUI,close,petSend,mine:(k)=>reward(k||"rockL","mining"),get state(){return D},get free(){return SLOTS-slotsUsed()},
 validate(){const iss=[];for(const t of[DROPS,CHEST,{FISH,HERBS,BUY},ROCK])for(const g in t){const o=t[g];if(Array.isArray(o)){for(const e of o)if(!ITEMS[e[0]])iss.push("drop item?"+e[0])}else for(const k in o)if(typeof o[k]==="number"&&!ITEMS[k]&&!ROCK[k]&&!CHEST[k]&&!(o===ROCK))iss.push("item?"+k);else if(typeof o[k]==="object")for(const kk in o[k])if(!ITEMS[kk])iss.push("item?"+kk)}
  for(const id in QR)for(const k in QR[id].it)if(!ITEMS[k])iss.push("quest item?"+k);const n=nodes(),c={};for(const x of n)c[x.k]=(c[x.k]||0)+1;
  return{ok:!iss.length,issues:iss,items:Object.keys(ITEMS).length,nodes:c,spots:spots().length,slots:slotsUsed()+"/"+SLOTS}}};
})();
});
