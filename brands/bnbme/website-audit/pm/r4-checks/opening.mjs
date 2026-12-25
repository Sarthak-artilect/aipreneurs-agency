// B16: the opening (arrival) and the area-pick change. Usage: node opening.mjs
import { serve, launchBrowser, open, SHOTS } from './lib.mjs';
import fs from 'node:fs';
fs.mkdirSync(SHOTS, { recursive: true });
const s = await serve(); const b = await launchBrowser();
const R = (x) => Math.round(x * 100) / 100;
const probe = (page) => page.evaluate(() => { const p = document.querySelector('.coll-window__panel--l'), w = document.querySelector('[data-h1-word]'); const m = getComputedStyle(p).transform; return { html: document.documentElement.className, scale: m === 'none' ? 0 : Number(m.match(/matrix\(([^,]+)/)[1]), stretch: parseFloat(getComputedStyle(w).fontStretch), weight: getComputedStyle(w).fontWeight, op: getComputedStyle(w).opacity, anims: document.getAnimations().length, drawn: sessionStorage.getItem('bnbme:coll-drawn'), word: w.textContent }; });
try {
  // 1. first visit: record the start frame the moment the DOM is ready, then sample the play
  for (const [w, h] of [[390, 844], [1440, 900]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768, deviceScaleFactor: 2, timezoneId: 'Asia/Dubai' });
    const page = await ctx.newPage();
    await page.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { window.__first = { cls: document.documentElement.className, scale: (() => { const p = document.querySelector('.coll-window__panel--l'); const m = getComputedStyle(p).transform; return m === 'none' ? 0 : Number(m.match(/matrix\(([^,]+)/)[1]); })(), stretch: parseFloat(getComputedStyle(document.querySelector('[data-h1-word]')).fontStretch) }; }); });
    await page.goto(s.base + '/stays/dubai/', { waitUntil: 'commit' });
    await page.waitForFunction(() => window.__first);
    const first = await page.evaluate(() => window.__first);
    const t0 = Date.now(); const samples = [];
    await page.screenshot({ path: `${SHOTS}/opening-start-${w}.png` });
    for (let i = 0; i < 14; i++) { samples.push([Date.now() - t0, await probe(page)]); await page.waitForTimeout(100); if (i === 6) await page.screenshot({ path: `${SHOTS}/opening-mid-${w}.png` }); }
    await page.waitForTimeout(800);
    const end = await probe(page);
    await page.screenshot({ path: `${SHOTS}/opening-end-${w}.png` });
    console.log(`${w}: start frame (DOMContentLoaded) class "${first.cls}" panel scaleX ${R(first.scale)} word stretch ${first.stretch}; drawn flag after: ${end.drawn}; end: html "${end.html}" panel ${R(end.scale)} stretch ${end.stretch} weight ${end.weight} anims ${end.anims}`);
    console.log('  samples (ms, class, panel, stretch):', samples.filter((_, i) => i % 2 === 0).map(([t, p]) => `${t}ms ${p.html.includes('coll-draw') ? 'draw' : p.html.includes('coll-drawing') ? 'drawing' : '-'} ${R(p.scale)} ${R(p.stretch)}`).join(' | '));
    // 2. second visit in the session: reload (same sessionStorage)
    await page.reload({ waitUntil: 'commit' }); await page.waitForTimeout(100);
    const second = await probe(page);
    console.log(`  second visit (reload, same session): class "${second.html}" ${second.html.includes('coll-draw') ? 'PLAYS' : 'no opening'}`);
    // 3. ?area= link
    await page.evaluate(() => sessionStorage.clear());
    await page.goto(s.base + '/stays/dubai/?area=downtown', { waitUntil: 'commit' }); await page.waitForTimeout(100);
    const ar = await probe(page);
    console.log(`  ?area= link, fresh session: class "${ar.html}" ${ar.html.includes('coll-draw') ? 'PLAYS' : 'no opening'}`);
    // 4. after Back (to a home and back), fresh session key
    await page.evaluate(() => sessionStorage.clear());
    await page.goto(s.base + '/stays/dubai/', { waitUntil: 'load' });
    await page.evaluate(() => sessionStorage.removeItem('bnbme:coll-drawn'));
    await page.goto(s.base + '/', { waitUntil: 'load' });
    await page.goBack({ waitUntil: 'commit' }); await page.waitForTimeout(150);
    const back = await probe(page);
    console.log(`  after Back (key cleared, bfcache as the browser has it): class "${back.html}" ${back.html.includes('coll-draw') ? 'PLAYS' : 'no opening'}`);
    await ctx.close();
  }
  // 5. reduced motion
  { const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' }); const page = await ctx.newPage();
    await page.goto(s.base + '/stays/dubai/', { waitUntil: 'commit' }); await page.waitForTimeout(100);
    const r = await probe(page); await page.waitForTimeout(1500); const r2 = await probe(page);
    console.log(`reduced motion: class "${r.html}" panel ${R(r.scale)} stretch ${r.stretch}; later anims ${r2.anims}`);
    // area pick under reduced motion: change at once
    await page.evaluate(() => document.querySelector('a[data-area="downtown"]').click()); await page.waitForTimeout(150);
    const p3 = await probe(page); console.log(`  reduced pick: word "${p3.word}" panel ${R(p3.scale)} anims ${p3.anims}`);
    await ctx.close(); }
} finally { await b.close(); await s.close(); }
