"use strict";
// Wszystko jest symulacją: brak połączeń sieciowych.
const FS={"/home/uczen":["czytaj.txt","notatki","logi",".ukryte"],"/home/uczen/notatki":["cia.txt","zadanie.txt"],"/home/uczen/logi":["auth.log"],"/home/uczen/.ukryte":["flaga.txt"]};
const LOG=`Dec 14 02:11:03 srv sshd: Failed password for root from 203.0.113.45
Dec 14 02:11:05 srv sshd: Failed password for admin from 203.0.113.45
Dec 14 02:11:07 srv sshd: Failed password for anna from 203.0.113.45
Dec 14 02:11:09 srv sshd: Failed password for anna from 203.0.113.45
Dec 14 02:11:12 srv sshd: Failed password for anna from 203.0.113.45
Dec 14 02:11:15 srv sshd: Accepted password for anna from 203.0.113.45
Dec 14 02:12:40 srv sudo: anna : COMMAND=/usr/sbin/useradd serwis2
Dec 14 08:02:10 srv sshd: Accepted publickey for marek from 198.51.100.7
Dec 14 08:30:55 srv sshd: Failed password for marek from 198.51.100.7
Dec 14 08:31:02 srv sshd: Accepted password for marek from 198.51.100.7`;
const FILES={"/home/uczen/czytaj.txt":"Witaj! Gdzieś tu jest ukryta flaga.\nPolecenia: help","/home/uczen/notatki/cia.txt":"C = poufność\nI = integralność\nA = dostępność","/home/uczen/notatki/zadanie.txt":"Podpowiedź: pliki z kropką na początku są ukryte.","/home/uczen/logi/auth.log":LOG,"/home/uczen/.ukryte/flaga.txt":"FLAGA{ls_minus_a_widzi_wiecej}"};
const MAILS=[
 ["Bank Przykładowy <alert@bank-przyklad-weryfikacja.example>","Konto zostanie zablokowane za 2 godziny","Kliknij i potwierdź hasło: http://bank-przyklad.logowanie-pl.example",1,"Presja czasu, obca domena i prośba o hasło."],
 ["Anna z kadr <anna@twojafirma.example>","Grafik na przyszły tydzień","Cześć, nowy grafik jest już w systemie kadrowym, tam gdzie zawsze. Pozdrawiam",0,"Brak linków i załączników, odsyła do znanego systemu."],
 ["Kurier <paczka@kurier-doplata.example>","Dopłata 1,99 zł","Paczka czeka. Dopłać przez link w ciągu 24 h.",1,"Mała dopłata to przynęta na dane karty."],
 ["Prezes <prezes.firmy@darmowa-poczta.example>","Pilne i poufne","Kup dziś karty podarunkowe i wyślij mi kody. Nie dzwoń.",1,"Podszywanie pod szefa, sekret i nietypowa płatność."],
 ["IT <helpdesk@twojafirma.example>","Planowane prace w sobotę","W sobotę 22:00–23:00 poczta może nie działać. Nie musisz nic robić.",0,"Informacja bez żadnej prośby o działanie."],
 ["IT Support <support@twojafirma-it.example>","Podaj kod z aplikacji","Trwa migracja. Odpisz kodem MFA, inaczej stracisz dostęp.",1,"Kodu MFA nikt nie powinien żądać. Domena jest inna niż firmowa."]];

