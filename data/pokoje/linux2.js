"use strict";
// Dziewięć nowych pokoi Linuksa. Wszystkie dane w maszynie są wymyślone (adresy z zakresów dokumentacyjnych).
POKOJ2("linux-nawigacja","Poruszanie się po plikach","Początkujący",25,"Pierwsze kroki w terminalu: gdzie jestem, co tu jest i jak się przemieszczać.",
["pwd, ls, cd","ścieżki względne i bezwzględne","mkdir, cp, mv, rm"],
`H=/home/uczen
mkdir -p $H/projekty/alfa $H/projekty/beta/notatki $H/dokumenty/stare $H/zdjecia
echo "FLAGA{ukryte_nie_znaczy_niewidzialne}" > $H/.sekret
echo "Plan: FLAGA{sciezka_wzgledna_dziala}" > $H/projekty/beta/notatki/plan.txt
echo "Archiwum. FLAGA{porzadek_to_podstawa}" > $H/dokumenty/stare/README
echo "pusty" > $H/projekty/alfa/szkic.txt`,
[["Gdzie jestem i co tu jest","<code>pwd</code> pokazuje, w którym katalogu stoisz, a <code>ls</code> wypisuje jego zawartość. Pliki zaczynające się od kropki są ukryte, dopóki nie użyjesz <code>ls -a</code>.","ls -a",[
 T("Które polecenie wypisuje bieżący katalog?","pwd","pwd to skrót od print working directory.","Trzy litery.","Zacznij od p."),
 T("Które polecenie wypisuje zawartość katalogu?","ls","ls pochodzi od list.","Dwie litery.","Zacznij od l."),
 T("Jaka opcja <code>ls</code> pokazuje też ukryte pliki?",["-a","ls -a","a"],"Opcja -a (all) pokazuje pliki zaczynające się od kropki.","Jedna litera po myślniku.","Pierwsza litera angielskiego all."),
 F("Jaka flaga jest w ukrytym pliku w Twoim katalogu domowym?","FLAGA{ukryte_nie_znaczy_niewidzialne}","Ukryty plik ma nazwę zaczynającą się od kropki. Dopiero ls -a go pokazuje.","Wejdź do katalogu domowego: cd.","Użyj ls -a.","<code>ls -a</code> i <code>cat .sekret</code>")]],
["Ścieżki","Ścieżka bezwzględna zaczyna się od <code>/</code>. Względna liczy od bieżącego katalogu, a <code>..</code> oznacza katalog nadrzędny.","cat projekty/beta/notatki/plan.txt",[
 T("Jak oznacza się katalog nadrzędny?","..","Dwie kropki to katalog wyżej.","Dwa znaki.","Kropka, kropka."),
 T("Czy ścieżka <code>/etc/passwd</code> jest bezwzględna czy względna?",["bezwzględna","bezwzgledna"],"Zaczyna się od ukośnika, więc liczy od korzenia systemu.","Spójrz na pierwszy znak.","Zaczyna się od /."),
 F("Jaka flaga jest w pliku <code>projekty/beta/notatki/plan.txt</code>?","FLAGA{sciezka_wzgledna_dziala}","Wystarczy podać ścieżkę względną od katalogu domowego.","Użyj cat.","Podaj całą ścieżkę po kolei.","<code>cat projekty/beta/notatki/plan.txt</code>")]],
["Porządkowanie","Do tworzenia katalogu służy <code>mkdir</code>, do kopiowania <code>cp</code>, do przenoszenia i zmiany nazwy <code>mv</code>, a <code>rm</code> usuwa bez kosza.","cat dokumenty/stare/README",[
 T("Które polecenie tworzy katalog?","mkdir","make directory.","Zaczyna się od mk.","mkdir."),
 T("Które polecenie przenosi plik lub zmienia jego nazwę?","mv","mv od move.","Dwie litery.","Zacznij od m."),
 T("Czy <code>rm</code> przenosi plik do kosza? (tak/nie)","nie","rm usuwa na stałe i nie da się tego cofnąć.","Zastanów się, czy w terminalu jest kosz.","Odpowiedź ma trzy litery."),
 F("Jaka flaga jest w pliku <code>README</code> w katalogu <code>dokumenty/stare</code>?","FLAGA{porzadek_to_podstawa}","Plik jest dwa katalogi niżej.","Użyj cd albo ścieżki względnej.","cat dokumenty/stare/README","<code>cat dokumenty/stare/README</code>")]]]);

