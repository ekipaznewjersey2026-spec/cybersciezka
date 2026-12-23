"use strict";
// Pokoje z maszyną wirtualną (v86). Pliki maszyny ładują się dopiero po kliknięciu.
let vm=null,term=null,vmToken=0;
let deskOff=null;
function VMstop(){vmToken++;if(deskOff){try{deskOff()}catch(e){}deskOff=null}if(vm){try{Promise.resolve(vm.destroy()).catch(()=>{})}catch(e){}vm=null}if(term){term.dispose();term=null}}
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const vmLoaded={};
function vmFile(src,css){return vmLoaded[src]||=new Promise((res,rej)=>{const e=document.createElement(css?"link":"script");if(css){e.rel="stylesheet";e.href=src}else e.src=src;e.onload=res;e.onerror=()=>{delete vmLoaded[src];e.remove();rej(new Error("Nie udało się wczytać "+src))};document.head.append(e)})}
// Dokleja do obrazu startowego małe archiwum cpio z plikami pokoju.
function cpio(files){const enc=new TextEncoder(),out=[];let ino=5000,len=0;const push=u=>{out.push(u);len+=u.length};const pad=()=>push(new Uint8Array((4-len%4)%4));
 for(const[name,text]of[...files,["TRAILER!!!",""]]){const n=enc.encode(name+"\0"),d=enc.encode(text);
  push(enc.encode("070701"+[ino++,0o100644,0,0,1,0,d.length,0,0,0,0,n.length,0].map(x=>x.toString(16).padStart(8,"0")).join("")));push(n);pad();push(d);pad()}
 const u=new Uint8Array(len);let o=0;for(const p of out){u.set(p,o);o+=p.length}return u}


// Skankody klawiatury US (zestaw 1): znak -> [kod, czy z Shiftem]. Do wklejania tekstu w pulpicie.
const SKAN_US=(()=>{const M={},d=(zn,k,sh)=>{for(const c of zn)M[c]=[k++,sh]};
 d("1234567890",2);d("-=",0x0c);d("qwertyuiop",0x10);d("[]",0x1a);d("asdfghjkl",0x1e);d(";'`",0x27);d("zxcvbnm",0x2c);d(",./",0x33);
 M["\\"]=[0x2b];M[" "]=[0x39];M["\t"]=[0x0f];
 for(const c of "qwertyuiopasdfghjklzxcvbnm")M[c.toUpperCase()]=[M[c][0],1];
 d("!@#$%^&*()",2,1);M["_"]=[0x0c,1];M["+"]=[0x0d,1];M["{"]=[0x1a,1];M["}"]=[0x1b,1];M[":"]=[0x27,1];M['"']=[0x28,1];M["~"]=[0x29,1];M["|"]=[0x2b,1];M["<"]=[0x33,1];M[">"]=[0x34,1];M["?"]=[0x35,1];return M})();

