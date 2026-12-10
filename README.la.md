# Reiki — cursus interactivus

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.1.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis; studium descriptivum (sine ullis assertionibus therapeuticis) · **Sine nexu:** plene (nullae petitiones retis)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Cursus eruditionis de Reiki (historia, gradus, principia, glossarium, sui aestimatio), in uno fasciculo HTML sine nexu. Praxis fide nixa, sine ulla probatione scientifica sanationis.

**In directo:** https://chiuta.github.io/Reiki/

![Imago ex tabula](screenshot.en.png)

> **Monitum.** Reiki est praxis spiritualis relaxationis, non curatio medica. Nulla probatio scientifica exstat eam ullum morbum sanare aut curare, et "energia ki" scientifice demonstrata non est. Noli curationem a medico praescriptam differre neque intermittere. Monitum in summa parte cuiusque paginae applicationis perpetuo ostenditur.

## Quid sit

Applicatio discendi Romanice de Reiki, prout a praxeos peritis describitur: historia eius (Usui, Hayashi, Takata), tres gradus (Shoden, Okuden, Shinpiden), quinque praecepta, stirpes et scholae, glossarium vocabulorum Iaponicorum. Contentum describit quae praxeos periti asserunt; efficaciam medicam non affirmat. Res historicae quas per me ipsum comprobare non potui in textu notantur "[neverificat]" ("non comprobatum").

## Facultates

In codice et in navigatro probatae:
- 11 sectiones (tabula lateralis, ☰ in telephono mobili): Introductio, Historia, Quinque praecepta, Gradus I–III, Applicationes practicae (cum diagrammate SVG positionum), Stirpes et scholae, Glossarium, Diarium, Sui aestimatio.
- Quaestio intra cursum, diacriticis non obstantibus.
- Nexus directi ad sectiones (exempli gratia `#istoric`), et pulsator "retro" navigatri inter sectiones operatur.
- Impressio (solum sectionis ostensae), communicatio (nexus, per tabulam communicandi vel in tabulam exscriptorum copiatus), plena tabula, tabula vigilans servata (ubi navigatrum permittit).
- Diarium praxeos: textus liber, sponte in navigatro servatus (`localStorage`, clavis `reiki.jurnal`), ut `.txt` deponendus, cum confirmatione ante delendum.
- Schedulae glossarii (in "Glossario", pulsator "Exerce vocabula"): vides vocabulum, definitionem retegis, notas "Sciebam" vel "Iterum saepius" (schedula post 2–4 gradus redit); vocabula nota localiter memoriae mandantur (`reiki.glosarCunoscute`), et in fine dicitur quot signaveris. In impressione celantur.
- Sui aestimatio decem quaestionum cum explicationibus; ordo responsorum in quovis conatu permiscetur.
- Progressus localis: sectiones perfectae in tabula notantur (cum numeratore), in fine cuiusque sectionis nexus "Prior / Sequens" adsunt, et optimus eventus sui aestimationis memoriae mandatur (`localStorage`, claves `reiki.parcurse` et `reiki.scorMax`; nihil per rete mittitur).
- `prefers-reduced-motion` observat (animationes SVG cessant); a latitudine 390 px operatur; sine JavaScript omnes sectiones sub invicem ostenduntur.

## Ductus usoris

1. Aperi paginam et ex tabula sinistra sectionem elige (in telephono mobili preme ☰).
2. Vocabulum quaere in campo quaestionis in summo; preme Enter vel elige eventum.
3. Percurre exercitia notata "Exercițiu practic" ("Exercitium practicum") (sunt exercitia attentionis et relaxationis).
4. In "Jurnal" ("Diarium") adnotationes scribe, et diarium sponte in hoc navigatro servatur; "Descarcă (.txt)" ("Depone (.txt)") exemplar tibi dat, et "Golește" ("Evacua") id in perpetuum delet.
5. In "Autoevaluare" ("Sui aestimatio") quaestionibus responde; "Reia testul" ("Iterum proba") responsa rursus permiscet.
6. Pulsatores in vitta summa: impressio, communicatio, plena tabula, tabula vigilans servata.

## Secretum et rete

- Repositorium locale: diarium praxeos, in `localStorage` (clavis `reiki.jurnal`), una cum progressu (`reiki.parcurse`, `reiki.scorMax`, `reiki.glosarCunoscute`), in tuo instrumento; nihil usquam mittitur. Si navigatrum repositorium impedit, diarium solum in memoria manet et navigatrum in clausura monet. `sessionStorage`, IndexedDB et crustula non adhibentur.
- Rete: applicatio nullam petitionem retis facit (non habet `fetch`, scripta externa, litterarum formas, imagines aut iframes) et nullos nexus externos continet. Norma CSP (`default-src 'none'`) in pagina omne onus externum prohibet. In `<head>` solum inveniuntur inscriptiones in metadatis Open Graph (`chiuta.github.io`), quas applicatio non adit.
- Permissiones: nullas petit. "Tabula vigilans servata" API Screen Wake Lock adhibet, et "Communica" tabulam communicandi systematis vel tabulam exscriptorum adhibet, utraque solum cum pulsatorem premis.
- Nulla telemetria, nulli rationes.

## Fines et monita

