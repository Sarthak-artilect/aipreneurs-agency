import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { launchBrowser } from '../../../../engine/tools/launch.js';
const dist = path.resolve('clients/viralfind/preview/dist');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { let p = path.join(dist, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': mime[path.extname(p)] || 'application/octet-stream' }); r.end(d); } }); }).listen(0);
const url = `http://localhost:${srv.address().port}/index.html`;
const b = await launchBrowser();
for (const [w, h] of [[390, 844], [1440, 900]]) {
  const pg = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })).newPage();
  await pg.goto(url); await pg.waitForTimeout(1800);
  await pg.evaluate(() => {
    const f = document.querySelector('[data-feed]'), wrap = f.parentElement; window.__s = []; window.__done = false;
    const sample = (t0, label) => {
      const wr = wrap.getBoundingClientRect(), rows = [...f.querySelectorAll('.reel')];
      window.__s.push({ label, wrapH: wrap.offsetHeight, feedH: f.offsetHeight, tf: rows.filter((r) => r.classList.contains('is-leaving')).map((r) => getComputedStyle(r).transform.slice(0,40) + '|' + r.getAnimations().length), leavingVisible: rows.filter((r) => r.classList.contains('is-leaving')).map((r) => { const b = r.getBoundingClientRect(); return Math.round(Math.max(0, Math.min(b.bottom, wr.bottom) - Math.max(b.top, wr.top))); }), shown: rows.filter((r) => getComputedStyle(r).display !== 'none').length, ms: Math.round(performance.now() - t0) });
    };
    sample(performance.now(), 'before');
    new MutationObserver((m, o) => { o.disconnect(); const t0 = performance.now() - 200; for (const t of [0, 300, 700, 1250, 1400]) setTimeout(() => { sample(t0, `t=${t}`); if (t === 1400) window.__done = true; }, Math.max(0, t0 + t - performance.now())); }).observe(f, { attributes: true, attributeFilter: ['data-mode'] });
  });
  for (let y = 0; y < 1400 && !(await pg.evaluate(() => window.__done)); y += 40) { await pg.mouse.wheel(0, 40); await pg.waitForTimeout(60); if (y > 300) await pg.waitForTimeout(200); }
  await pg.waitForFunction(() => window.__done, null, { timeout: 8000 }).catch(() => {});
  console.log(w, JSON.stringify(await pg.evaluate(() => window.__s)));
  const top = await pg.evaluate(() => [...document.querySelectorAll('[data-feed] .reel')].filter((r) => +r.dataset.ro).sort((a, b) => a.dataset.ro - b.dataset.ro).map((r) => r.querySelector('.x').textContent + ' ' + r.querySelector('.reel__h').textContent));
  console.log('order', top.join(' | '));
  if (w === 1440) {
    // ranking card + best check + how heights
    const rk = await pg.evaluate(() => [...document.querySelectorAll('.rk__list .rk')].sort((a, b) => a.dataset.ro - b.dataset.ro).filter((r) => +r.dataset.ro).map((r) => r.querySelector('.x').textContent + ' ' + r.querySelector('span span').textContent));
    console.log('ranking outlier', rk.join(' | '));
    const hs = await pg.evaluate(() => [...document.querySelectorAll('[data-pane]')].filter((p) => p.closest('.wf')).map((p) => { p.hidden = false; const el = p.firstElementChild; const body = el.querySelector('.st__body'); const h = (el.querySelector('.chrome')?.offsetHeight || 0) + body.scrollHeight + 2; p.hidden = p.dataset.pane !== '0'; return h; }));
    console.log('how step natural heights', hs, 'screen', await pg.evaluate(() => document.querySelector('.wf__screen').offsetHeight));
  }
}
await b.close(); srv.close();
