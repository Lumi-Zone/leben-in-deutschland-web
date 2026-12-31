import { readFile, readdir, access } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

// Audit the generated HTML, including content available without JavaScript.
const root = path.resolve('dist');
const origin = 'https://lid-einbuergerung.de';
const errors = [];
const pages = new Map();
const titles = new Map();
const descriptions = new Map();
const statePages = [];
const assertPage = (condition, message) => { if (!condition) errors.push(message); };
const decode = (value) => value.replaceAll('&quot;', '"').replace(/&#(?:39|x27);/gi, "'")
  .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
const attr = (tag, name) => decode(tag.match(new RegExp(`(?:\\s|^)${name}="([^"]*)"`, 'i'))?.[1] ?? '');
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map(([tag]) => tag);
// Native-language guides (e.g. Persian) are published under /de/blog/ with a contentLang frontmatter field.
const blogDirectory = path.resolve('src/content/blog');
const blogFiles = await Promise.all((await readdir(blogDirectory)).filter((name) => /^[^.]+\.md$/.test(name)).map(async (name) => ({
  slug: name.replace(/\.md$/, ''),
  contentLang: (await readFile(path.join(blogDirectory, name), 'utf8')).match(/^contentLang:\s*(\S+)/m)?.[1],
})));
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) await walk(file);
    else if (entry.name === 'index.html') {
      const html = await readFile(file, 'utf8');
      const url = `${origin}/${path.relative(root, directory).split(path.sep).filter(Boolean).join('/')}${directory === root ? '' : '/'}`;
      const links = tags(html, 'link');
      const canonicalTags = links.filter((tag) => attr(tag, 'rel') === 'canonical');
      const canonical = attr(canonicalTags[0] ?? '', 'href');
      const meta = tags(html, 'meta');
      const robotsDirective = meta
        .filter((tag) => attr(tag, 'name').toLowerCase() === 'robots')
        .map((tag) => attr(tag, 'content').toLowerCase())
        .join(',');
      const noindex = robotsDirective.includes('noindex');
      const alternates = links.filter((tag) => attr(tag, 'hreflang')).map((tag) => ({ lang: attr(tag, 'hreflang'), href: attr(tag, 'href') }));
      const body = html.slice(html.indexOf('<body'));
      const anchors = tags(body, 'a').map((tag) => attr(tag, 'href'));
      pages.set(url, { canonical, noindex, alternates, anchors, html, body });
      assertPage(canonicalTags.length === 1, `${url}: expected one canonical`);
      assertPage(/<title>[^<]+<\/title>/.test(html), `${url}: missing title`);
      assertPage(meta.some((tag) => attr(tag, 'name') === 'description' && attr(tag, 'content').trim()), `${url}: missing description`);
      if (!noindex) {
        const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
        const description = attr(meta.find((tag) => attr(tag, 'name') === 'description') ?? '', 'content');
        for (const [label, value, seen] of [['title', title, titles], ['description', description, descriptions]]) {
          assertPage(!seen.has(value), `${url}: duplicate ${label} with ${seen.get(value)}`);
          seen.set(value, url);
        }
        assertPage(canonical === url, `${url}: canonical mismatch: ${canonical}`);
        assertPage((body.match(/<h1\b/g) ?? []).length === 1, `${url}: expected one rendered H1`);
        assertPage(!robotsDirective.includes('nosnippet'), `${url}: nosnippet blocks use in Google AI search features`);
        assertPage(robotsDirective.includes('max-snippet:-1'), `${url}: unlimited search snippets must remain enabled`);
      }
      const schemas = [];
      for (const [, json] of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
        try { schemas.push(JSON.parse(json)); } catch { errors.push(`${url}: invalid JSON-LD`); }
      }
      if (/\/frage\/\d+\/$/.test(url)) {
        assertPage(/<details[\s>]/.test(body), `${url}: missing accessible answer disclosure`);
        assertPage(body.includes('oet.bamf.de'), `${url}: missing official source`);
        const quiz = schemas.find((schema) => schema['@type'] === 'Quiz')?.mainEntity;
        const answer = quiz?.acceptedAnswer;
        const explanation = answer?.answerExplanation;
        const choices = [answer, ...(quiz?.suggestedAnswer ?? [])];
        assertPage(choices.map((choice) => choice?.position).sort().join() === '1,2,3,4', `${url}: quiz should describe each option once`);
        if (!noindex) {
          assertPage(explanation?.inLanguage === attr(tags(html, 'html')[0], 'lang'), `${url}: explanation language must match the document`);
          assertPage(explanation?.url === `${url}#explanation` && body.includes('id="explanation"') && explanation.text &&
            decode(body).includes(explanation.text), `${url}: answer explanation must match the visible text`);
        }
      }
      const stateMatch = new URL(url).pathname.match(/^\/([a-z]{2})\/([a-z-]+)-fragen\/$/);
      if (stateMatch || url.endsWith('/fragen/')) {
        assertPage(body.includes('data-question-counts') && anchors.includes('https://www.gesetze-im-internet.de/einbtestv/__1.html') &&
          anchors.includes('https://oet.bamf.de/ords/oetut/f?p=514:1:0'), `${url}: missing counts or official sources`);
      }
      if (stateMatch) {
        const [, lang, state] = stateMatch;
        const previews = tags(body, 'img').filter((tag) => attr(tag, 'src').startsWith('/question-images/states/'));
        assertPage(previews.length === 2 && previews.every((tag) => attr(tag, 'alt') && attr(tag, 'src').endsWith('.webp')),
          `${url}: missing state question previews or alternative text`);
        assertPage(anchors.includes(`/${lang}/exam/?state=${state}`) && anchors.includes(`/${lang}/fragen/`), `${url}: missing exam or catalogue link`);
        const answers = [...body.matchAll(/<details data-state-answer="(\d+)"[^>]*>[\s\S]*?<p[^>]*>([^<]+)<\/p>/g)];
        assertPage(answers.length === 10 && new Set(answers.map(([, id]) => id)).size === 10, `${url}: expected ten distinct server-rendered answers`);
        statePages.push({ url, lang, answers });
      }
      if (/\/fragen\/$/.test(url)) {
        const questionLinks = anchors.filter((href) => /\/frage\/\d+\/$/.test(href));
        assertPage(new Set(questionLinks).size === 300, `${url}: expected 300 crawlable general questions`);
      }
    }
  }
}
await access(root);
await walk(root);
assertPage(statePages.length === 12 * 16, 'Expected 16 state pages in each of 12 languages');
for (const { url, lang, answers } of statePages) {
  for (const [, id, answer] of answers) {
    const questionPath = `/${lang}/frage/${id}/`;
    const question = pages.get(origin + questionPath);
    const text = question?.body.match(/<details\b[^>]*>[\s\S]*?<\/summary>\s*<p[^>]*>([^<]+)<\/p>/)?.[1];
    assertPage(text && decode(text) === decode(answer), `${url}: answer differs from ${questionPath}`);
    assertPage(pages.get(url).anchors.includes(questionPath) && question?.anchors.includes(new URL(url).pathname),
      `${url}: missing reciprocal navigation with ${questionPath}`);
  }
}
for (const { slug, contentLang } of blogFiles.filter((file) => file.contentLang)) {
  const url = `${origin}/de/blog/${slug}/`;
  const page = pages.get(url);
  const expected = { uk: 'uk-UA', ru: 'ru-RU', pl: 'pl-PL', ps: 'ps', ro: 'ro-RO', it: 'it-IT', es: 'es-ES' }[contentLang] ?? contentLang;
  const lang = contentLang === 'uk' ? 'ua' : contentLang;
  assertPage(page?.html.includes(`<html lang="${expected}"`) && page.html.includes(`"inLanguage":"${expected}"`) &&
    !page.alternates.some((alt) => alt.lang === 'de-DE'), `${url}: guide language must follow the article body`);
  assertPage(page?.anchors.includes(`/${lang}/fragen/`) && page.anchors.includes(`/${lang}/exam/`), `${url}: missing localized practice links`);
}
const sitemapUrls = new Set();
const sitemapLastModified = new Map();
const sitemapFiles = (await readdir(root)).filter((file) => /^sitemap-\d+\.xml$/.test(file));
assert(sitemapFiles.length > 0, 'No generated sitemap found; run npm run build first.');
for (const file of sitemapFiles) {
  const xml = await readFile(path.join(root, file), 'utf8');
  for (const [, raw] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = decode(raw);
    sitemapUrls.add(url);
    const page = pages.get(url);
    assertPage(page && !page.noindex && page.canonical === url, `${url}: sitemap target missing, noindex, or noncanonical`);
  }
  for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const url = decode(entry.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? '');
    const lastModified = entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    if (url && lastModified) sitemapLastModified.set(url, lastModified);
  }
  for (const tag of tags(xml, 'xhtml:link')) {
    const target = pages.get(attr(tag, 'href'));
    assertPage(target && !target.noindex, `${file}: invalid sitemap alternate ${attr(tag, 'href')}`);
  }
}
const directoryText = await readFile(path.join(root, 'llms.txt'), 'utf8');
for (const [, href] of directoryText.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) {
  const target = new URL(href);
  if (target.origin !== origin) continue;
  const fragment = target.hash.slice(1);
  target.hash = '';
  assertPage(sitemapUrls.has(target.href), `llms.txt: missing or non-indexable target ${href}`);
  if (fragment) assertPage(pages.get(target.href)?.body.includes(`id="${fragment}"`), `llms.txt: broken fragment ${href}`);
}
for (const [url, page] of pages) {
  if (!page.noindex) assertPage(sitemapUrls.has(url), `${url}: missing from sitemap`);
  if (page.html.includes('property="article:modified_time"') || page.html.includes('"dateModified"')) {
    const lastModified = sitemapLastModified.get(url);
    assertPage(Boolean(lastModified) && !Number.isNaN(new Date(lastModified).valueOf()), `${url}: explicit modification date missing from sitemap`);
  }
  for (const alternate of page.alternates) {
    const target = pages.get(alternate.href);
    assertPage(target && !target.noindex && target.canonical === alternate.href, `${url}: invalid hreflang ${alternate.href}`);
    if (alternate.lang !== 'x-default' && target && !page.noindex) {
      assertPage(target.alternates.some((back) => back.href === url), `${url}: missing reciprocal hreflang from ${alternate.href}`);
    }
  }
}
for (const lang of ['de', 'en', 'tr', 'ar', 'ua', 'ru', 'pl', 'fa', 'ps', 'ro', 'it', 'es']) {
  assertPage(pages.get(`${origin}/${lang}/`)?.anchors.includes(`/${lang}/fragen/`), `${lang}: home must link to question catalogue`);
}

