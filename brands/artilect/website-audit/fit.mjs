// Word fit and copy height for the stage at phone widths and heights.
import { launchBrowser } from '../../../engine/tools/launch.js';
const browser = await launchBrowser();
for (const [w, h] of [[360, 640], [360, 780], [390, 657], [390, 844], [430, 932], [375, 667], [320, 640]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto('http://localhost:3460/', { waitUntil: 'load' });
  await page.waitForTimeout(2600);
  const r = await page.evaluate(() => {
    const out = {};
    const vw = innerWidth, vh = innerHeight;
    out.f0bottom = Math.round(document.querySelector('.asb-f0-copy').getBoundingClientRect().height);
    out.f0top = Math.round(document.querySelector('.asb-f0-copy .asb-eyebrow').getBoundingClientRect().top);
    const s = getComputedStyle(document.querySelector('#act-3 .asb-word-s'));
    out.font = s.fontSize;
    for (const id of ['act-1', 'act-2', 'act-3']) {
      const word = document.querySelector(`#${id} .asb-word-s`).getBoundingClientRect();
      const cta = document.querySelector(`#${id} .asb-cta`).getBoundingClientRect();
      const lines = [...document.querySelectorAll(`#${id} .asb-word-s > span`)].map((e) => Math.round(e.getBoundingClientRect().top));
      out[id] = { right: Math.round(word.right), fits: word.right <= vw - 16, wordW: Math.round(word.width), lines: new Set(lines).size, ctaBottom: Math.round(cta.bottom + 20), clearOfBar: cta.bottom + 20 <= vh - 56 };
    }
    out.overflow = document.documentElement.scrollWidth - vw;
    return out;
  });
  console.log(`${w}x${h}`, JSON.stringify(r));
  await ctx.close();
}
await browser.close();
