# Reiki — etkileşimli kurs

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.1.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı; betimleyici çalışma (terapötik iddia yoktur) · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Reiki üzerine (tarih, dereceler, ilkeler, sözlük, öz değerlendirme) tek bir çevrimdışı HTML dosyasında hazırlanmış eğitici bir kurs. İnanca dayalı bir uygulamadır; iyileştirdiğine dair bilimsel bir kanıt yoktur.

**Canlı:** https://chiuta.github.io/Reiki/

![Ekran görüntüsü](screenshot.en.png)

> **Uyarı.** Reiki, tıbbi bir tedavi değil, manevi bir gevşeme uygulamasıdır. Herhangi bir hastalığı iyileştirdiğine veya tedavi ettiğine dair bilimsel bir kanıt yoktur ve "ki enerjisi" bilimsel olarak kanıtlanmamıştır. Bir doktor tarafından önerilen tedaviyi geciktirmeyin veya bırakmayın. Uyarı, uygulamanın her sayfasının üstünde kalıcı olarak görüntülenir.

## Nedir

Reiki'yi uygulayıcıların anlattığı biçimiyle Romence anlatan bir öğrenme uygulaması: tarihi (Usui, Hayashi, Takata), üç derece (Shoden, Okuden, Shinpiden), beş ilke, soy hatları ve okullar, Japonca terimlerin sözlüğü. İçerik, uygulayıcıların iddia ettiklerini aktarır; tıbbi etkinlik ileri sürmez. Bağımsız olarak doğrulayamadığım tarihsel noktalar metinde "[neverificat]" ("doğrulanmamış") olarak işaretlenmiştir.

## Özellikler

Kodda ve tarayıcıda denetlendi:
- 11 bölüm (yan menü, mobilde ☰): Giriş, Tarih, Beş ilke, I–III. Dereceler, Pratik uygulamalar (pozisyonların SVG şemasıyla), Soy hatları ve okullar, Sözlük, Günlük, Öz değerlendirme.
- Kurs içinde arama; aksan işaretlerine duyarsızdır.
- Bölümlere doğrudan bağlantılar (örneğin `#istoric`) ve tarayıcının "geri" düğmesi bölümler arasında çalışır.
- Yazdırma (yalnızca görüntülenen bölüm), paylaşma (bağlantı, paylaşım menüsüyle veya panoya kopyalanarak), tam ekran, ekranı uyanık tutma (tarayıcının izin verdiği yerlerde).
- Uygulama günlüğü: serbest metin, tarayıcıda otomatik kaydedilir (`localStorage`, anahtar `reiki.jurnal`), `.txt` olarak indirilebilir, silmeden önce onay istenir.
- Sözlük bilgi kartları (“Sözlük” içinde, "Terimleri çalış" düğmesi): terimi görürsünüz, tanımı açarsınız, "Biliyordum" veya "Daha çok tekrarla" işaretlersiniz (kart 2–4 adım sonra geri gelir); bilinen terimler yerel olarak hatırlanır (`reiki.glosarCunoscute`) ve sonunda kaç tanesini işaretlediğiniz size söylenir. Yazdırırken gizlenirler.
- Açıklamalı 10 soruluk bir öz değerlendirme; cevapların sırası her denemede karıştırılır.
- Yerel ilerleme: tamamlanan bölümler menüde işaretlenir (bir sayaçla), her bölümün sonunda "Önceki / Sonraki" bağlantıları bulunur ve en iyi öz değerlendirme puanı hatırlanır (`localStorage`, anahtarlar `reiki.parcurse` ve `reiki.scorMax`; ağ üzerinden hiçbir şey gönderilmez).
- `prefers-reduced-motion` tercihine uyar (SVG animasyonları durur); 390 px genişlikten itibaren çalışır; JavaScript olmadan tüm bölümler alt alta görüntülenir.

## Kullanım kılavuzu

