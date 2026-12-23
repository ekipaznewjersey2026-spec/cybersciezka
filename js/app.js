"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")};
const pct=(a,b)=>b?Math.round(a/b*100):0;
const LEVELS=[["🧱","#39ffa0"],["🌐","#38d9ff"],["🐍","#ffd166"],["🔐","#a78bfa"],["🛡️","#60a5fa"],["🎯","#ff6b8a"]];

// ---------- model: moduły i odblokowywanie ----------
let MODS=[];
function buildModel(){let n=0;MODS=MAPA.flatMap((l,level)=>l[1].map(([name,titles],pos)=>{n++;const id="m"+n;
 return{id,n,level,pos,name,titles:titles.split("|"),ids:Object.keys(LEKCJE).filter(k=>k.startsWith(id+"-l")).sort((a,b)=>a.split("-l")[1]-b.split("-l")[1])}}))}
const mod=id=>MODS.find(m=>m.id===id);
const modOf=lid=>mod(lid.split("-")[0]);
const ready=m=>m.ids.length>0;
const passed=m=>(S.tests[m.id]||0)>=80;
const lessonsDone=m=>m.ids.filter(i=>S.done[i]).length;
const levelMods=l=>MODS.filter(m=>m.level===l);
const levelComplete=l=>levelMods(l).every(passed)&&!!S.proj[l];
// Zwraca null, gdy otwarte, albo tekst z warunkiem odblokowania.
function lockMod(m){
 if(window.ADMIN)return null;
 if(passed(m)||lessonsDone(m))return null;
 if(m.pos===0)return m.level===0||levelComplete(m.level-1)?null:`Ukończ wszystkie moduły i projekt poziomu ${m.level}`;
 const p=MODS[m.n-2];return passed(p)?null:`Zdaj test modułu „${p.name}” na min. 80%`}
function lockLesson(id){const m=modOf(id),i=m.ids.indexOf(id);
 if(window.ADMIN||S.done[id])return null;return lockMod(m)||(i>0&&!S.done[m.ids[i-1]]?`Najpierw ukończ lekcję „${LEKCJE[m.ids[i-1]].title}”`:null)}
const lockTest=m=>window.ADMIN||S.tests[m.id]!=null?null:lockMod(m)||(lessonsDone(m)<m.ids.length?"Najpierw ukończ wszystkie lekcje modułu":null);
const modState=m=>passed(m)?"done":lockMod(m)||!ready(m)?"locked":lessonsDone(m)||S.tests[m.id]!=null?"progress":"open";
const allLessons=()=>MODS.flatMap(m=>m.ids);
const nextLesson=()=>allLessons().find(i=>!S.done[i]&&!lockLesson(i));

// ---------- nagrody ----------
function toast(t,cls=""){const e=$("#toast");e.textContent=t;e.className="show "+cls;clearTimeout(toast.t);toast.t=setTimeout(()=>e.className="",t.length>60?5500:2800)}
function burst(){if(!ust("confetti",true)||ust("motion",false)||matchMedia("(prefers-reduced-motion:reduce)").matches)return;for(let i=0;i<28;i++){const s=document.createElement("i");s.className="spark";const a=Math.random()*6.28,r=80+Math.random()*180;s.style.cssText=`--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r}px;background:${LEVELS[i%6][1]}`;document.body.append(s);setTimeout(()=>s.remove(),900)}}
const BADGES=[
 ["first","🚀","Pierwszy krok","Ukończ 1 lekcję",()=>Object.keys(S.done).length>=1],
 ["m1","🧱","Moduł 1","Zdaj test modułu 1",()=>(S.tests.m1||0)>=80],
 ["perfect","💎","Bezbłędny","100% w teście modułu",()=>Object.values(S.tests).includes(100)],
 ["s7","🔥","Seria 7","7 dni nauki z rzędu",()=>streak()>=7],
 ["s30","🌋","Seria 30","30 dni nauki z rzędu",()=>streak()>=30],
 ["xp500","⭐","500 XP","Zbierz 500 XP",()=>S.xp>=500],
 ["flag","🚩","Łowca","Znajdź flagę w terminalu",()=>S.lab.flag],
 ["phish","👁️","Czujne oko","Oceń bezbłędnie skrzynkę",()=>S.lab.phish]];
