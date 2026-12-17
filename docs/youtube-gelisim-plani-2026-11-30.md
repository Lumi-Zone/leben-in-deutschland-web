# YouTube gelişim planı (30.11.2026)

Kaynak: YouTube Data + Analytics API, kanalın tüm geçmişi (82 public video, 9.10–30.11.2026). Analytics verisi 2–3 gün geriden geliyor, son günlerin videoları eksik.

## 1. Teşhis: "1000 duvarı" gerçek ve tam olarak test havuzu

Kanal: 56.8k izlenme, 63 abone. İzlenmelerin %83'ü Shorts akışından, %8'i aramadan geliyor.

Ekim–Kasım'da 29 topical Short'un günlük izlenmesine baktım. Biri hariç hepsi aynı eğriyi çiziyor:

| Gün | Tipik Short |
|---|---|
| 1. gün | 700–1.100 |
| 2. gün | 40–100 |
| 3. gün ve sonrası | 0–20 |

İzlenmelerin %90–98'i ilk 3 günde geliyor, sonra video ölüyor. YouTube her Short'u ~1.000 kişilik bir test grubuna gösteriyor, sinyal yetmeyince dağıtımı kesiyor. Konu, başlık, gün fark etmiyor; tavan hep aynı.

**Tek istisna:** "Was ändert sich 2027?" (Teil 1). 1. gün 1.597, 2. gün 3.937, 3. gün 7.084 → toplam 20.6k, 48 paylaşım, 24 abone. Test havuzunu geçen tek video bu.

### Test havuzunda neden kalıyoruz

| Sinyal | Bizim medyan | Teil 1 | Havuzu geçenlerde tipik |
|---|---|---|---|
| Kaydırmadan izleyen (engaged / views) | **%35** | %42 | %55–70+ |
| Ortalama izlenen süre (avp) | %59 | %76 | %80–100+ (loop) |
| 1.000 izlenmede paylaşım | ~0–2 | 2.3 | 3+ |
| 1.000 izlenmede abone | ~0–1 | 1.2 | 1+ |

(Son sütun sektör genelindeki gözlem, kesin YouTube eşiği değil.)

Ana sorun: **izleyicilerin üçte ikisi ilk 1–2 saniyede kaydırıp geçiyor.** Kalanlar videoyu iyi izliyor (Minijob %107, Kosten %89, Termin %82 avp), yani içerik kötü değil, kapı kötü. En iyi tutanlar bile (Brief vom Amt %49, Schnee %49, Ravennaschlucht %48, 3 Regeln %46) yarının altında.

## 2. Kök nedenler

### a) İlk kare ve ilk cümle durdurmuyor
Videolardan 0.2 s, 3 s ve 10 s karelerini çıkardım:
- Neredeyse hepsi aynı şablon: stok fotoğraf + beyaz başlık kartı + kelime kelime altyazı. Akışta "haber kartı" gibi görünüyor, 1. saniyede ayırt edilmiyor.
- Frage Shorts'un ilk karesi düz yeşil zemin ve yarım bir cümle ("In Deutschland dürfen…"). Durduracak hiçbir şey yok.
- Açılış cümleleri çoğunlukla **konu etiketi**: "Zugunglücke in Deutschland.", "Am 6. Dezember ist Nikolaustag.", "Diese drei Regeln müssen Sie kennen.", "Ein Brief vom Amt." İzleyiciye ne kazanacağını ya da ne kaybedeceğini söylemiyor.
- Teil 1 "Ab Januar ändert sich **Ihr Geld**." diye açılıyordu: doğrudan izleyicinin cebi, 2 saniye, herkes için geçerli.

### b) Ses ve görüntü güven vermiyor
- Tüm Shorts aynı AI sesiyle, yüz olmadan, stok görüntüyle yapılıyor. İzleyicinin %59'u 55 yaş üstü (55–64 %28, 65+ %31; %63 erkek; %92 Almanya). Bu kitle "Amt / Geld / Recht" konularında **kişiye** güvenir. Rakiplerde kazananlar yüz gösteriyor: Migrando'da avukat kamerada, Oktan Erdikmen kendisi anlatıyor.
- AI sesi tanınınca kaydırma artıyor. Tüm videolarda aynı tını olduğu için bunu henüz A/B test edemedik.

