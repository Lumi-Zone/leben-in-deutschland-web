import type { DtzHubLang, DtzPageCopy, DtzSourceKey } from './types';

// "When and where do I get my DTZ result?" plus the 2027 exam dates, in all hub languages.
// Every statement follows the g.a.s.t. FAQ for participants, the g.a.s.t. DTZ page or IntTestV.

export interface DtzExamDatesCopy {
  title: string;
  text: string;
  head: [exam: string, deadline: string, results: string];
  /** Shown next to the first exam that is still open for registration. */
  next: string;
  note: string;
}

const sources: DtzSourceKey[] = ['gastFaq', 'gastDtz', 'termine', 'inttestv', 'inttestv11'];

export const dates: Record<DtzHubLang, DtzExamDatesCopy> = {
  de: {
    title: 'DTZ-Termine 2027 mit Anmeldeschluss',
    text: 'Der DTZ findet alle zwei Wochen statt, meist am Freitag und Samstag. Sie melden sich persönlich bei einer Prüfstelle an, spätestens 21 Tage vor der Prüfung.',
    head: ['Prüfung', 'Anmeldeschluss', 'Ergebnis beim BAMF (ca.)'],
    next: 'nächster Termin mit offener Anmeldung',
    note: 'Nicht jede Prüfstelle bietet jeden Termin an, und Plätze können früher voll sein. Fragen Sie rechtzeitig nach. Die dritte Spalte ist unsere Schätzung: Prüfung plus zweieinhalb Wochen. Danach prüft das BAMF die Ergebnisse noch.',
  },
  en: {
    title: 'DTZ exam dates 2027 with registration deadlines',
    text: 'The DTZ takes place every two weeks, usually on Friday and Saturday. You register in person at an exam centre, at the latest 21 days before the exam.',
    head: ['Exam', 'Register by', 'Result at BAMF (approx.)'],
    next: 'next exam still open for registration',
    note: 'Not every centre offers every date, and places can fill up earlier, so ask in good time. The third column is our estimate: exam plus two and a half weeks. BAMF still checks the results after that.',
  },
  tr: {
    title: 'DTZ 2027 sınav tarihleri ve son kayıt günleri',
    text: 'DTZ iki haftada bir, genellikle cuma ve cumartesi yapılır. Kaydı sınav merkezinde (Prüfstelle) şahsen, sınavdan en geç 21 gün önce yaptırırsınız.',
    head: ['Sınav', 'Son kayıt', 'Sonuç BAMF’ta (yaklaşık)'],
    next: 'kaydı hâlâ açık olan ilk sınav',
    note: 'Her merkez her tarihte sınav yapmaz ve yerler daha erken dolabilir; zamanında sorun. Üçüncü sütun bizim tahminimizdir: sınav artı iki buçuk hafta. Sonrasında BAMF sonuçları ayrıca kontrol eder.',
  },
  ar: {
    title: 'مواعيد امتحان DTZ لعام 2027 وآخر موعد للتسجيل',
    text: 'يُجرى امتحان DTZ كل أسبوعين، غالبًا يومي الجمعة والسبت. تسجّل شخصيًا لدى مركز الامتحان (Prüfstelle) قبل الامتحان بـ 21 يومًا على الأقل.',
    head: ['الامتحان', 'آخر موعد للتسجيل', 'النتيجة لدى BAMF (تقريبًا)'],
    next: 'أقرب امتحان ما زال التسجيل فيه مفتوحًا',
    note: 'لا يقدّم كل مركز كل المواعيد، وقد تمتلئ الأماكن قبل ذلك، فاسأل مبكرًا. العمود الثالث تقدير منا: موعد الامتحان زائد أسبوعين ونصف. بعد ذلك يراجع BAMF النتائج.',
  },
  ua: {
    title: 'Дати іспиту DTZ 2027 і останній день реєстрації',
    text: 'DTZ проводять кожні два тижні, зазвичай у п’ятницю й суботу. Реєструватися треба особисто в екзаменаційному центрі (Prüfstelle), щонайпізніше за 21 день до іспиту.',
    head: ['Іспит', 'Реєстрація до', 'Результат у BAMF (приблизно)'],
    next: 'найближчий іспит, на який ще відкрита реєстрація',
    note: 'Не кожен центр проводить іспит у кожну дату, і місця можуть закінчитися раніше, тож питайте заздалегідь. Третя колонка — наша оцінка: іспит плюс два з половиною тижні. Після цього BAMF ще перевіряє результати.',
  },
  ru: {
    title: 'Даты экзамена DTZ 2027 и последний день регистрации',
    text: 'DTZ проводят каждые две недели, обычно в пятницу и субботу. Регистрироваться нужно лично в экзаменационном центре (Prüfstelle), не позднее чем за 21 день до экзамена.',
    head: ['Экзамен', 'Регистрация до', 'Результат в BAMF (примерно)'],
    next: 'ближайший экзамен с открытой регистрацией',
    note: 'Не каждый центр проводит экзамен в каждую дату, и места могут закончиться раньше, поэтому спрашивайте заранее. Третий столбец — наша оценка: экзамен плюс две с половиной недели. После этого BAMF ещё проверяет результаты.',
  },
  fa: {
    title: 'تاریخ‌های امتحان DTZ در ۲۰۲۷ و آخرین روز ثبت‌نام',
    text: 'امتحان DTZ هر دو هفته یک بار، معمولاً جمعه و شنبه برگزار می‌شود. ثبت‌نام را حضوری در مرکز امتحان (Prüfstelle) و حداکثر تا ۲۱ روز پیش از امتحان انجام می‌دهید.',
    head: ['امتحان', 'آخرین روز ثبت‌نام', 'نتیجه نزد BAMF (حدوداً)'],
    next: 'نزدیک‌ترین امتحانی که ثبت‌نامش هنوز باز است',
    note: 'همهٔ مراکز در همهٔ تاریخ‌ها امتحان ندارند و ممکن است ظرفیت زودتر پر شود؛ به‌موقع بپرسید. ستون سوم برآورد ماست: امتحان به‌علاوهٔ دو هفته و نیم. بعد از آن BAMF نتایج را بررسی می‌کند.',
  },
};

