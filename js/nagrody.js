"use strict";
// Jedna tabela XP. Te same wartości liczy serwer (api/index.php).
const XP={fiszka:2,quizPunkt:4,lekcja:30,test:100,projekt:200,lab:30,tekst:5,flagaMax:20,flagaMin:8,flagaPodpowiedz:4,wyzwanie:15};
const POZIOMY=[[0,"Nowicjusz"],[100,"Uczeń"],[250,"Praktykant"],[500,"Tropiciel"],[900,"Analityk"],[1400,"Obrońca"],[2200,"Ekspert"],[3200,"Mistrz"]];
const ust=(k,d)=>S.set[k]??d;
const ustaw=(k,v)=>{S.set={...S.set,[k]:v,ts:Date.now()};save();zastosujWyglad(S);stats()};
function poziom(){let i=0;while(POZIOMY[i+1]&&S.xp>=POZIOMY[i+1][0])i++;const a=POZIOMY[i],b=POZIOMY[i+1];
 return{nr:i+1,nazwa:a[1],nast:b?b[1]:null,brakuje:b?b[0]-S.xp:0,proc:b?pct(S.xp-a[0],b[0]-a[0]):100}}
const tydzien=d=>{const x=new Date(d+"T12:00:00");x.setDate(x.getDate()-(x.getDay()+6)%7);return x.toDateString()};
// Seria: przy włączonym zamrożeniu jeden opuszczony dzień w tygodniu jej nie przerywa.
function streak(){let n=0,i=S.days[day()]?0:-1;const uzyte={};
 while(true){if(S.days[day(i)]){n++;i--;continue}
  if(ust("freeze",true)&&n&&!uzyte[tydzien(day(i))]&&S.days[day(i-1)]){uzyte[tydzien(day(i))]=1;i--;continue}
  return n}}
function dzwiek(){if(!ust("sound",false))return;try{const a=dzwiek.a||=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.frequency.value=880;g.gain.setValueAtTime(.08,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.25);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.26)}catch(e){}}
// Zyski z jednej chwili pokazujemy razem, z powodami i sumą.
let paczka=[];
function addXP(klucz,n,powod,extra){
 if(S.xpLog[klucz]||!(n>0))return 0;
 S.xpLog={...S.xpLog,[klucz]:[n,powod,Date.now(),extra||0]};
 S.xp+=n;S.days={...S.days,[day()]:(S.days[day()]||0)+n};
 if(!paczka.length)setTimeout(pokazXP,0);
 paczka.push([powod,n]);save();stats();return n}
function pokazXP(){
 const p=paczka;paczka=[];const fresh=BADGES.filter(b=>!S.badges[b[0]]&&b[4]());fresh.forEach(b=>S.badges[b[0]]=day());if(fresh.length){save();burst()}
 dzwiek();if(!ust("popups",true))return;
 let t=p.map(x=>`${x[0]}: +${x[1]} XP`).join(" · ");
 if(p.length>1)t+=` · Razem: +${p.reduce((a,x)=>a+x[1],0)} XP`;
 if(fresh.length)t+=" · Nowa odznaka: "+fresh.map(b=>b[1]+" "+b[2]).join(", ");
 toast(t,fresh.length?"violet":"")}

const wyk=(dni)=>{const max=Math.max(1,...dni.map(d=>S.days[d]||0));return`<div class="wykres" role="img" aria-label="XP z ostatnich ${dni.length} dni">${dni.map(d=>`<span title="${d}: ${S.days[d]||0} XP"><i style="height:${Math.round((S.days[d]||0)/max*100)}%"></i><small>${d.slice(8)}</small></span>`).join("")}</div>`};
function panelXP(){
 const p=poziom(),t=[...Array(7)].map((_,i)=>day(-i)).filter(d=>tydzien(d)===tydzien(day())).reduce((a,d)=>a+(S.days[d]||0),0),cel=ust("weekGoal",300);
 const log=Object.values(S.xpLog).sort((a,b)=>b[2]-a[2]);
 return`<div class="card"><h3>Poziom ${p.nr}: ${p.nazwa}</h3>${bar(p.proc,"var(--violet)")}<p class="mut small">${p.nast?`Do poziomu „${p.nast}” brakuje ${p.brakuje} XP`:"Najwyższy poziom"} · razem ${S.xp} XP</p></div>
 <div class="card"><h3>Cel tygodnia</h3>${bar(pct(t,cel))}<p class="mut small">${t} z ${cel} XP</p>${wyk([...Array(14)].map((_,i)=>day(i-13)))}</div>
 <div class="card scroll"><h3>Historia XP</h3>${log.length?`<table>${log.slice(0,60).map(x=>`<tr><td>${new Date(x[2]).toLocaleString("pl-PL",{dateStyle:"short",timeStyle:"short"})}</td><td>${esc(x[1])}</td><td>+${x[0]}</td></tr>`).join("")}</table>`:'<p class="mut">Nowe zyski pojawią się tutaj. Wcześniejsze XP jest wliczone w sumę.</p>'}</div>`}

