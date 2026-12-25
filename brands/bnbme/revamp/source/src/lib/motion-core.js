// GSAP-free motion core (DESIGN-DIRECTION §3 "Stack", §4.15). Nothing here pins, scrubs or smooths the scroll: CSS
// transitions driven by classes, IntersectionObserver, one CSS variable for the hero's pull, and a passive scroll listener.
// Every helper renders the FINISHED frame under prefers-reduced-motion, and html.motion-ok is set only when motion is
// allowed, so a no-JS or reduced-motion visitor never meets a hidden frame (the CSS default is the finished frame).
// Port: lib/motion-core.ts (same logic, a hook per helper).

const rmq = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: true };
export const prefersReduced = () => rmq.matches;

/** The three moments hang their waiting state on this class: set once, only when motion is allowed. */
export function motionOk() {
  if (!prefersReduced()) document.documentElement.classList.add('motion-ok');
}

/** Resolve when the hero photo has painted (decoded), or at once without one. A first-draw beat waits for this so the
 *  window is never revealed over a blank (DESIGN-DIRECTION §4.1 beat 1). */
export function heroReady(img, maxMs = 1800) {
  if (!img) return Promise.resolve();
  const painted = img.decode ? img.decode().catch(() => {}) : Promise.resolve();
  return Promise.race([painted, new Promise((r) => setTimeout(r, maxMs))]);
}

/** Pull-to-open (NEW HELPER, §4.15): follows the first `distance` px of page scroll as a CSS variable (--pull 0→1) on `el`,
 *  then adds .is-open (CSS transitions run the glide) and latches it for the session under `key`.
 *  Reduced motion, a stored latch, or a scrollY already past `distance` → .is-open at once, with no transition.
 *  Writes only while scrollY < distance; removes its listener once open. Returns { open(), destroy() }. */
export function pullOpen(el, { distance = 48, key = null, onOpen } = {}) {
  let done = false, raf = 0;
  const stored = () => { try { return key && sessionStorage.getItem(key) === 'open'; } catch { return false; } };
  const latch = () => { try { key && sessionStorage.setItem(key, 'open'); } catch {} };
  const finish = (instant) => {
    if (done) return;
    done = true;
    removeEventListener('scroll', onScroll);
    cancelAnimationFrame(raf);
    if (instant) el.classList.add('no-glide');
    el.style.setProperty('--pull', '1');
    el.classList.add('is-open');
    if (instant) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('no-glide')));
    latch();
    onOpen?.(el);
  };
  const write = () => { raf = 0; if (!done) el.style.setProperty('--pull', String(Math.min(1, Math.max(0, scrollY / distance)))); };
  function onScroll() {
    if (done) return;
    if (scrollY >= distance) return finish(false);
    raf ||= requestAnimationFrame(write);
  }
  if (prefersReduced() || stored() || scrollY >= distance) finish(true);
  else addEventListener('scroll', onScroll, { passive: true });
  return { open: () => finish(false), destroy: () => { done = true; removeEventListener('scroll', onScroll); } };
}

/* ---------- Reveals ---------- */
/** initReveals(root) (HELPER EXTENSION, §4.15). [data-reveal] values pick a CSS variant: "" (fade-up 12 px), "open" (widen
 *  and fill), "ink" (left-to-right clip). data-reveal-at="0.5" sets that element's observer threshold (one observer per
 *  threshold). Elements already in the viewport at boot get .is-in before html.motion-ok is set, so a prerendered first
 *  screen never flashes. Never put it on a card, price, rail or buy block. */
const observers = new Map();
export function initReveals(root = document) {
  const els = [...root.querySelectorAll('[data-reveal]:not(.is-in)')];
  if (!els.length) return;
  if (prefersReduced() || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
  const vh = innerHeight;
  const below = els.filter((el) => { const top = el.getBoundingClientRect().top; if (top < vh) { el.classList.add('is-in', 'is-instant'); return false; } return true; });
  motionOk();
  for (const g of root.querySelectorAll('[data-reveal-group]')) {
    const step = Number(g.dataset.revealGroup) || 90;
    g.querySelectorAll('[data-reveal]').forEach((el, i) => el.style.setProperty('--reveal-delay', `${i * step}ms`));
  }
  const ink = below.filter((el) => el.dataset.reveal === 'ink');
  for (const el of below) {
    if (el.dataset.reveal === 'ink') continue;
    const t = Number(el.dataset.revealAt) || 0.08;
    if (!observers.has(t)) {
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }, { rootMargin: '0px 0px -6% 0px', threshold: t });
      observers.set(t, io);
    }
    observers.get(t).observe(el);
  }
  // "ink" notes start clipped to nothing (clip-path inset 100 %): a fully clipped target never reaches an IntersectionObserver
  // threshold, so the note is never observed itself. Its parent block is watched instead (threshold = data-reveal-at on the note, .6),
  // and a note whose parent has been in view for 1.5 s is shown anyway (safety net).
  if (ink.length) {
    const byParent = new Map();
    for (const el of ink) { const p = el.parentElement || el; byParent.set(p, [...(byParent.get(p) || []), el]); }
    const timers = new Map();
    const show = (p) => { (byParent.get(p) || []).forEach((n) => n.classList.add('is-in')); byParent.delete(p); pio.unobserve(p); clearTimeout(timers.get(p)); };
    const need = Math.min(...ink.map((el) => Number(el.dataset.revealAt) || 0.08));
    const pio = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const p = e.target;
        if (!byParent.has(p)) continue;
        if (e.intersectionRatio >= need) show(p);
        else if (e.isIntersecting && !timers.has(p)) timers.set(p, setTimeout(() => show(p), 1500));
        else if (!e.isIntersecting && timers.has(p)) { clearTimeout(timers.get(p)); timers.delete(p); }
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: [0, need] });
    byParent.forEach((_, p) => pio.observe(p));
  }
}

