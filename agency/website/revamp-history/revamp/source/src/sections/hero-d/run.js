// hero-d choreography (from design/hero-tests/d/main.js). One loop drives everything.
// The cover runs on a clock: the logo comes first, in the middle; the headline arrives under it one line at a time (each
// arrival moves what is already there up, so the stack stays centred); then on its own the cover closes into a ticker
// curtain: the word leaves, the logo's mark shrinks to the middle and grows into the 3D logo (one logo all the way through),
// while the cover rises into the header band. The 3D logo then glides to its place beside the words.
// A click on the logo blasts it open and the page then scrolls on by itself to the offer under the hero.
// From there scroll takes over: the shell drifts off the logo, then the film frame grows.
// The loop never reads layout: sizes are measured once (and on resize), and every frame only writes transforms and opacity.
import { clamp, smooth, lerp, PHONE, film } from './util.js';
import { lenis } from '../../lib/motion.js';
import { createFx } from './fx.js';

const $ = (s) => document.querySelector(s);
const norm = (x, a, b) => clamp((x - a) / (b - a));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const rnd = (a, b) => a + Math.random() * (b - a);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = PHONE.matches;
// stacked: phones, and tablets held upright. The words sit on top, the mark in the middle, the button at the bottom.
const stackedMQ = matchMedia('(max-width: 767px), (max-width: 1100px) and (orientation: portrait)'), stacked = stackedMQ.matches;
stackedMQ.addEventListener('change', () => location.reload()); // the 3D framing is set up for one layout
const query = new URLSearchParams(location.search); // switches: ?stress=3 draws each 3D frame three times, ?q=3 starts at the lowest quality level, ?lines=parallel adds three straight lines along the logo's slant, ?lines=curved the earlier three curves (default: no lines)

const cover = $('#cover'), bg = $('#coverBg'), wm = $('#bigWm'), cwMark = $('#cwMark'), cwWord = $('#cwWord'), fly = $('#fly'), flyInk = fly.children[1], flyBrand = fly.children[2], flyGlow = fly.children[0], h1 = $('#h1'), beats = [...h1.children], stack = $('#stack'), band = $('#band'), track = $('#track');
const hero = $('#hero'), stage = $('#stage'), s2 = $('#s2'), words = [...$('#s2t').children], sub = $('#s2sub'), tips = $('#s2tips'), fixes = $('#s2fixes'), cells = [...fixes.children], glc = $('#gl'), fxc = $('#fx'), hintEl = $('#s2hint');
const filmSec = $('#filmSec'), grow = $('#grow'), frame = $('#frame'), end = $('#end');
if (stacked) { $('#touchWord').textContent = 'Tap'; $('#blastTip').innerHTML = '<b>Tap</b> the logo'; }

// ---- the cover's clock (seconds)
const BEATS = [0.9, 1.5, 2.1].slice(0, beats.length); // the logo stands alone first; then each line of the headline comes in under it
const AUTO = { wait: 0.45, dur: 4 };           // after a click on the logo: how long the open logo stands, how long the page takes to scroll on to the offer
const HOLD = BEATS[BEATS.length - 1] + 1.5;    // the cover stands this long in all, then closes on its own
// the closing, from the moment it starts: the word and the lines go, the mark shrinks to the middle (MID), the cover rises
// into the header (RISE) while the mark grows to the 3D logo's size (GROW); the 3D logo takes over (HAND) and glides aside (GLIDE)
const MID = [0.12, 0.62], RISE = [0.45, 1.25], GROW = [0.55, 1.3], HAND = 1.3, GLIDE = [1.45, 2.6];
const CLOSE = RISE[1];
const UI_AT = 1.85;                            // the stage's words come in as the logo starts to glide aside
const SETTLED = Math.max(GLIDE[1], UI_AT + 1.2) + 0.2;
// ---- scroll (share of the stage's runway)
const OUT0 = 0.06, OUT1 = 0.8;                 // the shell drifts off between these
// ---- hold to blast (seconds): charge before the blast, blast ramp, reassembly
const CHARGE = 0.5, RAMP = 0.83, BACK = 0.67;
// ---- film frame: start scale, start lift, lead-in (share of the viewport)
const S0 = phone ? 0.5 : 0.4, TY0 = phone ? -60 : -100, LEAD = 0.55;
const COPIES = 9;