// Tryb: "pulpit" (graficzny Alpine + Openbox) albo "tekst" (mały BusyBox, szybki).
const CURSOR_SH="d=/usr/share/icons/blank/cursors;mkdir -p $d;printf 'Xcur\\20\\0\\0\\0\\0\\0\\1\\0\\1\\0\\0\\0\\2\\0\\375\\377\\1\\0\\0\\0\\34\\0\\0\\0\\44\\0\\0\\0\\2\\0\\375\\377\\1\\0\\0\\0\\1\\0\\0\\0\\1\\0\\0\\0\\1\\0\\0\\0\\0\\0\\0\\0\\0\\0\\0\\0\\0\\0\\0\\0\\0\\0\\0\\0' > $d/blank;for f in /usr/share/icons/Adwaita/cursors/*;do ln -sf blank $d/$(basename $f);done;printf '[Icon Theme]\\nName=blank\\n' > /usr/share/icons/blank/index.theme;mkdir -p /usr/share/icons/default;printf '[Icon Theme]\\nInherits=blank\\n' > /usr/share/icons/default/index.theme;sed -i 's|^xsetroot -solid.*|&\\nxsetroot -cursor_name left_ptr|' /etc/session.sh\n";
function VMres(){let z=null;try{z=localStorage.getItem("cs-res-vm")}catch(e){}return /^\d{3,4}x\d{3,4}$/.test(z||"")?z:"1280x720"}
function VMtryb(){let z=null;try{z=localStorage.getItem("cs-tryb-vm")}catch(e){}
 if(z==="pulpit"||z==="tekst")return z;
 return(location.protocol==="file:"||matchMedia("(pointer:coarse)").matches||innerWidth<900)?"tekst":"pulpit"}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function VMdesk(room,box,status,token){
 if(location.protocol==="file:")throw new Error("Pulpit potrzebuje serwera (http lub https). Przełącz widok na terminal tekstowy");
 await vmFile("vm/libv86.js");if(token!==vmToken)return;
 const MB=n=>(n/1048576).toFixed(0);
 // Duży plik może leżeć na serwerze w częściach NAZWA.p00, NAZWA.p01, … (limit wgrywania); wtedy składamy je po kolei.
 const pobierz=async(url,nazwa)=>{let r=await fetch(url),czesci=null;
  if(!r.ok){r=await fetch(url+".p00");if(!r.ok)throw new Error("Nie udało się pobrać pliku "+url);czesci=0}
  const cz=[];let n=0,qmode=false;
  for(;;){
   const tot=+r.headers.get("content-length")||0,rd=r.body.getReader();
   for(;;){const{done,value}=await rd.read();if(done)break;if(token!==vmToken){rd.cancel();return null}cz.push(value);n+=value.length;status("Pobieram "+nazwa+"… "+MB(n)+(czesci===null&&tot?" z "+MB(tot):"")+" MB (cache przeglądarki: tylko raz)")}
   if(czesci===null)break;
   czesci++;r=await fetch(url+(qmode?".q":".p")+String(czesci).padStart(2,"0"));
   if(!r.ok&&!qmode){qmode=true;czesci=0;r=await fetch(url+".q00")}else if(r.ok&&qmode){}
   if(!r.ok)break;
   if(qmode&&!r.url.includes(".q"))break}
  const u=new Uint8Array(n);let o=0;for(const x of cz){u.set(x,o);o+=x.length}return u};
 const kernel=await pobierz("vm/desktop/kernel","jądro");if(!kernel)return;
 const baza=await pobierz("vm/desktop/initrd3.zst","system pulpitu");if(!baza)return;
 const extra=cpio([["setup.sh",CURSOR_SH+room.setup]]),ini=new Uint8Array(baza.length+(4-baza.length%4)%4+extra.length);ini.set(baza);ini.set(extra,ini.length-extra.length);
 box.innerHTML=`<div class="pulpit"><div class="pbar"><button type="button" class="ghost" data-p="fs">Pełny ekran</button><button type="button" class="ghost" data-p="cad">Ctrl+Alt+Del</button><button type="button" class="ghost" data-p="wkl">Wklej tekst</button><button type="button" class="ghost" data-p="zw">Zwolnij klawiaturę</button><label class="small mut" style="margin-left:auto;white-space:nowrap;display:flex;gap:6px;align-items:center">Obraz <select class="pres" aria-label="Rozdzielczość pulpitu" title="Wyższa rozdzielczość = ostrzejszy obraz, ale wolniejsza maszyna. Full HD najlepiej w trybie pełnego ekranu."><option value="1024x768">1024×768</option><option value="1280x720">HD 1280×720</option><option value="1600x900">HD+ 1600×900</option><option value="1920x1080">Full HD 1920×1080</option></select></label></div>
  <div class="pwrap"><div class="pscr"><div style="white-space:pre;font:14px monospace;display:none"></div><canvas></canvas></div><div class="pstart" role="status">Uruchamiam pulpit…</div></div>
  <form class="pwkl" hidden><textarea aria-label="Tekst do wklejenia w pulpicie" rows="3" placeholder="Wklej tu tekst (tylko znaki ASCII), wyślę go do aktywnego okna"></textarea><button class="ghost">Wyślij do pulpitu</button></form>
  <p class="small mut pinfo" aria-live="polite"></p></div>`;
 const scr=$(".pscr",box),wrap=$(".pwrap",box),info=$(".pinfo",box),start=$(".pstart",box),sleep=wait;
 vm=new V86({screen_container:scr,wasm_path:"vm/desktop/v86.wasm",bios:{url:"vm/desktop/seabios.bin"},vga_bios:{url:"vm/desktop/vgabios.bin"},
  bzimage:{buffer:kernel.buffer},initrd:{buffer:ini.buffer},cmdline:"console=ttyS0 quiet loglevel=0 mitigations=off video="+VMres(),
  memory_size:1024*1024*1024,vga_memory_size:16*1024*1024,autostart:true,disable_speaker:true,disable_mouse:true});
 const m=vm;let aktywny=false;
 const wlacz=v=>{aktywny=v;try{m.keyboard_set_status(v);m.mouse_set_status(v)}catch(e){}wrap.classList.toggle("aktywny",v);info.textContent=v?"Sterujesz pulpitem. Kliknij poza nim (albo „Zwolnij klawiaturę”), aby wrócić do strony. Układ klawiatury: polski programisty (jak US).":"Kliknij w pulpit, aby go używać."};
 const rs=$(".pres",box);rs.value=VMres();rs.onchange=()=>{try{localStorage.setItem("cs-res-vm",rs.value)}catch(e){}info.textContent="Rozdzielczość "+rs.value.replace("x","×")+" zadziała po kliknięciu „Resetuj maszynę”."};
 wlacz(false);
 // Własna mysz: pozycja ABSOLUTNA przeliczona na piksele ekranu maszyny (zamiast względnych ruchów, które rozjeżdżały kursor).
 // Po wejściu kursora "przyklejamy" kursor gościa do rogu (0,0) i przesuwamy go dokładnie na miejsce wskazane przez wskaźnik.
 const cvs=$("canvas",scr);let est=null,cel=null,ramka=0,przyc=[false,false,false],tRuch=0,ostatni=0;
 const wyl=c=>{const n=performance.now(),t=Math.max(n,tRuch+70,ostatni+1);ostatni=t;setTimeout(()=>{try{m.bus.send("mouse-click",c)}catch(e){}},t-n)};
 const rozm=()=>({w:cvs.width||1024,h:cvs.height||768});
 const wyslij=(dx,dy)=>{while(dx||dy){const a=Math.max(-100,Math.min(100,dx)),b=Math.max(-100,Math.min(100,dy));m.bus.send("mouse-delta",[a,-b]);dx-=a;dy-=b}};
 const synchronizuj=()=>{const{w,h}=rozm();wyslij(-(w+60),-(h+60));est={x:0,y:0}};
 const ruch=()=>{ramka=0;if(!cel||!aktywny)return;if(!est)synchronizuj();
  const{w,h}=rozm();let tx=Math.max(0,Math.min(w-1,Math.round(cel.x))),ty=Math.max(0,Math.min(h-1,Math.round(cel.y)));
  wyslij(tx-est.x,ty-est.y);tRuch=performance.now();
  // przy krawędzi dociskamy kursor gościa do brzegu, żeby wyrównać ewentualne rozjazdy
  const ex=tx<=1?-40:tx>=w-2?40:0,ey=ty<=1?-40:ty>=h-2?40:0;if(ex||ey)wyslij(ex,ey);
  est={x:tx,y:ty}};
 const wsp=e=>{const r=cvs.getBoundingClientRect(),{w,h}=rozm();
  // gdy obraz jest dopasowany do ramki z marginesami (pełny ekran), liczymy od faktycznego prostokąta canvasu
  cel={x:(e.clientX-r.left)*w/r.width,y:(e.clientY-r.top)*h/r.height};if(!ramka)ramka=requestAnimationFrame(ruch)};
 scr.addEventListener("mouseenter",e=>{est=null;wsp(e)});
 scr.addEventListener("mousemove",e=>{if(aktywny){wsp(e);e.preventDefault()}});
 const klik=(e,d)=>{if(!aktywny)return;const i=e.button===0?0:e.button===2?2:1;przyc[i]=d;wsp(e);ruch();wyl([przyc[0],przyc[1],przyc[2]]);e.preventDefault()};
 scr.addEventListener("mousedown",e=>{if(!aktywny)wlacz(true);klik(e,true)});
 window.addEventListener("mouseup",e=>{if(przyc[0]||przyc[1]||przyc[2]){przyc=[false,false,false];wyl([false,false,false])}});
 scr.addEventListener("contextmenu",e=>e.preventDefault());
 scr.addEventListener("wheel",e=>{if(!aktywny)return;m.bus.send("mouse-wheel",[e.deltaY>0?-1:1,0]);e.preventDefault()},{passive:false});
 // proporcje ramki zgodne z rozdzielczością maszyny (inaczej obraz jest rozciągnięty i kursor „ucieka”)
 const pil=setInterval(()=>{if(token!==vmToken||!cvs.isConnected){clearInterval(pil);return}if(cvs.width>1&&cvs.height>1){const a=cvs.width+"/"+cvs.height;if(wrap.style.aspectRatio!==a)wrap.style.aspectRatio=a}},500);
 const naWindow=e=>{if(!scr.contains(e.target))wlacz(false)};
 document.addEventListener("mousedown",naWindow,true);
 const pisz=async t=>{let pominieto=0;const MAP=SKAN_US;
  for(const linia of t.replace(/\r/g,"").split("\n")){if(!vm||vm!==m)return;const kody=[];
   for(const ch of linia){const x=MAP[ch];if(!x){pominieto++;continue}if(x[1])kody.push(0x2a);kody.push(x[0],x[0]|0x80);if(x[1])kody.push(0xaa)}
   kody.push(0x1c,0x9c);await m.keyboard_send_scancodes(kody,10);await sleep(60)}
  if(pominieto)toast("Pominięto "+pominieto+" znaków spoza ASCII (np. polskie litery).")};
 VMstart.send=t=>pisz(t);
 box.addEventListener("click",e=>{const b=e.target.closest("button[data-p]");if(!b)return;const k=b.dataset.p;
  if(k==="fs"){const el=wrap;(el.requestFullscreen||el.webkitRequestFullscreen||(()=>{})).call(el);wlacz(true)}
  if(k==="cad"){m.keyboard_send_scancodes([0x1d,0x38,0x53,0x9d,0xb8,0xd3])}
  if(k==="wkl"){const f=$(".pwkl",box);f.hidden=!f.hidden;if(!f.hidden)$("textarea",f).focus()}
  if(k==="zw")wlacz(false)});
 $(".pwkl",box).onsubmit=e=>{e.preventDefault();const t=$(".pwkl textarea",box);pisz(t.value);t.value=""};
 deskOff=()=>{document.removeEventListener("mousedown",naWindow,true)};
 let gotowe=false,ogon="";
 m.add_listener("serial0-output-byte",c=>{if(token!==vmToken||gotowe)return;ogon=(ogon+String.fromCharCode(c)).slice(-12);
  if(ogon.includes("CS_READY")){gotowe=true;status("Uruchamiam środowisko graficzne…");setTimeout(()=>{if(token!==vmToken)return;start.hidden=true;status("✅ Maszyna działa");wlacz(false)},2500)}});
 status("Uruchamiam Linuksa (pulpit)…");
 setTimeout(()=>{if(token===vmToken&&!gotowe)status("⚠ Pulpit nie wystartował. Ta przeglądarka, ilość pamięci (potrzeba ok. 600 MB) lub hosting może to blokować. Przełącz widok na terminal tekstowy.")},120000)}

