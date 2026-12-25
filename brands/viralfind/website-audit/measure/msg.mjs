import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const T = { v13: 'file://<workspace>/01_Projects/viralfind-revamp/clients/viralfind/source/intake/drafts/rohit-v13.5.1.html', v5: 'https://viralfind-preview.vercel.app/' };
const b = await chromium.launch({ channel: 'chrome' });
for (const [n, u] of Object.entries(T)) for (const [w, h, m] of [[390, 844, true], [1440, 900, false]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, isMobile: m, hasTouch: m })).newPage();
  await p.goto(u, { waitUntil: 'load' }); await p.waitForTimeout(1800);
  const r = await p.evaluate(() => {
    const main = document.querySelector('main') || document.body;
    const wc = (t) => t.trim().split(/\s+/).filter(Boolean).length;
    const h2 = [...document.querySelectorAll('h2')].filter((e) => e.getBoundingClientRect().height > 0).map((e) => e.innerText.replace(/\n/g, ' '));
    const first = [...document.querySelectorAll('p, li, span')].find((e) => /Find viral Reels/i.test(e.innerText) && e.children.length < 3);
    return { mainWords: wc(main.innerText), bodyWords: wc(document.body.innerText), h2, sub: first ? first.innerText.slice(0, 160) : null, solidFirstScreen: [...document.querySelectorAll('a,button')].filter((e) => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.width > 60 && getComputedStyle(e).backgroundColor === 'rgb(49, 94, 234)'; }).map((e) => e.innerText.trim().slice(0, 24)), firstScreenText: document.elementFromPoint(innerWidth / 2, innerHeight - 5) ? '' : '' };
  });
  console.log(n, w, JSON.stringify(r));
  await p.context().close();
}
await b.close();