const priorityLanguages = ['de', 'en', 'tr'];
const answerLandings = ['leben-in-deutschland-online', 'einbuergerungstest-online'];
for (const lang of ['de', 'en', 'tr', 'ar', 'ua', 'ru', 'pl', 'fa', 'ps', 'ro', 'it', 'es']) {
  for (const route of answerLandings) {
    const url = `${origin}/${lang}/${route}/`;
    const page = pages.get(url);
    assertPage(page && !page.noindex, `${url}: translated answer page must be indexable`);
    assertPage(page?.body.includes('bamf.de') && page?.body.includes('oet.bamf.de'), `${url}: official sources must be rendered beside the answer`);
  }
  if (lang !== 'de') {
    const stateTitle = pages.get(`${origin}/${lang}/bayern-fragen/`)?.html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
    assertPage(!stateTitle.includes('Bundesland 2027'), `${lang}: state page title is still the German fallback`);
  }
}
for (const lang of priorityLanguages) {

  for (let id = 1; id <= 30; id += 1) {
    const url = `${origin}/${lang}/frage/${id}/`;
    assertPage(pages.get(url)?.body.includes('data-question-explanation'), `${url}: missing server-rendered reviewed explanation`);
  }

  for (const slug of [
    'unterschied-lid-test-einbuergerungstest',
    'wie-viele-richtige-antworten-brauche-ich-einbuergerungstest',
    'wie-viele-fragen-hat-der-einbuergerungstest',
    'anmeldung-pruefung-schritte',
    'kann-ich-den-einbuergerungstest-online-machen',
    'einbuergerungstest-app-2026',
  ]) {
    const url = `${origin}/${lang}/blog/${slug}/`;
    const page = pages.get(url);
    assertPage(page && !page.noindex, `${url}: translated guide must be indexable`);
    assertPage(page?.body.includes('official-sources-title'), `${url}: translated guide must render sources and review status`);
  }
}

