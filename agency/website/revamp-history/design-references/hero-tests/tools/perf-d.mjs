// Frame audit of test D on a real GPU: how long each frame takes while the mark idles, while the pointer crosses the lines,
// during a held blast, on the scroll out and on the film. One row per screen and moment.
// node tools/perf-d.mjs [url] [out.json] [screens=mba,4k,fhd,phone] [--v1]
//   interval = time between frames; script = main-thread time inside the frame callbacks; gpu = time for the GPU to drain the frame
//   (gl.finish; Chrome answers it at once, so it reads 0: use ?stress=N on the url to find the GPU headroom instead)
//   Known limit: on the phone pass the frame in which a synthetic touch lands can read 100 ms+ here; a plain
//   long-animation-frame observer on the same sequence sees one 33 ms frame. Trust the desktop rows and the phone idle/scroll rows.
import { chromium } from 'playwright';
import fs from 'node:fs';
const args = process.argv.slice(2); const v1 = args.includes('--v1'); const pos = args.filter((a) => !a.startsWith('--'));
const [url = 'http://localhost:4414/d-trio.html', out = '', only = 'mba,4k,fhd,phone'] = pos;
const SCREENS = {
  mba: { label: 'MacBook Air 13" (1470 x 840 @2x)', viewport: { width: 1470, height: 840 }, deviceScaleFactor: 2 },
  '4k': { label: '4K monitor (1920 x 1080 @2x)', viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 },
  fhd: { label: 'Laptop 1440 x 900 @1x', viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  phone: { label: 'Phone 390 x 844 @3x, CPU 4x slower', viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, cpu: 4 },
};
const init = () => {
  const F = (window.__pf = { on: false, gpu: false, frames: [], cb: 0 });
  const raf = window.requestAnimationFrame.bind(window); let last = 0;
  window.requestAnimationFrame = (cb) => raf((t) => { const a = performance.now(); cb(t); F.cb += performance.now() - a; });
  // closes each frame after the page's own callbacks have run
  const end = (t) => {
    if (F.on) { let g = 0; if (F.gpu) { F.gl ||= document.getElementById('gl')?.getContext('webgl2'); if (F.gl) { const a = performance.now(); F.gl.finish(); g = performance.now() - a; } } F.frames.push([t - last, F.cb, g]); }
    F.cb = 0; last = t; setTimeout(() => raf(end), 0);
  };
  raf(end);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const q = (a, p) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(p * s.length))] : 0; };
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--autoplay-policy=no-user-gesture-required', '--use-angle=metal', '--ignore-gpu-blocklist', '--enable-gpu-rasterization'] });
const rows = [];
for (const key of only.split(',')) {
  const S = SCREENS[key]; if (!S) continue;
  const { label, cpu, ...ctxOpts } = S;
  const ctx = await browser.newContext(ctxOpts); await ctx.addInitScript(init);
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', (e) => errs.push(e.message)); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
  const cdp = await ctx.newCDPSession(pg); if (cpu) await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
  const { width: W, height: H } = S.viewport;
  const rec = async (name, ms, act, gpu = false) => {
    await pg.evaluate((g) => { __pf.frames.length = 0; __pf.gpu = g; __pf.on = true; }, gpu);
    await sleep(250); const t0 = Date.now(); if (act) await act(); await sleep(Math.max(0, ms - (Date.now() - t0)));
    const fr = await pg.evaluate(() => { __pf.on = false; return __pf.frames.slice(12); }); // the first frames carry the tool's own round trip
    const dt = fr.map((f) => f[0]), cb = fr.map((f) => f[1]), g = fr.map((f) => f[2]); const base = q(dt, 0.2);
    let at = 0, worstAt = 0, worst = 0; for (const d of dt) { at += d; if (d > worst) { worst = d; worstAt = at; } }
    const row = { screen: key, label, moment: name, gpuPass: gpu, frames: fr.length, fps: +(1000 / (dt.reduce((a, b) => a + b, 0) / Math.max(1, dt.length))).toFixed(1), p50: +q(dt, 0.5).toFixed(1), p95: +q(dt, 0.95).toFixed(1), max: +Math.max(0, ...dt).toFixed(1),
      worstAt: Math.round(worstAt), late: +(100 * dt.filter((d) => d > base * 1.5).length / Math.max(1, dt.length)).toFixed(1), script50: +q(cb, 0.5).toFixed(2), script95: +q(cb, 0.95).toFixed(2), gpu50: +q(g, 0.5).toFixed(2), gpu95: +q(g, 0.95).toFixed(2) };
    rows.push(row); return row;
  };
  // intro: from navigation until the stage is up (boot of the 3D scene included)
  await pg.goto(url, { waitUntil: 'commit' });
  await pg.waitForFunction(() => window.__pf && document.fonts.status === 'loaded');
  await rec('load + cover', 8800);
  if (v1) { await pg.evaluate(() => { const h = document.getElementById('hero'); scrollTo(0, 0.45 * (h.offsetHeight - innerHeight)); }); await sleep(2500); }
  const info = await pg.evaluate(() => { const c = document.getElementById('gl'); const gl = c.getContext('webgl2'); const e = gl?.getExtension('WEBGL_debug_renderer_info'); return { canvas: [c.width, c.height], fx: [document.getElementById('fx').width, document.getElementById('fx').height], gpu: e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'n/a', dpr: devicePixelRatio }; });
  const { aim, mark } = await pg.evaluate(() => { const d = document.getElementById('stage').dataset; return { aim: (d.aim || '').split(';').filter(Boolean).map((p) => p.split(',').map(Number)), mark: (d.mark || '0,0,0,0').split(',').map(Number) }; });
  if (!mark[2] && !v1) { console.log('the 3D stage did not start on', label); await ctx.close(); continue; }
  if (!aim.length) aim.push([W * 0.3, H * 0.42], [W * 0.6, H * 0.55], [W * 0.75, H * 0.6]); // a page without lines: taps and sweeps land on the stage all the same
  if (!mark[2]) mark.splice(0, 4, W * 0.4, H * 0.4, W * 0.2, H * 0.2);
  for (const gpu of [false, true]) {
    if (!S.isMobile) await pg.mouse.move(W * 0.5, H * 0.3); await sleep(300); // no mouse on a phone: mixing the two pointer types stalls the emulator, not the page
    await rec('idle on the mark', 3000, null, gpu);
    if (!S.isMobile) {
      await rec('pointer across the lines', 3200, async () => { for (let k = 0; k < 4; k++) for (let i = 0; i <= 24; i++) { await pg.mouse.move(W * (0.08 + 0.84 * (i / 24)), H * (k % 2 ? 0.9 - 0.75 * (i / 24) : 0.15 + 0.75 * (i / 24))); await sleep(28); } }, gpu);
      await rec('hold to blast', 3200, async () => { await pg.mouse.move(mark[0] + mark[2] / 2, mark[1] + mark[3] / 2); await pg.mouse.down(); await sleep(2300); await pg.mouse.up(); }, gpu);
    } else {
      await rec('tap the lines', 2400, async () => { for (const [x, y] of [...aim, aim[0]]) { await pg.touchscreen.tap(x, y); await sleep(450); } }, gpu); // the page publishes a point on each line
      await rec('hold to blast', 3200, async () => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: mark[0] + mark[2] / 2, y: mark[1] + mark[3] / 2 }] }); await sleep(2300); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }, gpu);
    }
    await sleep(900);
  }
  // scroll out of the stage and into the film, at a steady wheel pace
  const y0 = await pg.evaluate(() => scrollY); const end = await pg.evaluate(() => { const g = document.getElementById('grow'); return g.getBoundingClientRect().top + scrollY + innerHeight * 0.6; });
  await rec('scroll: mark out, film in', 5200, async () => { const n = 150; for (let i = 1; i <= n; i++) { await pg.evaluate((y) => scrollTo(0, y), y0 + (end - y0) * (i / n)); await sleep(30); } });
  await rec('film playing', 2500);
  console.log(`\n${label}  ·  3D ${info.canvas.join(' x ')}  ·  2D ${info.fx.join(' x ')}  ·  ${info.gpu}`);
  console.table(rows.filter((r) => r.screen === key).map(({ screen, label, ...r }) => r));
  if (errs.length) console.log('errors:', errs.slice(0, 5));
  rows.filter((r) => r.screen === key).forEach((r) => { r.canvas = info.canvas; r.gpuName = info.gpu; });
  await ctx.close();
}
await browser.close();
if (out) fs.writeFileSync(out, JSON.stringify(rows, null, 1));
