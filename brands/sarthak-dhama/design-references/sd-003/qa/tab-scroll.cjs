const { chromium } = require('playwright');
(async () => {
  const url = process.env.URL, out = process.env.OUT;
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const log = [];
  for (const phone of [false, true]) {
    const ctx = await b.newContext(phone ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1600, height: 1000 } });
    const pg = await ctx.newPage();
    await pg.goto(url + '#film', { waitUntil: 'networkidle' });
    await pg.waitForTimeout(3500);
    const rect0 = await pg.evaluate(() => { const r = document.querySelector('#room .tv .quad, #room .tv')?.getBoundingClientRect(); return r ? [Math.round(r.x), Math.round(r.y)] : null; });
    const st = [];
    for (let i = 0; i < 14; i++) { await pg.keyboard.press('Tab'); await pg.waitForTimeout(60); st.push(await pg.evaluate(() => [document.getElementById('room').scrollTop, document.activeElement?.id || document.activeElement?.dataset?.door || document.activeElement?.className])); }
    const rect1 = await pg.evaluate(() => { const r = document.querySelector('#room .tv .quad, #room .tv')?.getBoundingClientRect(); return r ? [Math.round(r.x), Math.round(r.y)] : null; });
    const hash = await pg.evaluate(() => location.hash), paused = await pg.evaluate(() => document.querySelector('#room video')?.paused);
    await pg.screenshot({ path: `${out}/${phone ? 'ph' : 'dt'}-film-after-14-tabs.jpg`, quality: 80 });
    // frames close-up
    await pg.goto(url + '#gallery', { waitUntil: 'networkidle' }); await pg.waitForTimeout(1500);
    await pg.keyboard.press('Escape'); await pg.waitForTimeout(800);
    const st2 = [];
    for (let i = 0; i < 10; i++) { await pg.keyboard.press('Tab'); await pg.waitForTimeout(60); st2.push(await pg.evaluate(() => document.getElementById('room').scrollTop)); }
    await pg.screenshot({ path: `${out}/${phone ? 'ph' : 'dt'}-frames-after-10-tabs.jpg`, quality: 80 });
    log.push({ phone, rect0, rect1, hash, paused, filmTabs: st, framesScroll: st2, max: Math.max(...st.map((s) => s[0]), ...st2) });
    await ctx.close();
  }
  console.log(JSON.stringify(log, null, 1));
  await b.close(); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
