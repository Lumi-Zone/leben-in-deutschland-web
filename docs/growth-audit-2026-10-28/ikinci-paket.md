# İkinci paket — 29 Ekim 2026

Umami kotasının yenilenmesi beklenmeden uygulanabilecek organik arama düzenlemesi.

## Değişiklik

TR/RU/UK ana sayfa ve soru kataloğu aynı title kullanıyordu. Ana sayfa başlıkları ücretsiz online hazırlığı, katalog başlıkları 300 soru ve cevapları vurgulayacak şekilde ayrıldı. Ana sayfa açıklamaları gerçek sınavın Almanca yapıldığını da açıklar. Katalog H1 ve bağlantı metinleri katalog rolüyle uyumludur.

| Dil | Ana sayfa title | Katalog title |
|---|---|---|
| TR | Leben in Deutschland testi Türkçe · Ücretsiz online hazırlık | 300 vatandaşlık sorusu ve cevapları Türkçe · Leben in Deutschland |
| RU | Leben in Deutschland на русском · Подготовка к тесту | 300 вопросов с ответами на русском · Leben in Deutschland |
| UK | Leben in Deutschland українською · Підготовка до тесту | 300 запитань з відповідями українською · Leben in Deutschland |

Tabloda ayırıcı okunabilirlik için “·” gösterilmiştir; gerçek HTML title ayırıcısı “|” karakteridir. Ukraynaca URL `/ua/` olarak kalır, hreflang `uk-UA` olarak korunur.

Yeni event, event özelliği veya gösterim ölçümü eklenmedi. Yinelenen title düzeltmesi, sıralama veya indirme artışı kanıtı değildir. Etki sonraki GSC sorgu × sayfa verisiyle değerlendirilmeli.

İlk paket commit: `9d3ab39`. Denetim raporları ve özel iş metrikleri yayın commit’lerine dahil edilmedi.

## Yerel doğrulama

- 6.628 HTML ve 6.302 sitemap URL’siyle üretim derlemesi, postbuild testleri, SEO ve bağlantı denetimleri geçti.
- 24 ana sayfa/katalog URL’sinde canonical ve hreflang karşılaştırması aynı kaldı; yalnız hedeflenen altı title değişti.
- Astro kontrolü: 0 hata, 0 uyarı, önceden mevcut 2 hint.
- Başlık commit’i: `1c205bb`.
- İlk GitHub yayını başarısız oldu. Yeni testte ham TypeScript bağımlılığı yükleme sorunu, yerelde `node --no-experimental-strip-types --test scripts/growth-measurement.test.mjs` ile yeniden üretildi. Bağımlılığı da JavaScript’e derleyen `a277c6e` düzeltmesinden sonra 7 test hem bu modda hem standart komutla geçti. Üretim testleri atlanmadı.

## Üretim yayını

29 Ekim 2026’da `a277c6e` sürümü başarıyla yayımlandı. GitHub işlerinin üçü de başarılı: build, deploy, indexnow. Altı hedef URL’nin canlı title, canonical ve hreflang çıktıları yerel üretim HTML’iyle eşleşti.

Yayın: https://github.com/Lumi-Zone/leben-in-deutschland-web/actions/runs/40857835331

Canlı doğrulama özeti: `yayin-dogrulama.json`. Umami olay alımı kota yenilenene kadar ayrıca doğrulanamaz.
