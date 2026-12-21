import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

// Generate each preview once for all languages. The full quiz keeps its original PNG.
const directory = join(process.cwd(), 'public/question-images/states');

export async function getStaticPaths() {
  return (await readdir(directory))
    .filter((file) => file.endsWith('.png'))
    .map((file) => ({ params: { name: file.slice(0, -4) }, props: { file } }));
}

export async function GET({ props }: { props: { file: string } }) {
  const preview = await sharp(join(directory, props.file)).webp({ quality: 85 }).toBuffer();
  return new Response(new Uint8Array(preview), { headers: { 'Content-Type': 'image/webp' } });
}