const canonicalAppId = `${origin}/de/app/#mobile-app`;
const priorityPaths = [
  'de/', 'de/fragen/', 'de/einbuergerungstest-online/', 'de/leben-in-deutschland-online/', 'de/exam/',
  ...['einbuergerungstest-berlin', 'einbuergerungstest-hamburg', 'einbuergerungstest-frankfurt', 'schwierige-fragen', 'einbuergerungstest-schnell-lernen-7-tage-plan'].map((slug) => `de/blog/${slug}/`),
  ...['berlin', 'hamburg', 'hessen', 'bayern', 'nordrhein-westfalen'].map((state) => `de/${state}-fragen/`),
  'fa/', 'fa/fragen/', 'ar/', 'ar/fragen/', 'tr/fragen/',
];
for (const route of priorityPaths) {
  const url = `${origin}/${route}`;
  const page = pages.get(url);
  assertPage(page && !page.noindex && page.canonical === url && sitemapUrls.has(url), `${route}: priority page must remain indexable, canonical and in the sitemap`);
  if (route.startsWith('de/blog/')) {
    assertPage((page?.body.match(/data-guide-placement="(?:top|bottom)"/g) ?? []).length === 2, `${route}: priority guide must keep both practice cards`);
    assertPage(page?.anchors.includes('/de/exam/'), `${route}: priority guide must link to the test`);
  }
}

