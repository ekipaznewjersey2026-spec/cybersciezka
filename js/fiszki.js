"use strict";
// Fiszki v2: talie wg kategorii i poziomu, harmonogram w stylu SM-2, własne karty, statystyki.
// Karty powstają z: Encyklopedii (2 kierunki), listy poleceń Linuksa, lekcji (stare fiszki) i kart użytkownika.
const FK_ZLE=[["Znowu",1],["Trudne",2],["Dobrze",3],["Łatwe",4]];
function fkKarty(){
 const out=[],G=ENC_GRM();
 for(const h of ENC){if(!S.fkAkt?.["e:"+h.id]&&!ust("fkWszystkie",true))continue;const deck=h.g+"/"+h.s;
  out.push({k:"e:"+h.id+":a",deck,p:h.p,typ:"def",q:h.n+(h.e&&h.e!==h.n?` (${h.e})`:""),a:h.d,xp:1});
  if(ust("fkOdwrotne",true))out.push({k:"e:"+h.id+":b",deck,p:h.p,typ:"def",q:h.d,a:h.n+(h.e&&h.e!==h.n?` (${h.e})`:""),xp:1})}
 for(const c of(window.FK_LINUX||[])){const [cmd,opis,p,w]=c;
  out.push({k:"c:"+cmd+":a",deck:"os/linux",p,typ:"def",q:"Co robi polecenie: "+cmd,a:opis,xp:1});
  if(w!==0)out.push({k:"c:"+cmd+":b",deck:"os/linux",p,typ:"wpisz",q:"Wpisz polecenie: "+opis,a:cmd,xp:1})}
 for(const c of(window.FK_WYNIK||[]))out.push({k:"w:"+c[0],deck:"os/linux",p:c[1],typ:"def",q:c[2],a:c[3],xp:1});
 for(const[id,l]of Object.entries(window.LEKCJE||{}))(l.cards||[]).forEach((c,i)=>{if(S.cards[id+":"+i])out.push({k:"l:"+id+":"+i,deck:"lekcje/"+id,p:2,typ:"def",q:c[0],a:c[1],xp:0})});
 for(const[id,c]of Object.entries(S.fkMoje||{}))out.push({k:"m:"+id,deck:"moje/"+(c.deck||"ogolne"),p:c.p||0,typ:"def",q:c.q,a:c.a,xp:0});
 return out}
function fkMigruj(){if(S.set.fkMig)return;const f={...S.fk};for(const[k,v]of Object.entries(S.cards||{})){const kk="l:"+k;if(!f[kk])f[kk]={ef:2.5,ivl:[1,2,4,8,16,32][v.box||0],reps:v.box||0,due:v.due,t:Date.now(),l:0}}S.fk=f;S.set={...S.set,fkMig:1,ts:Date.now()};save()}
const fkStan=k=>S.fk[k];
function fkNast(st,g){// zwraca nowy stan i odstęp w dniach
 const s=st?{...st}:{ef:2.5,ivl:0,reps:0,l:0};let ivl;
 if(g===1){s.reps=0;s.l=(s.l||0)+1;s.ef=Math.max(1.3,s.ef-.2);ivl=0}
 else if(g===2){s.ef=Math.max(1.3,s.ef-.15);ivl=Math.max(1,Math.round((s.ivl||1)*1.2));s.reps=Math.max(1,s.reps)}
 else if(g===3){ivl=s.reps===0?1:s.reps===1?3:Math.round(Math.max(1,s.ivl)*s.ef);s.reps++}
 else{ivl=s.reps===0?3:s.reps===1?6:Math.round(Math.max(1,s.ivl)*s.ef*1.3);s.ef+=.15;s.reps++}
 s.ivl=ivl;s.due=day(ivl);s.t=Date.now();return[s,ivl]}
