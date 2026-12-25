// Motion helpers on GSAP + ScrollTrigger. V3 New Leaf motion (design-options.json "motion"): grow, don't bounce:
// cubic-bezier(.22,1,.36,1) = GSAP power4.out; 180 ms state / 320 ms rows + toasts / 600 ms entries; nothing overshoots.
// No Lenis on this page (inputs + native focus scrolling). Every helper renders the END state under
// prefers-reduced-motion / Save-Data.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const BROWSER = typeof window !== 'undefined';
gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power4.out', duration: 0.32 }); // power4.out ~ --ease cubic-bezier(.22,1,.36,1)
/** The New Leaf ease (CSS --ease). */
export const GROW = 'power4.out';
// Phones: the address bar showing/hiding must not re-measure scroll triggers (no jump).
if (BROWSER) ScrollTrigger.config({ ignoreMobileResize: true });
export { gsap, ScrollTrigger };

/** --ease-inout cubic-bezier(.65,0,.35,1) as a GSAP ease (the marker stroke). */
export const EASE_INOUT = 'power3.inOut';

const rmq = BROWSER ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: true };
const saveData = BROWSER && !!navigator.connection?.saveData;
/** Reduced motion OR Save-Data: every moment shows its payoff frame (index.html also sets html.rm). */
export const prefersReduced = () => rmq.matches || saveData;
/** Phone variant query for mm.add (both variants live side by side in a section file). */
export const PHONE_MQ = '(max-width: 767px) and (prefers-reduced-motion: no-preference)';
/** Tablet / desktop variant query. */
export const PIN_MQ = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
export const isPhone = () => BROWSER && matchMedia('(max-width: 767px)').matches;
/** Shared gsap.matchMedia: mm.add({ phone: PHONE_MQ, desk: PIN_MQ }, (ctx) => …) auto-reverts on breakpoint change. */
export const mm = gsap.matchMedia();

/** Native smooth scroll to an element (no Lenis), respecting reduced motion. */
export function smoothScrollTo(target, { offset = 0, block } = {}) {
  const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY + offset;
  window.scrollTo({ top: y, behavior: prefersReduced() ? 'auto' : 'smooth' });
}

/* ---------- Reveals: [data-reveal] (CSS transition in base.css), staggered inside [data-reveal-group] ---------- */
let io;
export function initReveals(root = document) {
  if (prefersReduced() || !('IntersectionObserver' in window)) {
    root.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
    return;
  }
  document.documentElement.classList.add('motion-ok');
  io ??= new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  root.querySelectorAll('[data-reveal-group]').forEach((g) => {
    const step = Number(g.dataset.revealGroup) || 90;
    g.querySelectorAll('[data-reveal]').forEach((el, i) => el.style.setProperty('--reveal-delay', `${i * step}ms`));
  });
  root.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el));
}

/* ---------- Word rise ---------- */
/** Splits an element's text into masked words. Screen readers get one clean copy. Returns the inner spans. */
export function splitWords(el) {
  if (el.dataset.split) return [...el.querySelectorAll('.word > span')];
  const text = el.textContent.trim().replace(/\s+/g, ' ');
  el.dataset.split = '1';
  el.innerHTML = `<span class="visually-hidden">${text.replace(/</g, '&lt;')}</span><span aria-hidden="true">${
    text.split(' ').map((w) => `<span class="word"><span>${w.replace(/</g, '&lt;')}</span></span>`).join(' ')}</span>`;
  return [...el.querySelectorAll('.word > span')];
}
/** Words rise into place (paused timeline unless `start` is given). No-op under reduced motion. */
export function wordRise(el, { stagger = 0.04, duration = 0.8, paused = false } = {}) {
  if (prefersReduced()) return null;
  const words = splitWords(el);
  return gsap.from(words, { yPercent: 110, opacity: 0, duration, stagger, ease: 'expo.out', paused });
}

/* ---------- Scroll scrub (outer wrappers only) ---------- */
/** gsap timeline scrubbed by scroll. Returns null under reduced motion, so callers render the end state. */
export function scrub(trigger, vars = {}, build) {
  if (prefersReduced()) return null;
  const tl = gsap.timeline({ scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: 0.4, ...vars } });
  build?.(tl);
  return tl;
}
/** ScrollTrigger vars for a scrubbed reveal that stays revealed once the visitor has scrolled past its end. */
export const stayDone = { onLeave: (st) => { st.animation?.progress(1); st.kill(false, true); } };

