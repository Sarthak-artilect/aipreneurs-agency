// Brand probe for Pressed Open (DESIGN-DIRECTION v5 §4.11). Runs P1–P9 against the preview served on :4380.
// node clients/artilect/audit/probe-v5.mjs [--url http://localhost:4380/] [--only P1,P2]
// With ?probe=1: window.__press = { T, layout, seek, release, freeze, state }, window.__line = { seek, state, END }.
// Shots: audit/motion-probe/v5/. P7 reads audit/motion-parity/home.json (run motion-parity.js first). P9 is a real-iPhone check.
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(here, 'motion-probe', 'v5');
fs.mkdirSync(out, { recursive: true });
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1]; };
const url = arg('url', 'http://localhost:4380/');
const only = arg('only', '').split(',').filter(Boolean);
const want = (n) => !only.length || only.includes(n);
const res = [];
const report = (n, name, pass, detail) => { res.push({ n, name, pass, detail }); console.log(`${pass === true ? '✓' : pass === false ? '✗' : '○'} ${n.padEnd(3)} ${name}: ${detail}`); };

const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const DESK = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA };
const VIEWS = [['desktop', DESK], ['phone', PHONE]];
const SAVE_DATA = () => { Object.defineProperty(navigator, 'connection', { value: { saveData: true, effectiveType: '4g' }, configurable: true }); };

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const open = async (opts, { query = '?probe=1', wait = 2500, init } = {}) => {
  const ctx = await browser.newContext(opts);
  if (init) await ctx.addInitScript(init);
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto(url + query, { waitUntil: 'load' });
  if (wait) await page.waitForTimeout(wait);
  return { ctx, page, errs };
};
const to = async (page, y, wait = 1000) => { await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y); await page.waitForTimeout(wait); };
async function diff(a, b, w = 96) {
  const raw = (s) => sharp(s).removeAlpha().resize({ width: w, fit: 'fill' }).raw().toBuffer();
  const [x, y] = await Promise.all([raw(a), raw(b)]);
  let n = 0;
  for (let i = 0; i < x.length; i += 3) if (Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 48) n++;
  return n / (x.length / 3);
}
async function lum(png) {
  const { data, info } = await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const vals = [];
  for (let i = 0; i < info.width * info.height; i++) { const o = i * 3; vals.push((0.2126 * data[o] + 0.7152 * data[o + 1] + 0.0722 * data[o + 2]) / 255); }
  vals.sort((a, b) => a - b);
  return { L: vals.reduce((a, b) => a + b, 0) / vals.length, p95: vals[Math.floor(vals.length * 0.95)] };
}
/** share of pixels near Terracotta #A9472E */
async function terra(png) {
  const { data, info } = await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let n = 0;
  for (let i = 0; i < data.length; i += 3) if (Math.abs(data[i] - 169) + Math.abs(data[i + 1] - 71) + Math.abs(data[i + 2] - 46) < 60) n++;
  return n / (info.width * info.height);
}

/* P1: the film plays within 3 s of load: JS on, JS off, reduced motion; Save-Data waits on its poster with a play chip */
if (want('P1')) {
  const modes = [['JS on', {}], ['JS off', { javaScriptEnabled: false }], ['reduced', { reducedMotion: 'reduce' }], ['Save-Data', {}, SAVE_DATA]];
  for (const [mode, extra, init] of modes) for (const [label, opts] of VIEWS) {
    const ctx = await browser.newContext({ ...opts, ...extra });
    if (init) await ctx.addInitScript(init);
    const page = await ctx.newPage(); const errs = [];
    page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(url, { waitUntil: 'load' });
    const read = () => page.evaluate(() => { const v = document.querySelector('.film__video'), c = getComputedStyle(v), chip = document.querySelector('.film__chip'); return { t: v.currentTime, paused: v.paused, rs: v.readyState, op: +c.opacity, vis: c.visibility, src: v.currentSrc, chip: chip && getComputedStyle(chip).display !== 'none' ? chip.textContent : null }; });
    await page.waitForTimeout(1000); const a = await read();
    await page.waitForTimeout(2000); const b = await read();
    const expect = label === 'desktop' ? 'v4/hero-reel.mp4' : 'v4/hero-phone-full.mp4';
    const dt = b.t - a.t;
    const ok = mode === 'Save-Data'
      ? b.paused && b.chip === 'Play film' && !errs.length
      : !b.paused && b.rs >= 3 && dt >= 1.5 && b.op === 1 && b.vis === 'visible' && b.src.endsWith(expect) && !errs.length && (mode === 'JS off' || !!b.chip);
    report('P1', `Film, ${label}, ${mode}`, ok, `t +1 s ${a.t.toFixed(2)} → +3 s ${b.t.toFixed(2)} (Δ ${dt.toFixed(2)}); paused ${b.paused}; readyState ${b.rs}; opacity ${b.op}; ${b.src.split('/').slice(-2).join('/') || '(no src)'}; chip "${b.chip}"; errors ${errs.length}${errs.length ? ' ' + errs[0] : ''}`);
    await ctx.close();
  }
}

