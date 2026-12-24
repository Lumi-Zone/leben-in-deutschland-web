import type { DtzHubLang } from './types';
import type { DtzLevel, DtzPart } from '../../utils/dtzScore';

/** Copy of the score calculator on the "punkte" guide. */
export interface DtzCalculatorCopy {
  title: string;
  intro: string;
  parts: Record<DtzPart, string>;
  hoerenLesenHint: string;
  submit: string;
  error: string;
  levels: Record<DtzLevel, string>;
  overall: Record<DtzLevel, string>;
  missing: string;
  newRule: string;
  /** Next step for the part that keeps the visitor from B1. */
  next: Record<DtzPart, string>;
  note: string;
}

export const calculatorCopy: Record<DtzHubLang, DtzCalculatorCopy> = {
  de: {
    title: 'DTZ-Punkterechner: Reicht es für B1?',
    intro: 'Tragen Sie Ihre Punkte aus einem Modelltest oder aus Ihrem Ergebnis ein. Der Rechner benutzt die Regel, die seit 1. November 2026 gilt.',
    parts: { hoerenLesen: 'Hören und Lesen', schreiben: 'Schreiben', sprechen: 'Sprechen' },
    hoerenLesenHint: 'Hören (max. 20) + Lesen (max. 25)',
    submit: 'Ergebnis berechnen',
    error: 'Bitte prüfen Sie dieses Feld. Möglich sind Punkte von 0 bis {max}.',
    levels: { B1: 'B1', A2: 'A2', below: 'unter A2' },
    overall: { B1: 'Gesamtergebnis: B1', A2: 'Gesamtergebnis: A2', below: 'Gesamtergebnis: unter A2 (kein Zertifikat)' },
    missing: 'So viele Punkte fehlen noch bis B1:',
    newRule: 'Bis 31. Oktober 2026 war das noch B1. Heute muss auch der schwächste Teil mindestens A2 erreichen.',
    next: { hoerenLesen: 'Lernplan für Hören und Lesen ansehen', schreiben: 'Brief üben: Beispiele und Leitpunkte', sprechen: 'Sprechen üben: Teil 1, 2 und 3' },
    note: 'Das ist eine Orientierung. Das offizielle Ergebnis stellt g.a.s.t. fest. Ihre Eingaben bleiben auf Ihrem Gerät.',
  },
  en: {
    title: 'DTZ points calculator: is it enough for B1?',
    intro: 'Enter your points from a mock test or from your result. The calculator uses the rule in force since 1 November 2026.',
    parts: { hoerenLesen: 'Listening and reading', schreiben: 'Writing', sprechen: 'Speaking' },
    hoerenLesenHint: 'Listening (max. 20) + reading (max. 25)',
    submit: 'Calculate result',
    error: 'Please check this field. Points from 0 to {max} are possible.',
    levels: { B1: 'B1', A2: 'A2', below: 'below A2' },
    overall: { B1: 'Overall result: B1', A2: 'Overall result: A2', below: 'Overall result: below A2 (no certificate)' },
    missing: 'Points still missing for B1:',
    newRule: 'Until 31 October 2026 this was still B1. Now your weakest part must also reach at least A2.',
    next: { hoerenLesen: 'See the study plan for listening and reading', schreiben: 'Practise the letter: examples and key points', sprechen: 'Practise speaking: parts 1, 2 and 3' },
    note: 'This is a guide only. The official result comes from g.a.s.t. What you enter stays on your device.',
  },
  tr: {
    title: 'DTZ puan hesaplayıcı: B1 için yeterli mi?',
    intro: 'Deneme sınavındaki ya da sonuç belgenizdeki puanları girin. Hesaplayıcı 1 Kasım 2026’dan beri geçerli olan kuralı kullanır.',
    parts: { hoerenLesen: 'Hören und Lesen', schreiben: 'Schreiben', sprechen: 'Sprechen' },
    hoerenLesenHint: 'Dinleme (en fazla 20) + okuma (en fazla 25)',
    submit: 'Sonucu hesapla',
    error: 'Lütfen bu alanı kontrol edin. 0 ile {max} arasında puan girilebilir.',
    levels: { B1: 'B1', A2: 'A2', below: 'A2 altı' },
    overall: { B1: 'Genel sonuç: B1', A2: 'Genel sonuç: A2', below: 'Genel sonuç: A2 altı (sertifika yok)' },
    missing: 'B1 için eksik puanlar:',
    newRule: '31 Ekim 2026’ya kadar bu sonuç B1 sayılıyordu. Artık en zayıf bölüm de en az A2 olmalı.',
    next: { hoerenLesen: 'Dinleme ve okuma için çalışma planına bak', schreiben: 'Mektup çalış: örnekler ve Leitpunkte', sprechen: 'Konuşma çalış: Teil 1, 2 ve 3' },
    note: 'Bu hesap yol göstermek içindir. Resmî sonucu g.a.s.t. belirler. Girdiğiniz puanlar cihazınızda kalır.',
  },
  ar: {
    title: 'حاسبة نقاط DTZ: هل تكفي لمستوى B1؟',
    intro: 'أدخل نقاطك من امتحان تجريبي أو من نتيجتك. تستخدم الحاسبة القاعدة السارية منذ 1 نوفمبر 2026.',
    parts: { hoerenLesen: 'الاستماع والقراءة', schreiben: 'الكتابة', sprechen: 'المحادثة' },
    hoerenLesenHint: 'الاستماع (20 كحد أقصى) + القراءة (25 كحد أقصى)',
    submit: 'احسب النتيجة',
    error: 'يرجى مراجعة هذا الحقل. النقاط الممكنة من 0 إلى {max}.',
    levels: { B1: 'B1', A2: 'A2', below: 'أقل من A2' },
    overall: { B1: 'النتيجة الكلية: B1', A2: 'النتيجة الكلية: A2', below: 'النتيجة الكلية: أقل من A2 (لا توجد شهادة)' },
    missing: 'النقاط الناقصة للوصول إلى B1:',
    newRule: 'حتى 31 أكتوبر 2026 كانت هذه النتيجة B1. أما الآن فيجب أن يصل أضعف جزء أيضًا إلى A2 على الأقل.',
    next: { hoerenLesen: 'خطة الدراسة للاستماع والقراءة', schreiben: 'تدرّب على الرسالة: أمثلة ونقاط المحتوى', sprechen: 'تدرّب على المحادثة: الأجزاء 1 و2 و3' },
    note: 'هذه نتيجة تقديرية. النتيجة الرسمية تصدر عن g.a.s.t. ما تدخله يبقى على جهازك.',
  },
  ua: {
    title: 'Калькулятор балів DTZ: чи вистачить на B1?',
    intro: 'Введіть бали з пробного тесту або зі свого результату. Калькулятор рахує за правилом, чинним з 1 листопада 2026 року.',
    parts: { hoerenLesen: 'Аудіювання і читання', schreiben: 'Письмо', sprechen: 'Говоріння' },
    hoerenLesenHint: 'Аудіювання (макс. 20) + читання (макс. 25)',
    submit: 'Обчислити результат',
    error: 'Перевірте це поле. Можливі бали від 0 до {max}.',
    levels: { B1: 'B1', A2: 'A2', below: 'нижче A2' },
    overall: { B1: 'Загальний результат: B1', A2: 'Загальний результат: A2', below: 'Загальний результат: нижче A2 (без сертифіката)' },
    missing: 'Скільки балів бракує до B1:',
    newRule: 'До 31 жовтня 2026 року це ще був B1. Тепер і найслабша частина має бути щонайменше A2.',
    next: { hoerenLesen: 'План навчання для аудіювання й читання', schreiben: 'Тренувати лист: приклади та пункти', sprechen: 'Тренувати говоріння: частини 1, 2 і 3' },
    note: 'Це лише орієнтир. Офіційний результат визначає g.a.s.t. Введені дані залишаються на вашому пристрої.',
  },
  ru: {
    title: 'Калькулятор баллов DTZ: хватит ли на B1?',
    intro: 'Введите баллы из пробного теста или из своего результата. Калькулятор считает по правилу, действующему с 1 ноября 2026 года.',
    parts: { hoerenLesen: 'Аудирование и чтение', schreiben: 'Письмо', sprechen: 'Устная часть' },
    hoerenLesenHint: 'Аудирование (макс. 20) + чтение (макс. 25)',
    submit: 'Рассчитать результат',
    error: 'Проверьте это поле. Возможны баллы от 0 до {max}.',
    levels: { B1: 'B1', A2: 'A2', below: 'ниже A2' },
    overall: { B1: 'Общий результат: B1', A2: 'Общий результат: A2', below: 'Общий результат: ниже A2 (без сертификата)' },
    missing: 'Сколько баллов не хватает до B1:',
    newRule: 'До 31 октября 2026 года это ещё был B1. Теперь и самая слабая часть должна быть не ниже A2.',
    next: { hoerenLesen: 'План подготовки к аудированию и чтению', schreiben: 'Тренировать письмо: примеры и пункты', sprechen: 'Тренировать устную часть: части 1, 2 и 3' },
    note: 'Это только ориентир. Официальный результат определяет g.a.s.t. Введённые данные остаются на вашем устройстве.',
  },
  fa: {
    title: 'محاسبهٔ امتیاز DTZ: برای B1 کافی است؟',
    intro: 'امتیازهای آزمون تمرینی یا نتیجهٔ خود را وارد کنید. محاسبه بر اساس قاعده‌ای است که از ۱ نوامبر ۲۰۲۶ اعتبار دارد.',
    parts: { hoerenLesen: 'شنیدن و خواندن', schreiben: 'نوشتن', sprechen: 'گفتار' },
    hoerenLesenHint: 'شنیدن (حداکثر 20) + خواندن (حداکثر 25)',
    submit: 'محاسبهٔ نتیجه',
    error: 'لطفاً این بخش را بررسی کنید. امتیاز از 0 تا {max} ممکن است.',
    levels: { B1: 'B1', A2: 'A2', below: 'زیر A2' },
    overall: { B1: 'نتیجهٔ کلی: B1', A2: 'نتیجهٔ کلی: A2', below: 'نتیجهٔ کلی: زیر A2 (بدون مدرک)' },
    missing: 'امتیازی که تا B1 کم دارید:',
    newRule: 'تا ۳۱ اکتبر ۲۰۲۶ این نتیجه هنوز B1 بود. حالا ضعیف‌ترین بخش هم باید دست‌کم A2 باشد.',
    next: { hoerenLesen: 'برنامهٔ مطالعه برای شنیدن و خواندن', schreiben: 'تمرین نامه: نمونه‌ها و نکته‌ها', sprechen: 'تمرین گفتار: بخش‌های ۱، ۲ و ۳' },
    note: 'این فقط یک راهنماست. نتیجهٔ رسمی را g.a.s.t. اعلام می‌کند. آنچه وارد می‌کنید روی دستگاه شما می‌ماند.',
  },
};
