# Reiki — kurs interaktiv

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.1.3 · **Përditësimi i fundit:** 22 nëntor 2026

**Statusi:** i qëndrueshëm; studim përshkrues (pa pretendime terapeutike) · **Offline:** plotësisht (pa kërkesa rrjeti)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një kurs edukativ mbi Reiki-n (histori, shkallët, parimet, fjalorth, vetëvlerësim), në një skedar të vetëm HTML që punon offline. Një praktikë e bazuar në besim, pa dëshmi shkencore shërimi.

**Drejtpërdrejt:** https://chiuta.github.io/Reiki/

![Pamje ekrani](screenshot.en.png)

> **Paralajmërim.** Reiki është një praktikë shpirtërore relaksimi, jo një trajtim mjekësor. Nuk ka dëshmi shkencore se ai shëron ose trajton ndonjë sëmundje, dhe „energjia ki“ nuk është demonstruar shkencërisht. Mos e shtyni dhe mos e ndërprisni një trajtim të përshkruar nga mjeku. Paralajmërimi shfaqet përherë në krye të çdo faqeje të aplikacionit.

## Çfarë është

Një aplikacion mësimor në rumanisht mbi Reiki-n ashtu siç e përshkruajnë praktikuesit: historia e tij (Usui, Hayashi, Takata), tri shkallët (Shoden, Okuden, Shinpiden), pesë parimet, linjat dhe shkollat, një fjalorth termash japonezë. Përmbajtja përshkruan çfarë pretendojnë praktikuesit; ajo nuk pohon efikasitet mjekësor. Pikat historike që nuk i kam mundur t'i verifikoj në mënyrë të pavarur janë shënuar në tekst me „[neverificat]“ („i paverifikuar“).

## Veçoritë

Kontrolluar në kod dhe në shfletues:
- 11 seksione (menu anësore, ☰ në celular): Hyrje, Historia, Pesë parimet, Shkallët I–III, Zbatime praktike (me një diagram SVG të pozicioneve), Linjat dhe shkollat, Fjalorthi, Ditari, Vetëvlerësimi.
- Kërkim brenda kursit, i pandjeshëm ndaj shenjave diakritike.
- Lidhje të drejtpërdrejta me seksionet (për shembull `#istoric`), dhe butoni „mbrapa“ i shfletuesit funksionon mes seksioneve.
- Printim (vetëm seksioni i shfaqur), ndarje (lidhje, përmes menusë së ndarjes ose e kopjuar në clipboard), ekran i plotë, mbajtje e ekranit ndezur (aty ku e lejon shfletuesi).
- Ditari i praktikës: tekst i lirë, ruhet automatikisht në shfletues (`localStorage`, çelësi `reiki.jurnal`), mund të shkarkohet si `.txt`, me konfirmim para pastrimit.
- Kartat e fjalorthit (te „Fjalorthi“, butoni „Ushtro termat“): shihni termin, shfaqni përkufizimin, shënoni „E dija“ ose „Përsërit më shumë“ (karta kthehet pas 2–4 hapash); termat e njohur mbahen mend lokalisht (`reiki.glosarCunoscute`), dhe në fund ju thuhet sa keni shënuar. Fshihen gjatë printimit.
- Një vetëvlerësim me 10 pyetje me shpjegime; rendi i përgjigjeve përzihet në çdo provë.
- Përparimi lokal: seksionet e përfunduara shënohen në menu (me një numërues), në fund të çdo seksioni ka lidhje „Para / Pas“, dhe rezultati më i mirë i vetëvlerësimit mbahet mend (`localStorage`, çelësat `reiki.parcurse` dhe `reiki.scorMax`; asgjë nuk dërgohet nëpër rrjet).
- Respekton `prefers-reduced-motion` (animacionet SVG ndalen); punon nga gjerësia 390 px; pa JavaScript të gjitha seksionet shfaqen njëri nën tjetrin.

## Udhëzues përdorimi

