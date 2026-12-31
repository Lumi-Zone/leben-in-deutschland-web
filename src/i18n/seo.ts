import type { SupportedLang } from '../types/language';

interface SearchCopy {
  catalog: string;
  description: string;
  source: string;
  independence: string;
}

export const searchCopy: Record<SupportedLang, SearchCopy> = {
  de: { catalog: 'Einbürgerungstest Fragenkatalog: alle 300 Fragen mit Antworten', description: 'Der komplette Fragenkatalog zum Einbürgerungstest: alle 300 Fragen mit Antworten online oder als PDF, dazu die 10 Fragen für dein Bundesland. Kostenlos.', source: 'Offizieller Fragenkatalog (BAMF)', independence: 'Unabhängiges Lernangebot, keine BAMF-Website. Übersetzungen sind Lernhilfen; die Prüfung findet auf Deutsch statt.' },
  en: { catalog: 'All 300 Leben in Deutschland test questions in English', description: 'Practise all 300 Leben in Deutschland and German citizenship test questions for free, with English translations and answers. Then add the 10 questions for your federal state.', source: 'Official question catalogue (BAMF)', independence: 'Independent study resource, not a BAMF website. Translations are study aids; the exam is in German.' },
  tr: { catalog: '300 vatandaşlık sorusu ve cevapları Türkçe', description: 'Almanya vatandaşlık sınavının 300 genel sorusunu cevaplarıyla ücretsiz çalış. Ardından kendi eyaletinin 10 ek sorusunu seç.', source: 'Resmî soru kataloğu (BAMF)', independence: 'Bağımsız bir öğrenme platformudur, BAMF sitesi değildir. Çeviriler öğrenmeye yardımcıdır; sınav Almanca yapılır.' },
  ar: { catalog: 'أسئلة الامتحان السياسي في ألمانيا مع الحل والشرح بالعربية', description: 'تدرّب على 300 سؤال عام و10 أسئلة لولايتك من اختبار التجنيس وLeben in Deutschland. اقرأ السؤال بالألمانية وترجمته وشرح الإجابة بالعربية مجانًا.', source: 'كتالوج الأسئلة الرسمي (BAMF)', independence: 'منصة تعليمية مستقلة وليست موقعًا تابعًا لـBAMF. الترجمات للمساعدة على التعلّم؛ يُجرى الامتحان بالألمانية.' },
  ua: { catalog: 'Leben in Deutschland — 300 запитань із поясненнями українською', description: 'Вивчайте 300 загальних запитань тесту на громадянство Німеччини та 10 запитань своєї землі. Німецький текст, переклад, відповіді й пояснення українською.', source: 'Офіційний каталог запитань (BAMF)', independence: 'Незалежний навчальний ресурс, не сайт BAMF. Переклади допомагають у навчанні; іспит проводиться німецькою.' },
  ru: { catalog: 'Leben in Deutschland — 300 вопросов с объяснениями на русском', description: 'Разберите 300 общих вопросов теста на гражданство Германии и 10 вопросов своей земли. Немецкий текст, перевод, ответы и объяснения на русском языке.', source: 'Официальный каталог вопросов (BAMF)', independence: 'Независимый учебный ресурс, не сайт BAMF. Переводы помогают в обучении; экзамен проводится на немецком.' },
  pl: { catalog: 'Leben in Deutschland po polsku – 300 pytań z wyjaśnieniami', description: 'Ćwicz za darmo 300 pytań ogólnych i 10 pytań o swój land. Tekst niemiecki, polskie tłumaczenie i wyjaśnienie każdej odpowiedzi.', source: 'Oficjalny katalog pytań (BAMF)', independence: 'Niezależna platforma edukacyjna, nie strona BAMF. Tłumaczenia pomagają w nauce; egzamin odbywa się po niemiecku.' },
  fa: { catalog: '۳۰۰ سؤال آزمون شهروندی آلمان با پاسخ تشریحی فارسی', description: '۳۰۰ سؤال عمومی و ۱۰ سؤال ایالت خود را برای آزمون تابعیت آلمان رایگان تمرین کنید. متن آلمانی، ترجمه و دلیل پاسخ درست را به فارسی و دری بخوانید.', source: 'فهرست رسمی سؤالات (BAMF)', independence: 'منبع آموزشی مستقل است و وب‌سایت BAMF نیست. ترجمه‌ها کمک‌آموزشی هستند؛ آزمون به زبان آلمانی برگزار می‌شود.' },
  ps: { catalog: 'Leben in Deutschland – ۳۰۰ پوښتنې له پښتو تشریح سره', description: '۳۰۰ عمومي او د خپل ایالت ۱۰ پوښتنې وړیا تمرین کړئ. د جرمني متن تر څنګ پښتو ژباړه او د سم ځواب دلیل ولولئ.', source: 'د پوښتنو رسمي لړلیک (BAMF)', independence: 'دا یوه خپلواکه زده‌کړیزه سرچینه ده، د BAMF وېب‌پاڼه نه ده. ژباړې د زده‌کړې مرسته ده؛ ازموینه په آلماني ژبه ده.' },
  ro: { catalog: 'Leben in Deutschland – 300 de întrebări explicate în română', description: 'Exersează gratuit 300 de întrebări generale și 10 despre landul tău. Citește textul german, traducerea și explicațiile în română.', source: 'Catalogul oficial de întrebări (BAMF)', independence: 'Resursă de studiu independentă, nu un site BAMF. Traducerile ajută la învățare; examenul se desfășoară în germană.' },
  it: { catalog: 'Leben in Deutschland – 300 domande spiegate in italiano', description: 'Studia gratis le 300 domande generali e le 10 del tuo Land. Leggi il testo tedesco, la traduzione e la spiegazione in italiano.', source: 'Catalogo ufficiale delle domande (BAMF)', independence: 'Risorsa didattica indipendente, non un sito BAMF. Le traduzioni aiutano lo studio; l’esame si svolge in tedesco.' },
  es: { catalog: 'Leben in Deutschland – 300 preguntas explicadas en español', description: 'Practica gratis las 300 preguntas generales y las 10 de tu estado. Lee el texto alemán y consulta la traducción y la explicación en español.', source: 'Catálogo oficial de preguntas (BAMF)', independence: 'Recurso educativo independiente, no es una web del BAMF. Las traducciones ayudan a estudiar; el examen se realiza en alemán.' },
};

