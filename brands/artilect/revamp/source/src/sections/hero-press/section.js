// Next port: site/src/components/home/HeroPress.tsx (wraps the existing VideoHero contract). Shopify port: n/a (Next.js site).
// The Press, v6 (DIRECTION-v6 §1 on top of DESIGN-DIRECTION v5 §4.1, §4.2, §4.10). A sand plate (--plate) carries the REAL
// Artilect logo, inlined and split into its 8 glyphs, one glyph per column, over the owner's film, which plays from the HTML
// (autoplay muted loop playsinline, poster beneath as LCP, no guards). At rest the logo is exactly the file: no scale, no
// stretch, the file's colours. On scroll every column lifts at its own rate (the v5 staircase): anticipation squash, stretch
// while pulled, accordion squeeze at the top, a velocity drag on flicks, and the one breath at ~1.4 s. Distortion only moves.
// Desktop (≥ 768, landscape): the logo runs edge to edge in the gutter; the plate's height follows the logo and the copy
// under it; the film takes the rest. Sticky 100vh stage, runway 1.4 screens, Lenis, scrub .5.
// Phone and portrait tablet: the logo is turned 90° and reads bottom to top up the left edge, ~80 px wide on a 390×844
// screen (almost 2× the 45 px it would be across). The plate is the same 8 columns in a rotated frame, so the same lift is a
// leftward slide: the same press and staircase, off the left edge. The copy sits on a sand ground beside the strip; the ground
// lifts like a ninth column. Sticky 100svh stage, runway 1.3 screens, native scroll, scrub .3.
// Opaque columns move off the film; nothing is drawn, masked or clipped on the <video>. Only transforms, nothing fades.
// Reduced motion / Save-Data / no JS (html:not(.live)): plate at rest above the film, no runway.
import './section.css';
import { hero, services } from '../../lib/brand.js';
import { video, escapeHtml } from '../../lib/data.js';
import { arrow, PHONE_MEDIA } from '../../lib/ui.js';
import { gsap, ScrollTrigger, mm, scrub, isLive, isDesktop, saveData } from '../../lib/motion.js';
import { glyphSvg, CW, EDGES, INK, SPAN, CAP_TOP, BASE, GLYPH_COUNT } from '../../lib/logo.js';
import { pressIn } from './press.js';

const NOPREF = '(prefers-reduced-motion: no-preference)';
const DESK = `${NOPREF} and (min-width: 768px) and (min-aspect-ratio: 9/10)`;
const PHONE = `${NOPREF} and (max-width: 767px), ${NOPREF} and (max-aspect-ratio: 9/10)`;

const RATES = [0.55, 0.8, 0.35, 0.95, 0.6, 1, 0.45, 0.75]; // A R T I L E C T (v5 §4.1)
/* Margins (px). Desktop: the gutter at both ends. Phone (rotated frame, local x runs up from the bottom): clear of the dock
   at the bottom (dock top = 70 px above the edge) and of the pill at the top (pill bottom 52). side: the strip's left margin. */
const M = { desk: 24, phoneStart: 84, phoneEnd: 60, side: 10, sidePad: 12 };
const CAP_H = BASE - CAP_TOP; // 74.4 logo units, cap top to baseline
const LOGO_OFF = 0.7; // progress by which every column (the last, T, ends at .686) has lifted the logo off the screen

export function render() {
  const P = (f) => video(`v4/${f}`);
  const cols = Array.from({ length: GLYPH_COUNT }, (_, i) => `<div class="col" style="--cw:${CW[i]}"><span class="ltr-v"><span class="ltr">${glyphSvg(i)}</span></span></div>`).join('');
  const links = services.map((s) => `
        <a class="plink" href="#${s.id}"><span class="plink__name">${escapeHtml(s.name)}</span><span class="plink__line">${escapeHtml(s.line)}</span><span class="plink__go">Explore${arrow()}</span></a>`).join('');
  return `
<section id="hero" class="press" data-section="hero" aria-labelledby="hero-h1">
  <div class="press__stage">
    <div class="press__film">
      <picture>
        <source media="${PHONE_MEDIA}" srcset="${P('hero-poster-phone.webp')}" width="720" height="1280">
        <img class="film__poster" src="${P('hero-poster-desktop.webp')}" width="1920" height="1080" alt="" fetchpriority="high" decoding="async">
      </picture>
      <video class="film__video" autoplay muted loop playsinline preload="metadata" poster="${P('hero-poster-phone.webp')}" aria-hidden="true" tabindex="-1"
        onplay="if(document.documentElement.classList.contains('save-data')&&!this.dataset.user)this.pause()"
        onplaying="this.classList.add('is-on')">
        <source src="${P('hero-phone-full.mp4')}" type="video/mp4" media="${PHONE_MEDIA}">
        <source src="${P('hero-reel.mp4')}" type="video/mp4">
      </video>
    </div>
    <div class="press__ground" aria-hidden="true"></div>
    <div class="press__plate" aria-hidden="true">${cols}</div>
    <div class="press__copy">
      <h1 class="press__h1" id="hero-h1">${escapeHtml(hero.h1)}</h1>
      <nav class="plinks" aria-label="Services">${links}
      </nav>
    </div>
    <span class="press__cue" aria-hidden="true">Scroll<span class="press__cue-line"></span></span>
    <span class="visually-hidden">Artilect Designs</span>
    <button class="chip film__chip" type="button" data-state="playing" aria-label="Pause the film">${escapeHtml(hero.chip.playing)}</button>
  </div>
</section>`;
}

