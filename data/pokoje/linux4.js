"use strict";
// Fala 3 pokoi Linuksa. Wszystkie dane są wymyślone (adresy z zakresów dokumentacyjnych, klucze nieprawdziwe).
POKOJ2("linux-ranking","Ranking z logu: sort i uniq","Łatwy",30,"Zliczanie adresów i statusów w małym logu serwera. Wzorzec: sort | uniq -c | sort -rn.",
["cut -d' ' -f1","sort | uniq -c","sort -rn | head"],
`H=/home/uczen
mkdir -p $H/dziennik
cat > $H/dziennik/dostep.log <<'KONIEC'
192.0.2.10 GET /index 200
198.51.100.7 GET /login 401
198.51.100.7 POST /login 401
198.51.100.7 POST /login 401
203.0.113.5 GET /index 200
192.0.2.10 GET /about 200
198.51.100.7 POST /login 401
203.0.113.5 GET /admin 403
198.51.100.7 POST /login 200
192.0.2.10 GET /index 200
203.0.113.5 GET /admin 403
203.0.113.5 GET /config 404
KONIEC
echo "zwykly ruch" > $H/dziennik/192.0.2.10.txt
echo "skaner, nie ten" > $H/dziennik/203.0.113.5.txt
echo "FLAGA{ranking_adresow}" > $H/dziennik/198.51.100.7.txt`,
[["Zliczanie","<code>cut -d' ' -f1</code> wycina pierwszą kolumnę (adres IP). Po <code>sort</code> polecenie <code>uniq -c</code> zlicza powtórzenia, a <code>sort -rn</code> ustawia największe liczby na górze.","cut -d' ' -f1 dziennik/dostep.log | sort | uniq -c | sort -rn",[
 T("Ile linii ma plik <code>dziennik/dostep.log</code>?","12","wc -l zlicza linie.","Użyj: wc -l dziennik/dostep.log","wc -l dziennik/dostep.log","12"),
 T("Ile różnych adresów IP występuje w logu?","3","sort -u albo sort | uniq.","Wytnij kolumnę 1, posortuj, usuń duplikaty i policz.","cut -d' ' -f1 dziennik/dostep.log | sort -u | wc -l","3"),
 T("Ile żądań wysłał adres 198.51.100.7?","5","grep -c zlicza pasujące linie.","grep -c 198.51.100.7 dziennik/dostep.log","5")]],
["Statusy","Ostatnia kolumna to kod odpowiedzi HTTP. 401 oznacza brak uwierzytelnienia, 403 zakaz, 404 brak zasobu.","grep -c ' 401$' dziennik/dostep.log",[
 T("Ile razy w logu wystąpił status 401?","4","Szukaj ' 401' na końcu linii.","grep -c ' 401$' dziennik/dostep.log","4"),
 T("Który adres IP wysłał najwięcej żądań?","198.51.100.7","Pierwsza linia rankingu z uniq -c.","Uruchom ranking z przykładu.","198.51.100.7"),
 F("Plik o nazwie takiej jak adres lidera rankingu zawiera flagę. Jaka to flaga?","FLAGA{ranking_adresow}","Plik nazywa się 198.51.100.7.txt.","Wypisz go poleceniem cat.","Katalog dziennik, plik z adresem w nazwie.","<code>cat dziennik/198.51.100.7.txt</code>")]]]);

