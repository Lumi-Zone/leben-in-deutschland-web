#!/usr/bin/env node
// Adds blog covers from Pixabay (free licence, no credit needed) and hosts them on the site.
//   npm run blog:cover -- <german-post-slug>=<pixabay-id>[@top|@bottom] [...]
// A guide without a German edition is named with its language: german-citizenship-requirements.en=<pixabay-id>.
// Writes public/blog/covers/<slug>.jpg (1280×720, also the social preview) plus WebP widths, sets `image` in the
// German post (translations inherit it) and records the source. Needs PIXABAY_API_KEY in scripts/video/.env.pixabay.local.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const sourcesFile = new URL('src/data/blogCoverSources.json', root);
const covers = new URL('public/blog/covers/', root);
const WIDTHS = [480, 768, 1280];

const jobs = process.argv.slice(2).map((arg) => {
  const match = /^([a-z0-9-]+)(\.[a-z]{2})?=(\d+)(?:@(top|bottom))?$/.exec(arg);
  if (!match) throw new Error(`Expected <slug>=<pixabay-id>[@top|@bottom], got "${arg}"`);
  return { slug: match[1], file: `${match[1]}${match[2] ?? ''}.md`, id: Number(match[3]), position: match[4] ?? 'centre' };
});
if (!jobs.length) throw new Error('Nothing to do: pass <slug>=<pixabay-id>.');

const env = await readFile(new URL('scripts/video/.env.pixabay.local', root), 'utf8');
const key = /^PIXABAY_API_KEY=(.+)$/m.exec(env)?.[1].trim();
if (!key) throw new Error('PIXABAY_API_KEY missing in scripts/video/.env.pixabay.local');

const sources = JSON.parse(await readFile(sourcesFile, 'utf8').catch(() => '{}'));

/** Pixabay allows 100 requests a minute; wait for the window when it is used up. */
async function get(url) {
  for (let attempt = 0; ; attempt += 1) {
    const response = await fetch(url);
    if (response.ok) return response;
    if (response.status !== 429 || attempt === 2) throw new Error(`Pixabay answered ${response.status}`);
    await new Promise((resolve) => setTimeout(resolve, 61_000));
  }
}

async function addCover({ slug, file, id, position }) {
  const post = new URL(`src/content/blog/${file}`, root);
  const text = await readFile(post, 'utf8');
  const taken = Object.entries(sources).find(([other, source]) => source.id === id && other !== slug);
  if (taken) throw new Error(`Photo ${id} is already the cover of ${taken[0]}`);

  const { hits: [hit] } = await (await get(`https://pixabay.com/api/?key=${key}&id=${id}`)).json();
  const photo = Buffer.from(await (await get(hit.largeImageURL)).arrayBuffer());
  const cover = await sharp(photo).resize(1280, 720, { fit: 'cover', position }).toBuffer();
  await Promise.all([
    sharp(cover).jpeg({ quality: 78, mozjpeg: true }).toFile(new URL(`${slug}.jpg`, covers).pathname),
    ...WIDTHS.map((width) => sharp(cover).resize(width).webp({ quality: 74 }).toFile(new URL(`${slug}-${width}.webp`, covers).pathname)),
  ]);

  const line = `image: "/blog/covers/${slug}.jpg"`;
  const [, frontmatter] = text.split(/^---$/m);
  const updated = /^image:.*$/m.test(frontmatter)
    ? frontmatter.replace(/^image:.*$/m, line)
    : frontmatter.replace(/^author:.*$/m, (author) => `${author}\n${line}`);
  if (!updated.includes(line)) throw new Error(`${slug}: no author line to put the image after`);
  await writeFile(post, text.replace(frontmatter, () => updated));
  sources[slug] = { source: 'pixabay', id, page: hit.pageURL, by: hit.user };
}

await mkdir(covers, { recursive: true });
const failures = [];
const queue = [...jobs];
await Promise.all(Array.from({ length: 5 }, async () => {
  for (let job = queue.shift(); job; job = queue.shift()) {
    await addCover(job).catch((error) => failures.push(`${job.slug}: ${error.message}`));
  }
}));
await writeFile(sourcesFile, `${JSON.stringify(Object.fromEntries(Object.entries(sources).sort(([a], [b]) => a.localeCompare(b))), null, 2)}\n`);
console.log(`${jobs.length - failures.length} covers written`);
if (failures.length) { console.error(failures.join('\n')); process.exitCode = 1; }