const fkTekst=d=>d===0?"<1 dnia":d===1?"1 dzień":d<30?d+" dni":Math.round(d/30)+" mies.";
function fkNorm(t){return t.trim().toLowerCase().replace(/\s+/g," ")}
function fkZgodne(wpis,wzor){// tolerancja: spacje, kolejność i sklejanie flag (-la = -al)
 const a=fkNorm(wpis),b=fkNorm(wzor);if(a===b)return true;
 const roz=s=>{const t=s.split(" "),f=[],r=[];for(const x of t){if(/^-[a-z0-9]+$/i.test(x))f.push("-"+[...x.slice(1)].sort().join(""));else r.push(x)}return[r[0],f.sort().join(" "),r.slice(1).join(" ")].join("|")};
 return roz(a)===roz(b)}
function fkDzis(){const l=S.fkLog[day()]||{};return{nowe:l.nowe||0,powt:l.powt||0,xp:l.xp||0}}
function fkZapisz(karta,g,nowa){
 const[s]=fkNast(S.fk[karta.k],g);S.fk={...S.fk,[karta.k]:s};
 const d=day(),l={...(S.fkLog[d]||{})};l.n=(l.n||0)+1;if(g>1)l.ok=(l.ok||0)+1;if(nowa)l.nowe=(l.nowe||0)+1;else l.powt=(l.powt||0)+1;
 if(karta.xp&&g>1&&(l.xp||0)<30){l.xp=(l.xp||0)+1;S.fkLog={...S.fkLog,[d]:l};addXP(`fk:${d}:${karta.k.replace(/:/g,".")}`,1,"Fiszka");return}
 S.fkLog={...S.fkLog,[d]:l};save()}
V.fiszki=(el,arg)=>{
 fkMigruj();if(arg==="stat")return fkStat(el);if(arg==="moje")return fkMoje(el);
 const wszystkie=fkKarty(),poz=ust("fkP",0);
 const lim={nowe:ust("fkNowe",10),powt:ust("fkPowt",100)},dz=fkDzis();
 const filtr=(deck,p)=>wszystkie.filter(c=>(!deck||c.deck===deck||c.deck.startsWith(deck+"/"))&&(!p||c.p===p||(c.p===0&&true)));
 const licz=l=>{const t=day();return{nowe:l.filter(c=>!S.fk[c.k]).length,dzis:l.filter(c=>S.fk[c.k]&&S.fk[c.k].due<=t).length,umie:l.filter(c=>S.fk[c.k]&&S.fk[c.k].ivl>=21).length,razem:l.length}};
 const wiersz=(nazwa,deck,i)=>{const c=licz(filtr(deck,poz));return c.razem?`<div class="card"><div class="row" style="justify-content:space-between"><div><b>${i||""} ${esc(nazwa)}</b><div class="small mut">${c.razem} kart · nowe ${c.nowe} · do powtórki ${c.dzis} · opanowane ${c.umie}</div><div class="bar"><b style="width:${pct(c.umie,c.razem)}%;background:var(--green)"></b></div></div><button data-d="${esc(deck)}">Ucz się</button></div></div>`:""};
 const grupy=ENC_GR.map(g=>wiersz(g.n,g.id,g.i)).join("");
 const razem=licz(filtr("",poz));
 el.innerHTML=`<h1>Fiszki</h1><p class="mut">Karty z Encyklopedii, poleceń Linuksa, lekcji i Twoje własne. Harmonogram dostosowuje się do tego, jak ocenisz każdą kartę.</p>
 <div class="row" id="poz" role="group" aria-label="Poziom">${["Wszystkie",...ENC_POZ.map(x=>x[0])].map((n,p)=>`<button class="${poz===p?"":"ghost"}" data-p="${p}" aria-pressed="${poz===p}">${n}</button>`).join("")}</div>
 <div class="card"><h3 style="margin-top:0">Dziś</h3><p>Do powtórki: <b>${razem.dzis}</b> · nowe karty: <b>${razem.nowe}</b> (limit dzienny ${lim.nowe}, dziś zaczęte ${dz.nowe}) · przerobione dziś: <b>${(S.fkLog[day()]||{}).n||0}</b></p><div class="row"><button id="mix">Powtórka mieszana</button><a class="btn ghost" href="#fiszki-moje">Moje karty</a><a class="btn ghost" href="#fiszki-stat">Statystyki</a></div></div>
 <h2>Talie</h2>${grupy}${wiersz("Polecenia Linuksa","os/linux","🐧")}${wiersz("Z lekcji","lekcje","📘")}${wiersz("Moje","moje","✏️")}
 <details class="card"><summary><b>Ustawienia fiszek</b></summary><div class="row"><label>Nowe karty dziennie <input type="number" id="un" min="0" max="200" value="${lim.nowe}" style="width:5em"></label><label>Maks. powtórek dziennie <input type="number" id="up" min="10" max="1000" value="${lim.powt}" style="width:5em"></label><label><input type="checkbox" id="uo" ${ust("fkOdwrotne",true)?"checked":""}> karty też w odwrotnym kierunku</label><label><input type="checkbox" id="uw" ${ust("fkWszystkie",true)?"checked":""}> wszystkie hasła Encyklopedii jako karty</label></div></details>`;
 el.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{ustaw("fkP",+b.dataset.p);V.fiszki(el)});
 el.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>fkSesja(el,b.dataset.d));$("#mix").onclick=()=>fkSesja(el,"");
 $("#un").onchange=e=>{ustaw("fkNowe",Math.max(0,+e.target.value||0));V.fiszki(el)};$("#up").onchange=e=>{ustaw("fkPowt",Math.max(10,+e.target.value||100));V.fiszki(el)};
 $("#uo").onchange=e=>{ustaw("fkOdwrotne",e.target.checked);V.fiszki(el)};$("#uw").onchange=e=>{ustaw("fkWszystkie",e.target.checked);V.fiszki(el)}};