/** Re-measure triggers once fonts settle. */
export function settle() {
  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  window.addEventListener('load', refresh, { once: true });
}

/**
 * Crossfade in place (state swaps). Fades out, runs `swap()` at the midpoint, fades in. Reduced motion: swap() only.
 */
export function crossfade(el, swap, { duration = 0.42 } = {}) {
  if (prefersReduced() || !el) { swap(); return null; }
  const half = duration / 2;
  return gsap.timeline()
    .to(el, { opacity: 0, y: 6, duration: half, ease: 'power1.in' })
    .add(swap)
    .to(el, { opacity: 1, y: 0, duration: half, ease: 'power3.out', clearProps: 'opacity,transform' });
}

/**
 * Header state on scroll: .is-scrolled past 8 px; .is-hidden on scroll down (only when `hide()` returns true).
 */
export function hideOnScroll(el, { offset = 120, tolerance = 6, hide = () => true } = {}) {
  let last = scrollY;
  const onScroll = () => {
    const y = Math.max(0, scrollY);
    el.classList.toggle('is-scrolled', y > 8);
    if (el.matches(':focus-within') || document.documentElement.classList.contains('menu-open') || !hide()) {
      el.classList.remove('is-hidden'); last = y; return;
    }
    if (Math.abs(y - last) < tolerance) return;
    el.classList.toggle('is-hidden', y > last && y > offset);
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  return () => removeEventListener('scroll', onScroll);
}

/**
 * Play a scene timeline once when the element is ≥ `threshold` in view (MOBILE-PARITY §1). `build()` returns a
 * timeline. finishOnLeave: a scene scrolled past mid-play is left on its finished frame. tapToReplay: a tap replays it
 * (`tapSkip`: a selector whose taps are left alone, e.g. a button inside the card). Reduced motion: finished frame.
 */
export function playInView(el, build, { threshold = 0.5, replay = false, tapToReplay = false, tapSkip = '', finishOnLeave = true, delay = 0 } = {}) {
  const tl = build().pause(0);
  if (prefersReduced()) { tl.progress(1); return () => tl.kill(); }
  let seen = false, timer = 0;
  const obs = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      if (!seen || replay) timer = setTimeout(() => tl.restart(), delay * 1000);
      seen = true;
    } else {
      clearTimeout(timer);
      if (seen && finishOnLeave) tl.progress(1).pause(); else tl.pause();
    }
  }, { threshold });
  obs.observe(el);
  const tap = (e) => { if (tapSkip && e.target.closest?.(tapSkip)) return; tl.restart(); };
  if (tapToReplay) el.addEventListener('click', tap);
  return () => { obs.disconnect(); clearTimeout(timer); el.removeEventListener('click', tap); tl.kill(); };
}

/* =====================================================================================================
   NEW HELPERS (DESIGN-DIRECTION §4.3). Generic; propose to the engine starter at stage 9.
   ===================================================================================================== */

/**
 * NEW HELPER markWave: toggles `.is-hit` on each item and sets `--d` (ms) from its position inside `root`, so a CSS band
 * transition (`.mark::before` in base.css) reads as one stroke across the group. `on: false` retracts (the CSS flips
 * transform-origin, so the band leaves from the other side). Reads first, writes after (one layout pass).
 * Reduced motion: class toggles only, `--d: 0`.
 */
export function markWave(items, { on = true, wave = 0.24, axis = 'y', root, cls = 'is-hit' } = {}) {
  const list = [...items];
  if (!list.length) return;
  const rm = prefersReduced();
  let delays = list.map(() => 0);
  if (!rm && on && root) {
    const r = root.getBoundingClientRect();
    const span = axis === 'x' ? r.width : r.height;
    delays = list.map((el) => {
      const b = el.getBoundingClientRect();
      const p = axis === 'x' ? (b.left - r.left) / span : (b.top - r.top) / span;
      return Math.round(Math.max(0, Math.min(1, p)) * wave * 1000);
    });
  }
  list.forEach((el, i) => { el.style.setProperty('--d', `${delays[i]}ms`); el.classList.toggle(cls, on); });
}

