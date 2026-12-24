import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

// Pure layout of the DTZ letter PDFs, shared by the generator and the postbuild test (Node 20: no TypeScript imports).

export const LETTER_LANGUAGES = ['de', 'en', 'tr', 'ar', 'ua', 'ru', 'fa'];
const RTL = new Set(['ar', 'fa']);
export const isRtl = (lang) => RTL.has(lang);
export const htmlLanguage = (lang) => (lang === 'ua' ? 'uk' : lang);
const SITE = 'lid-einbuergerung.de';

export const letterPdfName = (lang) => `dtz-b1-briefe-${lang}.pdf`;
/** The page works on every phone; it links on to the App Store. */
export const letterPageUrl = (lang) => `https://${SITE}/${lang}/dtz/brief-beispiele/`;
export const letterQrUrl = (lang) => `${letterPageUrl(lang)}?utm_source=dtz-letters-pdf&utm_medium=qr`;

export async function loadLetters() {
  return Object.fromEntries(await Promise.all(LETTER_LANGUAGES.map(async (lang) => (
    [lang, JSON.parse(await readFile(new URL(`../../src/data/dtz/letters/${lang}.json`, import.meta.url), 'utf8'))]
  ))));
}

/** Covers text and layout, so a stale PDF fails the build after either changes. */
export const lettersHash = (data) => createHash('sha256')
  .update(LETTER_LANGUAGES.map((lang) => renderLettersHtml({ lang, data, fonts: '', qrSvg: '' })).join('\n'))
  .digest('hex');

export const esc = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
export const badge = (number) => (number ? `<b class="n">${number}</b>` : '<i class="n"></i>');

/** Print styles of all DTZ guides; `translate` adds the second column. */
export const guideStyles = ({ fonts, rtl, translate }) => `${fonts}
@page { size: A4; margin: 15mm 15mm 17mm;
  @bottom-left { content: "DTZ B1 · ${SITE}"; font: 8pt 'Noto Sans', sans-serif; color: #5b6b64; }
  @bottom-right { content: counter(page) " / " counter(pages); font: 8pt 'Noto Sans', sans-serif; color: #5b6b64; direction: ltr; }
}
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font: 11pt/1.5 'Noto Sans', 'Noto Sans Arabic', sans-serif; color: #182d26; }
h1, h2, h3, h4, p, ul, ol { margin: 0; padding: 0; }
h1 { margin-top: 2mm; font-size: 25pt; line-height: 1.25; }
h2 { font-size: 18pt; line-height: 1.3; }
h3 { margin: 5mm 0 1.5mm; font-size: 10.5pt; color: #1f5f47; }
h4 { font-size: 9pt; color: #1f5f47; }
a { color: #1f5f47; }
.eyebrow, .area { font-size: 10pt; font-weight: 700; color: #1f5f47; }
.area { text-align: ${rtl ? 'right' : 'left'}; }
.intro { margin-top: 4mm; font-size: 12pt; }
.cover ol { margin-inline-start: 6mm; }
.cover .contents { list-style: none; margin: 0; columns: 2; column-gap: 8mm; }
.contents li { padding: .7mm 0; font-size: 10pt; break-inside: avoid; }
.contents a { text-decoration: none; }
.legal { margin-top: 6mm; font-size: 9pt; color: #4a5c55; }
.letter, .practice { break-before: page; }
.row { display: grid; direction: ltr; grid-template-columns: 6mm 1fr${translate ? ' 1fr' : ''}; column-gap: 3mm; margin-top: 1.6mm; break-inside: avoid; }
.subject > div { grid-column: 2 / -1; }
.n { display: block; width: 5.4mm; height: 5.4mm; margin-top: .3mm; border-radius: 50%; font: 700 8.5pt/5.4mm 'Noto Sans', sans-serif; text-align: center; }
b.n { background: #1f5f47; color: #fff; }
.t { color: #42564e; font-size: 10pt; }
.paper { padding: 2.5mm 4mm 4mm; border-radius: 3mm; background: #f1f7f4; }
.compare { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; margin-top: 5mm; break-inside: avoid; }
.compare > div { padding: 3mm; border: .3mm solid #cfdcd5; border-radius: 2mm; }
.compare > .better { border-color: #1f5f47; }
.promo { display: flex; align-items: center; gap: 6mm; margin-top: 6mm; padding: 4mm; border-radius: 3mm; background: #eaf3ee; break-inside: avoid; }
.promo .qr { flex: none; width: 30mm; height: 30mm; }
.promo .qr svg { display: block; width: 100%; height: 100%; }
.promo h3 { margin: 0; font-size: 12.5pt; }
.promo p { margin: 1mm 0; font-size: 10pt; }
.promo a { font-size: 9pt; font-weight: 700; direction: ltr; unicode-bidi: isolate; }
.checklist { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 1.5mm 6mm; font-size: 10pt; }
.checklist li { display: flex; gap: 2mm; }
.checklist li::before { content: ''; flex: none; width: 3.6mm; height: 3.6mm; margin-top: .9mm; border: .35mm solid #1f5f47; }
.line { height: 9mm; border-bottom: .25mm solid #9fb3aa; }`;

