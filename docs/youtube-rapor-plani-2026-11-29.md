# YouTube raporu: uygulama planı (29 Kasım 2026)

Kaynak: "YouTube Kanal Performans ve Büyüme Raporu" (PDF, 29.11.2026).
Veriler: YouTube Analytics API, 29.11.2026'da çekildi (2–3 gün gecikmeli).

## Raporla verilerimizin karşılaştırması

| Rapor diyor | Bizim veri | Sonuç |
|---|---|---|
| Shorts 500–1.500 bandında | Doğru. 50 videonun çoğu 500–1.500 | Katılıyoruz |
| Parçalı yatay videolar 13–203 izlenme | Doğru. 50'lik seri 16–75, eyaletler 17–192 | Katılıyoruz |
| 300 Fragen komplett en güçlü yatay video | 717 izlenme, 6.400 dakika (kanalın en çok izlenme süresi) | Katılıyoruz |
| Çekirdek kitle A2–B2 göçmenler | İzleyicilerin %57'si 55 yaş üstü, %97'si Almanya | Rapor bunu görmemiş. Kitle yaşlı |
| Kanalın en iyi videosu ~1.500 | "Was ändert sich 2027" 20.602 izlenme, rapor hiç bahsetmiyor | Genel "Almanya'da yeni kurallar/para" konuları kalmalı |
| "90% scheitern an dieser Frage!" kancası | Gerçek değil: testi geçenlerin oranı yüksek | Dürüst kancalar kullanacağız ("Achtung, Prüfungsfalle!", "Diese Frage kommt im Test") |

Rapordaki filtre ("Bu video Almanya'da yaşayan birinin hayatını kolaylaştırıyor mu?") 2027 değişiklikleri, Minijob, Kindergeld gibi konuları zaten kapsıyor. Yalnızca Vorsorgevollmacht ve Enkeltrick/WhatsApp-Betrug gibi yaşlı Almanlara özel konular duruyor.

## A. Mevcut durumu düzeltme

1. **Soru Shorts'ları (Frage 19–300)** (rapor 3.3 ve Adım 2)
   - 0–2 sn: üst bantta sabit kanca ve sesli kısa kanca (dönüşümlü, dürüst)
   - Düşünme süresi 3 sn (zaten 3 sn)
   - Cevaptan sonra sesli ve kartlı tek cümlelik "Merksatz" (300 soru için yazılacak)
   - Sonda web sitesine yönlendiren kısa çağrı (lid-einbuergerung.de, ücretsiz pratik)
   - Önce tek örnek (Frage 19) render edilip onaylanacak, sonra 19–300 yeniden üretilecek. Yükleyici `shorts/stimme/` klasöründen sırayla okuduğu için yeni dosyalar kendiliğinden yüklenir. Yayındaki Frage 1–18 olduğu gibi kalır.
2. **Katalog başlıkları** (rapor 3.4 ve Adım 3 tablosu): 50'lik seri (6 video), Probetest ve eyalet videoları için merak ve değer odaklı başlıklar (Studio, cfs profili)
3. **Yatay videolara bölümler (00:00 Frage 1…)**: açıklamalarda yoksa eklenecek
4. **Oynatma listesi "Alle 16 Bundesländer – Einbürgerungstest 2026"** (Studio)
5. **Bitiş ekranları ve "İlgili video" bağlantıları** (Studio): Shorts → Probetest / 300 Fragen zum Hören
6. **Sabitlenmiş yorum** her yatay videoda site bağlantısıyla. API anahtarının yorum izni yok; Studio'dan yapılacak
7. **Konu takvimi**: planlanmış videolarda Vorsorgevollmacht/Enkeltrick benzeri konular varsa çıkarılacak

## B. Yeni videolar

1. **"300 Fragen zum Hören & Lernen (Ideal für unterwegs)"**: sesli 300 soru, her soruda Merksatz, bölümler. A1'deki seslendirmeler ve Merksätze tekrar kullanılır
2. **Probetest Generalprobe**: 27 sn'lik giriş yerine 4 sn'de ilk soru ("33 echte Prüfungsfragen wie im Amt. Sie brauchen 17 Punkte zum Bestehen. Frage 1 geht sofort los!"), yeni başlık
3. **"Die 25 schwierigsten Fragen im Einbürgerungstest 2026"** (sesli, Merksatz'lı yatay video)
4. **"Bundeskanzler, Bundestag oder Bundesrat? Alle Politik-Fragen einfach gemerkt"** (sesli yatay video)
5. Rapordaki şablonla (kanca, hızlı soru, Merksatz, kişisel çağrı) pratik kural Shorts'ları: Steuerklasse, Kindergeld, Schufa, Mietrecht, Ruhezeiten…

## Ölçüm

~13 Aralık'ta (metadata ölçümüyle aynı gün) karşılaştır: soru Shorts'larında engaged oranı ve ortalama izlenme yüzdesi (Frage 1–18 eski şablon, 19 ve sonrası yeni şablon), yatay videolarda CTR ve ortalama izleme süresi.