/**
 * NEW HELPER toastStack: a Sonner-style stack inside a reserved slot (never position: fixed over content).
 * `slot` gets aria-live="polite". push(html, { from }) adds a toast (newest in front); with `from`, a clone of that
 * element flies from its rect into the new toast's rect, and the returned promise resolves when it lands (so
 * confirmations fire on landing, V1 lesson). `expand: true` lists rows instead of overlapping (phone slot).
 * Reduced motion: toast appears in place, no flight.
 */
export function toastStack(slot, { max = 3, gap = 10, scaleStep = 0.04, expand = false, rowGap = 8, flight = 0.42 } = {}) {
  slot.setAttribute('aria-live', 'polite');
  slot.setAttribute('role', 'status');
  let list = slot.querySelector('.tstack');
  if (!list) { list = document.createElement('ol'); list.className = 'tstack'; list.setAttribute('role', 'list'); slot.append(list); }
  // expand: rows hang from the top of the slot (newest first), so the newest is never cut off by the fold or keyboard.
  list.classList.toggle('tstack--top', expand);
  const live = () => [...list.children].filter((t) => !t.classList.contains('is-leaving'));
  const layout = () => {
    const items = live();
    let y = 0;
    items.forEach((t, i) => {
      const s = expand ? 1 : 1 - i * scaleStep;
      const o = expand ? 1 : Math.max(0, 1 - i * 0.2);
      t.style.zIndex = String(100 - i);
      t.style.transform = `translate3d(0, ${expand ? y : -y}px, 0) scale(${s})`;
      t.style.opacity = i >= max ? '0' : String(o);
      y += expand ? t.offsetHeight + rowGap : gap;
      if (i >= max) setTimeout(() => t.remove(), 200);
    });
  };
  return {
    push(html, { from } = {}) {
      const t = document.createElement('li');
      t.className = 'tst';
      t.innerHTML = html;
      list.prepend(t);
      const rm = prefersReduced();
      if (!from || rm) { if (!rm) { t.classList.add('is-new'); requestAnimationFrame(() => t.classList.remove('is-new')); } layout(); return Promise.resolve(t); }
      // Flight: clone the source, fly it from its rect to the toast's rect, then reveal the toast.
      t.classList.add('is-waiting');
      layout();
      const a = from.getBoundingClientRect();
      const b = t.getBoundingClientRect();
      const ghost = from.cloneNode(true);
      ghost.removeAttribute('id');
      ghost.setAttribute('aria-hidden', 'true');
      ghost.classList.add('tst-ghost');
      ghost.style.transform = 'none'; ghost.style.rotate = '0deg';
      Object.assign(ghost.style, { position: 'fixed', left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, margin: 0, zIndex: 80, pointerEvents: 'none', transformOrigin: '0 0' });
      document.body.append(ghost);
      return new Promise((resolve) => {
        gsap.to(ghost, { x: b.left - a.left, y: b.top - a.top, scaleX: b.width / a.width, scaleY: b.height / a.height, opacity: 0.2,
          duration: flight, ease: GROW,
          onComplete: () => { ghost.remove(); t.classList.remove('is-waiting'); resolve(t); } });
      });
    },
    /** Removes every toast (fade 200 ms; `instant` or reduced motion: at once) and any flight still in the air. */
    clear(instant = false) {
      gsap.killTweensOf('.tst-ghost');
      document.querySelectorAll('.tst-ghost').forEach((g) => g.remove());
      [...list.children].forEach((t) => {
        t.classList.add('is-leaving');
        if (instant || prefersReduced()) t.remove(); else setTimeout(() => t.remove(), 200);
      });
    },
    relayout: () => layout(),
    get size() { return live().length; },
  };
}


