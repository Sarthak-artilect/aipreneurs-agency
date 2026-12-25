// Test D choreography. One loop: reads the scroll, eases it, and drives the cover, the 3D stage and the film frame.
import { clamp, smooth, lerp, PHONE, film } from '../shared.js';
import { createFx } from './fx.js';

const $ = (s) => document.querySelector(s);
const norm = (x, a, b) => clamp((x - a) / (b - a));
const rnd = (a, b) => a + Math.random() * (b - a);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = PHONE.matches;

const cover = $('#cover'), big = $('#big'), wm = $('#bigWm'), rest = $('#rest'), hint = $('#hint'), band = $('#band'), track = $('#track');
const hero = $('#hero'), stage = $('#stage'), s2 = $('#s2'), title = $('#s2t'), glc = $('#gl'), fxc = $('#fx'), hintEl = $('#s2hint');
const grow = $('#grow'), frame = $('#frame'), end = $('#end');
if (phone) $('#touchWord').textContent = 'Tap';

// ---- measures
const BAND = phone ? 54 : 64, STRIP = phone ? 40 : 44, TICK = phone ? 15 : 17, COPIES = 9;
const HOLD = 0.5, RAMP = 0.83, BACK = 0.67; // seconds: charge before the blast, blast ramp, reassembly
const S0 = phone ? 0.5 : 0.4, TY0 = phone ? -60 : -100, LEAD = 0.55; // film frame: start scale, start lift, lead-in (share of the viewport)
let vw = innerWidth, vh = innerHeight, dy = 0, sT = 0.1, setW = 600, x0 = 0, gutter = 16, wmLeft = 0;
track.innerHTML = ('<span class="tk tk--wm"><svg viewBox="0 0 558.67 71.66"><use href="#wm"/></svg></span>'
  + '<span class="tk">AI services agency for D2C brands<br>Build, automate, grow</span>'
  + '<span class="tk">28.4595° N, 77.0266° E<br>Gurugram, India</span>'
  + '<span class="tk">Free 30-minute call<br>Your store, ads or workflows</span>').repeat(COPIES);
function measure() {
  vw = innerWidth; vh = innerHeight;
  const h = wm.offsetHeight || 1; dy = vh / 2 - (wm.offsetTop + h / 2); sT = TICK / h;
  cover.style.setProperty('--wm-dy', `${dy.toFixed(1)}px`);
  setW = track.scrollWidth / COPIES; const first = track.firstElementChild;
  x0 = vw / 2 - 3 * setW - (first.offsetLeft + first.offsetWidth / 2); // a wordmark sits dead centre when the band forms
  wmLeft = first.offsetLeft; gutter = parseFloat(getComputedStyle(band).getPropertyValue('--gutter-px')) || Math.min(56, Math.max(16, vw * 0.04));
}

// ---- intro (time): the wordmark writes itself in the middle, then settles above the first line
let live = false;
const goLive = () => { if (live) return; live = true; cover.classList.add('is-typed', 'is-rest', 'is-live'); last.o = -1; };
const last = { o: -1, d: -1, g: -1, a: -1 };
document.fonts.ready.then(() => {
  measure(); read();
  if (reduced) return goLive();
  requestAnimationFrame(() => { cover.classList.add('is-typed'); setTimeout(() => cover.classList.add('is-rest'), 1350); setTimeout(goLive, 1350 + 1700); });
});

// ---- scroll
let pT = 0, p = -1, gT = 0, g = -1;
function read() {
  const r = hero.getBoundingClientRect(); pT = clamp(-r.top / (hero.offsetHeight - vh));
  const gr = grow.getBoundingClientRect(); gT = clamp((vh * LEAD - gr.top) / (vh * LEAD));
}
addEventListener('scroll', read, { passive: true });
addEventListener('resize', () => { measure(); read(); last.o = last.g = -1; sizeStage(); }, { passive: true });

// ---- stage: the 3D scene loads after the first paint; the 2D layer carries the lines and the electricity
const fx = createFx(fxc, { phone });
let scene = null;
function sizeStage() { const w = stage.clientWidth, h = stage.clientHeight; fx.resize(w, h); scene?.resize(w, h); }
sizeStage();
const boot = async () => {
  try {
    const m = await import('./scene.js'); scene = m.createScene(glc, { phone, reduced }); sizeStage();
    // five lines: left edge -> through an anchor on the mark -> right edge
    const ys = phone ? [[0.36, 0.2], [0.52, 0.5], [0.78, 0.6], [0.9, 0.36], [0.24, 0.72]] : [[0.62, 0.1], [0.84, 0.3], [0.97, 0.52], [0.3, 0.86], [0.16, 0.62]];
    fx.setLines(ys.map(([y0, y1], i) => ({ y0, y1, anchor: () => scene.homeScreen(scene.anchors[i]) })));
    fx.onZap = (power, x, y) => scene.zap(power, (x / vw) * 2 - 1, (y / vh) * 2 - 1);
    fx.onArrive = (li, power) => { const k = scene.chevronOf(scene.anchors[li]); scene.kick(k, power); if (power >= 1) scene.zap(1.2); };
  } catch (err) { console.warn('3D stage off:', err); $('#fallback').hidden = false; glc.hidden = true; hintEl.hidden = true; }
};
// load it once the wordmark has settled, or at the first sign the visitor is moving on
let booted = false; const bootOnce = () => { if (booted) return; booted = true; boot(); };
setTimeout(bootOnce, reduced ? 300 : 2500); for (const n of ['scroll', 'pointerdown', 'keydown', 'wheel', 'touchstart']) addEventListener(n, bootOnce, { passive: true, once: true });

