import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';

import { SPEAKING_LANGUAGES, loadSpeaking, speakingHash } from './speaking-core.mjs';

const data = await loadSpeaking();
const metadata = JSON.parse(await readFile('src/data/dtzSpeakingPdfs.json', 'utf8'));
const { photos, plans, phrases, topics } = data.de;

test('photos come in pairs per topic and every answer follows the three steps', () => {
  assert.equal(photos.length, 6);
  for (const topic of new Set(photos.map((photo) => photo.topic))) assert.equal(photos.filter((photo) => photo.topic === topic).length, 2, topic);
  for (const photo of photos) {
    assert.deepEqual(photo.lines.map(([step]) => step), [1, 1, 2, 3, 3], photo.id);
    assert.deepEqual(photo.questions.map(([level]) => level), ['A2', 'B1'], photo.id);
  }
});

test('partners take turns and cover all notes in order', () => {
  assert.equal(plans.length, 6);
  for (const plan of plans) {
    assert.equal(plan.notes.length, 5, plan.id);
    plan.lines.forEach(([speaker], index) => assert.equal(speaker, index % 2 ? 'B' : 'A', `${plan.id} ${index}`));
    const notes = plan.lines.map(([, note]) => note);
    assert.equal(notes.pop(), 0, plan.id);
    assert.deepEqual([...new Set(notes)], [1, 2, 3, 4, 5], plan.id);
    assert.doesNotMatch(plan.lines.map(([, , text]) => text).join(' '), /\b(Ihnen|Ihre?[nmrs]?)\b/, plan.id);
  }
});

const digits = (value) => (value.replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x6f0)).match(/\d+/g) ?? []).sort();
const to24 = (value) => value.replace(/(\d+) p\.m\./g, (_, hour) => String(Number(hour) + 12));

for (const lang of SPEAKING_LANGUAGES.filter((item) => item !== 'de')) {
  test(`${lang}: every German line has a translation with the same numbers`, () => {
    const own = data[lang];
    const compare = (german, translated, label) => {
      assert.equal(translated.length, german.length, label);
      german.forEach((line, index) => {
        assert.ok(translated[index].trim(), label);
        assert.deepEqual(digits(to24(translated[index])), digits(line), `${label}: ${translated[index]}`);
      });
    };
    assert.deepEqual(Object.keys(own.ui).sort(), Object.keys(data.de.ui).sort());
    for (const part of [2, 3]) {
      compare(phrases[part], own.phrases[part], `phrases ${part}`);
      compare(topics[part], own.topics[part], `topics ${part}`);
    }
    assert.deepEqual(Object.keys(own.photos), photos.map((photo) => photo.id));
    for (const photo of photos) {
      compare(photo.lines.map(([, text]) => text), own.photos[photo.id].lines, photo.id);
      photo.questions.forEach(([, ...pair], index) => compare(pair, own.photos[photo.id].questions[index], photo.id));
    }
    assert.deepEqual(Object.keys(own.plans), plans.map((plan) => plan.id));
    for (const plan of plans) {
      compare([plan.title, plan.situation], [own.plans[plan.id].title, own.plans[plan.id].situation], plan.id);
      compare(plan.notes, own.plans[plan.id].notes, plan.id);
      compare(plan.lines.map(([, , text]) => text), own.plans[plan.id].lines, plan.id);
    }
  });
}

test('published PDFs are in step with texts and photos; run `npm run pdf:speaking` if this fails', async () => {
  assert.equal(metadata.sourceHash, await speakingHash(data));
  for (const lang of SPEAKING_LANGUAGES) {
    assert.equal((await stat(`public${metadata.files[lang].path}`)).size, metadata.files[lang].bytes, lang);
    // Cover, one page per photo and dialogue, phrases, topics: nothing may spill onto an extra page.
    assert.equal(metadata.files[lang].pages, photos.length + plans.length + 3, lang);
  }
});
