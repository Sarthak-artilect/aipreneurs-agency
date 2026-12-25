// PM acceptance (second look): checks the first-look scripts did not read directly.
// A) the Re-sort never starts before 1.5 s, even when the visitor scrolls at 0.3 s; how much of the window is in view when it starts
// B) keyboard: every demo tab, niche chip, rank switch, ranking sort, how step, region switch and FAQ question is focusable and works with Enter
// C) demo covers: rendered size against the file's size at 390 (DPR 3, an iPhone)
// D) demo words visible at load at 390 and 1440 (rendered text inside #demo, FAQ-style hidden text excluded)
// E) all 8 feature cards open the demo screen they name; 'Make your version' opens the email step with the Reel's name
// F) pressed fill on touch for the ranking and how buttons (the states2 run tapped them off screen)
// Usage: node clients/viralfind/audit/pm/accept-second.mjs [url]
import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const URL = process.argv[2] || 'http://localhost:4390/';
const b = await chromium.launch({ channel: 'chrome' });
const phone = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true };
const desk = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
const out = (k, v) => console.log(k.padEnd(26), typeof v === 'string' ? v : JSON.stringify(v));

// A) re-sort arming
for (const [name, vp] of [['390', phone], ['1440', desk]]) {
  const p = await (await b.newContext(vp)).newPage();
  await p.goto(URL, { waitUntil: 'domcontentloaded' });
  await p.evaluate(() => { window.__mv = null; const t0 = performance.now(); const f = () => { const moving = document.getAnimations().some((a) => a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('#demo [data-feed]') && a.playState === 'running'); if (moving && !window.__mv) { const win = document.querySelector('.demo__win').getBoundingClientRect(); window.__mv = { ms: Math.round(performance.now()), winInView: +((Math.min(win.bottom, innerHeight) - Math.max(win.top, 0)) / win.height).toFixed(2), sy: Math.round(scrollY) }; } if (performance.now() - t0 < 6000) requestAnimationFrame(f); }; requestAnimationFrame(f); });
  const nowMs = await p.evaluate(() => performance.now());
  await p.waitForTimeout(Math.max(0, 300 - nowMs));
  await p.evaluate(() => window.scrollTo({ top: Math.round(innerHeight * 0.5), behavior: 'instant' }));
  const scrolledAt = Math.round(await p.evaluate(() => performance.now()));
  await p.waitForTimeout(4500);
  const durs = await p.evaluate(() => document.getAnimations().map((a) => a.effect.getComputedTiming().endTime).filter(Boolean));
  out(`resort arm ${name}`, { scrolledAtMs: scrolledAt, firstMove: await p.evaluate(() => window.__mv), order: await p.evaluate(() => [...document.querySelectorAll('#demo [data-feed] .reel')].slice(0, 3).map((r) => (r.querySelector('.reel__h') || {}).textContent)) });
  await p.context().close();
}

// B) keyboard
{
  const p = await (await b.newContext(desk)).newPage();
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  const groups = { demoTabs: '#demo [data-screen]', niches: '#demo [data-niche]', rank: '#demo [data-rank]', sort: '#ranking [data-sort]', steps: '#how [data-step]', region: '#pricing [data-region]', faq: '#faq summary' };
  const res = {};
  for (const [g, sel] of Object.entries(groups)) {
    const n = await p.locator(sel).count(); let ok = 0; const bad = [];
    for (let i = n - 1; i >= 0; i--) {
      const el = p.locator(sel).nth(i);
      const r = await el.evaluate((e) => { e.focus(); const st = () => [e.getAttribute('aria-pressed'), e.getAttribute('aria-selected'), e.closest('details') ? e.closest('details').open : null, e.className].join('|'); return { focused: document.activeElement === e, tag: e.tagName, before: st() }; });
      await p.keyboard.press('Enter'); await p.waitForTimeout(450);
      const after = await el.evaluate((e) => [e.getAttribute('aria-pressed'), e.getAttribute('aria-selected'), e.closest('details') ? e.closest('details').open : null, e.className].join('|'));
      const active = after.startsWith('true') || after.includes('|true|') || /true$/.test(after.split('|')[2] || '') || after !== r.before || /\|true\|/.test(after);
      if (r.focused && (after !== r.before || after.startsWith('true'))) ok++; else bad.push({ i, ...r, after });
      if (g === 'faq') { await p.keyboard.press('Enter'); await p.waitForTimeout(200); }
    }
    res[g] = `${ok}/${n}` + (bad.length ? ' bad ' + JSON.stringify(bad.slice(0, 2)) : '');
  }
  out('keyboard 1440', res);
  await p.context().close();
}

