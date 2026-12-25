// Next port: site/src/components/home/LineToRoom.tsx. Line to Room (DESIGN-DIRECTION v5 §4.3, fix round 1).
// The studio's own coloured drawing of the Key café sits over the Key render. Scrolling turns it like a louvre: N vertical
// slots open in each column's centre, left to right, onto the render beneath, until only the room is left. Driven by scroll
// (scrub .4, top 75% → center 55%: the brief said 45 %, but the centred frame must already be open), so the room is fully open whenever the figure is centred, at any scroll speed.
// No canvas: one clip-path polygon on the drawing <img> (never on the hero film). Reduced motion / no JS: the render only.
const inOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const clamp = (x) => Math.min(1, Math.max(0, x));
const r2 = (n) => Math.round(n * 100) / 100;

/** drawing: the <img> to cut. cols: number of louvres. Returns { set(p), state() }. */
export function lineToRoom(drawing, { cols = 32, lead = 0.55 } = {}) {
  let p = -1;
  const span = 1 - lead;
  function set(next) {
    next = clamp(next);
    if (next === p) return;
    p = next;
    if (p <= 0) { drawing.style.clipPath = ''; drawing.style.visibility = ''; return; }
    if (p >= 1) { drawing.style.visibility = 'hidden'; return; }
    drawing.style.visibility = '';
    // visible strips of the drawing, in % of the width; joined along the bottom edge into one polygon
    const w = 100 / cols, strips = [];
    let a = 0;
    for (let i = 0; i < cols; i++) {
      const e = inOut(clamp((p - (i / cols) * lead) / span));
      const cx = (i + 0.5) * w, half = (e * w) / 2;
      if (e > 0) { if (cx - half > a) strips.push([a, cx - half]); a = cx + half; }
    }
    if (a < 100) strips.push([a, 100]);
    if (!strips.length) { drawing.style.visibility = 'hidden'; return; }
    const pts = [];
    for (const [l, r] of strips) pts.push(`${r2(l)}% 100%`, `${r2(l)}% 0%`, `${r2(r)}% 0%`, `${r2(r)}% 100%`);
    drawing.style.clipPath = `polygon(${pts.join(',')})`;
  }
  set(0);
  return { set, state: () => ({ p, hidden: getComputedStyle(drawing).visibility === 'hidden', cols }) };
}
