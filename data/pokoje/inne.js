"use strict";
POKOJ2("skrypty-1","Skrypty powłoki od podstaw","Początkujący",30,"Zapisz polecenia w pliku i uruchom je jednym ruchem.",
["zmienne i echo","warunek if","pętla for"],
`H=/home/uczen
printf '#!/bin/sh\\nimie=$1\\nif [ "$imie" = "sezam" ]; then\\n  echo "FLAGA{warunek_spelniony}"\\nelse\\n  echo "Podaj właściwe słowo"\\nfi\\n' > $H/brama.sh
printf '#!/bin/sh\\nfor i in 1 2 3 4 5; do suma=$((suma+i)); done\\necho "suma=$suma"\\n' > $H/petla.sh`,
[["Zmienne","Zmienną ustawiasz bez spacji: <code>a=5</code>. Jej wartość czytasz przez <code>$a</code>.","a=swiat\necho \"czesc $a\"",[
 T("Jak odczytać wartość zmiennej <code>a</code>?",["$a","${a}"],"Znak dolara podstawia wartość.","Potrzebny jest specjalny znak.","Znak dolara."),
 T("Które polecenie wypisuje tekst?","echo","echo wypisuje argumenty.","Cztery litery.","Jest w przykładzie.")]],
["Uruchamianie","Skrypt uruchomisz przez <code>sh plik.sh</code>. Argumenty są w <code>$1</code>, <code>$2</code>.","cat brama.sh\nsh brama.sh test",[
 T("Która zmienna zawiera pierwszy argument skryptu?",["$1","1"],"$1 to pierwszy argument.","Cyfra po znaku.","Dolar i jedynka."),
 F("Co wypisze brama.sh po podaniu właściwego słowa?","FLAGA{warunek_spelniony}","Warunek porównał argument z zapisanym słowem.","Przeczytaj kod skryptu.","Szukane słowo stoi w linii z if.","<code>sh brama.sh sezam</code>")]],
["Pętle","Pętla <code>for</code> powtarza polecenia dla każdego elementu listy.","sh petla.sh",[
 T("Jaką sumę wypisze petla.sh?",["15","suma=15"],"1+2+3+4+5 = 15.","Uruchom skrypt.","sh petla.sh"),
 T("Jakim słowem kończy się ciało pętli for w powłoce?","done","Pętla ma postać for ... do ... done.","Zajrzyj do petla.sh.","Po angielsku „zrobione”.")]]]);

POKOJ2("net-adresy","Adresy IP, porty i DNS","Początkujący",25,"Podstawy adresowania w sieci. Maszyna nie ma internetu, pracujesz na plikach.",
["adresy prywatne","typowe porty","co robi DNS"],
`H=/home/uczen
printf '22 ssh\\n25 smtp\\n53 dns\\n80 http\\n443 https\\n3389 rdp\\n' > $H/porty.txt
printf '192.168.1.1 router\\n192.168.1.20 drukarka\\n10.0.0.5 serwer-plikow\\n203.0.113.9 obcy\\n' > $H/siec.txt`,
[["Adres IP","Adres IPv4 to cztery liczby od 0 do 255. Zakresy <code>10.x.x.x</code>, <code>172.16–31.x.x</code> i <code>192.168.x.x</code> są prywatne: nie krążą po publicznym internecie.","cat siec.txt",[
 T("Jaka jest największa liczba w jednym polu adresu IPv4?","255","Jedno pole to 8 bitów, czyli 0–255.","8 bitów.","2 do potęgi 8 minus 1."),
 T("Który adres z siec.txt nie należy do zakresów prywatnych?","203.0.113.9","203.0.113.0/24 to zakres przeznaczony na przykłady.","Sprawdź początek każdego adresu.","Nie zaczyna się od 10 ani 192.168.")]],
["Porty","Port mówi, do której usługi trafia połączenie.","grep 443 porty.txt",[
 T("Na którym porcie działa zwykle HTTPS?","443","HTTP to 80, HTTPS to 443.","Zajrzyj do porty.txt.","Trzycyfrowy, zaczyna się od 4."),
 T("Jaka usługa zwykle używa portu 22?","ssh","SSH to bezpieczne logowanie zdalne.","grep 22 porty.txt","Trzy litery."),
 T("Który port ma zdalny pulpit Windows (RDP)?","3389","RDP wystawiony do internetu to częsty cel ataków.","Jest w pliku.","grep rdp porty.txt")]],
["DNS","DNS zamienia nazwy, np. example.com, na adresy IP.","grep 53 porty.txt",[
 T("Jak nazywa się system zamieniający nazwy na adresy?","dns","Domain Name System.","Trzy litery.","Port 53."),
 T("Jaki rekord DNS wskazuje adres IPv4?",["a","rekord a"],"Rekord A to IPv4, AAAA to IPv6.","Jedna litera.","Pierwsza litera alfabetu.")]]]);