async function VMstart(room,box,status){
 if(VMtryb()==="pulpit"){VMstop();const token=vmToken;return VMdesk(room,box,status,token)}
 return VMstartTekst(room,box,status)}

async function VMstartTekst(room,box,status){
 VMstop();const token=vmToken;status("Wczytuję maszynę (ok. 7 MB za pierwszym razem)…");
 await Promise.all([vmFile("vm/xterm.css",true),vmFile("vm/xterm.js"),vmFile("vm/libv86.js"),vmFile("vm/obraz.js")]);
 if(token!==vmToken)return;
 const O=VM_OBRAZ,fs=ust("termSize",13),cols=Math.max(36,Math.min(100,Math.floor((box.clientWidth-30)/(fs*.61))));
 box.innerHTML="";term=new Terminal({cols,rows:22,fontSize:fs,fontFamily:"JetBrains Mono, monospace",convertEol:false,theme:{background:"#03050a",foreground:TERM_KOLORY[ust("termColors","mint")],cursor:"#39ffa0"}});term.open(box);
 const base=b64(O.initrd),extra=cpio([["setup.sh",room.setup],["cols",String(cols)]]),start=base.length+(4-base.length%4)%4,ini=new Uint8Array(start+extra.length);ini.set(base);ini.set(extra,start);
 const wasm=b64(O.wasm);
 vm=new V86({wasm_fn:async env=>(await WebAssembly.instantiate(wasm,env)).instance.exports,
  bios:{buffer:b64(O.bios).buffer},vga_bios:{buffer:b64(O.vga).buffer},bzimage:{buffer:b64(O.kernel).buffer},initrd:{buffer:ini.buffer},
  cmdline:"console=ttyS0 quiet mitigations=off",memory_size:128*1024*1024,autostart:true,disable_keyboard:true,disable_mouse:true,disable_speaker:true});
 let ready=false,tail="",queue=[],raf=0;status("Uruchamiam Linuksa…");
 vm.add_listener("serial0-output-byte",c=>{if(token!==vmToken)return;queue.push(c);if(!raf)raf=setTimeout(()=>{raf=0;term?.write(new Uint8Array(queue));queue=[]},16);
  tail=(tail+String.fromCharCode(c)).slice(-4);if(!ready&&tail.endsWith("$ ")){ready=true;status("✅ Maszyna działa");term.focus()}});
 const enc=new TextEncoder();VMstart.send=s=>vm?.serial_send_bytes(0,enc.encode(s));
 term.onData(d=>VMstart.send(d));
 setTimeout(()=>{if(token===vmToken&&!ready)status("⚠ Maszyna nie wystartowała. Ta przeglądarka lub ten hosting może blokować WebAssembly. Uruchom stronę z pliku z dysku.")},30000)}