POKOJ2("linux-czytanie","Czytanie plików","Początkujący",25,"Jak szybko zajrzeć do długiego pliku: początek, koniec, liczba linii.",
["cat, head, tail","wc -l","nl i less"],
`H=/home/uczen
mkdir -p $H/raporty
echo "FLAGA{poczatek_pliku}" > $H/raporty/dlugi.txt
seq 1 300 | sed 's/^/linia /' >> $H/raporty/dlugi.txt
echo "FLAGA{koniec_pliku}" >> $H/raporty/dlugi.txt
printf 'id,wynik\n1,ok\n2,ok\n3,blad\n4,ok\n5,blad\n6,ok\n7,ok\n' > $H/raporty/testy.csv`,
[["Początek i koniec","<code>head</code> wypisuje początek pliku (domyślnie 10 linii), <code>tail</code> koniec. Opcja <code>-n 1</code> ogranicza do jednej linii.","head -n 1 raporty/dlugi.txt",[
 F("Jaka flaga jest w pierwszej linii pliku <code>raporty/dlugi.txt</code>?","FLAGA{poczatek_pliku}","head pokazuje początek pliku.","Użyj head.","Dodaj -n 1.","<code>head -n 1 raporty/dlugi.txt</code>"),
 F("Jaka flaga jest w ostatniej linii tego pliku?","FLAGA{koniec_pliku}","tail pokazuje koniec pliku.","Użyj tail.","Dodaj -n 1.","<code>tail -n 1 raporty/dlugi.txt</code>"),
 T("Które polecenie liczy linie (z opcją -l)?","wc","wc to word count, a -l liczy linie.","Dwie litery.","Zacznij od w."),
 T("Ile linii ma plik <code>raporty/dlugi.txt</code>?","302","Dwie linie z flagami i 300 linii pomiędzy.","Użyj wc -l.","Wynik to liczba większa niż 300.","302")]],
["Liczenie","Zliczanie pasujących linii pomaga w analizie wyników. <code>grep -c</code> zwraca liczbę dopasowań.","grep -c blad raporty/testy.csv",[
 T("Ile testów w <code>raporty/testy.csv</code> zakończyło się słowem blad?","2","Wiersze 3 i 5.","Użyj grep -c blad.","Policz wiersze z blad.","2"),
 T("Ile wierszy danych ma <code>testy.csv</code> (bez nagłówka)?","7","Nagłówek to pierwsza linia z ośmiu.","wc -l pokaże 8.","Odejmij nagłówek.","7"),
 T("Które polecenie numeruje linie pliku?",["nl","cat -n"],"nl dodaje numery linii, a cat -n robi to samo.","Dwie litery.","Zacznij od n."),
 T("Które polecenie pozwala przewijać długi plik stroną po stronie?",["less","more"],"less (i starsze more) pokazują plik porcjami. Klawisz q kończy.","Zaczyna się na l.","less.")]]]);

