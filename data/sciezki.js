// Ścieżka → moduł → pokój → zadanie. Pokój to: [id, tytuł, typ, poziom, minuty].
// Pokój jest gotowy, gdy istnieje lekcja albo pokój z maszyną o tym samym id. Reszta: "w przygotowaniu".
(()=>{
const L="lekcja",W="wyzwanie",S="śledztwo",K="projekt końcowy",e="łatwy",m="średni",t="trudny";
const plan=(prefix,titles)=>titles.split("|").map((n,i)=>[prefix+"-"+(i+1),n]);
window.SCIEZKI=[
{id:"podstawy",icon:"🧱",name:"Podstawy (dla wszystkich)",desc:"Wspólny fundament przed wyborem specjalizacji.",modules:[
 {name:"Start w cyberbezpieczeństwie",rooms:[["m1-l1","Czym jest cyberbezpieczeństwo",L,e,30],["m1-l2","Triada CIA",L,e,30],["m1-l3","Zagrożenie, podatność i ryzyko",L,e,35],["m1-l4","Kto atakuje i dlaczego",L,e,30],["m1-l5","Role w branży",L,e,30],["m1-l6","Powierzchnia i wektory ataku",L,e,25],["m1-l7","Obrona warstwowa i najmniejsze uprawnienia",L,e,30],["m1-l8","Uwierzytelnianie i autoryzacja",L,m,30],["m1-l9","Podejrzana wiadomość: phishing",S,m,35],["m1-l10","Przegląd bezpieczeństwa małej firmy",K,m,45]]},
 {name:"Linux w maszynie wirtualnej",rooms:[["linux-flagi","Polowanie na flagi",W,e,20],["linux-uprawnienia","Uprawnienia do plików",L,e,30],["linux-uzytkownicy","Użytkownicy i grupy",L,e,30],["linux-procesy","Procesy: znajdź intruza",S,m,30],["linux-potoki","Potoki i analiza logów",L,m,35]]},
 {name:"Sieci",rooms:[["siec-ip","Adresy IP i maski",L,e,30],["siec-porty","Porty, TCP i UDP",L,e,30],["siec-dns","DNS i DHCP",L,m,30],["siec-pakiety","Śledztwo w pakietach",S,m,35],["siec-biuro","Podejrzany ruch w biurze",K,t,45]]},
 {name:"Web",rooms:[["web-http","Żądania i odpowiedzi HTTP",L,e,30],["web-sesje","Ciasteczka i sesje",L,m,30],["web-https","HTTPS i certyfikaty",L,m,30]]},
 {name:"Windows",rooms:[["win-konta","Konta i uprawnienia",L,e,30],["win-procesy","Procesy i usługi",L,m,30],["win-zdarzenia","Ślady w Podglądzie zdarzeń",S,m,40]]},
 {name:"Kryptografia",rooms:[["krypto-podstawy","Kodowanie, szyfrowanie, hash",L,e,30],["krypto-klucze","Szyfry symetryczne i asymetryczne",L,m,35],["krypto-hasla","Hasła i hashe",W,m,30]]},
 {name:"Komputer",rooms:[["komp-czesci","Procesor, pamięć i dyski",L,e,25],["komp-start","Jak uruchamia się komputer",L,e,25],["komp-vm","Maszyny wirtualne",L,e,25]]},
 {name:"Systemy operacyjne",rooms:[["os-jadro","Jądro i procesy",L,e,30],["os-pliki","Systemy plików",L,e,30],["os-aktualizacje","Konta, uprawnienia i aktualizacje",L,e,30]]},
 {name:"Python i Bash",rooms:plan("skrypty","Pierwszy skrypt w Bashu|Python: zmienne i warunki|Python: analiza pliku z logami")},
 {name:"Prawo i etyka",rooms:[["m2-l1","Nieuprawniony dostęp w Kodeksie karnym",L,e,30],["m2-l2","Zgoda i zakres testów",L,e,30],["m2-l3","RODO w skrócie",L,e,30],["m2-l4","Odpowiedzialne zgłaszanie błędów",L,e,25],["m2-l5","Rola CERT Polska",L,e,20]]}
]},
{id:"soc",icon:"🛡️",name:"Analityk SOC",desc:"Blue team: wykrywanie i obsługa alertów.",modules:[{name:"Plan ścieżki",rooms:plan("soc","Logi i SIEM|Triaż alertów|Analiza phishingu|Monitoring komputerów i sieci|MITRE ATT&CK|Obsługa incydentu i raport")},{name:"Ćwiczenia w terminalu",rooms:[["soc-logi","Atak siłowy w dzienniku logowań",L,m,30]]}]},
{id:"pentest",icon:"🗡️",name:"Tester penetracyjny",desc:"Za zgodą właściciela szukasz słabości, zanim znajdzie je ktoś inny.",modules:[{name:"Plan ścieżki",rooms:plan("pentest","Metodyka i zakres|Rekonesans i enumeracja|Typowe podatności|Ataki na hasła|Eskalacja uprawnień|Podstawy Active Directory|Raport z testu")},{name:"Ćwiczenia w terminalu",rooms:[["pentest-skan","Czytanie wyniku skanu portów",L,m,30]]}]},
{id:"web",icon:"🌐",name:"Bezpieczeństwo aplikacji web",desc:"Testowanie stron i API, także w programach bug bounty.",modules:[{name:"Plan ścieżki",rooms:plan("appweb","Uwierzytelnianie i kontrola dostępu|Wstrzyknięcia|XSS i CSRF|SSRF i przesyłanie plików|API|OWASP Top 10|Odpowiedzialne zgłaszanie")},{name:"Ćwiczenia w terminalu",rooms:[["web-logi","Ślady wstrzyknięcia SQL w logach",L,m,30]]}]},
{id:"dfir",icon:"🔬",name:"Informatyka śledcza i incydenty",desc:"Ustalasz, co się stało, i zabezpieczasz dowody.",modules:[{name:"Plan ścieżki",rooms:plan("dfir","Obchodzenie się z dowodami|Systemy plików|Pamięć i dyski|Oś czasu|Wstępna analiza złośliwego pliku")},{name:"Ćwiczenia w terminalu",rooms:[["dfir-hash","Sumy kontrolne dowodów",L,m,30]]}]},
{id:"inzynier",icon:"🏗️",name:"Inżynier bezpieczeństwa i chmura",desc:"Budujesz i utwardzasz systemy, chmurę i potoki CI/CD.",modules:[{name:"Plan ścieżki",rooms:plan("inz","Utwardzanie systemów|Zarządzanie tożsamością|Kontenery|CI/CD i sekrety|Podstawy chmury AWS i Azure")},{name:"Ćwiczenia w terminalu",rooms:[["inz-sshd","Audyt konfiguracji SSH",L,m,30]]}]},
{id:"grc",icon:"📋",name:"GRC i ochrona danych",desc:"Ryzyko, zasady, przepisy i audyty.",modules:[{name:"Plan ścieżki",rooms:plan("grc","Zarządzanie ryzykiem|Polityki bezpieczeństwa|RODO i NIS2|Przegląd ISO 27001|Audyt i szkolenia")},{name:"Ćwiczenia w terminalu",rooms:[["grc-rejestr","Rejestr ryzyka w tabeli",L,m,30]]}]},
{id:"ai",icon:"🤖",name:"Bezpieczeństwo AI",desc:"Zagrożenia dla systemów z modelami językowymi.",modules:[{name:"Plan ścieżki",rooms:plan("ai","Prompt injection|Ryzyka OWASP dla LLM|Wycieki danych|Modelowanie zagrożeń")},{name:"Ćwiczenia w terminalu",rooms:[["ai-logi","Próby prompt injection w rozmowach",L,m,30]]}]}
];
// Dodatkowe informacje o gotowych pokojach: [wymagania, umiejętności, narzędzia]
window.POKOJE_META={
"m1-l1":[[],"pojęcia podstawowe","przeglądarka"],"m1-l2":[["m1-l1"],"triada CIA","przeglądarka"],"m1-l3":[["m1-l2"],"ocena ryzyka","przeglądarka"],"m1-l4":[["m1-l3"],"rozpoznawanie atakujących","przeglądarka"],"m1-l5":[["m1-l4"],"role w branży","przeglądarka"],
"linux-flagi":[[],"poruszanie się po Linuksie","ls, cd, cat, grep, find"],
"linux-skrypty":[["linux-przekierowania"],"skrypty powłoki","maszyna wirtualna"],"linux-suid":[["linux-hartowanie"],"SUID, SGID, sticky","maszyna wirtualna"],"linux-auth-log":[["linux-logi-www"],"dziennik SSH","maszyna wirtualna"],
"linux-ssh-klucze":[["linux-auth-log"],"klucze SSH","maszyna wirtualna"],"linux-dns-hosts":[["linux-siec-dane"],"hosts i resolv.conf","maszyna wirtualna"],"linux-forensyka-czas":[["linux-archiwa"],"oś czasu plików","maszyna wirtualna"],
"linux-nawigacja":[["linux-flagi"],"pwd, ls, cd, ścieżki","maszyna wirtualna"],"linux-czytanie":[["linux-nawigacja"],"cat, head, tail, wc","maszyna wirtualna"],"linux-przekierowania":[["linux-czytanie"],">, >>, 2>, tee","maszyna wirtualna"],
"linux-tekst":[["linux-szukanie"],"cut, sort, uniq, awk, sed","maszyna wirtualna"],"linux-logi-www":[["linux-potoki"],"analiza logu serwera WWW","maszyna wirtualna"],"linux-cron":[["linux-logi-www"],"cron i utrwalenie","maszyna wirtualna"],
"linux-siec-dane":[["linux-cron"],"porty i adresy","maszyna wirtualna"],"linux-archiwa":[["linux-siec-dane"],"tar i sumy kontrolne","maszyna wirtualna"],"linux-hartowanie":[["linux-archiwa"],"hartowanie serwera","maszyna wirtualna"],

"m2-l1":[[],"prawo i etyka","przeglądarka"],
"m2-l2":[["m2-l1"],"prawo i etyka","przeglądarka"],
"m2-l3":[["m2-l2"],"prawo i etyka","przeglądarka"],
"m2-l4":[["m2-l3"],"prawo i etyka","przeglądarka"],
"m2-l5":[["m2-l4"],"prawo i etyka","przeglądarka"]};
})();

