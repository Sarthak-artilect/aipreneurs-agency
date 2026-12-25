// The r4 screenshot set: first screen and full page, home / collection / stay, at 390x844, 768x1024, 1440x900; first screen at 1470x840 (2x).
import { serve, launchBrowser, open, SHOTS } from './lib.mjs';
const s = await serve(); const b = await launchBrowser();
const pages = { home: '/', collection: '/stays/dubai/', stay: '/properties/1-bedroom-apartment-palm-jumeirah-dubai-c6fbb/' };
try {
  for (const [name, url] of Object.entries(pages)) for (const [w, h, dpr] of [[390, 844, 2], [768, 1024, 1], [1440, 900, 1], [1470, 840, 2]]) {
    const { ctx, page } = await open(b, s.base, url, w, h, { dpr });
    await page.waitForTimeout(2200);
    await page.screenshot({ path: `${SHOTS}/${name}-${w}x${h}-first.png` });
    if (w !== 1470) {
      const H = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H; y += Math.round(h * .7)) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(220); }
      await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(900);
      const blank = await page.evaluate(() => [...document.images].filter((i) => i.getBoundingClientRect().width > 20 && !(i.complete && i.naturalWidth)).length);
      await page.screenshot({ path: `${SHOTS}/${name}-${w}x${h}-full.png`, fullPage: true });
      console.log(name, w, 'page', H, 'sideways', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'images not loaded', blank);
    }
    await ctx.close();
  }
} finally { await b.close(); await s.close(); }