const roomState=id=>{const r=S.rooms[id]||={};r.ok||={};r.hints||={};r.draft||={};return r};
const pytania=r=>r.tasks.flatMap(t=>t.q);
const ileOk=r=>pytania(r).filter(q=>S.rooms[r.id]?.ok?.[q.id]).length;
const ukonczony=r=>r.core.every(id=>S.rooms[r.id]?.ok?.[id]);

const wszystkiePokoje=()=>SCIEZKI.flatMap(s=>s.modules.flatMap(m=>m.rooms.filter(r=>gotowy(r[0])).map(([id,t,typ,poz,min])=>({id,t,typ,poz,min,s:s.id,sn:s.name,m:m.name}))));
V.pokoje=el=>{const l=wszystkiePokoje(),sel=(id,n,opts)=>`<select id="${id}" aria-label="${n}"><option value="">${n}</option>${opts.map(([v,t])=>`<option value="${v}">${esc(t)}</option>`).join("")}</select>`;
 el.innerHTML=`<h1>Pokoje</h1><div class="linia filtry"><input id="szuk" type="search" placeholder="Szukaj pokoju" aria-label="Szukaj pokoju">${sel("f-s","Wszystkie ścieżki",SCIEZKI.filter(s=>l.some(r=>r.s===s.id)).map(s=>[s.id,s.name]))}${sel("f-p","Każdy poziom",[...new Set(l.map(r=>r.poz))].map(x=>[x,x]))}${sel("f-st","Każdy status",[["todo","Do zrobienia"],["done","Ukończone"]])}</div><div class="grid" id="lista"></div><p class="row"><a href="#praktyka">Laboratorium: inne ćwiczenia</a></p>`;
 const rysuj=()=>{const q=$("#szuk").value.trim().toLowerCase(),s=$("#f-s").value,p=$("#f-p").value,f=$("#f-st").value;
  const x=l.filter(r=>(!q||(r.t+" "+r.m).toLowerCase().includes(q))&&(!s||r.s===s)&&(!p||r.poz===p)&&(!f||zrobiony(r.id)===(f==="done")));
  $("#lista").innerHTML=x.map(r=>`<a class="card link" href="${adres(r.id)}"><h3>${esc(r.t)}</h3><p class="mut small">${esc(r.m)} · ${r.typ} · ${r.poz} · ${r.min} min</p><span class="pill ${zrobiony(r.id)?"done":"open"}">${zrobiony(r.id)?"ukończony":!POKOJE[r.id]&&lockLesson(r.id)?"zablokowany":"otwarty"}</span></a>`).join("")||"<p>Nic nie pasuje do filtrów.</p>"};
 $$(".filtry input,.filtry select",el).forEach(e=>e.oninput=rysuj);rysuj()};

