// Mobile motion parity: does the phone get the same motion, and does it run smoothly?
// Measures every section on desktop (1440×900) and on a phone (390×844, touch, CPU slowed 4×), then gates.
//
// Usage:
//   node engine/tools/motion-parity.js <slug> [page...]             build + serve the client preview (like snap.js)
//   node engine/tools/motion-parity.js --out <dir> name=url [...]    any live or local URL (Shopify dev theme, live site)
// Options: --steps 12 (scroll stops), --throttle 4 (phone CPU slowdown), --no-calm (skip the reduced-motion pass)
//
// Writes <out>/motion-parity/<page>.json and <page>.jpg (desktop | phone filmstrip per scroll stop) and prints a verdict.
// Gate (library/motion/MOBILE-PARITY.md): FAIL on any section that moves on desktop but is still on the phone,
// phone motion < 60 % of desktop overall, > 10 % long frames (> 50 ms) while scrolling on the slowed phone,
// CLS > 0.1, horizontal overflow, or text left invisible in reduced-motion mode.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const argv = process.argv.slice(2);
const opt = (n, d) => { const i = argv.indexOf(`--${n}`); if (i < 0) return d; const v = argv[i + 1]; argv.splice(i, 2); return v; };
const flag = (n) => { const i = argv.indexOf(`--${n}`); if (i < 0) return false; argv.splice(i, 1); return true; };
const STEPS = +opt('steps', 12), THROTTLE = +opt('throttle', 4), OUT_ARG = opt('out', null), NO_CALM = flag('no-calm');

let targets = [], outDir, server = null;
if (argv[0] && !argv[0].includes('=') && fs.existsSync(path.resolve(`clients/${argv[0]}/client.json`))) {
  const [slug, ...pages] = argv;
  const { build, preview } = await import('vite');
  const root = path.resolve(`clients/${slug}/preview`);
  const client = JSON.parse(fs.readFileSync(path.resolve(`clients/${slug}/client.json`), 'utf8'));
  await build({ root, configFile: path.join(root, 'vite.config.js'), logLevel: 'warn' });
  server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4327, strictPort: false } });
  const base = server.resolvedUrls.local[0].replace(/\/$/, '');
  targets = (pages.length ? pages : Object.keys(client.pages)).map((p) => [p, base + (client.pages[p]?.route || p)]);
  outDir = path.resolve(`clients/${slug}/audit`);
} else {
  targets = argv.filter((a) => a.includes('=')).map((a) => { const i = a.indexOf('='); return [a.slice(0, i), a.slice(i + 1)]; });
  outDir = path.resolve(OUT_ARG || '.');
}
if (!targets.length) { console.error('Usage: motion-parity.js <slug> [page...] | --out <dir> name=url ...'); process.exit(1); }
const dir = path.join(outDir, 'motion-parity');
fs.mkdirSync(dir, { recursive: true });

// Runs in the page before any script: logs which section each style / transform / SVG change and CSS animation lands in.
const PROBE = () => {
  const key = (el) => {
    // Shopify wraps every section in div.shopify-section#shopify-section-template--123__<id>: name it by that id.
    const sh = el && el.closest && el.closest('.shopify-section');
    if (sh && sh.id) return sh.id.replace(/^shopify-section-(template--\d+__|sections--\d+__)?/, '');
    const s = el && el.closest && el.closest('section,[data-section],header,footer,main > *');
    if (!s) return 'page';
    return s.id || s.dataset.section || s.dataset.page || (s.className && String(s.className).split(/\s+/)[0]) || s.tagName.toLowerCase();
  };
  const W = (window.__mp = { hits: {}, shifts: 0, frames: [], longTasks: 0, recording: false });
  const hit = (el) => { const k = key(el); W.hits[k] = (W.hits[k] || 0) + 1; };
  new MutationObserver((ms) => { for (const m of ms) hit(m.target); })
    .observe(document, { subtree: true, attributes: true, attributeFilter: ['style', 'transform', 'd', 'stroke-dashoffset', 'clip-path', 'class', 'viewBox', 'opacity'] });
  ['animationstart', 'animationiteration', 'transitionrun'].forEach((t) => document.addEventListener(t, (e) => hit(e.target), true));
  try { new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) W.shifts += e.value; })).observe({ type: 'layout-shift', buffered: true }); } catch {}
  try { new PerformanceObserver((l) => { W.longTasks += l.getEntries().length; }).observe({ type: 'longtask', buffered: true }); } catch {}
  let last = 0; const tick = (t) => { if (W.recording && last) W.frames.push(t - last); last = t; requestAnimationFrame(tick); }; requestAnimationFrame(tick);
};

