"use strict";
// Fala 2 pokoi Linuksa. Wszystkie dane są wymyślone (adresy z zakresów dokumentacyjnych, klucze nieprawdziwe).
POKOJ2("linux-skrypty","Skrypty powłoki","Średni",35,"Pierwsze skrypty: shebang, argumenty, pętla, kod wyjścia.",
["#!/bin/sh i uruchamianie","argumenty $1 $2","pętla for i kod wyjścia $?"],
`H=/home/uczen
mkdir -p $H/skrypty
cat > $H/skrypty/suma.sh <<'KONIEC'
#!/bin/sh
echo $(( $1 + $2 ))
KONIEC
cat > $H/skrypty/liczy.sh <<'KONIEC'
#!/bin/sh
for i in $(seq 1 7); do
  echo "krok $i"
done
KONIEC
cat > $H/skrypty/klucz.sh <<'KONIEC'
#!/bin/sh
if [ -f /home/uczen/.klucz ]; then
  cat /home/uczen/.klucz
else
  echo "brak klucza"
fi
KONIEC
echo "FLAGA{skrypt_czyta_pliki}" > $H/.klucz
chmod 755 $H/skrypty/*.sh`,
[["Argumenty","Skrypt dostaje argumenty w zmiennych <code>$1</code>, <code>$2</code>. Pierwsza linia <code>#!/bin/sh</code> (shebang) mówi, jakim programem uruchomić plik.","cat skrypty/suma.sh; sh skrypty/suma.sh 20 22",[
 T("Jak nazywa się pierwsza linia skryptu zaczynająca się od <code>#!</code>?",["shebang","she-bang"],"Shebang wskazuje interpreter.","Nazwa pochodzi od znaków # i !.","shebang"),
 T("Co wypisze <code>sh skrypty/suma.sh 20 22</code>?","42","Skrypt dodaje dwa pierwsze argumenty.","Uruchom skrypt.","20 + 22","42"),
 T("Która zmienna zawiera pierwszy argument skryptu?",["$1","1"],"$1 to pierwszy argument, $2 drugi.","Znak dolara i cyfra.","$1"),
 T("Którym poleceniem nadasz skryptowi prawo do uruchamiania (jedno słowo)?","chmod","chmod +x skrypt.sh","Polecenie od uprawnień.","chmod")]],
["Pętle","Pętla <code>for</code> powtarza polecenia dla każdego elementu listy. Warto najpierw przeczytać skrypt, a dopiero potem go uruchamiać.","cat skrypty/liczy.sh; sh skrypty/liczy.sh | wc -l",[
 T("Ile linii wypisze <code>sh skrypty/liczy.sh</code>?","7","Pętla przechodzi liczby od 1 do 7.","Uruchom skrypt i policz linie wc -l.","sh skrypty/liczy.sh | wc -l","7"),
 T("Jakie słowo kończy pętlę <code>for</code> w powłoce?","done","Pętla for ... do ... done.","Cztery litery.","done"),
 F("Jaką flagę wypisuje skrypt <code>skrypty/klucz.sh</code>?","FLAGA{skrypt_czyta_pliki}","Skrypt wypisuje zawartość ukrytego pliku .klucz.","Uruchom: sh skrypty/klucz.sh","Najpierw przeczytaj skrypt cat.","<code>sh skrypty/klucz.sh</code>")]],
["Kod wyjścia","Każde polecenie kończy się kodem: 0 oznacza sukces, inna wartość błąd. Ostatni kod jest w zmiennej <code>$?</code>.","ls /nie-ma-takiego; echo $?",[
 T("Jaki kod wyjścia oznacza sukces?","0","Zero to sukces, wszystko inne to błąd.","Najmniejsza liczba naturalna.","0"),
 T("Która zmienna przechowuje kod wyjścia ostatniego polecenia?",["$?","?"],"Zmienna $? jest ustawiana po każdym poleceniu.","Znak dolara i znak zapytania.","$?"),
 T("Jaki kod wyjścia zwraca <code>ls /nie-ma-takiego</code> w tej maszynie (liczba)?","1","BusyBox zwraca 1 przy błędzie.","Wykonaj: ls /nie-ma-takiego; echo $?","1")]]]);

