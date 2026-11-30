# İlk uygulama paketi — 28 Ekim 2026

Kullanıcı, 21 Ekim sonrası Umami kesintisinin aylık 100 bin kota biriminin dolmasından kaynaklandığını doğruladı. Önceki incelemedeki eksik veri gözlemleri korunur; neden artık bilinmiyor değildir. Sonraki dönemde alımın yeniden başlaması, kota yenilendikten ve bu paket yayımlandıktan sonra canlı panelden doğrulanmalı.

## Uygulanan değişiklikler

- DE/EN/TR uygulama karşılaştırma bölümünde grid çocuklarının asgari genişliği sıfırlandı; 620 px tablo kendi kaydırma alanında sınırlandı. Mobil sayfanın bütünü yatay genişlememeli.
- Soru düğmesindeki `practice-app-click` app açma niyetini ölçmeye devam eder. Yalnız `platform` özelliği kalır; dil/soru kimliği URL’den okunur. Eski `destination`, `lang`, `question_id` olay özellikleri yeni kayıtlarda yoktur.
- `app-store-click` / `play-store-click`, sorularda gerçekten mağazaya yönlendirme denendiğinde mevcut event adıyla kaydedilir: `location=question-page`. Uygulamaya başarılı geçiş mağaza tıklaması sayılmaz. Bunlar mağaza sayfasının açıldığı veya indirme olduğu anlamına gelmez.
- Görünürlük/pagehide koruması, tekrar tıklama ve component kapanışında bekleyen fallback temizlenir. iPad’in masaüstü user-agent durumu platform seçimine dahil edildi; gerçek iPad testi ayrıca gerekir.
- Uygulama sayfasındaki yorum kaynağı bağlantıları kampanyalı URL ve mevcut `app-store-click` ile ölçülür (`location=app-page-review`).
- Mevcut `smart-banner-shown` her soruda tekrar gönderilmez: sekme/platform/tarayıcı bağlamı başına 30 dakikada en çok bir kez. Tracker hazır değilse veya sessionStorage kullanılamıyorsa bu isteğe bağlı olay atlanır; mağaza tıklamaları korunur. Bu metrik tam banner gösterimi veya tam CTR paydası değildir.
- Apple kampanyaları kaynak öneki dahil 30 karakterle sınırlıdır; uzun kaynak öneki yerleşim adını kesmez. Soru/dil başına yeni Apple kampanyası üretilmez.
- `growth:test` standart postbuild zincirine eklendi.

## Kota hesabı

[Umami kullanım tanımı](https://umami.is/pricing): sayfa görüntülemesi, özel olay ve kaydedilen her özel özellik kotadan yer. Bu paket yeni event adı veya her sayfa/CTA için görünüm olayı eklemez; mevcut olayların kapsamını düzeltir.

| Akış | Önce | Sonra |
|---|---:|---:|
| Soru CTA niyeti | 1 olay + 4 özellik = 5 birim | 1 olay + platform = 2 birim |
| Soru CTA → mağaza fallback | Yalnız niyetin 5 birimi; gerçek çıkış ayırt edilmiyordu | Niyet 2 + mağaza çıkışı 2 = en çok 4 birim |
| Soru CTA → kurulu app | Niyetin 5 birimi | Niyetin 2 birimi; mağaza olayı yok |
| 30 dk içinde aynı bağlamda 100 soru banner’ı | Tracker hazırsa en çok 100 × 3 = 300 birim | Tracker/depolama uygunsa 1 × 3 = 3 birim |
| Yorum bağlantısına tıklama | Etiketli ölçüm yoktu | Mevcut mağaza olayı + location + lang = 3 birim |

Otomatik sayfa görüntülemeleri ve diğer kullanıcı eylemleri bunlara eklenir. Bu bir hesap genelinde kesin 100 bin garantisi değildir. 80 bin birim operasyonel kontrol eşiği önerilir; haftalık kullanım panelde kontrol edilmeli. Otomasyon oluşturulmadı.

## Yayımdan sonra rapor okuma

`app-store-click` artık `location=question-page` kayıtlarını da içerdiğinden eski dönem toplamıyla doğrudan karşılaştırılmamalı. Karşılaştırma yaparken aynı location kapsamını kullan. `practice-app-click` kullanıcı niyeti, store-click çıkış denemesi, Apple First-Time Download indirme olarak ayrı kalır. Dil/soru kırılımını URL üzerinden yap; tarihi event özelliklerinin yeni kayıtlarda bulunmasını bekleme.

Native Safari Smart App Banner’ın DOM dışında kalan tıklamaları bu paketle tam ölçülmüş sayılmaz. ASC provider token/kampanya sonuçları ve web kaynaklı gelir bu yerel değişikliklerle doğrulanmış değildir. Yeni CTA deneyleri ölçüm dönemi başladıktan sonra ayrı uygulanmalı.

## Doğrulama

- `npm run growth:test`: 7 test geçti; kurulu app geçişi, mağaza fallback’i, tekrarlanan/iptal edilen denemeler, analitik hatasında gezinme, 30 karakter kampanya sınırı ve 100 sayfalık banner kotası.
- `npm run applinks:test`: 6 test geçti.
- `astro check`: 0 hata, 0 uyarı; mevcut iki kullanılmayan değişken/import hint’i. İçerik senkronizasyonunda mevcut privacy kayıtları için duplicate-ID mesajları görüldü.
- Üretim derlemesi ve standart postbuild başarılı: 6.628 HTML sayfa, 6.302 sitemap URL’si; paylaşım, sınav, growth, SEO, bağlantı ve IndexNow manifest kontrolleri geçti.
- Yerel tarayıcıda DE/EN/TR × 320/390/430 px: 9 mobil kontrolün tamamında belge taşması yok. Tablo 620 px kalırken kapsayıcı 273/343/383 px; yatay kaydırma yalnız tabloda.
- Uzun `src` önekiyle yerleşim adlarının korunduğu ve mağaza bağlantılarının 30 karaktere uyduğu tarayıcı DOM’unda doğrulandı. Yorum bağlantılarının kampanya ve event etiketleri mevcut.
- Yerel #19 sorusunda doğru cevap ve cevap sonrası uygulama düğmesi görüntülendi. Tarayıcıda hata kaydı yok. Yerel tracker domain sınırı üretim alan adında kaldı.
- Geçici mobil viewport kaldırıldı. Ekran görüntüsü: `/private/tmp/lid-growth-app-mobile-fixed-2026-10-28.jpg`.

29 Ekim 2026’da ilk paket ve ikinci SEO başlık paketi üretime yayımlandı. GitHub Pages derleme, yayın ve IndexNow işleri başarılı: https://github.com/Lumi-Zone/leben-in-deutschland-web/actions/runs/40857835331 . Canlı HTTP yanıtlarında mobil kapsayıcı düzeltmesi, iki yorum bağlantısının kampanya/event etiketleri ve banner kota sınırlayıcısı doğrulandı. Canlı tarayıcıda 390 px viewport için belge genişliği 375 px, tablo kapsayıcısı 343 px ve tablo 620 px: belge taşmıyor, yalnız tablo içeride kayıyor. Ekran görüntüsü: `/private/tmp/lid-live-app-mobile-2026-10-29.png`.

İlk yayın denemesi başarısız oldu; testin ham TypeScript bağımlılığı yüklemesini gideren `a277c6e` düzeltmesinden sonra üretim derlemesi geçti. Canlı Umami olay alımı, kullanıcının belirttiği ay sonu kota yenilenmesinden sonra doğrulanmalı. Kodun yayımlanmış olması canlı olay alımının kanıtı değildir.