// Pixel change between two screenshots, computed in the page with a canvas (no image library needed).
const diffIn = (page, a, b, rects = []) => page.evaluate(async ([a, b, rects]) => {
  const load = (s) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = 'data:image/jpeg;base64,' + s; });
  const [ia, ib] = await Promise.all([load(a), load(b)]); const w = 96, h = Math.round(96 * ia.height / ia.width);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.drawImage(ia, 0, 0, w, h); const da = x.getImageData(0, 0, w, h).data; x.drawImage(ib, 0, 0, w, h); const db = x.getImageData(0, 0, w, h).data;
  const ch = new Uint8Array(w * h);
  for (let i = 0, p = 0; i < da.length; i += 4, p++) ch[p] = Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]) > 48 ? 1 : 0;
  const frac = (x0, y0, x1, y1) => { let n = 0, t = 0; for (let y = Math.max(0, y0); y < Math.min(h, y1); y++) for (let x = Math.max(0, x0); x < Math.min(w, x1); x++) { t++; n += ch[y * w + x]; } return t ? n / t : 0; };
  const sx = w / (rects.vw || 1), sy = h / (rects.vh || 1);
  const per = {}; for (const r of (rects.list || [])) { const f = frac(Math.floor(r.x * sx), Math.floor(r.y * sy), Math.ceil((r.x + r.w) * sx), Math.ceil((r.y + r.h) * sy)); per[r.k] = Math.max(per[r.k] || 0, +f.toFixed(4)); }
  return { all: frac(0, 0, w, h), per };
}, [a.toString('base64'), b.toString('base64'), rects]);
const RECTS = () => { const key = (s) => (s.classList.contains('shopify-section') && s.id ? s.id.replace(/^shopify-section-(template--\d+__|sections--\d+__)?/, '') : '') || s.id || s.dataset.section || s.dataset.page || (s.className && String(s.className).split(/\s+/)[0]) || s.tagName.toLowerCase();
  return { vw: innerWidth, vh: innerHeight, list: [...document.querySelectorAll(document.querySelector('.shopify-section') ? '.shopify-section' : 'section,[data-section],header,footer')].filter((s) => !s.parentElement.closest('section,[data-section],.shopify-section'))
    .map((s) => { const r = s.getBoundingClientRect(); const y = Math.max(0, r.top), y2 = Math.min(innerHeight, r.bottom); return { k: key(s), x: 0, y, w: innerWidth, h: y2 - y }; }).filter((r) => r.h > 40) }; };

async function measure(browser, url, view) {
  const phone = view === 'phone';
  const ctx = await browser.newContext(phone
    ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' }
    : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(PROBE);
  const page = await ctx.newPage(); const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  if (phone) { const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: THROTTLE }); }
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  // The opening: a frame every 300 ms for 2.4 s before any scroll. Scroll stops start after it, so a timed opening (a
  // hero that plays by itself) was invisible to this tool until 2026-11-26.
  const opening = { all: 0, perSection: {}, frames: [] };
  let prev = await page.screenshot({ type: 'jpeg', quality: 55 });
  for (let t = 0; t < 8; t++) {
    await page.waitForTimeout(300);
    const cur = await page.screenshot({ type: 'jpeg', quality: 55 });
    const dv = await diffIn(page, prev, cur, await page.evaluate(RECTS));
    opening.all += dv.all; for (const [k, v] of Object.entries(dv.per)) opening.perSection[k] = +((opening.perSection[k] || 0) + v).toFixed(4);
    if (t % 2 === 1) opening.frames.push(cur);
    prev = cur;
  }
  opening.all = +opening.all.toFixed(4);
  const loadCls = await page.evaluate(() => window.__mp.shifts); // CLS while loading, before any scripted scroll
  const H = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const stops = [], frames = [];
  for (let s = 0; s <= STEPS; s++) {
    const y = Math.round(H * s / STEPS);
    await page.evaluate(() => { window.__mp.hits = {}; });
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y);
    await page.waitForTimeout(120); const a = await page.screenshot({ type: 'jpeg', quality: 60 });
    const rects = await page.evaluate(RECTS);
    await page.waitForTimeout(900); const b = await page.screenshot({ type: 'jpeg', quality: 60 });
    const hits = await page.evaluate(() => window.__mp.hits);
    const dv = await diffIn(page, a, b, rects);
    stops.push({ step: s, y, visual: +dv.all.toFixed(4), perSection: dv.per, hits });
    frames.push(b);
  }
  // Smooth scroll top → bottom, as a thumb would, while recording frame times.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' })); await page.waitForTimeout(600);
  await page.evaluate(() => { window.__mp.frames = []; window.__mp.recording = true; });
  const travel = Math.min(H, 9000), stepPx = phone ? 120 : 160;
  for (let y = 0; y < travel; y += stepPx) { await page.mouse.wheel(0, stepPx); await page.waitForTimeout(16); }
  await page.waitForTimeout(500);
  const run = await page.evaluate(() => { const f = window.__mp.frames; window.__mp.recording = false;
    return { n: f.length, long: f.filter((d) => d > 50).length, p95: f.slice().sort((a, b) => a - b)[Math.floor(f.length * .95)] || 0, longTasks: window.__mp.longTasks,
      overflow: document.documentElement.scrollWidth - innerWidth }; });
  run.cls = loadCls;
  await ctx.close();
  return { stops, frames, run, errors, opening };
}