/**
 * NEW HELPER autoType: after `idle` ms with no input while `root` is ≥ 50 % in view and the tab is visible, types into
 * `input` without focusing it (no phone keyboard), `perChar` s a letter, calling onType(value, { auto: true }).
 * `text` = a string: V2 behaviour (types once; any pointerdown / keydown / focusin inside `root` cancels for good).
 * `text` = a list of words (V3 word-list mode): types a word, waits `gap` ms, erases it (`erasePerChar`), fires
 * onStart(word), waits `lead` ms (room for a cue), types the next. `loop: true` cycles forever. `pick(i)` chooses the next
 * index when a word starts (default: in order). `resume` > 0: an input hands control to the visitor (a word being
 * typed is dropped, the field cleared) and the cycle restarts `resume` ms after the LAST input, never while `hold()` is
 * true. Leaving view (< 50 %) or hiding the tab mid-word jumps to that word's end (`{ jump: true }`) and pauses; coming
 * back re-arms after `idle`. onWord(word, { jump }) fires when a word is complete. Reduced motion: does nothing.
 * Returns cancel(); cancel.kick(ms) re-arms the cycle `ms` from now (used by a Play button).
 */
export function autoType(input, text, { idle = 3000, gap = 6000, perChar = 0.12, erasePerChar = 0.05, lead = 0, root = input,
  loop = false, resume = 0, pick, hold = () => false, onType, onStart, onWord, onDone } = {}) {
  if (prefersReduced() || !('IntersectionObserver' in window)) return () => {};
  const list = Array.isArray(text) ? text : [text];
  let idx = 0, timer = 0, phase = 'wait', word = '', n = 0, inView = false, dead = false;
  const set = (v, o) => { input.value = v; onType?.(v, { auto: true, ...o }); };
  const at = (ms, fn) => { clearTimeout(timer); timer = setTimeout(fn, ms); };
  const live = () => inView && !document.hidden && !dead;
  const busy = () => phase !== 'wait';
  const arm = (ms) => { phase = 'wait'; root.classList.remove('is-autotyping'); if (live()) at(ms, start); else clearTimeout(timer); };
  function start() {
    if (!live()) return;
    if (hold()) return arm(resume || idle);
    if (pick) idx = pick(idx);
    word = list[idx]; phase = 'erase'; root.classList.add('is-autotyping'); erase();
  }
  function erase() {
    if (input.value) { set(input.value.slice(0, -1)); return at(erasePerChar * 1000, erase); }
    phase = 'lead'; n = 0; onStart?.(word); at(lead, type);
  }
  function type() {
    set(word.slice(0, ++n));
    if (n < word.length) at(perChar * 1000, type); else done(false);
  }
  function done(jump) {
    phase = 'wait'; root.classList.remove('is-autotyping');
    onWord?.(word, { jump });
    if (++idx >= list.length) { if (!loop) return finish(); idx = 0; }
    arm(gap);
  }
  function finish() { dead = true; clearTimeout(timer); obs.disconnect(); off(); root.classList.remove('is-autotyping'); onDone?.(); }
  function pause() {
    if (busy()) { set(word, { jump: true }); done(true); }
    clearTimeout(timer);
  }
  const obs = new IntersectionObserver(([e]) => {
    const was = inView; inView = e.intersectionRatio >= 0.5;
    if (inView && !was) arm(idle); else if (!inView && was) pause();
  }, { threshold: [0, 0.5] });
  obs.observe(root);
  const onVis = () => { if (document.hidden) pause(); else if (inView) arm(idle); };
  document.addEventListener('visibilitychange', onVis);
  const onUser = () => {
    if (dead) return;
    if (busy()) { phase = 'wait'; root.classList.remove('is-autotyping'); set('', { cancel: true }); }
    if (!resume) return finish();
    arm(resume);
  };
  const evs = ['pointerdown', 'keydown', 'focusin'];
  evs.forEach((t) => root.addEventListener(t, onUser, { passive: true }));
  const off = () => { evs.forEach((t) => root.removeEventListener(t, onUser)); document.removeEventListener('visibilitychange', onVis); };
  finish.kick = (ms = 600) => { if (!dead && !busy()) arm(ms); }; // re-arm soon (e.g. a Play button)
  return finish;
}

/**
 * NEW HELPER screenStack: a device / app screen stack. Children `[data-screen]` are absolutely stacked; go(id) pushes
 * with transforms only: screens before the current one sit at -parallax (dimmed), screens after it at 100 %. The hidden
 * screens are inert. Reduced motion or `instant`: swap at once. Returns { go(id, { instant }) : Promise, current }.
 */
