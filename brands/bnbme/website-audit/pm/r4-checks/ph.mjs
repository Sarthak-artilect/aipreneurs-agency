// B1 (★ item 11): visible placeholders above the footer on every stay page: .needs-input and .pdp-tag, not inside a closed <details>, not hidden, not in the footer. Usage: node ph.mjs [WxH,...]
import { serve, launchBrowser, open } from './lib.mjs';
import fs from 'node:fs';
const homes = JSON.parse(fs.readFileSync(new URL('../../../preview/src/lib/built-homes.json', import.meta.url), 'utf8'));
const sizes = (process.argv[2] || '390x844,1440x900').split(',').map((x) => x.split('x').map(Number));
const s = await serve(); const b = await launchBrowser();
try {
  for (const [w, h] of sizes) {
    const rows = [];
    for (const hd of homes) {
      const { ctx, page } = await open(b, s.base, `/properties/${hd}/`, w, h);
      const r = await page.evaluate(() => {
        const foot = document.querySelector('footer');
        const vis = (e) => { if (e.closest('details:not([open])') && !e.closest('summary')) return false; if (e.closest('footer, [hidden], [data-off]')) return false; const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') return false; return e.getClientRects().length > 0; };
        const all = [...document.querySelectorAll('.needs-input, .pdp-tag')].filter((e) => !e.closest('.bag, .sheet'));
        const v = all.filter(vis).map((e) => e.textContent.trim());
        return { n: v.length, tags: v, inFooter: all.filter((e) => e.closest('footer')).length };
      });
      rows.push([hd.split('-').pop(), r.n, r.tags]);
      await ctx.close();
    }
    const max = Math.max(...rows.map((x) => x[1]));
    console.log(`${w}x${h}: ${rows.length} pages, max ${max}, min ${Math.min(...rows.map((x) => x[1]))}; counts ${rows.map((x) => x[0] + '=' + x[1]).join(' ')}`);
    console.log(' over 3:', rows.filter((x) => x[1] > 3).map((x) => x[0]).join(' ') || 'none');
    const kinds = new Map(); for (const x of rows) for (const t of x[2]) kinds.set(t, (kinds.get(t) || 0) + 1);
    for (const [t, n] of kinds) console.log(`  ${n}x ${t}`);
  }
} finally { await b.close(); await s.close(); }