POKOJ2("linux-tekst","Przetwarzanie tekstu","Średni",35,"cut, sort, uniq, awk i sed na prostej tabeli użytkowników.",
["cut i sort","uniq -c","awk i sed"],
`H=/home/uczen
mkdir -p $H/dane
cat > $H/dane/uzytkownicy.csv <<'KONIEC'
id,imie,miasto,rola
1,anna,Warszawa,admin
2,jan,Krakow,user
3,ola,Warszawa,user
4,piotr,Gdansk,user
5,ewa,Warszawa,analityk
6,marek,Krakow,user
7,iza,Gdansk,admin
8,tomek,Warszawa,user
9,kasia,Poznan,user
10,adam,Krakow,analityk
11,lena,Warszawa,user
12,bartek,Poznan,user
KONIEC
cat > $H/dane/tajne.csv <<'KONIEC'
1,x,nic
2,x,nic
3,x,nic
4,x,nic
5,x,nic
6,x,nic
7,x,FLAGA{awk_wybiera_pole}
8,x,nic
9,x,nic
KONIEC
echo "RkxBR0F7YmFzZTY0X3RvX25pZV9zenlmcm93YW5pZX0=" > $H/dane/zakodowane.txt`,
[["Kolumny i sortowanie","<code>cut -d, -f3</code> wycina trzecią kolumnę z pliku rozdzielanego przecinkami. <code>sort</code> sortuje linie.","cut -d, -f3 dane/uzytkownicy.csv | sort | uniq -c",[
 T("Z którego miasta pochodzi najwięcej użytkowników?","Warszawa","Warszawa występuje 5 razy.","Wytnij kolumnę 3 i policz uniq -c.","cut -d, -f3 | sort | uniq -c | sort -rn","Warszawa"),
 T("Ile jest różnych miast w pliku?","4","Warszawa, Krakow, Gdansk, Poznan.","Po sort użyj uniq.","Policz linie po uniq.","4"),
 T("Ile osób ma rolę admin?","2","anna i iza.","Użyj grep -c admin.","Szukaj w kolumnie roli.","2"),
 T("Jakie imię ma użytkownik o id 7?","iza","Linia 7,iza,Gdansk,admin.","Użyj grep ^7, plik.","grep ^7,","iza")]],
["awk i tr","<code>awk -F, '$1==7{print $3}'</code> wypisuje trzecie pole z linii, w której pierwsze pole to 7. <code>tr a-z A-Z</code> zamienia małe litery na duże.","awk -F, '$1==7{print $3}' dane/tajne.csv",[
 F("Jaka flaga jest w trzecim polu linii o id 7 w pliku <code>dane/tajne.csv</code>?","FLAGA{awk_wybiera_pole}","awk pozwala wybrać pole z konkretnej linii.","Pole oddzielasz przecinkiem: -F,","awk -F, '$1==7{print $3}' dane/tajne.csv","<code>awk -F, '$1==7{print $3}' dane/tajne.csv</code>"),
 T("Które polecenie zamienia znaki (na przykład małe litery na duże)?","tr","tr to translate.","Dwie litery.","Zacznij od t."),
 T("Którego polecenia użyjesz do podmiany tekstu zapisem <code>s/stare/nowe/</code>?","sed","sed to edytor strumieniowy.","Trzy litery.","Zacznij od s.")]],
["Kodowanie","Base64 zamienia dane na tekst, ale to nie jest szyfrowanie. Każdy może to odwrócić poleceniem <code>base64 -d</code>.","base64 -d dane/zakodowane.txt",[
 F("Jaka flaga kryje się w pliku <code>dane/zakodowane.txt</code>?","FLAGA{base64_to_nie_szyfrowanie}","Base64 to kodowanie, nie ochrona.","Użyj base64 z opcją -d.","cat pliku | base64 -d","<code>base64 -d dane/zakodowane.txt</code>"),
 T("Czy base64 chroni poufność danych? (tak/nie)","nie","Każdy może zdekodować base64 bez klucza.","Czy potrzebny jest klucz?","Odpowiedź ma trzy litery.")]]]);

POKOJ2("linux-przekierowania","Przekierowania i strumienie","Początkujący",25,"Dokąd trafia wynik polecenia i co robią znaki >, >> oraz 2>.",
["> i >>","strumień błędów (2)","/dev/null i tee"],
`H=/home/uczen
mkdir -p $H/skrypty
cat > $H/skrypty/raport.sh <<'KONIEC'
#!/bin/sh
echo "Rozpoczynam raport"
echo "Wiersz 1"
echo "Wiersz 2"
echo "FLAGA{blad_to_tez_strumien}" >&2
echo "Koniec raportu"
KONIEC
chmod 755 $H/skrypty/raport.sh`,
[["Znaki > i >>","Znak <code>></code> zapisuje wynik do pliku i nadpisuje go. <code>>></code> dopisuje na końcu. Strumienie mają numery: 1 to zwykły wynik, 2 to błędy.","echo a > p; echo b >> p; cat p",[
 T("Który operator dopisuje do końca pliku, nie kasując zawartości?",">>","Dwa znaki większości dopisują.","Dwa znaki.","Dwa razy to samo."),
 T("Ile linii wypisze: <code>echo a > p; echo b >> p; cat p</code>?","2","> utworzy plik z a, >> dopisze b.","Pierwszy zapis nadpisuje, drugi dopisuje.","2"),
 T("Jaki numer ma strumień błędów (stderr)?","2","0 to wejście, 1 wyjście, 2 błędy.","Liczba jednocyfrowa.","Po 0 i 1."),
 T("Jak nazywa się plik specjalny, do którego wyrzuca się niepotrzebne dane?","/dev/null","Wszystko zapisane do /dev/null znika.","Zaczyna się od /dev.","/dev/null")]],
["Strumień błędów","Skrypt <code>skrypty/raport.sh</code> wypisuje flagę na strumieniu błędów. Możesz wyrzucić zwykły wynik: <code>./raport.sh > /dev/null</code>. Zostanie tylko to, co idzie na stderr.","./skrypty/raport.sh > /dev/null",[
 F("Jaka flaga zostaje, gdy wyrzucisz zwykły wynik skryptu <code>skrypty/raport.sh</code> do /dev/null?","FLAGA{blad_to_tez_strumien}","Flaga idzie na strumień 2, więc przekierowanie strumienia 1 jej nie usuwa.","Uruchom skrypt.","Dodaj > /dev/null.","<code>./skrypty/raport.sh > /dev/null</code>"),
 T("Co robi <code>2>/dev/null</code>? Napisz jednym słowem: ukrywa błędy czy wynik?",["błędy","bledy"],"Przekierowuje strumień błędów do /dev/null.","Numer 2 to błędy.","Odpowiedź to błędy."),
 T("Które polecenie zapisuje wejście do pliku i jednocześnie wypisuje je na ekran?","tee","tee działa jak rozgałęzienie rury.","Trzy litery.","Zacznij od t.")]]]);

