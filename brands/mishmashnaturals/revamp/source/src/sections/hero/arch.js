// Out of the Pouch: the arch's path geometry (DESIGN-DIRECTION §4.1a). Pure functions, no DOM: the hero writes the four
// paths' `d` and `stroke-width` only when a value changes, and only during the rise and the fold.
//
// A geometry is { cx, cy, L, r: [r0..r3], w: [w0..w3] }: the centre, the leg length below the centre, and each band's
// centreline radius and width (band 0 = red, outermost … 3 = blue). Band i's path:
//   M cx−rᵢ,cy+L  V cy  A rᵢ rᵢ 0 0 1 cx+rᵢ,cy  V cy+L
// G0 (the print's twin) keeps the print's own measured bands (they differ by ±1.3 px); G1 (risen) is uniform.
// The fold flattens the cap into the buy card's four-stripe rule (G2): chord C and sagitta h of the outer edge,
// R = (C²/4 + h²) / 2h, bands concentric over the same angle; below h = 0.5 px, straight lines.
import { TRACE } from '../../lib/pouch.js';

const lerp = (a, b, t) => a + (b - a) * t;
const r1 = (n) => Math.round(n * 10) / 10; // 0.1 px: enough at 2× and keeps the strings short

/** The print's bands in px of the 900 w file: mid radii and widths from the measured edges. */
const E = TRACE.arch.edges; // [210.2, 174.4, 139.9, 102.8, 67.0]
export const PRINT = { cx: TRACE.arch.cx, cy: TRACE.arch.cy, r: [0, 1, 2, 3].map((i) => (E[i] + E[i + 1]) / 2), w: [0, 1, 2, 3].map((i) => E[i] - E[i + 1]), Ro: E[0] };
export const COLORS = TRACE.arch.colors;

/** The print itself on screen, for a pouch whose image box is `box` ({ x, y, w } in frame px): the twin of §4.1a step 6. */
export function onPrint(box) {
  const k = box.w / TRACE.frame[0];
  const cy = box.y + PRINT.cy * k;
  return { cx: box.x + PRINT.cx * k, cy, L: (TRACE.arch.sidesTo - PRINT.cy) * k, r: PRINT.r.map((v) => v * k), w: PRINT.w.map((v) => v * k) };
}

/** G0: the twin, same size as the print, lowered so the cap's top sits 4 px under the seam (behind the pouch); its legs
 *  reach the pouch's bottom. `seamY` is the seam's screen y at the arch centre. */
export function g0(box, seamY) {
  const p = onPrint(box);
  const k = box.w / TRACE.frame[0];
  const cy = seamY + 4 + PRINT.Ro * k;
  return { ...p, cy, L: Math.max(0, box.y + TRACE.body.y1 * k - cy) };
}

/** A uniform geometry (G1): outer radius Ro, band width w. */
export function uniform(cx, cy, Ro, w, L) {
  return { cx, cy, L, r: [0, 1, 2, 3].map((i) => Ro - w * (i + 0.5)), w: [w, w, w, w] };
}

export function mix(a, b, t) {
  return { cx: lerp(a.cx, b.cx, t), cy: lerp(a.cy, b.cy, t), L: lerp(a.L, b.L, t), r: a.r.map((v, i) => lerp(v, b.r[i], t)), w: a.w.map((v, i) => lerp(v, b.w[i], t)) };
}

/** d strings + stroke widths (+0.5 px so seams never show) for a standing arch. */
export function standing(g) {
  return g.r.map((r, i) => ({
    d: `M${r1(g.cx - r)} ${r1(g.cy + g.L)}V${r1(g.cy)}A${r1(r)} ${r1(r)} 0 0 1 ${r1(g.cx + r)} ${r1(g.cy)}V${r1(g.cy + g.L)}`,
    sw: r1(g.w[i] + 0.5),
  }));
}

/**
 * The flattening cap (fold, second phase). `from`: the semicircle at the end of the leg retraction (uniform G1, L = 0);
 * `to`: { cx, top, C, w } — the rule's outer (top) edge y, its length and the stripe width (3 px). u ∈ [0, 1].
 */
export function flattening(from, to, u) {
  const Ro = from.r[0] + from.w[0] / 2;
  const C = lerp(2 * Ro, to.C, u);
  const h = lerp(Ro, 0, u);
  const base = lerp(from.cy, to.top, u); // the outer edge's chord y
  const w = lerp(from.w[0], to.w, u);
  const cx = lerp(from.cx, to.cx, u);
  if (h < 0.5) {
    return [0, 1, 2, 3].map((i) => ({ d: `M${r1(cx - C / 2)} ${r1(base + w * (i + 0.5))}H${r1(cx + C / 2)}`, sw: r1(w + 0.5) }));
  }
  const R = (C * C / 4 + h * h) / (2 * h);
  const ccy = base - h + R; // circle centre
  const sinA = Math.min(1, C / 2 / R), cosA = Math.sqrt(Math.max(0, 1 - sinA * sinA));
  return [0, 1, 2, 3].map((i) => {
    const Ri = R - w * (i + 0.5);
    const x0 = cx - Ri * sinA, x1 = cx + Ri * sinA, y = ccy - Ri * cosA;
    return { d: `M${r1(x0)} ${r1(y)}A${r1(Ri)} ${r1(Ri)} 0 0 1 ${r1(x1)} ${r1(y)}`, sw: r1(w + 0.5) };
  });
}

/** A point on the stack's middle radius ρc at angle θ (degrees from +x, y up): the pieces' anchors on the cap. */
export function onCap(g, deg) {
  const rc = g.r[0] + g.w[0] / 2 - 2 * g.w[0];
  const t = (deg * Math.PI) / 180;
  return { x: g.cx + rc * Math.cos(t), y: g.cy - rc * Math.sin(t), rc };
}