POKOJ2("linux-csv","Dane tabelaryczne: cut i awk","Średni",30,"Wyciąganie kolumn z pliku CSV z wymyślonymi kontami: cut, awk, sort.",
["cut -d, -f","awk -F, '{print $2}'","filtrowanie wierszy awk"],
`H=/home/uczen
mkdir -p $H/dane
cat > $H/dane/konta.csv <<'KONIEC'
login,dzial,rola,logowan
anna,ksiegowosc,uzytkownik,12
bartek,it,administrator,40
celina,sprzedaz,uzytkownik,7
dawid,it,uzytkownik,19
ewa,zarzad,administrator,3
filip,sprzedaz,uzytkownik,0
KONIEC
echo "FLAGA{konto_widmo}" > $H/dane/filip.notatka`,
[["Kolumny","<code>cut -d, -f1</code> wypisuje pierwszą kolumnę, gdy separatorem jest przecinek. W awk robi to <code>awk -F, '{print $1}'</code>.","cut -d, -f1,3 dane/konta.csv",[
 T("Ile kont (bez nagłówka) jest w pliku?","6","Policz linie i odejmij nagłówek.","wc -l dane/konta.csv daje 7.","wc -l dane/konta.csv","6"),
 T("Którą opcją <code>cut</code> ustawiasz separator kolumn?",["-d","-d,"],"-d to delimiter.","Jedna litera z myślnikiem.","-d"),
 T("Jaki login jest w trzeciej linii pliku (liczonej razem z nagłówkiem)?","bartek","Nagłówek to linia 1, anna to 2, bartek to 3.","Użyj: head -3 dane/konta.csv | tail -1","bartek")]],
["Filtrowanie","W awk możesz dodać warunek przed klamrą: <code>awk -F, '$3==\"administrator\" {print $1}'</code> wypisze loginy administratorów.","awk -F, '$3==\"administrator\" {print $1}' dane/konta.csv",[
 T("Ilu administratorów jest w pliku?","2","grep -c administrator.","grep -c administrator dane/konta.csv","2"),
 T("Który użytkownik nigdy się nie zalogował (liczba logowań 0)?","filip","Szukaj ,0 na końcu linii.","grep ',0$' dane/konta.csv","filip"),
 F("Dla konta bez logowań istnieje plik z notatką w katalogu dane. Jaka flaga w nim jest?","FLAGA{konto_widmo}","Plik nazywa się filip.notatka.","Wypisz go cat.","ls dane","<code>cat dane/filip.notatka</code>")]]]);

POKOJ2("linux-sed-tr","Edycja strumieni: sed i tr","Średni",30,"Zamiana tekstu w locie: sed s///, tr, rev. Pliki oryginalne zostają nietknięte, bo wynik idzie na ekran.",
["sed 's/stare/nowe/'","tr a-z A-Z","rev i kolejność"],
`H=/home/uczen
mkdir -p $H/tekst
cat > $H/tekst/konfig.txt <<'KONIEC'
host=serwer-test
port=2222
tryb=debug
haslo=ZMIEN_MNIE
KONIEC
echo "}ver_rt_des{AGALF" > $H/tekst/odwrocona.txt`,
[["sed","<code>sed 's/debug/produkcja/' plik</code> zamienia pierwsze wystąpienie w każdej linii i wypisuje wynik. Plik się nie zmienia, dopóki nie użyjesz <code>-i</code>.","sed 's/debug/produkcja/' tekst/konfig.txt",[
 T("Co wypisze <code>sed 's/2222/22/' tekst/konfig.txt</code> w linii z portem?","port=22","Zamieniamy 2222 na 22.","Uruchom polecenie.","port=22"),
 T("Którą opcją sed edytuje plik w miejscu (jedna litera z myślnikiem)?","-i","W GNU sed i BusyBox: -i.","Skrót od in-place.","-i"),
 T("Co sed wpisze za hasło po <code>sed 's/ZMIEN_MNIE/***/' tekst/konfig.txt</code>, w linii haslo?","haslo=***","Cała linia po zamianie.","Uruchom polecenie.","haslo=***")]],
["tr i rev","<code>tr a-z A-Z</code> zamienia małe litery na wielkie, a <code>rev</code> odwraca znaki w każdej linii.","echo ala | tr a-z A-Z",[
 T("Co wypisze <code>echo ala | tr a-z A-Z</code>?","ALA","Wielkie litery.","Uruchom.","ALA"),
 T("Co wypisze <code>echo kot | rev</code>?","tok","Odwraca kolejność znaków.","Uruchom.","tok"),
 F("Plik odwrocona.txt ma flagę zapisaną od tyłu. Jaka jest poprawna flaga?","FLAGA{sed_tr_rev}","Odwróć znaki poleceniem rev.","Wypisz: rev tekst/odwrocona.txt","Jeden plik, jedna linia.","<code>rev tekst/odwrocona.txt</code>")]]]);