function germanGreeting(letter) {
  if (letter.greeting === 'sir') return 'Sehr geehrte Damen und Herren,';
  return `${letter.greeting === 'frau' ? 'Sehr geehrte Frau' : 'Sehr geehrter Herr'} ${letter.name},`;
}

export function renderLettersHtml({ lang, data, fonts, qrSvg }) {
  const { ui } = data[lang];
  const { letters } = data.de;
  const rtl = isRtl(lang);
  const translate = lang === 'de' ? null : data[lang].letters;
  const de = (text) => `<div lang="de" dir="ltr">${text}</div>`;
  // German always stays on the left, whatever the direction of the document.
  const row = (number, german, other) => (translate
    ? `<div class="row">${badge(number)}${de(german)}<div class="t" lang="${htmlLanguage(lang)}" dir="${rtl ? 'rtl' : 'ltr'}">${other ?? ''}</div></div>`
    : `<div class="row">${badge(number)}${de(german)}</div>`);

  const pages = letters.map((letter, index) => {
    const other = translate?.[letter.id];
    const greeting = other && ui[letter.greeting].replace('{name}', letter.name ?? '');
    return `<section class="letter" id="brief-${letter.id}">
  <p class="area" lang="de" dir="ltr">${index + 1} · ${esc(letter.area)}</p>
  <h2>${esc(other?.title ?? letter.title)}</h2>
  <h3>${esc(ui.task)}</h3>
  ${row(0, esc(letter.situation), other && esc(other.situation))}
  <h3>${esc(ui.points)}</h3>
  ${letter.points.map((point, i) => row(i + 1, esc(point), other && esc(other.points[i]))).join('')}
  <h3>${esc(ui.letter)}</h3>
  <div class="paper">
    <div class="row subject">${badge(0)}${de(`<strong>Betreff: ${esc(letter.subject)}</strong>`)}</div>
    ${row(0, esc(germanGreeting(letter)), other && esc(greeting))}
    ${letter.body.map(([point, text], i) => row(point, esc(text), other && esc(other.body[i]))).join('')}
    ${row(0, `Mit freundlichen Grüßen<br>${esc(letter.signature)}`, other && esc(ui.closing))}
  </div>
  <div class="compare"><div><h4>${esc(ui.simple)}</h4>${de(esc(letter.simple))}</div><div class="better"><h4>${esc(ui.better)}</h4>${de(esc(letter.better))}</div></div>
</section>`;
  }).join('\n');

  const promo = `<aside class="promo"><div class="qr">${qrSvg}</div><div><h3>${esc(ui.appTitle)}</h3><p>${esc(ui.appText)}</p><a href="${esc(letterQrUrl(lang))}">${esc(letterPageUrl(lang).replace('https://', ''))}</a></div></aside>`;

  return `<!doctype html>
<html lang="${htmlLanguage(lang)}" dir="${rtl ? 'rtl' : 'ltr'}">
<head><meta charset="utf-8"><title>DTZ B1: ${esc(ui.title)}</title>
<style>
${guideStyles({ fonts, rtl, translate })}
</style></head>
<body>
<section class="cover">
  <p class="eyebrow" lang="de" dir="${rtl ? 'rtl' : 'ltr'}">Deutsch-Test für Zuwanderer (DTZ) · Schreiben</p>
  <h1>${esc(ui.title)}</h1>
  <p class="intro">${esc(ui.pdfIntro)}</p>
  <h3>${esc(ui.studyTitle)}</h3>
  <ol>${ui.study.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>
  <h3>${esc(ui.contents)}</h3>
  <ol class="contents">${letters.map((letter, i) => `<li><a href="#brief-${letter.id}">${i + 1}. ${esc(translate?.[letter.id].title ?? letter.title)}</a></li>`).join('')}</ol>
  ${promo}
  <div class="legal"><p>${esc(ui.note)}</p><p>${esc(ui.independence)}</p></div>
</section>
${pages}
<section class="practice">
  <h2>${esc(ui.practiceTitle)}</h2>
  ${'<div class="line"></div>'.repeat(17)}
  <h3>${esc(ui.checklistTitle)}</h3>
  <ul class="checklist">${ui.checklist.map((item) => `<li><span>${esc(item)}</span></li>`).join('')}</ul>
  ${promo}
</section>
</body></html>`;
}
