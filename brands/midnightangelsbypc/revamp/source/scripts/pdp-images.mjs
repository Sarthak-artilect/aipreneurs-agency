// Product page photo sizes (DESIGN-DIRECTION §4 performance budget "Hero media, PDP first screen"; §5 Product 2 and 5).
// From source/assets/web/products/ (names kept) it writes, for the 12 Pretty Gangsta photos and the kids twin's photo 1:
//   public/img/<file>        480 w (phone gallery slides at 1x, and the LQIP source for scripts/lqip.mjs)
//   public/img/w720/<file>   720 w (phone gallery at 2x: 260 css px; desktop grid at 1x)
//   public/img/w1080/<file>  full size (928 w; desktop grid at 2x and the zoom view)
// Existing files are skipped. Run: node clients/<slug>/preview/scripts/pdp-images.mjs, then scripts/lqip.mjs.
// Keep in step with GALLERY in src/lib/pdp.js.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const web = path.join(here, '../../source/assets/web/products');
const pub = path.join(here, '../public/img');
const files = [
  ...Array.from({ length: 12 }, (_, i) => `pretty-gangsta-tshirt-pjs-by-pc-${i + 1}.webp`),
  'pretty-gangsta-kids-tshirt-pjs-by-pc-1.webp',
];
let made = 0;
for (const f of files) {
  for (const [dir, w, q] of [[pub, 480, 70], [path.join(pub, 'w720'), 720, 68], [path.join(pub, 'w1080'), 1080, 72]]) {
    await fs.mkdir(dir, { recursive: true });
    const to = path.join(dir, f);
    if (existsSync(to)) continue;
    await sharp(path.join(web, f)).resize({ width: w, withoutEnlargement: true }).webp({ quality: q }).toFile(to);
    made++;
  }
}
console.log(`pdp-images: ${made} written`);