POKOJ2("linux-find-rozmiar","find: rozmiar, prawa i właściciel","Średni",35,"Polowanie na podejrzane pliki w wymyślonym katalogu /srv/skladnica: find -size, -perm, -name, -type.",
["find -size","find -perm","find -name i -type"],
`mkdir -p /srv/skladnica/a /srv/skladnica/b /srv/skladnica/.ukryte
echo "mały" > /srv/skladnica/a/notatka.txt
yes x | head -c 3000 > /srv/skladnica/a/duzy.bin
yes y | head -c 2500 > /srv/skladnica/b/kopia.bin
echo "#!/bin/sh" > /srv/skladnica/b/narzedzie.sh; chmod 777 /srv/skladnica/b/narzedzie.sh
echo "FLAGA{find_wie_gdzie}" > /srv/skladnica/.ukryte/sekret.txt
chmod 600 /srv/skladnica/.ukryte/sekret.txt
chmod 644 /srv/skladnica/a/notatka.txt`,
[["Rozmiar","<code>find katalog -size +1k</code> wypisuje pliki większe niż 1 KB. Przyrostek <code>k</code> to kilobajty (BusyBox), a <code>c</code> to bajty.","find /srv/skladnica -type f -size +1k",[
 T("Ile plików w /srv/skladnica jest większych niż 1 KB (<code>-size +1k</code>)?","2","Dwa pliki .bin.","find /srv/skladnica -type f -size +1k | wc -l","2"),
 T("Jaką opcją find ograniczysz wyniki do zwykłych plików (opcja z myślnikiem)?","-type f","Typ f to plik, d to katalog.","-type i litera.","-type f")]],
["Prawa i ukryte","<code>find -perm 777</code> znajdzie pliki z pełnymi prawami dla wszystkich, a <code>-name '.*'</code> także ukryte. Pliki z <code>chmod 777</code> to klasyczny sygnał do przeglądu.","find /srv/skladnica -perm 777",[
 T("Jak nazywa się plik z prawami 777 w składnicy (sama nazwa, z rozszerzeniem)?","narzedzie.sh","find /srv/skladnica -perm 777 -type f","Szukaj skryptu .sh.","narzedzie.sh"),
 T("Ile plików .bin znajduje się w składnicy?","2","find /srv/skladnica -name '*.bin' | wc -l","Szukaj po nazwie.","2"),
 F("W ukrytym katalogu jest plik z flagą. Jaka to flaga?","FLAGA{find_wie_gdzie}","Katalog .ukryte, plik sekret.txt.","Wypisz: cat /srv/skladnica/.ukryte/sekret.txt","find /srv/skladnica -name '.*'","<code>cat /srv/skladnica/.ukryte/sekret.txt</code>")]]]);

POKOJ2("linux-srodowisko","Zmienne środowiskowe i PATH","Łatwy",25,"Czym są zmienne środowiskowe, jak działa PATH i dlaczego fałszywy program w PATH to ryzyko.",
["echo $VAR","PATH i kolejność","export"],
`H=/home/uczen
mkdir -p $H/konfiguracja $H/bin
cat > $H/konfiguracja/profil.txt <<'KONIEC'
export PATH=/home/uczen/bin:/usr/bin:/bin
export EDITOR=vi
export TOKEN_TESTOWY=nieprawdziwy-klucz-123
KONIEC
echo "FLAGA{path_ma_kolejnosc}" > $H/bin/ls-falszywy
echo "uwaga: pierwszy katalog w PATH wygrywa" > $H/konfiguracja/zasada.txt`,
[["PATH","Powłoka szuka poleceń w katalogach z <code>$PATH</code>, od lewej do prawej. Pierwszy znaleziony program wygrywa. Jeśli napastnik wstawi katalog na początek PATH, może podmienić zwykłe polecenie.","echo $PATH; cat konfiguracja/profil.txt",[
 T("Która zmienna zawiera listę katalogów, w których powłoka szuka poleceń?",["PATH","$PATH"],"PATH.","Cztery wielkie litery.","PATH"),
 T("Jakim znakiem oddziela się katalogi w PATH?",[":","dwukropek"],"Katalogi są rozdzielone dwukropkiem.","Spójrz na profil.txt.",":"),
 T("Jaki katalog jest PIERWSZY w PATH ustawionym w pliku profil.txt?","/home/uczen/bin","To katalog użytkownika, więc ma pierwszeństwo.","cat konfiguracja/profil.txt","/home/uczen/bin")]],
["Wyciek w profilu","Pliki profilu nie powinny zawierać prawdziwych sekretów. Tutaj klucz jest nieprawdziwy, ale wzorzec <code>export TOKEN=...</code> w pliku to powód do przeglądu.","grep -i token konfiguracja/profil.txt",[
 T("Jak nazywa się zmienna z tokenem w profilu?","TOKEN_TESTOWY","grep -i token konfiguracja/profil.txt","Zmienna po export.","TOKEN_TESTOWY"),
 F("W katalogu bin leży plik z flagą. Jaka to flaga?","FLAGA{path_ma_kolejnosc}","Plik w /home/uczen/bin.","cat bin/*","ls bin","<code>cat bin/*</code>")]]]);

