"use strict";
// Automatyczny zapis: localStorage + IndexedDB, a na claude.ai dodatkowo baza artefaktu (prywatna dla użytkownika).
const KEY="cybersciezka-v1";
const DEF={done:{},quiz:{},task:{},notes:{},tests:{},cards:{},days:{},goal:50,xp:0,theme:"dark",lab:{},prog:{},step:{},proj:{},badges:{},rooms:{},droga:{},role:{},drogaPomin:0,set:{},xpLog:{},wrong:{},zak:{},znam:{},fk:{},fkMoje:{},fkLog:{},fkAkt:{},owner:"",resetNo:0,last:{hash:"",y:0},updated:0};
const isObj=v=>!!v&&typeof v==="object"&&!Array.isArray(v);
function clean(d){const n=structuredClone(DEF);if(!isObj(d))return n;
 for(const k in DEF)if(k in d&&typeof d[k]===typeof DEF[k]&&d[k]!==null&&isObj(d[k])===isObj(DEF[k]))n[k]=d[k];
 for(const k of["days","tests","quiz"])for(const x in n[k])n[k][x]=Number(n[k][x])||0;
 n.goal=Number(n.goal)||50;n.drogaPomin=Number(n.drogaPomin)||0;n.xp=Number(n.xp)||0;return n}
// Łączy dwie kopie: nowsza wygrywa, a ukończone rzeczy nigdy nie znikają.
function merge(a,b){const [old,neu]=(a.updated||0)<=(b.updated||0)?[a,b]:[b,a];const m=clean(neu);
 m.owner=neu.owner||old.owner;m.resetNo=Math.max(old.resetNo||0,neu.resetNo||0);
 for(const k of["done","proj","badges","notes","task","cards","step","prog","lab","xpLog","wrong","zak","znam","fkMoje","fkAkt"])m[k]={...old[k],...neu[k]};
 m.fk={...old.fk};for(const k in neu.fk)if(!m.fk[k]||(neu.fk[k].t||0)>=(m.fk[k].t||0))m.fk[k]=neu.fk[k];
 m.fkLog={...old.fkLog};for(const d in neu.fkLog){const a=m.fkLog[d]||{},b=neu.fkLog[d];m.fkLog[d]={n:Math.max(a.n||0,b.n||0),ok:Math.max(a.ok||0,b.ok||0),nowe:Math.max(a.nowe||0,b.nowe||0),powt:Math.max(a.powt||0,b.powt||0),xp:Math.max(a.xp||0,b.xp||0)}}
 for(const k of["quiz","tests","days"]){m[k]={...old[k]};for(const x in neu[k])m[k][x]=Math.max(m[k][x]||0,neu[k][x])}
 m.rooms={...old.rooms};for(const id in neu.rooms){const a=m.rooms[id]||{},b=neu.rooms[id];m.rooms[id]={open:b.open??a.open,xp:Math.max(a.xp||0,b.xp||0),ok:{...a.ok,...b.ok},draft:{...a.draft,...b.draft},hints:{...a.hints}};for(const i in b.hints)m.rooms[id].hints[i]=Math.max(m.rooms[id].hints[i]||0,b.hints[i])}
 m.set=(old.set.ts||0)<=(neu.set.ts||0)?{...old.set,...neu.set}:{...neu.set,...old.set};
 m.droga=neu.droga.ans||neu.droga.wynik?neu.droga:old.droga;m.role={...old.role,...neu.role};for(const id in old.role)if(!Object.keys(m.role[id]?.ans||{}).length&&!m.role[id]?.date)m.role[id]=old.role[id];
 m.drogaPomin=Math.max(old.drogaPomin,neu.drogaPomin);m.xp=Math.max(old.xp,neu.xp);return m}

let S=clean(null);
const Zapis={local:true,idb:true,remote:null,ref:null,busy:false,again:false,timer:0,
 status(){const el=document.getElementById("saved");if(!el)return;
  const ok=this.local||this.idb||this.remote===true;
  el.className=ok?"":"bad";
  el.textContent=!ok?"⚠ Postęp NIE zapisuje się! Zrób kopię w „Postępy”.":window.Konto&&Konto.user?(Konto.ok?"✓ Zapisano na Twoim koncie":"⚠ Niezapisane na serwerze. Kopia jest w przeglądarce."):this.remote===true?"✓ Zapisano na Twoim koncie":this.remote===false?"⚠ Zapisano tylko w tej przeglądarce":"✓ Zapisano";
  document.body.classList.toggle("nosave",!ok)},
 readLocal(){try{const r=localStorage.getItem(KEY);if(r)S=clean(JSON.parse(r))}catch(e){this.local=false}},
 db(){return new Promise((res,rej)=>{const r=indexedDB.open(KEY,1);r.onupgradeneeded=()=>r.result.createObjectStore("s");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})},
 async readIdb(){try{const d=await this.db();const v=await new Promise((res,rej)=>{const q=d.transaction("s").objectStore("s").get("state");q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});if(v)S=merge(S,clean(JSON.parse(v)))}catch(e){this.idb=false}},
 write(){
  // Inna karta mogła zapisać coś nowszego: najpierw to dołącz, nie nadpisuj.
  try{const r=localStorage.getItem(KEY);if(r){const o=clean(JSON.parse(r));if(o.updated>S.updated)S=merge(S,o)}}catch(e){}
  const t=JSON.stringify(S);
  try{localStorage.setItem(KEY,t);this.local=true}catch(e){this.local=false}
  this.db().then(d=>{const tx=d.transaction("s","readwrite");tx.objectStore("s").put(t,"state");tx.oncomplete=()=>{this.idb=true;this.status()};tx.onerror=()=>{this.idb=false;this.status()}}).catch(()=>{this.idb=false;this.status()});
  this.status()},
 save(){S.updated=Date.now();this.write();clearTimeout(this.timer);this.timer=setTimeout(()=>{this.push();if(window.Konto)Konto.sync()},1200)},
 async push(){if(!this.ref)return;if(this.busy){this.again=true;return}this.busy=true;
  try{await this.ref.set({json:JSON.stringify(S),updated:S.updated});this.remote=true}catch(e){this.remote=false}
  this.busy=false;this.status();if(this.again){this.again=false;this.push()}},
 // Nie zapisujemy do bazy, dopóki nie odczytamy, co już w niej jest.
 async connect(onChange){
  if(!window.claude?.use)return;
  try{const[db,user]=await Promise.all([claude.use("db"),claude.use("user")]);const uid=user&&await user.id();if(!db||!uid){this.remote=false;return this.status()}
   const ref=db.doc("data/users/"+uid+"/progress/main");const snap=await ref.get();const before=JSON.stringify(S);
   if(snap.exists)S=merge(S,clean(JSON.parse(snap.data().json)));
   this.ref=ref;this.write();await this.push();if(JSON.stringify(S)!==before)onChange()}
  catch(e){this.remote=false;this.status()}}
};
const save=()=>Zapis.save();