// ---- pointer: touch a line, hold to blast
let interactive = false, holding = false, holdT = 0, blast = 0, charge = 0, hx = 0, hy = 0, touchTimer = 0, touchAt = null, wasBlast = false, crawl = 0, hoverChev = -1;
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
stage.addEventListener('pointermove', (e) => {
  const [x, y] = local(e); hx = x; hy = y; scene?.setPointer((x / vw) * 2 - 1, (y / vh) * 2 - 1);
  if (touchAt && Math.hypot(x - touchAt[0], y - touchAt[1]) > 12) release();
  if (e.pointerType === 'mouse' && interactive && scene) { probe(x, y, false, false); const n = scene.nearestPiece(x, y); hoverChev = n.d < 64 ? n.chev : -1; }
});
stage.addEventListener('pointerdown', (e) => {
  if (!interactive || !scene || e.target.closest('a,button') || (e.pointerType === 'mouse' && e.button !== 0)) return;
  const [x, y] = local(e); hx = x; hy = y; const coarse = e.pointerType !== 'mouse';
  probe(x, y, true, coarse);
  if (!coarse) { holding = true; holdT = 0; } else { touchAt = [x, y]; touchTimer = setTimeout(() => { holding = true; holdT = 0.2; }, 200); } // a finger that stays put, not a scroll
});
function release() { holding = false; clearTimeout(touchTimer); touchAt = null; }
for (const n of ['pointerup', 'pointercancel', 'pointerleave']) stage.addEventListener(n, release);
stage.addEventListener('contextmenu', (e) => e.preventDefault());

// ---- film
const reel = film($('#film'), { desk: 'media/hero-1080.mp4', phone: 'media/hero-720.mp4' });