POKOJ2("linux-suid","Specjalne prawa: SUID, SGID, sticky","Zaawansowany",35,"Audyt plików z bitami specjalnymi w wymyślonym katalogu /srv/audyt (poza Twoim katalogiem domowym, bo chown zdejmuje bity SUID i SGID).",
["SUID (4000)","SGID (2000)","sticky bit (1000)"],
`mkdir -p /srv/audyt/tmp-dzielony
echo "program pomocniczy" > /srv/audyt/pomoc-a; chmod 755 /srv/audyt/pomoc-a
echo "narzedzie z SUID. FLAGA{suid_to_powaga}" > /srv/audyt/narzedzie-b; chmod 4755 /srv/audyt/narzedzie-b
echo "wspolne" > /srv/audyt/grupa-c; chmod 2755 /srv/audyt/grupa-c
echo "kopia" > /srv/audyt/kopia-d; chmod 6755 /srv/audyt/kopia-d
chmod 1777 /srv/audyt/tmp-dzielony`,
[["Rozpoznawanie","W wyniku <code>ls -l</code> bit SUID widać jako <code>s</code> na miejscu x właściciela, SGID jako <code>s</code> u grupy, sticky jako <code>t</code> na końcu. W zapisie ósemkowym to 4000, 2000 i 1000.","ls -l /srv/audyt",[
 T("Jaka litera pojawia się zamiast x w prawach właściciela pliku z SUID?","s","Zapis rwsr-xr-x.","Pierwsza litera angielskiego słowa set.","s"),
 T("Jaką liczbą ósemkową zapisuje się bit SUID?","4000","SUID to 4000, SGID 2000, sticky 1000.","Cztery tysiące.","4000"),
 T("Jaką literą ls -l oznacza sticky bit na katalogu?","t","Zapis rwxrwxrwt.","Ostatnia pozycja praw.","t"),
 T("Co robi sticky bit na katalogu współdzielonym, takim jak /tmp? Napisz jedno słowo: usuwać lub czytać?",["usuwać","usuwac"],"Pliki może usunąć tylko ich właściciel (lub właściciel katalogu), mimo że wszyscy mają zapis.","Chodzi o ochronę cudzych plików.","usuwać")]],
["Audyt","Atakujący (i obrońca) szuka plików SUID, bo działają z prawami właściciela, na przykład roota. Znajdziesz je poleceniem <code>find katalog -perm -4000</code>.","find /srv/audyt -type f -perm -4000",[
 T("Ile plików w katalogu <code>/srv/audyt</code> ma ustawiony bit SUID?","2","narzedzie-b (4755) i kopia-d (6755).","find /srv/audyt -type f -perm -4000 | wc -l","Policz plik 6755, ma też SUID.","2"),
 T("Ile plików w <code>/srv/audyt</code> ma ustawiony bit SGID?","2","grupa-c (2755) i kopia-d (6755).","find /srv/audyt -type f -perm -2000 | wc -l","Plik 6755 ma oba bity.","2"),
 F("Jaka flaga jest w pliku SUID <code>/srv/audyt/narzedzie-b</code>?","FLAGA{suid_to_powaga}","Najpierw znajdź plik, potem go przeczytaj.","find /srv/audyt -perm -4000","cat /srv/audyt/narzedzie-b","<code>cat /srv/audyt/narzedzie-b</code>"),
 T("Czy plik SUID należący do roota z błędem w kodzie może pozwolić na podniesienie uprawnień? (tak/nie)","tak","Błąd w programie SUID wykonuje się z prawami właściciela.","Pomyśl, z czyimi prawami działa program.","tak"),
 T("Jakim poleceniem usuniesz bit SUID z pliku? Podaj polecenie <code>chmod</code> z opcją (pierwsze dwa elementy: chmod u-s).",["chmod u-s","chmod -s","chmod u-s plik"],"Opcja u-s zdejmuje bit SUID.","u oznacza właściciela, s bit specjalny.","chmod u-s")]]]);

