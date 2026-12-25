// Fix round 1 checks: luminance, contrast, footer scope, fallback caption, films, stage header.
import { launchBrowser } from '../../../engine/tools/launch.js';
const U = 'http://localhost:3460';
const browser = await launchBrowser();
const log = (k, v) => console.log(k.padEnd(36), typeof v === 'string' ? v : JSON.stringify(v));
const lum = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
log('muted on warm paper', ratio('#5f5a54', '#efe9e0'));
log('lane link on warm paper', ratio('#006a57', '#efe9e0'));
log('ink on warm paper', ratio('#0a0a0a', '#efe9e0'));

const mean = (page, b64) => page.evaluate(async (s) => { const i = new Image(); await new Promise((r) => { i.onload = r; i.src = 'data:image/jpeg;base64,' + s; }); const c = document.createElement('canvas'); c.width = 96; c.height = Math.round(96 * i.height / i.width); const x = c.getContext('2d'); x.drawImage(i, 0, 0, c.width, c.height); const d = x.getImageData(0, 0, c.width, c.height).data; let t = 0; for (let n = 0; n < d.length; n += 4) t += 0.2126 * d[n] + 0.7152 * d[n + 1] + 0.0722 * d[n + 2]; return Math.round(t / (d.length / 4)); }, b64.toString('base64'));

// Luminance
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage(); await p.goto(U + '/', { waitUntil: 'load' }); await p.waitForTimeout(3000);
  const stage = [];
  for (const sel of ['.asb-fig1', '.asb-fig2']) { await p.evaluate((v) => window.scrollTo({ top: v * 3 * 900, behavior: 'instant' }), sel === '.asb-fig1' ? 0.325 : 0.52); await p.waitForTimeout(800); stage.push(await mean(p, await p.screenshot({ type: 'jpeg', quality: 80, clip: { x: 300, y: 100, width: 1140, height: 560 } }))); }
  log('stage plate means (.325, .52)', stage);
  const rails = await p.$$('.rail');
  const out = [];
  for (const r of rails) {
    await r.scrollIntoViewIfNeeded(); await p.waitForTimeout(1600);
    const tiles = await r.$$('.tile');
    for (const t of tiles) {
      const media = await t.$('.tile-media'); await t.evaluate((e) => { e.classList.add('is-in'); e.parentElement.scrollLeft = e.offsetLeft - 80; }); await p.waitForTimeout(1500);
      await p.mouse.move(2, 2);
      out.push(await mean(p, await media.screenshot({ type: 'jpeg', quality: 80 })));
    }
  }
  log('rail tile means', out);
  log('rail mean / max', [Math.round(out.reduce((a, b) => a + b, 0) / out.length), Math.max(...out)]);
  // white scan
  log('white section backgrounds', await p.evaluate(() => [...document.querySelectorAll('main section, footer')].map((s) => (s.id || s.tagName) + ':' + getComputedStyle(s).backgroundColor)));
  await ctx.close();
}
// Footer scope
for (const path of ['/', '/design-pm', '/sustainability', '/about']) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage(); await p.goto(U + path, { waitUntil: 'load' }); await p.waitForTimeout(600);
  log('footer ' + path, await p.$eval('footer.border-t', (f) => ({ cls: f.className, ai: /AI-native/.test(f.innerText), tagAI: /Project Management · AI/i.test(f.innerText), next: /design what.s next/.test(f.innerText) })));
  await ctx.close();
}
// Fallback caption
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage(); await p.goto(U + '/', { waitUntil: 'load' }); await p.waitForTimeout(1200);
  log('fallback act 2', await p.evaluate(() => { const c = document.querySelector('.asb-fig2 figcaption'); return { caption: c.innerText.replace(/\s+/g, ' ').trim(), split: getComputedStyle(document.querySelector('.asb-split')).display, line: getComputedStyle(document.querySelector('.asb-splitline')).display, marksInFigure: !!document.querySelector('figure .asb-marks') }; }));
  await ctx.close();
}
// Live caption states and header on stage
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage(); await p.goto(U + '/', { waitUntil: 'load' }); await p.waitForTimeout(3000);
  const state = await p.evaluate(async () => { const out = {}; for (const q of [0.33, 0.39, 0.52, 0.6, 0.63, 0.65]) { window.scrollTo({ top: q * 3 * 900, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 500)); const f = document.querySelector('.asb-fig2'); out[q] = [f.classList.contains('is-hold') ? 'hold' : '', f.classList.contains('is-built') ? 'Built' : '', getComputedStyle(document.documentElement.querySelector('.asb-state-r')).opacity].join('|'); } return out; });
  log('caption states', state);
  const hdr = await p.evaluate(async () => { const out = {}; for (const [k, y] of [['stage', 600], ['sheet', 3900]]) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 500)); window.scrollTo({ top: y - 40, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 900)); out[k] = [document.documentElement.classList.contains('asb-on-stage'), getComputedStyle(document.querySelector('header.fixed')).backgroundColor]; } return out; });
  log('header', hdr);
  await ctx.close();
}
// Films and lead wipe on phone
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const p = await ctx.newPage(); const mp4 = []; p.on('request', (r) => { if (/\.mp4/.test(r.url())) mp4.push(r.url().split('/').pop()); });
  await p.goto(U + '/', { waitUntil: 'load' }); await p.waitForTimeout(2500);
  log('mp4 before play', mp4.length);
  log('film count', await p.$$eval('.tile--film', (t) => t.map((e) => e.innerText.replace(/\s+/g, ' '))));
  const lead = await p.$('.tile--lead'); await lead.scrollIntoViewIfNeeded(); await p.waitForTimeout(600);
  log('lead 100vw / wipe mid', await p.evaluate(() => { const m = document.querySelector('.tile--lead .tile-media').getBoundingClientRect(); return [Math.round(m.left), Math.round(m.width), document.querySelector('.tile--lead').classList.contains('is-in')]; }));
  const btn = await p.$('.tile--film:last-child .tile-play'); await btn.evaluate((b) => b.closest('.tile').parentElement.scrollLeft = 9999); await btn.scrollIntoViewIfNeeded(); await p.waitForTimeout(400); await btn.tap(); await p.waitForTimeout(1500);
  log('after tap', { mp4, label: await btn.getAttribute('aria-label'), t: await p.$eval('.tile--film:last-child video', (v) => v.currentTime > 0) });
  log('body text scan', await p.evaluate(() => { const t = document.body.innerText; return Object.fromEntries(['Delfino', 'Los Angeles', 'hundreds', 'esidential', 'AI-native', 'Hessa', 'Saars', 'Recently delivered', '(32)', ' AI'].map((w) => [w, t.split(w).length - 1])); }));
  await ctx.close();
}
await browser.close();