/** Start loading lazy images ~800 px before they scroll in, so fast scrolls never meet an empty card. */
export function preloadNear(root = document, margin = '800px 0px') {
  const imgs = [...root.querySelectorAll('img[loading="lazy"]')];
  if (!('IntersectionObserver' in window) || !imgs.length) return;
  const pio = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.loading = 'eager'; pio.unobserve(e.target); }
  }, { rootMargin: margin });
  imgs.forEach((i) => pio.observe(i));
}

/** Header that hides on scroll down and shows on scroll up. Toggles .is-hidden / .is-scrolled; writes only on change. */
export function hideOnScroll(el, { offset = 120, tolerance = 6 } = {}) {
  let last = scrollY, hidden = false, scrolled = false, raf = 0;
  const run = () => {
    raf = 0;
    const y = Math.max(0, scrollY);
    const s = y > 8;
    if (s !== scrolled) { scrolled = s; el.classList.toggle('is-scrolled', s); }
    if (el.matches(':focus-within') || document.documentElement.classList.contains('menu-open') || document.documentElement.classList.contains('dialog-open')) { last = y; return; }
    if (Math.abs(y - last) < tolerance) return;
    const h = y > last && y > offset;
    if (h !== hidden) { hidden = h; el.classList.toggle('is-hidden', h); dispatchEvent(new CustomEvent('header:hide', { detail: { hidden: h } })); }
    last = y;
  };
  const onScroll = () => { raf ||= requestAnimationFrame(run); };
  addEventListener('scroll', onScroll, { passive: true });
  run();
  return () => removeEventListener('scroll', onScroll);
}

/** Lock / unlock page scroll for a dialog or sheet (native, no smooth-scroll library). */
export const stopScroll = () => document.documentElement.classList.add('dialog-open');
export const startScroll = () => document.documentElement.classList.remove('dialog-open');

/* ---- Owner review 2026-11-30: four more moments. Same rules: nothing at rest, transform and translate only, off under reduced motion. ---- */

/** cardWipes(root) (motion +1, components.css): card photos still below the screen get two linen sheers that part from the centre once the
 *  card is a quarter in view (520 ms, once). Cards already on screen at load are never covered. One observer for all; call again after a
 *  grid re-renders. Stagger 70 ms left to right within one batch. */
let wipeIo;
export function cardWipes(root = document) {
  if (prefersReduced() || !('IntersectionObserver' in window)) return;
  const vh = innerHeight;
  const els = [...root.querySelectorAll('.card__photo:not([data-wipe])')].filter((el) => el.getBoundingClientRect().top >= vh);
  if (!els.length) return;
  motionOk();
  wipeIo ||= new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.left - b.boundingClientRect.left)
      .forEach((e, i) => { e.target.style.setProperty('--wipe-delay', `${i * 70}ms`); e.target.classList.add('is-wiped'); wipeIo.unobserve(e.target); });
  }, { threshold: 0.25 });
  for (const el of els) { el.setAttribute('data-wipe', ''); wipeIo.observe(el); }
}

/** rods(root) (motion +2, base.css .has-rod): section heads get a 40 px gold rod that draws once the head is half in view. Heads on screen
 *  at boot, and every head under reduced motion, show it drawn at once. */
export function rods(root = document, sel = '.sec-h, .pdp-h2, .coll-next__h, .coll-ask__h') {
  const els = [...root.querySelectorAll(sel)].filter((el) => !el.classList.contains('has-rod'));
  if (!els.length) return;
  els.forEach((el) => el.classList.add('has-rod'));
  if (prefersReduced() || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-rod')); return; }
  const vh = innerHeight;
  const below = els.filter((el) => { if (el.getBoundingClientRect().top < vh) { el.classList.add('is-rod', 'is-instant'); return false; } return true; });
  motionOk();
  if (!below.length) return;
  const io = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-rod'); io.unobserve(e.target); } }, { threshold: 0.5 });
  below.forEach((el) => io.observe(el));
}

/** parallax(el, { k, max, axis, sign }) (motion +4): a decoration drifts with the scroll by k x scrollY, capped at max px, through the CSS
 *  `translate` property (so a section's own transforms stay untouched). One passive listener and one frame for every drifting element.
 *  Off under reduced motion. Used by the home hero's sky word (it sinks behind the tower) and the collection window's drapes (they ease
 *  further open). Never on text the shopper reads, a price or a button. */
const drifts = [];
let driftRaf = 0;
function drift() {
  driftRaf = 0;
  const y = scrollY;
  for (const d of drifts) {
    const v = Math.min(d.max, y * d.k) * d.sign;
    if (v === d.last) continue;
    d.last = v; d.el.style.translate = d.axis === 'x' ? `${v}px 0` : `0 ${v}px`;
  }
}
export function parallax(el, { k = .12, max = 40, axis = 'y', sign = 1 } = {}) {
  if (!el || prefersReduced()) return;
  drifts.push({ el, k, max, axis, sign, last: null });
  if (drifts.length === 1) addEventListener('scroll', () => { driftRaf ||= requestAnimationFrame(drift); }, { passive: true });
  drift();
}
