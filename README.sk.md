# Reiki — interaktívny kurz

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.1.3 · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilná; opisné štúdium (bez terapeutických tvrdení) · **Offline:** úplne (bez sieťových požiadaviek)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Vzdelávací kurz o reiki (história, stupne, zásady, slovník, sebahodnotenie) v jedinom offline súbore HTML. Prax založená na viere, bez vedeckých dôkazov o liečení.

**Naživo:** https://chiuta.github.io/Reiki/

![Snímka obrazovky](screenshot.en.png)

> **Upozornenie.** Reiki je duchovná relaxačná prax, nie lekárska liečba. Neexistujú vedecké dôkazy, že lieči alebo ošetruje akúkoľvek chorobu, a „energia ki“ nebola vedecky preukázaná. Neodkladajte ani neprerušujte liečbu predpísanú lekárom. Upozornenie je trvalo zobrazené v hornej časti každej stránky aplikácie.

## Čo to je

Učebná aplikácia v rumunčine o reiki tak, ako ho opisujú praktici: jeho história (Usui, Hayashi, Takata), tri stupne (Šoden, Okuden, Šinpiden), päť zásad, línie a školy, slovník japonských pojmov. Obsah opisuje, čo praktici tvrdia; netvrdí lekársku účinnosť. Historické body, ktoré som nemohol nezávisle overiť, sú v texte označené „[neverificat]“ („neoverené“).

## Funkcie

Skontrolované v kóde a v prehliadači:
- 11 sekcií (bočné menu, ☰ na mobile): Úvod, História, Päť zásad, Stupne I–III, Praktické použitie (so SVG schémou polôh), Línie a školy, Slovník, Denník, Sebahodnotenie.
- Vyhľadávanie v kurze, nezávislé od diakritiky.
- Priame odkazy na sekcie (napríklad `#istoric`) a tlačidlo prehliadača „späť“ funguje medzi sekciami.
- Tlač (iba zobrazenej sekcie), zdieľanie (odkaz cez ponuku zdieľania alebo skopírovaný do schránky), celá obrazovka, ponechanie obrazovky zapnutej (kde to prehliadač umožňuje).
- Denník praxe: voľný text, automaticky uložený v prehliadači (`localStorage`, kľúč `reiki.jurnal`), možno ho stiahnuť ako `.txt`, pred vymazaním sa žiada potvrdenie.
- Kartičky slovníka (v časti „Slovník“, tlačidlo „Precvičiť pojmy“): vidíte pojem, odkryjete definíciu, označíte „Vedel som“ alebo „Opakovať viac“ (kartička sa vráti po 2 – 4 krokoch); známe pojmy sa pamätajú lokálne (`reiki.glosarCunoscute`) a na konci sa dozviete, koľko ste ich označili. Pri tlači sú skryté.
- Sebahodnotenie s 10 otázkami s vysvetleniami; poradie odpovedí sa pri každom pokuse premieša.
- Lokálny pokrok: dokončené sekcie sa v menu označia (s počítadlom), na konci každej sekcie sú odkazy „Predchádzajúca / Ďalšia“ a pamätá sa najlepšie skóre sebahodnotenia (`localStorage`, kľúče `reiki.parcurse` a `reiki.scorMax`; po sieti sa nič neodosiela).
- Rešpektuje `prefers-reduced-motion` (SVG animácie sa zastavia); funguje od šírky 390 px; bez JavaScriptu sa všetky sekcie zobrazia pod sebou.

## Používateľská príručka

1. Otvorte stránku a vyberte sekciu z menu vľavo (na mobile stlačte ☰).
2. Vyhľadajte pojem v poli vyhľadávania hore; stlačte Enter alebo vyberte výsledok.
3. Prejdite si cvičenia označené „Exercițiu practic“ („Praktické cvičenie“) (sú to cvičenia pozornosti a relaxácie).
4. V „Jurnal“ („Denník“) píšte poznámky a denník sa automaticky uloží v tomto prehliadači; „Descarcă (.txt)“ („Stiahnuť (.txt)“) vám dá kópiu a „Golește“ („Vymazať“) ho natrvalo odstráni.
5. V „Autoevaluare“ („Sebahodnotenie“) odpovedajte na otázky; „Reia testul“ („Zopakovať test“) odpovede znova premieša.
6. Tlačidlá v hornom paneli: tlač, zdieľanie, celá obrazovka, ponechať obrazovku zapnutú.

## Súkromie a sieť

- Lokálne úložisko: denník praxe v `localStorage` (kľúč `reiki.jurnal`), plus pokrok (`reiki.parcurse`, `reiki.scorMax`, `reiki.glosarCunoscute`), na vašom zariadení; nič sa nikam neodosiela. Ak prehliadač úložisko blokuje, denník zostane iba v pamäti a prehliadač pri zatvorení upozorní. `sessionStorage`, IndexedDB a cookies sa nepoužívajú.
- Sieť: aplikácia nevykonáva žiadne sieťové požiadavky (nemá `fetch`, externé skripty, písma, obrázky ani iframe) a neobsahuje externé odkazy. Politika CSP (`default-src 'none'`) na stránke blokuje akékoľvek externé načítanie. V `<head>` sú iba adresy v metaúdajoch Open Graph (`chiuta.github.io`), ku ktorým aplikácia nepristupuje.
- Oprávnenia: nevyžaduje žiadne oprávnenia. „Ponechať obrazovku zapnutú“ používa Screen Wake Lock API a „Zdieľať“ používa systémovú ponuku zdieľania alebo schránku, oboje len po stlačení tlačidla.
- Nulová telemetria, žiadne účty.

