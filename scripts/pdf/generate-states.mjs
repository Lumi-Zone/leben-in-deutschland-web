import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import { GERMAN_STATES } from '../../src/data/germanStates.ts';
import { renderQrSvg } from '../../src/utils/qrcode.ts';
import { appUrl, buildCatalogEntries, renderStateHtml, stateCatalogHash, statePdfFileName } from './catalog-core.mjs';
import { connect, countPages, fontFaces, prepareImages, printPdf, startChrome } from './print.mjs';

// Local tool, not part of the site build: run `npm run pdf:states` after the
// state questions change, and commit the PDFs and src/data/statePdfs.json. The
// postbuild test fails until then. Needs Node 24 and Google Chrome.
const siteQuestions = JSON.parse(await readFile('src/data/questions.json', 'utf8'));
const official = JSON.parse(await readFile('scripts/pdf/official-questions.de.json', 'utf8'));
const entries = buildCatalogEntries(siteQuestions, official).filter((entry) => entry.state);

const workDirectory = await mkdtemp(path.join(tmpdir(), 'lid-states-'));
const { chrome, endpoint } = startChrome(path.join(workDirectory, 'profile'));
try {
  await mkdir('public/downloads', { recursive: true });
  const images = await prepareImages(entries, workDirectory);
  const client = await connect(await endpoint);
  const qrSvg = renderQrSvg(appUrl('de'), { title: 'App', dark: '#182d26', light: '#eaf3ee' });
  const files = {};
  for (const { name, shortName, slug } of GERMAN_STATES) {
    const htmlFile = path.join(workDirectory, `${slug}.html`);
    await writeFile(htmlFile, renderStateHtml({ state: name, shortName, slug, entries, official, images, fonts: fontFaces(), qrSvg, wappen: pathToFileURL(path.resolve(`public/wappen/${slug}.png`)).href }));
    const pdf = await printPdf(client, htmlFile);
    await writeFile(path.join('public/downloads', statePdfFileName(slug)), pdf);
    files[slug] = { path: `/downloads/${statePdfFileName(slug)}`, bytes: pdf.length, pages: countPages(pdf) };
    console.log(`${name}: ${files[slug].pages} pages, ${Math.round(pdf.length / 1024)} KB`);
  }
  client.close();
  const metadata = {
    createdOn: new Date().toISOString().slice(0, 10),
    sourceHash: stateCatalogHash(entries, official),
    files,
  };
  await writeFile('src/data/statePdfs.json', `${JSON.stringify(metadata, null, 2)}\n`);
} finally {
  chrome.kill();
  await rm(workDirectory, { recursive: true, force: true, maxRetries: 3 });
}
