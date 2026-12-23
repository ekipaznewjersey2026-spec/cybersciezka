"use strict";
// Konta (PHP + MySQL), panel admina i dodatkowe funkcje. Bez serwera strona działa dalej jako gość.
const Konto={user:null,csrf:"",dostepne:false,ok:true,rev:0,busy:false,again:false,legacy:0,zle:{},
 async api(r,body){
  const res=await fetch("api/index.php?r="+r,body===undefined?{credentials:"same-origin"}:{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json","X-CSRF":this.csrf},body:JSON.stringify(body)});
  const d=await res.json();if(d.csrf)this.csrf=d.csrf;if(!res.ok&&!d.conflict)throw Object.assign(new Error(d.error||"Błąd serwera"),{status:res.status});return d},
 async start(){
  try{const d=await this.api("me");this.dostepne=true;this.csrf=d.csrf;this.user=d.user}catch(e){
   // Serwer nie odpowiada: zalogowana wcześniej osoba widzi "Niezapisane" i synchronizuje się później.
   if(S.owner){this.ok=false;addEventListener("online",()=>this.start(),{once:true});setTimeout(()=>this.start(),60000)}Zapis.status();return}
  this.menu();if(this.user)await this.pobierz();else{if(S.owner)wyczysc();odswiezWidok()}},
 menu(){window.ADMIN=this.user?.role==="admin";$("#navAdmin").hidden=!window.ADMIN;$("#navKonto").textContent=this.user?"Konto: "+this.user.username:"Zaloguj się"},
 async pobierz(){
  try{const d=await this.api("state");
   if(S.owner&&S.owner!==String(this.user.id))wyczysc();
   const goscMaPostep=!S.owner&&(S.xp>0||Object.keys(S.done).length||Object.keys(S.rooms).length);
   if(goscMaPostep&&!confirm(`W tej przeglądarce jest postęp (${S.xp} XP). Zaimportować go na konto ${this.user.username}?`))wyczysc();
   else if(goscMaPostep&&!d.state)this.legacy=Math.max(0,S.xp-Object.values(S.xpLog).reduce((a,x)=>a+x[0],0));
   this.przyjmij(d);S.owner=String(this.user.id);this.ok=true;Zapis.write();odswiezWidok();await this.sync()}
  catch(e){this.ok=false;Zapis.status()}},
 przyjmij(d){
  this.rev=d.rev;
  if(d.resetNo>(S.resetNo||0)){wyczysc();S.resetNo=d.resetNo}
  if(d.state)S=merge(S,clean(d.state));
  zastosujWyglad(S)},
 async sync(){
  if(!this.user||S.owner!==String(this.user.id))return;
  if(this.busy){this.again=true;return}this.busy=true;
  try{for(let i=0;i<3;i++){
    const events=Object.entries(S.xpLog).map(([k,v])=>[k,v[3],v[2],v[1]]),zle=this.zle;
    const d=await this.api("sync",{rev:this.rev,resetNo:S.resetNo||0,state:S,events,legacyXp:this.legacy,wrong:zle});
    if(d.conflict){this.przyjmij(d);continue}
    this.rev=d.rev;this.zle={};this.legacy=0;
    S.xp=d.xp;for(const k in d.days)S.days[k]=Math.max(S.days[k]||0,d.days[k]);
    this.ok=true;Zapis.write();stats();break}}
  catch(e){this.ok=false;if(e.status===401){this.user=null;this.menu()}else setTimeout(()=>this.sync(),30000)}
  this.busy=false;Zapis.status();if(this.again){this.again=false;this.sync()}}
};
window.Konto=Konto;
function wyczysc(){const t=S.theme,u=S.set;S=clean(null);S.theme=t;S.set=u;try{localStorage.removeItem(KEY)}catch(e){}Zapis.write()}
function odswiezWidok(){Konto.menu();if(!vm){const y=scrollY;route(y)}else stats()}
addEventListener("online",()=>Konto.sync());

const pole=(id,l,typ="text",auto="")=>`<label>${l}<input id="${id}" type="${typ}" autocomplete="${auto}" required></label>`;
function formularz(id,fn){const f=$("#"+id);if(f)f.onsubmit=async e=>{e.preventDefault();const k=$(".fb",f),b=$("button",f);b.disabled=true;k.textContent="";try{await fn(k)}catch(x){k.textContent=x.message==="Failed to fetch"?"Brak połączenia z serwerem.":x.message}b.disabled=false}}
const karta=(id,h,pola,btn)=>`<form class="card formularz" id="${id}"><h2>${h}</h2>${pola}<button>${btn}</button><p class="fb" aria-live="polite"></p></form>`;
const bezKont=el=>el.innerHTML=`<h1>Konto</h1><div class="card"><p>Konta są teraz niedostępne. Możesz uczyć się jako gość, a postęp zapisze się w tej przeglądarce.</p></div>`;

V.konto=el=>{
 if(!Konto.dostepne)return bezKont(el);
 if(!Konto.user){el.innerHTML=`<h1>Konto</h1><p class="mut">Konto przenosi postęp między urządzeniami. Uczyć się można też bez konta.</p><div class="grid">
  ${karta("fl","Zaloguj się",pole("l-l","Nazwa lub e-mail","text","username")+pole("l-p","Hasło","password","current-password"),"Zaloguj")}
  ${karta("fr","Załóż konto",pole("r-n","Nazwa (3–20 znaków)","text","username")+pole("r-e","E-mail","email","email")+pole("r-p","Hasło (min. 8 znaków)","password","new-password")+'<p class="small mut">Zakładając konto, akceptujesz <a href="#prywatnosc">politykę prywatności</a>.</p>',"Załóż konto")}
  ${karta("fz","Nie pamiętasz hasła?",pole("z-e","E-mail","email","email"),"Wyślij link")}</div>`;
  const po=async d=>{Konto.user=d.user;Konto.menu();await Konto.pobierz();location.hash="#dzisiaj"};
  formularz("fl",async()=>po(await Konto.api("login",{login:$("#l-l").value,password:$("#l-p").value})));
  formularz("fr",async k=>{const d=await Konto.api("register",{username:$("#r-n").value,email:$("#r-e").value,password:$("#r-p").value});
   k.textContent=d.sent?`Wysłaliśmy link na ${$("#r-e").value}. Otwórz go, żeby włączyć konto (sprawdź też spam).`:"Konto powstało, ale e-mail nie wyszedł. Spróbuj się zalogować później, a wyślemy link ponownie."});
  formularz("fz",async k=>{await Konto.api("forgot",{email:$("#z-e").value});k.textContent="Jeśli to adres z konta, wysłaliśmy link."});return}
 el.innerHTML=`<h1>Konto</h1><div class="card"><p>Zalogowano jako <b>${esc(Konto.user.username)}</b> (${esc(Konto.user.email)}).</p><p><label class="row"><input type="checkbox" id="rank" ${ust("ranking",false)?"checked":""}> Pokazuj moją nazwę i XP w rankingu</label></p><button id="wyl" class="ghost">Wyloguj</button></div><div class="grid">
 ${karta("fp","Zmień hasło",pole("p-o","Obecne hasło","password","current-password")+pole("p-n","Nowe hasło","password","new-password"),"Zmień")}
 ${karta("fd","Usuń konto",'<p class="small">Usuwa konto i cały postęp z serwera. Tego nie da się cofnąć.</p>'+pole("d-p","Hasło","password","current-password"),"Usuń konto")}</div>`;
 $("#rank").onchange=e=>ustaw("ranking",e.target.checked);
 $("#wyl").onclick=async()=>{await Konto.sync();if(!Konto.ok&&!confirm("Część postępu nie jest jeszcze na serwerze i przepadnie. Wylogować mimo to?"))return;try{await Konto.api("logout",{})}catch(e){}koniecSesji()};
 formularz("fp",async k=>{await Konto.api("password",{old:$("#p-o").value,new:$("#p-n").value});k.textContent="Hasło zmienione."});
 formularz("fd",async()=>{if(!confirm("Na pewno usunąć konto?"))return;await Konto.api("delete",{password:$("#d-p").value});koniecSesji()})};
function koniecSesji(){Konto.user=null;wyczysc();location.hash="#dzisiaj";location.reload()}

V.reset=(el,token)=>{el.innerHTML=`<h1>Nowe hasło</h1>`+karta("fn","Ustaw nowe hasło",pole("n-p","Nowe hasło (min. 8 znaków)","password","new-password"),"Zapisz");
 formularz("fn",async k=>{if(!Konto.csrf)await Konto.api("me");await Konto.api("reset",{token,password:$("#n-p").value});k.textContent="Gotowe. Możesz się zalogować."})};

V.potwierdz=(el,token)=>{el.innerHTML=`<h1>Potwierdź e-mail</h1>`+karta("fv","Włącz konto","","Potwierdzam adres");
 formularz("fv",async k=>{if(!Konto.csrf)await Konto.api("me");await Konto.api("verify",{token});k.innerHTML='Gotowe. <a href="#konto">Zaloguj się</a>.'})};

V.prywatnosc=el=>{el.innerHTML=`<div class="lesson"><h1>Polityka prywatności</h1>
<p>Administratorem danych jest właściciel strony cybersciezka.pl. W sprawach danych użyj przycisku „Zgłoś błąd w treści” po zalogowaniu.</p>
<h2>Co zapisujemy</h2><ul><li>Bez konta: nic na serwerze poza zwykłymi logami hostingu. Postęp zostaje w Twojej przeglądarce.</li><li>Z kontem: nazwę, e-mail, hasło w postaci skrótu, postęp, XP, ustawienia i zgłoszenia.</li><li>Adres IP na krótko, do ograniczania nieudanych logowań.</li></ul>
<h2>Po co</h2><p>Żeby postęp był dostępny na Twoich urządzeniach, żeby odzyskać hasło i chronić konta. Administrator strony widzi Twoją nazwę, e-mail, postęp i ukończone pokoje. Nie widzi hasła.</p>
<h2>Pliki cookie</h2><p>Tylko jeden plik sesji potrzebny do logowania. Bez reklam i śledzenia.</p>
<h2>Twoje prawa</h2><p>Konto i dane usuniesz w zakładce „Konto”. Możesz też poprosić o wgląd, poprawienie danych i złożyć skargę do Prezesa UODO.</p></div>`};

$("#zglos").onclick=async()=>{
 if(!Konto.user)return toast("Zaloguj się, żeby zgłosić błąd.");
 const t=prompt("Co jest nie tak na tej stronie?");if(!t)return;
 try{await Konto.api("report",{page:location.hash,body:t});toast("Dziękuję, zgłoszenie wysłane.")}catch(e){toast(e.message)}};

// ---------- ranking i admin ----------
V.ranking=async el=>{el.innerHTML="<h1>Ranking</h1><p>Wczytuję…</p>";
 if(!Konto.user)return el.innerHTML=`<h1>Ranking</h1><div class="card"><p><a href="#konto">Zaloguj się</a>, żeby zobaczyć ranking.</p></div>`;
 try{const d=await Konto.api("ranking");el.innerHTML=`<h1>Ranking</h1><p class="mut">Tylko osoby, które włączyły to w zakładce <a href="#konto">Konto</a>.</p><div class="card scroll"><table>${d.list.map((x,i)=>`<tr><td>${i+1}.</td><td>${esc(x.username)}</td><td>${x.xp} XP</td></tr>`).join("")||"<tr><td>Ranking jest pusty.</td></tr>"}</table></div>`}catch(e){el.innerHTML=`<h1>Ranking</h1><p>${esc(e.message)}</p>`}};
V.admin=async el=>{
 if(!window.ADMIN)return locked(el,"Ta strona jest tylko dla administratora.");
 el.innerHTML="<h1>Admin</h1><p>Wczytuję…</p>";
 let u,s;try{u=(await Konto.api("admin_users")).users;s=await Konto.api("admin_stats")}catch(e){el.innerHTML=`<h1>Admin</h1><p>${esc(e.message)}</p>`;return}
 el.innerHTML=`<h1>Admin</h1><div class="linia"><input id="af" type="search" placeholder="Szukaj użytkownika" aria-label="Szukaj"><button id="csv" class="ghost">Eksport CSV</button></div><div class="card scroll"><table id="au"></table></div><div id="ar"></div>
 <h2>Najtrudniejsze pytania</h2><div class="card scroll"><table>${s.hard.map(x=>`<tr><td>${esc(nazwaPytania(x.qkey))}</td><td>${x.wrong} błędów</td></tr>`).join("")||"<tr><td>Brak danych.</td></tr>"}</table></div>
 <h2>Czat z użytkownikami</h2><div id="acz"><p class="mut">Wczytuję…</p></div>
 <h2>Zgłoszenia</h2>${s.reports.map(z=>`<div class="card"><p class="mut small">${esc(z.created)} · ${esc(z.username||"?")} · ${esc(z.page)}</p><p>${esc(z.body)}</p><button class="ghost" data-z="${z.id}">Załatwione</button></div>`).join("")||"<p>Brak zgłoszeń.</p>"}`;
 const rysuj=()=>{const f=$("#af").value.toLowerCase();$("#au").innerHTML=`<tr><th>Użytkownik</th><th>Ostatnia aktywność</th><th>XP</th><th>Seria</th><th>Pokoje</th><th></th></tr>`+u.filter(x=>(x.username+" "+x.email).toLowerCase().includes(f)).map(x=>`<tr><td><b>${esc(x.username)}</b> ${x.role==="admin"?'<span class="pill">admin</span>':""}${x.blocked?' <span class="pill">zablokowany</span>':""}${x.verified?"":' <span class="pill">niepotwierdzony</span>'}<br><span class="small mut">${esc(x.email)}</span></td><td>${esc(x.last||"—")}</td><td>${x.xp}</td><td>${x.streak}</td><td><button class="ghost" data-r="${x.id}">${x.rooms}</button></td><td>${x.id===Konto.user.id?"":`<button class="ghost" data-a="reset" data-id="${x.id}">Zeruj</button> <button class="ghost" data-a="${x.blocked?"unblock":"block"}" data-id="${x.id}">${x.blocked?"Odblokuj":"Zablokuj"}</button> <button class="ghost" data-a="delete" data-id="${x.id}">Usuń</button>`}</td></tr>`).join("")};
 $("#af").oninput=rysuj;rysuj();
 $("#au").onclick=async e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.r){const d=await Konto.api("admin_user&id="+b.dataset.r);$("#ar").innerHTML=`<div class="card"><h3>Ukończone pokoje</h3><ul>${d.rooms.map(x=>`<li>${esc(pokojInfo(x.room_id)?.[1]||x.room_id)} <span class="small mut">${esc(x.completed)}</span></li>`).join("")||"<li>Brak</li>"}</ul></div>`;return}
  const n=u.find(x=>x.id==b.dataset.id).username,co={reset:"Wyzerować postęp",block:"Zablokować",unblock:"Odblokować",delete:"Usunąć konto"}[b.dataset.a];
  if(!confirm(`${co}: ${n}?`))return;try{await Konto.api("admin_action",{id:+b.dataset.id,act:b.dataset.a});V.admin(el)}catch(x){toast(x.message)}};

 // czat: lista rozmów wymagających supportu + odpowiadanie
 const czat=async(otworz)=>{const box=$("#acz");if(!box)return;let l;try{l=(await Konto.api("admin_chat_list")).watki}catch(e){box.innerHTML=`<p>${esc(e.message)}</p>`;return}
  box.innerHTML=`<div class="card scroll"><table>${l.map(w=>`<tr><td><b>${esc(w.username)}</b> ${w.admin_nowe>0?`<span class="pill">nowe: ${w.admin_nowe}</span>`:""} <span class="pill">${esc(w.status==="human"?"support":w.status==="closed"?"zamknięta":"AI")}</span><br><span class="small mut">${esc(w.updated)} · ${esc((w.ostatnia||"").slice(0,90))}</span></td><td><button class="ghost" data-cz="${w.user_id}">Otwórz</button></td></tr>`).join("")||"<tr><td>Brak rozmów do obsłużenia.</td></tr>"}</table></div><div id="aczr"></div>`;
  $$("[data-cz]",box).forEach(b=>b.onclick=()=>rozmowa(+b.dataset.cz));
  if(otworz)rozmowa(otworz)};
 const rozmowa=async id=>{const r=$("#aczr");let d;try{d=await Konto.api("admin_chat_get&id="+id)}catch(e){toast(e.message);return}
  r.innerHTML=`<div class="card"><div class="czlog" style="max-height:320px;overflow:auto;display:flex;flex-direction:column;gap:6px">${d.msgs.map(m=>`<div class="czb ${m.kto}"><span class="czk">${m.kto==="ai"?"Asystent AI":m.kto==="support"?"Support":"Użytkownik"} · ${esc(m.created)}</span>${esc(m.tresc).replace(/\n/g,"<br>")}</div>`).join("")}</div>
   <form id="aczf" class="linia"><textarea id="aczt" rows="2" maxlength="2000" placeholder="Odpowiedź dla użytkownika" aria-label="Odpowiedź" style="flex:1"></textarea><button>Wyślij</button><button type="button" class="ghost" id="aczz">Zamknij rozmowę</button></form></div>`;
  const log=$(".czlog",r);log.scrollTop=log.scrollHeight;
  $("#aczf").onsubmit=async e=>{e.preventDefault();const t=$("#aczt").value.trim();if(!t)return;try{await Konto.api("admin_chat_reply",{id,text:t});czat(id)}catch(x){toast(x.message)}};
  $("#aczz").onclick=async()=>{try{await Konto.api("admin_chat_close",{id});$("#aczr").innerHTML="";czat()}catch(x){toast(x.message)}}};
 czat();
 $$("[data-z]",el).forEach(b=>b.onclick=async()=>{await Konto.api("admin_action",{id:+b.dataset.z,act:"report_done"});V.admin(el)});
 $("#csv").onclick=()=>{const c=v=>{let t=String(v??"");if(/^[=+\-@\t\r]/.test(t))t="'"+t;return'"'+t.replace(/"/g,'""')+'"'};
  const t="\ufeff"+[["nazwa","email","rola","aktywność","xp","seria","pokoje"],...u.map(x=>[x.username,x.email,x.role,x.last,x.xp,x.streak,x.rooms])].map(r=>r.map(c).join(";")).join("\r\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/csv"}));a.download="uzytkownicy.csv";a.click()}};

