// Real wheel-scrolled viewport frames for the v3 homepage. Run with the preview served on :4380.
// node clients/artilect/audit/shots-v3.mjs [--url http://localhost:4380/] [--only 1440x900,390x844] [--hero] [--film]
// Output: audit/scrub/v3/<WxH>/NN-label.jpg, plus _sheet-<WxH>.jpg. Film frozen unless --film, so frames compare cleanly.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1]; };
const has = (n) => process.argv.includes(`--${n}`);
const url = arg('url', 'http://localhost:4380/');
const views = [[1440, 900], [1920, 1080], [820, 1100], [390, 844], [390, 657]];
const only = arg('only', '').split(',').filter(Boolean);
const HERO = [0, 3, 8, 14, 20, 26, 32, 38, 47, 54, 56, 58, 60, 62, 66, 73, 80, 85, 90, 96];
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' }).catch(() => chromium.launch());

for (const [w, h] of views) {
  const tag = `${w}x${h}`;
  if (only.length && !only.includes(tag)) continue;
  const phone = w < 768;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: phone ? 2 : 1, hasTouch: phone,
    userAgent: phone ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' : undefined });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto(url + (url.includes('?') ? '&' : '?') + 'probe=1', { waitUntil: 'load' });
  await page.waitForTimeout(2200);
  const dir = path.join(here, 'scrub/v3', tag);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const tops = await page.evaluate(() => {
    const y = (s) => { const e = document.querySelector(s); return e ? e.getBoundingClientRect().top + scrollY : 0; };
    const run = document.querySelector('.doors-run');
    return { travel: run.offsetHeight - document.querySelector('.doors-stage').offsetHeight, H: document.documentElement.scrollHeight,
      runEnd: y('.doors-run') + run.offsetHeight, c: y('#interior-design'), s: y('#project-management'), m: y('#sustainability'), a: y('#approach'), p: y('#projects'), t: y('#trust'), e: y('#contact') };
  });
  const wheelTo = async (target) => {
    await page.mouse.move(w / 2, h / 2);
    for (let i = 0; i < 400; i++) {
      const y = await page.evaluate(() => scrollY), d = target - y;
      if (Math.abs(d) < 6) break;
      await page.mouse.wheel(0, Math.sign(d) * Math.min(Math.abs(d), 260));
      await page.waitForTimeout(40);
    }
    const still = async () => { // Playwright clips by scroll position, so a page still gliding gives a shifted frame
      let a = -1, n = 0;
      for (let i = 0; i < 60 && n < 4; i++) { const b = await page.evaluate(() => scrollY); n = Math.abs(b - a) < 0.5 ? n + 1 : 0; a = b; await page.waitForTimeout(60); }
      return a;
    };
    const y = await still();
    if (Math.abs(y - target) > 3) { await page.mouse.wheel(0, target - y); await still(); }
    await page.waitForTimeout(phone ? 320 : 120);
  };
  let n = 0;
  const shot = async (label) => page.screenshot({ path: path.join(dir, `${String(n++).padStart(2, '0')}-${label}.jpg`), type: 'jpeg', quality: 82 });
  if (!has('film')) await page.evaluate(() => window.__doors?.freeze?.(1));
  for (const p of HERO) { await wheelTo(tops.travel * p / 100); await shot(`p${p}`); }
  if (!has('hero')) {
    const stops = [
      ['after-clay-a', tops.runEnd - h * 0.35], ['after-clay-b', tops.runEnd + h * 0.3],
      ['rise-sky-a', tops.s - h * 0.7], ['rise-sky-b', tops.s - h * 0.3], ['sky-top', tops.s],
      ['sky-mid', tops.s + h * 0.2], ['sky-held', tops.s + h * 0.5], ['sky-bleed-a', tops.s + h * 0.85], ['sky-bleed', tops.s + h * 1.4], ['sky-after', tops.s + h * 2.1],
      ['rise-moss-a', tops.m - h * 0.6], ['rise-moss-b', tops.m - h * 0.2], ['moss-top', tops.m], ['moss-b', tops.m + h * 0.3], ['moss-after', tops.m + h * 1.05],
      ['logos', tops.a - h * .8], ['approach', tops.a - h * .1], ['approach-b', tops.a + h * .75], ['how', tops.a + h * 1.3], ['how-b', tops.a + h * 1.75], ['how-c', tops.a + h * 2.2],
      ['projects', tops.p - h * .1], ['projects-b', tops.p + h * .75], ['arcade', tops.p + h * 1.45], ['arcade-foot', tops.t - h * .9],
      ['trust', tops.t], ['trust-b', tops.t + h * .9], ['trust-c', tops.t + h * 1.8], ['enquiry', tops.e - h * .1], ['end', tops.H - h],
    ];
    for (const [label, y] of stops) { await wheelTo(Math.max(0, Math.min(tops.H - h, y))); await shot(label); }
  }
  // Overview sheet
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jpg')).sort();
  const cols = w < h ? 9 : 5, tw = w < h ? 210 : 380;
  const sheet = await browser.newPage({ viewport: { width: cols * (tw + 6), height: 800 } });
  await sheet.setContent(`<style>body{margin:0;background:#222;font:11px sans-serif;color:#eee;display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:6px}figure{margin:0}img{width:100%;display:block}figcaption{padding:2px}</style>` +
    files.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(dir, f)).toString('base64')}"><figcaption>${f}</figcaption></figure>`).join(''));
  await sheet.waitForTimeout(300);
  await sheet.screenshot({ path: path.join(here, `scrub/v3/_sheet-${tag}.jpg`), fullPage: true, type: 'jpeg', quality: 76 });
  await sheet.close();
  console.log(tag, 'frames', files.length, 'H', tops.H, 'errors', errs.length ? errs.slice(0, 5) : 'none');
  await ctx.close();
}
await browser.close();