export const de: DtzPageCopy = {
  title: 'DTZ Ergebnisse: Wann, wo online? Plus Termine 2027',
  description: 'Wie lange dauert das DTZ-Ergebnis und wo sehen Sie es? Ablauf, Zertifikat oder Ergebnisbogen, Einspruch, Wiederholung und alle DTZ-Termine 2027.',
  eyebrow: 'DTZ Ergebnisse und Termine',
  h1: 'DTZ-Ergebnis: Wann kommt es und wo sehen Sie es?',
  answer: 'Die g.a.s.t. schickt die DTZ-Ergebnisse in der Regel zweieinhalb Wochen nach der Prüfung an das BAMF. Das BAMF prüft sie, danach liegen Zertifikate und Ergebnisbögen im Portal der Prüfstellen. Ihr Dokument bekommen Sie bei der Prüfstelle, bei der Sie die Prüfung gemacht haben. Ein festes Datum für das Ende der BAMF-Prüfung gibt es nicht.',
  facts: [
    { value: '2,5 Wochen', label: 'in der Regel, bis die Ergebnisse beim BAMF sind' },
    { value: 'Prüfstelle', label: 'gibt Ihnen das Zertifikat oder den Ergebnisbogen' },
    { value: '3 Monate', label: 'Frist für Einsicht und Einspruch' },
    { value: '21 Tage', label: 'vor der Prüfung ist Anmeldeschluss' },
  ],
  blocks: [
    {
      h2: 'Der Weg Ihres Ergebnisses',
      ordered: true,
      list: [
        'Prüfungstag: Die Prüfstelle schickt die Unterlagen zur zentralen Auswertung.',
        'Nach etwa zweieinhalb Wochen: g.a.s.t. übermittelt die Ergebnisse an das BAMF.',
        'Danach: Das BAMF prüft und bestätigt die Ergebnisse. Wie lange das dauert, ist nicht festgelegt.',
        'Zum Schluss: Zertifikate und Ergebnisbögen stehen im Portal der Prüfstellen. Fragen Sie dort nach Ihrem Dokument.',
      ],
    },
    {
      h2: 'DTZ-Ergebnis online ansehen',
      paragraphs: ['Die g.a.s.t. hat ein Portal für Teilnehmende. Dort können Sie laut g.a.s.t. Ihre Daten verwalten und DTZ-Ergebnisse abrufen. Wenn Sie keinen Zugang haben oder dort nichts sehen, hilft Ihnen Ihre Prüfstelle. Geben Sie Ihre Zugangsdaten nur auf der Seite dtz.gast.de ein.'],
      links: [{ label: 'Zum DTZ-Portal der g.a.s.t.', url: 'https://dtz.gast.de/login' }, { label: 'Echtheit eines DTZ-Zertifikats prüfen', url: 'https://dtz.gast.de/portal/certificate/verification-dtz-choice' }],
    },
    {
      h2: 'Zertifikat oder Ergebnisbogen?',
      table: {
        head: ['Gesamtergebnis', 'Das bekommen Sie', 'Was es bedeutet'],
        rows: [
          ['B1', 'DTZ-Zertifikat B1', 'Sprachziel erreicht. Zusammen mit dem Test „Leben in Deutschland“ gibt es das Zertifikat Integrationskurs.'],
          ['A2', 'DTZ-Zertifikat A2', 'Für die Einbürgerung reicht A2 nicht. Sie können den DTZ wiederholen.'],
          ['unter A2', 'DTZ-Ergebnisbogen', 'Kein Zertifikat, aber eine Übersicht Ihrer Ergebnisse.'],
        ],
      },
      links: [{ label: 'Eigene Punkte berechnen: B1 oder A2?', page: 'punkte', hash: 'rechner' }],
    },
    {
      h2: 'Kein B1 oder Zweifel am Ergebnis?',
      list: [
        'Wiederholen: Sie dürfen den DTZ beliebig oft machen, aber immer die ganze Prüfung. Gute Teile aus der letzten Prüfung zählen nicht mehr.',
        'Kosten: Mit Berechtigungsschein zahlt das BAMF in der Regel eine Teilnahme und eine weitere im Wiederholverfahren. Ihre Prüfstelle sagt Ihnen, was für Sie gilt.',
        'Einsicht: Sie können Ihre Unterlagen ansehen. Den Antrag stellen Sie innerhalb von drei Monaten nach dem Ergebnis. Die Bearbeitung kann bis zu acht Wochen dauern.',
        'Einspruch: Sprechen Sie zuerst mit Ihrer Prüfstelle. Der Einspruch muss spätestens drei Monate nach dem Ergebnis da sein. Warten Sie also nicht auf die Einsicht, ohne die Frist zu prüfen.',
      ],
      links: [{ label: 'Lernplan für den nächsten Versuch', page: 'vorbereitung' }],
    },
  ],
  faq: [
    { q: 'Wie lange dauert es, bis das DTZ-Ergebnis kommt?', a: 'In der Regel gehen die Ergebnisse zweieinhalb Wochen nach der Prüfung an das BAMF. Danach prüft das BAMF sie noch. Erst dann bekommt Ihre Prüfstelle die Zertifikate.' },
    { q: 'Ich warte schon lange. Wen soll ich fragen?', a: 'Fragen Sie die Prüfstelle, bei der Sie den DTZ gemacht haben. Sie sieht im Portal, ob Ihr Ergebnis da ist. Halten Sie Name, Geburtsdatum und Prüfungsdatum bereit.' },
    { q: 'Kann ich nur einen Teil der Prüfung wiederholen?', a: 'Nein. Sie machen immer die komplette Prüfung, schriftlich und mündlich. Teilergebnisse werden nicht übernommen.' },
    { q: 'Bis wann muss ich mich für den DTZ anmelden?', a: 'Spätestens 21 Tage vor dem Prüfungstermin. Die Termine 2027 mit Anmeldeschluss stehen in der Tabelle auf dieser Seite.' },
  ],
  sources,
};

