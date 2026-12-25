// Collection page photo sizes (DESIGN-DIRECTION §4 performance budget; §5 Collection 5 "look" tiles).
// From source/assets/web/products/ (names kept) it writes the daylight look photos at
//   public/img/<file> 480 w (also the LQIP source for scripts/lqip.mjs) and public/img/w720/<file> 720 w.
// Existing files are skipped. Run: node clients/<slug>/preview/scripts/collection-images.mjs, then scripts/lqip.mjs.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const web = path.join(here, '../../source/assets/web/products');
const pub = path.join(here, '../public/img');
// Keep in step with LOOKS in src/sections/col-shop/section.js
const files = [
  'la-dolce-vita-nightwear-2.webp',
  'silly-sicily-polkas-nightwear-pink-1.webp',
  'softie-pink-bow-string-nightwear-1.webp',
  'heart-velvet-nightwear-mehroon-1.webp',
];
let made = 0;
for (const f of files) {
  for (const w of [480, 720]) {
    const dir = w === 480 ? pub : path.join(pub, `w${w}`);
    await fs.mkdir(dir, { recursive: true });
    const to = path.join(dir, f);
    if (existsSync(to)) continue;
    await sharp(path.join(web, f)).resize({ width: w, withoutEnlargement: true }).webp({ quality: 72 }).toFile(to);
    made++;
  }
}
// The "Now match the whole gang" tiles (col-next) span the full width from 1024 px: 720 w only (480 w lives in img/c/).
// Keep in step with TILES in src/sections/col-next/section.js
for (const f of ['red-gingham-couple-nightwear-1.webp', 'blue-gingham-couple-nightwear-1.webp', 'hearts-on-display-kids-nightwear-1.webp']) {
  const to = path.join(pub, 'w720', f);
  if (existsSync(to)) continue;
  await sharp(path.join(web, f)).resize({ width: 720, withoutEnlargement: true }).webp({ quality: 72 }).toFile(to);
  made++;
}
console.log(`collection-images: ${made} written`);
