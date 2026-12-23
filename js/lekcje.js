"use strict";
// Lekcje w tym samym układzie co pokoje: zadania jako akordeon i terminal obok.
// Najpierw kompletność odpowiedzi (długość, różnorodność, liczba pozycji, wymagane elementy), potem ocena merytoryczna przez serwer (AI), jeśli jest dostępna.
function ocenZadanie(tekst,c){
 c=c||{};const t=tekst.trim(),braki=[];
 const slowa=t.toLowerCase().match(/[\p{L}\d]+/gu)||[],uniq=new Set(slowa);
 const litery=(t.match(/\p{L}/gu)||[]).length;
 if(t.length<(c.min||40)||slowa.length<(c.n?c.n*(c.per||4):12))braki.push(c.n?`za krótko: potrzebne ${c.n} pozycje, każda z krótkim opisem`:"odpowiedź jest za krótka, opisz więcej własnymi słowami");
 if(slowa.length&&(uniq.size<Math.min(8,slowa.length*.6)||/(.)\1{5,}/u.test(t)||litery<t.replace(/\s/g,"").length*.6))braki.push("tekst wygląda na przypadkowy lub powtarzany");
 if(c.n){const poz=t.split(/\n+|;|(?:^|\s)\d+[.)]\s/).map(x=>x.trim()).filter(x=>x.split(/\s+/).length>=(c.per||4));if(poz.length<c.n)braki.push(`wypisz ${c.n} osobne pozycje, każdą w nowej linii (masz ${poz.length})`)}
 if(c.cyfry&&(t.match(/\d/g)||[]).length<(c.n||1)*2)braki.push("przy każdej pozycji podaj liczby (P i S)");
 for(const [re,opis] of c.need||[])if(!new RegExp(re,"iu").test(t))braki.push("brakuje: "+opis);
 return braki}