const ring=(p,c="var(--green)")=>`<div class="ring" style="--p:${p};--c:${c}" role="img" aria-label="${p}%"><i>${p}%</i></div>`;
const bar=(p,c="var(--green)")=>`<div class="bar"><b style="width:${Math.min(100,p)}%;background:${c}"></b></div>`;
function stats(){$("#sideStats").innerHTML=`<div>🔥 <b>${streak()}</b> dni z rzędu</div><div class="xp">⭐ <b>${S.xp}</b> XP</div><div>🏅 ${poziom().nazwa}</div><div>🎯 Dziś ${S.days[day()]||0}/${S.goal}</div>${bar(pct(S.days[day()]||0,S.goal))}`}
const cardData=k=>{const[l,i]=k.split(":");return LEKCJE[l]?.cards[i]};
const due=()=>Object.keys(S.cards).filter(k=>S.cards[k].due<=day()&&cardData(k));
const locked=(el,why)=>el.innerHTML=`<div class="card center"><div class="big">🔒</div><h1>Zablokowane</h1><p>${esc(why)}</p><a class="btn" href="#dzisiaj">Kontynuuj naukę</a></div>`;

const V={};
V.dzisiaj=el=>{
 if(window.nowy&&nowy())return V.start(el);
 const next=nextLesson(), test=MODS.find(m=>ready(m)&&!passed(m)&&!lockTest(m));
 const m=next?modOf(next):test||MODS.filter(ready).at(-1);
 const h=next?{k:`${LEVELS[m.level][0]} Poziom ${m.level+1} · ${esc(m.name)}`,t:LEKCJE[next].title,d:LEKCJE[next].lead,a:"#lekcja-"+next}
  :test?{k:`${LEVELS[m.level][0]} ${esc(m.name)}`,t:"Test modułu",d:"Wszystkie lekcje za Tobą. Zdobądź min. 80%.",a:"#test-"+m.id}
  :{k:"Brawo!",t:"Dostępne moduły zaliczone 🎉",d:"Ćwicz dalej w pokojach ścieżek, powtórz fiszki albo sprawdź się w quizach ról.",a:"#sciezki"};
 const d=due().length, gp=Math.min(100,pct(S.days[day()]||0,S.goal));
 const zacheta=!S.droga.wynik&&!S.drogaPomin?`<div class="card" id="zacheta"><h3>🧭 Nie wiesz, w którą stronę iść?</h3><p class="mut">28 krótkich pytań pokaże dwie najlepiej pasujące ścieżki.</p><div class="row"><a class="btn" href="#droga">${Object.keys(S.droga.ans||{}).length?"Dokończ quiz":"Zrób quiz"}</a><button class="ghost" id="pomin">Pomiń</button></div></div>`:"";
 el.innerHTML=zacheta+`<section class="hero"><p class="kicker">${h.k}</p><h1>${esc(h.t)}</h1><p>${h.d}</p><a class="btn xl" href="${h.a}">Kontynuuj naukę →</a></section>
 <div class="grid">
  <div class="card row">${ring(gp)}<div><h3>Cel dzienny</h3><span class="mut">${S.days[day()]||0} z ${S.goal} XP</span></div></div>
  <div class="card row">${ring(pct(lessonsDone(m),m.ids.length),"var(--cyan)")}<div><h3>Moduł ${m.n}</h3><span class="mut">${lessonsDone(m)} z ${m.ids.length} lekcji</span></div></div>
  <a class="card link" href="#fiszki"><h3>🃏 Powtórka</h3><span class="num violet">${d}</span> <span class="mut">fiszek na dziś</span></a>
  <a class="card link" href="#postepy"><h3>🔥 Seria</h3><span class="num">${streak()}</span> <span class="mut">dni z rzędu</span></a>
 </div><nav class="row narzedzia" aria-label="Narzędzia"><a href="#encyklopedia">Encyklopedia</a><a href="#sciagi">Ściągi</a><a href="#szukaj">Szukaj w lekcjach</a><a href="#fiszki">Fiszki</a></nav>`;
 const p=$("#pomin");if(p)p.onclick=()=>{S.drogaPomin=1;save();$("#zacheta").remove()}};

