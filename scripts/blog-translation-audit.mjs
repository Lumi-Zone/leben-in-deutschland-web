import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { SUPPORTED_LANGUAGES } from '../src/types/language-values.js';

const DEFAULT_BLOG_DIRECTORY = path.resolve('src/content/blog');

function frontmatterValue(frontmatter, key) {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*(?:"([^"]*)"|'([^']*)'|([^\\n#]+))`, 'm'));
  return match ? (match[1] ?? match[2] ?? match[3]).trim() : undefined;
}

export function parseBlogPost(file, raw) {
  const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const lang = frontmatterValue(frontmatter, 'lang') ?? 'de';
  const translationKey = frontmatterValue(frontmatter, 'translationKey');
  const fileSlug = file.replace(/\.md$/, '');

  return {
    file,
    lang,
    contentLang: frontmatterValue(frontmatter, 'contentLang'),
    translationRequired: frontmatterValue(frontmatter, 'translationRequired') !== 'false',
    key: translationKey ?? fileSlug,
    title: frontmatterValue(frontmatter, 'title') ?? fileSlug,
  };
}

export async function auditBlogTranslations({ blogDirectory = DEFAULT_BLOG_DIRECTORY } = {}) {
  const files = (await readdir(blogDirectory)).filter((file) => file.endsWith('.md')).sort();
  const posts = await Promise.all(files.map(async (file) =>
    parseBlogPost(file, await readFile(path.join(blogDirectory, file), 'utf8'))
  ));

  const sourcePosts = posts.filter((post) => post.lang === 'de' && !post.contentLang && post.translationRequired);
  const sourceKeys = new Set(sourcePosts.map((post) => post.key));
  const targetLanguages = SUPPORTED_LANGUAGES.filter((lang) => lang !== 'de');
  const seen = new Map();
  const duplicates = [];

  for (const post of posts) {
    const id = `${post.lang}:${post.key}`;
    if (seen.has(id)) duplicates.push([seen.get(id), post.file]);
    else seen.set(id, post.file);
  }

  const missingByLanguage = Object.fromEntries(targetLanguages.map((lang) => {
    const availableKeys = new Set(posts.filter((post) => post.lang === lang).map((post) => post.key));
    return [lang, sourcePosts.filter((post) => !availableKeys.has(post.key)).map((post) => post.file)];
  }));

  const languageStats = Object.fromEntries(targetLanguages.map((lang) => {
    const missing = missingByLanguage[lang].length;
    return [lang, {
      existing: sourcePosts.length - missing,
      missing,
      total: sourcePosts.length,
    }];
  }));

  const expectedTranslations = sourcePosts.length * targetLanguages.length;
  const missingTranslations = Object.values(missingByLanguage).reduce((sum, missing) => sum + missing.length, 0);
  const standaloneTargetPosts = posts.filter((post) => post.lang !== 'de' && !sourceKeys.has(post.key));

  return {
    posts,
    sourcePosts,
    targetLanguages,
    languageStats,
    missingByLanguage,
    expectedTranslations,
    existingTranslations: expectedTranslations - missingTranslations,
    missingTranslations,
    duplicates,
    standaloneTargetPosts,
  };
}

function printReport(audit) {
  console.log(`German source guides: ${audit.sourcePosts.length}`);
  console.log(`Translation coverage: ${audit.existingTranslations}/${audit.expectedTranslations} (${((audit.existingTranslations / audit.expectedTranslations) * 100).toFixed(1)}%)`);
  console.log(`Missing translations: ${audit.missingTranslations}\n`);
  console.log('Language  Existing  Missing  Total');
  for (const lang of audit.targetLanguages) {
    const stats = audit.languageStats[lang];
    console.log(`${lang.padEnd(8)}  ${String(stats.existing).padStart(8)}  ${String(stats.missing).padStart(7)}  ${String(stats.total).padStart(5)}`);
  }

  for (const lang of audit.targetLanguages) {
    const missing = audit.missingByLanguage[lang];
    if (missing.length === 0) continue;
    console.log(`\n${lang} (${missing.length} missing)`);
    for (const file of missing) console.log(`- ${file}`);
  }

  if (audit.standaloneTargetPosts.length > 0) {
    console.log(`\nStandalone target-language guides (${audit.standaloneTargetPosts.length})`);
    for (const post of audit.standaloneTargetPosts) console.log(`- ${post.file}`);
  }

  if (audit.duplicates.length > 0) {
    console.log(`\nDuplicate language/translation keys (${audit.duplicates.length})`);
    for (const files of audit.duplicates) console.log(`- ${files.join(', ')}`);
  }
}

async function main() {
  const audit = await auditBlogTranslations();
  if (process.argv.includes('--json')) console.log(JSON.stringify(audit, null, 2));
  else printReport(audit);

  if (audit.duplicates.length > 0 || (process.argv.includes('--require-complete') && audit.missingTranslations > 0)) {
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
