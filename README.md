# TRENE – aplikacja treningowa

Ten katalog to sam program (bez żadnych danych treningowych), zbudowany z prywatnego repo projektu (`app/trene/`).
Adres: https://trene.pl

Dane każdej osoby zostają tylko w jej telefonie (pamięć przeglądarki), nigdzie nie są wysyłane.

## Jak wypuścić nową wersję na stronę
1. Zmiana jest scalona do `main` w repo projektu (polucku/trene.pl), testy przechodzą.
2. Skopiuj tutaj zawartość katalogu `app/trene/` z tego `main` (index.html, sw.js, manifest, ikony), nadpisując stare pliki.
3. **Nie usuwaj pliku `CNAME`** (trzyma domenę trene.pl) ani `.nojekyll`.
4. Commit na `main` tego repo. Strona odświeża się sama w 1–2 minuty; telefony dostają nową wersję przy kolejnym otwarciu aplikacji.

Nigdy nie wgrywaj tu danych treningowych ani plików z katalogu `dane/`.
