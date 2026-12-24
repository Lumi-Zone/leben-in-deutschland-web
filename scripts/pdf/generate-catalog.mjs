import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

import { GERMAN_STATES } from '../../src/data/germanStates.ts';
import { renderQrSvg } from '../../src/utils/qrcode.ts';
import {
  PDF_LANGUAGES,
  appUrl,
  buildCatalogEntries,
  catalogHash,
  pdfFileName,
  renderCatalogHtml,
} from './catalog-core.mjs';
import { connect, countPages, fontFaces, printPdf, startChrome } from './print.mjs';

// Local tool, not part of the site build: run `npm run pdf:catalog` after the
// questions change, and commit the PDFs and src/data/questionPdfs.json. The
// postbuild test fails until then. Needs Node 24 and Google Chrome.
const OUTPUT_DIRECTORY = 'public/downloads';
/** Print-sized JPEGs on white: the source PNGs have alpha and would otherwise dominate the file size. */
async function prepareImages(entries, directory) {
  const images = {};
  for (const image of new Set(entries.map((entry) => entry.image).filter(Boolean))) {
    const target = path.join(directory, `${path.basename(image, '.png')}.jpg`);
    const { width, height } = await sharp(image).metadata();
    await sharp(image).flatten({ background: '#ffffff' }).jpeg({ quality: 82, mozjpeg: true }).toFile(target);
    images[image] = { src: pathToFileURL(target).href, wide: width / height >= 1.6 };
  }
  return images;
}

const siteQuestions = JSON.parse(await readFile('src/data/questions.json', 'utf8'));
const official = JSON.parse(await readFile('scripts/pdf/official-questions.de.json', 'utf8'));
const entries = buildCatalogEntries(siteQuestions, official);

const workDirectory = await mkdtemp(path.join(tmpdir(), 'lid-catalog-'));
const { chrome, endpoint } = startChrome(path.join(workDirectory, 'profile'));
try {
  await mkdir(OUTPUT_DIRECTORY, { recursive: true });
  const images = await prepareImages(entries, workDirectory);
  const client = await connect(await endpoint);
  const files = {};
  for (const lang of PDF_LANGUAGES) {
    const qrSvg = renderQrSvg(appUrl(lang), { title: 'App', dark: '#182d26', light: '#eaf3ee' });
    const localNames = Object.fromEntries(GERMAN_STATES.map((state) => [state.name, state.localNames[lang]]));
    const html = renderCatalogHtml({ lang, entries, official, images, fonts: fontFaces(), qrSvg, localNames });
    const htmlFile = path.join(workDirectory, `${lang}.html`);
    await writeFile(htmlFile, html);
    const pdf = await printPdf(client, htmlFile);
    const target = path.join(OUTPUT_DIRECTORY, pdfFileName(lang));
    await writeFile(target, pdf);
    files[lang] = { path: `/downloads/${pdfFileName(lang)}`, bytes: (await stat(target)).size, pages: countPages(pdf) };
    console.log(`${target}: ${files[lang].pages} pages, ${(files[lang].bytes / 1048576).toFixed(1)} MB`);
  }
  client.close();
  const metadata = {
    catalogueStand: official.catalogueStand,
    answersCheckedOn: official.answersCheckedOn,
    sourceHash: catalogHash(entries, official),
    files,
  };
  await writeFile('src/data/questionPdfs.json', `${JSON.stringify(metadata, null, 2)}\n`);
} finally {
  chrome.kill();
  await rm(workDirectory, { recursive: true, force: true, maxRetries: 3 });
}
