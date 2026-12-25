// Final round checks: Service scope title and order, caption gap, programme breakpoint.
import { launchBrowser } from '../../../engine/tools/launch.js';
const U = 'http://localhost:3460/';
const browser = await launchBrowser();
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage(); await p.goto(U, { waitUntil: 'load' }); await p.waitForTimeout(1000);
  console.log('fallback', await p.evaluate(() => { const a = document.querySelector('#act-2'); const r = (s) => Math.round(a.querySelector(s).getBoundingClientRect().top); return { title: a.querySelector('.asb-marks-title').textContent, order: [...a.children].map((c) => c.className.split(' ')[0]), capY: r('.asb-cap'), copyY: r('.asb-copy'), marksY: r('.asb-marks'), oldTitle: document.body.innerText.toLowerCase().includes('what we check'), caption: a.querySelector('figcaption').innerText.replace(/\s+/g, ' ').trim() }; }));
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage(); await p.goto(U, { waitUntil: 'load' }); await p.waitForTimeout(3000);
  console.log('caption', await p.evaluate(async () => { const out = {}; for (const q of [0.33, 0.52, 0.63]) { window.scrollTo({ top: q * 3 * 900, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 500)); const s = document.querySelector('.asb-fig2 .asb-state'); out[q] = [getComputedStyle(s).display, Math.round(s.getBoundingClientRect().width)]; } return out; }));
  await ctx.close();
}
for (const w of [820, 1099, 1100, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage(); await p.goto(U, { waitUntil: 'load' }); await p.waitForTimeout(800);
  console.log('prog', w, await p.evaluate(() => getComputedStyle(document.querySelector('.prog')).display));
  await ctx.close();
}
await browser.close();
