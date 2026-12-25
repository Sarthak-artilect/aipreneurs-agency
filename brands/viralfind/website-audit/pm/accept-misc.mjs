// PM acceptance, remaining checks: hero button at 390 x 664; See it in action moves focus to the demo; the text links'
// pressed look (mouse at 1440, touch at 390); mcp height at load, mid-animation and after, in Chromium and WebKit.
// Usage: node clients/viralfind/audit/pm/accept-misc.mjs [url]
import { chromium, webkit } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const URL = process.argv[2] || 'http://localhost:4390/';
const b = await chromium.launch({ channel: 'chrome' });
{
  const p = await (await b.newContext({ viewport: { width: 390, height: 664 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })).newPage();
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(600);
  console.log('hero CTA at 390x664', await p.evaluate(() => { const r = document.querySelector('.hero .btn:not(.btn--text)').getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), fully: r.bottom <= innerHeight }; }));
  await p.locator('.hero .btn--text').tap(); await p.waitForTimeout(1500);
  console.log('See it in action ->', await p.evaluate(() => ({ active: document.activeElement.id || document.activeElement.className, demoTop: Math.round(document.querySelector('#demo').getBoundingClientRect().top) })));
}
for (const vp of [{ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }, { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }]) {
  const ctx = await b.newContext(vp); const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  const links = p.locator('.btn--text');
  const n = await links.count();
  for (let i = 0; i < n; i++) {
    const l = links.nth(i);
    if (!(await l.isVisible())) continue;
    await l.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(700);
    const bx = await l.boundingBox(); const x = Math.round(bx.x + bx.width / 2), y = Math.round(bx.y + bx.height / 2);
    const rest = await l.evaluate((e) => ({ t: e.innerText.trim().slice(0, 30), bg: getComputedStyle(e).backgroundColor, ink: getComputedStyle(e).color }));
    let mid;
    if (vp.isMobile) {
      const tap = cdp.send('Input.synthesizeTapGesture', { x, y, duration: 600, gestureSourceType: 'touch' }).catch((e) => e.message);
      await p.waitForTimeout(300); mid = await l.evaluate((e) => ({ active: e.matches(':active'), bg: getComputedStyle(e).backgroundColor, ink: getComputedStyle(e).color })); await tap;
    } else {
      await p.mouse.move(x, y); await p.waitForTimeout(300); await p.mouse.down(); await p.waitForTimeout(200);
      mid = await l.evaluate((e) => ({ active: e.matches(':active'), bg: getComputedStyle(e).backgroundColor, ink: getComputedStyle(e).color }));
      await p.mouse.move(1, 1); await p.mouse.up();
    }
    await p.waitForTimeout(500); if (await p.evaluate(() => !!document.querySelector('dialog[open]'))) { await p.keyboard.press('Escape'); await p.waitForTimeout(400); }
    console.log(vp.viewport.width, 'text link', JSON.stringify(rest), '-> pressed', JSON.stringify(mid));
  }
  await ctx.close();
}
await b.close();
for (const [name, eng, opts] of [['chromium', chromium, { channel: 'chrome' }], ['webkit', webkit, {}]]) {
  let br; try { br = await eng.launch(opts); } catch (e) { console.log(name, 'not available:', e.message.split('\n')[0]); continue; }
  const p = await (await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: name === 'chromium', hasTouch: true })).newPage();
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(600);
  const h = () => p.evaluate(() => Math.round(document.querySelector('#mcp').getBoundingClientRect().height * 10) / 10);
  const load = await h();
  await p.evaluate(() => document.querySelector('#mcp').scrollIntoView({ block: 'center', behavior: 'instant' }));
  const seq = []; for (let k = 0; k < 12; k++) { await p.waitForTimeout(400); seq.push(await h()); }
  console.log(name, 'mcp height load', load, 'then', seq.join(' '), '| distinct', [...new Set([load, ...seq])].length);
  await br.close();
}
