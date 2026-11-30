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