1. Hapni faqen dhe zgjidhni një seksion nga menuja në të majtë (në celular shtypni ☰).
2. Kërkoni një term në fushën e kërkimit lart; shtypni Enter ose zgjidhni një rezultat.
3. Kaloni nëpër ushtrimet e shënuara „Exercițiu practic“ („Ushtrim praktik“) (janë ushtrime vëmendjeje dhe relaksimi).
4. Te „Jurnal“ („Ditari“) shkruani shënime dhe ditari ruhet automatikisht në këtë shfletues; „Descarcă (.txt)“ („Shkarko (.txt)“) ju jep një kopje, dhe „Golește“ („Pastro“) e fshin përgjithmonë.
5. Te „Autoevaluare“ („Vetëvlerësimi“) përgjigjuni pyetjeve; „Reia testul“ („Rifillo testin“) i përzien përsëri përgjigjet.
6. Butonat në shiritin e sipërm: printim, ndarje, ekran i plotë, mbajtje e ekranit ndezur.

## Privatësia dhe rrjeti

- Ruajtja lokale: ditari i praktikës, në `localStorage` (çelësi `reiki.jurnal`), plus përparimi (`reiki.parcurse`, `reiki.scorMax`, `reiki.glosarCunoscute`), në pajisjen tuaj; asgjë nuk dërgohet askund. Nëse shfletuesi bllokon ruajtjen, ditari mbetet vetëm në kujtesë dhe shfletuesi paralajmëron kur mbyllet. `sessionStorage`, IndexedDB dhe cookie-t nuk përdoren.
- Rrjeti: aplikacioni nuk bën asnjë kërkesë rrjeti (nuk ka `fetch`, skripte të jashtme, shkronja, imazhe ose iframes) dhe nuk përmban lidhje të jashtme. Një politikë CSP (`default-src 'none'`) në faqe bllokon çdo ngarkim të jashtëm. Në `<head>` ka vetëm adresa në metadatat Open Graph (`chiuta.github.io`), të cilave aplikacioni nuk u qaset.
- Lejet: nuk kërkon asnjë leje. „Mbaj ekranin ndezur“ përdor Screen Wake Lock API, dhe „Ndaj“ përdor menunë e ndarjes të sistemit ose clipboard-in, të dyja vetëm kur shtypni butonin.
- Zero telemetri, pa llogari.

## Kufizimet dhe paralajmërimet

- Nuk është material mjekësor; nuk zëvendëson diagnozën, trajtimin ose mbikëqyrjen mjekësore. Për simptoma, shkoni te mjeku.
- Reiki nuk ka dëshmi shkencore efikasiteti përtej relaksimit dhe efektit placebo. Paneli „Çfarë thonë dëshmitë“ tani citon: Joyce & Herbison, Cochrane 2015 (CD006833); Lee, Pittler & Ernst, Int J Clin Pract 2008;62(6):947-954; Jain & Mills, Int J Behav Med 2010;17(1):1-16; NCCIH. Kontrolloni origjinalet para se të citoni më tej.
- Historia ndjek burimet e zakonshme; disa rrëfime të përcjella në Perëndim (sidomos ato që lidhen me Takata-n) konsiderohen të pasakta nga studiuesit. Pesë parimet paraqiten në versionin perëndimor, dhe aplikacioni shënon se versioni japonez ndryshon.
- Diagrami i pozicioneve është ilustrues, jo hartë mjekësore.
- Praktika në distancë përshkruhet si premisë e praktikuesve, pa dëshmi efekti.

## Ekzekutimi lokal / offline

Shkarkoni `index.html` dhe hapeni në një shfletues; nuk ka nevojë për internet. Për GitHub Pages, publikoni depon (skedari `.nojekyll` është i përfshirë).

## Paneli i dëshmive: burimet e sakta (2026-10-27)

Paneli „Çfarë thonë dëshmitë“ tani i rendit burimet e tij në të 8 gjuhët: Joyce & Herbison, *Cochrane Database Syst Rev* 2015;(4):CD006833; Lee, Pittler & Ernst, *Int J Clin Pract* 2008;62(6):947-954; Jain & Mills, *Int J Behav Med* 2010;17(1):1-16; NCCIH (NIH) „Reiki“. Formulimi mbetet i matur: dëshmi të pamjaftueshme, pa pretendim terapeutik.

