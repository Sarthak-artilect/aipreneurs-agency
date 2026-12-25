// Brand probe for Walk-Through (DESIGN-DIRECTION v4 §4.10). Runs P1–P8 against the preview served on :4380.
// node clients/artilect/audit/probe-v4.mjs [--url http://localhost:4380/] [--only P1,P3]
// With ?probe=1, hero-dock exposes window.__walk = { T, stops, seek, release, freeze, state, layout }. Shots: audit/motion-probe/v4/.
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(here, 'motion-probe', 'v4');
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
const shot = (page) => page.screenshot({ type: 'png' });
const to = async (page, y, wait = 1000) => { await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y); await page.waitForTimeout(wait); };
async function diff(a, b, w = 96) {
  const raw = (s) => sharp(s).removeAlpha().resize({ width: w, fit: 'fill' }).raw().toBuffer();
  const [x, y] = await Promise.all([raw(a), raw(b)]);
  let n = 0;
  for (let i = 0; i < x.length; i += 3) if (Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 48) n++;
  return n / (x.length / 3);
}
/** Mean L and p95 of a region (Rec. 709 on sRGB values), as the gate in RUBRIC.md. */
async function lum(png, { x, y, w, h }, dpr = 1) {
  const { data, info } = await sharp(png).removeAlpha().extract({ left: Math.round(x * dpr), top: Math.round(y * dpr), width: Math.round(w * dpr), height: Math.round(h * dpr) }).raw().toBuffer({ resolveWithObject: true });
  const vals = [];
  for (let i = 0; i < info.width * info.height; i++) { const o = i * 3; vals.push((0.2126 * data[o] + 0.7152 * data[o + 1] + 0.0722 * data[o + 2]) / 255); }
  vals.sort((a, b) => a - b);
  return { L: vals.reduce((a, b) => a + b, 0) / vals.length, p95: vals[Math.floor(vals.length * 0.95)] };
}

/* P1: the film plays within 3 s of load, with JS and without */
if (want('P1')) {
  for (const js of [true, false]) for (const [label, opts] of VIEWS) {
    const ctx = await browser.newContext({ ...opts, javaScriptEnabled: js });
    const page = await ctx.newPage(); const errs = [];
    page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    const t0 = Date.now();
    await page.goto(url, { waitUntil: 'load' });
    const read = () => page.evaluate(() => { const v = document.querySelector('.film__video'), c = getComputedStyle(v); return { t: v.currentTime, paused: v.paused, rs: v.readyState, op: +c.opacity, vis: c.visibility, src: v.currentSrc }; });
    await page.waitForTimeout(1000); const a = await read();
    await page.waitForTimeout(2000); const b = await read();
    const expect = label === 'desktop' ? 'v4/hero-reel.mp4' : 'v4/hero-phone-full.mp4';
    const dt = b.t - a.t;
    const ok = !b.paused && b.rs >= 3 && dt >= 1.5 && b.op === 1 && b.vis === 'visible' && b.src.endsWith(expect) && !errs.length;
    report('P1', `Film playing, ${label}${js ? '' : ', JS off'}`, ok, `load ${Date.now() - t0 - 3000} ms; t +1 s ${a.t.toFixed(2)} → +3 s ${b.t.toFixed(2)} (Δ ${dt.toFixed(2)}); paused ${b.paused}; readyState ${b.rs}; opacity ${b.op}; ${b.src.split('/').slice(-2).join('/')}; errors ${errs.length}`);
    await ctx.close();
  }
}

