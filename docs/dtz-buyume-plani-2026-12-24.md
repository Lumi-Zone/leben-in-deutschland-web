# DTZ büyüme planı (24 Aralık 2026)

Çıkış noktası: Gemini'nin "ücretsiz DTZ puan hesaplayıcı + mektup örnekleri" önerisi.
Amaç: sitedeki DTZ sayfalarından iPhone uygulamasına nitelikli kullanıcı getirmek.

## Gemini'nin önerisi ne kadar doğru?

| İddia | Bulgu |
| --- | --- |
| Puan ve mektup sayfaları kodlanmalı | Sayfaların çoğu zaten var: puanlar, mektup örnekleri, Sprechen, sınav akışı ve çalışma planı, 7 dilde. Eksik olan, etkileşimli hesaplayıcıydı. |
| "DTZ Punkte Rechner B1" çok aranıyor | Google otomatik tamamlama "dtz rechner" ve "dtz punkterechner" için öneri vermiyor. "dtz punkte", "dtz punkte b1" ve "dtz punkteverteilung" için veriyor. |
| "نماذج رسالة DTZ B1" aranıyor | Öneri yok. Araplar "رسائل b1 مترجمة" (çevirili B1 mektupları) ve "نتائج امتحان dtz" (DTZ sonuçları) arıyor. |
| Her gün binlerce kişi | Doğrulanmadı. Otomatik tamamlama hacim göstermez; Keyword Planner ile ölçülmeli. |
| Bir kez kodla, yıllarca trafik gelsin | Hesaplayıcı en az dört rakipte var (leben-test.de, dtztrainer.com, zertifly.com, mockdeutsch.com). Tek başına fark yaratmaz. |
| Altına App Store butonu | Buton zaten vardı. 16–24 Aralık arasında Almanya'dan DTZ sayfalarında görünen toplam görüntüleme 9, App Store tıklaması 1. Sorun buton değil, sayfaların bulunmaması. |

8 Kasım 2026'daki Search Console durumu da aynı yeri gösteriyordu: 28 günde 44 gösterim, 2 tıklama, dış bağlantı 0.

## Doğrulanan kurallar

