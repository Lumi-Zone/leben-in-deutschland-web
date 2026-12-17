import type { DtzGuideKey, DtzPageCopy, DtzUiCopy } from './types';
import * as vorbereitung from './vorbereitung';
import { brief as deBrief, sprechen as deSprechen, punkte as dePunkte, pruefung as dePruefung } from './de';

// Almanca örnek metinler Almanca kalır: sınav Almanca.
const deExamples = (copy: DtzPageCopy, index: number) => copy.blocks[index].examples ?? [];

export const ui: DtzUiCopy = {
  breadcrumbHome: 'Ana sayfa',
  breadcrumbDtz: 'DTZ B1',
  guidesTitle: 'DTZ rehberleri',
  guideLabels: {
    vorbereitung: 'DTZ B1’e nasıl hazırlanılır',
    pruefung: 'DTZ sınavı nasıl işler?',
    punkte: 'DTZ puanları: ne zaman B1, ne zaman A2?',
    brief: 'DTZ mektup örnekleri ve Leitpunkte',
    sprechen: 'DTZ Sprechen Teil 1, 2 ve 3',
  },
  factsTitle: 'Kısaca',
  faqTitle: 'Sık sorulan sorular',
  sourcesTitle: 'Resmi kaynaklar',
  updated: 'Son kontrol: 16 Aralık 2026',
  disclaimer: 'Bağımsız bir öğrenme kaynağıdır. BAMF, g.a.s.t. veya telc ile bağlantısı yoktur. Geçip geçmediğinize yalnızca gerçek sınav karar verir.',
  supportTitle: 'Uygulama desteği',
  supportText: 'Uygulama, satın alma veya bir hata hakkında sorunuz mu var? Bize yazın. Genellikle birkaç gün içinde cevap veriyoruz.',
  privacy: 'Uygulamanın gizlilik politikası (Almanca/İngilizce)',
};

