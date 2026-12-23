"use strict";
// Pokoje podstaw: start, sieci, web, Windows, krypto, komputer, systemy operacyjne.
(()=>{
TXT("m1-l6","Powierzchnia i wektory ataku","Początkujący",25,"Gdzie atakujący może wejść i jak to ograniczać.",["powierzchnia ataku","wektor ataku","zmniejszanie powierzchni"],[
["Powierzchnia ataku","<b>Powierzchnia ataku</b> to wszystkie miejsca, w których ktoś obcy może spróbować dostać się do systemu: otwarte porty, strony logowania, konta, programy, pracownicy skłonni kliknąć link. <b>Wektor ataku</b> to konkretna droga, którą atakujący tę powierzchnię wykorzystuje, na przykład e-mail z fałszywym linkiem.","Mała firma ma: stronę WWW, pocztę, zdalny pulpit dostępny z internetu, 12 kont pracowników i stary serwer plików.\nPrzykładowy wektor: pracownik klika link z wiadomości, wpisuje hasło na fałszywej stronie.",[
["Jak nazywa się droga, którą atakujący wykorzystuje słabość (np. fałszywy e-mail)?",["wektor ataku","wektor"],"Wektor to sposób dotarcia do celu; powierzchnia to zbiór miejsc, gdzie to możliwe."],
["Jak nazywa się zbiór wszystkich miejsc, gdzie obcy może próbować wejść?",["powierzchnia ataku","powierzchnia"],"Im jest mniejsza, tym mniej okazji dla atakującego."]]],
["Zmniejszanie powierzchni","Najtaniej zmniejsza się powierzchnię przez <b>wyłączenie tego, co niepotrzebne</b>: usuwa się nieużywane usługi, zamyka porty, kasuje stare konta i odłącza stary sprzęt. Co nie istnieje, tego nie da się zaatakować.","Przed: 5 otwartych portów z internetu (80, 443, 22, 3389, 445).\nPo przeglądzie potrzebne są tylko 80 i 443.",[
["Ile portów z przykładu można zamknąć po przeglądzie?","3","Z 5 portów zostają 2 (80 i 443), czyli zamykamy 3."],
["Które działanie zmniejsza powierzchnię: usunięcie nieużywanego konta czy dodanie drugiego?",["usunięcie","usuniecie","usunięcie konta"],"Mniej kont to mniej okazji do przejęcia."]]]]);

TXT("m1-l7","Obrona warstwowa i najmniejsze uprawnienia","Początkujący",30,"Dlaczego jedno zabezpieczenie nie wystarcza.",["obrona warstwowa","zasada najmniejszych uprawnień","podział obowiązków"],[
["Obrona warstwowa","Zamiast liczyć na jedno zabezpieczenie, układa się ich kilka jedno za drugim, tak jak zamek, alarm i kamera. Gdy jedno zawiedzie, następne może jeszcze zatrzymać atak. Po angielsku to <i>defense in depth</i>.","Warstwy w biurze: 1) zamknięte drzwi, 2) hasło do komputera, 3) szyfrowany dysk, 4) kopia zapasowa poza biurem.",[
["Ile warstw ochrony wymieniono w przykładzie?","4","Są cztery: drzwi, hasło, szyfrowanie i kopia zapasowa."],
["Jak po polsku nazywa się strategię wielu zabezpieczeń jedno za drugim?",["obrona warstwowa","obrona wielowarstwowa"],"Błąd jednej warstwy nie otwiera całej drogi."]]],
["Najmniejsze uprawnienia","Zasada <b>najmniejszych uprawnień</b> mówi, że każdy człowiek i program dostaje tylko tyle dostępu, ile potrzebuje do pracy. Księgowa nie potrzebuje dostępu do serwera programistów. Jeśli jej konto zostanie przejęte, szkody będą mniejsze.","Konto Ewy (księgowość): dostęp do programu księgowego i folderu Faktury.\nKonto Ewy NIE ma: dostępu do serwera, ustawień poczty firmowej ani do cudzych folderów.",[
["Ile uprawnień powinna mieć księgowa ponad to, czego potrzebuje do pracy?",["0","zero","żadnych","zadnych"],"Zasada brzmi: tylko tyle, ile potrzeba."],
["Jak nazywa się zasada dawania tylko niezbędnego dostępu (dwa słowa: najmniejsze ...)?",["najmniejsze uprawnienia","najmniejszych uprawnień","least privilege"],"Po angielsku: <i>least privilege</i>."]]]]);

TXT("m1-l8","Uwierzytelnianie i autoryzacja","Średni",30,"Kim jesteś i co Ci wolno to dwie różne sprawy.",["uwierzytelnianie vs autoryzacja","uwierzytelnianie wieloskładnikowe","menedżer haseł"],[
["Dwa pojęcia","<b>Uwierzytelnianie</b> odpowiada na pytanie „kim jesteś?” (hasło, kod, klucz). <b>Autoryzacja</b> odpowiada na pytanie „co Ci wolno?” (jakie pliki otworzysz). Najpierw sprawdza się tożsamość, dopiero potem uprawnienia.","Pani Anna wpisuje login i hasło: system sprawdza, że to ona.\nPotem system sprawdza, że do folderu Zarząd nie ma wstępu.",[
["Które pojęcie sprawdza tożsamość: uwierzytelnianie czy autoryzacja?",["uwierzytelnianie"],"Tożsamość to uwierzytelnianie, uprawnienia to autoryzacja."],
["Które pojęcie sprawdza, czy Anna może wejść do folderu Zarząd?",["autoryzacja"],"Folder to kwestia uprawnień."]]],
["Drugi składnik","Uwierzytelnianie wieloskładnikowe (MFA) wymaga co najmniej dwóch różnych rzeczy: czegoś, co <b>wiesz</b> (hasło), co <b>masz</b> (telefon, klucz) lub czym <b>jesteś</b> (odcisk palca). Samo hasło i drugie hasło to wciąż jeden składnik.","Logowanie A: hasło + pytanie o nazwisko panieńskie matki.\nLogowanie B: hasło + kod z aplikacji w telefonie.",[
["Które logowanie (A czy B) używa dwóch różnych rodzajów składników?",["b","logowanie b"],"W B hasło to „wiem”, telefon to „mam”. W A oba składniki to wiedza."],
["Co ma zapisywać hasła, żeby nie powtarzać jednego wszędzie (dwa słowa)?",["menedżer haseł","menedzer hasel","menedżer haseł"],"Menedżer haseł generuje i pamięta unikalne hasła."]]]]);

TXT("m1-l9","Podejrzana wiadomość: phishing","Średni",35,"Prześledź trzy wymyślone wiadomości jak analityk.",["znaki phishingu","sprawdzanie domeny nadawcy","co zrobić po kliknięciu"],[
["Wiadomość 1","Sprawdź adres nadawcy i cel linku. Liczy się domena, czyli część tuż przed pierwszym ukośnikiem, czytana od prawej.","Od: Bank Przykład <pomoc@bank-przyklad-logowanie.test>\nTemat: PILNE: konto zostanie zablokowane\nLink: bank.example.zaloguj.test/konto",[
["Jaka jest prawdziwa domena w linku (dwie ostatnie części)?","zaloguj.test","„bank.example” to tylko poddomena, właścicielem jest zaloguj.test."],
["Jaki znak nacisku na pośpiech jest w temacie (jedno słowo wielkimi literami)?",["pilne"],"Presja czasu to typowy sygnał phishingu."]]],
["Wiadomość 2","Nie tylko link bywa groźny. Uwagę zwraca podwójne rozszerzenie pliku, które ma ukryć prawdziwy typ.","Od: Kurier <info@kurier.example>\nZałącznik: faktura.pdf.exe",[
["Jakie jest prawdziwe rozszerzenie załącznika?",["exe",".exe"],"Liczy się ostatnie rozszerzenie, a .exe to program."],
["Czy otwierasz taki załącznik na komputerze służbowym (tak/nie)?",["nie"],"Nie otwiera się. Zgłasza się wiadomość do zespołu bezpieczeństwa."]]],
["Co po kliknięciu","Jeśli ktoś kliknął link i wpisał hasło, działa się szybko: zmienia hasło, włącza drugi składnik, zgłasza incydent i sprawdza, czy nie założono reguł przekierowania poczty.","Kolejność działań: 1) zmiana hasła 2) zgłoszenie 3) przegląd reguł poczty",[
["Co zgłaszasz po wpisaniu hasła na fałszywej stronie (jedno słowo: ...)?",["incydent"],"Zgłoszenie incydentu pozwala zespołowi ocenić skutki."],
["Który krok jest pierwszy w przykładowej kolejności (jedno słowo)?",["zmiana hasła","zmiana","zmień hasło"],"Najpierw odcina się dostęp, zmieniając hasło."]]]]);

TXT("m1-l10","Przegląd bezpieczeństwa małej firmy","Średni",45,"Projekt końcowy podstaw: oceń małą firmę i wskaż trzy najważniejsze poprawki.",["inwentarz zasobów","ocena ryzyka","priorytety poprawek"],[
["Inwentarz","Firma „Kwiaty u Marty” ma: sklep internetowy, 4 komputery w biurze, jeden wspólny login do poczty, kopie zapasowe na dysku USB w tej samej szafie oraz router z hasłem fabrycznym.","Zasoby: sklep (dane klientów), poczta, komputery, router, kopie.\nProblemy: wspólny login, kopie w tej samej szafie, hasło fabryczne routera.",[
["Ile problemów wymieniono w przykładzie?","3","Wspólny login, kopie w jednej szafie, hasło fabryczne."],
["Który zasób zawiera dane klientów?",["sklep","sklep internetowy"],"Dane klientów są w sklepie internetowym."]]],
["Priorytety","Poprawki ustawia się według ryzyka: ile mogą kosztować i jak łatwo do nich dojść. Najpierw łatwe i ważne. Kopie zapasowe powinny leżeć w innym miejscu niż oryginały, bo pożar lub kradzież zniszczy oba naraz.","Kopie w tej samej szafie co komputery: pożar niszczy oba.",[
["Gdzie powinna leżeć kopia zapasowa względem komputera (w tym samym miejscu czy w innym)?",["w innym","w innym miejscu","inne"],"Inne miejsce chroni przed jednym zdarzeniem niszczącym wszystko."],
["Co zmienisz w routerze w pierwszej kolejności (jedno słowo)?",["hasło","haslo","hasło fabryczne"],"Hasła fabryczne są publicznie znane."]]]]);

TXT("siec-ip","Adresy IP i maski","Początkujący",30,"Czytanie adresów IPv4 i masek sieci.",["adres IPv4","maska podsieci","adresy prywatne"],[
["Adres i maska","Adres IPv4 to cztery liczby od 0 do 255 oddzielone kropkami. Maska mówi, która część adresu to numer sieci. Zapis <code>/24</code> oznacza, że pierwsze 24 bity (trzy pierwsze liczby) to sieć, a ostatnia liczba to numer urządzenia.","192.168.1.37/24\nSieć: 192.168.1.0\nUrządzenie: 37",[
["Ile bitów sieci oznacza zapis /24?","24","Liczba po ukośniku to liczba bitów sieci."],
["Jaki jest numer urządzenia w 192.168.1.37/24?","37","Ostatnia liczba to numer hosta."]]],
["Adresy prywatne","W sieciach domowych i firmowych używa się adresów prywatnych: 10.0.0.0/8, 172.16.0.0/12 i 192.168.0.0/16. Nie są widoczne w internecie. Do internetu urządzenia wychodzą przez router z adresem publicznym (zamiana adresów to NAT).","Adresy: 8.8.8.8, 10.4.2.9, 192.168.0.12, 172.20.1.5",[
["Ile adresów z listy jest prywatnych?","3","Prywatne: 10.4.2.9, 192.168.0.12 i 172.20.1.5 (zakres 172.16–172.31)."],
["Który adres z listy jest publiczny?","8.8.8.8","8.8.8.8 nie należy do zakresów prywatnych."]]],
["Ile adresów w podsieci","W podsieci /24 jest 256 adresów, ale dwa są zarezerwowane: adres sieci (…0) i rozgłoszeniowy (…255). Urządzeniom zostaje 254.","Podsieć 192.168.1.0/24",[
["Ile adresów dla urządzeń zostaje w podsieci /24?","254","256 minus adres sieci i rozgłoszeniowy."],
["Jaki jest ostatni adres w 192.168.1.0/24 (rozgłoszeniowy)?","192.168.1.255","Ostatnia wartość zakresu to adres rozgłoszeniowy."]]]]);

TXT("siec-porty","Porty, TCP i UDP","Początkujący",30,"Co oznaczają numery portów i czym się różnią TCP i UDP.",["numery portów","TCP vs UDP","trójetapowe nawiązanie połączenia"],[
["Porty","Adres IP wskazuje urządzenie, a <b>port</b> wskazuje usługę na nim. Typowe porty: 22 (SSH), 25 (poczta SMTP), 53 (DNS), 80 (HTTP), 443 (HTTPS).","Serwer 192.0.2.10 ma otwarte porty: 22, 80, 443.",[
["Który port służy do HTTPS?","443","443 to szyfrowany HTTP."],
["Który port z listy służy do zdalnej konsoli SSH?","22","SSH to port 22."]]],
["TCP i UDP","TCP najpierw nawiązuje połączenie (SYN, SYN-ACK, ACK), potrafi ponawiać zgubione dane, jest wolniejszy, ale pewniejszy. UDP po prostu wysyła, bez gwarancji, za to szybko (np. DNS, rozmowy głosowe).","Pobieranie pliku: TCP.\nZapytanie DNS: zwykle UDP.",[
["Które z dwóch protokołów nawiązuje połączenie i pilnuje dostarczenia?",["tcp"],"TCP gwarantuje dostarczenie."],
["Ile kroków ma nawiązanie połączenia TCP (SYN, SYN-ACK, ACK)?","3","Trzy komunikaty."]]],
["Co widać na zewnątrz","Każdy otwarty port to usługa nasłuchująca i potencjalny cel. Dlatego wystawia się tylko potrzebne porty. Skanowanie cudzych portów bez zgody jest niedozwolone; skanować wolno tylko własne systemy lub za zgodą.","Plan: zamknąć port 3389 (zdalny pulpit), jeśli nie jest potrzebny z internetu.",[
["Czy wolno skanować porty cudzego serwera bez zgody (tak/nie)?",["nie"],"Bez zgody nie wolno."],
["Który port z przykładu proponuje się zamknąć?","3389","3389 to zdalny pulpit Windows."]]]]);

TXT("siec-dns","DNS i DHCP","Średni",30,"Książka adresowa internetu i automatyczne nadawanie adresów.",["DNS","rekordy A i MX","DHCP"],[
["DNS","<b>DNS</b> zamienia nazwę (np. przyklad.pl) na adres IP. Rekord <b>A</b> wskazuje adres IPv4, <b>AAAA</b> adres IPv6, <b>MX</b> serwer poczty, <b>CNAME</b> alias na inną nazwę.","przyklad.pl.  A    192.0.2.10\nprzyklad.pl.  MX   10 poczta.przyklad.pl.\nwww.przyklad.pl.  CNAME  przyklad.pl.",[
["Który rekord wskazuje serwer poczty?","mx","MX to Mail eXchanger."],
["Jaki adres IPv4 ma przyklad.pl?","192.0.2.10","Wynika z rekordu A."]]],
["DHCP","<b>DHCP</b> automatycznie przydziela urządzeniom adres IP, bramę i serwer DNS. Dzięki niemu nie wpisuje się ustawień ręcznie. Przydział ma czas dzierżawy, po którym urządzenie prosi o odnowienie.","Laptop dostał: IP 192.168.1.50, brama 192.168.1.1, DNS 192.168.1.1, dzierżawa 24 h.",[
["Jaka jest brama w przykładzie?","192.168.1.1","Brama to router wyprowadzający ruch do internetu."],
["Na ile godzin jest dzierżawa adresu?","24","Po 24 godzinach urządzenie odnawia adres."]]],
["Ryzyka","Fałszywy DNS może kierować na fałszywą stronę. Dlatego liczą się HTTPS i certyfikaty, a w firmach kontrola, kto odpowiada na zapytania DNS. Podejrzane są też nagle bardzo długie, dziwne nazwy domen w logach.","Log: xk3j9q8z7v1m2n4b5c6d.ciag-dziwnych-znakow.test",[
["Co może zrobić atakujący z fałszywym DNS: wskazać fałszywy adres czy zaszyfrować dysk?",["wskazać fałszywy adres","fałszywy adres","wskazac falszywy adres"],"DNS decyduje, dokąd trafia nazwa."],
["Jak nazywa się usługa przydzielająca adresy IP (skrót)?",["dhcp"],"DHCP przydziela adresy."]]]]);

TXT("siec-pakiety","Śledztwo w pakietach","Średni",35,"Czytanie fragmentu zapisu ruchu (wymyślonego, bez prawdziwych adresów).",["czytanie logu pakietów","rozpoznawanie skanowania","DNS w ruchu"],[
["Skanowanie portów","Jedno urządzenie próbuje połączyć się kolejno z wieloma portami w krótkim czasie. To typowy ślad skanowania.","10:00:01 198.51.100.7 -> 192.0.2.10 port 21 SYN\n10:00:01 198.51.100.7 -> 192.0.2.10 port 22 SYN\n10:00:01 198.51.100.7 -> 192.0.2.10 port 23 SYN\n10:00:01 198.51.100.7 -> 192.0.2.10 port 25 SYN\n10:00:02 198.51.100.7 -> 192.0.2.10 port 80 SYN",[
["Który adres wykonuje skanowanie?","198.51.100.7","To on wysyła SYN do wielu portów."],
["Ile różnych portów sprawdził w przykładzie?","5","21, 22, 23, 25 i 80."]]],
["Czemu to podejrzane","W ciągu jednej sekundy zwykły użytkownik nie łączy się z pięcioma różnymi usługami serwera. Analityk zapisuje adres źródłowy i czas, a potem sprawdza, czy po skanowaniu pojawiło się udane połączenie.","10:03:12 198.51.100.7 -> 192.0.2.10 port 22 SYN-ACK, ACK (połączono)",[
["Na którym porcie nawiązano połączenie po skanowaniu?","22","Port 22 to SSH."],
["Jak nazywa się usługa pod portem 22 (skrót)?",["ssh"],"SSH to zdalna konsola."]]],
["Co dalej","Dalsze kroki obrońcy: sprawdzić logi SSH, czy były nieudane logowania, rozważyć blokadę adresu na zaporze i zapisać zdarzenie w zgłoszeniu.","Zgłoszenie: skan portów z 198.51.100.7, potem połączenie SSH.",[
["Do którego dziennika sprawdzisz po połączeniu SSH (dziennik uwierzytelniania, nazwa pliku z końcówką .log)?",["auth.log","auth"],"W auth.log są wpisy sshd."],
["Czy sam skan jest już włamaniem (tak/nie)?",["nie"],"Skan to rozpoznanie, ale sygnalizuje zainteresowanie atakującego."]]]]);

TXT("siec-biuro","Podejrzany ruch w biurze","Zaawansowany",45,"Projekt końcowy sieci: oceń zrzut ruchu małego biura.",["korelacja zdarzeń","wyjście na nieznany adres","wnioski i zalecenia"],[
["Zrzut ruchu","Biuro ma 3 komputery. Porównaj, kto z kim się łączy. Zwykle komputery rozmawiają z serwerem plików i internetem, a nie ze sobą nawzajem.","PC1 192.168.1.11 -> serwer 192.168.1.5 port 445 (pliki)\nPC2 192.168.1.12 -> serwer 192.168.1.5 port 445 (pliki)\nPC3 192.168.1.13 -> PC1 192.168.1.11 port 445 (pliki)\nPC3 192.168.1.13 -> PC2 192.168.1.12 port 445 (pliki)\nPC3 192.168.1.13 -> 203.0.113.50 port 443 (500 MB wysłane)",[
["Który komputer zachowuje się inaczej niż pozostałe (PC1, PC2 czy PC3)?",["pc3"],"PC3 łączy się z innymi komputerami i wysyła duży ruch na zewnątrz."],
["Ile MB wysłano na zewnętrzny adres?","500","Tyle widać w ostatniej linii."]]],
["Wnioski","Połączenia PC3 z innymi komputerami sugerują rozglądanie się po sieci, a duży wysył na zewnątrz może oznaczać kradzież danych. Pierwsza reakcja to izolacja komputera (odłączenie od sieci) i zachowanie dowodów.","Rekomendacja 1: odłączyć PC3 od sieci, nie wyłączać (pamięć może zawierać ślady).\nRekomendacja 2: zmienić hasła kont używanych na PC3.",[
["Co robisz z PC3 w pierwszej kolejności: izolujesz czy formatujesz dysk?",["izoluję","izoluje","izolujesz","izolacja","odłączam","odlaczam"],"Formatowanie zniszczyłoby dowody."],
["Który adres jest nieznany i zewnętrzny?","203.0.113.50","To jedyny adres spoza sieci biura."]]]]);

TXT("web-sesje","Ciasteczka i sesje","Średni",30,"Jak strona pamięta, że jesteś zalogowany.",["ciasteczka","sesja","flagi HttpOnly i Secure"],[
["Ciasteczko sesji","Po zalogowaniu serwer wysyła identyfikator sesji w ciasteczku. Przeglądarka dołącza go do kolejnych żądań. Kto zdobędzie ten identyfikator, może udawać zalogowanego, dlatego ciasteczko trzeba chronić.","Set-Cookie: sesja=a8f3k2; HttpOnly; Secure; SameSite=Lax",[
["Jak nazywa się ciasteczko w przykładzie?","sesja","Nazwa to pierwsza część przed znakiem równości."],
["Ile flag bezpieczeństwa ustawiono (HttpOnly, Secure, SameSite)?","3","Są trzy atrybuty."]]],
["Flagi","<b>HttpOnly</b> blokuje odczyt ciasteczka przez skrypty na stronie (utrudnia kradzież przez XSS). <b>Secure</b> wysyła je tylko przez HTTPS. <b>SameSite</b> ogranicza wysyłanie w żądaniach z obcych stron (pomaga przeciw CSRF).","Ciasteczko A: sesja=1; Secure\nCiasteczko B: sesja=2; HttpOnly; Secure",[
["Które ciasteczko (A czy B) jest chronione przed odczytem przez skrypt?",["b"],"B ma HttpOnly."],
["Która flaga wymusza wysyłanie wyłącznie przez HTTPS?",["secure"],"Secure."]]],
["Po wylogowaniu","Przy wylogowaniu serwer powinien unieważnić sesję, a nie tylko usunąć ciasteczko w przeglądarce. Po zmianie hasła warto zamknąć wszystkie sesje.","Wylogowanie: serwer usuwa sesję 'a8f3k2' z bazy.",[
["Czy samo usunięcie ciasteczka w przeglądarce unieważnia sesję na serwerze (tak/nie)?",["nie"],"Serwer musi usunąć sesję u siebie."],
["Co robisz z sesjami po zmianie hasła: zamykasz je czy zostawiasz?",["zamykasz","zamykam","zamykać","zamknąć"],"Stare sesje mogą należeć do atakującego."]]]]);

TXT("web-https","HTTPS i certyfikaty","Średni",30,"Czemu kłódka coś znaczy i czego nie znaczy.",["TLS","certyfikat","łańcuch zaufania"],[
["Co daje HTTPS","HTTPS to HTTP w szyfrowanym tunelu (TLS). Chroni treść przed podsłuchem i zmianą po drodze oraz potwierdza, że łączysz się z serwerem o danej nazwie. Nie oznacza, że sama strona jest uczciwa: oszuści też mają certyfikaty.","Kłódka przy adresie banku-prawdziwy.pl i przy adresie banku-falszywy.test.",[
["Czy kłódka oznacza, że strona jest uczciwa (tak/nie)?",["nie"],"Oznacza tylko szyfrowane połączenie z tą nazwą."],
["Jaki protokół szyfruje HTTPS (skrót, 3 litery)?",["tls"],"TLS."]]],
["Certyfikat","Certyfikat wystawia urząd certyfikacji (CA). Zawiera nazwę strony, klucz publiczny i datę ważności. Przeglądarka ufa kilku urzędom, a one podpisują certyfikaty stron: to łańcuch zaufania.","Certyfikat: przyklad.pl\nWystawca: Przykładowe CA\nWażny do: 2027-03-01",[
["Kto wystawia certyfikat (skrót CA, trzy słowa po polsku: urząd ...)?",["urząd certyfikacji","urzad certyfikacji"],"CA to urząd certyfikacji."],
["Do jakiego roku ważny jest certyfikat z przykładu?","2027","Data ważności to 1 marca 2027."]]],
["Ostrzeżenia","Ostrzeżenie przeglądarki o certyfikacie (wygasły, zła nazwa) to powód, by nie wpisywać haseł. W firmach błąd certyfikatu na zwykłej stronie logowania to także sygnał do zgłoszenia.","Komunikat: certyfikat wygasł 12 dni temu.",[
["Czy wpisujesz hasło na stronie z wygasłym certyfikatem (tak/nie)?",["nie"],"Nie wpisuje się; zgłasza się problem."],
["Ile dni temu wygasł certyfikat w przykładzie?","12","Tyle jest w komunikacie."]]]]);

TXT("win-konta","Konta i uprawnienia","Początkujący",30,"Konta lokalne, administrator i kontrola konta użytkownika.",["konto standardowe vs administrator","UAC","grupy"],[
["Rodzaje kont","W Windows konto <b>standardowe</b> pozwala na codzienną pracę, a konto <b>administratora</b> zmienia system i instaluje programy. Do codziennej pracy używa się konta standardowego; złośliwy program uruchomiony na takim koncie ma mniej możliwości.","Konto Kasia: Standardowe\nKonto Admin: Administrator",[
["Którego konta używasz na co dzień?",["standardowe","standardowego"],"Mniej uprawnień oznacza mniejsze szkody."],
["Które konto instaluje programy dla całego komputera?",["administratora","administrator","admin"],"Administrator zmienia system."]]],
["UAC","Kontrola konta użytkownika (UAC) pyta o zgodę, gdy coś żąda podwyższonych uprawnień. Niespodziewane okno UAC po otwarciu załącznika to powód, by kliknąć „Nie”.","Okno UAC: „Czy zezwolić tej aplikacji na wprowadzanie zmian?” po otwarciu faktura.exe",[
["Jaki przycisk wybierasz przy niespodziewanym oknie UAC?",["nie"],"Niespodziewane żądanie to ostrzeżenie."],
["Co oznacza skrót UAC (polski opis: kontrola konta ...)?",["użytkownika","uzytkownika","kontrola konta użytkownika"],"User Account Control."]]],
["Grupy","Uprawnienia nadaje się grupom, a ludzi dodaje do grup. Dzięki temu łatwiej zarządzać dostępem i zabierać go, gdy ktoś zmienia stanowisko.","Grupa Księgowość: Ewa, Marek\nGrupa Administratorzy: Piotr",[
["Ile osób jest w grupie Księgowość?","2","Ewa i Marek."],
["Czy lepiej nadawać uprawnienia grupom czy każdej osobie osobno?",["grupom","grupie"],"Grupy upraszczają zarządzanie."]]]]);

TXT("win-procesy","Procesy i usługi","Średni",30,"Co działa w tle i które nazwy są podejrzane.",["procesy","usługi","rodzic i dziecko"],[
["Proces i usługa","<b>Proces</b> to uruchomiony program. <b>Usługa</b> to program działający w tle, często od startu systemu. Menedżer zadań pokazuje procesy, a narzędzie usług ich konfigurację.","Procesy: explorer.exe, chrome.exe, svchost.exe, faktura.exe",[
["Który proces z listy nie jest typowym programem systemowym ani przeglądarką?","faktura.exe","Dziwna nazwa po otwarciu załącznika."],
["Jak nazywa się program działający w tle od startu systemu?",["usługa","usluga"],"To usługa."]]],
["Rodzic i dziecko","Każdy proces ma rodzica. Zwykłe oprogramowanie biurowe nie uruchamia konsoli poleceń. Gdy Word uruchamia cmd.exe, a ten PowerShell, to podejrzany łańcuch.","winword.exe -> cmd.exe -> powershell.exe",[
["Który proces jest rodzicem cmd.exe w przykładzie?","winword.exe","Strzałka pokazuje, kto kogo uruchomił."],
["Ile procesów jest w łańcuchu?","3","winword, cmd i powershell."]]],
["Ścieżka","Prawdziwy svchost.exe leży w C:\\Windows\\System32. Ta sama nazwa w innym miejscu (np. w folderze Pobrane) to prawdopodobny podszywacz.","C:\\Windows\\System32\\svchost.exe\nC:\\Users\\Ala\\Pobrane\\svchost.exe",[
["Która ścieżka (pierwsza czy druga) jest podejrzana?",["druga","2","druga ścieżka"],"Folder Pobrane nie jest miejscem systemowym."],
["Jak nazywa się folder systemowy z prawdziwym svchost.exe (końcówka ścieżki)?",["system32","system 32"],"System32."]]]]);

TXT("win-zdarzenia","Ślady w Podglądzie zdarzeń","Średni",40,"Czytanie wymyślonego dziennika zabezpieczeń Windows.",["identyfikatory zdarzeń","logowania 4624 i 4625","wnioski"],[
["Identyfikatory","Zdarzenie <b>4624</b> to udane logowanie, <b>4625</b> nieudane, <b>4688</b> utworzenie procesu, <b>1102</b> wyczyszczenie dziennika. Znajomość kilku numerów skraca analizę.","2026-12-17 02:11 | 4625 | konto: admin | źródło 198.51.100.9\n2026-12-17 02:11 | 4625 | konto: admin | źródło 198.51.100.9\n2026-12-17 02:12 | 4625 | konto: admin | źródło 198.51.100.9\n2026-12-17 02:13 | 4624 | konto: admin | źródło 198.51.100.9",[
["Ile nieudanych logowań widać?","3","Trzy wpisy 4625."],
["Jaki numer zdarzenia oznacza udane logowanie?","4624","4624 to sukces."]]],
["Wniosek","Kilka nieudanych prób i po nich udane z tego samego adresu wygląda na zgadnięte hasło. Reakcja: wymusić zmianę hasła, sprawdzić, co robiono po logowaniu, zablokować adres.","Po 4624 (02:13) pojawia się 4688: powershell.exe",[
["Jaki proces uruchomiono po udanym logowaniu?","powershell.exe","Wpis 4688 pokazuje utworzony proces."],
["Które konto zostało prawdopodobnie przejęte?","admin","To konto próbowano atakować, a potem się zalogowano."]]],
["Zacieranie śladów","Zdarzenie 1102 oznacza wyczyszczenie dziennika zabezpieczeń. Zwykle rzadkie i podejrzane, gdy pojawia się zaraz po dziwnym logowaniu.","02:20 | 1102 | dziennik zabezpieczeń wyczyszczony przez: admin",[
["Jaki numer zdarzenia oznacza wyczyszczenie dziennika?","1102","1102."],
["Dlaczego atakujący to robi: żeby ukryć ślady czy przyspieszyć komputer?",["ukryć ślady","ukryc slady","żeby ukryć ślady"],"Czyszczenie dziennika utrudnia śledztwo."]]]]);

TXT("krypto-podstawy","Kodowanie, szyfrowanie, hash","Początkujący",30,"Trzy różne rzeczy, które często się myli.",["kodowanie","szyfrowanie","skrót (hash)"],[
["Kodowanie","<b>Kodowanie</b> (np. Base64) zmienia postać danych, żeby dało się je przesłać. Nie chroni tajemnicy: każdy odwróci je bez klucza.","Base64: a290  =  „kot”",[
["Czy Base64 chroni dane przed odczytem (tak/nie)?",["nie"],"Base64 odwraca się bez klucza."],
["Jakie słowo koduje się jako a290 w przykładzie?","kot","Dekodowanie daje „kot”."]]],
["Szyfrowanie","<b>Szyfrowanie</b> ukrywa dane przed kimś, kto nie ma klucza, a z kluczem da się je odzyskać.","Tekst jawny: kot  ->(klucz)->  szyfrogram: x9Qz  ->(klucz)->  kot",[
["Co jest potrzebne, żeby odzyskać dane z szyfrogramu?",["klucz"],"Klucz."],
["Czy szyfrowanie jest odwracalne z kluczem (tak/nie)?",["tak"],"Z kluczem tak."]]],
["Skrót (hash)","<b>Skrót</b> to krótki odcisk danych. Nie da się go odwrócić do oryginału, a zmiana jednego znaku zmienia całość. Służy do sprawdzania integralności i do przechowywania haseł.","SHA-256(\"kot\") i SHA-256(\"Kot\") to całkiem inne wartości.",[
["Czy ze skrótu da się odtworzyć oryginał (tak/nie)?",["nie"],"Skróty są jednokierunkowe."],
["Do czego poza hasłami służy skrót pliku (jedno słowo: sprawdzanie ...)?",["integralności","integralnosci"],"Pokazuje, czy plik został zmieniony."]]]]);

TXT("krypto-klucze","Szyfry symetryczne i asymetryczne","Średni",35,"Jeden klucz czy para kluczy.",["szyfr symetryczny","szyfr asymetryczny","podpis cyfrowy"],[
["Symetryczne","W szyfrze <b>symetrycznym</b> ten sam klucz szyfruje i odszyfrowuje (np. AES). Jest szybki, ale trzeba bezpiecznie przekazać klucz.","Ala i Bartek mają wspólny klucz K. Ala szyfruje kluczem K, Bartek odszyfrowuje kluczem K.",[
["Ile kluczy używa szyfr symetryczny?","1","Jeden wspólny."],
["Jak nazywa się popularny szyfr symetryczny (3 litery)?",["aes"],"AES."]]],
["Asymetryczne","W szyfrze <b>asymetrycznym</b> jest para: klucz publiczny (można go rozdawać) i prywatny (tajny). Zaszyfrowane kluczem publicznym odczyta tylko właściciel klucza prywatnego.","Bartek publikuje klucz publiczny. Ala szyfruje nim wiadomość. Odczyta ją tylko Bartek.",[
["Którym kluczem Bartek odczyta wiadomość?",["prywatnym","prywatny"],"Klucz prywatny jest tajny."],
["Który klucz wolno publikować?",["publiczny","publicznym"],"Publiczny."]]],
["Podpis cyfrowy","Podpis cyfrowy działa odwrotnie: podpisuje się kluczem prywatnym, a każdy sprawdza kluczem publicznym. Potwierdza autora i to, że treść się nie zmieniła.","Ala podpisuje plik swoim kluczem prywatnym. Każdy sprawdza podpis kluczem publicznym Ali.",[
["Którym kluczem Ala składa podpis?",["prywatnym","prywatny"],"Prywatnym."],
["Co potwierdza podpis poza autorem: że treść się nie zmieniła czy że jest ładna?",["że treść się nie zmieniła","tresc sie nie zmienila","treść się nie zmieniła","integralność","integralnosc"],"Integralność treści."]]]]);

TXT("komp-czesci","Procesor, pamięć i dyski","Początkujący",25,"Z czego składa się komputer.",["procesor","RAM vs dysk","system i programy"],[
["Części","<b>Procesor</b> wykonuje obliczenia. <b>RAM</b> to szybka pamięć robocza, która czyści się po wyłączeniu. <b>Dysk</b> trzyma dane na stałe.","Komputer: procesor 8 rdzeni, RAM 16 GB, dysk 512 GB.",[
["Ile GB ma pamięć RAM w przykładzie?","16","16 GB."],
["Co zachowuje dane po wyłączeniu: RAM czy dysk?",["dysk"],"Dysk."]]],
["Dlaczego to ważne","Śledczy wiedzą, że w RAM mogą być ślady, których nie ma na dysku (np. hasła, działające programy), ale znikają po wyłączeniu. Dlatego przy incydencie nie wyłącza się komputera pochopnie.","Komputer po wyłączeniu traci zawartość RAM.",[
["Co znika po wyłączeniu komputera?",["ram","pamięć ram","pamiec ram"],"RAM jest ulotna."],
["Czy przy incydencie od razu wyłączasz komputer (tak/nie)?",["nie"],"Najpierw izolacja, żeby nie stracić śladów."]]]]);

TXT("komp-start","Jak uruchamia się komputer","Początkujący",25,"Od przycisku zasilania do pulpitu.",["BIOS/UEFI","program rozruchowy","jądro systemu"],[
["Kolejność","Po włączeniu działa oprogramowanie sprzętowe (UEFI), które sprawdza sprzęt, potem program rozruchowy, który ładuje system, a potem jądro systemu uruchamia usługi i pulpit.","1) UEFI  2) program rozruchowy  3) jądro  4) usługi i pulpit",[
["Co jest pierwsze w kolejności uruchamiania?",["uefi"],"UEFI."],
["Ile kroków ma przykładowa kolejność?","4","Cztery."]]],
["Bezpieczny rozruch","Secure Boot sprawdza podpisy programu rozruchowego, więc trudniej podmienić go na złośliwy. Szyfrowanie dysku chroni dane, gdy ktoś wyjmie dysk.","Secure Boot: włączony. Szyfrowanie dysku: włączone.",[
["Co sprawdza Secure Boot: podpisy czy hasła?",["podpisy"],"Podpisy programu rozruchowego."],
["Przed czym chroni szyfrowanie dysku: przed wyjęciem dysku czy przed wirusem?",["przed wyjęciem dysku","wyjęciem dysku","wyjęcie dysku","przed kradzieżą"],"Dane są nieczytelne bez klucza."]]]]);

TXT("komp-vm","Maszyny wirtualne","Początkujący",25,"Komputer w komputerze.",["wirtualizacja","system gościa","migawki"],[
["Co to jest","<b>Maszyna wirtualna</b> to program udający komputer. Uruchamia własny system (gościa) w oknie. Dzięki temu można bezpiecznie ćwiczyć: jeśli coś się zepsuje, usuwa się maszynę.","Gospodarz: Windows. Gość: Linux w oknie.",[
["Jak nazywa się system uruchomiony wewnątrz maszyny wirtualnej?",["gość","gosc","system gościa","system goscia"],"Gość."],
["Jaki system jest gościem w przykładzie?","linux","Linux."]]],
["Migawki","<b>Migawka</b> to zapis stanu maszyny. Po eksperymencie można do niego wrócić. Do analizy podejrzanych plików używa się odizolowanej maszyny, bez dostępu do ważnych danych.","Migawka przed otwarciem podejrzanego pliku.",[
["Do czego służy migawka?",["powrót do stanu","powrot do stanu","do powrotu do stanu","cofnięcie","cofniecie"],"Przywraca zapisany stan."],
["Czy podejrzany plik otwierasz na swoim głównym komputerze (tak/nie)?",["nie"],"Otwiera się go w odizolowanej maszynie."]]]]);

TXT("os-jadro","Jądro i procesy","Początkujący",30,"Co robi jądro systemu.",["jądro","proces","wątek","pamięć"],[
["Jądro","<b>Jądro</b> to rdzeń systemu: zarządza pamięcią, procesami i sprzętem. Programy proszą jądro o zasoby, a nie sięgają po sprzęt bezpośrednio.","Program chce otworzyć plik -> prosi jądro -> jądro sprawdza uprawnienia -> otwiera.",[
["Kto sprawdza uprawnienia przy otwieraniu pliku?",["jądro","jadro"],"Jądro."],
["Ile kroków ma opisana droga?","4","Cztery elementy łańcucha."]]],
["Procesy","Każdy uruchomiony program to proces z własnym numerem (PID) i własną pamięcią. Jeden proces nie powinien móc czytać pamięci innego, co ogranicza skutki błędów.","PID 1204: przeglądarka\nPID 1310: edytor",[
["Jak nazywa się numer procesu (skrót)?",["pid"],"PID."],
["Ile procesów jest w przykładzie?","2","Dwa."]]]]);

TXT("os-pliki","Systemy plików","Początkujący",30,"Jak dane są ułożone na dysku.",["system plików","uprawnienia do plików","usuwanie plików"],[
["Katalogi i pliki","System plików porządkuje dane w katalogach. W Linuksie wszystko zaczyna się od <code>/</code>, w Windows od liter dysków, np. C:.","/home/ala/dokumenty/raport.txt",[
["Ile katalogów jest w ścieżce przed plikiem raport.txt (home, ala, dokumenty)?","3","Trzy."],
["Od jakiego znaku zaczyna się ścieżka w Linuksie?","/","Od ukośnika."]]],
["Usuwanie","Zwykłe usunięcie pliku zwykle usuwa tylko wpis w spisie, a dane leżą na dysku, dopóki nie zostaną nadpisane. Dlatego śledczy czasem odzyskują skasowane pliki, a do trwałego usunięcia danych stosuje się szyfrowanie lub nadpisanie.","Plik skasowany -> wpis znika -> dane nadal są, aż coś je nadpisze.",[
["Czy usunięty plik zawsze znika z dysku natychmiast (tak/nie)?",["nie"],"Dane zwykle zostają do nadpisania."],
["Co robi śledczy ze skasowanym plikiem: odzyskuje go czy ignoruje?",["odzyskuje","odzyskuje go","może odzyskać","moze odzyskac"],"Odzyskiwanie."]]]]);

TXT("os-aktualizacje","Konta, uprawnienia i aktualizacje","Początkujący",30,"Dlaczego aktualizacje to jedna z najskuteczniejszych ochron.",["aktualizacje","luki","automatyczne aktualizacje"],[
["Luki","Błędy w programach (luki) są odkrywane stale. Producent publikuje łatkę, a atakujący liczą, że wielu użytkowników nie zaktualizuje. Zwlekanie z aktualizacją zostawia otwartą znaną lukę.","Luka w programie X ogłoszona 1 marca. Łatka wydana 2 marca. Firma zaktualizowała 30 czerwca.",[
["Ile dni (około) po łatce firma zaktualizowała program: dni czy miesiące?",["miesiące","miesiace","miesiące (ok. 4)","kilka miesięcy"],"Od marca do czerwca to ponad 3 miesiące."],
["Co publikuje producent, żeby naprawić lukę?",["łatkę","latke","poprawkę","poprawke","łatka"],"Łatka."]]],
["Zasady","Włącz automatyczne aktualizacje, aktualizuj też przeglądarkę i router, usuwaj programy, których producent już nie wspiera. System bez wsparcia to stały wektor ataku.","Windows X nie jest już wspierany od 2020.",[
["Czy używasz systemu, który nie dostaje już łatek (tak/nie)?",["nie"],"Nie wolno, to stała luka."],
["Które urządzenie poza komputerem też wymaga aktualizacji (jedno słowo)?",["router"],"Router."]]]]);

TXT("skrypty-3","Python: analiza pliku z logami","Średni",35,"Czytanie skryptu, który liczy nieudane logowania (bez uruchamiania; w maszynie nie ma Pythona).",["pętla po liniach","słownik jako licznik","sortowanie wyników"],[
["Skrypt","Skrypt czyta plik, wyciąga adres IP z linii z napisem Failed i liczy, ile razy się powtórzył.","licz = {}\nfor linia in open(\"auth.log\"):\n    if \"Failed\" in linia:\n        ip = linia.split()[-4]\n        licz[ip] = licz.get(ip, 0) + 1\nfor ip, n in sorted(licz.items(), key=lambda x: -x[1]):\n    print(ip, n)",[
["Jakiego typu jest zmienna licz (słowa: słownik/lista)?",["słownik","slownik","dict"],"Nawiasy klamrowe tworzą słownik."],
["Jaki napis musi być w linii, by skrypt ją liczył?","failed","Warunek: \"Failed\" in linia."]]],
["Wynik","Posortowane malejąco wyniki pokazują na górze najbardziej uciążliwy adres. Dla danych poniżej skrypt wypisze 198.51.100.23 jako pierwszy.","Linie z Failed: 198.51.100.23 (3 razy), 198.51.100.77 (2 razy), 203.0.113.5 (1 raz)",[
["Który adres skrypt wypisze jako pierwszy?","198.51.100.23","Ma najwięcej prób."],
["Ile razy w sumie wystąpiło Failed w przykładzie?","6","3 + 2 + 1."]]],
["Poprawki","Skrypt może się zepsuć na pustym pliku lub krótkiej linii. Dodaje się obsługę błędów i sprawdza długość. Hasła i adresy z prawdziwych logów traktuj jak dane wrażliwe.","if len(czesci) < 4: continue",[
["Jaką instrukcją pętli pominiesz zbyt krótką linię (jedno słowo)?",["continue"],"continue przechodzi do następnej linii."],
["Czy adresy z prawdziwych logów firmy to dane wrażliwe (tak/nie)?",["tak"],"Mogą identyfikować osoby i systemy."]]]]);
})();
