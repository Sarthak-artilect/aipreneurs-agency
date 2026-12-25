// Chevron geometry: every big change on the site moves by the mark's own edge (DESIGN-DIRECTION §3).
// Taken from the first polygon of source/assets/owner/logo-mark-green.svg (viewBox 183.23 x 179.18):
// apex (88.18, 62.35) -> 34.8 % of height; top point (51.62, 0) is .204 H behind the apex; bottom (42.76, 179.18)
// is .254 H behind it. H = height of the wiped area. Forward means left to right.
// Used by: hero-steps (Three Steps), pillars (The Swap), founder (Rohit rises), preloader exit, contact form.
import { gsap, prefersReduced } from './motion.js';

export const APEX = 0.348;
export const TOP = 0.204;
export const BOTTOM = 0.254;

/**
 * clip-path that shows everything LEFT of a chevron edge whose apex sits at x = `apex` px, in a box h px tall.
 * polygon(0 0, apex−.204H 0, apex 34.8%, apex−.254H 100%, 0 100%) — the §4.2 formula.
 */
export const chevronClip = (apex, h) =>
  `polygon(0px 0px, ${(apex - TOP * h).toFixed(1)}px 0px, ${apex.toFixed(1)}px ${(APEX * 100).toFixed(1)}%, ${(apex - BOTTOM * h).toFixed(1)}px 100%, 0px 100%)`;

/** Apex x for wipe progress p (0..1): starts fully hidden (the whole edge left of 0), ends fully covering width w. */
export const apexAt = (p, w, h) => p * (w + BOTTOM * h);

/** Clip for wipe progress p across a w x h box. p = 0: nothing visible; p = 1: the whole box. */
export const wipeClip = (p, w, h) => (p >= 1 ? 'none' : p <= 0 ? 'polygon(0 0, 0 0, 0 0)' : chevronClip(apexAt(p, w, h), h));

/**
 * Blade: a band between two parallel chevron edges, b px thick (the "visible blade" that leads each wipe, §4.2).
 * Returns { width, clip } for an element `width` px wide and h px tall; place it with translateX(apex − width)
 * so its leading apex sits on the wipe edge (see bladeX).
 */
export function blade(b, h) {
  const w = b + BOTTOM * h;
  const pts = [[w - TOP * h, 0], [w, APEX * h], [w - BOTTOM * h, h], [w - BOTTOM * h - b, h], [w - b, APEX * h], [w - TOP * h - b, 0]];
  return { width: w, clip: `polygon(${pts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})` };
}
/** translateX for a blade element whose leading apex should sit at x = apex. */
export const bladeX = (apex, bladeWidth) => apex - bladeWidth;

/**
 * Drive one chevron wipe from a 0..1 proxy (inside a scrub timeline or a triggered tween).
 * layer: the incoming element (clipped); bladeEl (optional): moved by translate3d, locked to the edge.
 * Measures on every call, so it survives resizes; writes clip-path and transform only.
 */
export function wipeSetter(layer, { bladeEl = null, bladePx = () => 0 } = {}) {
  let geo = null;
  const measure = () => {
    const r = layer.getBoundingClientRect();
    const b = bladeEl ? blade(bladePx(r.width), r.height) : null;
    if (bladeEl && b) { bladeEl.style.width = `${b.width}px`; bladeEl.style.clipPath = b.clip; }
    geo = { w: r.width, h: r.height, b };
  };
  const set = (p) => {
    if (!geo) measure();
    const { w, h, b } = geo;
    // Layer edge and blade share one apex. Travel runs until the blade's trailing edge has left the box,
    // so at p = 1 the layer is whole and the blade is gone (no pop).
    const thick = b ? b.width - BOTTOM * h : 0;
    const apex = p * (w + BOTTOM * h + thick);
    layer.style.clipPath = p >= 1 ? 'none' : p <= 0 ? 'polygon(0 0, 0 0, 0 0)' : chevronClip(apex, h);
    if (bladeEl && b) {
      bladeEl.style.transform = `translate3d(${bladeX(apex, b.width).toFixed(1)}px,0,0)`;
      bladeEl.style.visibility = p <= 0 || p >= 1 ? 'hidden' : 'visible';
    }
  };
  addEventListener('resize', () => { geo = null; }, { passive: true });
  return { set, measure };
}

/** One-shot triggered wipe (pillars on enter, founder blade). Reduced motion: shown at once. */
export function chevronWipe(layer, { duration = 1.1, ease = 'power3.inOut', bladeEl = null, bladePx, reverse = false, ...vars } = {}) {
  const { set } = wipeSetter(layer, { bladeEl, bladePx });
  if (prefersReduced()) { set(reverse ? 0 : 1); return null; }
  const s = { p: reverse ? 1 : 0 };
  return gsap.to(s, { p: reverse ? 0 : 1, duration, ease, onUpdate: () => set(s.p), ...vars });
}