const czysty=(s,q)=>q.type==="flag"?s.trim():s.trim().replace(/\s+/g," ").toLowerCase();
const poprawna=(s,q)=>q.type==="flag"?czysty(s,q)===atob(q.a):q.a.some(a=>czysty(s,q)===czysty(a,q));
// Pole nie zdradza ani treści, ani długości odpowiedzi.
const wzor=q=>q.type==="flag"?"FLAGA{...}":"Wpisz odpowiedź";
// Podpowiedzi prowadzą do rozwiązania, ale go nie podają: pomijamy te, które zawierają odpowiedź, jej długość, pierwszą literę albo gotowe polecenie.
const zwykly=h=>String(h||"").replace(/<[^>]+>/g,"").toLowerCase();
const odp=q=>q.type==="flag"?[atob(q.a)]:[].concat(q.a);
function bezpieczna(q,h){const t=zwykly(h);if(t.length<4)return false;
 if(/liter|znak|cyfr[ay]? (to|jest)|zacznij|zaczyna się od|jedna |dwie |trzy |cztery |pięć |sześć /.test(t)&&!/zaczyna się od (kropki|\/)/.test(t))return false;
 return !odp(q).some(a=>{const x=a.toLowerCase().replace(/^flaga\{|\}$/g,"").trim();return x.length>1&&new RegExp("(^|[^\\p{L}\\d])"+x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+(x.length>3?"":"($|[^\\p{L}\\d])"),"u").test(t)})}
