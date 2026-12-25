import { launchBrowser } from '../../../../engine/tools/launch.js';
const OUT = 'clients/pureflow/audit/fix1-shots';
const b = await launchBrowser();
for (const [w, h] of [[1440, 900], [390, 844], [390, 664], [360, 640], [1366, 768]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 768, hasTouch: w < 768 });
  await p.goto('http://localhost:4391/products/pureflow-nasal-strips/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  const r = await p.evaluate(() => {
    const q = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; };
    const bar = document.querySelector('.sbar');
    return { gal: q('.gal__track'), title: q('.pdp__title'), tag: q('.pdp__tag'), price: q('.pdp__now'), buy: q('.opt--buy'), add: q('.pdp__add'), policy: q('.pdp__policy'), bar: bar?.classList.contains('is-on'), sw: document.documentElement.scrollWidth };
  });
  console.log(w, h, JSON.stringify(r));
  await p.screenshot({ path: `${OUT}/first-${w}x${h}.png` });
  await p.close();
}
await b.close();
