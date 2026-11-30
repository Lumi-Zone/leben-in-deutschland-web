# Leben in Deutschland: organik büyüme ve web → iOS edinimi

**İnceleme: 28 Ekim 2026, Europe/Berlin.** Alan adı: https://lid-einbuergerung.de/. Mehmet Chrome profilindeki Search Console, Umami ve Adapty doğrudan incelendi. Bu çalışma analiz ve uygulanabilir iş planıdır; ürün kodu, panel yapılandırması, kampanya, yayın veya dış iletişim değiştirilmedi.

**28 Ekim kullanıcı açıklaması:** Umami Free hesabının aylık 100 bin birim kotası dolduğu için 21 Ekim sonrası alım durmuş. Aşağıdaki sıfır kayıt gözlemleri geçmiş incelemenin sonuçlarıdır; kesinti nedeni artık kullanıcı tarafından doğrulanmıştır. Gereksiz olaylar azaltılmıştır. Yeni ölçüm tasarımı kota maliyetini gözetir; uygulanan paket ve doğrulama durumu [ilk-paket.md](ilk-paket.md) içindedir.

## 1. Yönetici kararı

**Kota yenilendiğinde ölçümün güncelliğini doğrula; ardından mevcut yüksek niyetli sayfalardan uygulamaya geçişi iyileştir. Yeni binlerce sayfa veya yeni dil üretimi şu anda öncelik değil.**

1. **P0 — Son günlerdeki Umami verisi güvenilir bir talep trendi vermiyor.** 22–26 Ekim seçildiğinde ziyaretçi, ziyaret ve görüntüleme sıfır. “All time” görünümü 27 Mayıs–21 Ekim aralığında bitiyor. Kullanıcı, nedenin Umami Free aylık kotasının dolması olduğunu sonradan doğruladı; alım kota yenilenince kontrol edilmeli. “Trafik %80 düştü” diye bir büyüme kararı alınmamalı.
2. **P0 — Web kaynaklı indirme ve net gelir henüz doğrulanamıyor.** App Store kampanya parametreleri var; App Store Connect raporları bu oturumda yüklenmedi. Adapty geliri mevcut, fakat web kampanyalarına bağlanmış bir gelir kümesi gösterilemedi.
3. **P1 — Mevcut dönüşüm yüzeyinde somut engeller var.** 390 × 844 görünümde Almanca ana sayfanın doğrudan App Store düğmesi yaklaşık 6.659 px aşağıda. `/de/app/` üzerinde 620 px asgari genişlikli tablo, sayfa genişliğini 638 px’e taşıyor. Ana sayfadan uygulama sayfasına bağlantı var; mobilde menünün içinde.
4. **P1 — Ölçekten önce indeksleme ve sayfa değeri.** Canlı sitemap 6.302 URL; bunların 5.520’si (%87,6) tekil soru sayfası. GSC’de 3.669 keşfedilmiş ve 1.980 taranmış URL indeks dışında. Tümünü teknik hata veya kalitesiz içerik diye sınıflandırmak doğru olmaz; temsili URL grupları üzerinden ilerlenmeli.
5. **P1 — Sayıların kalitesini iyileştir.** Son 30 gündeki 10 `app-store-click` olayı yalnızca 4 ayrı analitik oturum kimliğine ait. Türkçe ana sayfadaki 5 olay tek oturumdan geliyor. Bunlar indirme veya beş kişi değil.

İlk büyüme odağı: Almanca ana sayfa → soru/deneme → bağlama uygun iOS CTA; ayrıca Rusça ve Arapça soru kullanıcılarında görülen küçük fakat gerçek iOS niyeti. Başarı sırası: **ölçüm sağlığı → tekilleştirilmiş uygun CTA oturumları → doğrulanmış kampanya indirmeleri → aktive olan kullanıcılar → 30/60 günlük net katkı**.

## 2. Kapsam, kanıt ve veri sınırları

| Kaynak | Gerçekte incelenen | Sınır |
|---|---|---|
| Canlı site | Sitemap’in tamamı; 12 dilde ana sayfa, katalog, uygulama, sınav, iki online hazırlık şablonu, Berlin ve örnek sorular; seçili eyaletler/rehberler; GSC’de görünen ek URL’ler | 166 HTTP adresi: 165 adet 200; bilerek istenen geçersiz `/de/frage/99999/` 404. Bütün 6.302 sayfanın içerik kalitesi veya tüm bağlantıları taranmış değil |
| GSC | 7 gün, 28 gün, 3 ay, 16 ay; 15 görünür sorgu; 22 sayfa; ülkeler, cihazlar, arama görünümü, günler, görsel arama; indeks nedenleri, sitemap, CWV | Performans grafiği uzun dönemlerde bile yalnız 13–26 Ekim’i kapsıyor. İndeks raporu 23 Ekim’e ait |
| Umami | 7/30/90 gün, tüm dönem; iki ortak hafta; 22–26 Ekim kontrolü; trafik, giriş sayfaları, kaynak, cihaz, ülke, 39 olay, olay özellikleri, goal/funnel ekranları, UTM, Performance | Sayfa bazlı organik → tıklama hunisi çıkarılmadı. Son günlerin sıfır kaydı araştırılmalı. Olaylar tekil kişi değil |
| Adapty | `einb` uygulaması; Overview’da ayrıca App Store filtresi; 29 Eylül–28 Ekim. Analytics’te kampanya kırılımı | Analytics’e geçince mağaza filtresi korunmadı: kampanya tablosu tüm mağazalar. Web kohortu doğrulanamadı |
| App Store Connect | Ana sayfa ve yeniden yükleme denendi | Apple yükleme ekranında kaldı. Acquisition, Campaigns, First-Time Downloads, Proceeds okunamadı |
| Kamuya açık App Store | ID **6723899981**, geliştirici Mehmet Karakaya; açıklama, dil listesi ve uygulama içi satın alma seçenekleri | Mağaza açıklaması geliştirici beyanıdır; uygulamanın bütün özelliklerinin cihaz içi testi yapılmadı |

Ana veri eki [observed-metrics.json](observed-metrics.json), okunabilir metrik tabloları [metrik-ekleri.md](metrik-ekleri.md), HTTP örneklem eki [url-envanteri.md](url-envanteri.md), teknik kayıt [live-url-audit.json](live-url-audit.json), sitemap özeti [sitemap-summary.json](sitemap-summary.json). Sayılar panelden okunarak kaydedildi; bunlar API dışa aktarımı değildir.