export const hub: DtzPageCopy = {
  title: 'DTZ B1 Sınavı 2026: Bölümler, Puanlar, Mektup ve Konuşma',
  description: 'Deutsch-Test für Zuwanderer (DTZ) Türkçe anlatım: sınav bölümleri, B1 için puanlar, mektup örnekleri ve Sprechen Teil 1–3. iPhone uygulamasıyla çalışın.',
  eyebrow: 'Deutsch-Test für Zuwanderer',
  h1: 'DTZ B1: sınavı anlayın, puan getiren yerleri çalışın',
  answer: 'Deutsch-Test für Zuwanderer (DTZ), uyum kursunun (Integrationskurs) sonundaki Almanca sınavıdır. Yazılı bölüm 100 dakika (dinleme, okuma, mektup), sözlü bölüm yaklaşık 16 dakika sürer; sertifikada B1 veya A2 yazar. Genel sonuç B1 için konuşmada B1, “Hören und Lesen” ya da “Schreiben” bölümünden birinde B1 ve 1 Kasım 2026’dan beri kalan bölümde en az A2 gerekir.',
  facts: [
    { value: '100 dk', label: 'yazılı sınav: dinleme, okuma, mektup' },
    { value: '≈ 16 dk', label: 'sözlü sınav, genellikle iki kişi' },
    { value: 'B1 / A2', label: 'sertifikadaki iki olası sonuç' },
    { value: '≈ %55', label: '2025’te B1 alanlar (yaklaşık 319.000 katılımcı)' },
  ],
  blocks: [
    {
      h2: 'DTZ ne işe yarar?',
      list: [
        'Uyum kursunu bitirmek: DTZ’de B1 ve geçilmiş “Leben in Deutschland” testiyle Zertifikat Integrationskurs alırsınız.',
        'Vatandaşlık: Alman vatandaşlığı için B1 seviyesinde Almanca gerekir. DTZ B1 sertifikası bunun yaygın bir kanıtıdır.',
        'Oturum: Süresiz oturum (Niederlassungserlaubnis) için de çoğu zaman Almanca istenir. Hangi seviyenin gerektiğini Yabancılar Dairesi söyler.',
      ],
    },
    {
      h2: '“DTZ B1 Prüfung: AI Trainer” uygulaması ne yapar?',
      paragraphs: ['iPhone uygulaması sınavın dört bölümüne de hazırlar. Özellikle öğretmen olmadan geri bildirim almanın zor olduğu iki bölüme odaklanır: mektup ve konuşma.'],
      list: [
        'Sınav formatında 10 model test (dinleme ve okuma).',
        'Mektup puanlama: mektubu elle yaz, fotoğrafını çek, dört kritere (Inhalt, Kommunikative Gestaltung, Ausdruck, Korrektheit) göre değerlendirme al.',
        'AI sınav görevlisiyle konuşma: Teil 1–3’ü çalış, geri bildirim al.',
        'Açıklamalar 11 dilde, Türkçe dahil.',
        'Ücretsiz deneme: 1 model test, 1 mektup ve 1 konuşma değerlendirmesi. Sonra Premium haftalık 5,99 € veya Exam Pass 24,99 € (tek seferlik).',
      ],
    },
  ],
  faq: [
    { q: 'Bu resmî bir DTZ uygulaması mı?', a: 'Hayır. “DTZ B1 Prüfung: AI Trainer”, Mehmet Karakaya’nın bağımsız bir öğrenme uygulamasıdır; BAMF, g.a.s.t. veya telc ile bağlantısı yoktur. AI değerlendirmesi çalışmak için bir tahmindir, sınav sonucu değildir.' },
    { q: 'Android sürümü var mı?', a: 'Şu an yok. Uygulama iPhone içindir (iOS 17 ve üzeri).' },
    { q: 'Satın almamı nasıl geri yüklerim?', a: 'Uygulamada “Ich” sekmesini açıp “Käufe wiederherstellen”e dokunun. Satın aldığınız Apple kimliğini kullanın.' },
    { q: 'Aboneliği nasıl iptal ederim?', a: 'iOS Ayarlar’da adınıza dokunun → Abonelikler. Exam Pass tek seferlik ödemedir, yenilenmez.' },
    { q: 'Mektuplarım ve kayıtlarım saklanıyor mu?', a: 'Hayır. Yalnızca değerlendirme için AI hizmetine gönderilir ve saklanmaz. Ayrıntılar gizlilik politikasında.' },
  ],
  sources: ['bamf', 'gast', 'bgbl', 'stats'],
};

