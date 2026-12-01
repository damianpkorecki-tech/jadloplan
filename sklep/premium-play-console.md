# Premium w Play Console – co założyć

Premium w Jadłoplanie to **jednorazowy zakup za 4,99 zł**, na zawsze, bez subskrypcji.
Aplikacja szuka w Google Play produktu o identyfikatorze **`premium_na_zawsze`**. Musi być wpisany dokładnie tak.

## 1. Profil płatności (raz na konto)
Play Console → **Ustawienia → Profil płatności**. Bez niego nie da się założyć płatnych produktów.
Dane firmy (AI Expert Lab) i konto bankowe, na które Google przeleje pieniądze.

## 2. Wgraj aplikację na test wewnętrzny
Produkt w aplikacji można założyć dopiero, gdy w Play Console jest wgrana wersja z obsługą płatności.
Wgraj podpisany plik `.aab` (najnowszy z GitHub Actions) na **Testowanie → Testy wewnętrzne**.

## 3. Załóż produkt
Play Console → Jadłoplan → **Zarabianie → Produkty → Produkty w aplikacji** (może się nazywać „Produkty jednorazowe”) → **Utwórz produkt**.

| Pole | Co wpisać |
|---|---|
| Identyfikator produktu | `premium_na_zawsze` (nie da się go potem zmienić) |
| Nazwa | Jadłoplan Premium |
| Opis | Wszystkie przepisy, witaminy i minerały, kilka sklepów, plan na dłużej i pomiary. Na zawsze. |
| Opcja zakupu | „Kup” (zakup jednorazowy) |
| Cena | 4,99 PLN. Ceny w innych krajach Google przeliczy sam. |

Zapisz i kliknij **Aktywuj**.

**Nie zakładaj subskrypcji.** Aplikacja obsługuje tylko ten jeden produkt.

## 4. Test zakupu bez płacenia
1. Play Console → **Ustawienia → Testowanie licencji** → dopisz swój adres Gmail (ten z telefonu).
2. Zainstaluj aplikację z linku do testów wewnętrznych (nie z pliku APK z GitHuba, tam płatności nie działają).
3. Profil → Przejdź na Premium → kup. Google pokaże „karta testowa, nie zostaniesz obciążony”.
4. Odinstaluj, zainstaluj ponownie i kliknij **Przywróć zakupy**: Premium powinno wrócić.

## 5. Formularze w „Treść aplikacji”
- **Dostęp do aplikacji**: część funkcji wymaga jednorazowego zakupu Premium (bez logowania).
- **Bezpieczeństwo danych**: aplikacja nie zbiera ani nie udostępnia danych. Zakup obsługuje w całości Google Play, a aplikacja nie wysyła nic na zewnątrz.
- W opisie sklepu nie wpisujemy ceny. Google pokazuje sam, że aplikacja ma „zakupy w aplikacji”.
