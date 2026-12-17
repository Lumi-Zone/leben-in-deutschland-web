import type { DtzPageCopy } from './types';

// "How do I prepare for the DTZ B1?" in all seven DTZ hub languages. Figures (points,
// durations, the 1 November 2026 rule) are the ones the other DTZ pages already cite
// from g.a.s.t., BAMF and BGBl. 2026 I Nr. 306; the study plan itself is advice.

export const de: DtzPageCopy = {
  title: 'DTZ B1 vorbereiten: Lernplan für 8 Wochen, Tipps & kostenlose Übungen',
  description: 'Wie lerne ich für den DTZ B1? Ein Lernplan für 8 Wochen, Tipps für Sprechen, Brief, Hören und Lesen, kostenlose Übungssätze und eine App mit Feedback.',
  eyebrow: 'DTZ-Vorbereitung',
  h1: 'Wie bereite ich mich auf den DTZ B1 vor?',
  answer: 'Am besten mit einem festen Plan über 6 bis 8 Wochen: Machen Sie zuerst einen kompletten Übungstest, um Ihre Schwächen zu sehen. Üben Sie dann jeden Tag 30 bis 60 Minuten, vor allem Sprechen und den Brief, denn ohne B1 im Sprechen gibt es kein B1 im Zertifikat. Kostenlose offizielle Übungssätze bietet die g.a.s.t. Rückmeldung zu Brief und Sprechen bekommen Sie von Ihrer Lehrkraft, von einem Lernpartner oder mit der iPhone-App „DTZ B1 Prüfung: AI Trainer“.',
  facts: [
    { value: '6–8 Wochen', label: 'gezielte Vorbereitung vor dem Prüfungstermin (Empfehlung)' },
    { value: '75 / 100', label: 'Punkte im Sprechen für B1, Pflicht für das Gesamtergebnis B1' },
    { value: '15 / 20', label: 'Punkte im Brief für B1' },
    { value: '33 / 45', label: 'Punkte in Hören und Lesen zusammen für B1' },
  ],
  blocks: [
    {
      h2: 'Lernplan für 8 Wochen',
      table: {
        head: ['Woche', 'Schwerpunkt', 'Was Sie tun'],
        rows: [
          ['1', 'Standort bestimmen', 'Einen kompletten Übungssatz unter Prüfungsbedingungen machen (mit Uhr). Punkte mit der B1-Tabelle vergleichen und die zwei schwächsten Teile notieren.'],
          ['2–3', 'Sprechen und Brief', 'Teil 1 (sich vorstellen) frei sprechen können. Jede Woche 2 bis 3 Briefe mit allen vier Leitpunkten schreiben und korrigieren lassen.'],
          ['4–5', 'Hören und Lesen', 'Jeden Teil einzeln üben. Für Lesen die Zeit einteilen (etwa 9 Minuten pro Teil). Beim Hören auf Zahlen, Zeiten und Orte achten.'],
          ['6–7', 'Prüfung simulieren', 'Pro Woche einen ganzen Modelltest mit Zeitlimit. Sprechen Teil 2 und 3 mit einer Partnerin oder einem Partner üben.'],
          ['8', 'Wiederholen', 'Eigene typische Fehler wiederholen, Redemittel für Brief und Sprechen auswendig lernen, Ablauf des Prüfungstags klären.'],
        ],
      },
    },
    {
      h2: 'So nutzen Sie 30 bis 60 Minuten am Tag',
      list: [
        '10 Minuten laut sprechen: sich vorstellen, von einem Erlebnis erzählen, etwas vorschlagen. Am besten mit Aufnahme, damit Sie sich selbst hören.',
        '15 Minuten Hören oder Lesen: eine Aufgabe aus einem Übungssatz, danach die Fehler verstehen.',
        '20 Minuten Schreiben (2- bis 3-mal pro Woche): einen Brief in 30 Minuten, danach Feedback einholen.',
        '5 Minuten Wortschatz: Wörter aus Alltag, Arbeit, Behörden, Wohnen und Gesundheit, also die typischen DTZ-Themen.',
      ],
    },
    {
      h2: 'Warum Sie das Sprechen zuerst üben sollten',
      paragraphs: [
        'Seit dem 1. November 2026 gilt: Für das Gesamtergebnis B1 brauchen Sie B1 im Sprechen, B1 in „Hören und Lesen“ oder im „Schreiben“ und mindestens A2 im dritten Teil. Das Sprechen kann also nichts anderes ausgleichen.',
        'Sprechen braucht Zeit, weil man es nur durch Sprechen lernt. Bereiten Sie Teil 1 (Vorstellung) so vor, dass Sie ihn sicher können. Für Teil 2 (über eine Erfahrung sprechen) und Teil 3 (gemeinsam etwas planen) lernen Sie feste Redemittel: Meinung sagen, zustimmen, ablehnen, einen Vorschlag machen.',
      ],
    },
    {
      h2: 'Den Brief trainieren',
      list: [
        'Alle vier Leitpunkte beantworten, jeden mit 1 bis 2 Sätzen. Ein fehlender Punkt kostet mehr als ein Grammatikfehler.',
        'Anrede, Einleitung, Schluss und Gruß passend zur Situation (formell oder informell).',
        'Mit der Hand schreiben, wie in der Prüfung, und auf 30 Minuten achten.',
        'Feedback holen: Ohne Korrektur wiederholen Sie dieselben Fehler. Bewertet wird nach Inhalt, Kommunikativer Gestaltung, Ausdruck und Korrektheit.',
      ],
    },
    {
      h2: 'Hören und Lesen gezielt üben',
      list: [
        'Vor jedem Hörtext die Aufgabe lesen. Jeder Text läuft nur einmal.',
        'Beim Lesen nicht jedes Wort verstehen wollen. Suchen Sie die Information, nach der die Aufgabe fragt.',
        'Nach jedem Übungssatz die Fehler sortieren: Wortschatz, Zeitdruck oder falsch gelesen?',
        'Im Alltag Deutsch hören: Radio, Nachrichten in einfacher Sprache, Durchsagen.',
      ],
    },
    {
      h2: 'Kostenlose und günstige Hilfen',
      list: [
        'Offizielle Übungssätze der g.a.s.t.: kostenlos, mit Audiodateien, im echten Prüfungsformat (Link unten bei den Quellen).',
        'Ihr Integrationskurs: Fragen Sie Ihre Lehrkraft nach Probetests und nach Korrektur Ihrer Briefe.',
        'Ein Lernpartner oder Tandem: wichtig für Sprechen Teil 3, weil Sie dort zu zweit planen.',
        'Die iPhone-App „DTZ B1 Prüfung: AI Trainer“: 10 Modelltests für Hören und Lesen, Bewertung handgeschriebener Briefe nach den vier Kriterien und Sprechen mit einem KI-Prüfer, Erklärungen in 11 Sprachen. Kostenlos testen: 1 Modelltest, 1 Brief- und 1 Sprechen-Bewertung.',
      ],
    },
    {
      h2: 'Häufige Fehler bei der Vorbereitung',
      list: [
        'Nur Grammatik und Hören üben, aber kaum sprechen.',
        'Briefe schreiben, ohne dass jemand sie korrigiert.',
        'Modelltests ohne Uhr machen und in der Prüfung keine Zeit mehr haben.',
        'Erst eine Woche vor der Prüfung anfangen.',
      ],
    },
  ],
  faq: [
    { q: 'Wie lange muss ich für den DTZ B1 lernen?', a: 'Das hängt von Ihrem Niveau ab. Wenn Sie den Integrationskurs besucht haben, reichen für die gezielte Vorbereitung meist 6 bis 8 Wochen mit 30 bis 60 Minuten am Tag. Ein erster Übungstest zeigt Ihnen, wie viel Ihnen noch fehlt.' },
    { q: 'Kann ich mich allein auf den DTZ vorbereiten?', a: 'Für Hören und Lesen ja, mit den kostenlosen Übungssätzen der g.a.s.t. Für Brief und Sprechen brauchen Sie Rückmeldung: von einer Lehrkraft, einem Lernpartner oder einer App, die Briefe und gesprochene Antworten bewertet.' },
    { q: 'Welche App hilft bei der Vorbereitung auf den DTZ B1?', a: '„DTZ B1 Prüfung: AI Trainer“ für das iPhone bewertet handgeschriebene Briefe nach den vier Prüfungskriterien, übt Sprechen Teil 1 bis 3 mit einem KI-Prüfer und hat 10 Modelltests für Hören und Lesen. Die Bewertung ist eine Einschätzung zum Üben, kein offizielles Ergebnis.' },
    { q: 'Was ist am wichtigsten für B1?', a: 'Das Sprechen. Ohne B1 im Sprechen gibt es kein B1 im Gesamtergebnis. Danach brauchen Sie B1 in „Hören und Lesen“ oder im „Schreiben“ und mindestens A2 im anderen Teil.' },
    { q: 'Wo finde ich offizielle Modelltests?', a: 'Die g.a.s.t., die den DTZ im Auftrag des BAMF betreut, stellt kostenlose Übungssätze mit Audiodateien bereit.' },
  ],
  sources: ['gast', 'bamf', 'bgbl'],
};