function fkSesja(el,deck,trening){
 const poz=ust("fkP",0),t=day(),wsz=fkKarty().filter(c=>(!deck||c.deck===deck||c.deck.startsWith(deck+"/"))&&(!poz||c.p===poz||c.p===0));
 const dz=fkDzis();let miejsceNowe=Math.max(0,ust("fkNowe",10)-dz.nowe),miejscePowt=Math.max(0,ust("fkPowt",100)-dz.powt);
 let kolejka=[];
 if(trening)kolejka=wsz.filter(c=>S.fk[c.k]).sort(()=>Math.random()-.5).slice(0,30);
 else{const dzis=wsz.filter(c=>S.fk[c.k]&&S.fk[c.k].due<=t).sort((a,b)=>S.fk[a.k].due.localeCompare(S.fk[b.k].due)).slice(0,miejscePowt);
  const nowe=wsz.filter(c=>!S.fk[c.k]).sort((a,b)=>(S.fkAkt?.[b.k.split(":").slice(0,2).join(":")]?1:0)-(S.fkAkt?.[a.k.split(":").slice(0,2).join(":")]?1:0)).slice(0,miejsceNowe);
  // nowe karty mieszamy z powtórkami, żeby sesja nie była monotonna
  kolejka=[...dzis];nowe.forEach((c,i)=>kolejka.splice(Math.min(kolejka.length,(i+1)*3),0,c))}
 const start=kolejka.length,wyn={ok:0,zle:0};
 const koniec=()=>{el.innerHTML=`<h1>Fiszki</h1><div class="card"><h3>${start?"Sesja zakończona":"Na dziś nic więcej"}</h3>${start?`<p>Kart: ${start}. Dobrze: ${wyn.ok}, do poprawy: ${wyn.zle}${start?" ("+pct(wyn.ok,wyn.ok+wyn.zle||1)+"% trafień)":""}.</p>`:'<p>Wszystkie karty z tej talii są na dziś zrobione albo wyczerpałeś dzienny limit (zmienisz go w ustawieniach fiszek).</p>'}<div class="row"><a class="btn" href="#fiszki">Talie</a><button class="ghost" id="tr">Trening mimo to (30 losowych)</button></div></div>`;$("#tr").onclick=()=>fkSesja(el,deck,true)};
 const pokaz=()=>{
  if(!kolejka.length)return koniec();
  const c=kolejka[0],nowa=!S.fk[c.k];
  el.innerHTML=`<h1>Fiszki</h1><p class="mut small">Zostało: ${kolejka.length} · ${nowa?"nowa":"powtórka"} · ${pozPill(c.p||1)}</p><div class="card fk-card" aria-live="polite"><div><p id="q">${esc(c.q)}</p>${c.typ==="wpisz"?'<input id="wp" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Twoja odpowiedź" style="margin-top:1rem"><p id="wynik"></p>':""}<p id="back" hidden><b>${esc(c.a)}</b></p></div></div><div class="row" id="btns"></div><p class="small mut">Klawisze: spacja lub Enter odsłania, 1 do 4 ocenia.</p>`;
  const oceny=fkWyb=>{$("#btns").innerHTML=FK_ZLE.map(([n,g])=>`<button class="${g===1?"ghost":""}" data-g="${g}">${g}. ${n}<br><span class="small">${fkTekst(fkNast(S.fk[c.k],g)[1])}</span></button>`).join("");
   $("#btns").querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>ocen(+b.dataset.g))};
  const ocen=g=>{document.removeEventListener("keydown",klaw);if(!trening)fkZapisz(c,g,nowa);kolejka.shift();if(g===1){kolejka.splice(Math.min(3,kolejka.length),0,c);wyn.zle++}else wyn.ok++;pokaz()};
  let odslonieta=false;
  const odslon=()=>{if(odslonieta)return;odslonieta=true;$("#back").hidden=false;
   if(c.typ==="wpisz"){const wp=$("#wp"),ok=fkZgodne(wp.value,c.a);wp.disabled=true;$("#wynik").innerHTML=wp.value?(ok?"✅ Zgadza się":"❌ Wzór: <code>"+esc(c.a)+"</code>"):"";if(wp.value&&ok)$("#btns").dataset.sug=3}
   oceny()};
  $("#btns").innerHTML='<button id="flip">Pokaż odpowiedź</button>';$("#flip").onclick=odslon;
  const klaw=e=>{if(e.target.tagName==="INPUT"&&e.key!=="Enter")return;
   if(!odslonieta&&(e.key===" "||e.key==="Enter")){e.preventDefault();odslon()}
   else if(odslonieta&&/^[1-4]$/.test(e.key)){e.preventDefault();ocen(+e.key)}};
  document.addEventListener("keydown",klaw);
  const stop=()=>document.removeEventListener("keydown",klaw);addEventListener("hashchange",stop,{once:true});
  if(c.typ==="wpisz")setTimeout(()=>$("#wp")?.focus(),0)};
 pokaz()}
