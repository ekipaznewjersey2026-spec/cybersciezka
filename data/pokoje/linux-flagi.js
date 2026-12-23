POKOJ({id:"linux-flagi",title:"Polowanie na flagi",level:"Początkujący",minutes:20,
desc:"Poruszaj się po Linuksie i znajdź pięć flag.",
learned:["pwd, ls i cat: gdzie jesteś i co tu jest","cd: poruszanie się po katalogach","ls -a: ukryte pliki","grep: szukanie w treści","find: szukanie plików"],
// id "0"-"4" to flagi z poprzedniej wersji; ich ukończenie oznacza ukończony pokój
core:["0","1","2","3","4"],
setup:`H=/home/uczen
cat > $H/czytaj.txt <<'X'
Witaj w pokoju! Pierwsza flaga: FLAGA{pierwszy_cat}
Kolejne kryją się w katalogach obok.
X
mkdir -p $H/dokumenty/projekt/2026 $H/dokumenty/zdjecia $H/logi $H/archiwum
echo "Raport kwartalny. Flaga: FLAGA{glebiej_przez_cd}" > $H/dokumenty/projekt/2026/raport.txt
echo "Lista zakupów: kawa, mleko" > $H/dokumenty/zakupy.txt
echo "FLAGA{kropka_ukrywa}" > $H/dokumenty/.sekret
i=1; while [ $i -le 600 ]; do echo "Dec 17 10:$((i%60)) srv sshd: Failed password for user$((i%7)) from 203.0.113.$((i%40+1))"; [ $i = 412 ] && echo "Dec 17 10:52 srv sshd: Accepted password for admin from 198.51.100.23 # FLAGA{grep_to_potega}"; i=$((i+1)); done > $H/logi/auth.log
for a in 2023 2024 2025; do for m in 01 04 07 10; do mkdir -p $H/archiwum/$a/$m; echo "stare notatki $a-$m" > $H/archiwum/$a/$m/notatki.txt; done; done
echo "FLAGA{find_znajdzie_wszystko}" > $H/archiwum/2024/07/klucz.txt`,
tasks:[
 {
  "title": "Zanim zaczniesz",
  "text": "Terminal to okno, w którym piszesz polecenia, a komputer odpowiada tekstem. Po lewej od kursora widzisz <code>uczen@lab:~$</code>: kim jesteś, na jakiej maszynie i w którym katalogu. Znak <code>~</code> to Twój katalog domowy. Uruchom maszynę i wpisz pierwsze polecenie.",
  "example": "uczen@lab:~$ pwd\n/home/uczen",
  "more": "Polecenie zatwierdzasz klawiszem Enter. Strzałka w górę przywraca poprzednie, a Tab dopełnia nazwy plików.",
  "q": [
   {
    "id": "r0",
    "type": "read",
    "q": "Wiem, gdzie wpisuje się polecenia."
   },
   {
    "id": "p1",
    "type": "text",
    "q": "Które polecenie pokazuje, w jakim katalogu jesteś?",
    "a": [
     "pwd"
    ],
    "why": "pwd to skrót od „print working directory”.",
    "hints": [
     "Spójrz na przykład powyżej.",
     "To trzy litery.",
     "pwd"
    ]
   }
  ]
 },
 {
  "title": "Rozejrzyj się",
  "text": "<code>ls</code> wypisuje to, co jest w katalogu. <code>cat NAZWA</code> pokazuje zawartość pliku. W katalogu domowym czeka pierwsza flaga.",
  "example": "ls\ncat NAZWA_PLIKU",
  "q": [
   {
    "id": "0",
    "type": "flag",
    "q": "Jaka flaga jest w pliku w katalogu domowym?",
    "a": "RkxBR0F7cGllcndzenlfY2F0fQ==",
    "why": "ls pokazał nazwę pliku, a cat wypisał jego treść.",
    "hints": [
     "Potrzebujesz dwóch poleceń: do listowania i do czytania.",
     "Listuje <code>ls</code>, czyta <code>cat NAZWA</code>.",
     "Wpisz <code>cat czytaj.txt</code>."
    ]
   }
  ]
 },
 {
  "title": "Wejdź głębiej",
  "text": "<code>cd NAZWA</code> przenosi do innego katalogu, a <code>cd ..</code> wraca o poziom wyżej. Samo <code>cd</code> prowadzi do katalogu domowego. W katalogu <code>dokumenty</code> jest projekt z raportem.",
  "example": "cd dokumenty\nls",
  "q": [
   {
    "id": "c1",
    "type": "text",
    "q": "Jakim poleceniem wrócisz o jeden katalog wyżej?",
    "a": [
     "cd ..",
     "cd ../"
    ],
    "why": "Dwie kropki oznaczają katalog nadrzędny.",
    "hints": [
     "To polecenie zmiany katalogu z dwoma znakami po spacji.",
     "Katalog nadrzędny zapisuje się kropkami.",
     "cd .."
    ]
   },
   {
    "id": "1",
    "type": "flag",
    "q": "Jaka flaga jest w raporcie?",
    "a": "RkxBR0F7Z2xlYmllal9wcnplel9jZH0=",
    "why": "Ścieżkę można przejść krok po kroku albo podać całą naraz.",
    "hints": [
     "Po każdym <code>cd</code> wpisz <code>ls</code>.",
     "Raport leży dwa katalogi pod <code>dokumenty/projekt</code>.",
     "<code>cat ~/dokumenty/projekt/2026/raport.txt</code>"
    ]
   }
  ]
 },
 {
  "title": "Ukryty plik",
  "text": "Pliki, których nazwa zaczyna się od kropki, są ukryte: zwykłe <code>ls</code> ich nie pokazuje. Przełącznik <code>-a</code> pokazuje wszystko. Ktoś schował coś w <code>dokumenty</code>.",
  "example": "ls -a KATALOG",
  "more": "Ukrycie to nie zabezpieczenie. Kto ma prawo czytać katalog, zobaczy te pliki.",
  "q": [
   {
    "id": "2",
    "type": "flag",
    "q": "Jaka flaga jest w ukrytym pliku?",
    "a": "RkxBR0F7a3JvcGthX3Vrcnl3YX0=",
    "why": "Kropka na początku nazwy tylko ukrywa plik przed zwykłym listowaniem.",
    "hints": [
     "Ukryte pliki zaczynają się od kropki.",
     "Użyj <code>ls -a ~/dokumenty</code>.",
     "<code>cat ~/dokumenty/.sekret</code>"
    ]
   }
  ]
 },
 {
  "title": "Igła w logu",
  "text": "Log to dziennik zdarzeń. <code>grep TEKST PLIK</code> wypisuje tylko te linie, które zawierają podany tekst. W <code>logi/auth.log</code> są setki nieudanych logowań i jedno udane.",
  "example": "grep Failed logi/auth.log",
  "more": "Wielkość liter ma znaczenie. Przełącznik <code>-i</code> każe ją ignorować.",
  "q": [
   {
    "id": "3",
    "type": "flag",
    "q": "Jaka flaga jest w linii z udanym logowaniem?",
    "a": "RkxBR0F7Z3JlcF90b19wb3RlZ2F9",
    "why": "grep od razu odfiltrował setki linii, których nie trzeba czytać.",
    "hints": [
     "Nie czytaj całego pliku, wyszukaj słowo.",
     "Udane logowanie po angielsku zaczyna się od „Accepted”.",
     "<code>grep Accepted logi/auth.log</code>"
    ]
   }
  ]
 },
 {
  "title": "Zaginiony klucz",
  "text": "<code>find</code> przeszukuje całe drzewo katalogów. Podajesz, gdzie szukać i jakiej nazwy. Plik <code>klucz.txt</code> jest gdzieś w archiwum.",
  "example": "find KATALOG -name NAZWA",
  "q": [
   {
    "id": "4",
    "type": "flag",
    "q": "Jaka flaga jest w pliku klucz.txt?",
    "a": "RkxBR0F7ZmluZF96bmFqZHppZV93c3p5c3Rrb30=",
    "why": "find sprawdził wszystkie katalogi za Ciebie.",
    "hints": [
     "Jest polecenie, które przeszukuje katalogi.",
     "<code>find ~ -name klucz.txt</code>",
     "Użyj <code>cat</code> na ścieżce, którą wypisał find."
    ]
   }
  ]
 }
]});