let openMod=null;
V.mapa=el=>{
 let h=`<h1>Drzewko umiejętności</h1><p class="legend"><span class="pill done">✓ ukończone</span><span class="pill progress">◐ w trakcie</span><span class="pill open">● dostępne</span><span class="pill">🔒 zablokowane</span></p>`;
 const cur=nextLesson(); if(openMod===null)openMod=cur?modOf(cur).id:"m1";
 MAPA.forEach((l,i)=>{const[icon,color]=LEVELS[i],ms=levelMods(i);
  h+=`<section class="level" style="--lv:${color}"><div class="lvhead"><span class="lvicon">${icon}</span><div><h2>Poziom ${i+1}: ${esc(l[0])}</h2><span class="mut">${ms.filter(passed).length}/${ms.length} modułów</span></div></div><ol class="tree">`;
  ms.forEach(m=>{const st=modState(m),why=lockMod(m)||(ready(m)?null:"Moduł w przygotowaniu"),open=openMod===m.id;
   const glyph={done:"✓",progress:"◐",open:"▶",locked:"🔒"}[st];
   h+=`<li class="${st}"><button class="node-btn" data-m="${m.id}" aria-expanded="${open}"><span class="dot">${glyph}</span><span><b>${esc(m.name)}</b><small>${st==="locked"?esc(why):passed(m)?"Test: "+S.tests[m.id]+"%":`${lessonsDone(m)}/${m.ids.length} lekcji`}</small></span></button>`;
   if(open){h+=`<div class="leaves">`;
    if(ready(m)){m.ids.forEach(id=>{const w=lockLesson(id);h+=w&&!S.done[id]?`<span class="leaf off" title="${esc(w)}">🔒 ${esc(LEKCJE[id].title)}<small>${esc(w)}</small></span>`:`<a class="leaf ${S.done[id]?"ok":"now"}" href="#lekcja-${id}">${S.done[id]?"✅":"▶"} ${esc(LEKCJE[id].title)}</a>`});
     const w=lockTest(m);h+=w?`<span class="leaf off">🔒 Test modułu<small>${esc(w)}</small></span>`:`<a class="leaf ${passed(m)?"ok":"now"}" href="#test-${m.id}">📝 Test modułu ${S.tests[m.id]!=null?S.tests[m.id]+"%":""}</a>`}
    else m.titles.forEach(t=>h+=`<span class="leaf off">🔒 ${esc(t)}</span>`);
    h+=`</div>`}
   h+=`</li>`});
  h+=`<li class="${S.proj[i]?"done":PROJEKTY[i]?"open":"locked"}"><a class="node-btn" href="#projekt-${i}"><span class="dot">🏁</span><span><b>Projekt poziomu</b><small>${esc(l[2])}</small></span></a></li></ol></section>`});
 el.innerHTML=h;
 $$("button.node-btn",el).forEach(b=>b.onclick=()=>{openMod=openMod===b.dataset.m?"":b.dataset.m;const y=scrollY;V.mapa(el);scrollTo(0,y);$(`[data-m="${b.dataset.m}"]`,el).focus()})};

// Quiz zapamiętuje odpowiedzi pod kluczem, więc można wrócić w środku.
function quiz(box,qs,key,onDone){
 let ans=S.prog[key];if(!Array.isArray(ans)||ans.length!==qs.length)ans=Array(qs.length).fill(null);
 box.innerHTML=`<p class="mut small" id="qc"></p>`+qs.map((q,i)=>`<div class="card q" data-i="${i}"><h3>${i+1}. ${esc(q.q)}</h3>${q.h?`<details><summary class="small">💡 Podpowiedź</summary>${esc(q.h)}</details>`:""}${q.o.map((o,j)=>`<button class="opt" data-j="${j}">${esc(o)}</button>`).join("")}<p class="fb" aria-live="polite"></p></div>`).join("");
 const count=()=>$("#qc",box).textContent=`Odpowiedzi: ${ans.filter(a=>a!==null).length}/${qs.length}`;
 const paint=c=>{const i=+c.dataset.i,q=qs[i];if(ans[i]===null)return;$$(".opt",c).forEach(x=>{x.disabled=true;if(+x.dataset.j===q.a)x.classList.add("good");else if(+x.dataset.j===ans[i])x.classList.add("bad")});$(".fb",c).textContent=(ans[i]===q.a?"Dobrze. ":"Nie tym razem. ")+q.w};
 $$(".q",box).forEach(c=>{const i=+c.dataset.i;const fb=$(".fb",c);
  $$(".opt",c).map(b=>[Math.random(),b]).sort((a,b)=>a[0]-b[0]).forEach(p=>c.insertBefore(p[1],fb)); // losowa kolejność przy każdym wejściu i ponowieniu, by nie dało się zapamiętać pozycji
  $$(".opt",c).forEach(b=>b.onclick=()=>{if(ans[i]!==null)return;ans[i]=+b.dataset.j;S.prog[key]=ans;save();paint(c);count();if(LEKCJE[key]&&ans[i]!==qs[i].a)pomylka(`q:${key}:${i}`);
   if(ans.every(a=>a!==null))onDone(ans.filter((a,k)=>a===qs[k].a).length,qs.length)});
  paint(c)});
 count();return{reset(){S.prog[key]=Array(qs.length).fill(null);save();quiz(box,qs,key,onDone)}}}