### c) Kitle karışık, algoritma kimi hedefleyeceğini bilmiyor
Kanalda aynı anda üç ayrı kitleye içerik var:
1. **Yaşlı Alman izleyici, Shorts akışından:** para, kurallar, 2027 değişiklikleri, Weihnachtsmarkt. Kanalın gerçek akış kitlesi bu.
2. **Vatandaşlığa hazırlanan göçmen, aramadan:** Einbürgerungstest, Landesfragen, 300 Fragen. Aramada değerli, ama akışta zayıf: Frage Shorts 250–1.000 izlenme, engaged %20–43.
3. **B1 öğrencisi:** Bild beschreiben (planlanmış).

Abone dönüşümü bu yüzden çok düşük: 56k izlenmeye 63 abone. Bir Short'u izleyen, kanal sayfasında kendine ait bir dizi görmüyor.

### d) Fazla yükleme, tek videoya az emek
Aralık takvimi: günde 3 Frage Short + 1 topical Short + 2 Landesfragen + 1 uzun video, yani **günde 6–7 yükleme**. 27.11'de aynı gün 5 Short çıktı. Shorts sıklığı kendi başına cezalandırılmaz. Ama:
- zayıf videolar kanalın ortalama sinyalini düşürüyor,
- emek hacme gidiyor, hook'a ve kurguya gitmiyor,
- Frage Shorts akış algoritmasına "bu kanal ders slaytı" sinyali veriyor.

### e) Uzun videolar arama talebini karşılamıyor
Aramadan en çok gelen sorgular: "einbürgerung gespräch" (131), "leben in deutschland 300 fragen" (89), "einbürgerungstest 2026" (73), "elterngeld" (29), "einbürgerungsurkunde abholen" (26). En çok aranan konu (Gespräch) için sadece 33 saniyelik bir Short var, uzun video yok. En iyi uzun video 742 izlenme (300 Fragen).

## 3. Hedef kitle kararı (önerim)

| Format | Kitle | Görev |
|---|---|---|
| **Shorts** | Almanya'da yaşayan yetişkinler (Alman + uzun süredir burada olan göçmen), 40+ | Büyüme: para, cezalar, yeni kurallar, "Stimmt das?", "Nur in Deutschland" |
| **Uzun video** | Einbürgerung / B1'e hazırlanan | Arama + site trafiği: test, Gespräch, Landesfragen, 300 Fragen |
| **Frage Shorts** | Aynı (hazırlanan) | Akışta değil, playlist / aramada; sayıyı azalt |

Kural: her Short'un ilk cümlesi "**Sie / Ihr Geld / Ihre Strafe / Ihr Recht**" içermeli ve o 40+ izleyiciye doğrudan dokunmalı. Teil 1'in formülü bu.

## 4. Hook kuralları (her Short için kontrol listesi)

1. **İlk kare = sonuç.** 0. saniyede en çarpıcı görsel ve rakam ekranda: "60 €", "+50 %", ceza tabelası, yüz ifadesi. Logo yok, giriş yok, boş zemin yok.
2. **İlk cümle ≤ 2 saniye, konuyu değil kaybı veya kazancı söylesin.**
   - Zayıf: "Ein Brief vom Amt. Diese drei Wörter…"
   - Güçlü: "Dieser Brief kann Sie 500 Euro kosten, wenn Sie ihn liegen lassen."
   - Zayıf: "Am 6. Dezember ist Nikolaustag."
   - Güçlü: "Warum stehen am 6. Dezember Schuhe vor jeder Tür?"
3. **Açık döngü:** 3–5. saniyede "Nummer drei kennen fast niemand" gibi bir merak sözü verip **en sonda** öde. Bazı yeni videolarda bunu zaten yapıyoruz (kulturschock, verboten1), ölçelim.
4. **Uzunluk 20–30 s.** Teil 1 29 s idi. 40–55 saniyelik olanlar daha düşük avp alıyor.
5. **Loop'lu son:** "Schreiben Sie es in die Kommentare" ile bitirmek yerine son cümle ilk kareye bağlansın.
6. **Dürüstlük:** uydurma rakam yok, abartı yok (önceki rapordaki "90 % scheitern" gibi). Hepsi B1 Almanca.

