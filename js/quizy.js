"use strict";
// Mapa ścieżek, quiz "W którą drogę" i quizy ról.
const gotowy=id=>!!(LEKCJE[id]||POKOJE[id]);
const zrobiony=id=>POKOJE[id]?ukonczony(POKOJE[id]):!!S.done[id];
const adres=id=>(POKOJE[id]?"#pokoj-":"#lekcja-")+id;
const pokojInfo=id=>{for(const s of SCIEZKI)for(const m of s.modules)for(const r of m.rooms)if(r[0]===id)return r};
// stałe, ale przemieszane kolejności odpowiedzi
const mieszaj=(n,seed)=>{let h=7;for(const c of seed)h=(h*31+c.charCodeAt(0))>>>0;const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){h=(h*1103515245+12345)>>>0;const j=(h>>>16)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};

V.sciezki=el=>{
 el.innerHTML=`<h1>Ścieżki</h1><p class="row"><a href="#mapa">Drzewko umiejętności</a></p><p class="mut">Wszystko, co jest i co powstanie. Ścieżka → moduł → pokój → zadanie.</p>
 <div class="row"><a class="btn" href="#droga">🧭 W którą drogę iść?</a><a class="btn ghost" href="#role">🎯 Quizy ról</a></div>
 ${SCIEZKI.map((s,i)=>{const all=s.modules.flatMap(m=>m.rooms),g=all.filter(r=>gotowy(r[0])).length;return`<details class="card sciezka"${i?"":" open"}><summary><b>${s.icon} ${esc(s.name)}</b> <span class="pill ${g?"open":""}">${g?`gotowe ${g} z ${all.length}`:"w przygotowaniu"}</span></summary><p class="mut">${esc(s.desc)}</p>
  ${s.modules.map(m=>`<h3>${esc(m.name)}</h3><ul class="pokoje">${m.rooms.map(([id,t,typ,poz,min])=>{const meta=POKOJE_META[id];const info=[typ,poz,min&&min+" min"].filter(Boolean).join(" · ");
   return gotowy(id)?`<li><a href="${adres(id)}">${zrobiony(id)?"✅":"▶"} ${esc(t)}</a> <span class="small mut">${info}${meta?` · ćwiczy: ${esc(meta[1])} · narzędzia: ${esc(meta[2])}${meta[0].length?` · wcześniej: ${meta[0].map(x=>esc(pokojInfo(x)[1])).join(", ")}`:""}`:""}</span></li>`
   :`<li class="plan">⏳ ${esc(t)} <span class="small">${info?info+" · ":""}w przygotowaniu</span></li>`}).join("")}</ul>`).join("")}</details>`}).join("")}`};

// Punktacja quizu o drodze
const punkty=s=>Object.fromEntries(s.split(" ").map(x=>[QUIZ_DROGA.klucze[x[0]],+x.slice(1)]));
function wynikDrogi(ans){const Q=QUIZ_DROGA,got={},max={},why={};
 Q.pref.forEach(([q,opts],i)=>{const best={};for(const[,p]of opts)for(const[k,v]of Object.entries(punkty(p)))best[k]=Math.max(best[k]||0,v);
  for(const k in best)max[k]=(max[k]||0)+best[k];const o=opts[ans["p"+i]];if(o)for(const[k,v]of Object.entries(punkty(o[1]))){got[k]=(got[k]||0)+v;(why[k]||=[]).push([v,q,o[0]])}});
 const top=Object.values(Q.klucze).map(k=>({id:k,pct:pct(got[k]||0,max[k]),why:(why[k]||[]).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>[x[1],x[2]])})).sort((a,b)=>b.pct-a.pct);
 return{top,wiedza:Q.wiedza.filter((_,i)=>ans["w"+i]===0).length,date:day()}}

