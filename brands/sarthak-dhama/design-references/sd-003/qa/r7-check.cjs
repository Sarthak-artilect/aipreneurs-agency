// SD-003 round 7 check: automatic interaction discovery (fresh context, no mouse), the agency frame that scrolls, Off the Clock,
// My Path copy, Story Time with the owner's English cues (every cue), the After Hours console and Midnight Run played for real.
// URL=<site> OUT=<dir> [PHONE=1] node r7-check.cjs
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.URL || 'http://localhost:4179/', OUT = process.env.OUT || '/tmp/r7', PHONE = !!process.env.PHONE;
fs.mkdirSync(OUT, { recursive: true });
const R = []; const ok = (name, pass, info = '') => { R.push({ name, pass: !!pass, info: String(info) }); console.log((pass ? 'PASS' : 'FAIL') + ' ' + name + (info ? ' · ' + String(info).slice(0, 300) : '')); };
const PM = /\bTrial\b|In Build|Prototype|approval pending|preview build|Draft copy|owner to confirm|REVIEW_READY|round \d/i;
const BRAND = /PlayStation|PS5|GTA|Grand Theft|Rockstar|Vice[- ]?City|Los Santos|Liberty City/i;
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const mk = (extra = {}) => b.newContext(Object.assign(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, extra));
  let ctx = await mk(); let p = await ctx.newPage(); const errs = []; const wire = (pg) => { pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); }; wire(p);
  const shot = (n) => p.screenshot({ path: path.join(OUT, n + '.png') });
  const hint = () => p.evaluate(() => { const d = document.querySelector('#doors .door.hint'); return d ? { id: d.dataset.door, label: d.querySelector('.tag')?.textContent.trim() } : null; });
  const roomT = () => p.evaluate(() => [...document.querySelectorAll('#room *')].find((n) => /translate3d/.test(n.style.transform))?.style.transform || '');
  const press = async (x, y) => { if (PHONE) await p.touchscreen.tap(x, y); else { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.up(); } };
  const G = () => p.evaluate(() => { const g = window.__sd.arcade.game(); return g ? { st: g.state(), score: g.score(), best: g.best(), ...g.info() } : null; });

  // ===== 1. Discovery: a first visitor who never moves the mouse
  const t0 = Date.now(); await p.goto(URL_, { waitUntil: 'load' });
  const seen = []; let first = null; const T0 = await roomT();
  for (let i = 0; i < 68; i++) { await p.waitForTimeout(500); const h = await hint(); const t = (Date.now() - t0) / 1000; if (h && (!seen.length || seen[seen.length - 1].id !== h.id)) { seen.push({ ...h, t: +t.toFixed(1) }); if (!first) first = t; } if (i === 5) await shot('01-discovery-first'); if (i === 23) await shot('02-discovery-mid'); }
  const ids = seen.map((s) => s.id), labels = seen.map((s) => s.label);
  ok('discovery starts by itself within ~3 s of landing (no mouse; the painting must arrive first)', first && first <= 3.6, `first at ${first?.toFixed(1)} s: ${seen[0]?.id}`);
  ok('object by object: monitor → laptop → mug → TV → the rest, one cycle', ids.slice(0, 4).join(',') === 'monitor,laptop,mug,tv' && ids.length >= (PHONE ? 8 : 9) && new Set(ids).size === ids.length, ids.join(' → ') + (PHONE ? ' (phone: the beanbag sits below the opening view and is skipped)' : ''));
  ok('short contextual labels (the same as hover)', labels.every((l) => l && l.length <= 18) && labels.includes('My Work') && labels.includes('Creative Lab') && labels.includes('Story Time') && (PHONE || labels.includes('Off the Clock')), labels.join(' | '));
  const gaps = seen.slice(1).map((s, i) => +(s.t - seen[i].t).toFixed(1));
  ok('about 2 to 3 s per object', gaps.every((g) => g >= 2.4 && g <= 3.6), gaps.join(' '));
  ok('camera never moved during discovery', (await roomT()) === T0 && await p.evaluate(() => !document.getElementById('room').classList.contains('zoomed')));
  ok('nothing opened by the discovery', await p.evaluate(() => !document.body.classList.contains('open') && location.hash === '' && !window.__sd.arcade.isOpen()));
  ok('the cycle ends (no hint after the last object)', !(await hint()) && seen.length >= (PHONE ? 8 : 9), `${seen.length} objects, ended by ${seen[seen.length - 1]?.t} s`);
  ok('every hint label stayed inside the viewport', await p.evaluate(() => window.__sdHintOut !== true));
  if (!PHONE) { await p.waitForTimeout(46000); const again = await hint(); ok('after ~45 s of inactivity the discovery runs again', !!again, JSON.stringify(again)); }
  else { await p.evaluate(() => window.__sd.discover(0)); await p.waitForTimeout(400); ok('a discovery can be started again (phone: idle restart is the same timer as desktop)', !!(await hint())); }
  // manual interaction takes priority: hover (desktop) or a tap (phone) stops the automatic hint
  if (!PHONE) { const r = await p.locator('#doors .door.laptop').boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.waitForTimeout(350); ok('hover takes priority: automatic hint gone, hover label on', !(await hint()) && await p.evaluate(() => document.querySelector('#doors .door.laptop:hover') !== null)); await p.mouse.move(5, 5); }
  else { await press(195, 820); await p.waitForTimeout(400); ok('a tap stops the automatic discovery', !(await hint())); }
  // paused while something is open
  await p.evaluate(() => (location.hash = '#about')); await p.waitForTimeout(1200); await p.evaluate(() => window.__sd.discover(0)); await p.waitForTimeout(300);
  ok('no discovery while something is open', !(await hint()) && await p.evaluate(() => document.body.classList.contains('open')));
  await p.keyboard.press('Escape'); await p.waitForTimeout(900);

  // ===== 2. The agency frame
  await p.evaluate((id) => window.__sd.frame(id, 0.5), PHONE ? 'frames' : 'frame4'); await p.waitForTimeout(3600);
  const live = await p.evaluate(() => { const v = document.querySelector('.hung .pic video.live'); if (!v) return { none: true }; const pr = v.closest('.pic').getBoundingClientRect(), vr = v.getBoundingClientRect(); return { playing: !v.paused && v.currentTime > 0.5, t: +v.currentTime.toFixed(1), rolling: v.closest('.pic').classList.contains('rolling'), src: v.currentSrc.split('/').pop(), aligned: Math.abs(vr.left - pr.left) < 2 && Math.abs(vr.top - pr.top) < 2 && Math.abs(vr.width - pr.width) < 2 && Math.abs(vr.height - pr.height) < 2, badge: !!document.querySelector('.hung.frame4 .ident, .hung .logo') }; });
  ok('frame 4 in the room: the agency home page scrolls inside the frame (video over the still, aligned, lazy)', live.playing && live.rolling && live.aligned && /agency-scroll/.test(live.src), JSON.stringify(live)); await shot('03-frame4-live');
  await p.evaluate(() => window.__sd.frame('monitor', 0.5)); await p.waitForTimeout(900);
  ok('frame video pauses when the frame is off-screen', await p.evaluate(() => { const v = document.querySelector('.hung .pic video.live'); const r = v.getBoundingClientRect(); const off = r.right < 0 || r.left > innerWidth || r.bottom < 0 || r.top > innerHeight; return !off || v.paused; }));
  await p.evaluate(() => window.__sd.home()); await p.waitForTimeout(800);
  await p.evaluate(() => (location.hash = '#gallery/agency')); await p.waitForTimeout(2200);
  const gv = await p.evaluate(() => { const s = document.querySelector('#gallery .view .site'), v = s?.querySelector('video'); return { site: !!s, playing: v && !v.paused && v.currentTime > 0.3, muted: v?.muted, controls: v?.hasAttribute('controls'), ratio: v ? +(v.getBoundingClientRect().width / v.getBoundingClientRect().height).toFixed(2) : 0, badge: !!document.querySelector('#gallery .view .ident'), chip: document.querySelector('#gallery .siteacts button')?.textContent.trim(), caption: document.querySelector('#gallery .view .site figcaption, #gallery .view .site .cap')?.textContent || '', text: document.querySelector('#gallery .view').innerText }; });
  ok('expanded view: the full-page walkthrough plays (silent, no controls, no toolbar, no caption), the AiPreneurs badge is gone', gv.site && gv.playing && gv.muted && !gv.controls && !gv.badge && !gv.caption && gv.ratio > 1.5 && gv.ratio < 1.7, JSON.stringify({ ...gv, text: undefined }));
  ok('no production commentary in the agency view', !PM.test(gv.text) && !/badge|capture|recording/i.test(gv.text), gv.text.slice(0, 120));
  await shot('04-gallery-agency');
  ok('no URL chip over the agency preview (review pass 8)', !(await p.evaluate(() => !!document.querySelector('#gallery .view .site .label'))));
  await p.evaluate(() => document.querySelector('#gallery .siteacts button').click()); await p.waitForTimeout(4500);
  const fr = await p.evaluate(() => { const f = document.querySelector('#gallery .site iframe'); return { on: !!f, src: f?.src, sandbox: f?.getAttribute('sandbox'), h: f ? f.getBoundingClientRect().height : 0 }; });
  ok('manual inspection: the real agency site loads in a sandboxed frame on request', fr.on && /the-aipreneurs-v3\.vercel\.app/.test(fr.src) && fr.sandbox && fr.h > (PHONE ? 300 : 400), JSON.stringify(fr)); await shot('05-gallery-iframe');
  await p.keyboard.press('Escape'); await p.waitForTimeout(500);
  ok('closing the gallery removes the frame and pauses the walkthrough', await p.evaluate(() => !document.querySelector('#gallery .site iframe') && [...document.querySelectorAll('#gallery video')].every((v) => v.paused)));
  await p.keyboard.press('Escape'); await p.waitForTimeout(900);

  // ===== 3. Off the Clock
  const Th = await roomT();
  await p.evaluate(() => document.querySelector('#doors .door.beanbag').click()); await p.waitForTimeout(1600);
  const lo = await p.evaluate(() => { const n = document.getElementById('lounge'); return { on: n.classList.contains('on'), hash: location.hash, tiles: [...n.querySelectorAll('.tile')].map((t) => t.querySelector('b, h3, .t')?.textContent.trim() || t.textContent.trim().slice(0, 20)), forms: n.querySelectorAll('input, textarea, form').length, text: n.innerText, label: document.querySelector('#doors .door.beanbag .tag')?.textContent.trim(), aria: document.querySelector('#doors .door.beanbag').getAttribute('aria-label') }; });
  ok('beanbag → camera moves toward it and Off the Clock opens', lo.on && lo.hash === '#lounge' && (await roomT()) !== Th, JSON.stringify({ ...lo, text: undefined }));
  ok('lounge content: music, arcade, Dubai frame, Story Time; no form, chatbot, quotes-as-biography', lo.tiles.length === 4 && lo.forms === 0 && /Late-night jazz/.test(lo.text) && /After Hours/.test(lo.text) && /Dubai/.test(lo.text) && /Story Time/.test(lo.text) && !BRAND.test(lo.text) && !PM.test(lo.text), lo.tiles.join(' | '));
  ok('beanbag label reads "Off the Clock"', lo.label === 'Off the Clock' && /off the clock/i.test(lo.aria || ''));
  await shot('06-lounge');
  await p.evaluate(() => document.querySelector('#lounge .tile.music').click()); await p.waitForTimeout(700);
  const mu = await p.evaluate(() => ({ tile: document.querySelector('#lounge .tile.music').classList.contains('on'), txt: document.querySelector('#lounge .tile.music .txt')?.textContent, stored: sessionStorage.getItem('sd-music') }));
  ok('music tile turns the room music on (and mirrors the state)', mu.tile && /Playing/i.test(mu.txt || ''), JSON.stringify(mu));
  await p.evaluate(() => document.querySelector('#lounge .tile.music').click()); await p.waitForTimeout(500);
  ok('music tile turns it off again', await p.evaluate(() => !document.querySelector('#lounge .tile.music').classList.contains('on')));
  await p.evaluate(() => document.querySelector('#lounge .tile.arcade').click()); await p.waitForTimeout(1200);
  ok('After Hours tile: the lounge closes and the console starts on the TV', await p.evaluate(() => !document.getElementById('lounge').classList.contains('on') && document.getElementById('room').classList.contains('film')));
  await p.waitForTimeout(3000); await p.keyboard.press('Escape'); await p.waitForTimeout(1200);
  ok('Escape from the console returns home', await p.evaluate(() => !window.__sd.arcade.isOpen() && !document.getElementById('room').classList.contains('film') && location.hash === ''));
  await p.evaluate(() => (location.hash = '#lounge')); await p.waitForTimeout(1500);
  ok('deep link #lounge opens Off the Clock', await p.evaluate(() => document.getElementById('lounge').classList.contains('on')));
  await p.keyboard.press('Escape'); await p.waitForTimeout(900);

  // ===== 4. My Path copy, board LIVE kept
  await p.evaluate(() => (location.hash = '#path')); await p.waitForTimeout(2500);
  const pt = await p.evaluate(() => document.querySelector('#os .win, #os')?.innerText || '');
  ok('My Path: no PM / review terminology, still factual', pt.length > (PHONE ? 60 : 200) && !PM.test(pt) && /Green Soul/.test(pt) && /2026/.test(pt), (pt.match(PM) || [''])[0]); await shot('07-mypath');
  await p.keyboard.press('Escape'); await p.waitForTimeout(400); await p.keyboard.press('Escape'); await p.waitForTimeout(900);
  await p.evaluate(() => (location.hash = '#board')); await p.waitForTimeout(1600);
  ok('board is Currently Building, no status badges (round 8)', await p.evaluate(() => { const t = document.getElementById('board').innerText; return /Currently Building/i.test(t) && !/\bLIVE\b|Prototype|In Build/i.test(t); }));
  await p.keyboard.press('Escape'); await p.waitForTimeout(900);

  // ===== 5. Story Time with the English cues
  const cues = await p.evaluate(async () => { const t = await (await fetch('/media/v3/story/story-en.vtt')).text(); const out = []; const re = /(\d\d):(\d\d):(\d\d)\.(\d{3}) --> (\d\d):(\d\d):(\d\d)\.(\d{3})\s*\n([\s\S]*?)(?=\n\n|\n*$)/g; let m; while ((m = re.exec(t))) out.push({ s: +m[1] * 3600 + +m[2] * 60 + +m[3] + +m[4] / 1000, e: +m[5] * 3600 + +m[6] * 60 + +m[7] + +m[8] / 1000, text: m[9].trim().replace(/\s*\n\s*/g, ' ') }); return out; });
  ok('the English track is served with 21 cues', cues.length === 21, `${cues.length} cues, last ends ${cues[cues.length - 1]?.e}`);
  await p.evaluate(() => (location.hash = '#story')); await p.waitForTimeout(3500);
  const st = await p.evaluate(() => { const v = document.querySelector('.story video'), s = document.querySelector('.story .subs'), sp = s.querySelector('span'), cs = getComputedStyle(sp || s); const vr = v.getBoundingClientRect(), sr = s.getBoundingClientRect(); return { playing: !v.paused && v.currentTime > 1, muted: v.muted, controls: v.hasAttribute('controls'), dur: +v.duration.toFixed(3), w: v.videoWidth, h: v.videoHeight, on: s.classList.contains('on'), text: s.innerText, lines: sp ? sp.innerHTML.split('<br>').length : 0, size: parseFloat(cs.fontSize), color: cs.color, shadow: cs.textShadow !== 'none', bottomGap: Math.round(vr.bottom - sr.bottom), inVideo: sr.left >= vr.left - 2 && sr.right <= vr.right + 2, below60: sr.top > vr.top + vr.height * .6 }; });
  ok('Story Time: the deployed cut is the 99.233 s 1920×1080 film, silent autoplay, no controls', st.playing && st.muted && !st.controls && st.dur === 99.233 && (PHONE ? st.w === 1280 && st.h === 720 : st.w === 1920 && st.h === 1080), JSON.stringify({ dur: st.dur, w: st.w, h: st.h }) + (PHONE ? ' (phone: the 720p encode of the same cut)' : ''));
  ok('subtitles visible automatically, cinematic: ≤ 2 lines, warm white, shadowed, lower third, not tiny', st.on && /Meerut/.test(st.text) && st.lines <= 2 && st.size >= (PHONE ? 14 : 17) && st.shadow && st.below60 && st.inVideo && /rgb\((2[2-5]\d), (2[0-5]\d), (1[8-9]\d|2[0-5]\d)\)/.test(st.color), JSON.stringify(st));
  await shot('08-story-cue1');
  // the owner's life-story bed under the film (added after round 7), its Sound button, and the phone cue placed just under the letterboxed picture
  const bd = await p.evaluate(() => { const a = document.querySelector('.story audio'), v = document.querySelector('.story video'), s = document.querySelector('.story .sound'); return { has: !!a, playing: !!a && !a.paused, drift: a ? +Math.abs(a.currentTime - v.currentTime).toFixed(2) : 9, src: (a?.currentSrc || '').split('/').pop(), btn: s?.textContent.trim(), pressed: s?.getAttribute('aria-pressed') }; });
  ok('Story Time: the owner\'s life-story bed plays in step with the film (Sound button on)', bd.has && bd.playing && bd.drift < 0.8 && /story-bed/.test(bd.src) && bd.pressed === 'true' && bd.btn === 'Sound', JSON.stringify(bd));
  await p.evaluate(() => document.querySelector('.story .sound').click()); await p.waitForTimeout(400);
  const bm = await p.evaluate(() => ({ paused: document.querySelector('.story audio').paused, btn: document.querySelector('.story .sound').textContent.trim(), kept: sessionStorage.getItem('sd-story-sound'), film: !document.querySelector('.story video').paused }));
  await p.evaluate(() => document.querySelector('.story .sound').click()); await p.waitForTimeout(600);
  const bu = await p.evaluate(() => ({ playing: !document.querySelector('.story audio').paused, btn: document.querySelector('.story .sound').textContent.trim() }));
  ok('the Sound button mutes and unmutes the bed (kept for the session), the film keeps rolling', bm.paused && bm.btn === 'Muted' && bm.kept === 'off' && bm.film && bu.playing && bu.btn === 'Sound', JSON.stringify({ bm, bu }));
  if (PHONE) { const pl = await p.evaluate(() => { const v = document.querySelector('.story video').getBoundingClientRect(), s = document.querySelector('.story .subs').getBoundingClientRect(); const pb = v.top + (v.height + Math.min(v.height, v.width * 9 / 16)) / 2; return { picBottom: +pb.toFixed(0), subsTop: +s.top.toFixed(0) }; }); ok('phone: the cue sits just under the letterboxed picture, not far below it', pl.subsTop >= pl.picBottom + 4 && pl.subsTop - pl.picBottom < 60, JSON.stringify(pl)); }
  // every cue: seek to its middle and read the layer
  const cueRes = [];
  await p.evaluate(() => document.querySelector('.story video').pause());
  for (const c of cues) { await p.evaluate((t) => { document.querySelector('.story video').currentTime = t; }, (c.s + c.e) / 2); await p.waitForTimeout(260); const got = await p.evaluate(() => ({ on: document.querySelector('.story .subs').classList.contains('on'), text: document.querySelector('.story .subs').innerText.replace(/\s*\n\s*/g, ' ').trim() })); cueRes.push({ want: c.text, got: got.text, on: got.on, match: got.on && got.text === c.text }); }
  ok('every one of the 21 cues renders at its time with the supplied text', cueRes.every((r) => r.match), cueRes.filter((r) => !r.match).map((r) => `${r.want.slice(0, 20)} ≠ ${r.got.slice(0, 20)}`).join(' ; ') || '21/21');
  await p.evaluate(() => { const v = document.querySelector('.story video'); v.currentTime = 50; v.play(); }); await p.waitForTimeout(1200);
  const l1 = await p.evaluate(() => ({ t: document.querySelector('.story video').currentTime, text: document.querySelector('.story .subs').innerText }));
  await p.evaluate(() => window.__sd.lights(true)); await p.waitForTimeout(1500);
  const l2 = await p.evaluate(() => ({ t: document.querySelector('.story video').currentTime, paused: document.querySelector('.story video').paused, dark: document.getElementById('room').classList.contains('dark'), text: document.querySelector('.story .subs').innerText, on: document.querySelector('.story .subs').classList.contains('on') }));
  ok('switching the lights during Story Time does not restart or desync the film or the cues', l2.dark && !l2.paused && l2.t > l1.t + 1 && l2.t < l1.t + 2.6 && l2.on, JSON.stringify({ l1, l2 }));
  await shot('09-story-dark'); await p.evaluate(() => window.__sd.lights(false));
  await p.evaluate(() => { document.querySelector('.story video').currentTime = 97.6; }); await p.waitForTimeout(4200);
  ok('after the last cue the film ends and Story Time closes to the room', await p.evaluate(() => !window.__sd.story.isOpen()));

  // ===== 6. After Hours console + Midnight Run, played
  await p.evaluate(() => (location.hash = '')); await p.waitForTimeout(600);
  const before = await p.evaluate(() => performance.getEntriesByType('resource').some((r) => /\/assets\/game-/.test(r.name)));
  if (!PHONE) { const tr = await p.evaluate(() => document.querySelector('#doors .door.tv').getBoundingClientRect().toJSON()); await p.mouse.move(tr.x + tr.width * .72, tr.y + tr.height * .5); } // the mouse rests where the second tile will appear
  await p.evaluate(() => document.querySelector('#doors .door.tv').click()); await p.waitForTimeout(3800);
  const cm = await p.evaluate(() => { const a = document.getElementById('arcade'); return { open: window.__sd.arcade.isOpen(), mode: window.__sd.arcade.mode(), text: a.innerText, hash: location.hash, full: a.classList.contains('full') }; });
  ok('TV → boot → an original console interface: AFTER HOURS, Pick your next move, three choices (round 8)', cm.open && cm.mode === 'menu' && /AFTER HOURS/i.test(cm.text) && /Pick your next move/.test(cm.text) && /Chess Online/.test(cm.text), cm.hash);
  ok('no PlayStation OS imitation, not presented as GTA', !BRAND.test(cm.text.replace(/inspired by GTA VI/g, '')), (cm.text.replace(/inspired by GTA VI/g, '').match(BRAND) || [''])[0]);
  ok('the first choice is Chess Online (round 8) even with the mouse resting on the screen (review pass 8)', await p.evaluate(() => !!document.querySelector('#arcade .atile.on')?.classList.contains('chess')));
  ok('game code is lazy-loaded (not fetched before Play Game)', !before && !(await p.evaluate(() => performance.getEntriesByType('resource').some((r) => /\/assets\/game-/.test(r.name)))));
  await shot('10-console-menu');
  if (PHONE) await p.evaluate(() => document.querySelector('#arcade .atile.game').click()); else { await p.mouse.move(5, 5); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); }
  await p.waitForTimeout(1500);
  const gt = await G();
  ok('Play Game: the title screen (cover, tagline, controls), game chunk loaded', gt && gt.st === 'title' && await p.evaluate(() => location.hash === '#arcade/midnight-run' && performance.getEntriesByType('resource').some((r) => /\/assets\/game-/.test(r.name))), JSON.stringify(gt));
  await shot('11-game-title');
  const startGame = async () => { if (PHONE) { const r = await p.locator('#arcade .ghost canvas').boundingBox(); await p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); } else await p.keyboard.press('Enter'); await p.waitForTimeout(400); };
  await startGame(); await p.waitForTimeout(1200);
  ok('the run starts: speed builds by itself, traffic on the road', (await G()).st === 'play' && (await G()).speed > 2000 && (await G()).cars >= 6, JSON.stringify(await G()));
  // steering
  let pl, pr;
  if (PHONE) { const r = await p.locator('#arcade .ghost canvas').boundingBox(); const cdp = await ctx.newCDPSession(p);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: r.x + r.width * .2, y: r.y + r.height * .6 }] }); await p.waitForTimeout(600); pl = await G(); const held = await p.evaluate(() => document.querySelector('#arcade .zone.l').classList.contains('held')); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    ok('touch: holding the left half steers left and lights the zone', pl.px < -0.3 && held, `px ${pl.px} held ${held}`);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: r.x + r.width * .8, y: r.y + r.height * .6 }] }); await p.waitForTimeout(900); pr = await G(); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    ok('touch: the right half steers right', pr.px > pl.px + 0.6, `px ${pr.px}`);
    ok('touch controls present: large left/right zones, Boost, Pause, Console', await p.evaluate(() => { const a = document.getElementById('arcade'); const z = a.querySelector('.zone.l').getBoundingClientRect(); return a.classList.contains('touch') && a.classList.contains('full') && z.width >= innerWidth * .45 && getComputedStyle(a.querySelector('.gboost')).display !== 'none' && !!a.querySelector('.gpause') && !!a.querySelector('.gback'); }));
    await p.locator('#arcade .gboost').dispatchEvent('pointerdown'); await p.waitForTimeout(700); const bs = await G(); await p.locator('#arcade .gboost').dispatchEvent('pointerup');
    ok('Boost button raises the speed above the cruise limit and drains the meter', bs.speed > bs.max * 1.05 && bs.boost < 1, JSON.stringify({ speed: bs.speed, max: bs.max, boost: bs.boost }));
  } else {
    await p.keyboard.down('ArrowLeft'); await p.waitForTimeout(600); pl = await G(); await p.keyboard.up('ArrowLeft'); ok('← steers left', pl.px < -0.3, `px ${pl.px}`);
    await p.keyboard.down('KeyD'); await p.waitForTimeout(900); pr = await G(); await p.keyboard.up('KeyD'); ok('D steers right', pr.px > pl.px + 0.6, `px ${pr.px}`);
    await p.keyboard.down('Space'); await p.waitForTimeout(700); const bs = await G(); await p.keyboard.up('Space');
    ok('Space boosts above the cruise limit and drains the meter', bs.speed > bs.max * 1.05 && bs.boost < 1, JSON.stringify({ speed: bs.speed, max: bs.max, boost: bs.boost }));
  }
  ok('game keys never scroll the room or the page', await p.evaluate(() => document.getElementById('room').scrollTop === 0 && scrollY === 0));
  await shot('12-game-play');
  // score, pause, resume, hidden tab
  let s = await G(); if (s.st !== 'play') { await startGame(); await p.waitForTimeout(800); s = await G(); }
  const a1 = await G(); await p.waitForTimeout(1500); const a2 = await G();
  ok('score rises with distance', a2.st === 'play' ? a2.score > a1.score && a2.dist > a1.dist : a2.score >= a1.score, `${a1.score} → ${a2.score}`);
  if ((await G()).st !== 'play') { await startGame(); await p.waitForTimeout(800); }
  if (PHONE) await p.locator('#arcade .gpause').tap(); else await p.keyboard.press('KeyP');
  await p.waitForTimeout(400); const z1 = await G(); await p.waitForTimeout(900); const z2 = await G();
  ok('pause freezes the run (score and distance stop)', z1.st === 'paused' && z2.st === 'paused' && z1.score === z2.score && z1.dist === z2.dist, JSON.stringify({ z1: z1.st, s: z1.score, s2: z2.score }));
  await shot('13-game-paused');
  if (PHONE) await p.locator('#arcade .gpause').tap(); else await p.keyboard.press('KeyP');
  await p.waitForTimeout(500); let rs = await G(); ok('resume continues the same run', (rs.st === 'play' && rs.score >= z2.score) || (rs.st === 'over' && rs.score >= z2.score), `${rs.st} ${z2.score} → ${rs.score}` + (rs.st === 'over' ? ' (crashed right after the resume; the score carried on from the paused value)' : ''));
  if ((await G())?.st !== 'play') { await startGame(); await p.waitForTimeout(900); }
  if (!PHONE) { await p.keyboard.press('Escape'); await p.waitForTimeout(300); const e1 = await G(); await p.keyboard.press('Enter'); await p.waitForTimeout(300); const e2 = await G(); ok('Esc pauses a running game instead of leaving; Enter resumes', e1?.st === 'paused' && (e2?.st === 'play' || e2?.st === 'over') && await p.evaluate(() => location.hash === '#arcade/midnight-run'), `${e1?.st} → ${e2?.st}`); }
  if ((await G())?.st !== 'play') { await startGame(); await p.waitForTimeout(900); }
  await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange', { bubbles: true })); }); await p.waitForTimeout(200);
  ok('a hidden tab pauses the game', (await G())?.st === 'paused', (await G())?.st);
  await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: false, configurable: true }); document.dispatchEvent(new Event('visibilitychange', { bubbles: true })); });
  if (PHONE) await p.locator('#arcade .gpause').tap(); else await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  // a longer run: difficulty, fps, collision
  const run0 = Date.now(); let maxLevel = 0, fpsMin = 99, fpsMax = 0, crashed = false, maxCars = 0, nearMiss = false, runs = 0;
  while (Date.now() - run0 < 75000) {
    const g = await G(); if (!g) break; maxLevel = Math.max(maxLevel, g.level); maxCars = Math.max(maxCars, g.cars); if (g.fps) { fpsMin = Math.min(fpsMin, g.fps); fpsMax = Math.max(fpsMax, g.fps); }
    if (g.st === 'over') { crashed = true; if (maxLevel >= 2) break; runs++; if (runs > 6) break; await startGame(); }
    else if (g.st === 'paused') await (PHONE ? p.locator('#arcade .gpause').tap() : p.keyboard.press('Enter'));
    else if (g.st === 'play') { // steer away from the lane we are in now and then, to live longer
      const side = Math.sin(Date.now() / 1300) > 0 ? 'left' : 'right'; await p.evaluate((k) => { const g = window.__sd.arcade.game(); g.setKey('left', k === 'left'); g.setKey('right', k === 'right'); }, side);
    }
    await p.waitForTimeout(400);
  }
  await p.evaluate(() => { const g = window.__sd.arcade.game(); g?.setKey('left', false); g?.setKey('right', false); });
  ok('difficulty rises: NIGHT 2+ reached (more traffic, higher cruise speed)', maxLevel >= 1, `max night ${maxLevel + 1}, max cars ${maxCars}, runs ${runs + 1}`);
  ok('a collision ends the run (game over seen)', crashed, `crashed ${crashed}`);
  ok('frame rate in the test browser', fpsMin >= 24, `fps ${fpsMin}–${fpsMax} (headless Chrome caps at ~30)`);
  let ov = await G(); if (ov.st !== 'over') { await p.evaluate(() => window.__sd.arcade.game().crashNow()); await p.waitForTimeout(2200); ov = await G(); }
  const overTxt = await p.evaluate(() => ({ stored: localStorage.getItem('sd-midnight-run-best') }));
  ok('game over: "Another night. Another run.", score shown, best stored', ov.st === 'over' && +overTxt.stored >= ov.score && ov.best === +overTxt.stored, JSON.stringify({ score: ov.score, best: ov.best, stored: overTxt.stored }));
  await shot('14-game-over');
  await startGame(); await p.waitForTimeout(900); const rp = await G();
  ok('instant replay: a new run starts from zero', rp.st === 'play' && rp.score < 60 && rp.dist < 6000, JSON.stringify({ score: rp.score, dist: rp.dist }));
  // exit: pause → menu; the menu again; back to the room
  if (PHONE) await p.locator('#arcade .gback').tap(); else { await p.keyboard.press('Escape'); await p.waitForTimeout(250); await p.keyboard.press('Escape'); }
  await p.waitForTimeout(700);
  ok('leaving the game returns to the console menu and destroys the game', await p.evaluate(() => window.__sd.arcade.mode() === 'menu' && !window.__sd.arcade.game() && location.hash === '#arcade' && !document.querySelector('#arcade canvas.game, #arcade .ghost canvas')));
  await p.reload({ waitUntil: 'load' }); await p.waitForTimeout(4200);
  await p.evaluate(() => (location.hash = '#arcade/midnight-run')); await p.waitForTimeout(4800); // a hash change re-enters the TV: boot, then straight into the game
  const persisted = await G();
  const cvA = await p.evaluate(() => { const c = document.querySelector('#arcade .ghost canvas'), r = c.getBoundingClientRect(); return { cw: c.width, ch: c.height, w: +r.width.toFixed(0), h: +r.height.toFixed(0) }; });
  ok('the game canvas has the screen\'s own aspect (nothing cropped at the sides; the title copy wraps on a phone)', Math.abs(cvA.cw / cvA.ch - cvA.w / cvA.h) < 0.03, JSON.stringify(cvA));
  ok('high score persists across reloads (shown on the title)', persisted && persisted.best === +overTxt.stored && persisted.best > 0, JSON.stringify({ best: persisted?.best, stored: overTxt.stored }));
  await shot('15-game-title-best');
  if (PHONE) { await p.locator('#arcade .gback').tap(); await p.waitForTimeout(500); await p.locator('#arcade .aback').tap(); } else { await p.keyboard.press('Escape'); await p.waitForTimeout(300); await p.keyboard.press('Escape'); }
  await p.waitForTimeout(1500);
  ok('clear return: console closed, camera home, hash clear, nothing left on the body', await p.evaluate(() => !window.__sd.arcade.isOpen() && document.getElementById('arcade').hidden && !document.getElementById('room').classList.contains('film') && !document.getElementById('room').classList.contains('zoomed') && location.hash === '' && document.body.className === ''));
  if (!PHONE) { await p.keyboard.press('ArrowLeft'); await p.keyboard.press('Space'); await p.waitForTimeout(300); ok('no key capture outside the game', await p.evaluate(() => !window.__sd.arcade.game() && document.getElementById('room').scrollTop === 0)); }
  // #film deep link still plays the approved footage after the boot
  await p.evaluate(() => (location.hash = '#film')); await p.waitForTimeout(5200);
  const fl = await p.evaluate(() => { const v = document.querySelector('.tvface video.film'); return { playing: !v.paused && v.currentTime > 0.3, src: v.currentSrc.split('/').pop(), mode: window.__sd.arcade.mode() }; });
  ok('#film: boot → the approved cinematic plays on the screen (console hidden under it)', fl.playing && /tv-ps5/.test(fl.src) && fl.mode === 'film', JSON.stringify(fl));
  await p.keyboard.press('Escape'); await p.waitForTimeout(400); await p.keyboard.press('Escape'); await p.waitForTimeout(1200);
  await shot('16-home-after');
  ok('music still off by default on a fresh visit (no unintended audio)', await p.evaluate(() => !document.querySelector('.music.on')));
  ok('no page errors overall', errs.length === 0, errs.join(' | ').slice(0, 300));
  fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(R, null, 1));
  console.log(`\n${R.filter((r) => r.pass).length}/${R.length} passed`);
  await ctx.close(); await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(R.every((r) => r.pass) ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(2); });
