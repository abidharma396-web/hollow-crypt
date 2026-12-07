/* ===== save.js — Export / Import progress =====
   Dipecah dari HollowCrypt_TownHub_Phase53_DeepForest.html. Nomor blok = urutan eksekusi asli. */

/* >>> blok #30 [progress-io] */
HC.add(30,"progress-io",function(){
/* ===== Export / Import progress (localStorage) ===== */
(function(){
"use strict";
var FORMAT="hollow-crypt-save",VERSION=1;
var PREFIX=/^(hollow-crypt|hc_|hollowCrypt\.)/;
function keys(){var r=[];try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(PREFIX.test(k))r.push(k)}}catch(e){}return r}
function toast(m){var t=document.createElement("div");t.textContent=m;t.style.cssText="position:fixed;left:50%;top:18px;transform:translateX(-50%);background:#1b1530;color:#fff;border:1px solid #8a6cff;padding:10px 16px;border-radius:10px;z-index:99999;font:14px sans-serif;max-width:90vw;text-align:center";document.body.appendChild(t);setTimeout(function(){t.remove()},3500)}
function exportData(){
  var data={};keys().forEach(function(k){data[k]=localStorage.getItem(k)});
  if(!Object.keys(data).length){toast("Belum ada data progress untuk diekspor.");return}
  var pack={format:FORMAT,version:VERSION,exportedAt:new Date().toISOString(),data:data};
  var blob=new Blob([JSON.stringify(pack,null,2)],{type:"application/json"});
  var d=new Date(),pad=function(n){return String(n).padStart(2,"0")};
  var name="hollow-crypt-save-"+d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+"-"+pad(d.getHours())+pad(d.getMinutes())+".json";
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1000);
  toast("Data diekspor: "+name);
}
function importData(file){
  if(!file)return;
  var r=new FileReader();
  r.onerror=function(){toast("Gagal membaca file.")};
  r.onload=function(){
    var pack;try{pack=JSON.parse(r.result)}catch(e){toast("File bukan JSON yang valid.");return}
    if(!pack||pack.format!==FORMAT||!pack.data||typeof pack.data!=="object"){toast("File bukan save Hollow Crypt.");return}
    var ks=Object.keys(pack.data).filter(function(k){return PREFIX.test(k)&&typeof pack.data[k]==="string"});
    if(!ks.length){toast("File tidak berisi data progress.");return}
    var bad=ks.filter(function(k){if(k==="hollow-crypt-best"||k==="hc_mode_v1"||k==="hc_diff_v1"||k==="hollowCrypt.dungeonTheme")return false;try{JSON.parse(pack.data[k]);return false}catch(e){return true}});
    if(bad.length){toast("Data rusak: "+bad[0]);return}
    if(!confirm("Import akan MENIMPA progress saat ini ("+ks.length+" data"+(pack.exportedAt?", diekspor "+pack.exportedAt.slice(0,16).replace("T"," "):"")+"). Lanjutkan?"))return;
    try{
      var old=keys();
      var set=Storage.prototype.setItem;
      old.forEach(function(k){localStorage.removeItem(k)});
      ks.forEach(function(k){set.call(localStorage,k,pack.data[k])});
      /* cegah modul game menimpa data impor sebelum reload */
      Storage.prototype.setItem=function(){};
      Storage.prototype.removeItem=function(){};
      toast("Import berhasil. Memuat ulang...");
      setTimeout(function(){location.reload()},700);
    }catch(e){toast("Import gagal: "+e.message)}
  };
  r.readAsText(file);
}
function init(){
  var e=document.getElementById("btn-export-data"),i=document.getElementById("btn-import-data"),f=document.getElementById("file-import-data");
  if(!e||!i||!f)return;
  e.addEventListener("click",exportData);
  i.addEventListener("click",function(){f.value="";f.click()});
  f.addEventListener("change",function(){importData(f.files&&f.files[0])});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
window.__progressIO={exportData:exportData,importData:importData};
})();
});
