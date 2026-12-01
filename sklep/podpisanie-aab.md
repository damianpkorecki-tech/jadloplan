# Podpisanie pliku .aab na Twoim komputerze

GitHub buduje plik **bez podpisu**. Podpisujesz go u siebie, więc klucz nigdy nie opuszcza Twojego dysku.
Wystarczy Java, którą masz (C:\Java, wersja 8). Wszystko robisz w `E:\Jadloplan`, nigdy w `E:\Dieta`.

## Raz na zawsze: utwórz klucz przesyłania

W PowerShell:

```powershell
mkdir E:\Jadloplan\jadloplan-klucze
cd E:\Jadloplan\jadloplan-klucze
C:\Java\bin\keytool -genkeypair -v -keystore jadloplan-upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
```

Program zapyta o hasło (wpisz je dwa razy) i o dane (imię, firma: AI Expert Lab, kraj: PL).
Hasło zapisz w menedżerze haseł. **Folder `jadloplan-klucze` skopiuj na pendrive.**

## Przy każdej wersji: pobierz i podpisz plik

Klucz zostaje ten sam. Nowego nie zakładasz, nigdy.

1. Pobierz najnowszy plik bez podpisu (zawsze ten sam link, odświeża się po każdej zmianie w `main`):
   https://github.com/damianpkorecki-tech/jadloplan/releases/download/do-sklepu/jadloplan-niepodpisany.aab
2. Przenieś `jadloplan-niepodpisany.aab` do `E:\Jadloplan\jadloplan-klucze` (podmień stary plik).
3. W PowerShell:

```powershell
cd E:\Jadloplan\jadloplan-klucze
copy jadloplan-niepodpisany.aab jadloplan-podpisany.aab -Force
C:\Java\bin\jarsigner -keystore jadloplan-upload.jks -sigalg SHA256withRSA -digestalg SHA-256 jadloplan-podpisany.aab upload
C:\Java\bin\jarsigner -verify jadloplan-podpisany.aab
```

Program zapyta o hasło do klucza. Ostatnia komenda ma wypisać `jar verified`.
Jeśli za pierwszym razem używałeś Javy z innego folderu, podmień `C:\Java\bin\` na tamten folder.

4. Plik `jadloplan-podpisany.aab` wgrywasz do Play Console (Testowanie → Testy wewnętrzne → Utwórz nową wersję).

## Numer wersji

Każdy plik wgrany do Play Console musi mieć wyższy numer wersji (`versionCode`) niż poprzedni. Podnoszę go w kodzie przy zmianach, więc plik z linku zawsze jest gotowy do wgrania. Obecnie: versionCode 4, wersja 1.0.3.