// ---- the loop
const tilt = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
let then = performance.now(), t = 0, run = 0, active = 0, cycle = 0, rest0 = -1, restTo = 0, restT = 0;
function tick(now) {
  const dt = Math.min(0.05, (now - then) / 1000); then = now; t += dt;
  const k = 1 - Math.exp(-dt * 11);
  p = p < 0 ? pT : Math.abs(pT - p) < 0.0003 ? pT : p + (pT - p) * k;
  g = g < 0 ? gT : Math.abs(gT - g) < 0.0003 ? gT : g + (gT - g) * k;
  if (!live && pT > 0.004) goLive();

  // 1 · cover: closes to the band (o), then the band rides up and docks (d)
  const o = smooth(norm(p, 0, 0.17)), d = smooth(norm(p, 0.17, 0.27));
  if (o !== last.o || d !== last.d) {
    last.o = o; last.d = d;
    const bh = lerp(BAND, STRIP, d), ins = o * (vh / 2 - bh / 2);
    cover.style.clipPath = o <= 0 ? '' : `inset(${ins.toFixed(1)}px 0px ${ins.toFixed(1)}px 0px)`;
    cover.style.transform = d > 0 ? `translate3d(0,${(-d * (vh / 2 - bh / 2)).toFixed(1)}px,0)` : '';
    if (live) {
      const out = norm(o, 0, 0.4); rest.style.opacity = 1 - out; rest.style.transform = `translate3d(0,${(-36 * out).toFixed(1)}px,0)`; hint.style.opacity = 0.8 * (1 - norm(o, 0, 0.12));
      const w = smooth(norm(o, 0.03, 0.6)); wm.style.transform = `translate3d(0,${(dy * w).toFixed(1)}px,0) scale(${lerp(1, sT, w).toFixed(4)})`; wm.style.opacity = 1 - norm(o, 0.6, 0.7);
      band.style.opacity = norm(o, 0.58, 0.72);
    }
    big.style.visibility = o >= 1 ? 'hidden' : '';
    cover.classList.toggle('is-docked', d > 0.97);
  }
  // the ticker runs while the band floats; once docked it glides to rest with a wordmark on the left gutter
  if (o > 0.55) {
    const docked = d > 0.97;
    if (!docked) { run += dt * (phone ? 38 : 52) * (0.2 + 0.8 * norm(o, 0.55, 1)); rest0 = -1; }
    else {
      if (rest0 < 0) { rest0 = run; const cur = x0 - (run % setW); const aligned = gutter - wmLeft; let stop = aligned - Math.ceil((aligned - cur) / setW) * setW; if (cur - stop < 40) stop -= setW; restTo = run + (cur - stop); restT = 0; }
      restT = Math.min(1, restT + dt / 1.1); run = rest0 + (restTo - rest0) * (1 - Math.pow(1 - restT, 3));
    }
    track.style.transform = `translate3d(${(x0 - (run % setW)).toFixed(1)}px,0,0)`;
  }

  // 2 · stage
  const onStage = p > 0.001 && hero.getBoundingClientRect().bottom > 0;
  const inK = smooth(norm(p, 0.24, 0.34)), outK = smooth(norm(p, 0.8, 0.92));
  const a = inK * (1 - outK);
  if (a !== last.a) { last.a = a; s2.style.opacity = a; s2.classList.toggle('is-in', p > 0.27); s2.style.visibility = a <= 0 ? 'hidden' : ''; }
  interactive = !!scene && p > 0.29 && p < 0.8;
  if (!interactive && holding) release();
  if (scene && onStage) {
    const eIn = Math.pow(1 - norm(p, 0.02, 0.29), 2.2), eOut = Math.pow(norm(p, 0.8, 1), 1.5);
    scene.setExplode(Math.max(eIn, eOut * 0.9), eOut);
    // hold: half a second of charge, then the blast ramps and stays open until release
    if (holding) holdT += dt;
    const charging = holding && holdT < HOLD;
    charge = charging ? Math.min(1, holdT / HOLD) : Math.max(0, charge - dt / 0.25);
    if (holding && holdT >= HOLD) blast = Math.min(1, blast + dt / RAMP); else blast = Math.max(0, blast - dt / BACK);
    scene.setCharge(holding ? Math.max(charge, blast > 0 ? 1 : 0) : charge); scene.setBlast(blast);
    if (holding && holdT >= HOLD && !wasBlast) { // the moment it goes
      wasBlast = true; const c = scene.centre(); fx.flash(c[0], c[1]); fx.shock(c[0], c[1], { r: Math.max(vw, vh) * 0.42 }); fx.sparks(c[0], c[1], phone ? 30 : 60);
      scene.zap(2); tilt.vx += rnd(50, 90) * (Math.random() < 0.5 ? -1 : 1); tilt.vy += rnd(70, 120) * (hx > vw / 2 ? -1 : 1); navigator.vibrate?.(18);
    }
    if (blast <= 0) wasBlast = false;
    if (charging || (holding && blast < 1)) { // arcs crawl over the mark while it charges
      crawl -= dt; if (crawl <= 0) { crawl = lerp(0.14, 0.045, charge); const i = Math.floor(Math.random() * scene.count), j = Math.floor(Math.random() * scene.count); const A = scene.pieceScreen(i), B = scene.pieceScreen(j); if (A && B && i !== j) fx.bolt(A, B, { life: rnd(0.06, 0.15), width: 1.1, rough: 0.34 }); if (A && Math.random() < 0.5) fx.bolt([hx, hy], A, { life: 0.1, width: 1, rough: 0.3 }); scene.zap(0.25); }
    }
    fx.setRing(charging ? { x: hx, y: hy, c: charge } : null);
    // the three lines of the title take turns with the three chevrons; a hovered chevron takes over
    if (interactive && !holding && blast <= 0) { cycle += dt; if (cycle > 2.6) { cycle = 0; active = (active + 1) % 3; } }
    const act = hoverChev >= 0 ? hoverChev : active; scene.setActive(interactive ? act : -1);
    [...title.children].forEach((el, i) => el.classList.toggle('on', i === act));
    // UI: leans away while the blast is open, springs back on release; trembles while charging
    tilt.tx = blast * (hy > vh / 2 ? 5 : -5); tilt.ty = blast * (hx > vw / 2 ? -8 : 8);
    tilt.vx += ((tilt.tx - tilt.x) * 90 - tilt.vx * 11) * dt; tilt.vy += ((tilt.ty - tilt.y) * 90 - tilt.vy * 11) * dt; tilt.x += tilt.vx * dt; tilt.y += tilt.vy * dt;
    const j = charging && !reduced ? charge * 2.5 : 0;
    s2.style.setProperty('--rx', `${tilt.x.toFixed(2)}deg`); s2.style.setProperty('--ry', `${tilt.y.toFixed(2)}deg`);
    s2.style.setProperty('--jx', `${((Math.random() - 0.5) * 2 * j).toFixed(1)}px`); s2.style.setProperty('--jy', `${((Math.random() - 0.5) * 1.5 * j).toFixed(1)}px`);
    fx.reveal = smooth(norm(p, 0.2, 0.36)) * (1 - smooth(norm(p, 0.8, 0.9)));
    scene.update(dt, t); fx.frame(dt, interactive && !holding);
  }

  // 3 · film frame: .4 -> 1 as its section comes up, then it holds for a screen
  if (g !== last.g) {
    last.g = g; const s = lerp(S0, 1, g);
    frame.style.transform = `translate3d(0,${(lerp(TY0, 0, g) * (vh / 900)).toFixed(1)}px,0) scale(${s.toFixed(4)})`;
    frame.style.borderRadius = `${((1 - g) * 14 / s).toFixed(1)}px`;
    end.style.opacity = norm(g, 0.9, 1);
  }
  const gr = grow.getBoundingClientRect(); reel.set(gr.top < vh * 1.1 && gr.bottom > 0);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