/** Home pages introduce preparation; catalogues focus on questions and answers. */
export const homeSearchCopy: Partial<Record<SupportedLang, { title: string; description: string }>> = {
  tr: {
    title: 'Leben in Deutschland testi Türkçe | Ücretsiz online hazırlık',
    description: 'Leben in Deutschland ve Almanya vatandaşlık testine Türkçe çeviriler, ücretsiz soru alıştırmaları ve deneme sınavıyla hazırlan. Gerçek sınav Almanca yapılır.',
  },
  pl: {
    title: 'Leben in Deutschland po polsku – test na obywatelstwo Niemiec',
    description: 'Przygotuj się do egzaminu po niemiecku. Skorzystaj z wyjaśnień po polsku, pobierz dwujęzyczny PDF i rozwiąż bezpłatny test próbny z 33 pytaniami.',
  },
  ro: {
    title: 'Leben in Deutschland în română – test de cetățenie germană',
    description: 'Pregătește-te pentru examenul în germană cu explicații în română. Descarcă PDF-ul bilingv și încearcă gratuit o simulare cu 33 de întrebări.',
  },
  it: {
    title: 'Leben in Deutschland in italiano – test di cittadinanza',
    description: 'Preparati all’esame in tedesco con le spiegazioni in italiano. Scarica il PDF bilingue e fai una simulazione gratuita di 33 domande.',
  },
  es: {
    title: 'Leben in Deutschland en español – examen de nacionalidad',
    description: 'Prepara el examen en alemán con explicaciones en español. Descarga el PDF bilingüe y haz un simulacro gratuito de 33 preguntas.',
  },
  ps: {
    title: 'Leben in Deutschland په پښتو – د جرمني تابعیت ازموینه',
    description: 'د جرمني ژبې ازموینې ته په پښتو تشریحاتو چمتو شئ. دوه ژبی PDF ډاونلوډ کړئ او د ۳۳ پوښتنو وړیا تمریني ازموینه وکړئ.',
  },
  ru: {
    title: 'Leben in Deutschland на русском | Подготовка к тесту',
    description: 'Готовьтесь к тесту Leben in Deutschland бесплатно: перевод и объяснения на русском, PDF и пробный экзамен. Настоящий экзамен проводится на немецком.',
  },
  ua: {
    title: 'Leben in Deutschland українською | Підготовка до тесту',
    description: 'Готуйтеся до тесту Leben in Deutschland безкоштовно: переклад і пояснення українською, PDF та пробний іспит. Справжній іспит складають німецькою.',
  },
};

export { BAMF_QUESTION_CATALOG as QUESTION_SOURCE_URL } from '../data/seoLandingContent';