/* P2, P2b, P2c, P2d: the press at its stops */
const TABLE = {
  desktop: null, // fix round 2: lifts start at .03 + (1 − r) × .24 → computed from the curve below
  phone: null, // fix round 1: plate 540/844 → computed from the §4.1 curve below

};
if (['P2', 'P2b', 'P2c', 'P2d'].some(want)) for (const [label, opts] of VIEWS) {
  const { ctx, page } = await open(opts);
  await page.evaluate(() => window.__press.freeze(7)); await page.waitForTimeout(500);
  const S = {};
  for (const p of [0, 0.08, 0.35, 0.5, 0.65, 0.8, 1]) {
    await page.evaluate((p) => window.__press.seek(p), p); await page.waitForTimeout(200);
    S[p] = await page.evaluate(() => window.__press.state());
    if (p === 0 || p === 0.5 || p === 1) { S[p].png = await page.screenshot({ type: 'png' }); fs.writeFileSync(path.join(out, `${label}-press-p${p * 100}.png`), S[p].png); }
  }
  if (want('P2')) {
    const errs = [];
    let table = TABLE[label];
    if (!table) {
      const L = await page.evaluate(() => window.__press.layout());
      const R = [0.55, 0.8, 0.35, 0.95, 0.6, 1, 0.45, 0.75];
      table = {};
      for (const p of [0, 0.35, 0.5, 0.65, 0.8]) table[p] = R.map((r) => { const q = Math.min(1, Math.max(0, (p - (0.03 + (1 - r) * 0.24)) / 0.5)); const b = L.plateH - L.X * (0.3 * q + 0.7 * q * q); return b < 0 ? null : (q > 0 && q < 0.2 ? null : b); });
      table[0] = Array(8).fill(L.plateH);
    }
    for (const [p, exp] of Object.entries(table)) {
      const got = S[p].cols.map((c) => c.bottom);
      exp.forEach((e, i) => { if (e === undefined) return; if (e === null ? (table === TABLE[label] && got[i] > 0) : Math.abs(got[i] - e) > 4) errs.push(`p${p} col${i} ${got[i].toFixed(0)}≠${e ?? 'out'}`); });
    }
    let filmOK = true;
    for (const p of Object.keys(S)) { const st = S[p], mb = Math.min(...st.cols.map((c) => c.bottom)); if (st.filmY > Math.max(0, mb) + 0.5) filmOK = false; }
    const shapes = await page.evaluate(() => {
      const bad = []; let n = document.querySelector('.press__film');
      while (n && n.nodeType === 1) { const c = getComputedStyle(n); if ((c.maskImage && c.maskImage !== 'none') || (c.webkitMaskImage && c.webkitMaskImage !== 'none')) bad.push('mask'); if (c.clipPath !== 'none') bad.push(c.clipPath); if (n.matches('.press__film, .press__film *') && c.borderRadius !== '0px') bad.push('radius ' + c.borderRadius); n = n.parentElement; }
      return bad;
    });
    report('P2', `Press stops, ${label}`, !errs.length && filmOK && !shapes.length, `${errs.length ? errs.slice(0, 6).join('; ') : 'all column bottoms within ±4 px of §4.1'}; filmY ${Object.keys(S).map((p) => `p${p} ${S[p].filmY.toFixed(0)}`).join(' ')}; film ≤ min bottom ${filmOK}; masks/clips/radius on film chain ${shapes.length ? shapes.join(',') : 'none'}`);
  }
  if (want('P2b')) { const d = await diff(S[0].png, S[1].png); report('P2b', `Area change p0 → p1, ${label}`, d >= 0.7, `${(d * 100).toFixed(0)} % of 96-cell grid changed (gate ≥ 70 %)`); }
  if (want('P2c')) {
    const bad = [];
    for (let p = 0.08; p <= 0.351; p += 0.03) {
      await page.evaluate((p) => window.__press.seek(p), p); await page.waitForTimeout(60);
      const st = await page.evaluate(() => window.__press.state());
      const mb = Math.min(...st.cols.map((c) => c.bottom));
      if (mb < st.copyBottom && st.copyOpacity > 0) bad.push(`p${p.toFixed(2)} op ${st.copyOpacity.toFixed(2)}`);
    }
    report('P2c', `No text on the film, ${label}`, !bad.length, bad.length ? bad.join('; ') : 'copy opacity 0 before any column bottom passes it');
  }
  if (want('P2d')) {
    const got = [];
    // column E's own pull phases q .24 / .74 / 1 (fix round 2 moved its start to p .03: p = .03 + .5 q)
    for (const p of [0.03 + 0.5 * 0.24, 0.03 + 0.5 * 0.74, 0.53]) { await page.evaluate((p) => window.__press.seek(p), p); await page.waitForTimeout(60); got.push((await page.evaluate(() => window.__press.state())).cols[5].scaleY); }
    const ok = Math.abs(got[0] - 1.12) <= 0.05 && Math.abs(got[1] - 1) <= 0.05 && got[2] <= 0.6;
    report('P2d', `Squash and stretch, column E, ${label}`, ok, `scaleY ÷ rest at q .24 ${got[0].toFixed(3)} (≈1.12) · q .74 ${got[1].toFixed(3)} (≈1.0) · q 1 ${got[2].toFixed(3)} (squeezed; keyframes end at .42, §4.11 says ≈.55)`);
  }
  await ctx.close();
}

