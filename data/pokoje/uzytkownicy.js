"use strict";
POKOJ2("linux-uzytkownicy","Użytkownicy i grupy","Początkujący",30,"Kopie plików kont w katalogu system: znajdź podejrzane konto i uprawnienia.",
["format pliku passwd","grupy","uprawnienia rwx"],
`H=/home/uczen
mkdir -p $H/system
cat > $H/system/passwd <<'KONIEC'
root:x:0:0:root:/root:/bin/bash
uczen:x:1000:1000:Uczen:/home/uczen:/bin/bash
ola:x:1001:1001:Ola Nowak:/home/ola:/bin/bash
piotr:x:1002:1002:Piotr Lis:/home/piotr:/bin/bash
www:x:1003:1003:serwer WWW:/var/www:/bin/false
baza:x:1004:1004:serwer bazy:/var/lib/baza:/bin/false
backup:x:0:0:FLAGA{drugi_uid_zero}:/root:/bin/bash
KONIEC
cat > $H/system/group <<'KONIEC'
root:x:0:
sudo:x:27:piotr
wszyscy:x:100:uczen,ola,piotr
ksiegowosc:x:2001:ola,piotr
KONIEC
echo "Dzien dobry, to plik dla wszystkich." > $H/system/publiczny.txt
echo "Raport tylko dla grupy." > $H/system/raport.txt
echo "FLAGA{tylko_wlasciciel}" > $H/system/prywatne.txt
chmod 644 $H/system/publiczny.txt; chmod 640 $H/system/raport.txt; chmod 600 $H/system/prywatne.txt`,
[["Plik passwd","Każda linia pliku <code>passwd</code> ma pola oddzielone dwukropkami: nazwa:x:UID:GID:opis:katalog domowy:powłoka. Konto o UID 0 ma pełne uprawnienia administratora. Normalnie jest tylko jedno: root. Przeczytaj kopię: <code>cat system/passwd</code>.","awk -F: '$3==0' system/passwd",[
 F("Poza kontem root jest drugie konto z UID 0. W jego polu opisu jest flaga.","FLAGA{drugi_uid_zero}","Drugie konto z UID 0 to groźny ślad: ma pełne uprawnienia pod inną nazwą.","Szukaj trzeciego pola z wartością 0.","Pole trzecie to UID. Pomoże filtr po tym polu.","Przyda się polecenie awk albo grep."),
 T("Ile kont ma powłokę /bin/false (konta usług bez logowania)?","2","Konta usług mają /bin/false, więc nie służą do logowania.","Policz linie z wybraną powłoką.","Przyda się grep -c.")]],
["Grupy","Plik <code>group</code> ma format: nazwa:x:GID:członkowie. Dostęp do wielu zasobów nadaje się grupom. Grupa sudo zwykle daje prawo do poleceń administratora.","cat system/group",[
 T("Kto należy do grupy sudo?","piotr","Członkowie są w ostatnim polu linii grupy.","Poszukaj linii zaczynającej się od sudo.","Ostatnie pole po dwukropku."),
 T("Ile osób jest w grupie ksiegowosc?","2","W ostatnim polu są dwie nazwy oddzielone przecinkiem.","Policz nazwy po ostatnim dwukropku.","Przecinek rozdziela członków.")]],
["Uprawnienia","Polecenie <code>ls -l</code> pokazuje uprawnienia: trzy trójki rwx dla właściciela, grupy i pozostałych. Plik z <code>rw-------</code> może czytać i zmieniać tylko właściciel.","ls -l system/",[
 F("Który plik w system/ ma uprawnienia rw------- ? W jego treści jest flaga.","FLAGA{tylko_wlasciciel}","Prawa rw------- oznaczają dostęp tylko dla właściciela.","Wypisz uprawnienia plików.","Szukaj pliku bez praw dla grupy i innych.","Użyj ls -l, potem cat."),
 T("Który plik jest czytelny dla każdego (ma uprawnienia rw-r--r--)?",["publiczny.txt","publiczny"],"644 to rw-r--r--: czytają wszyscy.","Porównaj trzecią trójkę znaków.","Trzecia trójka to r--.")]]]);
