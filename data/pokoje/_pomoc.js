"use strict";
// Skrócony zapis pokoju: POKOJ2(id, tytuł, poziom, minuty, opis, [czego uczy], setup|null, zadania)
// zadanie: [tytuł, tekst, przykład, [pytania]]; T = odpowiedź tekstowa, F = flaga z terminala
window.T=(q,a,why,h1,h2)=>({type:"text",q,a:[].concat(a),why,hints:[h1,h2,[].concat(a)[0]]});
window.F=(q,flaga,why,h1,h2,h3)=>({type:"flag",q,a:btoa(flaga),why,hints:[h1,h2,h3]});
window.POKOJ2=(id,title,level,minutes,desc,learned,setup,tasks)=>{let n=0;
 const t=tasks.map(([title,text,example,q])=>({title,text,example,q:q.map(x=>({...x,id:"q"+(++n)}))}));
 POKOJ({id,title,level,minutes,desc,learned,setup:setup||"",bezTerminala:!setup,tasks:t,core:t.flatMap(x=>x.q.map(y=>y.id))})};
// Pokój tylko do czytania i odpowiadania: TXT(id,tytuł,poziom,minuty,opis,[czego uczy],[[tytuł zadania,tekst,przykład,[[pytanie,odpowiedzi,wyjaśnienie],...]],...])
window.TXT=(id,title,level,minutes,desc,learned,tasks)=>POKOJ2(id,title,level,minutes,desc,learned,null,
 tasks.map(([tt,tx,ex,qs])=>[tt,tx,ex,qs.map(([q,a,why])=>T(q,a,why,"Wróć do tekstu zadania i przykładu.","Odpowiedź jest krótka i stoi w treści zadania."))]));