POKOJ2("linux-logi-www","Logi serwera WWW","Średni",35,"Przeanalizuj log dostępu do wymyślonego serwera i znajdź skanowanie.",
["grep, cut, sort, uniq w praktyce","kody odpowiedzi HTTP","rozpoznawanie skanowania"],
`H=/home/uczen
mkdir -p $H/serwer
cat > $H/serwer/access.log <<'KONIEC'
203.0.113.5 - - [17/Dec/2026:10:00:00 +0100] "GET /index.html HTTP/1.1" 200 2852
203.0.113.5 - - [17/Dec/2026:10:01:00 +0100] "GET /wp-login.php HTTP/1.1" 404 1435
203.0.113.5 - - [17/Dec/2026:10:02:00 +0100] "POST /wp-login.php HTTP/1.1" 404 3434
203.0.113.5 - - [17/Dec/2026:10:03:00 +0100] "GET /admin HTTP/1.1" 404 595
203.0.113.5 - - [17/Dec/2026:10:04:00 +0100] "GET /.env HTTP/1.1" 404 793
203.0.113.5 - - [17/Dec/2026:10:05:00 +0100] "GET /backup/FLAGA{logi_mowia_prawde}.zip HTTP/1.1" 404 4589
198.51.100.23 - - [17/Dec/2026:10:06:00 +0100] "GET /index.html HTTP/1.1" 200 971
198.51.100.23 - - [17/Dec/2026:10:07:00 +0100] "GET /oferta.html HTTP/1.1" 200 3195
198.51.100.23 - - [17/Dec/2026:10:08:00 +0100] "POST /kontakt HTTP/1.1" 200 4974
198.51.100.23 - - [17/Dec/2026:10:09:00 +0100] "GET /styl.css HTTP/1.1" 200 675
198.51.100.9 - - [17/Dec/2026:10:10:00 +0100] "GET /index.html HTTP/1.1" 200 4356
198.51.100.9 - - [17/Dec/2026:10:11:00 +0100] "GET /blog/post-1 HTTP/1.1" 200 1958
198.51.100.9 - - [17/Dec/2026:10:12:00 +0100] "GET /blog/post-2 HTTP/1.1" 500 507
198.51.100.9 - - [17/Dec/2026:10:13:00 +0100] "GET /blog/post-2 HTTP/1.1" 500 904
203.0.113.77 - - [17/Dec/2026:10:14:00 +0100] "GET /index.html HTTP/1.1" 200 3752
203.0.113.77 - - [17/Dec/2026:10:15:00 +0100] "GET /oferta.html HTTP/1.1" 200 3625
203.0.113.77 - - [17/Dec/2026:10:16:00 +0100] "GET /koszyk HTTP/1.1" 200 772
203.0.113.77 - - [17/Dec/2026:10:17:00 +0100] "POST /koszyk HTTP/1.1" 200 2171
203.0.113.77 - - [17/Dec/2026:10:18:00 +0100] "POST /platnosc HTTP/1.1" 200 943
203.0.113.77 - - [17/Dec/2026:10:19:00 +0100] "GET /styl.css HTTP/1.1" 200 4714
192.0.2.44 - - [17/Dec/2026:10:20:00 +0100] "GET /index.html HTTP/1.1" 200 3677
192.0.2.44 - - [17/Dec/2026:10:21:00 +0100] "GET /robots.txt HTTP/1.1" 404 684
203.0.113.5 - - [17/Dec/2026:10:22:00 +0100] "GET /phpmyadmin HTTP/1.1" 404 4832
203.0.113.5 - - [17/Dec/2026:10:23:00 +0100] "GET /login HTTP/1.1" 404 1214
KONIEC`,
[["Przegląd logu","Każda linia to jedno żądanie: adres klienta, czas, metoda, ścieżka, kod odpowiedzi i rozmiar. Kod 200 to sukces, 404 brak zasobu, 500 błąd serwera.","wc -l serwer/access.log",[
 T("Ile żądań jest w logu <code>serwer/access.log</code>?","24","Policz linie poleceniem wc -l.","Użyj wc -l.","Wynik to dwa tuziny.","24"),
 T("Ile żądań zakończyło się kodem 404?","8","grep ' 404 ' pokaże te linie.","Użyj grep i wc -l.","grep -c ' 404 ' serwer/access.log","8"),
 T("Ile żądań zakończyło się błędem serwera 500?","2","Dwa razy to samo zapytanie o blog/post-2.","grep -c ' 500 '","Policz linie z 500.","2"),
 T("Ile żądań wysłano metodą POST?","4","grep -c POST.","Szukaj słowa POST.","POST","4")]],
["Kto skanuje","Skaner prosi o wiele nieistniejących stron, takich jak <code>/admin</code>, <code>/.env</code> czy <code>/wp-login.php</code>. W logu zostaje wiele kodów 404 z jednego adresu.","cut -d' ' -f1 serwer/access.log | sort | uniq -c | sort -rn",[
 T("Który adres IP wysłał najwięcej żądań?","203.0.113.5","Ma ich 8.","Wytnij pierwszą kolumnę i policz uniq -c.","cut -d' ' -f1 | sort | uniq -c | sort -rn | head -1","203.0.113.5"),
 T("Ile różnych adresów IP jest w logu?","5","Pięć adresów w zakresach dokumentacyjnych.","Po sort użyj uniq i policz.","cut -d' ' -f1 | sort -u | wc -l","5"),
 T("Ile żądań z kodem 404 wysłał adres 203.0.113.5?","7","Jedno 404 pochodzi od innego klienta.","grep 203.0.113.5 | grep -c ' 404 '","Dwa grepy w potoku.","7"),
 F("Jaka flaga pojawia się w ścieżce żądania w logu?","FLAGA{logi_mowia_prawde}","Skaner szukał pliku z taką nazwą.","Użyj grep FLAGA.","grep FLAGA serwer/access.log","<code>grep FLAGA serwer/access.log</code>")]],
["Co z tym zrobić","Obrońca blokuje adres lub włącza limit żądań, ale najpierw sprawdza, czy to nie błąd konfiguracji.","",[
 T("Który adres IP wygląda na skaner i warto go zablokować?","203.0.113.5","Wiele 404 na ścieżki typowe dla skanerów.","Który adres ma najwięcej 404?","Pierwszy w rankingu.","203.0.113.5"),
 T("Czy blokada jednego adresu zatrzyma każdego atakującego? (tak/nie)","nie","Atakujący zmieniają adresy, więc blokada to tylko jedna warstwa.","Pomyśl o obronie w głąb.","Odpowiedź ma trzy litery.")]]]);

