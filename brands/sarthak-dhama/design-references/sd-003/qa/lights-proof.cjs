// Lights proof: still frames of the same view with the lights on and off (after the glint pass, so nothing else differs), and a recording of repeated switching.
// URL=<site> OUT=<dir> [PHONE=1] node lights-proof.cjs
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.URL || 'http://localhost:4179/', OUT = process.env.OUT || '/tmp/lp', PHONE = !!process.env.PHONE;
fs.mkdirSync(OUT, { recursive: true });
const vp = PHONE ? { width: 390, height: 844 } : { width: 1600, height: 1000 };
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  // 1. stills
  let ctx = await b.newContext({ viewport: vp, deviceScaleFactor: PHONE ? 2 : 1, isMobile: PHONE, hasTouch: PHONE });
  let p = await ctx.newPage(); await p.goto(URL_, { waitUntil: 'load' }); await p.waitForTimeout(10500);
  await p.evaluate(() => { document.getElementById('cap').style.visibility = 'hidden'; document.querySelector('.corner').style.visibility = 'hidden'; document.querySelector('.zoomer').style.visibility = 'hidden'; document.querySelector('.music')?.style.setProperty('visibility', 'hidden'); });
  await p.screenshot({ path: path.join(OUT, 'day.png') });
  await p.evaluate(() => window.__sd.lights(true)); await p.waitForTimeout(1800);
  await p.screenshot({ path: path.join(OUT, 'night.png') });
  // zoomed on the character: the finest check of silhouette and screen corners
  await p.evaluate(() => window.__sd.frame('me', 0.9)); await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(OUT, 'zoom-night.png') });
  await p.evaluate(() => window.__sd.lights(false)); await p.waitForTimeout(1800);
  await p.screenshot({ path: path.join(OUT, 'zoom-day.png') });
  await p.evaluate(() => window.__sd.frame('monitor', 0.9)); await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(OUT, 'mon-day.png') });
  await p.evaluate(() => window.__sd.lights(true)); await p.waitForTimeout(1800);
  await p.screenshot({ path: path.join(OUT, 'mon-night.png') });
  await ctx.close();
  // 2. recording: switch, lamp, switch, lamp ... with the camera home, then zoomed in
  ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: PHONE, hasTouch: PHONE, recordVideo: { dir: OUT + '/raw', size: vp } });
  p = await ctx.newPage(); await p.goto(URL_, { waitUntil: 'load' }); await p.waitForTimeout(3000);
  for (let i = 0; i < 2; i++) {
    await p.click('#lightSwitch'); await p.waitForTimeout(2200);
    if (PHONE) await p.tap('#doors .door.lamp'); else await p.click('#doors .door.lamp'); await p.waitForTimeout(2200);
  }
  await p.evaluate(() => window.__sd.frame('me', 0.8)); await p.waitForTimeout(900);
  for (let i = 0; i < 2; i++) { await p.evaluate(() => window.__sd.lights(true)); await p.waitForTimeout(2000); await p.evaluate(() => window.__sd.lights(false)); await p.waitForTimeout(2000); }
  await p.evaluate(() => window.__sd.home()); await p.waitForTimeout(1200);
  await p.evaluate(() => location.hash = '#film'); await p.waitForTimeout(3500);
  await p.evaluate(() => window.__sd.lights(true)); await p.waitForTimeout(2500); await p.evaluate(() => window.__sd.lights(false)); await p.waitForTimeout(2000);
  const v = p.video(); await ctx.close(); fs.renameSync(await v.path(), path.join(OUT, 'switching.webm'));
  await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); console.log('done', OUT); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