track.innerHTML = ('<span class="hd-tk hd-tk--wm"><svg viewBox="0 0 558.67 71.66"><use href="#wm"/></svg></span>'
  + '<span class="hd-tk">AI services agency for D2C brands<br>Build, automate, grow</span>'
  + '<span class="hd-tk">We put AI to work<br>for growing brands.</span>'
  + '<span class="hd-tk">Free 30-minute call<br>Your store, ads or workflows</span>').repeat(COPIES);

// the ticker runs while the band floats; once docked it glides to rest with a wordmark on the left gutter
let run = 0, rest0 = -1, restTo = 0, restT = 0, tickerDone = false;
const alignedRun = () => (((x0 - (gutter - wmLeft)) % setW) + setW) % setW;
const placeTicker = () => { track.style.transform = `translate3d(${(x0 - (run % setW)).toFixed(1)}px,0,0)`; };

// ---- measures: read once, and again on resize
let vw = innerWidth, vh = innerHeight, ch = innerHeight, STRIP = 48, BAND = 64, offerTop = 0, heroTop = 0, heroH = 1, growTop = 0, growH = 1;
let setW = 600, x0 = 0, gutter = 16, wmLeft = 0;
const F = { x0: 0, y0: 0, s0: 0.1, xm: 0, ym: 0, w: 100, h: 100 }; // the flying mark: its start (the mark inside the cover's wordmark), the middle, its size as the 3D logo
function measure() {
  vw = innerWidth; vh = stage.clientHeight;
  const cs = getComputedStyle(document.documentElement); STRIP = parseFloat(cs.getPropertyValue('--strip-h')) || 48; BAND = parseFloat(cs.getPropertyValue('--band-h')) || 64;
  const y = scrollY; heroTop = hero.getBoundingClientRect().top + y; heroH = hero.offsetHeight; growTop = grow.getBoundingClientRect().top + y; growH = grow.offsetHeight; offerTop = filmSec.getBoundingClientRect().top + y;
  const first = track.firstElementChild; setW = track.scrollWidth / COPIES; wmLeft = first.offsetLeft; gutter = Math.min(56, Math.max(16, vw * 0.04));
  x0 = vw / 2 - 3 * setW - (first.offsetLeft + first.offsetWidth / 2); // a wordmark sits dead centre when the band forms
  if (!docked) { // the flying mark is drawn at the size the 3D logo stands at in the middle of the stage (scene.js fit(): flatK), and scaled down from there
    ch = cover.clientHeight; const W = stage.clientWidth, H = stage.clientHeight, st = stage.getBoundingClientRect();
    F.h = Math.min(H * (stacked ? 0.42 : 0.52), W * (stacked ? 0.78 : 0.5) * (179.18 / 183.23)); F.w = F.h * (183.23 / 179.18);
    F.xm = st.left + W / 2; F.ym = st.top + H / 2;
    const r = wm.firstElementChild.getBoundingClientRect(); // the mark is the first 76.95 of the wordmark's 558.67 units, full height
    F.s0 = r.height / F.h; F.x0 = r.left + (r.width * (76.95 / 558.67)) / 2; F.y0 = r.top + r.height / 2;
    fly.style.width = `${F.w.toFixed(1)}px`; fly.style.height = `${F.h.toFixed(1)}px`;
  }
  if (tickerDone) run = alignedRun();
  placeTicker();
  const em = parseFloat(getComputedStyle(h1).fontSize);
  adv = items.map((el, i) => (i < items.length - 1 ? items[i + 1].offsetTop - el.offsetTop : el.offsetHeight - 0.14 * em)); // the height each item adds to the stack
  if (!docked && shown >= 0) setBeats(shown);
}
/** The stack with n lines of the headline in. The logo and the lines so far sit together in the middle, so each arrival moves the earlier ones up. */
const items = [wm, ...beats]; // the logo is the first item of the stack, always shown
let adv = items.map(() => 0), shown = -1;
function setBeats(n) {
  shown = n;
  items.forEach((el, i) => {
    let rest = 0; for (let j = Math.max(n + 1, i + 1); j < items.length; j++) rest += adv[j]; // the room still held for the lines to come
    el.style.setProperty('--o', `${(rest / 2).toFixed(1)}px`); if (i) el.classList.toggle('is-on', i - 1 < n);
  });
}
/** Where the words are (stage px). The long lines fade out before they reach these. */
function wordRooms() {
  const W = stage.clientWidth, H = stage.clientHeight, foot = { x: 0, r: W, y: (stacked ? fixes : tips).offsetTop - 6, b: H };
  if (stacked) return [{ x: 0, r: W, y: 0, b: sub.offsetTop + sub.offsetHeight + 6 }, foot];
  const cta = $('#s2cta');
  return [{ x: 0, r: Math.max(...words.map((el) => el.offsetLeft + el.offsetWidth), cta.offsetLeft + cta.offsetWidth) + 8, y: $('.hd-s2__eyebrow').offsetTop - 10, b: cta.offsetTop + cta.offsetHeight + 10 }, foot];
}
/** The room the words leave free on the stage: the mark is framed inside it. */
function markRoom() {
  const W = stage.clientWidth, H = stage.clientHeight;
  if (stacked) { const top = sub.offsetTop + sub.offsetHeight + 14, bottom = fixes.offsetTop - 14; return { cx: W / 2, cy: (top + bottom) / 2, w: W * 0.72, h: Math.min(H * 0.4, bottom - top) }; }
  const left = Math.max(...words.map((el) => el.offsetLeft + el.offsetWidth)) + Math.max(36, W * 0.03), right = W - gutter;
  const top = STRIP + H * 0.05, bottom = tips.offsetTop - 12;
  return { cx: (left + right) / 2, cy: (top + bottom) / 2, w: right - left, h: Math.min(H * 0.5, bottom - top) };
}