/* ------------------------------------------------------------------------------------------------ */

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const r1 = (n) => Math.round(n * 10) / 10;
// GSAP names: power1 = quad, power2 = cubic. The film curve and the lift use the quad forms the v5 §4.1 stop table was computed with.
const ease = {
  p2out: (t) => 1 - Math.pow(1 - t, 3),
  p1out: (t) => 1 - (1 - t) * (1 - t),
  p1inOut: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  p2in: (t) => t * t * t,
};

/**
 * Every number the Press needs at this size, in the plate's own frame: on desktop that is the screen; on the phone it is
 * the screen turned 90° (local x = up from the bottom edge, local y = right from the left edge).
 * Lw: the plate's local width. u: px per logo unit. capTop: the cap top in local y. plateH: the columns' local height.
 * groundH (phone): the sand ground under the copy. copyBottom: measured bottom of .press__copy (screen y), if known.
 */
export function layout(W, H, phone, copyBottom = null) {
  let Lw, mS, mE, u, capTop, plateH, groundH = 0, T;
  if (!phone) {
    Lw = W; mS = mE = M.desk;
    u = (W - 2 * M.desk) / SPAN;
    capTop = Math.max(Math.round(H * 86 / 900), 68);
    const base = capTop + CAP_H * u;
    plateH = Math.round(copyBottom != null ? copyBottom + 34 : base + Math.max(24, H * 0.034) + 124);
    T = Math.round(H * 1.4);
  } else {
    Lw = H; mS = M.phoneStart; mE = M.phoneEnd;
    u = (H - mS - mE) / SPAN;
    capTop = M.side;
    plateH = Math.round(capTop + CAP_H * u + M.sidePad);
    groundH = Math.round(copyBottom != null ? copyBottom + 16 : H * 0.42);
    T = Math.round(H * (1100 / 844));
  }
  const X = plateH + 60;
  const filmTop = phone ? groundH : plateH; // where the film shows at rest
  const k = Math.round((filmTop + H) / 2 - 0.6 * H); // the room's 60 % line sits in the strip's centre (v5)
  const edges = EDGES.map((e, i) => (i === 0 ? 0 : i === EDGES.length - 1 ? Lw : mS + (e - INK.x0) * u));
  const cols = CW.map((_, i) => ({ x: edges[i], w: edges[i + 1] - edges[i] }));
  return { W, H, phone, Lw, mS, mE, u, capTop, plateH, groundH, filmTop, T, X, Xg: groundH + 60, k, cols };
}

/** Per-column state at progress p (v5 §4.1 curves). Returns { y, sy, sx } in the plate's own frame (sy, sx: 1 = the file). */
export function column(i, p, X) {
  const a = ease.p2out(clamp(p / 0.08)); // anticipation 0 → .08
  const d = 0.03 + (1 - RATES[i]) * 0.24;
  const q = clamp((p - d) / 0.5);
  const lift = X * (0.3 * q + 0.7 * q * q);
  let y = -lift + 10 * a * Math.pow(1 - clamp(q / 0.2), 2.5);
  let sy, sx;
  if (q <= 0) { sy = lerp(1, 0.95, a); sx = lerp(1, 1.03, a); }
  else if (q < 0.2) { const t = ease.p1out(q / 0.2); sy = lerp(0.95, 1.16, t); sx = lerp(1.03, 0.97, t); }
  else if (q < 0.55) { const t = ease.p1inOut((q - 0.2) / 0.35); sy = lerp(1.16, 1, t); sx = lerp(0.97, 1, t); }
  else { const t = ease.p2in((q - 0.55) / 0.45); sy = lerp(1, 0.42, t); sx = lerp(1, 1.1, t); }
  return { y, sy, sx, q };
}
/** Phone: the ground under the copy lifts like a fast ninth column (done by p .38), so no empty sand stays after the copy leaves. */
export function ground(p, Xg) {
  const a = ease.p2out(clamp(p / 0.08));
  const q = clamp((p - 0.03) / 0.35);
  return -Xg * (0.3 * q + 0.7 * q * q) + 10 * a * Math.pow(1 - clamp(q / 0.2), 2.5);
}