export const en: DtzPageCopy = {
  title: 'DTZ Exam Results: When and Where? Plus 2027 Dates',
  description: 'How long do DTZ results take and where can you see them? Certificate or result sheet, appeals, retaking the exam and all DTZ exam dates in 2027.',
  eyebrow: 'DTZ results and dates',
  h1: 'DTZ results: when do they come and where can you see them?',
  answer: 'g.a.s.t. usually sends the DTZ results to BAMF two and a half weeks after the exam. BAMF checks them, and then certificates and result sheets appear in the portal for exam centres. You get your document from the centre where you took the exam. There is no fixed date for the end of the BAMF check.',
  facts: [
    { value: '2.5 weeks', label: 'usually, until the results reach BAMF' },
    { value: 'Exam centre', label: 'gives you the certificate or result sheet' },
    { value: '3 months', label: 'to ask to see your papers or to appeal' },
    { value: '21 days', label: 'before the exam registration closes' },
  ],
  blocks: [
    {
      h2: 'What happens to your exam',
      ordered: true,
      list: [
        'Exam day: the centre sends the papers off for central marking.',
        'After about two and a half weeks: g.a.s.t. passes the results to BAMF.',
        'Then: BAMF checks and confirms the results. There is no fixed time for this.',
        'Finally: certificates and result sheets are in the exam centres’ portal. Ask your centre for your document.',
      ],
    },
    {
      h2: 'See your DTZ result online',
      paragraphs: ['g.a.s.t. runs a portal for participants. According to g.a.s.t. you can manage your data and retrieve DTZ results there. If you have no access or see nothing, your exam centre can help. Enter your login details only on dtz.gast.de.'],
      links: [{ label: 'Go to the g.a.s.t. DTZ portal', url: 'https://dtz.gast.de/login' }, { label: 'Check whether a DTZ certificate is genuine', url: 'https://dtz.gast.de/portal/certificate/verification-dtz-choice' }],
    },
    {
      h2: 'Certificate or result sheet?',
      table: {
        head: ['Overall result', 'What you get', 'What it means'],
        rows: [
          ['B1', 'DTZ certificate B1', 'Language goal reached. Together with the “Leben in Deutschland” test you get the Zertifikat Integrationskurs.'],
          ['A2', 'DTZ certificate A2', 'A2 is not enough for naturalisation. You can retake the DTZ.'],
          ['below A2', 'DTZ result sheet (Ergebnisbogen)', 'No certificate, but an overview of your results.'],
        ],
      },
      links: [{ label: 'Calculate your points: B1 or A2?', page: 'punkte', hash: 'rechner' }],
    },
    {
      h2: 'No B1, or doubts about the result?',
      list: [
        'Retake: you may take the DTZ as often as you like, but always the whole exam. Good parts from last time no longer count.',
        'Costs: with an entitlement certificate (Berechtigungsschein), BAMF usually pays for one exam and one more in the repeat procedure. Your centre can tell you what applies to you.',
        'See your papers: apply within three months of your result. Processing can take up to eight weeks.',
        'Appeal: talk to your exam centre first. The appeal must arrive within three months of the result, so watch this deadline even if you are waiting to see your papers.',
      ],
      links: [{ label: 'Study plan for your next attempt', page: 'vorbereitung' }],
    },
  ],
  faq: [
    { q: 'How long do DTZ results take?', a: 'Results usually go to BAMF two and a half weeks after the exam. BAMF then checks them. Only after that does your exam centre receive the certificates.' },
    { q: 'I have been waiting for a long time. Who can I ask?', a: 'Ask the centre where you took the DTZ. It can see in its portal whether your result is there. Have your name, date of birth and exam date ready.' },
    { q: 'Can I retake only one part of the exam?', a: 'No. You always take the complete exam, written and oral. Partial results are not carried over.' },
    { q: 'When do I have to register for the DTZ?', a: 'At the latest 21 days before the exam. The 2027 dates and deadlines are in the table on this page.' },
  ],
  sources,
};

