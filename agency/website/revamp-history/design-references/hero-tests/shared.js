// Hero tests, shared helpers: easing, the site's chevron geometry (lib/chevron.js), a smoothed scroll scrub, film control.
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const inOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
export const outExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
export const PHONE = matchMedia('(max-width: 767px)');

/* Chevron edge: apex 34.8 % down, top point .204 H behind it, bottom .254 H behind it (DESIGN-DIRECTION §3). */
const APEX = 0.348, TOP = 0.204, BOTTOM = 0.254;
const chevronClip = (apex, h) => `polygon(0px 0px, ${(apex - TOP * h).toFixed(1)}px 0px, ${apex.toFixed(1)}px ${(APEX * 100).toFixed(1)}%, ${(apex - BOTTOM * h).toFixed(1)}px 100%, 0px 100%)`;
function bladeGeo(b, h) {
  const w = b + BOTTOM * h;
  const pts = [[w - TOP * h, 0], [w, APEX * h], [w - BOTTOM * h, h], [w - BOTTOM * h - b, h], [w - b, APEX * h], [w - TOP * h - b, 0]];
  return { width: w, clip: `polygon(${pts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})` };
}
/** One chevron wipe: `layer` is revealed left to right, `bladeEl` (bladeVw wide) leads the edge. set(p) returns the apex x in px. */
export function wipe(stage, layer, bladeEl, bladeVw) {
  let geo = null;
  const measure = () => {
    const r = stage.getBoundingClientRect();
    const b = bladeGeo((r.width * bladeVw) / 100, r.height);
    bladeEl.style.width = `${b.width}px`; bladeEl.style.clipPath = b.clip;
    geo = { w: r.width, h: r.height, b };
  };
  addEventListener('resize', () => { geo = null; }, { passive: true });
  return {
    set(p) {
      if (!geo) measure();
      const { w, h, b } = geo;
      const thick = b.width - BOTTOM * h;
      const apex = p * (w + BOTTOM * h + thick);
      layer.style.clipPath = p >= 1 ? 'none' : p <= 0 ? 'polygon(0 0, 0 0, 0 0)' : chevronClip(apex, h);
      layer.style.visibility = p <= 0 ? 'hidden' : 'visible';
      bladeEl.style.transform = `translate3d(${(apex - b.width).toFixed(1)}px,0,0)`;
      bladeEl.style.visibility = p <= 0 || p >= 1 ? 'hidden' : 'visible';
      return apex;
    },
  };
}

/** Runway progress 0..1, eased toward the scroll position each frame (a scrub with a short lag, as the site's phone scrub). */
export function scrub(hero, onFrame, { ease = 0.18 } = {}) {
  let target = 0, cur = -1, raf = 0;
  const read = () => { const r = hero.getBoundingClientRect(); target = clamp(-r.top / (hero.offsetHeight - innerHeight)); };
  const tick = () => {
    raf = 0;
    if (cur < 0) cur = target;
    const d = target - cur;
    cur = Math.abs(d) < 0.0004 ? target : cur + d * ease;
    onFrame(cur);
    if (cur !== target) raf = requestAnimationFrame(tick);
  };
  const kick = () => { read(); if (!raf) raf = requestAnimationFrame(tick); };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick, { passive: true });
  kick();
  return { kick, redraw: () => { if (cur >= 0) onFrame(cur); } };
}

/** The tower film: 1080 on desktop, 720 on phones; plays while on, pauses while off; `.is-on` once frames flow. */
export function film(video, { desk, phone }) {
  video.src = PHONE.matches ? phone : desk;
  video.load();
  let on = false;
  video.addEventListener('playing', () => video.classList.add('is-on'));
  return { set(v) { if (v === on) return; on = v; if (v) video.play().catch(() => {}); else video.pause(); } };
}

/** Swap a label's text with a small rise. */
export function swapper(el) {
  let cur = el.textContent;
  return (t) => { if (t === cur) return; cur = t; el.classList.remove('swap'); void el.offsetWidth; el.textContent = t; el.classList.add('swap'); };
}

/** Time-based landing: calls onFrame(0..1) over `duration` ms, eased, then done(). */
export function landing(duration, onFrame, done) {
  const t0 = performance.now();
  const tick = (now) => { const l = clamp((now - t0) / duration); onFrame(l); if (l < 1) requestAnimationFrame(tick); else done?.(); };
  requestAnimationFrame(tick);
}