/* P3: load-in, once per session, skippable */
if (want('P3')) for (const [label, opts] of VIEWS) {
  const REC = () => {
    window.__rec = []; const t0 = performance.now();
    const tick = () => {
      const ls = [...document.querySelectorAll('.ltr-i')];
      if (ls.length) window.__rec.push({ t: performance.now() - t0, s: ls.map((l) => new DOMMatrix(getComputedStyle(l).transform).d), op: Math.min(...ls.map((l) => { let n = l, o = 1; while (n && n.nodeType === 1) { o *= +getComputedStyle(n).opacity; n = n.parentElement; } return o; })), intro: document.documentElement.classList.contains('intro') });
      if (performance.now() - t0 < 3500) setTimeout(tick, 50);
    };
    document.addEventListener('DOMContentLoaded', tick);
  };
  const ctx = await browser.newContext(opts); await ctx.addInitScript(REC);
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(3600);
  const rec = await page.evaluate(() => window.__rec);
  const start = rec.find((r) => r.s.some((s) => s > 0.09 && s < 0.999));
  const flatFirst = rec.find((r) => r.s.every((s) => s < 0.1));
  const done = start && rec.find((r) => r.t > start.t && r.s.every((s) => Math.abs(s - 1) < 0.002));
  const minOp = Math.min(...rec.map((r) => r.op));
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(600);
  const second = await page.evaluate(() => ({ intro: document.documentElement.classList.contains('intro'), s: [...document.querySelectorAll('.ltr-i')].map((l) => new DOMMatrix(getComputedStyle(l).transform).d) }));
  await ctx.close();
  const ctx2 = await browser.newContext(opts); const p2 = await ctx2.newPage();
  await p2.goto(url, { waitUntil: 'domcontentloaded' }); await p2.waitForTimeout(200);
  await p2.mouse.move(200, 200); await p2.mouse.wheel(0, 40); await p2.waitForTimeout(50);
  const skipped = await p2.evaluate(() => [...document.querySelectorAll('.ltr-i')].map((l) => new DOMMatrix(getComputedStyle(l).transform).d));
  await ctx2.close();
  const dur = start && done ? done.t - start.t : NaN;
  const ok = !!flatFirst && dur <= 1000 + 50 && minOp === 1 && !second.intro && second.s.every((s) => Math.abs(s - 1) < 0.002) && skipped.every((s) => Math.abs(s - 1) < 0.002);
  report('P3', `Load-in, ${label}`, ok, `flat at first paint ${!!flatFirst}; press ${start ? start.t.toFixed(0) : '?'} → ${done ? done.t.toFixed(0) : '?'} ms (${dur.toFixed(0)} ms, sampled every 50); min opacity ${minOp}; reload: intro ${second.intro}, letters at rest ${second.s.every((s) => Math.abs(s - 1) < 0.002)}; wheel at 200 ms → at rest ${skipped.every((s) => Math.abs(s - 1) < 0.002)} (${skipped.map((s) => s.toFixed(2)).join(' ')})`);
}

