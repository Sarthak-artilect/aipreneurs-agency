// C1: the filter sheet's Map button: label and arrow on one line, centred in the 48 px button. Usage: node sheet-map.mjs
import { serve, launchBrowser, open } from './lib.mjs';
const s = await serve(); const b = await launchBrowser(); let bad = 0;
try {
  for (const [w, h] of [[360, 800], [375, 667], [390, 844], [412, 915]]) {
    const { ctx, page } = await open(b, s.base, '/stays/dubai/', w, h);
    await page.waitForTimeout(800);
    await page.evaluate(() => document.querySelector('[data-filter-open]').click()); await page.waitForTimeout(700);
    const m = await page.evaluate(() => { const e = document.querySelector('.fs__map'); const r = e.getBoundingClientRect(); const rg = document.createRange(); rg.selectNodeContents(e); const rs = [...rg.getClientRects()]; const u = rg.getBoundingClientRect();
      const tr = document.createRange(); tr.selectNodeContents(e.firstChild); const t = tr.getBoundingClientRect(), x = e.querySelector('.ext').getBoundingClientRect(); const one = x.left >= t.right - 1 && Math.abs((x.top + x.bottom) / 2 - (t.top + t.bottom) / 2) < 6; return { display: getComputedStyle(e).display, text: e.textContent.replace(/\s+/g, ' ').trim(), h: r.height, lines: one ? 1 : 2, gap: +(x.left - t.right).toFixed(1), dx: (u.left + u.right) / 2 - (r.left + r.right) / 2, dy: (u.top + u.bottom) / 2 - (r.top + r.bottom) / 2 }; });
    const ok = m.lines === 1 && Math.abs(m.dx) <= 1 && Math.abs(m.dy) <= 1.5 && m.h >= 44;
    if (!ok) bad++;
    console.log(`${ok ? 'PASS' : 'FAIL'} ${w}x${h}`, JSON.stringify({ ...m, dx: +m.dx.toFixed(2), dy: +m.dy.toFixed(2) }));
    await page.locator('.fs__map').scrollIntoViewIfNeeded().catch(() => {});
    if (w === 390) await page.locator('.fs__map').screenshot({ path: `<workspace>/01_Projects/bnbme-revamp/clients/bnbme/audit/preview-shots/r4/sheet-map-390.png` }).catch(() => {});
    await ctx.close();
  }
  console.log('FAILS', bad);
} finally { await b.close(); await s.close(); }