POKOJ2("linux-cron","Zadania okresowe i utrwalenie","Średni",30,"Przeczytaj zapis czasu w cronie i znajdź podejrzane zadanie ukryte wśród zwykłych.",
["format pięciu pól crona","przegląd katalogów cron","utrwalenie obecności"],
`H=/home/uczen
mkdir -p $H/system/cron.d
cat > $H/system/crontab <<'KONIEC'
# m h dom mon dow polecenie
0 3 * * * /usr/local/bin/backup.sh
*/15 * * * * /usr/local/bin/sprawdz-dysk.sh
30 2 * * 1 /usr/local/bin/raport-tygodniowy.sh
KONIEC
echo "0 4 * * * /usr/local/bin/rotacja-logow.sh" > $H/system/cron.d/logi
echo "15 1 * * * /usr/local/bin/aktualizacje.sh" > $H/system/cron.d/aktualizacje
cat > $H/system/cron.d/aktualizacja-systemu <<'KONIEC'
# FLAGA{cron_to_tez_ukrycie}
*/5 * * * * /tmp/.cache/sync.sh
KONIEC`,
[["Czytanie zapisu","Pięć pól to minuta, godzina, dzień miesiąca, miesiąc, dzień tygodnia. Gwiazdka oznacza każdą wartość, a <code>*/15</code> co piętnaście jednostek.","cat system/crontab",[
 T("Ile razy dziennie uruchomi się zadanie <code>0 3 * * *</code>?","1","Raz, o trzeciej w nocy.","Minuta 0, godzina 3.","1"),
 T("Ile razy na godzinę uruchomi się zadanie <code>*/15 * * * *</code>?","4","Minuty 0, 15, 30 i 45.","60 podzielone przez 15.","4"),
 T("W który dzień tygodnia (liczba, 1 to poniedziałek) uruchomi się <code>30 2 * * 1</code>?","1","Piąte pole to dzień tygodnia.","Przeczytaj piąte pole.","1")]],
["Podejrzane zadanie","Atakujący często dopisują zadanie, które uruchamia skrypt z katalogu tymczasowego. Szukaj ścieżek w <code>/tmp</code> i w ukrytych katalogach.","grep -r tmp system",[
 T("W którym pliku katalogu <code>system/cron.d</code> jest zadanie uruchamiające skrypt z /tmp?","aktualizacja-systemu","Nazwa brzmi niewinnie.","grep -r tmp system","Szukaj słowa tmp.","aktualizacja-systemu"),
 F("Jaka flaga jest w komentarzu w tym pliku?","FLAGA{cron_to_tez_ukrycie}","Komentarz zaczyna się od #.","Przeczytaj plik cat.","cat system/cron.d/aktualizacja-systemu","<code>cat system/cron.d/aktualizacja-systemu</code>"),
 T("Co jest podejrzane w uruchamianiu skryptu z katalogu <code>/tmp/.cache</code>? Napisz jedno słowo: ukryty czy tymczasowy?",["ukryty","oba"],"Katalog zaczyna się od kropki, więc jest ukryty, a /tmp nie jest miejscem na trwałe skrypty.","Spójrz na nazwę katalogu.","Zaczyna się od kropki.")]]]);