/* P4: Line to Room (fix round 2): a linework drawing at full measure holds, then narrows into its column while louvres open
   onto the render. Scroll-driven top 60% → center 40%. Gate: drawing whole before start, room open at centre 40 %, ≥ 30 % of
   the viewport changes between the drawing and the room, render on screen L ≥ .38. */
if (want('P4')) for (const [label, opts] of VIEWS) {
  const { ctx, page } = await open(opts);
  const box = () => page.evaluate(() => { const r = document.querySelector('#interior-design .svc__frame').getBoundingClientRect(); return { x: r.left, y: r.top, width: r.width, height: r.height }; });
  const place = (frac) => page.evaluate((f) => { const e = document.querySelector('#interior-design .svc__media'), r = e.getBoundingClientRect(); window.scrollTo(0, scrollY + r.top + r.height / 2 - innerHeight * f); }, frac);
  await place(0.5); await page.waitForTimeout(1500); await to(page, 0, 600);
  await page.evaluate(() => { const e = document.querySelector('#interior-design .svc__media'), r = e.getBoundingClientRect(); window.scrollTo(0, scrollY + r.top - innerHeight * 0.7); }); await page.waitForTimeout(900);
  const s0 = await page.evaluate(() => window.__line.state());
  await place(0.4); await page.waitForTimeout(1000);
  const s40 = await page.evaluate(() => window.__line.state());
  const room = await page.screenshot({ clip: await box() }); fs.writeFileSync(path.join(out, `${label}-line-room.png`), room);
  const vpRoom = await page.screenshot();
  await page.evaluate(() => window.__line.seek(0)); await page.waitForTimeout(150);
  const vpDraw = await page.screenshot(); fs.writeFileSync(path.join(out, `${label}-line-drawing.png`), vpDraw);
  const wDraw = (await box()).width;
  await page.evaluate(() => window.__line.seek(0.8)); await page.waitForTimeout(120);
  fs.writeFileSync(path.join(out, `${label}-line-mid.png`), await page.screenshot());
  await page.evaluate(() => window.__line.release()); await place(0.5); await page.waitForTimeout(900);
  const s50 = await page.evaluate(() => window.__line.state());
  await to(page, 0, 300); await place(0.4); await page.waitForTimeout(1000);
  const sF = await page.evaluate(() => window.__line.state());
  const L1 = await lum(room), dv = await diff(vpDraw, vpRoom);
  const ok = s0.p <= 0.02 && !s0.hidden && s40.p >= 0.999 && s40.hidden && sF.p >= 0.999 && L1.L >= 0.38 && dv >= 0.3;
  report('P4', `Line to Room, ${label}`, ok, `before start p ${s0.p.toFixed(2)} drawing shown ${!s0.hidden}; frame ${wDraw.toFixed(0)} px wide at the drawing → ${s40.frameW.toFixed(0)} px as the room; at centre 40 % p ${s40.p.toFixed(2)} hidden ${s40.hidden} (at centre 50 % p ${s50.p.toFixed(2)}); jump to centre p ${sF.p.toFixed(2)}; viewport changed ${(dv * 100).toFixed(0)} % (gate ≥ 30); render L ${L1.L.toFixed(3)} p95 ${L1.p95.toFixed(3)}; ${s0.cols} louvres`);
  await ctx.close();
}

