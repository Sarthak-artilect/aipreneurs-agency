// Generates src/lib/lqip.json: a 24 px blurred webp (base64) per image in public/img/ (recursive; keys are paths
// relative to img/, e.g. "cards/natural-radiance-…-1-400.webp"). Used as the background of card media so nothing
// renders as a flat box while photos load. Only the 400 w card frames and the cut-outs get one (the 720 w twins share
// the 400's). Run: node clients/<slug>/preview/scripts/lqip.mjs (re-run after adding images).
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const dir = path.join(here, '../public/img');
const out = {};
async function walk(d, rel = '') {
  for (const e of (await fs.readdir(d, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
    const r = rel ? `${rel}/${e.name}` : e.name;
    if (e.isDirectory()) { await walk(path.join(d, e.name), r); continue; }
    if (!/\.(webp|jpe?g|png)$/i.test(e.name) || /^(logo|favicon)/.test(e.name) || /-720\.webp$/.test(e.name) || /-360\.webp$/.test(e.name)) continue;
    if (/^cards\//.test(r) && !/-400\.webp$/.test(r)) continue;
    const buf = await sharp(path.join(d, e.name)).resize(24).blur(1.2).webp({ quality: 40 }).toBuffer();
    out[r] = `data:image/webp;base64,${buf.toString('base64')}`;
  }
}
await walk(dir);
await fs.writeFile(path.join(here, '../src/lib/lqip.json'), JSON.stringify(out, null, 0));
console.log(`lqip: ${Object.keys(out).length} images`);