V.droga=el=>{
 const Q=QUIZ_DROGA,st=S.droga.ans?S.droga:(S.droga={ans:{},wynik:S.droga.wynik||null});
 const all=[...Q.pref.map((q,i)=>({k:"p"+i,q:q[0],o:q[1].map(x=>x[0])})),...Q.wiedza.map((q,i)=>({k:"w"+i,q:q[0],o:q[1],mix:true}))];
 if(st.wynik&&!st.nowy)return pokazWynik(el,st.wynik);
 let i=all.findIndex(x=>st.ans[x.k]===undefined);if(i<0){st.wynik=wynikDrogi(st.ans);st.nowy=false;save();return pokazWynik(el,st.wynik)}
 const x=all[i],order=x.mix?mieszaj(x.o.length,x.k+x.q):[...x.o.keys()];
 el.innerHTML=`<h1>🧭 W którą drogę iść?</h1>${bar(pct(i,all.length))}<p class="mut small">Pytanie ${i+1} z ${all.length} · ${x.mix?"wiedza: ustala poziom startowy, nie zgaduj":"Twoje preferencje: nie ma złych odpowiedzi"}</p>
 <div class="card"><h2>${esc(x.q)}</h2><div class="opcje">${order.map(j=>`<button class="ghost" data-j="${j}">${esc(x.o[j])}</button>`).join("")}${x.mix?`<button class="ghost" data-j="-1">Nie wiem</button>`:""}</div></div>
 <div class="row">${i?`<button class="ghost" id="wstecz">← Wstecz</button>`:""}<a class="btn ghost" href="#dzisiaj">Dokończę później</a></div>`;
 $$(".opcje button",el).forEach(b=>b.onclick=()=>{st.ans[x.k]=+b.dataset.j;save();V.droga(el)});
 const w=$("#wstecz");if(w)w.onclick=()=>{delete st.ans[all[i-1].k];save();V.droga(el)}};

function pokazWynik(el,w){
 const first=w.wiedza<3?["m1-l1","m1-l2","m1-l3","m1-l4","m1-l5","linux-flagi"]:["linux-flagi","m1-l1","m1-l2","m1-l3","m1-l4","m1-l5"];
 const next=first.find(id=>gotowy(id)&&!zrobiony(id)),poziom=w.wiedza<3?"od zera":w.wiedza<6?"znasz podstawy":"masz dobre podstawy";
 el.innerHTML=`<h1>🧭 Twój wynik</h1><div class="callout warn"><p>To wskazówka, nie diagnoza. Wszystkie ścieżki zostają otwarte.</p></div>
 <p>Wiedza na start: <b>${w.wiedza} z ${QUIZ_DROGA.wiedza.length}</b> (${poziom}).</p>
 ${w.top.slice(0,2).map((t,i)=>{const s=SCIEZKI.find(x=>x.id===t.id),r=ROLE[t.id];return`<div class="card"><h2>${i+1}. ${s.icon} ${esc(s.name)} · ${t.pct}%</h2>${bar(t.pct)}
  <h3>Dlaczego</h3><ul>${t.why.map(([q,a])=>`<li>${esc(q)} <b>${esc(a)}</b></li>`).join("")}</ul>
  <p><b>Zwykły dzień:</b> ${esc(r.day)}</p><p><b>Co jest trudne:</b> ${esc(r.hard)}</p>
  <div class="row"><a class="btn" href="${adres(s.modules.flatMap(m=>m.rooms)[0][0])}">Pierwszy pokój tej ścieżki →</a><a class="btn ghost" href="#rola-${t.id}">Sprawdź się w quizie tej roli</a></div></div>`}).join("")}
 <div class="card"><h3>Pozostałe ścieżki</h3><ul>${w.top.slice(2).map(t=>`<li>${esc(SCIEZKI.find(x=>x.id===t.id).name)}: ${t.pct}%</li>`).join("")}</ul></div>
 ${next?`<p><a class="btn xl" href="${adres(next)}">Zacznij od: ${esc(pokojInfo(next)[1])} →</a></p>`:`<p>Pokoje podstaw masz za sobą. Wybierz ścieżkę na mapie i ćwicz dalej.</p>`}
 <div class="row"><button class="ghost" id="znowu">↺ Rozwiąż jeszcze raz</button><a class="btn ghost" href="#sciezki">🗺️ Mapa ścieżek</a></div>`;
 $("#znowu").onclick=()=>{S.droga={ans:{},wynik:w,nowy:true};save();V.droga(el)}}