for (const lang of ['de', 'tr', 'ar', 'fa', 'ru', 'ua', 'pl', 'ps', 'ro', 'it', 'es']) {
  const targets = [`${origin}/${lang}/fragen/`, ...(lang === 'de' ? answerLandings.map((route) => `${origin}/de/${route}/`) : [])];
  for (const url of targets) {
    const page = pages.get(url);
    assertPage(page?.body.includes(`data-explained-examples="${lang}"`), `${url}: missing localized worked examples`);
    for (const id of [1, 19, 20]) assertPage(page?.body.includes(`data-explained-example="${id}"`) && page?.anchors.includes(`/${lang}/frage/${id}/`), `${url}: missing example ${id} or its practice link`);
  }
}
const stateGuides = { berlin: 'berlin', hamburg: 'hamburg', hessen: 'frankfurt', bayern: 'muenchen', 'nordrhein-westfalen': 'koeln' };
for (const [state, city] of Object.entries(stateGuides)) {
  const page = pages.get(`${origin}/de/${state}-fragen/`);
  assertPage(page?.body.includes(`data-state-study="${state}"`), `${state}: missing state study context`);
  assertPage(page?.anchors.includes(`/de/exam/?state=${state}`), `${state}: missing state-specific test entry`);
  assertPage(page?.anchors.includes(`/de/blog/einbuergerungstest-${city}/`), `${state}: missing city guide`);
  assertPage(page?.body.includes('oet.bamf.de') && page?.body.includes('bamf.de/'), `${state}: missing official sources`);
}
for (const lang of ['de', 'en', 'tr', 'ar', 'ua', 'ru', 'pl', 'fa', 'ps', 'ro', 'it', 'es']) {
  const exam = pages.get(`${origin}/${lang}/exam/`);
  assertPage(exam?.body.includes('data-exam-state'), `${lang}: exam must offer state selection before starting`);
  const home = pages.get(`${origin}/${lang}/`);
  assertPage(home?.anchors.includes(`/${lang}/fragen/#bundeslaender`), `${lang}: general state shortcut must open the state selector`);
}
for (const lang of ['en', 'tr', 'ar', 'fa', 'ru', 'ua', 'pl', 'ps', 'ro', 'it', 'es']) {
  const home = pages.get(`${origin}/${lang}/`);
  const section = home?.body.match(/<section\b[^>]*data-home-guides="[^"]+"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
  const links = tags(section, 'a').map((tag) => attr(tag, 'href')).filter((href) => /\/blog\/[^/#]+\/$/.test(href));
  const explainer = { ar: 'arabisch', fa: 'persisch-dari', ru: 'russisch', ua: 'ukrainisch', pl: 'polnisch', ps: 'paschtu', ro: 'rumaenisch', it: 'italienisch', es: 'spanisch' }[lang];
  const nativeGuides = new Set(blogFiles.filter((file) => file.contentLang === (lang === 'ua' ? 'uk' : lang)).map((file) => `/de/blog/${file.slug}/`));
  assertPage(links.length > 0 && links.every((href) => explainer ? nativeGuides.has(href) : href.startsWith(`/${lang}/blog/`)), `${lang}: home guide cards must match the reader's language`);
  if (explainer) assertPage(links.includes(`/de/blog/einbuergerungstest-auf-${explainer}-erklaert/`), `${lang}: home must link the native-language test explainer`);
}

for (const lang of priorityLanguages) {
  const hub = pages.get(`${origin}/${lang}/blog/`);
  assertPage(hub?.body.includes('id="lernwege"'), `${lang}: blog is missing study paths`);
  const paths = [...(hub?.body ?? '').matchAll(/<section\b[^>]*data-study-intent="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)];
  assertPage(paths.length === 3, `${lang}: expected three study intent groups`);
  const practiceRoutes = { understand: 'frage/1/', prepare: 'fragen/', check: 'exam/' };
  const clusteredGuides = new Set();
  for (const [, intent, content] of paths) {
    const links = tags(content, 'a').map((tag) => attr(tag, 'href'));
    assertPage(links.includes(`/${lang}/${practiceRoutes[intent]}`), `${lang}/${intent}: missing matching practice destination`);
    const guides = links.filter((href) => /^\/[a-z]{2}\/blog\/[^/#]+\/$/.test(href));
    assertPage(guides.length > 0, `${lang}/${intent}: no published guides`);
    for (const href of guides) {
      assertPage(href.startsWith(`/${lang}/blog/`), `${href}: study guide language does not match hub`);
      assertPage(!clusteredGuides.has(href), `${href}: guide belongs to multiple study intents`);
      clusteredGuides.add(href);
      const guide = pages.get(`${origin}${href}`);
      const navigation = guide?.body.match(/<section\b[^>]*data-study-guide-group="([^"]+)"[^>]*>([\s\S]*?)<\/section>/);
      assertPage(navigation?.[1] === intent, `${href}: missing reciprocal study intent navigation`);
      const guideLinks = tags(navigation?.[2] ?? '', 'a').map((tag) => attr(tag, 'href'));
      assertPage(guideLinks.includes(`/${lang}/blog/#lernwege`), `${href}: missing link back to study paths`);
      assertPage(guideLinks.includes(`/${lang}/${practiceRoutes[intent]}`), `${href}: missing practice destination`);
      assertPage(!guideLinks.includes(href), `${href}: next step must not link to itself`);
    }
  }
  assertPage(hub?.anchors.includes(`/${lang}/fragen/#bundeslaender`), `${lang}: study paths must link to state practice`);
}

const questions = JSON.parse(await readFile('src/data/questions.json', 'utf8'));
const reference = JSON.parse(await readFile('src/data/questionContent/de.json', 'utf8'));
const shortExplanations = { ar: 'ar', fa: 'fa', ru: 'ru-RU', ua: 'uk-UA', pl: 'pl-PL', ps: 'ps', ro: 'ro-RO', it: 'it-IT', es: 'es-ES' };
for (const [lang, locale] of Object.entries(shortExplanations)) {
  const rtl = lang === 'ar' || lang === 'fa' || lang === 'ps';
  const script = rtl ? /\p{Script=Arabic}/u : lang === 'ru' || lang === 'ua' ? /\p{Script=Cyrillic}/u : /\p{Script=Latin}/u;
  const explanations = JSON.parse(await readFile(`src/data/questionContent/${lang}.json`, 'utf8'));
  assertPage(Object.keys(explanations).length === 460, `${lang}: expected 460 explanations`);
  for (const question of questions) {
    const { id } = question;
    const url = `${origin}/${lang}/frage/${id}/`;
    const page = pages.get(url);
    const explanation = explanations[id];
    const section = page?.body.match(/<section[^>]*data-question-explanation[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
    assertPage(page && !page.noindex && sitemapUrls.has(url), `${url}: missing indexable explanation page`);
    assertPage(page?.html.includes(`<html lang="${locale}" dir="${rtl ? 'rtl' : 'ltr'}"`) && page.body.includes(`data-explanation-language="${lang}"`), `${url}: incorrect language or direction`);
    for (const field of ['summary', 'whyCorrect']) {
      const value = explanation?.[field];
      assertPage(value && script.test(value) && decode(section).includes(value), `${url}: missing localized ${field}`);
    }
    const options = [1, 2, 3, 4].map((number) => question[`a${number}_${lang}`]?.trim());
    assertPage(options.every(Boolean) && new Set(options).size === 4, `${url}: missing or duplicate answer choices`);
    for (const { url: law } of reference[id].legalBasis) {
      assertPage(decode(section).includes(law), `${url}: missing legal reference ${law}`);
    }
    for (const [other, hrefLang] of Object.entries(shortExplanations)) {
      assertPage(page?.alternates.some((item) => item.lang === hrefLang && item.href === `${origin}/${other}/frage/${id}/`), `${url}: missing ${hrefLang} alternate`);
    }
  }
  const catalogue = pages.get(`${origin}/${lang}/fragen/`);
  assertPage(catalogue?.body.includes('explanation-guide-title') && [93, 193, 274].every((id) =>
    catalogue.anchors.includes(`/${lang}/frage/${id}/`)), `${lang}: missing explanation guide links`);
}

// The home page answers "what is this site" in the reader's language; the visible text and FAQPage data must match.
for (const lang of ['de', 'en', 'tr', 'ar', 'ua', 'ru', 'pl', 'fa', 'ps', 'ro', 'it', 'es']) {
  const home = pages.get(`${origin}/${lang}/`);
  const section = decode(home?.body.match(/<section\b[^>]*data-site-answers="[^"]+"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '');
  const graphs = [...(home?.html ?? '').matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map(([, json]) => JSON.parse(json));
  const faq = graphs.flatMap((graph) => graph['@graph'] ?? [graph]).filter((node) => node['@type'] === 'FAQPage');
  assertPage(faq.length === 1 && faq[0].mainEntity.length === 5, `${lang}: home must carry one FAQPage with five answers`);
  for (const { name, acceptedAnswer } of faq[0]?.mainEntity ?? []) {
    assertPage(section.includes(name) && section.includes(acceptedAnswer.text), `${lang}: home answer is not visible on the page: ${name}`);
  }
}

const canonicalOrganizationId = `${origin}/de/#organization`;
for (const lang of priorityLanguages) {
  const homeHtml = pages.get(`${origin}/${lang}/`)?.html ?? '';
  const appHtml = pages.get(`${origin}/${lang}/app/`)?.html ?? '';
  assertPage(homeHtml.includes(canonicalAppId) && appHtml.includes(canonicalAppId), `${lang}: canonical mobile app @id mismatch`);
  assertPage(homeHtml.includes(canonicalOrganizationId) && appHtml.includes(canonicalOrganizationId), `${lang}: canonical organization @id mismatch`);
  assertPage(appHtml.includes('Einbürgerungstest 2027 BAMF'), `${lang}: current iOS app name missing`);
  assertPage(appHtml.includes('Leben in Deutschland 2026'), `${lang}: current Android app name missing`);
  assertPage(!appHtml.includes('4.8 ★') && !appHtml.includes('"@type":"Review"'), `${lang}: unverifiable aggregate rating or Review JSON-LD found`);
}
const robots = await readFile(path.join(root, 'robots.txt'), 'utf8');
assertPage(/User-agent: OAI-SearchBot\s+Allow: \//.test(robots), 'ChatGPT Search crawler must be allowed');
assertPage(/User-agent: Google-Extended\s+Allow: \//.test(robots), 'Gemini grounding and model access must be allowed');
assertPage(robots.includes(`${origin}/sitemap-index.xml`), 'robots.txt sitemap missing');
assertPage(/User-agent: \*\s+Allow: \/[\s\S]*?Disallow: \/downloads\//.test(robots), 'PDF files must stay out of the index so searchers land on the PDF pages');
for (const lang of ['de', 'ar', 'tr', 'ua', 'ru', 'en', 'pl', 'ps', 'ro', 'it', 'es']) {
  const url = `${origin}/${lang}/einbuergerungstest-fragen-pdf/`;
  const page = pages.get(url);
  assertPage(page && !page.noindex, `${url}: PDF page must be indexable`);
  assertPage(page?.body.includes(`data-pdf-download="${lang}"`), `${url}: missing PDF download button`);
  assertPage(page?.body.includes('oet.bamf.de') && page?.body.includes('bamf.de/'), `${url}: official sources must be rendered`);
  for (const route of ['', 'fragen/']) {
    const source = pages.get(`${origin}/${lang}/${route}`);
    assertPage(source?.body.includes(`data-pdf-banner="${lang}"`) && source.anchors.includes(`/${lang}/einbuergerungstest-fragen-pdf/`), `${lang}/${route}: missing PDF card or link to the PDF page`);
  }
}
const statePdfs = JSON.parse(await readFile('src/data/statePdfs.json', 'utf8')).files;
for (const { url } of statePages) {
  const slug = new URL(url).pathname.match(/\/([a-z-]+)-fragen\/$/)[1];
  assertPage(pages.get(url)?.body.includes(`href="${statePdfs[slug].path}"`), `${url}: missing state PDF download`);
}
for (const { path: file } of Object.values(statePdfs)) {
  assertPage(pages.get(`${origin}/de/einbuergerungstest-fragen-pdf/`)?.body.includes(`href="${file}"`), `${file}: missing from the PDF page`);
}
if (errors.length) {
  console.error(errors.slice(0, 40).join('\n'));
  console.error(`${errors.length} SEO errors across ${pages.size} pages.`);
  process.exitCode = 1;
} else {
  console.log(`SEO audit passed: ${pages.size} HTML pages, ${sitemapUrls.size} sitemap URLs, reciprocal hreflang, JSON-LD, 12 catalogues and server-rendered answers.`);
}