export const pruefung: DtzPageCopy = {
  title: 'DTZ Sınavı B1: Bölümler, Süreler ve Sınav Günü (2026)',
  description: 'DTZ sınavı Türkçe: Hören (≈25 dk), Lesen (45 dk), Schreiben (30 dk) ve Sprechen (≈16 dk). Sınav nasıl işler, her bölüm için ipuçları.',
  eyebrow: 'Deutsch-Test für Zuwanderer',
  h1: 'DTZ sınavı: bölümler ve sınav günü',
  answer: 'DTZ, 100 dakikalık yazılı bölüm ve yaklaşık 16 dakikalık sözlü bölümden oluşur. Yazılıda 20 dinleme sorusu (≈ 25 dk), 25 okuma sorusu (45 dk) çözer ve bir mektup ya da e-posta yazarsınız (30 dk). Sözlü sınav genellikle iki aday ve iki sınav görevlisiyle, hazırlık süresi olmadan yapılır.',
  facts: [
    { value: '20', label: 'dinleme sorusu, her biri 1 puan' },
    { value: '25', label: 'okuma sorusu, her biri 1 puan' },
    { value: '2’den 1', label: 'mektup konusunu siz seçersiniz' },
    { value: '0 dk', label: 'konuşmada hazırlık süresi' },
  ],
  blocks: [
    {
      h2: 'Dört bölüme genel bakış',
      table: {
        head: ['Bölüm', 'Süre', 'Ne yaparsınız'],
        rows: [
          ['Hören (dinleme)', 'yakl. 25 dk', '4 bölüm, 20 soru: anonslar, telefon mesajları, konuşmalar, görüşler. Her metin bir kez çalınır.'],
          ['Lesen (okuma)', '45 dk', '5 bölüm, 25 soru: ilanlar, mektuplar, duyurular, rehberler gibi günlük metinler.'],
          ['Schreiben (yazma)', '30 dk', 'İki konudan birini seçip dört içerik noktasını kapsayan bir mektup ya da e-posta.'],
          ['Sprechen (konuşma)', 'yakl. 16 dk', 'Kendini tanıtma, bir deneyim anlatma, birlikte bir şey planlama.'],
        ],
      },
    },
    {
      h2: 'Sınav günü nasıl geçer?',
      ordered: true,
      list: [
        'Geçerli bir kimlik getirin. Telefon kapalı kalır.',
        'Önce yazılı bölüm: dinleme, sonra okuma ve yazma. Cevapları cevap kâğıdına işaretlersiniz.',
        'Sözlü bölüm genellikle aynı gün ya da kısa süre sonra, çoğunlukla iki kişilik yapılır.',
        'Değerlendirme merkezîdir. B1 ya da A2 yazan bir sertifika, A2’nin altındaysanız yalnızca sonuç bildirimi alırsınız.',
      ],
    },
    {
      h2: 'Her bölüm için ipuçları',
      list: [
        'Hören: Metinden önce soruyu okuyun. Her metni bir kez duyarsınız; sayılara, saatlere ve yerlere dikkat edin.',
        'Lesen: 45 dakikayı bölün (bölüm başına yaklaşık 9 dakika). Zor bir soruda takılıp kalmayın.',
        'Schreiben: Dört içerik noktasının hepsini yazın. Eksik bir nokta, bir dilbilgisi hatasından daha pahalıya mal olur. Hitap ve kapanışı unutmayın.',
        'Sprechen: Tam cümlelerle konuşun ve partnerinize tepki verin. Soru sormak da puan getirir.',
      ],
    },
  ],
  faq: [
    { q: 'DTZ toplam ne kadar sürer?', a: 'Yazılı bölüm 100 dakika, sözlü bölüm yaklaşık 16 dakika. Molalar ve beklemeyle yarım gün ayırın.' },
    { q: 'DTZ’yi kim yapıyor?', a: 'DTZ, BAMF adına g.a.s.t. tarafından yürütülür; sınavlar onaylı uyum kursu kurumlarında yapılır. Değerlendirme merkezî ve standarttır.' },
    { q: 'Sınavı tekrar edebilir miyim?', a: 'Evet. Belirli koşullarda bir tekrar ücretsizdir. Hangi kuralın size uyduğunu kurs kurumunuza sorun.' },
    { q: 'Resmî deneme sınavlarını nerede bulurum?', a: 'g.a.s.t. ses dosyalarıyla birlikte ücretsiz deneme setleri yayımlıyor (aşağıda kaynaklarda link var).' },
  ],
  sources: dePruefung.sources,
};