function LAB(el){
 el.innerHTML=`<h1>Laboratorium</h1><div class="card mist small">To bezpieczne symulacje. Testowanie cudzych systemów bez zgody jest w Polsce przestępstwem (m.in. art. 267 Kodeksu karnego).</div>
 <div class="tabs"><button data-t="term">Terminal</button><button data-t="logs">Logi</button><button data-t="mail">Phishing</button><button data-t="web">Podatna aplikacja</button><button data-t="ext">Prawdziwe laby</button></div><div id="lab"></div>`;
 const box=$("#lab",el);
 const tabs={
 term(){box.innerHTML=`<p>Misja: znajdź flagę. Wpisz <code>help</code>.</p><div class="term"><pre id="out" aria-live="polite">Symulator terminala\n</pre><div class="row"><span id="pr"></span><input id="cmd" autocomplete="off" spellcheck="false" aria-label="Polecenie" style="flex:1;width:auto"></div></div>`;
  let cwd=FS[S.lab.cwd]?S.lab.cwd:"/home/uczen";const out=$("#out"),inp=$("#cmd");if(S.lab.out)out.textContent=S.lab.out;const prompt=()=>$("#pr").textContent="uczen@lab:"+cwd.replace("/home/uczen","~")+"$";prompt();
  const path=p=>{if(!p||p==="~")return"/home/uczen";const parts=(p.startsWith("/")?p:p.startsWith("~")?"/home/uczen"+p.slice(1):cwd+"/"+p).split("/"),r=[];for(const x of parts){if(x==="..")r.pop();else if(x&&x!==".")r.push(x)}return"/"+r.join("/")};
  const run=line=>{const [c,...a]=line.trim().split(/\s+/);
   if(!c)return"";if(c==="help")return"pwd, ls [-a], cd KATALOG, cat PLIK, grep TEKST PLIK, whoami, clear";
   if(c==="pwd")return cwd;if(c==="whoami")return"uczen";
   if(c==="ls"){const all=a.some(x=>x.startsWith("-")&&x.includes("a")),d=path(a.find(x=>!x.startsWith("-"))||".");return FS[d]?FS[d].filter(n=>all||n[0]!==".").map(n=>FS[d+"/"+n]?n+"/":n).join("  "):"ls: brak takiego katalogu"}
   if(c==="cd"){const d=path(a[0]);if(!FS[d])return"cd: brak takiego katalogu";cwd=d;prompt();return""}
   if(c==="cat"){const f=FILES[path(a[0]||"")];if(!f)return"cat: brak takiego pliku";if(f.startsWith("FLAGA")&&!S.lab.flag){S.lab.flag=1;addXP("lab:flag",XP.lab,"Flaga znaleziona")}return f}
   if(c==="grep"){const f=FILES[path(a[1]||"")];return a.length<2||!f?"użycie: grep TEKST PLIK":f.split("\n").filter(l=>l.includes(a[0].replace(/["']/g,""))).join("\n")}
   return c+": nieznane polecenie (help)"};
  inp.onkeydown=e=>{if(e.key!=="Enter")return;const v=inp.value;inp.value="";if(v.trim()==="clear")out.textContent="";else out.textContent+=$("#pr").textContent+" "+v+"\n"+run(v)+"\n";out.scrollTop=out.scrollHeight;S.lab.out=out.textContent.slice(-4000);S.lab.cwd=cwd;save()}},
 logs(){box.innerHTML=`<p>Przeanalizuj log serwera. Filtruj i odpowiedz na pytania.</p><input id="f" placeholder="Filtr, np. Failed" aria-label="Filtr logów"><div class="card mono logs" id="l"></div><div id="lq"></div>`;
  const draw=v=>$("#l").textContent=LOG.split("\n").filter(x=>x.toLowerCase().includes(v.toLowerCase())).join("\n")||"brak wyników";draw("");$("#f").oninput=e=>draw(e.target.value);
  quiz($("#lq"),[{q:"Z którego adresu zgadywano hasła?",o:["198.51.100.7","203.0.113.45","127.0.0.1"],a:1,w:"Seria nieudanych prób w kilka sekund na różne konta."},{q:"Które konto przejęto?",o:["marek","root","anna"],a:2,w:"Po nieudanych próbach pojawia się Accepted password dla anna z tego samego adresu."},{q:"Co atakujący zrobił po wejściu?",o:["Utworzył nowe konto","Usunął logi","Wyłączył serwer"],a:0,w:"useradd serwis2 to sposób na utrzymanie dostępu."},{q:"Czy pojedyncza pomyłka marka to atak?",o:["Raczej nie","Na pewno tak"],a:0,w:"Jedna pomyłka ze znanego adresu, po wcześniejszym logowaniu kluczem, wygląda zwyczajnie."}],"lab-logi",(s,n)=>toast(`Wynik ${s}/${n}`))},
 mail(){const ans=S.lab.mail||={};box.innerHTML=`<p>Oceń każdą wiadomość. Firma w ćwiczeniu używa domeny <code>twojafirma.example</code>.</p>`+MAILS.map((m,i)=>`<div class="card" data-i="${i}"><p class="small mut">Od: ${esc(m[0])}</p><h3>${esc(m[1])}</h3><p>${esc(m[2])}</p><div class="row"><button class="ghost" data-a="1">Phishing</button><button class="ghost" data-a="0">Bezpieczna</button></div><p class="fb"></p></div>`).join("")+'<button class="ghost" id="mreset">Od nowa</button>';
  const paint=c=>{const i=c.dataset.i,m=MAILS[i];if(ans[i]==null)return;$$("button",c).forEach(x=>x.disabled=true);$(".fb",c).textContent=(+ans[i]===m[3]?"✅ ":"❌ ")+m[4]};
  $$(".card[data-i]",box).forEach(c=>{$$("button",c).forEach(b=>b.onclick=()=>{ans[c.dataset.i]=+b.dataset.a;save();paint(c);
   if(Object.keys(ans).length===MAILS.length){const ok=MAILS.filter((m,i)=>ans[i]===m[3]).length;toast(`Wynik ${ok}/${MAILS.length}`);if(ok===MAILS.length&&!S.lab.phish){S.lab.phish=1;addXP("lab:phish",XP.lab,"Bezbłędna skrzynka")}}});paint(c)});
  $("#mreset").onclick=()=>{S.lab.mail={};save();tabs.mail()}},
 web(){box.innerHTML=`<div class="card"><h3>Notatnik Testowy (fikcyjna, celowo dziurawa aplikacja)</h3><p class="small mut">Nic nie jest wysyłane. Nie wpisuj prawdziwych haseł. Cel: zaloguj się jako admin bez hasła.</p><label>Użytkownik<input id="u" autocomplete="off"></label><label>Hasło testowe<input id="p" autocomplete="off"></label><p><label class="row"><input type="checkbox" id="safe"> Wersja naprawiona (zapytanie parametryzowane)</label></p><button id="go">Zaloguj w symulacji</button><pre class="card mono logs" id="sql"></pre><p id="res" aria-live="polite"></p><details><summary>Podpowiedź</summary>Spróbuj w polu użytkownika: <code>admin' --</code>. Dwa myślniki zaczynają komentarz w SQL.</details></div>`;
  $("#go").onclick=()=>{const u=$("#u").value,p=$("#p").value,safe=$("#safe").checked;
   $("#sql").textContent=safe?`SELECT * FROM users WHERE name = ? AND pass = ?\nparametry: ${JSON.stringify([u,p])}`:`SELECT * FROM users WHERE name = '${u}' AND pass = '${p}'`;
   const inj=!safe&&(/^admin'\s*(--|#)/i.test(u)||/'\s*or\s*'1'\s*=\s*'1/i.test(p));
   $("#res").textContent=inj?"🔓 Zalogowano jako admin! Dane z formularza stały się częścią polecenia SQL. Włącz wersję naprawioną i spróbuj ponownie.":"🔒 Odmowa dostępu."}},
 ext(){const L=[["OverTheWire Bandit","Terminal Linux przez SSH","https://overthewire.org/wargames/bandit/"],["PortSwigger Web Security Academy","Darmowe laby webowe","https://portswigger.net/web-security"],["picoCTF","Zadania CTF dla początkujących","https://picoctf.org/"],["TryHackMe","Prowadzone pokoje, część płatna","https://tryhackme.com/beginner-path"],["HTB Academy","Darmowa ścieżka podstaw, reszta płatna","https://www.hackthebox.com/individuals/academy"]];
  box.innerHTML=`<div class="grid">${L.map(x=>`<div class="card"><h3>${x[0]}</h3><p class="mut">${x[1]} (po angielsku)</p><a class="btn ghost" href="${x[2]}" target="_blank" rel="noopener">Otwórz</a></div>`).join("")}</div>`}};
 $$(".tabs button",el).forEach(b=>b.onclick=()=>{$$(".tabs button",el).forEach(x=>x.classList.toggle("ghost",x!==b));tabs[b.dataset.t]();if(S.lab.tab!==b.dataset.t){S.lab.tab=b.dataset.t;save()}});
 ($(`.tabs button[data-t="${S.lab.tab}"]`,el)||$(".tabs button",el)).click()}
