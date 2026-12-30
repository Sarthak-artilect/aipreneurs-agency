// Round 8: the phone subtitle stays under the picture even if the page height changes after the film opened. URL=… node story-cue.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' }); let bad = 0;
  for (const squeeze of [0, 102]) {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const p = await c.newPage(); await p.goto(process.env.URL, { waitUntil: 'load' }); await p.waitForTimeout(3500);
    if (squeeze) await p.addStyleTag({ content: `.story{bottom:${squeeze}px!important}` });
    const m = await p.locator('#doors .door.mug').boundingBox(); await p.touchscreen.tap(m.x + m.width / 2, m.y + m.height / 2);
    await p.waitForTimeout(2500); if (squeeze) await p.evaluate(() => { [...document.querySelectorAll('style')].pop().remove(); });
    await p.waitForTimeout(1200);
    const g = await p.evaluate(() => { const v = document.querySelector('#story video').getBoundingClientRect(), s = document.querySelector('#story .subs').getBoundingClientRect(); return { below: Math.round(s.top - (v.top + v.height / 2 + v.width * 9 / 32)), h: v.height, text: document.querySelector('#story .subs').textContent }; });
    const ok = g.below >= 8 && g.below <= 22; if (!ok) bad++; console.log(ok ? 'PASS' : 'FAIL', squeeze ? 'height changed after opening' : 'normal opening', JSON.stringify(g)); await c.close();
  }
  setTimeout(() => process.exit(bad ? 1 : 0), 300);
})();