1. Sayfayı açın ve soldaki menüden bir bölüm seçin (mobilde ☰ düğmesine basın).
2. Üstteki arama alanında bir terim arayın; Enter'a basın veya bir sonuç seçin.
3. "Exercițiu practic" ("Pratik alıştırma") ile işaretli alıştırmaları yapın (dikkat ve gevşeme alıştırmalarıdır).
4. "Jurnal" ("Günlük") bölümüne notlar yazın; günlük bu tarayıcıda otomatik kaydedilir; "Descarcă (.txt)" ("İndir (.txt)") size bir kopya verir, "Golește" ("Temizle") ise onu kalıcı olarak siler.
5. "Autoevaluare" ("Öz değerlendirme") bölümünde soruları yanıtlayın; "Reia testul" ("Testi yeniden çöz") cevapları yeniden karıştırır.
6. Üst çubuktaki düğmeler: yazdır, paylaş, tam ekran, ekranı açık tut.

## Gizlilik ve ağ

- Yerel depolama: uygulama günlüğü `localStorage` içinde (anahtar `reiki.jurnal`), ayrıca ilerleme (`reiki.parcurse`, `reiki.scorMax`, `reiki.glosarCunoscute`) cihazınızda; hiçbir yere hiçbir şey gönderilmez. Tarayıcı depolamayı engellerse günlük yalnızca bellekte kalır ve tarayıcı kapanırken uyarır. `sessionStorage`, IndexedDB ve çerezler kullanılmaz.
- Ağ: uygulama hiçbir ağ isteği yapmaz (`fetch`, harici betik, yazı tipi, görsel veya iframe yoktur) ve harici bağlantı içermez. Sayfadaki bir CSP ilkesi (`default-src 'none'`) her türlü harici yüklemeyi engeller. `<head>` içinde yalnızca Open Graph üst verilerinde adresler (`chiuta.github.io`) bulunur; uygulama bunlara erişmez.
- İzinler: hiçbir izin istemez. "Ekranı açık tut" Screen Wake Lock API'sini, "Paylaş" ise sistem paylaşım menüsünü veya panoyu kullanır; ikisi de yalnızca düğmeye bastığınızda.
- Sıfır telemetri, hesap yok.

## Sınırlar ve uyarılar

- Tıbbi bir materyal değildir; tıbbi tanının, tedavinin veya gözetimin yerini tutmaz. Belirtiler için bir doktora başvurun.
- Reiki'nin gevşeme ve plasebo etkisinin ötesinde etkinliğine dair bilimsel bir kanıtı yoktur. "Kanıtlar ne diyor" paneli artık şunlara atıf yapar: Joyce & Herbison, Cochrane 2015 (CD006833); Lee, Pittler & Ernst, Int J Clin Pract 2008;62(6):947-954; Jain & Mills, Int J Behav Med 2010;17(1):1-16; NCCIH. Daha fazla atıf yapmadan önce özgün kaynakları kontrol edin.
- Tarih, olağan kaynakları izler; Batı'da aktarılan bazı anlatılar (özellikle Takata'nınkiler) araştırmacılarca yanlış kabul edilir. Beş ilke Batı sürümüyle sunulur ve uygulama, Japon sürümünün farklı olduğunu belirtir.
- Pozisyon şeması açıklayıcıdır, tıbbi bir harita değildir.
- Uzaktan uygulama, uygulayıcıların bir varsayımı olarak anlatılır; etkisine dair kanıt yoktur.

## Yerelde / çevrimdışı çalıştırma

`index.html` dosyasını indirip bir tarayıcıda açın; internet gerekmez. GitHub Pages için depoyu yayımlayın (`.nojekyll` dosyası dahildir).

## Kanıt paneli: tam kaynaklar (2026-10-27)

"Kanıtlar ne diyor" paneli artık kaynaklarını 8 dilin hepsinde listeler: Joyce & Herbison, *Cochrane Database Syst Rev* 2015;(4):CD006833; Lee, Pittler & Ernst, *Int J Clin Pract* 2008;62(6):947-954; Jain & Mills, *Int J Behav Med* 2010;17(1):1-16; NCCIH (NIH) "Reiki". İfade ihtiyatlı kalır: yetersiz kanıt, terapötik iddia yok.

### Kaynak denetimi (2026-10-27, 2.0.2)

