import { BAMF_QUESTION_CATALOG } from './seoLandingContent';
import de from './questionContent/de.json';
import en from './questionContent/en.json';
import tr from './questionContent/tr.json';
import ar from './questionContent/ar.json';
import ru from './questionContent/ru.json';
import ua from './questionContent/ua.json';
import fa from './questionContent/fa.json';

// Per-question explanations live in questionContent/<lang>.json, keyed by question id.
// All languages provide summary and whyCorrect. Full versions also contain the
// longer sections read by questionDeepDives.ts.
type FullExplanationLanguage = 'de' | 'en' | 'tr';
type ShortExplanationLanguage = 'ar' | 'fa' | 'ru' | 'ua';
export type ExplanationLanguage = FullExplanationLanguage | ShortExplanationLanguage;
export interface LegalBasis { label: string; url: string }
export interface QuestionContent {
  summary: string;
  whyCorrect: string;
  background: string;
  otherOptions: string;
  memoryTip: string;
  legalBasis: LegalBasis[];
}
interface ExplanationText { summary: string; whyCorrect: string }
export interface QuestionExplanation extends ExplanationText {
  language: ExplanationLanguage;
  sourceName: string;
  sourceUrl: string;
  reviewedAt: string;
  isFallback: boolean;
}

export const questionContent: Record<FullExplanationLanguage, Record<string, QuestionContent | undefined>> = { de, en, tr };

// Short explanations share the statutory references from the German catalogue.
const localizedExplanations: Record<ShortExplanationLanguage, Record<string, ExplanationText | undefined>> = { ar, fa, ru, ua };

const sourceName: Record<ExplanationLanguage, string> = {
  ru: 'Официальный каталог вопросов BAMF',
  ua: 'Офіційний каталог запитань BAMF',
  de: 'Offizieller BAMF-Fragenkatalog',
  en: 'Official BAMF question catalogue',
  tr: 'Resmî BAMF soru kataloğu',
  ar: 'كتالوج أسئلة BAMF الرسمي',
  fa: 'فهرست رسمی پرسش‌های BAMF',
};

export const explanationLabels: Record<ExplanationLanguage, { title: string; why: string; source: string; reviewed: string; legalBasis?: string; fallback: string }> = {
  ru: { legalBasis: 'Правовое основание', title: 'Краткое объяснение', why: 'Почему этот ответ верный?', source: 'Источник', reviewed: 'Дата проверки', fallback: '' },
  ua: { legalBasis: 'Правова підстава', title: 'Коротке пояснення', why: 'Чому ця відповідь правильна?', source: 'Джерело', reviewed: 'Дата перевірки', fallback: '' },
  de: { title: 'Kurz erklärt', why: 'Warum ist das richtig?', source: 'Quelle', reviewed: 'Geprüft', fallback: '' },
  en: { title: 'Quick explanation', why: 'Why is this correct?', source: 'Source', reviewed: 'Reviewed', fallback: '' },
  tr: { title: 'Kısa açıklama', why: 'Bu cevap neden doğru?', source: 'Kaynak', reviewed: 'Kontrol tarihi', fallback: '' },
  ar: { legalBasis: 'السند القانوني', title: 'شرح مختصر', why: 'لماذا هذه الإجابة صحيحة؟', source: 'المصدر', reviewed: 'تاريخ المراجعة', fallback: '' },
  fa: { legalBasis: 'مبنای قانونی', title: 'توضیح کوتاه', why: 'چرا این پاسخ درست است؟', source: 'منبع', reviewed: 'تاریخ بررسی', fallback: '' },
};

export function getQuestionExplanation(id: number, lang: string): QuestionExplanation | undefined {
  if (lang === 'ar' || lang === 'fa' || lang === 'ru' || lang === 'ua') {
    const content = localizedExplanations[lang][id];
    if (!content) return undefined;
    return {
      ...content,
      language: lang,
      sourceName: sourceName[lang],
      sourceUrl: BAMF_QUESTION_CATALOG,
      reviewedAt: lang === 'ru' || lang === 'ua' ? '2026-12-31' : id <= 20 ? '2026-10-16' : '2026-12-21',
      isFallback: false,
    };
  }
  const selectedLang: FullExplanationLanguage = lang === 'en' || lang === 'tr' ? lang : 'de';
  const content = questionContent[selectedLang][id];
  if (!content) return undefined;
  return {
    summary: content.summary,
    whyCorrect: content.whyCorrect,
    language: selectedLang,
    sourceName: sourceName[selectedLang],
    sourceUrl: BAMF_QUESTION_CATALOG,
    reviewedAt: '2026-10-08',
    isFallback: !['de', 'en', 'tr'].includes(lang),
  };
}

// A question page is indexable only when its explanation is written in the page's own language.
// The other translations repeat the catalogue text without one, so they stay noindex and out of
// the sitemap; astro.config.mjs applies the same rule to the sitemap.
export function hasOwnLanguageExplanation(id: number, lang: string): boolean {
  const explanation = getQuestionExplanation(id, lang);
  return Boolean(explanation && !explanation.isFallback && explanation.language === lang);
}