POKOJ2("web-http","HTTP i ciasteczka","Początkujący",30,"Jak przeglądarka rozmawia z serwerem.",
["metody i kody odpowiedzi","nagłówki","flagi ciasteczek"],
`H=/home/uczen
printf 'POST /login HTTP/1.1\\nHost: sklep.example\\nContent-Type: application/x-www-form-urlencoded\\n\\nuser=ola&pass=Zima2026\\n' > $H/zadanie.txt
printf 'HTTP/1.1 200 OK\\nSet-Cookie: sesja=abc123; Path=/\\nX-Flaga: FLAGA{czytasz_naglowki}\\n\\n<h1>Witaj</h1>\\n' > $H/odpowiedz.txt`,
[["Żądanie","Przeglądarka wysyła metodę, ścieżkę i nagłówki.","cat zadanie.txt",[
 T("Jaką metodą wysłano formularz?","post","POST przesyła dane w treści żądania.","Pierwsze słowo w pliku.","Cztery litery."),
 T("Gdyby to był zwykły HTTP, czy hasło dałoby się odczytać po drodze? (tak/nie)","tak","HTTP nie szyfruje treści. HTTPS szyfruje.","Spójrz, jak wygląda hasło w pliku.","Jest zapisane jawnie.")]],
["Odpowiedź","Pierwsza linia zawiera kod. 2xx sukces, 3xx przekierowanie, 4xx błąd klienta, 5xx błąd serwera.","cat odpowiedz.txt",[
 T("Jaki kod oznacza „nie znaleziono”?","404","404 Not Found.","Z grupy 4xx.","Bardzo znany numer."),
 F("Jaka flaga jest w nagłówkach odpowiedzi?","FLAGA{czytasz_naglowki}","Nagłówki są częścią każdej odpowiedzi.","Przeczytaj odpowiedz.txt.","Szukaj nagłówka X-Flaga.","<code>grep Flaga odpowiedz.txt</code>")]],
["Ciasteczka","Ciasteczko sesji mówi serwerowi, kim jesteś. Flagi <code>Secure</code>, <code>HttpOnly</code> i <code>SameSite</code> je chronią.","grep Set-Cookie odpowiedz.txt",[
 T("Która flaga blokuje odczyt ciasteczka przez JavaScript?","httponly","HttpOnly ukrywa ciasteczko przed skryptami.","Nazwa zawiera „Only”.","Http..."),
 T("Która flaga pozwala wysyłać ciasteczko tylko przez HTTPS?","secure","Secure.","Po angielsku „bezpieczne”.","Sześć liter.")]]]);

POKOJ2("krypto-hasla","Hasła i hashe","Średni",30,"Czym różni się hash od szyfrowania i jak przechowywać hasła.",
["sha256sum","sól i wolne funkcje","dobre hasła"],
`H=/home/uczen
printf 'kot' > $H/a.txt; printf 'kot ' > $H/b.txt
echo "RkxBR0F7YmFzZTY0X3RvX25pZV9zenlmcn0K" > $H/zakodowane.txt`,
[["Hash","Funkcja skrótu zamienia dane w ciąg stałej długości. Nie da się go „odszyfrować”. Najmniejsza zmiana daje zupełnie inny wynik.","sha256sum a.txt b.txt",[
 T("Czy pliki a.txt i b.txt mają ten sam hash? (tak/nie)","nie","Różnią się jedną spacją, a skróty są zupełnie inne.","Porównaj wynik przykładu.","Jeden znak zmienia wszystko."),
 T("Ile znaków szesnastkowych ma wynik SHA-256?","64","256 bitów to 64 znaki szesnastkowe.","256 podzielone przez 4.","Sześćdziesiąt kilka.")]],
["Kodowanie to nie szyfrowanie","Base64 to tylko inny zapis. Każdy może go odwrócić bez klucza.","base64 -d zakodowane.txt",[
 F("Co kryje zakodowane.txt?","FLAGA{base64_to_nie_szyfr}","Base64 nie chroni danych.","Użyj base64.","Przełącznik -d dekoduje.","<code>base64 -d zakodowane.txt</code>")]],
["Przechowywanie haseł","Serwer nie powinien znać Twojego hasła. Przechowuje skrót z losową solą, liczony wolną funkcją (np. Argon2, bcrypt).","",[
 T("Jak nazywa się losowy dodatek do hasła przed liczeniem skrótu?",["sól","sol","salt"],"Sól sprawia, że takie same hasła mają różne skróty.","Trzy litery po polsku.","Przyprawa."),
 T("Czy samo szybkie MD5 nadaje się do haseł? (tak/nie)","nie","MD5 jest szybkie i przestarzałe, więc łatwo zgadywać.","Szybkość pomaga atakującemu.","Nie nadaje się."),
 T("Co bardziej wzmacnia hasło: długość czy zamiana a na @?",["długość","dlugosc"],"Długie hasło z kilku słów jest trudniejsze do zgadnięcia niż krótkie z podmianami.","Pomyśl o liczbie możliwości.","Zaczyna się na „dł”.")]]]);