POKOJ2("linux-auth-log","Dziennik uwierzytelniania SSH","Średni",35,"Zbadaj wymyślony fragment auth.log: kto próbował się dostać i kto się dostał.",
["format wpisu sshd","zliczanie nieudanych prób","rozróżnianie sukcesu od ataku"],
`H=/home/uczen
mkdir -p $H/dziennik
cat > $H/dziennik/auth.log <<'KONIEC'
Dec 17 03:00:00 serwer sshd[2100]: Accepted password for root from 192.0.2.44 port 40000 ssh2
Dec 17 03:07:13 serwer sshd[2101]: Failed password for deploy from 198.51.100.23 port 40017 ssh2
Dec 17 03:14:26 serwer sshd[2102]: Failed password for test from 198.51.100.77 port 40034 ssh2
Dec 17 03:21:39 serwer sshd[2103]: Failed password for root from 198.51.100.23 port 40051 ssh2
Dec 17 03:28:52 serwer sshd[2104]: Failed password for deploy from 198.51.100.77 port 40068 ssh2
Dec 17 03:35:05 serwer sshd[2105]: Accepted password for uczen from 192.0.2.44 port 40085 ssh2
Dec 17 03:42:18 serwer sshd[2106]: Failed password for uczen from 198.51.100.23 port 40102 ssh2
Dec 17 03:49:31 serwer sshd[2107]: Failed password for uczen from 198.51.100.77 port 40119 ssh2
Dec 17 03:56:44 serwer sshd[2108]: Failed password for root from 198.51.100.77 port 40136 ssh2
Dec 17 03:03:57 serwer sshd[2109]: Failed password for deploy from 198.51.100.77 port 40153 ssh2
Dec 17 04:10:10 serwer sshd[2110]: Accepted password for admin from 192.0.2.44 port 40170 ssh2
Dec 17 04:17:23 serwer sshd[2111]: Failed password for oracle from 198.51.100.77 port 40187 ssh2
Dec 17 04:24:36 serwer sshd[2112]: Failed password for root from 203.0.113.9 port 40204 ssh2
Dec 17 04:31:49 serwer sshd[2113]: Failed password for root from 198.51.100.23 port 40221 ssh2
Dec 17 04:38:02 serwer sshd[2114]: Failed password for root from 198.51.100.23 port 40238 ssh2
Dec 17 04:45:15 serwer sshd[2115]: Accepted password for deploy from 192.0.2.44 port 40255 ssh2
Dec 17 04:52:28 serwer sshd[2116]: Failed password for oracle from 198.51.100.77 port 40272 ssh2
Dec 17 04:59:41 serwer sshd[2117]: Failed password for root from 203.0.113.9 port 40289 ssh2
Dec 17 04:06:54 serwer sshd[2118]: Failed password for uczen from 203.0.113.9 port 40306 ssh2
Dec 17 04:13:07 serwer sshd[2119]: Failed password for deploy from 198.51.100.23 port 40323 ssh2
Dec 17 05:20:20 serwer sshd[2120]: Failed password for FLAGA{auth_log_nie_klamie} from 198.51.100.23 port 40340 ssh2
Dec 17 05:27:33 serwer sshd[2121]: Accepted password for test from 192.0.2.44 port 40357 ssh2
Dec 17 05:34:46 serwer sshd[2122]: Failed password for admin from 198.51.100.77 port 40374 ssh2
Dec 17 05:41:59 serwer sshd[2123]: Failed password for uczen from 198.51.100.77 port 40391 ssh2
Dec 17 05:48:12 serwer sshd[2124]: Failed password for deploy from 198.51.100.23 port 40408 ssh2
Dec 17 05:55:25 serwer sshd[2125]: Failed password for oracle from 198.51.100.77 port 40425 ssh2
Dec 17 05:02:38 serwer sshd[2126]: Accepted password for test from 192.0.2.44 port 40442 ssh2
KONIEC`,
[["Przegląd","Wpis wygląda tak: czas, nazwa maszyny, proces (sshd), wynik (<code>Failed password</code> albo <code>Accepted password</code>), użytkownik, adres i port.","head -n 3 dziennik/auth.log; wc -l dziennik/auth.log",[
 T("Ile wpisów jest w <code>dziennik/auth.log</code>?","27","Policz linie.","wc -l dziennik/auth.log","27"),
 T("Ile razy logowanie zakończyło się niepowodzeniem (Failed password)?","21","grep -c 'Failed password'","Szukaj wpisów z Failed.","21"),
 T("Ile razy logowanie zakończyło się sukcesem (Accepted password)?","6","grep -c 'Accepted password'","Szukaj wpisów z Accepted.","6")]],
["Kto atakuje","Atak siłowy to wiele nieudanych prób z jednego adresu. Wystarczy policzyć adresy w nieudanych wpisach.","grep Failed dziennik/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -rn",[
 T("Który adres IP ma najwięcej nieudanych prób?","198.51.100.77","Ma ich 10.","grep Failed ... | awk '{print $(NF-3)}' | sort | uniq -c | sort -rn","W każdym wpisie adres jest czwartym polem od końca.","198.51.100.77"),
 T("Ile nieudanych prób wykonał ten adres?","10","To najwyższy wynik w zestawieniu.","Policz uniq -c.","10"),
 T("Ile różnych adresów IP występuje w dzienniku?","4","Trzy adresy atakujące i jeden z sukcesami.","awk '{print $(NF-3)}' | sort -u | wc -l","Adres to czwarte pole od końca.","4"),
 T("Ile nieudanych prób dotyczyło konta root?","6","grep 'Failed password for root'","Szukaj Failed password for root.","6")]],
["Odnajdywanie","Nazwy użytkowników w nieudanych próbach to słowniki z internetu. Czasem w takim polu ląduje coś nietypowego, więc warto przejrzeć listę nazw.","grep FLAGA dziennik/auth.log",[
 F("Jaka flaga kryje się w nazwie użytkownika jednej z prób?","FLAGA{auth_log_nie_klamie}","Atakujący może wpisać dowolny tekst jako nazwę użytkownika.","Użyj grep FLAGA.","grep FLAGA dziennik/auth.log","<code>grep FLAGA dziennik/auth.log</code>"),
 T("Z którego adresu IP pochodziły wszystkie udane logowania?","192.0.2.44","To jedyny adres z Accepted.","grep Accepted dziennik/auth.log","Spójrz na adres w każdym wpisie.","192.0.2.44")]]]);

