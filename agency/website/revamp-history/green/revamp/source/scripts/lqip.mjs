// Generates src/lib/lqip.json: a 24 px blurred webp (base64) per image in public/img/.
// Used as the background of card and portal media so nothing renders as a flat box while photos load.
// Run: node clients/<slug>/preview/scripts/lqip.mjs (re-run after copying new images).
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const dir = path.join(here, '../public/img');
const out = {};
const list = async (d) => { try { return (await fs.readdir(d)).sort(); } catch { return []; } };
for (const f of await list(dir)) {
  if (!/\.(webp|jpe?g|png)$/i.test(f) || /^(logo|favicon)/.test(f)) continue;
  const buf = await sharp(path.join(dir, f)).resize(24).blur(1.2).webp({ quality: 40 }).toBuffer();
  out[f] = `data:image/webp;base64,${buf.toString('base64')}`;
}
// public/media/ (hero frames, pillar stills, posters): keyed "media/<file>". Only the small renditions, so the
// map stays light; one LQIP serves every size of the same still.
const mdir = path.join(here, '../public/media');
for (const f of await list(mdir)) {
  if (!/-(828|720|420)[^/]*\.webp$/i.test(f) && !/poster/.test(f)) continue;
  const buf = await sharp(path.join(mdir, f)).resize(24).blur(1.2).webp({ quality: 40 }).toBuffer();
  out[`media/${f}`] = `data:image/webp;base64,${buf.toString('base64')}`;
}
await fs.writeFile(path.join(here, '../src/lib/lqip.json'), JSON.stringify(out, null, 0));
console.log(`lqip: ${Object.keys(out).length} images`);
