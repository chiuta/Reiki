# Reiki — kurs interaktywny

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.1.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna; nauka opisowa (bez twierdzeń terapeutycznych) · **Offline:** w pełni (brak żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kurs edukacyjny o Reiki (historia, stopnie, zasady, słowniczek, samoocena) w jednym, działającym offline pliku HTML. Praktyka oparta na wierze, bez dowodów naukowych na działanie lecznicze.

**Na żywo:** https://chiuta.github.io/Reiki/

![Zrzut ekranu](screenshot.en.png)

> **Ostrzeżenie.** Reiki jest duchową praktyką relaksacyjną, a nie leczeniem medycznym. Nie ma dowodów naukowych, że leczy ono jakąkolwiek chorobę lub jest jej terapią, a „energia ki” nie została naukowo wykazana. Nie opóźniaj ani nie przerywaj leczenia przepisanego przez lekarza. Ostrzeżenie jest stale wyświetlane na górze każdej strony aplikacji.

## Czym jest

Aplikacja edukacyjna w języku rumuńskim o Reiki w ujęciu praktykujących: jego historia (Usui, Hayashi, Takata), trzy stopnie (Shoden, Okuden, Shinpiden), pięć zasad, linie przekazu i szkoły, słowniczek japońskich terminów. Treść opisuje to, co twierdzą praktykujący; nie twierdzi, że istnieje skuteczność medyczna. Punkty historyczne, których nie mogłem niezależnie zweryfikować, są oznaczone w tekście „[neverificat]” („niezweryfikowane”).

## Funkcje

Sprawdzone w kodzie i w przeglądarce:
- 11 sekcji (menu boczne, ☰ na telefonie): Wprowadzenie, Historia, Pięć zasad, Stopnie I–III, Zastosowania praktyczne (z diagramem SVG pozycji), Linie przekazu i szkoły, Słowniczek, Dziennik, Samoocena.
- Wyszukiwanie w kursie, niewrażliwe na znaki diakrytyczne.
- Bezpośrednie linki do sekcji (na przykład `#istoric`), a przycisk „wstecz” przeglądarki działa między sekcjami.
- Drukowanie (tylko wyświetlana sekcja), udostępnianie (link, przez menu udostępniania lub skopiowany do schowka), pełny ekran, utrzymywanie włączonego ekranu (tam, gdzie przeglądarka na to pozwala).
- Dziennik praktyki: dowolny tekst, zapisywany automatycznie w przeglądarce (`localStorage`, klucz `reiki.jurnal`), do pobrania jako `.txt`, z potwierdzeniem przed wyczyszczeniem.
- Fiszki słowniczka (w „Słowniczku” przycisk „Ćwicz terminy”): widzisz termin, odsłaniasz definicję, zaznaczasz „Znałem/Znałam” lub „Powtórz częściej” (fiszka wraca po 2–4 krokach); znane terminy są zapamiętywane lokalnie (`reiki.glosarCunoscute`), a na końcu dowiadujesz się, ile zaznaczyłeś. Podczas drukowania są ukryte.
- Samoocena z 10 pytań z wyjaśnieniami; kolejność odpowiedzi jest tasowana przy każdej próbie.
- Lokalny postęp: ukończone sekcje są odhaczane w menu (z licznikiem), na końcu każdej sekcji są linki „Poprzednia / Następna”, a najlepszy wynik samooceny jest zapamiętywany (`localStorage`, klucze `reiki.parcurse` i `reiki.scorMax`; nic nie jest wysyłane przez sieć).
- Respektuje `prefers-reduced-motion` (animacje SVG zatrzymują się); działa od szerokości 390 px; bez JavaScriptu wszystkie sekcje są wyświetlane jedna pod drugą.

## Instrukcja użytkownika

1. Otwórz stronę i wybierz sekcję z menu po lewej (na telefonie naciśnij ☰).
2. Wyszukaj termin w polu wyszukiwania u góry; naciśnij Enter lub wybierz wynik.
3. Przejdź ćwiczenia oznaczone „Exercițiu practic” („Ćwiczenie praktyczne”) (są to ćwiczenia uwagi i relaksacji).
4. W „Jurnal” („Dziennik”) pisz notatki, a dziennik zapisuje się automatycznie w tej przeglądarce; „Descarcă (.txt)” („Pobierz (.txt)”) daje Ci kopię, a „Golește” („Wyczyść”) usuwa go bezpowrotnie.
5. W „Autoevaluare” („Samoocena”) odpowiadaj na pytania; „Reia testul” („Powtórz test”) ponownie tasuje odpowiedzi.
6. Przyciski na górnym pasku: drukowanie, udostępnianie, pełny ekran, utrzymywanie włączonego ekranu.

## Prywatność i sieć

- Pamięć lokalna: dziennik praktyki w `localStorage` (klucz `reiki.jurnal`) oraz postęp (`reiki.parcurse`, `reiki.scorMax`, `reiki.glosarCunoscute`), na Twoim urządzeniu; nic nie jest nigdzie wysyłane. Jeśli przeglądarka blokuje pamięć, dziennik pozostaje tylko w pamięci operacyjnej, a przeglądarka ostrzega przy zamykaniu. `sessionStorage`, IndexedDB i pliki cookie nie są używane.
- Sieć: aplikacja nie wykonuje żadnych żądań sieciowych (nie ma `fetch`, zewnętrznych skryptów, czcionek, obrazów ani iframes) i nie zawiera zewnętrznych linków. Polityka CSP (`default-src 'none'`) na stronie blokuje wszelkie zewnętrzne ładowanie. W `<head>` są tylko adresy w metadanych Open Graph (`chiuta.github.io`), do których aplikacja się nie odwołuje.
- Uprawnienia: nie żąda żadnych uprawnień. „Utrzymuj włączony ekran” korzysta z Screen Wake Lock API, a „Udostępnij” z systemowego menu udostępniania lub schowka, oba tylko po naciśnięciu przycisku.
- Zero telemetrii, brak kont.

## Ograniczenia i ostrzeżenia

- To nie jest materiał medyczny; nie zastępuje diagnozy, leczenia ani nadzoru lekarskiego. W razie objawów udaj się do lekarza.
- Reiki nie ma dowodów naukowych na skuteczność poza relaksacją i efektem placebo. Panel „Co mówią dowody” cytuje obecnie: Joyce & Herbison, Cochrane 2015 (CD006833); Lee, Pittler & Ernst, Int J Clin Pract 2008;62(6):947-954; Jain & Mills, Int J Behav Med 2010;17(1):1-16; NCCIH. Przed dalszym cytowaniem sprawdź oryginały.
- Historia opiera się na zwykłych źródłach; niektóre przekazy rozpowszechnione na Zachodzie (zwłaszcza dotyczące Takaty) uważane są przez badaczy za niedokładne. Pięć zasad przedstawiono w wersji zachodniej, a aplikacja zaznacza, że wersja japońska się różni.
- Diagram pozycji ma charakter ilustracyjny, nie jest mapą medyczną.
- Praktyka na odległość jest opisana jako założenie praktykujących, bez dowodów skuteczności.

## Uruchamianie lokalnie / offline

Pobierz `index.html` i otwórz go w przeglądarce; nie potrzebuje internetu. Aby użyć GitHub Pages, opublikuj repozytorium (plik `.nojekyll` jest dołączony).

## Panel dowodów: dokładne źródła (2026-10-27)

Panel „Co mówią dowody” wymienia teraz swoje źródła we wszystkich 8 językach: Joyce & Herbison, *Cochrane Database Syst Rev* 2015;(4):CD006833; Lee, Pittler & Ernst, *Int J Clin Pract* 2008;62(6):947-954; Jain & Mills, *Int J Behav Med* 2010;17(1):1-16; NCCIH (NIH) „Reiki”. Sformułowanie pozostaje ostrożne: niewystarczające dowody, brak twierdzenia terapeutycznego.

### Sprawdzenie źródeł (2026-10-27, 2.0.2)

- **Potwierdzone na stronach wydawców/rejestrów**: Joyce & Herbison, *Cochrane Database Syst Rev* 2015, numer 4, CD006833, DOI 10.1002/14651858.CD006833.pub2 (opublikowano 3 kwietnia 2015; Cochrane: „niewystarczające dowody, aby stwierdzić, czy Reiki jest pomocne, czy nie”); Lee, Pittler & Ernst 2008, tytuł, PMID 18410352 i DOI 10.1111/j.1742-1241.2008.01729.x (abstrakt: „dowody są niewystarczające, by sugerować, że reiki jest skuteczną terapią jakiegokolwiek schorzenia”); Jain & Mills 2010, tytuł i DOI 10.1007/s12529-009-9062-4; strona NCCIH „Reiki” (nccih.nih.gov/health/reiki, strona z datą grudzień 2018: „nie wykazano jednoznacznie skuteczności w jakimkolwiek celu zdrowotnym”).
- **Niepotwierdzone**: tom/numer/strony `62(6):947-954` (Lee et al.) i `17(1):1-16` (Jain & Mills) nie były widoczne na stronach, które mogłem otworzyć; pozostają jak w 2.0.1, a dodano DOI, aby można je było sprawdzić.
- Przegląd Cochrane pochodzi z 2015 r. (wyszukiwanie do listopada 2014); nowszej wersji tutaj nie szukano.

## Licencja

MIT — zobacz plik LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## English summary

Reiki to jednoplikowy, działający offline kurs w języku rumuńskim o Reiki w ujęciu praktykujących: historia, trzy stopnie, pięć zasad, linie przekazu, słowniczek, dziennik praktyki i quiz z 10 pytań. Stałe ostrzeżenie informuje, że Reiki jest duchową praktyką relaksacyjną, a nie medycyną, i nie ma dowodów naukowych na działanie lecznicze. Aplikacja nie wykonuje żądań sieciowych, nie używa pamięci przeglądarki i nie żąda uprawnień; dziennik można pobrać jako plik tekstowy. Niektóre punkty historyczne są wyraźnie oznaczone jako niezweryfikowane.

## Historia / Dziennik zmian

### 1.2.7 — 2026-10-23

- Obszary dotyku co najmniej 44 px na urządzeniach dotykowych (`pointer:coarse`); komputer stacjonarny bez zmian.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: obszary dotyku i minimalny rozmiar tekstu.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 1.2.3 — 2026-10-22
- Natywne okna przeglądarki confirm()/prompt() zastąpiono własnymi oknami dialogowymi przetłumaczonymi na 8 języków (czyszczenie dziennika, ręczne kopiowanie linku).

### 1.1.0 — 2026-10-14
- Kopia zapasowa i oznaczanie danych (fff-kit).

### 12 października 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: w aplikacji wyświetlana jest wersja i data ostatniej aktualizacji

### 11 października 2026
- Fiszki słowniczka („Ćwicz terminy”, lokalny postęp w `reiki.glosarCunoscute`); przetestowano: pełne przejście, trwałość po przeładowaniu, axe 0 w obu rozmiarach.
- Lokalny postęp nauki (ukończone sekcje + licznik), nawigacja Poprzednia/Następna między sekcjami, najlepszy wynik quizu; CSP z `script-src` według skrótu SHA-256, bez `'unsafe-inline'` dla skryptów.
- Dziennik praktyki jest teraz zapisywany lokalnie (`localStorage`) i pozostaje po przeładowaniu; „Golește” („Wyczyść”) go usuwa.
- Wyniki wyszukiwania są listą (`ul`) z liczbą znalezionych sekcji.
- Dodano dostępny `h1` w treści (axe `page-has-heading-one` na telefonie); axe 0 naruszeń przy 1280 i 360 px.

Źródła sprawdzone 11.10.2026: nie przytoczono żadnych nowych faktów zewnętrznych; niezweryfikowane punkty historyczne pozostają oznaczone „[neverificat]”