/* P5: ≤ 1 video playing */
if (want('P5')) for (const [label, opts] of VIEWS) {
  const { ctx, page } = await open(opts);
  const T = await page.evaluate(() => window.__press.T);
  const marks = await page.evaluate((T) => {
    const top = (s) => document.querySelector(s).getBoundingClientRect().top + scrollY;
    const mid = (s) => { const e = document.querySelector(s); return top(s) - innerHeight / 2 + e.offsetHeight / 2; };
    return { y0: 0, half: T / 2, T, philosophy: T + innerHeight + 40, sustainability: mid('#sustainability .svc__frame'), films: mid('#films-rail'), contact: top('#contact') };
  }, T);
  const must = { y0: 1, half: 1, T: 1, philosophy: 0, sustainability: 1, films: 1 };
  const rows = []; let ok = true;
  for (const [k, y] of Object.entries(marks)) {
    await to(page, y, 1400);
    const pl = await page.evaluate(() => [...document.querySelectorAll('video')].filter((v) => !v.paused).map((v) => v.closest('section')?.id || 'video'));
    rows.push(`${k} ${pl.length}${pl.length ? `(${pl.join(',')})` : ''}`);
    if (pl.length > 1 || (k in must && pl.length !== must[k])) ok = false;
  }
  const keys = Object.keys(marks); let maxN = 0;
  for (let j = 0; j < 10; j++) { await to(page, marks[keys[(j * 7 + 3) % keys.length]], 1000); const n = await page.evaluate(() => [...document.querySelectorAll('video')].filter((v) => !v.paused).length); maxN = Math.max(maxN, n); if (n > 1) ok = false; }
  report('P5', `One video at a time, ${label}`, ok, `${rows.join(' · ')}; 10 jumps max ${maxN}`);
  await ctx.close();
}

/* P6: reduced, no JS, Save-Data */
if (want('P6')) {
  const modes = [['reduced', { reducedMotion: 'reduce' }], ['save-data', {}, SAVE_DATA], ['no-js', { javaScriptEnabled: false }]];
  for (const [mode, extra, init] of modes) for (const [label, opts] of VIEWS) {
    const ctx = await browser.newContext({ ...opts, ...extra });
    if (init) await ctx.addInitScript(init);
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(2000);
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 700) await to(page, y, 60);
    await to(page, 0, 500);
    const r = await page.evaluate(() => {
      const vis = (el) => { if (!el) return false; const b = el.getBoundingClientRect(); if (!b.width || !b.height) return false; let n = el, op = 1; while (n && n.nodeType === 1) { op *= +getComputedStyle(n).opacity; n = n.parentElement; } return op > 0.95 && getComputedStyle(el).visibility !== 'hidden'; };
      const stage = document.querySelector('.press__stage').getBoundingClientRect();
      const plate = document.querySelector('.press__plate').getBoundingClientRect();
      const need = [document.querySelector('.press__h1'), ...document.querySelectorAll('.plink'), ...document.querySelectorAll('.svc__name, .svc__line, .svc__value, .svc__cta .btn'), document.querySelector('#interior-design img'), ...document.querySelectorAll('.pl-i'), document.querySelector('.enquiry__btn')];
      const hidden = [...document.querySelectorAll('h1,h2,h3,p,li,a,blockquote,img,figcaption')].filter((el) => { const b = el.getBoundingClientRect(); if (!b.width || !b.height) return false; let n = el, op = 1; while (n && n.nodeType === 1) { op *= +getComputedStyle(n).opacity; n = n.parentElement; } return op < 0.05 && getComputedStyle(el).visibility !== 'hidden' && !el.closest('[aria-hidden="true"]'); }).length;
      const canvas = document.querySelector('.ltr-canvas');
      const ltr = [...document.querySelectorAll('.pl-i, .ltr-i')].map((l) => new DOMMatrix(getComputedStyle(l).transform).d);
      return { pressH: document.querySelector('.press').offsetHeight, H: innerHeight, plateFrac: plate.height / stage.height, needOK: need.every(vis), needN: need.length, bad: need.filter((n) => !vis(n)).map((n) => n && (n.className || n.tagName)).slice(0, 4), hidden, canvas: canvas ? !canvas.hidden : false, lettersRest: ltr.every((s) => Math.abs(s - 1) < 0.002), live: document.documentElement.classList.contains('live'), overflow: document.documentElement.scrollWidth - innerWidth };
    });
    const ok = r.pressH <= r.H + 1 && r.plateFrac > 0.6 && r.plateFrac < 0.7 && r.needOK && !r.hidden && !r.canvas && r.lettersRest && !r.live && r.overflow <= 0;
    await page.screenshot({ path: path.join(out, `${mode}-${label}.jpg`), type: 'jpeg', quality: 55, fullPage: true });
    report('P6', `${mode}, ${label}`, ok, `press ${r.pressH} px (screen ${r.H}, no runway ${r.pressH <= r.H + 1}); plate ${(r.plateFrac * 100).toFixed(0)} %; ${r.needN} must-see items visible ${r.needOK}${r.bad.length ? ' (' + r.bad.join(',') + ')' : ''}; invisible ${r.hidden}; canvas shown ${r.canvas}; letters at rest ${r.lettersRest}; live ${r.live}; overflow ${r.overflow}`);
    await ctx.close();
  }
}