// Gotowe pokoje, które wcześniej były tylko w planie (i dwa nowe).
(()=>{const L="lekcja",e="łatwy",m="średni",t="trudny";
const opis={"linux-uprawnienia":["Uprawnienia do plików",L,e,30],"linux-procesy":["Procesy i usługi",L,m,30],"linux-potoki":["Analiza logów",L,m,35],"skrypty-1":["Skrypty powłoki od podstaw",L,e,30],"skrypty-2":["Python dla cyberbezpieczeństwa: pierwsze narzędzia",L,e,30],"soc-3":["Phishing: rozpoznawanie wiadomości",L,e,25],"web-http":["HTTP i ciasteczka",L,e,30],"krypto-hasla":["Hasła i hashe",L,m,30]};
const wszystkie=SCIEZKI.flatMap(s=>s.modules);
for(const mod of wszystkie)mod.rooms=mod.rooms.map(r=>opis[r[0]]?[r[0],...opis[r[0]]]:r);
const obok=(id,pokoj)=>{const mod=wszystkie.find(x=>x.rooms.some(r=>r[0]===id));mod.rooms.splice(mod.rooms.findIndex(r=>r[0]===id)+1,0,pokoj)};
obok("linux-uprawnienia",["linux-szukanie","Szukanie w plikach: find i grep",L,e,30]);
obok("linux-flagi",["linux-nawigacja","Poruszanie się po plikach",L,e,25]);
obok("linux-nawigacja",["linux-czytanie","Czytanie plików",L,e,25]);
obok("linux-czytanie",["linux-przekierowania","Przekierowania i strumienie",L,e,25]);
obok("linux-szukanie",["linux-tekst","Przetwarzanie tekstu",L,m,35]);
obok("linux-potoki",["linux-logi-www","Logi serwera WWW",L,m,35]);
obok("linux-logi-www",["linux-cron","Zadania okresowe i utrwalenie",L,m,30]);
obok("linux-cron",["linux-siec-dane","Sieć w Linuksie: porty i adresy",L,m,30]);
obok("linux-siec-dane",["linux-archiwa","Archiwa i sumy kontrolne",L,m,25]);
obok("linux-archiwa",["linux-hartowanie","Hartowanie serwera: przegląd konfiguracji",L,t,40]);
obok("linux-przekierowania",["linux-skrypty","Skrypty powłoki",L,m,35]);
obok("linux-hartowanie",["linux-suid","Specjalne prawa: SUID, SGID, sticky",L,t,35]);
obok("linux-logi-www",["linux-auth-log","Dziennik uwierzytelniania SSH",L,m,35]);
obok("linux-auth-log",["linux-ssh-klucze","SSH: klucze i konfiguracja",L,m,30]);
obok("linux-siec-dane",["linux-dns-hosts","Pliki /etc/hosts i resolv.conf",L,m,25]);
obok("linux-archiwa",["linux-forensyka-czas","Forensics: oś czasu plików",L,t,35]);
obok("web-http",["net-adresy","Adresy IP, porty i DNS",L,e,25]);
})();