POKOJ2("linux-ssh-klucze","SSH: klucze i konfiguracja","Średni",30,"Przejrzyj wymyślone pliki konfiguracji SSH i listę autoryzowanych kluczy. Bez sieci, tylko pliki.",
["authorized_keys","prawa do katalogu .ssh","komentarz w kluczu"],
`H=/home/uczen
mkdir -p $H/ssh-lab/.ssh
cat > $H/ssh-lab/.ssh/authorized_keys <<'KONIEC'
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIFAKEKEYFAKEKEYFAKEKEYFAKEKEYFAKEKEYFAKEKEY0001 anna@laptop
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIFAKEKEYFAKEKEYFAKEKEYFAKEKEYFAKEKEYFAKEKEY0002 jan@stacja
ssh-rsa AAAAB3NzaC1yc2EFAKEKEYFAKEKEYFAKEKEYFAKEKEYFAKEKEYFAKEKEYFAKEKEY0003 FLAGA{klucz_ma_komentarz}
KONIEC
chmod 600 $H/ssh-lab/.ssh/authorized_keys
chmod 755 $H/ssh-lab/.ssh
cat > $H/ssh-lab/config <<'KONIEC'
Host serwer-testowy
  HostName 192.0.2.10
  User uczen
  Port 2222
  IdentityFile ~/.ssh/id_ed25519
Host *
  ServerAliveInterval 60
KONIEC`,
[["Klucze","Plik <code>authorized_keys</code> wymienia klucze publiczne, którym wolno zalogować się na konto. Każda linia to typ klucza, sam klucz i komentarz.","cat ssh-lab/.ssh/authorized_keys",[
 T("Ile kluczy jest w pliku <code>ssh-lab/.ssh/authorized_keys</code>?","3","Trzy linie, trzy klucze.","wc -l ssh-lab/.ssh/authorized_keys","3"),
 T("Ile kluczy jest typu ed25519?","2","grep -c ed25519","Policz linie z ed25519.","2"),
 F("Jaki komentarz ma klucz typu ssh-rsa?","FLAGA{klucz_ma_komentarz}","Komentarz to ostatnie pole linii.","grep ssh-rsa ssh-lab/.ssh/authorized_keys","Ostatnie słowo w linii.","<code>grep ssh-rsa ssh-lab/.ssh/authorized_keys</code>"),
 T("Czy komentarz w kluczu jest weryfikowany przez serwer? (tak/nie)","nie","To tylko opis, każdy może go zmienić.","Do czego służy komentarz?","nie")]],
["Konfiguracja","Plik <code>config</code> klienta skraca polecenia. Port, użytkownik i klucz można ustawić raz.","cat ssh-lab/config",[
 T("Jaki port ma host <code>serwer-testowy</code>?","2222","Pole Port.","grep Port ssh-lab/config","2222"),
 T("Jaki adres IP ma host <code>serwer-testowy</code>?","192.0.2.10","Pole HostName.","grep HostName ssh-lab/config","192.0.2.10"),
 T("Jakie prawa (liczba ósemkowa) powinien mieć plik <code>authorized_keys</code>?","600","Tylko właściciel czyta i zapisuje.","Plik prywatny.","600"),
 T("Czy klucz prywatny (id_ed25519) można wysłać mailem? (tak/nie)","nie","Klucz prywatny to tajemnica, w przeciwieństwie do publicznego.","Komu można go ujawnić?","nie")]]]);

