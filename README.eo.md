# Reiki — interaga kurso

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.1.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila; priskriba studo (sen terapiaj asertoj) · **Senrete:** tute (neniuj retaj petoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Eduka kurso pri Reiki (historio, gradoj, principoj, glosaro, memtakso), en unu, senreta HTML-dosiero. Kredo-bazita praktiko, sen scienca pruvo de resanigo.

**Rekte:** https://chiuta.github.io/Reiki/

![Ekrankopio](screenshot.en.png)

> **Averto.** Reiki estas spirita malstreĉiĝa praktiko, ne medicina kuracado. Ne ekzistas scienca pruvo, ke ĝi resanigas aŭ kuracas ian malsanon, kaj la „ki-energio“ ne estas science pruvita. Ne prokrastu kaj ne ĉesigu kuracadon preskribitan de kuracisto. La averto estas montrata konstante supre de ĉiu paĝo de la aplikaĵo.

## Kio ĝi estas

Lernoaplikaĵo en la rumana pri Reiki tiel, kiel priskribas ĝin la praktikantoj: ĝia historio (Usui, Hayashi, Takata), la tri gradoj (Shoden, Okuden, Shinpiden), la kvin principoj, genlinioj kaj lernejoj, glosaro de japanaj terminoj. La enhavo priskribas tion, kion asertas la praktikantoj; ĝi ne asertas medicinan efikecon. Historiaj punktoj, kiujn mi ne povis nedepende kontroli, estas markitaj en la teksto per „[neverificat]“ („nekontrolita“).

## Funkcioj

Kontrolita en kodo kaj en retumilo:
- 11 sekcioj (flanka menuo, ☰ en poŝtelefono): Enkonduko, Historio, La kvin principoj, Gradoj I–III, Praktikaj aplikoj (kun SVG-diagramo de la pozicioj), Genlinioj kaj lernejoj, Glosaro, Taglibro, Memtakso.
- Serĉo en la kurso, nesentema pri supersignoj.
- Rektaj ligiloj al sekcioj (ekzemple `#istoric`), kaj la butono „reen“ de la retumilo funkcias inter sekcioj.
- Presado (nur de la montrata sekcio), kunhavigo (ligilo, per la kunhaviga menuo aŭ kopiita al la poŝo), plena ekrano, konservado de la ekrano ŝaltita (kie la retumilo permesas tion).
- Praktika taglibro: libera teksto, aŭtomate konservata en la retumilo (`localStorage`, ŝlosilo `reiki.jurnal`), elŝutebla kiel `.txt`, kun konfirmo antaŭ forviŝo.
- Glosaraj kartoj (en „Glosaro“, la butono „Ekzercu la terminojn“): vi vidas la terminon, malkaŝas la difinon, markas „Mi sciis“ aŭ „Ripetu pli“ (la karto revenas post 2–4 paŝoj); konataj terminoj estas memorataj loke (`reiki.glosarCunoscute`), kaj fine oni diras al vi, kiom vi markis. Ili estas kaŝitaj dum presado.
- Memtakso de 10 demandoj kun klarigoj; la ordo de la respondoj estas miksita ĉe ĉiu provo.
- Loka progreso: finitaj sekcioj estas markitaj en la menuo (kun nombrilo), ĉe la fino de ĉiu sekcio estas ligiloj „Antaŭa / Sekva“, kaj la plej bona rezulto de la memtakso estas memorata (`localStorage`, ŝlosiloj `reiki.parcurse` kaj `reiki.scorMax`; nenio estas sendata tra la reto).
- Respektas `prefers-reduced-motion` (SVG-animacioj haltas); funkcias ekde larĝo 390 px; sen JavaScript ĉiuj sekcioj estas montrataj unu sub la alia.

## Uzantogvidilo

1. Malfermu la paĝon kaj elektu sekcion el la maldekstra menuo (en poŝtelefono premu ☰).
2. Serĉu terminon en la serĉkampo supre; premu Enter aŭ elektu rezulton.
3. Trairu la ekzercojn markitajn „Exercițiu practic“ („Praktika ekzerco“) (ili estas ekzercoj de atento kaj malstreĉiĝo).
4. En „Jurnal“ („Taglibro“) skribu notojn kaj la taglibro estas aŭtomate konservata en ĉi tiu retumilo; „Descarcă (.txt)“ („Elŝuti (.txt)“) donas al vi kopion, kaj „Golește“ („Vakigi“) forigas ĝin porĉiame.
5. En „Autoevaluare“ („Memtakso“) respondu la demandojn; „Reia testul“ („Rekomenci la teston“) denove miksas la respondojn.
6. La butonoj en la supra breto: presi, kunhavigi, plena ekrano, konservi la ekranon ŝaltita.

## Privateco kaj reto

- Loka konservado: la praktika taglibro, en `localStorage` (ŝlosilo `reiki.jurnal`), plus progreso (`reiki.parcurse`, `reiki.scorMax`, `reiki.glosarCunoscute`), en via aparato; nenio estas sendata ien. Se la retumilo blokas konservadon, la taglibro restas nur en memoro kaj la retumilo avertas dum fermo. `sessionStorage`, IndexedDB kaj kuketoj ne estas uzataj.
- Reto: la aplikaĵo faras neniun retan peton (ĝi ne havas `fetch`, eksterajn skriptojn, tiparojn, bildojn aŭ iframes) kaj enhavas neniujn eksterajn ligilojn. CSP-politiko (`default-src 'none'`) en la paĝo blokas ajnan eksteran ŝarĝon. En `<head>` estas nur adresoj en la metadatenoj Open Graph (`chiuta.github.io`), al kiuj la aplikaĵo ne aliras.
- Permesoj: ĝi petas neniujn permesojn. „Konservi la ekranon ŝaltita“ uzas la Screen Wake Lock API, kaj „Kunhavigi“ uzas la sisteman kunhavigan menuon aŭ la poŝon, ambaŭ nur kiam vi premas la butonon.
- Nula telemetrio, neniuj kontoj.

## Limoj kaj avertoj

- Ĝi ne estas medicina materialo; ĝi ne anstataŭas medicinan diagnozon, kuracadon aŭ kontrolon. Ĉe simptomoj, konsultu kuraciston.
- Reiki ne havas sciencan pruvon de efikeco preter malstreĉiĝo kaj placebo-efiko. La panelo „Kion diras la pruvoj“ nun citas: Joyce & Herbison, Cochrane 2015 (CD006833); Lee, Pittler & Ernst, Int J Clin Pract 2008;62(6):947-954; Jain & Mills, Int J Behav Med 2010;17(1):1-16; NCCIH. Kontrolu la originalojn antaŭ plia citado.
- La historio sekvas la kutimajn fontojn; kelkaj rakontoj transdonitaj en la Okcidento (precipe tiuj pri Takata) estas konsiderataj malĝustaj de esploristoj. La kvin principoj estas prezentitaj en la okcidenta versio, kaj la aplikaĵo notas, ke la japana versio diferencas.
- La diagramo de pozicioj estas ilustra, ne medicina mapo.
- Fora praktiko estas priskribita kiel premiso de la praktikantoj, sen pruvo de efiko.

## Funkciigo loke / senrete

Elŝutu `index.html` kaj malfermu ĝin en retumilo; ĝi ne bezonas interreton. Por GitHub Pages, publikigu la deponejon (la dosiero `.nojekyll` estas inkluzivita).

## Pruva panelo: precizaj fontoj (2026-10-27)

La panelo „Kion diras la pruvoj“ nun listigas siajn fontojn en ĉiuj 8 lingvoj: Joyce & Herbison, *Cochrane Database Syst Rev* 2015;(4):CD006833; Lee, Pittler & Ernst, *Int J Clin Pract* 2008;62(6):947-954; Jain & Mills, *Int J Behav Med* 2010;17(1):1-16; NCCIH (NIH) „Reiki“. La vortumo restas singarda: nesufiĉaj pruvoj, neniu terapia aserto.

### Fontokontrolo (2026-10-27, 2.0.2)

- **Konfirmita en paĝoj de eldonistoj/registroj**: Joyce & Herbison, *Cochrane Database Syst Rev* 2015, numero 4, CD006833, DOI 10.1002/14651858.CD006833.pub2 (publikigita la 3-an de aprilo 2015; Cochrane: „nesufiĉaj pruvoj por diri, ĉu Reiki estas utila aŭ ne“); Lee, Pittler & Ernst 2008, titolo, PMID 18410352 kaj DOI 10.1111/j.1742-1241.2008.01729.x (resumo: „la pruvoj estas nesufiĉaj por sugesti, ke reiki estas efika kuracado de ia stato“); Jain & Mills 2010, titolo kaj DOI 10.1007/s12529-009-9062-4; paĝo NCCIH „Reiki“ (nccih.nih.gov/health/reiki, paĝo datita decembro 2018: „ne estis klare montrite, ke ĝi estas efika por iu sano-rilata celo“).
- **Nekonfirmita**: la volumo/numero/paĝoj `62(6):947-954` (Lee et al.) kaj `17(1):1-16` (Jain & Mills) ne estis videblaj en la paĝoj, kiujn mi povis malfermi; ili restas kiel en 2.0.1 kaj la DOI-oj estis aldonitaj por ke oni povu kontroli ilin.
- La Cochrane-recenzo datas de 2015 (serĉo ĝis novembro 2014); pli nova versio ne estis serĉita ĉi tie.

## Licenco

MIT — vidu la dosieron LICENSE.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## English summary

Reiki estas unudosiera, senreta kurso en la rumana pri Reiki tiel, kiel priskribas ĝin la praktikantoj: historio, tri gradoj, kvin principoj, genlinioj, glosaro, praktika taglibro kaj kvizo de 10 demandoj. Konstanta noto deklaras, ke Reiki estas spirita malstreĉiĝa praktiko, ne medicino, kaj ne havas sciencan pruvon de resanigo. La aplikaĵo faras neniujn retajn petojn, ne uzas retumilan konservadon kaj petas neniujn permesojn; la taglibro povas esti elŝutita kiel tekstdosiero. Kelkaj historiaj punktoj estas eksplicite markitaj kiel nekontrolitaj.

## Historio / Ŝanĝolisto

### 1.2.7 — 2026-10-23

- Tuŝceloj de almenaŭ 44 px en tuŝaj aparatoj (`pointer:coarse`); labortablo senŝanĝa.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksto-grandeco.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 ripetoj, protekto kontraŭ clickjacking

### 1.2.3 — 2026-10-22
- Denaskaj retumilaj konfirmo-/demand-skatoloj confirm()/prompt() anstataŭitaj per propraj dialogoj tradukitaj en la 8 lingvojn (vakigo de la taglibro, mana kopio de ligilo).

### 1.1.0 — 2026-10-14
- Savkopio kaj etikedado de datenoj (fff-kit).

### 12-a de oktobro 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo

### 11-a de oktobro 2026
- Glosaraj kartoj („Ekzercu la terminojn“, loka progreso en `reiki.glosarCunoscute`); testita: plena trairo, persisto post reŝargo, axe 0 ĉe ambaŭ grandecoj.
- Loka lernoprogreso (finitaj sekcioj + nombrilo), navigado Antaŭa/Sekva inter sekcioj, plej bona kvizrezulto; CSP kun `script-src` laŭ SHA-256-haketo, sen `'unsafe-inline'` por skriptoj.
- La praktika taglibro nun estas konservata loke (`localStorage`) kaj restas post reŝargo; „Golește“ („Vakigi“) forigas ĝin.
- Serĉorezultoj estas listo (`ul`) kun la nombro de trovitaj sekcioj.
- Aldonita alirebla `h1` en la enhavo (axe `page-has-heading-one` en poŝtelefono); axe 0 malobservoj ĉe 1280 kaj 360 px.

Fontoj kontrolitaj la 11.10.2026: neniuj novaj eksteraj faktoj estis citataj; nekontrolitaj historiaj punktoj restas markitaj „[neverificat]“
