import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const T = { v13: 'file://<workspace>/01_Projects/viralfind-revamp/clients/viralfind/source/intake/drafts/rohit-v13.5.1.html', v5: 'https://viralfind-preview.vercel.app/' };
const b = await chromium.launch({ channel: 'chrome' });
for (const [n, u] of Object.entries(T)) for (const [w,h,m] of [[390,844,true],[1440,900,false]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, isMobile: m })).newPage();
  await p.goto(u, { waitUntil: 'load' }); await p.waitForTimeout(1500);
  const r = await p.evaluate(() => [...document.querySelectorAll('h2')].filter((e) => /follow the feed|Better ideas|Invest in|Frequently|next viral/.test(e.innerText)).map((e) => { const s = getComputedStyle(e); return [e.innerText.slice(0, 18), s.fontSize, s.fontWeight, (parseFloat(s.letterSpacing) / parseFloat(s.fontSize)).toFixed(3), s.lineHeight]; }));
  console.log(n, w, JSON.stringify(r));
  await p.context().close();
}
await b.close();