export const tr: DtzPageCopy = {
  title: 'DTZ Sonuçları: Ne Zaman, Nereden? 2027 Tarihleriyle',
  description: 'DTZ sonucu ne zaman açıklanır, nereden bakılır? Sertifika ya da sonuç belgesi, itiraz, sınav tekrarı ve 2027’deki bütün DTZ sınav tarihleri.',
  eyebrow: 'DTZ sonuçları ve tarihleri',
  h1: 'DTZ sonucu ne zaman gelir, nereden bakılır?',
  answer: 'g.a.s.t., DTZ sonuçlarını genellikle sınavdan iki buçuk hafta sonra BAMF’a gönderir. BAMF sonuçları kontrol eder; ardından sertifikalar ve sonuç belgeleri sınav merkezlerinin portalına yüklenir. Belgenizi sınava girdiğiniz merkezden (Prüfstelle) alırsınız. BAMF kontrolünün bitişi için belirli bir tarih yoktur.',
  facts: [
    { value: '2,5 hafta', label: 'sonuçların BAMF’a gitmesi için olağan süre' },
    { value: 'Prüfstelle', label: 'sertifikayı ya da sonuç belgesini verir' },
    { value: '3 ay', label: 'dosyayı görme başvurusu ve itiraz için süre' },
    { value: '21 gün', label: 'sınavdan önce kayıt kapanır' },
  ],
  blocks: [
    {
      h2: 'Sınavdan sonra ne olur?',
      ordered: true,
      list: [
        'Sınav günü: merkez, kâğıtları merkezî değerlendirmeye gönderir.',
        'Yaklaşık iki buçuk hafta sonra: g.a.s.t. sonuçları BAMF’a iletir.',
        'Ardından: BAMF sonuçları kontrol edip onaylar. Bunun için belirlenmiş bir süre yoktur.',
        'Son adım: sertifikalar ve sonuç belgeleri sınav merkezlerinin portalında olur. Belgenizi merkezinize sorun.',
      ],
    },
    {
      h2: 'DTZ sonucuna internetten bakmak',
      paragraphs: ['g.a.s.t.’ın katılımcılar için bir portalı var. g.a.s.t.’a göre orada bilgilerinizi yönetebilir ve DTZ sonuçlarını görebilirsiniz. Girişiniz yoksa ya da bir şey görünmüyorsa sınav merkeziniz yardımcı olur. Giriş bilgilerinizi yalnızca dtz.gast.de adresinde yazın.'],
      links: [{ label: 'g.a.s.t. DTZ portalına git', url: 'https://dtz.gast.de/login' }, { label: 'DTZ sertifikasının gerçek olup olmadığını kontrol et', url: 'https://dtz.gast.de/portal/certificate/verification-dtz-choice' }],
    },
    {
      h2: 'Sertifika mı, sonuç belgesi mi?',
      table: {
        head: ['Genel sonuç', 'Ne alırsınız?', 'Ne anlama gelir?'],
        rows: [
          ['B1', 'DTZ sertifikası B1', 'Dil hedefine ulaştınız. “Leben in Deutschland” testiyle birlikte Zertifikat Integrationskurs verilir.'],
          ['A2', 'DTZ sertifikası A2', 'Vatandaşlık için A2 yetmez. DTZ’ye yeniden girebilirsiniz.'],
          ['A2 altı', 'Sonuç belgesi (Ergebnisbogen)', 'Sertifika yok, ama sonuçlarınızın dökümünü alırsınız.'],
        ],
      },
      links: [{ label: 'Puanını hesapla: B1 mi, A2 mi?', page: 'punkte', hash: 'rechner' }],
    },
    {
      h2: 'B1 çıkmadı ya da sonuçtan emin değil misiniz?',
      list: [
        'Tekrar: DTZ’ye istediğiniz kadar girebilirsiniz, ama her seferinde sınavın tamamına. Önceki sınavın iyi bölümleri sayılmaz.',
        'Ücret: Berechtigungsschein’ınız varsa BAMF genellikle bir sınavı ve tekrar sürecinde bir sınavı daha öder. Sizin durumunuzu sınav merkezine sorun.',
        'Dosyayı görme: sonuçtan sonraki üç ay içinde başvurun. İşlem sekiz haftaya kadar sürebilir.',
        'İtiraz: önce sınav merkezinizle konuşun. İtiraz, sonuçtan sonra en geç üç ay içinde ulaşmış olmalı. Dosyayı görmeyi beklerken bu süreyi kaçırmayın.',
      ],
      links: [{ label: 'Bir sonraki deneme için çalışma planı', page: 'vorbereitung' }],
    },
  ],
  faq: [
    { q: 'DTZ sonucu kaç haftada gelir?', a: 'Sonuçlar genellikle sınavdan iki buçuk hafta sonra BAMF’a gider. BAMF bunları ayrıca kontrol eder. Sertifikalar ancak ondan sonra sınav merkezine ulaşır.' },
    { q: 'Uzun süredir bekliyorum, kime sormalıyım?', a: 'DTZ’ye girdiğiniz merkeze sorun. Sonucunuzun gelip gelmediğini kendi portalında görür. Adınız, doğum tarihiniz ve sınav tarihiniz yanınızda olsun.' },
    { q: 'Sınavın yalnızca bir bölümünü tekrarlayabilir miyim?', a: 'Hayır. Her zaman yazılı ve sözlü olarak sınavın tamamına girersiniz. Bölüm sonuçları aktarılmaz.' },
    { q: 'DTZ’ye en geç ne zaman kayıt olmalıyım?', a: 'Sınavdan en geç 21 gün önce. 2027 tarihleri ve son kayıt günleri bu sayfadaki tabloda.' },
  ],
  sources,
};

