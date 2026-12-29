// Small helpers shared by the room, the cards and the desktop.
export const $ = (id) => document.getElementById(id);
export const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
export const html = (tag, cls, inner) => { const n = el(tag, cls); n.innerHTML = inner; return n; };
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const coarse = matchMedia('(pointer: coarse)').matches;
export const narrow = () => innerWidth < 761 || (innerHeight < 501 && coarse) || (innerWidth < 1100 && innerHeight > innerWidth * 1.08); // phones, and tablets held upright: the tall painting fits them
export const ease = (t) => 1 - Math.pow(1 - t, 3);

/** CSS matrix3d that maps a w × h box onto the quad [TL, TR, BR, BL] (a projective transform). */
export function quadMatrix(w, h, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
  // Solve for the homography from the unit square, then scale the source by 1/w, 1/h.
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  let a, b, c, d, e, f, g, hh;
  if (dx3 === 0 && dy3 === 0) { a = x1 - x0; b = x2 - x1; c = x0; d = y1 - y0; e = y2 - y1; f = y0; g = 0; hh = 0; }
  else {
    const det = dx1 * dy2 - dx2 * dy1;
    g = (dx3 * dy2 - dx2 * dy3) / det; hh = (dx1 * dy3 - dx3 * dy1) / det;
    a = x1 - x0 + g * x1; b = x3 - x0 + hh * x3; c = x0; d = y1 - y0 + g * y1; e = y3 - y0 + hh * y3; f = y0;
  }
  // Matrix (column-major 4x4) for CSS: maps (u,v) in [0,1] to screen; prepend scale 1/w, 1/h.
  const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, hh / h, 0, 0, 1, 0, c, f, 0, 1];
  return `matrix3d(${m.map((v) => +v.toFixed(6)).join(',')})`;
}

export const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
export const copyText = async (t) => { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } };
export const statusTone = (s) => /LIVE$/.test(s) && !/PARTLY/.test(s) ? 'live' : /IN BUILD|PILOT|PARTLY|IN USE/.test(s) ? 'mid' : 'low';
