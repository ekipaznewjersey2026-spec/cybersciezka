"use strict";
// Czat pomocy: asystent AI (przez serwer, klucz nigdy nie trafia do przeglądarki) i kontakt z supportem.
const Czat={open:false,po:0,status:"ai",ai:true,timer:0,busy:false,
 el(){return $("#czatPanel")},
 init(){
  if($("#czatBtn"))return;
  const b=document.createElement("button");b.id="czatBtn";b.type="button";b.setAttribute("aria-label","Otwórz czat pomocy");b.innerHTML='<span aria-hidden="true">💬</span><span class="czl">Pomoc</span><i id="czatDot" hidden></i>';
  const p=document.createElement("section");p.id="czatPanel";p.hidden=true;p.setAttribute("role","dialog");p.setAttribute("aria-label","Czat pomocy");
  p.innerHTML=`<header><b id="czatTyt">Pomoc</b><span class="small mut" id="czatSt"></span><button type="button" class="ghost" id="czatX" aria-label="Zamknij czat">✕</button></header>
  <div id="czatLog" aria-live="polite"></div>
  <div class="czakcje"><button type="button" class="ghost" id="czatH">Napisz do supportu</button><button type="button" class="ghost" id="czatA" hidden>Wróć do asystenta AI</button><button type="button" class="ghost" id="czatC" title="Usuń historię tego czatu">Wyczyść</button></div>
  <form id="czatF"><textarea id="czatT" rows="2" maxlength="1000" placeholder="Zadaj pytanie… (nie wpisuj haseł)" aria-label="Wiadomość"></textarea><button id="czatS">Wyślij</button></form>
  <p class="small mut czinfo">Odpowiedzi AI mogą być błędne. Nie podawaj haseł ani danych osobowych.</p>`;
  document.body.append(b,p);
  b.onclick=()=>this.toggle();$("#czatX").onclick=()=>this.toggle(false);
  $("#czatF").onsubmit=e=>{e.preventDefault();this.wyslij()};
  $("#czatT").onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();this.wyslij()}if(e.key==="Escape")this.toggle(false)};
  $("#czatH").onclick=()=>this.akcja("chat_human");$("#czatA").onclick=()=>this.akcja("chat_ai");
  $("#czatC").onclick=async()=>{if(!confirm("Usunąć historię czatu?"))return;try{await Konto.api("chat_clear",{});this.po=0;$("#czatLog").innerHTML="";await this.pobierz()}catch(e){toast(e.message)}};
  setInterval(()=>this.tlo(),45000);setTimeout(()=>this.tlo(),4000)},
 zalogowany(){return !!(window.Konto&&Konto.user)},
 async toggle(v){
  this.open=v===undefined?!this.open:v;this.el().hidden=!this.open;
  clearInterval(this.timer);
  if(this.open){this.rysujStart();if(this.zalogowany()){await this.pobierz();this.timer=setInterval(()=>this.pobierz(true),6000)}$("#czatT")?.focus()}
  else $("#czatBtn").focus()},
 rysujStart(){
  const l=$("#czatLog"),g=!this.zalogowany();$("#czatF").hidden=g;$(".czakcje").hidden=g;
  if(g)l.innerHTML='<p class="czb ai">Zaloguj się, aby rozmawiać z asystentem AI i supportem. <a href="#konto">Przejdź do konta</a>.</p>';
  else if(!l.children.length)l.innerHTML='<p class="czb ai">Cześć! Pomogę z zadaniami (wskazówki, wyjaśnienia pojęć) albo połączę Cię z supportem.</p>'},
 tryb(){
  const h=this.status==="human";
  $("#czatH").hidden=h;$("#czatA").hidden=!h;
  $("#czatSt").textContent=h?"· rozmowa z supportem":(this.ai?"· asystent AI":"· AI wyłączone");
  $("#czatT").placeholder=h?"Napisz do supportu…":"Zadaj pytanie… (nie wpisuj haseł)"},
 rysuj(msgs){
  const l=$("#czatLog");if(msgs.length)$$(".czb:not([data-id]):not(.czt)",l).forEach(x=>x.remove());
  const dol=l.scrollHeight-l.scrollTop-l.clientHeight<40;
  for(const m of msgs){if(l.querySelector(`[data-id="${m.id}"]`))continue;
   const d=document.createElement("div");d.className="czb "+m.kto;d.dataset.id=m.id;
   const kto=m.kto==="ai"?"Asystent AI":m.kto==="support"?"Support":"Ty";
   d.innerHTML=`<span class="czk">${kto}</span><div class="cztxt">${esc(m.tresc).replace(/\n/g,"<br>")}</div>`;l.append(d);this.po=Math.max(this.po,m.id)}
  if(dol||msgs.length)l.scrollTop=l.scrollHeight},
 przyjmij(d,cicho){this.status=d.status;this.ai=d.ai;this.tryb();this.rysuj(d.msgs);
  $("#czatDot").hidden=this.open||!d.nowe},
 async pobierz(cicho){if(!this.zalogowany())return;try{this.przyjmij(await Konto.api("chat_get&po="+this.po))}catch(e){if(!cicho)toast(e.message)}},
 async tlo(){if(this.open||!this.zalogowany())return;try{const d=await Konto.api("chat_get&po="+this.po+"&cichy=1");$("#czatDot").hidden=!d.nowe}catch(e){}},
 async akcja(a){if(this.busy)return;this.busy=true;try{this.przyjmij(await Konto.api(a,{}))}catch(e){toast(e.message)}this.busy=false},
 async wyslij(){
  if(this.busy)return;const t=$("#czatT").value.trim();if(!t)return;
  this.busy=true;$("#czatS").disabled=true;$("#czatT").value="";
  const l=$("#czatLog");const tmp=document.createElement("div");tmp.className="czb user czt";tmp.innerHTML=`<span class="czk">Ty</span><div class="cztxt">${esc(t)}</div>`;l.append(tmp);
  const w=document.createElement("div");w.className="czb ai czt";w.textContent=this.status==="human"?"":"Asystent pisze…";if(this.status!=="human")l.append(w);l.scrollTop=l.scrollHeight;
  try{const d=await Konto.api("chat_send",{text:t,page:location.hash.slice(0,100)});tmp.remove();w.remove();this.przyjmij(d)}
  catch(e){tmp.remove();w.remove();$("#czatT").value=t;toast(e.message)}
  this.busy=false;$("#czatS").disabled=false;$("#czatT").focus()}
};
addEventListener("DOMContentLoaded",()=>Czat.init());if(document.readyState!=="loading")Czat.init();