const losuj=(n,k,uzyte=[])=>{let w=[...Array(n).keys()].filter(i=>!uzyte.includes(i));if(w.length<k)w=[...Array(n).keys()];for(let i=w.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[w[i],w[j]]=[w[j],w[i]]}return w.slice(0,k).sort((a,b)=>a-b)};
const zestawRoli=(id,st)=>{const r=ROLE[id];if(!st.pick){if(st.v2||(!Object.keys(st.ans||{}).length&&!st.date)){st.v2=true;st.pick={f:losuj(r.fit.length,5,st.uzyteF),k:losuj(r.know.length,5,st.uzyteK)}}else st.pick={f:[0,1,2,3,4],k:[0,1,2,3,4]};st.uzyteF=[...(st.uzyteF||[]),...st.pick.f];st.uzyteK=[...(st.uzyteK||[]),...st.pick.k]}return st.pick};

window.nowy=()=>!S.drogaPomin&&!S.droga.wynik&&!Object.keys(S.droga.ans||{}).length&&!Object.keys(S.role||{}).length&&!Object.keys(S.done||{}).length&&!S.xp;
V.start=el=>{
 el.innerHTML=`<section class="hero"><p class="kicker">Witaj w CyberŚcieżce</p><h1>Pierwsze pytanie: co Cię najbardziej ciągnie?</h1><p>Wybierz kierunek, a dostaniesz krótki quiz tej roli: 5 sytuacji z pracy i 5 pytań z wiedzy. Nie ma złych odpowiedzi, a wszystkie ścieżki zostają otwarte. Quiz możesz powtarzać z innymi pytaniami.</p></section>
 <div class="grid">${SCIEZKI.filter(s=>ROLE[s.id]).map(s=>`<a class="card link" href="#rola-${s.id}"><h3>${s.icon} ${esc(ROLE[s.id].name)}</h3><p class="mut small">${esc(ROLE[s.id].day)}</p></a>`).join("")}</div>
 <div class="row"><a class="btn" href="#droga">🧭 Nie wiem, zrób dłuższy quiz (28 pytań)</a><button class="ghost" id="start-pomin">Pomiń i zacznij od podstaw</button></div>`;
 $("#start-pomin").onclick=()=>{S.drogaPomin=1;save();location.hash="#lekcja-m1-l1"}};
const wynikRoli=id=>{const st=S.role[id]||{ans:{}},a=st.ans||{},r=ROLE[id],z=st.pick||{f:[0,1,2,3,4],k:[0,1,2,3,4]};const f=z.f.map(i=>a["f"+i]).filter(x=>x!==undefined),k=z.k.filter(i=>a["k"+i]!==undefined);
 return{done:f.length+k.length,all:z.f.length+z.k.length,fit:pct(f.reduce((s,x)=>s+x,0),2*z.f.length),know:z.k.filter(i=>a["k"+i]===0).length}};

V.role=el=>{const l=Object.keys(ROLE).map(id=>({id,w:wynikRoli(id)})),pelne=l.filter(x=>x.w.done===x.w.all).sort((a,b)=>b.w.fit-a.w.fit);
 el.innerHTML=`<h1>Quizy</h1><p class="row"><a class="btn ghost" href="#droga">W którą drogę iść?</a></p><p class="mut">Każdy quiz to 5 prawdziwych sytuacji z pracy i 5 pytań z wiedzy. Zajmuje kilka minut.</p>
 ${pelne.length?`<div class="card"><h2>Co do Ciebie najbardziej pasuje</h2>${pelne.map((x,i)=>`<p><b>${i+1}. ${esc(ROLE[x.id].name)}</b> · pasuje ${x.w.fit}% · wiedza ${x.w.know}/5</p>${bar(x.w.fit)}`).join("")}<p class="small mut">${pelne.length<l.length?`Rozwiązane quizy: ${pelne.length} z ${l.length}. Porównanie będzie pełniejsze po kolejnych.`:"Masz wszystkie quizy."} Procent pokazuje, jak oceniasz te sytuacje, a nie czy sobie poradzisz.</p></div>`:""}
 <div class="grid">${l.map(({id,w})=>`<a class="card link" href="#rola-${id}"><h3>${SCIEZKI.find(s=>s.id===id).icon} ${esc(ROLE[id].name)}</h3><span class="pill ${w.done===w.all?"done":"open"}">${w.done===w.all?`pasuje ${w.fit}% · wiedza ${w.know}/5`:w.done?`w trakcie ${w.done}/${w.all}`:"nierozwiązany"}</span></a>`).join("")}</div>`};

