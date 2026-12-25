// Owner gate (a), from screenshots: on-screen L mean and p95 of every feature image at rest, at 1440 and 390.
// Rec. 709 luma on sRGB values, downsampled to 720 wide, the same reading as the research.
// Also checks: phone CTAs against MobileCta, hero at 390x657, client navigation, other routes' footers, cursor crop.
// node clients/artilect/audit/measure-v2.mjs [port]
import path from 'node:path';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { launchBrowser } from '../../../engine/tools/launch.js';

const here = path.dirname(new URL(import.meta.url).pathname);
const port = process.argv[2] || '3460';
const base = `http://localhost:${port}`;
const out = path.join(here, 'scrub', 'v2', 'measure');
fs.mkdirSync(out, { recursive: true });
const views = {
  1440: { viewport: { width: 1440, height: 900 } },
  1920: { viewport: { width: 1920, height: 1080 } },
  390: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
};
const browser = await launchBrowser();
const crops = [];

for (const [name, cfg] of Object.entries(views)) {
  const ctx = await browser.newContext(cfg);
  const page = await ctx.newPage();
  await page.goto(`${base}/`, { waitUntil: 'load' });
  await page.waitForTimeout(3000);
  const n = await page.evaluate(() => document.querySelectorAll('.hp-lead, .hp-settle').length);
  for (let i = 0; i < n; i++) {
    const r = await page.evaluate(async (i) => {
      const box = document.querySelectorAll('.hp-lead, .hp-settle')[i];
      const v = innerHeight;
      const top = box.getBoundingClientRect().top + scrollY;
      const y = top - Math.max(0, (v - box.offsetHeight) / 2);
      window.scrollTo({ top: y - 30, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 100));
      window.scrollTo({ top: y, behavior: 'instant' }); // scrolling down: header hides
      await new Promise((r) => setTimeout(r, 1000));
      const img = box.querySelector('img');
      if (img.decode) await img.decode().catch(() => {});
      const frame = box.querySelector('.hp-lead__frame') || box;
      const b = frame.getBoundingClientRect();
      const cta = document.querySelector('.fixed.bottom-0');
      const header = document.querySelector('header.fixed');
      const hb = header.getBoundingClientRect();
      const ctaTop = cta && getComputedStyle(cta).display !== 'none' && cta.getBoundingClientRect().top < v ? cta.getBoundingClientRect().top : v;
      const bmp = await createImageBitmap(await (await fetch(img.currentSrc)).blob());
      const naturalAR = bmp.width / bmp.height;
      return { served: bmp.width, shownW: Math.round(Math.max(img.clientWidth, img.clientHeight * naturalAR)), x: b.left, y: Math.max(b.top, hb.bottom > 0 ? hb.bottom : 0), w: b.width, h: Math.min(b.bottom, ctaTop) - Math.max(b.top, hb.bottom > 0 ? hb.bottom : 0), name: decodeURIComponent(img.currentSrc).match(/v2\/([a-z-]+)/)?.[1] || img.src, frameH: b.height, frameW: b.width, picScale: getComputedStyle(frame.querySelector('.hp-pic')).scale, nat: img.naturalWidth };
    }, i);
    const file = path.join(out, `${name}-${r.name}.png`);
    await page.waitForTimeout(300);
    await page.screenshot({ path: file });
    crops.push({ view: name, file, ...r, dpr: cfg.deviceScaleFactor || 1 });
    const dev = r.shownW * (cfg.deviceScaleFactor || 1);
    console.log(`served ${name} ${r.name}: ${r.served} px wide, painted ${dev} device px, upscale ${(dev / r.served).toFixed(2)}x, over-serve ${(r.served / dev).toFixed(2)}x`);
  }
  await ctx.close();
}
const py = `
import json,sys
from PIL import Image
rows=[]
for c in json.load(sys.stdin):
    d=c['dpr']
    im=Image.open(c['file']).convert('RGB').crop((int(c['x']*d),int(c['y']*d),int((c['x']+c['w'])*d),int((c['y']+c['h'])*d)))
    if im.width!=720: im=im.resize((720,round(im.height*720/im.width)),Image.LANCZOS)
    px=im.get_flattened_data()
    L=sorted((.2126*p[0]+.7152*p[1]+.0722*p[2])/255 for p in px)
    rows.append((c['view'],c['name'],round(c['w']),round(c['frameH']),round(c['h']),c['picScale'],round(sum(L)/len(L),3),round(L[int(.95*len(L))],3)))
for r in rows: print(r)
ok=all(r[6]>=.38 and r[7]>=.73 for r in rows); print('GATE', 'PASS' if ok else 'FAIL', 'min L',min(r[6] for r in rows),'min p95',min(r[7] for r in rows))
`;
console.log(execFileSync('python3', ['-c', py], { input: JSON.stringify(crops) }).toString());

