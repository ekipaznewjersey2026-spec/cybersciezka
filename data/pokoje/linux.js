"use strict";
POKOJ2("linux-uprawnienia","Uprawnienia do plików","Początkujący",30,"Czytaj i zmieniaj prawa dostępu w Linuksie.",
["ls -l: odczyt uprawnień","chmod: zmiana uprawnień","prawa właściciela, grupy i pozostałych"],
`H=/home/uczen
mkdir -p $H/praca
echo "FLAGA{odzyskany_odczyt}" > $H/praca/tajne.txt; chmod 000 $H/praca/tajne.txt
printf '#!/bin/sh\\necho "FLAGA{teraz_sie_uruchamia}"\\n' > $H/praca/start.sh; chmod 644 $H/praca/start.sh
echo "notatka" > $H/praca/publiczny.txt; chmod 666 $H/praca/publiczny.txt`,
[["Jak czytać ls -l","<code>ls -l</code> pokazuje na początku linii dziesięć znaków. Pierwszy to typ (<code>-</code> plik, <code>d</code> katalog), potem po trzy litery dla właściciela, grupy i pozostałych: <code>r</code> czytanie, <code>w</code> zapis, <code>x</code> uruchamianie.","cd praca\nls -l",[
 T("Która litera oznacza prawo do czytania?","r","r od angielskiego „read”.","Trzy litery to r, w, x.","Od słowa read."),
 T("Kto ma prawo zapisu w <code>-rw-r--r--</code>: właściciel, grupa czy pozostali?",["właściciel","wlasciciel","tylko właściciel"],"Litera w jest tylko w pierwszej trójce.","Podziel napis na trójki.","Pierwsza trójka to właściciel.")]],
["Liczby w chmod","Prawa można zapisać cyframi: r=4, w=2, x=1. Trzy cyfry to właściciel, grupa i pozostali. Na przykład <code>640</code> to <code>rw-r-----</code>.","chmod 640 plik",[
 T("Jaką cyfrą zapisuje się samo <code>rw-</code>?","6","4 + 2 = 6.","Zsumuj r i w.","r=4, w=2."),
 T("Jaki zapis liczbowy daje <code>rwxr-xr-x</code>?","755","rwx=7, r-x=5, r-x=5.","Policz każdą trójkę osobno.","7, potem dwie takie same cyfry.")]],
["Odzyskaj dostęp","Plik <code>tajne.txt</code> nie ma żadnych praw, ale należy do Ciebie, więc możesz je nadać.","chmod u+r NAZWA",[
 F("Jaka flaga jest w tajne.txt?","FLAGA{odzyskany_odczyt}","Właściciel może zmieniać prawa swojego pliku.","Najpierw sprawdź prawa przez ls -l.","Nadaj sobie odczyt.","<code>chmod u+r tajne.txt</code> i <code>cat tajne.txt</code>")]],
["Uruchom skrypt","Skrypt bez prawa <code>x</code> nie uruchomi się jako <code>./nazwa</code>.","./start.sh",[
 F("Co wypisze start.sh po nadaniu mu prawa wykonywania?","FLAGA{teraz_sie_uruchamia}","Prawo x pozwala uruchomić plik.","Brakuje jednej litery.","Użyj chmod +x.","<code>chmod +x start.sh</code> i <code>./start.sh</code>"),
 T("Czy plik z prawami <code>666</code> mogą zmieniać wszyscy? (tak/nie)","tak","Ostatnia cyfra 6 to odczyt i zapis dla pozostałych. To zwykle błąd.","Rozłóż 6 na 4 i 2.","2 to zapis.")]]]);

