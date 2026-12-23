"use strict";
// Certyfikaty ukończenia poziomów (z numerem kontrolnym), rangi i pasywne sprawdzanie rekordów DNS własnej domeny.
(()=>{
const NAZWY=["Fundamenty","Sieci i systemy","Programowanie i automatyzacja","Bezpieczeństwo aplikacji","Blue team","Red team i kariera","Bezpieczeństwo na co dzień","Chmura i DevSecOps"];
const RANGI=[[0,"Nowicjusz","🌱"],[3,"Adept","🔰"],[10,"Praktyk","🧰"],[20,"Analityk","🔍"],[32,"Specjalista","🛡️"],[42,"Ekspert","🏆"]];
const lsGet=(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
function fnv(s,seed){let h=seed>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(16).padStart(8,"0").toUpperCase()}
const numer=(imie,lvl,data)=>{const t=imie.trim().toLowerCase()+"|"+lvl+"|"+data;const a=fnv(t,2166136261)+fnv(t,0x9747b28c);return`CS${lvl+1}-${a.slice(0,4)}-${a.slice(4,8)}-${a.slice(8,12)}`};
const rangaDla=n=>RANGI.filter(r=>n>=r[0]).pop();
const liczbaModulow=()=>MODS.filter(passed).length;
const poziomy=()=>MAPA.map((l,i)=>({i,nazwa:NAZWY[i]||l[0],ok:levelComplete(i),data:S.proj[i]||""}));

V.certyfikaty=el=>{
 const n=liczbaModulow(),r=rangaDla(n),nast=RANGI.find(x=>x[0]>n);
 const imie=lsGet("cs-cert-imie","");
 el.innerHTML=`<style>.cert{border:2px solid var(--accent,#39ffa0);border-radius:14px;padding:22px;margin:14px 0;text-align:center}.cert h2{margin:.2em 0}.cert .nr{font-family:monospace;letter-spacing:.06em}
 @media print{body>aside,body>header.top,#toast,#saved,.noprint{display:none!important}main{margin:0!important;padding:0!important}.cert{break-inside:avoid;color:#000;background:#fff;border-color:#000}}</style>
 <h1>Certyfikaty i rangi</h1>
 <div class="card"><h3>${r[2]} Ranga: ${esc(r[1])}</h3><p>Zaliczone moduły: <b>${n}</b> z ${MODS.length}.${nast?` Do rangi „${esc(nast[1])}” brakuje ${nast[0]-n}.`:" Masz najwyższą rangę."}</p>
 <div class="row">${RANGI.map(x=>`<span class="chip ${n>=x[0]?"on":""}" title="od ${x[0]} modułów">${x[2]} ${esc(x[1])}</span>`).join(" ")}</div></div>
 <div class="card noprint"><h3>Imię i nazwisko na certyfikacie</h3><input id="cimie" type="text" maxlength="60" value="${esc(imie)}" placeholder="Np. Jan Kowalski" aria-label="Imię i nazwisko"><p class="small">Certyfikat jest wystawiany przez tę stronę po zaliczeniu wszystkich modułów poziomu i oddaniu projektu. To potwierdzenie ukończenia nauki, a nie oficjalny dokument ani certyfikat egzaminacyjny.</p></div>
 <div id="clista"></div>
 <div class="card noprint"><h3>Sprawdź numer certyfikatu</h3><p class="small">Numer to suma kontrolna z imienia, poziomu i daty. Pozwala sprawdzić, czy dane na wydruku nie zostały zmienione. Nie jest podpisem cyfrowym.</p>
 <div class="row"><input id="vimie" placeholder="Imię i nazwisko" aria-label="Imię i nazwisko"><select id="vlvl" aria-label="Poziom">${NAZWY.map((x,i)=>`<option value="${i}">Poziom ${i+1}: ${esc(x)}</option>`).join("")}</select><input id="vdata" placeholder="Data RRRR-MM-DD" aria-label="Data"><input id="vnr" placeholder="Numer" aria-label="Numer"><button id="vbtn">Sprawdź</button></div><p id="vwyn" role="status"></p></div>`;
 const lista=el.querySelector("#clista");
 const rysuj=()=>{const im=(el.querySelector("#cimie").value||"").trim();
  lista.innerHTML=poziomy().map(p=>p.ok?`<div class="cert"><div>🏁 CyberŚcieżka</div><h2>Certyfikat ukończenia</h2><p>${im?`<b>${esc(im)}</b>`:"<i>Wpisz imię i nazwisko powyżej</i>"}</p><p>ukończył(a) poziom ${p.i+1}: <b>${esc(p.nazwa)}</b></p><p>Data: ${esc(p.data)}</p>${im?`<p class="nr">Numer: ${numer(im,p.i,p.data)}</p>`:""}<p class="noprint"><button data-p="${p.i}">Drukuj / zapisz jako PDF</button></p></div>`
   :`<div class="card"><b>Poziom ${p.i+1}: ${esc(p.nazwa)}</b><p class="small">Zalicz wszystkie moduły i oddaj projekt, aby odblokować certyfikat.</p></div>`).join("")};
 el.querySelector("#cimie").oninput=e=>{lsSet("cs-cert-imie",e.target.value);rysuj()};
 lista.onclick=e=>{const b=e.target.closest("button[data-p]");if(b)print()};
 el.querySelector("#vbtn").onclick=()=>{const w=el.querySelector("#vwyn"),im=el.querySelector("#vimie").value,l=+el.querySelector("#vlvl").value,d=el.querySelector("#vdata").value.trim(),nr=el.querySelector("#vnr").value.trim().toUpperCase();
  w.textContent=im&&d&&nr&&numer(im,l,d)===nr?"✔ Numer zgadza się z podanymi danymi.":"✖ Numer nie zgadza się z podanymi danymi."};
 rysuj()};

// ===== Pasywne sprawdzanie domeny (publiczne rekordy DNS przez DNS over HTTPS) =====
const LIMIT=10;
const dzis=()=>new Date().toISOString().slice(0,10);
const uzycie=()=>{const [d,n]=lsGet("cs-dom-limit","").split("|");return d===dzis()?+n||0:0};
const doh=async(nazwa,typ)=>{const r=await fetch("https://dns.google/resolve?name="+encodeURIComponent(nazwa)+"&type="+typ,{headers:{accept:"application/dns-json"}});if(!r.ok)throw new Error("HTTP "+r.status);const j=await r.json();return(j.Answer||[]).filter(a=>a.type===(typ==="TXT"?16:a.type)).map(a=>String(a.data).replace(/^"|"$/g,"").replace(/"\s*"/g,""))};
const poprawna=d=>/^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/.test(d);
V.domena=el=>{
 el.innerHTML=`<h1>Sprawdź swoją domenę (SPF, DMARC, DKIM)</h1>
 <div class="card"><p><b>Zasady.</b> Narzędzie odczytuje tylko publiczne rekordy DNS. Niczego nie skanuje ani nie łączy się z Twoim serwerem. Używaj go wyłącznie dla własnej domeny lub takiej, do której masz zgodę właściciela. Nieuprawnione badanie cudzych systemów może naruszać art. 267 Kodeksu karnego. Zapytania idą przez usługę DNS over HTTPS Google (dns.google), więc nazwa domeny jest tam widoczna. Dzienny limit: ${LIMIT} sprawdzeń.</p>
 <label><input type="checkbox" id="zgoda"> Oświadczam, że jestem właścicielem tej domeny albo mam zgodę właściciela.</label>
 <div class="row"><input id="dom" placeholder="twojadomena.pl" aria-label="Domena" autocomplete="off"><input id="sel" placeholder="selektor DKIM (opcjonalnie, np. google)" aria-label="Selektor DKIM"><button id="go">Sprawdź</button></div>
 <p class="small" id="lim"></p></div><div id="wyn" role="status"></div>`;
 const lim=()=>el.querySelector("#lim").textContent=`Wykorzystano dziś: ${uzycie()} z ${LIMIT}.`;lim();
 el.querySelector("#go").onclick=async()=>{
  const w=el.querySelector("#wyn"),d=el.querySelector("#dom").value.trim().toLowerCase().replace(/^https?:\/\//,"").replace(/\/.*$/,""),sel=el.querySelector("#sel").value.trim().toLowerCase();
  if(!el.querySelector("#zgoda").checked){w.innerHTML='<div class="card">Zaznacz oświadczenie o własności domeny.</div>';return}
  if(!poprawna(d)){w.innerHTML='<div class="card">Podaj poprawną nazwę domeny, np. example.pl.</div>';return}
  if(sel&&!/^[a-z0-9._-]{1,63}$/.test(sel)){w.innerHTML='<div class="card">Niepoprawny selektor DKIM.</div>';return}
  if(uzycie()>=LIMIT){w.innerHTML='<div class="card">Dzienny limit sprawdzeń został wykorzystany. Wróć jutro.</div>';return}
  lsSet("cs-dom-limit",dzis()+"|"+(uzycie()+1));lim();w.innerHTML='<div class="card">Sprawdzam…</div>';
  try{
   const [txt,dm,dk,mx]=await Promise.all([doh(d,"TXT"),doh("_dmarc."+d,"TXT"),sel?doh(sel+"._domainkey."+d,"TXT"):Promise.resolve(null),doh(d,"MX")]);
   const spf=txt.filter(t=>/^v=spf1/i.test(t)),dmarc=dm.filter(t=>/^v=DMARC1/i.test(t));
   const w1=[];
   const ocen=(ok,tytul,opis)=>`<div class="card"><h3>${ok===true?"✔":ok===false?"✖":"ℹ"} ${tytul}</h3>${opis}</div>`;
   let h="";
   if(!spf.length)h+=ocen(false,"SPF","Brak rekordu SPF. Dodaj rekord TXT zaczynający się od <code>v=spf1</code>, który wymienia serwery wysyłające pocztę.");
   else{const s=spf[0];const koniec=(s.match(/[~\-+?]all\s*$/)||[""])[0];
    h+=ocen(spf.length===1&&/^-all|^~all/.test(koniec),"SPF",`<code>${esc(s)}</code><p>${spf.length>1?"Uwaga: jest więcej niż jeden rekord SPF, co jest błędem. ":""}${koniec==="-all"?"Zakończenie <code>-all</code>: surowa polityka.":koniec==="~all"?"Zakończenie <code>~all</code>: łagodna polityka (softfail), akceptowalna na początek.":koniec==="+all"?"Zakończenie <code>+all</code> pozwala każdemu wysyłać w Twoim imieniu. To poważny błąd.":"Brak jednoznacznego zakończenia (<code>-all</code> lub <code>~all</code>)."}</p>`)}
   if(!dmarc.length)h+=ocen(false,"DMARC","Brak rekordu DMARC w <code>_dmarc."+esc(d)+"</code>. Zacznij od <code>v=DMARC1; p=none; rua=mailto:...</code> do zbierania raportów, potem zaostrzaj politykę.");
   else{const s=dmarc[0],p=(s.match(/;\s*p=(\w+)/i)||[])[1]||"?";
    h+=ocen(p==="quarantine"||p==="reject","DMARC",`<code>${esc(s)}</code><p>Polityka p=<b>${esc(p)}</b>. ${p==="none"?"Tylko monitoring: dobry start, ale nic nie blokuje.":p==="quarantine"?"Podejrzane wiadomości trafiają do kwarantanny.":p==="reject"?"Niezgodne wiadomości są odrzucane.":"Nie rozpoznano polityki."}</p>`)}
   if(dk===null)h+=ocen(null,"DKIM","Selektor nie został podany. Selektor sprawdzisz w nagłówku <code>DKIM-Signature</code> (pole <code>s=</code>) w wiadomości z Twojej domeny.");
   else{const k=dk.filter(t=>/v=DKIM1|p=/i.test(t));h+=ocen(k.length>0,"DKIM",k.length?"Znaleziono klucz publiczny dla selektora <code>"+esc(sel)+"</code>.":"Nie znaleziono rekordu dla selektora <code>"+esc(sel)+"</code>.")}
   h+=ocen(null,"MX",mx.length?"<code>"+mx.map(esc).join("</code><br><code>")+"</code>":"Brak rekordów MX.");
   w.innerHTML=h+'<p class="small">Wynik jest tylko wskazówką z publicznych rekordów DNS. Pełną ocenę poczty wykonaj narzędziami dostawcy i raportami DMARC.</p>'
  }catch(e){w.innerHTML='<div class="card">Nie udało się odczytać rekordów DNS ('+esc(e.message)+'). Możliwe, że przeglądarka lub sieć blokuje usługę dns.google. Spróbuj później albo zrób to poleceniem <code>nslookup -type=txt '+esc(d)+'</code>.</div>'}}};

const nav=document.getElementById("nav");
if(nav){for(const [h,t] of [["#certyfikaty","Certyfikaty"],["#domena","Sprawdź domenę"]]){const a=document.createElement("a");a.href=h;a.textContent=t;nav.append(a)}}
})();

/* Poprawka jasnego motywu: późniejszy blok stylów nadpisywał zmienne jasnego motywu */
(function(){try{var s=document.createElement('style');s.id='fix-jasny';s.textContent='html[data-theme=light]{--bg:#f3f5fc;--card:#fff;--card2:#e9edf9;--line:#cfd6ec;--text:#111735;--mut:#4d5879;--cyan:#006a8e;--violet:#6236c9;--green:#007a4d;--ok:#007a4d;--bad:#b81f43;--warn:#855800;--on:#fff;--glow:0 4px 18px #0002}';document.head.appendChild(s);}catch(e){}})();

/* Odcień trybu jasnego: biały (domyślnie) / miękki / ciepły */
(function(){try{
var LV={bialy:'--bg:#ffffff;--card:#ffffff;--card2:#f3f4f8;--line:#d8dce8',miekki:'--bg:#f3f5fc;--card:#ffffff;--card2:#e9edf9;--line:#cfd6ec',cieply:'--bg:#faf6ee;--card:#fffdf8;--card2:#f1ebdc;--line:#e0d6bf'};
var st=document.createElement('style');st.id='fix-jasny-odcien';
st.textContent=Object.keys(LV).map(function(k){return 'html[data-theme=light][data-lv='+k+']{'+LV[k]+'}'}).join('');
document.head.appendChild(st);
function get(){try{return localStorage.getItem('csLightVariant')||'bialy'}catch(e){return 'bialy'}}
function apply(){document.documentElement.setAttribute('data-lv',get())}
apply();
function inject(){
 var v=document.querySelector('select[data-k=variant]');
 if(!v||document.getElementById('lvSel'))return;
 var lab=v.closest('label');if(!lab)return;
 var n=lab.cloneNode(false);n.innerHTML='Odcień trybu jasnego <select id="lvSel"><option value="bialy">Biały</option><option value="miekki">Miękki błękit</option><option value="cieply">Ciepły krem</option></select>';
 lab.parentNode.insertBefore(n,lab.nextSibling);
 var s=n.querySelector('select');s.value=get();
 s.onchange=function(){try{localStorage.setItem('csLightVariant',s.value)}catch(e){}apply()};
}
new MutationObserver(inject).observe(document.documentElement,{childList:true,subtree:true});
inject();
}catch(e){}})();