// Phone: every CTA can sit clear of MobileCta, tap sizes, overflow
{
  const ctx = await browser.newContext(views[390]);
  const page = await ctx.newPage();
  await page.goto(`${base}/`, { waitUntil: 'load' });
  await page.waitForTimeout(3000);
  const r = await page.evaluate(async () => {
    const res = [];
    for (const el of document.querySelectorAll('.hp .hp-cta, .hp-enquiry__button, .hp-enquiry__details a, .hp-hero-services a, .hp-approach__close a')) {
      el.scrollIntoView({ block: 'end', behavior: 'instant' }); // worst case: flush with the bottom edge
      await new Promise((r) => setTimeout(r, 120));
      const b = el.getBoundingClientRect();
      const bar = document.querySelector('.fixed.bottom-0').getBoundingClientRect();
      const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
      res.push({ t: el.textContent.trim().slice(0, 28), h: Math.round(b.height), clearBottom: Math.round(bar.top - b.bottom), hit: !!hit && (el === hit || el.contains(hit)) });
    }
    return { res, barH: Math.round(document.querySelector('.fixed.bottom-0').getBoundingClientRect().height), overflow: document.documentElement.scrollWidth - innerWidth };
  });
  console.log(JSON.stringify(r));
  await ctx.close();
}

// Hero fits with no scroll on a short phone and at 360
for (const [w, h] of [[390, 657], [360, 640], [844, 390], [1440, 900]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 1000, hasTouch: w < 1000 });
  const page = await ctx.newPage();
  await page.goto(`${base}/`, { waitUntil: 'load' });
  await page.waitForTimeout(3500);
  const r = await page.evaluate(() => {
    const row = document.querySelector('.hp-hero-services').getBoundingClientRect();
    const cta = [...document.querySelectorAll('.hp-hero a')].filter((a) => a.closest('.z-10'));
    const h1 = document.querySelector('.hp-hero h1').getBoundingClientRect();
    const logo = document.querySelector('header.fixed').getBoundingClientRect();
    return { rowTop: Math.round(row.top), rowBottom: Math.round(row.bottom), vh: innerHeight, ctasBottom: Math.round(Math.max(...cta.map((a) => a.getBoundingClientRect().bottom))), h1Top: Math.round(h1.top), headerBottom: Math.round(logo.bottom), linkW: [...document.querySelectorAll('.hp-hero-services a')].map((a) => Math.round(a.getBoundingClientRect().width)), sum: Math.round(document.querySelector('.hp-hero-services ul').scrollWidth), avail: Math.round(document.querySelector('.hp-hero-services ul').clientWidth) };
  });
  console.log(`hero ${w}x${h}`, JSON.stringify(r));
  await page.screenshot({ path: path.join(out, `hero-${w}x${h}.jpg`), type: 'jpeg', quality: 80 });
  await ctx.close();
}

// Cursor over a room, on paper, on the dark band
{
  const ctx = await browser.newContext(views[1440]);
  const page = await ctx.newPage();
  await page.goto(`${base}/`, { waitUntil: 'load' });
  await page.waitForTimeout(3000);
  await page.evaluate(() => { const b = document.querySelector('#interior-design .hp-lead'); window.scrollTo({ top: b.getBoundingClientRect().top + scrollY - 45, behavior: 'instant' }); });
  await page.waitForTimeout(800);
  await page.mouse.move(500, 400); await page.waitForTimeout(100); await page.mouse.move(720, 450);
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(out, 'cursor-room.png'), clip: { x: 520, y: 300, width: 400, height: 300 } });
  await ctx.close();
}

// Client navigation away and back; other routes untouched
{
  const ctx = await browser.newContext(views[1440]);
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(`${base}/`, { waitUntil: 'load' });
  await page.waitForTimeout(3000);
  const state = () => page.evaluate(() => ({ path: location.pathname, html: document.documentElement.className.split(' ').filter((c) => c.startsWith('hp')), start: document.documentElement.style.getPropertyValue('--hp-start'), paper: getComputedStyle(document.body).getPropertyValue('--color-paper').trim(), bg: getComputedStyle(document.body).backgroundColor, footer: document.querySelector('footer')?.className }));
  console.log(JSON.stringify(await state()));
  await page.click('.hp-hero-services a[href="/interior-design"]');
  await page.waitForURL('**/interior-design'); await page.waitForTimeout(3500);
  console.log(JSON.stringify(await state()));
  await page.goBack(); await page.waitForTimeout(3500);
  console.log(JSON.stringify(await state()));
  for (const route of ['/interior-design', '/design-pm', '/sustainability']) {
    await page.goto(base + route, { waitUntil: 'load' });
    await page.waitForTimeout(2500);
    const s = await state();
    const h = await page.evaluate(() => ({ text: document.querySelector('footer').innerText.replace(/\s+/g, ' ').slice(0, 200), main: document.querySelector('main').innerText.length }));
    console.log(route, JSON.stringify({ ...s, ...h }));
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(out, `route${route.replace('/', '-')}.jpg`), type: 'jpeg', quality: 75 });
  }
  console.log('errors', errs);
  await ctx.close();
}
await browser.close();