V.test=(el,mid)=>{
 const m=mod(mid),qs=TESTY[mid];if(!m||!qs)return V.mapa(el);const why=lockTest(m);if(why)return locked(el,why);
 el.innerHTML=`<div class="lesson"><h1>Test: ${esc(m.name)}</h1><p>${qs.length} pytań, próg 80%.${S.tests[mid]!=null?" Najlepszy wynik: "+S.tests[mid]+"%.":""}</p><div id="quiz"></div><div id="res"></div></div>`;
 const q=quiz($("#quiz"),qs,"test-"+mid,(s,n)=>{const p=Math.floor(s/n*100);result(p,s,n);const first=!passed(m)&&p>=80;S.tests[mid]=Math.max(S.tests[mid]||0,p);save();if(first){addXP("test:"+mid,XP.test,"Test zdany");burst()}});
 const result=(p,s,n)=>{$("#res").innerHTML=`<div class="card row">${ring(p)}<div><h3>${p>=80?"Zaliczone!":"Jeszcze trochę"}</h3><p>${s}/${n}</p><button id="again">Powtórz test</button> <a class="btn ghost" href="#mapa">Drzewko</a></div></div>`;$("#again").onclick=()=>{q.reset();$("#res").innerHTML="";scrollTo(0,0)}};
 const a=S.prog["test-"+mid];if(a&&a.every(x=>x!==null)){const s=a.filter((x,k)=>x===qs[k].a).length;result(Math.floor(s/qs.length*100),s,qs.length)}};

V.fiszki=el=>{
 const all=Object.keys(S.cards).filter(cardData);let free=false;
 const show=list=>{
  if(!list.length){el.innerHTML=`<h1>Fiszki</h1><div class="card"><p>${all.length?"Na dziś nic więcej. Wróć jutro.":"Ukończ pierwszą lekcję, a fiszki pojawią się tutaj (pierwsza powtórka następnego dnia)."}</p>${all.length?'<button id="free">Powtórz wszystkie mimo to</button>':""}</div>`;
   const f=$("#free");if(f)f.onclick=()=>{free=true;show([...all])};return}
  const k=list[0],c=cardData(k);
  el.innerHTML=`<h1>Fiszki</h1><p class="mut">Zostało: ${list.length}${free?" (trening)":""}</p><div class="card flash"><div><p>${esc(c[0])}</p><p id="back" hidden><b>${esc(c[1])}</b></p></div></div><div class="row" id="btns"><button id="flip">Pokaż odpowiedź</button></div>`;
  $("#flip").onclick=()=>{$("#back").hidden=false;$("#btns").innerHTML='<button id="yes">Wiedziałem</button><button class="ghost" id="no">Do powtórki</button>';
   const grade=ok=>{if(!free){const x=S.cards[k];x.box=ok?Math.min(x.box+1,5):0;x.due=day([1,2,4,8,16,32][x.box]);if(ok)addXP(`card:${k}:${day()}`,XP.fiszka,"Fiszka");save()}list.shift();if(!ok)list.push(k);show(list)};
   $("#yes").onclick=()=>grade(true);$("#no").onclick=()=>grade(false)}};
 show(due())};

