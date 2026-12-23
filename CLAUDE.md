# CyberŚcieżka (cybersciezka.pl)

Platforma do nauki cyberbezpieczeństwa po polsku. Odpowiadaj mi po polsku, krótko i konkretnie.

## Co to za kod
- Statyczny HTML, CSS i zwykły JavaScript. Bez Reacta, Tailwinda i kroku budowania.
- Routing po hashu, widoki w `const V={}` w `js/app.js`. Treści w `data/`, `lekcje/`.
- Postęp w localStorage (`cybersciezka-v1`) i IndexedDB (`js/zapis.js`). Konta i czat: `js/konto.js`, `js/czat.js` oraz PHP i MySQL w `api/`.
- Stan z serwera: 23.12.2026.

## Czego tu nie ma (jest tylko na serwerze)
- `api/` (PHP) i `cybersciezka-config.php`. Logowanie, konta i czat nie działają lokalnie.
- Duże pliki binarne `vm/desktop/` (kernel, v86.wasm, seabios, vgabios).
- Wgrywając cokolwiek na serwer, **nigdy nie usuwaj i nie nadpisuj** tych plików.

## Zasady pracy
- Nie zmieniaj logiki, adresów, struktury danych, logowania ani zapisanego postępu.
- Nie twórz i nie dodawaj do gita `cybersciezka-config.php`, haseł ani kluczy.
- Menu zachowuje wszystkie 17 pozycji, także Certyfikaty, rangi i „Sprawdź domenę”.
- Nic nie wgrywaj na cybersciezka.pl bez mojej wyraźnej zgody. Pracuj na osobnej gałęzi.

## Uruchomienie
Najpierw złóż obraz maszyny wirtualnej (w repo jest w dwóch częściach, bo był za duży do wgrania): `cat vm/obraz.js.part1 vm/obraz.js.part2 > vm/obraz.js`. Nie dodawaj `vm/obraz.js` do gita.

`python3 -m http.server 8000` w głównym folderze, potem http://localhost:8000.

## Aktualne zadanie: ma wyglądać jak zrobione przez człowieka

Ma to być narzędzie, które ktoś zrobił dla siebie do nauki, a nie szablon.

Wzory do obejrzenia (nie kopiuj układu ani grafik): overthewire.org/wargames/bandit, missing.csail.mit.edu, cryptopals.com, wizardzines.com, theodinproject.com, pwn.college/dojos, linuxcommand.org, learnxinyminutes.com/bash.

Czego się z nich uczyć:
- Ekran zaczyna się od treści: zadanie, komendy, co przeczytać (OverTheWire).
- Kursy mówią wprost, w jakiej kolejności iść i ile tego jest, prawdziwymi liczbami (pwn.college).
- Lekcja może zacząć się od „po co mi to”, na prawdziwej sytuacji (linuxcommand.org).
- Ściąga może być jednym długim plikiem z komendami i komentarzami (learnxinyminutes).

Zasady wyglądu:
- „Dzisiaj” pokazuje następną lekcję i pierwsze zadanie, niżej zwykłą listę. Bez powitań i kafli ze statystykami.
- Jedna kolumna do czytania, około 70 znaków w wierszu.
- Menu to lista tekstowa z nagłówkami grup. Ikona tylko tam, gdzie coś wyjaśnia.
- Czcionka systemowa. JetBrains Mono tylko do poleceń i kodu.
- Bez ozdobnych numerów „01 /” i etykiet wersalikami. Numer tylko przy prawdziwej kolejności.
- Kolory neutralne i jeden akcent (pomarańcz). Jasny i ciemny motyw równie dopracowane.
- Lekcja, ściąga i quiz mają różne układy, bo służą do czego innego.

Nigdy: gradienty, poświaty (także w tle), rozmyte szkło, karty w kartach, trzy równe kafle, bento, emoji jako ikony, kolorowy pasek z boku karty, wielkie kursywy szeryfowe, beżowe tła, animacje wjeżdżania.

Treść:
- Konkretnie, bez haseł reklamowych.
- Nie zmyślaj moich historii, opinii, dat, liczb ani zrzutów ekranu.
- Tam, gdzie potrzebny jest mój głos, wstaw `[NOTATKA AUTORA: o czym]`. Żaden taki znacznik nie może trafić na serwer.
- Nie dopisuj, że strona powstała bez AI.

Kolejność: najpierw tylko „Dzisiaj” i „Linux: ściąga” (komputer i telefon), zrzuty przed i po, pytanie o akceptację. Potem reszta.

Sprawdzenie: 390 px i 1440 px, oba motywy, brak poziomego przewijania, kontrast AA, klawiatura, konsola bez błędów, `git diff` bez zmian w logice.

## Wcześniejsza propozycja
`propozycje/krok1/` to pierwsza wersja nowego menu i kolorów (nie jest na serwerze). Można z niej brać paletę, ale zasady wyżej są ważniejsze (np. bez „01 /” i ikon przy każdej pozycji).

## Znane problemy
- `js/pokoje.js` pobiera `vm/desktop/initrd3.zst`, a serwer zwraca dla niego 404 (sprawdzone 23.12.2026), więc pulpit w maszynie wirtualnej się nie uruchomi.
- Start strony: pliki lekcji ładują się po kolei w `js/app.js`, przez co „Wczytuję…” trwa długo.
