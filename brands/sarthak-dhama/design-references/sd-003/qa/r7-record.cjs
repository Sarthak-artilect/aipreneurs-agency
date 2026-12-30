// Round-7 recordings, one context at a time (Node 26: cap close(), exit explicitly):
// discovery (fresh visitor, no mouse) · the agency frame scrolling in the room and in the expanded view · Off the Clock ·
// console startup + game selection · Midnight Run gameplay (scripted steering, pause, crash, replay) · Story Time with cues (first 40 s).
// URL=<site> OUT=<dir> [PHONE=1] [ONLY=name] node r7-record.cjs
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.URL || 'http://localhost:4179/', OUT = process.env.OUT || '/tmp/r7rec', PHONE = !!process.env.PHONE, ONLY = process.env.ONLY;
fs.mkdirSync(OUT, { recursive: true });
const vp = PHONE ? { width: 390, height: 844 } : { width: 1440, height: 900 };
const run = async (b, name, steps) => {
  if (ONLY && ONLY !== name) return;
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: PHONE, hasTouch: PHONE, recordVideo: { dir: path.join(OUT, 'raw'), size: vp } });
  const p = await ctx.newPage(); await p.goto(URL_, { waitUntil: 'load' });
  for (const s of steps) await s(p);
  const v = p.video(); await ctx.close(); fs.renameSync(await v.path(), path.join(OUT, `${name}${PHONE ? '-phone' : ''}.webm`)); console.log('recorded', name);
};
const wait = (ms) => (p) => p.waitForTimeout(ms);
const ev = (fn, arg) => (p) => p.evaluate(fn, arg);
const key = (k) => (p) => p.keyboard.press(k);
const tapCenter = (sel) => async (p) => { const r = await p.locator(sel).boundingBox(); if (PHONE) await p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); else await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); };
const steer = (side) => ev((k) => { const g = window.__sd.arcade.game(); if (!g) return; g.setKey('left', k === 'left'); g.setKey('right', k === 'right'); g.setKey('boost', k === 'boost'); }, side);
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  // 1. discovery: a first visitor who touches nothing for 32 s
  await run(b, 'discovery', [wait(32000)]);
  // 2. the agency frame: close-up on frame 4 while the walkthrough rolls (50 s), then the expanded view and the live-site frame
  await run(b, 'agency-frame', [wait(1200), ev((id) => window.__sd.frame(id, 0.5), PHONE ? 'frames' : 'frame4'), wait(50000), ev(() => (location.hash = '#gallery/agency')), wait(9000),
    ev(() => document.querySelector('#gallery .siteacts button')?.click()), wait(6000), key('Escape'), wait(700), key('Escape'), wait(1500)]);
  // 3. Off the Clock: beanbag → lounge → music on → a look → Story tile
  await run(b, 'off-the-clock', [wait(1200), tapCenter('#doors .door.beanbag'), wait(2500), tapCenter('#lounge .tile.music'), wait(4000), tapCenter('#lounge .tile.music'), wait(1200), tapCenter('#lounge .tile.story'), wait(5000), key('Escape'), wait(1500)]);
  // 4. console startup + game selection: TV → boot → menu → arrow across → Watch Cinematic a moment → back → Play Game → title
  await run(b, 'console', [wait(1200), tapCenter('#doors .door.ps5'), (p) => p.mouse.move(5, 5), wait(4200), ...(PHONE ? [] : [key('ArrowRight'), wait(900), key('ArrowLeft'), wait(900)]),
    PHONE ? tapCenter('#arcade .atile.film') : (p) => p.keyboard.press('ArrowRight').then(() => p.keyboard.press('Enter')), wait(6000), key('Escape'), wait(1500),
    PHONE ? tapCenter('#arcade .atile.game') : (p) => p.keyboard.press('ArrowLeft').then(() => p.keyboard.press('Enter')), wait(3000)]);
  // 5. gameplay: straight into the game, 40 s of scripted driving, a pause, a crash, replay
  await run(b, 'midnight-run', [ev(() => (location.hash = '#arcade/midnight-run')), wait(4500), PHONE ? tapCenter('#arcade .ghost canvas') : key('Enter'), wait(2500),
    // 40 s of driving: a gentle lane change now and then, a boost, and a restart whenever the run ends (the recording shows driving, not a frozen game-over)
    ...Array.from({ length: 50 }, (_, i) => [async (p) => { const st = await p.evaluate(() => window.__sd.arcade.game()?.state()); if (st === 'over') { await p.waitForTimeout(1200); if (PHONE) { const r = await p.locator('#arcade .ghost canvas').boundingBox(); await p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); } else await p.keyboard.press('Enter'); } else await steer(['none', 'none', 'left', 'none', 'none', 'right', 'none', 'boost'][i % 8])(p); }, wait(800)]).flat(),
    steer('none'), PHONE ? tapCenter('#arcade .gpause') : key('KeyP'), wait(2000), PHONE ? tapCenter('#arcade .gpause') : key('KeyP'), wait(4000),
    ev(() => window.__sd.arcade.game()?.crashNow()), wait(3500), PHONE ? tapCenter('#arcade .ghost canvas') : key('Enter'), wait(5000),
    PHONE ? tapCenter('#arcade .gback') : (p) => p.keyboard.press('Escape').then(() => p.waitForTimeout(300)).then(() => p.keyboard.press('Escape')), wait(1500), PHONE ? tapCenter('#arcade .aback') : key('Escape'), wait(1800)]);
  // 6. Story Time with the cues: the first 40 s, a light switch in the middle
  await run(b, 'story-cues', [wait(1000), tapCenter('#doors .door.mug'), wait(20000), ev(() => window.__sd.lights(true)), wait(10000), ev(() => window.__sd.lights(false)), wait(10000), key('Escape'), wait(1200)]);
  await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
