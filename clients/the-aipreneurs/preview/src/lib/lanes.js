// Three Lanes engine (site-only, DESIGN-DIRECTION §1.4, §3.4, §4.2). Used by M1 (three-lanes), M3 (chapter lane
// segments) and M7 (final return).
// - The »» icon is the real logo-3.svg polygons, inlined verbatim (never edited). Lanes leave from its three FEET.
// - Words, never numbers: this file draws lines, rings and one light; state is a class (is-reviewing / is-found /
//   is-plan) that CSS shows as glyph + colour. No fill lengths, no counters.
// - Same markup = the reduced-motion end state: lanesMarkup({ final: true }) draws full lanes, found checks.
// Port: static inline SVG in the section template + this file as a theme asset (vanilla JS + GSAP).
import { gsap, prefersReduced, tokenSeconds } from './motion.js';

import { ICON, FEET, LANE_IDS, iconMarkup, footAt, lanePath, lanesMarkup, r, lerp } from './lanes-geom.js';
export { ICON, FEET, LANE_IDS, iconMarkup, footAt, lanePath, lanesMarkup };

/**
 * Reads a lanes SVG (from lanesMarkup) and precomputes 64 points per lane (no per-frame getPointAtLength).
 * Returns { svg, dot, lanes: { [id]: { g, geom, base, glow, trail, rings, points, tAt(along) } } }.
 */
export function mountLanes(svg, { samples = 64 } = {}) {
  const out = { svg, dot: svg.querySelector('.lanes__light'), lanes: {} };
  svg.querySelectorAll('[data-lane]').forEach((g) => {
    const geom = JSON.parse(g.dataset.geom);
    const base = g.querySelector('.lane__base');
    const lane = { g, geom, base, glow: g.querySelector('.lane__glow'), trail: g.querySelector('.lane__trail'),
      rings: [...g.querySelectorAll('.lane__ring')], points: [] };
    lane.measure = () => {
      const len = base.getTotalLength();
      lane.points = Array.from({ length: samples + 1 }, (_, i) => { const p = base.getPointAtLength((len * i) / samples); return { x: p.x, y: p.y }; });
    };
    /** Fraction along the lane nearest to an along-position (a check ring). */
    lane.tAt = (along) => {
      const down = (geom.layout || 'down') === 'down';
      let best = 0, bestD = Infinity;
      lane.points.forEach((p, i) => { const d = Math.abs((down ? p.y : p.x) - along) + Math.abs((down ? p.x : p.y) - geom.lane) * 0.25; if (d < bestD) { bestD = d; best = i; } });
      return best / samples;
    };
    lane.measure();
    out.lanes[g.dataset.lane] = lane;
  });
  return out;
}

const pointAt = (points, t) => {
  const f = Math.max(0, Math.min(1, t)) * (points.length - 1), i = Math.floor(f), k = f - i;
  const a = points[i], b = points[Math.min(i + 1, points.length - 1)];
  return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) };
};

/** State words, COPY.md "Three Lanes copy" (lowercase; words only). */
export const STATE_WORDS = { idle: '', reviewing: 'reviewing', found: 'found', plan: 'in your plan' };

/** Sets a check's state on its ring + any linked HTML label (els). States: idle · reviewing · found · plan. */
export function setCheckState(els, state) {
  for (const el of [].concat(els).filter(Boolean)) {
    el.classList.toggle('is-reviewing', state === 'reviewing');
    el.classList.toggle('is-found', state === 'found' || state === 'plan');
    el.classList.toggle('is-plan', state === 'plan');
    if (el.dataset) el.dataset.state = state;
    const word = el.querySelector?.('.check__word');
    if (word) word.textContent = STATE_WORDS[state] || '';
  }
}

/**
 * The attention light (law 4): walks one lane at reading pace, stops at every check for --t-dwell
 * (reviewing → found), exits, fades. Never loops, never speeds up.
 * stops = [{ at, els }] — `at` along-position of the ring, `els` = extra HTML label elements for that check.
 * Returns a paused-able gsap Timeline (for stepScenes/playInView) or null under reduced motion (end state set).
 * Call resolveLight(tl) before fast-forwarding a timeline: the dot hides instead of racing (resolve in place).
 * from: start fraction (continue from where an earlier light rests, already visible when > 0).
 * rest: stop ON the last check in 'reviewing' (no dwell, no exit, no fade): the M1 hero intro light (r2).
 * tl.data.st exposes { t, o } so a later light can continue from it.
 */
