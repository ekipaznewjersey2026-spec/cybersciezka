"use strict";
// Linux: ściąga — generowana z listy poleceń FK_LINUX (te same polecenia, które działają w naszej maszynie).
(()=>{
const GR=[["Pliki i katalogi",/^(pwd|ls|cd|mkdir|touch|cp|mv|rm|ln|stat|du|df|tar|gzip|gunzip|bzip2|unzip|split)/],
["Czytanie i szukanie",/^(cat|less|head|tail|wc|grep|egrep|find|nl|tac|rev|diff|cmp|strings|xxd|hexdump|od|which|file)/],
["Przetwarzanie tekstu",/^(cut|sort|uniq|awk|sed|tr|paste|comm|fold|expr|echo|printf|tee|xargs|base64|md5sum|sha256sum|seq)/],
["Uprawnienia i użytkownicy",/^(chmod|chown|id|whoami|su|adduser|passwd|umask)/],
["Procesy i system",/^(ps|top|kill|killall|pkill|pgrep|crontab|crond|env|date|uname|free|dmesg|lsof|watch|time|nohup|man|vi)/],
["Sieć",/^(ip|ifconfig|netstat|ping|nc)/]];
const UW={touch:"W naszej maszynie wirtualnej touch kończy się błędem Function not implemented (stare jądro). Pusty plik utworzysz przez: echo -n > plik. Na prawdziwym Linuksie touch działa.",rm:"Usuwa na stałe, bez kosza.","rm -r":"Usuwa katalog razem z zawartością. Sprawdź ścieżkę przed Enterem.",chmod:"Nie ustawiaj 777 na plikach z danymi: pozwala każdemu je zmienić.",kill:"Zabijaj procesy, które znasz. Najpierw sprawdź PID w ps.",su:"Praca jako inny użytkownik zwiększa ryzyko pomyłki.",mv:"Nadpisze plik docelowy bez pytania.",cp:"Nadpisze plik docelowy bez pytania.",dd:"Może nadpisać cały dysk."};
const grupa=c=>(GR.find(g=>g[1].test(c))||["Inne"])[0];
V.linux=(el,rest)=>{
 if(rest&&rest!=="sciaga"){location.replace("#linux-sciaga");return}
 const q=(ust("sciagaQ","")||"").toLowerCase(),poz=+ust("sciagaP",0);
 const L=(window.FK_LINUX||[]).filter(c=>(!poz||c[2]===poz)&&(!q||(c[0]+" "+c[1]).toLowerCase().includes(q)));
 const gr={};L.forEach(c=>(gr[grupa(c[0])]=gr[grupa(c[0])]||[]).push(c));
 const kolej=[...GR.map(g=>g[0]),"Inne"].filter(n=>gr[n]);
 el.innerHTML=`<h1>Linux: ściąga</h1><p class="muted">Polecenia, które działają w maszynie wirtualnej z pokoi. W maszynie nie ma <code>ss</code>, <code>sudo</code> ani <code>useradd</code>; w ich miejsce używamy <code>netstat</code>, <code>su</code> i <code>adduser</code>.</p>
 <div class="row"><input id="sq" type="search" placeholder="Szukaj polecenia lub opisu" value="${esc(ust("sciagaQ",""))}" aria-label="Szukaj"> <select id="sp" aria-label="Poziom"><option value="0">Wszystkie poziomy</option>${(window.ENC_POZ||[]).map((p,i)=>`<option value="${i+1}"${poz===i+1?" selected":""}>${esc(p[0]||p.n||p)}</option>`).join("")}</select></div>
 ${kolej.map(n=>`<h2>${esc(n)}</h2><div class="grid">${gr[n].map(c=>`<div class="card"><code>${esc(c[0])}</code> <span class="pill p${c[2]}">${c[2]}</span><p>${esc(c[1][0].toUpperCase()+c[1].slice(1))}.</p>${UW[c[0]]?`<p class="muted"><b>Uwaga:</b> ${esc(UW[c[0]])}</p>`:""}<button class="btn" data-c="${esc(c[0])}">Dodaj do fiszek</button></div>`).join("")}</div>`).join("")||"<p>Brak wyników.</p>"}`;
 $("#sq").oninput=e=>{ustaw("sciagaQ",e.target.value);const p=e.target.selectionStart;V.linux(el,"sciaga");const n=$("#sq");n.focus();n.setSelectionRange(p,p)};
 $("#sp").onchange=e=>{ustaw("sciagaP",+e.target.value);V.linux(el,"sciaga")};
 el.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{S.fkAkt={...(S.fkAkt||{}),["c:"+b.dataset.c]:Date.now()};save();toast("Karty tego polecenia będą wprowadzane w fiszkach jako pierwsze.")})};
})();
