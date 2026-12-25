// V3 hero checkpoint audit (step 6a): screenshots + measurements at 1440×900 and 390×844.
// Usage (from the repo root): node clients/pique/audit/v3-hero/shoot.mjs [--no-build] [--only desktop|phone]
// Builds the preview (unless --no-build), serves dist with vite preview, drives installed Chrome (engine/tools/launch.js).
// Shots: idle (t≈1 s), autoplay payoff GUIDE / LINK / FREE (captured from the live cycle), no-match ("hello" + Enter),
// reduced motion, email sheet open, sheet success. Measures: first change + DM bubble time after a chip tap (desktop,
// phone, phone at 4× CPU), 390 y-map, CLS over the first cycle, overflow (scrollWidth + offending boxes), hero JS gzip.
// Writes PNGs + report.json next to this file.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { build as esbuild } from 'esbuild';
import { launchBrowser } from '../../../../engine/tools/launch.js';

const here = path.dirname(new URL(import.meta.url).pathname);
const root = path.resolve(here, '../../preview');
const argv = process.argv.slice(2);
const only = argv.includes('--only') ? argv[argv.indexOf('--only') + 1] : null;
const { build, preview } = await import('vite');
if (!argv.includes('--no-build')) await build({ root, configFile: path.join(root, 'vite.config.js'), logLevel: 'warn' });
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4391, strictPort: false } });
const url = server.resolvedUrls.local[0];
const browser = await launchBrowser();
const report = { date: new Date().toISOString(), url };
const shot = (page, name) => page.screenshot({ path: path.join(here, `${name}.png`) });
const VIEWS = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' },
};
const CLS = () => { window.__cls = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: 'layout-shift', buffered: true }); };

async function open(view, extra = {}) {
  const ctx = await browser.newContext({ ...VIEWS[view], ...extra });
  await ctx.addInitScript(CLS);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  return { ctx, page, errors };
}

// Tap a chip and time: first visible change (chip pressed) and the DM bubble (shown / fully grown).
async function tapTiming(view, throttle = 1) {
  const { ctx, page } = await open(view);
  if (throttle > 1) { const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle }); }
  await page.waitForTimeout(1000); // before the 3 s autoplay
  await page.evaluate(() => {
    const chip = document.querySelector('.chip[data-kw="guide"]'), b = document.querySelector('.dm__in');
    window.__t = {};
    chip.addEventListener('click', (e) => { window.__t.t0 = e.timeStamp; }, { capture: true, once: true });
    const loop = () => {
      const now = performance.now(), t = window.__t;
      if (t.t0 != null) {
        if (t.chip == null && chip.getAttribute('aria-pressed') === 'true') { requestAnimationFrame(() => { t.chip = performance.now() - t.t0; }); }
        // The markup already holds a (GUIDE) bubble off-screen: count only the new one, revealed after the thread resets,
        // with the DM screen fully in the phone.
        const op = +getComputedStyle(b).opacity, br = b.getBoundingClientRect(), sr = document.querySelector('.ph__stack').getBoundingClientRect();
        if (b.hidden || op < 0.05) t.reset = true;
        if (t.shown == null && t.reset && !b.hidden && br.width > 0 && br.left >= sr.left - 1 && br.right <= sr.right + 1 && op > 0.05) t.shown = now - t.t0;
        if (t.full == null && t.shown != null && op >= 0.999) t.full = now - t.t0;
      }
      if (t.full == null || t.chip == null) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  });
  await page.click('.chip[data-kw="guide"]');
  await page.waitForFunction(() => window.__t.full != null && window.__t.chip != null, null, { timeout: 15000 });
  const t = await page.evaluate(() => window.__t);
  await ctx.close();
  return { firstChangeMs: Math.round(t.chip), bubbleShownMs: Math.round(t.shown), bubbleFullMs: Math.round(t.full) };
}

