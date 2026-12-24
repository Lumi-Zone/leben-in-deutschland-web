import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

import { LETTER_LANGUAGES, badge, esc, guideStyles, htmlLanguage, isRtl, loadLetters } from './letters-core.mjs';

// Layout of the DTZ speaking PDFs, shared by the generator and the postbuild test (Node 20).

export const SPEAKING_LANGUAGES = LETTER_LANGUAGES;
export const speakingPdfName = (lang) => `dtz-b1-sprechen-${lang}.pdf`;
export const photoFile = (id) => `public/dtz/sprechen/${id}.webp`;
const pageUrl = (lang) => `https://lid-einbuergerung.de/${lang}/dtz/sprechen/`;
export const speakingQrUrl = (lang) => `${pageUrl(lang)}?utm_source=dtz-speaking-pdf&utm_medium=qr`;

export async function loadSpeaking() {
  const letters = await loadLetters();
  return Object.fromEntries(await Promise.all(SPEAKING_LANGUAGES.map(async (lang) => {
    const content = JSON.parse(await readFile(new URL(`../../src/data/dtz/speaking/${lang}.json`, import.meta.url), 'utf8'));
    return [lang, { ...content, ui: { ...content.ui, independence: letters[lang].ui.independence } }];
  })));
}

/** Covers text, layout and photos, so a stale PDF fails the build after any of them changes. */
export async function speakingHash(data) {
  const hash = createHash('sha256');
  for (const lang of SPEAKING_LANGUAGES) hash.update(renderSpeakingHtml({ lang, data, fonts: '', qrSvg: '', photoUrl: (id) => id }));
  for (const photo of data.de.photos) hash.update(await readFile(photoFile(photo.id)));
  return hash.digest('hex');
}

export function renderSpeakingHtml({ lang, data, fonts, qrSvg, photoUrl }) {
  const { ui, ...own } = data[lang];
  const german = data.de;
  const rtl = isRtl(lang);
  const translate = lang === 'de' ? null : own;
  const de = (text) => `<div lang="de" dir="ltr">${text}</div>`;
  const other = (text) => `<div class="t" lang="${htmlLanguage(lang)}" dir="${rtl ? 'rtl' : 'ltr'}">${esc(text)}</div>`;
  const row = (number, text, translated) => `<div class="row">${badge(number)}${de(text)}${translate ? other(translated) : ''}</div>`;
  const title = (item, kind) => translate?.[kind][item.id].title ?? item.title;

  const photoPages = german.photos.map((photo, index) => {
    const texts = translate?.photos[photo.id];
    return `<section class="letter" id="foto-${photo.id}">
  <p class="area" lang="de" dir="ltr">Teil 2 · ${index + 1} · ${esc(photo.topic)}</p>
  <h2>${esc(title(photo, 'photos'))}</h2>
  <img class="photo" src="${esc(photoUrl(photo.id))}" alt="${esc(texts?.title ?? photo.alt)}">
  <h3>${esc(ui.answer)}</h3>
  <div class="paper">${photo.lines.map(([step, text], i) => row(step, esc(text), texts?.lines[i])).join('')}</div>
  <h3>${esc(ui.questions)}</h3>
  ${photo.questions.map(([level, question, answer], i) => row(0, `<strong>${level}: ${esc(question)}</strong>`, texts?.questions[i][0]) + row(0, esc(answer), texts?.questions[i][1])).join('')}
</section>`;
  }).join('\n');

  const planPages = german.plans.map((plan, index) => {
    const texts = translate?.plans[plan.id];
    return `<section class="letter" id="dialog-${plan.id}">
  <p class="area" lang="de" dir="ltr">Teil 3 · ${index + 1}</p>
  <h2>${esc(title(plan, 'plans'))}</h2>
  <h3>${esc(ui.task)}</h3>
  ${row(0, esc(plan.situation), texts?.situation)}
  <h3>${esc(ui.notes)}</h3>
  ${plan.notes.map((note, i) => row(i + 1, esc(note), texts?.notes[i])).join('')}
  <h3>${esc(ui.dialogue)}</h3>
  <div class="paper">${plan.lines.map(([speaker, note, text], i) => row(note, `<strong>${speaker}:</strong> ${esc(text)}`, texts?.lines[i])).join('')}</div>
</section>`;
  }).join('\n');

  const list = (kind, part) => german[kind][part].map((text, i) => row(0, esc(text), translate?.[kind][part][i])).join('');
  const contents = (items, kind, prefix) => items.map((item, i) => `<li><a href="#${prefix}-${item.id}">${i + 1}. ${esc(title(item, kind))}</a></li>`).join('');
  const promo = `<aside class="promo"><div class="qr">${qrSvg}</div><div><h3>${esc(ui.appTitle)}</h3><p>${esc(ui.appText)}</p><a href="${esc(speakingQrUrl(lang))}">${esc(pageUrl(lang).replace('https://', ''))}</a></div></aside>`;

  return `<!doctype html>
<html lang="${htmlLanguage(lang)}" dir="${rtl ? 'rtl' : 'ltr'}">
<head><meta charset="utf-8"><title>${esc(ui.title)}</title>
<style>${guideStyles({ fonts, rtl, translate })}
.photo { display: block; width: ${translate ? 92 : 112}mm; margin: 2.5mm auto 0; border-radius: 2mm; }
${translate ? '.letter { font-size: 10pt; line-height: 1.42; } .letter .t { font-size: 9.3pt; } .letter .row { margin-top: 1.2mm; } .letter h3 { margin-top: 3.5mm; }' : ''}
.toc { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; }
.toc ol { list-style: none; margin: 0; }
.toc li { padding: .7mm 0; font-size: 10pt; }
.toc a { text-decoration: none; }
</style></head>
<body>
<section class="cover">
  <p class="eyebrow" lang="de" dir="${rtl ? 'rtl' : 'ltr'}">Deutsch-Test für Zuwanderer (DTZ) · Sprechen</p>
  <h1>${esc(ui.title)}</h1>
  <p class="intro">${esc(ui.pdfIntro)}</p>
  <h3>${esc(ui.studyTitle)}</h3>
  <ol>${ui.study.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>
  <div class="toc">
    <div><h3>${esc(ui.photosTitle)}</h3><ol>${contents(german.photos, 'photos', 'foto')}</ol></div>
    <div><h3>${esc(ui.plansTitle)}</h3><ol>${contents(german.plans, 'plans', 'dialog')}</ol></div>
  </div>
  ${promo}
  <div class="legal"><p>${esc(ui.note)}</p><p>${esc(ui.independence)}</p></div>
</section>
${photoPages}
${planPages}
<section class="practice">
  <h2>${esc(ui.phrases2)}</h2>${list('phrases', 2)}
  <h2 style="margin-top:7mm">${esc(ui.phrases3)}</h2>${list('phrases', 3)}
</section>
<section class="practice">
  <h2>${esc(ui.topics2)}</h2>${list('topics', 2)}
  <h2 style="margin-top:7mm">${esc(ui.topics3)}</h2>${list('topics', 3)}
  <p class="legal">${esc(ui.topicsNote)}</p>
  ${promo}
</section>
</body></html>`;
}
