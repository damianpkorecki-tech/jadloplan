# Podpisanie pliku .aab na Twoim komputerze

GitHub buduje plik **bez podpisu**. Podpisujesz go u siebie, więc klucz nigdy nie opuszcza Twojego dysku.
Potrzebna jest Java (Temurin JDK 17 w `C:\Program Files\Eclipse Adoptium\`). Wszystko robisz w `E:\jadloplan`, nigdy w `E:\Dieta`.

## Raz na zawsze: utwórz klucz przesyłania

W PowerShell:

```powershell
mkdir E:\jadloplan\jadloplan-1.0.0-aab
cd E:\jadloplan\jadloplan-1.0.0-aab
& "C:\Program Files\Eclipse Adoptium\jdk-17.0.21.10002-hotspot\bin\keytool.exe" -genkeypair -v -keystore jadloplan-upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
```

Program zapyta o hasło (wpisz je dwa razy) i o dane (imię, firma: AI Expert Lab, kraj: PL).
Hasło zapisz w menedżerze haseł. **Folder `jadloplan-klucze` skopiuj na pendrive.**

## Przy każdej wersji: pobierz i podpisz plik

Klucz zostaje ten sam. Nowego nie zakładasz, nigdy.

1. Pobierz najnowszy plik bez podpisu (zawsze ten sam link, odświeża się po każdej zmianie w `main`):
   https://github.com/damianpkorecki-tech/jadloplan/releases/download/do-sklepu/jadloplan-niepodpisany.aab
2. Przenieś `jadloplan-niepodpisany.aab` do `E:\jadloplan\jadloplan-1.0.0-aab` (podmień stary plik).
3. W PowerShell:

```powershell
cd E:\jadloplan\jadloplan-1.0.0-aab
copy jadloplan-niepodpisany.aab jadloplan-podpisany.aab -Force
& "C:\Program Files\Eclipse Adoptium\jdk-17.0.21.10002-hotspot\bin\jarsigner.exe" -keystore jadloplan-upload.jks -sigalg SHA256withRSA -digestalg SHA-256 jadloplan-podpisany.aab upload
& "C:\Program Files\Eclipse Adoptium\jdk-17.0.21.10002-hotspot\bin\jarsigner.exe" -verify jadloplan-podpisany.aab
```

Program zapyta o hasło do klucza. Ostatnia komenda ma wypisać `jar verified`.

4. Plik `jadloplan-podpisany.aab` wgrywasz do Play Console (Testowanie → Testy wewnętrzne → Utwórz nową wersję).

## Numer wersji

Każdy plik wgrany do Play Console musi mieć wyższy numer wersji (`versionCode`) niż poprzedni. Podnoszę go w kodzie przy zmianach, więc plik z linku zawsze jest gotowy do wgrania. Obecnie: versionCode 5, wersja 1.0.4.