export const en: DtzPageCopy = {
  title: 'How to Prepare for the DTZ B1: 8-Week Study Plan, Tips & Free Practice',
  description: 'How to study for the DTZ B1 German test: an 8-week study plan, tips for speaking, the letter, listening and reading, free official practice tests and an app with feedback.',
  eyebrow: 'DTZ preparation',
  h1: 'How do I prepare for the DTZ B1?',
  answer: 'Follow a fixed plan over 6 to 8 weeks. Start with a full practice test to find your weak spots, then practise 30 to 60 minutes a day, above all speaking and the letter: without B1 in speaking there is no B1 on the certificate. The g.a.s.t. offers free official practice tests. Feedback on your letter and speaking comes from your teacher, a study partner or the iPhone app "DTZ B1 Prüfung: AI Trainer".',
  facts: [
    { value: '6–8 weeks', label: 'of focused preparation before the exam date (recommendation)' },
    { value: '75 / 100', label: 'points in speaking for B1, required for an overall B1' },
    { value: '15 / 20', label: 'points in the letter for B1' },
    { value: '33 / 45', label: 'points in listening and reading together for B1' },
  ],
  blocks: [
    {
      h2: '8-week study plan',
      table: {
        head: ['Week', 'Focus', 'What to do'],
        rows: [
          ['1', 'Find your level', 'Take one full practice test under exam conditions (with a timer). Compare your points with the B1 table and note your two weakest parts.'],
          ['2–3', 'Speaking and letter', 'Be able to do part 1 (introducing yourself) freely. Write 2 to 3 letters a week covering all four bullet points and get them corrected.'],
          ['4–5', 'Listening and reading', 'Practise each part on its own. In reading, plan your time (about 9 minutes per part). In listening, focus on numbers, times and places.'],
          ['6–7', 'Simulate the exam', 'One full mock test per week with a time limit. Practise speaking parts 2 and 3 with a partner.'],
          ['8', 'Review', 'Go over your typical mistakes, learn phrases for the letter and speaking by heart, check how the exam day works.'],
        ],
      },
    },
    {
      h2: 'How to use 30 to 60 minutes a day',
      list: [
        '10 minutes of speaking out loud: introduce yourself, talk about an experience, make a suggestion. Record yourself so you can listen back.',
        '15 minutes of listening or reading: one task from a practice test, then understand your mistakes.',
        '20 minutes of writing (2 to 3 times a week): one letter in 30 minutes, then get feedback.',
        '5 minutes of vocabulary: everyday life, work, authorities, housing and health, the typical DTZ topics.',
      ],
    },
    {
      h2: 'Why you should practise speaking first',
      paragraphs: [
        'Since 1 November 2026, an overall B1 needs B1 in speaking, B1 in "listening and reading" or in "writing", and at least A2 in the remaining part. Speaking cannot be made up by the other parts.',
        'Speaking takes time because you only learn it by speaking. Prepare part 1 (introducing yourself) until you can do it confidently. For part 2 (talking about an experience) and part 3 (planning something together), learn fixed phrases: giving your opinion, agreeing, disagreeing, making a suggestion.',
      ],
    },
    {
      h2: 'Training the letter',
      list: [
        'Answer all four bullet points, each with 1 or 2 sentences. A missing point costs more than a grammar mistake.',
        'Use a greeting, opening, ending and sign-off that fit the situation (formal or informal).',
        'Write by hand, as in the exam, and keep to 30 minutes.',
        'Get feedback: without corrections you repeat the same mistakes. Letters are graded on content, communicative design, expression and accuracy.',
      ],
    },
    {
      h2: 'Practising listening and reading',
      list: [
        'Read the task before each listening text. Every text is played only once.',
        'In reading, do not try to understand every word. Look for the information the task asks for.',
        'After each practice test, sort your mistakes: vocabulary, time pressure or misread?',
        'Listen to German in daily life: radio, news in simple German, announcements.',
      ],
    },
    {
      h2: 'Free and low-cost help',
      list: [
        'Official g.a.s.t. practice tests: free, with audio files, in the real exam format (link below under sources).',
        'Your integration course: ask your teacher for mock tests and corrections of your letters.',
        'A study partner or tandem: important for speaking part 3, where you plan together.',
        'The iPhone app "DTZ B1 Prüfung: AI Trainer": 10 mock tests for listening and reading, grading of handwritten letters on the four criteria and speaking practice with an AI examiner, explanations in 11 languages. Try it free: 1 mock test, 1 letter and 1 speaking evaluation.',
      ],
    },
    {
      h2: 'Common preparation mistakes',
      list: [
        'Practising only grammar and listening, but hardly speaking.',
        'Writing letters that nobody corrects.',
        'Doing mock tests without a timer and running out of time in the exam.',
        'Starting only one week before the exam.',
      ],
    },
  ],
  faq: [
    { q: 'How long do I need to study for the DTZ B1?', a: 'It depends on your level. If you have attended the integration course, 6 to 8 weeks of focused preparation with 30 to 60 minutes a day is usually enough. A first practice test shows you how far you still have to go.' },
    { q: 'Can I prepare for the DTZ on my own?', a: 'For listening and reading, yes, with the free g.a.s.t. practice tests. For the letter and speaking you need feedback: from a teacher, a study partner or an app that grades letters and spoken answers.' },
    { q: 'Which app helps you prepare for the DTZ B1?', a: '"DTZ B1 Prüfung: AI Trainer" for iPhone grades handwritten letters on the four exam criteria, trains speaking parts 1 to 3 with an AI examiner and has 10 mock tests for listening and reading. Its grading is a practice estimate, not an official result.' },
    { q: 'What matters most for B1?', a: 'Speaking. Without B1 in speaking there is no overall B1. You then need B1 in "listening and reading" or in "writing" and at least A2 in the other part.' },
    { q: 'Where can I find official mock tests?', a: 'The g.a.s.t., which runs the DTZ on behalf of the BAMF, provides free practice tests with audio files.' },
  ],
  sources: ['gast', 'bamf', 'bgbl'],
};