POKOJ2("linux-sudoers","Audyt sudo","Zaawansowany",30,"Czytanie wymyślonego pliku w stylu sudoers i szukanie zbyt szerokich uprawnień (NOPASSWD, ALL).",
["składnia reguły sudo","NOPASSWD","zasada najmniejszych uprawnień"],
`H=/home/uczen
mkdir -p $H/audyt
cat > $H/audyt/sudoers.txt <<'KONIEC'
# wymyślony plik, tylko do ćwiczeń
root ALL=(ALL:ALL) ALL
%admin ALL=(ALL) ALL
anna ALL=(ALL) NOPASSWD: ALL
bartek ALL=(root) /usr/bin/systemctl restart nginx
celina ALL=(root) NOPASSWD: /usr/bin/less /var/log/*
dawid ALL=(root) /usr/bin/tail /var/log/syslog
KONIEC
echo "FLAGA{nopasswd_all_to_dziura}" > $H/audyt/raport.txt`,
[["Czytanie reguł","Reguła ma postać <code>kto gdzie=(jako_kto) co</code>. <code>NOPASSWD:</code> znaczy brak pytania o hasło, a <code>ALL</code> jako polecenie to dowolny program. Razem to pełny dostęp roota bez hasła.","cat audyt/sudoers.txt",[
 T("Ile reguł z NOPASSWD jest w pliku?","2","grep -c NOPASSWD audyt/sudoers.txt","Policz linie z NOPASSWD.","2"),
 T("Który użytkownik ma NOPASSWD ze słowem ALL jako dozwolonym poleceniem (login)?","anna","grep 'NOPASSWD: ALL' audyt/sudoers.txt","Szukaj całej frazy.","anna"),
 T("Jak nazywa się grupa, która ma w pliku regułę (z procentem, bez procentu)?",["admin","%admin"],"Reguły grup zaczynają się od %.","grep '^%' audyt/sudoers.txt","admin")]],
["Ryzyko less","Pozwolenie na <code>less</code> przez sudo bywa groźne, bo z poziomu less można uruchomić powłokę. To przykład, dlaczego wolno dawać tylko polecenia bez trybu interaktywnego. Tu tylko czytamy plik, niczego nie uruchamiamy.","grep less audyt/sudoers.txt",[
 T("Kto ma w pliku regułę z poleceniem less (login)?","celina","grep less audyt/sudoers.txt","Szukaj słowa less.","celina"),
 F("Raport audytu zawiera flagę. Jaka to flaga?","FLAGA{nopasswd_all_to_dziura}","Plik audyt/raport.txt.","cat audyt/raport.txt","ls audyt","<code>cat audyt/raport.txt</code>")]]]);

TXT("linux-fhs","Drzewo katalogów Linuksa","Łatwy",20,"Do czego służą /etc, /var, /home, /tmp, /usr, /bin i /proc. Pokój bez maszyny.",
["układ katalogów","co gdzie leży","gdzie szukać logów i konfiguracji"],
[["Główne katalogi","<code>/etc</code> trzyma konfigurację systemu, <code>/var/log</code> dzienniki, <code>/home</code> katalogi użytkowników, <code>/tmp</code> pliki tymczasowe dostępne dla wszystkich, <code>/usr</code> programy i biblioteki, <code>/proc</code> wirtualny widok procesów jądra.","Konfigurację SSH znajdziesz w /etc/ssh, a logi uwierzytelniania w /var/log.",[
 ["W którym katalogu szukasz plików konfiguracyjnych systemu?",["/etc","etc"],"Katalog /etc."],
 ["W którym katalogu domyślnie leżą dzienniki systemu (pełna ścieżka)?","/var/log","Dzienniki trafiają do /var/log."],
 ["Który katalog jest zapisywalny dla wszystkich i zwykle czyszczony po restarcie?",["/tmp","tmp"],"/tmp, dlatego atakujący lubią tam zostawiać pliki."]]],
 ["Znaczenie dla obrony","Każdy katalog ma inne zastosowanie obronne: w <code>/etc</code> sprawdzasz zmiany konfiguracji, w <code>/var/log</code> ślady zdarzeń, w <code>/tmp</code> podejrzane pliki, a w <code>/home/*/.ssh</code> klucze.","Nowy plik wykonywalny w /tmp po włamaniu to typowy ślad.",[
 ["Gdzie leżą klucze SSH użytkownika (ścieżka z tyldą, np. ~/.xxx)?",["~/.ssh",".ssh","/home/uczen/.ssh"],"Katalog .ssh w katalogu domowym."],
 ["Który katalog pokazuje wirtualne informacje o procesach (z ukośnikiem)?","/proc","/proc/<PID> opisuje proces."]]]]);

