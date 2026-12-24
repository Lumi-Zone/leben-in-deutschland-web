import * as de from './de';
import * as en from './en';
import * as tr from './tr';
import * as hubs from './hubs';
import * as vorbereitung from './vorbereitung';
import * as ergebnisse from './ergebnisse';
import * as guidesAr from './guidesAr';
import * as guidesUa from './guidesUa';
import * as guidesRu from './guidesRu';
import * as guidesFa from './guidesFa';
import {
  DTZ_PAGE_LANGS,
  DTZ_SLUGS,
  type DtzHubLang,
  type DtzPageCopy,
  type DtzPageKey,
  type DtzUiCopy,
} from './types';

export * from './types';

const full = { de, en, tr } as const;
type FullLang = keyof typeof full;
type HubOnlyLang = 'ar' | 'ua' | 'ru' | 'fa';
const isFull = (lang: DtzHubLang): lang is FullLang => lang in full;
const intlGuides = { ar: guidesAr, ua: guidesUa, ru: guidesRu, fa: guidesFa } as const;

export function getDtzUi(lang: DtzHubLang): DtzUiCopy {
  return isFull(lang) ? full[lang].ui : hubs[lang as HubOnlyLang].ui;
}

export function getDtzPage(key: DtzPageKey, lang: DtzHubLang): DtzPageCopy {
  if (key === 'hub') return isFull(lang) ? full[lang].hub : hubs[lang as HubOnlyLang].hub;
  if (key === 'vorbereitung') return vorbereitung[lang];
  if (key === 'ergebnisse') return ergebnisse[lang];
  return isFull(lang) ? full[lang].guides[key] : intlGuides[lang as HubOnlyLang][key];
}

/** Languages a DTZ page exists in: drives getStaticPaths and hreflang. */
export function dtzPageLangs(key: DtzPageKey): readonly DtzHubLang[] {
  return DTZ_PAGE_LANGS[key];
}

/** Path of a DTZ page, falling back to German where a guide is not translated. */
export function dtzPath(key: DtzPageKey, lang: string): { lang: DtzHubLang; path: string } {
  const target = (dtzPageLangs(key) as readonly string[]).includes(lang) ? (lang as DtzHubLang) : 'de';
  const slug = DTZ_SLUGS[key];
  return { lang: target, path: `${target}/dtz/${slug ? `${slug}/` : ''}` };
}