- Non est materia medica; diagnosin, curationem aut inspectionem medicam non substituit. Si symptomata habes, medicum adi.
- Reiki nullam probationem scientificam efficaciae praeter relaxationem et effectum placebo habet. Tabula "Quid probationes dicant" nunc citat: Joyce & Herbison, Cochrane 2015 (CD006833); Lee, Pittler & Ernst, Int J Clin Pract 2008;62(6):947-954; Jain & Mills, Int J Behav Med 2010;17(1):1-16; NCCIH. Originalia inspice antequam ulterius citas.
- Historia fontes consuetos sequitur; quaedam narrationes in Occidente traditae (praesertim Takatae) a investigatoribus inexactae habentur. Quinque praecepta in forma occidentali exhibentur, et applicatio notat formam Iaponicam differre.
- Diagramma positionum illustrativum est, non tabula medica.
- Praxis ad distantiam describitur ut praesumptio praxeos peritorum, sine ulla probatione effectus.

## Usus locali / sine nexu

Depone `index.html` et in navigatro aperi; rete non requirit. Pro GitHub Pages, repositorium publica (fasciculus `.nojekyll` inclusus est).

## Tabula probationum: fontes exacti (2026-10-27)

Tabula "Quid probationes dicant" nunc fontes suos in omnibus 8 linguis enumerat: Joyce & Herbison, *Cochrane Database Syst Rev* 2015;(4):CD006833; Lee, Pittler & Ernst, *Int J Clin Pract* 2008;62(6):947-954; Jain & Mills, *Int J Behav Med* 2010;17(1):1-16; NCCIH (NIH) "Reiki". Verba cauta manent: probatio insufficiens, nulla assertio therapeutica.

### Fontium recognitio (2026-10-27, 2.0.2)

- **Confirmata in paginis editoris/tabularii**: Joyce & Herbison, *Cochrane Database Syst Rev* 2015, Issue 4, CD006833, DOI 10.1002/14651858.CD006833.pub2 (editum die 3 Aprilis 2015; Cochrane: "insufficient evidence to say whether or not Reiki is useful"); Lee, Pittler & Ernst 2008, titulus, PMID 18410352 et DOI 10.1111/j.1742-1241.2008.01729.x (summarium: "the evidence is insufficient to suggest that reiki is an effective treatment for any condition"); Jain & Mills 2010, titulus et DOI 10.1007/s12529-009-9062-4; pagina NCCIH "Reiki" (nccih.nih.gov/health/reiki, pagina mense Decembri 2018 data: "hasn't been clearly shown to be effective for any health-related purpose").
- **Non confirmata**: volumen/fasciculus/paginae `62(6):947-954` (Lee et al.) et `17(1):1-16` (Jain & Mills) in paginis quas aperire potui non apparuerunt; manent ut in 2.0.1 et DOI additi sunt ut comprobari possint.
- Recensio Cochrane ex anno 2015 est (quaestio usque ad Novembrem 2014); recentior versio hic non quaesita est.

## Licentia

MIT — vide fasciculum LICENSE.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium Anglicum

Reiki est cursus uno fasciculo, sine nexu, Romanice scriptus de Reiki, prout a praxeos peritis describitur: historia, tres gradus, quinque praecepta, stirpes, glossarium, diarium praxeos et quaestionarium decem quaestionum. Monitum perpetuum declarat Reiki esse praxim spiritualem relaxationis, non medicinam, et nullam probationem scientificam sanationis habere. Applicatio nullas petitiones retis facit, nullum repositorium navigatri adhibet et nullas permissiones petit; diarium ut fasciculus textus deponi potest. Quaedam res historicae expresse ut non comprobatae notantur.

## Historia / Index mutationum

### 1.2.7 — 2026-10-23

- Areae tactiles saltem 44 px in instrumentis tactilibus (`pointer:coarse`); mensa ludi immutata manet.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: areae tactiles et minima magnitudo textus.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterationes, tutela contra clickjacking

### 1.2.3 — 2026-10-22
- Arcae confirm()/prompt() navigatri nativae substitutae sunt propriis dialogis in 8 linguas versis (diarii evacuatio, manualis nexus copiatio).

### 1.1.0 — 2026-10-14
- Copia subsidiaria et notatio datorum (fff-kit).

### 12 Octobris 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026
- Schedulae glossarii ("Exerce vocabula", progressus localis in `reiki.glosarCunoscute`); probatum: percursus plenus, perseverantia post renovationem paginae, axe 0 in utraque magnitudine.
- Progressus discendi localis (sectiones perfectae + numerator), navigatio Prior/Sequens inter sectiones, optimus eventus quaestionarii; CSP cum `script-src` per SHA-256 hash, sine `'unsafe-inline'` pro scriptis.
- Diarium praxeos nunc localiter servatur (`localStorage`) et post renovationem manet; "Golește" ("Evacua") id delet.
- Eventus quaestionis sunt index (`ul`) cum numero sectionum inventarum.
- `h1` accessibilis in contento additus (axe `page-has-heading-one` in telephono mobili); axe 0 violationes in 1280 et 360 px.

Fontes die 11.10.2026 recogniti: nulla nova facta externa citata sunt; res historicae non comprobatae notatae "[neverificat]" manent