TXT("linux-uslugi","Usługi i pakiety","Średni",25,"Jak system zarządza usługami (systemd) i pakietami (apt), oraz dlaczego aktualizacje to obrona. Pokój bez maszyny.",
["systemctl status/restart","apt update i upgrade","minimalna powierzchnia ataku"],
[["Usługi","W większości dystrybucji usługami zarządza <code>systemctl</code>: <code>status</code>, <code>start</code>, <code>stop</code>, <code>restart</code>, <code>enable</code> (autostart). Każda działająca usługa to dodatkowa powierzchnia ataku.","systemctl status ssh",[
 ["Które polecenie zarządza usługami w systemd (jedno słowo)?","systemctl","systemctl start/stop/status."],
 ["Jakie słowo po systemctl włącza autostart usługi przy uruchomieniu systemu?","enable","enable ustawia autostart, disable go wyłącza."],
 ["Dlaczego wyłączamy zbędne usługi? Wpisz jedno słowo: mniejsza powierzchnia...",["ataku","atakow"],"Mniej usług to mniej miejsc do ataku."]]],
 ["Pakiety","W Debianie i Ubuntu: <code>apt update</code> odświeża listę, <code>apt upgrade</code> instaluje poprawki. Regularne aktualizacje zamykają znane podatności.","sudo apt update && sudo apt upgrade",[
 ["Które polecenie (dwa słowa) odświeża listę dostępnych pakietów w Debianie?","apt update","update tylko pobiera listę."],
 ["Którą komendą (dwa słowa) zainstalujesz dostępne poprawki?","apt upgrade","upgrade instaluje nowsze wersje."]]]]);

TXT("linux-siec-narzedzia","Sieć z terminala","Średni",25,"Polecenia ip, ss, ping i traceroute: co pokazują i do czego służą w obronie. Pokój bez maszyny.",
["ip a","ss -tulpn","ping i traceroute"],
[["Adresy i porty","<code>ip a</code> pokazuje interfejsy i adresy, a <code>ss -tulpn</code> otwarte porty wraz z procesami. Nieznany nasłuchujący port to powód do sprawdzenia procesu.","ss -tulpn",[
 ["Które polecenie (dwie litery) pokazuje adresy interfejsów razem z a?","ip","ip a."],
 ["Co oznacza litera l w ss -tulpn: nasłuchujące czy zamknięte?",["nasłuchujące","nasluchujace","nasłuchujące porty"],"l to listening."],
 ["Którą opcją ss pokazujesz proces związany z gniazdem (jedna litera)?","p","p to process."]]],
 ["Diagnostyka","<code>ping</code> sprawdza, czy host odpowiada, a <code>traceroute</code> pokazuje trasę pakietów. Brak odpowiedzi na ping nie dowodzi, że hosta nie ma, bo zapora może blokować ICMP.","ping -c 3 192.0.2.1",[
 ["Którego polecenia użyjesz, by zobaczyć trasę pakietów do hosta?","traceroute","traceroute."],
 ["Jaki protokół wykorzystuje ping?","ICMP","ICMP echo."]]]]);

TXT("linux-higiena","Higiena administratora","Łatwy",20,"Dobre nawyki przy pracy w terminalu: sudo tylko gdy trzeba, hasła, historia, SSH. Pokój bez maszyny.",
["sudo z rozwagą","hasła w historii","klucze SSH zamiast haseł"],
[["Nawyki","Nie pracuj na koncie roota. Używaj <code>sudo</code> tylko do konkretnych poleceń. Nie wpisuj haseł w linii poleceń, bo zostają w historii (<code>~/.bash_history</code>).","history | tail",[
 ["Jak nazywa się plik z historią poleceń powłoki bash (z kropką)?",".bash_history","Leży w katalogu domowym."],
 ["Z jakim użytkownikiem NIE pracujemy na co dzień w terminalu?","root","Konto roota ma pełne prawa."],
 ["Czym zastąpisz logowanie hasłem w SSH (dwa słowa lub jedno: klucze...)?",["klucze ssh","klucze","kluczami"],"Klucze SSH są bezpieczniejsze niż hasła."]]]]);
