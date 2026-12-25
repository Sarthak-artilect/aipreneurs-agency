// PM acceptance (second look): why the ranking and how buttons read no :active on a held touch at 390. For every filled
// button: what sits on top at the touch point, the fill mid-press (a 700 ms synthesized tap, read at 350 ms; a raw touchStart never sets :active in Chrome), and whether a tap opens the step.
// Usage: node clients/viralfind/audit/pm/accept-touch.mjs [url]
import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const URL = process.argv[2] || 'http://localhost:4390/';
const b = await chromium.launch({ channel: 'chrome' });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
const n = await p.locator('.btn:not(.btn--text)').count();
for (let i = 0; i < n; i++) {
  const btn = p.locator('.btn:not(.btn--text)').nth(i);
  if (!(await btn.isVisible())) continue;
  await btn.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(1000);
  const bx = await btn.boundingBox(); const x = Math.round(bx.x + bx.width / 2), y = Math.round(bx.y + bx.height / 2);
  const info = await btn.evaluate((e, [x, y]) => { const t = document.elementFromPoint(x, y); return { t: e.innerText.trim().slice(0, 20), sec: (e.closest('section,header') || {}).id || e.closest('section,header')?.className, top: t ? (e.contains(t) ? 'self' : t.tagName + '.' + String(t.className).slice(0, 30)) : null, rest: getComputedStyle(e).backgroundColor, inView: e.getBoundingClientRect().top }; }, [x, y]);
  const tap = cdp.send('Input.synthesizeTapGesture', { x, y, duration: 700, gestureSourceType: 'touch' }).catch((e) => console.log('  tap error', e.message));
  await p.waitForTimeout(350);
  const mid = await btn.evaluate((e) => ({ bg: getComputedStyle(e).backgroundColor, active: e.matches(':active'), tr: getComputedStyle(e).transform }));
  await tap; await p.waitForTimeout(600);
  const opened = await p.evaluate(() => !!document.querySelector('dialog[open]'));
  await p.keyboard.press('Escape'); await p.waitForTimeout(650);
  const after = await btn.evaluate((e) => ({ bg: getComputedStyle(e).backgroundColor, tr: getComputedStyle(e).transform }));
  console.log(i, JSON.stringify({ ...info, mid, opened, after }));
}
await b.close();
