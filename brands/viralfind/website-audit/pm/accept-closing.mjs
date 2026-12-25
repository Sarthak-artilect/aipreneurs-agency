// Why the closing Get early access does not open the sheet at 1440 (edges.mjs control failed)
// Usage: node clients/viralfind/audit/pm/accept-closing.mjs [url]
import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const URL = process.argv[2] || 'http://localhost:4390/';
const b = await chromium.launch({ channel: 'chrome' });
for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844, isMobile: true, hasTouch: true }]) {
  const p = await (await b.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: !!vp.isMobile, hasTouch: !!vp.hasTouch, deviceScaleFactor: 2 })).newPage();
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  const hs = []; for (const h of await p.$$('button, a')) if (/get early access/i.test(await h.evaluate((e) => e.innerText || ''))) hs.push(h);
  const h = hs[hs.length - 1];
  await h.evaluate((e) => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(1200);
  const info = await h.evaluate((e) => {
    const r = e.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2; const top = document.elementFromPoint(x, y);
    return { tag: e.tagName, cls: e.className, attrs: [...e.attributes].map((a) => a.name + '=' + a.value).join(' '), r: [r.left, r.top, r.width, r.height].map(Math.round),
      top: top ? top.tagName + '.' + top.className + ' in ' + (top.closest('section,footer,header') || {}).id : null, same: e.contains(top) || top === e, sy: window.scrollY, docH: document.documentElement.scrollHeight };
  });
  console.log(vp.width, JSON.stringify(info));
  const bx = await h.boundingBox();
  if (vp.isMobile) await p.touchscreen.tap(bx.x + bx.width / 2, bx.y + bx.height / 2); else await p.mouse.click(bx.x + bx.width / 2, bx.y + bx.height / 2);
  await p.waitForTimeout(700);
  const opened = await p.evaluate(() => [...document.querySelectorAll('dialog[open], [role=dialog]:not([hidden]), [aria-modal=true]:not([hidden])')]
    .map((d) => d.tagName + ' ' + Math.round(d.getBoundingClientRect().height) + ' ' + (d.innerText || '').slice(0, 160).replace(/\n/g, ' | ')));
  console.log('  opened:', JSON.stringify(opened));
}
await b.close();