- Genel B1: Sprechen B1 + Hören/Lesen veya Schreiben B1 + kalan yazılı bölüm en az A2 (§ 10 Abs. 1 IntTestV, 1 Kasım 2026'dan beri).
- Sınırlar: Hören/Lesen 20 ve 33 (45 üzerinden), Schreiben 7 ve 15 (20), Sprechen 35 ve 75 (100). Kaynak: g.a.s.t.
- Genel A2: Sprechen en az A2 + yazılı bölümlerden biri en az A2 (sınav el kitabı, bölüm 7.2).

## Adımlar

### 1. Hesaplayıcı ve düzeltmeler: 24 Aralık 2026’da yayınlandı

- Hesaplayıcı yeni bir adreste değil, `/[dil]/dtz/punkte/` sayfasında. Böylece iki sayfamız aynı arama için yarışmıyor.
- 7 dil: Almanca, İngilizce, Türkçe, Arapça, Ukraynaca, Rusça, Farsça/Dari.
- B1 için en kısa yolu gösteriyor: hangi bölümde kaç puan eksik ve hangi sayfada çalışılır. Eski kuralda B1 olacak sonuçları ayrıca belirtiyor.
- Android kullanıcısı da işe yarar bir sonraki adım buluyor; uygulama yalnızca iPhone'da var.
- Düzeltilen iki yanlış bilgi: sözlü sınav yazılıyla aynı gün yapılır; arkadaşa samimi mektup DTZ'de çıkmaz.

### 2. "DTZ sonuçları ve 2027 tarihleri" sayfası: 24 Aralık 2026’da yayınlandı

Adres: `/[dil]/dtz/ergebnisse/`, 7 dil. 2028 takvimi çıkınca `src/data/dtz/examDates.ts` güncellenmeli.

Neden: "dtz ergebnisse online / login / wie lange", "dtz termine 2027", "نتائج امتحان dtz", "dtz экзамен результаты" ve "dtz exam results" Google'ın önerdiği aramalar. Sitede karşılığı yok.

İçerik, tamamı g.a.s.t. kaynaklı:
- Sonuçlar genelde 2,5 hafta sonra BAMF'a gider, BAMF onayından sonra sertifika sınav merkezinden alınır.
- Katılımcı portalı bağlantısı, sertifika doğrulama.
- Dosyayı görme başvurusu ve itiraz: sonuçtan sonra en geç 3 ay.
- Tekrar: sınırsız, ama her seferinde sınavın tamamı.
- 2027 sınav tarihleri ve son kayıt günleri. İlk son kayıt günü 26 Aralık 2026 (15/16 Ocak sınavı).

### 3. Mektup kütüphanesi: 24 Aralık 2026’da yayınlandı

Adres: `/[dil]/dtz/brief-beispiele/`. Metinler `src/data/dtz/letters/*.json`; değişince `npm run pdf:letters` çalıştırılmalı, yoksa `pdf:test` hata verir.

Neden: en geniş arama kümesi bu ("dtz brief schreiben beispiel pdf", "dtz schreiben themen", "b1 mektup örnekleri ve türkçeleri", "رسائل b1 مترجمة").
- Önceki 3 örnek yerine resmî yaşam alanlarına göre 12 özgün görev ve örnek mektup.
- Her mektup için ana dilde çeviri, dört Leitpunktun metinde işaretlenmesi ve A2/B1 karşılaştırması.
- Yazdırılabilir PDF. Her mektup için ayrı ince sayfa açılmayacak; Kasım'da benzer sayfaları bu yüzden indeksten çıkardık.
- El yazısı puanlama çağrısı burada en doğal yerinde. "30 saniye" gibi ölçülmemiş süre yazılmayacak.

### 4. Sprechen Teil 2 ve Teil 3: 24 Aralık 2026’da yayınlandı

Adres: `/[dil]/dtz/sprechen/`. Metinler `src/data/dtz/speaking/*.json`, fotoğraflar `public/dtz/sprechen/`; değişince `npm run pdf:speaking`.

- 6 fotoğraf (3 konu, ikişer) ve 6 planlama diyaloğu, 6 dilde çeviri, dil başına 15 sayfa PDF.
- Fotoğraflar DTZ iOS uygulamasından (Gemini ile üretilmiş, sayfada belirtiliyor). Yalnızca ücretsiz setler ve yayınlanmayan örnek test kullanıldı; premium testler (mt02–mt10) uygulamada kalıyor.

"dtz sprechen teil 2 bilder" ve "teil 3 themen / beispiele pdf" için özgün görseller, konu listesi ve örnek diyaloglar.

### 5. Dış bağlantı (liste ve taslaklar hazır, hiçbiri gönderilmedi)

Kişi listesi, Almanca taslaklar ve gönderim sırası: [outreach-dtz-2026-12-24.md](./outreach-dtz-2026-12-24.md). Yazdırılabilir tek sayfalık kural özeti henüz yapılmadı.

En büyük darboğaz. Kurs merkezleri ve danışma noktaları için hesaplayıcı + yazdırılabilir tek sayfalık kural özeti. `docs/outreach-pilot-2026-10-16.md` içindeki mesajlar hiç gönderilmedi; göndermek için kullanıcı onayı gerekir.

### 6. Android kararı

Önce ölç: DTZ sayfalarında Android payı ve hesaplayıcı kullanımı. Pay yüksekse Android sürümü ayrı bir ürün kararı olarak ele alınır.

## Ölçüm

| Gösterge | Kaynak | Ne zaman |
| --- | --- | --- |
| Hesaplayıcı kullanımı | Umami `dtz-calculator-used` (yalnızca sonuç seviyesi, puanlar gönderilmez) | yayından 2 hafta sonra |
| App Store tıklaması | Umami `dtz-app-store-click`, `dtz-punkte` konumu | 2 hafta |
| Gösterim ve sıra | Search Console, `/dtz/` filtresi | 4–6 hafta |
| Kurulum | App Store Connect, `modelltest` ürün sayfası | 4–6 hafta |

Karar kuralı: 6 hafta sonra DTZ sayfaları hâlâ gösterim almıyorsa yeni sayfa eklemek yerine dış bağlantı işine geçilir.

## Kaynaklar

- § 10 IntTestV: https://www.gesetze-im-internet.de/inttestv/__10.html
- g.a.s.t., DTZ auf einen Blick: https://www.gast.de/de/forschung-entwicklung/entwicklung/auftraege/deutsch-test-fuer-zuwanderer-dtz/der-dtz-auf-einen-blick
- g.a.s.t., FAQ: https://www.gast.de/de/forschung-entwicklung/entwicklung/auftraege/deutsch-test-fuer-zuwanderer-dtz/faq
- g.a.s.t., 2027 tarihleri: https://www.gast.de/fileadmin/gast.de/GAST/5_DTZ/PDF/DTZ_Terminkarte_2027.pdf
- DTZ-Prüfungshandbuch: https://www.goethe.de/resources/files/pdf209/dtz_pruefungshandbuch.pdf
- Arama önerileri: Google otomatik tamamlama, Almanya, 24 Aralık 2026