V.slownik=el=>{
 const t=allLessons().filter(i=>!lockLesson(i)).flatMap(i=>LEKCJE[i].terms.map(x=>[x[0],x[1],i])).sort((a,b)=>a[0].localeCompare(b[0],"pl"));
 el.innerHTML=`<h1>Słownik</h1><p class="mut">Pojęcia z odblokowanych lekcji: ${t.length}</p><input id="f" placeholder="Filtruj pojęcia…" aria-label="Filtruj"><div class="card scroll"><table id="t"></table></div>`;
 const draw=v=>$("#t").innerHTML=t.filter(x=>(x[0]+x[1]).toLowerCase().includes(v.toLowerCase())).map(x=>`<tr><th><a href="#lekcja-${x[2]}">${esc(x[0])}</a></th><td>${esc(x[1])}</td></tr>`).join("")||"<tr><td>Brak wyników</td></tr>";
 $("#f").oninput=e=>draw(e.target.value);draw("")};
V.sciagi=el=>{el.innerHTML=`<h1>Ściągi</h1><div class="grid">${SCIAGI.map(s=>`<div class="card scroll"><h3>${s[0]}</h3><table>${s[1].map(r=>`<tr><th><code>${r[0]}</code></th><td>${r[1]}</td></tr>`).join("")}</table></div>`).join("")}</div>`};
V.szukaj=el=>{
 el.innerHTML=`<h1>Szukaj</h1><input id="f" placeholder="np. ryzyko, phishing, Linux" aria-label="Szukaj"><div id="out"></div>`;
 const plain=h=>new DOMParser().parseFromString(h,"text/html").body.textContent;
 const idx=allLessons().map(i=>{const l=LEKCJE[i];return[l.title,(lockLesson(i)?"Zablokowana lekcja. ":"")+plain(l.lead+" "+l.body+" "+l.example+" "+l.mistakes.join(" "))+" "+(S.notes[i]||""),"lekcja-"+i]});
 MODS.forEach(m=>idx.push([`${m.name} (poziom ${m.level+1})`,m.titles.join(", "),"mapa"]));
 $("#f").oninput=e=>{const v=e.target.value.trim().toLowerCase(),r=v.length<2?[]:idx.filter(x=>(x[0]+" "+x[1]).toLowerCase().includes(v));
  $("#out").innerHTML=r.map(x=>{const p=Math.max(0,x[1].toLowerCase().indexOf(v)-60);return`<div class="card"><a href="#${x[2]}"><b>${esc(x[0])}</b></a><p class="small mut">…${esc(x[1].slice(p,p+160))}…</p></div>`}).join("")||(v.length>1?"<p>Brak wyników.</p>":"")};
 $("#f").focus()};

V.projekt=(el,n)=>{n=+n||0;const p=PROJEKTY[n];
 if(!p)return locked(el,"Ten projekt jest jeszcze w przygotowaniu");
 const key="projekt"+(n+1),mods=levelMods(n),all=mods.every(passed);
 el.innerHTML=`<div class="lesson"><h1>🏁 ${esc(p.title)}</h1><p>${p.intro}</p><div class="card"><ol>${p.steps.map(s=>`<li>${s}</li>`).join("")}</ol></div><textarea id="p" aria-label="Projekt" placeholder="Twój projekt (szkic zapisuje się sam)"></textarea><p><button id="send">Oddaj projekt</button></p><p class="mut" id="why">${S.proj[n]?"✅ Projekt oddany.":all?"Do oddania potrzeba min. 200 znaków.":`Oddasz go po zdaniu testów wszystkich modułów poziomu (${mods.filter(passed).length}/${mods.length}).`}</p></div>`;
 const ta=$("#p"),b=$("#send");ta.value=S.notes[key]||"";const upd=()=>b.disabled=!!S.proj[n]||!all||ta.value.trim().length<200;
 ta.oninput=()=>{S.notes[key]=ta.value;save();upd()};b.onclick=()=>{S.proj[n]=day();addXP("proj:"+n,XP.projekt,"Projekt oddany");burst();V.projekt(el,n)};upd()};