// ---- scroll
let pT = 0, p = -1, gT = 0, g = -1, sy = 0;
function read() { sy = scrollY; pT = clamp((sy - heroTop) / Math.max(1, heroH - vh)); gT = clamp((vh * LEAD - (growTop - sy)) / (vh * LEAD)); }
addEventListener('scroll', read, { passive: true });
addEventListener('resize', () => { measure(); read(); last.g = -1; sizeStage(); if (S >= 0 && !docked) coverFrame(); }, { passive: true });

// ---- the cover
let started = false, T = 0, S = -1, hurry = false, docked = false, settled = false;
const last = { g: -1, a: -1, act: -2, rx: '', ry: '', j: 0, own: true };
function coverFrame() {
  const o = ease(norm(S, RISE[0], RISE[1])); // the cover rises from the bottom into the header strip
  bg.style.transform = `scaleY(${lerp(1, STRIP / ch, o).toFixed(5)})`;
  const out = norm(S, 0, 0.3); h1.style.opacity = 1 - out; h1.style.transform = `translate3d(0,${(-30 * out).toFixed(1)}px,0)`;
  cwWord.style.opacity = 1 - norm(S, 0, 0.25); // the word goes with the lines; the mark leaves the wordmark at once and flies on its own
  if (S >= 0 && !docked) flyFrame();
  if (o >= 1) dock();
}
/** The mark on its way: shrinks a little as it comes to the middle, then grows to the 3D logo and turns from cover ink to the brand colour over the night. */
function flyFrame() {
  const m = ease(norm(S, MID[0], MID[1])), gr = ease(norm(S, GROW[0], GROW[1]));
  const s = lerp(lerp(F.s0, F.s0 * 0.82, m), 1, gr), x = lerp(F.x0, F.xm, m), y = lerp(F.y0, F.ym, m);
  fly.style.transform = `translate3d(${(x - F.w / 2).toFixed(1)}px,${(y - F.h / 2).toFixed(1)}px,0) scale(${s.toFixed(4)})`;
  fly.style.opacity = noScene ? 1 - norm(S, HAND, HAND + 0.4) : 1 - norm(S, HAND, HAND + 0.22);
  const c = smooth(norm(S, 0.6, 1.05)); flyBrand.style.opacity = c; flyInk.style.opacity = 1 - c; flyGlow.style.opacity = 0.75 * smooth(norm(S, 0.85, HAND));
}
function dock() { if (docked) return; docked = true; cover.classList.add('is-docked'); tickerDone = true; run = alignedRun(); placeTicker(); for (const el of [bg, band, wm, h1, cwWord]) el.removeAttribute('style'); }
function ticker(dt) {
  if (!docked) return;
  {
    if (rest0 < 0) { rest0 = run; const cur = x0 - (run % setW); const aligned = gutter - wmLeft; let stop = aligned - Math.ceil((aligned - cur) / setW) * setW; if (cur - stop < 40) stop -= setW; restTo = run + (cur - stop); restT = 0; }
    restT = Math.min(1, restT + dt / 1.1); run = rest0 + (restTo - rest0) * (1 - Math.pow(1 - restT, 3)); if (restT >= 1) tickerDone = true;
  }
  placeTicker();
}
/** Straight to the docked page: reduced motion, or a page opened part-way down. */
function skip() { started = true; S = SETTLED; settled = true; cover.classList.add('is-in'); fly.hidden = true; setBeats(beats.length); dock(); tickerDone = true; run = alignedRun(); placeTicker(); s2.classList.add('is-in'); boot(); }
document.fonts.ready.then(() => {
  measure(); read();
  if (reduced || sy > vh * 0.5) return skip();
  setBeats(0); cover.classList.add('is-in'); started = true; glc.style.opacity = 0; // the 3D logo shows only when the flying mark reaches it
  requestAnimationFrame(() => requestAnimationFrame(boot)); // the entrance is on screen and running before the 3D scene starts loading
});
addEventListener('load', () => { measure(); read(); });

