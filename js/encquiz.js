"use strict";
// Quiz z Encyklopedii: pytania powstają z haseł, więc rosną razem z nimi. Bez XP, bez zapisu: to trening.
(()=>{
const los=a=>a[Math.floor(Math.random()*a.length)],mieszaj=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const kroc=(t,n)=>t.length>n?t.slice(0,t.lastIndexOf(" ",n)).replace(/[,;:]$/,"")+"…":t;
function pytanie(h){
 const inne=ENC.filter(x=>x.id!==h.id&&x.d!==h.d);
 const blisko=inne.filter(x=>x.g===h.g&&Math.abs(x.p-h.p)<=1),reszta=inne.filter(x=>x.g!==h.g&&Math.abs(x.p-h.p)<=1);
 const zle=mieszaj(blisko).concat(mieszaj(reszta)).filter(x=>!norm(x.d).includes(norm(h.n))&&!norm(h.d).includes(norm(x.n))).slice(0,3);
 if(zle.length<3)return null;
 const typ=Math.random()<.5?"def":"nazwa";
 if(typ==="def")return{h,q:`Które pojęcie opisuje zdanie: „${kroc(h.d,170)}”?`,o:mieszaj([h,...zle]).map(x=>({t:x.n+(x.e&&x.e!==x.n&&!x.n.includes("(")?` (${x.e})`:""),ok:x===h})),w:h.w};
 return{h,q:`Co oznacza „${h.n}”${h.e&&h.e!==h.n?` (${h.e})`:""}?`,o:mieszaj([h,...zle]).map(x=>({t:kroc(x.d,120),ok:x===h})),w:h.w}}
V.encquiz=(el)=>{
 const poz=ust("eqP",0),gr=ust("eqG","");
 const zestaw=()=>ENC.filter(h=>(!poz||h.p===poz)&&(!gr||h.g===gr));
 el.innerHTML=`<p class="small"><a href="#encyklopedia">← Encyklopedia</a></p><h1>Quiz z Encyklopedii</h1>
 <p class="mut">Pytania powstają z haseł Encyklopedii: raz opis → pojęcie, raz pojęcie → opis. To trening bez punktów XP, więc możesz się mylić do woli.</p>
 <div class="card ust"><label>Poziom <select id="eqp"><option value="0">Wszystkie</option>${ENC_POZ.map((x,i)=>`<option value="${i+1}" ${poz===i+1?"selected":""}>${x[0]}</option>`).join("")}</select></label>
 <label>Kategoria <select id="eqg"><option value="">Wszystkie</option>${ENC_GR.map(g=>`<option value="${g.id}" ${gr===g.id?"selected":""}>${g.i} ${esc(g.n)}</option>`).join("")}</select></label>
 <p class="mut small" id="eqn"></p><button id="eqs">Zacznij (10 pytań)</button></div><div id="eqw"></div>`;
 const licz=()=>$("#eqn").textContent=`Pula: ${zestaw().length} haseł.`;licz();
 $("#eqp").onchange=e=>{ustaw("eqP",+e.target.value);licz()};$("#eqg").onchange=e=>{ustaw("eqG",e.target.value);licz()};
 let wyniki=[];
 const start=lista=>{
  const hasla=lista||mieszaj(zestaw());const qs=[];for(const h of hasla){const q=pytanie(h);if(q)qs.push(q);if(qs.length>=10)break}
  if(qs.length<4){$("#eqw").innerHTML="<p>Za mało haseł dla tych filtrów. Wybierz szerszy zakres.</p>";return}
  let i=0,dobre=0;const bledy=[];
  const rys=()=>{
   if(i>=qs.length){$("#eqw").innerHTML=`<div class="card"><h2>Wynik: ${dobre} / ${qs.length}</h2>${bledy.length?`<p>Do powtórki:</p><ul>${bledy.map(h=>`<li><a href="#haslo-${h.id}">${esc(h.n)}</a></li>`).join("")}</ul><button id="eqb">Powtórz błędne</button> `:"<p>Bezbłędnie!</p>"}<button class="ghost" id="eqn2">Nowy zestaw</button></div>`;
    if($("#eqb"))$("#eqb").onclick=()=>start(bledy);$("#eqn2").onclick=()=>start();return}
   const q=qs[i];
   $("#eqw").innerHTML=`<div class="card q"><p class="mut small">Pytanie ${i+1} z ${qs.length}</p><h3>${esc(q.q)}</h3>${q.o.map((o,j)=>`<button class="opt" data-j="${j}">${esc(o.t)}</button>`).join("")}<p class="fb" aria-live="polite"></p><button id="eqd" hidden>${i+1<qs.length?"Dalej":"Zobacz wynik"}</button></div>`;
   $$(".opt",$("#eqw")).forEach(b=>b.onclick=()=>{const j=+b.dataset.j;$$(".opt",$("#eqw")).forEach((x,k)=>{x.disabled=true;if(q.o[k].ok)x.classList.add("good");else if(k===j)x.classList.add("bad")});
    const ok=q.o[j].ok;if(ok)dobre++;else bledy.push(q.h);
    $(".fb",$("#eqw")).innerHTML=`${ok?"<b>Dobrze.</b> ":"<b>Nie tym razem.</b> "}${esc(q.w)} <a href="#haslo-${q.h.id}">Zobacz hasło</a>`;$("#eqd").hidden=false;$("#eqd").onclick=()=>{i++;rys()}});
  };rys()};
 $("#eqs").onclick=()=>start()};
})();
