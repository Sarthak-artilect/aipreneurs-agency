// Port: src/components/HeroInking.astro (static markup) + <script> importing mount(). (No Shopify: this brand ports to Astro.)
// Home 00 THINK · The Inking (DESIGN-DIRECTION §4.1, §5 home rows 3–4, STORYBOARD home 1–4). Prerendered into index.html
// (H1, credentials, hero SVG and the four doors are static HTML, so LCP never waits for JS); mount() hydrates it.
// Scene (scroll is the pen): name inks → body inks (margin notes) → colour floods → pencil erases → ALIVE beat
// (glint, eyes open, blink, head turns, glasses push-up, smile; bubble "2 of 3") played in CLOSE-UP: a camera
// push-in scales the stage ~1.6× around the host's head at 0.62–0.67, holds through the alive beat, pulls back
// 0.74–0.80 → host steps aside (desktop) / copy clears and the host docks as a bust bottom-right (stacked < 1024 px)
// → the four X-boxes fill as world doors. Camera = transform on the stage only (no layout), scrubbed, rewinds.
// Same beats in the same order on both layouts (MOBILE-PARITY §1); reduced motion = the finished frame in flow.
// Facts: credentials ✅ FACTS.md rows 1–4; heroLine ✅ row 5 (verbatim, third person); School door ✅ row 7; other
// doors carry one pencil line from BRIEF.md marked [confirm] + a one-line placeholder (missing.md #4, #5, #7).
// Margin notes are Rohit-voice process notes only ("v1 · sketch", "shipped ✓"), never descriptions of his looks.
import { brand, worlds } from '../../lib/brand.js';
import { formatPrice } from '../../lib/data.js';
import { rigSVG, rigLayers, setMouth, setArmR, setArmL, PIVOTS } from '../../lib/rig.js';
import { gsap, ScrollTrigger, stickyScene, prepareStrokes, STROKE_HIDDEN, prefersReduced } from '../../lib/motion.js';
import './section.css';

export const id = 'hero-inking';

/** Speech beats ("1 of 3"): UI voice, never a claim. */
// Third person until Rohit OKs first-person voice (source/missing.md #15).
export const BUBBLE = ['Scroll to finish the drawing.', "These are Rohit's four worlds.", 'Tap a door, or keep scrolling.'];
/** Honest door actions for worlds without a verified URL: they jump to the right place on this page. */
const TODO = { agency: 'Agency URL', content: 'Instagram / YouTube links', dharma: 'URL and handle' }; // missing.md #4, #7, #5
const TODO_SHORT = { agency: 'URL', content: 'links', dharma: 'URL' };
const LOCAL = { content: { href: '#share', label: 'See the channels' }, agency: { href: '#contact', label: 'Contact (pending)' }, dharma: { href: '#contact', label: 'Contact (pending)' } };
const ext = (url, label) => `<a class="door__act" href="${url}" target="_blank" rel="noopener">${label}<span class="visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>`;
const LABELS = { school: 'Learn', agency: 'Build', content: 'Follow', dharma: 'Reflect' };

function door(w, i) {
  const meta = w.price ? `<p class="door__meta">AI Foundations ${formatPrice(w.price)} · ${w.refund}</p>` : '';
  const loc = LOCAL[w.key];
  const act = w.url ? ext(w.url, w.action)
    : `<a class="door__act" href="${loc.href}">${loc.label} <span aria-hidden="true">↓</span></a><p class="door__todo"><span class="needs-input" title="${TODO[w.key]} — needs client input">[${TODO_SHORT[w.key]}: needs input]</span></p>`;
  const line = w.url ? `<p class="door__line">${w.line}</p>` : `<p class="door__line door__draft"><span class="hand">${w.draft}</span> <span class="door__confirm">[confirm]</span></p>`;
  return `<li class="door door--${w.key}" style="--door-tint:${w.tint}">
  <div class="door__fill" aria-hidden="true"></div>
  <svg class="door__x" aria-hidden="true" focusable="false" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M3 3 L97 97 M97 3 L3 97"/></svg>
  <svg class="door__frame" aria-hidden="true" focusable="false"><path class="door__trace" pathLength="1" d=""/></svg>
  <div class="door__body">
    <p class="spec door__num">0${i + 1} · ${LABELS[w.key]}</p>
    <h3 class="door__name">${w.name}</h3>
    ${line}${meta}
    ${act}
  </div>
</li>`;
}

