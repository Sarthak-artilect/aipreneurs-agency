const { chromium } = require('playwright');
const URL = process.env.URL || 'http://127.0.0.1:4532/'; const out = process.env.OUT || '.';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const shot = async (w, h, name, fn) => { const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 800 ? 2 : 1, isMobile: w < 800, hasTouch: w < 800 }); const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(e.message)); await page.goto(URL, { waitUntil: 'load' }); await page.waitForTimeout(2000); if (fn) await fn(page); await page.screenshot({ path: `${out}/${name}.jpg`, quality: 85 }); if (errs.length) console.log(name, 'ERRORS', errs); await ctx.close(); };
  await shot(390, 844, 'q390-tv', async (p) => { await p.$eval('button.door.tv', (b) => b.click()); await p.waitForTimeout(4500); console.log('phone tv exits', await p.evaluate(() => { const e = document.getElementById('escBtn').getBoundingClientRect(), c = document.querySelector('.tvleave'); const cs = getComputedStyle(c); return { back: [e.left, e.top, e.width, e.height].map(Math.round), backText: document.getElementById('escBtn').textContent, chipDisplay: cs.display }; })); await p.$eval('#escBtn', (b) => b.click()); await p.waitForTimeout(1200); console.log('after back', await p.evaluate(() => ({ room: document.getElementById('room').className, hash: location.hash }))); });
  const travel = async (p) => { await p.$eval('button.door.laptop', (b) => b.click()); await p.waitForTimeout(3600); await p.evaluate(() => location.hash = '#lab/travel'); await p.waitForTimeout(2500); console.log('travel', await p.evaluate(() => { const v = document.querySelector('#lab .vstage video'), s = document.querySelector('#lab .vstage'); const a = v.getBoundingClientRect(), b = s.getBoundingClientRect(); return { stage: s.className, video: [a.width, a.height].map(Math.round), inside: a.bottom <= b.bottom + 1 && a.top >= b.top - 1 }; })); };
  await shot(1280, 720, 'q1280-travel', travel);
  await shot(390, 844, 'q390-travel', travel);
  await shot(1440, 900, 'q1440-lab-rail', async (p) => { await p.$eval('button.door.laptop', (b) => b.click()); await p.waitForTimeout(3600); });
  await shot(768, 1024, 'q768-glint', async (p) => { await p.waitForTimeout(1200); });
  await shot(768, 1024, 'q768-glint2', async (p) => { await p.waitForTimeout(2400); });
  await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
