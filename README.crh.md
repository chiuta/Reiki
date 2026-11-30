# Reiki — etkileşimli kurs

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.1.3 · **Soñki yañartma:** 2026 senesi noyabrniñ 22

**Vaziyet:** sabit; tasvirlev tedqiqatı (şifalanuv iddiası yoq) · **Oflayn:** tam (ağ soraması yoq)

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Reiki aqqında (tarih, dereceler, ilkeler, lugat, kendini baalav) tek, oflayn HTML dosyasında oquv kursı. İnançqa dayanğan bir ameliyat; şifalandırğanına dair ilmiy delil yoqtır.

**Canlı:** https://chiuta.github.io/Reiki/

![Ekran körünişi](screenshot.en.png)

> **İhtar.** Reiki — ruhiy rahatlanuv ameliyatı, tıbbiy tedavi degil. Er angi bir hastalıqnı şifalandırğanına yaki tedavi etkenine dair ilmiy delil yoqtır, "ki cesareti" ise ilmiy cihetten isbatlanmağan. Doktor tarafından berilgen tedavini keçiktirmeñiz yaki toqtatmañız. İhtar ilovanıñ er saifesiniñ üst tarafında daimiy körsetilir.

## Bu nedir

Reiki'ni ameliyatçılar tasvirlegeni kibi Romen tilinde anlatqan bir oquv ilovası: onıñ tarihi (Usui, Hayashi, Takata), üç derece (Shoden, Okuden, Shinpiden), beş ilke, nesil zincirleri ve mektepler, yapon terminleriniñ lugatı. Mazmun ameliyatçılarnıñ ne iddia ettigini bildirir; tıbbiy tesir iddia etmez. Men müstaqil surette tasdiqlay bilmegen tarihiy noqtalar metinde "[neverificat]" ("tasdiqlanmağan") olaraq işaretlengen.

## İmkânlar

Kodda ve brauzerde tekşerildi:
- 11 bölük (yan menü, telefonda ☰): Kirşi, Tarih, Beş ilke, I–III dereceler, Ameliy qullanuvlar (pozitsiyalarnıñ SVG şeması ile), Nesil zincirleri ve mektepler, Lugat, Jurnal, Kendini baalav.
- Kurs içinde izlev; diakritik işaretlerge ehemiyet bermey.
- Bölüklerge doğrudan bağlantılar (meselâ `#istoric`) ve brauzerniñ "kerige" tuğması bölükler arasında işley.
- Basma (yalıñız körsetilgen bölük), paylaşma (bağlantı, paylaşuv menüsi ile yaki panoğa köçirilip), tam ekran, ekranı açıq tutma (brauzer ruhset bergen yerlerde).
- Ameliyat jurnalı: serbest metin, brauzerde özü saqlanır (`localStorage`, açar `reiki.jurnal`), `.txt` olaraq endirilip olur, silmezden evel tasdiq soralır.
- Lugat kartları ("Lugat" içinde, "Terminlerni tekrarla" tuğması): termin körüne, tarifni açasıñız, "Bilgen edim" yaki "Daha çoq tekrarla" işaretlesiñiz (kart 2–4 adımdan soñ keri keler); bilingen terminler yerli olaraq esinde tutula (`reiki.glosarCunoscute`) ve soñunda neçesini işaretlegeniñiz aytıla. Basqanda gizlenirler.
- İzaatlı 10 suallik kendini baalav; cevaplarnıñ sırası er denemede qarıştırıla.
- Yerli ilerleyiş: tamamlanğan bölükler menüde işaretlene (bir sayğıç ile), er bölükniñ soñunda "Evelki / Soñraki" bağlantıları bar ve eñ yahşı kendini baalav puanı esinde tutula (`localStorage`, açarlar `reiki.parcurse` ve `reiki.scorMax`; ağ üzerinden hiç bir şey yollanmay).
- `prefers-reduced-motion` tercihine riayet eter (SVG animatsiyaları toqtay); 390 px enden başlap işley; JavaScript olmadan bütün bölükler biri-birinin altında körsetile.

## Qullanıcı rehberi