// ---------- powtórki, wyzwanie, zakładki, certyfikat ----------
const pytanie=k=>{const[t,a,b]=k.split(":");
 if(t==="q"){const q=LEKCJE[a]?.quiz[+b];return q&&{q:q.q,o:q.o,a:q.a,w:q.w,skad:LEKCJE[a].title,href:"#lekcja-"+a}}
 const q=POKOJE[a]&&pytania(POKOJE[a]).find(x=>x.id===b);return q&&{q:q.q,pok:q,w:q.why,skad:POKOJE[a].title,href:"#pokoj-"+a}};
const nazwaPytania=k=>{const p=pytanie(k);return p?`${p.skad}: ${p.q.replace(/<[^>]+>/g,"")}`:k};
function pomylka(k){S.wrong={...S.wrong,[k]:{box:0,due:day()}};Konto.zle[k]=(Konto.zle[k]||0)+1;save()}
function sprawdzian(box,p,po){
 if(p.o){box.innerHTML=`<p><b>${p.q}</b></p>${p.o.map((o,j)=>`<button class="opt" data-j="${j}">${esc(o)}</button>`).join("")}<p class="fb" aria-live="polite"></p>`;
  $$(".opt",box).forEach(b=>b.onclick=()=>{const ok=+b.dataset.j===p.a;$$(".opt",box).forEach(x=>{x.disabled=true;if(+x.dataset.j===p.a)x.classList.add("good")});if(!ok)b.classList.add("bad");$(".fb",box).textContent=(ok?"✓ ":"✗ ")+(p.w||"");po(ok)});return}
 box.innerHTML=`<p><b>${p.q}</b></p><form class="linia"><input aria-label="Odpowiedź" autocomplete="off" autocapitalize="off" spellcheck="false"><button>Sprawdź</button></form><p class="fb" aria-live="polite"></p>`;
 $("form",box).onsubmit=e=>{e.preventDefault();const ok=poprawna($("input",box).value,p.pok);$(".fb",box).textContent=ok?"✓ "+p.w:"Jeszcze nie.";if(ok)$("button",box).disabled=true;po(ok)}}
