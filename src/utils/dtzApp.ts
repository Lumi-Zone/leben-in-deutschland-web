import { APPLE_PROVIDER_TOKEN } from './appLinks';
import { SITE_ORIGIN } from './siteIdentity';
import type { SupportedLang } from '../types/language';

/**
 * Identity of the second iOS app, "DTZ B1 Prüfung: AI Trainer". Every DTZ page,
 * the structured data and /llms.txt use these values so search engines and AI
 * answers see one consistent entity (name, developer, store link).
 */
export const DTZ_APP = {
  name: 'DTZ B1 Prüfung: AI Trainer',
  appId: '6844712332',
  developer: 'Mehmet Karakaya',
  /** Canonical, parameter-free store URL: for structured data and meta tags only. */
  storeUrl: 'https://apps.apple.com/app/id6844712332',
  entityId: `${SITE_ORIGIN}/de/dtz/#mobile-app`,
  icon: '/dtz/app-icon-180.png',
  releaseDate: '2026-12-15',
  minimumOs: 'iOS 17',
  /** Languages of the in-app explanations, as listed on the App Store. */
  explanationLanguages: ['de', 'en', 'tr', 'ar', 'uk', 'ru', 'fa', 'ps', 'ku', 'ro', 'ti'],
} as const;

/**
 * One Apple campaign token per channel, so App Store Connect reports web installs
 * apart from the in-app cross-promotion (`einbuergerung_app`, set in the
 * Einbürgerungstest app). Tokens stay coarse on purpose: Apple hides campaigns
 * with fewer than five installs.
 */
export type DtzChannel = 'web_dtz_badge' | 'web_dtz_qr' | 'web_dtz_banner' | 'web_dtz_header';

export function dtzStoreUrl(channel: DtzChannel): string {
  const params = new URLSearchParams({ ct: channel });
  // Same App Store Connect account as the LiD app (seller "Mehmet Karakaya"),
  // so the provider token is shared.
  if (APPLE_PROVIDER_TOKEN) params.set('pt', APPLE_PROVIDER_TOKEN);
  params.set('mt', '8');
  return `${DTZ_APP.storeUrl}?${params.toString()}`;
}

/**
 * Apple's official "Download on the App Store" badges, downloaded unchanged from
 * Apple's marketing toolbox. Apple serves the English badge for Arabic,
 * Ukrainian and Persian, so those languages use it too.
 */
const BADGES: Partial<Record<SupportedLang, { file: string; width: number }>> = {
  de: { file: 'de', width: 119.66 },
  tr: { file: 'tr', width: 151.29 },
  ru: { file: 'ru', width: 119.66 },
};

export function dtzBadge(lang: SupportedLang) {
  const badge = BADGES[lang] ?? { file: 'en', width: 119.66 };
  return { src: `/badges/app-store/${badge.file}.svg`, width: badge.width, height: 40 };
}

export function dtzMobileAppSchema(description: string) {
  return {
    '@type': ['MobileApplication', 'SoftwareApplication'],
    '@id': DTZ_APP.entityId,
    name: DTZ_APP.name,
    description,
    applicationCategory: 'EducationalApplication',
    applicationSubCategory: 'Exam preparation',
    operatingSystem: DTZ_APP.minimumOs,
    url: `${SITE_ORIGIN}/de/dtz/`,
    image: `${SITE_ORIGIN}${DTZ_APP.icon}`,
    installUrl: DTZ_APP.storeUrl,
    downloadUrl: DTZ_APP.storeUrl,
    sameAs: [DTZ_APP.storeUrl],
    datePublished: DTZ_APP.releaseDate,
    inLanguage: [...DTZ_APP.explanationLanguages],
    author: { '@type': 'Person', name: DTZ_APP.developer },
    offers: {
      '@type': 'Offer',
      price: 0,
      priceCurrency: 'EUR',
      url: DTZ_APP.storeUrl,
      description: 'Free download with in-app purchases',
    },
  };
}