export const ar: DtzPageCopy = {
  title: 'نتائج امتحان DTZ: متى وأين؟ مع مواعيد 2027',
  description: 'كم تستغرق نتائج امتحان DTZ وأين تراها؟ الشهادة أو ورقة النتيجة، الاعتراض، إعادة الامتحان، وكل مواعيد امتحان DTZ في 2027.',
  eyebrow: 'نتائج DTZ ومواعيده',
  h1: 'نتيجة امتحان DTZ: متى تصل وأين تراها؟',
  answer: 'ترسل g.a.s.t. نتائج DTZ عادةً إلى BAMF بعد أسبوعين ونصف من الامتحان. يراجعها BAMF، ثم تظهر الشهادات وأوراق النتائج في بوابة مراكز الامتحان. تستلم وثيقتك من المركز (Prüfstelle) الذي أجريت فيه الامتحان. لا يوجد تاريخ محدد لانتهاء مراجعة BAMF.',
  facts: [
    { value: 'أسبوعان ونصف', label: 'عادةً حتى تصل النتائج إلى BAMF' },
    { value: 'Prüfstelle', label: 'مركز الامتحان يسلّمك الشهادة أو ورقة النتيجة' },
    { value: '3 أشهر', label: 'مهلة طلب الاطلاع على الأوراق والاعتراض' },
    { value: '21 يومًا', label: 'قبل الامتحان يُغلق التسجيل' },
  ],
  blocks: [
    {
      h2: 'ماذا يحدث بعد الامتحان؟',
      ordered: true,
      list: [
        'يوم الامتحان: يرسل المركز الأوراق إلى التصحيح المركزي.',
        'بعد نحو أسبوعين ونصف: ترسل g.a.s.t. النتائج إلى BAMF.',
        'بعد ذلك: يراجع BAMF النتائج ويؤكدها. لا توجد مدة محددة لهذه الخطوة.',
        'أخيرًا: تصبح الشهادات وأوراق النتائج في بوابة مراكز الامتحان. اسأل مركزك عن وثيقتك.',
      ],
    },
    {
      h2: 'رؤية نتيجة DTZ عبر الإنترنت',
      paragraphs: ['لدى g.a.s.t. بوابة للمشاركين. وبحسب g.a.s.t. يمكنك فيها إدارة بياناتك والاطلاع على نتائج DTZ. إذا لم يكن لديك دخول أو لم يظهر شيء، يساعدك مركز الامتحان. لا تكتب بيانات الدخول إلا في موقع dtz.gast.de.'],
      links: [{ label: 'إلى بوابة DTZ لدى g.a.s.t.', url: 'https://dtz.gast.de/login' }, { label: 'التحقق من صحة شهادة DTZ', url: 'https://dtz.gast.de/portal/certificate/verification-dtz-choice' }],
    },
    {
      h2: 'شهادة أم ورقة نتيجة؟',
      table: {
        head: ['النتيجة الكلية', 'ما تحصل عليه', 'ماذا يعني ذلك'],
        rows: [
          ['B1', 'شهادة DTZ بمستوى B1', 'وصلت إلى الهدف اللغوي. ومع اختبار «Leben in Deutschland» تحصل على Zertifikat Integrationskurs.'],
          ['A2', 'شهادة DTZ بمستوى A2', 'لا يكفي A2 للتجنيس. يمكنك إعادة امتحان DTZ.'],
          ['أقل من A2', 'ورقة النتيجة (Ergebnisbogen)', 'لا توجد شهادة، لكنك تحصل على عرض لنتائجك.'],
        ],
      },
      links: [{ label: 'احسب نقاطك: B1 أم A2؟', page: 'punkte', hash: 'rechner' }],
    },
    {
      h2: 'لم تحصل على B1 أو تشك في النتيجة؟',
      list: [
        'الإعادة: يمكنك إجراء DTZ عدد المرات الذي تريده، لكن الامتحان كاملًا في كل مرة. الأجزاء الجيدة من المرة السابقة لا تُحسب.',
        'التكاليف: مع Berechtigungsschein يدفع BAMF عادةً مشاركة واحدة ومشاركة أخرى ضمن إجراء الإعادة. اسأل مركزك عما ينطبق عليك.',
        'الاطلاع على الأوراق: قدّم الطلب خلال ثلاثة أشهر من النتيجة. قد تستغرق المعالجة حتى ثمانية أسابيع.',
        'الاعتراض: تحدث أولًا مع مركز الامتحان. يجب أن يصل الاعتراض خلال ثلاثة أشهر من النتيجة، فلا تفوّت هذه المهلة وأنت تنتظر الاطلاع على الأوراق.',
      ],
      links: [{ label: 'خطة دراسة للمحاولة القادمة', page: 'vorbereitung' }],
    },
  ],
  faq: [
    { q: 'كم تستغرق نتيجة امتحان DTZ؟', a: 'تصل النتائج عادةً إلى BAMF بعد أسبوعين ونصف من الامتحان. ثم يراجعها BAMF. وبعد ذلك فقط يستلم مركز الامتحان الشهادات.' },
    { q: 'أنتظر منذ وقت طويل، من أسأل؟', a: 'اسأل المركز الذي أجريت فيه الامتحان. يمكنه أن يرى في بوابته هل وصلت نتيجتك. جهّز اسمك وتاريخ ميلادك وتاريخ الامتحان.' },
    { q: 'هل يمكنني إعادة جزء واحد فقط؟', a: 'لا. تجري دائمًا الامتحان كاملًا، الكتابي والشفهي. لا تُنقل نتائج الأجزاء.' },
    { q: 'متى يجب أن أسجّل لامتحان DTZ؟', a: 'قبل الامتحان بـ 21 يومًا على الأقل. مواعيد 2027 وآخر أيام التسجيل موجودة في الجدول في هذه الصفحة.' },
  ],
  sources,
};