async function run(view) {
  const r = {};
  const { ctx, page, errors } = await open(view);
  await page.waitForTimeout(900);
  await shot(page, `${view}-1-idle`);
  if (view === 'phone') {
    r.ymap = await page.evaluate(() => {
      const box = (s) => { const b = document.querySelector(s).getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)]; };
      return { header: box('.nav__bar'), eyebrow: box('.hd__eyebrow'), h1: box('.hd__h1'), sub: box('.hd__sub'), phoneCrop: box('.ph'), label: box('.hd__label'),
        chips: box('.hd__chips'), field: box('.hd__field'), cta: box('.hd__join'), more: box('.hd__more'), strip: box('.hd__strip') };
    });
  }
  r.overflow = await page.evaluate(() => {
    const W = innerWidth, sw = document.documentElement.scrollWidth;
    const clipped = (el) => { for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) { const o = getComputedStyle(n); if (o.overflowX !== 'visible' || o.overflowY !== 'visible' || o.contain.includes('paint')) return true; } return false; };
    const off = [...document.querySelectorAll('body *')].filter((el) => { const b = el.getBoundingClientRect(); return b.width && (b.right > W + 0.5 || b.left < -0.5) && !clipped(el) && getComputedStyle(el).position !== 'fixed'; })
      .slice(0, 8).map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} ${Math.round(el.getBoundingClientRect().right)}`);
    const g = document.querySelector('.hd__grid');
    return { innerWidth: W, scrollWidth: sw, gridColumns: getComputedStyle(g).gridTemplateColumns, gridWidth: Math.round(g.getBoundingClientRect().width), offenders: off };
  });
  // The live autoplay cycle: GUIDE -> LINK -> FREE (payoff frames ~1.9 s after each match).
  for (const [i, kw] of [['2', 'guide'], ['3', 'link'], ['4', 'free']]) {
    await page.waitForSelector(`.chip[data-kw="${kw}"][aria-pressed="true"]`, { timeout: 45000 });
    const at = await page.evaluate(() => Math.round(performance.now()));
    await page.waitForTimeout(1900);
    await shot(page, `${view}-${i}-payoff-${kw}`);
    (r.cycle ||= {})[kw] = `matched at ${at} ms after navigation start`;
    if (kw === 'guide') r.clsAfterFirstPayoff = +(await page.evaluate(() => window.__cls)).toFixed(4);
  }
  r.cls = +(await page.evaluate(() => window.__cls)).toFixed(4);
  r.domNodesHero = await page.evaluate(() => document.querySelector('.hd').querySelectorAll('*').length);
  // No match: "hello" + Enter posts a plain row, no DM.
  await page.fill('.hd__input', 'hello');
  await page.waitForTimeout(500);
  await page.press('.hd__input', 'Enter');
  await page.waitForTimeout(700);
  await shot(page, `${view}-5-nomatch`);
  r.nomatch = await page.evaluate(() => ({ plainRow: !!document.querySelector('.sheet__rows .cmt--you .cmt__no'), screen: document.querySelector('.ph__stack').dataset.current, helper: document.querySelector('.hd__help').textContent }));
  // Sheet open + success.
  await page.evaluate(() => scrollTo(0, 0));
  await page.click('.hd__join');
  await page.waitForTimeout(500);
  await shot(page, `${view}-7-sheet-open`);
  r.sheetFocus = await page.evaluate(() => document.activeElement?.id);
  await page.fill('#js-email', 'you@example.com');
  await page.click('.jsh__submit');
  await page.waitForTimeout(500);
  await shot(page, `${view}-8-sheet-success`);
  r.sheetSuccess = await page.evaluate(() => document.querySelector('.jsh__ok')?.textContent.trim());
  r.dataLayer = await page.evaluate(() => (window.dataLayer || []).map((e) => e.event + (e.kw ? `:${e.kw}:${e.source || ''}` : '')));
  r.errors = errors;
  await ctx.close();
  // Reduced motion: the GUIDE end frame, no cycling.
  const rmv = await open(view, { reducedMotion: 'reduce' });
  await rmv.page.waitForTimeout(800);
  await shot(rmv.page, `${view}-6-reduced-motion`);
  await rmv.page.waitForTimeout(4000);
  r.reducedMotion = await rmv.page.evaluate(() => ({ field: document.querySelector('.hd__input').value, screen: document.querySelector('.ph__stack').dataset.current, autotyping: document.querySelector('.hd').classList.contains('is-autotyping'), chip: document.querySelector('.chip[aria-pressed="true"]')?.dataset.kw }));
  await rmv.ctx.close();
  r.tap = await tapTiming(view);
  if (view === 'phone') r.tapCpu4x = await tapTiming(view, 4);
  return r;
}

for (const v of ['desktop', 'phone']) if (!only || only === v) report[v] = await run(v);

// Hero JS weight (min + gzip), GSAP and ScrollTrigger excluded (already on the page): section + the libs it pulls in.
const aliases = { name: 'aliases', setup(b) {
  b.onResolve({ filter: /^@source\// }, (a) => ({ path: path.resolve(root, '../source', a.path.slice(8)) }));
  b.onResolve({ filter: /^@client$/ }, () => ({ path: path.resolve(root, '../client.json') }));
} };
const gzKB = (buf) => +(zlib.gzipSync(buf, { level: 9 }).length / 1024).toFixed(1);
const bundle = async (opts) => (await esbuild({ bundle: true, minify: true, write: false, format: 'esm', plugins: [aliases], ...opts })).outputFiles[0].contents;
const sized = (code) => ({ minKB: +(code.length / 1024).toFixed(1), gzKB: gzKB(code) });
const heroCode = await bundle({ entryPoints: [path.join(root, 'src/sections/hero-demo/section.js')], external: ['gsap', 'gsap/*'] });
const helpersCode = await bundle({ stdin: { contents: `export { autoType, screenStack, chatPlay, tickTo, hoverTilt } from './src/lib/motion.js';`, resolveDir: root }, external: ['gsap', 'gsap/*'] });
const preambleCode = await bundle({ stdin: { contents: `export { prefersReduced, GROW, gsap } from './src/lib/motion.js';`, resolveDir: root }, external: ['gsap', 'gsap/*'] });
const gsapCode = await bundle({ stdin: { contents: `import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'; gsap.registerPlugin(ScrollTrigger); export { gsap };`, resolveDir: root } });
const distJs = fs.readdirSync(path.join(root, 'dist/assets')).filter((f) => f.endsWith('.js')).map((f) => fs.readFileSync(path.join(root, 'dist/assets', f)));
const page = Buffer.concat(distJs);
const heroOnly = await bundle({ entryPoints: [path.join(root, 'src/sections/hero-demo/section.js')], external: ['../../lib/*', 'gsap', 'gsap/*'] });
report.weight = {
  heroSectionOnly: sized(heroOnly),
  heroSectionWithItsLibs_noGsap: sized(heroCode),
  newHelpers_noGsap: sized(helpersCode),
  newHelpersNetOfMotionPreamble_gzKB: +(gzKB(helpersCode) - gzKB(preambleCode)).toFixed(2),
  gsapPlusScrollTrigger: sized(gsapCode),
  wholePageJs_dist: sized(page),
  pageJsBeyondGsap_gzKB: +(gzKB(page) - gzKB(gsapCode)).toFixed(1),
};
fs.writeFileSync(path.join(here, 'report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
await browser.close();
await server.close();
