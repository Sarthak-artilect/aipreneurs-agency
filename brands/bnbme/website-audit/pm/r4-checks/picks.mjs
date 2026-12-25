// B16: area picks. All 14 (timeline), a fast double pick, a slow image, the calm check (nothing moves 1.2 s after the last input). Usage: node picks.mjs [WxH]
import { serve, launchBrowser, open, SHOTS } from './lib.mjs';
import fs from 'node:fs';
fs.mkdirSync(SHOTS, { recursive: true });
const [W, H] = (process.argv[2] || '390x844').split('x').map(Number);
const slugs = ['downtown', 'palm-jumeirah', 'dubai-marina', 'business-bay', 'jumeirah-village-circle', 'jumeirah-lake-towers', 'the-greens', 'al-badia-hillside', 'al-barsha-south', 'dubai-creek-harbour', 'dubai-maritime-city', 'dubai-production-city', 'dubai-sport-city', 'jumeirah-beach-residence'];
const s = await serve(); const b = await launchBrowser();
const sample = (page) => page.evaluate(() => { const p = document.querySelector('.coll-window__panel--l'), w = document.querySelector('[data-h1-word]'); const m = getComputedStyle(p).transform; return { sc: m === 'none' ? 0 : Number(m.match(/matrix\(([^,]+)/)[1]), op: Number(getComputedStyle(w).opacity), word: w.textContent, an: document.getAnimations().length, pic: document.querySelector('[data-view] picture img')?.currentSrc.split('/').pop() }; });
try {
  const { ctx, page } = await open(b, s.base, '/stays/dubai/', W, H);
  await page.waitForTimeout(2200);
  // all 14
  const durs = []; let calmBad = 0;
  for (const sl of slugs) {
    await page.evaluate((x) => { scrollTo(0, 0); window.__t0 = performance.now(); document.querySelector(`a[data-area="${x}"]`).click(); }, sl);
    const tl = [];
    for (let i = 0; i < 26; i++) { tl.push({ t: i * 50, ...(await sample(page)) }); await page.waitForTimeout(50); }
    const settled = tl.find((x, i) => i > 3 && x.an === 0 && tl.slice(i).every((y) => y.an === 0));
    const changedWord = tl.find((x) => x.word !== tl[0].word);
    durs.push([sl, settled ? settled.t : '>1300', changedWord ? changedWord.t : 'n/a', tl[tl.length - 1].word, tl[tl.length - 1].sc]);
    // calm: from 1.2 s after the click, 1.3 s of frames with no animation and a constant panel
    await page.waitForTimeout(250);
    const calm = []; for (let i = 0; i < 8; i++) { calm.push(await sample(page)); await page.waitForTimeout(150); }
    if (calm.some((c) => c.an || c.sc !== calm[0].sc)) calmBad++;
    await page.evaluate((x) => { document.querySelector(`a[data-area="${x}"]`).click(); }, sl); // clear
    await page.waitForTimeout(1400);
  }
  console.log(`${W}x${H} 14 picks (area, settled ms, word swapped at ms, final word, panel): ${durs.map((d) => d.join(' ')).join(' | ')}; frames with motion after 1.2 s: ${calmBad} of 14`);
  // peek frame during one pick
  await page.evaluate(() => { scrollTo(0, 0); document.querySelector('a[data-area="dubai-marina"]').click(); }); await page.waitForTimeout(90); await page.screenshot({ path: `${SHOTS}/pick-close-${W}.png` }); await page.waitForTimeout(450); await page.screenshot({ path: `${SHOTS}/pick-open-${W}.png` }); await page.waitForTimeout(900); await page.screenshot({ path: `${SHOTS}/pick-done-${W}.png` });
  await page.evaluate(() => document.querySelector('a[data-area="dubai-marina"]').click()); await page.waitForTimeout(1500);
  // fast double pick: palm then business-bay 110 ms later
  await page.evaluate(() => { document.querySelector('a[data-area="palm-jumeirah"]').click(); }); await page.waitForTimeout(110);
  await page.evaluate(() => { document.querySelector('a[data-area="business-bay"]').click(); }); await page.waitForTimeout(1600);
  const dbl = await sample(page); const veil = await page.evaluate(() => document.querySelector('.coll-window').style.getPropertyValue('--veil'));
  console.log(`fast double pick (palm, then business-bay 110 ms later): word "${dbl.word}" panel ${dbl.sc} anims ${dbl.an} view ${dbl.pic} veil ${veil}`);
  // third pick during the open
  await page.evaluate(() => { document.querySelector('a[data-area="business-bay"]').click(); }); await page.waitForTimeout(1300);
  await page.evaluate(() => { document.querySelector('a[data-area="downtown"]').click(); }); await page.waitForTimeout(450); // inside the open (close 200 + swap + open 520)
  await page.evaluate(() => { document.querySelector('a[data-area="the-greens"]').click(); }); await page.waitForTimeout(1800);
  const trip = await sample(page); console.log(`pick during the open (downtown, 450 ms later the-greens): word "${trip.word}" panel ${trip.sc} anims ${trip.an}`);
  await ctx.close();
  // slow image: the Marina view delayed 1.6 s
  const c2 = await b.newContext({ viewport: { width: W, height: H }, isMobile: W < 768, hasTouch: W < 768, deviceScaleFactor: W < 768 ? 2 : 1, timezoneId: 'Asia/Dubai' });
  const p2 = await c2.newPage();
  await p2.route(/6b2c8-5-(v780|v1170|w1280)/, async (r) => { await new Promise((d) => setTimeout(d, 1600)); r.continue(); });
  await p2.goto(s.base + '/stays/dubai/', { waitUntil: 'networkidle' }); await p2.waitForTimeout(2200);
  await p2.evaluate(() => { window.__t0 = performance.now(); document.querySelector('a[data-area="dubai-marina"]').click(); });
  const tl = []; for (let i = 0; i < 40; i++) { tl.push({ t: i * 50, ...(await sample(p2)) }); await p2.waitForTimeout(50); }
  const sw = tl.find((x) => x.word === 'Dubai Marina'); const done = tl.find((x, i) => i > 3 && tl.slice(i).every((y) => y.an === 0));
  console.log(`slow image (1.6 s): word swapped at ${sw ? sw.t : 'never'} ms, settled by ${done ? done.t : '>2000'} ms, image on screen at the end: ${tl[tl.length - 1].pic}`);
  await p2.screenshot({ path: `${SHOTS}/pick-slow-${W}.png` });
  await c2.close();
} finally { await b.close(); await s.close(); }