export const ua: DtzPageCopy = {
  title: 'Результати DTZ: коли і де дивитися? Дати іспиту 2027',
  description: 'Скільки чекати на результати DTZ і де їх подивитися? Сертифікат чи аркуш результатів, апеляція, повторний іспит і всі дати DTZ у 2027 році.',
  eyebrow: 'Результати та дати DTZ',
  h1: 'Результат DTZ: коли він буде і де його подивитися?',
  answer: 'Зазвичай g.a.s.t. надсилає результати DTZ до BAMF через два з половиною тижні після іспиту. BAMF їх перевіряє, а потім сертифікати й аркуші результатів з’являються на порталі екзаменаційних центрів. Документ ви отримуєте в центрі (Prüfstelle), де складали іспит. Точної дати завершення перевірки в BAMF немає.',
  facts: [
    { value: '2,5 тижня', label: 'зазвичай, поки результати надійдуть до BAMF' },
    { value: 'Prüfstelle', label: 'видає сертифікат або аркуш результатів' },
    { value: '3 місяці', label: 'строк для перегляду робіт і апеляції' },
    { value: '21 день', label: 'до іспиту закривається реєстрація' },
  ],
  blocks: [
    {
      h2: 'Що відбувається після іспиту',
      ordered: true,
      list: [
        'День іспиту: центр надсилає роботи на централізовану перевірку.',
        'Приблизно через два з половиною тижні: g.a.s.t. передає результати до BAMF.',
        'Далі: BAMF перевіряє й підтверджує результати. Визначеного строку для цього немає.',
        'Наприкінці: сертифікати й аркуші результатів є на порталі центрів. Запитайте свій документ у центрі.',
      ],
    },
    {
      h2: 'Як подивитися результат DTZ онлайн',
      paragraphs: ['У g.a.s.t. є портал для учасників. За інформацією g.a.s.t., там можна керувати своїми даними й переглядати результати DTZ. Якщо доступу немає або нічого не видно, допоможе ваш екзаменаційний центр. Вводьте дані для входу лише на сайті dtz.gast.de.'],
      links: [{ label: 'До порталу DTZ від g.a.s.t.', url: 'https://dtz.gast.de/login' }, { label: 'Перевірити справжність сертифіката DTZ', url: 'https://dtz.gast.de/portal/certificate/verification-dtz-choice' }],
    },
    {
      h2: 'Сертифікат чи аркуш результатів?',
      table: {
        head: ['Загальний результат', 'Що ви отримаєте', 'Що це означає'],
        rows: [
          ['B1', 'Сертифікат DTZ B1', 'Мовної мети досягнуто. Разом із тестом «Leben in Deutschland» видають Zertifikat Integrationskurs.'],
          ['A2', 'Сертифікат DTZ A2', 'Для громадянства A2 не вистачає. DTZ можна скласти ще раз.'],
          ['нижче A2', 'Аркуш результатів (Ergebnisbogen)', 'Сертифіката немає, але є огляд ваших результатів.'],
        ],
      },
      links: [{ label: 'Порахувати бали: B1 чи A2?', page: 'punkte', hash: 'rechner' }],
    },
    {
      h2: 'Немає B1 або сумніваєтеся в результаті?',
      list: [
        'Повторний іспит: DTZ можна складати скільки завгодно разів, але щоразу повністю. Успішні частини з минулого разу не зараховують.',
        'Вартість: якщо є Berechtigungsschein, BAMF зазвичай оплачує одну спробу й ще одну в межах повторного курсу. Що стосується вас, скаже центр.',
        'Перегляд робіт: подайте заяву протягом трьох місяців після результату. Розгляд може тривати до восьми тижнів.',
        'Апеляція: спершу поговоріть зі своїм центром. Апеляція має надійти щонайпізніше через три місяці після результату, тож не пропустіть строк, поки чекаєте на перегляд робіт.',
      ],
      links: [{ label: 'План навчання для наступної спроби', page: 'vorbereitung' }],
    },
  ],
  faq: [
    { q: 'Скільки чекати на результат DTZ?', a: 'Зазвичай результати надходять до BAMF через два з половиною тижні після іспиту. Потім BAMF їх перевіряє. Лише після цього центр отримує сертифікати.' },
    { q: 'Я вже довго чекаю. Кого запитати?', a: 'Запитайте центр, де ви складали DTZ. На своєму порталі він бачить, чи є ваш результат. Підготуйте ім’я, дату народження та дату іспиту.' },
    { q: 'Чи можна перескласти лише одну частину?', a: 'Ні. Завжди складають увесь іспит, письмовий і усний. Результати окремих частин не переносять.' },
    { q: 'До якого дня треба зареєструватися на DTZ?', a: 'Щонайпізніше за 21 день до іспиту. Дати 2027 року й останні дні реєстрації є в таблиці на цій сторінці.' },
  ],
  sources,
};

