# Reiki — interaktivní kurz

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.1.3 · **Poslední aktualizace:** 22. 11. 2026

**Stav:** stabilní; popisné studium (bez terapeutických tvrzení) · **Offline:** úplně (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Vzdělávací kurz o Reiki (historie, stupně, zásady, slovníček, sebehodnocení) v jediném offline souboru HTML. Praxe založená na víře, bez vědeckých důkazů o léčivém účinku.

**Online:** https://chiuta.github.io/Reiki/

![Snímek obrazovky](screenshot.en.png)

> **Upozornění.** Reiki je duchovní relaxační praxe, nikoli lékařská léčba. Neexistují žádné vědecké důkazy, že by jakékoli onemocnění léčilo nebo ošetřovalo, a „energie ki“ nebyla vědecky prokázána. Neodkládejte ani nepřerušujte léčbu předepsanou lékařem. Upozornění je trvale zobrazeno v horní části každé stránky aplikace.

## Co to je

Výuková aplikace v rumunštině o Reiki tak, jak ji popisují praktikující: jeho historie (Usui, Hayashi, Takata), tři stupně (Shoden, Okuden, Shinpiden), pět zásad, linie a školy, slovníček japonských pojmů. Obsah popisuje, co praktikující tvrdí; netvrdí lékařskou účinnost. Historické body, které jsem nemohl nezávisle ověřit, jsou v textu označeny „[neverificat]“ („neověřeno“).

## Funkce

Ověřeno v kódu a v prohlížeči:
- 11 sekcí (boční nabídka, ☰ na mobilu): Úvod, Historie, Pět zásad, Stupně I–III, Praktické aplikace (s SVG diagramem poloh), Linie a školy, Slovníček, Deník, Sebehodnocení.
- Vyhledávání v kurzu, nezávislé na diakritice.
- Přímé odkazy na sekce (například `#istoric`) a tlačítko prohlížeče „zpět“ funguje mezi sekcemi.
- Tisk (pouze zobrazené sekce), sdílení (odkaz, přes nabídku sdílení nebo zkopírovaný do schránky), celá obrazovka, udržení obrazovky zapnuté (tam, kde to prohlížeč umožňuje).
- Praktický deník: volný text, automaticky ukládaný v prohlížeči (`localStorage`, klíč `reiki.jurnal`), ke stažení jako `.txt`, s potvrzením před vymazáním.
- Kartičky ke slovníčku (ve „Slovníčku“ tlačítko „Procvičit pojmy“): vidíte pojem, odkryjete definici, označíte „Věděl(a) jsem“ nebo „Opakovat více“ (kartička se vrátí po 2–4 krocích); známé pojmy se pamatují lokálně (`reiki.glosarCunoscute`) a na konci se dozvíte, kolik jste jich označili. Při tisku jsou skryty.
- Sebehodnocení o 10 otázkách s vysvětlením; pořadí odpovědí se při každém pokusu zamíchá.
- Lokální postup: dokončené sekce jsou v nabídce zaškrtnuty (s počítadlem), na konci každé sekce jsou odkazy „Předchozí / Další“ a nejlepší skóre sebehodnocení se zapamatuje (`localStorage`, klíče `reiki.parcurse` a `reiki.scorMax`; po síti se nic neodesílá).
- Respektuje `prefers-reduced-motion` (animace SVG se zastaví); funguje od šířky 390 px; bez JavaScriptu se všechny sekce zobrazí pod sebou.

## Uživatelská příručka

1. Otevřete stránku a vyberte sekci z nabídky vlevo (na mobilu stiskněte ☰).
2. Vyhledejte pojem v poli pro vyhledávání nahoře; stiskněte Enter nebo vyberte výsledek.
3. Projděte cvičení označená „Exercițiu practic“ („Praktické cvičení“) (jsou to cvičení pozornosti a uvolnění).
4. V „Jurnal“ („Deník“) pište poznámky a deník se automaticky uloží v tomto prohlížeči; „Descarcă (.txt)“ („Stáhnout (.txt)“) vám dá kopii a „Golește“ („Vymazat“) jej trvale smaže.
5. V „Autoevaluare“ („Sebehodnocení“) odpovídejte na otázky; „Reia testul“ („Opakovat test“) odpovědi znovu zamíchá.
6. Tlačítka v horní liště: tisk, sdílení, celá obrazovka, udržení obrazovky zapnuté.

## Soukromí a síť

- Lokální úložiště: praktický deník v `localStorage` (klíč `reiki.jurnal`), plus postup (`reiki.parcurse`, `reiki.scorMax`, `reiki.glosarCunoscute`), na vašem zařízení; nic se nikam neodesílá. Pokud prohlížeč úložiště zablokuje, deník zůstane jen v paměti a prohlížeč při zavření upozorní. `sessionStorage`, IndexedDB a cookies se nepoužívají.
- Síť: aplikace neprovádí žádné síťové požadavky (nemá `fetch`, externí skripty, písma, obrázky ani iframes) a neobsahuje externí odkazy. Politika CSP (`default-src 'none'`) na stránce blokuje jakékoli externí načítání. V `<head>` jsou pouze adresy v metadatech Open Graph (`chiuta.github.io`), ke kterým aplikace nepřistupuje.
- Oprávnění: nežádá žádná oprávnění. „Udržet obrazovku zapnutou“ používá Screen Wake Lock API a „Sdílet“ používá systémovou nabídku sdílení nebo schránku, obojí pouze po stisknutí tlačítka.
- Nulová telemetrie, žádné účty.

## Omezení a upozornění

- Není to lékařský materiál; nenahrazuje lékařskou diagnózu, léčbu ani dohled. Při příznacích navštivte lékaře.
- Reiki nemá vědecké důkazy o účinnosti kromě relaxace a placebo efektu. Panel „Co říkají důkazy“ nyní cituje: Joyce & Herbison, Cochrane 2015 (CD006833); Lee, Pittler & Ernst, Int J Clin Pract 2008;62(6):947-954; Jain & Mills, Int J Behav Med 2010;17(1):1-16; NCCIH. Před dalším citováním ověřte originály.
- Historie se řídí obvyklými zdroji; některé na Západě předávané výklady (zejména Takatiny) badatelé považují za nepřesné. Pět zásad je prezentováno v západní verzi a aplikace upozorňuje, že japonská verze se liší.
- Diagram poloh je ilustrativní, nikoli lékařská mapa.
- Léčba na dálku je popsána jako předpoklad praktikujících, bez důkazu účinku.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; internet nepotřebuje. Pro GitHub Pages publikujte repozitář (soubor `.nojekyll` je přiložen).

## Panel důkazů: přesné zdroje (2026-10-27)

Panel „Co říkají důkazy“ nyní uvádí své zdroje ve všech 8 jazycích: Joyce & Herbison, *Cochrane Database Syst Rev* 2015;(4):CD006833; Lee, Pittler & Ernst, *Int J Clin Pract* 2008;62(6):947-954; Jain & Mills, *Int J Behav Med* 2010;17(1):1-16; NCCIH (NIH) „Reiki“. Formulace zůstává opatrná: nedostatečné důkazy, žádné terapeutické tvrzení.

### Kontrola zdrojů (2026-10-27, 2.0.2)

- **Potvrzeno na stránkách vydavatelů/registrů**: Joyce & Herbison, *Cochrane Database Syst Rev* 2015, číslo 4, CD006833, DOI 10.1002/14651858.CD006833.pub2 (zveřejněno 3. dubna 2015; Cochrane: „nedostatečné důkazy k určení, zda je Reiki užitečné, či nikoli“); Lee, Pittler & Ernst 2008, název, PMID 18410352 a DOI 10.1111/j.1742-1241.2008.01729.x (abstrakt: „důkazy nejsou dostatečné k tvrzení, že reiki je účinnou léčbou jakéhokoli stavu“); Jain & Mills 2010, název a DOI 10.1007/s12529-009-9062-4; stránka NCCIH „Reiki“ (nccih.nih.gov/health/reiki, stránka datovaná prosincem 2018: „nebylo jasně prokázáno, že je účinné pro jakýkoli zdravotní účel“).
- **Nepotvrzeno**: ročník/číslo/stránky `62(6):947-954` (Lee et al.) a `17(1):1-16` (Jain & Mills) nebyly viditelné na stránkách, které jsem mohl otevřít; zůstávají jako ve verzi 2.0.1 a byla doplněna DOI, aby je bylo možné ověřit.
- Přehled Cochrane pochází z roku 2015 (vyhledávání do listopadu 2014); novější verze zde hledána nebyla.

## Licence

MIT — viz soubor LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## English summary

Reiki je jednosouborový offline kurz v rumunštině o Reiki tak, jak ho popisují praktikující: historie, tři stupně, pět zásad, linie, slovníček, praktický deník a kvíz o 10 otázkách. Trvalé upozornění uvádí, že Reiki je duchovní relaxační praxe, nikoli medicína, a nemá vědecké důkazy o léčivém účinku. Aplikace neprovádí žádné síťové požadavky, nepoužívá úložiště prohlížeče a nežádá žádná oprávnění; deník lze stáhnout jako textový soubor. Některé historické body jsou výslovně označeny jako neověřené.

## Historie / Seznam změn

### 1.2.7 — 2026-10-23

- Dotykové cíle alespoň 44 px na dotykových zařízeních (`pointer:coarse`); desktop beze změny.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu

### 1.2.3 — 2026-10-22
- Nativní okna prohlížeče confirm()/prompt() nahrazena vlastními dialogy přeloženými do 8 jazyků (vymazání deníku, ruční zkopírování odkazu).

### 1.1.0 — 2026-10-14
- Záloha a označování dat (fff-kit).

### 12. října 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: v aplikaci se zobrazuje verze a datum poslední aktualizace

### 11. října 2026
- Kartičky ke slovníčku („Procvičit pojmy“, lokální postup v `reiki.glosarCunoscute`); otestováno: úplný průchod, uchování po znovunačtení, axe 0 u obou velikostí.
- Lokální postup učení (dokončené sekce + počítadlo), navigace Předchozí/Další mezi sekcemi, nejlepší skóre kvízu; CSP s `script-src` podle hashe SHA-256, bez `'unsafe-inline'` pro skripty.
- Praktický deník se nyní ukládá lokálně (`localStorage`) a po znovunačtení zůstává; „Golește“ („Vymazat“) jej smaže.
- Výsledky vyhledávání jsou seznam (`ul`) s počtem nalezených sekcí.
- Přidán přístupný `h1` v obsahu (axe `page-has-heading-one` na mobilu); axe 0 porušení při 1280 a 360 px.

Zdroje ověřeny 11. 10. 2026: nebyla citována žádná nová externí fakta; neověřené historické body zůstávají označeny „[neverificat]“