V.powtorki=el=>{const l=Object.entries(S.wrong).filter(([k,v])=>v.box<3&&v.due<=day()&&pytanie(k));
 if(!l.length){el.innerHTML=`<h1>Powtórki</h1><div class="card"><p>Na dziś nie ma nic do powtórzenia. Pytania, na które odpowiesz źle, wrócą tutaj.</p><a href="#fiszki">Fiszki</a></div>`;return}
 const[k,v]=l[0],p=pytanie(k);el.innerHTML=`<h1>Powtórki</h1><p class="mut">Zostało: ${l.length} · <a href="${p.href}">${esc(p.skad)}</a></p><div class="card" id="pw"></div><p id="dalej"></p>`;
 let raz=false;sprawdzian($("#pw"),p,ok=>{if(!raz){raz=true;const box=ok?v.box+1:0;S.wrong={...S.wrong,[k]:{box,due:day([1,2,5,30][box])}};save()}if(ok||p.o){$("#dalej").innerHTML='<button>Dalej</button>';$("#dalej button").onclick=()=>V.powtorki(el)}})};
V.wyzwanie=el=>{const d=day(),wszystkie=[...Object.entries(LEKCJE).flatMap(([id,l])=>l.quiz.map((x,i)=>`q:${id}:${i}`))].sort();
 let h=0;for(const c of d)h=(h*31+c.charCodeAt(0))>>>0;const k=wszystkie[h%wszystkie.length],p=pytanie(k),zrobione=!!S.xpLog["daily:"+d];
 el.innerHTML=`<h1>Wyzwanie dnia</h1><p class="mut">Jedno pytanie dziennie, ${XP.wyzwanie} XP za dobrą odpowiedź przy pierwszej próbie.</p><div class="card" id="wy"></div>${zrobione?'<p>✅ Dzisiejsze wyzwanie zaliczone. Jutro nowe.</p>':""}`;
 let proba=S.zak["proba:"+d]||0;if(zrobione)return $("#wy").innerHTML=`<p><b>${p.q}</b></p><p>${esc(p.o[p.a])}</p>`;
 sprawdzian($("#wy"),p,ok=>{if(!proba&&ok)addXP("daily:"+d,XP.wyzwanie,"Wyzwanie dnia");else if(!ok)pomylka(k);proba=1;S.zak={...S.zak,["proba:"+d]:1};save()})};
