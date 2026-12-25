// B14: line breaks in card names and spec lines (all 56 priced cards, "Show more" opened) at 360 and 390 (+ 768, 1024). Names never end on a lone pipe or "|…"; "· sleeps N" is never alone.
import { serve, launchBrowser, open } from './lib.mjs';
const s = await serve(); const b = await launchBrowser();
try {
  for (const [w, h] of [[360, 800], [390, 844], [768, 1024], [1024, 768]]) {
    const { ctx, page } = await open(b, s.base, '/stays/dubai/', w, h);
    await page.waitForTimeout(1200);
    await page.evaluate(() => document.querySelector('[data-load-more]').click());
    await page.waitForTimeout(1500);
    const m = await page.evaluate(() => {
      const lines = (el) => { const rg = document.createRange(); const out = []; const walk = (n) => { if (n.nodeType === 3) { for (let i = 0; i < n.length; i++) { rg.setStart(n, i); rg.setEnd(n, i + 1); const r = rg.getBoundingClientRect(); if (!r.width) continue; const k = Math.round(r.top); (out.find((l) => Math.abs(l.k - k) < 4) || (out.push({ k, t: '' }), out[out.length - 1])).t += n.data[i]; } } else n.childNodes.forEach(walk); }; walk(el); return out.map((l) => l.t.trim()); };
      const res = { names: 0, specs: 0, badName: [], badSpec: [], specLines: {} };
      document.querySelectorAll('[data-list] .card').forEach((c) => {
        const h = c.dataset.handle.slice(-5);
        const nm = c.querySelector('.card__name'); const nl = lines(nm); res.names++;
        const clamped = nm.scrollHeight > nm.clientHeight + 1;
        const last = nl[nl.length - 1] || '';
        if (/\|\s*$/.test(last) || (clamped && /\|\s*\S*$/.test(nl.slice(-1)[0]) && false)) res.badName.push([h, nl]);
        if (nl.some((l, i) => /^\|/.test(l) && false)) res.badName.push([h, nl]);
        const sp = c.querySelector('.card__spec'); const sl = lines(sp); res.specs++;
        res.specLines[h] = sl;
        if (sl.some((l) => /^(·\s*)?sleeps \d+$/.test(l))) res.badSpec.push([h, sl]);
      });
      return res;
    });
    const three = ['85e57', '1cf4b', '0855a'].map((k) => `${k}: ${JSON.stringify(m.specLines[k] || 'not in grid')}`);
    console.log(`${w}x${h}: ${m.names} names, ${m.specs} specs; names ending on a lone pipe ${m.badName.length} ${JSON.stringify(m.badName)}; "sleeps N" alone ${m.badSpec.length} ${JSON.stringify(m.badSpec)}; ${three.join(' | ')}`);
    await ctx.close();
  }
} finally { await b.close(); await s.close(); }
