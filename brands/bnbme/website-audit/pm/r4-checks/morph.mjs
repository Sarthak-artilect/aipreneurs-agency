// B12: the card-to-home morph. Frames at 25, 50 and 75 % (the view-transition animations paused and seeked), forward and Back, 390 and 1440, for 17219 (3:2), 5f300 (4:3) and c6fbb.
import { serve, launchBrowser, SHOTS } from './lib.mjs';
import sharp from 'sharp';
import fs from 'node:fs';
fs.mkdirSync(SHOTS, { recursive: true });
const cases = (process.env.CASES ? JSON.parse(process.env.CASES) : [['17219', ''], ['5f300', ''], ['c6fbb', 'palm-jumeirah']]);
const s = await serve(); const b = await launchBrowser();
const INIT = () => {
  addEventListener('pagereveal', (e) => { const v = e.viewTransition; if (!v) return; window.__vt = 'on'; v.ready.then(() => { const an = document.getAnimations().filter((a) => String(a.effect?.pseudoElement || '').includes('view-transition')); an.forEach((a) => a.pause()); window.__anims = an; window.__vt = `ready ${an.length}`; }).catch(() => { window.__vt = 'skipped'; }); });
};
const seek = (page, f) => page.evaluate((f) => { (window.__anims || []).forEach((a) => { const t = a.effect.getComputedTiming().endTime; a.currentTime = f * t; }); return (window.__anims || []).length; }, f);
try {
  for (const [w, h] of [[390, 844], [1440, 900]]) {
    for (const [hd, area] of cases) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768, deviceScaleFactor: w < 768 ? 2 : 1, timezoneId: 'Asia/Dubai' });
      const page = await ctx.newPage();
      await page.addInitScript(INIT);
      await page.goto(s.base + '/stays/dubai/' + (area ? `?area=${area}` : ''), { waitUntil: 'networkidle' });
      await page.waitForTimeout(1500);
      await page.addStyleTag({ content: '[data-consent]{display:none!important}' });
      await page.evaluate((hd) => { const c = document.querySelector(`[data-card][data-handle$="-${hd}"]`); c.scrollIntoView({ block: 'center' }); }, hd);
      await page.waitForTimeout(400);
      const box = await page.evaluate((hd) => { const r = document.querySelector(`[data-card][data-handle$="-${hd}"] .card__photo`).getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }, hd);
      const href = await page.evaluate((hd) => document.querySelector(`[data-card][data-handle$="-${hd}"] a`).href, hd);
      const tag = `${hd}-${w}`;
      const frames = [];
      // forward
      const nav = page.waitForURL((u) => u.pathname.includes(hd), { waitUntil: 'commit' });
      await page.evaluate((hd) => { const a = document.querySelector(`[data-card][data-handle$="-${hd}"] a`); a.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); a.click(); }, hd);
      await nav;
      await page.waitForLoadState('load'); await page.waitForTimeout(300);
      await page.waitForFunction(() => window.__vt && String(window.__vt).startsWith('ready'), null, { timeout: 8000 }).catch(() => {});
      const status = await page.evaluate(() => window.__vt || 'no transition');
      for (const f of [0.25, 0.5, 0.75]) { const n = await seek(page, f); await page.waitForTimeout(80); frames.push(await page.screenshot()); }
      // let it finish, then Back
      await page.evaluate(() => (window.__anims || []).forEach((a) => a.finish?.())); await page.waitForTimeout(800);
      const back = [];
      await page.goBack({ waitUntil: 'commit' }).catch(() => {});
      await page.waitForTimeout(600);
      const bstatus = await page.evaluate(() => window.__vt || 'none');
      for (const f of [0.25, 0.5, 0.75]) { await seek(page, f); await page.waitForTimeout(80); back.push(await page.screenshot()); }
      await page.evaluate(() => (window.__anims || []).forEach((a) => a.finish?.()));
      const row = async (arr, name) => { const W = (w < 768 ? w * 2 : w), H = (w < 768 ? h * 2 : h); const comp = await Promise.all(arr.map((x) => sharp(x).resize({ width: Math.round(W / (w < 768 ? 2 : 2)) }).png().toBuffer())); const m = await sharp(comp[0]).metadata(); await sharp({ create: { width: m.width * 3 + 12, height: m.height, channels: 3, background: '#777' } }).composite(comp.map((c, i) => ({ input: c, left: i * (m.width + 6), top: 0 }))).png().toFile(`${SHOTS}/morph-${name}.png`); };
      await row(frames, `${tag}-forward`); await row(back, `${tag}-back`);
      console.log(`${w}x${h} ${hd}: forward transition ${status}; back ${bstatus}; card photo ${Math.round(box.w)}x${Math.round(box.h)}`);
      await ctx.close();
    }
  }
} finally { await b.close(); await s.close(); }
