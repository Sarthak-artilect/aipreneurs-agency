// Pure lane geometry (no GSAP, no DOM at import time), so vite.config.js can prerender the hero and the
// Three Lanes stage into index.html at build time (DD §3.1 law 1, law 13). lanes.js re-exports everything here.
// Port: inline SVG in the section template (the strings this file returns).

/** logo-3.svg / logo-5.svg geometry, verbatim (source/assets/web/brand/). */
export const ICON = {
  width: 303.64,
  height: 296.93,
  polygons: [
    '85.53 0 43.24 0 32.25 0 19.84 0 38.09 9.96 92.85 103.32 21.22 287.45 0 296.93 17.53 296.93 21.6 296.93 70.85 296.93 146.13 103.32 85.53 0',
    '164.28 0 121.99 0 111 0 98.58 0 116.84 9.96 171.59 103.32 99.99 287.39 78.62 296.93 96.28 296.93 100.23 296.93 149.6 296.93 224.87 103.32 164.28 0',
    '200.73 0 189.76 0 177.32 0 195.61 9.97 250.35 103.36 210.06 206.95 192.45 216.55 206.32 216.55 215.86 216.55 259.61 216.55 303.64 103.36 243.05 0 200.73 0',
  ],
};
/** Foot centres in icon units (DD §1.4): Store = chevron 1, Ads = chevron 2, Workflows = the shorter chevron 3. */
export const FEET = {
  store: { x: 46, y: 296.93 },
  ads: { x: 125, y: 296.93 },
  workflows: { x: 226, y: 216.55 },
};
export const LANE_IDS = ['store', 'ads', 'workflows'];

/** Inline »» icon as an SVG <g>, placed at (x, y) with height `size` (stage units). */
export function iconMarkup({ x = 0, y = 0, size = 72, cls = 'lanes__icon', fill = 'currentColor' } = {}) {
  const k = size / ICON.height;
  return `<g class="${cls}" transform="translate(${r(x)} ${r(y)}) scale(${k.toFixed(5)})" fill="${fill}">${
    ICON.polygons.map((p) => `<polygon points="${p}"/>`).join('')}</g>`;
}
/** A foot's position in stage units for an icon placed at (x, y) with height `size`. */
export function footAt(lane, { x = 0, y = 0, size = 72 } = {}) {
  const k = size / ICON.height;
  return { x: x + FEET[lane].x * k, y: y + FEET[lane].y * k };
}

export const r = (n) => Math.round(n * 10) / 10;
export const lerp = (a, b, t) => a + (b - a) * t;

/**
 * Path for one lane. Geometry in "along / across" units so one function draws both layouts:
 * layout 'down' (phones: along = y) or 'right' (desktop: along = x).
 * geom = { layout, foot: {x, y}, lane: across-position of the straight column, fan: along-position where the
 *          column is reached, bendFrom: along-position where the bend may start, end: along-position of the lane end,
 *          node: {x, y} | null (convergence point) }
 * t = bend amount 0 (straight to `end`) … 1 (meets `node`). Rewrites at most 3 lead paths per frame (law 10).
 */
export function lanePath(g, t = 0) {
  const down = (g.layout || 'down') === 'down';
  const P = (along, across) => (down ? `${r(across)} ${r(along)}` : `${r(along)} ${r(across)}`);
  const fa = down ? g.foot.y : g.foot.x; // foot along
  const fc = down ? g.foot.x : g.foot.y; // foot across
  const k = (g.fan - fa) * 0.55;
  let d = `M${P(fa, fc)} C${P(fa + k, fc)} ${P(g.fan - k, g.lane)} ${P(g.fan, g.lane)} L${P(g.bendFrom, g.lane)}`;
  const na = g.node ? (down ? g.node.y : g.node.x) : g.end;
  const nc = g.node ? (down ? g.node.x : g.node.y) : g.lane;
  const endA = lerp(g.end, na, t), endC = lerp(g.lane, nc, t);
  const span = endA - g.bendFrom;
  // c1 stays on the column; c2 sits above the end point, so at t = 1 the lane enters the node head-on
  d += ` C${P(g.bendFrom + span * 0.5, g.lane)} ${P(endA - span * 0.35, endC)} ${P(endA, endC)}`;
  return d;
}

/**
 * Lanes SVG markup (string, so it can ship in the HTML poster). lanes = [{ id, geom, checks: [{ at }] }]
 * where `at` is the along-position of a check ring on the straight part. Layers per lane: glow under-stroke
 * (6 px at 18 %, off until the converge), base hairline, mint trail (follows the light), rings.
 * One light dot for the whole stage. `final: true` renders the end state (trail drawn, rings found).
 * The SVG is decorative (aria-hidden); the section's <ol> carries the meaning.
 */
export function lanesMarkup({ width, height, icon, lanes, final = false, cls = 'lanes__svg', bend = 0 }) {
  const rings = (l) => l.checks.map((c, i) => {
    const down = (l.geom.layout || 'down') === 'down';
    const cx = down ? l.geom.lane : c.at, cy = down ? c.at : l.geom.lane;
    return `<circle class="lane__ring${final ? ' is-found' : ''}" data-check="${i}" cx="${r(cx)}" cy="${r(cy)}" r="5"/>`;
  }).join('');
  return `<svg class="${cls}" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMin meet">
  ${lanes.map((l) => {
    const d = lanePath(l.geom, bend);
    const geom = JSON.stringify(l.geom).replace(/"/g, '&quot;');
    return `<g class="lane lane--${l.id}" data-lane="${l.id}" data-geom="${geom}">
    <path class="lane__glow" d="${d}" pathLength="1"/>
    <path class="lane__base" d="${d}" pathLength="1"/>
    <path class="lane__trail" d="${d}" pathLength="1" style="stroke-dasharray:1 1;stroke-dashoffset:${final ? 0 : 1}"/>
    ${rings(l)}
  </g>`;
  }).join('\n  ')}
  ${icon ? iconMarkup(icon) : ''}
  <circle class="lanes__light" r="4" cx="0" cy="0" style="opacity:0"/>
</svg>`;
}

