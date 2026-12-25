import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';

import { buildCatalogEntries, renderStateHtml, stateCatalogHash } from './catalog-core.mjs';

const siteQuestions = JSON.parse(await readFile('src/data/questions.json', 'utf8'));
const official = JSON.parse(await readFile('scripts/pdf/official-questions.de.json', 'utf8'));
const metadata = JSON.parse(await readFile('src/data/statePdfs.json', 'utf8'));
const entries = buildCatalogEntries(siteQuestions, official);
const states = [...new Set(entries.map((entry) => entry.state).filter(Boolean))];
const images = Object.fromEntries(entries.filter((entry) => entry.image).map((entry) => [entry.image, { src: 'image.jpg', wide: true }]));

test('every state document holds its own ten questions with one marked answer each', () => {
  assert.equal(states.length, 16);
  for (const state of states) {
    const html = renderStateHtml({ state, slug: 'slug', entries, official, images, fonts: '', qrSvg: '<svg></svg>', wappen: 'wappen.png' });
    const blocks = html.split('<article class="q"').slice(1);
    const ids = blocks.map((block) => Number(block.match(/data-question="(\d+)"/)[1]));
    assert.deepEqual(ids, entries.filter((entry) => entry.state === state).map((entry) => entry.id), state);
    assert.equal(ids.length, 10, state);
    for (const block of blocks) assert.equal(block.match(/<li class="ok">/g)?.length, 1, state);
  }
});

test('all 16 published state PDFs match their metadata', async () => {
  assert.equal(Object.keys(metadata.files).length, 16);
  for (const file of Object.values(metadata.files)) {
    assert.equal((await stat(`public${file.path}`)).size, file.bytes, file.path);
    assert.equal(file.pages, 1, `${file.path} must fit on one sheet`);
  }
});

test('state PDFs are in step with the questions; run `npm run pdf:states` if this fails', () => {
  assert.equal(metadata.sourceHash, stateCatalogHash(entries, official));
});