export function mount(el) {
  const stage = el.querySelector('.press__stage');
  const plate = el.querySelector('.press__plate');
  const groundEl = el.querySelector('.press__ground');
  const filmEl = el.querySelector('.press__film');
  const vid = el.querySelector('.film__video');
  const chip = el.querySelector('.film__chip');
  const copy = el.querySelector('.press__copy');
  const cue = el.querySelector('.press__cue');
  const cols = [...el.querySelectorAll('.col')];
  const ltrV = cols.map((c) => c.querySelector('.ltr-v'));
  const ltr = cols.map((c) => c.querySelector('.ltr'));
  const ltrI = cols.map((c) => c.querySelector('.ltr-i'));
  const live = isLive();
  const html = document.documentElement;
  const probe = /[?&]probe=1/.test(location.search);
  const groundQ = probe && location.search.match(/[?&]ground=(apricot|sand|cream)/);
  if (groundQ) html.style.setProperty('--plate', `var(--${groundQ[1]})`); // audit board only (hero-grounds.jpg)

  /* ---------- the film: plays from the HTML; JS only pauses off-screen, under Save-Data, or on the chip ---------- */
  let userPaused = saveData();
  const setChip = () => {
    const playing = !vid.paused;
    chip.dataset.state = playing ? 'playing' : 'paused';
    chip.textContent = playing ? hero.chip.playing : hero.chip.paused;
    chip.setAttribute('aria-label', playing ? 'Pause the film' : 'Play the film');
  };
  if (saveData()) vid.pause();
  ['play', 'pause', 'playing'].forEach((t) => vid.addEventListener(t, setChip));
  setChip();
  if (!vid.paused && vid.readyState >= 3) vid.classList.add('is-on');
  chip.addEventListener('click', () => {
    vid.dataset.user = '1';
    if (vid.paused) { userPaused = false; vid.play().catch(() => {}); } else { userPaused = true; vid.pause(); }
  });
  new IntersectionObserver(([e]) => {
    el.classList.toggle('is-near', e.isIntersecting);
    if (!e.isIntersecting) { if (!vid.paused) { vid.pause(); vid.dataset.auto = '1'; } }
    else if (vid.dataset.auto && !userPaused) { delete vid.dataset.auto; vid.play().catch(() => {}); }
  }, { threshold: 0 }).observe(stage);

  /* ---------- layout: CSS lays out the same frame from container units; JS writes the measured numbers ---------- */
  let g;
  const isPhone = () => matchMedia(PHONE_MEDIA).matches;
  function apply() {
    const W = stage.clientWidth || innerWidth, H = stage.clientHeight || innerHeight;
    const phone = isPhone();
    const s = el.style;
    const pre = layout(W, H, phone);
    s.setProperty('--u', `${pre.u.toFixed(4)}px`);
    s.setProperty('--cap-top', `${pre.capTop}px`);
    s.setProperty('--plate-h', `${pre.plateH}px`);
    const ty = parseFloat(getComputedStyle(copy).transform.split(',')[5]) || 0;
    const copyBottom = copy.getBoundingClientRect().bottom - stage.getBoundingClientRect().top - ty;
    g = layout(W, H, phone, copyBottom);
    s.setProperty('--plate-h', `${g.plateH}px`);
    s.setProperty('--ground-h', `${g.groundH}px`);
    s.setProperty('--T', `${g.T}px`);
    s.setProperty('--k', `${g.k}px`);
    el.classList.add('is-laid');
  }
  apply();

  /* ---------- paint at progress p ---------- */
  const state = { p: 0, v: 0 };
  let plateHidden = false, copyHidden = false;
  function paint() {
    const p = state.p;
    let minBottom = Infinity;
    for (let i = 0; i < cols.length; i++) {
      const c = column(i, p, g.X);
      cols[i].style.transform = `translate3d(0,${r1(c.y)}px,0)`;
      ltr[i].style.transform = p > 0 ? `scale(${c.sx.toFixed(4)},${c.sy.toFixed(4)})` : ''; // at rest: the file, untouched
      minBottom = Math.min(minBottom, g.plateH + c.y);
    }
    let cap = minBottom;
    if (g.phone) { // the bands slide sideways; the film follows the ground's bottom instead
      const gy = ground(p, g.Xg);
      groundEl.style.transform = `translate3d(0,${r1(gy)}px,0)`;
      cap = g.groundH + gy;
      state.groundBottom = cap;
    } else groundEl.style.transform = '';
    const e = ease.p1inOut(clamp(p / 0.6));
    const filmY = Math.max(0, Math.min(g.k * (1 - e), cap));
    filmEl.style.transform = `translate3d(0,${r1(filmY)}px,0)`;
    state.filmY = filmY;
    const t = clamp(p / 0.09);
    copy.style.opacity = String(1 - t);
    cue.style.opacity = String(1 - t);
    copy.style.transform = `translate3d(0,${r1(-16 * t)}px,0)`;
    if ((t >= 1) !== copyHidden) { copyHidden = t >= 1; copy.style.visibility = copyHidden ? 'hidden' : ''; }
    if ((p >= 0.8) !== plateHidden) { plateHidden = p >= 0.8; plate.style.visibility = groundEl.style.visibility = plateHidden ? 'hidden' : ''; }
    el.classList.toggle('is-open', p >= 0.8);
    html.classList.toggle('logo-gone', p >= LOGO_OFF); // v6.2: the header pill fades in once the plate's logo is off the screen
  }
  if (live) paint();
  else {
    filmEl.style.transform = `translate3d(0,${g.k}px,0)`; state.filmY = g.k;
    // v6.2: a still hero (reduced motion, Save-Data): the header pill returns once every glyph of the logo has scrolled out of view
    const onScreen = new Set();
    const logoIO = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
      html.classList.toggle('logo-gone', onScreen.size === 0);
    });
    ltrI.forEach((n) => logoIO.observe(n));
  }

  /* ---------- load-in (v5 §4.2): glyphs press up out of the baseline, once per session ---------- */
  let intro = null;
  const endIntro = () => { if (intro) { intro.progress(1); intro = null; } html.classList.remove('intro'); };
  if (html.classList.contains('intro')) {
    if (scrollY > 0) endIntro();
    else {
      // the logo is inline SVG: nothing to wait for, so the press starts on the next frame (v5 waited for the plate font)
      requestAnimationFrame(() => {
        if (!html.classList.contains('intro') || intro) return;
        try { sessionStorage.setItem('al-press-in', '1'); } catch {}
        intro = pressIn(ltrI, { stagger: 0.045, up: 0.45, settle: 0.2 });
        html.classList.remove('intro');
        intro.eventCallback('onComplete', () => { gsap.set(ltrI, { clearProps: 'transform' }); intro = null; });
      });
      const skip = () => { if (intro) { intro.progress(1); } else if (html.classList.contains('intro')) endIntro(); };
      ['wheel', 'touchstart', 'keydown', 'scroll'].forEach((t) => addEventListener(t, skip, { passive: true, once: true }));
    }
  }

  /* ---------- the scrub: both branches in one file ---------- */
  let tl = null, lastV = 0;
  const vq = gsap.quickTo(state, 'v', { duration: 0.45, ease: 'power3.out', onUpdate: () => {
    const s = (1 + state.v).toFixed(4);
    for (const l of ltrV) l.style.transform = state.v > 0.0005 ? `scaleY(${s})` : '';
  } });
  const velTick = () => { if (performance.now() - lastV > 90 && state.v > 0.0005) vq(0); };
  if (live) {
    gsap.ticker.add(velTick);
    mm.add({ desk: DESK, phone: PHONE }, (c) => {
      apply(); paint();
      tl = scrub(el, {
        start: 'top top', end: () => `+=${g.T}`, scrub: c.conditions.desk && isDesktop() ? 0.5 : 0.3, invalidateOnRefresh: true,
        onUpdate: (self) => { lastV = performance.now(); vq(clamp(Math.abs(self.getVelocity()) / 6000, 0, 0.1)); },
      }, (t) => t.fromTo(state, { p: 0 }, { p: 1, ease: 'none', duration: 1, onUpdate: paint }));
      return () => { tl = null; };
    });
  }

  /* ---------- first 5 seconds (v5 fix round 3): one breath at ~1.4 s if nobody has scrolled ----------
     The glyphs pulse inside their columns, each at its own rate: squash, a 20–30 px lift with a stretch, a heavy drop, a
     settle back to the file's exact shape. Columns stay put, so the plate stays whole and the copy never fades. Once. */
  if (live) {
    let breath = null;
    const stopBreath = () => { if (breath) { breath.kill(); breath = null; paint(); } };
    const one = (t, i) => {
      const r = RATES[i], lt = clamp((t - (1 - r) * 0.18) / 0.82);
      const amp = 0.12 + 0.04 * r, L = 20 + 10 * r;
      let y, sy, sx;
      if (lt < 0.18) { const a = ease.p2out(lt / 0.18); y = 4 * a; sy = 1 - amp * a; sx = 1 + 0.05 * a; }
      else if (lt < 0.46) { const u = ease.p2out((lt - 0.18) / 0.28); y = lerp(4, -L, u); sy = lerp(1 - amp, 1 + amp, u); sx = lerp(1.05, 0.97, u); }
      else if (lt < 0.72) { const u = (lt - 0.46) / 0.26, d = u * u; y = lerp(-L, 0, d); sy = lerp(1 + amp, 1 - amp * 0.5, d); sx = lerp(0.97, 1.03, d); }
      else { const u = ease.p2out((lt - 0.72) / 0.28); y = 0; sy = lerp(1 - amp * 0.5, 1, u); sx = lerp(1.03, 1, u); }
      ltr[i].style.transform = `translate3d(0,${r1(y)}px,0) scale(${sx.toFixed(4)},${sy.toFixed(4)})`;
    };
    const go = (tries = 0) => {
      if (scrollY !== 0 || state.p !== 0 || document.hidden) return;
      if (intro || html.classList.contains('intro')) { if (tries < 8) setTimeout(() => go(tries + 1), 150); return; }
      const proxy = { t: 0 };
      breath = gsap.to(proxy, { t: 1, duration: 1.3, ease: 'none', onUpdate: () => cols.forEach((_, i) => one(proxy.t, i)), onComplete: () => { breath = null; paint(); } });
      ['wheel', 'touchstart', 'keydown', 'scroll'].forEach((t) => addEventListener(t, stopBreath, { passive: true, once: true }));
    };
    setTimeout(go, 1400);
  }

  /* ---------- resizes: width changes re-lay; phone bar (height only) changes nothing ---------- */
  let lastW = innerWidth, lastH = innerHeight;
  addEventListener('resize', () => {
    const touch = matchMedia('(hover: none)').matches;
    if (innerWidth === lastW && (touch || innerHeight === lastH)) return;
    lastW = innerWidth; lastH = innerHeight;
    apply(); if (live) paint(); ScrollTrigger.refresh();
  }, { passive: true });
  document.fonts?.ready.then(() => { apply(); if (live) paint(); ScrollTrigger.refresh(); }); // the copy's height moves with the fonts

  /* ---------- probe API (?probe=1) ---------- */
  if (probe) {
    window.__press = {
      get T() { return g.T; },
      layout: () => ({ ...g }),
      seek(p) { endIntro(); tl?.scrollTrigger?.disable(false); state.p = p; paint(); },
      release() { tl?.scrollTrigger?.enable(); },
      freeze(t = 7) { document.querySelectorAll('video').forEach((v) => { v.pause(); v.dataset.frozen = '1'; }); vid.currentTime = t; userPaused = true; },
      state() {
        const sr = stage.getBoundingClientRect();
        return {
          p: state.p, filmY: state.filmY, v: state.v, phone: g.phone, groundBottom: state.groundBottom,
          // bottom: the column's bottom in its own frame (plateH + y), so desktop and the turned phone compare to one curve
          cols: cols.map((c, i) => { const m = new DOMMatrix(getComputedStyle(ltr[i]).transform); const ty = new DOMMatrix(getComputedStyle(c).transform).m42; const r = c.getBoundingClientRect(); return { x: r.left - sr.left, w: r.width, bottom: g.plateH + ty, scaleY: m.d, scaleX: m.a }; }),
          glyphs: ltrI.map((s) => { const r = s.getBoundingClientRect(); return { w: r.width, h: r.height }; }),
          copyOpacity: +getComputedStyle(copy).opacity,
          copyBottom: copy.getBoundingClientRect().bottom - sr.top,
          playing: [...document.querySelectorAll('video')].filter((v) => !v.paused).map((v) => v.closest('section')?.id || 'video'),
        };
      },
    };
  }
}