export const ru: DtzPageCopy = {
  title: 'Результаты DTZ: когда и где смотреть? Даты 2027',
  description: 'Сколько ждать результаты экзамена DTZ и где их посмотреть? Сертификат или лист результатов, апелляция, пересдача и все даты DTZ в 2027 году.',
  eyebrow: 'Результаты и даты DTZ',
  h1: 'Результат DTZ: когда он придёт и где его посмотреть?',
  answer: 'Обычно g.a.s.t. отправляет результаты DTZ в BAMF через две с половиной недели после экзамена. BAMF их проверяет, а затем сертификаты и листы результатов появляются на портале экзаменационных центров. Документ вы получаете в центре (Prüfstelle), где сдавали экзамен. Точной даты окончания проверки в BAMF нет.',
  facts: [
    { value: '2,5 недели', label: 'обычно, пока результаты придут в BAMF' },
    { value: 'Prüfstelle', label: 'выдаёт сертификат или лист результатов' },
    { value: '3 месяца', label: 'срок для просмотра работ и апелляции' },
    { value: '21 день', label: 'до экзамена закрывается регистрация' },
  ],
  blocks: [
    {
      h2: 'Что происходит после экзамена',
      ordered: true,
      list: [
        'День экзамена: центр отправляет работы на централизованную проверку.',
        'Примерно через две с половиной недели: g.a.s.t. передаёт результаты в BAMF.',
        'Затем: BAMF проверяет и подтверждает результаты. Установленного срока для этого нет.',
        'В конце: сертификаты и листы результатов есть на портале центров. Спросите свой документ в центре.',
      ],
    },
    {
      h2: 'Как посмотреть результат DTZ онлайн',
      paragraphs: ['У g.a.s.t. есть портал для участников. По информации g.a.s.t., там можно управлять своими данными и смотреть результаты DTZ. Если доступа нет или ничего не видно, поможет ваш экзаменационный центр. Вводите данные для входа только на сайте dtz.gast.de.'],
      links: [{ label: 'На портал DTZ от g.a.s.t.', url: 'https://dtz.gast.de/login' }, { label: 'Проверить подлинность сертификата DTZ', url: 'https://dtz.gast.de/portal/certificate/verification-dtz-choice' }],
    },
    {
      h2: 'Сертификат или лист результатов?',
      table: {
        head: ['Общий результат', 'Что вы получите', 'Что это значит'],
        rows: [
          ['B1', 'Сертификат DTZ B1', 'Языковая цель достигнута. Вместе с тестом «Leben in Deutschland» выдают Zertifikat Integrationskurs.'],
          ['A2', 'Сертификат DTZ A2', 'Для гражданства A2 недостаточно. DTZ можно сдать ещё раз.'],
          ['ниже A2', 'Лист результатов (Ergebnisbogen)', 'Сертификата нет, но есть обзор ваших результатов.'],
        ],
      },
      links: [{ label: 'Посчитать баллы: B1 или A2?', page: 'punkte', hash: 'rechner' }],
    },
    {
      h2: 'Нет B1 или сомневаетесь в результате?',
      list: [
        'Пересдача: DTZ можно сдавать сколько угодно раз, но каждый раз полностью. Удачные части с прошлого раза не засчитываются.',
        'Стоимость: если есть Berechtigungsschein, BAMF обычно оплачивает одну попытку и ещё одну в рамках повторного курса. Что касается вас, скажет центр.',
        'Просмотр работ: подайте заявление в течение трёх месяцев после результата. Рассмотрение может занять до восьми недель.',
        'Апелляция: сначала поговорите со своим центром. Апелляция должна поступить не позднее трёх месяцев после результата, поэтому не пропустите срок, пока ждёте просмотра работ.',
      ],
      links: [{ label: 'План подготовки к следующей попытке', page: 'vorbereitung' }],
    },
  ],
  faq: [
    { q: 'Сколько ждать результат DTZ?', a: 'Обычно результаты приходят в BAMF через две с половиной недели после экзамена. Затем BAMF их проверяет. Только после этого центр получает сертификаты.' },
    { q: 'Я уже долго жду. Кого спросить?', a: 'Спросите центр, где вы сдавали DTZ. На своём портале он видит, есть ли ваш результат. Подготовьте имя, дату рождения и дату экзамена.' },
    { q: 'Можно ли пересдать только одну часть?', a: 'Нет. Всегда сдают весь экзамен, письменный и устный. Результаты отдельных частей не переносятся.' },
    { q: 'До какого дня нужно зарегистрироваться на DTZ?', a: 'Не позднее чем за 21 день до экзамена. Даты 2027 года и последние дни регистрации есть в таблице на этой странице.' },
  ],
  sources,
};

