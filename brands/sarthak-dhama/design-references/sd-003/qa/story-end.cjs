// Story Time: autoplay progression, end-hold → return to the room, reopen restarts, reduced-motion alternative, TV film end.
const { chromium } = require('playwright');
const URL = process.env.URL || 'http://127.0.0.1:4532/';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = []; page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(URL, { waitUntil: 'load' }); await page.waitForTimeout(2000);
  await page.$eval('button.door.mug', (b) => b.click()); await page.waitForTimeout(2500);
  const st = () => page.evaluate(() => { const v = document.querySelector('#story video, section.story video'); return { cls: document.querySelector('section.story')?.className, hash: location.hash, t: v?.currentTime, paused: v?.paused, dur: v?.duration, muted: v?.muted, inline: v?.playsInline, controls: v?.controls, src: v?.currentSrc?.split('/').pop() }; });
  const a = await st(); await page.waitForTimeout(1500); const b = await st(); console.log('story autoplay', a, '→ t', b.t);
  // jump to the end: expect the hold, then the room (wait for the file to buffer first: the local test server has no Range support)
  await page.evaluate(() => { const v = document.querySelector('section.story video'); v.currentTime = v.duration - 0.6; });
  await page.waitForTimeout(1200); console.log('near end', await st());
  await page.waitForTimeout(3200); console.log('after end', await st(), 'body', await page.evaluate(() => document.body.className));
  // reopen restarts from 0
  await page.$eval('button.door.mug', (b) => b.click()); await page.waitForTimeout(2000); const c = await st(); console.log('reopen', { t: c.t, paused: c.paused, hash: c.hash });
  await page.keyboard.press('Escape'); await page.waitForTimeout(800); console.log('esc', await st());
  // TV film: autoplay, jump near the end, expect the idle loop back
  await page.$eval('button.door.tv', (b) => b.click()); await page.waitForTimeout(2500);
  const tv = () => page.evaluate(() => { const f = document.querySelector('#room video.film'), i = document.querySelector('#room video.idle'); return { room: document.getElementById('room').className, hash: location.hash, film: f && { t: f.currentTime, paused: f.paused, src: f.currentSrc.split('/').pop() }, idle: i && { paused: i.paused, t: i.currentTime } }; });
  console.log('tv', await tv()); await page.evaluate(() => { const f = document.querySelector('#room video.film'); f.currentTime = f.duration - 0.6; }); await page.waitForTimeout(3500); console.log('tv after end', await tv());
  await page.keyboard.press('Escape'); await page.waitForTimeout(600);
  // reduced motion: the mug offers Play + the written story instead of autoplay
  const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); const p2 = await ctx2.newPage();
  await p2.goto(URL, { waitUntil: 'load' }); await p2.waitForTimeout(2000); await p2.$eval('button.door.mug', (b) => b.click()); await p2.waitForTimeout(1500);
  console.log('reduced motion', await p2.evaluate(() => { const s = document.querySelector('section.story'); const v = s.querySelector('video'); const alt = s.querySelector('.alt'); return { cls: s.className, paused: v.paused, alt: alt && getComputedStyle(alt).display !== 'none', altText: alt?.textContent.slice(0, 80), buttons: [...s.querySelectorAll('button')].map((b) => b.textContent.trim()) }; }));
  // phone (390): playsInline + autoplay
  const ctx3 = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); const p3 = await ctx3.newPage();
  await p3.goto(URL, { waitUntil: 'load' }); await p3.waitForTimeout(2000); await p3.$eval('button.door.mug', (b) => b.click()); await p3.waitForTimeout(2500);
  console.log('phone story', await p3.evaluate(() => { const v = document.querySelector('section.story video'); return { t: v.currentTime, paused: v.paused, inline: v.playsInline, muted: v.muted, src: v.currentSrc.split('/').pop(), w: innerWidth }; }));
  console.log('errors', errors);
  await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
