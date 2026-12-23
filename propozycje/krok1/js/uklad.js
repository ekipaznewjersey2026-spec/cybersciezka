"use strict";
// Układ: lewy panel, menu mobilne, wyszukiwarka Ctrl+K. Nie zmienia danych ani routera.
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const side=$("#side"),nav=$("#nav");if(!side||!nav)return;
const widok=$("#view"),pasek=$("header.top"),przyciskMenu=$("#menuBtn"),zamknijBtn=$("#zamknijMenu");
const telefon=matchMedia("(max-width:820px)");

// ---------- odnośniki dodawane przez inne skrypty (np. certyfikaty.js) ----------
function uporzadkuj(a){
 const href=a.getAttribute("href");
 if($$(".grupa a",nav).some(x=>x.getAttribute("href")===href)){a.remove();return}
 const ostatnia=$('.grupa[data-grupa="system"]',nav);if(ostatnia)ostatnia.appendChild(a);
}
$$(":scope>a",nav).forEach(uporzadkuj);
new MutationObserver(()=>{$$(":scope>a",nav).forEach(uporzadkuj);zaznacz()}).observe(nav,{childList:true});

// ---------- aktywna pozycja ----------
const CEL={haslo:"encyklopedia",encquiz:"encyklopedia",pokoj:"pokoje",praktyka:"pokoje",lekcja:"sciezki",test:"sciezki",modul:"sciezki",projekt:"sciezki",mapa:"sciezki",droga:"role",rola:"role",quiz:"role",certyfikat:"certyfikaty",reset:"konto",potwierdz:"konto"};
const klucz=h=>h.replace(/^#/,"").split("-")[0]||"dzisiaj";
function zaznacz(){
 const n=klucz(location.hash),cel=CEL[n]||n;
 $$('#nav a, .stopka a',side).forEach(a=>{
  const on=klucz(a.getAttribute("href")||"")===cel;
  a.classList.toggle("on",on);
  if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
 });
}
addEventListener("hashchange",zaznacz);
// app.js po narysowaniu widoku ustawia klasę po swojemu, więc poprawiamy po każdym rysowaniu.
if(widok)new MutationObserver(zaznacz).observe(widok,{childList:true});
zaznacz();

// ---------- menu mobilne (klasę "open" przełącza app.js) ----------
let byloOtwarte=false;
const zamknijMenu=()=>side.classList.remove("open");
function stanMenu(){
 const otwarte=telefon.matches&&side.classList.contains("open");
 document.body.classList.toggle("menu-open",otwarte);
 if(przyciskMenu)przyciskMenu.setAttribute("aria-expanded",String(otwarte));
 if(widok)widok.inert=otwarte;
 if(pasek)pasek.inert=otwarte;
 if(otwarte&&!byloOtwarte)requestAnimationFrame(()=>zamknijBtn&&zamknijBtn.focus());
 if(!otwarte&&byloOtwarte&&przyciskMenu&&telefon.matches)przyciskMenu.focus();
 byloOtwarte=otwarte;
}
new MutationObserver(stanMenu).observe(side,{attributes:true,attributeFilter:["class"]});
if(zamknijBtn)zamknijBtn.addEventListener("click",zamknijMenu);
addEventListener("keydown",e=>{if(e.key==="Escape"&&side.classList.contains("open"))zamknijMenu()});
telefon.addEventListener("change",()=>{zamknijMenu();stanMenu()});
stanMenu();

// ---------- statystyki w stopce: bez emoji na początku wiersza ----------
const statystyki=$("#sideStats");
function czysc(){
 $$(":scope>div",statystyki).forEach(d=>{
  const t=d.firstChild;
  if(t&&t.nodeType===3){const nowy=t.nodeValue.replace(/^[^\p{L}\p{N}<]+/u,"");if(nowy!==t.nodeValue)t.nodeValue=nowy}
 });
}
if(statystyki){new MutationObserver(czysc).observe(statystyki,{childList:true});czysc()}

// ---------- kolor paska przeglądarki zgodny z motywem ----------
const meta=$('meta[name="theme-color"]');
function kolorPaska(){if(meta){const k=getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();if(k)meta.content=k}}
new MutationObserver(kolorPaska).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme","data-variant","data-lv"]});
kolorPaska();

// ---------- wyszukiwarka ----------
const norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ł/g,"l");
const STR=[["Dzisiaj","dzisiaj"],["Pokoje (pulpit Linuksa)","pokoje"],["Ścieżki","sciezki"],["Quizy ról","role"],["Postępy","postepy"],["Encyklopedia","encyklopedia"],["Fiszki","fiszki"],["Linux: ściąga","linux-sciaga"],["Wyzwanie dnia","wyzwanie"],["Powtórki","powtorki"],["Zakładki","zakladki"],["Ranking","ranking"],["Ustawienia","ustawienia"],["Konto","konto"],["Prywatność","prywatnosc"]];
function baza(){
 const b=STR.map(([t,h])=>({t,h:"#"+h,k:"Strona",n:norm(t)}));
 try{Object.values(window.POKOJE||{}).forEach(r=>b.push({t:r.title||r.t||r.id,h:"#pokoj-"+r.id,k:"Pokój",n:norm((r.title||r.t||"")+" "+r.id)}))}catch(e){}
 try{(window.ENC||[]).forEach(h=>b.push({t:h.n,h:"#haslo-"+h.id,k:"Hasło",n:norm(h.n+" "+(h.e||"")+" "+h.id)}))}catch(e){}
 try{Object.values(window.LEKCJE||{}).forEach(l=>b.push({t:l.title,h:"#lekcja-"+l.id,k:"Lekcja",n:norm(l.title)}))}catch(e){}
 return b;
}
let B=null,dlg=null,sel=0,wyn=[];
function otworz(){
 B=B||baza();
 if(!dlg){
  dlg=document.createElement("div");dlg.id="paleta";dlg.setAttribute("role","dialog");dlg.setAttribute("aria-label","Wyszukiwarka");
  dlg.innerHTML='<div class="pbox"><input id="pq" type="search" autocomplete="off" placeholder="Szukaj haseł, pokoi, lekcji, poleceń…" aria-label="Szukaj"><div id="pw" role="listbox"></div><div class="pst small mut">↑↓ wybór · Enter otwórz · Esc zamknij</div></div>';
  document.body.appendChild(dlg);
  dlg.onclick=e=>{if(e.target===dlg)zamknij()};
  $("#pq").oninput=szukaj;
  $("#pq").onkeydown=e=>{
   if(e.key==="ArrowDown"){sel=Math.min(wyn.length-1,sel+1);rys();e.preventDefault()}
   else if(e.key==="ArrowUp"){sel=Math.max(0,sel-1);rys();e.preventDefault()}
   else if(e.key==="Enter"&&wyn[sel]){location.hash=wyn[sel].h;zamknij()}
   else if(e.key==="Escape")zamknij();
  };
 }
 dlg.hidden=false;$("#pq").value="";szukaj();setTimeout(()=>$("#pq").focus(),0);
}
function zamknij(){if(dlg)dlg.hidden=true}
function szukaj(){
 const q=norm($("#pq").value).trim();const ws=q.split(/\s+/).filter(Boolean);
 wyn=(ws.length?B.filter(x=>ws.every(w=>x.n.includes(w))).sort((a,b)=>(b.n.startsWith(q)-a.n.startsWith(q))||(a.k==="Strona"?-1:0)-(b.k==="Strona"?-1:0)):B.filter(x=>x.k==="Strona")).slice(0,30);
 sel=0;rys();
}
function rys(){
 $("#pw").innerHTML=wyn.map((x,i)=>`<a href="${x.h}" role="option" class="${i===sel?"sel":""}" aria-selected="${i===sel}"><span>${x.t.replace(/</g,"&lt;")}</span><em>${x.k}</em></a>`).join("")||'<p class="mut" style="padding:14px">Nic nie znaleziono.</p>';
 $$("#pw a").forEach(a=>a.addEventListener("click",zamknij));
 const s=$("#pw a.sel");if(s)s.scrollIntoView({block:"nearest"});
}
const przyciskSzukaj=$("#szukaj");
if(przyciskSzukaj)przyciskSzukaj.addEventListener("click",()=>{zamknijMenu();otworz()});
addEventListener("keydown",e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();otworz()}
 else if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!document.activeElement.closest(".xterm,.pwrap")){e.preventDefault();otworz()}
});
})();