/* P7: parity gate (from motion-parity.js output) */
if (want('P7')) {
  const f = path.join(here, 'motion-parity', 'home.json');
  if (!fs.existsSync(f)) report('P7', 'Parity', null, 'run motion-parity.js first');
  else {
    const j = JSON.parse(fs.readFileSync(f, 'utf8'));
    report('P7', 'Parity and smoothness', j.pass === true, `${j.pass ? 'PASS' : 'FAIL'} (${j.date}); ${j.checks.map((c) => `${c.ok ? '✓' : '✗'} ${c.check}: ${c.detail}`).join(' · ')}`);
  }
}

/* P8: weight before the film at 390 and 1440 */
if (want('P8')) {
  const { gzipSync } = await import('node:zlib');
  for (const [label, opts] of VIEWS) {
    const ctx = await browser.newContext(opts), page = await ctx.newPage(), rows = [];
    page.on('response', async (r) => { try { const u = new URL(r.url()).pathname; const buf = await r.body(); const gz = /\.(js|css|html)$|\/$/.test(u) ? gzipSync(buf).length : buf.length; rows.push({ u, gz }); } catch { rows.push({ u: new URL(r.url()).pathname, gz: 0 }); } });
    await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(3000);
    const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
    const sum = (f) => rows.filter(f).reduce((a, r) => a + r.gz, 0);
    const before = sum((r) => !/\.mp4$/.test(r.u));
    const budget = label === 'phone' ? 270 * 1024 : 330 * 1024;
    report('P8', `Weight at load, ${label}`, before <= budget, `before the film ${kb(before)} of ${kb(budget)} (html ${kb(sum((r) => /\/$|html$/.test(r.u)))}, css ${kb(sum((r) => /\.css$/.test(r.u)))}, js ${kb(sum((r) => /\.js$/.test(r.u)))}, fonts ${kb(sum((r) => /woff2/.test(r.u)))}, poster ${kb(sum((r) => /poster/.test(r.u)))}, other img ${kb(sum((r) => /\.(webp|jpg|png|svg)$/.test(r.u) && !/poster/.test(r.u)))}); mp4 ${rows.filter((r) => /\.mp4$/.test(r.u)).map((r) => r.u.split('/').pop()).join(', ')}`);
    await ctx.close();
  }
}

if (want('P9')) report('P9', 'Real iPhone (Safari, Low Power on/off)', null, 'not run: needs a deployed preview and a device (WebKit is not installed here)');

await browser.close();
const fails = res.filter((r) => r.pass === false);
console.log(`\n${res.length} results: ${res.filter((r) => r.pass === true).length} pass, ${fails.length} fail, ${res.filter((r) => r.pass === null).length} not run`);
fs.writeFileSync(path.join(out, 'probe-v5.json'), JSON.stringify(res, null, 1));
process.exit(fails.length ? 1 : 0);