1. Saifeni açıñız ve soldaki menüden bir bölük seçiñiz (telefonda ☰ tuğmasına basıñız).
2. Üstteki izlev sahasında bir termin izleñiz; Enter'e basıñız yaki bir netice seçiñiz.
3. "Exercițiu practic" ("Ameliy ceetleme") ile işaretlengen ceetlemelerni yapıñız (olar dikqat ve rahatlanuv ceetlemeleridir).
4. "Jurnal" ("Jurnal") bölüginde qayıtlar yazıñız; jurnal bu brauzerde özü saqlanır; "Descarcă (.txt)" ("Endir (.txt)") size bir nusha bere, "Golește" ("Temizle") ise onı daimiy surette sile.
5. "Autoevaluare" ("Kendini baalav") bölüginde suallerge cevap beriñiz; "Reia testul" ("Testni yañıdan çöz") cevaplarnı yañıdan qarıştıra.
6. Üst çubuqtaki tuğmalar: bas, paylaş, tam ekran, ekranı açıq tut.

## Mahremiyet ve ağ

- Yerli saqlav: ameliyat jurnalı `localStorage` içinde (açar `reiki.jurnal`), ayrıca ilerleyiş (`reiki.parcurse`, `reiki.scorMax`, `reiki.glosarCunoscute`) cihazıñızda; hiç yerge hiç bir şey yollanmay. Brauzer saqlavnı bloklasa, jurnal yalıñız esde qala ve brauzer qapatılğanda ihtar bere. `sessionStorage`, IndexedDB ve cookie'ler qullanılmay.
- Ağ: ilova hiç bir ağ soramasını yapmay (`fetch`, haricî skriptler, şriftler, resimler yaki iframe'ler yoq) ve haricî bağlantılar ihtiva etmey. Saifedeki CSP siyaseti (`default-src 'none'`) er türlü haricî yüklemeni bloklay. `<head>` içinde yalıñız Open Graph meta-malümatında adresler (`chiuta.github.io`) bar; ilova olarğa çıqmay.
- Ruhsetler: ruhset sorlamay. "Ekranı açıq tut" Screen Wake Lock API'ni, "Paylaş" ise sistema paylaşuv menüsini yaki panonı qullana; ekisi de yalıñız tuğmağa basqanıñızda.
- Sıfır telemetriya, esap yoq.

## Sıñırlar ve ihtarlar

- Tıbbiy material degil; tıbbiy teşhisniñ, tedavi ve közetüvniñ yerini tutmay. Alametler içün doktorğa müracaat etiñiz.
- Reiki'niñ rahatlanuv ve plasebo tesirinden maada tesirine dair ilmiy delil yoqtır. "Deliller ne deyler" paneli endi şularğa istinat eter: Joyce & Herbison, Cochrane 2015 (CD006833); Lee, Pittler & Ernst, Int J Clin Pract 2008;62(6):947-954; Jain & Mills, Int J Behav Med 2010;17(1):1-16; NCCIH. Daha çoq istinat etmezden evel asıl menbalarnı tekşeriñiz.
- Tarih adetiy menbalarğa uya; Garpta nakilgen bazı rivayetler (ayrıca Takata'nıñkiler) tedqiqatçılar tarafından yañlış sayıla. Beş ilke Garp versiyası ile berile ve ilova yapon versiyasınıñ farqlı olğanını qayd eter.
- Pozitsiyalar şeması misal içündir, tıbbiy harita degil.
- Uzaqtan ameliyat ameliyatçılarnıñ bir farazı olaraq tasvirlene; tesirine dair delil yoq.

## Yerlide / oflayn çalıştırma

`index.html` dosyasını endirip brauzerde açıñız; internet kerek degil. GitHub Pages içün depoyı neşir etiñiz (`.nojekyll` dosyası kirsetilgen).

## Delil paneli: tam menbalar (2026-10-27)

"Deliller ne deyler" paneli endi menbalarını 8 tilniñ hepsinde kösterir: Joyce & Herbison, *Cochrane Database Syst Rev* 2015;(4):CD006833; Lee, Pittler & Ernst, *Int J Clin Pract* 2008;62(6):947-954; Jain & Mills, *Int J Behav Med* 2010;17(1):1-16; NCCIH (NIH) "Reiki". İfade ihtiyatlı qala: delil yetersiz, şifalanuv iddiası yoq.

### Menba tekşerüvi (2026-10-27, 2.0.2)

- **Neşir etüvci/reyestr saifelerinde tasdiqlandı**: Joyce & Herbison, *Cochrane Database Syst Rev* 2015, 4-nci sayı, CD006833, DOI 10.1002/14651858.CD006833.pub2 (2015 senesi apreliniñ 3-ünde neşir etildi; Cochrane: "Reiki'niñ faydalı olıp olmağanını aytmaq içün delil yetersiz"); Lee, Pittler & Ernst 2008, serlevha, PMID 18410352 ve DOI 10.1111/j.1742-1241.2008.01729.x (qısqa mazmun: "delil, reiki'niñ er angi bir hal içün tesirli tedavi olğanını körsetmege yetersiz"); Jain & Mills 2010, serlevha ve DOI 10.1007/s12529-009-9062-4; NCCIH "Reiki" saifesi (nccih.nih.gov/health/reiki, saife tarihı 2018 senesi dekabr: "sağlıqqa ait er angi bir maqsat içün tesirli olğanı açıq körsetilmegen").
- **Tasdiqlanmadı**: cilt/sayı/saifeler `62(6):947-954` (Lee ve diğ.) ve `17(1):1-16` (Jain & Mills) men açıp bilgen saifelerde körünmey edi; 2.0.1'degi kibi qalalar ve tekşerilip olması içün DOI'ler ilâve etildi.
- Cochrane tedqiqatı 2015 senesine ait (izlev 2014 noyabrge qadar); bu yerde daha yañı versiya izlenmedi.

## Lisenziya

MIT — LICENSE dosyasına baqıñız.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf

## İngliz tilinde qısqa mazmun

Reiki, ameliyatçılar tasvirlegeni kibi Reiki aqqında tek dosyalı, oflayn, Romen tilindeki kurstır: tarih, üç derece, beş ilke, nesil zincirleri, lugat, ameliyat jurnalı ve 10 suallik bir sınav. Daimiy bir ihtar Reiki'niñ ruhiy rahatlanuv ameliyatı olğanını, tıp olmağanını ve şifalandırğanına dair ilmiy delil yoq olğanını bildire. İlova ağ soramaları yapmay, brauzer saqlavını qullanmay ve ruhset sorlamay; jurnal metin dosyası olaraq endirilip ola. Bazı tarihiy noqtalar açıq surette tasdiqlanmağan olaraq işaretlengen.

## Tarih / Deñişiklikler jurnalı

### 1.2.7 — 2026-10-23

- Tuş cihazlarında (`pointer:coarse`) eñ azı 44 px tuş ilişi nişanları; masaüstü deñişmedi.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: tuş ilişi nişanları ve eñ küçük metin ölçüsi.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 tekrarlav, clickjacking'ge qarşı qorçalav

### 1.2.3 — 2026-10-22
- Brauzerniñ yerli confirm()/prompt() qutuları 8 tilge tercime etilgen öz diyalog qutuları ile deñiştirildi (jurnalnı temizlev, bağlantını elden köçirüv).

### 1.1.0 — 2026-10-14
- Yedek nusha ve malümatnı etiketlev (fff-kit).

### 2026 senesi oktyabrniñ 12-si (v1.0.0)
- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihı ilovada körsetile

### 2026 senesi oktyabrniñ 11-i
- Lugat kartları ("Terminlerni tekrarla", `reiki.glosarCunoscute` içinde yerli ilerleyiş); sınalıp körüldi: tam keçiş, yañıdan yüklengenden soñ saqlanuv, ekisi de ölçüde axe 0.
- Yerli oquv ilerleyişi (tamamlanğan bölükler + sayğıç), bölükler arasında Evelki/Soñraki ilerleyiş, eñ yahşı sınav puanı; skriptler içün `'unsafe-inline'` olmadan, `script-src` içün SHA-256 hash'li CSP.
- Ameliyat jurnalı endi yerli olaraq (`localStorage`) saqlana ve yañıdan yüklengenden soñ qala; "Golește" ("Temizle") onı sile.
- İzlev neticeleri bulunğan bölüklerniñ sayısı ile liste (`ul`) olaraq berile.
- Mazmunğa erişilir `h1` ilâve etildi (telefonda axe `page-has-heading-one`); 1280 ve 360 px'te axe 0 bozuluv.

11.10.2026 tarihinde tekşerilgen menbalar: yañı haricî fakt keltirilmedi; tasdiqlanmağan tarihiy noqtalar "[neverificat]" olaraq işaretli qala
