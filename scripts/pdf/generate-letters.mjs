import { renderQrSvg } from '../../src/utils/qrcode.ts';
import { LETTER_LANGUAGES, letterPdfName, letterQrUrl, lettersHash, loadLetters, renderLettersHtml } from './letters-core.mjs';
import { fontFaces, printGuides } from './print.mjs';

// Local tool, not part of the site build: run `npm run pdf:letters` after the DTZ letters or their
// layout change, and commit the PDFs and src/data/dtzLetterPdfs.json. Needs Node 24 and Google Chrome.
const data = await loadLetters();
await printGuides({
  languages: LETTER_LANGUAGES,
  pdfName: letterPdfName,
  metadataFile: 'src/data/dtzLetterPdfs.json',
  sourceHash: lettersHash(data),
  render: (lang) => renderLettersHtml({
    lang,
    data,
    fonts: fontFaces(),
    qrSvg: renderQrSvg(letterQrUrl(lang), { title: 'DTZ', dark: '#182d26', light: '#eaf3ee' }),
  }),
});
