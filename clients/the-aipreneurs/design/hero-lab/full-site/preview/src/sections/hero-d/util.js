// Small helpers for hero-d (from design/hero-tests/shared.js).
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const PHONE = matchMedia('(max-width: 767px)');
/** The tower film: one file for desktop, a lighter one for phones; plays while on, pauses while off; `.is-on` once frames flow. */
export function film(video, { desk, phone }) {
  video.src = PHONE.matches ? phone : desk;
  video.load();
  let on = false;
  video.addEventListener('playing', () => video.classList.add('is-on'));
  return { set(v) { if (v === on) return; on = v; if (v) video.play().catch(() => {}); else video.pause(); } };
}