function fkStat(el){
 const wszystkie=fkKarty(),st=wszystkie.filter(c=>S.fk[c.k]);
 const dni=Array.from({length:182},(_,i)=>day(i-181)),razem=Object.values(S.fkLog).reduce((a,x)=>a+(x.n||0),0),ok=Object.values(S.fkLog).reduce((a,x)=>a+(x.ok||0),0);
 let seria=0,i0=S.fkLog[day()]?0:1;while(S.fkLog[day(-i0)]&&seria<1000){seria++;i0++}
 const poz=[1,2,3,4,5].map(p=>{const l=wszystkie.filter(c=>c.p===p);return`<div class="small">${ENC_POZ[p-1][0]}: ${l.filter(c=>S.fk[c.k]?.ivl>=21).length}/${l.length} opanowanych<div class="bar"><b style="width:${pct(l.filter(c=>S.fk[c.k]?.ivl>=21).length,l.length||1)}%;background:var(--green)"></b></div></div>`}).join("");
 el.innerHTML=`<p class="small"><a href="#fiszki">← Fiszki</a></p><h1>Statystyki fiszek</h1><div class="grid"><div class="card"><h3>${st.length}</h3><p class="mut">kart rozpoczętych z ${wszystkie.length}</p></div><div class="card"><h3>${razem?pct(ok,razem):0}%</h3><p class="mut">trafnych odpowiedzi (${razem} ocen)</p></div><div class="card"><h3>${seria}</h3><p class="mut">dni z rzędu</p></div><div class="card"><h3>${st.filter(c=>S.fk[c.k].ivl>=21).length}</h3><p class="mut">kart opanowanych (odstęp 21 dni i więcej)</p></div></div>
 <div class="card"><h3>Ostatnie 26 tygodni</h3><div class="heat" role="img" aria-label="Kalendarz powtórek">${dni.map(d=>{const n=(S.fkLog[d]||{}).n||0;return`<i class="${n>=30?"h3":n>=10?"h2":n?"h1":""}" title="${d}: ${n}"></i>`}).join("")}</div></div><div class="card"><h3>Postęp wg poziomu</h3>${poz}</div>`}
