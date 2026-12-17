import type { DtzPageCopy } from './types';

// "How do I prepare for the DTZ B1?" in German, English and Turkish. Figures (points,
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
