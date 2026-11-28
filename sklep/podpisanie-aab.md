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

## Przy każdej wersji: podpisz plik

1. GitHub → repo jadloplan → **Actions** → ostatni zielony przebieg „Android .aab” → na dole **Artifacts** → pobierz i rozpakuj.
2. Wrzuć `jadloplan-1.0.0-niepodpisany.aab` do `E:\Jadloplan\jadloplan-klucze` i uruchom:

```powershell
cd E:\Jadloplan\jadloplan-klucze
copy jadloplan-1.0.0-niepodpisany.aab jadloplan-1.0.0.aab
C:\Java\bin\jarsigner -keystore jadloplan-upload.jks -sigalg SHA256withRSA -digestalg SHA-256 jadloplan-1.0.0.aab upload
C:\Java\bin\jarsigner -verify jadloplan-1.0.0.aab
```

Ostatnia komenda ma wypisać `jar verified`. Plik `jadloplan-1.0.0.aab` wgrywasz do Play Console.

## Kolejne wersje

Przed nową wersją podnoszę `versionCode` (1, 2, 3…) i `versionName` w kodzie. Google odrzuca plik z tym samym `versionCode`.
