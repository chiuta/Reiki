# Reiki — interaktivno kurso

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.1.3 · **Palutni nevipe:** 22 noemvrie 2026

**Statuso:** stabilno; opisino siklaripe (bi terapeutikane phenimata) · **Offline:** sa (bi rețeaua o ciro)

Čhiba e interfejsoske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh siklyovno kurso pe Reiki (istoria, gradurea, principie, glosaro, korkoro-dikhipe), ande jekh offline HTML fajlo. Jekh practika so si pe pačiv, bi nauke dokazurea e sasťaripeske.

**Direkt:** https://chiuta.github.io/Reiki/

![Screenshot](screenshot.en.png)

> **Dičharipe.** O Reiki si jekh duhovnikano practika e usurinipeske, na medikalno sastaripe. Naj nauke dokazurea hoj sasťarel vaj ikerel varesavi nasvalipe, thaj i „energia ki” nai dokazime nauciko. Ma thov pe palal vaj ma achav e sastaripe so dindža les o doktoro. O dičharipe si sa o ciro avri po vurdo pe sa e phajina e aplikacijaki.

## So si

Jekh siklyovni aplikacija ande rumunikani čhib pe Reiki sar les phenen e practikantura: lesko istoria (Usui, Hayashi, Takata), e trin gradurea (Shoden, Okuden, Shinpiden), e panč principie, e linie thaj škole, jekh glosaro e japonikane termenenca. O pharipe phenel so phenen e practikantura; na phenel medikalno efikasitate. E istorikane punkturea save me na šaj kerdem te dikhav korkoro len sar chačipe si markime ando teksto „[neverificat]” („na verificime”).

## Funkcie

Verificime ando kodo thaj ando brauzero:
- 11 sekcie (menyu pe rig, ☰ pe mobilo): Introdukcia, Istoria, E panč principie, Gradurea I–III, Practikane aplikacie (jekhe SVG diagramasa e pozicienge), Linie thaj škole, Glosaro, Jurnalo, Korkoro-dikhipe.
- Rodipe ando kurso, so na dikhel e diakritikane semnuria.
- Direkto linkuri ka e sekcie (sar `#istoric`), thaj o buton „palal” e brauzereskoro kerel buti maškar e sekcie.
- Printaripe (numa e sekcia so si dikhli), ushtaripe (linko, andar o menyu e ushtaripeskoro vaj kopirime ando clipboard), sa o ekrano, ikaripe e ekranoskoro phirdo (kaj o brauzero mukhel).
- Jurnalo e practikake: svobodno teksto, rakhlo korkoro ando brauzero (`localStorage`, cheia `reiki.jurnal`), šaj te ladin les sar `.txt`, jekha konfirmaciasa angle te čisti.
- Flashcard e glosareske (ando „Glosaro”, o buton „Kerav e termenen”): dikhes o termeno, phuterdes e definicia, markines „Džanavas les” vaj „Te irinav buteder” (i karta boldel pale pal 2–4 pašuvimata); e džanle termenea si rakhle local (`reiki.glosarCunoscute`), thaj ando agor phenen tuke kobor markindal. Garude si kana printin.
- Jekh korkoro-dikhipe e 10 pućhipenca e ikalimasa; o rendo e dinde-ikhlimeske si ameshkime sa e pherdi.
- Lokalno progreso: e kerde sekcie si markime ando menyu (jekha ginarasa), ando agor sa sekciake si linkuri „Anglal / Palal”, thaj o maj lačho rezultato e korkoro-dikhipeskoro si rakhlo (`localStorage`, cheia `reiki.parcurse` thaj `reiki.scorMax`; ništo na bičhalel ande rețea).
- Dikhel `prefers-reduced-motion` (e SVG animacie achen); kerel buti katar 390 px kana si bari; bi JavaScript sa e sekcie si dikhle jekh tele aver.

## Ghid e xasnaritoreske