export const punkte: DtzPageCopy = {
  title: 'DTZ Puanları: Ne Zaman B1, Ne Zaman A2? (2026 Tablosu)',
  description: 'DTZ puan tablosu: Hören und Lesen 45’te 33 ile B1, Schreiben 20’de 15, Sprechen 100’de 75. 1 Kasım 2026’dan beri geçerli yeni kural açıklandı.',
  eyebrow: 'DTZ puanları ve değerlendirme',
  h1: 'DTZ puanları: B1 ne zaman, A2 ne zaman?',
  answer: 'DTZ’de B1 için “Hören und Lesen”de 45’te en az 33, “Schreiben”de 20’de en az 15 ve “Sprechen”de 100’de en az 75 puan gerekir. Genel sonuç B1 olur, eğer konuşma B1, iki yazılı bölümden biri B1 ve 1 Kasım 2026’dan beri diğer yazılı bölüm en az A2 ise.',
  facts: [
    { value: '33 / 45', label: 'B1 için Hören und Lesen' },
    { value: '15 / 20', label: 'B1 için Schreiben' },
    { value: '75 / 100', label: 'B1 için Sprechen' },
    { value: '1.11.2026', label: 'yeni kural: B1 için hiçbir bölüm A2’nin altında olamaz' },
  ],
  blocks: [
    {
      h2: 'Puan tablosu',
      table: {
        head: ['Sonuç', 'Hören und Lesen', 'Schreiben', 'Sprechen'],
        rows: [
          ['B1', '33–45', '15–20', '75–100'],
          ['A2', '20–32', '7–14', '35–74,5'],
          ['A2 altı', '0–19', '0–6', '0–34,5'],
        ],
      },
      paragraphs: ['Dinleme (20 puan) ve okuma (25 puan) toplanır. Yazma ve konuşma ayrı değerlendirilir.'],
    },
    {
      h2: 'Genel sonuç nasıl belirlenir?',
      list: [
        'Konuşma belirleyicidir: sertifikada hangi seviye yazacaksa konuşmada o seviyeye ulaşmanız gerekir.',
        'Genel B1: Sprechen B1 + “Hören und Lesen” B1 veya “Schreiben” B1 + kalan bölüm en az A2.',
        'Genel A2: Sprechen A2 + iki yazılı bölümden en az biri A2.',
        'A2’nin altında sertifika verilmez, yalnızca sonuç bildirimi gelir.',
      ],
    },
    {
      h2: '1 Kasım 2026’da ne değişti?',
      paragraphs: [
        'Ekim 2026 sonuna kadar B1 için konuşmada B1 ve bir yazılı bölümde B1 yeterliydi; üçüncü bölüm sıfır bile olabilirdi. Bu yüzden bazı adaylar mektubu hiç yazmıyordu.',
        'Integrationskurstestverordnung değişikliğiyle (BGBl. 2026 I Nr. 306, 1 Kasım 2026’dan beri yürürlükte) kalan bölümde en az A2 gerekiyor. Mektup için bu, 20’de en az 7 puan demek.',
      ],
    },
    {
      h2: 'Örnekler',
      table: {
        head: ['Sprechen', 'Hören und Lesen', 'Schreiben', 'Genel'],
        rows: (dePunkte.blocks[3].table?.rows ?? []).map((row) =>
          row.map((cell) => cell.replace('unter A2', 'A2 altı').replace('seit 1.11.2026', '1.11.2026’dan beri'))),
      },
    },
  ],
  faq: [
    { q: 'DTZ’de B1 için kaç puan gerekir?', a: 'Konuşmada 100’de en az 75; ayrıca ya Hören und Lesen’de 45’te 33 ya da Schreiben’de 20’de 15. 1 Kasım 2026’dan beri diğer yazılı bölümde de en az A2 (20 veya 7 puan) gerekir.' },
    { q: 'Konuşmada A2 ile B1 alabilir miyim?', a: 'Hayır. Konuşma her zaman genel seviyeye ulaşmalı. Konuşmada A2 ise genel sonuç en fazla A2 olur.' },
    { q: 'DTZ B1 vatandaşlık için yeterli mi?', a: 'Vatandaşlık için B1 seviyesinde Almanca gerekir ve DTZ B1 sertifikası bunun yaygın bir kanıtıdır. Ayrıca vatandaşlık testini (Einbürgerungstest) geçmeniz gerekir. Kesin kararı vatandaşlık dairesi verir.' },
    { q: 'Mektup nasıl puanlanır?', a: 'Dört kritere göre: Kommunikative Gestaltung, Ausdruck, Korrektheit ve Inhalt. Toplam en fazla 20 puan.' },
  ],
  sources: dePunkte.sources,
};

