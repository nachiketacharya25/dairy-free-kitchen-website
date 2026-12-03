// Cuts the dish out of each processed photo in public/images → transparent WebP
// in public/images/cutouts, and writes src/content/cutouts.json (src + size).
// Run: pnpm cutouts
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { removeBackground } from '@imgly/background-removal-node';

const SRC = 'public/images';
const OUT = 'public/images/cutouts';
const SKIP = new Set(['logo.png', 'printed-menu.jpg']);
const MAX = 1100; // sources are ~738px; a modest upscale is all they can take

await mkdir(OUT, { recursive: true });
const manifest = {};

for (const file of (await readdir(SRC)).filter((f) => f.endsWith('.jpg') && !SKIP.has(f)).sort()) {
  const slug = path.basename(file, '.jpg');
  const input = new Blob([await readFile(path.join(SRC, file))], { type: 'image/jpeg' });
  const cut = Buffer.from(await (await removeBackground(input)).arrayBuffer());
  const { data, info } = await sharp(cut)
    .trim({ threshold: 12 })
    .resize({ width: MAX, height: MAX, fit: 'inside', kernel: 'lanczos3' })
    .webp({ quality: 86, alphaQuality: 90 })
    .toBuffer({ resolveWithObject: true });
  await writeFile(path.join(OUT, `${slug}.webp`), data);
  manifest[slug] = { src: `/images/cutouts/${slug}.webp`, width: info.width, height: info.height };
  console.log(slug, `${info.width}x${info.height}`, `${Math.round(data.length / 1024)}KB`);
}

await writeFile('src/content/cutouts.json', JSON.stringify(manifest, null, 2) + '\n');
