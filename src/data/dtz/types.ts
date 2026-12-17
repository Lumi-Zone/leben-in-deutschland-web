import type { SupportedLang } from '../../types/language';

/** The DTZ section: one hub (/[lang]/dtz/) plus five guides. */
export type DtzPageKey = 'hub' | 'vorbereitung' | 'pruefung' | 'punkte' | 'brief' | 'sprechen';

export const DTZ_GUIDE_KEYS = ['vorbereitung', 'pruefung', 'punkte', 'brief', 'sprechen'] as const;
export type DtzGuideKey = (typeof DTZ_GUIDE_KEYS)[number];

/** URL slug under /[lang]/dtz/. Slugs avoid "fragen" so the LiD app's universal links never claim them. */
export const DTZ_SLUGS: Record<DtzPageKey, string> = {
  hub: '',
  vorbereitung: 'vorbereitung',
  pruefung: 'pruefung',
  punkte: 'punkte',
  brief: 'brief-beispiele',
  sprechen: 'sprechen',
};

export const DTZ_HUB_LANGS = ['de', 'en', 'tr', 'ar', 'ua', 'ru', 'fa'] as const satisfies readonly SupportedLang[];
export const DTZ_GUIDE_LANGS = ['de', 'en', 'tr'] as const satisfies readonly SupportedLang[];
export type DtzHubLang = (typeof DTZ_HUB_LANGS)[number];
export type DtzGuideLang = (typeof DTZ_GUIDE_LANGS)[number];

/** Languages each page exists in. The study plan is the one guide translated into every hub language. */
export const DTZ_PAGE_LANGS: Record<DtzPageKey, readonly DtzHubLang[]> = {
  hub: DTZ_HUB_LANGS,
  vorbereitung: DTZ_HUB_LANGS,
  pruefung: DTZ_GUIDE_LANGS,
  punkte: DTZ_GUIDE_LANGS,
  brief: DTZ_GUIDE_LANGS,
  sprechen: DTZ_GUIDE_LANGS,
};

export interface DtzBlock {
  h2: string;
  paragraphs?: string[];
  list?: string[];
  ordered?: boolean;
  table?: { head: string[]; rows: string[][] };
  /** Model texts (letters, phrases) written for this site, shown in a quoted box. */
  examples?: Array<{ title: string; lines: string[]; note?: string }>;
}

export interface DtzPageCopy {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  /** Answer-first paragraph, shown directly under the H1. */
  answer: string;
  facts: Array<{ value: string; label: string }>;
  blocks: DtzBlock[];
  faq: Array<{ q: string; a: string }>;
  /** Official sources the page cites (keys of DTZ_SOURCES). */
  sources: DtzSourceKey[];
}

export interface DtzUiCopy {
  breadcrumbHome: string;
  breadcrumbDtz: string;
  guidesTitle: string;
  guideLabels: Record<DtzGuideKey, string>;
  /** Appended to guide links when the guide exists in German only. */
  germanOnly?: string;
  factsTitle: string;
  faqTitle: string;
  sourcesTitle: string;
  updated: string;
  disclaimer: string;
  supportTitle: string;
  supportText: string;
  privacy: string;
}

/** Official sources. Figures on the pages were checked against these on 16 December 2026. */
export const DTZ_SOURCES = {
  bamf: {
    label: 'BAMF: Abschlussprüfung im Integrationskurs',
    url: 'https://www.bamf.de/DE/Themen/Integration/ZugewanderteTeilnehmende/Integrationskurse/Abschlusspruefung/abschlusspruefung-node.html',
  },
  gast: {
    label: 'g.a.s.t.: Der DTZ auf einen Blick (Aufbau, Punkte, Übungssätze)',
    url: 'https://www.gast.de/de/forschung-entwicklung/entwicklung/auftraege/deutsch-test-fuer-zuwanderer-dtz/der-dtz-auf-einen-blick',
  },
  bgbl: {
    label: 'BGBl. 2026 I Nr. 306: Verordnung zur Änderung der Integrationskurstestverordnung',
    url: 'https://www.recht.bund.de/bgbl/1/2026/306/VO.html',
  },
  stats: {
    label: 'Mediendienst Integration: Erfolgsquote bei Integrationskursen (nach BAMF-Geschäftsstatistik 2025)',
    url: 'https://mediendienst-integration.de/bildung/sprache/erfolgsquote-bei-integrationskursen/',
  },
  einbuergerung: {
    label: 'BAMF: Einbürgerung',
    url: 'https://www.bamf.de/DE/Themen/Integration/ZugewanderteTeilnehmende/Einbuergerung/einbuergerung-node.html',
  },
} as const;
export type DtzSourceKey = keyof typeof DTZ_SOURCES;

export const DTZ_PUBLISHED_ISO = '2026-12-16';
export const DTZ_UPDATED_ISO = '2026-12-16';
