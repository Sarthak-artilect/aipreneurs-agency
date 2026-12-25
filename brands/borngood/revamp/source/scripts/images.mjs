// Copies the shell's images from source/assets/web into public/img (original names) and writes 480 w and 960 w
// webp copies beside them (`<name>-480.webp`, `<name>-960.webp`) for srcset. Shell = the logo, the favicon and the
// first two photos of every in-stock, priced product (store cards, search, bag thumbs). Page builders copy any
// further photo they use the same way (add its file name to EXTRA or run with names as arguments).
// Then run scripts/lqip.mjs (blurred placeholders + the sampled photo grounds). Never edits a photo: resize only.
// Run: node clients/borngood/preview/scripts/images.mjs [extra-file.webp ...]
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const src = path.join(here, '../../source/assets/web');
const out = path.join(here, '../public/img');
await fs.mkdir(out, { recursive: true });

const products = JSON.parse(await fs.readFile(path.join(here, '../../source/products.json'), 'utf8'));
const inStock = products.filter((p) => p.available && p.price_min > 0);
const files = new Set();
for (const p of inStock) for (const i of [1, 2]) files.add(`products/${p.handle}-${i}.webp`);
for (const a of process.argv.slice(2)) files.add(a.includes('/') ? a : `products/${a}`);

let copied = 0, sized = 0;
for (const rel of files) {
  const from = path.join(src, rel);
  try { await fs.access(from); } catch { console.warn(`missing: ${rel}`); continue; }
  const name = path.basename(rel);
  const to = path.join(out, name);
  await fs.copyFile(from, to); copied++;
  const meta = await sharp(from).metadata();
  for (const w of [480, 960]) {
    if (meta.width <= w) continue;
    await sharp(from).resize(w).webp({ quality: 78 }).toFile(path.join(out, name.replace(/\.webp$/, `-${w}.webp`)));
    sized++;
  }
}
for (const f of ['logo-1.webp', 'favicon-1.webp']) { await fs.copyFile(path.join(src, 'brand', f), path.join(out, f)); copied++; }
// the header logo at its rendered size (≈ 152–172 css px): a 300 w copy for 1–2× screens (Lighthouse oversized-image fix)
await sharp(path.join(src, 'brand', 'logo-1.webp')).resize(300).webp({ quality: 88, effort: 6 }).toFile(path.join(out, 'logo-1-300.webp')); sized++;
console.log(`images: ${copied} copied, ${sized} resized → public/img`);