POKOJ2("linux-siec-dane","Sieć w Linuksie: porty i adresy","Średni",30,"Odczytaj, co nasłuchuje na serwerze, na wymyślonych zapisach poleceń sieciowych.",
["netstat i porty nasłuchujące","adresy 0.0.0.0 i 127.0.0.1","ip addr"],
`H=/home/uczen
mkdir -p $H/zapisy
cat > $H/zapisy/netstat.txt <<'KONIEC'
Proto Local Address        Foreign Address   State
tcp   0.0.0.0:22           0.0.0.0:*         LISTEN
tcp   0.0.0.0:80           0.0.0.0:*         LISTEN
tcp   0.0.0.0:23           0.0.0.0:*         LISTEN
tcp   127.0.0.1:3306       0.0.0.0:*         LISTEN
tcp   127.0.0.1:6379       0.0.0.0:*         LISTEN
tcp   0.0.0.0:31337        0.0.0.0:*         LISTEN
KONIEC
cat > $H/zapisy/ip-addr.txt <<'KONIEC'
1: lo: inet 127.0.0.1/8
2: eth0: inet 192.0.2.15/24
KONIEC
echo "Usluga na porcie 31337: FLAGA{nieznany_port_do_sprawdzenia}" > $H/zapisy/port-31337.txt`,
[["Co nasłuchuje","<code>0.0.0.0</code> oznacza wszystkie interfejsy, czyli usługę widoczną z sieci. <code>127.0.0.1</code> to tylko ten komputer.","cat zapisy/netstat.txt",[
 T("Ile usług nasłuchuje wyłącznie na <code>127.0.0.1</code>?","2","Port 3306 i 6379.","Szukaj linii z 127.0.0.1.","grep -c 127.0.0.1 zapisy/netstat.txt","2"),
 T("Ile usług nasłuchuje na wszystkich interfejsach (0.0.0.0)?","4","22, 80, 23 i 31337.","grep -c '^tcp *0.0.0.0' zapisy/netstat.txt","Liczą się tylko adresy lokalne (druga kolumna).","4"),
 T("Który port starego, niezaszyfrowanego protokołu zdalnego logowania jest otwarty?","23","Telnet działa na porcie 23. Zastępuje go SSH na 22.","Zdalne logowanie bez szyfrowania.","Dwie cyfry.","23")]],
["Nietypowy port","Port spoza standardowych usług, otwarty na wszystkich interfejsach, wymaga wyjaśnienia: co to za program i kto go uruchomił?","cat zapisy/port-31337.txt",[
 T("Który nietypowy port wysoki jest otwarty na wszystkich interfejsach?","31337","Nie jest związany z żadną standardową usługą.","Szukaj liczby powyżej 10000.","5 cyfr.","31337"),
 F("Jaka flaga jest w pliku <code>zapisy/port-31337.txt</code>?","FLAGA{nieznany_port_do_sprawdzenia}","Opis usługi zapisano w pliku.","cat pliku.","cat zapisy/port-31337.txt","<code>cat zapisy/port-31337.txt</code>")]],
["Adresy","Polecenie Na prawdziwym serwerze <code>ip addr</code> wypisuje adresy interfejsów. W tej maszynie nie ma sieci, więc polecenie nie działa, a zapis jego wyniku jest w pliku.","cat zapisy/ip-addr.txt",[
 T("Jaki adres IP ma interfejs eth0 w pliku <code>zapisy/ip-addr.txt</code>?","192.0.2.15","Maska /24 oznacza sieć 192.0.2.0.","grep eth0","Podaj adres bez maski.","192.0.2.15"),
 T("Jaki adres ma zawsze interfejs lo (pętla zwrotna)?","127.0.0.1","Adres lokalnej maszyny.","Zaczyna się od 127.","127.0.0.1")]]]);