## 5. Kalite ve kurgu

| Alan | Şu an | Hedef |
|---|---|---|
| Anlatıcı | AI sesi, yüz yok | Test: gerçek insan sesi (Almanca anadili, freelancer) ve/veya kamerada bir kişi. En az 5 videoda dene, engaged %'yi karşılaştır |
| Görüntü | stok foto + kart, her videoda aynı düzen | Her 1–2 saniyede görsel değişim (zoom, kesme, ikon, rakam animasyonu); mümkünse kendi çektiğin kısa görüntüler (Amt mektubu, Pfand makinesi, bilet kontrolü) |
| Altyazı | kelime kelime, orta-alt | Büyük, 2–3 kelimelik bloklar, anahtar kelime renkli. Mevcut stil iyi, sadece ilk saniyede de olsun |
| Ses | müzik + ses | İlk saniyede dikkat çekmek için ses efekti (whoosh / kasa sesi / zil) |
| Frage Shorts | yeşil slayt, ilk kare boş | İlk karede soru + şıklar + "Sie haben 3 Sekunden" sayacı tam görünür olsun |

## 6. Yükleme ritmi

- **Shorts: günde 1, en fazla 2, aralarında en az 6 saat.** Kaliteli olanı öne al.
- **Frage Shorts: günde 3'ten 1'e indir**, ya da topical Short ile aynı gün çıkmasın. 300 sorunun hepsini Short yapmak 100 günlük slayt seli demek.
- **Landesfragen ve uzun videolar** zaten aramaya dönük; akışı etkilemez, ama günde 2–3 tanesi abonelere bildirim yağmuru olur. Haftaya yaymak daha iyi.

## 7. Uzun video planı (arama talebine göre)

1. "Einbürgerung: Das Gespräch beim Amt – diese Fragen kommen" (8–10 dk). En çok aranan sorgu.
2. "Einbürgerungsurkunde abholen: Ablauf, was mitbringen".
3. "Elterngeld 2027: Was ändert sich?" (zaten aranıyor).
4. Probetest ve 300 Fragen'de YouTube Studio'nun **"Test ve karşılaştır"** özelliği: 3 kapak fotoğrafını A/B test et.

## 8. Ölçüm ve deney planı (4 hafta)

Her hafta **5 Short, tek değişken**. API'den 3. gün kontrol:

| Hafta | Değişken | Başarı ölçütü |
|---|---|---|
| 1 | Yeni hook kuralları (madde 4), mevcut ses ve görüntü | engaged ≥ %45 |
| 2 | Aynı + gerçek insan sesi (2 video) ve AI sesi (3 video) | ses farkı ≥ 8 puan mı? |
| 3 | Kamerada kişi veya kendi çekilmiş görüntü (2–3 video) | engaged ≥ %50, avp ≥ %75 |
| 4 | Kazanan formatı 5 videoda tekrarla | en az 1 video 3.000+ |

Takip edilecek metrikler: engaged %, avp, 1.000 izlenmede paylaşım ve abone, 2. gün / 1. gün izlenme oranı (havuzu geçen video 2. gün **artar**).

## 9. Hemen yapılabilecekler

1. Aralık'ta planlı Frage Shorts'u günde 1'e indir (kararı senin).
2. Planlı topical Shorts'un (Strafquiz, Stimmt das?, Kurios, Pfand, Döner…) ilk cümlelerini ve ilk karelerini 4. bölüme göre gözden geçir. Gerekiyorsa sadece ilk 2 saniyeyi yeniden üret.
3. Bir Almanca anadili seslendirmen bul veya kendi kayıt seçeneğini düşün (hafta 2 testi için).
4. "Einbürgerung Gespräch" uzun videosunu üret.

## 10. İlerleme

