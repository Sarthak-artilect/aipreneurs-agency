// The real Artilect logo (public/img/brand/artilect-logo-dark.svg, viewBox 666.2 × 77.6), split into its 8 glyphs by x
// (DIRECTION-v6 §1). Shapes and fills are copied from the file unchanged: A and I in logo teal #00C09F, the rest #0A0A0A.
// Ink boxes measured with getBBox (Chrome). Column edges sit halfway between neighbouring glyphs, so each glyph can take the
// v5 press in its own column. Next port: site/src/lib/logo-glyphs.ts.

export const VB = { w: 666.2, h: 77.6 };
/** Cap top and baseline of the straight glyphs (logo units). The C overshoots a little (0.69 → 76.5), as drawn. */
export const CAP_TOP = 1.6, BASE = 76;
/** Ink from the A's left foot to the last T's right edge. The logo is fitted to the page by this span. */
export const INK = { x0: 3.9, x1: 661.6 };
export const SPAN = INK.x1 - INK.x0; // 657.7

const TEAL = '#00C09F', INK_C = '#0A0A0A';
const GLYPHS = [
  { ch: 'A', x0: 3.9, x1: 72, fill: TEAL, d: [['path', 'M24.4,71.9v4H72L42,3.5l-0.8-1.9h-6.6l-29,70.2L3.9,76l6.5,0c0,0,0.1,0,0.1,0c1.8,0,3.3-1.1,3.9-2.8l23.5-57.3l21.4,52h-31C26.2,67.9,24.4,69.7,24.4,71.9z']] },
  { ch: 'R', x0: 110, x1: 164.7, fill: INK_C, d: [['path', 'M160.7,71l-23.2-28.2c1.2-0.3,2.3-0.6,3.4-1c2.8-1,5.3-2.5,7.6-4.4c2.1-1.8,3.8-4.1,5-6.6c1.2-2.7,1.8-5.6,1.8-8.6c0-6.8-2.4-12.1-7-15.5c-2.5-1.8-5.2-3-8.2-3.8c-3.4-0.8-7-1.2-10.5-1.2H110v8.2h19.4c5.8,0,10.2,1.1,13.1,3.2c1.3,0.9,2.3,2.1,2.9,3.5c0.7,1.8,1.1,3.7,1.1,5.7c0,1.9-0.4,3.9-1.1,5.6c-0.8,1.6-1.9,3.1-3.3,4.2c-1.6,1.3-3.5,2.2-5.5,2.8c-2.5,0.7-5.2,1.1-7.8,1H110V76h8.7V43.9h6.9c0.4,0,0.8,0,1.3,0.1c0.1,0,0.3,0,0.4,0.1c0.1,0,0.1,0.1,0.2,0.1c0.1,0.1,0.2,0.2,0.3,0.4l24.1,29.4c0.5,0.8,1.3,1.3,2.2,1.7c0.6,0.2,1.2,0.3,1.9,0.3c0,0,0,0,0.1,0h8.6L160.7,71z']] },
  { ch: 'T', x0: 188.3, x1: 247.2, fill: INK_C, d: [['polygon', '188.3,1.6 188.3,10 213.5,10 213.5,76 222.2,76 222.2,10 247.2,10 247.2,1.6']] },
  { ch: 'I', x0: 286.3, x1: 295, fill: TEAL, d: [['rect', '286.3 1.6 8.7 74.3']] },
  { ch: 'L', x0: 343.6, x1: 386.1, fill: INK_C, d: [['polygon', '352.3,67.6 352.3,1.6 343.6,1.6 343.6,76 386.1,76 386.1,67.6']] },
  { ch: 'E', x0: 426.5, x1: 470.8, fill: INK_C, d: [['polygon', '470.8,42.5 470.8,34.2 426.5,34.1 426.5,76 470.8,76 470.8,67.6 435.3,67.6 435.3,42.5'], ['rect', '426.5 1.6 44.3 8.3']] },
  { ch: 'C', x0: 508.3, x1: 571.5, fill: INK_C, d: [['path', 'M569.8,62l-1-1.1l-0.5-0.4c-0.6-0.5-1.4-0.7-2.1-0.8l-0.1,0l-0.1,0c-1,0-2,0.5-2.7,1.2c-1.3,1.2-2.6,2.3-4,3.2c-1.3,0.9-2.7,1.7-4.2,2.3c-1.6,0.7-3.3,1.1-5.1,1.4c-2.2,0.3-4.4,0.5-6.6,0.5c-3.6,0-7.1-0.6-10.4-1.9c-3.1-1.3-5.9-3.2-8.2-5.7c-2.4-2.7-4.3-5.8-5.5-9.2c-0.7-1.9-1.2-3.9-1.5-5.8c-0.3-2.2-0.5-4.5-0.5-6.8c-0.1-4.3,0.6-8.5,2-12.5c0.6-1.8,1.4-3.5,2.4-5.1c0.9-1.5,1.9-2.9,3.1-4.2c2.4-2.5,5.2-4.5,8.4-5.8c3.4-1.4,7-2.1,10.7-2.1c0.1,0,0.2,0,0.3,0c1.9,0,3.7,0.2,5.5,0.5c1.5,0.3,3,0.7,4.5,1.2c1.2,0.4,2.3,0.9,3.3,1.5c1,0.6,1.9,1.1,2.5,1.6c0.7,0.5,1.3,0.9,1.7,1.2c0.8,0.7,1.7,1.1,2.8,1.2c1.4,0.1,2.7-0.6,3.4-1.7l2.3-3.3l-2.1-1.8c-3.2-2.8-6.8-5-10.7-6.6c-4.3-1.6-8.7-2.4-13.2-2.3c-2.5,0-5.1,0.2-7.6,0.7c-2.4,0.5-4.7,1.2-7,2.1c-6.6,2.7-12,7.3-15.7,13.4c-1.2,2.1-2.3,4.2-3.1,6.5c-0.9,2.4-1.5,4.8-1.9,7.3c-0.4,2.6-0.6,5.3-0.6,7.9c0,5.3,0.8,10.5,2.6,15.5c0.8,2.2,1.9,4.4,3.1,6.5c1.2,2,2.6,3.8,4.1,5.5c3.1,3.4,6.9,6,11.1,7.7c2.2,0.9,4.4,1.6,6.7,2c2.3,0.4,4.7,0.7,7.1,0.7c0.1,0,0.3,0,0.5,0c2.7,0,5.4-0.3,8-0.8c2.4-0.5,4.8-1.2,7.1-2.2c2.1-0.9,4.2-2,6-3.4c1.8-1.2,3.4-2.7,4.9-4.2l2-2L569.8,62z']] },
  { ch: 'T', x0: 602.7, x1: 661.6, fill: INK_C, d: [['polygon', '602.7,1.6 602.7,10 627.8,10 627.8,76 636.6,76 636.6,10 661.6,10 661.6,1.6']] },
];

/** Column edges in logo units: the ink edges at both ends, midpoints between glyphs inside. */
export const EDGES = [INK.x0, ...GLYPHS.slice(1).map((g, i) => +((GLYPHS[i].x1 + g.x0) / 2).toFixed(2)), INK.x1];
/** Each column's width in logo units (sums to SPAN). */
export const CW = GLYPHS.map((_, i) => +(EDGES[i + 1] - EDGES[i]).toFixed(2));

const shape = ([tag, v], fill) => {
  if (tag === 'path') return `<path fill="${fill}" d="${v}"/>`;
  if (tag === 'polygon') return `<polygon fill="${fill}" points="${v}"/>`;
  const [x, y, w, h] = v.split(' ');
  return `<rect fill="${fill}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
};

/** One glyph as an inline SVG whose viewBox is exactly its column's slice of the logo, full height. */
export function glyphSvg(i, cls = 'ltr-i') {
  const g = GLYPHS[i], x = EDGES[i], w = CW[i];
  return `<svg class="${cls}" viewBox="${x} 0 ${w} ${VB.h}" overflow="visible" focusable="false" aria-hidden="true">${g.d.map((s) => shape(s, g.fill)).join('')}</svg>`;
}
export const GLYPH_COUNT = GLYPHS.length;
