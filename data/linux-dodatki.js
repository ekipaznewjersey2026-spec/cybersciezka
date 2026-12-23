"use strict";
// Fala 3 Linuksa: metadane pokoi, wpisy na mapie ścieżek i dodatkowe fiszki z poleceniami.
(()=>{
const L="lekcja",e="łatwy",m="średni",t="trudny";
const VM="maszyna wirtualna",PR="przeglądarka";
const pokoje=[
 ["linux-ranking","Ranking z logu: sort i uniq",e,30,["linux-tekst"],"sort | uniq -c | sort -rn",VM],
 ["linux-csv","Dane tabelaryczne: cut i awk",m,30,["linux-ranking"],"cut -d, i awk -F,",VM],
 ["linux-sed-tr","Edycja strumieni: sed i tr",m,30,["linux-csv"],"sed s///, tr, rev",VM],
 ["linux-find-rozmiar","find: rozmiar, prawa i właściciel",m,35,["linux-szukanie"],"find -size, -perm, -name",VM],
 ["linux-srodowisko","Zmienne środowiskowe i PATH",e,25,["linux-nawigacja"],"echo $PATH, export",VM],
 ["linux-sudoers","Audyt sudo",t,30,["linux-uprawnienia"],"NOPASSWD, najmniejsze uprawnienia",VM],
 ["linux-fhs","Drzewo katalogów Linuksa",e,20,[],"/etc, /var/log, /tmp, /proc",PR],
 ["linux-uslugi","Usługi i pakiety",m,25,["linux-fhs"],"systemctl, apt",PR],
 ["linux-siec-narzedzia","Sieć z terminala",m,25,["linux-fhs"],"ip a, ss -tulpn, ping",PR],
 ["linux-higiena","Higiena administratora",e,20,["linux-fhs"],"sudo, historia, klucze SSH",PR]];
if(window.POKOJE_META)for(const p of pokoje)POKOJE_META[p[0]]=[p[4],p[5],p[6]];
const mod=(window.SCIEZKI||[]).flatMap(s=>s.modules).find(x=>x.rooms.some(r=>r[0]==="linux-forensyka-czas"));
if(mod)for(const p of pokoje)if(!mod.rooms.some(r=>r[0]===p[0]))mod.rooms.push([p[0],p[1],L,p[2],p[3]]);
})();