export const brief: DtzPageCopy = {
  title: 'DTZ Mektup Örnekleri B1: Leitpunkte, Örnek Mektuplar, Kalıplar',
  description: 'DTZ mektubu nasıl yazılır: üç Almanca örnek mektup (hastalık, randevu erteleme, şikâyet), dört Leitpunkt, hazır kalıplar ve 4 değerlendirme kriteri.',
  eyebrow: 'DTZ Schreiben',
  h1: 'DTZ mektubu: örnekler, Leitpunkte ve B1 kalıpları',
  answer: 'DTZ’de 30 dakikada bir mektup ya da e-posta yazarsınız. İki konudan birini seçer ve dört içerik noktasının (Leitpunkte) hepsine cevap verirsiniz. Değerlendirme Kommunikative Gestaltung, Ausdruck, Korrektheit ve Inhalt kriterlerine göre yapılır; B1 için 20’de en az 15 puan gerekir.',
  facts: [
    { value: '30 dk', label: 'mektup için süre' },
    { value: '4', label: 'Leitpunkt, hepsi yazılmalı' },
    { value: '15 / 20', label: 'B1 için puan' },
    { value: '7 / 20', label: '1.11.2026’dan beri gereken en düşük puan' },
  ],
  blocks: [
    {
      h2: 'Her zaman işe yarayan yapı',
      ordered: true,
      list: [
        'Sağ üstte yer ve tarih (ör. “Köln, 16.12.2026”).',
        'Tek satırlık konu (“Betreff: …”).',
        'Hitap: “Sehr geehrte Frau …,” / “Sehr geehrter Herr …,” ya da tanıdıklara “Liebe …,”.',
        'Giriş: neden yazdığınızı anlatan bir cümle.',
        'Her Leitpunkt için bir cümle ya da kısa paragraf, görevdeki sırayla.',
        'Kapanış: bir rica ya da teşekkür (“Ich freue mich auf Ihre Antwort.”).',
        'Selam ve isim: “Mit freundlichen Grüßen” veya “Viele Grüße”.',
      ],
    },
    {
      h2: 'Örnek 1: kurs öğretmenine hastalık bildirimi',
      paragraphs: ['Kendi alıştırma görevimiz: Hastasınız ve yarın kursa gelemiyorsunuz. Leitpunkte: sebep, ne kadar süre, ödevler, materyal ricası.'],
      examples: deExamples(deBrief, 1),
    },
    {
      h2: 'Örnek 2: randevuyu ertelemek',
      paragraphs: ['Kendi alıştırma görevimiz: Bürgeramt’taki randevunuza gidemiyorsunuz. Leitpunkte: randevu, sebep, yeni tarih önerisi, belgeler hakkında soru.'],
      examples: deExamples(deBrief, 2),
    },
    {
      h2: 'Örnek 3: ev yönetimine şikâyet',
      paragraphs: ['Kendi alıştırma görevimiz: Evinizde kalorifer çalışmıyor. Leitpunkte: sorun, ne zamandan beri, sonuçları, ne beklediğiniz.'],
      examples: deExamples(deBrief, 3),
    },
    {
      h2: 'Neredeyse her konuya uyan Almanca kalıplar',
      list: deBrief.blocks[4].list,
    },
    {
      h2: 'Dört değerlendirme kriteri',
      list: [
        'Inhalt (içerik): dört Leitpunkt’un hepsi cevaplanmış mı, metin göreve uyuyor mu?',
        'Kommunikative Gestaltung: hitap, giriş, kapanış ve selam var mı? Cümleler mantıklı bağlanıyor mu?',
        'Ausdruck (ifade): uygun ve çeşitli kelimeler kullanılmış mı?',
        'Korrektheit (doğruluk): dilbilgisi ve yazım hataları anlamayı ne kadar zorlaştırıyor?',
      ],
    },
  ],
  faq: [
    { q: 'DTZ mektubu ne kadar uzun olmalı?', a: 'Sabit bir kelime sayısı yok. Önemli olan dört Leitpunkt’un hepsinin yer alması; pratikte genellikle 8–12 cümle.' },
    { q: 'Bir Leitpunkt’u unutursam ne olur?', a: 'Özellikle içerik puanını kaybedersiniz. Teslim etmeden önce her noktayı tek tek işaretleyin.' },
    { q: 'Resmî mi, samimi mi?', a: 'Göreve bağlı: resmî kurumlara, ev sahibine ve öğretmenlere “Sie”, arkadaşlara “du”. Mektup boyunca tek bir formu kullanın.' },
    { q: 'Bir mektubu ezberleyebilir miyim?', a: 'Ezber mektuplar göreve nadiren tam uyar. Yapıyı ve kalıpları öğrenip yeni görevlerle çalışmak daha iyi sonuç verir.' },
  ],
  sources: deBrief.sources,
};

