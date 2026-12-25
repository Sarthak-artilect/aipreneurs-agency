import { launchBrowser } from '../../../../engine/tools/launch.js';
const OUT = 'clients/pureflow/audit/fix1-shots';
const b = await launchBrowser();
for (const [w, h] of (process.argv[2] ? JSON.parse(process.argv[2]) : [[1440, 900], [390, 844]])) {
  const phone = w < 768;
  const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: phone, hasTouch: phone });
  await p.goto('http://localhost:4391/products/pureflow-nasal-strips/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(600);
  const g = await p.evaluate((phone) => {
    const el = document.querySelector('.np'); const track = el.querySelector('.np__track'); const card = el.querySelector('.np__card'); const band = el.querySelector('.np__band');
    const y = (e) => e.getBoundingClientRect().top + scrollY;
    if (!phone) { const hdr = parseFloat(getComputedStyle(card).top); const s = y(track) - hdr; return { s, e: s + track.offsetHeight - card.offsetHeight, cardH: card.offsetHeight, trackH: track.offsetHeight, after: y(track) + track.offsetHeight }; }
    const s = y(band) - 0.85 * innerHeight; return { s, e: y(band) + band.offsetHeight / 2 - 0.5 * innerHeight, bandH: band.offsetHeight };
  }, phone);
  console.log(w, h, JSON.stringify(g));
  for (const [name, t] of [['rest', -0.05], ['mid', 0.25], ['payoff', 1.0]]) {
    await p.evaluate((yy) => window.scrollTo(0, yy), g.s + t * (g.e - g.s));
    await p.waitForTimeout(900);
    const info = await p.evaluate(() => ({ area: document.querySelector('[data-area]').textContent, pct: document.querySelector('[data-pct]').textContent, reads: [...document.querySelectorAll('.np__v')].map((n) => n.textContent).join(' '), landed: document.querySelector('.np').classList.contains('is-landed') }));
    console.log(' ', name, JSON.stringify(info));
    await p.screenshot({ path: `${OUT}/np-${name}-${w}x${h}.png` });
  }
  if (!phone) { // the gap after the track
    await p.evaluate((yy) => window.scrollTo(0, yy), g.e + 400);
    await p.waitForTimeout(600);
    await p.screenshot({ path: `${OUT}/np-after-${w}x${h}.png` });
  }
  await p.close();
}
await b.close();