// C) covers + D) demo words at load
for (const [name, vp] of [['390', phone], ['1440', desk]]) {
  const p = await (await b.newContext(vp)).newPage();
  const sizes = {};
  p.on('response', async (r) => { if (/\/img\//.test(r.url()) && r.request().resourceType() === 'image') { try { sizes[r.url().split('/img/')[1]] = (await r.body()).length; } catch {} } });
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  const d = await p.evaluate(() => {
    const dpr = devicePixelRatio;
    const imgs = [...document.querySelectorAll('#demo img')].filter((i) => i.getBoundingClientRect().width > 0 && i.complete && i.naturalWidth).map((i) => ({ src: (i.currentSrc || i.src).split('/img/')[1], shown: Math.round(i.getBoundingClientRect().width), need: Math.round(i.getBoundingClientRect().width * dpr), file: i.naturalWidth }));
    const tw = document.createTreeWalker(document.querySelector('#demo'), NodeFilter.SHOW_TEXT);
    let words = 0; const vis = (el) => { const s = getComputedStyle(el); return s.visibility !== 'hidden' && s.display !== 'none' && parseFloat(s.opacity) > 0.05 && !el.closest('[hidden],[aria-hidden="true"]:not(svg *)'); };
    for (let n; (n = tw.nextNode());) { const el = n.parentElement; if (!el || !vis(el)) continue; const rg = document.createRange(); rg.selectNodeContents(n); const r = rg.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue; words += n.textContent.split(/\s+/).filter((w) => /[\p{L}\p{N}₹$]/u.test(w)).length; }
    return { words, imgs };
  });
  const over = d.imgs.filter((i) => i.file > i.need * 1.5);
  out(`demo ${name}`, { wordsAtLoad: d.words, coversShown: d.imgs.length, fileOverTwiceNeed: over.length, sample: d.imgs.slice(0, 3), bytes: Object.entries(sizes).filter(([k]) => /cover|reel/i.test(k)).slice(0, 4) });
  await p.context().close();
}

// E) features open their screen; Make your version
{
  const p = await (await b.newContext(phone)).newPage();
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  const n = await p.locator('#features [data-open]').count(); const rows = [];
  for (let i = 0; i < n; i++) {
    const c = p.locator('#features [data-open]').nth(i);
    await c.scrollIntoViewIfNeeded(); const want = await c.getAttribute('data-open'); const label = (await c.innerText()).split('\n').slice(-1)[0];
    await c.tap(); await p.waitForTimeout(1200);
    const got = await p.evaluate(() => { const t = document.querySelector('#demo [data-screen][aria-pressed="true"], #demo [data-screen][aria-selected="true"]'); return t ? [t.dataset.screen, t.innerText.trim()] : null; });
    rows.push(`${want}:${got && got[0] === want ? 'ok' : 'NO ' + JSON.stringify(got)} (${label} -> ${got && got[1]})`);
  }
  out('features open', rows);
  // Make your version: open Reel Intelligence then press it
  await p.locator('#demo [data-screen]').filter({ hasText: 'Reel Intelligence' }).first().tap(); await p.waitForTimeout(900);
  const mk = p.locator('#demo button, #demo a').filter({ hasText: 'Make your version' }).first();
  if (await mk.count()) { await mk.scrollIntoViewIfNeeded(); await mk.tap(); await p.waitForTimeout(700);
    out('make your version', await p.evaluate(() => [...document.querySelectorAll('dialog[open]')].map((d) => d.innerText.replace(/\n+/g, ' | ').slice(0, 160)))); await p.keyboard.press('Escape'); }
  else out('make your version', 'not found on Reel Intelligence at 390');
  await p.context().close();
}

// F) pressed fill on touch, ranking + how
{
  const ctx = await b.newContext({ ...phone, deviceScaleFactor: 2 }); const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  for (const sec of ['ranking', 'how']) {
    const btn = p.locator(`#${sec} .btn:not(.btn--text)`).first();
    await btn.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(900);
    const bx = await btn.boundingBox(); const x = bx.x + 10, y = bx.y + bx.height / 2;
    const rest = await btn.evaluate((e) => getComputedStyle(e).backgroundColor);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await p.waitForTimeout(250);
    const mid = await btn.evaluate((e) => ({ bg: getComputedStyle(e).backgroundColor, active: e.matches(':active'), tr: getComputedStyle(e).transform }));
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(700);
    await p.keyboard.press('Escape'); await p.waitForTimeout(700);
    const after = await btn.evaluate((e) => ({ bg: getComputedStyle(e).backgroundColor, tr: getComputedStyle(e).transform }));
    out(`touch press ${sec}`, { rest, mid, after });
  }
}
await b.close();
