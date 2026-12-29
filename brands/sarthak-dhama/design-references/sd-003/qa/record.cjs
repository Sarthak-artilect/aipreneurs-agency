// A screen recording of the main interactions (desktop), and one of the laptop experience.
const { chromium } = require('playwright');
const URL = process.env.URL || 'http://127.0.0.1:4531/';
const out = process.env.OUT || '.';
const run = async (browser, name, steps) => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: out + '/raw', size: { width: 1440, height: 900 } } });
  const page = await ctx.newPage(); await page.goto(URL, { waitUntil: 'load' }); await page.waitForTimeout(2500);
  for (const s of steps) await s(page);
  const v = page.video(); await ctx.close(); const p = await v.path(); require('fs').renameSync(p, `${out}/${name}.webm`);
};
const click = (sel) => async (p) => { await p.$eval(sel, (b) => b.click()); };
const wait = (ms) => async (p) => p.waitForTimeout(ms);
const esc = () => async (p) => { await p.keyboard.press('Escape'); };
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  await run(browser, 'interactions', [click('button.door.monitor'), wait(3200), esc(), wait(400), esc(), wait(1200), click('button.door.tv'), wait(9000), esc(), wait(1400), click('button.door.frames'), wait(2500), esc(), wait(1200), click('button.door.mug'), wait(12000), esc(), wait(1500), click('button.door.pegboard'), wait(2200), esc(), wait(1200)]);
  await run(browser, 'laptop', [click('button.door.laptop'), wait(3600), async (p) => { await p.keyboard.press('ArrowRight'); await p.waitForTimeout(700); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(700); await p.keyboard.press('Enter'); }, wait(5000), async (p) => { await p.keyboard.press('ArrowRight'); }, wait(4000), esc(), wait(800), esc(), wait(1500)]);
  await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 3000))]);
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