## Obmedzenia a upozornenia

- Nie je to lekársky materiál; nenahrádza lekársku diagnózu, liečbu ani dohľad. Pri príznakoch navštívte lekára.
- Reiki nemá vedecké dôkazy o účinnosti okrem relaxácie a placebo efektu. Panel „Čo hovoria dôkazy“ teraz cituje: Joyce & Herbison, Cochrane 2015 (CD006833); Lee, Pittler & Ernst, Int J Clin Pract 2008;62(6):947-954; Jain & Mills, Int J Behav Med 2010;17(1):1-16; NCCIH. Pred ďalším citovaním skontrolujte originály.
- História sleduje bežné zdroje; niektoré príbehy odovzdávané na Západe (najmä o Takatovi) výskumníci považujú za nepresné. Päť zásad je predstavených v západnej verzii a aplikácia poznamenáva, že japonská verzia sa líši.
- Schéma polôh je ilustračná, nie lekárska mapa.
- Diaľková prax je opísaná ako predpoklad praktikov, bez dôkazov o účinku.

## Lokálne spustenie / offline

Stiahnite `index.html` a otvorte ho v prehliadači; internet nie je potrebný. Pre GitHub Pages publikujte repozitár (súbor `.nojekyll` je súčasťou).

## Panel dôkazov: presné zdroje (2026-10-27)

Panel „Čo hovoria dôkazy“ teraz uvádza svoje zdroje vo všetkých 8 jazykoch: Joyce & Herbison, *Cochrane Database Syst Rev* 2015;(4):CD006833; Lee, Pittler & Ernst, *Int J Clin Pract* 2008;62(6):947-954; Jain & Mills, *Int J Behav Med* 2010;17(1):1-16; NCCIH (NIH) „Reiki“. Formulácia ostáva opatrná: nedostatočné dôkazy, žiadne terapeutické tvrdenie.

### Kontrola zdrojov (2026-10-27, 2.0.2)

- **Potvrdené na stránkach vydavateľov/registrov**: Joyce & Herbison, *Cochrane Database Syst Rev* 2015, číslo 4, CD006833, DOI 10.1002/14651858.CD006833.pub2 (zverejnené 3. apríla 2015; Cochrane: „nedostatok dôkazov na to, aby sa dalo povedať, či je reiki užitočné, alebo nie“); Lee, Pittler & Ernst 2008, názov, PMID 18410352 a DOI 10.1111/j.1742-1241.2008.01729.x (abstrakt: „dôkazy sú nedostatočné na tvrdenie, že reiki je účinná liečba akéhokoľvek stavu“); Jain & Mills 2010, názov a DOI 10.1007/s12529-009-9062-4; stránka NCCIH „Reiki“ (nccih.nih.gov/health/reiki, stránka z decembra 2018: „nebolo jasne preukázané, že je účinné na akýkoľvek účel súvisiaci so zdravím“).
- **Nepotvrdené**: ročník/číslo/strany `62(6):947-954` (Lee a kol.) a `17(1):1-16` (Jain & Mills) neboli viditeľné na stránkach, ktoré som mohol otvoriť; zostávajú ako v 2.0.1 a DOI boli pridané, aby sa dali skontrolovať.
- Prehľad Cochrane pochádza z roku 2015 (vyhľadávanie do novembra 2014); novšia verzia sa tu nehľadala.

## Licencia

MIT — pozri súbor LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie v angličtine

Reiki je jednosúborový offline kurz v rumunčine o reiki tak, ako ho opisujú praktici: história, tri stupne, päť zásad, línie, slovník, denník praxe a kvíz s 10 otázkami. Trvalé upozornenie uvádza, že reiki je duchovná relaxačná prax, nie medicína, a že neexistujú vedecké dôkazy o liečení. Aplikácia nevykonáva sieťové požiadavky, nepoužíva úložisko prehliadača a nevyžaduje oprávnenia; denník možno stiahnuť ako textový súbor. Niektoré historické body sú výslovne označené ako neoverené.

## História / Zoznam zmien

### 1.2.7 — 2026-10-23

- Dotykové plochy s veľkosťou aspoň 44 px na dotykových zariadeniach (`pointer:coarse`); stolný počítač je nezmenený.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.2.3 — 2026-10-22
- Natívne okná prehliadača confirm()/prompt() nahradené vlastnými dialógmi preloženými do 8 jazykov (vymazanie denníka, ručné skopírovanie odkazu).

### 1.1.0 — 2026-10-14
- Záloha a označovanie údajov (fff-kit).

### 12. októbra 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii

### 11. októbra 2026
- Kartičky slovníka („Precvičiť pojmy“, lokálny pokrok v `reiki.glosarCunoscute`); otestované: úplné prejdenie, zachovanie po opätovnom načítaní, axe 0 v oboch veľkostiach.
- Lokálny pokrok v učení (dokončené sekcie + počítadlo), navigácia Predchádzajúca/Ďalšia medzi sekciami, najlepšie skóre kvízu; CSP so `script-src` podľa hashu SHA-256, bez `'unsafe-inline'` pre skripty.
- Denník praxe sa teraz ukladá lokálne (`localStorage`) a zostáva po opätovnom načítaní; „Golește“ („Vymazať“) ho odstráni.
- Výsledky vyhľadávania sú zoznam (`ul`) s počtom nájdených sekcií.
- Pridaný prístupný `h1` do obsahu (axe `page-has-heading-one` na mobile); axe 0 porušení pri 1280 a 360 px.

Zdroje skontrolované 11.10.2026: neboli citované žiadne nové externé fakty; neoverené historické body zostávajú označené „[neverificat]“
