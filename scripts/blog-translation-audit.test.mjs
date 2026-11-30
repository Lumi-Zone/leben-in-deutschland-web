import assert from 'node:assert/strict';
import test from 'node:test';
import { auditBlogTranslations } from './blog-translation-audit.mjs';

test('blog translation inventory is structurally valid', async () => {
  const audit = await auditBlogTranslations();

  assert.equal(audit.duplicates.length, 0, 'language/translation keys must be unique');
  assert.equal(audit.missingTranslations, Object.values(audit.missingByLanguage).flat().length);
  assert(!audit.sourcePosts.some((post) => post.file === 'einbuergerungstest-auf-tuerkisch-erklaert.md'));
});

test('every German guide has an English and Turkish edition', async () => {
  const audit = await auditBlogTranslations();

  assert.deepEqual(audit.missingByLanguage.en, []);
  assert.deepEqual(audit.missingByLanguage.tr, []);
});