function dodatkiPokoju(el,id,notatki){
 const h=$(".rhead h1",el),b=document.createElement("button");b.type="button";b.className="icon zak";
 const rys=()=>{b.textContent=S.zak[id]?"★":"☆";b.setAttribute("aria-label",S.zak[id]?"Usuń z zakładek":"Dodaj do zakładek")};
 b.onclick=()=>{S.zak={...S.zak,[id]:S.zak[id]?0:Date.now()};save();rys()};rys();h.append(" ",b);
 if(notatki){const d=document.createElement("details");d.innerHTML=`<summary>Moje notatki</summary><textarea aria-label="Notatki" placeholder="Zapisują się same"></textarea>`;const t=$("textarea",d);t.value=S.notes[id]||"";t.oninput=()=>{S.notes[id]=t.value;save()};$(".lewa",el).append(d)}}
V.zakladki=el=>{const l=Object.keys(S.zak).filter(k=>S.zak[k]&&(POKOJE[k]||LEKCJE[k]));
 el.innerHTML=`<h1>Zakładki</h1>${l.map(k=>`<a class="card link" href="${adres(k)}"><h3>★ ${esc((POKOJE[k]||LEKCJE[k]).title)}</h3><p class="small mut">${esc((S.notes[k]||"").slice(0,140))}</p></a>`).join("")||'<div class="card"><p>Dodaj pokój gwiazdką obok jego tytułu.</p></div>'}
 <h2>Certyfikaty</h2>${moduly().map((m,i)=>{const n=m.rooms.filter(r=>zrobiony(r[0])).length,ok=n===m.rooms.length;return`<p>${ok?"🎓":"⏳"} ${esc(m.sn)}: ${esc(m.name)} (${n}/${m.rooms.length}) ${ok?`<a href="#certyfikat-${i}">Pobierz</a>`:""}</p>`}).join("")}`};
