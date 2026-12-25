// Screenshots every home chapter at set scroll progresses into audit/preview-shots/home-frames/ (desktop 1440,
// phone 390, phone with reduced motion). Clears the folder first, so no stale frames remain.
// Progress p: sticky scenes map p over (height - viewport); flow sections map p over their height (p < 0 = above).
// Usage (from the brand repo root): node clients/rohitkhatri/preview/scripts/chapter-frames.mjs
import { preview } from 'vite';
import path from 'node:path';
import { rmSync, mkdirSync } from 'node:fs';
import { launchBrowser } from '../../../../engine/tools/launch.js';
const root = path.resolve('clients/rohitkhatri/preview');
const out = path.resolve('clients/rohitkhatri/audit/preview-shots/home-frames');
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
const STOPS = [['think', 0], ['think', 0.3], ['think', 0.6], ['think', 0.7], ['think', 0.82], ['think', 0.86], ['think', 0.9], ['think', 0.98],
  ['build', -0.3], ['build', 0.35], ['learn', 0.05], ['learn', 0.5], ['learn', 0.95], ['share', 0.1], ['share', 0.45], ['share', 0.8],
  ['open', 0.1], ['beyond', 0.05], ['beyond', 0.6], ['beyond', 0.98], ['proof', -0.2], ['contact', 0]];
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4338, strictPort: false } });
const base = server.resolvedUrls.local[0];
const b = await launchBrowser();
for (const [name, vp, reduced] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }], ['phone-rm', { width: 390, height: 844 }, true]]) {
  const p = await b.newPage({ viewport: vp, deviceScaleFactor: 1, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  await p.goto(base, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  for (const [i, [id, pr]] of STOPS.entries()) {
    await p.evaluate(async ([id, pr]) => {
      const s = document.getElementById(id); const top = s.getBoundingClientRect().top + scrollY;
      const len = s.offsetHeight - innerHeight;
      const target = Math.max(0, top + pr * (s.classList.contains('scene') && len > 0 ? len : s.offsetHeight));
      const from = scrollY; const n = 14;
      for (let k = 1; k <= n; k++) { window.scrollTo(0, from + (target - from) * k / n); await new Promise((r) => setTimeout(r, 40)); }
    }, [id, pr]);
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `${out}/${name}-${String(i).padStart(2, '0')}-${id}-${pr}.png` });
  }
  await p.close();
}
await b.close(); await server.close(); console.log('frames in', out);