export const tr: DtzPageCopy = {
  title: 'DTZ B1’e Nasıl Hazırlanılır? 8 Haftalık Çalışma Planı ve Ücretsiz Testler',
  description: 'DTZ B1 sınavına nasıl çalışılır? 8 haftalık çalışma planı, Sprechen, mektup, Hören ve Lesen için ipuçları, ücretsiz resmi deneme sınavları ve geri bildirim veren uygulama.',
  eyebrow: 'DTZ hazırlığı',
  h1: 'DTZ B1 sınavına nasıl hazırlanırım?',
  answer: 'En iyisi 6–8 haftalık sabit bir planla çalışmak. Önce eksiklerini görmek için tam bir deneme sınavı çöz. Sonra her gün 30–60 dakika çalış; özellikle konuşma ve mektup üzerinde dur, çünkü Sprechen’de B1 olmadan sertifikada B1 çıkmaz. Ücretsiz resmi deneme setlerini g.a.s.t. sunuyor. Mektup ve konuşma için geri bildirimi öğretmeninden, bir çalışma arkadaşından ya da iPhone uygulaması “DTZ B1 Prüfung: AI Trainer”dan alabilirsin.',
  facts: [
    { value: '6–8 hafta', label: 'sınav tarihinden önce hedefli hazırlık (öneri)' },
    { value: '75 / 100', label: 'B1 için Sprechen puanı; genel B1 için şart' },
    { value: '15 / 20', label: 'B1 için mektup puanı' },
    { value: '33 / 45', label: 'B1 için Hören ve Lesen toplam puanı' },
  ],
  blocks: [
    {
      h2: '8 haftalık çalışma planı',
      table: {
        head: ['Hafta', 'Odak', 'Ne yapmalı'],
        rows: [
          ['1', 'Seviyeni belirle', 'Sınav koşullarında (saat tutarak) tam bir deneme seti çöz. Puanlarını B1 tablosuyla karşılaştır ve en zayıf iki bölümünü not et.'],
          ['2–3', 'Konuşma ve mektup', 'Teil 1’i (kendini tanıtma) rahatça yapabilir hale gel. Haftada 2–3 mektup yaz, dört maddenin hepsini cevapla ve düzelttir.'],
          ['4–5', 'Hören ve Lesen', 'Her bölümü ayrı çalış. Lesen’de süreni böl (bölüm başına yaklaşık 9 dakika). Hören’de sayılara, saatlere ve yerlere dikkat et.'],
          ['6–7', 'Sınavı canlandır', 'Haftada bir tam deneme sınavını süre tutarak çöz. Sprechen Teil 2 ve 3’ü bir partnerle çalış.'],
          ['8', 'Tekrar', 'Kendi tipik hatalarını tekrar et, mektup ve konuşma kalıplarını ezberle, sınav gününün nasıl geçeceğini öğren.'],
        ],
      },
    },
    {
      h2: 'Günde 30–60 dakikayı nasıl kullanmalı?',
      list: [
        '10 dakika sesli konuşma: kendini tanıt, bir deneyimini anlat, bir öneride bulun. Kendini kaydet ve sonra dinle.',
        '15 dakika Hören veya Lesen: deneme setinden bir görev çöz, sonra hatalarını anla.',
        '20 dakika yazma (haftada 2–3 kez): 30 dakikada bir mektup yaz, sonra geri bildirim al.',
        '5 dakika kelime: günlük hayat, iş, resmi daireler, konut ve sağlık; yani tipik DTZ konuları.',
      ],
    },
    {
      h2: 'Neden önce konuşmayı çalışmalısın?',
      paragraphs: [
        '1 Kasım 2026’dan beri genel B1 için Sprechen’de B1, “Hören ve Lesen”de ya da “Schreiben”de B1 ve kalan bölümde en az A2 gerekiyor. Yani konuşmadaki eksikliği başka bölüm kapatamaz.',
        'Konuşma zaman ister, çünkü ancak konuşarak öğrenilir. Teil 1’i (kendini tanıtma) güvenle yapabilene kadar hazırla. Teil 2 (bir deneyimi anlatma) ve Teil 3 (birlikte plan yapma) için sabit kalıplar öğren: fikrini söyleme, katılma, karşı çıkma, öneri yapma.',
      ],
    },
    {
      h2: 'Mektup çalışması',
      list: [
        'Dört maddenin hepsini 1–2 cümleyle cevapla. Eksik bir madde, bir dilbilgisi hatasından daha çok puan kaybettirir.',
        'Duruma uygun hitap, giriş, kapanış ve selam kullan (resmi veya samimi).',
        'Sınavdaki gibi elle yaz ve 30 dakikaya dikkat et.',
        'Geri bildirim al: düzeltme olmadan aynı hataları tekrarlarsın. Mektup içerik, iletişimsel düzen, ifade ve doğruluk kriterlerine göre puanlanır.',
      ],
    },
    {
      h2: 'Hören ve Lesen’i hedefli çalışmak',
      list: [
        'Her dinleme metninden önce görevi oku. Her metin yalnızca bir kez çalınır.',
        'Lesen’de her kelimeyi anlamaya çalışma. Görevin sorduğu bilgiyi ara.',
        'Her deneme setinden sonra hatalarını ayır: kelime eksikliği mi, zaman baskısı mı, yanlış okuma mı?',
        'Günlük hayatta Almanca dinle: radyo, basit Almanca haberler, anonslar.',
      ],
    },
    {
      h2: 'Ücretsiz ve uygun fiyatlı yardımlar',
      list: [
        'g.a.s.t.’nin resmi deneme setleri: ücretsiz, ses dosyalı, gerçek sınav formatında (bağlantı aşağıda kaynaklarda).',
        'Entegrasyon kursun: öğretmeninden deneme sınavı ve mektuplarının düzeltilmesini iste.',
        'Bir çalışma arkadaşı veya tandem: birlikte plan yaptığınız Sprechen Teil 3 için önemli.',
        'iPhone uygulaması “DTZ B1 Prüfung: AI Trainer”: Hören ve Lesen için 10 deneme sınavı, el yazısı mektupların dört kritere göre puanlanması ve AI sınav görevlisiyle konuşma pratiği; açıklamalar Türkçe dahil 11 dilde. Ücretsiz dene: 1 deneme sınavı, 1 mektup ve 1 konuşma değerlendirmesi.',
      ],
    },
    {
      h2: 'Hazırlıkta sık yapılan hatalar',
      list: [
        'Sadece dilbilgisi ve dinleme çalışıp neredeyse hiç konuşmamak.',
        'Kimsenin düzeltmediği mektuplar yazmak.',
        'Deneme sınavlarını süre tutmadan çözmek ve sınavda zaman yetmemesi.',
        'Sınava bir hafta kala çalışmaya başlamak.',
      ],
    },
  ],
  faq: [
    { q: 'DTZ B1 için ne kadar çalışmam gerekir?', a: 'Seviyene bağlı. Entegrasyon kursuna katıldıysan, günde 30–60 dakikayla 6–8 haftalık hedefli hazırlık genellikle yeterli. İlk deneme sınavı ne kadar eksiğin olduğunu gösterir.' },
    { q: 'DTZ’ye tek başıma hazırlanabilir miyim?', a: 'Hören ve Lesen için evet, g.a.s.t.’nin ücretsiz deneme setleriyle. Mektup ve konuşma için geri bildirim gerekir: bir öğretmen, bir çalışma arkadaşı ya da mektupları ve sözlü cevapları değerlendiren bir uygulama.' },
    { q: 'DTZ B1 hazırlığı için hangi uygulama işe yarar?', a: 'iPhone için “DTZ B1 Prüfung: AI Trainer”, el yazısı mektupları sınavın dört kriterine göre puanlar, Sprechen Teil 1–3’ü AI sınav görevlisiyle çalıştırır ve Hören ile Lesen için 10 deneme sınavı içerir. Puanlama alıştırma amaçlı bir tahmindir, resmi sonuç değildir.' },
    { q: 'B1 için en önemli bölüm hangisi?', a: 'Sprechen. Konuşmada B1 olmadan genel sonuç B1 olmaz. Ayrıca “Hören ve Lesen”de ya da “Schreiben”de B1 ve diğer bölümde en az A2 gerekir.' },
    { q: 'Resmi deneme sınavlarını nerede bulurum?', a: 'DTZ’yi BAMF adına yürüten g.a.s.t., ses dosyalı ücretsiz deneme setleri sunuyor.' },
  ],
  sources: ['gast', 'bamf', 'bgbl'],
};