/** The exam name people search for in each language; used as the title suffix of question pages. */
export const testNames: Record<SupportedLang, string> = {
  de: 'Einbürgerungstest 2027',
  en: 'Leben in Deutschland test 2027',
  tr: 'Leben in Deutschland testi 2027',
  ar: 'الامتحان السياسي في ألمانيا 2027',
  ua: 'Тест Leben in Deutschland 2027',
  ru: 'Тест Leben in Deutschland 2027',
  pl: 'Test na obywatelstwo Niemiec 2027',
  fa: 'آزمون شهروندی آلمان ۲۰۲۷',
  ps: 'د آلمان د تابعیت ازموینه ۲۰۲۷',
  ro: 'Testul de cetățenie germană 2027',
  it: 'Test di cittadinanza tedesca 2027',
  es: 'Examen de ciudadanía alemana 2027',
};

interface StateCopy {
  title: string;
  description: string;
  heading: string;
}

/** `{state}` is replaced with the state's display name for the language. */
export const stateCopy: Record<SupportedLang, StateCopy> = {
  de: { title: 'Leben in Deutschland Test {state}: 10 Fragen und Antworten (PDF)', description: 'Fragenkatalog {state}: alle 10 Landesfragen für den Einbürgerungstest und den Test „Leben in Deutschland“ mit Antworten, online und als PDF.', heading: 'Einbürgerungstest {state}: 10 Fragen mit Antworten' },
  en: { title: '{state} questions | German citizenship test 2027', description: 'The 10 official {state} state questions with answers for the Leben in Deutschland and German citizenship test. Practise online for free.', heading: '{state}: the 10 state questions' },
  tr: { title: '{state} eyalet soruları | Almanya vatandaşlık testi 2027', description: '{state} için 10 resmî eyalet sorusu ve cevapları: Leben in Deutschland ve vatandaşlık testine ücretsiz online hazırlan.', heading: '{state} eyalet soruları' },
  ar: { title: 'أسئلة ولاية {state} | اختبار التجنيس الألماني 2027', description: 'الأسئلة الرسمية العشرة لولاية {state} مع الإجابات لاختبار Leben in Deutschland واختبار التجنيس. تدرّب مجانًا عبر الإنترنت.', heading: 'أسئلة ولاية {state}' },
  ua: { title: 'Запитання землі {state} | Тест на громадянство 2027', description: '10 офіційних запитань землі {state} з відповідями для тесту Leben in Deutschland і тесту на громадянство Німеччини. Безкоштовна практика онлайн.', heading: 'Запитання землі {state}' },
  ru: { title: 'Вопросы земли {state} | Тест на гражданство 2027', description: '10 официальных вопросов земли {state} с ответами для теста Leben in Deutschland и теста на гражданство Германии. Бесплатная практика онлайн.', heading: 'Вопросы земли {state}' },
  pl: { title: 'Pytania dla landu {state} | Test na obywatelstwo 2027', description: '10 oficjalnych pytań dla landu {state} z odpowiedziami do testu Leben in Deutschland i testu na obywatelstwo Niemiec. Ćwicz bezpłatnie online.', heading: 'Pytania dla landu {state}' },
  fa: { title: 'سوالات ایالت {state} | آزمون شهروندی آلمان ۲۰۲۷', description: '۱۰ سوال رسمی ایالت {state} با پاسخ برای آزمون Leben in Deutschland و آزمون تابعیت آلمان (Einbürgerungstest). رایگان و آنلاین تمرین کنید.', heading: 'سوالات ایالت {state}' },
  ps: { title: 'د {state} ایالت پوښتنې | د آلمان د تابعیت ازموینه ۲۰۲۷', description: 'د {state} ایالت ۱۰ رسمي پوښتنې له ځوابونو سره، د Leben in Deutschland او د آلمان د تابعیت ازموینې (Einbürgerungstest) لپاره. وړیا آنلاین تمرین وکړئ.', heading: 'د {state} ایالت پوښتنې' },
  ro: { title: 'Întrebările landului {state} | Test cetățenie 2027', description: 'Cele 10 întrebări oficiale pentru landul {state}, cu răspunsuri, pentru testul Leben in Deutschland și testul de cetățenie germană. Exersează gratuit online.', heading: 'Întrebările landului {state}' },
  it: { title: 'Domande del Land {state} | Test di cittadinanza 2027', description: 'Le 10 domande ufficiali del Land {state} con le risposte per il test Leben in Deutschland e il test di cittadinanza tedesca. Esercitati gratis online.', heading: 'Domande del Land {state}' },
  es: { title: 'Preguntas de {state} | Examen de ciudadanía 2027', description: 'Las 10 preguntas oficiales del estado federado de {state} con respuestas para el test Leben in Deutschland y el examen de ciudadanía alemana. Practica gratis online.', heading: 'Preguntas del estado de {state}' },
};

export function fillState(template: string, stateName: string): string {
  return template.replace('{state}', stateName);
}