const NARZ="cat ls grep find head tail wc sort uniq cut awk sed tar chmod chown ps kill sha256sum md5sum base64 less diff stat file strings date du df ss ip id who last history env xxd zcat gunzip unzip crontab journalctl dmesg lsof netstat tr tee xargs ssh ping dig nslookup curl whoami uname sudo cd pwd mkdir cp mv rm touch man echo rmdir ln mount useradd passwd su".split(" ");
const ETAPY="Najpierw obejrzyj, potem przeczytaj, na końcu zawęź wyniki. Do oglądania służą polecenia typu ls, do czytania typu cat, head i tail, do zawężania grep, find i wc.";
// Pierwsza podpowiedź ma tylko kierować myślenie: bez nazw poleceń, opcji, nazw plików, liczb i początków odpowiedzi.
const fragment=(q,t)=>q.type!=="flag"&&odp(q).some(a=>{const x=a.toLowerCase().replace(/[^\p{L}\d]/gu,"");if(x.length<5)return false;for(let i=0;i+4<=x.length;i++)if(t.includes(x.slice(i,i+4)))return true;return false});
const lagodna=(q,h)=>{const t=zwykly(h);return bezpieczna(q,h)&&!fragment(q,t)&&!new RegExp("(^|[^\\p{L}\\d])("+NARZ.join("|")+")($|[^\\p{L}\\d])","u").test(t)&&!/(^|\s)-\w|\+|zawiera „|po angielsku „|\d{2,}|\w\.\w|\/|na [a-z]\.|użyj|wpisz|wykonaj|<code>/.test(t)};
function podp(q,i){
 const t=zwykly(q.q),h=q.hints?q.hints[i]:"";
 if(q.type==="flag"){
  if(i===0)return lagodna(q,h)?h:"Uruchom maszynę i sprawdź, co jest w środku. Flaga leży w pliku albo w wyniku polecenia, nie w treści zadania.";
  if(i===1)return ETAPY;
  const w=zwykly(q.hints&&q.hints[2]).trim().split(/\s+/)[0];
  return NARZ.includes(w)?`Przyda się polecenie <code>${w}</code>. Argumenty, opcje i ścieżkę ustal sam.`:"Zacznij od polecenia, które pokazuje zawartość, i zawężaj wyniki, aż zobaczysz linię z FLAGA{...}."}
 if(i===0)return lagodna(q,h)?h:"Wróć do opisu zadania i przykładu: odpowiedź wynika z tego, co tam przeczytałeś.";
 if(i===1){
  if(/tak\/nie|tak lub nie/.test(t))return "To pytanie zamknięte: odpowiedź to jedno słowo, a uzasadnienie masz w opisie zadania.";
  if(/opcj|przełącznik|flag/.test(t))return "Szukasz opcji zapisywanej po myślniku. Przypomnij sobie, od jakiego angielskiego słowa pochodzi jej litera.";
  if(/polecenie|poleceniem/.test(t))return "Szukasz nazwy polecenia, zwykle krótkiej i małymi literami. Często jest skrótem angielskiego słowa opisującego czynność.";
  if(/ile |liczb|jaki numer|jaki zapis/.test(t))return "Wynik jest liczbą. Wyprowadź ją krok po kroku z danych z zadania, zamiast zgadywać.";
  return "Wyszukaj w opisie słowa z pytania. Odpowiedź jest obok, w treści albo w ramce „Dowiedz się więcej”."}
 return "Przeczytaj opis jeszcze raz, powoli, i dopasuj każde słowo pytania do zdania w opisie. Jeśli nadal nie wiesz, wpisz swoją najlepszą próbę: pomyłka nic nie kosztuje."}