// ---- stage: the 3D scene loads behind the cover; the 2D layer carries the lines and the electricity
const fx = createFx(fxc, { phone: stacked });
let scene = null, sceneUp = false, noScene = false, booting = false;
const pace = []; // frame times seen before the 3D scene draws: they tell the display's own rhythm (60, 120 or a 30 Hz monitor)
/** Tells the scene how long a frame may take before it should draw fewer pixels: a little over the display's own beat. */
function setBeat() { const s = [...pace].sort((a, b) => a - b); scene?.setBudget(s.length >= 4 ? Math.max(s[Math.floor(s.length * 0.25)] * 1.45, 1 / 48) : null); }
function sizeStage() {
  const w = stage.clientWidth, h = stage.clientHeight; fx.resize(w, h); if (!scene) return;
  scene.resize(w, h); const m = scene.setFrame(markRoom()); fx.setKeepOut(wordRooms());
  // for the audit and recording tools: the box the mark rests in, and one point on each line to aim a pointer at
  stage.dataset.mark = [m.x, m.y, m.w, m.h].map(Math.round).join(','); stage.dataset.aim = fx.lines.filter((L) => L.ok).map((L) => { let i = 20; while (i < 100 && (L.w[i] < 1 || Math.abs(i - 54.5) < 14)) i++; return `${Math.round(L.x[i])},${Math.round(L.y[i])}`; }).join(';');
}
sizeStage();
async function boot() {
  if (booting) return; booting = true;
  try {
    const m = await import('./scene.js');
    scene = m.createScene(glc, { phone: stacked, reduced, stress: +query.get('stress') || 1, level: +query.get('q') || 0 });
    sizeStage(); // sized and framed before anything asks it where the mark is
    // long lines around the mark: none by default. ?lines=parallel: three straight lines, one through the knee of each chevron, along the
    // slant of the logo's lower arm. ?lines=curved: the earlier curves, [from x, y] -> [to x, y] as shares of the stage.
    const mode = query.get('lines');
    const slant = () => { const a = scene.restFoot(1), b = scene.restAnchor(1); if (!a || !b) return null; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    const curves = stacked ? [[[-0.1, 0.8], [1.1, 0.3]], [[-0.1, 0.33], [1.1, 0.76]], [[0.93, 0.28], [0.46, 0.9]]] : [[[-0.03, 0.95], [1.03, 0.1]], [[-0.03, 0.1], [1.03, 0.9]], [[0.42, -0.05], [0.97, 1.05]]];
    const defs = mode === 'parallel' ? [0, 1, 2].map((k) => ({ dir: slant, anchor: () => scene.restAnchor(k) })) : mode === 'curved' ? curves.map(([a, b], k) => ({ a, b, anchor: () => scene.restAnchor(k) })) : [];
    fx.setLines(defs); sizeStage();
    if (!defs.length) $('#tipTouch').hidden = true;
    fx.onZap = (power, x, y) => scene.zap(power, (x / vw) * 2 - 1, (y / vh) * 2 - 1);
    fx.onArrive = (li, power) => { scene.kick(li, power); if (power >= 1) scene.zap(1.2); struck = li; struckT = 1.1; }; // line k lands on chevron k
    await scene.ready();
    scene.setExplode(1, 1); scene.setFlat(1); scene.update(0, 0); // one frame behind the cover: nothing is left to set up when it opens
    sceneUp = true; setBeat();
  } catch (err) { console.warn('3D stage off:', err); scene = null; noScene = true; $('#fallback').hidden = false; glc.hidden = true; hintEl.hidden = true; }
}

// ---- pointer: touch a line, hold to blast
let interactive = false, holding = false, holdT = 0, blast = 0, charge = 0, hx = 0, hy = 0, touchTimer = 0, touchAt = null, wasBlast = false, crawl = 0, hoverChev = -1, hoverCell = -1, struck = -1, struckT = 0;
// the three cells under the hero answer the three lines of the title: pointing at one lights its chevron
cells.slice(0, 3).forEach((li, k) => { li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hoverCell = k; }); li.addEventListener('pointerleave', () => { hoverCell = -1; }); li.addEventListener('click', () => { struck = k; struckT = 2.8; }); });
const local = (e) => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
function probe(x, y, click, coarse) {
  const h = fx.hit(x, y); if (!h) return;
  const L = fx.lines[h.li];
  if (click) { if (h.d < (coarse ? 38 : 26)) { fx.touch(h.li, h.idx, 1.4); L.armed = false; } return; }
  if (h.d < 46) L.glow = Math.max(L.glow, (1 - h.d / 46) * 0.55);
  if (h.d < 14 && L.armed) { L.armed = false; fx.touch(h.li, h.idx, 1); }
  for (const o of fx.lines) if (!o.armed && (o !== L || h.d > 24)) o.armed = true; // re-arm once the pointer has left a line
  stage.style.cursor = h.d < 18 ? 'pointer' : '';
}
let lastX = 0, lastY = 0;
stage.addEventListener('pointermove', (e) => {
  lastX = e.clientX; lastY = e.clientY;
  const [x, y] = local(e); hx = x; hy = y; scene?.setPointer((x / vw) * 2 - 1, (y / vh) * 2 - 1);
  if (touchAt && Math.hypot(x - touchAt[0], y - touchAt[1]) > 12) release();
  if (e.pointerType === 'mouse' && interactive) { probe(x, y, false, false); const n = scene.nearestPiece(x, y); hoverChev = n.d < 64 ? n.chev : -1; if (!fx.lines.length) stage.style.cursor = n.d < 90 ? 'pointer' : ''; overLogo(n.d < 90); }
});
stage.addEventListener('pointerdown', (e) => {
  if (!interactive || e.target.closest('a,button,li') || (e.pointerType === 'mouse' && e.button !== 0)) return;
  const [x, y] = local(e); hx = x; hy = y; const coarse = e.pointerType !== 'mouse';
  probe(x, y, true, coarse);
  if (coarse) { const n = scene.nearestPiece(x, y); if (n.d < 70) { struck = n.chev; struckT = 2.8; } } // a finger on a chevron: its line of the title and its answer light up
  if (!coarse) { holding = true; holdT = 0; } else { touchAt = [x, y]; touchTimer = setTimeout(() => { holding = true; holdT = 0.2; }, 200); } // a finger that stays put, not a scroll
});
function release() { holding = false; clearTimeout(touchTimer); touchAt = null; }
// Every blast ends the same way: the open logo stands a moment, then the page scrolls on to the film by itself. A hold
// blasts for as long as it is held and scrolls on release; a click (or tap) on the logo does both on its own. Any wheel,
// touch or key hands the scroll back to the visitor.
let latched = false, auto = null, downAt = 0, downOn = false, isOver = false;
// over the logo the site's cursor disc reads "Hold to blast" (the stage becomes its own cursor zone); elsewhere it reads "Scroll"
function overLogo(on) { if (on === isOver) return; isOver = on; if (on) { stage.dataset.cursor = 'Hold to blast'; stage.dataset.cursorSize = '136'; } else { delete stage.dataset.cursor; delete stage.dataset.cursorSize; } }
const onLogo = (x, y) => scene.nearestPiece(x, y).d < 90;
stage.addEventListener('pointerdown', (e) => { if (!interactive || e.target.closest('a,button,li')) { downOn = false; return; } const [x, y] = local(e); downAt = performance.now(); downOn = onLogo(x, y); });
stage.addEventListener('pointerup', (e) => {
  if (reduced || !interactive) return;
  if (wasBlast) { latched = true; auto = null; return; } // a hold that reached the blast: let go, and the page scrolls on
  if (!downOn || performance.now() - downAt > 350) return; const [x, y] = local(e); if (onLogo(x, y)) { latched = true; auto = null; } // a click on the logo: the same, on its own
});
for (const n of ['wheel', 'touchstart', 'keydown']) addEventListener(n, () => { if (auto) { auto = null; latched = false; } }, { passive: true });
for (const n of ['pointerup', 'pointercancel', 'pointerleave']) stage.addEventListener(n, release);
stage.addEventListener('pointerleave', () => { hoverChev = -1; overLogo(false); });
stage.addEventListener('contextmenu', (e) => e.preventDefault());