// Certyfikat za część ścieżki, której wszystkie pokoje są gotowe.
const moduly=()=>SCIEZKI.flatMap(s=>s.modules.filter(m=>m.rooms.every(r=>gotowy(r[0]))).map(m=>({...m,sn:s.name})));
V.certyfikat=(el,i)=>{const m=moduly()[+i];if(!m||!m.rooms.every(r=>zrobiony(r[0])))return locked(el,"Ukończ wszystkie pokoje tej części.");
 el.innerHTML=`<div class="card cert"><p>CyberŚcieżka · cybersciezka.pl</p><h1>Certyfikat ukończenia</h1><h2>${esc(Konto.user?.username||"")}</h2><input class="bezdruku" id="imie" placeholder="Imię i nazwisko na certyfikat" aria-label="Imię i nazwisko"><p>ukończył(a) część „${esc(m.name)}” ścieżki „${esc(m.sn)}”</p><p>${new Date().toLocaleDateString("pl-PL")}</p><p class="small">Potwierdzenie nauki na stronie CyberŚcieżka. Nie jest to urzędowy ani branżowy certyfikat zawodowy.</p></div><p class="bezdruku"><button id="druk">Zapisz jako PDF (drukuj)</button></p>`;
 $("#imie").oninput=e=>$(".cert h2",el).textContent=e.target.value;$("#druk").onclick=()=>print()};

addEventListener("DOMContentLoaded",()=>{
 const czekaj=setInterval(()=>{if(!booted)return;clearInterval(czekaj);Konto.start();
  if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{})},100)});
