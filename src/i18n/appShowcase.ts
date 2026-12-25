import type { SupportedLang } from '../types/language';

interface Card { title: string; text: string }

export interface AppShowcaseCopy {
  title: string;
  text: string;
  language: Card;
  exam: Card;
  states: Card;
  stats: Card;
  dark: Card;
}

/** Home page section that shows the Leben in Deutschland app. */
export const appShowcaseCopy: Record<SupportedLang, AppShowcaseCopy> = {
  de: {
    title: 'Alles für den Test in einer App',
    text: 'Lerne unterwegs, auch wenn du nur fünf Minuten Zeit hast.',
    language: { title: 'Lies jede Frage in deiner Sprache', text: 'Die Frage bleibt auf Deutsch wie im echten Test. Die Übersetzung steht direkt darunter, in 13 Sprachen.' },
    exam: { title: 'Übe wie im echten Test', text: '33 Fragen in 60 Minuten. Mit 17 richtigen Antworten bestehst du.' },
    states: { title: 'Fragen für dein Bundesland', text: 'Wähle dein Land und lerne die 10 passenden Fragen.' },
    stats: { title: 'Sieh, was noch fehlt', text: 'Jede Frage auf einen Blick: richtig, falsch oder offen.' },
    dark: { title: 'Lerne auch am Abend', text: 'Der Dunkelmodus ist angenehm für die Augen.' },
  },
  en: {
    title: 'Everything for the test in one app',
    text: 'Study on the go, even if you only have five minutes.',
    language: { title: 'Read every question in your language', text: 'The question stays in German, as in the real test. The translation is right below it, in 13 languages.' },
    exam: { title: 'Practise like the real test', text: '33 questions in 60 minutes. You pass with 17 correct answers.' },
    states: { title: 'Questions for your state', text: 'Choose your state and learn its 10 questions.' },
    stats: { title: 'See what is still missing', text: 'Every question at a glance: right, wrong or open.' },
    dark: { title: 'Study in the evening too', text: 'Dark mode is easy on your eyes.' },
  },
  tr: {
    title: 'Sınav için gereken her şey tek uygulamada',
    text: 'Yalnızca beş dakikan olsa bile istediğin yerde çalış.',
    language: { title: 'Her soruyu kendi dilinde oku', text: 'Soru, gerçek sınavdaki gibi Almanca kalır. Çevirisi hemen altında, 13 dilde.' },
    exam: { title: 'Gerçek sınavdaki gibi dene', text: '60 dakikada 33 soru. 17 doğru cevapla geçersin.' },
    states: { title: 'Eyaletinin soruları', text: 'Eyaletini seç, ona ait 10 soruyu çalış.' },
    stats: { title: 'Eksiklerini gör', text: 'Tüm sorular bir bakışta: doğru, yanlış veya boş.' },
    dark: { title: 'Akşamları da çalış', text: 'Karanlık mod gözlerini yormaz.' },
  },
  ar: {
    title: 'كل ما تحتاجه للاختبار في تطبيق واحد',
    text: 'تعلّم أينما كنت، حتى لو كان لديك خمس دقائق فقط.',
    language: { title: 'اقرأ كل سؤال بلغتك', text: 'يبقى السؤال بالألمانية كما في الاختبار الحقيقي، والترجمة تحته مباشرة بـ 13 لغة.' },
    exam: { title: 'تدرّب كما في الاختبار الحقيقي', text: '33 سؤالًا في 60 دقيقة. تنجح بـ 17 إجابة صحيحة.' },
    states: { title: 'أسئلة ولايتك', text: 'اختر ولايتك وتعلّم أسئلتها العشرة.' },
    stats: { title: 'اعرف ما ينقصك', text: 'كل الأسئلة في نظرة واحدة: صحيح أو خطأ أو بلا إجابة.' },
    dark: { title: 'تعلّم في المساء أيضًا', text: 'الوضع الداكن مريح للعينين.' },
  },
  ua: {
    title: 'Усе для тесту в одному застосунку',
    text: 'Навчайся будь-де, навіть якщо маєш лише п’ять хвилин.',
    language: { title: 'Читай кожне питання своєю мовою', text: 'Питання залишається німецькою, як на справжньому тесті. Переклад одразу під ним, 13 мовами.' },
    exam: { title: 'Тренуйся, як на справжньому тесті', text: '33 питання за 60 хвилин. Щоб скласти, потрібно 17 правильних відповідей.' },
    states: { title: 'Питання для твоєї землі', text: 'Обери свою федеральну землю та вивчи її 10 питань.' },
    stats: { title: 'Дивись, що ще треба вивчити', text: 'Усі питання перед очима: правильні, неправильні та без відповіді.' },
    dark: { title: 'Навчайся і ввечері', text: 'Темний режим не втомлює очі.' },
  },
  ru: {
    title: 'Всё для теста в одном приложении',
    text: 'Учись где угодно, даже если есть всего пять минут.',
    language: { title: 'Читай каждый вопрос на своём языке', text: 'Вопрос остаётся на немецком, как на настоящем тесте. Перевод сразу под ним, на 13 языках.' },
    exam: { title: 'Тренируйся, как на настоящем тесте', text: '33 вопроса за 60 минут. Для сдачи нужно 17 правильных ответов.' },
    states: { title: 'Вопросы для твоей земли', text: 'Выбери свою федеральную землю и выучи её 10 вопросов.' },
    stats: { title: 'Смотри, что ещё осталось', text: 'Все вопросы перед глазами: верные, неверные и без ответа.' },
    dark: { title: 'Учись и вечером', text: 'Тёмный режим не утомляет глаза.' },
  },
  pl: {
    title: 'Wszystko do testu w jednej aplikacji',
    text: 'Ucz się wszędzie, nawet jeśli masz tylko pięć minut.',
    language: { title: 'Czytaj każde pytanie w swoim języku', text: 'Pytanie pozostaje po niemiecku, jak na prawdziwym teście. Tłumaczenie jest tuż pod nim, w 13 językach.' },
    exam: { title: 'Ćwicz jak na prawdziwym teście', text: '33 pytania w 60 minut. Zdajesz z 17 poprawnymi odpowiedziami.' },
    states: { title: 'Pytania dla twojego landu', text: 'Wybierz swój land i naucz się jego 10 pytań.' },
    stats: { title: 'Zobacz, czego jeszcze brakuje', text: 'Wszystkie pytania naraz: dobrze, źle lub bez odpowiedzi.' },
    dark: { title: 'Ucz się też wieczorem', text: 'Tryb ciemny nie męczy oczu.' },
  },
  fa: {
    title: 'همه چیز برای آزمون در یک اپلیکیشن',
    text: 'هر جا هستی یاد بگیر، حتی اگر فقط پنج دقیقه وقت داری.',
    language: { title: 'هر سؤال را به زبان خودت بخوان', text: 'سؤال مثل آزمون واقعی به آلمانی می‌ماند. ترجمه درست زیر آن است، به ۱۳ زبان.' },
    exam: { title: 'مثل آزمون واقعی تمرین کن', text: '۳۳ سؤال در ۶۰ دقیقه. با ۱۷ پاسخ درست قبول می‌شوی.' },
    states: { title: 'سؤال‌های ایالت تو', text: 'ایالت خودت را انتخاب کن و ۱۰ سؤال آن را یاد بگیر.' },
    stats: { title: 'ببین چه چیزی باقی مانده', text: 'همه سؤال‌ها در یک نگاه: درست، غلط یا بی‌پاسخ.' },
    dark: { title: 'شب‌ها هم یاد بگیر', text: 'حالت تاریک چشم را خسته نمی‌کند.' },
  },
  ps: {
    title: 'د ازموینې لپاره هر څه په یوه اپلیکیشن کې',
    text: 'هر ځای زده کړه وکړئ، حتی که یوازې پنځه دقیقې وخت لرئ.',
    language: { title: 'هره پوښتنه په خپله ژبه ولولئ', text: 'پوښتنه د اصلي ازموینې په څېر په الماني پاتې کېږي. ژباړه یې سمدستي لاندې ده، په ۱۳ ژبو.' },
    exam: { title: 'د اصلي ازموینې په څېر تمرین وکړئ', text: '۳۳ پوښتنې په ۶۰ دقیقو کې. په ۱۷ سمو ځوابونو بریالي کېږئ.' },
    states: { title: 'ستاسو د ایالت پوښتنې', text: 'خپل ایالت وټاکئ او د هغه ۱۰ پوښتنې زده کړئ.' },
    stats: { title: 'وګورئ چې څه پاتې دي', text: 'ټولې پوښتنې په یوه نظر: سمې، ناسمې یا بې ځوابه.' },
    dark: { title: 'د شپې هم زده کړه وکړئ', text: 'تیاره حالت سترګې نه ستړې کوي.' },
  },
  ro: {
    title: 'Tot ce îți trebuie pentru test, într-o aplicație',
    text: 'Învață oriunde, chiar dacă ai doar cinci minute.',
    language: { title: 'Citește fiecare întrebare în limba ta', text: 'Întrebarea rămâne în germană, ca la testul real. Traducerea este chiar sub ea, în 13 limbi.' },
    exam: { title: 'Exersează ca la testul real', text: '33 de întrebări în 60 de minute. Treci cu 17 răspunsuri corecte.' },
    states: { title: 'Întrebări pentru landul tău', text: 'Alege landul tău și învață cele 10 întrebări ale lui.' },
    stats: { title: 'Vezi ce mai ai de învățat', text: 'Toate întrebările dintr-o privire: corecte, greșite sau fără răspuns.' },
    dark: { title: 'Învață și seara', text: 'Modul întunecat nu obosește ochii.' },
  },
  it: {
    title: 'Tutto per il test in una sola app',
    text: 'Studia dove vuoi, anche se hai solo cinque minuti.',
    language: { title: 'Leggi ogni domanda nella tua lingua', text: 'La domanda resta in tedesco, come nel test vero. La traduzione è subito sotto, in 13 lingue.' },
    exam: { title: 'Esercitati come nel test vero', text: '33 domande in 60 minuti. Superi il test con 17 risposte corrette.' },
    states: { title: 'Domande per il tuo Land', text: 'Scegli il tuo Land e impara le sue 10 domande.' },
    stats: { title: 'Vedi che cosa manca ancora', text: 'Tutte le domande a colpo d’occhio: giuste, sbagliate o senza risposta.' },
    dark: { title: 'Studia anche di sera', text: 'La modalità scura non stanca gli occhi.' },
  },
  es: {
    title: 'Todo para el test en una sola app',
    text: 'Estudia donde quieras, aunque solo tengas cinco minutos.',
    language: { title: 'Lee cada pregunta en tu idioma', text: 'La pregunta sigue en alemán, como en el test real. La traducción está justo debajo, en 13 idiomas.' },
    exam: { title: 'Practica como en el test real', text: '33 preguntas en 60 minutos. Apruebas con 17 respuestas correctas.' },
    states: { title: 'Preguntas de tu estado', text: 'Elige tu estado federado y aprende sus 10 preguntas.' },
    stats: { title: 'Mira lo que aún te falta', text: 'Todas las preguntas de un vistazo: correctas, incorrectas o sin responder.' },
    dark: { title: 'Estudia también por la noche', text: 'El modo oscuro no cansa la vista.' },
  },
};