V.pokoj=(el,id)=>{
 const r=POKOJE[id];if(!r)return V.pokoje(el);const st=roomState(id),ok=q=>!!st.ok[q.id];
 const zadanieOk=t=>t.q.every(ok);let otwarte=r.tasks.findIndex(t=>!zadanieOk(t));
 const SKS={};
 el.innerHTML=`<div class="room">
 <header class="rhead"><div><h1>${esc(r.title)}</h1><p class="mut">${esc(r.desc)} · ${esc(r.level)} · ${r.minutes} min</p></div>
  ${PRZYCISKI}</header>
 <div id="progress"></div>
 ${TABS}
 <div class="split" data-tab="z">
  <div class="lewa">${r.tasks.map((t,i)=>`<section class="acc" data-i="${i}"><h2><button type="button" aria-expanded="false"><span class="nr"></span>${esc(t.title)}</button></h2><div class="body" hidden>
    <p>${rozwinSkroty(t.text,SKS)}</p>${t.example?`<pre>${esc(t.example)}</pre>`:""}${t.more?`<details><summary>Dowiedz się więcej</summary><p>${t.more}</p></details>`:""}
    ${t.q.map(q=>q.type==="read"?`<div class="pyt" data-q="${q.id}"><p>${q.q}</p><button type="button" class="czyt">Przeczytałem</button></div>`
     :`<form class="pyt" data-q="${q.id}"><label for="q-${q.id}">${q.q}</label><div class="linia"><input id="q-${q.id}" placeholder="${esc(wzor(q))}" autocomplete="off" autocapitalize="off" spellcheck="false"><button>Sprawdź</button><button type="button" class="ghost hint"></button></div><ul class="hints"></ul><p class="fb" aria-live="polite"></p></form>`).join("")}
   </div></section>`).join("")}${listaSkrotow(SKS)}<div id="koniec"></div></div>
  ${PANEL}
 </div></div>`;
 const split=$(".split",el);
 if(r.bezTerminala){split.classList.add("bez","tylko");$$(".rhead .row,.tabs",el).forEach(x=>x.remove())}
 dodatkiPokoju(el,r.id,true);
 const otworz=i=>{otwarte=i;$$(".acc",el).forEach((s,k)=>{const o=k===i;$(".body",s).hidden=!o;$("h2 button",s).setAttribute("aria-expanded",o);s.classList.toggle("open",o)})};
 const odswiez=()=>{const n=ileOk(r),all=pytania(r).length;
  $("#progress").innerHTML=bar(pct(n,all))+`<p class="mut small">${n} z ${all} pytań</p>`;
  $$(".acc",el).forEach((s,i)=>{const d=zadanieOk(r.tasks[i]);s.classList.toggle("done",d);$(".nr",s).textContent=d?"✓":i+1});
  r.tasks.flatMap(t=>t.q).forEach(q=>{const f=$(`[data-q="${q.id}"]`,el),d=ok(q);f.classList.toggle("ok",d);
   if(q.type==="read"){const b=$(".czyt",f);b.disabled=d;b.textContent=d?"✓ Przeczytane":"Przeczytałem";return}
   const inp=$("input",f),hb=$(".hint",f),n=st.hints[q.id]||0;inp.readOnly=d;$("button",f).disabled=d;
   if(d)inp.value=q.type==="flag"?atob(q.a):st.draft[q.id]||q.a[0];else if(document.activeElement!==inp)inp.value=st.draft[q.id]||"";
   $(".hints",f).innerHTML=[0,1,2].slice(0,n).map(i=>`<li>${podp(q,i)}</li>`).join("");hb.textContent=n?`Podpowiedź ${n}/3`:"Podpowiedź";hb.hidden=d||n>=3;
   if(d){const fb=$(".fb",f);fb.textContent="✓ "+q.why;fb.classList.add("ok")}});
  if(ukonczony(r)){let next;for(const s of SCIEZKI)for(const m of s.modules)for(const x of m.rooms)if(!next&&x[0]!==r.id&&gotowy(x[0])&&!zrobiony(x[0]))next=x;
   $("#koniec").innerHTML=`<div class="card"><h2>Pokój ukończony</h2><ul>${r.learned.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><p class="mut">XP za ten pokój: ${st.xp||0||"przyznane wcześniej"}</p><a class="btn" href="${next?adres(next[0]):"#sciezki"}">${next?"Następny pokój: "+esc(next[1]):"Zobacz ścieżki"}</a></div>`}};
 const zalicz=(q,xp)=>{const bylo=ukonczony(r);st.ok[q.id]=day();if(xp){const g=addXP(`room:${r.id}:${q.id}`,xp,q.type==="flag"?"Flaga":"Odpowiedź",st.hints[q.id]||0);st.xp=(st.xp||0)+g}save();odswiez();if(!bylo&&ukonczony(r)){burst();toast("Pokój ukończony!","violet")}};
 $$(".acc h2 button",el).forEach((b,i)=>b.onclick=()=>otworz(otwarte===i?-1:i));
 for(const q of pytania(r)){const f=$(`[data-q="${q.id}"]`,el);
  if(q.type==="read"){$(".czyt",f).onclick=()=>zalicz(q,0);continue}
  const inp=$("input",f);inp.oninput=()=>{st.draft[q.id]=inp.value;save()};
  $(".hint",f).onclick=()=>{st.hints[q.id]=(st.hints[q.id]||0)+1;save();odswiez()};
  f.onsubmit=e=>{e.preventDefault();if(ok(q))return;if(!poprawna(inp.value,q)){pomylka(`r:${r.id}:${q.id}`);$(".fb",f).textContent=q.type==="flag"?"To nie ta flaga. Skopiuj ją w całości, razem z FLAGA{ }.":"Jeszcze nie. Spróbuj ponownie.";return}
   st.draft[q.id]=inp.value.trim();zalicz(q,q.type==="flag"?Math.max(XP.flagaMin,XP.flagaMax-XP.flagaPodpowiedz*(st.hints[q.id]||0)):XP.tekst)}}
 odswiez();otworz(otwarte);

 if(!r.bezTerminala)maszyna(el,r);};

const PANEL=`<div class="dzielnik" role="separator" aria-orientation="vertical" aria-label="Szerokość paneli (strzałki w lewo i prawo)" tabindex="0"></div>
  <div class="machine"><p class="stan" id="vmst" role="status" data-s="off">Maszyna wyłączona</p><p class="small tryb"><label>Widok maszyny <select id="vmtryb" aria-label="Widok maszyny"><option value="pulpit">Pulpit graficzny (Linux z oknami, ok. 35 MB)</option><option value="tekst">Terminal tekstowy (szybki, 7 MB)</option></select></label></p><div class="term" id="vmbox"><p class="mut">Kliknij „Uruchom maszynę”.</p></div>
   <form class="linia" id="line"><input aria-label="Polecenie dla maszyny" placeholder="Na telefonie wpisz polecenie tutaj" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="ghost">Wyślij</button></form>
   <details><summary>Czego ta maszyna nie potrafi</summary><ul id="vmlim"></ul></details></div>`;