export function lightAlong(lane, dot, { stops = [], exit = 0.4, onState, from = 0, rest = false } = {}) {
  const ts = stops.map((s, i) => ({ t: lane.tAt(s.at), els: [lane.rings[i], ...[].concat(s.els || [])] }));
  if (prefersReduced()) {
    ts.forEach((s, i) => { setCheckState(s.els, 'found'); onState?.(i, 'found'); });
    if (lane.trail) lane.trail.style.strokeDashoffset = '0';
    return null;
  }
  const travel = tokenSeconds('--t-travel', 0.7), dwell = tokenSeconds('--t-dwell', 0.5), fade = tokenSeconds('--t-fast', 0.24);
  const st = { t: from, o: from > 0 ? 1 : 0, states: ts.map(() => 'idle') };
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.inOut' } });
  tl.data = { resolved: false, dot, st };
  const apply = () => {
    const p = pointAt(lane.points, st.t);
    if (dot) { dot.setAttribute('transform', `translate(${r(p.x)} ${r(p.y)})`); dot.style.opacity = tl.data.resolved ? 0 : st.o; }
    if (lane.trail) lane.trail.style.strokeDashoffset = String(1 - st.t);
    st.states.forEach((s, i) => { if (ts[i].applied !== s) { ts[i].applied = s; setCheckState(ts[i].els, s); onState?.(i, s); } });
  };
  const setState = (i, s) => tl.call(() => { st.states[i] = s; apply(); });
  tl.to(st, { o: 1, duration: fade, ease: 'none', onUpdate: apply }, 0);
  let prev = from;
  ts.forEach((s, i) => {
    // reading pace: at least --t-travel per hop, never faster than one lane length per 1.6 s (no hop when the light
    // already rests on this check)
    if (Math.abs(s.t - prev) > 0.002) tl.to(st, { t: s.t, duration: Math.max(travel, Math.abs(s.t - prev) * 1.6), onUpdate: apply });
    setState(i, 'reviewing');
    prev = s.t;
    if (rest && i === ts.length - 1) return;
    tl.to({}, { duration: dwell });
    setState(i, 'found');
  });
  if (rest) return tl;
  tl.to(st, { t: 1, duration: exit, ease: 'power1.in', onUpdate: apply });
  tl.to(st, { o: 0, duration: fade, ease: 'none', onUpdate: apply });
  // apply end state reliably when progress jumps to 1 (anchor jump / resolve in place)
  tl.eventCallback('onComplete', () => { st.states = st.states.map(() => 'found'); st.o = 0; st.t = 1; apply(); });
  return tl;
}

/** Resolve in place (law 4): hides the light immediately; the caller then fast-forwards the timeline's states. */
export function resolveLight(tl) {
  if (!tl?.data) return;
  tl.data.resolved = true;
  if (tl.data.dot) tl.data.dot.style.opacity = 0;
}

/**
 * Converge (M1 phase 5, M7): rewrites `d` on the lane paths (base, glow, trail) toward each lane's node.
 * `t` 0 → 1; the caller applies --ease-converge (scrubbed proxy). Reduced motion: call once with t = 1.
 */
export function bendLanes(lanes, t) {
  for (const lane of [].concat(lanes)) {
    const d = lanePath(lane.geom, t);
    lane.base.setAttribute('d', d);
    lane.glow?.setAttribute('d', d);
    lane.trail?.setAttribute('d', d);
  }
}

/** --ease-converge cubic-bezier(.7, 0, .2, 1) as a GSAP ease function (inline, no CustomEase). */
export function easeConverge(x) {
  // Newton-Raphson on the bezier x(t), then y(t). p1 = (.7, 0), p2 = (.2, 1).
  const ax = 3 * 0.7 - 3 * 0.2 + 1, bx = 3 * 0.2 - 6 * 0.7, cx = 3 * 0.7;
  const ay = -2, by = 3; // 3*0 - 3*1 + 1 = -2 ; 3*1 - 0 = 3 ; cy = 0
  let t = x;
  for (let i = 0; i < 6; i++) {
    const xt = ((ax * t + bx) * t + cx) * t - x;
    const dx = (3 * ax * t + 2 * bx) * t + cx;
    if (Math.abs(dx) < 1e-6) break;
    t -= xt / dx;
  }
  t = Math.max(0, Math.min(1, t));
  return (ay * t + by) * t * t;
}