export function screenStack(root, { duration = 0.32, back = 0.24, ease = GROW, parallax = 0.28, dim = 0.4 } = {}) {
  const els = [...root.querySelectorAll(':scope > [data-screen]')];
  const ids = els.map((s) => s.dataset.screen);
  let current = root.dataset.current || ids[0];
  const pose = (i, c) => (i < c ? { xPercent: -parallax * 100, opacity: dim } : i > c ? { xPercent: 100, opacity: 1 } : { xPercent: 0, opacity: 1 });
  const mark = (c) => els.forEach((s, i) => { s.inert = i !== c; s.setAttribute('aria-hidden', String(i !== c)); });
  const place = (instant, d) => {
    const c = ids.indexOf(current);
    mark(c);
    root.dataset.current = current;
    gsap.killTweensOf(els);
    if (instant || prefersReduced()) { els.forEach((s, i) => gsap.set(s, { x: 0, ...pose(i, c) })); return Promise.resolve(); }
    return new Promise((res) => els.forEach((s, i) => gsap.to(s, { x: 0, ...pose(i, c), duration: d, ease, onComplete: i === c ? res : undefined })));
  };
  place(true);
  return {
    get current() { return current; },
    go(id, { instant = false } = {}) {
      if (!ids.includes(id)) return Promise.resolve();
      const fwd = ids.indexOf(id) > ids.indexOf(current);
      if (id === current && !instant) return Promise.resolve();
      current = id;
      return place(instant, fwd ? duration : back);
    },
  };
}

/**
 * NEW HELPER chatPlay: plays a chat thread in a bottom-anchored list with NO layout change (CLS 0). Every step element
 * is already laid out in its final place; chatPlay hides them (opacity 0) and reveals them in order, pushing the shown
 * ones down by transform so the newest always sits at the bottom, then sliding them up as later items arrive.
 * Step kinds: { el, dots: ms } typing dots (an absolutely positioned bubble at the bottom, its wave in CSS, replaced by the next step's
 * `replace`), { el, from: 'in'|'out' } a bubble growing from its bottom-left / bottom-right corner (scale .94 -> 1),
 * { el, rise: 8 } a card rising, { el } a centred system chip. Each step waits `wait` ms (× scale) after the previous
 * one; times are scheduled from `t0` (a performance.now() time, default: now), so late timers never add up. Cancel with an AbortSignal. Reduced motion: every step shown at
 * once, dots never. Resolves true when done, false when aborted.
 * `lag` (s): an entering item stays invisible while the shown items slide up out of its space, then appears, so no
 * item ever fades in over another item's text (V3 hero amendment A, finding 9). Default 0 (V2 behaviour).
 * `fade` (s): how long an entering item's opacity takes (default `dur`); shorter keeps half-transparent frames rare
 * while the grow / rise still runs `dur` (round 2: stills from the autoplay read faint bubbles as ghosts).
 */
