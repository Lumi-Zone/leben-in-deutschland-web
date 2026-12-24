import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { renderQrSvg } from '../../src/utils/qrcode.ts';
import { LETTER_LANGUAGES, letterPdfName, letterQrUrl, lettersHash, loadLetters, renderLettersHtml } from './letters-core.mjs';
import { connect, countPages, fontFaces, printPdf, startChrome } from './print.mjs';

// Local tool, not part of the site build: run `npm run pdf:letters` after the DTZ letters or their
// layout change, and commit the PDFs and src/data/dtzLetterPdfs.json. Needs Node 24 and Google Chrome.
const data = await loadLetters();
const workDirectory = await mkdtemp(path.join(tmpdir(), 'dtz-letters-'));
const { chrome, endpoint } = startChrome(path.join(workDirectory, 'profile'));
try {
  await mkdir('public/downloads', { recursive: true });
  const client = await connect(await endpoint);
  const files = {};
  for (const lang of LETTER_LANGUAGES) {
    const qrSvg = renderQrSvg(letterQrUrl(lang), { title: 'DTZ', dark: '#182d26', light: '#eaf3ee' });
    const htmlFile = path.join(workDirectory, `${lang}.html`);
    await writeFile(htmlFile, renderLettersHtml({ lang, data, fonts: fontFaces(), qrSvg }));
    const pdf = await printPdf(client, htmlFile);
    await writeFile(path.join('public/downloads', letterPdfName(lang)), pdf);
    files[lang] = { path: `/downloads/${letterPdfName(lang)}`, bytes: pdf.length, pages: countPages(pdf) };
    console.log(lang, files[lang]);
  }
  client.close();
  await writeFile('src/data/dtzLetterPdfs.json', `${JSON.stringify({ sourceHash: lettersHash(data), files }, null, 2)}\n`);
} finally {
  chrome.kill();
  await rm(workDirectory, { recursive: true, force: true, maxRetries: 3 });
}
