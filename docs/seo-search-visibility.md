# SEO ve yapay zekâ aramalarında görünürlük

Bu değişiklikler mevcut Astro / GitHub Pages yayını içindir. Yeni alan adına veya farklı bir hosting hizmetine taşımayın; canonical adresler `https://lid-einbuergerung.de` üzerinde kalır.

## 31 Aralık 2026 kalan beş dilde soru açıklamaları

- Lehçe, Peştuca, Romence, İtalyanca ve İspanyolcada dil başına 460 yeni açıklama var. Site haritası artık 12 dilde toplam 5.520 soru adresi içeriyor.
- Her dilde ana sayfa yerel sınav rehberine, katalog hem açıklamalı sorulara hem de iki dilli PDF sayfasına bağlantı veriyor. İndirme sayfaları 11 dilde mevcut.
- Search Console’da `/(pl|ps|ro|it|es)/frage/[0-9]+/$` filtresiyle gösterim ve tıklamaları dil bazında izleyin. Yapay zekâ araçlarından gelen yönlendirmeleri Umami üzerinden karşılaştırın.

## 31 Aralık 2026 Rusça ve Ukraynaca soru açıklamaları

- [Rusça katalog](https://lid-einbuergerung.de/ru/fragen/) ve [Ukraynaca katalog](https://lid-einbuergerung.de/ua/fragen/) 300 genel ve 160 eyalet sorusunu açıklıyor. İki dilde de 179 açıklama, BAMF kaynağının yanında ilgili mevzuata bağlantı veriyor.
- Ukraynaca için sayfa yolu `/ua/`, HTML ve yapılandırılmış veri dili `uk-UA`. Rusça için karşılıkları `/ru/` ve `ru-RU`. Yeni 920 soru sayfasıyla site haritasında yedi dilde 3.220 soru adresi var.
- Rusça PDF ve indirme sayfası eklendi. Ukraynaca PDF yenilendi. Çeviri güncelleme tarihi ile Almanca cevap anahtarının kontrol tarihi ayrı tutuluyor.
- Yayın sonrası Search Console’da `/(ru|ua)/frage/[0-9]+/$` filtresiyle gösterim ve tıklamaları, Umami’de aynı sayfalara gelen ChatGPT yönlendirmelerini dil bazında izleyin.

## 24 Aralık 2026: yapay zekâ asistanlarının siteyi önermesi

Yayın öncesi ölçüm, tek web arama aracıyla 5 sorgu (sonuçlar aramadan aramaya değişebilir):

| Sorgu | Sonuç |
| --- | --- |
| beste kostenlose Website Einbürgerungstest üben 2027 … | görünmedi; migrando, techconcepts, App Store sayfaları |
| best free website to practice German citizenship test … | alan adımız yok; eski `lumi-zone.github.io` adresi kaynak gösterildi (301 ile bize yönleniyor) |
| lid-einbuergerung.de Einbürgerungstest | görünmedi |
| DTZ B1 Prüfung online üben kostenlos … | görünmedi; Goethe sayfaları |
| Deutsch-Test für Zuwanderer DTZ Punkte B1 neue Regel … | görünmedi; migrando, asyl.net |

Arama yalnızca bizim sitemizle sınırlandığında sayfalar bulunuyor. Demek ki tarama çalışıyor; eksik olan, sitenin dışarıdan tanınması.

- Ana sayfada 12 dilde beş soru ve cevap (`src/data/siteAnswers.ts`) ile aynı metni taşıyan FAQPage verisi. `seo:audit` ikisinin aynı olduğunu denetler.
- `llms.txt`: sitenin kime uygun olduğu ve neyi sunmadığı.
- Kurs ve danışma sayfasına DTZ materyali; editoryal politikaya yapay zekâ kullanımı bölümü.
- Uygulama tanıtım şeridindeki "Lumi-Zone" adı, künyedeki geliştirici adıyla değiştirildi.
- DTZ başlıklarında yıl 2027.

Aynı beş sorguyu şubat başında tekrarlayın.

## 21 Aralık 2026 incelemesi

### Arapça ve Farsça kapsamı

Her iki dilde açıklama sayısı 20’den 460’a çıktı. Yeni 440’ar açıklama, 280 genel ve 160 eyalet sorusunu kapsıyor. Kullanıcı bir eyalet seçtiğinde 300 genel ve 10 eyalet sorusu çalışıyor. Görsel sorularda armayı veya eyaletin haritadaki yerini ayırt etmeye yarayan ipuçları bulunuyor.

- 93 kayıtta yalnızca Arapça veya Farsça soru ve seçenek metinleri düzeltildi. Almanca metin ve cevap anahtarı korundu. Arapça PDF yeniden üretildi.
- Her dilde 179 açıklama, Almanca kaynak içeriğindeki ilgili mevzuat bağlantılarını da gösteriyor. İlk 20 açıklamanın önceki tarihi korundu.
- Site haritasındaki soru adresleri 1.420’den 2.300’e, toplam adres sayısı 2.586’dan 3.466’ya çıktı. Yeni 880 adresin arama sonuçlarına alınması arama motorlarının tarama ve değerlendirme sürecine bağlı.
- SEO denetimi iki dildeki bütün açıklamaların HTML’de yer aldığını, sayfaların sağdan sola görüntülendiğini, karşılıklı dil bağlantılarını, mevzuat kaynaklarını ve farklı dört seçeneğin bulunduğunu kontrol ediyor.

### Arama ve yapay zekâ yanıtlarında kullanılan içerik

- 12 dildeki soru dizinleri artık tek adayın çalışacağı 310 soru, tüm eyaletler dâhil 460 kayıt ve sınavdaki 33 soru arasındaki farkı ilk bölümde açıklıyor. Kaynaklar [BAMF kataloğu](https://oet.bamf.de/ords/oetut/f?p=514:1:0) ve [sınav yönetmeliğinin ilk maddesi](https://www.gesetze-im-internet.de/einbtestv/__1.html).
- 16 eyaletin her biri 12 dilde kendi 10 sorusunu ve açılabilir cevaplarını ilk HTML yanıtında sunuyor. İlgili eyalete göre deneme sınavı bağlantısı, soru sayfasından eyalet dizinine dönüş ve Almanca özgün metin eklendi.
- Doğru cevabın gerekçesi, sayfada o dilde açıklama varsa yapılandırılmış veride de aynı metinle yer alıyor. Açıklaması olmayan çevirilerin dizine eklenme politikası korundu.
- Almanca adres altında yayımlanmış dokuz rehberde sayfa dili, yazı yönü, başlık, blog şeması ve çalışma bağlantıları içerik dilini izliyor. Mevcut adresleri korunuyor.
- `npm run seo:audit` yinelenen başlık ve açıklamaları, 1.920 eyalet cevabının tekil soru sayfalarıyla eşleşmesini, karşılıklı bağlantıları ve rehber dilini denetliyor.

### Yayın öncesi ölçüm

Karşılaştırmanın başlangıcında [site haritasında](https://lid-einbuergerung.de/sitemap-0.xml) 2.586 adres bulunuyordu. Sayfa boyutu ölçümleri Arapça ve Farsça genişletmesini de içeriyor.

| Ölçüm | Önce | Sonra |
| --- | ---: | ---: |
| 192 eyalet sayfasının toplam sıkıştırılmamış HTML boyutu | 16.294.062 bayt | 10.808.933 bayt |
| Türkçe Berlin sayfasının gzip ile sıkıştırılmış HTML boyutu | 19.483 bayt | 12.443 bayt |
| 32 görselin PNG asılları ile WebP önizlemelerinin toplam boyutu | 3.069.852 bayt | 394.880 bayt |

HTML ölçümü dış kaynakları içermez. Listeye eklenen görseller kaydırma konumuna göre yüklenir. Bu ölçümler gerçek kullanıcıların yükleme süresini göstermez. [Google'ın yapay zekâ destekli arama rehberi](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) doğrultusunda kaynaklı bilgiler doğrudan sayfalarda yer alıyor. `llms.txt` içindeki bağlantılar ayrıca derleme sırasında kontrol ediliyor.

### Öncelik sırasıyla sonraki adımlar

1. **Eyalet sayfalarının etkisini ölçün.** Search Console'da sayfa filtresi olarak `/[a-z]{2}/[a-z-]+-fragen/$` kullanın. Yayın öncesi ve sonrası 28 günlük eşit dönemlerde gösterim, tıklama ve tıklama oranını ülke ve dile göre karşılaştırın. Umami'de aynı sayfalardan sınava geçişleri ve `state-question-opened` olaylarını izleyin. Düşük hacimli dilleri ayrı değerlendirin.
2. **Arapça ve Farsça açıklamaların etkisini ölçün.** Son 28 günde en sık yanlış yanıtlanan soruları ve yüksek gösterimli sayfaları karşılaştırın. Bu sorular için ana dili Arapça veya Farsça olan bir editörle terim kontrolü yapın. Gerekli yerlerde diğer seçeneklerin neden yanlış olduğunu da açıklayın.
3. **Yıl ve ürün bilgilerini kontrol edin.** Web başlıklarındaki 2027, kimi rehberlerdeki 2026 ve mağaza adlarını ayrı değerlendirin. Sınav kuralları değişmedikçe kalıcı içeriklerde yılı kaldırmayı deneyin. Mağaza adlarını gerçek listeyle eşleştirin. İnceleme tarihini yalnızca içerik kontrol edildiyse güncelleyin.
4. **Kaynak gösterimi ve trafik ölçümünü ayırın.** [Sabit sorgu listesini](./chatgpt-visibility-benchmark.md) aynı dil ve konumda çalıştırın. Özellikle 310/460 ve eyalet sorularında kaynak gösterilen tam URL'yi haftalık kaydedin. Umami'deki `chatgpt-referral-landing` yalnızca tıklanıp tanınabilen girişleri gösterir. Sonuçları Google ve Bing verileriyle birlikte değerlendirin.

## Önceki çalışmalar

- `/[lang]/fragen/`: 12 dilde 300 genel soruya doğrudan HTML bağlantıları ve 16 eyalet dizini. Ana sayfa ve soru sayfalarından erişilebilir.
- Sorularda JavaScript olmadan açılabilen cevap bölümü, BAMF kaynağı ve çevirilerin yardımcı içerik olduğuna ilişkin açıklama.
- Ana sayfada bağımsız yayıncı açıklaması, BAMF ve mevcut editoryal politika bağlantısı.
- `/de|en|tr/leben-in-deutschland-online/` ve `/de|en|tr/einbuergerungstest-online/` için gerçek, cevap odaklı çeviriler; karşılıklı hreflang, canonical, resmî kaynak ve inceleme tarihi.
- Altı temel rehberin DE/TR/EN sürümleri; yeni rehberlerde dil, çeviri anahtarı, inceleme tarihi ve resmî kaynak zorunluluğu.
- İlk 30 genel soruda JavaScript olmadan görünen DE/TR/EN kısa açıklama, doğru cevabın gerekçesi, BAMF kaynağı ve kontrol tarihi.
- DE/TR/EN editoryal politika ve kurs/danışma merkezleri için paylaşılabilir kaynak sayfası.
- Umami'de ChatGPT yönlendirmesinin açılış sayfası ve diliyle `chatgpt-referral-landing` olayı olarak ölçülmesi. Mağaza tıklama olayları mevcut dil ve konum parametrelerini korur.
- Tutarlı son eğik çizgi; JSON-LD dil kodları BCP 47 biçiminde (`ua` adresi için `uk-UA`); JSON-LD içinde HTML kapanışına karşı güvenli serileştirme.
- OAI-SearchBot için açık erişim. Önceki `User-agent: * / Allow: /` politikası zaten izin veriyordu; bu değişiklik erişim niyetini açık hâle getirir, yeni bir sıralama sinyali değildir. Model eğitimi politikası değişmedi.
- Google-Extended için açık erişim. Bu token Gemini Apps'in Google Arama ile grounding kullanımına ve gelecekteki Gemini modellerinin eğitimine izin verir; Google Arama'ya eklenme veya sıralama üzerinde etkisi yoktur.
- İndekslenebilir sayfaların `nosnippet` taşımadığı ve `max-snippet:-1` ile üretken Google Arama özelliklerine uygun kaldığı her derlemede denetlenir.
- İsteğe bağlı Google/Bing doğrulama etiketleri ve GitHub Actions değişkenleri.
- Her üretim derlemesinden sonra otomatik SEO denetimi: canonical, noindex, sitemap kapsamı, hreflang hedefleri ve karşılıklılığı, JSON-LD, H1, açıklama, soru dizinleri ve cevapların HTML çıktısı.

## Yayın ve ölçüm

1. Değişiklikleri mevcut GitHub Pages iş akışıyla yayımlayın. Yerel dosya değişiklikleri canlı siteyi kendiliğinden güncellemez.
2. Google Search Console ve Bing Webmaster Tools içinde mevcut alan adı mülkünü kullanın. Doğrulama zaten tamamlandıysa yeni etiket gerekmez. Gerekliyse verilen etiketin yalnızca `content` değerini `PUBLIC_GOOGLE_SITE_VERIFICATION` veya `PUBLIC_BING_SITE_VERIFICATION` adlı GitHub repository variable olarak kaydedip yeniden derleyin. DNS doğrulaması da kullanılabilir; kodda sahte doğrulama değeri yoktur.
3. `https://lid-einbuergerung.de/sitemap-index.xml` adresini bu araçlara gönderin. Ana sayfa ve `/de/fragen/`, `/tr/fragen/` gibi yeni dizinleri URL inceleme aracıyla kontrol edin. Binlerce sayfayı tekrar tekrar elle göndermeyin.
4. Yayından sonra gerçek alan adında robots.txt, sitemap, canonical ve yanıt kodlarını kontrol edin. CDN veya güvenlik duvarı varsa OpenAI'nin yayımladığı arama tarayıcısı IP aralıklarının engellenmediğini doğrulayın. robots.txt tek başına HTTP erişimini kanıtlamaz.
5. Search Console / Bing gösterim, tıklama, indeksleme ve sorgu raporlarını; Umami'de `chatgpt-referral-landing`, `app-store-click` ve `play-store-click` olaylarını dil/açılış sayfası kırılımında takip edin. Google'ın AI özelliklerinden gelen trafik Search Console'daki genel Web performansına dahil edilir. Tarihli bir başlangıç ölçümü tutup değişiklikleri karşılaştırın. AI yönlendirmesi bulunmaması, hiç alıntılanmadığını kanıtlamaz.
6. Haftalık 30 sorguluk ölçüm için [`chatgpt-visibility-benchmark.md`](./chatgpt-visibility-benchmark.md) dosyasını kullanın. Mağaza kabulü ve etik tanıtım için [`store-listing-de-tr-en.md`](./store-listing-de-tr-en.md) ile [`authority-outreach.md`](./authority-outreach.md) listelerini izleyin.

`npm run build` üretim çıktısını oluşturur ve SEO denetimini çalıştırır. Yalnızca mevcut çıktıyı kontrol etmek için `npm run seo:audit` kullanın. Mevcut `prebuild` Instagram kartlarını da üretir; bu SEO denetiminin parçası değildir.

## Dillere göre trafik kaynağı (ölçüm: 15 Ekim 2026, son 90 gün, Umami)

Çin ve Singapur kaynaklı bot ziyaretleri hariç tutmak için dil kırılımı `country=DE` ile okundu.

| Dil yolu | DE ziyaretçi | ChatGPT (`utm_source=chatgpt.com`) | Ana giriş sayfası |
|---|---:|---:|---|
| `/de/` | 708 | 111 | `/de/`, `/de/fragen/`, Bing'den blog yazıları |
| `/fa/` | 42 | 26 | `/fa/fragen/` (iPhone, Leipzig/München) |
| `/ar/` | 37 | 12 | `/ar/fragen/` |
| `/es/` | 30 | 0 | soru sayfaları |
| `/ru/` | 23 | 3 | `/ru/`, Yandex |
| `/en/` | 64 | 3 | `/en/`, `/en/fragen/` |
| `/ua/`, `/tr/`, `/ps/`, `/pl/`, `/ro/`, `/it/` | ≤ 7 | ≤ 5 | — |

- Almanca dışındaki dillerde neredeyse tek kaynak ChatGPT'dir. ChatGPT, kullanıcının dilinde sorulan "Almanya vatandaşlık testi soruları" sorusuna o dilde başlığı olan `/[dil]/fragen/` sayfasını öneriyor. Sıçrama, `/fragen/` dizininin yayına girdiği 7 Eylül 2026 haftasında başladı (haftalık ChatGPT ziyaretçisi 2 → 19 → 38).
- ChatGPT uygulaması referrer göndermez; ziyaret Umami'de "direct" görünür, yalnızca `utm_source=chatgpt.com` ile ayrılır. `chatgpt-referral-landing` olayı bu yüzden 15 Ekim'e kadar hiç tetiklenmedi; artık UTM'e de bakıyor.
- Google'dan 90 günde yalnızca 6 yönlendirme geldi. Arama trafiği Bing ailesinden (Bing, DuckDuckGo, Yahoo, Ecosia: ~260) ve yalnızca Almanca blog yazılarına geliyor.
- Bing `site:` sorgusu (15 Ekim): tüm alan adı ~56 sonuç; `/ar/` 21 (başlığı Arapça "سؤال N:" olan soru sayfaları), `/ru/` 6, `/fa/` 1. Farsça soru sayfalarının başlığı "Question N:" ile İngilizce başlıyordu.
- Dil değiştirme olaylarında en çok seçilen hedef dil Arapça (38), ardından İngilizce (20) ve Rusça (10).

15 Ekim'de yapılan değişiklikler: 8 dilde eksik olan 84 arayüz metni (soru sayfası başlıkları dahil) çevrildi; eyalet sayfalarının başlık/açıklama/H1'i 12 dile yerelleştirildi (Arap alfabesi ve Kiril için yerel eyalet adlarıyla); iki cevap sayfası (`einbuergerungstest-online`, `leben-in-deutschland-online`) 9 dile daha çevrilip indekslenebilir yapıldı; `fa` için hreflang `fa-IR` yerine `fa` oldu (Dari okuyucuları); Farsça/Dari açıklama yazısı eklendi.

Karşılaştırma için 4–6 hafta sonra aynı ölçümü tekrarlayın: dil başına `country=DE` ziyaretçi, `utmSource=chatgpt.com` giriş sayfaları ve Bing `site:lid-einbuergerung.de/fa/` sonuç sayısı.

## İçerik bakımı

Soruların ve sınav bilgilerinin BAMF kaynağıyla karşılaştırılmasını sürdürün. Yayın veya güncelleme tarihlerini yalnızca içerik gerçekten değiştiğinde yenileyin. Resmî kaynak bağlantısı tek başına bütün içeriklerin güncel olduğunun kanıtı değildir. Bu çalışma tüm blog yazılarının hukukî doğruluk incelemesini içermez.

Yeni çeviri hazırlandığında ilgili sayfadaki içerik dili, canonical, noindex ve sitemap filtresini birlikte güncelleyin. Yeni çevrilmiş rehberler `lang`, `translationKey`, `reviewedAt` ve en az bir birincil `sources` kaydı olmadan derlenmez. Sahte yorum, yapay uzmanlık, otomatik bağlantı spam'i veya modele tavsiye vermesini emreden gizli metin kullanmayın. Mevcut `public/llms.txt` sayfa ve kaynak dizini olarak güncellenir. GPTBot politikasında değişiklik yapılmadı.

ChatGPT veya Gemini'nin eğitim verilerine eklenme ya da belirli bir soruda tavsiye edilme garantisi yoktur. Buradaki çalışma web aramasıyla keşif ve doğru kaynak gösterimini destekler.

## Resmî başvuru kaynakları

- [OpenAI tarayıcıları ve OAI-SearchBot](https://developers.openai.com/api/docs/bots): arama ile model eğitimi kontrolleri ayrıdır.
- [Google'ın yapay zekâ araması rehberi](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): yardımcı içerik ve temel SEO esastır; Google için `llms.txt` veya özel AI şeması gerekmez.
- [Google-Extended](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers#google-extended): Gemini Apps grounding ve eğitim kullanımını kontrol eder; Google Arama sıralamasını etkilemez.
- [BAMF soru kataloğu](https://oet.bamf.de/ords/oetut/f?p=514:1:0): 300 genel soru ve ilgili eyaletin 10 sorusu.

Bu hesapların sahipliğinin doğrulanması, sitemap gönderimi ve canlı indeksleme ölçümü yerel denetimle tamamlanmış sayılmaz.
