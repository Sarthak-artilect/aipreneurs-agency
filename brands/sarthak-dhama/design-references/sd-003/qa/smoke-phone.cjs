const { chromium } = require('playwright');
const URL = process.env.URL || 'http://127.0.0.1:4531/';
const out = process.env.OUT || '.';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844, isMobile: true, hasTouch: true }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
  const log = (...a) => console.log(...a);
  await page.goto(URL, { waitUntil: 'load' }); await page.waitForTimeout(1500);
  await page.screenshot({ path: out + '/p01-home.jpg', quality: 70 });
  log('doors', await page.$$eval('button.door', (b) => b.map((x) => x.dataset.door).join(',')));
  // idle loop on the TV
  log('idle', await page.$eval('#room .tvface .idle', (v) => ({ src: !!v.currentSrc, paused: v.paused, t: v.currentTime.toFixed(2) })));
  // Lab
  await page.$eval('button.door.laptop', (b) => b.click()); await page.waitForTimeout(2600);
  log('lab', await page.evaluate(() => ({ cls: document.getElementById('lab').className, hash: location.hash, open: document.body.classList.contains('open') })));
  await page.screenshot({ path: out + '/p02-lab.jpg', quality: 70 });
  await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight'); await page.keyboard.press('Enter'); await page.waitForTimeout(900);
  log('lab viewer', await page.evaluate(() => ({ hash: location.hash, viewing: document.getElementById('lab').classList.contains('viewing'), video: !!document.querySelector('#lab .viewer video'), playing: (() => { const v = document.querySelector('#lab .viewer video'); return v ? !v.paused : null; })() })));
  await page.screenshot({ path: out + '/p03-lab-viewer.jpg', quality: 70 });
  await page.keyboard.press('ArrowRight'); await page.waitForTimeout(400);
  log('lab next', await page.evaluate(() => location.hash));
  await page.keyboard.press('Escape'); await page.waitForTimeout(300); log('after esc1', await page.evaluate(() => ({ hash: location.hash, viewing: document.getElementById('lab').classList.contains('viewing') })));
  await page.keyboard.press('Escape'); await page.waitForTimeout(900); log('after esc2', await page.evaluate(() => ({ hash: location.hash, hidden: document.getElementById('lab').hidden, open: document.body.classList.contains('open') })));
  // TV
  await page.$eval('button.door.tv', (b) => b.click()); await page.waitForTimeout(2500);
  const t1 = await page.$eval('#room .tvface .film', (v) => v.currentTime); await page.waitForTimeout(1200);
  const t2 = await page.$eval('#room .tvface .film', (v) => v.currentTime);
  log('tv', await page.evaluate(() => ({ cls: document.getElementById('room').className, hash: location.hash })), 't1', t1.toFixed(2), 't2', t2.toFixed(2));
  await page.screenshot({ path: out + '/p04-tv.jpg', quality: 70 });
  await page.keyboard.press('Escape'); await page.waitForTimeout(900);
  log('tv off', await page.evaluate(() => ({ cls: document.getElementById('room').className, hash: location.hash, idlePaused: document.querySelector('#room .tvface .idle').paused })));
  // Story (the film file may not exist yet)
  await page.$eval('button.door.mug', (b) => b.click()); await page.waitForTimeout(2200);
  log('story', await page.evaluate(() => { const s = document.getElementById('story'); const v = s?.querySelector('video'); return { cls: s?.className, hash: location.hash, t: v?.currentTime, err: v?.error?.code, muted: v?.muted }; }));
  await page.screenshot({ path: out + '/p05-story.jpg', quality: 70 });
  await page.keyboard.press('Escape'); await page.waitForTimeout(900);
  log('story closed', await page.evaluate(() => ({ hash: location.hash, hidden: document.getElementById('story').hidden })));
  // Deep links
  for (const h of ['#lab/cad', '#film', '#about', '#gallery', '#story']) {
    await page.goto(URL + h, { waitUntil: 'load' }); await page.waitForTimeout(2600);
    log('deep', h, await page.evaluate(() => ({ hash: location.hash, lab: document.getElementById('lab').className, room: document.getElementById('room').className, os: document.getElementById('os').className, story: document.getElementById('story')?.className })));
    await page.keyboard.press('Escape'); await page.waitForTimeout(400);
  }
  log('overflow', await page.evaluate(() => document.documentElement.scrollWidth > innerWidth));
  log('errors', errors);
  await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 3000))]);
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
