"use strict";
// Układ B: górny pasek, menu „Więcej”, wyszukiwarka Ctrl+K. Nie zmienia danych ani routera.
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$("#nav");if(!nav)return;
const GL=["dzisiaj","pokoje","sciezki","encyklopedia","fiszki","role"];
const lnk=h=>$$("a",nav).find(a=>a.getAttribute("href")==="#"+h);
const frag=document.createDocumentFragment();
GL.forEach(h=>{const a=lnk(h);if(a)frag.appendChild(a)});
const wiecej=document.createElement("details");wiecej.className="wiecej";
wiecej.innerHTML="<summary>Więcej</summary><div class=\"wmenu\"></div>";
const wm=$(".wmenu",wiecej);
$$("a",nav).forEach(a=>{if(a.id==="navKonto")return;wm.appendChild(a)});
const konto=$("#navKonto");
frag.appendChild(wiecej);nav.appendChild(frag);
// pole szukania na pasku
const sz=document.createElement("button");sz.type="button";sz.id="szukaj";sz.className="ghost";sz.innerHTML="<span>🔍 Szukaj</span><kbd>Ctrl K</kbd>";sz.setAttribute("aria-label","Szukaj w serwisie (Ctrl+K)");
const side=$("#side");const prawa=document.createElement("div");prawa.className="prawa";
prawa.append(sz,$("#sideStats"),$("#saved"),konto,$("#themeBtn"));
side.appendChild(prawa);{const tb=$("#themeBtn");tb.textContent="◐";tb.setAttribute("aria-label","Zmień motyw jasny/ciemny");tb.title="Jasny / ciemny"}
const st=$("#sideStats");
// stopka z bocznego menu: zgłoś błąd + prywatność do „Więcej”
const stopka=$("p.small",side);if(stopka){stopka.className="wstopka";wm.appendChild(stopka)}
const mapa={haslo:"encyklopedia",pokoj:"pokoje",lekcja:"sciezki",test:"sciezki",modul:"sciezki",rola:"role",quiz:"role",droga:"role"};
function zaznacz(){const n=(location.hash.slice(1)||"dzisiaj").split("-")[0],cel=mapa[n]||n;let w=false;
 $$("a",nav).forEach(a=>{const on=a.getAttribute("href")==="#"+cel;a.classList.toggle("on",on);if(on&&wm.contains(a))w=true});
 wiecej.classList.toggle("on",w);wiecej.open=false}
addEventListener("hashchange",zaznacz);setTimeout(zaznacz,0);setTimeout(zaznacz,400);
document.addEventListener("click",e=>{if(!e.target.closest(".wiecej"))wiecej.open=false});
// wyszukiwarka
const norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ł/g,"l");
const STR=[["Dzisiaj","dzisiaj"],["Pokoje (pulpit Linuksa)","pokoje"],["Ścieżki","sciezki"],["Quizy ról","role"],["Postępy","postepy"],["Encyklopedia","encyklopedia"],["Fiszki","fiszki"],["Linux: ściąga","linux-sciaga"],["Wyzwanie dnia","wyzwanie"],["Powtórki","powtorki"],["Zakładki","zakladki"],["Ranking","ranking"],["Ustawienia","ustawienia"],["Konto","konto"],["Prywatność","prywatnosc"]];
function baza(){const b=STR.map(([t,h])=>({t,h:"#"+h,k:"Strona",n:norm(t)}));
 try{Object.values(window.POKOJE||{}).forEach(r=>b.push({t:r.title||r.t||r.id,h:"#pokoj-"+r.id,k:"Pokój",n:norm((r.title||r.t||"")+" "+r.id)}))}catch(e){}
 try{(window.ENC||[]).forEach(h=>b.push({t:h.n,h:"#haslo-"+h.id,k:"Hasło",n:norm(h.n+" "+(h.e||"")+" "+h.id)}))}catch(e){}
 try{Object.values(window.LEKCJE||{}).forEach(l=>b.push({t:l.title,h:"#lekcja-"+l.id,k:"Lekcja",n:norm(l.title)}))}catch(e){}
 return b}
let B=null,dlg=null,sel=0,wyn=[];
function otworz(){B=B||baza();if(!dlg){dlg=document.createElement("div");dlg.id="paleta";dlg.setAttribute("role","dialog");dlg.setAttribute("aria-label","Wyszukiwarka");
 dlg.innerHTML="<div class=\"pbox\"><input id=\"pq\" type=\"search\" autocomplete=\"off\" placeholder=\"Szukaj haseł, pokoi, lekcji, poleceń…\" aria-label=\"Szukaj\"><div id=\"pw\" role=\"listbox\"></div><div class=\"pst small mut\">↑↓ wybór · Enter otwórz · Esc zamknij</div></div>";
 document.body.appendChild(dlg);dlg.onclick=e=>{if(e.target===dlg)zamknij()};
 $("#pq").oninput=szukaj;$("#pq").onkeydown=e=>{if(e.key==="ArrowDown"){sel=Math.min(wyn.length-1,sel+1);rys();e.preventDefault()}else if(e.key==="ArrowUp"){sel=Math.max(0,sel-1);rys();e.preventDefault()}else if(e.key==="Enter"&&wyn[sel]){location.hash=wyn[sel].h;zamknij()}else if(e.key==="Escape")zamknij()}}
 dlg.hidden=false;$("#pq").value="";szukaj();setTimeout(()=>$("#pq").focus(),0)}
function zamknij(){if(dlg)dlg.hidden=true}
function szukaj(){const q=norm($("#pq").value).trim();const ws=q.split(/\s+/).filter(Boolean);
 wyn=(ws.length?B.filter(x=>ws.every(w=>x.n.includes(w))).sort((a,b)=>(b.n.startsWith(q)-a.n.startsWith(q))||(a.k==="Strona"?-1:0)-(b.k==="Strona"?-1:0)):B.filter(x=>x.k==="Strona")).slice(0,30);sel=0;rys()}
function rys(){$("#pw").innerHTML=wyn.map((x,i)=>`<a href="${x.h}" role="option" class="${i===sel?"sel":""}" aria-selected="${i===sel}"><span>${x.t.replace(/</g,"&lt;")}</span><em>${x.k}</em></a>`).join("")||"<p class=\"mut\" style=\"padding:14px\">Nic nie znaleziono.</p>";
 $$("#pw a").forEach(a=>a.addEventListener("click",zamknij));const s=$("#pw a.sel");if(s)s.scrollIntoView({block:"nearest"})}
sz.onclick=otworz;
addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();otworz()}else if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!document.activeElement.closest(".xterm,.pwrap")){e.preventDefault();otworz()}});
})();
