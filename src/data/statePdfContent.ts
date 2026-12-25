import type { SupportedLang } from '../types/language';

interface StatePdfCopy {
  /** `{state}` is replaced with the state's display name. */
  heading: string;
  text: string;
  download: string;
}

/** Download box on the state pages. The files are in German, so every other language says so. */
export const statePdfContent: Record<SupportedLang, StatePdfCopy> = {
  de: { heading: 'Fragenkatalog {state} als PDF', text: 'Alle 10 Landesfragen mit markierten Antworten und Bildern auf einer A4-Seite. Kostenlos und ohne Anmeldung.', download: 'PDF herunterladen' },
  en: { heading: '{state} questions as a PDF', text: 'All 10 state questions in German with the correct answers marked, on one A4 page. Free, no account needed.', download: 'Download PDF' },
  tr: { heading: '{state} soruları PDF olarak', text: '10 eyalet sorusunun tamamı Almanca, doğru cevapları işaretli ve tek A4 sayfada. Ücretsiz, kayıt gerekmez.', download: 'PDF indir' },
  ar: { heading: 'أسئلة ولاية {state} بصيغة PDF', text: 'أسئلة الولاية العشرة بالألمانية مع تحديد الإجابات الصحيحة في صفحة A4 واحدة. مجانًا وبدون تسجيل.', download: 'تحميل ملف PDF' },
  ua: { heading: 'Запитання землі {state} у PDF', text: 'Усі 10 запитань землі німецькою з позначеними правильними відповідями на одній сторінці A4. Безкоштовно й без реєстрації.', download: 'Завантажити PDF' },
  ru: { heading: 'Вопросы земли {state} в PDF', text: 'Все 10 вопросов земли на немецком с отмеченными правильными ответами на одной странице A4. Бесплатно и без регистрации.', download: 'Скачать PDF' },
  pl: { heading: 'Pytania dla landu {state} w PDF', text: 'Wszystkie 10 pytań po niemiecku z zaznaczonymi poprawnymi odpowiedziami na jednej stronie A4. Bezpłatnie i bez rejestracji.', download: 'Pobierz PDF' },
  fa: { heading: 'سوالات ایالت {state} به صورت PDF', text: 'هر ۱۰ سوال ایالت به آلمانی با پاسخ‌های درست مشخص‌شده در یک صفحهٔ A4. رایگان و بدون ثبت‌نام.', download: 'دانلود PDF' },
  ps: { heading: 'د {state} ایالت پوښتنې په PDF کې', text: 'د ایالت ټولې ۱۰ پوښتنې په آلماني ژبه، له نښه شویو سمو ځوابونو سره په یوه A4 پاڼه کې. وړیا او پرته له نوم‌لیکنې.', download: 'PDF ډاونلوډ کړئ' },
  ro: { heading: 'Întrebările landului {state} în PDF', text: 'Toate cele 10 întrebări în germană, cu răspunsurile corecte marcate, pe o singură pagină A4. Gratuit și fără cont.', download: 'Descarcă PDF' },
  it: { heading: 'Domande del Land {state} in PDF', text: 'Tutte le 10 domande in tedesco con le risposte corrette evidenziate, su una pagina A4. Gratis e senza registrazione.', download: 'Scarica il PDF' },
  es: { heading: 'Preguntas de {state} en PDF', text: 'Las 10 preguntas en alemán con las respuestas correctas marcadas, en una página A4. Gratis y sin registro.', download: 'Descargar PDF' },
};
