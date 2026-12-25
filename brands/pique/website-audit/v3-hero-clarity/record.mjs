// V3 hero clarity audit: records the autoplay as video (desktop 1440×900, phone 390×844) and logs every visible change
// by region with page time, so the audit can show what a first-time visitor sees second by second.
// Regions (amendment A DOM, design/v3/HERO-SPEC-A.md): left = copy (.hd__copy), steps = step bar / phone step caption
// (.st, .hd__cap), phone = the viewer's phone + its label + chips (.hd__stage, .hd__lab--ph, .hd__try; on phones this
// includes the step-③ card .ph3), right = the Pique dashboard (.hd__dash, .hd__lab--db). The 6a DOM used
// .hd__copy / .hd__out / .hd__stage for left / centre / phone.
// Usage (from the repo root, after `npm run build -- pique`): node clients/pique/audit/v3-hero-clarity/record.mjs
// Writes <view>.webm + <view>-events.json + <view>-t0.json next to this file.
import fs from 'node:fs';
import path from 'node:path';
import { launchBrowser } from '../../../../engine/tools/launch.js';

const here = path.dirname(new URL(import.meta.url).pathname);
const root = path.resolve(here, '../../preview');
const { preview } = await import('vite');
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4392, strictPort: false } });
const url = server.resolvedUrls.local[0];
const browser = await launchBrowser();
const SECONDS = 16;

const VIEWS = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, recordVideo: { dir: here, size: { width: 1440, height: 900 } } },
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, recordVideo: { dir: here, size: { width: 390, height: 844 } },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' },
};

const LOG = () => {
  window.__ev = [];
  const region = (n) => {
    const el = n.nodeType === 1 ? n : n.parentElement;
    if (!el || !el.closest) return null;
    if (el.closest('.st, .hd__cap')) return 'steps';
    if (el.closest('.hd__stage, .hd__lab--ph, .hd__try')) return 'phone';
    if (el.closest('.hd__dash, .hd__lab--db')) return 'right';
    if (el.closest('.hd__copy')) return 'left';
    return null;
  };
  const name = (n) => { const el = n.nodeType === 1 ? n : n.parentElement; return el ? `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}` : '?'; };
  addEventListener('DOMContentLoaded', () => {
    new MutationObserver((list) => {
      const t = performance.now();
      for (const m of list) {
        const r = region(m.target);
        if (!r) continue;
        if (m.type === 'attributes' && m.attributeName === 'style') continue; // GSAP tween frames: counted as motion, not state
        window.__ev.push({ t: Math.round(t), r, what: `${m.type}${m.attributeName ? ':' + m.attributeName : ''} ${name(m.target)}` });
      }
    }).observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
  });
};

for (const view of ['desktop', 'phone']) {
  const ctx = await browser.newContext(VIEWS[view]);
  await ctx.addInitScript(LOG);
  const page = await ctx.newPage();
  const created = Date.now();
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(SECONDS * 1000);
  const { ev, origin } = await page.evaluate(() => ({ ev: window.__ev, origin: performance.timeOrigin }));
  fs.writeFileSync(path.join(here, `${view}-events.json`), JSON.stringify(ev, null, 0));
  fs.writeFileSync(path.join(here, `${view}-t0.json`), JSON.stringify({ videoStartToPageOriginMs: Math.round(origin - created) }));
  const video = page.video();
  await ctx.close();
  fs.renameSync(await video.path(), path.join(here, `${view}.webm`));
  console.log(view, ev.length, 'events');
}
await browser.close();
await server.close();
