// Outreach visuals taken from the working preview (WORKFLOW stage 8b):
//   shots  sharp first screens for the solution slide of the deck  -> outreach/img/after-<page>-desktop.jpg (2880 px) and -phone.jpg
//          pages[].at frames each page (one value, or { desktop, phone } when the two need different starts, e.g. to keep a tag out)
//          problems[].capture and problems[].fix.capture photograph the thread: the live store at the moment of a problem (N seconds
//          after the tap, or a scroll position) -> img/live-<n>.jpg, and the preview where its fix shows -> img/fix-<n>.jpg
//   film   the 18 s middle of the pitch video           -> outreach/video/walkthrough-desktop.mp4 (1920 x 1080) or -phone.mp4 (1080 x 1920)
// Usage, inside a brand folder:
//   node engine/tools/outreach-film.js <slug> shots [--url <base>] [--no-build] [--out <dir>]
//   node engine/tools/outreach-film.js <slug> film [--phone] [--each] [--url <base>] [--no-build] [--out <dir>]
// Pages, seconds and scroll targets come from outreach.json ("pages", "film"). --url films a hosted preview instead of a local build.
// A film entry may set from = where the camera starts (same units as to; it jumps there before recording), so a shot can
// begin below something that must stay off camera. --each also writes one clip per film entry (walkthrough-<form>-<NN>-<page>.mp4)
// so an edit can place each page exactly on its sentence of the voice-over.
// Read-only: it loads pages and scrolls. Frames come from Chrome's screencast (real time, so timed openings play), joined by ffmpeg.
import fs from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { launchBrowser } from './launch.js';

const args = process.argv.slice(2);
const VALUE_FLAGS = ['--out', '--url'];
const flag = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const has = (n) => args.includes(`--${n}`);
const [slug, cmd] = args.filter((a, i) => !a.startsWith('--') && !VALUE_FLAGS.includes(args[i - 1]));
if (!slug || !['shots', 'film'].includes(cmd)) { console.error('Usage: outreach-film <slug> shots|film [--phone] [--each] [--url <base>] [--no-build] [--out <dir>]'); process.exit(1); }
const dir = path.resolve('clients', slug);
const client = JSON.parse(readFileSync(path.join(dir, 'client.json'), 'utf8'));
const out = flag('out') ? path.resolve(flag('out')) : path.join(dir, 'outreach');
const brief = JSON.parse(readFileSync(path.join(out, 'outreach.json'), 'utf8'));
const phone = has('phone');
const rel = (p) => { const r = path.relative('.', p); return r.startsWith('..') ? p : r; };

// Serve the preview: a hosted link, or a local build as snap.js does.
let base = flag('url')?.replace(/\/$/, ''), server = null;
if (!base) {
  const { build, preview } = await import('vite');
  const root = path.join(dir, 'preview');
  if (!has('no-build')) await build({ root, configFile: path.join(root, 'vite.config.js'), logLevel: 'warn' });
  server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4327, strictPort: false } });
  base = server.resolvedUrls.local[0].replace(/\/$/, '');
}
const urlOf = (page) => { const p = client.pages[page]; if (!p) throw new Error(`"${page}" is not a page in client.json`); return base + p.route; };
// A scroll target: 0 = top, a small number = screens, a large number = px, a string = a CSS selector (its top, a little below the header).
const resolveY = (page, to) => page.evaluate((to) => {
  const max = document.documentElement.scrollHeight - innerHeight;
  let y = 0;
  if (typeof to === 'number') y = to <= 20 ? to * innerHeight : to;
  else if (typeof to === 'string') { const el = document.querySelector(to); if (!el) return { y: 0, missing: to }; y = el.getBoundingClientRect().top + scrollY - innerHeight * 0.12; }
  return { y: Math.max(0, Math.min(max, Math.round(y))) };
}, to);
// Scroll like a hand on a trackpad: eased, on the page's own frames. Lenis and native scroll both follow window.scrollTo.
const glide = (page, to, ms) => page.evaluate(({ to, ms }) => new Promise((res) => {
  const from = scrollY, t0 = performance.now();
  const step = (now) => { const k = Math.min(1, (now - t0) / ms), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; scrollTo(0, from + (to - from) * e); k < 1 ? requestAnimationFrame(step) : res(); };
  requestAnimationFrame(step);
}), { to, ms });
// Load every picture before the camera moves, without scrolling: lazy images would otherwise arrive late on a hosted preview,
// and a warm-up scroll would use up the reveals that play once.
const warm = (page) => page.evaluate(() => Promise.race([
  Promise.all([...document.images].map((im) => { im.loading = 'eager'; return im.decode ? im.decode().catch(() => {}) : null; })),
  new Promise((r) => setTimeout(r, 7000)),
]));
const settle = async (page) => { await page.evaluate(() => document.fonts.ready); await warm(page); await page.waitForTimeout(1400); };

