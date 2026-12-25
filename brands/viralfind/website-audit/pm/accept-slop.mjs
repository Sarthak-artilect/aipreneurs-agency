// PM acceptance: each filled button's hit-slop (its ::after box) against every other tap target, at 390 and 1440.
// Pass: the slop overlaps no other target, and the gap from the slop edge to the nearest other target is reported (plan: 8 px clear).
// Usage: node clients/viralfind/audit/pm/accept-slop.mjs [url]
import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const URL = process.argv[2] || 'http://localhost:4390/';
const b = await chromium.launch({ channel: 'chrome' });
for (const vp of [{ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, { viewport: { width: 1440, height: 900 } }]) {
  const p = await (await b.newContext(vp)).newPage();
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H + 800; y += 500) { await p.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y); await p.waitForTimeout(60); }
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(400);
  const res = await p.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && !e.closest('dialog:not([open]),[hidden]'); };
    const box = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, t: r.top + scrollY, r: r.right, b: r.bottom + scrollY }; };
    const slop = (e) => { const a = getComputedStyle(e, '::after'); const r = box(e); if (a.content === 'none' || a.position !== 'absolute') return r; const ins = [a.top, a.right, a.bottom, a.left].map(parseFloat); return { l: r.l + ins[3], t: r.t + ins[0], r: r.r - ins[1], b: r.b - ins[2] }; };
    const gap = (A, B) => { const dx = Math.max(0, Math.max(B.l - A.r, A.l - B.r)); const dy = Math.max(0, Math.max(B.t - A.b, A.t - B.b)); return dx === 0 && dy === 0 ? -1 : Math.max(dx, dy); };
    const targets = [...document.querySelectorAll('a[href], button, summary, input, [role=tab]')].filter(vis).filter((e) => !e.closest('dialog'));
    const filled = targets.filter((e) => e.matches('.btn:not(.btn--text)'));
    return filled.map((f) => {
      const S = slop(f); let near = null;
      for (const o of targets) { if (o === f || f.contains(o) || o.contains(f)) continue; const g = gap(S, box(o)); if (!near || g < near.g) near = { g: Math.round(g * 10) / 10, t: (o.innerText || o.getAttribute('aria-label') || o.className).trim().slice(0, 24) }; }
      return { t: f.innerText.trim().slice(0, 22), sec: (f.closest('section,header') || {}).id || (f.closest('header') ? 'header' : ''), near };
    });
  });
  console.log('VIEWPORT', vp.viewport.width); for (const r of res) console.log('  ', r.t.padEnd(22), String(r.sec).padEnd(10), 'nearest other target from the slop edge:', r.near && r.near.g, 'px', r.near && r.near.t);
}
await b.close();
