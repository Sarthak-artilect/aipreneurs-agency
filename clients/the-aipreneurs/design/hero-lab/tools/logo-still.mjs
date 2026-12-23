// Renders the hero-w mark at rest from the live three.js scene and writes it as the still the page shows before the
// scene arrives (public/img/mark-3d.png, transparent, 880 px), plus a close-up for the report.
// node tools/logo-still.mjs [url=http://127.0.0.1:4520/] [outPng=full-site/preview/public/img/mark-3d.png]
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path';
const [url = 'http://127.0.0.1:4520/', outPng = 'full-site/preview/public/img/mark-3d.png'] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--use-angle=metal', '--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const errs = []; pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
await pg.goto(url + (url.includes('?') ? '&' : '?') + 'still=1', { waitUntil: 'load' });
await pg.waitForFunction(() => window.__hwLogo, null, { timeout: 20000 });
await pg.waitForTimeout(600);
const dataUrl = await pg.evaluate(() => window.__hwLogo.snapshot(880));
fs.mkdirSync(path.dirname(outPng), { recursive: true });
fs.writeFileSync(outPng, Buffer.from(dataUrl.split(',')[1], 'base64'));
const close = outPng.replace(/\.png$/, '-closeup.jpg');
await pg.waitForTimeout(800);
const box = await pg.$eval('.hw__logo', (el) => { const r = el.getBoundingClientRect(); return { x: r.x - 40, y: r.y - 40, width: r.width + 80, height: r.height + 80 }; });
await pg.screenshot({ path: close, type: 'jpeg', quality: 92, clip: box });
console.log(JSON.stringify({ outPng, bytes: fs.statSync(outPng).size, close, errs }));
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