export const sprechen: DtzPageCopy = {
  title: 'DTZ Sprechen Teil 1, 2, 3: Sorular, Örnekler, Kalıplar',
  description: 'DTZ konuşma sınavı B1: Teil 1 kendini tanıtma, Teil 2 deneyim anlatma, Teil 3 birlikte planlama. Tipik sorular, örnek cevaplar ve Almanca kalıplar.',
  eyebrow: 'DTZ Sprechen',
  h1: 'DTZ Sprechen: tipik sorularla Teil 1, 2 ve 3',
  answer: 'DTZ sözlü sınavı yaklaşık 16 dakika sürer, genellikle iki kişiyle ve hazırlık süresi olmadan yapılır. Teil 1’de kendinizi tanıtırsınız, Teil 2’de günlük bir konu ve kendi deneyiminiz hakkında konuşursunuz, Teil 3’te partnerinizle birlikte bir şey planlarsınız. B1 için 100’de en az 75 puan gerekir.',
  facts: [
    { value: '≈ 16 dk', label: 'sözlü sınavın süresi' },
    { value: '2', label: 'sınav görevlisi: biri yönetir, biri değerlendirir' },
    { value: '75 / 100', label: 'B1 için puan' },
    { value: '4', label: 'kriter: telaffuz, doğruluk, ifade, görevi yerine getirme' },
  ],
  blocks: [
    {
      h2: 'Teil 1: kendini tanıtma',
      paragraphs: ['Kendinizden bahsedersiniz, sonra sınav görevlileri ek sorular sorar. Tipik konular: isim, memleket, oturduğunuz yer, aile, iş veya eğitim, diller, hobiler, planlar. Tipik sorular (Almanca):'],
      list: deSprechen.blocks[0].list,
      examples: deSprechen.blocks[0].examples,
    },
    {
      h2: 'Teil 2: deneyimler hakkında konuşma',
      paragraphs: ['Konu günlük hayattır: alışveriş, konut, iş, sağlık ya da boş zaman; çoğu zaman bir resimle başlar. Gördüğünüzü kısaca anlatır, sonra kendi deneyiminizi aktarır ve sınav görevlileriyle konuşursunuz. İşe yarayan kalıplar:'],
      list: deSprechen.blocks[1].list,
    },
    {
      h2: 'Teil 3: birlikte bir şey planlama',
      paragraphs: ['Partnerinizle bir etkinlik planlarsınız: kurs partisi, gezi ya da bir tanıdığın taşınmasına yardım gibi. Öneri yapar, partnerin önerilerine cevap verir ve anlaşırsınız. İşe yarayan kalıplar:'],
      list: deSprechen.blocks[2].list,
      examples: deSprechen.blocks[2].examples,
    },
    {
      h2: 'Daha fazla puan için',
      list: [
        'Tam cümlelerle cevap verin ve “weil” ya da “denn” ile gerekçe gösterin.',
        'Partnerinize soru sorun; konuşmayı yönetmek de görevin parçasıdır.',
        'Anlamazsanız: “Können Sie die Frage bitte wiederholen?” Sormak serbesttir.',
        'Sesli çalışın, mümkünse kendinizi kaydedin; nerede takıldığınızı duyarsınız.',
      ],
    },
  ],
  faq: [
    { q: 'DTZ Sprechen’de hazırlık süresi var mı?', a: 'Hayır. Hazırlık süresi yoktur; doğrudan konuşmaya başlarsınız.' },
    { q: 'Sınava partnerle mi girmem gerekiyor?', a: 'Genellikle evet, çift sınav olarak. Tek kişilik sınav istisnadır.' },
    { q: 'Konuşma neden bu kadar önemli?', a: 'Çünkü konuşma her zaman genel sonuç seviyesine ulaşmalı. Konuşmada B1 yoksa sertifikada da B1 olmaz.' },
    { q: 'Partner olmadan nasıl çalışırım?', a: 'Telefonla kendinizi kaydedin ya da bir AI sınav görevlisiyle çalışın, örneğin “DTZ B1 Prüfung: AI Trainer” uygulamasında.' },
  ],
  sources: deSprechen.sources,
};

export const guides: Record<DtzGuideKey, DtzPageCopy> = { vorbereitung: vorbereitung.tr, pruefung, punkte, brief, sprechen };
