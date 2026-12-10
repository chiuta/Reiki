# Reiki — interaktivni tečaj

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.1.3 · **Zadnje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna; opisno proučavanje (bez terapijskih tvrdnji) · **Izvan mreže:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Obrazovni tečaj o reikiju (povijest, stupnjevi, načela, rječnik, samoprocjena) u jednoj HTML datoteci koja radi izvan mreže. Praksa utemeljena na vjerovanju, bez znanstvenih dokaza o iscjeljivanju.

**Uživo:** https://chiuta.github.io/Reiki/

![Snimka zaslona](screenshot.en.png)

> **Upozorenje.** Reiki je duhovna praksa opuštanja, a ne liječenje. Ne postoje znanstveni dokazi da liječi ili tretira bilo koju bolest, a „ki energija” nije znanstveno dokazana. Ne odgađajte i ne prekidajte liječenje koje je propisao liječnik. Upozorenje je trajno prikazano pri vrhu svake stranice aplikacije.

## Što je to

Aplikacija za učenje na rumunjskom jeziku o reikiju onako kako ga opisuju praktičari: njegova povijest (Usui, Hayashi, Takata), tri stupnja (Shoden, Okuden, Shinpiden), pet načela, loze i škole, rječnik japanskih pojmova. Sadržaj opisuje što praktičari tvrde; ne tvrdi medicinsku učinkovitost. Povijesne točke koje nisam mogao neovisno provjeriti u tekstu su označene s „[neverificat]” („neprovjereno”).

## Značajke

Provjereno u kodu i u pregledniku:
- 11 odjeljaka (bočni izbornik, ☰ na mobitelu): Uvod, Povijest, Pet načela, Stupnjevi I–III, Praktične primjene (sa SVG dijagramom položaja), Loze i škole, Rječnik, Dnevnik, Samoprocjena.
- Pretraživanje unutar tečaja, neovisno o dijakritičkim znakovima.
- Izravne poveznice na odjeljke (na primjer `#istoric`), a gumb preglednika „natrag” radi među odjeljcima.
- Ispis (samo prikazanog odjeljka), dijeljenje (poveznica, putem izbornika za dijeljenje ili kopirana u međuspremnik), cijeli zaslon, zadržavanje zaslona uključenim (gdje preglednik to dopušta).
- Dnevnik prakse: slobodan tekst, automatski se sprema u pregledniku (`localStorage`, ključ `reiki.jurnal`), može se preuzeti kao `.txt`, uz potvrdu prije brisanja.
- Kartice rječnika (u „Rječniku”, gumb „Vježbaj pojmove”): vidite pojam, otkrivate definiciju, označavate „Znao/la sam” ili „Ponovi više” (kartica se vraća nakon 2–4 koraka); poznati pojmovi pamte se lokalno (`reiki.glosarCunoscute`), a na kraju vam se kaže koliko ste ih označili. Pri ispisu su skrivene.
- Samoprocjena od 10 pitanja s objašnjenjima; redoslijed odgovora miješa se pri svakom pokušaju.
- Lokalni napredak: dovršeni odjeljci označavaju se u izborniku (s brojačem), na kraju svakog odjeljka nalaze se poveznice „Prethodno / Sljedeće”, a pamti se najbolji rezultat samoprocjene (`localStorage`, ključevi `reiki.parcurse` i `reiki.scorMax`; ništa se ne šalje mrežom).
- Poštuje `prefers-reduced-motion` (SVG animacije se zaustavljaju); radi od širine 390 px; bez JavaScripta svi se odjeljci prikazuju jedan ispod drugog.

## Korisnički vodič

1. Otvorite stranicu i odaberite odjeljak iz izbornika s lijeve strane (na mobitelu pritisnite ☰).
2. Potražite pojam u polju za pretraživanje pri vrhu; pritisnite Enter ili odaberite rezultat.
3. Prođite vježbe označene s „Exercițiu practic” („Praktična vježba”) (to su vježbe pažnje i opuštanja).
4. U „Jurnal” („Dnevnik”) pišite bilješke, a dnevnik se automatski sprema u ovom pregledniku; „Descarcă (.txt)” („Preuzmi (.txt)”) daje vam kopiju, a „Golește” („Izbriši”) ga trajno briše.
5. U „Autoevaluare” („Samoprocjena”) odgovarajte na pitanja; „Reia testul” („Ponovi test”) ponovno miješa odgovore.
6. Gumbi na gornjoj traci: ispis, dijeljenje, cijeli zaslon, zadrži zaslon uključenim.

## Privatnost i mreža

- Lokalna pohrana: dnevnik prakse u `localStorage` (ključ `reiki.jurnal`), plus napredak (`reiki.parcurse`, `reiki.scorMax`, `reiki.glosarCunoscute`), na vašem uređaju; ništa se nikamo ne šalje. Ako preglednik blokira pohranu, dnevnik ostaje samo u memoriji, a preglednik upozorava pri zatvaranju. `sessionStorage`, IndexedDB i kolačići se ne koriste.
- Mreža: aplikacija ne šalje nikakve mrežne zahtjeve (nema `fetch`, vanjskih skripti, fontova, slika ni iframeova) i ne sadrži vanjske poveznice. CSP pravilo (`default-src 'none'`) na stranici blokira svako vanjsko učitavanje. U `<head>` postoje samo adrese u Open Graph metapodacima (`chiuta.github.io`), kojima aplikacija ne pristupa.
- Dopuštenja: ne traži nikakva dopuštenja. „Zadrži zaslon uključenim” koristi Screen Wake Lock API, a „Podijeli” koristi sustavski izbornik za dijeljenje ili međuspremnik, oboje samo kad pritisnete gumb.
- Nula telemetrije, bez računa.

