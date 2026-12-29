// TV playback, start to finish: click the TV, the film plays on the screen, ends, the room returns on its own.
const { chromium } = require('playwright');
const URL = process.env.URL || 'http://127.0.0.1:4532/'; const out = process.env.OUT || '.';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: out + '/raw', size: { width: 1440, height: 900 } } });
  const page = await ctx.newPage(); await page.goto(URL, { waitUntil: 'load' }); await page.waitForTimeout(2500);
  await page.$eval('button.door.tv', (b) => b.click()); await page.waitForTimeout(3000);
  const a = await page.evaluate(() => { const v = document.querySelector('.tvface video.film'); return { t: v.currentTime, paused: v.paused, controls: v.controls, hash: location.hash }; });
  const r = await page.evaluate(() => { const q = document.querySelector('.screen.tv .quad').getBoundingClientRect(), v = document.querySelector('.tvface video.film').getBoundingClientRect(); return { screen: [q.left, q.top, q.width, q.height].map(Math.round), video: [v.left, v.top, v.width, v.height].map(Math.round) }; });
  console.log('film started', a, 'video vs screen rect', r);
  await page.waitForTimeout(49000);
  const b = await page.evaluate(() => ({ room: document.getElementById('room').className, hash: location.hash, t: document.querySelector('.tvface video.film').currentTime }));
  console.log('after the end', b);
  const v = page.video(); await ctx.close(); require('fs').renameSync(await v.path(), `${out}/tv-playback.webm`);
  await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
