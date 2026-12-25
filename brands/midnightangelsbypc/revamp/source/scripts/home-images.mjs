// Home page photo sizes (DESIGN-DIRECTION §4 performance budget: hero flat-lay 720 w ≤ 60 KB, worn photo ≤ 90 KB).
// From source/assets/web/ (names kept) it writes:
//   public/img/<file>        480 w (also the LQIP source for scripts/lqip.mjs)
//   public/img/w720/<file>   720 w
//   public/img/w1080/<file>  1080 w (hero and look photos only)
// Existing files are skipped. Run: node clients/<slug>/preview/scripts/home-images.mjs, then scripts/lqip.mjs.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const web = path.join(here, '../../source/assets/web');
const pub = path.join(here, '../public/img');
const P = (f) => path.join(web, 'products', f);
const B = (f) => path.join(web, 'brand', f);

// [source path, widths]
const list = [
  // The Get-Up pairs (§4.1): flat-lay → worn
  [P('pretty-gangsta-tshirt-pjs-by-pc-4.webp'), [480, 720, 1080]],
  [P('pretty-gangsta-tshirt-pjs-by-pc-9.webp'), [480, 720, 1080]],
  [P('be-hot-tshirt-pjs-by-pc-2.webp'), [480, 720, 1080]],
  [P('be-hot-tshirt-pjs-by-pc-4.webp'), [480, 720, 1080]],
  [P('sardines-tshirt-pjs-by-pc-10.webp'), [480, 720, 1080]],
  [P('sardines-tshirt-pjs-by-pc-1.webp'), [480, 720, 1080]],
  // SLAY look, print studio, SLEEP lead
  [P('amalfi-tshirt-pjs-by-pc-1.webp'), [480, 720, 1080]],
  [P('pretty-gangsta-tshirt-pjs-by-pc-5.webp'), [480, 720]],
  [B('home-image-7.webp'), [480, 720]],
];
const dirFor = (w) => (w === 480 ? pub : path.join(pub, `w${w}`));
let made = 0;
for (const [src, widths] of list) {
  for (const w of widths) {
    const dir = dirFor(w);
    await fs.mkdir(dir, { recursive: true });
    const to = path.join(dir, path.basename(src));
    if (existsSync(to)) continue;
    await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: w >= 1080 ? 66 : 72 }).toFile(to);
    made++;
  }
}
console.log(`home-images: ${made} written`);