V.ustawienia=el=>{
 const opcje=(k,d,l)=>`<select data-k="${k}">${l.map(([v,t])=>`<option value="${v}" ${String(ust(k,d))===String(v)?"selected":""}>${t}</option>`).join("")}</select>`;
 const tak=(k,d,t)=>`<label class="row"><input type="checkbox" data-c="${k}" ${ust(k,d)?"checked":""}> ${t}</label>`;
 el.innerHTML=`<h1>Ustawienia</h1>
 <h2>Wygląd</h2><div class="card ust">
  <label>Motyw ${opcje("themeMode",S.theme,[["dark","Ciemny"],["light","Jasny"],["system","Jak w systemie"]])}</label>
  <label>Odcień trybu ciemnego ${opcje("variant","navy",[["navy","Granatowy"],["black","Czarny"],["gray","Miękka szarość"]])}</label>
  <label>Kolor przewodni ${opcje("accent","green",[["green","Zielony"],["cyan","Błękitny"],["violet","Fioletowy"],["amber","Bursztynowy"],["pink","Różowy"]])}</label>
  <label>Wielkość tekstu ${opcje("size","m",[["s","Mała"],["m","Średnia"],["l","Duża"]])}</label>
  <label>Szerokość treści ${opcje("width","normal",[["narrow","Wąska"],["normal","Zwykła"],["wide","Szeroka"]])}</label>
  <label>Odstępy ${opcje("density","comfy",[["comfy","Wygodne"],["compact","Zwarte"]])}</label>
  <label>Czcionka terminala ${opcje("termSize",13,[[11,"11"],[13,"13"],[15,"15"],[17,"17"]])}</label>
  <label>Kolory terminala ${opcje("termColors","mint",[["mint","Miętowe"],["green","Zielone"],["amber","Bursztynowe"],["white","Białe"]])}</label>
  ${tak("motion",false,"Ogranicz animacje")}</div>
 <h2>XP i cele</h2><div class="card ust">
  <label>Cel dzienny (XP) <input type="number" id="cd" min="5" max="1000" step="5" value="${S.goal}" list="cele"><datalist id="cele"><option>20<option>50<option>100<option>150</datalist></label>
  <label>Cel tygodniowy (XP) <input type="number" id="ct" min="20" max="7000" step="10" value="${ust("weekGoal",300)}"></label>
  ${tak("popups",true,"Komunikaty o XP")}${tak("confetti",true,"Konfetti")}${tak("sound",false,"Dźwięk")}${tak("freeze",true,"Zamrożenie serii (jeden dzień w tygodniu)")}</div>
 ${panelXP()}`;
 const jasny=()=>document.documentElement.dataset.theme==="light";
 const odswiez=()=>{const v=$('select[data-k="variant"]',el);if(v){v.disabled=jasny();v.title=jasny()?"Odcień dotyczy tylko trybu ciemnego":""}};odswiez();
 $$("select[data-k]",el).forEach(s=>s.onchange=()=>{ustaw(s.dataset.k,s.dataset.k==="termSize"?+s.value:s.value);odswiez()});
 $$("[data-c]",el).forEach(c=>c.onchange=()=>ustaw(c.dataset.c,c.checked));
 $("#cd").onchange=e=>{S.goal=Math.max(5,Math.min(1000,+e.target.value||50));save();V.ustawienia(el);stats()};
 $("#ct").onchange=e=>{ustaw("weekGoal",Math.max(20,Math.min(7000,+e.target.value||300)));V.ustawienia(el)}};
const TERM_KOLORY={mint:"#c9f7df",green:"#39ff5a",amber:"#ffcf6b",white:"#f2f4f8"};
