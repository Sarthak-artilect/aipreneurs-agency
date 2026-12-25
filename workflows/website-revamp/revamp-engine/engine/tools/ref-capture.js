// Reverse-capture one reference site for study: stack fingerprint, ScrollTrigger map, pinned and sticky sections, fonts,
// colours, gradients, media, page text, the JS and CSS as served, and a wheel-scroll filmstrip at 1440 and 390.
// Usage: node engine/tools/ref-capture.js <url> --out <dir> [--max-frames 70] [--step 0.34] [--virtual (scroll-jacked page: keep wheeling though scrollY never moves)] [--cdp 9333 (keeps Chrome open)]
// Study only: techniques are rebuilt from scratch for the client, assets and code are never copied into a preview.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { chromium } from 'playwright';
import sharp from 'sharp';

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const url = args.find((a) => /^https?:\/\//.test(a));
const out = flag('out');
if (!url || !out) { console.error('Usage: ref-capture <url> --out <dir> [--max-frames 70] [--step 0.34] [--cdp 9333]'); process.exit(1); }
const maxFrames = Number(flag('max-frames', 70));
const step = Number(flag('step', 0.34));
const cdp = flag('cdp');
const virtual = args.includes('--virtual');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Signatures found in served JS: what the page ships, even when nothing is exposed on window.
const SIGNATURES = {
  gsap: /gsap\.|GreenSock|_gsScope/, ScrollTrigger: /ScrollTrigger/, ScrollSmoother: /ScrollSmoother/, SplitText: /SplitText/,
  Flip: /\bFlip\.(from|getState)/, MorphSVG: /MorphSVG/, DrawSVG: /DrawSVG/, Lenis: /\blenis\b/i, Locomotive: /locomotive-scroll|LocomotiveScroll/,
  three: /THREE\.|three\.module|WebGLRenderer/, ogl: /\bOGL\b|ogl\/src/, pixi: /PIXI\./, r3f: /react-three-fiber|@react-three/, spline: /splinetool|spline\.design/, rive: /@rive-app|rive\.wasm/,
  lottie: /lottie|bodymovin/i, framerMotion: /framer-motion|useMotionValue/, motionOne: /motion\.dev|animateMini/, swiper: /\bswiper\b/i, splide: /\bsplide\b/i, barba: /barba\.init|@barba/, swup: /new Swup|\bswup\.js/,
  webflowIx2: /Webflow\.require\(['"]ix2|__wf_|ix2/, nuxt: /__NUXT__|\/_nuxt\//, next: /__NEXT_DATA__|\/_next\/static/, react: /react-dom|__reactFiber/, vue: /__vue__|createApp\(/, svelte: /svelte/i, astro: /astro-island/,
  wordpress: /\/wp-content\/|\/wp-includes\//, elementor: /elementorFrontend/, jquery: /jQuery|\$\.fn\./,
};

const inspect = () => {
  const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const label = (el) => `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : ''}`;
  const all = [...document.querySelectorAll('body *')];
  const count = new Map(); const add = (m, k, n = 1) => k && m.set(k, (m.get(k) || 0) + n);
  const fonts = new Map(); const colors = new Map(); const backs = new Map(); const gradients = new Map();
  const sticky = []; const fixed = []; const willChange = new Map(); const blends = new Map(); const clips = new Map(); const transitions = new Map(); const anims = new Map();
  for (const el of all.slice(0, 6000)) {
    if (!vis(el)) continue;
    const s = getComputedStyle(el); const area = el.getBoundingClientRect().width * el.getBoundingClientRect().height;
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (hasText) { add(fonts, `${s.fontFamily.split(',')[0].replace(/"/g, '')} ${s.fontWeight}`, el.textContent.length); add(colors, s.color, el.textContent.length); }
    if (s.backgroundColor !== 'rgba(0, 0, 0, 0)') add(backs, s.backgroundColor, area);
    if (s.backgroundImage.includes('gradient')) add(gradients, s.backgroundImage.slice(0, 220));
    if (s.position === 'sticky') sticky.push({ el: label(el), top: s.top, h: el.offsetHeight, parentH: el.parentElement?.offsetHeight });
    if (s.position === 'fixed') fixed.push({ el: label(el), z: s.zIndex, w: el.offsetWidth, h: el.offsetHeight });
    if (s.willChange !== 'auto') add(willChange, s.willChange);
    if (s.mixBlendMode !== 'normal') add(blends, s.mixBlendMode);
    if (s.clipPath !== 'none') add(clips, s.clipPath.slice(0, 80));
    if (s.transitionDuration !== '0s') add(transitions, `${s.transitionDuration} ${s.transitionTimingFunction}`);
    if (s.animationName !== 'none') add(anims, `${s.animationName} ${s.animationDuration} ${s.animationTimingFunction}`);
  }
  const top = (m, n = 12) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => ({ k, n: Math.round(v) }));
  const root = {}; for (const sheet of document.styleSheets) { try { for (const r of sheet.cssRules) if (r.selectorText === ':root' || r.selectorText === 'html') for (const p of r.style) if (p.startsWith('--')) root[p] = r.style.getPropertyValue(p).trim(); } catch {} }
  const g = window.gsap; const ST = window.ScrollTrigger || g?.core?.globals?.()?.ScrollTrigger;
  let triggers = null;
  if (ST?.getAll) triggers = ST.getAll().slice(0, 80).map((t) => ({ trigger: t.trigger ? label(t.trigger) : null, start: Math.round(t.start), end: Math.round(t.end), pin: t.pin ? label(t.pin) : null, scrub: t.vars?.scrub ?? null, snap: !!t.vars?.snap, toggle: t.vars?.toggleActions ?? null }));
  const sections = [...document.querySelectorAll('section, main > *, [data-section], [class*=section]')].filter((e) => e.offsetHeight > 200).slice(0, 80).map((e) => ({
    el: label(e), top: Math.round(e.getBoundingClientRect().top + scrollY), h: e.offsetHeight,
    head: (e.querySelector('h1,h2,h3')?.innerText || '').slice(0, 90).replace(/\s+/g, ' ')
  }));
  return {
    title: document.title, description: document.querySelector('meta[name=description]')?.content || null, htmlLang: document.documentElement.lang,
    scrollH: document.documentElement.scrollHeight, bodyClass: document.body.className.slice(0, 200), htmlClass: document.documentElement.className.slice(0, 200),
    globals: { gsap: g?.version || null, ScrollTrigger: !!ST, Lenis: !!(window.Lenis || window.lenis), THREE: window.THREE?.REVISION || null, Webflow: !!window.Webflow, jQuery: window.jQuery?.fn?.jquery || null, Swiper: !!window.Swiper, next: !!window.__NEXT_DATA__, nuxt: !!window.__NUXT__, barba: !!window.barba },
    triggers, sections, sticky: sticky.slice(0, 40), fixed: fixed.slice(0, 30),
    canvases: [...document.querySelectorAll('canvas')].map((c) => ({ el: label(c), w: c.width, h: c.height, cssW: c.offsetWidth, cssH: c.offsetHeight })),
    videos: [...document.querySelectorAll('video')].map((v) => ({ src: (v.currentSrc || v.src || '').slice(0, 200), poster: v.poster?.slice(0, 200), autoplay: v.autoplay, loop: v.loop, w: v.videoWidth, h: v.videoHeight })).slice(0, 30),
    iframes: [...document.querySelectorAll('iframe')].map((f) => f.src.slice(0, 200)).slice(0, 12), svgs: document.querySelectorAll('svg').length,
    fonts: top(fonts), textColors: top(colors), backgrounds: top(backs), gradients: top(gradients, 14), willChange: top(willChange), blendModes: top(blends), clipPaths: top(clips), transitions: top(transitions), cssAnimations: top(anims),
    rootVars: Object.fromEntries(Object.entries(root).slice(0, 120)),
    jsonLd: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent.slice(0, 4000)).slice(0, 8),
    links: [...new Set([...document.querySelectorAll('a[href]')].map((a) => a.href))].slice(0, 200),
  };
};

const hide = async (page) => {
  for (const name of [/^accept/i, /^agree/i, /^allow all/i, /^got it/i, /^ok$/i]) {
    const b = page.getByRole('button', { name }).first();
    if (await b.isVisible().catch(() => false)) { await b.click({ timeout: 1500 }).catch(() => {}); return; }
  }
};

async function pass(browser, { width, height, mobile, tag, save }) {
  const ctx = await browser.newContext({ viewport: { width, height }, userAgent: UA, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile, reducedMotion: 'no-preference', locale: 'en-IN' });
  const page = await ctx.newPage();
  const assets = [];
  const framesDir = path.join(out, `frames-${tag}`); await fs.mkdir(framesDir, { recursive: true });
  page.on('response', async (r) => {
    try {
      const u = r.url(); const type = r.headers()['content-type'] || '';
      const kind = /javascript/.test(type) || /\.m?js(\?|$)/.test(u) ? 'js' : /text\/css/.test(type) || /\.css(\?|$)/.test(u) ? 'css' : /font/.test(type) || /\.(woff2?|ttf|otf)(\?|$)/.test(u) ? 'font' : /^video\//.test(type) ? 'video' : /^image\//.test(type) ? 'image' : /model|gltf|\.(glb|gltf|ktx2|hdr|riv|lottie)(\?|$)/.test(u + type) ? '3d' : null;
      if (!kind) return;
      const len = Number(r.headers()['content-length'] || 0);
      assets.push({ kind, url: u.slice(0, 300), bytes: len });
      if (save && (kind === 'js' || kind === 'css')) {
        const body = await r.text(); assets.at(-1).bytes = body.length;
        const base = path.basename(new URL(u).pathname).replace(/[^\w.-]/g, '_').slice(0, 60) || kind;
        const name = `${crypto.createHash('sha1').update(u).digest('hex').slice(0, 8)}-${base}${base.endsWith('.' + kind) ? '' : '.' + kind}.txt`;
        await fs.mkdir(path.join(out, kind), { recursive: true }); await fs.writeFile(path.join(out, kind, name), body); assets.at(-1).file = `${kind}/${name}`;
      }
    } catch {}
  });
  const t0 = Date.now();
  await page.goto(url, { waitUntil: 'commit', timeout: 45000 });
  const loader = []; // the first seconds: the preloader, if any
  for (const at of [400, 900, 1600, 2600, 4000, 6000]) {
    await sleep(Math.max(0, at - (Date.now() - t0)));
    const f = path.join(framesDir, `load-${at}.jpg`);
    await page.screenshot({ path: f, type: 'jpeg', quality: 55, timeout: 6000 }).then(() => loader.push(path.basename(f))).catch(() => {});
  }
  await page.waitForLoadState('load', { timeout: 20000 }).catch(() => {});
  await sleep(1500); await hide(page); await sleep(800);
  const before = await page.evaluate(inspect);
  const frames = []; const H = height; const dy = Math.round(H * step);
  let i = 0, y = 0, stuck = 0, last = -1;
  await page.mouse.move(width / 2, H / 2);
  while (i < maxFrames && stuck < 4) {
    const f = path.join(framesDir, `s${String(i).padStart(3, '0')}.jpg`);
    await page.screenshot({ path: f, type: 'jpeg', quality: 50, timeout: 8000 }).catch(() => {});
    const state = await page.evaluate(() => ({ y: Math.round(scrollY), h: document.documentElement.scrollHeight, head: [...document.querySelectorAll('h1,h2,h3')].find((e) => { const r = e.getBoundingClientRect(); return r.top > 0 && r.top < innerHeight * 0.8; })?.innerText?.slice(0, 80) || null }));
    frames.push({ i, ...state }); stuck = !virtual && state.y === last ? stuck + 1 : 0; last = state.y;
    if (mobile) { await page.evaluate((d) => window.scrollBy(0, d), dy); } else { for (let w = 0; w < 4; w++) { await page.mouse.wheel(0, dy / 4); await sleep(60); } }
    await sleep(mobile ? 450 : 500); i++; y += dy;
  }
  const after = await page.evaluate(inspect); // lazy modules are up by now
  let text = null, html = null;
  if (save) {
    text = await page.evaluate(() => document.body.innerText);
    const allText = await page.evaluate(() => document.body.textContent.replace(/\s+/g, ' ')); // includes hidden copy
    html = await page.content();
    await fs.writeFile(path.join(out, 'text-visible.txt'), text); await fs.writeFile(path.join(out, 'text-all.txt'), allText); await fs.writeFile(path.join(out, 'page.html.txt'), html);
  }
  if (!cdp) await ctx.close();
  return { before, after, frames, loader, assets };
}

await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: CHROME, args: ['--disable-blink-features=AutomationControlled', '--autoplay-policy=no-user-gesture-required', ...(cdp ? [`--remote-debugging-port=${cdp}`] : [])] });
const report = { url, captured: new Date().toISOString() };
try {
  const d = await pass(browser, { width: 1440, height: 900, mobile: false, tag: 'desktop', save: true });
  const m = await pass(browser, { width: 390, height: 844, mobile: true, tag: 'phone', save: false });
  const js = (await fs.readdir(path.join(out, 'js')).catch(() => []));
  const stack = {};
  const corpus = [];
  for (const f of js) corpus.push(await fs.readFile(path.join(out, 'js', f), 'utf8'));
  corpus.push(await fs.readFile(path.join(out, 'page.html.txt'), 'utf8').catch(() => ''));
  const joined = corpus.join('\n');
  for (const [k, re] of Object.entries(SIGNATURES)) if (re.test(joined)) stack[k] = true;
  stack.gsapVersion = joined.match(/version:\s*["'](3\.\d+\.\d+)["']/)?.[1] || null;
  stack.threeRevision = joined.match(/REVISION\s*=\s*["'](\d{3})/)?.[1] || null;
  const sum = (a, k) => a.filter((x) => x.kind === k).reduce((n, x) => n + x.bytes, 0);
  report.stack = stack;
  report.weight = Object.fromEntries(['js', 'css', 'font', 'image', 'video', '3d'].map((k) => [k, { n: d.assets.filter((x) => x.kind === k).length, kb: Math.round(sum(d.assets, k) / 1024) }]));
  report.desktop = { ...d.after, globalsAtLoad: d.before.globals, frames: d.frames, loader: d.loader };
  report.phone = { scrollH: m.after.scrollH, triggers: m.after.triggers, sticky: m.after.sticky, canvases: m.after.canvases, videos: m.after.videos, frames: m.frames, fonts: m.after.fonts };
  report.assets = d.assets;
  await fs.writeFile(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
  for (const tag of ['desktop', 'phone']) {
    const dir = path.join(out, `frames-${tag}`);
    const files = (await fs.readdir(dir)).filter((f) => /^s\d+\.jpg$/.test(f)).sort();
    const cols = tag === 'desktop' ? 6 : 10, w = tag === 'desktop' ? 320 : 156;
    const tiles = []; let hMax = 0;
    for (const f of files) { const b = await sharp(path.join(dir, f)).resize({ width: w }).jpeg({ quality: 60 }).toBuffer(); tiles.push(b); hMax = Math.max(hMax, (await sharp(b).metadata()).height); }
    const rows = Math.ceil(tiles.length / cols);
    await sharp({ create: { width: cols * w, height: Math.max(1, rows) * hMax, channels: 3, background: '#111' } })
      .composite(tiles.map((input, n) => ({ input, left: (n % cols) * w, top: Math.floor(n / cols) * hMax }))).jpeg({ quality: 62 }).toFile(path.join(out, `sheet-${tag}.jpg`));
  }
  console.log(JSON.stringify({ url, stack: Object.keys(stack).filter((k) => stack[k]).join(' '), scrollH: d.after.scrollH, triggers: d.after.triggers?.length ?? 'hidden', sticky: d.after.sticky.length, canvases: d.after.canvases.length, videos: d.after.videos.length, frames: d.frames.length }));
} catch (e) { console.error(`FAIL ${url}: ${e.message}`); process.exitCode = 1; }
if (!cdp) await browser.close();