export const fa: DtzPageCopy = {
  title: 'نتیجهٔ امتحان DTZ: کی و کجا؟ با تاریخ‌های ‏۲۰۲۷',
  description: 'نتیجهٔ DTZ کی می‌آید و کجا دیده می‌شود؟ مدرک یا برگهٔ نتیجه، اعتراض، تکرار امتحان و همهٔ تاریخ‌های امتحان DTZ در سال ۲۰۲۷.',
  eyebrow: 'نتایج و تاریخ‌های DTZ',
  h1: 'نتیجهٔ DTZ کی می‌آید و کجا می‌توانید آن را ببینید؟',
  answer: 'g.a.s.t. نتایج DTZ را معمولاً دو هفته و نیم بعد از امتحان به BAMF می‌فرستد. BAMF آن‌ها را بررسی می‌کند و بعد مدرک‌ها و برگه‌های نتیجه در پرتال مراکز امتحان قرار می‌گیرد. سند خود را از همان مرکزی (Prüfstelle) می‌گیرید که در آن امتحان داده‌اید. برای پایان بررسی BAMF تاریخ مشخصی وجود ندارد.',
  facts: [
    { value: '۲٫۵ هفته', label: 'معمولاً تا نتایج به BAMF برسد' },
    { value: 'Prüfstelle', label: 'مرکز امتحان مدرک یا برگهٔ نتیجه را می‌دهد' },
    { value: '۳ ماه', label: 'مهلت دیدن برگه‌ها و اعتراض' },
    { value: '۲۱ روز', label: 'پیش از امتحان ثبت‌نام بسته می‌شود' },
  ],
  blocks: [
    {
      h2: 'بعد از امتحان چه می‌شود؟',
      ordered: true,
      list: [
        'روز امتحان: مرکز برگه‌ها را برای تصحیح مرکزی می‌فرستد.',
        'حدود دو هفته و نیم بعد: g.a.s.t. نتایج را به BAMF می‌فرستد.',
        'سپس: BAMF نتایج را بررسی و تأیید می‌کند. برای این مرحله زمان مشخصی تعیین نشده است.',
        'در پایان: مدرک‌ها و برگه‌های نتیجه در پرتال مراکز امتحان است. سند خود را از مرکزتان بپرسید.',
      ],
    },
    {
      h2: 'دیدن نتیجهٔ DTZ به‌صورت آنلاین',
      paragraphs: ['g.a.s.t. یک پرتال برای شرکت‌کنندگان دارد. طبق گفتهٔ g.a.s.t. آنجا می‌توانید اطلاعات خود را مدیریت کنید و نتیجهٔ DTZ را ببینید. اگر دسترسی ندارید یا چیزی دیده نمی‌شود، مرکز امتحان کمک می‌کند. اطلاعات ورود را فقط در سایت dtz.gast.de وارد کنید.'],
      links: [{ label: 'رفتن به پرتال DTZ در g.a.s.t.', url: 'https://dtz.gast.de/login' }, { label: 'بررسی اصل بودن مدرک DTZ', url: 'https://dtz.gast.de/portal/certificate/verification-dtz-choice' }],
    },
    {
      h2: 'مدرک یا برگهٔ نتیجه؟',
      table: {
        head: ['نتیجهٔ کلی', 'چه می‌گیرید', 'یعنی چه'],
        rows: [
          ['B1', 'مدرک DTZ در سطح B1', 'به هدف زبانی رسیده‌اید. همراه با آزمون «Leben in Deutschland» مدرک Zertifikat Integrationskurs را می‌گیرید.'],
          ['A2', 'مدرک DTZ در سطح A2', 'A2 برای تابعیت کافی نیست. می‌توانید DTZ را دوباره بدهید.'],
          ['زیر A2', 'برگهٔ نتیجه (Ergebnisbogen)', 'مدرکی نیست، ولی خلاصهٔ نتایج خود را می‌گیرید.'],
        ],
      },
      links: [{ label: 'امتیازتان را حساب کنید: B1 یا A2؟', page: 'punkte', hash: 'rechner' }],
    },
    {
      h2: 'B1 نشد یا به نتیجه شک دارید؟',
      list: [
        'تکرار: DTZ را هر چند بار که بخواهید می‌توانید بدهید، ولی هر بار کل امتحان را. بخش‌های خوب دفعهٔ قبل حساب نمی‌شود.',
        'هزینه: با Berechtigungsschein معمولاً BAMF یک بار شرکت و یک بار دیگر در روند تکرار را می‌پردازد. مرکز امتحان می‌گوید برای شما چه چیزی صدق می‌کند.',
        'دیدن برگه‌ها: ظرف سه ماه پس از نتیجه درخواست بدهید. رسیدگی ممکن است تا هشت هفته طول بکشد.',
        'اعتراض: اول با مرکز امتحان صحبت کنید. اعتراض باید حداکثر سه ماه پس از نتیجه رسیده باشد؛ پس وقتی منتظر دیدن برگه‌ها هستید این مهلت را از دست ندهید.',
      ],
      links: [{ label: 'برنامهٔ مطالعه برای دفعهٔ بعد', page: 'vorbereitung' }],
    },
  ],
  faq: [
    { q: 'نتیجهٔ DTZ چقدر طول می‌کشد؟', a: 'نتایج معمولاً دو هفته و نیم بعد از امتحان به BAMF می‌رسد. بعد BAMF آن‌ها را بررسی می‌کند. تازه پس از آن مدرک‌ها به مرکز امتحان می‌رسد.' },
    { q: 'مدت زیادی است منتظرم. از چه کسی بپرسم؟', a: 'از مرکزی بپرسید که در آن DTZ داده‌اید. مرکز در پرتال خود می‌بیند که نتیجهٔ شما آمده یا نه. نام، تاریخ تولد و تاریخ امتحان را آماده داشته باشید.' },
    { q: 'می‌توانم فقط یک بخش را دوباره امتحان بدهم؟', a: 'نه. همیشه کل امتحان، کتبی و شفاهی، را می‌دهید. نتیجهٔ بخش‌ها منتقل نمی‌شود.' },
    { q: 'تا کی باید برای DTZ ثبت‌نام کنم؟', a: 'حداکثر تا ۲۱ روز پیش از امتحان. تاریخ‌های ۲۰۲۷ و آخرین روزهای ثبت‌نام در جدول همین صفحه است.' },
  ],
  sources,
};