**Yorum kuralları:** GSC tıklaması, Umami ziyaretçisi, ziyaret, sayfa görüntüleme ve özel olay ayrı ölçümlerdir. GSC sorgu satırları yalnızca 16 gösterim/0 tıklama içerirken mülk toplamı 29/2’dir; görünmeyen sorgular tahmin edilmedi. Sayfa gösterimleri mülk gösterimleriyle aynı toplama mantığına sahip değildir. Umami kimlikleri mutlak kişi sayısı değildir; farklı sayfa/kanal/tarih satırları toplanarak kişi sayısı üretilmedi. [Umami metrik tanımları](https://docs.umami.is/docs/metric-definitions).

## 3. Gerçek site haritası ve öncelikli URL’ler

Sitemap’te 12 ana sayfa, 12 uygulama sayfası, 12 katalog, 12 sınav, 192 eyalet sayfası, 5.520 soru sayfası ve 24 online hazırlık landing page’i var. Blog grubunda 501 URL bulunuyor: 12 blog girişi, 10 konu, 6 yazar ve editoryal sayfa da içeren 473 alt sayfa. Kalan 17 URL destek, kurumlar, yasal ve editoryal rotalarda. Sayılar sitemap’e aittir; noindex araç sayfaları bu toplama dahil değil.

Aşağıdaki GSC hücreleri **13–26 Ekim’de mevcut web verisi için tıklama/gösterim**; Umami hücreleri **son 30 gün, tüm kaynaklar için sayfa ziyaretçisi / giriş ziyaretçisi**. “—” incelenen tabloda değer bulunmadığını veya çıkarılmadığını belirtir; sıfır anlamına gelmez. GSC’nin eksiksiz 22 satırı veri ekinde yer alır.

| Sayfa / URL | Dil | Tür / niyet | GSC T/G | Umami sayfa / giriş | App Store CTA | Sorun / fırsat |
|---|---|---|---:|---:|---|---|
| `/` | DE yönlendirme | Giriş rotası | 1/3 | — | Yok; `/de/`ye geçiş | 200 + meta refresh + noindex + DE canonical; tarihsel GSC görünümü güncel hatayı tek başına kanıtlamaz |
| `/de/` | DE | Başlangıç ve pratik | 0/4 | 147/120 | Bölüm sonunda doğrudan; başlıkta app sayfası | Mobilde ilk ekrana küçük uygulama seçeneği dene |
| `/de/fragen/` | DE | 300 soru kataloğu | — | 58/51 | Üst navigasyon → app | Pratik niyeti yüksek; seçilmiş örnekten sonra bağlamsal CTA |
| `/de/frage/1/` | DE | İlk soru | — | 95/— | Cevap sonrası uygulamada çalış | İlk soru girişinden sonra niyet ölçümü |
| `/de/frage/2/` | DE | Soru/cevap | — | 60/— | Cevap sonrası | GSC’de sorunun Almanca metni 1 gösterim alıyor; eşleşen görünür sayfa ES #2 |
| `/de/frage/6/` | DE | Soru/cevap | 0/1 | 36/— | Cevap sonrası | Ort. konum 3; tek gösterimden büyüme sonucu çıkmaz |
| `/de/frage/19/` | DE | Açıklamalı soru | — | 32/— | Cevap sonrası | Gerçek gerekçe ve kaynaklı derin içerik var |
| `/de/exam/` | DE | Deneme / yüksek niyet | — | 37/— | Sonuç sonrası app bağlantısı | Eyalet + 30/3 dağılımı mevcut; sonuç anını ayrı ölç |
| `/de/app/` | DE | İndirme / en yakın niyet | — | 12/— | Hero, alt CTA, sabit mobil düğme | Mobil yatay taşma; karşılaştırma mevcut değer farkını zayıf anlatıyor |
| `/de/leben-in-deutschland-online/` | DE | Bilgi + pratik | — | — | Doğrudan mağaza | Mevcut sayfayı güçlendir; yeni benzer landing üretme |
| `/de/einbuergerungstest-online/` | DE | Bilgi + pratik | — | — | Doğrudan mağaza | Ana sayfa ve online rehberle niyet örtüşmesini izle |
| `/en/berlin-fragen/` | EN | Eyalet pratiği | 1/5 | — | Navigasyon → app | Ort. konum 66,2; tek tıklama. Berlin kayıt/pratik niyetini ayrı tut |
| `/de/baden-wuerttemberg-fragen/` | DE | Eyalet pratiği | 0/3 | — | Navigasyon → app | Konum 78,7; kayıt/prosedür sorgularına içerik uyumunu kontrol et |
| `/en/schleswig-holstein-fragen/` | EN | Eyalet pratiği | 0/2 | — | Navigasyon → app | Konum 76,5; “termine” niyeti için resmî kayıt bağlantısı |
| `/en/bremen-fragen/` | EN | Eyalet pratiği | 0/1 | — | Navigasyon → app | Termin aramasına randevu hizmeti gibi görünme |
| `/en/nordrhein-westfalen-fragen/` | EN | Eyalet pratiği | 0/1 | — | Navigasyon → app | Konum 78; mevcut rehber + eyalet seçili denemeye bağla |
| `/de/blog/einbuergerungstest-ergebnis-wartezeit-bescheinigung/` | DE | Sonuç bekleme / bilgi | — | 33/33 | Çalışma bağlantıları + nav | Trafik var; sınavı geçmiş kullanıcıda yeniden hazırlık CTA’sı zayıf olabilir |
| `/de/blog/einbuergerungstest-app-2026/` | DE | Uygulama seçimi | — | — | App sayfasına yön | Doğrulanmış ürün karşılaştırması ve şeffaf premium açıklaması |
| `/de/blog/einbuergerungstest-berlin/` | DE | Kayıt/yerel rehber | — | — | Pratik bağlantıları | Resmî randevu kaynağı + Berlin denemesi |
| `/de/blog/einbuergerungstest-online-ueben-2026/` | DE | Nasıl çalışılır | — | — | Pratiğe geçiş | Ayrı yeni online sayfa yerine bu rehberin rolünü netleştir |
| `/de/blog/einbuergerungsurkunde-erhalten-was-danach/` | DE | Sınav sonrası bilgi | — | — | Dolaylı | App edinimine uzak; edinim hedefiyle yeni içerik önceliği düşük |
| `/tr/` | TR | Başlangıç | 0/4 | 2/— | Doğrudan | 5 tıklama tek oturum; yüksek dönüşüm kanıtı sayılmaz |
| `/tr/fragen/` | TR | Katalog | — | — | Dolaylı | TR ana sayfayla aynı title; ayrıştır |
| `/ar/fragen/` | AR | Çevirili pratik | — | —/13 | Dolaylı | Mobil RTL örneği taşmıyor; açıklamalar ilk 20 soruyla sınırlı |
| `/fa/` | FA | Başlangıç | 0/5 | — | Doğrudan alt bölüm | Ort. konum 16,2; küçük aday sinyali |
| `/fa/fragen/` | FA | Çevirili katalog | — | —/11 | Dolaylı | RTL örneği taşmıyor; 20 açıklamanın kapsamını açık tut |
| `/en/fragen/` | EN | Çevirili katalog | — | —/10 | Dolaylı | Mevcut tam açıklamaları ve pratik yolunu güçlendir |
| `/ru/` | RU | Başlangıç | 0/4 | —/8 | Doğrudan alt bölüm | RU katalogla aynı title; sorularda 2 iOS niyet oturumu var |
| `/ua/` | UK | Başlangıç | 0/5 | — | Doğrudan alt bölüm | Ort. konum 18,8; UK katalogla aynı title |
| `/de/progress/`, `/de/favorites/`, `/de/focus/` | DE ve diğerleri | Kişisel çalışma aracı | — | — | Nav üzerinden | Örneklerde noindex ve sitemap dışı; otomatik indeksleme hedefi yapılmamalı |

**Trafik hangi konuda?** Kullanım ağırlığı Almanca soru çözümü ve katalogda. En görünür bilgi girişi sonuç/bescheinigung rehberi. GSC’de hacim çok küçük; birkaç app, eyalet ve prosedür sorgusu var. Bu iki tablo aynı kullanıcı yolculuğunu birebir göstermez.

## 4. GSC: fırsatlar ve gerçekten bilinenler

### Dönemler

| Seçim | Tıklama | Gösterim | CTR | Ort. konum | Kapsam |
|---|---:|---:|---:|---:|---|
| Son 7 gün | 1 | 13 | %7,7 | 28,3 | 20–26 Ekim |
| Son 28 gün | 2 | 29 | %6,9 | 45,3 | Grafikte yalnız 13–26 Ekim |
| Son 3 ay | 2 | 29 | %6,9 | 45,3 | Aynı mevcut veri |
| Son 16 ay | 2 | 29 | %6,9 | 45,3 | Daha eski performans görünmedi |

13–19 Ekim için toplamdan kalan 1 tıklama/16 gösterim; 20–26 Ekim’de 1/13. Tıklama artışı yok, gösterim farkı −%18,8; bu sayılarla bir algoritma/SEO başarısı veya başarısızlığı sonucu çıkarılmaz. Pozisyon, ülke/cihaz/sorgu bileşimi değiştiğinde de değişir.

Ülkeler: Almanya 2/16, ABD 0/4, Brezilya 0/2, İtalya 0/2; beş başka ülke birer gösterim. Cihazlar: masaüstü 1/23 (CTR %4,3; konum 53,4), tablet 1/1, mobil 0/5 (konum 17). Tablet CTR’si %100 olsa da tek gösterimdir. Arama görünümü veri yok; 28 günlük **Görsel** arama 0 tıklama/0 gösterim. Görsel SEO’yu şu anda ana büyüme kanalı seçmek için veri yok.

### Sorgu niyeti kümeleri

Aşağıdaki ayrım yalnız görünür 15 sorguya uygulanmış, her sorgu tek gruba konmuştur. Pozisyonlar gösterimle ağırlıklıdır; bütün mülkün sorgu talebini temsil etmez.

| Grup | Görünür gösterim / tıklama | CTR / ort. konum | Mevcut/önerilen hedef | Büyüme ve app potansiyeli |
|---|---:|---|---|---|
| Doğrudan LiD hazırlığı | 1/0 | %0 / 62 | `/de/` | Genel rekabet yüksek; önce mevcut sayfa |
| Soru ve cevap | 1/0 | %0 / 28 | `/es/frage/2/` görünür; DE #2 de mevcut | Doğru dil, kaynaklı açıklama ve katalog bağlantısı |
| Einbürgerungstest hazırlığı | Görünür satır yok | Hesaplanamaz | `/de/einbuergerungstest-online/` | Talep bu veriyle nicelenemiyor |
| Eyalet pratiği | 4/0 | %0 / 74,3 | Berlin/NRW mevcut sayfalar | Pratik niyeti iyi; sıra fırsatı henüz uzak |
| Çok dilli hazırlık | 1/0 | %0 / 53 | Farsça mevcut katalog/ana sayfa | Talep sinyali küçük; yeni dil gerekmez |
| Online test / simülasyon | 1/0 | %0 / 58 | Mevcut `/[lang]/exam/` | Yüksek çalışma niyeti; yeni simülatör üretme |
| Uygulama arama | 2/0 | %0 / 2,5 | Mevcut `/de/app/` güçlendirilmeli | Yüksek edinim niyeti; iki ayrı tek gösterim |
| Prosedür, randevu, şartlar | 6/0 | %0 / 58,5 | Mevcut şehir/kayıt rehberleri | Randevu ve pratik niyeti ayrılmalı; app’e geçiş orta/düşük |
| Rakip/alternatif adı | Görünür satır yok | Hesaplanamaz | Mevcut app rehberi | Rakip anahtar kelime talebi doğrulanmadı |

“app leben in deutschland 2026” sorgusuna filtre uygulanıp sayfa tablosu açıldı: **görünen URL `/`**, 0 tıklama/1 gösterim. `/de/app/` bu sorguda görünür satır değildi. Bu, güçlü uygulama iç bağlantısı ve tutarlı ürün kimliği için bir aday sinyaldir; bir gösterimle yanlış canonical teşhisi yapılmaz.

**Yüksek gösterim + düşük CTR veya sorgu pozisyonu 4–20 için sağlam bir portföy yok.** En çok görünen sorgu yalnız iki gösterim alıyor. FA/UK ana sayfalarındaki 16,2/18,8 değerleri sayfa ortalamasıdır; bunları belirli sorgunun sabit sırası gibi kullanmamak gerekir. GSC’ye dayalı 20 ayrı fırsat üretmek bu veriyle mümkün değil.

### Öncelikli, kanıtlı SEO işleri

| Öncelik | Fırsat / kanıt | Somut değişiklik | Başarı ölçümü |
|---|---|---|---|
| P1 | TR home/katalog aynı title | Home: “Leben in Deutschland testi Türkçe – ücretsiz online hazırlık”; katalog: “300 vatandaşlık sorusu ve cevapları Türkçe” | İki URL’nin sorgu kümeleri, gösterim ve uygun CTA oturumları |
| P1 | RU home/katalog aynı title | Başlangıç sayfası ve soru listesi başlığını Rusça niyete göre ayır | Aynı ölçüm; gerçek cannibalization ayrıca sorgu × sayfa ile doğrulanmalı |
| P1 | UK home/katalog aynı title | Ukraynaca home/pratik katalog rollerini ayır; URL `/ua/`, hreflang `uk-UA` korunur | Aynı ölçüm |
| P1 | 1.980 taranmış/indeks dışı | DE/EN/TR açıklamalı genel ve eyalet sorularından temsili örnekleri URL denetimi + içerik kontrolüne al | Seçilen örneklerde indeks durumu ve ilk gösterim |
| P1 | 3.669 keşfedilmiş/indeks dışı | AR/FA katalog → kaynaklı seçili soru bağlantılarını güçlendir; açıklamayı sınırlı pilotla genişlet | Örneklerin taranması; nitelikli çalışma ve CTA |
| P1 | App sorgusu kök URL’ye gidiyor | `/de/app/`ye açık “iPhone-App” bağlamlı iç bağlantı; mağazadaki güncel ürün adıyla tutarlılık | App niyetli sorgu × app sayfası görünürlüğü ve kampanya indirmesi |
| P1 | Eyalet sayfaları “termine” aramalarında görünüyor | Pratik/kayıt ayrımı; şehir rehberine ve resmî kayıt kaynağına bağlantı | İlgili sorgularda doğru hedef ve sınav başlangıcı |
| P2 | Online hazırlık rolleri örtüşüyor | Home=başlangıç, online landing=kısa sınav yanıtı, rehber=çalışma planı, exam=işlev | Sorgu × sayfa çakışması; kanıt gelmeden birleştirme/301 yok |
| P2 | Sonuç/sertifika rehberi 33 giriş alıyor | Hazırlık öncesi kullanıcı için tek ilgili çalışma modülü; sınav sonrası kullanıcıya gereksiz baskı kurma | Rehber → pratik başlayan oturumlar ve app niyeti |

## 5. Umami: kullanım ve dönüşüm

### Trafik baz çizgisi

| Dönem | Ziyaretçi | Ziyaret | Sayfa görüntüleme | Hemen çıkma | Ort. ziyaret süresi |
|---|---:|---:|---:|---:|---|
| Panel “Last 7 days” | 24 | 29 | 418 | yaklaşık %38 | 7 dk 03 sn |
| Panel “Last 30 days” | 695 | 1.366 | 11.464 | %61,57 | 5 dk 33 sn |
| Panel “Last 90 days” | yaklaşık 1,72 bin | yaklaşık 3,06 bin | yaklaşık 15,9 bin | yaklaşık %74 | 3 dk 18 sn |
| All time: 27 Mayıs–21 Ekim | yaklaşık 2,57 bin | yaklaşık 4,18 bin | yaklaşık 17,3 bin | yaklaşık %79 | 2 dk 29 sn |
| 13–19 Ekim, Berlin | 262 | 364 | yaklaşık 3,80 bin | yaklaşık %48 | 7 dk 22 sn |
| 20–26 Ekim, Berlin | 51 | 63 | 540 | yaklaşık %44 | 5 dk 08 sn |
| 22–26 Ekim, Berlin | 0 | 0 | 0 | Anlamlı değil | Anlamlı değil |

İki ortak haftada kayıtlı ziyaretçi değişimi −%80,5, ziyaret −%82,7. **22 Ekim sonrası kayıt yokluğu çözülmeden bu bir trafik/elde tutma sonucu değildir.** Kullanıcı sonradan aylık 100 bin birim kotanın dolduğunu doğruladı. Bu dönem gerçek talep değişimini ölçmek için kullanılamaz. Canlı HTML’de doğru website ID’li Umami script’i bulunması tek başına alımın çalıştığını kanıtlamaz.

Son 30 günde ziyaret başına yaklaşık **8,39 sayfa** var. Çok sayıda soru çözümü sayfa görüntülemeyi artırabilir; bu indirme niyeti değildir. 18.940 özel olay, 39 olay adı, olay gerçekleştiren 265 ziyaretçi kimliği ve 465 ziyaret görülüyor. Event ekranındaki ziyaretçi sayısı, Overview’daki 695’in yerine kullanılmamalı.

Kaynaklar: Organic search 90, Direct 578, Organic social 20, Referral 12, LLM 5 ziyaretçi. Kanal satırları örtüşebilir; toplamları kişi sayısı değildir. Referrer görünümünde Bing 66, DuckDuckGo 16, Yahoo DE 9, Google 5. Google GSC’nin 2 tıklamasıyla Umami’nin 5 Google referrer ziyaretçisi aynı ölçüm/dönem değildir. Bing ağırlığı nedeniyle bu kanalda işe yarayan sayfalar korunmalı; GSC’nin küçük olması tüm organik trafiğin yokluğu anlamına gelmez.

Cihazlar: laptop 326, mobil 316, masaüstü 51, tablet 3. Ülkeler: Almanya 521, Çin 102, ABD 36. Coğrafya tek başına bot kanıtı değildir. “Almanya + mobil + gerçek soru/sınav eylemi” gibi kalite segmentleri ayrıca izlenmeli. Browser “Language” raporu sayfanın içerik diliyle aynı şey değildir.

### Gerçekte mevcut event’ler

| Event | Son 30 gün | Anlamı / sınırı |
|---|---:|---|
| `question-answered` | yaklaşık 9.000 | Cevap eylemleri; tekil öğrenci değil |
| `start-quiz-click` | 88 | Öğrenmeye geçiş tıklaması; yeni sınav oturumu değil |
| `exam-started` | 62 | Deneme başlangıcı |
| `exam-finished` | 37 | Bitiş olayı; 37/62 aynı oturumların tamamlanma oranı olarak sunulamaz |
| `language-changed` | 130 | Mevcut dil seçimi ölçümü; yeni `language_select` gerekmez |
| `practice-app-click` | 51 | Uygulamayı açmayı/mağazaya geçmeyi deneyen ayrı akış |
| `app-store-click` | 10 | HTML’de etiketlenmiş doğrudan App Store düğmeleri |
| `play-store-click` | 7 | Android mağaza düğmeleri; iOS hedefinden ayrı |
| `app-page-opened` | 7 | Etiketli app sayfası gezinmesi; app sayfasının tüm ziyaretleri değil |
| `smart-banner-dismissed` | 5 | Banner kapatma; CTA gösterimi veya tıklaması değil |
| `chatgpt-referral-landing` | 53 | Özel referral olayı; 53 kişi/ziyaret demek değil |

`app-store-click` özellikleri `location`, `lang`; `practice-app-click` özellikleri `question_id`, `destination`, `platform`, `lang`. Olay tablosunun üç sayfasındaki toplam 51 kayıt incelendi: Android 27, iOS 18, desktop 6. iOS kayıtları 16 farklı analitik oturum kimliği; dağılım DE 11, RU 2, AR 3. Bu toplam **uygulama açma niyetidir**, 16 App Store ziyareti veya 16 indirme değildir. Mobilde custom scheme başarılı olursa mağazaya gidilmez.

### Sayfa bazında gözlenen doğrudan CTA oranı

Pay: aynı dönemde `app-store-click` üreten farklı analitik oturum kimliği. Payda: sayfayı ziyaret eden Umami ziyaretçi kimliği. Bu sınırlı oran **tüm kaynaklara ait ve yalnız doğrudan etiketli düğmeler içindir**; organik landing dönüşümü veya CTA görünüm CTR’si değildir.

| Sayfa | Sayfa ziyaretçisi | Olay | Tıklayan kimlik | Gözlenen oran | Karar |
|---|---:|---:|---:|---:|---|
| `/de/` | 147 | 3 | 3 | %2,04 | En büyük mevcut giriş hacmi; CTA erişimini iyileştirme adayı |
| `/de/app/` | 12 | 2 | 2 | %16,67 | Niyet yüksek; örneklem çok küçük, mobil taşma düzeltmesi önce |
| `/tr/` | 2 | 5 | 1 | %50 | Tek oturum; dilin iyi dönüştüğünü kanıtlamaz |

Sayfalar arası kimlikler örtüşüyor: 3+2+1 = 6’yı site toplamı yapmıyoruz; site çapında yalnız **4** kimlik var. Sorulardaki iOS açma niyeti kimlikleri bu dört kimlikle örtüşmüyor; yine de birleştirilmiş sayı indirme sayısı olmaz. Türkçe sayfada olay/ziyaretçi kullanmak %250 gibi anlamsız bir “conversion” üretirdi.

**Yüksek trafik grubu:** DE home, #1, #2, katalog. **Gözlenen doğrudan CTA oranı yüksek ama kanıtı zayıf grup:** app sayfası ve TR home. **Yüksek trafik + düşük dönüşüm adayı:** DE home; katalog/soru/deneme için tüm akışlar birleştirilmeden “dönüşümü sıfır” denemez. Sonuç/bescheinigung rehberi 33 girişle görünür fakat niyeti sınav hazırlığından farklı olabilir.

Sayfa bazında organik ziyaretçi, organik CTA tekilleştirmesi, App Store product page view, install ve web geliri bu incelemede birleştirilemedi. Ölçülmeyen hücrelerin yerine tahmin konmadı.

## 6. Web → app → gelir hunisinin ölçüm durumu

| Aşama | Durum | Mevcut kanıt / en düşük eforlu adım |
|---|---|---|
| Google impression | Doğrudan | GSC; mülk ve URL düzeyi |
| Google click | Doğrudan | GSC; 29 gösterim/2 tıklama mevcut toplam |
| Organik web landing visit | Doğrudan kaynak ölçümü, sistemler arası dolaylı ilişki | Umami source/entry; GSC klikleriyle kişisel eşleştirme yok |
| İçerik etkileşimi | Doğrudan, kısmi | Cevap, deneme başlangıç/bitiş; öğrenme kalitesiyle aynı değil |
| CTA görünürlüğü | Şu anda doğrulanmış ölçüm yok | Tek bir görünüm olayı; %50 görünürlük + 1 sn, ziyaret/yerleşim başına bir kez |
| Doğrudan mağaza CTA tıklaması | Doğrudan, kısmi | `app-store-click`; görünüm paydası ve kapsam eksik |
| Uygulama açma niyeti | Doğrudan | `practice-app-click`; scheme/mağaza sonucunu ayır |
| App Store ürün sayfası görüntüleme | Teorik olarak kampanya bazında doğrudan; bu oturumda okunamadı | ASC Campaigns ve Web Referrer; Umami çıkışıyla eşit kabul etme |
| İlk indirme | Bu web kohortu için şu anda ölçülemiyor | ASC kampanya raporunu doğrula; sıfırla gizlilik eşiğini ayır |
| İlk app açılışı | Adapty/SDK kapsamına bağlı dolaylı | “Installs” tanımını ve SDK alımını kontrol et; store first download ile aynılaştırma |
| Aktivasyon | Doğrulanmış özel ölçüm yok | Öneri: eyalet seçimi + ilk 10 cevap + bir oturumu bitirme; ürün ekibiyle anlamını teyit et |
| Paywall görüntüleme | Web kohortu için doğrulanmadı | Uygulama placement/paywall analitiği ve kaynak kohortu |
| Trial / satın alma | App düzeyinde doğrudan; web kaynağı bilinmiyor | Adapty’de iOS trial/subscription var; web etiketi yok |
| Net gelir | Web düzeyinde şu anda ölçülemiyor | Komisyon, vergi, refund ve edinim kohortunu aynı tanımda birleştir |

Bu bir tekil kullanıcı izleme zinciri değildir. Web, mağaza ve uygulama sistemlerinin ortak ve doğrulanmış kampanya düzeyindeki sonuçları yan yana getirilmeli.

### Adapty’nin söylediği ve söylemediği

`einb` + **App Store** filtresi, **29 Eylül–28 Ekim** Overview:

| Metrik | Değer |
|---|---:|
| Revenue | 462,69 USD |
| MRR | 199,82 USD |
| Installs | yaklaşık 1,3 bin |
| New trials | 73 |
| New subscriptions | 38 |
| Active subscriptions | 164 |
| New non-subscriptions | 15 |
| Install → Trial | %5,07 |
| Install → Paid | %3,17 |
| Trial → Paid | %40,32 |
| Refund events / refund money | 2 / 16,77 USD |

**Bu değerler web kaynaklı değildir.** Oranlar panelin tanımıdır; 38’i yaklaşık 1,3 bine bölerek yeniden oran üretmek veya bütün yeni denemelerin aynı ay ödediğini varsaymak yanlış olur. “New non-subscriptions”ın tamamını lifetime diye etiketlemek için ürün kırılımı gerekir.

Analytics kampanya tablosu `einb`, **tüm mağazalar** kapsamına geçti: 470,30 USD; üç sayısal campaign ID ve **No Data 161,24 USD** görüldü. Bunlar webdeki `home-app`, `question-page` gibi `ct` değerlerini doğrulamıyor. No Data = web/organik değildir. Revenue’ın kesinti modu bağımsız doğrulanmadı; net gelir denmedi. [Adapty gelir tanımı ve kesinti modları](https://adapty.io/docs/revenue/).

## 7. CTA ve landing page deneyleri

Doğrulanan mağaza sayfası bu uygulama için 300 genel + eyaletin 10 sorusu, eyalet seçimi, 33 soruluk deneme, işaretleme/tekrar ve istatistik özelliklerini açıklıyor. Dil listesi 13 dil; web 12 dil, ek app dili Portekizce. Mağazada abonelik ve lifetime seçenekleri var. “Offline”, web ilerlemesini uygulamaya otomatik aktarma, garantili başarı, tüm özelliklerin ücretsiz olması veya app içi her dilde ayrıntılı açıklama bu incelemede doğrulanmadı; deney metninde kullanılmamalı. [Uygulamanın mağaza sayfası](https://apps.apple.com/de/app/leben-in-deutschland-2026-lid/id6723899981).

Webde zaten deneme ve ilerleme var. “App’te sınav var” tek başına geçiş gerekçesi zayıf. Doğru vaat, telefonda düzenli çalışma ve doğrulanmış tekrar/istatistik deneyimini somut ekranla göstermektir. “Kaldığın yerden devam” ancak mevcut app kullanıcıları için doğru deep link veya gerçek ilerleme aktarımı doğrulanırsa kullanılmalı.

| Deney | Hipotez | Kontrol | Varyant | Primary metric | Guardrail |
|---|---|---|---|---|---|
| 1. Mobil home üst CTA | Uygun kullanıcı app seçeneğini erken görürse daha çok nitelikli geçiş olur | App bölümü yaklaşık 6.659 px aşağıda | Ana web CTA altında küçük “Auf dem iPhone üben”; ücretsiz başlangıç/IAP sınırı açık | Uygun landing oturumu başına tekil iOS çıkış | Quiz başlangıcı ve cevap veren oturum oranı düşmesin |
| 2. Soru sonrası bağlam | Cevabı öğrenen kullanıcı tekrar faydasını daha iyi anlar | Mevcut genel uygulamada çalış düğmesi | Cevap sonrası “Schwierige Fragen markieren und später wiederholen” + doğrulanmış ekran | CTA’yı gören uygun oturumdan mağaza çıkış oturumu | Sonraki soruya geçiş; yanlışlıkla tıklama göstergeleri |
| 3. Deneme sonucu | Denemeden sonra hedefli tekrar sözü niyeti yükseltir | Mevcut sonuç CTA’sı | Sonuç altında işaretleme/tekrar ve app deneme ekranı; web hatalarının aktarılacağı sözü verilmez | `exam-finished` sonrası tekil iOS niyet/çıkış | Sonuç inceleme ve web tekrar kullanımı |
| 4. App sayfası değer önerisi | Genel özellik listesi yerine somut çalışma senaryosu daha iyi ikna eder | Mevcut home/app karşılaştırması | Mobil tablo taşması düzeltildikten sonra 3 adımlık app kullanımı + gerçek ekran | App sayfası uygun oturumu başına mağaza çıkış | Yatay taşma yok; içerik okunabilirliği; premium yanlış beklenti yok |
| 5. Dil uyumu | Ana diliyle uygulama ekranını gören kullanıcı daha nitelikli geçer | AR/RU gibi sayfalarda Almanca ekranlar | Yalnız mevcut app dilinde gerçek ekran ve doğru kapsam metni | Dil bazında uygun CTA oturumu; hacim oluşunca kampanya download | Çeviri doğruluğu, ana pratik kullanımında kayıp |
| 6. Masaüstü QR yolu | Bilgisayarda çalışan kişi telefona daha kolay geçer | Mevcut QR ve genel metin | Mevcut QR yanında “iPhone’da aç” açıklaması; düşük sayıda sabit kampanya | QR landing’e gelen uygun mobil oturum ve mağaza çıkışı | Hatalı platform yönlendirmesi, redirect başarısı |
| 7. Bilgi rehberi bağlamı | Hazırlık aşamasındaki ziyaretçiye ilgili eylem sunulursa kalite artar | Sonuç rehberindeki genel çalışma kartları | Hazırlanan kullanıcıya örnek pratik, sonucu bekleyene doğru bilgi; app CTA uygun yerde | Rehber → gerçek çalışma → iOS çıkış oturumu | Bilgi ihtiyacını bulma, erken çıkış |

Deneyler aynı anda çalıştırılmamalı. Önce ölçüm sağlığı ve taşma düzeltmesi, sonra 1 veya 2. Mevcut yalnız dört doğrudan CTA kimliğiyle 14 günde istatistiksel kazanan vaat edilemez. Başlangıç oranı, asgari anlamlı mutlak artış ve örneklem ihtiyacı önceden belirlenmeli; az trafikte kullanılabilirlik doğrulaması ve yön gösteren sonuç raporu tercih edilmeli. Umami’nin kendi varyant atama motoru yok; varyant ataması site tarafında yapılır. [Umami ürün analitiği](https://umami.is/product-analytics).

## 8. İçerik ve çok dilli SEO planı

**Mevcut sayfaları iyileştirmek daha değerli.** Ücretsiz online hazırlık, simülatör, 16 eyalet, çeşitli diller, süre/puan/kayıt rehberleri zaten var. Yeni bir “33 Fragen 2026” kopyası iç bağlantı ve bakım yükünü artırır.

| Hedef sorgu / kanıt | Niyet | Önerilen URL | Özgün içerik yaklaşımı | Internal links | App CTA | Öncelik / başarı |
|---|---|---|---|---|---|---|
| `app leben in deutschland 2026`, 1 gösterim | App | `/de/app/` | Gerçek app ekranı, tekrar/istatistik örneği; ücretsiz/premium ayrımı | Home, mevcut app seçim rehberi, katalog | iOS mağaza | P1; nitelikli çıkış ve doğrulanan install |
| `leben in deutschland app 2026`, 1 gösterim | App seçimi | `/de/blog/einbuergerungstest-app-2026/` | Kendi ürününü nesnel ölçütlerle tanıt; rakipten alınan özelliği sahiplenme | `/de/app/`, deneme | İlgili app sayfasına geçiş | P1; rehber → app → çıkış |
| `leben in deutschland test 33 fragen`, 1 gösterim | Simülasyon | `/de/exam/` | Mevcut eyalet seçimi ve 30+3 dağılımını net göster | Katalog, süre/puan rehberi | Sonuç anında | P1; başlayan/tamamlanan oturum ve iOS niyeti |
| Berlin test / Berlin termin, toplam küçük sinyal | Pratik + kayıt | Mevcut `/en/berlin-fragen/`, `/de/blog/einbuergerungstest-berlin/` | Eyalet pratiği ile resmî kayıt adımlarını açık ayır | Berlin denemesi, resmî kayıt kaynağı | Pratik sonrasında | P1; doğru niyete giriş ve deneme |
| `leben in deutschland test nrw`, 1 gösterim | Eyalet | Mevcut NRW soru sayfaları | 10 eyalet sorusuna gerçek açıklamalar; eyalet seçili sınav | İlgili şehir rehberi, katalog | İlgili dilde mobil çalışma | P1; pratik/CTA |
| Almanca #2 soru metni, 1 gösterim | Cevap öğrenme | Mevcut DE/ES #2 | Almanca özgün metin + doğru yerel çeviri + gerekçe | Yerel katalog ve konu rehberi | Cevap sonrasında | P1; doğru dilde görünürlük, çalışma |
| Farsça vatandaşlık soruları, 1 gösterim; FA katalog 11 giriş | Çok dilli pratik | `/fa/fragen/` + seçili mevcut soru sayfaları | İlk 20 açıklamanın kapsamını açık tut; sonraki 10–20 soruyu talebe göre seç | İlgili soru/deneme/rehber | Doğrulanmış Farsça app desteği | P1 pilot; ilgili CTA ve indeks örnekleri |
| TR/RU/UK soru kataloğu: yinelenen title kanıtı | Pratik | Mevcut home/katalog çiftleri | Başlangıç ve cevap kataloğu rollerini ayır | Aynı dilde home ↔ katalog ↔ exam | Bağlamlı app CTA | P1; ayrı sorgu kümeleri ve CTA |
| Sonuç/bescheinigung rehberi: 33 giriş | Bilgi | Mevcut rehber | Sonucu nereden/nasıl öğrenilir; kaynak ve kontrol tarihi | Gerektiği yerde kayıt/tekrar rehberi | Yalnız tekrar hazırlanan kişiye | P2; ilgili çalışma oturumu |
| Mevcut 7 günlük plan ve zor sorular | Hazırlık | Mevcut ilgili blog yazıları | Kanıtlı sık karıştırılan kavram + açıklamalı pratik | Katalog, seçili soru, exam | İşaretleme/tekrar senaryosu | P2; bitirilen çalışma + CTA |

**Rakip karşılaştırması:** BAMF’ın resmî ücretsiz soru kataloğu, güven ve doğruluk için doğal referans. [BAMF kataloğu](https://oet.bamf.de/ords/oetut/f?p=514%3A1). [EBTest](https://www.ebtest.org/de/) ücretsiz, reklamsız pratik; beş dil, hata tekrarı ve deneme sunduğunu belirtiyor. Bu nedenle katalog sayısı ve ücretsiz test tek başına ayrışma sağlamıyor. Apple’daki [Leben in Deutschland Online](https://apps.apple.com/de/app/leben-in-deutschland-online/id6766235582) çeviri ve tekrar özellikleri anlatıyor; güncel mağaza metadatasında uygulama içi satın alma varken açıklamasında satın alma olmadığı yazıyor. Bu çelişki nedeniyle rakibin gerçek ücret modeline dair kesin sonuç çıkarılmadı. Bu bir SERP sıralama veya rakip gelir analizi değildir. Kullanıcının uygulaması için fiyat ve premium değeri şeffafça anlatılmalı.

### Dil bazında karar

GSC sütunu yalnız **dil ana sayfasının** tıklama/gösterim/ortalama pozisyonudur; dilin tüm URL toplamı değildir. Umami sinyalleri de farklı boyutlar olarak belirtilmiştir.

| Dil / mevcut yol | GSC ana sayfa T/G/konum | Gerçek kullanım sinyali | App geçiş kanıtı | Maliyet / karar |
|---|---|---|---|---|
| DE `/de/` | 0/4/5 | 120 home girişi; 51 katalog girişi | Sorularda 11 iOS kimliği; doğrudan home 3 | Ana P1 odağı; 460 kaynaklı açıklama mevcut |
| EN `/en/` | 0/4/6 | Katalog 10 giriş; Berlin 1 GSC tıklaması | Sorularda 3 olay Android | P1 mevcut içeriği iyileştir; 460 açıklama mevcut |
| TR `/tr/` | 0/4/2 | Home 2 ziyaretçi; 5 tıklama tek kimlik | 1 doğrudan CTA kimliği | P1 title düzeltmesi; 460 açıklama mevcut; büyüme iddiası yok |
| AR `/ar/` | 0/1/1 | Katalog 13 giriş | Sorularda 3 iOS kimliği | Küçük P1 pilot; açıklama 20 soru, RTL/editör maliyeti |
| FA `/fa/` | 0/5/16,2 | Katalog 11 giriş; Farsça sorgu 1 gösterim | Görünür practice iOS kaydı yok | Küçük P1/P2 pilot; 20 açıklama; daha düşük rekabet kanıtlanmadı |
| RU `/ru/` | 0/4/9 | Home 8 giriş | Sorularda 2 iOS kimliği | P1 title, P2 yerel ekran; tam Rusça açıklama kapsamı doğrulanmadı |
| UK `/ua/` | 0/5/18,8 | Dil geneli kullanım ayrıştırılmadı | Doğrulanmadı | P1 title; yeni URL göçü yok; `uk-UA` doğru |
| PL `/pl/` | 0/4/4 | Ayrıştırılmadı | Doğrulanmadı | P2 bakım; 4 gösterimden talep sonucu yok |
| PS `/ps/` | 0/4/1 | #310 GSC 1 gösterim | Doğrulanmadı | P2; RTL ve yerel editörle bakım |
| RO `/ro/` | Görünür ana sayfa satırı yok | Ayrıştırılmadı | Doğrulanmadı | P2; sıfır talep kabul edilmedi |
| IT `/it/` | 0/4/10 | Sınav sayfası 2 GSC gösterimi | Doğrulanmadı | P2 mevcut içerik bakımı |
| ES `/es/` | 0/5/2,6 | #2 ve exam birer GSC gösterimi | Doğrulanmadı | P2 mevcut içerik/dil uyumu |

Mevcut alt dizinler korunmalı. Yeni subdomain taşıması için veri veya teknik ihtiyaç yok; göç, bağımsız kontrol ve bakım yükü getirir. Örneklerin canonical ve hreflang’ı tutarlı, karşılıklı bağlantılı; sırf `/ua/` yol adı nedeniyle `/uk/` göçü gerekmiyor. Yeni Portekizce web dili, app desteği olmasına rağmen, ancak talep + editör + dönüşüm sinyali oluşursa değerlendirilmeli. Webde 12, app’te 13 dil bilgisinin bağlamı açık yazılmalı.

## 9. Teknik SEO, performans ve içerik doğruluğu

| Bulgu / kanıt | Etki ve çözüm | Öncelik |
|---|---|---|
| DE app mobil taşma: 390 px görünüm, 638 px belge; tablo `min-w-[620px]`, grid article 622 px | Grid çocuğuna uygun `min-width:0`, tabloyu kendi kaydırma alanında sınırla; 320/390/430 px ve DE/EN/TR’de doğrula | P1 |
| TR/RU/UK home ile katalog title’ları eşit | Başlıkları gerçek sayfa rolüne göre ayır. Bu kanıt title tekrarıdır; sorgu rekabeti henüz kanıtlanmış değil | P1 |
| 3.669 keşfedilmiş + 1.980 taranmış/indeks dışı | Soru/eyalet/dil tabakalı örneklem; son tarama, Google canonical, render edilen asıl içerik, iç bağlantı ve özgün açıklama incelensin | P1 |
| AR/FA açıklamalar yalnız ilk 20; örn. #113’te yerel gerekçe yok | Tüm katalog için ayrıntılı açıklama vaadi yapma; kontrollü yerel pilot. Çeviri tek başına özgün fayda değildir | P1/P2 |
| `/de/app/`de iki “App-Store-Rezension” bağlantısı parametresiz ve event’siz | Kullanıcı tıklayabildiği için ek çıkış ölçümü boşluğu; mevcut event ailesiyle etiketle, gerekiyorsa düşük sayıda kampanya grubu | P1 ölçüm |
| Native Safari meta’sı app-id + app-argument içeriyor; kampanya token’ı görünmüyor | Safari banner kampanya kapsamını resmî yöntem ve gerçek cihazda doğrula. Native tıklamayı sıradan DOM click olayı gibi ölçülebilir sayma | P1 ölçüm |
| Kaynak kodunda kampanya uzunluk sınırı 40; güncel Apple oluşturma belgesi 30 karakter diyor | Token sözlüğünü en çok 30 karaktere indir; kaynak öneki eklendiğinde de sınır/çakışma kontrolü. Mevcut her bağlantının bozuk olduğu iddia edilmez | P1 ölçüm |
| Root HTTP 200, anlık meta/JS yönlendirme, noindex, `/de/` canonical | Host destekliyorsa kalıcı HTTP yönlendirme değerlendir. Mevcut GitHub Pages koşullarını doğrula; bu tek başına ana indeksleme sorununun kanıtı değil | P2 |
| Site başlığı/app ismi eski “2026 LiD” kimliği, mağazada güncel “LiD Test” başlığı | Aynı App ID korunarak görünür isim ve yapılandırılmış kimlikte tutarlılık; geliştirici ve app kimliği karışmasın | P2 |

**Olumlu kontroller:** `robots.txt` taramaya açık ve doğru sitemap’e işaret ediyor. GSC sitemap durumu Başarılı; 26 Ekim’de okunmuş, 6.302 URL keşfedilmiş. XML’deki 74.192 hreflang hedefinin tamamı aynı sitemap URL kümesinde bulunuyor. HTTP örneklerinde karşılıklı hreflang/noindex hedef çelişkisi bulunmadı. Kök yönlendirme ve bilinçli geçersiz URL dışında örnek canonical’lar kendine işaret ediyor. Yanıt/açıklama HTML’de bulunuyor; bütün ana içerik JavaScript’e bırakılmamış. Kişisel araçlar noindex ve sitemap dışında. Geçersiz soru URL’si gerçek 404 veriyor.

2.144 noindex ve 1.673 yönlendirme URL’si **otomatik olarak düzeltilecek hata listesi değildir**. GSC bütün bilinen tarihsel URL’leri içeriyor, güncel sitemap farklı bir küme. Bu yüzden 1.042/6.302 oranını kesin “sitemap indekslenme oranı” diye vermiyoruz. 5 farklı Google canonical örneği URL bazında incelenmeli; sayının küçük olması genel canonical sisteminin bozuk olduğunu göstermez.

**CWV:** GSC’de mobil ve masaüstü için son 90 günde yeterli kullanım verisi yok. Umami Performance `Sample size: 0` iken LCP/INP/CLS’yi sıfır ve “Good” gösteriyor; bu ölçüm başarısı değildir. Sayfa hızı için sayısal laboratuvar testi yapılmadı. Sonraki iş: home, app, katalog, soru ve exam için mobil PageSpeed/Lighthouse; temsili cihaz/ağda LCP/INP/CLS, JS ve görsel maliyetlerini karşılaştır. Astro, `client:visible`, AVIF/WebP ve lazy görsel kullanımı olumlu uygulama sinyalidir; gerçek performans puanı yerine geçmez. Tüm sitede 404/redirect/orphan/structured-data uygunluğu denetimi yapıldığı iddia edilmez.

**Kaynak, güncellik ve kullanım koşulları:** BAMF kataloğunun ücretsiz erişilebilir olması bütün görsel/soruların her ticari kullanım için sınırsız lisansı olduğunu kanıtlamaz. Resmî [Online-Testcenter Impressum](https://oet.bamf.de/ords/oetut/f?cs=144794E9D5300AF39C2127838867955ED&p=534%3A90%3A%3A%3A%3A%3AP90_CALLED_FROM%3A1), görsellerin IQB tarafından sağlandığını ve görsel kaynağı için IQB’ye başvurulacağını söylüyor. BAMF ana Impressum sayfası bu araştırmada 403 verdi; kapsamlı yeniden kullanım izni doğrulanamadı. İndirilebilir toplu PDF/görsel paketi üretmeden önce soru metni, görseller ve çevirilerin hak dayanağı ayrı kaydedilmeli. Mevcut sitede ihlal olduğu sonucu çıkarılmadı.

Resmî sınav bilgileri için BAMF kaynağı, gerçek kontrol tarihi ve çevirinin öğrenme yardımı olduğu açıklaması korunmalı. Örneğin 300 genel + eyaletin 10 hazırlık sorusu, ülke çapında 460 soru havuzuyla karıştırılmamalı. LiD kurs başarısı ile vatandaşlık için gereken puan açıklanırken resmî amacı ayrıca doğrula; her bağlamda tek eşik kullanma. Hukuki rehberlerde yeni tarih etiketi basmak içerik doğrulaması değildir.

## 10. Attribution ve event uygulama tasarımı

### En düşük eforlu ölçüm paketi

1. **Alımı doğrula.** Dönem/saat dilimi ve son alınan kayıt; script yükleme, toplama isteği yanıtı, hesap kotası/hata durumu; izin/ad blocker kapsamı. Tanımlı QA ziyaretiyle bir pageview + bir olayın panelde görünmesini kontrol et. Test trafiğini rapor dışında ayır. 22 Ekim sonrası eksik veri geri getirilemiyorsa o tarihleri eksik olarak işaretle.
2. **Mevcut event adlarını koru.** `app-store-click`, `practice-app-click`, `exam-started`, `exam-finished`, `language-changed` varken bunların birebir kopyası `app_store_cta_click`, `quiz_complete`, `language_select` ekleme.
3. **Görünürlük olayı bu ilk pakete eklenmedi.** Aylık kota ve property maliyeti nedeniyle her CTA/soru görünümünü izlemek ertelendi. Gelecekte yalnız ölçüm kararı için gerekirse, az sayıda landing page üzerinde tekilleştirilmiş ve az özellikli bir görünürlük pilotu değerlendirilmeli. Bu kurulana kadar gerçek CTA-view CTR hesaplanamaz.
4. **Sonucu ayır.** Mevcut `practice-app-click` niyet olarak kalsın. Gerçek fallback yönlendirmesine `store-redirect` (`platform`, `source`, `reason`) eklenebilir. Bunun da app indirmesi olmadığı açık kalsın. Yeni olay mevcut click’in yerine ikinci bir “conversion” olarak toplanmamalı.
5. **Eksik yüzeyleri kapsa.** İnceleme bağlantıları, mobil özel banner ve QR landing. Safari native banner için ayrı ASC kapsamı; DOM’da tıklama dinleyicisiyle tam ölçüm varsayma.
6. **Az sayıda goal/funnel.** Goal=doğrudan mağaza çıkışını yapan uygun oturum. Ayrı yollar: landing → CTA görünümü → çıkış; soru → cevap → niyet/çıkış; exam → başlangıç → bitiş → niyet. Kullanıcı her adımı zorunlu izlemeyebilir; toplam goal ile kapalı funnel farklıdır. [Umami funnel yaklaşımı](https://docs.umami.is/docs/guides/build-a-funnel).

Mevcut Goals ekranı veri göstermedi; Goal düğmesi boş oluşturma formu açtı, kaydedilmedi. Funnels ekranında da seçilen görünüm için veri yoktu. Bu gözlem, hesapta başka kapsamda hiçbir tanım bulunamayacağını kanıtlamaz; **web → iOS için çalışan hazır hedef tanımı doğrulanamadı**.

Ham referrer/query veya kişisel bilgi yeni event özelliklerine kopyalanmamalı. Sayfa dili `lang` olarak tutulmalı; tarayıcı dili ayrı boyuttur. Dış kampanyada UTM, iç gezinmede normal bağlantı kullanılmalı. UTM raporunda source için chatgpt.com **132 görüntüleme**, copilot.com **1 görüntüleme** vardı; bunlar ziyaretçi değildir. Campaign raporunda veri yoktu. Mevcut sosyal/paylaşım/kurum UTM stratejisinin veri ürettiği doğrulanmadı.

### Apple kampanyaları

Canlı düğmelerde `mt=8`, `ct` ve `pt` var; örnek `ct=home-app`, `app-page-hero`. Site sağlayıcı token’ını kullanıyor; bunun ASC hesabındaki üretilmiş token’la eşleşmesi ayrıca doğrulanmalı. Mevcut yerleşim bazlı düşük sayıda token yaklaşımı bu hacme uygun.

[Apple’ın güncel kampanya belgesi](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links), ilk indirme için tıklamadan sonraki 24 saatlik pencereyi, birden fazla kampanyada son bağlantıya krediyi ve kampanya/metrik görünürlüğünde asgari eşikleri açıklıyor. Kampanya oluşturma alanında 30 karakter belirtiliyor. Dolayısıyla başlangıçta dil × sayfa × soru × varyant token’ları üretmeyin; `home-app`, `question-page`, `exam-result`, `app-page`, `desktop-qr` gibi az sayıda küme kullanın. Webde ayrıntı Umami’de kalsın. Boş ASC kampanya satırı sıfır indirme anlamına gelmeyebilir.

İlk iş ASC’den provider token, kampanya, Web Referrer, First-Time Downloads, Product Page Views ve mevcut satış/proceeds kapsamını doğrulamak. Web click ile store metric aynı kullanıcı/payda değildir. Kampanya install / Umami click oranı, kapsamı açıklanmış yön gösteren oran olabilir; birebir kullanıcı dönüşümü olarak etiketlenmemeli.

### Adapty ve gelir bağlantısı

Apple `ct` parametresinin Adapty profilinde kendiliğinden görünmesi varsayılmamalı. Önce mevcut SDK sürümü, attribution entegrasyonu ve app içi source alanları kontrol edilmeli. [Adapty attribution entegrasyonu](https://adapty.io/docs/attribution-integration) ile doğrulanmış kaynak gönderimi değerlendirilebilir; yalnız web UTM’ini app’in bildiği sanılarak sahte source yazılmamalı. Ücretli Apple Ads attribution’ı web organik değildir.

ASC kampanyalarıyla yeterli toplu ölçüm sağlanıyorsa yeni ücretli MMP/attribution sistemi açmak ilk adım değil. İleri entegrasyon ancak kaynak bilgisinin uygulamaya nasıl güvenilir ulaşacağı, veri kapsamı, maliyet ve gizlilik doğrulandığında değerlendirilmeli. Mevcut Adapty attribution kaynağını bozan bir entegrasyon değişikliği yapılmadı.

| KPI | Doğru tanım | Şimdiki durum |
|---|---|---|
| Uygun web → mağaza oranı | iOS’a uygun organik landing ziyaretlerinden mağaza çıkışı yapan tekil uygun ziyaretler / uygun landing ziyaretleri | Birleşik ölçüm yok |
| Görünür CTA CTR | Aynı yerleşim/varyantı gören uygun ziyaretlerden tıklayanlar / görenler | Görünüm olayı eksik |
| Kampanya indirmesi | ASC’nin doğruladığı First-Time Downloads; token ve dönem belirtilmiş | Bu oturumda okunamadı |
| Aktivasyon oranı | Doğrulanmış edinim kohortunda önceden tanımlı öğrenme eşiğine ulaşanlar | Özel tanım/ölçüm doğrulanmadı |
| D30/D60 net katkı | Aynı edinim kohortunun kesinti ve iade sonrası geliri − içerik/geliştirme/araç maliyeti | Web kohortu eksik |
| Organik edinim maliyeti | İlgili organik çalışma maliyeti / doğrulanmış web kaynaklı yeni kullanıcı | Payda yok; sıfır maliyet denemez |
| Web kaynaklı net gelir / kullanıcı | Aynı kohort ve süre için net gelir / doğrulanmış edinim | Şu anda hesaplanamaz |

## 11. Blog dışı organik büyüme

Etki tahminleri yönsel; gelir veya indirme projeksiyonu değildir. Eforlar planlama tahminidir.

| Fikir | Beklenen etki | Maliyet / teknik efor / süre | Risk | Başarı metriği |
|---|---|---|---|---|
| Mevcut simülatörü merkez yap | Yeni sayfa yerine yüksek pratik niyetini kullan | Düşük / 1–2 gün / 1 hafta | App nedeni belirsiz kalabilir | Tamamlanan deneme → uygun çıkış → kampanya indirme |
| Mevcut paylaşım mekanizmasını ölç | Öğrenciden başka öğrenciye nitelikli keşif | Düşük / 0,5–1 gün / 1 hafta | Tıklama, gerçek paylaşım/teslim değildir | `learner_share` ile gelen çalışma ve app niyeti |
| Mevcut kurum sayfasıyla 3 kurum pilotu | Entegrasyon kurslarından ihtiyacı yüksek kullanıcı | Düşük nakit, 3–6 saat hazırlık / 2–4 hafta | Kurum onayı ve mesajların uygunluğu | Kurum UTM ziyaret → çalışma → indirme; mesaj gönderilmedi |
| 2 eğitim içerik üreticisi pilotu | Mevcut soru/eyalet içeriğine hedefli erişim | Düşük/orta / 1 gün materyal / 2–4 hafta | Genel kitle, telif, reklam açıklaması | Kod/UTM’den gelen aktive kullanıcı; yapay backlink yok |
| Instagram/X sorusu → aynı soru sayfası | Sosyal kullanıcının içerikle hemen devamı | Düşük, mevcut akışa göre / 0,5–1 gün / haftalık | Etiketsiz direct trafik; in-app browser | Kampanya giriş → cevap → iOS niyeti |
| Kaynaklı küçük çalışma materyali | Öğretmenlerce paylaşılabilir fayda | Editör ağırlıklı / 1–3 gün / 2–3 hafta | Soru/görsel lisansı; bakım | Paylaşan kurum, nitelikli referral, aktive kullanıcı |
| İzinli e-posta çalışma dizisi | Sınava hazırlığı süren kullanıcıyı geri getir | Orta / 2–4 gün / 3–4 hafta | İzin ve bakım maliyeti; düşük mevcut hacim | İzin verenlerden geri gelen çalışma/indirme; P2 |

Referral ödülü/lifetime indirimi gibi ekonomik taahhütler, kârlılık ve mağaza koşulları doğrulanmadan başlatılmamalı. Mevcut gerçek kullanıcı paylaşımı, maliyeti düşük ilk pilot.

## 12. 30 / 60 / 90 günlük uygulama planı

| Sıra / dönem | İş / sahibi | Tahmini efor | Tamamlanma ölçütü |
|---|---|---|---|
| P0, ilk 1–2 gün | Umami son kayıt ve toplama sağlığı — geliştirici | 2–4 saat | Tanımlı QA pageview/olay panelde görülür; eksik tarih kapsamı belgelenir |
| P0, ilk 1–3 gün | ASC erişimi ve kampanya/provider/proceeds kontrolü — hesap sahibi + growth | 1–3 saat | Gerçek kampanya linki ve mevcut metrik kapsamı kayıtlı; boş eşik/sıfır ayrımı |
| P1, hafta 1 | `/de/app/` mobil taşma — frontend | 1–3 saat | 320/390/430 px’de belge taşmıyor; tablo kendi içinde kayıyor |
| P1, hafta 1 | Event sözlüğü, görünüm, fallback ve goal tanımı — frontend + growth | 1–2 gün | Her akış bir kez ölçülür; iOS/Android/desktop ayrılır; test trafiği ayrıdır |
| P1, hafta 1–2 | Kampanya token 30 karakter ve az sayıda grup — frontend | 2–4 saat | Kaynak öneki dahil sınır, çakışma ve doğru pt/ct; native banner kapsamı kayıtlı |
| P1, hafta 2 | TR/RU/UK title çiftleri — içerik/editör | 0,5–1 gün | 6 URL’de rolüne uygun title; canonical/hreflang aynı kalır |
| P1, hafta 2–3 | 20 URL’lik indeksleme pilotu — SEO + editör | 1–2 gün inceleme | 5 genel DE/EN/TR soru, 5 eyalet sorusu, 5 AR/FA soru, 5 ticari/pratik landing; her birinde tarihli GSC durum kaydı |
| P1, hafta 3–4 | Home üst CTA veya soru sonrası tek deney — growth + frontend | 1–2 gün | Önceden tanımlı payda, primary ve guardrail; örneklem yetersizse sonuç “belirsiz” |
| 31–60 gün | En güçlü 10–20 mevcut sayfaya kaynaklı içerik + iç bağlantı — editör | 3–5 gün | Sayfa bazında indeks/gösterim/çalışma/CTA kaydı; yeni kopya URL yok |
| 31–60 gün | AR/RU küçük yerelleştirme ve kurum/paylaşım pilotu — editör + growth | 2–4 gün | Uygun çalışma/CTA sinyali; sadece ziyaretçi toplamıyla genişletme yok |
| 61–90 gün | Yeterli veriye göre ikinci deney ve gelir kohortu — growth + app geliştirici | Kapsama göre 2–5 gün | Kampanya indirmesi ve D30 kalite/net katkı; D60 için kohortun olgunlaşması beklenir |
| 90 gün kararı | Devam/odak daraltma — ürün sahibi | 2 saat | Ölçüm güvenilirliği, nitelikli edinim ve maliyet; sırf trafik artışıyla karar verilmez |

Haftalık kontrol: eksik gün sayısı, uygun organik landing oturumları, CTA görünüm/tekil çıkış, doğrulanmış kampanya first downloads, ilk öğrenme aktivasyonu, trial/paid, D30 net katkı. Küçük örneklemde yüzdelerin yanında pay/payda da verilmeli. Bu rapor bir otomasyon veya bildirim takvimi oluşturmaz.

**İlk uygulanacak paket:** ölçüm güncelliği + app mobil taşması + mevcut event’lerin kapsamını düzeltme. Bunlar tamamlandıktan sonra DE home veya soru sonrası tek CTA deneyi. Daha fazla blog/dil yatırımı, aynı bütçenin doğrulanmış yeni kullanıcı ve gelir getirdiği görülünce artırılmalı.