**30.11.2026**
- Frage Shorts günde 3'ten 1'e indi (09:00). Frage 14–21, 2–9 Aralık'a taşındı; yükleyici 10 Aralık'tan devam ediyor.
- Aynı saate düşen iki çakışma çözüldü: Gastarbeiter-Testfrage 4 → 16 Aralık 18:00, "3 Fragen"-Quiz 11 → 20 Aralık 18:00.
- Aralık'taki topical Shorts'un açılışları kontrol edildi. Çoğu yeni kurala zaten uyuyor (Strafquiz, Pfand, Blitzer, Döner, Spielplatz, Handy-Mythen). En zayıfı Nikolaus'tu ("Am 6. Dezember ist Nikolaustag." + genel pazar görüntüsü + Santa figürleri). Yeni hook ile yeniden seslendirildi: gerçek Nikolaus fotoğrafı + "Dieser Mann bringt Kindern Süßigkeiten. Aber nicht an Weihnachten. Wer ist das?", sonu başa bağlanıyor. Yeni video XjDvwHpM_z8 olarak 4 Aralık 18:00'e planlandı; eski kstdhr9zu2M silinmedi, gizli ve plansız duruyor.
- Hafta 1 testi: 1–7 Aralık topical Shorts'u yeni hook kurallarına en yakın grup. 3. gün API'den engaged % ve 2. gün / 1. gün oranı ölçülecek.
- "Einbürgerung Gespräch" uzun videosu ayrı bir oturum olarak önerildi.
- Nikolaus (XjDvwHpM_z8): kapak Studio'dan yüklendi, "Typisch Deutschland" listesine eklendi.
- "Einbürgerung: Das Gespräch beim Amt" (Zrn6B4o5VSw) 7 Aralık 17:00'ye planlandı; Almanca altyazı ve kapak Studio'dan eklendi.
- API günlük kotası 30.11'de doldu (çok sayıda yükleme). Kota her gün 09:00 Berlin saatinde yenileniyor; Frage yükleyicisinin 07:30 çalışması o gün başarısız olabilir, 19:30 çalışması telafi eder.

