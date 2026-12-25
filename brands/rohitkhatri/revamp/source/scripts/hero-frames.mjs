// Screenshots the hero scene at given scroll progresses (desktop 1440 + phone 390) into audit/preview-shots/.
// Usage (from the brand repo root): node clients/rohitkhatri/preview/scripts/hero-frames.mjs [p1 p2 ...]
import { preview } from 'vite';
import path from 'node:path';
import { launchBrowser } from '../../../../engine/tools/launch.js';
const root = path.resolve('clients/rohitkhatri/preview');
const out = path.resolve('clients/rohitkhatri/audit/preview-shots');
const ps = process.argv.slice(2).map(Number);
const progresses = ps.length ? ps : [0, 0.5, 0.7, 0.98];
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4337, strictPort: false } });
const base = server.resolvedUrls.local[0];
const b = await launchBrowser();
for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
  const p = await b.newPage({ viewport: vp, deviceScaleFactor: name === 'phone' ? 2 : 1 });
  await p.goto(base, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  for (const pr of progresses) {
    await p.evaluate(async (pr) => {
      const s = document.getElementById('think'); const len = s.offsetHeight - innerHeight;
      // walk there in steps so time-based beats fire like a real scroll
      const target = s.offsetTop + len * pr; const from = scrollY; const n = 12;
      for (let i = 1; i <= n; i++) { window.scrollTo(0, from + (target - from) * i / n); await new Promise((r) => setTimeout(r, 40)); }
    }, pr);
    await p.waitForTimeout(1800);
    await p.screenshot({ path: `${out}/home-hero-${name}-${pr}.png` });
  }
  await p.close();
}
await b.close(); await server.close(); console.log('frames in', out);
