// SD-003 round 4 check: lights on/off (same geometry), switch + lamp controls, ambient TV + showcase film, frames, board, project page, subtitle renderer.
// URL=<site> OUT=<dir> [PHONE=1] node v4-check.cjs
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.URL || 'http://localhost:4179/', OUT = process.env.OUT || '/tmp/v4', PHONE = !!process.env.PHONE;
fs.mkdirSync(OUT, { recursive: true });
const R = []; const ok = (name, pass, info = '') => { R.push({ name, pass: !!pass, info }); console.log((pass ? 'PASS' : 'FAIL') + ' ' + name + (info ? ' · ' + info : '')); };
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  const shot = (n) => p.screenshot({ path: path.join(OUT, n + '.png') });
  const geo = () => p.evaluate(() => { const r = (s) => { const e = document.querySelector(s); if (!e) return null; const q = e.getBoundingClientRect(); return [q.x, q.y, q.width, q.height].map((v) => +v.toFixed(2)); }; return { scene: document.getElementById('scene').style.transform, tv: r('.screen.tv'), mon: r('.glow'), me: r('.breath'), f0: r('#frames .hung'), sw: r('#lightSwitch'), doors: [...document.querySelectorAll('#doors .door')].map((d) => d.dataset.door + ':' + d.style.left + ',' + d.style.top + ',' + d.style.width) }; });
  await p.goto(URL_, { waitUntil: 'load' }); await p.waitForTimeout(3200);
  ok('no page errors on load', errs.length === 0, errs.join(' | ').slice(0, 200));
  ok('ambient canvas on the TV (no idle video)', await p.evaluate(() => !!document.querySelector('.tvface canvas.idle') && !document.querySelector('.tvface video.idle')));
  const canvasAlive = await p.evaluate(async () => { const c = document.querySelector('.tvface canvas.idle'); const a = c.toDataURL().length; await new Promise((r) => setTimeout(r, 500)); return a > 2000 && c.toDataURL() !== undefined; });
  ok('ambient canvas drawn', canvasAlive);
  ok('switch present with aria-pressed=false', await p.evaluate(() => document.getElementById('lightSwitch')?.getAttribute('aria-pressed') === 'false'));
  ok('lamp door present', await p.evaluate(() => !!document.querySelector('#doors .door.lamp')));
  const g1 = await geo(); await shot('01-day');
  // --- the switch: click it; nothing but the light changes
  await p.click('#lightSwitch'); await p.waitForTimeout(1500);
  const g2 = await geo(); await shot('02-night');
  ok('lights off after the switch', await p.evaluate(() => document.getElementById('room').classList.contains('dark') && document.getElementById('lightSwitch').getAttribute('aria-pressed') === 'true'));
  ok('night art visible and loaded', await p.evaluate(() => { const n = document.getElementById('artNight'); return n.complete && n.naturalWidth > 0 && getComputedStyle(n).opacity === '1'; }));
  ok('night character visible', await p.evaluate(() => { const n = document.querySelector('.breath img.night'); return n && n.complete && n.naturalWidth > 0 && getComputedStyle(n).opacity === '1'; }));
  ok('camera did not move', JSON.stringify(g1.scene) === JSON.stringify(g2.scene), g1.scene);
  ok('overlay geometry identical (tv, monitor, character, frame, switch, doors)', JSON.stringify({ ...g1, scene: 0 }) === JSON.stringify({ ...g2, scene: 0 }));
  ok('night art has the same box as the day art', await p.evaluate(() => { const a = document.getElementById('art').getBoundingClientRect(), n = document.getElementById('artNight').getBoundingClientRect(); return Math.abs(a.x - n.x) < .5 && Math.abs(a.y - n.y) < .5 && Math.abs(a.width - n.width) < .5 && Math.abs(a.height - n.height) < .5; }));
  ok('the console home still shows on the TV in the dark (round 8)', await p.evaluate(() => { const h = document.querySelector('.tvhome'); return !!h && getComputedStyle(h).opacity === '1' && h.querySelectorAll('.arts i.on').length === 1; }));
  // --- the lamp as a natural control (keyboard): lights back on
  await p.focus('#doors .door.lamp'); await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
  ok('lamp (Enter) turns the lights on again, no camera move', await p.evaluate(() => !document.getElementById('room').classList.contains('dark')) && JSON.stringify((await geo()).scene) === JSON.stringify(g1.scene));
  // --- keyboard on the switch, then state kept across a reload
  await p.focus('#lightSwitch'); await p.keyboard.press('Space'); await p.waitForTimeout(1300);
  ok('switch works from the keyboard', await p.evaluate(() => document.getElementById('room').classList.contains('dark')));
  await p.reload({ waitUntil: 'load' }); await p.waitForTimeout(2500);
  ok('lights state kept for the session', await p.evaluate(() => document.getElementById('room').classList.contains('dark')));
  await shot('03-night-reloaded');
  // --- the TV film: starts on click, keeps playing through a light switch
  await p.evaluate(() => window.__sd.lights(false)); await p.waitForTimeout(600);
  await p.evaluate(() => location.hash = '#film'); await p.waitForTimeout(3500 + 2400); // round 6: the console boots for 2.3 s before the sequence
  const t1 = await p.evaluate(() => ({ film: document.getElementById('room').classList.contains('film'), t: document.querySelector('.tvface video.film')?.currentTime || 0, src: document.querySelector('.tvface video.film')?.currentSrc || '' }));
  ok('gaming sequence plays on the TV after the boot', t1.film && t1.t > 1 && /tv-ps5/.test(t1.src), `t=${t1.t.toFixed(1)} ${t1.src.split('/').pop()}`);
  await shot('04-film');
  await p.evaluate(() => window.__sd.lights(true)); await p.waitForTimeout(1500);
  const t2 = await p.evaluate(() => document.querySelector('.tvface video.film')?.currentTime || 0);
  ok('film did not restart when the lights changed', t2 > t1.t + 1, `t=${t2.toFixed(1)}`);
  await shot('05-film-dark');
  ok('no visible player controls', await p.evaluate(() => !document.querySelector('.tvface video[controls]')));
  await p.keyboard.press('Escape'); await p.waitForTimeout(600); await p.keyboard.press('Escape'); await p.waitForTimeout(1200); // round 7: Esc returns to the console menu first, a second Esc leaves the TV
  ok('Escape leaves the film (two steps since round 7: menu, then room)', await p.evaluate(() => !document.getElementById('room').classList.contains('film')));
  await p.evaluate(() => window.__sd.lights(false)); await p.waitForTimeout(800);
  // --- frames
  for (const id of ['agency', 'burj', 'opus', 'rohit-page']) {
    await p.evaluate((h) => location.hash = h, '#gallery/' + id); await p.waitForTimeout(1600);
    const v = await p.evaluate(() => { const g = document.getElementById('gallery'); return { on: g.classList.contains('on'), viewing: g.classList.contains('viewing'), title: g.querySelector('.view .meta b')?.textContent, ident: !!g.querySelector('.view .ident'), lead: g.querySelector('.view .lead')?.textContent, imgs: [...g.querySelectorAll('.view img')].map((i) => [i.getAttribute('src').split('/').pop(), i.complete && i.naturalWidth > 0]) }; });
    ok('frame ' + id + ' opens with its content', v.on && v.viewing && v.title && v.imgs.every((x) => x[1]), `${v.title} · ident ${v.ident} · ${v.imgs.map((x) => x[0]).join(',')} · ${(v.lead || '').slice(0, 50)}`);
    await shot('06-frame-' + id);
  }
  await p.evaluate(() => location.hash = '#gallery'); await p.waitForTimeout(1200); await shot('07-gallery');
  // --- the board and the Rohit project page
  await p.evaluate(() => location.hash = '#board'); await p.waitForTimeout(1600);
  const bd = await p.evaluate(() => [...document.querySelectorAll('#board .pin')].map((x) => [x.querySelector('b')?.textContent, x.querySelector('.stamp')?.textContent, !!x.querySelector('.does')]));
  ok('board: six cards, no badges, each with a line on what it does (round 8)', bd.length === 6 && bd.every((x) => !x[1] && x[2]), JSON.stringify(bd));
  await shot('08-board');
  await p.evaluate(() => location.hash = '#projects/rohit-khatri-ai-content-production'); await p.waitForTimeout(2200);
  const doc = await p.evaluate(() => { const d = document.querySelector('#os .doc') || document.getElementById('os'); return { text: d.innerText.slice(0, 4000), person: !!d.querySelector('.person img'), personLoaded: d.querySelector('.person img')?.naturalWidth > 0, link: d.querySelector('a[href*="instagram.com/rohitkhatri.ai"]')?.href }; });
  ok('Rohit page: real profile picture, title, systems, oversight, profile link', doc.person && doc.personLoaded && /AI Content Production System/i.test(doc.text) && /ElevenLabs/.test(doc.text) && /HeyGen/.test(doc.text) && /Automated vs human/.test(doc.text) && !!doc.link, doc.link);
  await shot('09-rohit');
  await p.keyboard.press('Escape'); await p.waitForTimeout(400); await p.keyboard.press('Escape'); await p.waitForTimeout(800);
  // --- Story Time: silent, autoplay, subtitle renderer with a local test track (not deployed)
  await p.evaluate(() => location.hash = '#story'); await p.waitForTimeout(2500);
  const st = await p.evaluate(() => { const v = document.querySelector('.story video'); return { playing: v && !v.paused && v.currentTime > 0, muted: v?.muted, controls: v?.hasAttribute('controls'), src: v?.currentSrc.split('/').pop(), subs: !!document.querySelector('.story .subs') }; });
  ok('Story Time: v2 film autoplays silent, no controls, subtitle layer present', st.playing && st.muted && !st.controls && /story-film-v2/.test(st.src) && st.subs, st.src);
  // round 7: the owner's English track is served with the film (/media/v3/story/story-en.vtt); the real cues are checked
  await p.evaluate(() => { const v = document.querySelector('.story video'); v.pause(); v.currentTime = 2; }); await p.waitForTimeout(700);
  const cue = await p.evaluate(() => { const s = document.querySelector('.story .subs'); return { on: s.classList.contains('on'), text: s.textContent, lines: s.querySelector('span').innerHTML.split('<br>').length, op: getComputedStyle(s).opacity }; });
  ok('subtitle cue renders (two lines, visible)', cue.on && /Meerut/.test(cue.text) && cue.lines === 2 && +cue.op > .9, JSON.stringify(cue));
  await shot('10-story-subs');
  await p.evaluate(() => { document.querySelector('.story video').currentTime = 4.75; }); await p.waitForTimeout(700);
  ok('subtitle hides between cues (4.65 → 4.85 s)', await p.evaluate(() => !document.querySelector('.story .subs').classList.contains('on')));
  await p.keyboard.press('Escape'); await p.waitForTimeout(800);
  ok('no page errors overall', errs.length === 0, errs.join(' | ').slice(0, 300));
  fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(R, null, 1));
  console.log(`\n${R.filter((r) => r.pass).length}/${R.length} passed`);
  await ctx.close(); await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(R.every((r) => r.pass) ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(2); });