POKOJ2("linux-procesy","Procesy: znajdź intruza","Średni",30,"Zobacz, co działa w systemie, i zatrzymaj podejrzany proces.",
["ps: lista procesów","PID i kill","/proc: szczegóły procesu"],
`mkdir -p /tmp/.ukryte /etc/uslugi
printf '#!/bin/sh\\n# FLAGA{proces_zdemaskowany}\\nwhile true; do sleep 5; done\\n' > /tmp/.ukryte/kopacz.sh; chmod 755 /tmp/.ukryte/kopacz.sh
su -p uczen -c 'setsid sh /tmp/.ukryte/kopacz.sh >/dev/null 2>&1 &'
printf 'nazwa=kopia-zapasowa\\nstatus=wylaczona\\n# FLAGA{usluga_w_pliku}\\n' > /etc/uslugi/kopia.conf`,
[["Co to jest proces","Proces to działający program. Każdy ma numer PID. <code>ps</code> wypisuje procesy z właścicielem i poleceniem.","ps",[
 T("Jak nazywa się numer procesu (skrót)?","pid","PID to Process ID.","Trzy litery.","Process ID."),
 T("Które polecenie wypisuje procesy?","ps","ps to skrót od process status.","Dwie litery.","Spójrz na przykład.")]],
["Znajdź intruza","Jeden proces uruchamia skrypt z ukrytego katalogu w <code>/tmp</code>. Znajdź go i przeczytaj jego kod.","ps | grep sh",[
 T("Jak nazywa się podejrzany skrypt?",["kopacz.sh","kopacz"],"Programy z ukrytych katalogów w /tmp to częsty sygnał ostrzegawczy.","Przejrzyj kolumnę z poleceniami.","Ścieżka zaczyna się od /tmp/."),
 F("Jaka flaga jest w kodzie tego skryptu?","FLAGA{proces_zdemaskowany}","Skrypt można przeczytać jak zwykły plik.","Ścieżkę widzisz w wyniku ps.","Użyj cat na tej ścieżce.","<code>cat /tmp/.ukryte/kopacz.sh</code>")]],
["Zatrzymaj proces","<code>kill PID</code> prosi proces o zakończenie (sygnał TERM). <code>kill -9 PID</code> kończy go bez pytania. Możesz kończyć tylko swoje procesy.","kill 123",[
 T("Które polecenie kończy proces o podanym PID?","kill","kill wysyła sygnał do procesu.","Po angielsku „zabij”.","Cztery litery."),
 T("Jaki numer ma sygnał, którego proces nie może zignorować?",["9","-9","sigkill"],"SIGKILL (9) zawsze kończy proces.","Jest w opisie zadania.","kill -?")]],
["Usługi","Usługa to program działający w tle. Jej ustawienia zwykle leżą w plikach w <code>/etc</code>.","ls /etc/uslugi",[
 F("Jaka flaga jest w konfiguracji usługi kopii zapasowej?","FLAGA{usluga_w_pliku}","Pliki konfiguracyjne to zwykły tekst.","Zajrzyj do /etc/uslugi.","Jest tam jeden plik.","<code>cat /etc/uslugi/kopia.conf</code>")]]]);

POKOJ2("linux-szukanie","Szukanie w plikach: find i grep","Początkujący",30,"Znajduj pliki i linie tekstu bez przeglądania wszystkiego ręcznie.",
["find: po nazwie i rozmiarze","grep -r, -i, -c","łączenie poleceń potokiem"],
`H=/home/uczen; mkdir -p $H/dane/a/b $H/dane/c
i=1; while [ $i -le 40 ]; do echo "wpis $i: nic ciekawego" > $H/dane/a/plik$i.txt; i=$((i+1)); done
echo "HASLO tymczasowe: FLAGA{grep_rekurencyjny}" > $H/dane/a/b/notes.md
dd if=/dev/zero of=$H/dane/c/duzy.bin bs=1024 count=200 2>/dev/null; echo "FLAGA{po_rozmiarze}" >> $H/dane/c/duzy.bin
printf 'blad: dysk\\nok\\nBlad: siec\\nok\\nBLAD: hasło\\n' > $H/dane/c/system.log`,
[["find po nazwie","<code>find KATALOG -name WZORZEC</code> szuka plików. Gwiazdkę bierz w cudzysłów.","find dane -name \"*.md\"",[
 T("Jaki przełącznik find szuka po nazwie?","-name","-name porównuje nazwę pliku.","Po angielsku „nazwa”.","Zaczyna się od minusa."),
 T("Jak nazywa się jedyny plik .md w katalogu dane?",["notes.md","notes"],"find przeszukuje też podkatalogi.","Użyj wzorca \"*.md\".","find dane -name \"*.md\"")]],
["grep w wielu plikach","<code>grep -r TEKST KATALOG</code> przeszukuje wszystkie pliki w środku.","grep -r HASLO dane",[
 F("Jaka flaga stoi przy słowie HASLO?","FLAGA{grep_rekurencyjny}","-r wchodzi w podkatalogi. Tak też znajduje się hasła zostawione w plikach.","Użyj grep z przełącznikiem rekurencji.","Szukany tekst to HASLO.","<code>grep -r HASLO dane</code>")]],
["Wielkość liter i liczenie","<code>-i</code> ignoruje wielkość liter, <code>-c</code> liczy pasujące linie.","grep -ic blad dane/c/system.log",[
 T("Ile linii w system.log zawiera słowo „blad” (bez względu na wielkość liter)?","3","-i łapie blad, Blad i BLAD.","Połącz -i oraz -c.","grep -ic blad dane/c/system.log")]],
["find po rozmiarze","<code>-size +100k</code> wybiera pliki większe niż 100 KiB.","find dane -size +100k",[
 T("Jak nazywa się plik większy niż 100 KiB?",["duzy.bin","duzy"],"Rozmiar to dobry trop przy szukaniu nietypowych plików.","Użyj -size.","find dane -size +100k"),
 F("Na końcu tego pliku jest flaga. Jaka?","FLAGA{po_rozmiarze}","tail pokazuje koniec pliku.","Nie używaj cat na całym pliku.","Jest polecenie pokazujące ostatnie linie.","<code>tail -n 1 dane/c/duzy.bin</code>")]]]);