POKOJ2("linux-archiwa","Archiwa i sumy kontrolne","Średni",25,"Rozpakuj archiwum i sprawdź, czy plik pobrany z sieci jest nieuszkodzony.",
["tar i gzip","sha256sum","weryfikacja integralności"],
`H=/home/uczen
mkdir -p $H/pobrane /tmp/budowa/paczka
echo "FLAGA{rozpakowane_archiwum}" > /tmp/budowa/paczka/wewnatrz.txt
(cd /tmp/budowa && tar czf $H/pobrane/archiwum.tar.gz paczka)
rm -rf /tmp/budowa
echo poprawne > $H/pobrane/instalator1.bin
echo "28c2ee7887becf1daddb71ae3f2a04ee590464a068811d71db3dc912194e2000  instalator1.bin" > $H/pobrane/instalator1.sha256
echo inne > $H/pobrane/instalator2.bin
echo "28c2ee7887becf1daddb71ae3f2a04ee590464a068811d71db3dc912194e2000  instalator2.bin" > $H/pobrane/instalator2.sha256`,
[["Rozpakowanie","<code>tar xzf archiwum.tar.gz</code> rozpakowuje archiwum skompresowane gzipem. Litery: x rozpakuj, z gzip, f plik.","tar xzf pobrane/archiwum.tar.gz",[
 T("Jaka opcja <code>tar</code> oznacza rozpakowanie (jedna litera)?","x","x od extract.","Jedna litera.","Zacznij od x.","x"),
 F("Jaka flaga jest w pliku <code>wewnatrz.txt</code> w archiwum <code>pobrane/archiwum.tar.gz</code>?","FLAGA{rozpakowane_archiwum}","Najpierw rozpakuj, potem przeczytaj plik.","tar xzf pobrane/archiwum.tar.gz","cat paczka/wewnatrz.txt","<code>tar xzf pobrane/archiwum.tar.gz</code> i <code>cat paczka/wewnatrz.txt</code>")]],
["Sumy kontrolne","Producent publikuje skrót pliku. Liczysz go u siebie i porównujesz. Różnica oznacza uszkodzenie lub podmianę.","sha256sum pobrane/instalator1.bin",[
 T("Które polecenie liczy sumę SHA-256 pliku?","sha256sum","Nazwa zawiera algorytm i sum.","Zaczyna się od sha.","sha256sum"),
 T("Czy plik <code>instalator1.bin</code> ma sumę zgodną z <code>instalator1.sha256</code>? (tak/nie)","tak","Skróty są identyczne.","Policz sha256sum i porównaj z plikiem.","Porównaj ciągi znaków.","tak"),
 T("Czy plik <code>instalator2.bin</code> ma sumę zgodną z <code>instalator2.sha256</code>? (tak/nie)","nie","Plik ma inną zawartość, więc inny skrót.","Policz sha256sum i porównaj.","Odpowiedź ma trzy litery.","nie"),
 T("Co oznacza niezgodność sumy pobranego instalatora? Napisz: uszkodzony lub podmieniony, albo oba.",["oba","uszkodzony lub podmieniony","uszkodzony","podmieniony"],"Nie wolno go uruchamiać, dopóki nie pobierzesz go ponownie z zaufanego źródła.","Pomyśl o dwóch możliwych przyczynach.","Oba.")]]]);

