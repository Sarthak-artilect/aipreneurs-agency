import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const T = { v13: 'file://<workspace>/01_Projects/viralfind-revamp/clients/viralfind/source/intake/drafts/rohit-v13.5.1.html', v5: 'https://viralfind-preview.vercel.app/' };
const b = await chromium.launch({ channel: 'chrome' });
for (const [n, u] of Object.entries(T)) for (const [w, h, m] of [[390, 844, true], [1440, 900, false]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, isMobile: m, hasTouch: m })).newPage();
  await p.goto(u, { waitUntil: 'load' }); await p.waitForTimeout(2000);
  const get = () => p.evaluate(() => {
    const sel = document.querySelector('.nav, .hd__in, .hd__bar, .hd > div') || document.querySelector('header');
    const fixedEl = [...document.querySelectorAll('*')].find((e) => getComputedStyle(e).position === 'fixed' && e.querySelector('a,button') && e.getBoundingClientRect().top < 120 && e.getBoundingClientRect().height > 30 && e.getBoundingClientRect().top > -5) || sel;
    const kids = [fixedEl, ...fixedEl.querySelectorAll('*')].filter((e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return r.width > 150 && r.height > 30 && r.height < 120 && (s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.boxShadow !== 'none' || s.borderTopWidth !== '0px'); });
    return { fixed: fixedEl.className, kids: kids.slice(0, 4).map((e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return { cls: String(e.className).slice(0, 30), x: Math.round(r.left), top: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), radius: s.borderRadius, bg: s.backgroundColor, sh: s.boxShadow.slice(0, 60), bd: s.borderTopWidth + ' ' + s.borderTopColor, blur: s.backdropFilter.slice(0, 16) }; }), links: [...fixedEl.querySelectorAll('a')].filter((a) => a.getBoundingClientRect().width > 0).map((a) => a.innerText.trim()).filter(Boolean), buttons: [...fixedEl.querySelectorAll('a,button')].filter((a) => a.getBoundingClientRect().width > 0).map((a) => ({ t: (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 22), bg: getComputedStyle(a).backgroundColor, h: Math.round(a.getBoundingClientRect().height), w: Math.round(a.getBoundingClientRect().width) })) };
  });
  const top = await get();
  await p.evaluate(() => window.scrollTo(0, 1600)); await p.waitForTimeout(900);
  const sc = await get();
  console.log('=====', n, w); console.log('TOP', JSON.stringify(top)); console.log('SCROLLED', JSON.stringify(sc));
  // reveal CSS
  const rev = await p.evaluate(() => { const rs = []; for (const ss of document.styleSheets) { try { for (const r of ss.cssRules) { if (/reveal|\.rv|\.is-in|\.in-view|\[data-reveal/.test(r.cssText) && r.cssText.length < 300) rs.push(r.cssText); } } catch (e) {} } return rs.slice(0, 6); });
  console.log('REVEAL', JSON.stringify(rev));
  await p.context().close();
}
await b.close();
