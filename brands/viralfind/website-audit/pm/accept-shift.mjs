// Does the closing button move after the page lands on it? (edges.mjs control press missed it at 1440)
// Records the button's page position and every section height at 0.8 s to 12 s after a jump from the top, plus layout-shift entries.
// Usage: node clients/viralfind/audit/pm/accept-shift.mjs [url]
import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const URL = process.argv[2] || 'http://localhost:4390/';
const b = await chromium.launch({ channel: 'chrome' });
for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844, isMobile: true, hasTouch: true }]) {
  const p = await (await b.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: !!vp.isMobile, hasTouch: !!vp.hasTouch, deviceScaleFactor: 2 })).newPage();
  await p.addInitScript(() => { window.__ls = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__ls.push({ t: Math.round(e.startTime), v: +e.value.toFixed(4), input: e.hadRecentInput, src: (e.sources || []).map((s) => (s.node && (s.node.id || s.node.className || s.node.nodeName)) + ':' + Math.round(s.previousRect.y) + '>' + Math.round(s.currentRect.y)).slice(0, 4) }); }).observe({ type: 'layout-shift', buffered: true }); });
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(900);
  const snap = () => p.evaluate(() => {
    const btns = [...document.querySelectorAll('button')].filter((e) => /get early access/i.test(e.innerText));
    const e = btns[btns.length - 1]; const r = e.getBoundingClientRect();
    const secs = [...document.querySelectorAll('main > section, main section[id]')].filter((s) => !s.parentElement.closest('section')).map((s) => s.id + ':' + Math.round(s.getBoundingClientRect().height)).join(' ');
    return { btnPageY: Math.round(r.top + window.scrollY), btnVY: Math.round(r.top), sy: Math.round(window.scrollY), docH: document.documentElement.scrollHeight, secs };
  });
  await p.evaluate(() => { const btns = [...document.querySelectorAll('button')].filter((e) => /get early access/i.test(e.innerText)); btns[btns.length - 1].scrollIntoView({ block: 'center' }); });
  const t0 = Date.now(); const rows = [];
  for (const t of [100, 800, 2000, 4000, 8000, 12000]) { await p.waitForTimeout(Math.max(0, t - (Date.now() - t0))); rows.push({ t, ...(await snap()) }); }
  console.log('VIEWPORT', vp.width);
  let prev = null; for (const r of rows) { console.log('  t', String(r.t).padEnd(6), 'btn pageY', r.btnPageY, 'viewportY', r.btnVY, 'scrollY', r.sy, 'docH', r.docH, prev && prev.secs !== r.secs ? '\n      secs ' + r.secs : (prev ? '' : '\n      secs ' + r.secs)); prev = r; }
  const ls = await p.evaluate(() => window.__ls);
  console.log('  layout shifts', JSON.stringify(ls.filter((x) => x.v > 0.0005)));
}
await b.close();
