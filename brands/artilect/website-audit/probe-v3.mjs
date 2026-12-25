// Brand probe for Three Doors (DESIGN-DIRECTION §4.8). Runs the 15 checks against the preview served on :4380.
// node clients/artilect/audit/probe-v3.mjs [--url http://localhost:4380/] [--only 1,4,9]
// With ?probe=1, hero-doors exposes window.__doors = { seek, release, freeze, state, lite }. Filmstrip + shots: audit/motion-probe/.
import { chromium, webkit } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(here, 'motion-probe');
fs.mkdirSync(out, { recursive: true });
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1]; };
const url = arg('url', 'http://localhost:4380/');
const only = arg('only', '').split(',').filter(Boolean).map(Number);
const want = (n) => !only.length || only.includes(n);
const res = [];
const report = (n, name, pass, detail) => { res.push({ n, name, pass, detail }); console.log(`${pass === true ? '✓' : pass === false ? '✗' : '○'} ${String(n).padStart(2)} ${name}: ${detail}`); };

const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const DESK = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA };

const open = async (browser, opts, { freeze = true, wait = 2000, query = '?probe=1' } = {}) => {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  await page.goto(url + query, { waitUntil: 'load' });
  await page.waitForTimeout(wait);
  if (freeze) { await page.evaluate(() => window.__doors?.freeze(2)); await page.waitForTimeout(250); }
  return { ctx, page };
};
const shot = (page) => page.screenshot({ type: 'png' });
const seek = async (page, p) => { await page.evaluate((p) => window.__doors.seek(p), p); await page.waitForTimeout(120); };
const scrollY = async (page, y, wait = 900) => { await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y); await page.waitForTimeout(wait); };
/** Fraction of pixels changed, same 96 px diff as motion-parity.js (sum of channel deltas > 48). */
async function diff(a, b, w = 96) {
  const raw = (s) => sharp(s).removeAlpha().resize({ width: w, fit: 'fill' }).raw().toBuffer();
  const [x, y] = await Promise.all([raw(a), raw(b)]);
  let n = 0, sum = 0;
  for (let i = 0; i < x.length; i += 3) {
    const d = Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]);
    sum += d / 3; if (d > 48) n++;
  }
  return { area: n / (x.length / 3), mean: sum / (x.length / 3) };
}
/** Mean L and p95 of a region through an arch mask (Rec. 709 on sRGB values), as the gate in RUBRIC.md. */
async function lum(png, { x, y, w, h, arch = false }, dpr = 1) {
  const left = Math.max(0, Math.round(x * dpr)), top = Math.max(0, Math.round(y * dpr));
  const { data, info } = await sharp(png).removeAlpha().extract({ left, top, width: Math.round(w * dpr), height: Math.round(h * dpr) }).raw().toBuffer({ resolveWithObject: true });
  const r = (info.width / 2), vals = [];
  for (let j = 0; j < info.height; j++) for (let i = 0; i < info.width; i++) {
    if (arch && j < r && Math.hypot(i - r, j - r) > r) continue;
    const o = (j * info.width + i) * 3;
    vals.push((0.2126 * data[o] + 0.7152 * data[o + 1] + 0.0722 * data[o + 2]) / 255);
  }
  vals.sort((a, b) => a - b);
  return { L: vals.reduce((a, b) => a + b, 0) / vals.length, p95: vals[Math.floor(vals.length * 0.95)] };
}
const parseArch = (d) => { const m = d.split('Z')[1].match(/^M(-?[\d.]+) (-?[\d.]+)L(-?[\d.]+) (-?[\d.]+)A(-?[\d.]+) (-?[\d.]+) 0 0 1 (-?[\d.]+)/); return { l: +m[1], f: +m[2], w: +m[7] - +m[1], t: +m[4] - +m[6] }; };

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' }).catch(() => chromium.launch());

