"use strict";
// Encyklopedia cyberbezpieczeństwa: hasła, poziomy, grupy, wyszukiwarka, postęp "znam".
const ENC_MAP=()=>ENC._m||(ENC._m=Object.fromEntries(ENC.map(h=>[h.id,h])));
const ENC_GRM=()=>Object.fromEntries(ENC_GR.map(g=>[g.id,g]));
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ł/g,"l");
const encFiltr=()=>({p:ust("encP",0),g:ust("encG",""),s:ust("encS","")});
function encLista(f,q,opt){
 const v=norm(q||"");
 return ENC.filter(h=>(!f.p||h.p===f.p)&&(!f.g||h.g===f.g)&&(!f.s||h.s===f.s)&&(!opt.nieznane||!S.znam[h.id])&&(!opt.zakl||S.zak["enc:"+h.id])&&(!opt.lit||norm(h.n)[0]===opt.lit)&&(!v||norm(h.n+" "+(h.e||"")+" "+h.d+" "+(h.tagi||"")).includes(v)))
  .sort((a,b)=>a.n.localeCompare(b.n,"pl"))}
const pozPill=p=>`<span class="pill p${p}" title="${esc(ENC_POZ[p-1][1])}">${ENC_POZ[p-1][0]}</span>`;
function znamPrzelacz(id){
 if(S.znam[id]){const z={...S.znam};delete z[id];S.znam=z;save();return false}
 S.znam={...S.znam,[id]:day()};
 // XP: raz za hasło, najwyżej 20 dziennie (serwer sprawdza to samo).
 const dzis=Object.keys(S.xpLog).filter(k=>k.startsWith("enc:")&&day(0)===new Date(S.xpLog[k][2]).toLocaleDateString("sv")).length;
 if(dzis<20)addXP("enc:"+id,1,"Hasło");else save();
 return true}
function dodajDoFiszek(id){const n=(S.fkAkt||{});S.fkAkt={...n,["e:"+id]:Date.now()};save();toast("Karty tego hasła będą wprowadzane w fiszkach jako pierwsze.")}
function wierszHasla(h){
 return `<article class="card haslo"><div class="row" style="justify-content:space-between;align-items:flex-start"><h3 style="margin:0"><a href="#haslo-${h.id}">${esc(h.n)}</a>${h.e&&h.e!==h.n?` <span class="mut small">(${esc(h.e)})</span>`:""}</h3>${pozPill(h.p)}</div><p>${esc(h.d)}</p>
 <div class="row small"><button class="ghost" data-z="${h.id}" aria-pressed="${!!S.znam[h.id]}">${S.znam[h.id]?"✓ Znam":"Znam to"}</button><button class="ghost" data-f="${h.id}">★ Ćwicz w fiszkach</button><span class="mut">${esc(ENC_GRM()[h.g].n)} › ${esc(ENC_GRM()[h.g].s.find(x=>x[0]===h.s)?.[1]||"")}</span></div></article>`}
function podepnij(el){
 el.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>{const on=znamPrzelacz(b.dataset.z);b.textContent=on?"✓ Znam":"Znam to";b.setAttribute("aria-pressed",on);if(el.querySelector("#postep"))rysPostep(el)});
 el.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>dodajDoFiszek(b.dataset.f))}
function rysPostep(el){
 const g=ENC_GR.map(g=>{const l=ENC.filter(h=>h.g===g.id),k=l.filter(h=>S.znam[h.id]).length;return`<div class="small"><b>${g.i} ${esc(g.n)}</b> <span class="mut">${k}/${l.length}</span><div class="bar"><b style="width:${pct(k,l.length||1)}%;background:var(--green)"></b></div></div>`}).join("");
 el.querySelector("#postep").innerHTML=g}
