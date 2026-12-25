// Probe the product page at 390 (mobile emulation): elements wider than the viewport, layout width.
// Usage: node clients/onlywhatsneeded/audit/pdp-probe.mjs
import { preview } from 'vite';
import path from 'node:path';
import { launchBrowser } from '../../../engine/tools/launch.js';
const root = path.resolve('clients/onlywhatsneeded/preview');
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4347, strictPort: false } });
const base = server.resolvedUrls.local[0].replace(/\/$/, '');
const browser = await launchBrowser();
const ctx = await browser.newContext({ viewport: { width: 390, height: +(process.env.VH || 844) }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
const page = await ctx.newPage();
page.on('console', (m) => { if (m.type() === 'error') console.log('console', m.text()); });
await page.goto(`${base}${process.argv[2] || '/products/whey-protein-2/'}`, { waitUntil: 'load' }); await page.waitForTimeout(1500);
console.log(await page.evaluate(() => {
  const W = +(new URLSearchParams(location.hash.slice(1)).get('w') || 390), out = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.right > W + 1 && r.width > 0) {
      let p = el.parentElement, clipped = false;
      while (p && p !== document.body && p !== document.documentElement) { const o = getComputedStyle(p).overflowX; if (o !== 'visible' && o !== 'clip' ? true : o === 'clip') { clipped = true; break; } p = p.parentElement; }
      if (!clipped) out.push(`${el.tagName}.${[...el.classList].join('.')} right=${Math.round(r.right)} w=${Math.round(r.width)}`);
    }
  }
  return { innerWidth, docW: document.documentElement.scrollWidth, out: out.slice(0, 25) };
}));
await browser.close(); await server.close(); process.exit(0);
