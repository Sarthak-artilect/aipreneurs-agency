// Set into the bag (DESIGN-DIRECTION §4.7): the set's image folds in half like a pyjama set going into a drawer and
// drops into the visible bag icon; the count bumps (CSS .is-bump). Touch-triggered only, ≤ 400 ms, same on phones
// (target = the first VISIBLE [data-bag-icon]: the header bag, or the sticky bar's bag when the header is hidden; with
// none on screen, the header bag's place just above the top edge).
// No target or reduced motion: no clone. Brand code; Shopify port: assets/fold.js called from the cart add callback.
import { gsap, prefersReduced } from './motion.js';

const visible = (el) => {
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height || r.bottom < 0 || r.top > innerHeight) return null;
  const s = getComputedStyle(el);
  return s.visibility === 'hidden' || s.opacity === '0' ? null : r;
};

/** Source image for an add button: its card / sheet / row media, else nothing. */
export function foldSource(btn) {
  const scope = btn?.closest('[data-card], [data-fold-scope]');
  return scope?.querySelector('[data-fold-src] img:not(.card__img--alt), img[data-fold-src]') || null;
}

/** Fly a folded clone of `img` into the bag icon. Returns true if it ran (the caller then delays the drawer ~250 ms). */
export function foldTo(img) {
  if (!img || prefersReduced()) return false;
  const from = visible(img);
  const icons = [...document.querySelectorAll('[data-bag-icon]')];
  const icon = icons.map((el) => [el, visible(el)]).find(([, r]) => r);
  if (!from) return false;
  // No bag icon on screen (the header has scrolled away and no bar shows one): fly up to where the header bag sits,
  // just above the top edge, so the set still reads as going into the bag (product fix round 1: Add both folded nothing).
  let to = icon?.[1];
  if (!to) {
    const r = icons.map((el) => el.getBoundingClientRect()).find((x) => x.width);
    const w = r?.width || 44, x = r ? r.left : innerWidth - 64;
    to = { left: x, top: -w * 0.6, width: w, height: w };
  }
  const clone = img.cloneNode();
  clone.removeAttribute('loading'); clone.removeAttribute('id'); clone.alt = '';
  Object.assign(clone.style, {
    position: 'fixed', left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`,
    margin: 0, zIndex: 80, pointerEvents: 'none', objectFit: 'cover', borderRadius: '18px', transformOrigin: '50% 50%',
  });
  document.body.append(clone);
  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  gsap.timeline({ onComplete: () => clone.remove() })
    .to(clone, { scaleY: 0.5, duration: 0.16, ease: 'power2.inOut' })
    .to(clone, { x: dx, y: dy, scale: 0.18, opacity: 0, duration: 0.24, ease: 'expo.out' });
  return true;
}
