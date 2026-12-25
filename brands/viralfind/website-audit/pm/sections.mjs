import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ channel: 'chrome' });
for (const vp of [{ width: 390, height: 844, isMobile: true, hasTouch: true }, { width: 1440, height: 900 }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: !!vp.isMobile, hasTouch: !!vp.hasTouch, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto('https://viralfind-preview.vercel.app/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  // scroll through so reveals settle
  for (let y = 0; y < 14000; y += 600) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(60); }
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(400);
  const r = await page.evaluate((H) => {
    const out = [];
    for (const s of document.querySelectorAll('main > section, main > div > section, footer, main section[id], main > *')) {
      const b = s.getBoundingClientRect(); if (b.height < 40) continue;
      const k = (s.id || s.className || s.tagName).toString().slice(0, 24);
      if (out.find((o) => o.k === k)) continue;
      out.push({ k, top: +(b.top / H).toFixed(2), screens: +(b.height / H).toFixed(2), words: (s.innerText || '').split(/\s+/).filter(Boolean).length });
    }
    const main = document.querySelector('main');
    const ctas = [...document.querySelectorAll('button, a')].filter((e) => /get early access|register interest/i.test(e.innerText)).map((e) => +(e.getBoundingClientRect().top / H).toFixed(2));
    const h1 = document.querySelector('h1'); const hb = h1.getBoundingClientRect();
    const frame = document.querySelector('.hero [class*=frame], .hero [class*=app], .hero [class*=window]');
    const nested = [...document.querySelectorAll('*')].filter((e) => { const cs = getComputedStyle(e); return /(auto|scroll)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 4 && e.clientHeight > 100 && e !== document.scrollingElement && e !== document.body && e !== document.documentElement; }).map((e) => (e.className || e.tagName).toString().slice(0, 40) + ' ' + e.clientHeight + '/' + e.scrollHeight);
    const hrails = [...document.querySelectorAll('*')].filter((e) => { const cs = getComputedStyle(e); return /(auto|scroll)/.test(cs.overflowX) && e.scrollWidth > e.clientWidth + 4 && e.clientHeight > 60; }).map((e) => (e.className || e.tagName).toString().slice(0, 40) + ' ' + e.clientWidth + '/' + e.scrollWidth);
    return { total: +(document.documentElement.scrollHeight / H).toFixed(2), mainWords: main ? main.innerText.split(/\s+/).filter(Boolean).length : null, h1: { size: getComputedStyle(h1).fontSize, weight: getComputedStyle(h1).fontWeight, top: Math.round(hb.top) }, frameTop: frame ? Math.round(frame.getBoundingClientRect().top) : null, frameCls: frame ? String(frame.className) : null, ctas, nested, hrails, out };
  }, vp.height);
  console.log('VIEWPORT', vp.width, JSON.stringify({ total: r.total, mainWords: r.mainWords, h1: r.h1, frameTop: r.frameTop, frameCls: r.frameCls, ctas: r.ctas, nested: r.nested, hrails: r.hrails }));
  for (const o of r.out) console.log('  ', o.k.padEnd(26), 'top', o.top, 'h', o.screens, 'words', o.words);
  await ctx.close();
}
await browser.close();