**01.12.2026**
- Hafta 2 ses testi: ücretli seslendirmen yerine ücretsiz Qwen sesi seçildi. `scripts/video/narrator_voices.py` ile üç olgun anlatıcı sesi tasarlandı (55 yaş erkek, 55 yaş kadın, 45 yaş anlatıcı). Kullanıcı **frau55 (seed 21)** sesini seçti. Ses `.tts/qwen/ref/frau55.wav` olarak sabit referans oldu; `shorts_batch.py` içinde spec'e `'voice': 'frau55'` yazılınca o sesle klonlanıyor (varsayılan hâlâ Teil 1 sesi).
- Hafta 2'nin anlatımlı topical Shorts'u yeni sesle yeniden üretiliyor: Welche Tonne (9.12), Kein Benzin (10.12), Strafzettel-Quiz #1 (11.12), Döner (12.12), Kulturschock #1 (14.12). Karşılaştırma: hafta 1'deki aynı formatlar (Pfand-Quiz, Handy-Mythen, Blitzer-Kurios) eski sesle. Ölçü: engaged % ve 2. gün / 1. gün oranı. Eski sesli kopyalar `scratchpad/teil1-backup` içinde.
- Yeni sesli 5 Short yüklendi ve doğrulandı: VqcTQzKFllM (Tonne, 9.12), UxO9JwwLj-4 (Benzin, 10.12), Q4DidaISemM (Strafquiz #1, 11.12), SPXTnEMfEfU (Döner, 12.12), T8eFPbyQUY4 (Kulturschock #1, 14.12), hepsi 18:00. Eski sesli kopyalar (NiGUOG3zr3M, O4LxM1R8RC0, vuxwPMdZAhE, wb9-8dchcUQ, 8Emb0ne-X8Q) silinmedi; gizli ve plansız. Yeni videolar oynatma listelerine henüz eklenmedi.
- Hafta 2 ölçümü: `node scripts/video/shorts-pool-report.mjs 2026-12-08 2026-12-14` (yaklaşık 17–18 Aralık). Bu 5 videonun engaged % ve T2/T1 medyanı, hafta 1'in aynı format videolarıyla karşılaştırılacak.
- Çakışmalar giderildi (Studio, API ile doğrulandı). B1 Bild Shorts: 4Sijh4gUeTQ 12 → 19.12, 0ygFzdBhpBk 13 → 23.12, nN6ZbhZVTKU 14 → 21.12 (hepsi 18:00). Benim 30.11'de oluşturduğum iki çakışma da düzeldi: Gastarbeiter 9jryH5Ytuwo 16 → 29.12, "3 Fragen"-Quiz OJmF-Wq17T8 20 → 30.12. Artık 8–31 Aralık arasında hiçbir günde iki topical Short yok. Böylece hafta 2 ses testi temiz ölçülebilir.
- Düzeltme: Strafquiz #2 (19.12), Heiligabend-Mythen (22.12) ve Weihnachtsbaum (23.12) hiç kaybolmamıştı. API'nin uploads playlist'i bazı gizli videoları eksik döndürmüştü. Başka bir oturum 21.12'ye "Kulturschock Weihnachten" (xdTOw9NNEiA) da eklemiş. Bild Shorts bu yüzden Ocak'a taşındı: 4Sijh4gUeTQ → 2.1.2027, nN6ZbhZVTKU → 3.1.2027, 0ygFzdBhpBk → 4.1.2027 (18:00). Tam liste (search + playlist birleşimi) ile doğrulandı: her gün en fazla 1 Frage (09:00) ve 1 topical Short var. Program kontrolü için `scratchpad/sched2.mjs` (search ve playlist birleşimi) kullanılmalı; tek başına playlist güvenilir değil.

**02.12.2026**
- "Einbürgerung dauert 2 Jahre?" uzun videosundan (nGVU7vQGmBk) 3 Short çıkarıldı ve yüklendi (teil1 sesi, açıklamada kaynaklar ve uzun videonun linki var): wz-klage vKasWb32meI (24.12), wz-stau n064F4tcb5A (25.12), wz-brief 8dc4X25cOmc (31.12), hepsi 18:00. Üçü de "Einbürgerung einfach erklärt" oynatma listesinde (API ile doğrulandı). Not: bayram günlerinde izlenme düşük olabilir; ölçerken bunu hesaba kat. YouTube token'ının playlist yazma yetkisi yok (403 scope), bu yüzden oynatma listesine ekleme Studio'dan yapılıyor.
- Üç Wartezeit Short'una Studio'da "İlgili video" olarak uzun video (nGVU7vQGmBk) bağlandı; Short izleyicisi tek dokunuşla uzun videoya gidebiliyor.
- 15–31 Aralık topical Shorts'unun ilk 7 saniyesi whisper ile tarandı (chatmittag, rente2027, wort01/02, stimmtdas01/02, strafquiz2, avdepot, kulturschock2, weihnachtsbaum, umtausch, silvester). Hepsi kayıp/kazanç ya da soru ile açılıyor; hook kuralına uyuyor. Zayıf nokta uzunluk: 35–43 s (hedef 20–30 s). Bulunan hata: Silvester'de "Feuerwerk kaufen" turbo whisper'da iki kez "Feuerwehr kaufen" duyuldu. Metin "Raketen kaufen" yapıldı, yeniden seslendirildi (hata 0, ses 0.994, whisper turbo da doğru duyuyor) ve yeni video r_zRpM5Salg 28.12 18:00'e yüklendi (aynı özel kapak, "Ihre Rechte im Alltag" listesinde). Eski hFXhYIpmd-Y silinmedi; gizli, plansız ve listeden çıkarıldı.
- Kapak A/B testi (Studio "Test ve karşılaştır", yalnızca kapak, 3 varyant, ölçüt izlenme süresi payı) iki videoda başlatıldı:
  - 300 Fragen b6jUSK6MrOw: A mevcut (yeşil, kadın, soru kartı) / B "300" büyük rakam, yüzsüz, lacivert, ✓ liste / C gerçek Frage 34 "Was ist Deutschland nicht?", cevap gösterilmiyor, düşünen kadın. Bu videoda 13–27 Ekim'de 2 kapaklı bir test yapılmış ama "yeterli gösterim yok" ile kazanansız bitmişti; yeni test için o rapor Studio'da silindi.
  - Probetest yIVPSFpg9Cs: A mevcut ("17 von 33" halka, krem) / B "Schaffen Sie das? 17/33", işaret eden kadın, yeşil / C sınav kâğıdı + "60:00" + "17 richtige reichen", koyu.
  - Kapaklar: `video-output/longform/ab-test/`, kaynak `scripts/video/ab-thumbnails.html?v=f300b|f300c|probeb|probec`. Test en fazla 2 hafta sürer (yaklaşık 16 Aralık). Gösterim az olduğu için yine kazanansız bitebilir. O durumda en yüksek izlenme süresi payını alanı elle seçmek yerine bir sonraki uzun videolarda hipotez olarak kullan (yüz ve soru ya da rakam).
- Arama kaynaklı 2. uzun video "Einbürgerungsurkunde abholen: Ablauf, was Sie mitbringen, was danach kommt" (9qIzIzuaAtk, 6:49) yüklendi ve **8 Aralık 19:00**'a planlandı. Yayın planı değiştiği için yeni düzene göre (uzun videolar 19:00) ilk boş akşam seçildi; 3–7 Aralık akşamları dolu. Teil 1 sesi, MLX whisper ile 55 cümle kontrol edildi, kare kare incelendi, −14 LUFS. Bilgiler yalnızca resmi kaynaklardan (§ 16/§ 42 StAG, einbuergerung.de, RP Darmstadt SSS 02/2026, Hessen teslim tutanağı, Münster, Speyer, Berlin LEA, Köln, PAuswG/PAuswGebV, BWO). Kapak API ile, Almanca altyazı ve bitiş ekranı (6:40'tan itibaren: Gespräch Zrn6B4o5VSw, Wartezeit nGVU7vQGmBk, Abone ol) Studio'dan eklendi. Dosyalar: `scripts/video/urkunde.py`, `remotion/src/urkunde.tsx`, `video-output/longform/urkunde/`.
- Uzun Einbürgerung videoları (Wartezeit, Gespräch, Urkunde) hiçbir oynatma listesinde değil; uygun bir uzun video listesi yok.

