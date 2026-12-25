import { chromium } from 'playwright';
const out = process.argv[2];
const b = await chromium.launch({ channel: 'chrome' });
for (const [w, h, tag] of [[1440, 900, 'd'], [390, 844, 'p'], [360, 780, 's'], [768, 1024, 't']]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  await p.goto('http://127.0.0.1:4380/', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const r = await p.evaluate(() => [...document.querySelectorAll('.svc__name')].map((n) => {
    const cs = getComputedStyle(n); const r = n.getBoundingClientRect();
    return { ff: cs.fontFamily.split(',')[0], fw: cs.fontWeight, fs: cs.fontSize, w: Math.round(r.width), sw: n.scrollWidth, cw: n.clientWidth };
  }));
  console.log(tag, w, JSON.stringify(r), 'overflowX', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  const els = await p.$$('.svc__head');
  for (let i = 0; i < els.length; i++) {
    await els[i].scrollIntoViewIfNeeded(); await p.waitForTimeout(200);
    await els[i].screenshot({ path: `${out}/name-${tag}-${i}.png` });
  }
  await p.close();
}
await b.close();
