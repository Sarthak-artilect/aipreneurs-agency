import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ channel: 'chrome' });
const res = {};
for (const vp of [{ name: 'phone', width: 390, height: 844, isMobile: true, hasTouch: true }, { name: 'desktop', width: 1440, height: 900 }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: !!vp.isMobile, hasTouch: !!vp.hasTouch, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto('https://viralfind-preview.vercel.app/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const H = vp.height, total = await page.evaluate(() => document.documentElement.scrollHeight);
  const stops = [];
  for (let y = 0; y < total - H / 2; y += H / 2) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(450);
    const s = await page.evaluate((H) => {
      const solid = [...document.querySelectorAll('button, a')].filter((e) => {
        const r = e.getBoundingClientRect(); if (r.width < 40 || r.height < 30 || r.bottom <= 0 || r.top >= H) return false;
        const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || +cs.opacity < 0.5) return false;
        const m = cs.backgroundColor.match(/\d+/g); if (!m) return false; const [r1, g1, b1] = m.map(Number);
        return b1 > 180 && r1 < 90 && g1 < 120; // the cobalt fill
      }).map((e) => e.innerText.trim().replace(/\s+/g, ' ').slice(0, 30) + (e.closest('.hd') ? ' [header]' : ''));
      return solid;
    }, H);
    stops.push({ screen: +(y / H).toFixed(1), solid: s });
  }
  res[vp.name] = { stops, twoOrMore: stops.filter((s) => s.solid.length >= 2).map((s) => s.screen) };
  await ctx.close();
}
console.log(JSON.stringify(res, null, 1));
await browser.close();
