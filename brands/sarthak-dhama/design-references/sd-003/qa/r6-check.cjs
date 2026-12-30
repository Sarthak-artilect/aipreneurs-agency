// SD-003 round 6 check: the PS5 and the console boot on the TV, the settle after the sequence, discovery hints and their interruption,
// the cleaned visitor copy, the new Rohit picture everywhere, the music control and its session memory, the room-v4 painting.
// URL=<site> OUT=<dir> [PHONE=1] node r6-check.cjs
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.URL || 'http://localhost:4179/', OUT = process.env.OUT || '/tmp/r6', PHONE = !!process.env.PHONE;
fs.mkdirSync(OUT, { recursive: true });
const R = []; const ok = (name, pass, info = '') => { R.push({ name, pass: !!pass, info }); console.log((pass ? 'PASS' : 'FAIL') + ' ' + name + (info ? ' · ' + info : '')); };
const BAD = /licensed stock|stock image|stock photograph|not a trip|not a personal photograph|capture of the|preview build|website capture|screenshot from|not a screenshot|no view counts|captured from/i;
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const mk = (extra = {}) => b.newContext(Object.assign(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 }, extra));
  let ctx = await mk(); let p = await ctx.newPage(); const errs = []; const wire = (pg) => { pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); }; wire(p);
  const shot = (n) => p.screenshot({ path: path.join(OUT, n + '.png') });
  const hinting = () => p.evaluate(() => window.__sd.hinting());
  const press = async (x, y) => { if (PHONE) await p.touchscreen.tap(x, y); else { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.up(); } };
  const t0 = Date.now();
  await p.goto(URL_, { waitUntil: 'load' });
  ok('room-v4 painting served (PS5 under the TV)', await p.evaluate(() => /\/img\/room-v4\//.test(document.getElementById('art').currentSrc)));
  ok('PS5 door present', await p.evaluate(() => !!document.querySelector('#doors .door.ps5')));
  // --- discovery hints
  await p.waitForTimeout(Math.max(0, 2700 - (Date.now() - t0)));
  const h1 = await hinting(); ok('a discovery hint shows about 2.5 s after the room appears', !!h1, String(h1)); await shot('01-hint-1');
  await p.waitForTimeout(3200); const h2 = await hinting(); ok('the hint moves on to the next object', h2 && h2 !== h1, `${h1} → ${h2}`); await shot('02-hint-2');
  ok('one hint at a time', await p.evaluate(() => document.querySelectorAll('#doors .hint').length === 1));
  ok('hint label inside the viewport', await p.evaluate(() => { const t = document.querySelector('#doors .hint .tag'); if (!t) return false; const r = t.getBoundingClientRect(); return r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && getComputedStyle(t).opacity === '1'; }));
  await press(40, 300); await p.waitForTimeout(350);
  ok('a press on the room stops the hints', !(await hinting()) && await p.evaluate(() => !document.querySelector('#doors .hint')));
  await p.waitForTimeout(3600); ok('hints stay off after that press', !(await hinting()));
  ok('no automatic camera move or opening during hints', await p.evaluate(() => !document.body.classList.contains('open') && !document.getElementById('room').classList.contains('zoomed')));
  // --- copy: nothing in the visitor-facing text talks about captures, stock or builds
  const texts = {};
  for (const h of ['#gallery', '#gallery/burj', '#gallery/agency', '#gallery/rohit-page', '#board', '#projects', '#projects/rohit-khatri-ai-content-production']) {
    await p.evaluate((x) => (location.hash = x), h); await p.waitForTimeout(900);
    texts[h] = await p.evaluate(() => [...document.querySelectorAll('.card.on, #os.on')].map((n) => n.innerText).join('\n'));
  }
  const caption = await p.evaluate(() => document.getElementById('how').innerText);
  const hits = Object.entries(texts).filter(([, t]) => BAD.test(t)).map(([k, t]) => k + ': ' + (t.match(BAD) || [])[0]);
  ok('no production commentary in the gallery, board, desktop and project copy', hits.length === 0 && !BAD.test(caption), hits.join(' | '));
  ok('caption line is the inviting one', /Make yourself at home/.test(caption), caption);
  ok('Dubai frame copy is short and personal', /working towards|next chapter/i.test(texts['#gallery/burj']) && !/stock|trip/i.test(texts['#gallery/burj']));
  ok('agency frame says what it does, no build notes', /agency I build with Rohit Khatri/.test(texts['#gallery/agency']) && !/preview build|capture/i.test(texts['#gallery/agency']));
  // --- Rohit: the new picture in the frame view, the desktop card, the project page and the board thumbnail
  await p.evaluate(() => (location.hash = '#gallery/rohit-page')); await p.waitForTimeout(900);
  const rg = await p.evaluate(() => ({ av: document.querySelector('#gallery .view .avatar img')?.getAttribute('src'), pic: document.querySelector('#gallery .view .pic img')?.getAttribute('src'), title: document.querySelector('#gallery .view .meta b')?.textContent }));
  ok('Rohit frame: new profile picture and page composite, project title', /rohit-dp-2/.test(rg.av) && /rohit-khatri-ai-page-2/.test(rg.pic) && /AI Content Production System/.test(rg.title), JSON.stringify(rg)); await shot('03-rohit-frame');
  const wall = await p.evaluate(() => [...document.querySelectorAll('#frames .hung img')].map((i) => i.getAttribute('src')));
  ok('Rohit frame on the wall uses the new composite', wall.some((s) => /frame-rohit-2/.test(s)), wall.join(' '));
  await p.evaluate(() => (location.hash = '#projects/rohit-khatri-ai-content-production')); await p.waitForTimeout(1200);
  ok('Rohit project page: new picture and composite', await p.evaluate(() => /rohit-dp-2/.test(document.querySelector('#os .person img')?.getAttribute('src') || '') && /rohit-khatri-ai-page-2/.test(document.querySelector('#os .doc .shot img')?.getAttribute('src') || '')), ''); await shot('04-rohit-project');
  await p.evaluate(() => (location.hash = '#board')); await p.waitForTimeout(900);
  ok('board thumbnail: new composite, no capture labels', await p.evaluate(() => [...document.querySelectorAll('#board .pin .thumb img')].some((i) => /rohit-khatri-ai-page-2/.test(i.getAttribute('src'))) && ![...document.querySelectorAll('#board .pin .thumb small')].some((s) => /capture|real covers/i.test(s.textContent))));
  await p.evaluate(() => (location.hash = '#projects')); await p.waitForTimeout(900);
  ok('desktop work card: new profile picture', await p.evaluate(() => [...document.querySelectorAll('#os img')].some((i) => /rohit-dp-2/.test(i.getAttribute('src') || ''))));
  ok('old Rohit assets no longer referenced', await p.evaluate(() => ![...document.querySelectorAll('img')].some((i) => /rohit-dp\.jpg|rohit-khatri-ai-page\.jpg|frame-rohit\.jpg/.test(i.getAttribute('src') || ''))));
  // --- the console: click the PS5 → boot on the screen → the sequence, silent, inside the screen → the settle at the end
  await p.evaluate(() => (location.hash = '')); await p.keyboard.press('Escape'); await p.waitForTimeout(900);
  await p.evaluate(() => document.querySelector('#doors .door.ps5').click()); await p.waitForTimeout(950);
  const boot = await p.evaluate(() => { const r = document.getElementById('room'), v = document.querySelector('.tvface video.film'), c = document.querySelector('.tvface canvas.idle'); const q = document.querySelector('.screen.tv .quad').getBoundingClientRect(); return { film: r.classList.contains('film'), boot: r.classList.contains('boot'), vPlaying: v && !v.paused && v.currentTime > 0, idleOp: getComputedStyle(c).opacity, hash: location.hash, tvW: Math.round(q.width / innerWidth * 100), tvOn: q.left >= -4 && q.right <= innerWidth + 4 && q.top >= -4 && q.bottom <= innerHeight + 4 }; });
  ok('PS5 click: camera on the TV, console boot drawn first (no video yet)', boot.film && boot.boot && !boot.vPlaying && boot.idleOp === '1' && (boot.hash === '#film' || boot.hash === '#arcade') && boot.tvOn && boot.tvW >= 60, JSON.stringify(boot)); await shot('05-boot');
  await p.waitForTimeout(3200);
  const menu = await p.evaluate(() => { const a = document.getElementById('arcade'), q = document.querySelector('.screen.tv .quad').getBoundingClientRect(), ar = a.getBoundingClientRect(); return { boot: document.getElementById('room').classList.contains('boot'), open: window.__sd.arcade.isOpen(), mode: window.__sd.arcade.mode(), hash: location.hash, onScreen: a.classList.contains('full') || (Math.abs(ar.left - q.left) < 3 && Math.abs(ar.top - q.top) < 3 && Math.abs(ar.width - q.width) < 3 && Math.abs(ar.height - q.height) < 3), tiles: a.querySelectorAll('.atile').length }; });
  ok('after the boot the After Hours menu opens on the screen (round 7)', !menu.boot && menu.open && menu.mode === 'menu' && menu.hash === '#arcade' && menu.onScreen && menu.tiles === 2, JSON.stringify(menu)); await shot('05b-menu');
  await p.evaluate(() => document.querySelector('#arcade .atile.film').click()); await p.waitForTimeout(2500);
  const seq = await p.evaluate(() => { const r = document.getElementById('room'), v = document.querySelector('.tvface video.film'); const vr = v.getBoundingClientRect(), q = document.querySelector('.screen.tv .quad').getBoundingClientRect(); return { boot: r.classList.contains('boot'), playing: !v.paused && v.currentTime > 0.5, muted: v.muted, controls: v.hasAttribute('controls'), src: v.currentSrc.split('/').pop(), inside: vr.left >= q.left - 2 && vr.top >= q.top - 2 && vr.right <= q.right + 2 && vr.bottom <= q.bottom + 2, t: v.currentTime }; });
  ok('Watch Cinematic: the sequence plays: silent, no controls, inside the screen', !seq.boot && seq.playing && seq.muted && !seq.controls && /tv-ps5/.test(seq.src) && seq.inside, JSON.stringify(seq)); await shot('06-sequence');
  await p.evaluate(() => window.__sd.lights(true)); await p.waitForTimeout(1400);
  const dur = await p.evaluate(() => { const v = document.querySelector('.tvface video.film'); return { t: v.currentTime, playing: !v.paused, dark: document.getElementById('room').classList.contains('dark') }; });
  ok('lights off during the sequence: it keeps playing', dur.dark && dur.playing && dur.t > seq.t + 0.8, JSON.stringify(dur)); await shot('07-sequence-dark');
  await p.evaluate(() => { const v = document.querySelector('.tvface video.film'); v.currentTime = Math.max(0, v.duration - 0.4); }); await p.waitForTimeout(3200);
  const after = await p.evaluate(() => { const r = document.getElementById('room'), q = document.querySelector('.screen.tv .quad').getBoundingClientRect(); return { film: r.classList.contains('film'), showing: r.classList.contains('showing'), mode: window.__sd.arcade.mode(), hash: location.hash, tvOn: q.left >= -4 && q.right <= innerWidth + 4 && q.top >= -4 && q.bottom <= innerHeight + 4 }; });
  ok('sequence end: back to the After Hours menu, camera stays on the TV (round 7)', after.film && !after.showing && after.mode === 'menu' && after.hash === '#arcade' && after.tvOn, JSON.stringify(after)); await shot('08-after');
  ok('the menu is interactive again after the sequence', await p.evaluate(() => document.querySelectorAll('#arcade .atile').length === 2 && !document.getElementById('arcade').classList.contains('filming')));
  await p.keyboard.press('Escape'); await p.waitForTimeout(1200);
  ok('Escape returns to the room', await p.evaluate(() => !document.getElementById('room').classList.contains('film') && !window.__sd.arcade.isOpen() && location.hash === ''));
  await p.evaluate(() => window.__sd.lights(false)); await p.waitForTimeout(500);
  // --- music: off by default, on after a click, remembered for the session, off again
  ok('music off by default', await p.evaluate(() => document.querySelector('button.music').getAttribute('aria-pressed') === 'false' && !document.querySelector('audio')));
  await p.click('button.music'); await p.waitForTimeout(1800);
  ok('music on after the click, remembered', await p.evaluate(() => document.querySelector('button.music').classList.contains('on') && sessionStorage.getItem('sd-music') === 'on'));
  ok('no page errors so far', errs.length === 0, errs.join(' | ').slice(0, 200));
  await p.reload({ waitUntil: 'load' }); await p.waitForTimeout(1200);
  ok('after a reload the music waits for a gesture', await p.evaluate(() => !document.querySelector('button.music').classList.contains('on')));
  await press(40, 300); await p.waitForTimeout(1500);
  ok('first press brings the music back', await p.evaluate(() => document.querySelector('button.music').classList.contains('on')));
  await p.click('button.music'); await p.waitForTimeout(300);
  ok('music off again, remembered', await p.evaluate(() => !document.querySelector('button.music').classList.contains('on') && sessionStorage.getItem('sd-music') === 'off'));
  // --- reduced motion: hints still readable (no fades), TV offers a plain Play
  await ctx.close(); ctx = await mk({ reducedMotion: 'reduce' }); p = await ctx.newPage(); wire(p);
  await p.goto(URL_, { waitUntil: 'load' }); await p.waitForTimeout(2900);
  ok('reduced motion: hint shows without animation', !!(await hinting()) && await p.evaluate(() => getComputedStyle(document.querySelector('#doors .hint .tag')).transitionDuration === '0s'));
  await p.evaluate(() => document.querySelector('#doors .door.ps5').click()); await p.waitForTimeout(900);
  ok('reduced motion: PS5 click opens the console menu at once, no boot animation (round 7)', await p.evaluate(() => { const r = document.getElementById('room'); return r.classList.contains('film') && !r.classList.contains('boot') && window.__sd.arcade.isOpen() && window.__sd.arcade.mode() === 'menu'; })); await shot('09-reduced-menu');
  ok('no page errors overall', errs.length === 0, errs.join(' | ').slice(0, 300));
  fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(R, null, 1));
  console.log(`\n${R.filter((r) => r.pass).length}/${R.length} passed`);
  await ctx.close(); await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(R.every((r) => r.pass) ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
