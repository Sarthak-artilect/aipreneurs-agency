import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http';
import { launchBrowser } from '../../../../engine/tools/launch.js';
const src = JSON.parse(fs.readFileSync('clients/viralfind/source/facts/creators.json', 'utf8'));
const dist = path.resolve('clients/viralfind/preview/dist');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { let p = path.join(dist, q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': mime[path.extname(p)] || 'application/octet-stream' }); r.end(d); } }); }).listen(0);
const b = await launchBrowser(); const pg = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await pg.goto(`http://localhost:${srv.address().port}/index.html`); await pg.waitForTimeout(1500);
let bad = 0, n = 0;
const want = (c) => Math.max(...c.strip).toFixed(1);
// Inspiration screen per niche, then Creator Intelligence per creator (open via reel of that creator not always possible: use Inspiration lines and CI card for each niche's first reel)
for (const key of ['all', 'ai', 'fin', 'bty', 'biz', 'life', 'fit']) {
  await pg.evaluate(() => document.querySelector('#demo').scrollIntoView());
  const chip = pg.locator(`[data-niche="${key}"]`).first();
  if (await chip.count()) { await chip.click().catch(() => {}); }
  await pg.locator('.side__item[data-screen="inspiration"]').click(); await pg.waitForTimeout(400);
  const rows = await pg.$$eval('.picks .pick .pick__t', (els) => els.map((e) => [e.querySelector('span').textContent.split(' · ')[0], e.querySelector('span:nth-of-type(2)')?.textContent]));
  const lines = await pg.$$eval('.picks .pick__t', (els) => els.map((e) => [e.querySelector('span').textContent.split(' ')[0], e.lastElementChild.textContent]));
  for (const [h, t] of lines) { const c = src.find((x) => '@' + x.handle === h); if (!c) continue; n++; const m = t.match(/best ([\d.]+)×/); if (!m || m[1] !== want(c)) { bad++; console.log('MISMATCH', h, t, want(c)); } }
}
// Creator Intelligence: every creator, through the data (render in page via module is not exposed): open the Reel screen per niche chip then Creator screen
for (const key of ['ai', 'fin', 'bty', 'biz', 'life', 'fit']) {
  await pg.locator('.side__item[data-screen="explore"]').click(); await pg.waitForTimeout(200);
  await pg.locator(`[data-niche="${key}"]`).first().click(); await pg.waitForTimeout(200);
  const rows = await pg.locator('.feed .reel:visible').count();
  for (let i = 0; i < rows; i++) {
    await pg.locator('.side__item[data-screen="explore"]').click(); await pg.locator(`[data-niche="${key}"]`).first().click(); await pg.waitForTimeout(100);
    await pg.locator('.feed .reel:visible').nth(i).click(); await pg.locator('.side__item[data-screen="creator"]').click(); await pg.waitForTimeout(150);
    const r = await pg.evaluate(() => ({ h: document.querySelector('.ci__who span')?.textContent.split(' · ')[0], b: document.querySelector('.ci__stats div:nth-child(3) b')?.textContent }));
    const c = src.find((x) => '@' + x.handle === r.h); if (!c) continue; n++; if (r.b !== want(c) + '×') { bad++; console.log('CI MISMATCH', r.h, r.b, want(c)); }
  }
}
console.log('checked', n, 'mismatches', bad);
for (const h of ['humphreytalks', 'hudabeauty']) console.log(h, want(src.find((x) => x.handle === h)));
await b.close(); srv.close();
