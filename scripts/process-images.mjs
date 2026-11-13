// Builds public/images from the restaurant's own Instagram/WhatsApp photos in assets-src/.
// Each source is a phone screenshot: crop away the Instagram chrome, then cover the
// mute / carousel-counter overlays by cloning the plain background next to them.
// Run: pnpm images
import sharp from 'sharp';
import fs from 'node:fs';

const SRC = 'assets-src';
const OUT = 'public/images';

// crop: [left, top, width, height] in source pixels.
// patches: [x, y, w, h] — boxes refilled from their surrounding pixels.
const MUTE = (bottom) => [656, bottom - 80, 62, 60];
const BADGE = (top) => [642, top + 22, 74, 58];

const jobs = [
  ['wa-18.40.25.jpg', 'chilli-oil-garlic', [0, 0, 1179, 634], [[1052, 508, 94, 94]]],
  ['wa-18.40.26.jpg', 'crisp-tofu-fritters', [0, 0, 990, 884], []],
  ['ig-18.42.57.jpg', 'ny-baked-blueberry-cheesecake', [0, 0, 1000, 598], []],
  ['ig-18.43.21.jpg', 'crispy-chili-tofu-wrap', [0, 302, 738, 398], [MUTE(702), BADGE(302)]],
  ['ig-18.43.26.jpg', 'tofu-kathi-roll', [0, 302, 738, 398], [MUTE(702), BADGE(302)]],
  ['ig-18.43.43.jpg', 'almond-fudgy-brownie', [0, 206, 738, 568], [MUTE(776)]],
  ['ig-18.43.48.jpg', 'classic-arrabbiata', [0, 203, 738, 734], [MUTE(939)]],
  ['ig-18.43.54.jpg', 'creamy-alfredo', [0, 206, 738, 642], [MUTE(850)]],
  ['ig-18.43.58.jpg', 'creamy-herb-tofu-wrap', [0, 302, 738, 398], [MUTE(702), BADGE(302)]],
  ['ig-18.44.02.jpg', 'blueberry-cheesecake-jar', [0, 206, 738, 655], [MUTE(863)]],
  ['ig-18.44.06.jpg', 'choco-chip-cookies', [0, 206, 738, 637], [MUTE(845)]],
  ['ig-18.44.12.jpg', 'vegan-frappe', [0, 404, 738, 399], [MUTE(805), BADGE(402)]],
  ['ig-18.44.16.jpg', 'mango-milkshake', [0, 206, 738, 664], [MUTE(870)]],
  ['ig-18.44.19.jpg', 'biscoff-cheesecake-jar', [0, 206, 738, 655], [MUTE(863)]],
  ['ig-18.44.24.jpg', 'mango-cheesecake-jar', [0, 206, 738, 655], [MUTE(863)]],
  ['ig-18.44.28.jpg', 'banana-chocochip-loaf', [0, 213, 738, 735], [MUTE(950)]],
  ['ig-18.44.34.jpg', 'tofu-tikka', [0, 255, 738, 735], [MUTE(992)]],
  ['ig-18.44.39.jpg', 'biscoff-tiramisu', [0, 288, 738, 735], [MUTE(1025)]],
  ['ig-18.44.44.jpg', 'vegan-pineapple-cake', [0, 255, 738, 734], [MUTE(991)]],
  ['ig-18.44.48.jpg', 'fudgy-brownie', [0, 332, 738, 735], [MUTE(1069), BADGE(330)]],
  ['ig-18.44.52.jpg', 'signature-potato-wedges', [0, 339, 738, 735], [MUTE(1076)]],
];

// Coons-patch fill: blends the four edges around each box, so soft studio
// gradients continue through it. A little noise keeps it from looking airbrushed.
async function patch(img, patches) {
  const { data, info } = await img.removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, channels: C } = info;
  const px = (x, y, c) => data[(y * W + x) * C + c];
  for (const [x0, y0, w, h] of patches) {
    const x1 = x0 + w, y1 = y0 + h; // boundary pixels: rows y0-1, y1 and cols x0-1, x1
    for (let y = y0; y < y1; y++) {
      const v = (y - y0 + 1) / (h + 1);
      for (let x = x0; x < x1; x++) {
        const u = (x - x0 + 1) / (w + 1);
        for (let c = 0; c < C; c++) {
          const T = px(x, y0 - 1, c), B = px(x, y1, c), L = px(x0 - 1, y, c), R = px(x1, y, c);
          const TL = px(x0 - 1, y0 - 1, c), TR = px(x1, y0 - 1, c), BL = px(x0 - 1, y1, c), BR = px(x1, y1, c);
          const val = (1 - v) * T + v * B + (1 - u) * L + u * R
            - ((1 - u) * (1 - v) * TL + u * (1 - v) * TR + (1 - u) * v * BL + u * v * BR);
          data[(y * W + x) * C + c] = Math.max(0, Math.min(255, Math.round(val + (Math.random() - 0.5) * 2.5)));
        }
      }
    }
  }
  return sharp(data, { raw: info });
}

fs.mkdirSync(OUT, { recursive: true });

for (const [file, name, [left, top, width, height], patches] of jobs) {
  const full = await patch(sharp(`${SRC}/${file}`), patches);
  await full
    .extract({ left, top, width, height })
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(`${OUT}/${name}.jpg`);
  console.log(`${name}.jpg  ${width}x${height}`);
}

// Logo roundel + the printed menu, both from the official menu card.
const menu = `${SRC}/ig-18.44.57.jpg`;
const size = 226;
const circle = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 1}"/></svg>`);
await sharp(menu)
  .extract({ left: 335, top: 69, width: size, height: size })
  .composite([{ input: circle, blend: 'dest-in' }])
  .png({ palette: true, quality: 90, effort: 10 })
  .toFile(`${OUT}/logo.png`);
// App icons (Next.js file conventions) from the same roundel.
await sharp(`${OUT}/logo.png`).resize(64).png({ palette: true }).toFile('src/app/icon.png');
await sharp(`${OUT}/logo.png`).resize(180).flatten({ background: '#294837' }).png({ palette: true }).toFile('src/app/apple-icon.png');
await sharp(menu).jpeg({ quality: 88, mozjpeg: true }).toFile(`${OUT}/printed-menu.jpg`);
console.log('logo.png, printed-menu.jpg');