POKOJ2("linux-potoki","Analiza logów","Średni",35,"Z setek wpisów wyciągnij, kto i jak się włamywał (dane zmyślone).",
["potok |","cut, sort, uniq -c","wniosek z logu logowań"],
`H=/home/uczen; L=$H/auth.log; : > $L
i=1; while [ $i -le 90 ]; do echo "Dec 17 02:$((10+i%40)) srv sshd: Failed password for root from 203.0.113.77" >> $L; i=$((i+1)); done
i=1; while [ $i -le 12 ]; do echo "Dec 17 09:$((10+i)) srv sshd: Failed password for anna from 198.51.100.4" >> $L; i=$((i+1)); done
echo "Dec 17 02:55 srv sshd: Accepted password for backup from 203.0.113.77" >> $L
echo "Dec 17 02:57 srv sudo: backup : COMMAND=/usr/sbin/useradd support2" >> $L
echo "Dec 17 09:30 srv sshd: Accepted password for anna from 198.51.100.4" >> $L`,
[["Policz","Znak <code>|</code> przekazuje wynik jednego polecenia do drugiego. <code>wc -l</code> liczy linie.","grep Failed auth.log | wc -l",[
 T("Ile jest nieudanych logowań?","102","90 na root i 12 na anna.","Filtruj słowo Failed i policz linie.","grep Failed auth.log | wc -l")]],
["Który adres","Ostatnie pole linii to adres. <code>awk '{print $NF}'</code> wypisuje ostatnie pole, <code>sort | uniq -c</code> liczy powtórzenia.","grep Failed auth.log | awk '{print $NF}' | sort | uniq -c",[
 T("Z którego adresu było najwięcej prób?","203.0.113.77","Seria prób na jedno konto to typowe zgadywanie haseł.","Użyj przykładu.","Zaczyna się od 203."),
 T("Które konto atakowano najczęściej?","root","Konto root jest częstym celem, bo istnieje w każdym Linuksie.","Przeczytaj linie z tego adresu.","To konto administratora.")]],
["Czy się udało","Po serii porażek szukaj słowa <code>Accepted</code> z tego samego adresu.","grep Accepted auth.log",[
 T("Na które konto atakujący się zalogował?","backup","Udane logowanie z adresu atakującego oznacza przejęcie konta.","Porównaj adresy przy Accepted.","Konto od kopii zapasowych."),
 T("Które konto należało do zwykłych pomyłek przy logowaniu z adresu 198.51.100.4?","anna","Kilkanaście prób i sukces z tego samego adresu w godzinach pracy wygląda na zapomniane hasło, ale warto to potwierdzić.","grep 198.51.100.4 auth.log","Cztery litery."),
 T("Jak nazywa się konto, które potem utworzył?","support2","Nowe konto to sposób na utrzymanie dostępu.","Poszukaj useradd.","grep useradd auth.log")]]]);