POKOJ2("linux-dns-hosts","Pliki /etc/hosts i resolv.conf","Średni",25,"Jak system zamienia nazwy na adresy i jak plik hosts może być użyty do oszustwa.",
["/etc/hosts","resolv.conf","podejrzane wpisy"],
`H=/home/uczen
mkdir -p $H/siec-etc
cat > $H/siec-etc/hosts <<'KONIEC'
127.0.0.1   localhost
192.0.2.10  serwer-testowy
192.0.2.66  bank.przyklad.test
192.0.2.20  wiki.przyklad.test
# FLAGA{hosts_przed_dns}
KONIEC
cat > $H/siec-etc/resolv.conf <<'KONIEC'
nameserver 192.0.2.53
nameserver 192.0.2.54
search przyklad.test
KONIEC`,
[["Plik hosts","System najpierw zagląda do <code>/etc/hosts</code>, a dopiero potem pyta DNS. Wpis w hosts wygrywa z prawdziwym DNS.","cat siec-etc/hosts",[
 T("Który adres ma nazwa <code>serwer-testowy</code>?","192.0.2.10","Pierwsza kolumna wpisu.","grep serwer-testowy siec-etc/hosts","192.0.2.10"),
 T("Który wpis w hosts jest najbardziej podejrzany, jeśli bank naprawdę ma inny adres?","bank.przyklad.test","Podmiana adresu banku przekierowuje do fałszywej strony.","Który wpis udaje usługę finansową?","bank.przyklad.test"),
 F("Jaka flaga jest w komentarzu pliku hosts?","FLAGA{hosts_przed_dns}","Komentarz zaczyna się od #.","cat pliku","grep FLAGA siec-etc/hosts","<code>grep FLAGA siec-etc/hosts</code>"),
 T("Który wpis w hosts jest zawsze oczekiwany jako adres lokalny dla localhost?","127.0.0.1","Pętla zwrotna.","Zaczyna się od 127.","127.0.0.1")]],
["Resolver","W <code>resolv.conf</code> są serwery DNS (<code>nameserver</code>) i domena wyszukiwania (<code>search</code>).","cat siec-etc/resolv.conf",[
 T("Ile serwerów DNS jest w <code>siec-etc/resolv.conf</code>?","2","grep -c nameserver","Policz linie nameserver.","2"),
 T("Jaka domena jest ustawiona w polu search?","przyklad.test","Ostatnie pole linii search.","grep search siec-etc/resolv.conf","przyklad.test"),
 T("Co zrobi atakujący, jeśli ustawi własny nameserver w resolv.conf? Napisz jedno słowo: przekieruje czy zaszyfruje?",["przekieruje","przekieruje ruch"],"Własny serwer DNS może zwracać fałszywe adresy.","Kto odpowiada na pytania o adresy?","przekieruje")]]]);

