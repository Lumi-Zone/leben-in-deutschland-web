import { mkdir, readFile } from 'node:fs/promises';
import sharp from 'sharp';

import { GERMAN_STATES } from '../src/data/germanStates.ts';
import { buildCatalogEntries } from './pdf/catalog-core.mjs';

// Cuts each state's coat of arms out of its official "Welches Wappen gehört zu …?"
// picture: four emblems in a row with a number below. The answer key picks the emblem.
// Local tool: run `npm run wappen` and commit public/wappen/.
const siteQuestions = JSON.parse(await readFile('src/data/questions.json', 'utf8'));
const official = JSON.parse(await readFile('scripts/pdf/official-questions.de.json', 'utf8'));
const entries = buildCatalogEntries(siteQuestions, official);

/** Ranges of consecutive marked positions. */
function ranges(marks) {
  const found = [];
  marks.forEach((marked, index) => {
    if (!marked) return;
    if (found.length && found.at(-1)[1] === index - 1) found.at(-1)[1] = index;
    else found.push([index, index]);
  });
  return found;
}

/** Makes the white paper around the shield transparent; white areas inside its outline stay. */
function clearBackground(data, { width, height }) {
  const lightness = (index) => Math.min(data[index * 4], data[index * 4 + 1], data[index * 4 + 2]);
  const outside = new Set();
  const queue = [];
  const visit = (x, y) => {
    const index = y * width + x;
    if (x < 0 || y < 0 || x >= width || y >= height || outside.has(index) || lightness(index) < 236) return;
    outside.add(index);
    queue.push([x, y]);
  };
  for (let x = 0; x < width; x += 1) { visit(x, 0); visit(x, height - 1); }
  for (let y = 0; y < height; y += 1) { visit(0, y); visit(width - 1, y); }
  while (queue.length) {
    const [x, y] = queue.pop();
    visit(x + 1, y); visit(x - 1, y); visit(x, y + 1); visit(x, y - 1);
  }
  for (const index of outside) data[index * 4 + 3] = 0;
  return outside.size / (width * height);
}

await mkdir('public/wappen', { recursive: true });
for (const { name, slug } of GERMAN_STATES) {
  const entry = entries.find((item) => item.state === name && item.number === 301);
  const { data, info } = await sharp(entry.image).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const inked = (x, y) => {
    const offset = (y * info.width + x) * 4;
    return data[offset + 3] > 40 && Math.min(data[offset], data[offset + 1], data[offset + 2]) < 235;
  };
  const span = (length) => Array.from({ length }, (_, index) => index);
  const columns = ranges(span(info.width).map((x) => span(info.height).some((y) => inked(x, y)))).filter(([from, to]) => to - from > 30);
  if (columns.length !== 4) throw new Error(`${name}: found ${columns.length} emblems instead of 4`);
  const [left, right] = columns[entry.correct];
  const rows = ranges(span(info.height).map((y) => span(right - left + 1).some((x) => inked(left + x, y))));
  const [top, bottom] = rows.sort((a, b) => (b[1] - b[0]) - (a[1] - a[0]))[0];
  const area = { left, top, width: right - left + 1, height: bottom - top + 1 };
  const crop = await sharp(entry.image).flatten({ background: '#ffffff' }).extract(area).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const cleared = clearBackground(crop.data, crop.info);
  // Only corners and gaps around a crown may go; more means the fill leaked through the outline.
  if (cleared > 0.35) throw new Error(`${name}: ${Math.round(cleared * 100)} % of the emblem became transparent`);
  await sharp(crop.data, { raw: { width: crop.info.width, height: crop.info.height, channels: 4 } }).png().toFile(`public/wappen/${slug}.png`);
  console.log(`${name}: ${area.width}×${area.height}, ${Math.round(cleared * 100)} % cleared`);
}