POKOJ2("soc-3","Phishing: rozpoznawanie wiadomości","Początkujący",25,"Obejrzyj zmyślone wiadomości jak analityk.",
["adres nadawcy i domena","cel linku","co zrobić po kliknięciu"],
`H=/home/uczen; mkdir -p $H/poczta
printf 'Od: Bank Przyklad <pomoc@bank-przyklad-logowanie.test>\\nTemat: PILNE: konto zostanie zablokowane\\n\\nZaloguj się w ciągu 2 godzin: http://bank.example.zaloguj.test/konto\\n' > $H/poczta/1.txt
printf 'Od: Kurier <info@kurier.example>\\nTemat: Dopłata 1,50 zł\\nZalacznik: faktura.pdf.exe\\n\\nOtwórz załącznik.\\n' > $H/poczta/2.txt`,
[["Nadawca i link","Liczy się domena, czyli końcówka adresu przed pierwszym ukośnikiem.","cat poczta/1.txt",[
 T("Do jakiej domeny naprawdę prowadzi link (dwie ostatnie części)?","zaloguj.test","bank.example to tylko subdomena. Właścicielem jest zaloguj.test.","Czytaj adres od prawej.","Kończy się na .test."),
 T("Jaką emocję wykorzystuje temat? (pośpiech / ciekawość / radość)",["pośpiech","pospiech"],"Presja czasu ma wyłączyć myślenie.","Spójrz na słowo PILNE.","Każą działać w 2 godziny.")]],
["Załącznik","Liczy się ostatnie rozszerzenie pliku.","cat poczta/2.txt",[
 T("Jakie jest prawdziwe rozszerzenie załącznika?",["exe",".exe"],"faktura.pdf.exe to program, nie dokument.","Ostatnie po kropce.","Trzy litery.")]],
["Co zrobić","Nie klikaj, zgłoś i sprawdź sprawę inną drogą.","",[
 T("Kliknąłeś i podałeś hasło. Co zmieniasz od razu?",["hasło","haslo"],"Zmień hasło, włącz weryfikację dwuetapową i zgłoś zdarzenie.","To, co wyciekło.","Pięć liter."),
 T("Który polski zespół przyjmuje zgłoszenia phishingu (nazwa z „Polska”)?",["cert polska","cert"],"CERT Polska przyjmuje zgłoszenia na incydent.cert.pl.","Zaczyna się od CERT.","CERT ..."),
 T("Pod jaki numer przesyła się w Polsce podejrzane SMS-y?","8080","Numer 8080 prowadzi CERT Polska.","Cztery cyfry.","Dwie ósemki naprzemiennie z zerami.")]]]);

POKOJ2("skrypty-2","Python dla cyberbezpieczeństwa: pierwsze narzędzia","Początkujący",30,"Czytanie krótkich skryptów. W maszynie nie ma Pythona, więc ten pokój jest bez terminala; kod uruchom u siebie.",
["pętla po liniach pliku","zliczanie przez Counter","moduł hashlib"],
null,
[["Czytanie pliku","Ten skrypt wypisuje linie z nieudanym logowaniem.","with open(\"auth.log\") as f:\n    for linia in f:\n        if \"Failed\" in linia:\n            print(linia.strip())",[
 T("Które słowo kluczowe otwiera blok, który sam zamyka plik?","with","with zamyka plik po wyjściu z bloku.","Pierwsze słowo kodu.","Cztery litery."),
 T("Jaka metoda usuwa białe znaki z początku i końca napisu?",["strip","strip()",".strip()"],"strip() czyści końce linii.","Jest w ostatniej linii.","Pięć liter.")]],
["Zliczanie","<code>Counter</code> liczy powtórzenia.","from collections import Counter\nadresy = [\"a\", \"b\", \"a\", \"a\"]\nprint(Counter(adresy).most_common(1))",[
 T("Który element wypisze most_common(1)?",["a","'a'"],"a występuje trzy razy.","Policz w liście.","Pierwsza litera."),
 T("Z którego modułu pochodzi Counter?","collections","collections to moduł biblioteki standardowej.","Pierwsza linia.","co...")]],
["Skróty","<code>hashlib</code> liczy skróty, na przykład żeby sprawdzić, czy plik się nie zmienił.","import hashlib\nprint(hashlib.sha256(b\"kot\").hexdigest())",[
 T("Jaki moduł liczy SHA-256?","hashlib","hashlib jest wbudowany.","hash + lib.","Pierwsza linia kodu."),
 T("Jaka metoda zwraca skrót jako tekst szesnastkowy?",["hexdigest","hexdigest()",".hexdigest()"],"hexdigest() daje napis.","Koniec drugiej linii.","hex...")]]]);
