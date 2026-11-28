# Jadłoplan

Prosta aplikacja do zarządzania dietą: własne przepisy, plan posiłków z dniami gotowania,
lista zakupów pod wybrane sklepy, kalorie, makro i mikroskładniki. Dane zostają w telefonie.

## Struktura
- `www/` – cała aplikacja (HTML, CSS, JS bez frameworka)
  - `products.js` – baza produktów (wartości na 100 g) i normy mikroskładników
  - `samples.js` – przykładowe przepisy na start
  - `app.js` – logika i ekrany: Dziś, Plan, Zakupy, Przepisy, Profil, kreator startowy, Premium
- `capacitor.config.json` – opakowanie w aplikację na Androida (Google Play)

## Podgląd w przeglądarce
    npx serve www

## Wersja na Androida (Google Play)
Wymaga Node.js i Android Studio.

    npm install
    npx cap add android      # tylko za pierwszym razem
    npx cap sync android
    npx cap open android     # w Android Studio: Build > Generate Signed Bundle (.aab)

## Darmowe / Premium
Darmowe: 15 gotowych przepisów, 1 własny przepis, plan na 2 tygodnie, kcal i makro, lista dla 1 sklepu.
Premium (9,99 zł/mies. lub 79,99 zł/rok, 7 dni za darmo): wszystkie 50 gotowych przepisów, do 20 własnych, witaminy i minerały,
kilka sklepów, plan na dowolnie długo, pomiary.

Płatności: w przeglądarce działa tryb testowy (`Billing` w `app.js`). W wersji na Androida
podłączamy RevenueCat (`@revenuecat/purchases-capacitor`) z subskrypcjami z Google Play Console.

## Uwaga
Wartości odżywcze są orientacyjne (tabele składu żywności). Aplikacja nie zastępuje porady lekarza ani dietetyka.
