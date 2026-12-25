// B1/B2: the phone and desktop stacks of the collection at rest (first visit, consent bar showing). Prints px from the top.
import { serve, launchBrowser, open, box } from './lib.mjs';
const sizes = (process.argv[2] || '390x844,390x664,375x553,1440x900,1470x840,768x1024').split(',').map((s) => s.split('x').map(Number));
const s = await serve(); const b = await launchBrowser();
try {
  for (const [w, h] of sizes) {
    const { ctx, page } = await open(b, s.base, '/stays/dubai/', w, h);
    await page.waitForTimeout(1300);
    const out = await page.evaluate(() => {
      const r = (sel) => { const e = document.querySelector(sel); if (!e) return null; const x = e.getBoundingClientRect(); return [Math.round((x.top + scrollY) * 10) / 10, Math.round((x.bottom + scrollY) * 10) / 10]; };
      return { announce: r('.announce'), header: r('#header-root header, header'), window: r('.coll-window'), h1: r('.coll-h1'), pre: r('.coll-h1__pre'), word: r('.coll-h1__word'), pill: r('.coll-pill__btn'), bar: r('.coll-bar'), count: r('[data-count]'), line: r('[data-line]'), results: r('.coll-results'), card1: r('[data-list="a"] .card'), price1: r('[data-list="a"] .card__price'), consent: r('[data-consent]'), page: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth, iw: innerWidth };
    });
    console.log(`${w}x${h}`, JSON.stringify(out));
    await ctx.close();
  }
} finally { await b.close(); await s.close(); }