1. Phuter i phajina thaj certin jekh sekcia andar o menyu pe čhuči rig (pe mobilo, thab ☰).
2. Rod jekh termeno ando fusa e rodipeske opre; thab Enter vaj certin jekh rezultato.
3. Ker e exerciciuri markime „Exercițiu practic” („Practikano exercicio”) (si exerciciuri e ušťaripeske thaj e usurinipeske).
4. Ando „Jurnal” („Jurnalo”) ramos nota thaj o jurnalo rakhlo korkoro ando kava brauzero; „Descarcă (.txt)” („Ladin (.txt)”) del tut jekh kopia, thaj „Golește” („Čisti”) čisti les sagda.
5. Ando „Autoevaluare” („Korkoro-dikhipe”) del jakhaja pe e pućhipena; „Reia testul” („Kerav palpale o test”) ameshkel palpale e dinde-ikhlimata.
6. E butona andar o barvalo opre: printaripe, ushtaripe, sa o ekrano, ikaripe e ekranoskoro phirdo.

## Privatnost thaj rețea

- Lokalno rakhipe: o jurnalo e practikako, ando `localStorage` (cheia `reiki.jurnal`), ple progreso (`reiki.parcurse`, `reiki.scorMax`, `reiki.glosarCunoscute`), pe ćiro aparato; ništo na bičhalel ande khanči. Te blokinel o brauzero o rakhipe, o jurnalo ačhel numa ande memoria thaj o brauzero dičharel kana phandel. `sessionStorage`, IndexedDB thaj cookies na si xasnaime.
- Rețea: i aplikacija na kerel khonikaso rețeaua rodipe (naj la `fetch`, avrijal scripturea, fonturea, ikonurea vaj iframe) thaj naj la avrijal linkuri. Jekh politika CSP (`default-src 'none'`) ando phajina phandel sa avrijal ladipe. Ando `<head>` si numa adresi ande Open Graph metadata (`chiuta.github.io`), save i aplikacija na džal pe lende.
- Permisie: na manglel khonikaso permisia. „Ikaripe e ekranoskoro phirdo” xasnal e Screen Wake Lock API, thaj „Ushtaripe” xasnal e sistemoskoro menyu e ushtaripeskoro vaj o clipboard, duj numa kana thabes o buton.
- Zero telemetria, bi akaunturea.

## Limite thaj dičharipea

- Na si medikalno materialo; na ačhel tele e medikalno diagnoza, sastaripe vaj dikhipe. Te si tut simptomi, dža ko doktoro.
- O Reiki naj les nauke dokazurea e efikasitateske pašo usurinipe thaj o placebo efekto. O panelo „So phenen e dokazurea” akana anel: Joyce & Herbison, Cochrane 2015 (CD006833); Lee, Pittler & Ernst, Int J Clin Pract 2008;62(6):947-954; Jain & Mills, Int J Behav Med 2010;17(1):1-16; NCCIH. Dikh e originalia angle te citines buteder.
- O istoria džal pal e dukhne izvorea; nesave rakirimata so ladine ando Vest (maj but e Takatake) si dikhle sar na čače e rodenge. E panč principie si sikade ando vestikano verzia, thaj i aplikacija phenel hoj i japonikani verzia si aver.
- O diagrama e poziciengiri si ilustrativno, na medikalno harta.
- O practika pe dur si opisimi sar jekh premisa e practikanturenji, bi dokazo e efektoske.

## Kerdaripe lokal / offline

Ladin `index.html` thaj phuter les ando brauzero; na mangel internet. Pale GitHub Pages, publikin o repozitorio (o fajlo `.nojekyll` si pe late).

## Panelo e dokazurengo: čače izvorea (2026-10-27)

O panelo „So phenen e dokazurea” akana del pe izvorea ande sa e 8 čhiba: Joyce & Herbison, *Cochrane Database Syst Rev* 2015;(4):CD006833; Lee, Pittler & Ernst, *Int J Clin Pract* 2008;62(6):947-954; Jain & Mills, *Int J Behav Med* 2010;17(1):1-16; NCCIH (NIH) „Reiki”. O phenipe ačhel kiš-kiš: naj dosta dokazurea, bi terapeutikane phenimata.

### Verificipe e izvorengo (2026-10-27, 2.0.2)