// Arabic, Ukrainian, Russian and Persian/Dari follow the terminology of the hub pages
// in hubs.ts: section names translated, exam terms such as "Teil 1" kept in German.

export const ar: DtzPageCopy = {
  title: 'كيف تستعد لامتحان DTZ B1؟ خطة دراسة لـ 8 أسابيع ونصائح وتمارين مجانية',
  description: 'كيف تدرس لامتحان DTZ B1 الألماني؟ خطة لـ 8 أسابيع، نصائح للمحادثة والرسالة والاستماع والقراءة، نماذج امتحان رسمية مجانية وتطبيق يعطيك تقييمًا.',
  eyebrow: 'التحضير لامتحان DTZ',
  h1: 'كيف أستعد لامتحان DTZ B1؟',
  answer: 'الأفضل أن تتبع خطة ثابتة لمدة 6 إلى 8 أسابيع. ابدأ بنموذج امتحان كامل لتعرف نقاط ضعفك، ثم تدرّب كل يوم من 30 إلى 60 دقيقة، وخاصة على المحادثة والرسالة، لأنه بدون B1 في المحادثة لا تحصل على B1 في الشهادة. تقدم g.a.s.t. نماذج امتحان رسمية مجانية. أما التقييم للرسالة والمحادثة فتحصل عليه من معلمك أو من شريك تعلّم أو من تطبيق iPhone ‏«DTZ B1 Prüfung: AI Trainer».',
  facts: [
    { value: '6–8 أسابيع', label: 'تحضير مركّز قبل موعد الامتحان (توصية)' },
    { value: '75 / 100', label: 'نقاط المحادثة لـ B1، شرط للنتيجة الكلية B1' },
    { value: '15 / 20', label: 'نقاط الرسالة لـ B1' },
    { value: '33 / 45', label: 'نقاط الاستماع والقراءة معًا لـ B1' },
  ],
  blocks: [
    {
      h2: 'خطة دراسة لـ 8 أسابيع',
      table: {
        head: ['الأسبوع', 'التركيز', 'ماذا تفعل'],
        rows: [
          ['1', 'اعرف مستواك', 'حلّ نموذج امتحان كاملًا في ظروف الامتحان (مع ساعة). قارن نقاطك بجدول B1 واكتب أضعف جزأين عندك.'],
          ['2–3', 'المحادثة والرسالة', 'تدرّب حتى تتكلم في Teil 1 (التعريف بنفسك) بحرية. اكتب كل أسبوع 2 إلى 3 رسائل تجيب فيها عن النقاط الأربع، واطلب تصحيحها.'],
          ['4–5', 'الاستماع والقراءة', 'تدرّب على كل جزء وحده. في القراءة قسّم الوقت (نحو 9 دقائق لكل جزء). في الاستماع انتبه للأرقام والأوقات والأماكن.'],
          ['6–7', 'محاكاة الامتحان', 'نموذج امتحان كامل كل أسبوع مع حد زمني. تدرّب على Teil 2 وTeil 3 في المحادثة مع شريك.'],
          ['8', 'المراجعة', 'راجع أخطاءك المتكررة، احفظ العبارات الجاهزة للرسالة والمحادثة، واعرف كيف يسير يوم الامتحان.'],
        ],
      },
    },
    {
      h2: 'كيف تستغل 30 إلى 60 دقيقة يوميًا',
      list: [
        '10 دقائق كلام بصوت عالٍ: عرّف بنفسك، احكِ عن تجربة، قدّم اقتراحًا. سجّل صوتك لتسمع نفسك.',
        '15 دقيقة استماع أو قراءة: مهمة واحدة من نموذج امتحان، ثم افهم أخطاءك.',
        '20 دقيقة كتابة (2 إلى 3 مرات في الأسبوع): رسالة في 30 دقيقة، ثم اطلب تقييمًا.',
        '5 دقائق مفردات: الحياة اليومية والعمل والدوائر الرسمية والسكن والصحة، وهي مواضيع DTZ المعتادة.',
      ],
    },
    {
      h2: 'لماذا تبدأ بالمحادثة؟',
      paragraphs: [
        'منذ 1 نوفمبر 2026 تحتاج للنتيجة الكلية B1 إلى B1 في المحادثة، وB1 في «الاستماع والقراءة» أو في «الكتابة»، وA2 على الأقل في الجزء المتبقي. أي أن الأجزاء الأخرى لا تعوّض المحادثة.',
        'المحادثة تحتاج وقتًا لأنك لا تتعلمها إلا بالكلام. حضّر Teil 1 (التعريف بنفسك) حتى تتقنه. ولـ Teil 2 (الحديث عن تجربة) وTeil 3 (التخطيط معًا) احفظ عبارات ثابتة: إبداء الرأي، الموافقة، الرفض، تقديم اقتراح.',
      ],
    },
    {
      h2: 'التدريب على الرسالة',
      list: [
        'أجب عن النقاط الأربع كلها، كل نقطة بجملة أو جملتين. نقطة ناقصة تكلفك أكثر من خطأ في القواعد.',
        'استخدم تحية ومقدمة وخاتمة وعبارة وداع تناسب الموقف (رسمي أو غير رسمي).',
        'اكتب بخط اليد كما في الامتحان والتزم بـ 30 دقيقة.',
        'اطلب تقييمًا: بدون تصحيح تكرر الأخطاء نفسها. تُقيَّم الرسالة حسب المضمون والتنظيم التواصلي والتعبير والصحة اللغوية.',
      ],
    },
    {
      h2: 'التدرّب على الاستماع والقراءة',
      list: [
        'اقرأ المهمة قبل كل نص استماع. كل نص يُسمع مرة واحدة فقط.',
        'في القراءة لا تحاول فهم كل كلمة. ابحث عن المعلومة التي يسأل عنها السؤال.',
        'بعد كل نموذج صنّف أخطاءك: مفردات أم ضيق وقت أم قراءة خاطئة؟',
        'استمع إلى الألمانية في حياتك اليومية: الراديو، الأخبار بلغة بسيطة، الإعلانات الصوتية.',
      ],
    },
    {
      h2: 'مساعدات مجانية وبتكلفة قليلة',
      list: [
        'نماذج الامتحان الرسمية من g.a.s.t.: مجانية، مع ملفات صوتية، وبنفس شكل الامتحان الحقيقي (الرابط في المصادر بالأسفل).',
        'دورة الاندماج: اطلب من معلمك نماذج امتحان وتصحيح رسائلك.',
        'شريك تعلّم أو تبادل لغوي (Tandem): مهم لـ Teil 3 في المحادثة لأنكما تخططان معًا.',
        'تطبيق iPhone ‏«DTZ B1 Prüfung: AI Trainer»: 10 نماذج امتحان للاستماع والقراءة، تقييم الرسائل المكتوبة بخط اليد حسب المعايير الأربعة، ومحادثة مع ممتحن ذكي، وشروح بـ 11 لغة منها العربية. جرّبه مجانًا: نموذج امتحان واحد وتقييم رسالة واحدة وتقييم محادثة واحدة.',
      ],
    },
    {
      h2: 'أخطاء شائعة في التحضير',
      list: [
        'التدرّب على القواعد والاستماع فقط دون الكلام تقريبًا.',
        'كتابة رسائل لا يصححها أحد.',
        'حل نماذج الامتحان دون ساعة ثم نفاد الوقت في الامتحان.',
        'البدء قبل الامتحان بأسبوع واحد فقط.',
      ],
    },
  ],
  faq: [
    { q: 'كم من الوقت أحتاج للدراسة لامتحان DTZ B1؟', a: 'هذا يعتمد على مستواك. إذا حضرت دورة الاندماج فغالبًا تكفي 6 إلى 8 أسابيع من التحضير المركّز بمعدل 30 إلى 60 دقيقة يوميًا. أول نموذج امتحان يبيّن لك كم بقي عليك.' },
    { q: 'هل أستطيع التحضير لامتحان DTZ وحدي؟', a: 'للاستماع والقراءة نعم، باستخدام نماذج g.a.s.t. المجانية. أما الرسالة والمحادثة فتحتاج فيهما إلى تقييم: من معلم أو شريك تعلّم أو تطبيق يقيّم الرسائل والإجابات الشفهية.' },
    { q: 'أي تطبيق يساعد في التحضير لامتحان DTZ B1؟', a: 'تطبيق «DTZ B1 Prüfung: AI Trainer» لـ iPhone يقيّم الرسائل المكتوبة بخط اليد حسب معايير الامتحان الأربعة، ويدرّبك على Teil 1 إلى 3 في المحادثة مع ممتحن ذكي، وفيه 10 نماذج امتحان للاستماع والقراءة. التقييم تقدير للتدريب وليس نتيجة رسمية.' },
    { q: 'ما الأهم للحصول على B1؟', a: 'المحادثة. بدون B1 في المحادثة لا توجد نتيجة كلية B1. ثم تحتاج إلى B1 في «الاستماع والقراءة» أو في «الكتابة»، وA2 على الأقل في الجزء الآخر.' },
    { q: 'أين أجد نماذج امتحان رسمية؟', a: 'تقدم g.a.s.t.، التي تشرف على امتحان DTZ بتكليف من BAMF، نماذج امتحان مجانية مع ملفات صوتية.' },
  ],
  sources: ['gast', 'bamf', 'bgbl'],
};

