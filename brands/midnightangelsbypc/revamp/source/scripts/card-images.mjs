// Store-card and search image sizes (DESIGN-DIRECTION §4 performance budget: card images 360 w ≤ 35 KB).
// For every sellable product in source/products.json it writes, from source/assets/web/products/ (names kept):
//   public/img/c/<file>  480 w card copies of image 1 and image 2 (picks from src/lib/curation.json, default [1, 2])
//   public/img/t/<file>  160 w thumbs of image 1 (search rows, bag lines)
//   public/img/s/<file>  360 w copies of image 1 for the EAGER handles only (srcset of the first-screen collection
//                        cards: phone LCP; lib/card.js adds the srcset only to eager cards)
// Existing files are skipped. Run: node clients/<slug>/preview/scripts/card-images.mjs  (re-run after editing curation.json)
import sharp from 'sharp';
import fs from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const src = path.join(here, '../../source/assets/web/products');
const products = JSON.parse(readFileSync(path.join(here, '../../source/products.json'), 'utf8'));
const cur = JSON.parse(readFileSync(path.join(here, '../src/lib/curation.json'), 'utf8'));
const out = { c: path.join(here, '../public/img/c'), t: path.join(here, '../public/img/t'), s: path.join(here, '../public/img/s') };
await fs.mkdir(out.c, { recursive: true });
await fs.mkdir(out.t, { recursive: true });
await fs.mkdir(out.s, { recursive: true });

// The first two cards of the collection grid (Featured = the collection's own order): the only eager store cards.
const cols = JSON.parse(readFileSync(path.join(here, '../../source/collections.json'), 'utf8'));
const colList = Array.isArray(cols) ? cols : Object.values(cols);
const EAGER = new Set((colList.find((c) => c.handle === 'all-sleepwear-women')?.product_handles || []).slice(0, 2));

let made = 0, skipped = 0, missing = 0;
async function make(file, dir, width, quality) {
  const from = path.join(src, file);
  const to = path.join(out[dir], file);
  if (!existsSync(from)) { missing++; return; }
  if (existsSync(to)) { skipped++; return; }
  await sharp(from).resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(to);
  made++;
}
for (const p of products) {
  if (p.category === 'OPTIONS_HIDDEN_PRODUCT') continue;
  const [a, b] = cur[p.handle]?.img || [1, 2];
  await make(`${p.handle}-${a}.webp`, 'c', 480, 70);
  await make(`${p.handle}-${b}.webp`, 'c', 480, 70);
  await make(`${p.handle}-${a}.webp`, 't', 160, 70);
  if (EAGER.has(p.handle)) await make(`${p.handle}-${a}.webp`, 's', 360, 68);
}
console.log(`card-images: ${made} written, ${skipped} kept, ${missing} source files missing`);
