"use strict";
// Polecenia dostępne w naszej maszynie wirtualnej (BusyBox). [polecenie, opis, poziom 1-5, 0 = bez karty "wpisz"]
window.FK_LINUX=[
["pwd","wypisuje bieżący katalog roboczy",1],["ls","wypisuje zawartość katalogu",1],["ls -l","wypisuje zawartość katalogu w długim formacie (prawa, właściciel, rozmiar, data)",1],["ls -la","wypisuje też ukryte pliki (zaczynające się od kropki) w długim formacie",1],
["cd","zmienia katalog roboczy",1],["cd ..","przechodzi do katalogu nadrzędnego",1],["mkdir","tworzy katalog",1],["mkdir -p","tworzy katalog razem z brakującymi katalogami nadrzędnymi",2],
["touch","tworzy pusty plik albo aktualizuje czas modyfikacji istniejącego",1],["cp","kopiuje plik lub katalog (katalog z opcją -r)",1],["mv","przenosi lub zmienia nazwę pliku",1],["rm","usuwa plik (bez kosza, nie da się cofnąć)",1],
["rm -r","usuwa katalog razem z zawartością",2],["cat","wypisuje zawartość pliku",1],["less","przegląda długi plik stroną po stronie (q kończy)",2],["head","wypisuje początek pliku (domyślnie 10 linii)",1],
["tail","wypisuje koniec pliku (domyślnie 10 linii)",1],["tail -f","śledzi plik na bieżąco i wypisuje nowe linie",3],["wc -l","zlicza linie",2],["echo","wypisuje podany tekst",1],
["grep","wyszukuje linie pasujące do wzorca",2],["grep -i","wyszukuje wzorzec bez rozróżniania wielkości liter",2],["grep -v","wypisuje linie, które NIE pasują do wzorca",2],["grep -r","wyszukuje wzorzec rekurencyjnie w katalogach",3],
["grep -c","zlicza pasujące linie zamiast je wypisywać",3],["find","wyszukuje pliki i katalogi według nazwy, typu, rozmiaru, czasu lub praw",2],["find -name","wyszukuje pliki po nazwie (można użyć gwiazdki)",2],["find -type f","ogranicza wyszukiwanie do zwykłych plików",3],
["sort","sortuje linie alfabetycznie",2],["sort -n","sortuje linie numerycznie",3],["sort -r","sortuje w odwrotnej kolejności",3],["uniq","usuwa sąsiadujące powtórzone linie (zwykle po sort)",2],
["uniq -c","zlicza powtórzenia sąsiadujących linii",3],["cut","wycina kolumny lub pola z linii",3],["tr","zamienia lub usuwa pojedyncze znaki",3],["sed","edytor strumieniowy, np. podmiana tekstu poleceniem s/stare/nowe/",4],
["awk","język do przetwarzania tekstu w polach, np. wypisanie wybranej kolumny",4],["xargs","buduje polecenie z wejścia, czyli przekazuje listę wyników jako argumenty",4],["tee","zapisuje wejście do pliku i jednocześnie wypisuje je na ekran",3],["diff","porównuje dwa pliki linia po linii",3],
["chmod","zmienia prawa dostępu do pliku",2],["chmod +x","nadaje prawo wykonywania",2],["chmod 600","ustawia odczyt i zapis tylko dla właściciela",3],["chown","zmienia właściciela pliku",3],
["id","wypisuje użytkownika, jego identyfikatory i grupy",2],["whoami","wypisuje nazwę bieżącego użytkownika",1],["su","przełącza na innego użytkownika",3],["ps","wypisuje działające procesy",2],
["top","pokazuje procesy na żywo wraz z zużyciem procesora i pamięci",2],["kill","wysyła sygnał do procesu (domyślnie prośbę o zakończenie)",2],["kill -9","wysyła sygnał SIGKILL, który natychmiast zabija proces",3],["pgrep","wyszukuje numery PID procesów po nazwie",3],
["env","wypisuje zmienne środowiskowe",2],["which","pokazuje, który plik zostanie uruchomiony dla danej nazwy polecenia",2],["ln -s","tworzy dowiązanie symboliczne",3],["stat","pokazuje szczegółowe informacje o pliku (prawa, czasy, rozmiar)",3],
["df","pokazuje wolne miejsce na zamontowanych systemach plików",2],["du","pokazuje, ile miejsca zajmują pliki lub katalogi",2],["free","pokazuje użycie pamięci",2],["uname -a","wypisuje informacje o jądrze i systemie",2],
["date","wypisuje bieżącą datę i godzinę",1],["tar","tworzy lub rozpakowuje archiwa",3],["gzip","kompresuje plik",3],["md5sum","liczy sumę kontrolną MD5 pliku (do sprawdzania zmian, nie do bezpieczeństwa)",3],
["sha256sum","liczy sumę kontrolną SHA-256 pliku",3],["base64","koduje lub dekoduje dane w base64 (to kodowanie, nie szyfrowanie)",3],["netstat","pokazuje połączenia sieciowe i porty nasłuchujące",3],["ip addr","pokazuje adresy IP interfejsów sieciowych",3],
["ping","sprawdza, czy host odpowiada (ICMP)",2],["crontab","edytuje lub wypisuje zadania okresowe użytkownika",3],["lsof","wypisuje otwarte pliki i gniazda sieciowe procesów",4],["strings","wypisuje czytelne ciągi znaków z pliku binarnego",4],
["xxd","wypisuje zawartość pliku w postaci szesnastkowej",4],["man","pokazuje stronę podręcznika polecenia",1,0],["history","wypisuje historię wpisanych poleceń",1]];
// Karty "co zobaczysz": [id, poziom, pytanie (z przykładowym wynikiem), odpowiedź]
window.FK_WYNIK=[
["perm1",2,"Widzisz w ls -l: -rw-r--r--. Kto może zapisywać do tego pliku?","Tylko właściciel (rw- w pierwszej trójce)."],
["perm2",2,"Co znaczy prawo 755?","rwxr-xr-x: właściciel czyta, zapisuje i wykonuje, reszta czyta i wykonuje."],
["perm3",3,"Co znaczy prawo 600?","rw-------: tylko właściciel czyta i zapisuje. Typowe dla kluczy prywatnych."],
["err1",1,"Błąd: Permission denied. Co zwykle oznacza?","Brak praw do pliku lub katalogu. Sprawdź ls -l i właściciela."],
["err2",1,"Błąd: No such file or directory. Co zwykle oznacza?","Podana ścieżka nie istnieje. Sprawdź pisownię, wielkość liter i katalog (pwd)."],
["err3",1,"Błąd: command not found. Co zwykle oznacza?","Powłoka nie zna takiego polecenia: literówka albo program nie jest w PATH."],
["pipe1",3,"Co robi: sort plik | uniq -c | sort -rn | head -3","Pokazuje trzy najczęściej powtarzające się linie pliku wraz z liczbą powtórzeń."],
["redir1",2,"Czym różni się > od >> ?","> nadpisuje plik, >> dopisuje na jego końcu."],
["redir2",3,"Co robi 2>/dev/null ?","Wyrzuca komunikaty błędów (strumień 2) do pustego urządzenia."],
["suid1",4,"Co oznacza litera s w prawach -rwsr-xr-x ?","Bit SUID: program uruchamia się z prawami właściciela pliku, a nie uruchamiającego. Ważny przy audycie uprawnień."],
["log1",3,"Wiele linii 'Failed password for' w logu logowań z tego samego adresu. Co to sugeruje?","Możliwe zgadywanie haseł (brute force). Sprawdź źródło, rozważ blokadę i uwierzytelnianie kluczem."],
["proc1",3,"Czym różni się kill od kill -9?","kill prosi proces o zakończenie (SIGTERM), a -9 zabija go natychmiast (SIGKILL) bez sprzątania."]];