## Ograničenja i upozorenja

- Nije medicinski materijal; ne zamjenjuje medicinsku dijagnozu, liječenje ni nadzor. Kod simptoma obratite se liječniku.
- Reiki nema znanstvenih dokaza o učinkovitosti osim opuštanja i placebo učinka. Ploča „Što kažu dokazi” sada navodi: Joyce & Herbison, Cochrane 2015 (CD006833); Lee, Pittler & Ernst, Int J Clin Pract 2008;62(6):947-954; Jain & Mills, Int J Behav Med 2010;17(1):1-16; NCCIH. Provjerite izvornike prije daljnjeg citiranja.
- Povijest slijedi uobičajene izvore; istraživači neke priče prenesene na Zapadu (osobito Takatine) smatraju netočnima. Pet načela prikazano je u zapadnoj verziji, a aplikacija napominje da se japanska verzija razlikuje.
- Dijagram položaja je ilustrativan, nije medicinska karta.
- Praksa na daljinu opisana je kao pretpostavka praktičara, bez dokaza o učinku.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; internet nije potreban. Za GitHub Pages objavite repozitorij (datoteka `.nojekyll` je uključena).

## Ploča dokaza: točni izvori (2026-10-27)

Ploča „Što kažu dokazi” sada navodi svoje izvore na svih 8 jezika: Joyce & Herbison, *Cochrane Database Syst Rev* 2015;(4):CD006833; Lee, Pittler & Ernst, *Int J Clin Pract* 2008;62(6):947-954; Jain & Mills, *Int J Behav Med* 2010;17(1):1-16; NCCIH (NIH) „Reiki”. Formulacija ostaje oprezna: nedovoljno dokaza, bez terapijske tvrdnje.

### Provjera izvora (2026-10-27, 2.0.2)

- **Potvrđeno na stranicama izdavača/registara**: Joyce & Herbison, *Cochrane Database Syst Rev* 2015, broj 4, CD006833, DOI 10.1002/14651858.CD006833.pub2 (objavljeno 3. travnja 2015.; Cochrane: „nedovoljno dokaza da bi se moglo reći je li reiki koristan ili ne”); Lee, Pittler & Ernst 2008, naslov, PMID 18410352 i DOI 10.1111/j.1742-1241.2008.01729.x (sažetak: „dokazi su nedovoljni da bi se sugeriralo da je reiki učinkovit tretman za bilo koje stanje”); Jain & Mills 2010, naslov i DOI 10.1007/s12529-009-9062-4; stranica NCCIH „Reiki” (nccih.nih.gov/health/reiki, stranica datirana prosincem 2018.: „nije jasno pokazano da je učinkovit u bilo koju svrhu povezanu sa zdravljem”).
- **Nije potvrđeno**: volumen/broj/stranice `62(6):947-954` (Lee i sur.) i `17(1):1-16` (Jain & Mills) nisu bili vidljivi na stranicama koje sam mogao otvoriti; ostaju kao u 2.0.1, a DOI-jevi su dodani kako bi se mogli provjeriti.
- Cochrane pregled potječe iz 2015. (pretraživanje do studenoga 2014.); novija verzija ovdje nije tražena.

## Licencija

MIT — vidi datoteku LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak na engleskom

Reiki je jednodatotečni tečaj na rumunjskom jeziku, koji radi izvan mreže, o reikiju onako kako ga opisuju praktičari: povijest, tri stupnja, pet načela, loze, rječnik, dnevnik prakse i kviz od 10 pitanja. Trajna obavijest navodi da je reiki duhovna praksa opuštanja, a ne medicina, i da nema znanstvenih dokaza o iscjeljivanju. Aplikacija ne šalje mrežne zahtjeve, ne koristi pohranu preglednika i ne traži dopuštenja; dnevnik se može preuzeti kao tekstualna datoteka. Neke povijesne točke izričito su označene kao neprovjerene.

## Povijest / Popis promjena

### 1.2.7 — 2026-10-23

- Dodirne površine od najmanje 44 px na uređajima s dodirom (`pointer:coarse`); stolno računalo nepromijenjeno.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dodirne površine i minimalna veličina teksta.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracija, zaštita od clickjackinga

### 1.2.3 — 2026-10-22
- Izvorni okviri preglednika confirm()/prompt() zamijenjeni su vlastitim dijalozima prevedenima na 8 jezika (brisanje dnevnika, ručno kopiranje poveznice).

### 1.1.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 12. listopada 2026. (v1.0.0)
- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026.
- Kartice rječnika („Vježbaj pojmove”, lokalni napredak u `reiki.glosarCunoscute`); testirano: potpuni prolaz, trajnost nakon ponovnog učitavanja, axe 0 u obje veličine.
- Lokalni napredak učenja (dovršeni odjeljci + brojač), navigacija Prethodno/Sljedeće među odjeljcima, najbolji rezultat kviza; CSP sa `script-src` prema SHA-256 hashu, bez `'unsafe-inline'` za skripte.
- Dnevnik prakse sada se sprema lokalno (`localStorage`) i ostaje nakon ponovnog učitavanja; „Golește” („Izbriši”) ga briše.
- Rezultati pretraživanja su popis (`ul`) s brojem pronađenih odjeljaka.
- Dodan je pristupačan `h1` u sadržaj (axe `page-has-heading-one` na mobitelu); axe 0 prekršaja pri 1280 i 360 px.

Izvori provjereni 11.10.2026.: nisu navedene nove vanjske činjenice; neprovjerene povijesne točke ostaju označene s „[neverificat]”