const OGRANICZENIA={pulpit:["Nie ma sieci ani internetu (celowo: ćwiczysz bezpiecznie).","To Alpine Linux z lekkim pulpitem Openbox i terminalem. Polecenia pochodzą z BusyBox: bez <code>apt</code>, <code>man</code> i Pythona.","Potrzebuje ok. 600 MB wolnej pamięci i nowszej przeglądarki na komputerze. Na telefonie użyj terminala tekstowego.","Po resecie lub wyjściu z pokoju pliki wracają do stanu początkowego. Odpowiedzi zostają."],
 tekst:["Nie ma sieci ani internetu.","To mały Linux (BusyBox) bez pulpitu: bez <code>apt</code>, <code>man</code> i Pythona.","Po resecie lub wyjściu z pokoju pliki wracają do stanu początkowego. Odpowiedzi zostają."]};
const PRZYCISKI=`<div class="row"><button id="vmgo">Uruchom maszynę</button><button class="ghost" id="vmreset" hidden>Resetuj maszynę</button><button class="ghost" id="uklad">Pełny terminal</button><button class="ghost" id="bez">Ukryj terminal</button></div>`;
const TABS=`<div class="tabs" role="tablist"><button role="tab" data-tab="z" aria-selected="true">Zadania</button><button role="tab" data-tab="t" aria-selected="false">Terminal</button></div>`;

function maszyna(el,room){
 const split=$(".split",el);
 const status=(t,s)=>{const e=$("#vmst",el);if(!e)return;e.textContent=t;e.dataset.s=s||(t.startsWith("✅")?"run":t.startsWith("⚠")?"err":"start");if(e.dataset.s==="run")e.textContent="Maszyna działa";if(e.dataset.s==="err"){$("#vmgo").disabled=false;$("#vmgo").hidden=false}};
 const pamietaj=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
 const uklad=()=>{const f=split.classList.contains("pelny"),b=split.classList.contains("bez");$("#uklad").textContent=f?"Podziel ekran":"Pełny terminal";$("#bez").textContent=b?"Pokaż terminal":"Ukryj terminal"};
 function karta(k){split.dataset.tab=k;$$(".tabs button",el).forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===k))}
 const widac=()=>{split.classList.remove("bez");pamietaj("cs-bez-terminala","0");uklad()};
 const go=async()=>{widac();split.style.setProperty("--lewa",(VMtryb()==="pulpit"?32:szer)+"%");$("#vmgo").hidden=true;$("#vmreset").hidden=false;karta("t");try{await VMstart(room,$("#vmbox"),status)}catch(e){status("⚠ "+e.message+". Spróbuj ponownie albo wybierz widok „Terminal tekstowy”.")}};
 const sel=$("#vmtryb",el),opis=()=>{$("#vmlim",el).innerHTML=OGRANICZENIA[VMtryb()].map(x=>"<li>"+x+"</li>").join("")};
 sel.value=VMtryb();opis();sel.onchange=()=>{pamietaj("cs-tryb-vm",sel.value);opis();if(vm)status("Zmieniono widok. Kliknij „Resetuj maszynę”, aby go zastosować.","off")};
 $("#vmgo").onclick=go;$("#vmreset").onclick=go;
 $("#line").onsubmit=e=>{e.preventDefault();const i=$("#line input");if(!vm)return status("Najpierw uruchom maszynę.","off");VMstart.send(i.value+"\n");i.value=""};
 $("#uklad").onclick=()=>{widac();split.classList.toggle("pelny");uklad()};
 $("#bez").onclick=()=>{split.classList.remove("pelny");pamietaj("cs-bez-terminala",split.classList.toggle("bez")?"1":"0");karta("z");uklad()};
 if(pamietaj("cs-bez-terminala")==="1")split.classList.add("bez");uklad();
 $$(".tabs button",el).forEach(b=>b.onclick=()=>{if(b.dataset.tab==="t")widac();karta(b.dataset.tab)});
 // przeciągany dzielnik
 const dz=$(".dzielnik",el);let szer=+pamietaj("cs-dzielnik")||45;
 const ustaw=p=>{szer=Math.max(28,Math.min(65,p));split.style.setProperty("--lewa",szer+"%");dz.setAttribute("aria-valuenow",Math.round(szer));pamietaj("cs-dzielnik",szer)};ustaw(szer);
 dz.onpointerdown=e=>{dz.setPointerCapture(e.pointerId);dz.onpointermove=m=>{const b=split.getBoundingClientRect();ustaw((m.clientX-b.left)/b.width*100)}};
 dz.onpointerup=dz.onpointercancel=()=>dz.onpointermove=null;
 dz.onkeydown=e=>{if(e.key==="ArrowLeft")ustaw(szer-3);if(e.key==="ArrowRight")ustaw(szer+3)}}