### Kontrolli i burimeve (2026-10-27, 2.0.2)

- **Konfirmuar në faqet e botuesve/regjistrave**: Joyce & Herbison, *Cochrane Database Syst Rev* 2015, numri 4, CD006833, DOI 10.1002/14651858.CD006833.pub2 (botuar më 3 prill 2015; Cochrane: „dëshmi të pamjaftueshme për të thënë nëse Reiki është i dobishëm apo jo“); Lee, Pittler & Ernst 2008, titulli, PMID 18410352 dhe DOI 10.1111/j.1742-1241.2008.01729.x (abstrakti: „dëshmitë janë të pamjaftueshme për të sugjeruar se reiki është një trajtim efektiv për ndonjë gjendje“); Jain & Mills 2010, titulli dhe DOI 10.1007/s12529-009-9062-4; faqja NCCIH „Reiki“ (nccih.nih.gov/health/reiki, faqe e datuar dhjetor 2018: „nuk është treguar qartë se është efektiv për ndonjë qëllim të lidhur me shëndetin“).
- **Të pakonfirmuara**: vëllimi/numri/faqet `62(6):947-954` (Lee et al.) dhe `17(1):1-16` (Jain & Mills) nuk dukeshin në faqet që mund të hapja; mbeten si në 2.0.1 dhe u shtuan DOI-t që të mund të kontrollohen.
- Rishikimi Cochrane është i vitit 2015 (kërkimi deri në nëntor 2014); këtu nuk u kërkua një version më i ri.

## Licenca

MIT — shihni skedarin LICENSE.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## English summary

Reiki është një kurs me një skedar të vetëm, offline, në rumanisht mbi Reiki-n ashtu siç e përshkruajnë praktikuesit: histori, tri shkallë, pesë parime, linja, fjalorth, ditar praktike dhe një kuiz me 10 pyetje. Një njoftim i përhershëm thotë se Reiki është një praktikë shpirtërore relaksimi, jo mjekësi, dhe nuk ka dëshmi shkencore shërimi. Aplikacioni nuk bën kërkesa rrjeti, nuk përdor ruajtje të shfletuesit dhe nuk kërkon leje; ditari mund të shkarkohet si skedar teksti. Disa pika historike janë shënuar shprehimisht si të paverifikuara.

## Historiku / Regjistri i ndryshimeve

### 1.2.7 — 2026-10-23

- Zona prekjeje prej të paktën 44 px në pajisjet me prekje (`pointer:coarse`); desktopi pa ndryshim.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: zona prekjeje dhe madhësia minimale e tekstit.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 përsëritje, mbrojtje kundër clickjacking

### 1.2.3 — 2026-10-22
- Kutitë natyrale të shfletuesit confirm()/prompt() u zëvendësuan me dialogë të vetë, të përkthyer në 8 gjuhë (pastrimi i ditarit, kopjimi manual i lidhjes).

### 1.1.0 — 2026-10-14
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 12 tetor 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026
- Kartat e fjalorthit („Ushtro termat“, përparim lokal te `reiki.glosarCunoscute`); testuar: kalim i plotë, qëndrueshmëri pas rifreskimit, axe 0 në të dy madhësitë.
- Përparim lokal mësimi (seksione të përfunduara + numërues), navigim Para/Pas mes seksioneve, rezultati më i mirë i kuizit; CSP me `script-src` sipas hash-it SHA-256, pa `'unsafe-inline'` për skriptet.
- Ditari i praktikës tani ruhet lokalisht (`localStorage`) dhe mbetet pas rifreskimit; „Golește“ („Pastro“) e fshin.
- Rezultatet e kërkimit janë një listë (`ul`) me numrin e seksioneve të gjetura.
- U shtua një `h1` i qasshëm në përmbajtje (axe `page-has-heading-one` në celular); axe 0 shkelje në 1280 dhe 360 px.

Burimet u kontrolluan më 11.10.2026: nuk u cituan fakte të reja të jashtme; pikat historike të paverifikuara mbeten të shënuara „[neverificat]“