**11.12.2026 — Hafta 1 sonucu (1–7 Aralık)**
- Kaynak: `node scripts/video/shorts-pool-report.mjs 2026-12-01 2026-12-07` (11.12'de çalıştırıldı; 7.12 videolarının T3 verisi henüz yok).
- Topical Shorts (7 video): medyan engaged **%38** (baz %35, hedef %45), medyan avp **%47** (baz %59). Hedefe ulaşan 2 video: Nikolaus %51, Einbürgerung oder Niederlassungserlaubnis %45. Blitzer %43 ile yakın.
- Frage Shorts (7 video): medyan engaged **%28** (baz %35), medyan avp **%71** (baz %59; "Was verbietet das Grundgesetz" %179 ile döngü etkisi).
- T2 > T1 olan video **yok**. En yakın: Nikolaus (T1 1003, T2 986, T3 480, oran 0,98; 2.619 izlenme, 5,3 paylaşım ve 2,3 abone / 1k). Diğer topical Shorts'ta T2/T1 0,01–0,43.
- En iyi topical: Nikolaus, açılış "Dieser Mann bringt Kindern in Deutschland Süßigkeiten, aber nicht an Weihnachten." En kötü (engaged): Weihnachtsgeld %28, T2/T1 0,03, açılış "Nicht jeder bekommt Weihnachtsgeld." En düşük izlenme: Weihnachtsfeier (57 izlenme, avp %34).
- Değerlendirme: Hook kuralları topical medyanı 3 puan artırdı ama %45 hedefine ulaşmadı. Kurala göre yeniden yazılan tek video (Nikolaus) havuzdan çıkmaya en çok yaklaşan video oldu; ancak tek örnek ve mevsimsel konu, bu yüzden neden olarak kesin değil. Frage Shorts baz değerin altında kaldı.
- Hafta 2 için: Ses karşılaştırmasının referansı hafta 1'deki aynı formatlar (Pfand %38, Handy-Mythen %32, Blitzer %43 → medyan %38). frau55 sesli 5 Short'un fark sayılması için medyan engaged yaklaşık %46 olmalı (≥ 8 puan). Örnek küçük (3'e karşı 5), sonuç yön gösterir, kanıt değildir.