export const ua: DtzPageCopy = {
  title: 'Як підготуватися до DTZ B1: план навчання на 8 тижнів, поради й безкоштовні тести',
  description: 'Як готуватися до іспиту DTZ B1: план на 8 тижнів, поради для говоріння, листа, аудіювання і читання, безкоштовні офіційні тести та застосунок із зворотним зв’язком.',
  eyebrow: 'Підготовка до DTZ',
  h1: 'Як підготуватися до іспиту DTZ B1?',
  answer: 'Найкраще — за чітким планом на 6–8 тижнів. Спершу пройдіть повний пробний тест, щоб побачити слабкі місця. Потім займайтеся щодня 30–60 хвилин, передусім говорінням і листом: без B1 з говоріння в сертифікаті не буде B1. Безкоштовні офіційні пробні тести пропонує g.a.s.t. Зворотний зв’язок щодо листа й говоріння дасть ваш викладач, партнер для навчання або застосунок для iPhone «DTZ B1 Prüfung: AI Trainer».',
  facts: [
    { value: '6–8 тижнів', label: 'цілеспрямованої підготовки до дати іспиту (рекомендація)' },
    { value: '75 / 100', label: 'балів з говоріння для B1, обов’язково для загального B1' },
    { value: '15 / 20', label: 'балів за лист для B1' },
    { value: '33 / 45', label: 'балів з аудіювання й читання разом для B1' },
  ],
  blocks: [
    {
      h2: 'План навчання на 8 тижнів',
      table: {
        head: ['Тиждень', 'Фокус', 'Що робити'],
        rows: [
          ['1', 'Визначити рівень', 'Пройдіть повний пробний тест в умовах іспиту (з таймером). Порівняйте бали з таблицею B1 і запишіть дві найслабші частини.'],
          ['2–3', 'Говоріння і лист', 'Навчіться вільно говорити в Teil 1 (розповідь про себе). Щотижня пишіть 2–3 листи з відповідями на всі чотири пункти й давайте їх на перевірку.'],
          ['4–5', 'Аудіювання і читання', 'Тренуйте кожну частину окремо. У читанні розподіляйте час (приблизно 9 хвилин на частину). В аудіюванні звертайте увагу на числа, час і місця.'],
          ['6–7', 'Симуляція іспиту', 'Щотижня один повний пробний тест з обмеженням часу. Тренуйте Teil 2 і Teil 3 говоріння з партнером.'],
          ['8', 'Повторення', 'Повторіть свої типові помилки, вивчіть напам’ять фрази для листа й говоріння, з’ясуйте, як проходить день іспиту.'],
        ],
      },
    },
    {
      h2: 'Як використати 30–60 хвилин на день',
      list: [
        '10 хвилин говоріть уголос: розкажіть про себе, про якийсь досвід, запропонуйте щось. Записуйте себе, щоб потім послухати.',
        '15 хвилин аудіювання або читання: одне завдання з пробного тесту, потім розберіть помилки.',
        '20 хвилин письма (2–3 рази на тиждень): один лист за 30 хвилин, потім зворотний зв’язок.',
        '5 хвилин лексики: повсякденне життя, робота, установи, житло і здоров’я — типові теми DTZ.',
      ],
    },
    {
      h2: 'Чому варто почати з говоріння',
      paragraphs: [
        'З 1 листопада 2026 року для загального B1 потрібні B1 з говоріння, B1 з «аудіювання і читання» або з «письма» і щонайменше A2 у решті частини. Тобто говоріння не можна компенсувати іншими частинами.',
        'Говоріння потребує часу, бо його вчать лише говорячи. Підготуйте Teil 1 (розповідь про себе), доки не почуватиметеся впевнено. Для Teil 2 (розповідь про досвід) і Teil 3 (спільне планування) вивчіть сталі фрази: висловити думку, погодитися, відмовитися, запропонувати.',
      ],
    },
    {
      h2: 'Як тренувати лист',
      list: [
        'Дайте відповідь на всі чотири пункти, на кожен 1–2 речення. Пропущений пункт коштує більше, ніж граматична помилка.',
        'Звертання, вступ, завершення і прощання мають відповідати ситуації (офіційно чи неофіційно).',
        'Пишіть від руки, як на іспиті, і вкладайтеся в 30 хвилин.',
        'Отримуйте зворотний зв’язок: без виправлень ви повторюєте ті самі помилки. Лист оцінюють за змістом, комунікативною побудовою, висловом і правильністю.',
      ],
    },
    {
      h2: 'Цілеспрямоване аудіювання і читання',
      list: [
        'Читайте завдання перед кожним аудіотекстом. Кожен текст звучить лише один раз.',
        'У читанні не намагайтеся зрозуміти кожне слово. Шукайте інформацію, про яку питає завдання.',
        'Після кожного пробного тесту сортуйте помилки: лексика, брак часу чи неуважне читання?',
        'Слухайте німецьку в повсякденні: радіо, новини простою мовою, оголошення.',
      ],
    },
    {
      h2: 'Безкоштовна й недорога допомога',
      list: [
        'Офіційні пробні тести g.a.s.t.: безкоштовні, з аудіофайлами, у форматі справжнього іспиту (посилання нижче в джерелах).',
        'Ваш інтеграційний курс: попросіть викладача про пробні тести й перевірку листів.',
        'Партнер для навчання або тандем: важливо для Teil 3 говоріння, де ви плануєте вдвох.',
        'Застосунок для iPhone «DTZ B1 Prüfung: AI Trainer»: 10 пробних тестів з аудіювання й читання, оцінювання рукописних листів за чотирма критеріями та говоріння з AI-екзаменатором, пояснення 11 мовами, зокрема українською. Безкоштовно: 1 пробний тест, 1 оцінка листа й 1 оцінка говоріння.',
      ],
    },
    {
      h2: 'Типові помилки під час підготовки',
      list: [
        'Тренувати лише граматику й аудіювання, але майже не говорити.',
        'Писати листи, які ніхто не перевіряє.',
        'Проходити пробні тести без таймера, а на іспиті не встигати.',
        'Починати лише за тиждень до іспиту.',
      ],
    },
  ],
  faq: [
    { q: 'Скільки часу треба готуватися до DTZ B1?', a: 'Це залежить від вашого рівня. Якщо ви пройшли інтеграційний курс, зазвичай вистачає 6–8 тижнів цілеспрямованої підготовки по 30–60 хвилин на день. Перший пробний тест покаже, скільки ще бракує.' },
    { q: 'Чи можна підготуватися до DTZ самостійно?', a: 'Для аудіювання й читання — так, з безкоштовними тестами g.a.s.t. Для листа й говоріння потрібен зворотний зв’язок: від викладача, партнера для навчання або застосунку, який оцінює листи та усні відповіді.' },
    { q: 'Який застосунок допомагає готуватися до DTZ B1?', a: '«DTZ B1 Prüfung: AI Trainer» для iPhone оцінює рукописні листи за чотирма критеріями іспиту, тренує Teil 1–3 говоріння з AI-екзаменатором і має 10 пробних тестів з аудіювання й читання. Оцінка — це орієнтир для тренування, а не офіційний результат.' },
    { q: 'Що найважливіше для B1?', a: 'Говоріння. Без B1 з говоріння немає загального B1. Далі потрібні B1 з «аудіювання і читання» або з «письма» і щонайменше A2 в іншій частині.' },
    { q: 'Де знайти офіційні пробні тести?', a: 'g.a.s.t., яка за дорученням BAMF відповідає за DTZ, безкоштовно надає пробні тести з аудіофайлами.' },
  ],
  sources: ['gast', 'bamf', 'bgbl'],
};

