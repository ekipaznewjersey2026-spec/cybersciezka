"use strict";
// Motyw ustawiany przed pierwszym malowaniem (bez białego błysku).
window.zastosujWyglad=function(s){
 const u=(s&&s.set)||{},d=document.documentElement.dataset;
 const mode=u.themeMode||(s&&s.theme)||"dark";
 d.theme=mode==="system"?(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"):mode;
 const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=d.theme==="light"?"#f3f5fc":(({black:"#000000",gray:"#16181d"})[u.variant]||"#060914");
 d.variant=u.variant||"navy";d.accent=u.accent||"green";d.size=u.size||"m";d.width=u.width||"normal";d.density=u.density||"comfy";d.motion=u.motion?"off":"on";
};
try{matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{try{zastosujWyglad(JSON.parse(localStorage.getItem("cybersciezka-v1")||"null"))}catch(e){}})}catch(e){}
try{zastosujWyglad(JSON.parse(localStorage.getItem("cybersciezka-v1")||"null"))}catch(e){zastosujWyglad(null)}
