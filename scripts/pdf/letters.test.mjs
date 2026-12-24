import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';

import { LETTER_LANGUAGES, lettersHash, loadLetters } from './letters-core.mjs';

const data = await loadLetters();
const metadata = JSON.parse(await readFile('src/data/dtzLetterPdfs.json', 'utf8'));
const { letters } = data.de;

test('there are twelve letters, each for its own topic area', () => {
  assert.equal(letters.length, 12);
  assert.equal(new Set(letters.map((letter) => letter.area)).size, 12);
  assert.equal(new Set(letters.map((letter) => letter.id)).size, 12);
});

test('every letter answers all four key points in order and stays formal', () => {
  for (const letter of letters) {
    assert.equal(letter.points.length, 4, letter.id);
    assert.deepEqual(letter.body.map(([point]) => point), [1, 2, 3, 4, 0], letter.id);
    const text = letter.body.map(([, line]) => line).join(' ');
    assert.match(text, /\b(Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem)\b/, letter.id);
    assert.doesNotMatch(text, /\b(du|dir|dich|dein|deine)\b/i, letter.id);
  }
});

for (const lang of LETTER_LANGUAGES.filter((item) => item !== 'de')) {
  test(`${lang}: every German line has a translation`, () => {
    assert.deepEqual(Object.keys(data[lang].letters), letters.map((letter) => letter.id));
    for (const letter of letters) {
      const translated = data[lang].letters[letter.id];
      assert.equal(translated.points.length, 4, letter.id);
      assert.equal(translated.body.length, letter.body.length, letter.id);
      assert.ok([translated.title, translated.situation, ...translated.points, ...translated.body].every((value) => value.trim()), letter.id);
    }
  });

  test(`${lang}: numbers in the translation match the German letter`, () => {
    const digits = (value) => (value.replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x6f0)).match(/\d+/g) ?? []).sort();
    for (const letter of letters) {
      letter.body.forEach(([, line], index) => {
        // Slavic floors count from the ground floor: "2. Stock" is the third floor, written as a word.
        const german = line.replace('2. Stock', '');
        const other = data[lang].letters[letter.id].body[index].replace(/2\. katta/, '');
        // English writes afternoon hours on the 12-hour clock.
        const to24 = lang === 'en' ? other.replace(/(\d+) p\.m\./g, (_, hour) => String(Number(hour) + 12)) : other;
        assert.deepEqual(digits(to24), digits(german), `${letter.id}: ${other}`);
      });
    }
  });
}

test('published PDFs are in step with the letters; run `npm run pdf:letters` if this fails', async () => {
  assert.equal(metadata.sourceHash, lettersHash(data));
  for (const lang of LETTER_LANGUAGES) {
    assert.equal((await stat(`public${metadata.files[lang].path}`)).size, metadata.files[lang].bytes, lang);
    assert.equal(metadata.files[lang].pages, letters.length + 2, lang);
  }
});
