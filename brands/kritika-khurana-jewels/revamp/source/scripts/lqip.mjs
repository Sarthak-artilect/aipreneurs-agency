// Generates src/lib/lqip.json: a 24 px blurred webp (base64) per image in public/img/.
// Used as the background of card and portal media so nothing renders as a flat box while photos load.
// Run: node clients/kritika-khurana-jewels/preview/scripts/lqip.mjs (re-run after copying new images).
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const dir = path.join(here, '../public/img');
const out = {};
for (const f of (await fs.readdir(dir)).sort()) {
  if (!/\.(webp|jpe?g|png)$/i.test(f) || /^(logo|favicon)/.test(f)) continue;
  const buf = await sharp(path.join(dir, f)).resize(24).blur(1.2).webp({ quality: 40 }).toBuffer();
  out[f] = `data:image/webp;base64,${buf.toString('base64')}`;
}
await fs.writeFile(path.join(here, '../src/lib/lqip.json'), JSON.stringify(out, null, 0));
console.log(`lqip: ${Object.keys(out).length} images`);