V.rola=(el,id)=>{const r=ROLE[id];if(!r)return V.role(el);const st=S.role[id]||={ans:{}};const z=zestawRoli(id,st);save();
 const rysuj=()=>{const w=wynikRoli(id),skala=[["To mnie kręci",2],["Dam radę",1],["To nie dla mnie",0]];
  el.innerHTML=`<p class="kicker">🎯 Quiz roli</p><h1>${esc(r.name)}</h1><p>${esc(r.day)}</p><p class="mut"><b>Trudne:</b> ${esc(r.hard)}</p>
  <p class="small mut">Profil ECSF (ENISA): ${esc(r.ecsf)} · <a href="https://www.enisa.europa.eu/topics/cybersecurity-education/european-cybersecurity-skills-framework" target="_blank" rel="noopener">ramy ECSF</a>${r.src?` · <a href="${r.src}" target="_blank" rel="noopener">opis pracy (Wiz)</a>`:""} · sprawdzono 17.12.2026. Opis dnia to uproszczenie.</p>
  ${bar(pct(w.done,w.all))}<h2>Czy to Ci pasuje?</h2>
  ${z.f.map(i=>{const t=r.fit[i];return`<div class="card"><p>${esc(t)}</p><div class="row">${skala.map(([n,v])=>`<button class="${st.ans["f"+i]===v?"":"ghost"}" aria-pressed="${st.ans["f"+i]===v}" data-k="f${i}" data-v="${v}">${n}</button>`).join("")}</div></div>`}).join("")}
  <h2>Sprawdź wiedzę</h2>
  ${z.k.map(i=>{const[q,o,why]=r.know[i];const a=st.ans["k"+i],d=a!==undefined;return`<div class="card"><p><b>${esc(q)}</b></p><div class="opcje">${mieszaj(o.length,id+i).map(j=>`<button class="ghost ${d&&j===0?"dobra":d&&j===a?"zla":""}" data-k="k${i}" data-v="${j}" ${d?"disabled":""}>${d&&j===0?"✅ ":d&&j===a?"❌ ":""}${esc(o[j])}</button>`).join("")}</div>${d?`<p class="small" aria-live="polite">${esc(why)}</p>`:""}</div>`}).join("")}
  ${w.done===w.all?`<div class="card"><h2>Wynik: pasuje ${w.fit}% · wiedza ${w.know} z 5</h2><p>${w.fit>=70?"Te sytuacje wyraźnie Ci odpowiadają.":w.fit>=40?"Część Ci odpowiada, część mniej. Warto spróbować w praktyce.":"To raczej nie Twój klimat, ale praktyka może to zmienić."}</p><div class="row"><a class="btn" href="${adres(SCIEZKI.find(x=>x.id===id).modules.flatMap(m=>m.rooms)[0][0])}">Pierwszy pokój tej ścieżki</a><a class="btn ghost" href="#role">Porównaj role</a><button class="ghost" id="od-nowa">↺ Powtórz z innymi pytaniami</button></div>${(st.hist||[]).length?`<p class="small mut">Poprzednie podejścia: ${st.hist.map(h=>`${h.date}: pasuje ${h.fit}%, wiedza ${h.know}/5`).join(" · ")}</p>`:""}</div>`:""}`;
  $$("[data-k]",el).forEach(b=>b.onclick=()=>{st.ans[b.dataset.k]=+b.dataset.v;st.date=day();save();const y=scrollY;rysuj();scrollTo(0,y)});
  const n=$("#od-nowa");if(n)n.onclick=()=>{(st.hist||=[]).push({date:day(),fit:wynikRoli(id).fit,know:wynikRoli(id).know});st.ans={};st.pick=null;zestawRoli(id,st);save();V.rola(el,id);scrollTo(0,0)}};
 rysuj()};
