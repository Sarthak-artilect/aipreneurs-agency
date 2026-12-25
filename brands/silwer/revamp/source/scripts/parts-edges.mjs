// Side by Side callouts (collection, DESIGN-DIRECTION §4.5): each part's silhouette as left/right edges per band of
// source rows, read from the alpha of the committed cut-outs (public/img/parts/*-m.webp, so no originals needed).
// The section places a capsule beside its part only where it ends ≥ 6 px before the part's alpha edge (fix round 2),
// and frames the view so the lit part keeps an 8 px margin inside its tile.
// Then (fix round 3) it checks every callout aim (lib/curation.js SBS_AIM, Active and Ease) against the same cut-outs'
// real alpha, at the largest committed size: each aim must sit ≥ 6 source px inside solid alpha on the part its row
// lights. A band's outer edges are no proof (the midsole's concave rim fills a band's whole width while its middle is
// sage), so this samples the pixels themselves. Exits 1 if any aim fails.
// Run from the repo root:  node clients/silwer/preview/scripts/parts-edges.mjs           (≈ 1 s; writes, then checks)
//                          node clients/silwer/preview/scripts/parts-edges.mjs --check   (checks only)
// Output: src/lib/parts-edges.json  { [series]: { step, [part]: [x0, x1, x0, x1, …] } }, one pair per `step` source
// rows from the part's top (its box in parts.json), in SOURCE px of the photo; an empty band is [0, 0].
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { SIDE_BY_SIDE, SBS_AIM } from '../src/lib/curation.js';

const here = path.dirname(new URL(import.meta.url).pathname);
const geom = JSON.parse(await fs.readFile(path.resolve(here, '../src/lib/parts.json'), 'utf8'));
const DIR = path.resolve(here, '../public/img/parts');
const OUT = path.resolve(here, '../src/lib/parts-edges.json');
const STEP = { active: 8, ease: 10 }; // ≈ 1 % of the photo's height
const ALPHA = 24; // anything visibly drawn counts as the part
const SOLID = 200; // solid alpha: an aim's 6 px disc must be at least this opaque everywhere
const INSIDE = 6; // source px an aim must sit inside solid alpha
const SERIES = ['active', 'ease'];
const checkOnly = process.argv.includes('--check');

const raw = async (file) => sharp(path.join(DIR, file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

if (!checkOnly) {
  const out = {};
  for (const series of SERIES) {
    const g = geom[series];
    out[series] = { step: STEP[series] };
    for (const [key, p] of Object.entries(g.parts)) {
      const { data, info } = await raw(p.files.m.file);
      const k = info.width / p.w; // file px per source px
      const edges = [];
      for (let y0 = 0; y0 < p.h; y0 += STEP[series]) {
        let lo = Infinity, hi = -Infinity;
        const ya = Math.floor(y0 * k), yb = Math.min(info.height, Math.ceil((y0 + STEP[series]) * k));
        for (let y = ya; y < yb; y++) for (let x = 0; x < info.width; x++) {
          if (data[(y * info.width + x) * 4 + 3] > ALPHA) { if (x < lo) lo = x; if (x > hi) hi = x; }
        }
        if (lo === Infinity) edges.push(0, 0);
        else edges.push(Math.floor(p.x + lo / k), Math.ceil(p.x + (hi + 1) / k));
      }
      out[series][key] = edges;
    }
  }
  await fs.writeFile(OUT, JSON.stringify(out));
  console.log('wrote', path.relative(process.cwd(), OUT), (JSON.stringify(out).length / 1024).toFixed(1), 'KB');
}

/* ---------------------------------------------------------------- the aims, on the real alpha */
const partOf = Object.fromEntries(SIDE_BY_SIDE.rows.map((r) => [r.key, r.part]));
const cut = new Map();
const largest = async (series, part) => {
  const id = `${series}:${part}`;
  if (!cut.has(id)) {
    const p = geom[series].parts[part];
    const f = Object.values(p.files).sort((a, b) => b.width - a.width)[0];
    const { data, info } = await raw(f.file);
    cut.set(id, { p, data, w: info.width, h: info.height, k: info.width / p.w, file: f.file });
  }
  return cut.get(id);
};
/** How far (source px) the point sits inside solid alpha: the distance to the nearest pixel that is not solid (or to
 *  the file's edge); 0 when the point itself is not solid. Searches a disc a little wider than INSIDE. */
const depth = (c, sx, sy) => {
  const a = (x, y) => (x < 0 || y < 0 || x >= c.w || y >= c.h ? 0 : c.data[(y * c.w + x) * 4 + 3]);
  const fx = Math.round((sx - c.p.x) * c.k), fy = Math.round((sy - c.p.y) * c.k);
  if (a(fx, fy) < SOLID) return 0;
  const R = Math.ceil((INSIDE + 4) * c.k);
  let best = Infinity;
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
    const d = Math.hypot(dx, dy);
    if (d <= R && d < best && a(fx + dx, fy + dy) < SOLID) best = d;
  }
  return best === Infinity ? INSIDE + 4 : best / c.k;
};

const fails = [];
let n = 0;
for (const series of SERIES) {
  for (const [row, part] of Object.entries(partOf)) {
    if (part === 'all' || part === 'close') continue; // Weight: a capsule in the waist, no aim; Made for: closed
    const aim = SBS_AIM[series]?.[row];
    if (!aim) { fails.push(`${series} ${row}: no aim`); continue; }
    const c = await largest(series, part);
    const d = depth(c, aim[0], aim[1]);
    n++;
    if (d < INSIDE) fails.push(`${series} ${row} [${aim}] on ${c.file}: ${d.toFixed(1)} source px inside solid alpha (needs ≥ ${INSIDE})`);
  }
}
if (fails.length) {
  console.error(`✗ Side by Side aims: ${fails.length} of ${n} not on their part\n  ${fails.join('\n  ')}`);
  process.exit(1);
}
console.log(`✓ Side by Side aims: all ${n} sit ≥ ${INSIDE} source px inside solid alpha (alpha ≥ ${SOLID}, largest cut-outs)`);
