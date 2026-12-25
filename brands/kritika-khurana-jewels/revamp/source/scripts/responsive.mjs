// Generates responsive WebP widths for every photo in public/img/ (CRO item 15: phones download small files).
// Writes public/img/w/<name>-<width>.webp and src/lib/srcset.json ({ file: { w: originalWidth, sizes: [widths] } }).
// lib/data.js reads srcset.json to add srcset to every <img> that points at public/img (see applySrcset in main.js).
// Run: node clients/kritika-khurana-jewels/preview/scripts/responsive.mjs (re-run after copying new images).
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const dir = path.join(here, '../public/img');
const outDir = path.join(dir, 'w');
const WIDTHS = [480, 800, 1200];
await fs.mkdir(outDir, { recursive: true });

const map = {};
let made = 0;
for (const f of (await fs.readdir(dir)).sort()) {
  if (!/\.webp$/i.test(f) || /^(logo|favicon)/.test(f)) continue;
  const src = path.join(dir, f);
  const { width } = await sharp(src).metadata();
  const sizes = WIDTHS.filter((w) => w < width * 0.92);
  if (!sizes.length) continue;
  for (const w of sizes) {
    const out = path.join(outDir, f.replace(/\.webp$/i, `-${w}.webp`));
    try { await fs.access(out); continue; } catch {}
    await sharp(src).resize(w).webp({ quality: w <= 480 ? 70 : 74, effort: 5 }).toFile(out);
    made++;
  }
  map[f] = { w: width, sizes };
}
await fs.writeFile(path.join(here, '../src/lib/srcset.json'), JSON.stringify(map));
console.log(`responsive: ${Object.keys(map).length} images, ${made} new files`);
