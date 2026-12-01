# Zasady Google Play – zbiór dla Jadłoplanu

Stan na: **1 grudnia 2026**. Zasady Google zmieniają się kilka razy w roku, więc przed każdą większą aktualizacją warto zajrzeć do [Centrum zasad](https://play.google/developer-content-policy/) i [terminów](https://developer.android.com/distribute/play-policies).

**Skąd to jest.** Strona [google.play/business/policystatus](https://google.play/business/policystatus/) to oficjalna strona Google, ale opisuje tylko funkcję „Stan zasad” w Play Console (gdzie zobaczysz odrzucenia i ostrzeżenia). Same zasady są w Centrum zasad dla deweloperów i w pomocy Play Console. Z nich powstał ten plik. Lista źródeł jest na końcu.

---

## 1. Najkrócej: co z tego dotyczy Jadłoplanu

1. Jadłoplan to aplikacja z kategorii **Zdrowie i fitness**. Musi mieć w opisie zdanie, że **nie jest wyrobem medycznym** i nie diagnozuje ani nie leczy, oraz zachętę do konsultacji z lekarzem.
2. Trzeba wypełnić **deklarację aplikacji zdrowotnych** (Health apps) w Play Console. Jest obowiązkowa dla każdej aplikacji.
3. **Premium musi iść przez Google Play Billing.** Premium to jednorazowy zakup za 4,99 zł (decyzja z 1.12.2026), bez subskrypcji. Nie wolno wpuszczać użytkownika do innych płatności ani włączać Premium za darmo w wersji sklepowej.
4. Potrzebne są: **polityka prywatności** (link w Play Console i w aplikacji), formularz **Bezpieczeństwo danych**, **ocena treści** (kwestionariusz IARC), deklaracja **reklam** („nie zawiera reklam”) i **grupa docelowa** (dorośli).
5. **Docelowy poziom API: 36** (Android 16). Jadłoplan już go spełnia.
6. Konto jest **firmowe**, więc wymóg „12 testerów przez 14 dni” Cię nie dotyczy (dotyczy kont osobistych).

---

## 2. Co jest wymagane od wydawcy (od Ciebie)

| Wymaganie | Szczegóły | Jadłoplan |
|---|---|---|
| Konto dewelopera | Opłata jednorazowa, weryfikacja tożsamości, telefon i e-mail kontaktowy. | Konto firmowe, opłata zapłacona, czeka na weryfikację. |
| Konto organizacji dla aplikacji zdrowotnych | Google wymaga konta organizacji dla aplikacji zdrowotnych (medycznych i badawczych), finansowych, VPN i rządowych. Organizacja potrzebuje numeru **D-U-N-S**. | Masz konto firmowe i DUNS. ✅ |
| Status przedsiębiorcy (trader) | W UE trzeba zadeklarować, czy jesteś przedsiębiorcą. Przedsiębiorca ma dane kontaktowe widoczne w sklepie. Od listopada 2026 deklaracja jest wymagana. | Zadeklarowany. ✅ |
| Weryfikacja deweloperów Androida | Rejestracja nazwy pakietu (`pl.aiexpertlab.jadloplan`). Na razie obowiązuje w Brazylii, Indonezji, Singapurze i Tajlandii, później w innych krajach. | Zrobić, gdy Play Console o to poprosi. |
| Testy zamknięte przed produkcją | **Tylko konta osobiste** założone po 13.11.2023: minimum 12 testerów przez 14 dni bez przerwy. Testy wewnętrzne nie mają wymogów. | Konto firmowe, wymóg nie powinien obowiązywać. Sprawdź na Panelu, czy nie ma takiego zadania. |
| Jedno konto, bez handlu kontami | Nie wolno kupować ani sprzedawać kont. Przeniesienie aplikacji tylko oficjalną drogą. | – |
| Odpowiedzialność za SDK | Odpowiadasz za biblioteki w aplikacji (np. RevenueCat): jakie dane zbierają i jakich uprawnień używają. | Pamiętać przy wersji 2. |

---

## 3. Co aplikacja MUSI mieć przed publikacją

W Play Console to sekcja **Treść aplikacji** (App content) plus wpis w sklepie.

- **Polityka prywatności** – publiczny link (nie PDF, nie zablokowany regionalnie, nie do edycji przez innych), podany w Play Console **i** dostępny w aplikacji. Ma opisywać, jakie dane są zbierane, po co i komu przekazywane, oraz jak je usunąć.
- **Bezpieczeństwo danych** (Data safety) – formularz o danych. Musi zgadzać się z polityką prywatności. Wymagany na ścieżkach testów zamkniętych, otwartych i produkcji (nie dla samych testów wewnętrznych).
- **Deklaracja aplikacji zdrowotnych** – obowiązkowa dla każdej aplikacji, także bez funkcji zdrowotnych.
- **Ocena treści** – kwestionariusz IARC. Bez oceny aplikację można usunąć. Kłamstwo w kwestionariuszu grozi zawieszeniem.
- **Grupa docelowa i treści** – wiek odbiorców. Jeśli wybierzesz dzieci, wchodzą ostre zasady programu Rodzina (rozdział 10).
- **Reklamy** – deklaracja „zawiera / nie zawiera reklam”.
- **Dostęp do aplikacji** – jeśli część funkcji wymaga logowania, trzeba dać Google dane do testów. Jadłoplan nie ma logowania.
- **Usuwanie konta** – pytanie, czy aplikacja pozwala założyć konto (rozdział 7).
- **Docelowy poziom API** – od 31.08.2026 nowe aplikacje i aktualizacje muszą celować w **Android 16 (API 36)** lub wyżej. Istniejące aplikacje poniżej API 35 przestają być widoczne dla nowych użytkowników nowszych Androidów.
- **Format** – plik `.aab` podpisany kluczem przesyłania, z unikalnym numerem wersji (versionCode) przy każdej aktualizacji.

---

## 4. Czego aplikacja NIE MOŻE zawierać

- **Treści zakazane** – przemoc, mowa nienawiści, treści seksualne, nękanie, nielegalne działania, niebezpieczne produkty, fałszywe informacje szkodzące zdrowiu.
- **Podszywania się** – pod inną firmę, aplikację, markę lub osobę. Ikona i nazwa nie mogą sugerować związku z kimś, z kim go nie ma.
- **Cudzej własności intelektualnej** – zdjęć, przepisów, logo sklepów i tekstów bez prawa do nich. Uwaga na zdjęcia potraw i logotypy sieci (Lidl, Biedronka) w grafikach sklepu.
- **Oszustwa i wprowadzania w błąd** – funkcji, które nie działają tak, jak opisano, ukrytych funkcji, fałszywych przycisków.
- **Złośliwego kodu** i nadużyć urządzenia – samodzielnej aktualizacji poza Google Play, pobierania kodu wykonywalnego z zewnątrz, instalowania innych aplikacji bez zgody, WebView z mostem JavaScript ładującego niezaufane treści.
- **Spamu i braku funkcji** – aplikacja musi działać stabilnie i dawać realną wartość. Nie może być samą „opakowaną stroną internetową” bez własnych funkcji, powieleniem innej aplikacji ani się zawieszać.
- **Wprowadzających w błąd twierdzeń zdrowotnych** – szczegóły w rozdziale 5.

---

## 5. Aplikacje zdrowotne i dietetyczne (najważniejsze dla Jadłoplanu)

- Zakazane są funkcje zdrowotne wprowadzające w błąd lub szkodliwe oraz twierdzenia typu „schudniesz 10 kg w tydzień”, „leczy cukrzycę”.
- Aplikacja, która **nie jest wyrobem medycznym**, musi mieć w **opisie w sklepie** zastrzeżenie, że nie jest wyrobem medycznym i nie diagnozuje, nie leczy, nie wyleczy ani nie zapobiega chorobom, oraz zachętę do konsultacji z lekarzem lub specjalistą.
- Wyroby medyczne muszą być zadeklarowane jako takie i mieć dowód dopuszczenia. Jadłoplan nim nie jest i nie powinien tak się reklamować.
- Jeśli aplikacja wymaga zewnętrznego sprzętu (np. wagi Bluetooth), trzeba to napisać w opisie. Jadłoplan nie wymaga.
- Nie wolno sprzedawać leków na receptę ani promować niezatwierdzonych substancji (np. „cudownych” suplementów).
- **Deklaracja aplikacji zdrowotnych**: zaznacz funkcje, które aplikacja ma. Dla Jadłoplanu najpewniej będzie to kategoria związana z **odżywianiem i kontrolą masy ciała** (plan posiłków, kalorie, pomiary wagi). Nie zaznaczaj funkcji medycznych.
- Wartości odżywcze i kalkulator kalorii warto podpisać jako orientacyjne. Jadłoplan już to robi.

---

## 6. Płatności i subskrypcje

**Płatności**
- Zakup treści cyfrowych, funkcji Premium i subskrypcji w aplikacji z Google Play **musi** iść przez **Google Play Billing**. Wyjątek: towary i usługi fizyczne, darowizny, płatności między osobami.
- Nie wolno kierować użytkownika do innej metody płatności (link do strony z płatnością, kod rabatowy na zewnątrz itp.).
- Funkcje „tylko testowe”, które włączają Premium bez płatności, nie mogą trafić do wersji sklepowej.

**Jednorazowy zakup (tak działa Premium w Jadłoplanie)**
- Produkt w Play Console: „produkt w aplikacji” (bez zużycia), cena 4,99 zł.
- Przed zakupem jasno: co dokładnie się kupuje i że to płatność jednorazowa.
- Przycisk „Przywróć zakup”, żeby Premium wróciło po reinstalacji lub na nowym telefonie.
- Zakup trzeba potwierdzić (acknowledge) w ciągu 3 dni, inaczej Google zwraca pieniądze.

**Subskrypcje (gdybyś kiedyś je dodał)**
- Przed zakupem jasno: **cena, okres rozliczenia i automatyczne odnawianie**.
- Okres próbny: jasno, **kiedy i jak** zamienia się w płatny i ile wtedy kosztuje.
- Użytkownik musi łatwo **anulować**: w aplikacji albo przez link do Centrum subskrypcji Google Play.
- Subskrypcja musi dawać stałą, powtarzalną wartość (nie może to być jednorazowa funkcja w abonamencie).
- Od **27.01.2027**: zniżki zależne od uprawnień (np. studenckie) muszą opisywać warunki, sposób weryfikacji i cenę po utracie zniżki.
- Usunięcie aplikacji ze sklepu anuluje subskrypcje bez zwrotu pieniędzy, dlatego warto unikać naruszeń.

---

## 7. Dane użytkownika, prywatność i usuwanie konta

- Zbieraj tylko dane potrzebne do działania aplikacji. Nie sprzedawaj danych osobowych i wrażliwych.
- Dane wysyłane z telefonu tylko przez **HTTPS**.
- Jeśli aplikacja zbiera dane wrażliwe lub prosi o uprawnienia, najpierw musi pokazać **wyraźną informację w aplikacji** i uzyskać zgodę (kliknięcie „Zgadzam się”), a dopiero potem pytać systemowo.
- **Usuwanie konta**: jeśli w aplikacji da się założyć konto, trzeba dać możliwość jego usunięcia **w aplikacji** i **przez stronę internetową** (link w Play Console). Usunięcie konta ma usunąć dane, a nie tylko je „zamrozić”. Jadłoplan nie ma kont, więc odpowiadasz, że aplikacja nie pozwala tworzyć kont.
- **Bezpieczeństwo danych**: opisz, czy dane są zbierane, udostępniane, szyfrowane i czy użytkownik może poprosić o ich usunięcie. Formularz obejmuje też dane zbierane przez biblioteki (SDK).
  - Wersja 1 (bez RevenueCat): aplikacja nie zbiera ani nie przesyła danych, wszystko jest w telefonie.
  - Zakupy obsługiwane przez Google Play Billing w samym telefonie Google zwykle nie wymagają deklaracji. Jeśli użyjesz RevenueCat lub innego serwera, trzeba zadeklarować **historię zakupów** i **identyfikator użytkownika aplikacji** (cel: funkcje aplikacji) i dopisać to do polityki prywatności (gotowy akapit jest w komentarzu w `sklep/polityka-prywatnosci.html`).

---

## 8. Reklamy

Jadłoplan nie ma reklam, więc wystarczy deklaracja „nie zawiera reklam”. Gdybyś je kiedyś dodał:
- reklamy nie mogą udawać elementów systemu ani mieć fałszywych przycisków zamykania,
- nie mogą pojawiać się poza aplikacją ani na ekranie blokady,
- żadnych niespodziewanych reklam pełnoekranowych, a każdą trzeba móc zamknąć po maksymalnie 15 sekundach,
- reklamy muszą pasować do oceny treści aplikacji,
- trzeba zmienić deklarację w Play Console i formularz Bezpieczeństwa danych (identyfikator reklamowy).

---

## 9. Wpis w sklepie (metadane, grafiki)

- **Nazwa**: maks. **30 znaków**. **Krótki opis**: maks. **80 znaków**. **Pełny opis**: maks. **4000 znaków**.
- Bez haseł o cenie i promocjach („za darmo”, „-50%”), bez rankingów („nr 1”, „najlepsza”), bez wielkich liter i emoji dla przyciągnięcia uwagi, bez upychania słów kluczowych.
- Bez anonimowych opinii i „recenzji” użytkowników.
- Opis i grafiki muszą pokazywać prawdziwą aplikację i jej faktyczne funkcje. Jeśli coś jest w Premium, warto to zaznaczyć.
- Ikona i grafika nie mogą naśladować innych produktów ani sugerować oficjalnego związku (np. z Google czy siecią sklepów).
- Wpis musi być odpowiedni dla każdego odbiorcy, niezależnie od oceny treści.
- Grafiki (wymagania z Play Console): ikona **512×512 PNG**, grafika promocyjna **1024×500**, zrzuty ekranu telefonu – od **2 do 8**. Zrzuty z tekstem przygotuj osobno dla każdego języka wpisu.

**Dodatkowo (sprawdzone 1.12.2026):**
- Krótki opis: bez emoji, symboli (★), wielkich liter dla podkreślenia i haseł „pobierz teraz”. Kropka na końcu tylko, gdy jest kilka zdań.
- Pełny opis: nie powtarzaj krótkiego opisu, nie porównuj się z innymi aplikacjami, nie używaj cudzych marek bez zgody.
- Ikona: 32-bitowy PNG (z kanałem alfa), 512×512, do 1 MB, bez odznak i napisów o cenie lub rankingu.
- Grafika promocyjna: obowiązkowa, 1024×500, JPEG lub 24-bitowy PNG bez przezroczystości.
- Zrzuty telefonu: 2–8, JPEG lub 24-bitowy PNG, do 8 MB, boki 320–3840 px, dłuższy bok najwyżej 2,3 raza dłuższy od krótszego. Tekst najwyżej na 20% obrazu, bez „najlepsza”, „nr 1”, „nowość”, „promocja”, „za darmo”. Do polecania przez Google: co najmniej 4 zrzuty 1080×1920.
- Film (opcjonalny): link YouTube, publiczny lub niepubliczny, bez reklam i ograniczenia wiekowego.

**Inne strony, o które pytałeś:**
- [Zgodność z przepisami eksportowymi](https://support.google.com/googleplay/android-developer/answer/113770?hl=pl): Google Play to usługa firmy z USA, więc aplikacje podlegają amerykańskim przepisom eksportowym (szyfrowanie, kraje objęte embargiem). Jadłoplan nie ma własnego szyfrowania, używa tylko standardowego HTTPS Androida, więc nie trzeba niczego zgłaszać. Do krajów objętych embargiem Google sam blokuje pobieranie.
- [Wcześniejsze powiadomienie zespołu weryfikacji](https://support.google.com/googleplay/android-developer/answer/6320428): formularz na szczególne sytuacje (zgoda właściciela marki, aplikacja rządowa, współpraca z placówką medyczną, usługa ułatwień dostępu, organizacja non-profit). Jadłoplanu nie dotyczy.
- [Kurs Play Academy o wpisie w sklepie](https://playacademy.exceedlms.com/student/activity/7239-comply-with-google-play-store-listing-policies): wymaga zalogowania, treść pokrywa się z zasadami dotyczącymi metadanych powyżej.

---

## 10. Dzieci i program Rodzina

Dotyczy tylko, jeśli w grupie docelowej zaznaczysz dzieci. Wtedy: tylko certyfikowane SDK reklamowe, brak reklam spersonalizowanych, zakaz przesyłania identyfikatorów urządzenia i lokalizacji, neutralna bramka wieku itd. **Dla Jadłoplanu zaznacz grupę docelową 18+** (lub 16+), bo to aplikacja dietetyczna z subskrypcją dla dorosłych.

---

## 11. Nadchodzące terminy (stan 1.12.2026)

| Data | Co się zmienia | Czy dotyczy Jadłoplanu |
|---|---|---|
| minęło: 31.08.2026 | Nowe aplikacje i aktualizacje muszą celować w API 36. | Tak, spełnione. |
| 27.01.2027 | Zniżki subskrypcji zależne od uprawnień muszą mieć opisane warunki. Zmiany w uprawnieniach do kontaktów, lokalizacji i rejestru połączeń. | Tylko jeśli dodasz np. zniżkę studencką. |
| luty 2027 | Wymagania jakości (pamięć, optymalizacja kodu) zapowiedziane w październiku 2026. | Sprawdzić przy aktualizacji. |
| 14.04.2027 | Zasady dla AppFunctions (funkcje dla asystentów AI). | Nie. |
| 25.08.2027 | Deklaracje dla uprawnień do sieci lokalnej i zarządzania kontaktami. | Nie. |
| zwykle sierpień 2027 | Najpewniej kolejny wymóg API (Android 17, API 37). | Tak, podnieść targetSdk w 2027. |

---

## 12. Co, jeśli Google odrzuci aplikację

- **Odrzucenie** – poprawiasz i wysyłasz ponownie. Poprzednia wersja (jeśli była) zostaje w sklepie.
- **Usunięcie** – aplikacja znika, subskrypcje są anulowane bez zwrotu.
- **Zawieszenie** – liczy się jako „ostrzeżenie” dla konta. Kilka takich może zakończyć się blokadą konta.
- Szczegóły zawsze są w e-mailu od Google i w skrzynce Play Console, a stan widać w **Play Console > Stan zasad**.
- Na każdą decyzję przysługuje jedno odwołanie (odpowiedzi tylko po angielsku, chińsku, japońsku lub koreańsku).
- Weryfikacja nowej aplikacji trwa zwykle do 7 dni, czasem dłużej.

---

## 13. Audyt Jadłoplanu (1.12.2026) i checklista

Sprawdzony kod: wersja z nowymi motywami, wyborem 2–5 posiłków i nową ikoną (gałąź testowa APK). Zakup Premium 4,99 zł jest właśnie w budowie.

Legenda: ✅ spełnione · ⚠️ do poprawy · ⬜ do zrobienia. Kto: **kod** (Claude) albo **Damian** (Play Console / strona).

**Spełnione**
- ✅ Docelowy poziom API 36 (`android/variables.gradle`), plik `.aab`, versionCode 1.
- ✅ Jedyne uprawnienie: INTERNET. Brak lokalizacji, kontaktów, aparatu, reklam, analityki i kont.
- ✅ Dane tylko w telefonie (localStorage), brak wysyłania na serwer.
- ✅ Link do polityki prywatności w aplikacji (Profil).
- ✅ Zastrzeżenie w aplikacji: wartości orientacyjne, nie zastępuje porady lekarza ani dietetyka.
- ✅ Ostrzeżenie, gdy plan dnia daje za mało kalorii (dobrze widziane w aplikacjach dietetycznych).
- ✅ Brak treści zakazanych, cudzych logo i zdjęć w aplikacji. Własne przepisy i ikony.
- ✅ Konto firmowe z DUNS (wymagane dla aplikacji zdrowotnych), status przedsiębiorcy, brak wymogu 12 testerów.
- ✅ Nazwa (26 znaków) i krótki opis (72 znaki) w limitach. Ikona 512×512, grafika 1024×500, 6 zrzutów.
- ✅ Nowa polityka prywatności z jednorazowym zakupem, RODO i usuwaniem danych: `sklep/polityka-prywatnosci.html`.

**Do poprawy w kodzie (kod, w toku w wątku o Premium)**
- ⚠️ Zakup Premium: teraz „tryb testowy” włącza Premium za darmo, a ekran pokazuje stare ceny subskrypcji. Musi być Google Play Billing, cena 4,99 zł jednorazowo, przycisk „Przywróć zakup”, bez przycisku „Wyłącz Premium (tryb testowy)” w wersji sklepowej.
- ⚠️ Opis w sklepie: dopisać zdanie „Jadłoplan nie jest wyrobem medycznym i nie służy do diagnozowania, leczenia ani zapobiegania chorobom. Przed zmianą diety skonsultuj się z lekarzem lub dietetykiem.” i usunąć linijkę z cenami subskrypcji.
- ✅ Nowe zrzuty ekranu (nowa ikona, Premium 4,99 zł jednorazowo), ikona jako 32-bitowy PNG, krótki opis bez kropki, opis bez nagłówków wielkimi literami i bez nazwy Lidl (1.12.2026).
- ⬜ (Zalecane) w aplikacji, w Profilu, dopisać „Aplikacja nie jest wyrobem medycznym”.
- ⬜ Po przeniesieniu polityki na aiexpertlab.pl: link w aplikacji może zostać do pliku w aplikacji (działa bez internetu), treść jest ta sama.

**Do zrobienia przez Damiana**
- ⬜ Zakończyć weryfikację tożsamości Google, telefon, weryfikację strony aiexpertlab.pl.
- ⬜ Wgrać `sklep/polityka-prywatnosci.html` na stronę, np. jako `https://aiexpertlab.pl/jadloplan/polityka-prywatnosci.html`, i sprawdzić, że otwiera się bez logowania.
- ⬜ Play Console > Monetyzacja > Produkty w aplikacji: produkt jednorazowy (np. `premium`), 4,99 zł. Wymaga skonfigurowanego profilu płatności (konto bankowe firmy).
- ⬜ Play Console > Treść aplikacji:
  - Polityka prywatności: link z aiexpertlab.pl.
  - Dostęp do aplikacji: „Wszystkie funkcje są dostępne bez specjalnego dostępu” (brak logowania).
  - Reklamy: „Nie”.
  - Ocena treści: kwestionariusz IARC, kategoria „Wszystkie pozostałe typy aplikacji”, odpowiedzi „nie” (brak przemocy, hazardu, czatu, treści dla dorosłych). Na pytanie o zakupy cyfrowe: „tak”.
  - Grupa docelowa: 18 lat i więcej.
  - Bezpieczeństwo danych: „Aplikacja nie zbiera ani nie udostępnia danych użytkownika” (chyba że zakup pójdzie przez RevenueCat, wtedy historia zakupów i identyfikator).
  - Usuwanie konta: aplikacja nie pozwala tworzyć kont.
  - Deklaracja aplikacji zdrowotnych: funkcje odżywiania i kontroli masy ciała, bez funkcji medycznych.
  - Aplikacje rządowe, finansowe, informacyjne: „nie”.
- ⬜ Wpis w sklepie: kategoria Zdrowie i fitness, e-mail kontakt@aiexpertlab.pl, strona aiexpertlab.pl, wkleić poprawiony opis i nowe zrzuty.
- ⬜ Wydanie: najpierw test wewnętrzny (sprawdzić zakup na koncie testera licencji), potem produkcja. Podpisać prawdziwym kluczem z `E:\Jadloplan\jadloplan-klucze`, nie kluczem testowym.
- ⬜ Po wysłaniu sprawdzać **Play Console > Stan zasad** i skrzynkę.

## 14. Źródła

Oficjalne strony Google (sprawdzone 1.12.2026):

- Stan zasad w Play Console: https://google.play/business/policystatus/
- Centrum zasad dla deweloperów: https://play.google/developer-content-policy/
- Terminy zmian w zasadach: https://developer.android.com/distribute/play-policies
- Przygotowanie aplikacji do weryfikacji (Treść aplikacji): https://support.google.com/googleplay/android-developer/answer/9859455
- Wymagania dotyczące kont Play Console: https://support.google.com/googleplay/android-developer/answer/10788890
- Testy dla nowych kont osobistych (12 testerów / 14 dni): https://support.google.com/googleplay/android-developer/answer/14151465
- Docelowy poziom API: https://support.google.com/googleplay/android-developer/answer/11926878
- Treści i usługi zdrowotne: https://support.google.com/googleplay/android-developer/answer/16679511
- Deklaracja aplikacji zdrowotnych: https://support.google.com/googleplay/android-developer/answer/14738291
- Płatności: https://support.google.com/googleplay/android-developer/answer/9858738
- Subskrypcje: https://support.google.com/googleplay/android-developer/answer/9900533
- Subskrypcje ze zniżkami (od 27.01.2027): https://support.google.com/googleplay/android-developer/answer/18204939
- Dane użytkownika: https://support.google.com/googleplay/android-developer/answer/10144311
- Bezpieczeństwo danych: https://support.google.com/googleplay/android-developer/answer/10787469
- Reklamy: https://support.google.com/googleplay/android-developer/answer/9857753
- Rodziny (dzieci): https://support.google.com/googleplay/android-developer/answer/9893335
- Oceny treści: https://support.google.com/googleplay/android-developer/answer/9859655
- Nadużycia urządzeń i sieci: https://support.google.com/googleplay/android-developer/answer/16559646
- Wpis w sklepie, dobre praktyki: https://support.google.com/googleplay/android-developer/answer/13393723
- Zasady dotyczące metadanych: https://support.google.com/googleplay/android-developer/answer/9898842
- Grafiki i zrzuty ekranu: https://support.google.com/googleplay/android-developer/answer/9866151
- Zgodność z przepisami eksportowymi: https://support.google.com/googleplay/android-developer/answer/113770
- Wcześniejsze powiadomienie zespołu weryfikacji: https://support.google.com/googleplay/android-developer/answer/6320428
- Naruszenia zasad i odwołania: https://support.google.com/googleplay/android-developer/answer/2477981
- Zmiany zasad z października 2026: https://support.google.com/googleplay/android-developer/answer/18100766
- Zmiany zasad z lipca 2026: https://support.google.com/googleplay/android-developer/answer/17134731

Uwaga: kategoria w deklaracji zdrowotnej w rozdziale 5 pochodzi z ogólnych wymagań Play Console, a nie z pobranej strony. Sprawdź ją w formularzu przy wypełnianiu.