async function calm(browser, url) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  const page = await ctx.newPage(); await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForTimeout(1500);
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 700) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(150); }
  const hidden = await page.evaluate(() => [...document.querySelectorAll('h1,h2,h3,p,li,a,button,img')].filter((el) => {
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) return false;
    let n = el, op = 1; while (n && n.nodeType === 1) { op *= +getComputedStyle(n).opacity; n = n.parentElement; }
    return op < 0.05 && getComputedStyle(el).visibility !== 'hidden' && !el.closest('[aria-hidden="true"],[hidden],dialog:not([open])');
  }).slice(0, 12).map((el) => el.tagName.toLowerCase() + ': ' + (el.textContent || el.alt || '').trim().slice(0, 60)));
  await ctx.close();
  return hidden;
}

async function filmstrip(browser, d, p, file) {
  const img = (b) => `<img src="data:image/jpeg;base64,${b.toString('base64')}">`;
  const rows = d.frames.map((f, i) => `<div class="r"><b>${i}</b>${img(f)}${img(p.frames[i])}</div>`).join('');
  const page = await (await browser.newContext({ viewport: { width: 760, height: 400 } })).newPage();
  await page.setContent(`<style>body{margin:0;background:#111;font:12px monospace;color:#9c9}.r{display:flex;gap:8px;align-items:center;padding:6px}.r img:nth-of-type(1){width:480px}.r img:nth-of-type(2){width:140px}b{width:24px}</style>${rows}`);
  await page.screenshot({ path: file, fullPage: true, type: 'jpeg', quality: 70 }); await page.close();
}

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' }).catch(() => chromium.launch());
let failed = false;
for (const [name, url] of targets) {
  const d = await measure(browser, url, 'desktop');
  const p = await measure(browser, url, 'phone');
  const hidden = NO_CALM ? [] : await calm(browser, url);
  const sum = (stops) => stops.reduce((acc, s) => { for (const [k, v] of Object.entries(s.hits)) acc[k] = (acc[k] || 0) + v; return acc; }, {});
  const dS = sum(d.stops), pS = sum(p.stops);
  const vmax = (stops) => stops.reduce((acc, s) => { for (const [k, v] of Object.entries(s.perSection || {})) acc[k] = Math.max(acc[k] || 0, v); return acc; }, {});
  const dV = vmax(d.stops), pV = vmax(p.stops);
  const sections = [...new Set([...Object.keys(dS), ...Object.keys(pS), ...Object.keys(dV)])].map((k) => ({ section: k, desktop: dS[k] || 0, phone: pS[k] || 0, desktopVisual: dV[k] || 0, phoneVisual: pV[k] || 0 }))
    .filter((s) => s.desktop + s.phone + s.desktopVisual + s.phoneVisual > 0).sort((a, b) => b.desktop - a.desktop);
  // A section "loses its motion" when it clearly moves on desktop (DOM changes or pixels) and the phone shows < 15 % of that.
  const lost = sections.filter((s) => (s.desktop >= 5 || s.desktopVisual >= 0.003) && s.phone < s.desktop * 0.15 && s.phoneVisual < s.desktopVisual * 0.15).map((s) => s.section);
  const vis = (st) => st.reduce((a, s) => a + s.visual, 0);
  const ratio = vis(d.stops) ? +(vis(p.stops) / vis(d.stops)).toFixed(2) : 1;
  const longPct = p.run.n ? +(100 * p.run.long / p.run.n).toFixed(1) : 0;
  const checks = [
    ['no section loses its motion on the phone', lost.length === 0, lost.join(', ') || 'ok'],
    ['phone motion ≥ 60 % of desktop', ratio >= 0.6, `ratio ${ratio}`],
    [`smooth on a ${THROTTLE}× slower phone (≤ 10 % frames > 50 ms)`, longPct <= 10, `${longPct} % long frames, p95 ${Math.round(p.run.p95)} ms`],
    ['layout stable on load (CLS ≤ 0.1, both widths)', d.run.cls <= 0.1 && p.run.cls <= 0.1, `desktop ${d.run.cls.toFixed(3)}, phone ${p.run.cls.toFixed(3)}`],
    ['no horizontal scroll', d.run.overflow <= 0 && p.run.overflow <= 0, `desktop ${d.run.overflow}px, phone ${p.run.overflow}px`],
    ['reduced motion: nothing left invisible', hidden.length === 0, hidden.join(' | ') || 'ok'],
    ['no page errors', !d.errors.length && !p.errors.length, [...d.errors, ...p.errors].slice(0, 3).join(' | ') || 'ok'],
  ];
  // Writes nobody can see: a section that changes the DOM on scroll but whose pixels never change on either width
  // (PureFlow 2026-11-26: a hero passed parity with 13 writes and 0.0 % pixel change: its lines drew behind solid walls).
  // Reported, not gated: some writes are legitimate state (aria, classes) with no visible effect.
  const unseen = sections.filter((s) => (s.desktop >= 5 || s.phone >= 5) && s.desktopVisual < 0.001 && s.phoneVisual < 0.001
    && !((d.opening.perSection[s.section] || 0) > 0.001) && !((p.opening.perSection[s.section] || 0) > 0.001)).map((s) => s.section);
  // A timed opening that plays on desktop must play on the phone too (same feel, MOBILE-PARITY.md).
  const od = d.opening.all, op = p.opening.all;
  if (od >= 0.02) checks.push(['the opening plays on the phone too', op >= od * 0.15, `opening pixel change over 2.4 s: desktop ${(100 * od).toFixed(1)} %, phone ${(100 * op).toFixed(1)} %`]);
  const pass = checks.every((c) => c[1]); failed ||= !pass;
  const report = { page: name, url, date: new Date().toISOString(), throttle: THROTTLE, pass, ratio, checks: checks.map(([check, ok, detail]) => ({ check, ok, detail })),
    sections, unseenMotion: unseen, opening: { desktop: { all: d.opening.all, perSection: d.opening.perSection }, phone: { all: p.opening.all, perSection: p.opening.perSection } }, desktop: { stops: d.stops, run: d.run }, phone: { stops: p.stops, run: p.run }, reducedMotionHidden: hidden };
  fs.writeFileSync(path.join(dir, `${name}.json`), JSON.stringify(report, null, 2));
  await filmstrip(browser, d, p, path.join(dir, `${name}.jpg`));
  console.log(`\n${pass ? 'PASS' : 'FAIL'}  ${name}  ${url}`);
  checks.forEach(([c, ok, det]) => console.log(`  ${ok ? '✓' : '✗'} ${c}: ${det}`));
  console.log(`  opening (2.4 s before any scroll): desktop ${(100 * d.opening.all).toFixed(1)} % pixel change, phone ${(100 * p.opening.all).toFixed(1)} %`);
  if (unseen.length) console.log(`  ~ moves in the DOM but no pixel changes on either width (check by eye: is the motion hidden behind something?): ${unseen.join(', ')}`);
  console.log('  section motion, DOM changes and peak pixel change (desktop → phone):');
  sections.slice(0, 14).forEach((s) => console.log(`    ${s.section.padEnd(28)} ${String(s.desktop).padStart(6)} → ${String(s.phone).padStart(6)}   pixels ${(100 * s.desktopVisual).toFixed(1)} % → ${(100 * s.phoneVisual).toFixed(1)} %`));
  console.log(`  report: ${path.join(dir, name + '.json')}  filmstrip: ${path.join(dir, name + '.jpg')}`);
}
await browser.close();
if (server) await server.close();
process.exit(failed ? 1 : 0);