V.postepy=el=>{
 const days=[...Array(28)].map((_,i)=>day(i-27));
 el.innerHTML=`<h1>Postępy</h1>
 <div class="card"><h3>Ostatnie 28 dni</h3><div class="row">${days.map(d=>`<span class="cell ${S.days[d]?"on":""}" title="${d}: ${S.days[d]||0} XP"></span>`).join("")}</div><p><a href="#ustawienia">Cele, poziom i historia XP →</a></p></div>
 <h2>Odznaki</h2><div class="grid">${BADGES.map(b=>{const has=S.badges[b[0]]||b[4]();return`<div class="card badge ${has?"has":""}"><div class="big">${has?b[1]:"🔒"}</div><h3>${b[2]}</h3><span class="mut small">${b[3]}</span></div>`}).join("")}</div>
 <h2>Dodatkowa kopia</h2><div class="card"><p>Postęp zapisuje się sam. Kopia przydaje się przy przenosinach na inne urządzenie lub inną stronę.</p>
 <div class="row"><button id="exp">Eksportuj</button></div><textarea id="data" aria-label="Dane kopii" placeholder="Wklej tu kopię, aby ją przywrócić"></textarea>
 <div class="row"><button class="ghost" id="imp">Przywróć z pola</button><label>lub z pliku <input type="file" id="file" accept=".json,.txt,application/json"></label></div></div>`;
 $("#exp").onclick=async()=>{const t=JSON.stringify(S),name="cybersciezka-"+day()+".json";$("#data").value=t;
  try{if(window.claude?.use){const d=await claude.use("downloads");if(d){await d.save({filename:name,data:t});return}}
   else{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"application/json"}));a.download=name;a.click();return}}catch(e){}
  $("#data").select();toast("Kopia jest w polu. Skopiuj ją i zapisz.")};
 const restore=t=>{try{const d=JSON.parse(t);if(!isObj(d)||!isObj(d.done)||typeof d.xp!=="number")throw 0;S=merge(S,clean(d));save();theme();stats();V.postepy(el);toast("Przywrócono postęp")}catch(e){toast("To nie jest poprawna kopia")}};
 $("#imp").onclick=()=>restore($("#data").value);$("#file").onchange=e=>e.target.files[0]?.text().then(restore)};
V.praktyka=el=>LAB(el);

// ---------- start ----------
function theme(){zastosujWyglad(S)}
const flipTheme=()=>{S.theme=document.documentElement.dataset.theme==="dark"?"light":"dark";ustaw("themeMode",S.theme);if(location.hash.slice(1)==="ustawienia")route()};
let booted=false;
function route(restoreY){
 const h=location.hash.slice(1)||"dzisiaj",[name,...rest]=h.split("-"),el=$("#view");
 VMstop();(V[name]||V.dzisiaj)(el,rest.join("-"));
 $$("#nav a").forEach(a=>a.classList.toggle("on",a.hash==="#"+(V[name]?name:"dzisiaj")));
 stats();Zapis.status();scrollTo(0,typeof restoreY==="number"?restoreY:0);
 if(S.last.hash!==h){S.last={hash:h,y:0};save()}
 el.style.animation="none";void el.offsetWidth;el.style.animation=""}
function loadScript(src){return new Promise(res=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=()=>{console.warn("Brak pliku "+src);res()};document.body.append(s)})}
function resume(){const y=S.last.y;if(!location.hash&&S.last.hash&&S.last.hash!=="dzisiaj")history.replaceState(null,"","#"+S.last.hash);route(location.hash.slice(1)===S.last.hash?y:0)}
addEventListener("DOMContentLoaded",async()=>{
 Zapis.readLocal();await Zapis.readIdb();theme();
 for(const m of MANIFEST)for(const f of m.files)await loadScript(f);
 for(const f of POKOJE_PLIKI)await loadScript(f);
 buildModel();
 $("#themeBtn").onclick=flipTheme;$("#themeBtn2").onclick=flipTheme;
 $("#menuBtn").onclick=e=>{e.stopPropagation();$("#side").classList.toggle("open")};
 document.addEventListener("click",e=>{if(!e.target.closest("#side")||e.target.closest("#side a"))$("#side").classList.remove("open")});
 addEventListener("hashchange",route);
 let t;addEventListener("scroll",()=>{clearTimeout(t);t=setTimeout(()=>{if(S.last.hash===(location.hash.slice(1)||"dzisiaj")){S.last.y=Math.round(scrollY);Zapis.write()}},300)},{passive:true});
 document.addEventListener("visibilitychange",()=>{if(document.hidden){Zapis.write();Zapis.push()}});
 resume();booted=true;
 Zapis.connect(()=>{theme();if(!vm)resume();else stats()});
});
