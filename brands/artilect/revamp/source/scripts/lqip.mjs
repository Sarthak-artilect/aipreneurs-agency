// Generates src/lib/lqip.json: a 24 px blurred webp (base64) per image in public/img/, v3/ and v6/.
// Used as the background of room and frame media so nothing renders as a flat box while photos load.
// Run: node clients/<slug>/preview/scripts/lqip.mjs (re-run after copying new images).
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const dir = path.join(here, '../public/img');
const out = {};
for (const sub of ['', 'v3', 'v6']) {
  for (const f of (await fs.readdir(path.join(dir, sub))).sort()) {
    if (!/\.webp$/i.test(f) || /^(logo|favicon)/.test(f)) continue;
    const buf = await sharp(path.join(dir, sub, f)).resize(24).blur(1.2).webp({ quality: 40 }).toBuffer();
    out[path.posix.join(sub, f)] = `data:image/webp;base64,${buf.toString('base64')}`;
  }
}
await fs.writeFile(path.join(here, '../src/lib/lqip.json'), JSON.stringify(out, null, 0));
console.log(`lqip: ${Object.keys(out).length} images`);
