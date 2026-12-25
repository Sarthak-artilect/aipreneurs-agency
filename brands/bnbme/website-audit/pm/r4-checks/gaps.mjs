// Found by eye, 2026-11-29: the gap between the price note and grid-b, the Riyadh cards' spec line, and the area list's counts.
import { serve, launchBrowser, open } from './lib.mjs';
const s = await serve(); const b = await launchBrowser(); let bad = 0;
try {
  for (const [w, h] of [[360, 800], [375, 553], [390, 844], [412, 915], [768, 1024], [1024, 768], [1440, 900], [1470, 840]]) {
    const { ctx, page } = await open(b, s.base, '/stays/dubai/', w, h); await page.waitForTimeout(900);
    const r = await page.evaluate(() => {
      const lines = (el) => { const rg = document.createRange(); rg.selectNodeContents(el); const out = []; for (const q of rg.getClientRects()) if (q.width > 1 && !out.some((y) => Math.abs(y - q.bottom) < 5)) out.push(q.bottom); return out.length; };
      const t = document.querySelector('.coll-basis').getBoundingClientRect(), c = document.querySelector('[data-list="b"] .card').getBoundingClientRect();
      const specs = [...document.querySelectorAll('[data-section="coll-next"] .card__spec')].map((e) => ({ txt: e.textContent.replace(/ /g, ' '), lines: lines(e), over: Math.round(e.scrollWidth - e.clientWidth), nb: e.querySelector('.nb') ? lines(e.querySelector('.nb')) : 0 }));
      const areas = [...document.querySelectorAll('.areas__nb')].map((e) => ({ t: e.textContent, lines: lines(e), out: Math.round(e.getBoundingClientRect().right - e.closest('a').getBoundingClientRect().right) }));
      const sec = document.querySelector('[data-section="grid-b"]') || document.querySelector('.coll-grid--b');
      return { gap: Math.round((c.top - t.bottom) * 10) / 10, specs, split: areas.filter((x) => x.lines > 1 || x.out > 0).map((x) => x.t), n: areas.length, areaH: Math.round(document.querySelector('[data-section="coll-areas"]').getBoundingClientRect().height), sideways: document.documentElement.scrollWidth - innerWidth };
    });
    const fail = r.gap < 12 || r.specs.some((x) => x.over > 0 || x.nb > 1) || r.split.length || r.sideways > 0; if (fail) bad++;
    console.log(`${w}x${h}: ${fail ? 'FAIL' : 'ok'} gap ${r.gap} px; Riyadh ${JSON.stringify(r.specs.map((x) => [x.txt, x.lines + ' lines', 'over ' + x.over]))}; counts split or out: ${r.split.length} of ${r.n}; area list ${r.areaH} px; sideways ${r.sideways}`);
    await ctx.close();
  }
} finally { await b.close(); await s.close(); }
console.log(bad ? `FAILED: ${bad}` : 'ALL OK');
