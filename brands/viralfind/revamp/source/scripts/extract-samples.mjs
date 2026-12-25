// Reads the owner's sample dataset out of intake/viralfind_landing_page_v2.html, unchanged, into source/samples.json.
// Usage (from the site root): node clients/viralfind/preview/scripts/extract-samples.mjs
import fs from 'node:fs/promises';
const html = await fs.readFile('clients/viralfind/intake/viralfind_landing_page_v2.html', 'utf8');
const body = html.match(/const dataset=(\{[\s\S]*?\});\s*function art/)[1];
const data = Function(`"use strict";return (${body})`)();
const keys = { 'AI & Tech': 'ai', Fitness: 'fit', Business: 'biz', Finance: 'fin', Beauty: 'bty', Lifestyle: 'life' };
const out = Object.entries(data).map(([niche, rows]) => ({
  niche, key: keys[niche],
  videos: rows.map((d, i) => ({ id: `${keys[niche]}-${i}`, title: d[0], format: d[1], views: d[2], usual: d[3], secs: d[4], hook: d[7], why: d[8], structure: d[9], adapt: d[10] })),
}));
await fs.writeFile('clients/viralfind/source/samples.json', JSON.stringify(out, null, 1) + '\n');
for (const n of out) console.log(n.niche, n.videos.map((v) => `${(v.views / v.usual).toFixed(1)}x ${v.hook}`).join(' | '));
