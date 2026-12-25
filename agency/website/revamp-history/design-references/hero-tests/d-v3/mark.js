// The AiPreneurs mark as geometry: three chevrons read from source/assets/owner/logo-mark-green.svg (viewBox 183.23 x 179.18).
// Each chevron is cut into shards along its two arms so it can break apart and come back together.
export const VIEW = { w: 183.23, h: 179.18 };

// o = outer (leading) edge, i = inner edge, spur = the small serif point at each end. SVG units, y down.
const SRC = [
  { oTop: [51.62, 0], spurTop: [11.97, 0], iTop: [22.99, 6.01], iApex: [56.03, 62.35], iBot: [12.81, 173.46], spurBot: [0, 179.18], oBot: [42.76, 179.18], oApex: [88.18, 62.35], iTopBase: [26.09, 0], iBotBase: [13.04, 179.18], U: [0.3, 0.64], V: [0.17, 0.39, 0.61, 0.81] },
  { oTop: [99.13, 0], spurTop: [59.49, 0], iTop: [70.51, 6.01], iApex: [103.55, 62.35], iBot: [60.34, 173.43], spurBot: [47.45, 179.18], oBot: [90.27, 179.18], oApex: [135.7, 62.35], iTopBase: [73.61, 0], iBotBase: [60.48, 179.18], U: [0.36, 0.7], V: [0.14, 0.35, 0.58, 0.79] },
  { oTop: [146.67, 0], spurTop: [107.01, 0], iTop: [118.04, 6.02], iApex: [151.08, 62.37], iBot: [126.76, 124.89], spurBot: [116.14, 130.68], oBot: [156.66, 130.68], oApex: [183.23, 62.37], iTopBase: [121.13, 0], iBotBase: [124.51, 130.68], U: [0.33, 0.67], V: [0.24, 0.6] },
];

const lerp2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
// centre the mark on the origin and flip y (three.js is y up)
const C = ([x, y]) => [x - VIEW.w / 2, VIEW.h / 2 - y];

function mulberry(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/** Shards of one chevron: [{ pts: [[x,y]...], end: 'top' | 'bottom' | null, endEdge: [[x,y],[x,y]] }] in centred units. */
function shards(c, rnd) {
  const skew = () => (rnd() - 0.5) * 0.11;
  const up = c.U.map((u) => { const s = skew(); return { o: lerp2(c.oTop, c.oApex, u + s), i: lerp2(c.iTop, c.iApex, u - s) }; });
  const low = c.V.map((v) => { const s = skew(); return { o: lerp2(c.oApex, c.oBot, v + s), i: lerp2(c.iApex, c.iBot, v - s) }; });
  const out = [];
  out.push({ pts: [c.oTop, up[0].o, up[0].i, c.iTop, c.spurTop], end: 'top', endEdge: [c.spurTop, c.oTop] });
  for (let k = 0; k < up.length - 1; k++) out.push({ pts: [up[k].o, up[k + 1].o, up[k + 1].i, up[k].i] });
  const lastUp = up[up.length - 1];
  out.push({ pts: [lastUp.o, c.oApex, low[0].o, low[0].i, c.iApex, lastUp.i], knee: true });
  for (let k = 0; k < low.length - 1; k++) out.push({ pts: [low[k].o, low[k + 1].o, low[k + 1].i, low[k].i] });
  const lastLow = low[low.length - 1];
  out.push({ pts: [lastLow.o, c.oBot, c.spurBot, c.iBot, lastLow.i], end: 'bottom', endEdge: [c.oBot, c.spurBot] });
  return out.map((s) => ({ ...s, pts: s.pts.map(C), endEdge: s.endEdge ? s.endEdge.map(C) : null }));
}

/** Inset a simple polygon by d (miter joins). */
export function inset(pts, d) {
  let area = 0;
  for (let k = 0; k < pts.length; k++) { const a = pts[k], b = pts[(k + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; }
  const sign = area > 0 ? 1 : -1; // CCW: inward normal is the left normal
  const lines = pts.map((a, k) => {
    const b = pts[(k + 1) % pts.length]; const dx = b[0] - a[0], dy = b[1] - a[1]; const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * sign, ny = (dx / len) * sign;
    return { p: [a[0] + nx * d, a[1] + ny * d], v: [dx, dy] };
  });
  return pts.map((_, k) => {
    const l1 = lines[(k - 1 + pts.length) % pts.length], l2 = lines[k];
    const cross = l1.v[0] * l2.v[1] - l1.v[1] * l2.v[0];
    if (Math.abs(cross) < 1e-6) return l2.p;
    const t = ((l2.p[0] - l1.p[0]) * l2.v[1] - (l2.p[1] - l1.p[1]) * l2.v[0]) / cross;
    return [l1.p[0] + l1.v[0] * t, l1.p[1] + l1.v[1] * t];
  });
}

/** The whole mark: chevrons[k] = { shards, outline (the chevron exactly as drawn in the logo), core (the same, inset a hair) }. */
export function buildMark() {
  const rnd = mulberry(7);
  return SRC.map((c) => {
    const outline = [c.oTop, c.oApex, c.oBot, c.spurBot, c.iBot, c.iApex, c.iTop, c.spurTop].map(C); // serifs included: the shards tile exactly this
    return { shards: shards(c, rnd), outline, core: inset(outline, 0.7) }; // the logo inside: the same outline, a hair smaller, so it reads at its real weight once the shell is off
  });
}