const browser = await launchBrowser();
let code = 0;
try {
  if (cmd === 'shots') {
    await fs.mkdir(path.join(out, 'img'), { recursive: true });
    const forms = { desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }, phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true } };
    for (const s of brief.pages) for (const [form, opts] of Object.entries(forms)) {
      const ctx = await browser.newContext(opts);
      const page = await ctx.newPage();
      await page.goto(urlOf(s.page), { waitUntil: 'load', timeout: 45000 });
      await settle(page);
      const at = s.at && typeof s.at === 'object' ? s.at[form] : s.at; // at may differ per form: { "desktop": ".grid", "phone": 330 }
      const t = await resolveY(page, at ?? 0);
      if (t.missing) console.warn(`  ${s.page}: selector ${t.missing} not found, shot taken from the top`);
      if (t.y) { await glide(page, t.y, 900); await page.waitForTimeout(900); }
      const file = path.join(out, 'img', `after-${s.page}-${form}.jpg`);
      await page.screenshot({ path: file, type: 'jpeg', quality: 90 });
      console.log(`  ${rel(file)}  (${s.page}, ${form}, scroll ${t.y} px)`);
      await ctx.close();
    }
    // Pictures for the thread (library/pitch, L4 and L5): a problem at the moment it happens on the LIVE store, and its fix in the preview.
    //   problems[].capture     = { page | url, wait: seconds after the tap  |  scroll: screens, px or a selector }  -> img/live-<n>.jpg
    //   problems[].fix.capture = { page, scroll }                                                                   -> img/fix-<n>.jpg
    // Read-only: load, wait or scroll, photograph. Nothing is clicked, so whatever a real visitor meets (a sale film, a form) is in the picture.
    const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
    const grab = async (url, c, file) => {
      const ctx = await browser.newContext({ ...forms.phone, userAgent: UA });
      const page = await ctx.newPage();
      if (c.wait !== undefined) { // the screen N seconds after the tap, whatever has or has not arrived
        const t0 = Date.now();
        await page.goto(url, { waitUntil: 'commit', timeout: 45000 }).catch(() => {});
        await page.waitForTimeout(Math.max(0, c.wait * 1000 - (Date.now() - t0)));
      } else {
        await page.goto(url, { waitUntil: 'load', timeout: 45000 });
        await settle(page);
        const t = await resolveY(page, c.scroll ?? 0);
        if (t.missing) console.warn(`  ${url}: selector ${t.missing} not found, photographed from the top`);
        if (t.y) { await glide(page, t.y, 900); await page.waitForTimeout(1200); }
      }
      await page.screenshot({ path: file, type: 'jpeg', quality: 90 });
      console.log(`  ${rel(file)}  (${url}${c.wait !== undefined ? `, ${c.wait} s after the tap` : `, scroll ${JSON.stringify(c.scroll ?? 0)}`})`);
      await ctx.close();
    };
    const liveUrl = (c) => c.url || client.liveOrigin.replace(/\/$/, '') + (client.pages[c.page]?.live ?? client.pages[c.page]?.route ?? '/');
    for (const [i, o] of (brief.problems || []).entries()) {
      if (o.capture) await grab(liveUrl(o.capture), o.capture, path.join(out, 'img', `live-${i + 1}.jpg`));
      if (o.fix?.capture) await grab(urlOf(o.fix.capture.page || o.fix.page), o.fix.capture, path.join(out, 'img', `fix-${i + 1}.jpg`));
    }
  } else {
    const vp = phone ? { width: 390, height: 844 } : { width: 1440, height: 810 }; // 1440 is the width the pages were designed and judged at
    const size = phone ? { w: 1080, h: 1920 } : { w: 1920, h: 1080 };
    const tmp = path.join(out, 'video', `.frames-${phone ? 'phone' : 'desktop'}`);
    await fs.rm(tmp, { recursive: true, force: true });
    await fs.mkdir(tmp, { recursive: true });
    const list = [], clips = [];
    let planned = 0, n = 0;
    for (const seg of brief.film) {
      const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: phone ? 2 : 1920 / 1440, isMobile: phone, hasTouch: phone });
      const page = await ctx.newPage();
      await page.goto(urlOf(seg.page), { waitUntil: 'load', timeout: 45000 });
      await page.evaluate(() => document.fonts.ready);
      await warm(page);
      if (seg.from !== undefined) { // start the camera lower down: jump there, let reveals in view settle, then record
        const f = await resolveY(page, seg.from);
        if (f.missing) console.warn(`  ${seg.page}: selector ${f.missing} not found, starting from the top`);
        await page.evaluate((y) => scrollTo(0, y), f.y);
        await page.waitForTimeout(1400);
      }
      await page.waitForTimeout(300);
      const cdp = await ctx.newCDPSession(page);
      const frames = [], writes = [];
      cdp.on('Page.screencastFrame', (f) => {
        const file = path.join(tmp, `f${String(n++).padStart(6, '0')}.jpg`);
        frames.push({ file, t: f.metadata.timestamp });
        writes.push(fs.writeFile(file, Buffer.from(f.data, 'base64')));
        cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
      });
      await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, everyNthFrame: 1 });
      const t0 = Date.now();
      const total = seg.seconds * 1000, lead = 1200, tail = 700, pause = 500;
      const targets = seg.stops || [seg.to ?? Math.max(1.2, seg.seconds * 0.4)]; // default: about three screens in seven seconds
      const move = Math.max(600, (total - lead - tail - pause * (targets.length - 1)) / targets.length);
      await page.mouse.move(vp.width / 2, vp.height / 2); // also wakes the screencast: it only sends frames when the picture changes
      await page.waitForTimeout(lead);
      for (const [i, to] of targets.entries()) {
        const t = await resolveY(page, to);
        if (t.missing) console.warn(`  ${seg.page}: selector ${t.missing} not found`);
        await glide(page, t.y, move);
        if (i < targets.length - 1) await page.waitForTimeout(pause);
      }
      await page.waitForTimeout(Math.max(0, total - (Date.now() - t0)));
      const took = (Date.now() - t0) / 1000;
      await cdp.send('Page.stopScreencast');
      await Promise.all(writes);
      await ctx.close();
      if (!frames.length) throw new Error(`${seg.page}: the screencast returned no frames`);
      // Each frame stays on screen until the next one arrives; the last one holds to the end of its page.
      const first = list.length;
      frames.forEach((f, i) => { const d = i < frames.length - 1 ? frames[i + 1].t - f.t : Math.max(0.04, took - (f.t - frames[0].t)); list.push(`file '${f.file}'\nduration ${Math.max(0.001, d).toFixed(4)}`); });
      clips.push({ name: `${String(clips.length + 1).padStart(2, '0')}-${seg.page}`, entries: list.slice(first), last: frames.at(-1).file });
      list.push(`file '${frames.at(-1).file}'`);
      planned += seg.seconds;
      console.log(`  ${seg.page}: ${frames.length} frames in ${took.toFixed(1)} s (${(frames.length / took).toFixed(0)} per second)`);
    }
    const listFile = path.join(tmp, 'list.txt');
    await fs.writeFile(listFile, list.join('\n') + '\n');
    const file = path.join(out, 'video', `walkthrough-${phone ? 'phone' : 'desktop'}.mp4`);
    const paper = (brief.brand.panel || '#FFFFFF').replace('#', '0x');
    const vf = `fps=30,scale=${size.w}:${size.h}:force_original_aspect_ratio=decrease:flags=lanczos,pad=${size.w}:${size.h}:(ow-iw)/2:(oh-ih)/2:color=${paper},format=yuv420p`;
    const encode = (lf, to) => spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lf, '-vf', vf, '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', to], { stdio: 'inherit' });
    if (has('each')) for (const c of clips) { // one clip per film entry, for an edit that places each page on its own sentence
      const lf = path.join(tmp, `list-${c.name}.txt`), to = path.join(out, 'video', `walkthrough-${phone ? 'phone' : 'desktop'}-${c.name}.mp4`);
      await fs.writeFile(lf, [...c.entries, `file '${c.last}'`].join('\n') + '\n');
      const r = encode(lf, to);
      console.log(r.status === 0 ? `  ${rel(to)}` : `  ffmpeg failed on ${c.name}`);
    }
    const ff = encode(listFile, file);
    if (ff.error || ff.status !== 0) { console.error(`ffmpeg failed or is not installed. Frames kept in ${tmp}; join them with:\n  ffmpeg -f concat -safe 0 -i ${listFile} -vf "${vf}" -c:v libx264 -crf 18 ${file}`); code = 1; }
    else {
      await fs.rm(tmp, { recursive: true, force: true });
      const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' });
      console.log(`  ${rel(file)}  ${size.w} x ${size.h}, ${Number(probe.stdout || 0).toFixed(1)} s (planned ${planned} s). No sound: the voice-over goes on in the edit.`);
    }
  }
} catch (err) { console.error(err.message); code = 1; }
await browser.close();
if (server) await server.close();
process.exit(code);