V.slownik=el=>{location.replace("#encyklopedia")};
V.encyklopedia=(el,arg)=>{
 const opt={nieznane:false,zakl:false,lit:""};let q="";
 const slowo=()=>{const w=ENC.filter(h=>!ust("encP",0)||h.p===ust("encP",0));if(!w.length)return null;const d=new Date(day()+"T12:00:00");return w[Math.floor(d/864e5)%w.length]};
 const rys=()=>{
  const f=encFiltr(),lista=encLista(f,q,opt),g=ENC_GRM()[f.g];
  const liczby=[0,1,2,3,4,5].map(p=>p?ENC.filter(h=>h.p===p&&(!f.g||h.g===f.g)).length:ENC.filter(h=>!f.g||h.g===f.g).length);
  const lit=[...new Set(ENC.map(h=>norm(h.n)[0]))].sort();
  el.querySelector("#poz").innerHTML=["Wszystkie",...ENC_POZ.map(x=>x[0])].map((n,p)=>`<button class="${f.p===p?"":"ghost"}" data-p="${p}" aria-pressed="${f.p===p}" title="${p?esc(ENC_POZ[p-1][1]):"Wszystkie poziomy"}">${n} (${liczby[p]})</button>`).join("");
  el.querySelector("#grupy").innerHTML=ENC_GR.map(x=>`<button class="${f.g===x.id?"":"ghost"}" data-g="${x.id}" aria-pressed="${f.g===x.id}">${x.i} ${esc(x.n)} <span class="mut">(${ENC.filter(h=>h.g===x.id&&(!f.p||h.p===f.p)).length})</span></button>`).join("");
  el.querySelector("#podgrupy").innerHTML=g?`<p class="mut small">${esc(g.o)}</p>`+[["","Wszystkie podkategorie"],...g.s].map(x=>`<button class="${f.s===x[0]?"":"ghost"}" data-s="${x[0]}">${esc(x[1])}${x[0]?` (${ENC.filter(h=>h.g===g.id&&h.s===x[0]&&(!f.p||h.p===f.p)).length})`:""}</button>`).join(""):"";
  el.querySelector("#az").innerHTML=lit.map(l=>`<button class="${opt.lit===l?"":"ghost"}" data-l="${l}">${l.toUpperCase()}</button>`).join("");
  el.querySelector("#wyn").innerHTML=(lista.length?`<p class="mut">Pokazuję ${Math.min(lista.length,60)} z ${lista.length}.</p>`:"<p>Brak haseł dla tych filtrów. Zmień poziom albo kategorię.</p>")+lista.slice(0,60).map(wierszHasla).join("")+(lista.length>60?'<button id="wiecej" class="ghost">Pokaż więcej</button>':"");
  podepnij(el);rysPostep(el);
  const w=el.querySelector("#wiecej");if(w)w.onclick=()=>{el.querySelector("#wyn").insertAdjacentHTML("beforeend",lista.slice(60).map(wierszHasla).join(""));w.remove();podepnij(el)};
  el.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{ustaw("encP",+b.dataset.p);rys()});
  el.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{ustaw("encG",ust("encG","")===b.dataset.g?"":b.dataset.g);ustaw("encS","");rys()});
  el.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{ustaw("encS",b.dataset.s);rys()});
  el.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{opt.lit=opt.lit===b.dataset.l?"":b.dataset.l;rys()})};
 const sw=slowo();
 el.innerHTML=`<h1>Encyklopedia cyberbezpieczeństwa</h1><p class="mut">${ENC.length} haseł. Wybierz poziom, kategorię albo szukaj. Hasła to materiał do nauki, nie instrukcje ataków.</p>
 ${sw?`<div class="card"><span class="mut small">Hasło dnia</span><h3 style="margin:.2rem 0"><a href="#haslo-${sw.id}">${esc(sw.n)}</a> ${pozPill(sw.p)}</h3><p>${esc(sw.d)}</p></div>`:""}
 <p class="row"><a class="btn ghost" href="#encquiz">Quiz z Encyklopedii</a></p>
 <details class="card"><summary><b>Jak czytać poziomy</b></summary><ul>${ENC_POZ.map((x,i)=>`<li><b>${x[0]}</b>: ${esc(x[1])}</li>`).join("")}</ul></details>
 <div class="row" id="poz" role="group" aria-label="Poziom"></div>
 <input id="f" placeholder="Szukaj hasła (także po angielsku)…" aria-label="Szukaj w encyklopedii" style="margin:.6rem 0">
 <div class="row" id="grupy" role="group" aria-label="Kategoria"></div><div class="row" id="podgrupy"></div>
 <div class="row small" style="margin:.6rem 0"><label><input type="checkbox" id="nz"> tylko te, których jeszcze nie znam</label><label><input type="checkbox" id="zk"> tylko zakładki</label></div>
 <div class="row small" id="az" role="group" aria-label="Litera"></div>
 <div id="wyn"></div><h2>Twój postęp</h2><div class="grid" id="postep"></div>`;
 $("#f").oninput=e=>{q=e.target.value;rys()};$("#nz").onchange=e=>{opt.nieznane=e.target.checked;rys()};$("#zk").onchange=e=>{opt.zakl=e.target.checked;rys()};
 rys()};