export function chatPlay(list, steps, { signal, scale = 1, dur = 0.18, lag = 0, fade = dur, t0 = performance.now() } = {}) {
  const items = steps.filter((s) => s.el && !s.dots).map((s) => s.el);
  const dots = steps.find((s) => s.dots)?.el;
  if (prefersReduced()) {
    gsap.set(items, { clearProps: 'transform,opacity' });
    if (dots) dots.hidden = true;
    return Promise.resolve(true);
  }
  const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
  const H = new Map(items.map((el) => [el, el.offsetHeight + gap]));
  let dotsH = 0;
  if (dots) { gsap.set(dots, { opacity: 0 }); dots.hidden = false; dotsH = dots.offsetHeight + gap; }
  const shown = new Set();
  let typing = false;
  // y of a shown item = height of every not-yet-shown item below it (minus the dots, when they show).
  const yOf = (el) => { let y = 0, below = false; for (const it of items) { if (it === el) below = true; else if (below && !shown.has(it)) y += H.get(it); } return y - (typing ? dotsH : 0); };
  const slide = (skip) => shown.forEach((o) => { if (o !== skip) gsap.to(o, { y: yOf(o), duration: dur * 1.3, ease: GROW, overwrite: 'auto' }); });
  gsap.set(items, { opacity: 0, y: 0 });
  const enter = (s) => {
    if (s.dots) {
      typing = true;
      gsap.fromTo(dots, { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: dur, delay: lag, ease: GROW }); // the dot wave is CSS
      return slide();
    }
    // With a lag the dots stay until the replacing bubble appears, so the thread is never empty in between.
    if (dots && s.replace === dots) { typing = false; gsap.to(dots, { opacity: 0, duration: 0.08, delay: lag, onComplete: () => { dots.hidden = true; } }); }
    const el = s.el;
    shown.add(el);
    const y = yOf(el);
    if (s.from) gsap.fromTo(el, { y, scale: 0.94, transformOrigin: s.from === 'out' ? '100% 100%' : '0% 100%' }, { scale: 1, duration: dur, delay: lag, ease: GROW });
    else if (s.rise) gsap.fromTo(el, { y: y + s.rise }, { y, duration: dur * 1.33, delay: lag, ease: GROW });
    else gsap.fromTo(el, { y, scale: 0.96 }, { scale: 1, duration: dur, delay: lag, ease: GROW });
    gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: fade, delay: lag, ease: GROW });
    slide(el);
  };
  return new Promise((resolve) => {
    const timers = [];
    let at = 0;
    signal?.addEventListener('abort', () => { timers.forEach(clearTimeout); gsap.killTweensOf([...items, dots].filter(Boolean)); resolve(false); }, { once: true });
    steps.forEach((s, i) => {
      at += (s.wait || 0) * scale;
      const due = at;
      timers.push(setTimeout(() => {
        if (signal?.aborted) return;
        enter(s);
        if (i === steps.length - 1) timers.push(setTimeout(() => resolve(true), dur * 1400));
      }, Math.max(0, due - (performance.now() - t0))));
    });
  });
}

/**
 * NEW HELPER tickTo: counts a number in `el` to `to` (tabular numerals, so no layout shift). Writes the DOM only when the
 * shown value changes. `from` defaults to the value last set. Reduced motion or duration 0: final value at once.
 */
export function tickTo(el, to, { from, duration = 0.4, format = String, ease = GROW } = {}) {
  if (el._tick) el._tick.kill();
  const o = { v: from ?? (Number(el.dataset.v) || 0) };
  el.dataset.v = String(to);
  let shown = null;
  const paint = () => { const r = Math.round(o.v); if (r !== shown) { shown = r; el.textContent = format(r); } };
  if (prefersReduced() || !duration) { o.v = to; paint(); return null; }
  paint();
  el._tick = gsap.to(o, { v: to, duration, ease, onUpdate: paint, onComplete: () => { el._tick = null; } });
  return el._tick;
}

/**
 * NEW HELPER hoverTilt: pointer tilt for one stage (desktop, fine pointer only; never on touch). The `target` turns
 * toward the pointer by up to ±max degrees around its `rest` pose (gsap.quickTo, `duration` s, power3.out); each layer
 * moves up to { x, y } px with the pointer (negative = the opposite way, for depth). Pointer leaves: back to rest.
 * Reduced motion / coarse pointer: no-op. Returns cleanup.
 */
export function hoverTilt(stage, { target, rest = { rx: 2, ry: -6 }, max = 3, layers = [], duration = 0.6, perspective = 1400 } = {}) {
  if (prefersReduced() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};
  const q = (el, p) => gsap.quickTo(el, p, { duration, ease: 'power3.out' });
  gsap.set(target, { transformPerspective: perspective, rotationX: rest.rx, rotationY: rest.ry });
  const rx = q(target, 'rotationX'), ry = q(target, 'rotationY');
  const ls = layers.map((l) => ({ ...l, fx: q(l.el, 'x'), fy: q(l.el, 'y') }));
  const move = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const r = stage.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    rx(rest.rx - ny * max); ry(rest.ry + nx * max);
    ls.forEach((l) => { l.fx(nx * (l.x || 0)); l.fy(ny * (l.y || 0)); });
  };
  const leave = () => { rx(rest.rx); ry(rest.ry); ls.forEach((l) => { l.fx(0); l.fy(0); }); };
  stage.addEventListener('pointermove', move);
  stage.addEventListener('pointerleave', leave);
  return () => {
    stage.removeEventListener('pointermove', move); stage.removeEventListener('pointerleave', leave);
    gsap.killTweensOf([target, ...layers.map((l) => l.el)]);
  };
}