POKOJ2("linux-forensyka-czas","Forensics: oś czasu plików","Zaawansowany",35,"Odtwórz kolejność zdarzeń z czasów modyfikacji plików w wymyślonym incydencie.",
["ls -lt i stat","find -newer","oś czasu zdarzeń"],
`H=/home/uczen
NOW=$(date +"%Y-%m-%d %H:%M:%S")
mkdir -p $H/incydent
cd $H/incydent
date -s "2026-12-01 09:00:00" >/dev/null; echo "raport poczatkowy" > raport.txt
date -s "2026-12-01 09:30:00" >/dev/null; echo "dane" > dane.csv
date -s "2026-12-02 11:00:00" >/dev/null; echo "log usera" > uzytkownik.log
date -s "2026-12-03 03:14:00" >/dev/null; echo "ZAGADKA: FLAGA{kolejnosc_ma_znaczenie}" > nocna-zmiana.txt
date -s "2026-12-03 03:20:00" >/dev/null; echo "nowy skrypt" > narzedzie.sh
date -s "2026-12-03 09:00:00" >/dev/null; echo "konfiguracja" > konfig.ini
date -s "$NOW" >/dev/null`,
[["Kolejność","<code>ls -lt</code> sortuje pliki od najnowszego, <code>ls -ltr</code> od najstarszego. <code>stat plik</code> pokazuje dokładne czasy.","ls -lt incydent",[
 T("Który plik w <code>incydent</code> jest najnowszy?","konfig.ini","Ma czas 3 grudnia 09:00.","ls -t incydent | head -1","Najwyższy czas modyfikacji.","konfig.ini"),
 T("Który plik w <code>incydent</code> jest najstarszy?","raport.txt","Ma czas 1 grudnia 09:00.","ls -tr incydent | head -1","Najniższy czas modyfikacji.","raport.txt"),
 T("Który plik zmieniono o 03:14 w nocy?","nocna-zmiana.txt","Pracownicy rzadko pracują o tej porze.","ls -l incydent","Szukaj godziny 03:14.","nocna-zmiana.txt")]],
["Co zmieniono po raporcie","Polecenie <code>find katalog -newer plik</code> pokazuje pliki zmodyfikowane później niż wskazany plik.","find incydent -newer incydent/raport.txt",[
 T("Ile plików zmodyfikowano później niż <code>raport.txt</code>?","5","Wszystkie pozostałe pliki są nowsze.","find incydent -type f -newer incydent/raport.txt | wc -l","Nie licz samego raport.txt.","5"),
 T("Ile plików zmodyfikowano później niż <code>uzytkownik.log</code>?","3","nocna-zmiana.txt, narzedzie.sh, konfig.ini.","find incydent -type f -newer incydent/uzytkownik.log | wc -l","Policz pliki od 2 grudnia po 11:00.","3"),
 F("Jaka flaga jest w pliku zmienionym o 03:14?","FLAGA{kolejnosc_ma_znaczenie}","Czas modyfikacji wskazuje podejrzany plik.","Przeczytaj plik zmieniony o 03:14.","cat incydent/nocna-zmiana.txt","<code>cat incydent/nocna-zmiana.txt</code>"),
 T("Który plik zmieniono sześć minut po nocnym pliku (03:20)?","narzedzie.sh","Skrypt pojawił się tuż po notatce.","ls -l incydent | grep 03:20","Szukaj godziny 03:20.","narzedzie.sh"),
 T("Czy czas modyfikacji pliku można sfałszować? (tak/nie)","tak","Atakujący mogą fałszować znaczniki czasu (na przykład poleceniem touch), więc to tylko jeden z dowodów.","Pomyśl, czy ktoś z uprawnieniami może zmienić zapis czasu.","tak")]]]);