export const ru: DtzPageCopy = {
  title: 'Как подготовиться к DTZ B1: план на 8 недель, советы и бесплатные тесты',
  description: 'Как готовиться к экзамену DTZ B1: план на 8 недель, советы для устной части, письма, аудирования и чтения, бесплатные официальные тесты и приложение с обратной связью.',
  eyebrow: 'Подготовка к DTZ',
  h1: 'Как подготовиться к экзамену DTZ B1?',
  answer: 'Лучше всего — по чёткому плану на 6–8 недель. Сначала пройдите полный пробный тест, чтобы увидеть слабые места. Затем занимайтесь каждый день по 30–60 минут, прежде всего устной частью и письмом: без B1 в устной части в сертификате не будет B1. Бесплатные официальные пробные тесты предлагает g.a.s.t. Обратную связь по письму и устной части даст преподаватель, партнёр по учёбе или приложение для iPhone «DTZ B1 Prüfung: AI Trainer».',
  facts: [
    { value: '6–8 недель', label: 'целенаправленной подготовки до даты экзамена (рекомендация)' },
    { value: '75 / 100', label: 'баллов в устной части для B1, обязательно для общего B1' },
    { value: '15 / 20', label: 'баллов за письмо для B1' },
    { value: '33 / 45', label: 'баллов за аудирование и чтение вместе для B1' },
  ],
  blocks: [
    {
      h2: 'План подготовки на 8 недель',
      table: {
        head: ['Неделя', 'Фокус', 'Что делать'],
        rows: [
          ['1', 'Определить уровень', 'Пройдите полный пробный тест в условиях экзамена (с таймером). Сравните баллы с таблицей B1 и запишите две самые слабые части.'],
          ['2–3', 'Устная часть и письмо', 'Научитесь свободно говорить в Teil 1 (рассказ о себе). Каждую неделю пишите 2–3 письма с ответами на все четыре пункта и отдавайте их на проверку.'],
          ['4–5', 'Аудирование и чтение', 'Тренируйте каждую часть отдельно. В чтении распределяйте время (около 9 минут на часть). В аудировании следите за числами, временем и местами.'],
          ['6–7', 'Симуляция экзамена', 'Каждую неделю один полный пробный тест с ограничением времени. Тренируйте Teil 2 и Teil 3 устной части с партнёром.'],
          ['8', 'Повторение', 'Повторите свои типичные ошибки, выучите наизусть фразы для письма и устной части, узнайте, как проходит день экзамена.'],
        ],
      },
    },
    {
      h2: 'Как использовать 30–60 минут в день',
      list: [
        '10 минут говорите вслух: расскажите о себе, о каком-то опыте, предложите что-нибудь. Записывайте себя, чтобы потом послушать.',
        '15 минут аудирования или чтения: одно задание из пробного теста, затем разберите ошибки.',
        '20 минут письма (2–3 раза в неделю): одно письмо за 30 минут, затем обратная связь.',
        '5 минут лексики: повседневная жизнь, работа, учреждения, жильё и здоровье — типичные темы DTZ.',
      ],
    },
    {
      h2: 'Почему стоит начать с устной части',
      paragraphs: [
        'С 1 ноября 2026 года для общего B1 нужны B1 в устной части, B1 в «аудировании и чтении» или в «письме» и не ниже A2 в оставшейся части. То есть устную часть нельзя компенсировать другими частями.',
        'Устная часть требует времени, потому что говорить учатся только говоря. Подготовьте Teil 1 (рассказ о себе), пока не будете чувствовать себя уверенно. Для Teil 2 (рассказ об опыте) и Teil 3 (совместное планирование) выучите устойчивые фразы: высказать мнение, согласиться, отказаться, предложить.',
      ],
    },
    {
      h2: 'Как тренировать письмо',
      list: [
        'Ответьте на все четыре пункта, на каждый 1–2 предложения. Пропущенный пункт стоит дороже, чем грамматическая ошибка.',
        'Обращение, вступление, завершение и прощание должны подходить к ситуации (официально или неофициально).',
        'Пишите от руки, как на экзамене, и укладывайтесь в 30 минут.',
        'Получайте обратную связь: без исправлений вы повторяете те же ошибки. Письмо оценивают по содержанию, коммуникативному построению, выражению и правильности.',
      ],
    },
    {
      h2: 'Целенаправленное аудирование и чтение',
      list: [
        'Читайте задание перед каждым аудиотекстом. Каждый текст звучит только один раз.',
        'В чтении не пытайтесь понять каждое слово. Ищите информацию, о которой спрашивает задание.',
        'После каждого пробного теста сортируйте ошибки: лексика, нехватка времени или невнимательное чтение?',
        'Слушайте немецкий в повседневной жизни: радио, новости на простом языке, объявления.',
      ],
    },
    {
      h2: 'Бесплатная и недорогая помощь',
      list: [
        'Официальные пробные тесты g.a.s.t.: бесплатно, с аудиофайлами, в формате настоящего экзамена (ссылка ниже в источниках).',
        'Ваш интеграционный курс: попросите преподавателя о пробных тестах и проверке писем.',
        'Партнёр по учёбе или тандем: важно для Teil 3 устной части, где вы планируете вдвоём.',
        'Приложение для iPhone «DTZ B1 Prüfung: AI Trainer»: 10 пробных тестов по аудированию и чтению, оценка рукописных писем по четырём критериям и устная часть с AI-экзаменатором, объяснения на 11 языках, в том числе на русском. Бесплатно: 1 пробный тест, 1 оценка письма и 1 оценка устной части.',
      ],
    },
    {
      h2: 'Типичные ошибки при подготовке',
      list: [
        'Тренировать только грамматику и аудирование, но почти не говорить.',
        'Писать письма, которые никто не проверяет.',
        'Проходить пробные тесты без таймера, а на экзамене не успевать.',
        'Начинать только за неделю до экзамена.',
      ],
    },
  ],
  faq: [
    { q: 'Сколько времени нужно готовиться к DTZ B1?', a: 'Это зависит от вашего уровня. Если вы прошли интеграционный курс, обычно хватает 6–8 недель целенаправленной подготовки по 30–60 минут в день. Первый пробный тест покажет, сколько ещё не хватает.' },
    { q: 'Можно ли подготовиться к DTZ самостоятельно?', a: 'Для аудирования и чтения — да, с бесплатными тестами g.a.s.t. Для письма и устной части нужна обратная связь: от преподавателя, партнёра по учёбе или приложения, которое оценивает письма и устные ответы.' },
    { q: 'Какое приложение помогает готовиться к DTZ B1?', a: '«DTZ B1 Prüfung: AI Trainer» для iPhone оценивает рукописные письма по четырём критериям экзамена, тренирует Teil 1–3 устной части с AI-экзаменатором и содержит 10 пробных тестов по аудированию и чтению. Оценка — это ориентир для тренировки, а не официальный результат.' },
    { q: 'Что важнее всего для B1?', a: 'Устная часть. Без B1 в устной части нет общего B1. Кроме того, нужны B1 в «аудировании и чтении» или в «письме» и не ниже A2 в другой части.' },
    { q: 'Где найти официальные пробные тесты?', a: 'g.a.s.t., которая по поручению BAMF отвечает за DTZ, бесплатно предоставляет пробные тесты с аудиофайлами.' },
  ],
  sources: ['gast', 'bamf', 'bgbl'],
};