- **Konfirmime pe e phajine e editoreskere/registrengere**: Joyce & Herbison, *Cochrane Database Syst Rev* 2015, Issue 4, CD006833, DOI 10.1002/14651858.CD006833.pub2 (publikime 3 aprilie 2015; Cochrane: „insufficient evidence to say whether or not Reiki is useful”); Lee, Pittler & Ernst 2008, titlo, PMID 18410352 thaj DOI 10.1111/j.1742-1241.2008.01729.x (rezumato: „the evidence is insufficient to suggest that reiki is an effective treatment for any condition”); Jain & Mills 2010, titlo thaj DOI 10.1007/s12529-009-9062-4; i phajina NCCIH „Reiki” (nccih.nih.gov/health/reiki, phajina datime decemvrie 2018: „hasn't been clearly shown to be effective for any health-related purpose”).
- **Na konfirmime**: o volumo/numero/phajine `62(6):947-954` (Lee et al.) thaj `17(1):1-16` (Jain & Mills) na sas dikhle pe e phajine save šaj phuterdem; ačhen sar sas ando 2.0.1 thaj e DOI si thode te šaj te verificin len.
- O review Cochrane si katar 2015 (rodipe dži ko noemvrie 2014); jekh maj nevo verzia na rodlja kathe.

## Licenca

MIT — dikh o fajlo LICENSE.

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato ande anglikani čhib

O Reiki si jekh kurso ande rumunikani čhib, ande jekh offline fajlo, pe Reiki sar les phenen e practikantura: istoria, trin gradurea, panč principie, linie, glosaro, jurnalo e practikako thaj jekh kviz e 10 pućhipenca. Jekh sa o ciro notica phenel hoj o Reiki si jekh duhovnikano practika e usurinipeske, na medicina, thaj naj les nauke dokazurea e sasťaripeske. I aplikacija na kerel rețeaua rodipea, na xasnal o rakhipe e brauzereskoro thaj na manglel khonikaso permisia; o jurnalo šaj te ladines les sar jekh teksto fajlo. Nesave istorikane punkturea si phende sar na verificime.

## Istoria / Lil e paruvimengo

### 1.2.7 — 2026-10-23

- Tuš-ciljurea sar minimum 44 px pe e aparaturea e tušipeskere (`pointer:coarse`); pe desktop ništo na paruvdilo.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: tuš-ciljurea thaj minimalno baripe e tekstoskoro.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracie, arakhipe pale clickjacking

### 1.2.3 — 2026-10-22
- E nativnone confirm()/prompt() kutie e brauzereskere ladine pe peskere dialogurea, terdžardine ande 8 čhiba (čistipe e jurnaloskoro, kopiripe e linkoskoro manualno).

### 1.1.0 — 2026-10-14
- Backup thaj markiripe e datengoro (fff-kit).

### 12 oktombrie 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: i verzia thaj i data e palutne nevipeskiri si dikhli ande aplikacija

### 11 oktombrie 2026
- Flashcard e glosareske („Kerav e termenen”, lokalno progreso ando `reiki.glosarCunoscute`); testime: sa o prejdipe, rakhipe palal o reload, axe 0 pe duj mareja.
- Lokalno progreso e siklaripeskoro (kerde sekcie + ginarasa), navigacia Anglal/Palal maškar e sekcie, o maj lačho rezultato e testoskoro; CSP e `script-src` pal hash SHA-256, bi `'unsafe-inline'` e scripturenge.
- O jurnalo e practikako akana si rakhlo lokal (`localStorage`) thaj ačhel palal o reload; „Golește” („Čisti”) čisti les.
- E rezultatea e rodipeskere si jekh lista (`ul`) e ginarasa e sekcienge so si arakhle.
- Thodo jekh dostupno `h1` ando pharipe (axe `page-has-heading-one` pe mobilo); axe 0 violacie pe 1280 thaj 360 px.

Izvorea verificime 11.10.2026: na sas anle neve avrijal faktea; e istorikane punkturea so na si verificime ačhen markime „[neverificat]”