- **Yayıncı/kayıt sayfalarında doğrulandı**: Joyce & Herbison, *Cochrane Database Syst Rev* 2015, Sayı 4, CD006833, DOI 10.1002/14651858.CD006833.pub2 (3 Nisan 2015'te yayımlandı; Cochrane: "Reiki'nin yararlı olup olmadığını söylemek için yetersiz kanıt"); Lee, Pittler & Ernst 2008, başlık, PMID 18410352 ve DOI 10.1111/j.1742-1241.2008.01729.x (özet: "kanıt, reiki'nin herhangi bir durum için etkili bir tedavi olduğunu ileri sürmek için yetersizdir"); Jain & Mills 2010, başlık ve DOI 10.1007/s12529-009-9062-4; NCCIH "Reiki" sayfası (nccih.nih.gov/health/reiki, sayfa tarihi Aralık 2018: "sağlıkla ilgili herhangi bir amaç için etkili olduğu açıkça gösterilmemiştir").
- **Doğrulanmadı**: cilt/sayı/sayfalar `62(6):947-954` (Lee ve ark.) ve `17(1):1-16` (Jain & Mills) açabildiğim sayfalarda görünmüyordu; 2.0.1'deki gibi kalıyorlar ve kontrol edilebilmeleri için DOI'ler eklendi.
- Cochrane derlemesi 2015 tarihlidir (arama Kasım 2014'e kadar); burada daha yeni bir sürümü aranmadı.

## Lisans

MIT — LICENSE dosyasına bakın.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## İngilizce özet

Reiki, uygulayıcıların anlattığı biçimiyle Reiki üzerine tek dosyalı, çevrimdışı, Romence bir kurstur: tarih, üç derece, beş ilke, soy hatları, sözlük, uygulama günlüğü ve 10 soruluk bir sınav. Kalıcı bir uyarı, Reiki'nin manevi bir gevşeme uygulaması olduğunu, tıp olmadığını ve iyileştirdiğine dair bilimsel bir kanıtın bulunmadığını belirtir. Uygulama ağ isteği yapmaz, tarayıcı depolaması kullanmaz ve hiçbir izin istemez; günlük metin dosyası olarak indirilebilir. Bazı tarihsel noktalar açıkça doğrulanmamış olarak işaretlenmiştir.

## Geçmiş / Değişiklik günlüğü

### 1.2.7 — 2026-10-23

- Dokunmatik cihazlarda (`pointer:coarse`) en az 44 px dokunma hedefleri; masaüstü değişmedi.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama hırsızlığına (clickjacking) karşı koruma

### 1.2.3 — 2026-10-22
- Tarayıcının yerel confirm()/prompt() kutuları, 8 dile çevrilmiş kendi iletişim kutularıyla değiştirildi (günlüğü temizleme, bağlantıyı elle kopyalama).

### 1.1.0 — 2026-10-14
- Yedekleme ve veri etiketleme (fff-kit).

### 12 Ekim 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026
- Sözlük bilgi kartları ("Terimleri çalış", `reiki.glosarCunoscute` içinde yerel ilerleme); test edildi: tam geçiş, yeniden yüklemeden sonra kalıcılık, her iki boyutta axe 0.
- Yerel öğrenme ilerlemesi (tamamlanan bölümler + sayaç), bölümler arasında Önceki/Sonraki gezinmesi, en iyi sınav puanı; `script-src` için SHA-256 özetli CSP, betikler için `'unsafe-inline'` olmadan.
- Uygulama günlüğü artık yerel olarak (`localStorage`) kaydedilir ve yeniden yüklemeden sonra kalır; "Golește" ("Temizle") onu siler.
- Arama sonuçları, bulunan bölüm sayısıyla birlikte bir listedir (`ul`).
- İçeriğe erişilebilir bir `h1` eklendi (mobilde axe `page-has-heading-one`); 1280 ve 360 px'te axe 0 ihlal.

11.10.2026'da denetlenen kaynaklar: yeni bir harici olgu belirtilmedi; doğrulanmamış tarihsel noktalar "[neverificat]" olarak işaretli kalır