/**
 * NEW HELPER scrollThen: native smooth scroll to `y`, then `fn()` once the page has arrived (scrollend, or the
 * position holding still for 3 frames; 1.6 s cap). Reduced motion: jumps, then calls fn on the next frame.
 */
export function scrollThen(y, fn) {
  const target = Math.max(0, Math.min(y, document.documentElement.scrollHeight - innerHeight));
  const rm = prefersReduced();
  window.scrollTo({ top: target, behavior: rm ? 'auto' : 'smooth' });
  let done = false, last = -1, still = 0, raf = 0;
  const finish = () => { if (done) return; done = true; cancelAnimationFrame(raf); clearTimeout(cap); removeEventListener('scrollend', finish); fn(); };
  const cap = setTimeout(finish, rm ? 0 : 1600);
  if (rm || Math.abs(scrollY - target) < 2) { requestAnimationFrame(finish); return; }
  addEventListener('scrollend', finish, { once: true });
  const poll = () => { if (Math.abs(scrollY - last) < 0.5) { if (++still >= 3 && Math.abs(scrollY - target) < 2) return finish(); } else still = 0; last = scrollY; raf = requestAnimationFrame(poll); };
  raf = requestAnimationFrame(poll);
}

/**
 * NEW HELPER autoTabs (PAGE-PLAN #5; propose to the engine starter at stage 9): self-advancing tabs with a progress
 * value and a pause. Advances only while `root` is >= `threshold` in view and the tab is visible; `dwell` ms a step;
 * `once`: one cycle, then it rests on the last step. A visitor's tab choice stops it (control stays with the visitor);
 * pause() / play() toggle it (play after the rest starts the cycle again from step 0).
 * onStep(i, { user }) when the step changes; onProgress(i, p) every frame while a step runs (p 0..1);
 * onState({ running, paused, done }) when the pause button should change. Reduced motion: never advances.
 * Returns { go(i, { user }), pause(), play(), toggle(), get running }.
 */
export function autoTabs(count, { root, dwell = 5000, threshold = 0.5, once = true, onStep, onProgress, onState } = {}) {
  const rm = prefersReduced();
  let i = 0, inView = false, user = false, paused = false, done = false, tw = null;
  const prog = { p: 0 };
  const running = () => !rm && !user && !paused && !done;
  const state = () => onState?.({ running: running(), paused, done, user });
  const kill = () => { tw?.kill(); tw = null; };
  function run() {
    if (!running() || !inView || document.hidden) { tw?.pause(); return; }
    if (tw) { tw.resume(); return; }
    tw = gsap.to(prog, { p: 1, duration: (dwell / 1000) * (1 - prog.p), ease: 'none',
      onUpdate: () => onProgress?.(i, prog.p),
      onComplete: () => {
        tw = null;
        if (i < count - 1) { set(i + 1); prog.p = 0; onProgress?.(i, 0); run(); }
        else if (once) { done = true; onProgress?.(i, 1); state(); }
        else { set(0); prog.p = 0; run(); }
      } });
  }
  function set(n, opts = {}) { i = n; onStep?.(i, opts); }
  const obs = new IntersectionObserver(([e]) => { inView = e.intersectionRatio >= threshold; run(); }, { threshold: [0, threshold] });
  if (root && !rm) obs.observe(root);
  document.addEventListener('visibilitychange', run);
  return {
    get running() { return running(); },
    get index() { return i; },
    go(n, { user: byUser = true } = {}) {
      if (byUser) { user = true; kill(); prog.p = 1; onProgress?.(n, 1); }
      if (n !== i) set(n, { user: byUser });
      if (byUser) { onProgress?.(n, 1); state(); }
    },
    pause() { paused = true; tw?.pause(); state(); },
    play() {
      paused = false;
      if (done) { done = false; kill(); prog.p = 0; set(0, { user: false }); }       // after the rest: the cycle again
      else if (user) { user = false; kill(); prog.p = 0; }                           // after a tab choice: from here
      onProgress?.(i, prog.p);
      state(); run();
    },
    toggle() { if (running()) this.pause(); else this.play(); },
  };
}