/* P2, P2b: dock rects, no mask, area change */
if (want('P2') || want('P2b')) for (const [label, opts] of VIEWS) {
  const { ctx, page } = await open(opts);
  await page.evaluate(() => window.__walk.freeze(7)); await page.waitForTimeout(400);
  const S = {};
  for (const p of [0, 0.5, 1]) {
    await page.evaluate((p) => window.__walk.seek(p), p); await page.waitForTimeout(250);
    S[p] = { png: await shot(page), st: await page.evaluate(() => window.__walk.state()) };
    fs.writeFileSync(path.join(out, `${label}-dock-p${p * 100}.png`), S[p].png);
  }
  if (want('P2')) {
    const W = opts.viewport.width, H = opts.viewport.height;
    const end = label === 'desktop' ? [744, 72, 672, 768] : [0, 0, 390, 336];
    const r0 = S[0].st.filmRect, r1 = S[1].st.filmRect;
    const near = (r, e) => [r.x, r.y, r.w, r.h].every((v, i) => Math.abs(v - e[i]) <= 2);
    const shapes = await page.evaluate(() => {
      const bad = []; let n = document.querySelector('.film');
      while (n && n.nodeType === 1) { const c = getComputedStyle(n); if (c.maskImage !== 'none' || c.webkitMaskImage && c.webkitMaskImage !== 'none') bad.push('mask'); if (/path|polygon|circle|ellipse|url/.test(c.clipPath)) bad.push(c.clipPath); n = n.parentElement; }
      return { bad, svg: !!document.querySelector('.film svg'), radius: getComputedStyle(document.querySelector('.film')).borderRadius };
    });
    const ok = near(r0, [0, 0, W, H]) && near(r1, end) && /^inset\(/.test(S[1].st.clip) && shapes.radius === '0px' && !shapes.bad.length && !shapes.svg;
    report('P2', `Dock rects, ${label}`, ok, `p0 (${[r0.x, r0.y, r0.w, r0.h].map(Math.round)}) → p1 (${[r1.x, r1.y, r1.w, r1.h].map(Math.round)}); clip ${S[1].st.clip}; radius ${shapes.radius}; masks ${shapes.bad.length}; video ${S[1].st.videoTransform}`);
  }
  if (want('P2b')) {
    const a = await diff(S[0].png, S[0.5].png), b = await diff(S[0].png, S[1].png);
    report('P2b', `Area change, ${label}`, b >= 0.3, `p0→.5 ${(a * 100).toFixed(0)} %, p0→1 ${(b * 100).toFixed(0)} %`);
  }
  await ctx.close();
}

/* P3 focus at three stops, P5 room gate on the panel, P4 one film at any stop */
if (want('P3') || want('P5') || want('P4')) for (const [label, opts] of VIEWS) {
  const { ctx, page } = await open(opts);
  const stops = await page.evaluate(() => window.__walk.stops());
  const dpr = opts.deviceScaleFactor;
  const desk = label === 'desktop';
  const expect = [['paper', 'paper'], ['stone', 'stone'], ['sage', 'sage']];
  const lums = [];
  for (const [i, s] of [stops.s1, stops.s2, stops.s3].entries()) {
    await to(page, s + 8, 1600);
    const st = await page.evaluate(() => window.__walk.state());
    const btn = await page.evaluate((i) => { const b = document.querySelectorAll('.blk article')[i].querySelector('.btn').getBoundingClientRect(); return { h: b.height, top: b.top, bottom: b.bottom, H: innerHeight }; }, i);
    const nm = st.names, act = nm[i];
    const fsA = desk ? 96 : 46, wdA = desk ? '125%' : '118%', fsI = desk ? 40 : 26;
    const others = nm.filter((_, n) => n !== i);
    const top = st.layers.filter((l) => l.visible).map((l) => l.id);
    const capOK = st.caption === ['Gharnata · Walkthrough · F&B', 'Joe & The Juice, Manchester · Built', 'Saars Green · Walkthrough · Concept'][i];
    const detailOK = desk ? (act.detailH > 0 && others.every((o) => o.detailH < 1)) : nm.every((o) => o.detailH > 0);
    const ok = st.world === expect[i][0] && Math.abs(act.fontSize - fsA) < 1.5 && act.fontStretch === wdA && act.fontWeight === '650'
      && others.every((o) => Math.abs(o.fontSize - fsI) < 1.5 && o.fontStretch === '92%' && o.fontWeight === '320')
      && top.length === 1 && top[0] === expect[i][1] && st.layers[i + 1].clip.startsWith('inset(0') && st.layers.slice(i + 2).every((l) => l.clip.startsWith('inset(100%'))
      && capOK && detailOK && btn.h >= 44 && btn.top >= 0 && btn.bottom <= btn.H;
    if (want('P3')) report('P3', `Stop ${i + 1}, ${label}`, ok, `world ${st.world}; ${act.text} ${act.fontSize.toFixed(1)} px ${act.fontStretch} ${act.fontWeight}; others ${others.map((o) => `${o.fontSize.toFixed(0)}/${o.fontStretch}/${o.fontWeight}`).join(' ')}; top layer ${top.join(',')}; caption "${st.caption}"; detail ${nm.map((o) => o.detailH.toFixed(0)).join('/')}; button ${btn.h.toFixed(0)} px at ${btn.top.toFixed(0)}–${btn.bottom.toFixed(0)}`);
    if (want('P5')) {
      await page.evaluate(() => document.querySelectorAll('video').forEach((v) => { v.pause(); v.currentTime = 0; v.classList.remove('is-playing'); }));
      await page.waitForTimeout(500);
      const png = await shot(page);
      fs.writeFileSync(path.join(out, `${label}-stop${i + 1}.png`), png);
      const P = st.panel;
      lums.push(await lum(png, { x: P.x, y: P.y, w: P.w, h: P.h }, dpr));
      await page.evaluate(() => window.dispatchEvent(new Event('scroll')));
    }
  }
  if (want('P5')) report('P5', `Room gate on the panel, ${label}`, lums.every((l) => l.L >= 0.38 && l.p95 >= 0.73), lums.map((l, i) => `${['Gharnata', 'Manchester', 'Saars'][i]} L ${l.L.toFixed(3)} p95 ${l.p95.toFixed(3)}`).join(' · '));
  if (want('P4')) {
    await page.close();
    const page2 = await ctx.newPage();
    await page2.goto(url + '?probe=1', { waitUntil: 'load' }); await page2.waitForTimeout(2500);
    const marks = await page2.evaluate(() => {
      const top = (s) => document.querySelector(s).getBoundingClientRect().top + scrollY;
      const inset = document.querySelector('.deliver__band'), rail = document.querySelector('#work-rail');
      const st = window.__walk.stops();
      return { y0: 0, half: st.dockEnd / 2, T: st.dockEnd, s1: st.s1 + 8, s2: st.s2 + 8, s3: st.s3 + 8, after: st.unstick + innerHeight,
        inset: top('.deliver__band') - innerHeight / 2 + inset.offsetHeight / 2, films: top('#work-rail') - innerHeight / 2 + rail.offsetHeight / 2, contact: top('#contact') };
    });
    const must = { y0: 1, half: 1, T: 1, s1: 1, s2: 0, s3: 1, inset: 1, films: 1 }; // s2 is the Manchester still: nothing should play
    const rows = [];
    let ok = true;
    for (const [k, y] of Object.entries(marks)) {
      await to(page2, y, 1300);
      const pl = await page2.evaluate(() => window.__walk.state().playing);
      rows.push(`${k} ${pl.length}${pl.length ? `(${pl.join(',')})` : ''}`);
      if (pl.length > 1 || (k in must && pl.length !== must[k])) ok = false;
    }
    const keys = Object.keys(marks);
    let maxN = 0;
    for (let j = 0; j < 10; j++) {
      const k = keys[(j * 7 + 3) % keys.length];
      await to(page2, marks[k], 1000);
      const n = (await page2.evaluate(() => window.__walk.state().playing)).length; maxN = Math.max(maxN, n); if (n > 1) ok = false;
    }
    report('P4', `One film at a time, ${label}`, ok, `${rows.join(' · ')}; 10 jumps max ${maxN}`);
  }
  await ctx.close();
}

/* P6 reduced motion, Save-Data, no JS */
if (want('P6')) {
  const modes = [
    ['reduced', { reducedMotion: 'reduce' }, null, true],
    ['save-data', {}, () => { Object.defineProperty(navigator, 'connection', { value: { saveData: true, effectiveType: '4g' }, configurable: true }); }, true],
    ['no-js', { javaScriptEnabled: false }, null, false],
  ];
  for (const [mode, extra, init, wantPaused] of modes) for (const [label, opts] of VIEWS) {
    const ctx = await browser.newContext({ ...opts, ...extra });
    if (init) await ctx.addInitScript(init);
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(2500);
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 700) await to(page, y, 80);
    await to(page, 0, 500);
    const r = await page.evaluate(() => {
      const v = document.querySelector('.film__video'), chip = document.querySelector('.film__play');
      const vis = (el) => { const b = el.getBoundingClientRect(); if (!b.width || !b.height) return false; let n = el, op = 1; while (n && n.nodeType === 1) { op *= +getComputedStyle(n).opacity; n = n.parentElement; } return op > 0.95 && getComputedStyle(el).visibility !== 'hidden'; };
      const need = ['.hero__h1', ...[...document.querySelectorAll('.blk .name, .blk .t-line, .blk .t-value, .blk .btn, .row')]].map((s) => (typeof s === 'string' ? document.querySelector(s) : s));
      const hidden = [...document.querySelectorAll('h1,h2,h3,p,li,a,blockquote,img')].filter((el) => { const b = el.getBoundingClientRect(); if (!b.width || !b.height) return false; let n = el, op = 1; while (n && n.nodeType === 1) { op *= +getComputedStyle(n).opacity; n = n.parentElement; } return op < 0.05 && getComputedStyle(el).visibility !== 'hidden' && !el.closest('[aria-hidden="true"]'); }).length;
      const loops = [...document.querySelectorAll('.loop video')];
      return { paused: v.paused, t: v.currentTime, chip: chip && !chip.hidden && getComputedStyle(chip).display !== 'none', poster: vis(document.querySelector('.film__poster')), needOK: need.every(vis), needN: need.length, hidden,
        loops: loops.length, loopsPaused: loops.every((x) => x.paused), loopsControls: loops.every((x) => x.controls), live: document.documentElement.classList.contains('live'), overflow: document.documentElement.scrollWidth - innerWidth };
    });
    const ok = (wantPaused ? r.paused && r.chip : !r.paused) && r.poster && r.needOK && !r.hidden && r.loopsPaused && r.loopsControls && !r.live && r.overflow <= 0;
    await page.screenshot({ path: path.join(out, `${mode}-${label}.jpg`), type: 'jpeg', quality: 60, fullPage: true });
    report('P6', `${mode}, ${label}`, ok, `film paused ${r.paused} (t ${r.t.toFixed(1)}), play chip ${r.chip}, poster ${r.poster}; ${r.needN} service items visible ${r.needOK}; invisible ${r.hidden}; ${r.loops} loops paused ${r.loopsPaused} controls ${r.loopsControls}; live ${r.live}; overflow ${r.overflow}`);
    await ctx.close();
  }
}

