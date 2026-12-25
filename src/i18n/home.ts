import type { SupportedLang } from '../types/language';

export interface HomeCopy {
  trust: { free: string; noAccount: string };
  /** Labels next to the numbers 300, 16, 12 and 33. */
  stats: { questions: string; states: string; languages: string; exam: string };
  dtz: {
    /** Short line under the hero buttons that jumps to the DTZ app section. */
    hint: string;
    title: string;
    text: string;
    points: readonly [string, string, string];
    /** Price and platform. The app is iPhone-only, so every language says so. */
    meta: string;
    guide: string;
    qr: string;
    badgeAlt: string;
    /** Alt texts: daily plan, graded letter, speaking exam. */
    screens: readonly [string, string, string];
  };
}

/** Home page copy that used to fall back to English outside German and Turkish. */
export const homeCopy: Record<SupportedLang, HomeCopy> = {
  de: {
    trust: { free: 'Kostenlos online lernen', noAccount: 'Ohne Anmeldung' },
    stats: { questions: 'offizielle BAMF-Fragen', states: 'Bundesländer mit je 10 Fragen', languages: 'Sprachen', exam: 'Fragen pro Probeprüfung' },
    dtz: {
      hint: 'Du brauchst auch B1? Übe mit der DTZ-App',
      title: 'Für die Einbürgerung brauchst du auch B1',
      text: 'Mit dieser App übst du für den Deutsch-Test für Zuwanderer (DTZ). Er ist der übliche Weg zum B1-Nachweis.',
      points: ['10 Modelltests im Prüfungsformat', 'Brief fotografieren und nach den 4 DTZ-Kriterien bewerten lassen', 'Mündliche Prüfung mit einer KI-Prüferin üben'],
      meta: 'Kostenlos laden, mit In-App-Käufen. Bisher nur für iPhone.',
      guide: 'Zum kostenlosen DTZ-B1-Ratgeber',
      qr: 'Mit dem iPhone scannen',
      badgeAlt: 'Laden im App Store',
      screens: ['Tagesplan bis zur DTZ-Prüfung', 'Bewerteter Brief mit 16 von 20 Punkten, Niveau B1', 'Sprechen Teil 2: Bild beschreiben mit der KI-Prüferin'],
    },
  },
  en: {
    trust: { free: 'Free online practice', noAccount: 'No account needed' },
    stats: { questions: 'official BAMF questions', states: 'federal states, 10 questions each', languages: 'languages', exam: 'questions per practice exam' },
    dtz: {
      hint: 'Need B1 too? Practise with the DTZ app',
      title: 'Citizenship also needs German at B1',
      text: 'This app prepares you for the DTZ, the German test for immigrants. It is the usual way to prove B1.',
      points: ['10 mock tests in the exam format', 'Take a photo of your letter and get it scored on the 4 DTZ criteria', 'Practise the speaking exam with an AI examiner'],
      meta: 'Free to download, with in-app purchases. iPhone only so far.',
      guide: 'Read the free DTZ B1 guide',
      qr: 'Scan with your iPhone',
      badgeAlt: 'Download on the App Store',
      screens: ['Daily plan up to the DTZ exam', 'Graded letter with 16 of 20 points, level B1', 'Speaking part 2: describing a picture with the AI examiner'],
    },
  },
  tr: {
    trust: { free: 'Ücretsiz çevrimiçi öğren', noAccount: 'Kayıt gerektirmez' },
    stats: { questions: 'resmî BAMF sorusu', states: 'eyalet, her biri için 10 soru', languages: 'dil', exam: 'soruluk deneme sınavı' },
    dtz: {
      hint: 'B1 de mi lazım? DTZ uygulamasıyla çalış',
      title: 'Vatandaşlık için B1 Almanca da gerekir',
      text: 'Bu uygulama seni göçmenler için Almanca sınavı DTZ’ye hazırlar. B1 belgesinin en yaygın yolu bu sınavdır.',
      points: ['Sınav formatında 10 deneme sınavı', 'Mektubunun fotoğrafını çek, 4 DTZ kriterine göre puanlansın', 'Yapay zekâ sınav görevlisiyle konuşma sınavına çalış'],
      meta: 'Ücretsiz indirilir, uygulama içi satın alma vardır. Şimdilik yalnızca iPhone için.',
      guide: 'Ücretsiz DTZ B1 rehberine git',
      qr: 'iPhone ile tara',
      badgeAlt: 'App Store’dan indirin',
      screens: ['DTZ sınavına kadar günlük plan', '20 üzerinden 16 puan alan mektup, B1 seviyesi', 'Sprechen Teil 2: yapay zekâ sınav görevlisiyle resim anlatma'],
    },
  },
  ar: {
    trust: { free: 'تدريب مجاني عبر الإنترنت', noAccount: 'بدون تسجيل' },
    stats: { questions: 'سؤال رسمي من BAMF', states: 'ولاية، لكل منها 10 أسئلة', languages: 'لغة', exam: 'سؤالًا في كل اختبار تجريبي' },
    dtz: {
      hint: 'تحتاج أيضًا إلى B1؟ تدرّب مع تطبيق DTZ',
      title: 'التجنيس يتطلب أيضًا اللغة الألمانية بمستوى B1',
      text: 'يساعدك هذا التطبيق على الاستعداد لامتحان DTZ، وهو الطريق المعتاد لإثبات مستوى B1.',
      points: ['10 نماذج امتحانات بشكل الامتحان الحقيقي', 'صوّر رسالتك واحصل على تقييم حسب معايير DTZ الأربعة', 'تدرّب على المحادثة مع ممتحنة ذكية'],
      meta: 'التنزيل مجاني مع عمليات شراء داخل التطبيق. متاح حاليًا لأجهزة iPhone فقط.',
      guide: 'دليل DTZ B1 المجاني',
      qr: 'امسح الرمز بهاتف iPhone',
      badgeAlt: 'Download on the App Store',
      screens: ['خطة يومية حتى امتحان DTZ', 'رسالة مُقيَّمة بـ 16 من 20 نقطة، مستوى B1', 'المحادثة الجزء 2: وصف صورة مع الممتحنة الذكية'],
    },
  },
  ua: {
    trust: { free: 'Безкоштовно онлайн', noAccount: 'Без реєстрації' },
    stats: { questions: 'офіційних питань BAMF', states: 'земель, по 10 питань', languages: 'мов', exam: 'питання у пробному іспиті' },
    dtz: {
      hint: 'Потрібен ще й B1? Готуйтеся із застосунком DTZ',
      title: 'Для громадянства потрібна також німецька B1',
      text: 'Застосунок готує до DTZ, іспиту з німецької для мігрантів. Це звичайний шлях до сертифіката B1.',
      points: ['10 пробних тестів у форматі іспиту', 'Сфотографуйте лист і отримайте оцінку за 4 критеріями DTZ', 'Тренуйте усний іспит з AI-екзаменаторкою'],
      meta: 'Завантаження безкоштовне, є вбудовані покупки. Поки що лише для iPhone.',
      guide: 'Безкоштовний посібник DTZ B1',
      qr: 'Скануйте за допомогою iPhone',
      badgeAlt: 'Download on the App Store',
      screens: ['Щоденний план до іспиту DTZ', 'Оцінений лист: 16 з 20 балів, рівень B1', 'Говоріння, частина 2: опис фото з AI-екзаменаторкою'],
    },
  },
  ru: {
    trust: { free: 'Бесплатно онлайн', noAccount: 'Без регистрации' },
    stats: { questions: 'официальных вопросов BAMF', states: 'земель, по 10 вопросов', languages: 'языков', exam: 'вопроса в пробном экзамене' },
    dtz: {
      hint: 'Нужен ещё и B1? Готовьтесь с приложением DTZ',
      title: 'Для гражданства нужен и немецкий B1',
      text: 'Приложение готовит к DTZ, экзамену по немецкому для мигрантов. Это обычный путь к сертификату B1.',
      points: ['10 пробных тестов в формате экзамена', 'Сфотографируйте письмо и получите оценку по 4 критериям DTZ', 'Тренируйте устный экзамен с AI-экзаменатором'],
      meta: 'Скачать бесплатно, есть встроенные покупки. Пока только для iPhone.',
      guide: 'Бесплатное руководство DTZ B1',
      qr: 'Отсканируйте с iPhone',
      badgeAlt: 'Загрузите в App Store',
      screens: ['Ежедневный план до экзамена DTZ', 'Оценённое письмо: 16 из 20 баллов, уровень B1', 'Устная часть 2: описание фото с AI-экзаменатором'],
    },
  },
  pl: {
    trust: { free: 'Bezpłatna nauka online', noAccount: 'Bez rejestracji' },
    stats: { questions: 'oficjalnych pytań BAMF', states: 'landów, po 10 pytań', languages: 'języków', exam: 'pytania w egzaminie próbnym' },
    dtz: {
      hint: 'Potrzebujesz też B1? Ćwicz z aplikacją DTZ',
      title: 'Do obywatelstwa potrzebny jest też niemiecki B1',
      text: 'Ta aplikacja przygotowuje do DTZ, egzaminu z niemieckiego dla imigrantów. To typowa droga do certyfikatu B1.',
      points: ['10 testów próbnych w formacie egzaminu', 'Zrób zdjęcie listu i otrzymaj ocenę według 4 kryteriów DTZ', 'Ćwicz egzamin ustny z egzaminatorką AI'],
      meta: 'Pobranie bezpłatne, z zakupami w aplikacji. Na razie tylko na iPhone’a.',
      guide: 'Bezpłatny poradnik DTZ B1 (po angielsku)',
      qr: 'Zeskanuj iPhone’em',
      badgeAlt: 'Download on the App Store',
      screens: ['Plan dnia aż do egzaminu DTZ', 'Oceniony list: 16 z 20 punktów, poziom B1', 'Część ustna 2: opis zdjęcia z egzaminatorką AI'],
    },
  },
  fa: {
    trust: { free: 'تمرین آنلاین رایگان', noAccount: 'بدون ثبت‌نام' },
    stats: { questions: 'سؤال رسمی BAMF', states: 'ایالت، هر کدام ۱۰ سؤال', languages: 'زبان', exam: 'سؤال در هر آزمون آزمایشی' },
    dtz: {
      hint: 'مدرک B1 هم لازم دارید؟ با اپ DTZ تمرین کنید',
      title: 'برای تابعیت، زبان آلمانی B1 هم لازم است',
      text: 'این اپ شما را برای DTZ، امتحان آلمانی مهاجران، آماده می‌کند. این امتحان راه معمول گرفتن مدرک B1 است.',
      points: ['۱۰ آزمون آزمایشی در قالب امتحان', 'از نامه‌تان عکس بگیرید و بر اساس ۴ معیار DTZ نمره بگیرید', 'امتحان شفاهی را با ممتحن هوش مصنوعی تمرین کنید'],
      meta: 'دانلود رایگان با خرید درون‌برنامه‌ای. فعلاً فقط برای iPhone.',
      guide: 'راهنمای رایگان DTZ B1',
      qr: 'با iPhone اسکن کنید',
      badgeAlt: 'Download on the App Store',
      screens: ['برنامهٔ روزانه تا امتحان DTZ', 'نامهٔ ارزیابی‌شده با ۱۶ از ۲۰ امتیاز، سطح B1', 'گفتار بخش ۲: توصیف عکس با ممتحن هوش مصنوعی'],
    },
  },
  ps: {
    trust: { free: 'وړیا آنلاین تمرین', noAccount: 'له نوم لیکنې پرته' },
    stats: { questions: 'د BAMF رسمي پوښتنې', states: 'ایالتونه، هر یو ۱۰ پوښتنې', languages: 'ژبې', exam: 'پوښتنې په هره ازمایښتي ازموینه کې' },
    dtz: {
      hint: 'B1 هم ته اړتیا لرئ؟ د DTZ اپلیکیشن سره تمرین وکړئ',
      title: 'د تابعیت لپاره د B1 کچې الماني هم پکار ده',
      text: 'دا اپلیکیشن تاسو د DTZ لپاره چمتو کوي، چې د کډوالو لپاره د الماني ژبې ازموینه ده. دا د B1 سند معمولي لار ده.',
      points: ['۱۰ ازمایښتي ازموینې د اصلي ازموینې په بڼه', 'د خپل لیک عکس واخلئ او د DTZ د ۴ معیارونو له مخې نمرې ترلاسه کړئ', 'شفاهي ازموینه د AI ازموینکي سره تمرین کړئ'],
      meta: 'ډاونلوډ وړیا دی، په اپلیکیشن کې پېرود شته. اوس یوازې د iPhone لپاره.',
      guide: 'د DTZ B1 وړیا لارښود (په انګلیسي)',
      qr: 'د iPhone سره سکین کړئ',
      badgeAlt: 'Download on the App Store',
      screens: ['د DTZ ازموینې پورې ورځنی پلان', 'ارزول شوی لیک: له ۲۰ څخه ۱۶ نمرې، کچه B1', 'خبرې کول ۲ برخه: د AI ازموینکي سره د عکس تشریح'],
    },
  },
  ro: {
    trust: { free: 'Exersezi gratuit online', noAccount: 'Fără cont' },
    stats: { questions: 'de întrebări oficiale BAMF', states: 'landuri, câte 10 întrebări', languages: 'limbi', exam: 'de întrebări pe examen de probă' },
    dtz: {
      hint: 'Ai nevoie și de B1? Exersează cu aplicația DTZ',
      title: 'Pentru cetățenie ai nevoie și de germană B1',
      text: 'Aplicația te pregătește pentru DTZ, testul de germană pentru imigranți. Este calea obișnuită spre certificatul B1.',
      points: ['10 teste model în formatul examenului', 'Fotografiază scrisoarea și primești nota după cele 4 criterii DTZ', 'Exersează proba orală cu o examinatoare AI'],
      meta: 'Descărcare gratuită, cu achiziții în aplicație. Deocamdată doar pentru iPhone.',
      guide: 'Ghidul gratuit DTZ B1 (în engleză)',
      qr: 'Scanează cu iPhone-ul',
      badgeAlt: 'Download on the App Store',
      screens: ['Plan zilnic până la examenul DTZ', 'Scrisoare evaluată: 16 din 20 de puncte, nivel B1', 'Vorbire partea 2: descrierea unei imagini cu examinatoarea AI'],
    },
  },
  it: {
    trust: { free: 'Esercizi online gratuiti', noAccount: 'Senza registrazione' },
    stats: { questions: 'domande ufficiali BAMF', states: 'Länder, 10 domande ciascuno', languages: 'lingue', exam: 'domande per ogni simulazione' },
    dtz: {
      hint: 'Ti serve anche il B1? Esercitati con l’app DTZ',
      title: 'Per la cittadinanza serve anche il tedesco B1',
      text: 'Questa app ti prepara al DTZ, il test di tedesco per immigrati. È la via più comune per ottenere il certificato B1.',
      points: ['10 simulazioni nel formato d’esame', 'Fotografa la tua lettera e ricevi un voto secondo i 4 criteri DTZ', 'Esercitati all’esame orale con un’esaminatrice AI'],
      meta: 'Download gratuito, con acquisti in-app. Per ora solo per iPhone.',
      guide: 'Guida gratuita al DTZ B1 (in inglese)',
      qr: 'Scansiona con l’iPhone',
      badgeAlt: 'Download on the App Store',
      screens: ['Piano giornaliero fino all’esame DTZ', 'Lettera valutata: 16 punti su 20, livello B1', 'Orale parte 2: descrivere una foto con l’esaminatrice AI'],
    },
  },
  es: {
    trust: { free: 'Práctica online gratis', noAccount: 'Sin registro' },
    stats: { questions: 'preguntas oficiales del BAMF', states: 'estados, 10 preguntas cada uno', languages: 'idiomas', exam: 'preguntas por simulacro' },
    dtz: {
      hint: '¿También necesitas el B1? Practica con la app DTZ',
      title: 'Para la nacionalidad también necesitas alemán B1',
      text: 'Esta app te prepara para el DTZ, el examen de alemán para inmigrantes. Es la vía habitual para acreditar el B1.',
      points: ['10 simulacros con el formato del examen', 'Haz una foto de tu carta y recibe una nota según los 4 criterios del DTZ', 'Practica el examen oral con una examinadora de IA'],
      meta: 'Descarga gratuita, con compras dentro de la app. Por ahora solo para iPhone.',
      guide: 'Guía gratuita del DTZ B1 (en inglés)',
      qr: 'Escanea con tu iPhone',
      badgeAlt: 'Download on the App Store',
      screens: ['Plan diario hasta el examen DTZ', 'Carta evaluada: 16 de 20 puntos, nivel B1', 'Oral parte 2: describir una foto con la examinadora de IA'],
    },
  },
};
