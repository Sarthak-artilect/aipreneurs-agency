// Scrubbed viewport captures of the sticky stage. A full-page shot cannot show it.
// node clients/artilect/audit/scrub.mjs [desktop|phone|p360|short|all] [port] [p,p,p]
import path from 'node:path';
import fs from 'node:fs';
import { launchBrowser } from '../../../engine/tools/launch.js';

const here = path.dirname(new URL(import.meta.url).pathname);
const [which = 'all', port = '3460', list] = process.argv.slice(2);
const views = {
  desktop: { viewport: { width: 1440, height: 900 }, travel: 3 },
  phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, travel: 2.3 },
  p360: { viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, travel: 2.3 },
  short: { viewport: { width: 390, height: 657 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, travel: 2.3 },
  wide: { viewport: { width: 1920, height: 1080 }, travel: 3 },
  t1100: { viewport: { width: 1100, height: 800 }, travel: 3 },
  laptop: { viewport: { width: 1280, height: 720 }, travel: 3 },
  tablet: { viewport: { width: 820, height: 1100 }, hasTouch: true, isMobile: true, travel: 3 },
};
const stops = (list ? list.split(',').map(Number) : [0, 0.1, 0.17, 0.22, 0.27, 0.325, 0.4, 0.46, 0.52, 0.6, 0.64, 0.7, 0.76, 0.815, 0.89, 0.93, 0.975, 1.2, 1.32]);
const out = path.join(here, 'scrub', process.env.RUN || 'latest'); fs.mkdirSync(out, { recursive: true });
const browser = await launchBrowser();
for (const name of which === 'all' ? ['desktop', 'phone'] : [which]) {
  const { travel, ...cfg } = views[name];
  const ctx = await browser.newContext(cfg);
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto(`http://localhost:${port}/`, { waitUntil: 'load' });
  await page.waitForTimeout(3200);
  const live = await page.evaluate(() => { document.documentElement.style.scrollSnapType = 'none'; return { live: document.documentElement.classList.contains('asb-live'), ready: window.__asbReady, h: document.documentElement.scrollHeight }; });
  console.log(name, live);
  for (const p of stops) {
    await page.evaluate(([p, travel]) => { const y = p * travel * document.querySelector('.asb-stage').offsetHeight; window.scrollTo({ top: y, behavior: 'instant' }); }, [p, travel]);
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(out, `${name}-${String(p).replace('.', '_').padEnd(5, '0')}.jpg`), type: 'jpeg', quality: 72 });
  }
  if (errs.length) console.log('errors', errs.slice(0, 5));
  await ctx.close();
}
await browser.close();