(()=>{
const S="śledztwo",e="łatwy",m="średni",t="trudny";
const sc=[["scen-ssh","Ataki na SSH w logu",m,30],["scen-naglowki","Nagłówki podejrzanego e-maila",m,30],["scen-sqli","Ślady wstrzyknięcia SQL w logu",t,35],["scen-cron","Utrwalenie przez cron",t,30],["scen-git","Klucz w repozytorium Git",m,25],["scen-ransomware","Pierwsza godzina po ransomware",t,35],["scen-dns","Nietypowy ruch DNS",t,30],["scen-chmura","Publiczny zasobnik w chmurze",m,25]];
if(window.POKOJE_META)sc.forEach((p,i)=>{POKOJE_META[p[0]]=[i?[sc[i-1][0]]:[],"analiza przypadku i decyzje","przeglądarka"]});
if(window.SCIEZKI&&!SCIEZKI.some(x=>x.id==="scenariusze"))SCIEZKI.push({id:"scenariusze",icon:"📓",name:"Scenariusze krok po kroku",desc:"Krótkie przypadki z wymyślonymi danymi: czytasz materiał, wyciągasz wnioski i podejmujesz decyzję.",modules:[{name:"Przypadki z praktyki",rooms:sc.map(p=>[p[0],p[1],S,p[2],p[3]])}]});
})();
window.FK_LINUX=window.FK_LINUX||[];
{const _znane=new Set(FK_LINUX.map(c=>c[0]));FK_LINUX.push(...[
["sort -u","sortuje i usuwa duplikaty",2],["sort -n","sortuje liczbowo, a nie alfabetycznie",2],["sort -rn","sortuje liczbowo od największej",2],["uniq","usuwa sąsiadujące identyczne linie (po sort)",2],
["uniq -c","zlicza powtórzenia sąsiadujących linii",2],["cut -d, -f1","wycina pierwszą kolumnę, gdy separatorem jest przecinek",2],["cut -c1-5","wycina znaki od 1 do 5 w każdej linii",3],["tr a-z A-Z","zamienia małe litery na wielkie",2],
["tr -d","usuwa podane znaki ze strumienia",3],["rev","odwraca znaki w każdej linii",2],["tac","wypisuje linie od ostatniej do pierwszej",3],["sed 's/a/b/'","zamienia pierwsze a na b w każdej linii (wynik na ekran)",3],
["sed -n 3p","wypisuje tylko trzecią linię",3],["sed -i","edytuje plik w miejscu",4],["awk -F,","ustawia przecinek jako separator pól w awk",3],["awk '{print $1}'","wypisuje pierwsze pole każdej linii",3],
["head -n 3","wypisuje pierwsze 3 linie",1],["tail -n 3","wypisuje ostatnie 3 linie",1],["wc -w","zlicza słowa",2],["wc -c","zlicza bajty",2],
["find -size +1k","wyszukuje pliki większe niż 1 KB",3],["find -perm 777","wyszukuje pliki z prawami 777 (pełny dostęp dla wszystkich)",3],["find -user","wyszukuje pliki należące do podanego użytkownika",3],["find -newer","wyszukuje pliki nowsze niż podany plik",4],
["find -maxdepth 1","ogranicza przeszukiwanie do jednego poziomu",3],["find -exec","wykonuje polecenie dla każdego znalezionego pliku",4],["chmod 600","ustawia prawa: odczyt i zapis tylko dla właściciela",2],["chmod 644","ustawia prawa: właściciel zapis i odczyt, reszta odczyt",2],
["chmod +x","dodaje prawo wykonywania",1],["chown","zmienia właściciela pliku",3],["umask","pokazuje maskę domyślnych praw nowych plików",4],["ls -ld","wypisuje informacje o samym katalogu, a nie o jego zawartości",3],
["stat","wypisuje szczegóły pliku: rozmiar, prawa, czasy",3],["file","rozpoznaje typ pliku po zawartości",2],["strings","wypisuje czytelne ciągi znaków z pliku binarnego",4],["md5sum","liczy sumę kontrolną MD5 pliku",3],
["sha256sum","liczy sumę kontrolną SHA-256 pliku",3],["diff","porównuje dwa pliki linia po linii",3],["ln -s","tworzy dowiązanie symboliczne",3],["readlink","pokazuje cel dowiązania symbolicznego",4],
["tar -czf","tworzy skompresowane archiwum tar.gz",3],["tar -xzf","rozpakowuje archiwum tar.gz",3],["tar -tf","wypisuje zawartość archiwum bez rozpakowywania",3],["gzip","kompresuje plik",2],
["id","pokazuje użytkownika i jego grupy",1],["whoami","wypisuje nazwę bieżącego użytkownika",1],["who","pokazuje zalogowanych użytkowników",2],["uname -a","wypisuje informacje o jądrze i systemie",2],
["env","wypisuje zmienne środowiskowe",2],["export","oznacza zmienną do przekazania procesom potomnym",3],["echo $PATH","wypisuje katalogi, w których szukane są polecenia",2],["which","pokazuje, który plik wykona dane polecenie",2],
["history","wypisuje historię poleceń",1],["ps","wypisuje procesy",2],["kill","wysyła sygnał do procesu (domyślnie SIGTERM)",3],["sleep","czeka podaną liczbę sekund",2],
["date","wypisuje bieżącą datę i godzinę",1],["df","pokazuje zajętość systemów plików",2],["du -sh","pokazuje łączny rozmiar katalogu w czytelnej formie",3],["xargs","składa wejście w argumenty innego polecenia",4]
].filter(c=>!_znane.has(c[0])))}
