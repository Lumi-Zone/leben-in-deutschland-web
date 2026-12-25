import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const blog = new URL('../src/content/blog/', import.meta.url);
const publicDir = new URL('../public', import.meta.url).pathname;
const posts = readdirSync(blog).filter((file) => file.endsWith('.md')).map((file) => ({
  file,
  image: /^image:\s*"?([^"\n]+)/m.exec(readFileSync(new URL(file, blog), 'utf8').split(/^---$/m)[1])?.[1].trim(),
}));
const files = new Set(posts.map(({ file }) => file));
/** The German edition, or the only one there is: it carries the cover of its translations. */
const isSource = ({ file }) => file.split('.').length === 2 || !files.has(`${file.split('.')[0]}.md`);
const photoKey = (image) => image.split('?')[0];

test('every guide has its own cover and no two share one', () => {
  const owners = new Map();
  for (const { file, image } of posts.filter(isSource)) {
    assert(image, `${file} has no cover: npm run blog:cover -- <slug>=<pixabay-id>`);
    const key = photoKey(image);
    assert(!owners.has(key), `${file} and ${owners.get(key)} use the same cover`);
    owners.set(key, file);
  }
});

test('translations leave the cover to the German post', () => {
  assert.deepEqual(posts.filter((post) => !isSource(post) && post.image).map(({ file }) => file), []);
});

test('self-hosted covers exist in every size', () => {
  for (const { file, image } of posts) {
    if (!image?.startsWith('/')) continue;
    for (const path of [image, ...[480, 768, 1280].map((width) => image.replace(/\.jpg$/, `-${width}.webp`))]) {
      assert(existsSync(publicDir + path), `${file}: ${path} is missing`);
    }
  }
});
