// @ts-check
import { defineConfig } from 'astro/config';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap';

const supportedLanguages = ['de', 'en', 'tr', 'ar', 'ua', 'ru', 'pl', 'fa', 'ps', 'ro', 'it', 'es'];
const sitemapLocales = {
  de: 'de-DE',
  en: 'en-US',
  tr: 'tr-TR',
  ar: 'ar',
  ua: 'uk-UA',
  ru: 'ru-RU',
  pl: 'pl-PL',
  fa: 'fa',
  ps: 'ps',
  ro: 'ro-RO',
  it: 'it-IT',
  es: 'es-ES',
};
const personalToolRoutes = new Set(['favorites', 'progress', 'focus']);
const legalRoutesWithGermanAndEnglish = new Set(['datenschutz', 'terms-of-service', 'subscription-terms']);
const localizedSupportLanguages = new Set(['de', 'en', 'tr', 'ar']);
const seoLandingRoutes = new Set(['leben-in-deutschland-online', 'einbuergerungstest-online', 'einbuergerungstest-fragen-pdf']);
const primaryBlogTopicRoutes = new Set([
  'einbuergerungstest',
  'lernen-vorbereitung',
  'pruefung-anmeldung',
  'einbuergerung-verfahren',
  'recht-grundgesetz',
  'politik-demokratie',
  'gesellschaft-integration',
  'sprache-b1',
  'kosten-finanzen',
  'bundeslaender-mehrsprachig',
]);
// Question ids with an explanation written in each language. Mirrors hasOwnLanguageExplanation in
// src/data/questionExplanations.ts: other translated question pages are noindex and stay out of the sitemap.
const explainedQuestionIds = Object.fromEntries(['de', 'en', 'tr', 'ar', 'fa', 'ru', 'ua'].map((lang) => {
  const content = JSON.parse(readFileSync(new URL(`./src/data/questionContent/${lang}.json`, import.meta.url), 'utf8'));
  return [lang, new Set(Object.keys(content).filter((id) => content[id]))];
}));
const reactJsxDevRuntimeShim =fileURLToPath(new URL('./src/shims/react-jsx-dev-runtime.js', import.meta.url));
const { WEEKLY, MONTHLY, YEARLY } = ChangeFreqEnum;

/**
 * @param {string} pageUrl
 */
function getLocalizedRoute(pageUrl) {
  const { pathname } = new URL(pageUrl);
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const segments = normalizedPath.split('/').filter(Boolean);
  const [lang, ...routeSegments] = segments;

  return {
    pathname: normalizedPath,
    lang,
    route: routeSegments[0] ?? '',
    hasSupportedLang: supportedLanguages.includes(lang),
  };
}

/**
 * @param {string} pageUrl
 */
function shouldIncludeInSitemap(pageUrl) {
  const { pathname, lang, route, hasSupportedLang } = getLocalizedRoute(pageUrl);

  if (pathname === '/') return false;
  if (!hasSupportedLang) return true;
  if (personalToolRoutes.has(route)) return false;
  if (route === 'frage') {
    const questionId = pathname.split('/').filter(Boolean)[2] ?? '';
    if (!explainedQuestionIds[lang]?.has(questionId)) return false;
  }
  // Topic and author pages outside German are noindexed navigation pages.
  if (route === 'blog' && lang !== 'de' && /^\/[a-z]{2}\/blog\/(topic|author)\//.test(`${pathname}/`)) return false;
  if (pathname.startsWith('/de/blog/topic/')) {
    const topicSlug = pathname.split('/').filter(Boolean)[3] ?? '';
    if (!primaryBlogTopicRoutes.has(topicSlug)) return false;
  }
  if (route === 'impressum' && lang !== 'de') return false;
  if (route === 'support' && !localizedSupportLanguages.has(lang)) return false;
  if (legalRoutesWithGermanAndEnglish.has(route) && !['de', 'en'].includes(lang)) return false;

  return true;
}

/**
 * @param {{ url: string, [key: string]: unknown }} item
 */
function serializeSitemapItem(item) {
  const { pathname, route } = getLocalizedRoute(item.url);

  if (pathname === '/de' || pathname === '/de/') {
    return { ...item, priority: 1, changefreq: WEEKLY };
  }

  if (route === 'blog') {
    return { ...item, priority: 0.8, changefreq: WEEKLY };
  }

  if (route === 'dtz') {
    return pathname.endsWith('/datenschutz')
      ? { ...item, priority: 0.2, changefreq: YEARLY }
      : { ...item, priority: 0.8, changefreq: MONTHLY };
  }

  if (route === 'app') {
    return { ...item, priority: 0.85, changefreq: MONTHLY };
  }

  if (seoLandingRoutes.has(route)) {
    return { ...item, priority: 0.82, changefreq: MONTHLY };
  }

  if (route === 'frage' || pathname.endsWith('-fragen')) {
    return { ...item, priority: 0.7, changefreq: MONTHLY };
  }

  if (route === 'exam' || route === 'support') {
    return { ...item, priority: 0.6, changefreq: MONTHLY };
  }

  if (route === 'impressum' || legalRoutesWithGermanAndEnglish.has(route)) {
    return { ...item, priority: 0.2, changefreq: YEARLY };
  }

  return { ...item, priority: 0.5, changefreq: MONTHLY };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://lid-einbuergerung.de',
  base: '/',
  trailingSlash: 'always',
  integrations: [
    react(),
    sitemap({
      filter: shouldIncludeInSitemap,
      i18n: {
        defaultLocale: 'de',
        locales: sitemapLocales,
      },
      serialize: serializeSitemapItem,
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: [
        {
          find: /^react\/jsx-dev-runtime$/,
          replacement: reactJsxDevRuntimeShim,
        },
      ],
    },
    optimizeDeps: {
      exclude: ['react/jsx-dev-runtime'],
    },
  }
});