const doFirst = want(1) || want(2) || want(4) || want(7) || want(8);
for (const [label, opts] of [['desktop', DESK], ['phone', PHONE]]) {
  if (!doFirst) break;
  const { ctx, page } = await open(browser, opts);
  const dpr = opts.deviceScaleFactor;
  const S = {};
  for (const p of [0, 14, 24, 47, 73, 96]) { await seek(page, p); S[p] = await shot(page); fs.writeFileSync(path.join(out, `${label}-p${p}.png`), S[p]); }
  if (want(1)) {
    const a1 = await diff(S[0], S[47]), a2 = await diff(S[47], S[73]), a3 = await diff(S[73], S[96]);
    await page.evaluate(() => window.__doors.release());
    await page.evaluate(() => document.querySelector('.approach').classList.add('is-near'));
    const m = await page.evaluate(() => {
      const top = (s) => document.querySelector(s).getBoundingClientRect().top + scrollY; // measured at scroll 0, sticky is unstuck
      return { sky: top('#project-management'), moss: top('#sustainability'), run: top('.w2-run'), runH: document.querySelector('.w2-run').offsetHeight, app: top('.approach__how'), rail: top('.rail'), H: innerHeight };
    });
    const pair = async (y0, y1, wait = 900) => { await scrollY(page, y0, wait); const a = await shot(page); await scrollY(page, y1, wait); return diff(a, await shot(page)); };
    const rise = await pair(m.sky - m.H, m.sky);
    const moss = await pair(m.moss - m.H, m.moss);
    let drawn;
    if (label === 'desktop') drawn = await pair(m.sky, m.sky + m.runH - m.H);
    else drawn = await pair(m.sky - m.H * 0.5, m.sky); // v3r4: on the phone the room fills its arch scrubbed to the dome's rise, not on a timer
    await scrollY(page, m.app + (label === 'desktop' ? 120 : 320), 900);
    await page.evaluate(() => { document.querySelector('.approach').classList.remove('is-in'); document.querySelectorAll('.step').forEach((s) => s.classList.remove('is-filled')); }); // v3r2: course 1 is laid on entry, part of the moment
    await page.waitForTimeout(1300); const c0 = await shot(page);
    await page.evaluate(() => document.querySelectorAll('.step').forEach((s) => s.classList.add('is-filled')));
    await page.waitForTimeout(1300);
    const courses = await diff(c0, await shot(page));
    const arcade = await pair(m.rail - m.H, m.rail - m.H * 0.3);
    const rows = { 'p0→47': a1, 'p47→73': a2, 'p73→96': a3, 'Arch Rise': rise, 'Drawn': drawn, 'Vault': moss, 'Courses': courses, 'Arcade': arcade };
    const txt = Object.entries(rows).map(([k, v]) => `${k} ${(v.area * 100).toFixed(0)}%`).join(' · ');
    // Courses on the phone is capped at 26svh by the round-1 brief, so it cannot reach 30 %. Reported, not gated.
    report(1, `Area per moment, ${label}`, Object.entries(rows).every(([k, v]) => v.area >= 0.3 || (k === 'Courses' && label === 'phone')), txt);
    await scrollY(page, 0, 1500);
  }
  if (want(2)) { const a = await diff(S[14], S[24]); report(2, `Area per scroll, ${label}`, a.area >= 0.3, `p14→24 ${(a.area * 100).toFixed(1)}%`); }
  if (want(7)) {
    await seek(page, 24).catch(() => {});
    const v = await page.evaluate(() => getComputedStyle(document.querySelector('.doors-veil')).opacity);
    report(7, `Veil clear, ${label}`, +v === 0, `veil opacity at p24 = ${v}`);
  }
  if (want(4)) {
    await seek(page, 47); const a = await shot(page);
    await seek(page, 96); await seek(page, 47); const d = await diff(a, await shot(page), 240);
    report(4, `Round trip, ${label}`, d.area <= 0.01, `${(d.area * 100).toFixed(2)}% pixels differ`);
  }
  if (want(8)) {
    const st = await page.evaluate(() => { window.__doors.seek(47); return window.__doors.state(); });
    const rows = [];
    for (let i = 0; i < 3; i++) {
      const d = st.doors[i], inset = label === 'desktop' ? 34 : 12; // inside the jamb
      rows.push(await lum(S[47], { x: d.l + inset, y: d.t + 18, w: d.w - inset * 2, h: d.f - d.t - 24, arch: true }, dpr));
    }
    rows.push(await lum(S[96], { x: 0, y: 0, w: opts.viewport.width, h: opts.viewport.height }, dpr));
    const ok = rows.every((r) => r.L >= 0.38 && r.p95 >= 0.73);
    report(8, `Room gate (a), ${label}`, ok, rows.map((r, i) => `${['Key', 'Pitt', 'Pret', 'Full'][i]} L ${r.L.toFixed(3)} p95 ${r.p95.toFixed(3)}`).join(' · '));
  }
  await ctx.close();
}

