// Zasady punktacji: każda odpowiedź daje punkty ścieżkom. Wynik ścieżki = zdobyte punkty / możliwe punkty.
// Możesz je dowolnie zmieniać. Kolejność: s=SOC p=pentest w=web d=dfir i=inżynier g=GRC a=AI
window.QUIZ_DROGA={klucze:{s:"soc",p:"pentest",w:"web",d:"dfir",i:"inzynier",g:"grc",a:"ai"},
pref:[
["Co brzmi ciekawiej?",[["Szukać dziur, zanim znajdzie je włamywacz","p3 w2"],["Wypatrywać ataków, gdy trwają","s3 d1"],["Budować coś, czego trudno złamać","i3"],["Ustalać zasady i pilnować, by działały","g3"]]],
["Dostajesz zepsuty system. Od czego zaczynasz?",[["Czytam logi i układam, co się stało","d3 s2"],["Sprawdzam, czym można go jeszcze zepsuć","p3 w1"],["Naprawiam i automatyzuję, żeby się nie powtórzyło","i3"],["Sprawdzam, kto i jaką procedurę pominął","g3"]]],
["Ile programowania chcesz w pracy?",[["Dużo, lubię pisać kod","i3 w2 a2"],["Trochę: skrypty i narzędzia","p2 s1 d1 a1"],["Prawie wcale","g3 s1"],["Wolę czytać cudzy kod i szukać błędów","w3 a1"]]],
["Gdzie czujesz się lepiej?",[["W terminalu","p2 i2 d1"],["W przeglądarce, rozkładając strony na części","w3 a1"],["W panelu z wykresami i alertami","s3"],["W dokumentach i na spotkaniach","g3"]]],
["Jakie tempo pracy?",[["Kolejka zadań, ciągle coś nowego","s3"],["Długie godziny nad jednym problemem","p2 w2 d2 a1"],["Projekty z terminami","i2 p1 g1"],["Spokojne, zaplanowane","g2 i1"]]],
["Praca zmianowa, także w nocy?",[["W porządku","s3 d1"],["Tylko czasami, przy awarii","d2 i2"],["Wolę stałe godziny","g2 w1 i1 a1 p1"]]],
["Masz wolny wieczór. Co wybierasz?",[["Zagadkę CTF","p3 w2"],["Kryminał albo śledztwo","d3 s1"],["Ustawianie domowego serwera","i3"],["Nowinki o sztucznej inteligencji","a3"]]],
["Jak znosisz powtarzalne zadania?",[["Dobrze, jeśli każde coś może kryć","s3"],["Automatyzuję je od razu","i3 p1"],["Unikam, chcę zagadek","p2 w2 d1 a1"],["Lubię porządek i listy kontrolne","g3 s1"]]],
["Pisanie raportów:",[["Lubię jasno opisywać","g3 d2 p1"],["Zrobię, jeśli trzeba","p1 w1 s1 a1"],["Wolę, żeby mówił za mnie kod","i2 w1 a1"]]],
["Rozmowy z ludźmi spoza IT:",[["Dobrze tłumaczę trudne rzeczy","g3 p1"],["W sam raz: krótkie zgłoszenia","s2 d1"],["Jak najmniej","w2 i1 p1 a1"]]],
["Który nagłówek klikniesz?",[["„Luka w popularnym sklepie internetowym”","w3 p1"],["„Jak śledczy odtworzyli włamanie”","d3"],["„Model AI ujawnił cudze dane”","a3"],["„Nowe obowiązki firm po NIS2”","g3"]]],
["Co daje Ci satysfakcję?",[["Znalazłem coś, czego nikt nie widział","p2 w2 d1 a1"],["Zatrzymałem atak na czas","s3 d1"],["System działa i jest bezpieczny","i3"],["Firma wie, co robić i dlaczego","g3"]]],
["Niejasne zadanie bez instrukcji:",[["Świetnie, sam szukam drogi","p3 w2 a2"],["Wolę procedurę, a potem odstępstwa","s3 g1"],["Zbieram fakty, zanim coś ruszę","d3"],["Rozrysowuję architekturę","i3"]]],
["Który błąd irytuje Cię bardziej?",[["Niezałatana usługa","p2 i2"],["Zignorowany alert","s3 d1"],["Brak procedury","g3"],["Zaufanie do tego, co wpisał użytkownik","w3 a2"]]],
["Matematyka i logika:",[["Lubię łamigłówki logiczne","p2 w1 d1 a2"],["W praktyce, przy problemach","s1 i2 d1"],["Wolę słowa i przepisy","g3"]]],
["Praca zdalna czy zespół na miejscu?",[["Samodzielnie, zdalnie","w3 p1 a1"],["W dyżurującym zespole","s3 d1"],["Z różnymi działami firmy","g3 i1"]]],
["Gdy coś pali się naprawdę:",[["Lubię działać pod presją","d3 s2"],["Wolę zapobiegać wcześniej","i3 g2 p1"],["Wolę spokojnie zbadać potem","d2 w1 a1"]]],
["Chcesz być znany z tego, że:",[["włamiesz się (za zgodą) wszędzie","p3"],["nic Ci nie umknie","s3 d1"],["budujesz solidnie","i3"],["rozumiesz nowe technologie przed innymi","a3 w1"]]],
["Jaki masz cel?",[["Pierwsza praca w branży","s3 g1 i1"],["Hobby i zagadki","p2 w2 d1"],["Certyfikat i rozwój w IT","i2 s1 p1 g1"],["Zarabiać na zgłaszaniu błędów","w3"]]],
["Na co patrzysz przy wyborze?",[["Łatwiejszy start","s3 g1"],["Ciekawość, nawet jeśli trudniej","p2 w2 d2 a2"],["Stabilność","i2 g2 s1"]]]
],
wiedza:[ // pierwsza odpowiedź jest poprawna (kolejność jest mieszana na ekranie)
["Co oznacza skrót CIA w bezpieczeństwie?",["Poufność, integralność, dostępność","Kontrola, identyfikacja, autoryzacja","Cyberatak, incydent, analiza","Certyfikat, izolacja, audyt"]],
["Która komenda Linuksa wypisuje zawartość katalogu?",["ls","cd","cat","rm"]],
["Do czego służy DNS?",["Zamienia nazwy domen na adresy IP","Szyfruje pocztę","Blokuje wirusy","Przydziela hasła"]],
["Na którym porcie domyślnie działa HTTPS?",["443","80","22","25"]],
["Czym różni się hash od szyfrowania?",["Hasha nie odwraca się kluczem","Hash zawsze jest krótszy od danych","Szyfrowania nie da się odwrócić","Niczym"]],
["Co to jest MFA?",["Logowanie z więcej niż jednym rodzajem dowodu tożsamości","Rodzaj zapory sieciowej","Długie hasło","Kopia zapasowa"]],
["Co to jest podatność?",["Słabość, którą można wykorzystać","Osoba atakująca","Skutek ataku","Program antywirusowy"]],
["Czy wolno testować cudzą stronę bez zgody, jeśli nic się nie psuje?",["Nie","Tak","Tak, jeśli zgłosisz błąd","Tylko w nocy"]]
]};