V.haslo=(el,id)=>{
 const h=ENC_MAP()[id];if(!h)return V.encyklopedia(el);
 const g=ENC_GRM()[h.g],sub=g.s.find(x=>x[0]===h.s)?.[1]||"",kol=ENC.filter(x=>x.g===h.g&&x.s===h.s).sort((a,b)=>a.n.localeCompare(b.n,"pl")),i=kol.indexOf(h);
 const zr=h.src.map(s=>ENC_ZR[s]?`<a href="${ENC_ZR[s][1]}" target="_blank" rel="noopener noreferrer">${esc(ENC_ZR[s][0])}</a>`:"").filter(Boolean).join(" · ");
 const pow=h.r.map(r=>ENC_MAP()[r]).filter(Boolean).map(r=>`<a class="btn ghost" href="#haslo-${r.id}">${esc(r.n)}</a>`).join(" ");
 el.innerHTML=`<p class="small"><a href="#encyklopedia">← Encyklopedia</a> › ${g.i} ${esc(g.n)} › ${esc(sub)}</p><div class="lesson"><h1>${esc(h.n)} ${pozPill(h.p)}</h1>
 ${h.e&&h.e!==h.n?`<p class="mut">Po angielsku: <b>${esc(h.e)}</b>${h.wym?` (czyt. ${esc(h.wym)})`:""}</p>`:""}
 <p class="lead"><b>${esc(h.d)}</b></p><h2>Wyjaśnienie</h2><p>${esc(h.w)}</p>${h.x?`<h2>Przykład</h2><p>${esc(h.x)}</p>`:""}${h.z?`<h2>Po co to wiedzieć</h2><p>${esc(h.z)}</p>`:""}
 ${h.uw?`<h2>Uwaga na pomyłki</h2><p>${esc(h.uw)}</p>`:""}
 ${pow?`<h2>Powiązane hasła</h2><p class="row">${pow}</p>`:""}
 <div class="row"><button id="zn" class="${S.znam[h.id]?"":"ghost"}">${S.znam[h.id]?"✓ Znam to":"Znam to"}</button><button class="ghost" id="fk">★ Ćwicz w fiszkach</button><button class="ghost" id="zk">${S.zak["enc:"+h.id]?"★ W zakładkach":"☆ Zakładka"}</button></div>
 <p class="small mut">Źródła: ${zr||"brak"}. Hasło zredagowane na podstawie tych źródeł; przed ważnymi decyzjami sprawdź treść w źródle.</p>
 <p class="row small">${i>0?`<a class="btn ghost" href="#haslo-${kol[i-1].id}">← ${esc(kol[i-1].n)}</a>`:""}${i<kol.length-1?`<a class="btn ghost" href="#haslo-${kol[i+1].id}">${esc(kol[i+1].n)} →</a>`:""}</p></div>`;
 $("#zn").onclick=()=>{znamPrzelacz(h.id);V.haslo(el,id)};$("#fk").onclick=()=>dodajDoFiszek(h.id);
 $("#zk").onclick=()=>{S.zak={...S.zak,["enc:"+h.id]:S.zak["enc:"+h.id]?0:Date.now()};save();V.haslo(el,id)}};
// Podkreślanie haseł z Encyklopedii w tekście lekcji (okienko z definicją).
function podkreslHasla(root){
 if(!window.ENC||!ENC.length||!root)return;
 const idx=ENC.filter(h=>h.n.length>3&&h.p<=3).sort((a,b)=>b.n.length-a.n.length).slice(0,400);
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest("a,code,button,pre,textarea,input,h1,h2,h3,.enc")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
 const wezly=[];while(walker.nextNode())wezly.push(walker.currentNode);const uzyte=new Set();
 for(const n of wezly){let t=n.nodeValue,zm=false;for(const h of idx){if(uzyte.has(h.id))continue;const re=new RegExp("(^|[^\\p{L}\\p{N}])("+h.n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?![\\p{L}\\p{N}])","iu");const m=re.exec(t);if(!m)continue;uzyte.add(h.id);zm=true;
   const a=m.index+m[1].length;const sp=document.createElement("span");sp.className="enc";sp.tabIndex=0;sp.dataset.id=h.id;sp.textContent=m[2];
   const before=document.createTextNode(t.slice(0,a)),after=document.createTextNode(t.slice(a+m[2].length));n.replaceWith(before,sp,after);break}}
 root.querySelectorAll(".enc").forEach(s=>{const h=ENC_MAP()[s.dataset.id];s.title=h.d;s.onclick=()=>toast(`${h.n}: ${h.d} (więcej w Encyklopedii)`)})}