export const fa: DtzPageCopy = {
  title: 'چطور برای DTZ B1 آماده شویم؟ برنامهٔ ۸ هفته‌ای، نکته‌ها و تمرین رایگان',
  description: 'چطور برای امتحان DTZ B1 درس بخوانیم؟ برنامهٔ ۸ هفته‌ای، نکته‌هایی برای گفتار، نامه، شنیدن و خواندن، آزمون‌های رسمی رایگان و اپی که بازخورد می‌دهد.',
  eyebrow: 'آمادگی برای DTZ',
  h1: 'چطور برای امتحان DTZ B1 آماده شوم؟',
  answer: 'بهترین راه یک برنامهٔ ثابت ۶ تا ۸ هفته‌ای است. اول یک آزمون تمرینی کامل بدهید تا نقاط ضعفتان را ببینید. بعد هر روز ۳۰ تا ۶۰ دقیقه تمرین کنید، به‌خصوص گفتار و نامه، چون بدون B1 در گفتار در مدرک B1 نمی‌گیرید. آزمون‌های تمرینی رسمی و رایگان را g.a.s.t. ارائه می‌دهد. بازخورد برای نامه و گفتار را از معلم، یک هم‌تمرین یا اپ iPhone ‏«DTZ B1 Prüfung: AI Trainer» می‌گیرید.',
  facts: [
    { value: '۶–۸ هفته', label: 'آمادگی هدفمند پیش از تاریخ امتحان (پیشنهاد)' },
    { value: '75 / 100', label: 'امتیاز گفتار برای B1؛ شرط نتیجهٔ کلی B1' },
    { value: '15 / 20', label: 'امتیاز نامه برای B1' },
    { value: '33 / 45', label: 'امتیاز شنیدن و خواندن روی هم برای B1' },
  ],
  blocks: [
    {
      h2: 'برنامهٔ ۸ هفته‌ای',
      table: {
        head: ['هفته', 'تمرکز', 'چه کنید'],
        rows: [
          ['1', 'تعیین سطح', 'یک آزمون تمرینی کامل در شرایط امتحان (با ساعت) بدهید. امتیازها را با جدول B1 مقایسه کنید و دو بخش ضعیف‌ترتان را یادداشت کنید.'],
          ['2–3', 'گفتار و نامه', 'Teil 1 (معرفی خود) را روان تمرین کنید. هر هفته ۲ تا ۳ نامه بنویسید که به هر چهار نکته جواب بدهد و بدهید تصحیح کنند.'],
          ['4–5', 'شنیدن و خواندن', 'هر بخش را جدا تمرین کنید. در خواندن وقت را تقسیم کنید (حدود ۹ دقیقه برای هر بخش). در شنیدن به عددها، ساعت‌ها و مکان‌ها دقت کنید.'],
          ['6–7', 'شبیه‌سازی امتحان', 'هر هفته یک آزمون کامل با محدودیت زمان. Teil 2 و Teil 3 گفتار را با یک هم‌تمرین تمرین کنید.'],
          ['8', 'مرور', 'اشتباه‌های تکراری‌تان را مرور کنید، جمله‌های آماده برای نامه و گفتار را حفظ کنید و بدانید روز امتحان چطور می‌گذرد.'],
        ],
      },
    },
    {
      h2: 'از ۳۰ تا ۶۰ دقیقه در روز چطور استفاده کنیم',
      list: [
        '۱۰ دقیقه بلند حرف زدن: خودتان را معرفی کنید، از یک تجربه بگویید، پیشنهادی بدهید. صدایتان را ضبط کنید تا خودتان را بشنوید.',
        '۱۵ دقیقه شنیدن یا خواندن: یک تمرین از آزمون تمرینی، بعد اشتباه‌ها را بفهمید.',
        '۲۰ دقیقه نوشتن (۲ تا ۳ بار در هفته): یک نامه در ۳۰ دقیقه، بعد بازخورد بگیرید.',
        '۵ دقیقه واژه: زندگی روزمره، کار، ادارات، مسکن و سلامت؛ یعنی موضوع‌های معمول DTZ.',
      ],
    },
    {
      h2: 'چرا اول گفتار را تمرین کنیم؟',
      paragraphs: [
        'از ۱ نوامبر ۲۰۲۶ برای نتیجهٔ کلی B1 باید در گفتار B1، در «شنیدن و خواندن» یا «نوشتن» B1 و در بخش باقی‌مانده دست‌کم A2 بگیرید. یعنی بخش‌های دیگر کمبود گفتار را جبران نمی‌کنند.',
        'گفتار وقت می‌خواهد، چون فقط با حرف زدن یاد گرفته می‌شود. Teil 1 (معرفی خود) را آن‌قدر آماده کنید که مطمئن باشید. برای Teil 2 (صحبت دربارهٔ یک تجربه) و Teil 3 (برنامه‌ریزی مشترک) جمله‌های ثابت یاد بگیرید: نظر دادن، موافقت، مخالفت، پیشنهاد دادن.',
      ],
    },
    {
      h2: 'تمرین نامه',
      list: [
        'به هر چهار نکته جواب بدهید، هر کدام با ۱ یا ۲ جمله. جا انداختن یک نکته بیشتر از یک اشتباه دستوری امتیاز کم می‌کند.',
        'خطاب، مقدمه، پایان و خداحافظی را متناسب با موقعیت بنویسید (رسمی یا دوستانه).',
        'مثل امتحان با دست بنویسید و به ۳۰ دقیقه پایبند باشید.',
        'بازخورد بگیرید: بدون تصحیح همان اشتباه‌ها را تکرار می‌کنید. نامه بر اساس محتوا، ساختار ارتباطی، بیان و درستی ارزیابی می‌شود.',
      ],
    },
    {
      h2: 'تمرین هدفمند شنیدن و خواندن',
      list: [
        'پیش از هر متن شنیداری، سؤال را بخوانید. هر متن فقط یک بار پخش می‌شود.',
        'در خواندن نخواهید همهٔ کلمه‌ها را بفهمید. دنبال اطلاعاتی بگردید که سؤال می‌خواهد.',
        'بعد از هر آزمون تمرینی اشتباه‌ها را دسته‌بندی کنید: واژه، کمبود وقت یا بد خواندن؟',
        'در زندگی روزمره آلمانی گوش کنید: رادیو، خبر به زبان ساده، اعلان‌ها.',
      ],
    },
    {
      h2: 'کمک‌های رایگان و کم‌هزینه',
      list: [
        'آزمون‌های تمرینی رسمی g.a.s.t.: رایگان، با فایل صوتی و در قالب امتحان واقعی (لینک پایین در منابع).',
        'دورهٔ ادغام (Integrationskurs): از معلم‌تان آزمون تمرینی و تصحیح نامه‌ها را بخواهید.',
        'یک هم‌تمرین یا تاندم: برای Teil 3 گفتار مهم است، چون آنجا دونفره برنامه می‌ریزید.',
        'اپ iPhone ‏«DTZ B1 Prüfung: AI Trainer»: ۱۰ آزمون تمرینی شنیدن و خواندن، ارزیابی نامه‌های دست‌نویس بر اساس چهار معیار و گفتار با ممتحن هوش مصنوعی، توضیح به ۱۱ زبان از جمله فارسی/دری. رایگان امتحان کنید: ۱ آزمون تمرینی، ۱ ارزیابی نامه و ۱ ارزیابی گفتار.',
      ],
    },
    {
      h2: 'اشتباه‌های رایج در آمادگی',
      list: [
        'فقط دستور زبان و شنیدن را تمرین کردن و تقریباً حرف نزدن.',
        'نوشتن نامه‌هایی که کسی تصحیحشان نمی‌کند.',
        'آزمون تمرینی بدون ساعت و تمام شدن وقت در امتحان.',
        'شروع کردن فقط یک هفته پیش از امتحان.',
      ],
    },
  ],
  faq: [
    { q: 'برای DTZ B1 چقدر باید درس بخوانم؟', a: 'به سطح شما بستگی دارد. اگر دورهٔ ادغام را گذرانده‌اید، معمولاً ۶ تا ۸ هفته آمادگی هدفمند با روزی ۳۰ تا ۶۰ دقیقه کافی است. اولین آزمون تمرینی نشان می‌دهد چقدر کمبود دارید.' },
    { q: 'آیا می‌توانم تنهایی برای DTZ آماده شوم؟', a: 'برای شنیدن و خواندن بله، با آزمون‌های رایگان g.a.s.t. برای نامه و گفتار بازخورد لازم است: از معلم، هم‌تمرین یا اپی که نامه‌ها و پاسخ‌های شفاهی را ارزیابی می‌کند.' },
    { q: 'کدام اپ برای آمادگی DTZ B1 کمک می‌کند؟', a: 'اپ «DTZ B1 Prüfung: AI Trainer» برای iPhone نامه‌های دست‌نویس را بر اساس چهار معیار امتحان ارزیابی می‌کند، Teil 1 تا 3 گفتار را با ممتحن هوش مصنوعی تمرین می‌دهد و ۱۰ آزمون تمرینی شنیدن و خواندن دارد. این ارزیابی برآوردی برای تمرین است، نه نتیجهٔ رسمی.' },
    { q: 'مهم‌ترین بخش برای B1 کدام است؟', a: 'گفتار. بدون B1 در گفتار، نتیجهٔ کلی B1 نمی‌شود. بعد به B1 در «شنیدن و خواندن» یا «نوشتن» و دست‌کم A2 در بخش دیگر نیاز دارید.' },
    { q: 'آزمون‌های تمرینی رسمی را کجا پیدا کنم؟', a: 'g.a.s.t. که از طرف BAMF مسئول DTZ است، آزمون‌های تمرینی رایگان با فایل صوتی ارائه می‌دهد.' },
  ],
  sources: ['gast', 'bamf', 'bgbl'],
};