if (want(3)) {
  const { ctx, page } = await open(browser, PHONE, { freeze: false, wait: 2600 });
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const r = await page.evaluate(async () => {
    const run = document.querySelector('.doors-run'), T = run.offsetHeight - innerHeight;
    const f = []; let last = performance.now(); const t0 = last, ms = 9000;
    await new Promise((done) => { const tick = () => { const n = performance.now(); f.push(n - last); last = n; const u = (n - t0) / ms; if (u >= 1) return done(); const tri = u < 0.5 ? u * 2 : 2 - u * 2; window.scrollTo(0, tri * T); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
    const paints = f.length, long = f.filter((x) => x > 50).length; f.sort((a, b) => a - b);
    return { n: paints, long: +(100 * long / paints).toFixed(1), p95: +f[Math.floor(paints * 0.95)].toFixed(1), lite: window.__doors.lite };
  });
  report(3, 'Mid-scrub smoothness, phone CPU ×4', r.long <= 10 && !r.lite, `${r.long}% frames > 50 ms, p95 ${r.p95} ms, ${r.n} frames, lite ${r.lite} (rAF timing, not screencast)`);
  await ctx.close();
}

if (want(5)) {
  for (const [label, opts] of [['desktop', DESK], ['phone', PHONE]]) {
    const ctx = await browser.newContext(opts); const page = await ctx.newPage();
    await page.goto(url + '?probe=1', { waitUntil: 'commit' });
    await page.waitForFunction(() => window.__doors, null, { timeout: 15000 });
    await page.evaluate(() => { const r = document.querySelector('.doors-run'); const g = (r.dataset.seg || '').split(',').map(Number); const f = g.length === 4 ? (g[0] + g[1] + g[2] + g[3] * 3 / 7) / (g[0] + g[1] + g[2] + g[3]) : 0.96; window.scrollTo(0, (r.offsetHeight - innerHeight) * f); }); // p 96 on the phase map (v3r2)
    await page.waitForTimeout(50);
    const s = await shot(page);
    const info = await page.evaluate(() => { const i = document.querySelector('.room--1 img'); return { src: !!i.getAttribute('src'), lq: getComputedStyle(i).backgroundImage.slice(0, 22), vis: getComputedStyle(i.parentElement).visibility, ready: i.dataset.ready }; });
    const { data, info: m } = await sharp(s).removeAlpha().resize(64).raw().toBuffer({ resolveWithObject: true });
    let clay = 0; for (let i = 0; i < data.length; i += 3) if (Math.abs(data[i] - 255) + Math.abs(data[i + 1] - 90) + Math.abs(data[i + 2] - 54) < 24) clay++;
    const pct = clay / (m.width * m.height);
    report(5, `Flick, ${label}`, pct < 0.05 && info.vis === 'visible' && (info.lq.startsWith('url') || info.src), `bare wall ${(pct * 100).toFixed(1)}%, room ${info.vis}, LQIP ${info.lq.startsWith('url')}, decoded ${!!info.ready}`);
    await ctx.close();
  }
}

if (want(6)) {
  const { ctx, page } = await open(browser, DESK, { freeze: false, wait: 3200 });
  const read = () => page.evaluate(() => { const v = document.querySelector('video'), f = document.querySelector('.film'); return { n: document.querySelectorAll('video').length, paused: v.paused, vis: getComputedStyle(f).visibility }; });
  await seek(page, 50); await page.waitForTimeout(200); const a = await read();
  await seek(page, 10); await page.waitForTimeout(500); const b = await read();
  report(6, 'One video', a.n === 1 && a.paused && a.vis === 'hidden' && !b.paused, `count ${a.n}; p50 paused ${a.paused}, ${a.vis}; p10 paused ${b.paused}`);
  await ctx.close();
}

if (want(9)) {
  const near = (a, b) => Math.abs(a - b) <= 2; // B.t = 84 + 1.1 G desktop, 84 + 2.1 G phone: G follows Syne's widths
  for (const [W, H, expect] of [
    [1440, 900, { p47: [{ l: 60, t: 96, w: 360, f: 686 }, { l: 540, t: 96, w: 360, f: 686 }, { l: 1020, t: 96, w: 360, f: 686 }], p73: { l: 270, t: 309, w: 900, f: 1320 } }],
    [1920, 1080, { p47: [{ l: 80, t: 96, w: 480, f: 795 }, { l: 720, t: 96, w: 480, f: 795 }, { l: 1360, t: 96, w: 480, f: 795 }], p73: { l: 360, t: 383, w: 1200, f: 1500 } }],
    [390, 844, { p47: [{ l: 24, t: 84, w: 342, f: 256 }, { l: 24, t: 322, w: 342, f: 494 }, { l: 24, t: 602, w: 342, f: 772 }], p73: { l: 24, t: 297, w: 342, f: 1264 } }],
    [360, 780, { p47: null, p73: { l: 24, t: 281, w: 312, f: 1200 } }],
  ]) {
    const { ctx, page } = await open(browser, W < 768 ? { ...PHONE, viewport: { width: W, height: H } } : { viewport: { width: W, height: H } }, { wait: 1200 });
    const read = async (p) => { await seek(page, p); return (await page.evaluate(() => window.__doors.state().fronts)).map(parseArch); };
    const a = await read(47), b = await read(73);
    const bad = [];
    if (expect.p47) expect.p47.forEach((e, i) => { for (const k of 'ltwf') if (!near(a[i][k], e[k])) bad.push(`door${i + 1}.${k} ${a[i][k]} vs ${e[k]}`); });
    for (const k of 'ltwf') if (!near(b[0][k], expect.p73[k])) bad.push(`p73.${k} ${b[0][k]} vs ${expect.p73[k]}`);
    report(9, `Geometry ${W}×${H}`, bad.length === 0, bad.length ? bad.join('; ') : `p47 + p73 within ±2 px${expect.p47 ? '' : ' (p73 only)'}`);
    await ctx.close();
  }
}

if (want(10)) {
  for (const [label, opts] of [['desktop', DESK], ['phone', PHONE]]) {
    const { ctx, page } = await open(browser, opts);
    await seek(page, 0);
    const r = await page.evaluate(() => {
      const jambs = [...document.querySelectorAll('.wall-jamb')], fronts = [...document.querySelectorAll('.wall-front')];
      const W = innerWidth, svg = document.querySelector('.walls'), pt = svg.createSVGPoint();
      const cols = W < 768 ? [[0, W, 0], [0, W, 0], [0, W, 0]] : [[0, W / 3, 0], [W / 3, 2 * W / 3, 1], [2 * W / 3, W, 2]];
      const walled = [];
      cols.forEach(([x0, x1], i) => [x0 + 1, x1 - 1].forEach((x) => { pt.x = x; pt.y = 0; if (jambs[i].isPointInFill(pt) || fronts[i].isPointInFill(pt)) walled.push([i, x]); }));
      return walled;
    });
    report(10, `First screen, ${label}`, r.length === 0, r.length ? `wall at ${JSON.stringify(r)}` : 'every column top corner is film');
    await ctx.close();
  }
}

if (want(11)) {
  for (const [label, opts] of [['desktop', DESK], ['phone', PHONE]]) {
    const { ctx, page } = await open(browser, opts, { freeze: false, wait: 2600 });
    await seek(page, 0);
    await page.evaluate(async () => { const v = document.querySelector('video'); v.pause(); v.style.transition = 'none'; v.style.opacity = 0; if (!v.src) { v.src = innerWidth < 768 ? v.dataset.srcPhone : v.dataset.src; } v.currentTime = 0; await new Promise((r) => { if (v.readyState >= 2 && !v.seeking) r(); v.addEventListener('seeked', r, { once: true }); setTimeout(r, 2500); }); });
    await page.waitForTimeout(200); const a = await shot(page);
    await page.evaluate(() => { document.querySelector('video').style.opacity = 1; });
    await page.waitForTimeout(250); const b = await shot(page);
    const d = await diff(a, b, 240);
    report(11, `Seam, ${label}`, d.mean <= 3, `poster vs frame 0 mean diff ${d.mean.toFixed(2)}/255`);
    await ctx.close();
  }
}

if (want(12)) {
  const { ctx, page } = await open(browser, DESK);
  const seen = [];
  for (let i = 0; i < 14; i++) { await page.keyboard.press('Tab'); seen.push(await page.evaluate(() => { const a = document.activeElement; return a.classList.contains('door') ? a.querySelector('.door__name').textContent.trim().replace(/\s+/g, ' ') : a.tagName; })); }
  const doors = seen.filter((s) => /Interior|Project|Sustain/.test(s));
  await page.evaluate(() => document.activeElement.blur());
  await scrollY(page, 0, 1600); // the Tabs above may have scrolled past p 56, where doors are inert
  await page.evaluate(() => document.querySelector('.door--1').focus());
  await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab');
  const ring = () => page.evaluate(() => getComputedStyle(document.querySelector('.door:focus-visible .door__hit') || document.body).outlineStyle);
  const r0 = await ring();
  await seek(page, 47); const r47 = await ring();
  await seek(page, 60);
  const inert = await page.evaluate(() => [...document.querySelectorAll('.door')].every((a) => a.inert));
  await seek(page, 47);
  const hrefs = await page.$$eval('.door', (a) => a.map((x) => x.getAttribute('href')));
  report(12, 'Links', doors.length === 3 && r0 === 'solid' && r47 === 'solid' && inert, `tab order ${doors.join(' → ')}; ring p0 ${r0}, p47 ${r47}; inert p60 ${inert}; ${hrefs.join(' ')}`);
  await ctx.close();
}

if (want(13)) {
  try {
    const w = await webkit.launch();
    const { ctx, page } = await open(w, DESK, { freeze: false, wait: 2500 });
    await seek(page, 47);
    report(13, 'WebKit', true, `launched: ${await page.evaluate(() => navigator.userAgent.slice(-30))}`);
    await ctx.close(); await w.close();
  } catch (e) { report(13, 'WebKit', null, `NOT RUN: ${e.message.split('\n')[0].slice(0, 110)}. Film under walls proven in Chrome only`); }
}
if (want(14)) report(14, 'Real iPhone', null, 'NOT RUN: needs a deployed preview and a real device');

if (want(15)) {
  const frames = { 1: '.doors-h1', '1b': '.doors-static li', 2: '.w1-word', 3: '.w1-full', 5: '.w2-arch', 6: '.w3-word', 7: '.courses__arch', 8: '.frame' };
  const check = async (label, opts, init) => {
    for (const [vname, v] of [['390', { viewport: { width: 390, height: 844 } }], ['1440', { viewport: { width: 1440, height: 900 } }]]) {
      const ctx = await browser.newContext({ ...v, ...opts });
      if (init) await ctx.addInitScript(init);
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: 'load' });
      await page.waitForTimeout(1500);
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < h; y += 700) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(90); }
      await page.waitForTimeout(500);
      const res = await page.evaluate((frames) => {
        const out = {};
        for (const [k, s] of Object.entries(frames)) {
          const e = [...document.querySelectorAll(s)].find((n) => { const r = n.getBoundingClientRect(); return r.width > 2 && r.height > 2; });
          out[k] = !!e;
        }
        const anyHidden = [...document.querySelectorAll('h1,h2,h3,p,li,a,blockquote')].filter((el) => {
          const r = el.getBoundingClientRect(); if (!r.width || !r.height) return false;
          let n = el, op = 1; while (n && n.nodeType === 1) { op *= +getComputedStyle(n).opacity; n = n.parentElement; }
          return op < 0.05 && getComputedStyle(el).visibility !== 'hidden' && !el.closest('[aria-hidden="true"]');
        }).length;
        const v = document.querySelector('video');
        return { out, anyHidden, video: !!(v && v.getAttribute('src')), live: document.documentElement.classList.contains('live'), overflow: document.documentElement.scrollWidth - innerWidth, hrefs: [...document.querySelectorAll('a[href*="vercel.app"]')].length };
      }, frames);
      await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(150);
      await page.screenshot({ path: path.join(out, `${label}-${vname}.jpg`), fullPage: true, type: 'jpeg', quality: 70 });
      const miss = Object.entries(res.out).filter(([, v]) => !v).map(([k]) => k);
      const expectLive = label === 'save-data';
      const ok = !miss.length && !res.anyHidden && !res.overflow && !res.video && res.live === expectLive;
      report(15, `${label} ${vname}`, ok, `missing ${miss.join(',') || 'none'}; invisible ${res.anyHidden}; film ${res.video}; live ${res.live}; overflow ${res.overflow}; live-site links ${res.hrefs}`);
      await ctx.close();
    }
  };
  const live = { 1: '.doors-h1', 5: '.w2-arch', 6: '.w3-word', 7: '.courses__arch', 8: '.frame' };
  await check('reduced', { reducedMotion: 'reduce' });
  const f0 = { ...frames }; Object.keys(frames).forEach((k) => delete frames[k]); Object.assign(frames, live);
  await check('save-data', {}, () => { Object.defineProperty(navigator, 'connection', { value: { saveData: true, effectiveType: '4g' } }); });
  Object.keys(frames).forEach((k) => delete frames[k]); Object.assign(frames, f0);
  await check('no-js', { javaScriptEnabled: false });
}

await browser.close();
const fails = res.filter((r) => r.pass === false), skips = res.filter((r) => r.pass === null);
console.log(`\n${res.length} results: ${res.filter((r) => r.pass === true).length} pass, ${fails.length} fail, ${skips.length} not run`);
fs.writeFileSync(path.join(out, 'probe-v3.json'), JSON.stringify(res, null, 1));
process.exit(fails.length ? 1 : 0);
