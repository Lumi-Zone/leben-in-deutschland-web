import path from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

import { renderQrSvg } from '../../src/utils/qrcode.ts';
import { fontFaces, printGuides } from './print.mjs';
import { SPEAKING_LANGUAGES, loadSpeaking, photoFile, renderSpeakingHtml, speakingHash, speakingPdfName, speakingQrUrl } from './speaking-core.mjs';

// Local tool, not part of the site build: run `npm run pdf:speaking` after the DTZ speaking texts,
// photos or layout change, and commit the PDFs and src/data/dtzSpeakingPdfs.json. Needs Node 24 and Google Chrome.
const data = await loadSpeaking();
await printGuides({
  languages: SPEAKING_LANGUAGES,
  pdfName: speakingPdfName,
  metadataFile: 'src/data/dtzSpeakingPdfs.json',
  sourceHash: await speakingHash(data),
  // Chrome stores WebP uncompressed in a PDF but keeps JPEG as it is.
  prepare: (directory) => Promise.all(data.de.photos.map(({ id }) => sharp(photoFile(id)).jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(directory, `${id}.jpg`)))),
  render: (lang, directory) => renderSpeakingHtml({
    lang,
    data,
    fonts: fontFaces(),
    qrSvg: renderQrSvg(speakingQrUrl(lang), { title: 'DTZ', dark: '#182d26', light: '#eaf3ee' }),
    photoUrl: (id) => pathToFileURL(path.join(directory, `${id}.jpg`)).href,
  }),
});