export function render() {
  const name = 'Rohit<br>Khatri';
  return `<section class="hero scene graph" id="think" data-tint="--t-spec" data-chapter="00" style="--scene-desktop:1.8;--scene-phone:2" aria-labelledby="hero-title">
  <span class="hero__anchor" id="worlds" aria-hidden="true"></span>
  <div class="scene__stage hero__stage">
    <div class="hero__copy">
      <p class="spec hero__kicker"><span>00</span> Think</p>
      <h1 id="hero-title" class="hero__name inkable"><span class="inkable__pencil">${name}</span><span class="inkable__ink" aria-hidden="true">${name}</span></h1>
      <p class="hero__cred">${brand.credentials.join('<span class="hero__dot" aria-hidden="true"> · </span>')}</p>
      <p class="hero__line">${brand.heroLine}</p>
    </div>
    <div class="hero__host">
      <button class="hero__bubble" type="button"><span class="hero__bubble-n spec">1 of 3</span> <span class="hero__bubble-t" aria-live="polite">${BUBBLE[0]}</span></button>
      <p class="hand hero__note hero__note--1" aria-hidden="true">v1 · sketch</p>
      <p class="hand hero__note hero__note--3" aria-hidden="true">shipped ✓</p>
      <div class="hero__fig" data-host><div class="hero__win"><div class="hero__win-m"><div class="hero__win-i">${rigSVG({ id: 'rk', state: 'sketch', mouth: 'closed' })}</div></div></div></div>
    </div>
    <span class="hero__pen" aria-hidden="true"></span>
    <svg class="hero__lead" aria-hidden="true" focusable="false"><line x1="0" y1="0" x2="0" y2="0"/></svg>
    <div class="hero__worlds">
      <h2 class="visually-hidden">Four worlds</h2>
      <ul class="hero__doors" role="list">${worlds.map(door).join('')}</ul>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const svg = el.querySelector('svg.rk');
  const name = el.querySelector('.hero__name');
  if (!svg) return;
  const L = rigLayers(svg);
  const stage = el.querySelector('.hero__stage');
  const copy = el.querySelector('.hero__copy');
  const fig = el.querySelector('.hero__fig');
  const bubble = el.querySelector('.hero__bubble');
  const notes = [...el.querySelectorAll('.hero__note')];
  const doorsWrap = el.querySelector('.hero__worlds');
  const doors = [...el.querySelectorAll('.door')];
  const traces = doors.map((d) => d.querySelector('.door__trace'));
  const pen = el.querySelector('.hero__pen');
  const lead = el.querySelector('.hero__lead line');

  // Door frames are real paths (rounded rect, clockwise from the top-left corner) sized to each door, so the frame can
  // draw by dashoffset and the pen tip can ride it. Re-shaped on every ScrollTrigger refresh (resize is debounced
  // there); each path is sampled once into a point table so the per-frame pen is pure math (no getPointAtLength).
  const SAMPLES = 160;
  let samples = [];
  const shapeDoors = () => { samples = doors.map((d, i) => {
    const w = d.offsetWidth, h = d.offsetHeight, k = 1;
    const r = Math.min(parseFloat(getComputedStyle(d).borderTopLeftRadius) || 16, w / 2, h / 2);
    d.querySelector('.door__frame').setAttribute('viewBox', `0 0 ${w} ${h}`);
    traces[i].setAttribute('d', `M${k + r} ${k} L${w - k - r} ${k} A${r} ${r} 0 0 1 ${w - k} ${k + r} L${w - k} ${h - k - r} A${r} ${r} 0 0 1 ${w - k - r} ${h - k} L${k + r} ${h - k} A${r} ${r} 0 0 1 ${k} ${h - k - r} L${k} ${k + r} A${r} ${r} 0 0 1 ${k + r} ${k} Z`);
    const len = traces[i].getTotalLength(), pts = new Float32Array((SAMPLES + 1) * 2);
    for (let j = 0; j <= SAMPLES; j++) { const pt = traces[i].getPointAtLength((len * j) / SAMPLES); pts[2 * j] = pt.x; pts[2 * j + 1] = pt.y; }
    return len ? pts : null;
  }); };
  shapeDoors();
  let geo = null; // pen geometry, measured lazily once per refresh (see setPen)
  ScrollTrigger.addEventListener('refreshInit', () => { shapeDoors(); geo = null; });
  // The raised pencil arm: rotation about the shoulder. Desktop aims at the doors on the right; the stacked dock
  // raises it up toward the 2x2 doors above. Reduced motion shows the same final pose.
  const RAISE = () => (matchMedia('(min-width: 1024px)').matches ? -18 : -84);

  // Speech bubble: tap / click advances 1 → 2 → 3 (wraps). The alive beat moves it to 2.
  let beat = 0;
  const say = (n) => {
    beat = n;
    bubble.querySelector('.hero__bubble-n').textContent = `${n + 1} of 3`;
    bubble.querySelector('.hero__bubble-t').textContent = BUBBLE[n];
  };
  bubble.addEventListener('click', () => say((beat + 1) % 3));
  el.addEventListener('rk:reset', () => say(0));

  if (prefersReduced()) {
    setMouth(svg, 'smile'); say(1); setArmL(svg, 'offer');
    gsap.set(L.armL, { rotation: RAISE(), svgOrigin: PIVOTS.armL });
    return;
  }

  // Time-based "alive" beat (fires when the scrub crosses 0.68, rewinds on the way back).
  const alive = () => gsap.timeline({ onReverseComplete: () => { setArmR(svg, 'down'); setMouth(svg, 'closed'); say(0); } })
    .fromTo(L.glint, { x: -14, y: 18 }, { x: 10, y: -14, duration: 0.5, ease: 'expo.out' }, 0)
    .fromTo(L.lids, { '--lid': 1 }, { '--lid': 0, duration: 0.12, ease: 'expo.out' }, 0.15)
    .to(L.lids, { '--lid': 1, duration: 0.06, ease: 'power4.in', yoyo: true, repeat: 1 }, 0.5)
    .to(L.head, { rotation: 0, svgOrigin: PIVOTS.head, duration: 0.6, ease: 'expo.out' }, 0.3)
    // glance: pupils look off to the side, then snap to camera (the visitor)
    .fromTo(L.pupils, { x: -3.5, y: 1 }, { x: 0, y: 0, duration: 0.3, ease: 'expo.out' }, 0.42)
    .add(() => setArmR(svg, 'tap'), 0.55)
    .fromTo([L.glasses, L.tapHand], { y: 0 }, { y: -6, duration: 0.25, ease: 'power3.inOut', yoyo: true, repeat: 1 }, 0.62)
    .fromTo(L.glint, { x: -14, y: 18 }, { x: 10, y: -14, duration: 0.4, ease: 'expo.out', immediateRender: false }, 0.78)
    .add(() => say(1), 0.9)
    .add(() => { setArmR(svg, 'down'); setMouth(svg, 'smile'); }, 1.2)
    .fromTo(notes[1], { clipPath: 'inset(-10% 100% -10% 0)' }, { clipPath: 'inset(-10% 0% -10% 0)', duration: 0.5, ease: 'expo.out' }, 1);

  gsap.set(L.head, { rotation: 4, svgOrigin: PIVOTS.head });
  // The fill wipe is driven on the clip rect (attr x) instead of the inherited --rk-fill on the whole SVG; the CSS
  // sketch rule (--rk-fill: 0) stays the no-JS / first-paint state, so pin the var here and start the rect hidden.
  const wipe = svg.querySelector('.rk-wipe');
  svg.style.setProperty('--rk-fill', '1');
  wipe.setAttribute('x', '-500');
  prepareStrokes(L.pencil, { hidden: false });
  prepareStrokes(L.ink, { hidden: true });
  prepareStrokes(traces, { hidden: true });
  // Idle on load: the pencil guides shimmer once (0.8 s), the bubble fades up.
  gsap.fromTo(L.pencil, { strokeDashoffset: 0.15 }, { strokeDashoffset: 0, duration: 0.8, ease: 'power3.inOut', delay: 0.3 });
  gsap.from(bubble, { autoAlpha: 0, y: 8, duration: 0.56, delay: 0.5 });

  // Stage-local geometry, unscaled: the camera scales the stage, so divide the measured offsets by its scale.
  const rel = (node) => {
    const a = node.getBoundingClientRect(), b = stage.getBoundingClientRect(), k = +gsap.getProperty(stage, 'scale') || 1;
    return { x: (a.left - b.left) / k, y: (a.top - b.top) / k, w: a.width / k, h: a.height / k };
  };
  // Camera: scale ZOOM about the stage's top-left, translated so the host's face (eye line ≈ 0.27 of the figure)
  // lands at (cx, cy) of the stage. Transform only.
  // Desktop 1.6×; the stacked figure starts smaller (55 svh), so it zooms 2.2× to reach the same face size.
  let ZOOM = 1.6;
  const cam = (cy) => {
    const r = rel(fig), hx = r.x + r.w * 0.5, hy = r.y + r.h * 0.27;
    return { x: stage.clientWidth * 0.5 - ZOOM * hx, y: stage.clientHeight * cy - ZOOM * hy };
  };

  stickyScene(el, {
    length: { desktop: 1.8, phone: 2 },
    scrub: { desktop: true, phone: 0.4 },
    lazy: false,
    beats: [{ at: 0.67, play: alive }],
  }, (tl) => {
    const stacked = !matchMedia('(min-width: 1024px)').matches;
    ZOOM = stacked ? 2.2 : 1.6;
    // 0–0.45: name and body ink (same on both layouts).
    // --ink-p is tweened on the ink copy itself (its only reader), never on the H1 subtree.
    tl.fromTo(name.querySelector('.inkable__ink') || name, { '--ink-p': 0 }, { '--ink-p': 1, duration: 0.22 }, 0)
      .to(L.ink, { strokeDashoffset: 0, duration: 0.1, stagger: { amount: 0.3 } }, 0.05)
      .fromTo(notes[0], { clipPath: 'inset(-10% 100% -10% 0)' }, { clipPath: 'inset(-10% 0% -10% 0)', duration: 0.08 }, 0.12)
      // 0.42–0.62: colour floods, pencil erases (clean before the camera arrives).
      // Colour wipe: the shared clip rect's x moves (-500 → -30 = --rk-fill 0 → 1); the CSS var stays pinned at 1.
      .fromTo(wipe, { attr: { x: -500 } }, { attr: { x: -30 }, duration: 0.15 }, 0.42)
      .to(L.pencil, { strokeDashoffset: -STROKE_HIDDEN, duration: 0.1 }, 0.5)
      .to(svg.querySelector(`#${L.id}-pencil-layer`), { opacity: 0, duration: 0.1 }, 0.5)
      // 0.62–0.67: camera pushes in on the face; the alive beat plays at 0.67 in close-up; hold to 0.74.
      .fromTo(stage, { x: 0, y: 0, scale: 1 }, { x: () => cam(stacked ? 0.4 : 0.44).x, y: () => cam(stacked ? 0.4 : 0.44).y, scale: ZOOM, transformOrigin: '0 0', duration: 0.05, ease: 'power3.inOut' }, 0.62)
      .to(notes[0], { autoAlpha: 0, duration: 0.03 }, 0.62)
      // 0.74–0.80: pull back as the doors start to fill.
      .to(stage, { x: 0, y: 0, scale: 1, duration: 0.06, ease: 'power3.inOut' }, 0.74);

    let fillAt = 0.78;
    if (stacked) {
      // Phone / tablet: the copy clears up out of the stage, the host docks bottom-right as a bust, the doors rise
      // into the freed screen as X-boxes, then fill. Values are functions so a resize re-measures (invalidateOnRefresh).
      const S = 0.62, BUST = 0.47;
      const dock = () => {
        const r = rel(fig), sw = stage.clientWidth, sh = stage.clientHeight;
        const gut = parseFloat(getComputedStyle(stage).paddingRight) || 16;
        return { x: sw - gut - S * r.w - r.x, y: sh - 84 - S * r.h * BUST - r.y };
      };
      // Bust crop without an animated clip-path (that repainted the whole figure every frame): .hero__win is a fixed
      // overflow box (fig box + 12 % top, 30 % right); .hero__win-m (rounded, overflow hidden) slides up while
      // .hero__win-i slides down by the same amount, so the bottom edge rises over the figure. Transforms only.
      const winM = fig.querySelector('.hero__win-m'), winI = fig.querySelector('.hero__win-i');
      const CUT = 1 - BUST, DOCK = { duration: 0.06, ease: 'power3.inOut' };
      tl.to(copy, { yPercent: -120, autoAlpha: 0, duration: 0.06, ease: 'power3.in' }, 0.78)
        .to([bubble, ...notes], { autoAlpha: 0, duration: 0.04 }, 0.78)
        .fromTo(fig, { x: 0, y: 0, scale: 1 },
          { x: () => dock().x, y: () => dock().y, scale: S, transformOrigin: '0 0', ...DOCK }, 0.78)
        .fromTo(winM, { yPercent: 0 }, { yPercent: (-CUT * 100) / 1.12, ...DOCK }, 0.78)
        .fromTo(winI, { yPercent: 0 }, { yPercent: CUT * 100, ...DOCK }, 0.78)
        .fromTo(doorsWrap, { y: () => stage.clientHeight - doorsWrap.offsetTop }, { y: 0, duration: 0.06, ease: 'power3.out' }, 0.78);
      fillAt = 0.84;
    } else {
      tl.to(fig, { xPercent: -6, duration: 0.06, ease: 'power3.inOut' }, 0.76)
        .to(bubble, { xPercent: -10, duration: 0.06, ease: 'power3.inOut' }, 0.76);
    }
    // SIGNATURE PAYOFF (0.78–0.94 desktop, 0.84–0.94 stacked): the pen fills in his worlds. He raises the pencil arm;
    // a pen-tip dot rides each door's frame path while its dashoffset draws (a pencil lead line joins the pencil to
    // the dot), then the tint floods and the words slide in. Same beats on both layouts, scrubbed, rewinds.
    const step = stacked ? 0.025 : 0.04, D = step * 0.85, poseAt = fillAt - 0.02;
    const tip = svg.querySelector('[data-arm-l="offer"] path.sho');
    let pose = 'down';
    tl.eventCallback('onUpdate', () => {
      const want = tl.time() >= poseAt ? 'offer' : 'down';
      if (want !== pose) { pose = want; setArmL(svg, want); }
    });
    // Pen geometry is measured ONCE per refresh, the first time the pen is needed (pose final, doors in place):
    // doors and the pencil tip in stage-local units, with the live transforms (fig dock / step-aside, doors rise)
    // factored out. Per frame: table lookup + those transforms from GSAP's cache. No layout reads.
    const P = (node, prop) => +gsap.getProperty(node, prop) || 0;
    const measure = () => {
      if (pose !== 'offer') { pose = 'offer'; setArmL(svg, 'offer'); }
      const f = rel(fig), t = rel(tip);
      if (!t.w && !t.h) return null;
      const fs = P(fig, 'scale') || 1, bw = f.w / fs, wy = P(doorsWrap, 'y');
      return {
        fx: f.x - P(fig, 'x') - (P(fig, 'xPercent') * bw) / 100, fy: f.y - P(fig, 'y'), bw,
        tx: (t.x + t.w / 2 - f.x) / fs, ty: (t.y + t.h / 2 - f.y) / fs,
        doors: doors.map((d) => { const r = rel(d); return { x: r.x, y: r.y - wy, k: r.w / (d.offsetWidth || 1) }; }),
      };
    };
    let px = -1, py = -1;
    const setPen = (i, p) => {
      const pts = samples[i]; if (!pts) return;
      if (!geo) { if (ScrollTrigger.isRefreshing) return; geo = measure(); if (!geo) return; }
      const f = Math.max(0, Math.min(1, p)) * SAMPLES, j = Math.min(SAMPLES - 1, f | 0), u = f - j, D = geo.doors[i];
      const x = D.x + (pts[2 * j] + (pts[2 * j + 2] - pts[2 * j]) * u) * D.k;
      const y = D.y + P(doorsWrap, 'y') + (pts[2 * j + 1] + (pts[2 * j + 3] - pts[2 * j + 1]) * u) * D.k;
      const fs = P(fig, 'scale') || 1;
      const tx = geo.fx + P(fig, 'x') + (P(fig, 'xPercent') * geo.bw) / 100 + fs * geo.tx, ty = geo.fy + P(fig, 'y') + fs * geo.ty;
      if (x === px && y === py) return;
      px = x; py = y;
      gsap.set(pen, { x, y });
      lead.setAttribute('x1', tx); lead.setAttribute('y1', ty);
      lead.setAttribute('x2', x); lead.setAttribute('y2', y);
    };
    tl.fromTo(L.armL, { rotation: 0 }, { rotation: () => RAISE(), svgOrigin: PIVOTS.armL, duration: 0.02, ease: 'power3.out' }, poseAt)
      .fromTo([pen, lead.parentNode], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.006 }, fillAt);
    doors.forEach((d, i) => {
      const t = fillAt + i * step, ride = { p: 0 };
      tl.fromTo(d.querySelector('.door__x'), { clipPath: 'inset(0 0 0 0%)' }, { clipPath: 'inset(0 0 0 100%)', duration: D * 0.7 }, t)
        .fromTo(traces[i], { strokeDashoffset: STROKE_HIDDEN }, { strokeDashoffset: 0, duration: D }, t)
        .fromTo(ride, { p: 0 }, { p: 1, duration: D, onUpdate: () => setPen(i, ride.p) }, t)
        .fromTo(d.querySelector('.door__fill'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.04 }, t + D * 0.7)
        .fromTo(d.querySelector('.door__body'), { x: -24, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.04 }, t + D * 0.8)
        .fromTo(d.querySelector('.door__act'), { scale: 0.9 }, { scale: 1, duration: 0.03 }, t + D);
    });
    tl.to([pen, lead.parentNode], { autoAlpha: 0, duration: 0.01 }, 0.945)
      .set({}, {}, 1); // 0.95–1.00: hold on the payoff frame (pencil still raised)
  });
}
