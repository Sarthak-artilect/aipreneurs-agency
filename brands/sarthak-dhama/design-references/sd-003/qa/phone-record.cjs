// Phone (390×844, touch): the full tour — desktop, lab, wall, Story Time, TV — recorded.
const { chromium } = require('playwright');
const URL = process.env.URL || 'http://127.0.0.1:4532/'; const out = process.env.OUT || '.';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, recordVideo: { dir: out + '/raw', size: { width: 390, height: 844 } } });
  const page = await ctx.newPage(); await page.goto(URL, { waitUntil: 'load' }); await page.waitForTimeout(3500);
  const tap = async (sel) => page.$eval(sel, (b) => b.click());
  const esc = () => page.keyboard.press('Escape');
  await tap('button.door.monitor'); await page.waitForTimeout(3000); await esc(); await page.waitForTimeout(300); await esc(); await page.waitForTimeout(1200);
  await tap('button.door.laptop'); await page.waitForTimeout(3500); await esc(); await page.waitForTimeout(1200);
  await tap('button.door.frames'); await page.waitForTimeout(2500); await esc(); await page.waitForTimeout(1200);
  await tap('button.door.mug'); await page.waitForTimeout(9000);
  const s = await page.evaluate(() => { const v = document.querySelector('#story video'); return { t: v?.currentTime, paused: v?.paused, inline: v?.playsInline, controls: v?.controls, hash: location.hash }; }); console.log('story', s);
  await esc(); await page.waitForTimeout(1500);
  await tap('button.door.tv'); await page.waitForTimeout(8000);
  const t = await page.evaluate(() => { const v = document.querySelector('.tvface video.film'); return { t: v.currentTime, paused: v.paused, hash: location.hash }; }); console.log('tv', t);
  await esc(); await page.waitForTimeout(1500);
  const v = page.video(); await ctx.close(); require('fs').renameSync(await v.path(), `${out}/phone-tour.webm`);
  await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