// ---- film
const reel = film($('#film'), { desk: 'media/hero-1080.mp4', phone: 'media/hero-720.mp4' });
document.body.classList.add('hd-own'); // while this section is on screen, its docked band is the header

// ---- the loop
const tilt = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
let then = performance.now(), t = 0, wordsIn = false;
function tick(now) {
  const real = (now - then) / 1000, dt = Math.min(0.05, real); then = now; t += dt;
  if ((!sceneUp || S < 0) && real > 0.003 && real < 0.1 && pace.length < 400) pace.push(real); // only frames in which the 3D scene is not drawing
  const k = 1 - Math.exp(-dt * 11);
  p = p < 0 ? pT : Math.abs(pT - p) < 0.0003 ? pT : p + (pT - p) * k;
  g = g < 0 ? gT : Math.abs(gT - g) < 0.0003 ? gT : g + (gT - g) * k;

  // 1 · the cover, on its clock. Scrolling during the opening hurries it along instead of fighting it.
  if (started && !settled) {
    if (pT > 0.002) hurry = true;
    if (S < 0) {
      T += dt; const n = hurry ? beats.length : BEATS.filter((b) => T >= b).length; if (n !== shown) setBeats(n);
      if ((T >= HOLD || hurry) && (sceneUp || noScene || hurry || T >= HOLD + 2.5)) { S = 0; cover.classList.add('is-live'); setBeat(); measure(); cwMark.style.opacity = 0; }
    }
    else S += dt * (hurry ? (pT > 0.3 ? 3.2 : 1.6) : 1);
    if (S >= 0 && !docked) coverFrame();
    if (S >= 0 && S < HAND + 0.5) { if (docked) flyFrame(); glc.style.opacity = smooth(norm(S, HAND - 0.1, HAND + 0.12)); }
    else if (S >= HAND + 0.5 && !fly.hidden) { fly.hidden = true; glc.style.removeProperty('opacity'); }
    if (S >= SETTLED) settled = true;
  }
  if (S >= CLOSE && !tickerDone) ticker(dt);

  // 2 · the stage: assembles on the clock, comes apart on the scroll
  const flatIn = settled ? 0 : S < 0 ? 1 : 1 - smooth(norm(S, GLIDE[0], GLIDE[1])), eOut = Math.pow(norm(p, OUT0, OUT1), 1.35); // whole from the start: it faces the visitor in the middle, where the flying mark hands over, then glides aside
  const a = (settled ? 1 : smooth(norm(S, UI_AT, UI_AT + 0.5))) * (1 - smooth(norm(p, 0.08, 0.3)));
  if (a !== last.a) { last.a = a; s2.style.opacity = a; s2.style.visibility = a <= 0 ? 'hidden' : ''; }
  if (!wordsIn && S >= UI_AT) { wordsIn = true; s2.classList.add('is-in'); }
  interactive = sceneUp && S > UI_AT + 0.7 && p < OUT0;
  if (!interactive && holding) release();
  if (!interactive && isOver) { overLogo(false); stage.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse', clientX: lastX, clientY: lastY })); } // tell the cursor disc at once, without waiting for the pointer to move
  if (sceneUp && S >= 0 && sy < heroTop + heroH) {
    const eIn = Math.pow(flatIn, 0.7); // the shell is open while the logo faces the visitor (so the 3D logo is the same bright mark that flew in), and closes round it as it glides aside
    scene.setExplode(Math.max(eIn, eOut * 0.9), Math.max(eIn, eOut));
    scene.setFlat(Math.max(flatIn, smooth(norm(p, OUT0 + 0.02, 0.5))), smooth(norm(p, 0.4, 1))); // open shell: the logo faces the visitor, and the view moves in on it
    // hold: half a second of charge, then the blast ramps and stays open until release
    const held = holding || latched; if (held) holdT += dt; else if (blast <= 0) holdT = 0;
    const charging = held && holdT < CHARGE;
    charge = charging ? Math.min(1, holdT / CHARGE) : Math.max(0, charge - dt / 0.25);
    if (held && holdT >= CHARGE) blast = Math.min(1, blast + dt / RAMP); else blast = Math.max(0, blast - dt / BACK);
    scene.setCharge(held ? Math.max(charge, blast > 0 ? 1 : 0) : charge); scene.setBlast(blast);
    if (latched && !auto && blast >= 1 && holdT >= CHARGE + RAMP + AUTO.wait) { // open and seen: scroll on (through the site's smooth scroll where it runs)
      auto = { from: sy, to: offerTop, t: 0, smooth: !!lenis }; if (lenis) lenis.scrollTo(auto.to, { duration: AUTO.dur, easing: ease }); // it stops on the offer ("A free 30-minute call...") so it is read; the film is the visitor's own next scroll
    }
    if (latched && p > 0.55) latched = false; // by now the scroll itself holds the shell open
    if (held && holdT >= CHARGE && !wasBlast) { // the moment it goes
      wasBlast = true; const c = scene.centre(); fx.flash(c[0], c[1]); fx.shock(c[0], c[1], { r: Math.max(vw, vh) * 0.42 }); fx.sparks(c[0], c[1], stacked ? 30 : 60);
      scene.zap(2); tilt.vx += rnd(50, 90) * (Math.random() < 0.5 ? -1 : 1); tilt.vy += rnd(70, 120) * (hx > vw / 2 ? -1 : 1); navigator.vibrate?.(18);
    }
    if (blast <= 0) wasBlast = false;
    if (charging || (held && blast < 1)) { // arcs crawl over the mark while it charges
      crawl -= dt; if (crawl <= 0) { crawl = lerp(0.14, 0.045, charge); const i = Math.floor(Math.random() * scene.count), j = Math.floor(Math.random() * scene.count); const A = scene.pieceScreen(i), B = scene.pieceScreen(j); if (A && B && i !== j) fx.bolt(A, B, { life: rnd(0.06, 0.15), width: 1.1, rough: 0.34 }); if (A && Math.random() < 0.5) fx.bolt([hx, hy], A, { life: 0.1, width: 1, rough: 0.3 }); scene.zap(0.25); }
    }
    fx.setRing(charging ? { x: hx, y: hy, c: charge } : null);
    // nothing glows on its own: a chevron and its cell under the hero light up only under the pointer, or when a touched line lands on it
    if (struckT > 0) struckT -= dt;
    const act = interactive && !held && blast <= 0 ? (hoverCell >= 0 ? hoverCell : hoverChev >= 0 ? hoverChev : struckT > 0 ? struck : -1) : -1;
    if (act !== last.act) { last.act = act; cells.forEach((el, i) => el.classList.toggle('on', i === act)); fixes.classList.toggle('has-on', act >= 0); scene.setActive(act); }
    // the words lean away while the blast is open, spring back on release, and tremble while it charges
    tilt.tx = blast * (hy > vh / 2 ? 5 : -5); tilt.ty = blast * (hx > vw / 2 ? -8 : 8);
    tilt.vx += ((tilt.tx - tilt.x) * 90 - tilt.vx * 11) * dt; tilt.vy += ((tilt.ty - tilt.y) * 90 - tilt.vy * 11) * dt; tilt.x += tilt.vx * dt; tilt.y += tilt.vy * dt;
    const rx = tilt.x.toFixed(2), ry = tilt.y.toFixed(2);
    if (rx !== last.rx || ry !== last.ry) { last.rx = rx; last.ry = ry; s2.style.setProperty('--rx', `${rx}deg`); s2.style.setProperty('--ry', `${ry}deg`); }
    const j = charging && !reduced ? charge * 2.5 : 0;
    if (j > 0 || last.j > 0) { last.j = j; s2.style.setProperty('--jx', `${((Math.random() - 0.5) * 2 * j).toFixed(1)}px`); s2.style.setProperty('--jy', `${((Math.random() - 0.5) * 1.5 * j).toFixed(1)}px`); }
    fx.reveal = (settled ? 1 : smooth(norm(S, UI_AT + 0.1, UI_AT + 1.1))) * (1 - smooth(norm(p, 0.03, 0.2)));
    scene.update(dt, t); fx.frame(dt);
  }

  // the page scrolling itself on after a click on the logo
  if (auto) { auto.t += dt; const k = Math.min(1, auto.t / AUTO.dur); if (!auto.smooth) scrollTo(0, auto.from + (auto.to - auto.from) * ease(k)); if (k >= 1) auto = null; }
  // past the film the band leaves and the site's own header takes over
  const own = sy < growTop + growH - vh * 0.6; if (own !== last.own) { last.own = own; document.body.classList.toggle('hd-own', own); cover.classList.toggle('is-away', !own); }

  // 3 · film frame: .4 -> 1 as its section comes up, then it holds for a screen
  if (g !== last.g) {
    last.g = g; const s = lerp(S0, 1, g);
    frame.style.transform = `translate3d(0,${(lerp(TY0, 0, g) * (vh / 900)).toFixed(1)}px,0) scale(${s.toFixed(4)})`;
    frame.style.borderRadius = `${((1 - g) * 14 / s).toFixed(1)}px`;
    end.style.opacity = norm(g, 0.9, 1);
  }
  const gt = growTop - sy; reel.set(gt < vh * 1.1 && gt + growH > 0);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
