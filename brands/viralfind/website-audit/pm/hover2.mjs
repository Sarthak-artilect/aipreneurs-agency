import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const OUT = process.argv[2];
const browser = await chromium.launch({ channel: 'chrome' });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
await page.goto('https://viralfind-preview.vercel.app/', { waitUntil: 'networkidle' });
await page.waitForTimeout(1000);
// cursor on every early-access / interest button
const cursors = await page.$$eval('button, a', (els) => els.filter((e) => /get early access|register interest|see it in action|see the demo/i.test(e.innerText)).map((e) => ({ t: e.innerText.trim(), tag: e.tagName, cursor: getComputedStyle(e).cursor, ptr: getComputedStyle(e).pointerEvents })));
console.log('CURSORS', JSON.stringify(cursors));
// header button once scrolled past the hero
await page.mouse.wheel(0, 1400);
await page.waitForTimeout(900);
const hb = await page.$('.hd__btn');
const st = async () => hb.evaluate((el) => { const cs = getComputedStyle(el); const hd = document.querySelector('.hd'); return { hd: hd.className, bg: cs.backgroundColor, color: cs.color, border: cs.borderColor, shadow: cs.boxShadow, transform: cs.transform, cursor: cs.cursor }; });
console.log('HEADER scrolled, rest ', JSON.stringify(await st()));
const box = await hb.boundingBox();
await page.screenshot({ path: `${OUT}/hd-scrolled-before.png`, clip: { x: box.x - 24, y: Math.max(0, box.y - 20), width: box.width + 48, height: box.height + 40 } });
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
await page.waitForTimeout(600);
console.log('HEADER scrolled, hover', JSON.stringify(await st()));
await page.screenshot({ path: `${OUT}/hd-scrolled-hover.png`, clip: { x: box.x - 24, y: Math.max(0, box.y - 20), width: box.width + 48, height: box.height + 40 } });
// hover the header button, then scroll back to top while hovering (state switch under the pointer)
await page.mouse.wheel(0, -1400);
await page.waitForTimeout(900);
console.log('HEADER back at top while hovered', JSON.stringify(await st()));
await page.screenshot({ path: `${OUT}/hd-top-hovered.png`, clip: { x: box.x - 24, y: Math.max(0, box.y - 20), width: box.width + 48, height: box.height + 40 } });
// phone: tap then check sticky hover
const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await m.newPage();
await p.goto('https://viralfind-preview.vercel.app/', { waitUntil: 'networkidle' });
await p.waitForTimeout(1000);
const hero = await p.$('.hero__cta .btn--solid');
const s2 = async () => hero.evaluate((el) => { const cs = getComputedStyle(el); return { bg: cs.backgroundColor, transform: cs.transform }; });
console.log('PHONE hero rest', JSON.stringify(await s2()));
await hero.tap();
await p.waitForTimeout(600);
const dlg = await p.evaluate(() => { const d = document.querySelector('dialog[open], [role=dialog]:not([hidden])'); return d ? (d.innerText || '').slice(0, 160) : null; });
console.log('PHONE after tap, dialog:', JSON.stringify(dlg));
await p.keyboard.press('Escape');
await p.waitForTimeout(600);
console.log('PHONE hero after tap + close', JSON.stringify(await s2()), 'hover media:', await p.evaluate(() => matchMedia('(hover: hover)').matches));
await browser.close();