POKOJ2("linux-hartowanie","Hartowanie serwera: przegląd konfiguracji","Zaawansowany",40,"Znajdź niebezpieczne ustawienia w wymyślonej konfiguracji serwera i pliki z nadmiernymi prawami.",
["sshd_config","sudoers","audyt praw plików (find -perm)"],
`H=/home/uczen
mkdir -p $H/serwer/etc $H/serwer/dane
cat > $H/serwer/etc/sshd_config <<'KONIEC'
Port 22
PermitRootLogin yes
PasswordAuthentication yes
PermitEmptyPasswords yes
X11Forwarding no
KONIEC
cat > $H/serwer/etc/sudoers <<'KONIEC'
root ALL=(ALL) ALL
deploy ALL=(ALL) NOPASSWD: ALL
KONIEC
echo "zwykly plik" > $H/serwer/dane/a.txt; chmod 644 $H/serwer/dane/a.txt
echo "zwykly plik" > $H/serwer/dane/b.txt; chmod 600 $H/serwer/dane/b.txt
echo "kopia: FLAGA{prawa_777_to_blad}" > $H/serwer/dane/kopia-hasel.txt; chmod 777 $H/serwer/dane/kopia-hasel.txt
echo "stary" > $H/serwer/dane/stary.cfg; chmod 666 $H/serwer/dane/stary.cfg`,
[["Konfiguracja SSH","Plik <code>sshd_config</code> steruje serwerem SSH. Niektóre ustawienia mocno osłabiają bezpieczeństwo.","cat serwer/etc/sshd_config",[
 T("Która opcja sshd_config zezwala na logowanie bezpośrednio na konto roota?","PermitRootLogin","PermitRootLogin yes to ryzykowne ustawienie.","Zaczyna się od Permit.","PermitRootLogin"),
 T("Ile ustawień w pliku <code>serwer/etc/sshd_config</code> ma wartość yes?","3","PermitRootLogin, PasswordAuthentication i PermitEmptyPasswords.","grep -c yes","Nie licz X11Forwarding no.","3"),
 T("Czy zezwolenie na puste hasła (<code>PermitEmptyPasswords yes</code>) jest bezpieczne? (tak/nie)","nie","To otwiera dostęp bez żadnego uwierzytelnienia.","Pomyśl o koncie bez hasła.","nie")]],
["Uprawnienia sudo","Reguła <code>NOPASSWD: ALL</code> pozwala użytkownikowi wykonać dowolne polecenie jako root bez hasła. Zwykle lepiej wskazać konkretne polecenia.","cat serwer/etc/sudoers",[
 T("Który użytkownik w pliku <code>serwer/etc/sudoers</code> ma uprawnienia bez hasła?","deploy","Linia deploy ALL=(ALL) NOPASSWD: ALL.","grep NOPASSWD serwer/etc/sudoers","Szukaj słowa NOPASSWD.","deploy"),
 T("Jaka zasada bezpieczeństwa mówi, że konto ma mieć tylko potrzebne uprawnienia?",["najmniejszych uprawnień","zasada najmniejszych uprawnień","least privilege"],"Zasada najmniejszych uprawnień ogranicza skutki przejęcia konta.","Chodzi o minimalne uprawnienia.","Najmniejszych uprawnień.")]],
["Audyt praw plików","Pliki zapisywalne dla wszystkich (prawo zapisu w ostatniej trójce) pozwalają każdemu użytkownikowi je zmienić. Znajdziesz je poleceniem <code>find katalog -type f -perm -002</code>.","find serwer/dane -type f -perm -002",[
 T("Ile plików w <code>serwer/dane</code> jest zapisywalnych dla wszystkich?","2","kopia-hasel.txt (777) i stary.cfg (666).","find serwer/dane -type f -perm -002 | wc -l","Szukaj praw zapisu dla innych.","2"),
 F("Jaka flaga jest w pliku z prawami 777 w <code>serwer/dane</code>?","FLAGA{prawa_777_to_blad}","Najpierw znajdź plik z prawami 777, potem go przeczytaj.","ls -l serwer/dane","cat serwer/dane/kopia-hasel.txt","<code>cat serwer/dane/kopia-hasel.txt</code>"),
 T("Jakim poleceniem odbierzesz prawo zapisu wszystkim poza właścicielem (jedno słowo)?","chmod","chmod go-w plik.","Do zmiany praw.","chmod")]]]);
