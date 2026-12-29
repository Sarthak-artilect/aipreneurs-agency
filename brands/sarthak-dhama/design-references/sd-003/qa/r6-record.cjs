// Round-6 recordings (one context at a time): the PS5 → boot → sequence → settle; the discovery hints in a fresh context, then a manual click interrupting them; repeated light switching with the console in view.
// URL=<site> OUT=<dir> [PHONE=1] node r6-record.cjs
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.URL || 'http://localhost:4179/', OUT = process.env.OUT || '/tmp/r6rec', PHONE = !!process.env.PHONE;
fs.mkdirSync(OUT, { recursive: true });
const vp = PHONE ? { width: 390, height: 844 } : { width: 1440, height: 900 };
const run = async (b, name, steps) => {
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: PHONE, hasTouch: PHONE, recordVideo: { dir: path.join(OUT, 'raw'), size: vp } });
  const p = await ctx.newPage(); await p.goto(URL_, { waitUntil: 'load' });
  for (const s of steps) await s(p);
  const v = p.video(); await ctx.close(); fs.renameSync(await v.path(), path.join(OUT, `${name}.webm`)); console.log('recorded', name);
};
const wait = (ms) => (p) => p.waitForTimeout(ms);
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  await run(b, 'ps5-tv', [wait(1500), (p) => p.evaluate(() => document.querySelector('#doors .door.ps5').click()), wait(23000),
    async (p) => console.log('end state', await p.evaluate(() => ({ after: document.getElementById('room').classList.contains('after'), ended: document.querySelector('.tvface video.film').ended }))), wait(2500), (p) => p.keyboard.press('Escape'), wait(1500)]);
  await run(b, 'discovery', [wait(13000), (p) => p.mouse.move(vp.width * 0.5, vp.height * 0.55), wait(400), (p) => p.mouse.down(), (p) => p.mouse.up(), wait(2500)]);
  await run(b, 'lights', [wait(1200), (p) => p.evaluate(() => window.__sd.frame('ps5', 0.35)), wait(900), ...[0, 1, 2, 3].flatMap(() => [(p) => p.evaluate(() => window.__sd.lights(true)), wait(1500), (p) => p.evaluate(() => window.__sd.lights(false)), wait(1500)])]);
  await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