V.lekcja=(el,id)=>{
 const l=LEKCJE[id];if(!l)return V.pokoje(el);const why=lockLesson(id);if(why)return locked(el,why);
 const m=modOf(id),i=m.ids.indexOf(id),st=roomState(id);
 const stan={},R=h=>rozwinSkroty(h,stan),lead=R(l.lead);
 const czesci=l.body.split(/(?=<h2>)/).filter(x=>x.trim()).map(x=>{const h=x.match(/<h2>(.*?)<\/h2>/);return{title:h?h[1]:"Teoria",html:R(x.replace(/<h2>.*?<\/h2>/,""))}});
 const przyklad=R(l.example+`<h3>Częste błędy</h3><ul>${l.mistakes.map(x=>`<li>${x}</li>`).join("")}</ul>`),zadanie=R(l.task.body);
 const tasks=[...czesci.map((c,k)=>({key:"s"+k,title:c.title,html:(k?"":`<p><b>${lead}</b></p>`)+c.html})),
  {key:"sch",title:"Schemat i pojęcia",html:l.diagram+`<details><summary>Dowiedz się więcej: pojęcia</summary><dl>${l.terms.map(t=>`<dt><b>${esc(t[0])}</b></dt><dd>${esc(t[1])}</dd>`).join("")}</dl></details>`+listaSkrotow(stan)},
  {key:"prz",title:"Przykład i częste błędy",html:przyklad},
  {key:"quiz",title:"Sprawdź się",html:`<p class="mut">Zalicza co najmniej 4 z ${l.quiz.length}. Każda dobra odpowiedź to ${XP.quizPunkt} XP, ukończenie pokoju to ${XP.lekcja} XP.</p><div id="quiz"></div><button type="button" class="ghost" id="retry">Spróbuj od nowa</button>`},
  {key:"zad",title:l.task.title,html:`${zadanie}<textarea id="answer" aria-label="Twoja odpowiedź" placeholder="Zapisz odpowiedź własnymi słowami"></textarea><p class="uwaga-zad" id="uwaga"></p><label class="row"><input type="checkbox" id="taskDone"> Zadanie wykonane</label>
   <details><summary>Notatki i źródła</summary><textarea id="note" aria-label="Notatki" placeholder="Zapisują się same"></textarea><ul>${l.sources.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join("")}</ul></details>`}];
 el.innerHTML=`<div class="room">
 <header class="rhead"><div><h1>${esc(l.title)}</h1><p class="mut">${esc(m.name)} · lekcja ${i+1} z ${m.ids.length} · ${l.minutes} min</p></div>${PRZYCISKI}</header>
 <div id="progress"></div>${TABS}
 <div class="split" data-tab="z"><div class="lewa">${tasks.map((t,k)=>`<section class="acc" data-i="${k}"><h2><button type="button" aria-expanded="false"><span class="nr"></span>${esc(t.title)}</button></h2><div class="body" hidden>${t.html}${t.key==="quiz"||t.key==="zad"?"":`<button type="button" class="czyt" data-k="${t.key}"></button>`}</div></section>`).join("")}<div id="koniec"></div></div>
  ${PANEL}</div></div>`;
 dodatkiPokoju(el,id,false);
 const t=S.task[id]||{text:"",ok:false},ans=$("#answer"),cb=$("#taskDone");ans.value=t.text;cb.checked=t.ok;$("#note").value=S.notes[id]||"";
 const odp=()=>{const a=S.prog[id];return Array.isArray(a)?a.filter(x=>x!==null).length:0};
 const gotowe=x=>!!S.done[id]||(x.key==="quiz"?(S.quiz[id]||0)>=4:x.key==="zad"?!!S.task[id]?.ok:!!st.ok[x.key]);
 const otworz=k=>{st.open=k;$$(".acc",el).forEach((s,n)=>{const o=n===k;$(".body",s).hidden=!o;$("h2 button",s).setAttribute("aria-expanded",o);s.classList.toggle("open",o)})};
 const odswiez=()=>{
  const all=tasks.length-2+l.quiz.length+1,n=S.done[id]?all:tasks.filter(x=>x.key!=="quiz"&&x.key!=="zad"&&st.ok[x.key]).length+odp()+(S.task[id]?.ok?1:0);
  $("#progress").innerHTML=bar(pct(n,all))+`<p class="mut small">${n} z ${all} kroków</p>`;
  $$(".acc",el).forEach((s,k)=>{const d=gotowe(tasks[k]);s.classList.toggle("done",d);$(".nr",s).textContent=d?"✓":k+1});
  $$(".czyt",el).forEach(b=>{const d=!!S.done[id]||!!st.ok[b.dataset.k];b.disabled=d;b.textContent=d?"✓ Przeczytane":"Przeczytałem"});
  if(S.done[id]){const next=m.ids[i+1];$("#koniec").innerHTML=`<div class="card"><h2>Pokój ukończony</h2><p class="mut">XP za ten pokój: quiz ${(S.quiz[id]||0)*XP.quizPunkt} + ukończenie ${XP.lekcja} = ${(S.quiz[id]||0)*XP.quizPunkt+XP.lekcja}</p><ul>${l.terms.map(x=>`<li>${esc(x[0])}</li>`).join("")}</ul><a class="btn" href="${next?"#lekcja-"+next:"#test-"+m.id}">${next?"Następny pokój: "+esc(LEKCJE[next].title):"Test modułu"}</a></div>`}
  else{const q=(S.quiz[id]||0)>=4,z=!!S.task[id]?.ok;$("#koniec").innerHTML=`<p class="mut small">Aby ukończyć pokój: ${q?"✅":"⬜"} quiz 4/${l.quiz.length} &nbsp; ${z?"✅":"⬜"} zadanie praktyczne</p>`}};
 const sprawdz=()=>{if(!S.done[id]&&(S.quiz[id]||0)>=4&&S.task[id]?.ok){S.done[id]=day();l.cards.forEach((c,k)=>S.cards[id+":"+k]??={box:0,due:day(1)});addXP("lesson:"+id,XP.lekcja,"Pokój ukończony");burst()}odswiez()};
 const dalej=k=>{const n=tasks.findIndex((x,j)=>j>k&&!gotowe(x));if(n>=0){otworz(n);$$(".acc",el)[n].scrollIntoView({block:"nearest"})}};
 $$(".acc h2 button",el).forEach((b,k)=>b.onclick=()=>{otworz(st.open===k?-1:k);save()});
 $$(".czyt",el).forEach(b=>b.onclick=()=>{st.ok[b.dataset.k]=day();save();odswiez();dalej(tasks.findIndex(x=>x.key===b.dataset.k))});
 const q=quiz($("#quiz"),l.quiz,id,score=>{const old=S.quiz[id]||0;if(score>old){S.quiz[id]=score;addXP(`quiz:${id}:${score}`,(score-old)*XP.quizPunkt,`Quiz ${score}/${l.quiz.length}`)}else toast(`Wynik ${score}/${l.quiz.length}`);sprawdz()});
 $("#quiz").addEventListener("click",()=>odswiez());
 $("#retry").onclick=()=>{q.reset();odswiez()};
 ans.oninput=()=>{S.task[id]={text:ans.value,ok:cb.checked};save()};
 let ocena=0;
 cb.onchange=async()=>{const u=$("#uwaga"),mam=++ocena;
  if(cb.checked){const b=ocenZadanie(ans.value,l.task.check);if(b.length){cb.checked=false;u.innerHTML="Jeszcze nie: "+b.map(esc).join("; ")+".";return toast("Uzupełnij odpowiedź")}
   let w=null;
   if(window.Konto&&Konto.user){
    u.textContent="Sprawdzam poprawność odpowiedzi…";cb.disabled=true;
    try{const d=document.createElement("div");d.innerHTML=l.task.body;w=await Konto.api("zadanie_ocen",{zadanie:l.task.title+"\n"+d.textContent.replace(/\s+/g," ").trim(),odpowiedz:ans.value})}catch(e){w=null}
    cb.disabled=false;if(mam!==ocena)return}
   if(w&&w.ai){
    if(!w.ok){cb.checked=false;u.textContent="Jeszcze nie: "+(w.uwagi||"odpowiedź jest niepoprawna lub niepełna, popraw ją i spróbuj ponownie.");return toast("Popraw odpowiedź")}
    u.textContent="Odpowiedź sprawdzona i uznana za poprawną."+(w.uwagi?" "+w.uwagi:"")}
   else u.textContent="Nie mogłem teraz sprawdzić merytorycznie (sprawdzam tylko długość i wymagane elementy), więc porównaj odpowiedź z notatkami i źródłami."}else u.textContent="";
  S.task[id]={text:ans.value,ok:cb.checked};save();sprawdz()};
 $("#note").oninput=e=>{S.notes[id]=e.target.value;save()};
 const pierwsze=tasks.findIndex(x=>!gotowe(x));
 otworz(st.open>=-1&&st.open<tasks.length?st.open:Math.max(0,pierwsze));odswiez();sprawdz();maszyna(el,PIASKOWNICA)};
