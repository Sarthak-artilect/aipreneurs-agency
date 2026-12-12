// The seam between the film's end and the founder section: shots with the founder's top at 85%, 55% and 25% of the screen.
import { chromium } from 'playwright';
const [url = 'http://127.0.0.1:4520/', out = '../../shots/qa-r2', kind = 'desk'] = process.argv.slice(2); const phone = kind === 'phone';
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const pg = await b.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone });
await pg.goto(url, { waitUntil: 'load' }); await pg.waitForTimeout(600); await pg.mouse.wheel(0, 10); await pg.waitForTimeout(2500);
const top = await pg.evaluate(() => document.querySelector('#team').getBoundingClientRect().top + scrollY);
const h = phone ? 844 : 900;
for (const f of [0.85, 0.55, 0.25]) { await pg.evaluate((y) => scrollTo(0, y), top - h * f); await pg.waitForTimeout(900); await pg.screenshot({ path: `${out}/seam-${kind}-${Math.round(f * 100)}.jpg`, type: 'jpeg', quality: 80 }); }
console.log('seam ok'); await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
