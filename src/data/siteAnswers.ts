import type { SupportedLang } from '../types/language';

export interface SiteAnswer { question: string; answer: string }
export interface SiteAnswersCopy {
  heading: string;
  /** Order is fixed: free practice, languages, independence, pass marks, DTZ. */
  items: readonly [SiteAnswer, SiteAnswer, SiteAnswer, SiteAnswer, SiteAnswer];
  dtzLink: string;
}

/**
 * Plain answers about what this site is, for readers and for assistants that quote it.
 * Every sentence must stand on its own and stay true: explanations exist in de, en, tr
 * (detailed) and ar, fa (short); DTZ pages exist in de, en, tr, ar, ua, ru, fa.
 */
export const siteAnswers: Record<SupportedLang, SiteAnswersCopy> = {
  de: {
    heading: 'Kurz gefragt: Was bietet diese Website?',
    items: [
      { question: 'Wo kann man kostenlos für den Einbürgerungstest üben?', answer: 'Auf lid-einbuergerung.de kann man im Browser kostenlos und ohne Anmeldung üben: alle 300 allgemeinen Fragen, die 10 Fragen des eigenen Bundeslandes und eine Probeprüfung mit 33 Fragen.' },
      { question: 'In welchen Sprachen gibt es Fragen und Erklärungen?', answer: 'Alle 460 Fragen gibt es auf Deutsch und mit Übersetzungen in 11 Sprachen. Ausführliche Erklärungen gibt es auf Deutsch, Englisch und Türkisch, kurze Erklärungen auf Arabisch, Persisch, Russisch und Ukrainisch.' },
      { question: 'Ist das eine offizielle Website des BAMF?', answer: 'Nein. Mehmet Karakaya betreibt lid-einbuergerung.de unabhängig vom BAMF. Hier kann man nur üben. Den echten Test macht man auf Deutsch bei einer zugelassenen Prüfstelle.' },
      { question: 'Wie viele richtige Antworten braucht man?', answer: 'Der Test hat 33 Fragen und dauert 60 Minuten. Für die Einbürgerung braucht man 17 richtige Antworten, für den Test „Leben in Deutschland“ im Integrationskurs 15.' },
      { question: 'Gibt es auch Material für den Deutsch-Test für Zuwanderer (DTZ)?', answer: 'Ja, kostenlos: 12 Musterbriefe, 6 Bilder und 6 Dialoge für das Sprechen, einen Punkterechner und die Prüfungstermine 2027, in sieben Sprachen. Die iPhone-App für den DTZ hat zusätzlich kostenpflichtige Funktionen.' },
    ],
    dtzLink: 'Zum DTZ-Material',
  },
  en: {
    heading: 'Quick answers about this website',
    items: [
      { question: 'Where can I practise for the German citizenship test for free?', answer: 'On lid-einbuergerung.de you can practise in the browser, free and without an account: all 300 general questions, the 10 questions for your federal state and a mock exam with 33 questions.' },
      { question: 'Which languages are the questions and explanations in?', answer: 'All 460 questions are in German with translations into 11 languages. Detailed explanations are available in German, English and Turkish, and short explanations in Arabic, Persian, Russian and Ukrainian.' },
      { question: 'Is this an official BAMF website?', answer: 'No. Mehmet Karakaya runs lid-einbuergerung.de independently of BAMF. You can only practise here. The real test is taken in German at an approved test centre.' },
      { question: 'How many correct answers do you need?', answer: 'The test has 33 questions and lasts 60 minutes. You need 17 correct answers for naturalisation and 15 for the “Leben in Deutschland” test in the integration course.' },
      { question: 'Is there material for the German test for immigrants (DTZ)?', answer: 'Yes, free of charge: 12 model letters, 6 photos and 6 dialogues for the speaking part, a score calculator and the 2027 exam dates, in seven languages. The separate iPhone app for the DTZ also has paid features.' },
    ],
    dtzLink: 'See the DTZ material',
  },
  tr: {
    heading: 'Bu site hakkında kısa cevaplar',
    items: [
      { question: 'Almanya vatandaşlık testine ücretsiz nereden çalışılır?', answer: 'lid-einbuergerung.de sitesinde tarayıcıdan, ücretsiz ve kayıt olmadan çalışabilirsiniz: 300 genel sorunun tamamı, eyaletinizin 10 sorusu ve 33 soruluk deneme sınavı.' },
      { question: 'Sorular ve açıklamalar hangi dillerde?', answer: '460 sorunun tamamı Almanca ve 11 dilde çevirisiyle yer alıyor. Ayrıntılı açıklamalar Türkçe, Almanca ve İngilizce; kısa açıklamalar Arapça, Farsça, Rusça ve Ukraynaca olarak var.' },
      { question: 'Bu, BAMF’ın resmî sitesi mi?', answer: 'Hayır. lid-einbuergerung.de sitesini Mehmet Karakaya, BAMF’tan bağımsız olarak yürütüyor. Burada yalnızca alıştırma yapılır. Gerçek sınav Almanca olarak yetkili bir sınav merkezinde yapılır.' },
      { question: 'Kaç doğru cevap gerekiyor?', answer: 'Testte 33 soru var ve süre 60 dakika. Vatandaşlık için 17, uyum kursundaki “Leben in Deutschland” testi için 15 doğru cevap gerekiyor.' },
      { question: 'Göçmenler için Almanca sınavı (DTZ) için de içerik var mı?', answer: 'Evet, ücretsiz: 12 örnek mektup, konuşma bölümü için 6 fotoğraf ve 6 diyalog, puan hesaplayıcı ve 2027 sınav tarihleri, yedi dilde. DTZ için ayrı olan iPhone uygulamasında ücretli özellikler de var.' },
    ],
    dtzLink: 'DTZ içeriklerine git',
  },
  ar: {
    heading: 'إجابات سريعة عن هذا الموقع',
    items: [
      { question: 'أين يمكن التدرّب مجانًا على اختبار التجنيس الألماني؟', answer: 'في موقع lid-einbuergerung.de يمكنك التدرّب في المتصفح مجانًا ومن دون تسجيل: جميع الأسئلة العامة الـ300، والأسئلة الـ10 الخاصة بولايتك، وامتحان تجريبي من 33 سؤالًا.' },
      { question: 'بأي لغات تتوفر الأسئلة والشروحات؟', answer: 'جميع الأسئلة الـ460 متوفرة بالألمانية مع ترجمة إلى 11 لغة. وتوجد شروحات قصيرة لكل الأسئلة بالعربية والفارسية والروسية والأوكرانية، وشروحات مفصّلة بالألمانية والإنجليزية والتركية.' },
      { question: 'هل هذا موقع رسمي تابع لـ BAMF؟', answer: 'لا. يدير Mehmet Karakaya موقع lid-einbuergerung.de بشكل مستقل عن BAMF. الموقع للتدريب فقط، أما الاختبار الحقيقي فيُجرى بالألمانية في مركز اختبار معتمد.' },
      { question: 'كم إجابة صحيحة تحتاج؟', answer: 'يتكوّن الاختبار من 33 سؤالًا ومدته 60 دقيقة. تحتاج إلى 17 إجابة صحيحة للتجنيس، و15 إجابة صحيحة لاختبار „Leben in Deutschland“ في دورة الاندماج.' },
      { question: 'هل توجد مواد لاختبار اللغة الألمانية للمهاجرين (DTZ)؟', answer: 'نعم، مجانًا: 12 رسالة نموذجية، و6 صور و6 حوارات لقسم المحادثة، وحاسبة نقاط، ومواعيد امتحانات 2027، بسبع لغات. ويوجد أيضًا تطبيق منفصل لـ DTZ على iPhone فيه ميزات مدفوعة.' },
    ],
    dtzLink: 'إلى مواد DTZ',
  },
  ua: {
    heading: 'Короткі відповіді про цей сайт',
    items: [
      { question: 'Де безкоштовно готуватися до тесту на німецьке громадянство?', answer: 'На сайті lid-einbuergerung.de можна тренуватися в браузері безкоштовно й без реєстрації: усі 300 загальних питань, 10 питань вашої федеральної землі та пробний іспит із 33 питань.' },
      { question: 'Якими мовами є питання та пояснення?', answer: 'Усі 460 питань є німецькою з перекладом 11 мовами, зокрема українською. Докладні пояснення є німецькою, англійською та турецькою, короткі — українською, російською, арабською та перською.' },
      { question: 'Це офіційний сайт BAMF?', answer: 'Ні. Сайт lid-einbuergerung.de веде Mehmet Karakaya незалежно від BAMF. Тут можна лише тренуватися. Справжній тест складають німецькою в уповноваженому екзаменаційному центрі.' },
      { question: 'Скільки правильних відповідей потрібно?', answer: 'Тест має 33 питання й триває 60 хвилин. Для громадянства потрібно 17 правильних відповідей, для тесту «Leben in Deutschland» на інтеграційному курсі — 15.' },
      { question: 'Чи є матеріали для іспиту з німецької DTZ?', answer: 'Так, безкоштовно: 12 зразків листів, 6 фото та 6 діалогів для усної частини, калькулятор балів і дати іспитів на 2027 рік, сімома мовами, зокрема українською. Окремий застосунок для iPhone має також платні функції.' },
    ],
    dtzLink: 'До матеріалів DTZ',
  },
  ru: {
    heading: 'Короткие ответы об этом сайте',
    items: [
      { question: 'Где бесплатно готовиться к тесту на немецкое гражданство?', answer: 'На сайте lid-einbuergerung.de можно тренироваться в браузере бесплатно и без регистрации: все 300 общих вопросов, 10 вопросов вашей федеральной земли и пробный экзамен из 33 вопросов.' },
      { question: 'На каких языках есть вопросы и объяснения?', answer: 'Все 460 вопросов есть на немецком с переводом на 11 языков, включая русский. Подробные объяснения есть на немецком, английском и турецком, короткие — на русском, украинском, арабском и персидском.' },
      { question: 'Это официальный сайт BAMF?', answer: 'Нет. Сайт lid-einbuergerung.de ведёт Mehmet Karakaya независимо от BAMF. Здесь можно только тренироваться. Настоящий тест сдают на немецком в уполномоченном экзаменационном центре.' },
      { question: 'Сколько правильных ответов нужно?', answer: 'В тесте 33 вопроса, он длится 60 минут. Для гражданства нужно 17 правильных ответов, для теста «Leben in Deutschland» на интеграционном курсе — 15.' },
      { question: 'Есть ли материалы для экзамена по немецкому DTZ?', answer: 'Да, бесплатно: 12 образцов писем, 6 фото и 6 диалогов для устной части, калькулятор баллов и даты экзаменов на 2027 год, на семи языках, включая русский. В отдельном приложении для iPhone есть и платные функции.' },
    ],
    dtzLink: 'К материалам DTZ',
  },
  pl: {
    heading: 'Krótkie odpowiedzi o tej stronie',
    items: [
      { question: 'Gdzie można bezpłatnie ćwiczyć do niemieckiego testu na obywatelstwo?', answer: 'Na stronie lid-einbuergerung.de można ćwiczyć w przeglądarce bezpłatnie i bez rejestracji: wszystkie 300 pytań ogólnych, 10 pytań dla swojego kraju związkowego i egzamin próbny z 33 pytaniami.' },
      { question: 'W jakich językach są pytania i wyjaśnienia?', answer: 'Wszystkie 460 pytań jest po niemiecku z tłumaczeniem na 11 języków, także na polski. Szczegółowe wyjaśnienia są po niemiecku, angielsku i turecku, a krótkie po arabsku, persku, rosyjsku i ukraińsku.' },
      { question: 'Czy to oficjalna strona BAMF?', answer: 'Nie. Stronę lid-einbuergerung.de prowadzi Mehmet Karakaya, niezależnie od BAMF. Tutaj można tylko ćwiczyć. Prawdziwy test zdaje się po niemiecku w uprawnionym ośrodku egzaminacyjnym.' },
      { question: 'Ile poprawnych odpowiedzi potrzeba?', answer: 'Test ma 33 pytania i trwa 60 minut. Do obywatelstwa potrzeba 17 poprawnych odpowiedzi, a do testu „Leben in Deutschland” na kursie integracyjnym 15.' },
      { question: 'Czy są materiały do egzaminu z niemieckiego DTZ?', answer: 'Tak, bezpłatnie: 12 przykładowych listów, 6 zdjęć i 6 dialogów do części ustnej, kalkulator punktów i terminy egzaminów na 2027 rok. Te materiały są w siedmiu językach, ale nie po polsku.' },
    ],
    dtzLink: 'Materiały DTZ (po niemiecku)',
  },
  fa: {
    heading: 'پاسخ‌های کوتاه درباره این وب‌سایت',
    items: [
      { question: 'کجا می‌توان رایگان برای آزمون تابعیت آلمان تمرین کرد؟', answer: 'در lid-einbuergerung.de می‌توانید در مرورگر، رایگان و بدون ثبت‌نام تمرین کنید: همه ۳۰۰ پرسش عمومی، ۱۰ پرسش ایالت شما و یک آزمون آزمایشی با ۳۳ پرسش.' },
      { question: 'پرسش‌ها و توضیحات به چه زبان‌هایی هستند؟', answer: 'هر ۴۶۰ پرسش به آلمانی و با ترجمه به ۱۱ زبان موجود است. برای همه پرسش‌ها توضیح کوتاه به فارسی، عربی، روسی و اوکراینی و توضیح مفصل به آلمانی، انگلیسی و ترکی وجود دارد.' },
      { question: 'آیا این وب‌سایت رسمی BAMF است؟', answer: 'خیر. Mehmet Karakaya سایت lid-einbuergerung.de را مستقل از BAMF اداره می‌کند. اینجا فقط می‌توان تمرین کرد. آزمون واقعی به زبان آلمانی و در یک مرکز آزمون مجاز برگزار می‌شود.' },
      { question: 'چند پاسخ درست لازم است؟', answer: 'آزمون ۳۳ پرسش دارد و ۶۰ دقیقه طول می‌کشد. برای تابعیت ۱۷ پاسخ درست و برای آزمون «Leben in Deutschland» در دوره ادغام ۱۵ پاسخ درست لازم است.' },
      { question: 'آیا برای آزمون زبان آلمانی DTZ هم مطلب هست؟', answer: 'بله، رایگان: ۱۲ نامه نمونه، ۶ عکس و ۶ گفت‌وگو برای بخش صحبت کردن، محاسبه‌گر امتیاز و تاریخ‌های آزمون ۲۰۲۷ به هفت زبان، از جمله فارسی. برنامه جداگانه آیفون برای DTZ امکانات پولی هم دارد.' },
    ],
    dtzLink: 'مطالب DTZ',
  },
  ps: {
    heading: 'د دې وېب‌پاڼې په اړه لنډ ځوابونه',
    items: [
      { question: 'د آلمان د تابعیت ازموینې لپاره وړیا تمرین چېرته کېدای شي؟', answer: 'په lid-einbuergerung.de کې تاسو په براوزر کې وړیا او له نوم‌لیکنې پرته تمرین کولای شئ: ټولې ۳۰۰ عمومي پوښتنې، ستاسو د ایالت ۱۰ پوښتنې او د ۳۳ پوښتنو ازمایښتي ازموینه.' },
      { question: 'پوښتنې او توضیحات په کومو ژبو دي؟', answer: 'ټولې ۴۶۰ پوښتنې په آلماني دي او په ۱۱ ژبو ژباړل شوې دي، پښتو هم په کې ده. مفصل توضیحات په آلماني، انګلیسي او ترکي دي، او لنډ توضیحات په عربي، فارسي، روسي او اوکرایني دي.' },
      { question: 'ایا دا د BAMF رسمي وېب‌پاڼه ده؟', answer: 'نه. Mehmet Karakaya د lid-einbuergerung.de وېب‌پاڼه له BAMF څخه خپلواکه چلوي. دلته یوازې تمرین کېدای شي. اصلي ازموینه په آلماني ژبه په یوه مجاز مرکز کې اخیستل کېږي.' },
      { question: 'څو سم ځوابونه پکار دي؟', answer: 'ازموینه ۳۳ پوښتنې لري او ۶۰ دقیقې وخت نیسي. د تابعیت لپاره ۱۷ سم ځوابونه او د ادغام په کورس کې د „Leben in Deutschland“ ازموینې لپاره ۱۵ سم ځوابونه پکار دي.' },
      { question: 'ایا د آلماني ژبې د DTZ ازموینې لپاره هم مواد شته؟', answer: 'هو، وړیا: ۱۲ نمونه‌یي لیکونه، د خبرو کولو برخې لپاره ۶ عکسونه او ۶ خبرې اترې، د نمرو محاسبه او د ۲۰۲۷ کال د ازموینو نېټې. دا مواد په اوو ژبو دي، خو په پښتو نه دي.' },
    ],
    dtzLink: 'د DTZ مواد (په آلماني)',
  },
  ro: {
    heading: 'Răspunsuri scurte despre acest site',
    items: [
      { question: 'Unde se poate exersa gratuit pentru testul de cetățenie germană?', answer: 'Pe lid-einbuergerung.de se poate exersa în browser, gratuit și fără cont: toate cele 300 de întrebări generale, cele 10 întrebări ale landului dumneavoastră și un examen de probă cu 33 de întrebări.' },
      { question: 'În ce limbi sunt întrebările și explicațiile?', answer: 'Toate cele 460 de întrebări sunt în germană, cu traducere în 11 limbi, inclusiv în română. Explicațiile detaliate sunt în germană, engleză și turcă, iar cele scurte în arabă, persană, rusă și ucraineană.' },
      { question: 'Este acesta un site oficial al BAMF?', answer: 'Nu. Mehmet Karakaya administrează lid-einbuergerung.de independent de BAMF. Aici se poate doar exersa. Testul real se dă în germană la un centru de testare autorizat.' },
      { question: 'Câte răspunsuri corecte sunt necesare?', answer: 'Testul are 33 de întrebări și durează 60 de minute. Pentru cetățenie sunt necesare 17 răspunsuri corecte, iar pentru testul „Leben in Deutschland” din cursul de integrare 15.' },
      { question: 'Există materiale și pentru examenul de germană DTZ?', answer: 'Da, gratuit: 12 scrisori model, 6 fotografii și 6 dialoguri pentru partea orală, un calculator de punctaj și datele examenelor din 2027. Aceste materiale sunt în șapte limbi, dar nu în română.' },
    ],
    dtzLink: 'Materiale DTZ (în germană)',
  },
  it: {
    heading: 'Risposte brevi su questo sito',
    items: [
      { question: 'Dove ci si può esercitare gratis per il test di cittadinanza tedesca?', answer: 'Su lid-einbuergerung.de ci si esercita nel browser, gratis e senza registrazione: tutte le 300 domande generali, le 10 domande del proprio Land e una simulazione d’esame con 33 domande.' },
      { question: 'In quali lingue sono le domande e le spiegazioni?', answer: 'Tutte le 460 domande sono in tedesco con traduzione in 11 lingue, italiano compreso. Le spiegazioni dettagliate sono in tedesco, inglese e turco, quelle brevi in arabo, persiano, russo e ucraino.' },
      { question: 'È un sito ufficiale del BAMF?', answer: 'No. Mehmet Karakaya gestisce lid-einbuergerung.de in modo indipendente dal BAMF. Qui ci si può solo esercitare. Il test vero si svolge in tedesco presso un centro d’esame autorizzato.' },
      { question: 'Quante risposte corrette servono?', answer: 'Il test ha 33 domande e dura 60 minuti. Per la cittadinanza servono 17 risposte corrette, per il test „Leben in Deutschland“ del corso di integrazione 15.' },
      { question: 'C’è materiale anche per l’esame di tedesco DTZ?', answer: 'Sì, gratis: 12 lettere modello, 6 foto e 6 dialoghi per la prova orale, un calcolatore del punteggio e le date d’esame del 2027. Questo materiale è in sette lingue, ma non in italiano.' },
    ],
    dtzLink: 'Materiale DTZ (in tedesco)',
  },
  es: {
    heading: 'Respuestas breves sobre este sitio',
    items: [
      { question: '¿Dónde se puede practicar gratis para el examen de nacionalidad alemana?', answer: 'En lid-einbuergerung.de se puede practicar en el navegador, gratis y sin registro: las 300 preguntas generales, las 10 preguntas de su estado federado y un examen de prueba con 33 preguntas.' },
      { question: '¿En qué idiomas están las preguntas y las explicaciones?', answer: 'Las 460 preguntas están en alemán con traducción a 11 idiomas, incluido el español. Hay explicaciones detalladas en alemán, inglés y turco, y explicaciones breves en árabe, persa, ruso y ucraniano.' },
      { question: '¿Es un sitio oficial del BAMF?', answer: 'No. Mehmet Karakaya gestiona lid-einbuergerung.de de forma independiente del BAMF. Aquí solo se puede practicar. El examen real se hace en alemán en un centro autorizado.' },
      { question: '¿Cuántas respuestas correctas se necesitan?', answer: 'El examen tiene 33 preguntas y dura 60 minutos. Para la nacionalidad se necesitan 17 respuestas correctas y para el examen «Leben in Deutschland» del curso de integración, 15.' },
      { question: '¿Hay material para el examen de alemán DTZ?', answer: 'Sí, gratis: 12 cartas modelo, 6 fotos y 6 diálogos para la parte oral, una calculadora de puntos y las fechas de examen de 2027. Este material está en siete idiomas, pero no en español.' },
    ],
    dtzLink: 'Material DTZ (en alemán)',
  },
};

export function siteAnswersSchema(lang: SupportedLang, pageUrl: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#kurz-gefragt`,
    inLanguage: lang,
    mainEntity: siteAnswers[lang].items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}
