// PM acceptance (first look): section geometry, words, buttons, rails, at 390 and 1440 on the built preview.
// Usage: node clients/viralfind/audit/pm/accept-sections.mjs [url]
import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const URL = process.argv[2] || 'http://localhost:4390/';
const browser = await chromium.launch({ channel: 'chrome' });
for (const vp of [{ width: 390, height: 844, isMobile: true, hasTouch: true }, { width: 1440, height: 900 }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: !!vp.isMobile, hasTouch: !!vp.hasTouch, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const H0 = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H0 + 2000; y += 400) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(90); }
  await page.waitForTimeout(1500);
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(500);
  const r = await page.evaluate((H) => {
    const words = (el) => (el.innerText || '').split(/\s+/).filter((w) => /[\p{L}\p{N}₹$]/u.test(w)).length;
    const secs = [...document.querySelectorAll('header, main section, footer')].filter((s) => !s.parentElement.closest('section') );
    const out = secs.map((s) => { const b = s.getBoundingClientRect(); return { id: s.id || s.getAttribute('data-section') || s.className.toString().slice(0, 30), tag: s.tagName, top: +((b.top + scrollY) / H).toFixed(2), topPx: Math.round(b.top + scrollY), screens: +(b.height / H).toFixed(2), words: words(s) }; });
    const ctas = [...document.querySelectorAll('button, a')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && /get early access|register interest/i.test(e.innerText); }).map((e) => ({ t: e.innerText.trim().slice(0, 40), y: Math.round(e.getBoundingClientRect().top + scrollY), scr: +((e.getBoundingClientRect().top + scrollY) / H).toFixed(2), hdr: !!e.closest('header'), sec: (e.closest('section') || {}).id || null }));
    const nested = [...document.querySelectorAll('*')].filter((e) => { const cs = getComputedStyle(e); return /(auto|scroll)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 4 && e.clientHeight > 60 && e !== document.scrollingElement && e !== document.body && e !== document.documentElement; }).map((e) => (e.className || e.tagName).toString().slice(0, 40) + ' ' + e.clientHeight + '/' + e.scrollHeight);
    const hrails = [...document.querySelectorAll('*')].filter((e) => { const cs = getComputedStyle(e); return /(auto|scroll)/.test(cs.overflowX) && e.scrollWidth > e.clientWidth + 4 && e.clientHeight > 30; }).map((e) => (e.className || e.tagName).toString().slice(0, 40) + ' ' + e.clientWidth + '/' + e.scrollWidth);
    const op0 = [...document.querySelectorAll('main *')].filter((e) => { const cs = getComputedStyle(e); const b = e.getBoundingClientRect(); return cs.opacity === '0' && b.width > 4 && b.height > 4 && !e.closest('[hidden],dialog:not([open])'); }).map((e) => (e.className || e.tagName).toString().slice(0, 40));
    const main = document.querySelector('main');
    const faqOpen = [...document.querySelectorAll('details[open]')].length;
    return { total: +(document.documentElement.scrollHeight / H).toFixed(2), mainWords: main ? words(main) : null, faqOpen, h1s: document.querySelectorAll('h1').length, title: document.title, og: (document.querySelector('meta[property="og:title"]') || {}).content, ctas, nested, hrails, op0, out };
  }, vp.height);
  console.log('VIEWPORT', vp.width, JSON.stringify({ total: r.total, mainWords: r.mainWords, faqOpen: r.faqOpen, h1s: r.h1s, title: r.title, og: r.og, nested: r.nested, hrails: r.hrails, op0: r.op0 }));
  for (const o of r.out) console.log('  ', String(o.id).padEnd(30), 'top', String(o.top).padEnd(6), 'px', String(o.topPx).padEnd(6), 'h', String(o.screens).padEnd(6), 'words', o.words);
  console.log('  CTAs', JSON.stringify(r.ctas));
  await ctx.close();
}
await browser.close();