function fkMoje(el){
 const lista=Object.entries(S.fkMoje||{});
 el.innerHTML=`<p class="small"><a href="#fiszki">← Fiszki</a></p><h1>Moje karty</h1><div class="card"><div class="row"><input id="mq" placeholder="Przód (pytanie)"><input id="ma" placeholder="Tył (odpowiedź)"><input id="md" placeholder="Talia (np. notatki)" value="notatki"><button id="dod">Dodaj</button></div></div>
 <div class="row"><button class="ghost" id="exp">Eksportuj CSV</button><label class="btn ghost">Importuj CSV<input type="file" id="imp" accept=".csv,text/csv" hidden></label></div>
 ${lista.map(([id,c])=>`<div class="card row" style="justify-content:space-between"><div><b>${esc(c.q)}</b><br>${esc(c.a)}<br><span class="small mut">${esc(c.deck)}</span></div><button class="ghost" data-x="${id}">Usuń</button></div>`).join("")||"<p>Nie masz jeszcze własnych kart.</p>"}`;
 $("#dod").onclick=()=>{const q=$("#mq").value.trim(),a=$("#ma").value.trim();if(!q||!a)return;const id=Date.now().toString(36);S.fkMoje={...S.fkMoje,[id]:{q:q.slice(0,300),a:a.slice(0,600),deck:($("#md").value.trim()||"notatki").slice(0,40)}};save();fkMoje(el)};
 el.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{const m={...S.fkMoje};delete m[b.dataset.x];S.fkMoje=m;save();fkMoje(el)});
 const csv=s=>'"'+String(s).replace(/"/g,'""')+'"';
 $("#exp").onclick=()=>{const t=lista.map(([,c])=>[c.deck,c.q,c.a].map(csv).join(",")).join("\n"),a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/csv"}));a.download="moje-fiszki.csv";a.click()};
 $("#imp").onchange=async e=>{const t=await e.target.files[0].text(),n={...S.fkMoje};let k=0;
  for(const w of t.split(/\r?\n/)){const m=[...w.matchAll(/("([^"]|"")*"|[^,]*)(,|$)/g)].map(x=>x[1].replace(/^"|"$/g,"").replace(/""/g,'"')).slice(0,3);if(m.length>=3&&m[1]&&m[2]&&k<500){n[Date.now().toString(36)+k]={deck:m[0].slice(0,40)||"import",q:m[1].slice(0,300),a:m[2].slice(0,600)};k++}}
  S.fkMoje=n;save();toast("Zaimportowano kart: "+k);fkMoje(el)}}