/* P8 weight */
if (want('P8')) {
  const { gzipSync } = await import('node:zlib');
  for (const [label, opts] of VIEWS) {
    const ctx = await browser.newContext(opts), page = await ctx.newPage(), rows = [];
    page.on('response', async (r) => { try { const u = new URL(r.url()).pathname; const buf = await r.body(); const gz = /\.(js|css|html)$|\/$/.test(u) ? gzipSync(buf).length : buf.length; rows.push({ u, gz, st: r.status() }); } catch { rows.push({ u: new URL(r.url()).pathname, gz: 0 }); } });
    await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(3000);
    const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
    const sum = (f) => rows.filter(f).reduce((a, r) => a + r.gz, 0);
    const before = sum((r) => !/\.mp4$/.test(r.u));
    const js = sum((r) => /\.js$/.test(r.u));
    const budget = label === 'phone' ? 260 * 1024 : 340 * 1024;
    report('P8', `Weight at load, ${label}`, before <= budget, `before the film ${kb(before)} (html ${kb(sum((r) => /\/$|html$/.test(r.u)))}, css ${kb(sum((r) => /\.css$/.test(r.u)))}, js ${kb(js)}, font ${kb(sum((r) => /woff2/.test(r.u)))}, posters ${kb(sum((r) => /poster/.test(r.u)))}, other img ${kb(sum((r) => /\.(webp|jpg|png|svg)$/.test(r.u) && !/poster/.test(r.u)))}); mp4 requests ${rows.filter((r) => /\.mp4$/.test(r.u)).map((r) => r.u.split('/').pop()).join(', ')}`);
    await ctx.close();
  }
  const dir = path.join(here, '../preview/public/video/v4');
  const files = fs.readdirSync(dir).filter((f) => /\.mp4$/.test(f)).map((f) => [f, fs.statSync(path.join(dir, f)).size]);
  const lim = (f) => (/^hero-reel/.test(f) ? 18e6 : /^hero-phone/.test(f) ? 3 * 1024 * 1024 : /^hero-1280/.test(f) ? 4e6 : /(gharnata-3|saars-10)-d/.test(f) ? 1.3 * 1024 * 1024 : /(gharnata-3|saars-10)-p/.test(f) ? 0.75 * 1024 * 1024 : /-d\.mp4$/.test(f) ? 1.3 * 1024 * 1024 : 0.5 * 1024 * 1024);
  const bad = files.filter(([f, s]) => s > lim(f));
  report('P8', 'Media files', !bad.length, files.map(([f, s]) => `${f} ${(s / 1048576).toFixed(2)} MB`).join(' · '));
}

await browser.close();
const fails = res.filter((r) => r.pass === false);
console.log(`\n${res.length} results: ${res.filter((r) => r.pass === true).length} pass, ${fails.length} fail`);
fs.writeFileSync(path.join(out, 'probe-v4.json'), JSON.stringify(res, null, 1));
process.exit(fails.length ? 1 : 0);
