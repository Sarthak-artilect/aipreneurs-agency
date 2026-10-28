// Generates the chapter stills G2–G6 (DESIGN-DIRECTION §6 shot list, BRIEF E3 = generate) as code-drawn
// compositions: kit palette only, marigold only on a human node, no text, numbers, logos, charts or faces.
// 4:5, rendered at 1560 × 1950 and saved as 780 × 975 WebP (≤ 60 KB each) into public/img/.
// Run: node clients/<slug>/preview/scripts/stills.mjs, then scripts/lqip.mjs.
import sharp from 'sharp';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(here, '../public/img');
const W = 780, H = 975;
const C = { night: '#0A0B0A', night2: '#0F1713', green: '#007049', mint: '#B7E2C7', glow: '#67DF9F', mari: '#FFB224' };
const f = (n) => Math.round(n * 10) / 10;

const defs = `<defs>
  <radialGradient id="field" cx="50%" cy="108%" r="85%">
    <stop offset="0" stop-color="${C.glow}" stop-opacity=".42"/>
    <stop offset=".38" stop-color="${C.green}" stop-opacity=".30"/>
    <stop offset=".75" stop-color="${C.night2}" stop-opacity=".0"/>
  </radialGradient>
  <radialGradient id="haze" cx="50%" cy="30%" r="60%">
    <stop offset="0" stop-color="${C.green}" stop-opacity=".16"/>
    <stop offset="1" stop-color="${C.night}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fff" stop-opacity=".13"/>
    <stop offset=".55" stop-color="#fff" stop-opacity=".03"/>
    <stop offset="1" stop-color="${C.mint}" stop-opacity=".08"/>
  </linearGradient>
  <linearGradient id="laneV" x1="0" y1="1" x2="0" y2="0">
    <stop offset="0" stop-color="${C.glow}" stop-opacity=".95"/>
    <stop offset="1" stop-color="${C.glow}" stop-opacity=".05"/>
  </linearGradient>
  <filter id="blur6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="blur16" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter>
  <filter id="blur3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
</defs>`;

const frame = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W * 2}" height="${H * 2}">
${defs}
<rect width="${W}" height="${H}" fill="${C.night}"/>
<rect width="${W}" height="${H}" fill="url(#haze)"/>
<rect width="${W}" height="${H}" fill="url(#field)"/>
${body}
</svg>`;

/** Glowing line: wide blurred under-stroke + crisp core. */
const glowPath = (d, { w = 2, op = 1, color = C.glow, halo = 10 } = {}) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${halo}" stroke-opacity="${0.35 * op}" stroke-linecap="round" filter="url(#blur6)"/>
   <path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-opacity="${op}" stroke-linecap="round"/>`;

const ring = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 2.2)}" fill="${C.mari}" opacity=".22" filter="url(#blur16)"/>
  <circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="none" stroke="${C.mari}" stroke-width="${f(Math.max(2, r * 0.16))}"/>`;

/** Simple one-point perspective: u = depth 0 (near) … 1 (far), v = across in px at the near plane. */
const persp = ({ vx, vy, nearY, k = 0.86 }) => (u, v, lift = 0) => {
  const s = 1 - k * u; // scale at depth
  return { x: vx + v * s, y: vy + (nearY - vy) * s - lift * s, s };
};

const glassRect = (x, y, w, h, rx, op = 1, blur = 0) =>
  `<g opacity="${f(op)}"${blur ? ` filter="url(#blur${blur})"` : ''}><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(rx)}" fill="url(#glass)" stroke="${C.mint}" stroke-opacity=".55" stroke-width="1.4"/>
  <rect x="${f(x)}" y="${f(y + h - 2)}" width="${f(w)}" height="2" rx="1" fill="${C.glow}" opacity=".7"/></g>`;

// G2 · Automate: blank tiles in an orderly line along one glass lane, ending at an empty marigold ring.
function g2() {
  const P = persp({ vx: 390, vy: 200, nearY: 1060, k: 0.92 });
  const a = P(0, -300), b = P(0, 300), c = P(0.93, 300), d = P(0.93, -300);
  let s = `<path d="M${f(a.x)} ${f(a.y)} L${f(b.x)} ${f(b.y)} L${f(c.x)} ${f(c.y)} L${f(d.x)} ${f(d.y)}Z" fill="url(#glass)" stroke="${C.mint}" stroke-opacity=".25"/>`;
  const L = P(0, -300), Lf = P(0.93, -300), R = P(0, 300), Rf = P(0.93, 300);
  s += glowPath(`M${f(L.x)} ${f(L.y)} L${f(Lf.x)} ${f(Lf.y)}`, { w: 1.6, op: 0.8 });
  s += glowPath(`M${f(R.x)} ${f(R.y)} L${f(Rf.x)} ${f(Rf.y)}`, { w: 1.6, op: 0.8 });
  const m0 = P(0, 0), m1 = P(0.9, 0);
  s += `<path d="M${f(m0.x)} ${f(m0.y)} L${f(m1.x)} ${f(m1.y)}" stroke="url(#laneV)" stroke-width="2" opacity=".5"/>`;
  const tiles = [];
  for (let i = 0; i < 7; i++) {
    const u = 0.08 + i * 0.125;
    const p = P(u, 0, 90);
    const w = 330 * p.s, h = 150 * p.s;
    tiles.push(glassRect(p.x - w / 2, p.y - h / 2, w, h, 10 * p.s, 1 - u * 0.55, u > 0.7 ? 3 : 0));
  }
  s += tiles.reverse().join('');
  const end = P(0.93, 0, 60);
  s += ring(end.x, end.y - 10, 30);
  return s;
}

// G3 · Converse: blank message bubbles along one calm thread of light, a marigold node where a person takes over.
function g3() {
  const d = 'M390 1000 C 300 860, 470 760, 390 620 S 300 380, 390 240 S 450 80, 390 -20';
  let s = glowPath(d, { w: 2, op: 0.9, halo: 12 });
  const bubble = (x, y, w, h, side, op) => {
    const tx = side < 0 ? x + w - 18 : x + 18;
    const tail = side < 0 ? `M${f(tx)} ${f(y + h - 1)} l14 18 l-2 -18Z` : `M${f(tx)} ${f(y + h - 1)} l-14 18 l2 -18Z`;
    return `<g opacity="${op}"><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(h / 2.4)}" fill="url(#glass)" stroke="${C.mint}" stroke-opacity=".55" stroke-width="1.4"/>
      <path d="${tail}" fill="${C.mint}" fill-opacity=".10" stroke="${C.mint}" stroke-opacity=".45" stroke-width="1.2"/></g>`;
  };
  const rows = [
    { y: 820, side: -1, w: 230, op: 1 }, { y: 690, side: 1, w: 190, op: 0.92 }, { y: 560, side: -1, w: 210, op: 0.8 },
    { y: 330, side: 1, w: 170, op: 0.6 }, { y: 210, side: -1, w: 150, op: 0.45 }, { y: 100, side: 1, w: 130, op: 0.3 },
  ];
  rows.forEach((r) => {
    const h = 64 * (0.6 + r.op * 0.4);
    const x = r.side < 0 ? 390 - 70 - r.w : 390 + 70;
    s += bubble(x, r.y - h / 2, r.w, h, r.side, r.op);
    const cx = r.side < 0 ? 390 - 70 : 390 + 70;
    s += `<path d="M${cx} ${r.y} L${r.side < 0 ? 380 : 400} ${r.y}" stroke="${C.glow}" stroke-opacity="${0.35 * r.op}" stroke-width="1"/>`;
  });
  s += ring(392, 450, 30);
  return s;
}

// G4 · Build: a clean glass storefront frame of blank panels along a straight lane of light, low three-quarter angle.
function g4() {
  // Quad corners of the frame (left edge nearer and taller).
  const TL = { x: 120, y: 190 }, BL = { x: 120, y: 760 }, TR = { x: 640, y: 300 }, BR = { x: 640, y: 690 };
  const lerp = (p, q, t) => ({ x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t });
  const at = (u, v) => lerp(lerp(TL, TR, u), lerp(BL, BR, u), v);
  let s = `<path d="M${TL.x} ${TL.y} L${TR.x} ${TR.y} L${BR.x} ${BR.y} L${BL.x} ${BL.y}Z" fill="${C.night2}" fill-opacity=".6" stroke="${C.mint}" stroke-opacity=".6" stroke-width="2"/>`;
  const cols = 3, rows = 4, g = 0.03;
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
    const u0 = c / cols + g, u1 = (c + 1) / cols - g, v0 = r / rows + g, v1 = (r + 1) / rows - g;
    const p = [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)];
    const op = 1 - c * 0.18 - (r === 0 ? 0.1 : 0);
    s += `<path d="M${p.map((q) => `${f(q.x)} ${f(q.y)}`).join(' L')}Z" fill="url(#glass)" stroke="${C.mint}" stroke-opacity="${f(0.45 * op)}" stroke-width="1.2" opacity="${f(op)}"/>`;
  }
  // the lane of light the frame stands on, running into depth
  s += glowPath(`M-20 ${f(BL.y + 60)} L${W + 20} ${f(BR.y + 10)}`, { w: 2.2, op: 0.95, halo: 14 });
  s += `<path d="M120 ${BL.y} L120 ${BL.y + 60} M640 ${BR.y} L640 ${BR.y + 18}" stroke="${C.mint}" stroke-opacity=".4" stroke-width="1.2"/>`;
  // reflection
  s += `<path d="M${BL.x} ${BL.y + 70} L${BR.x} ${BR.y + 20} L${BR.x} ${BR.y + 90} L${BL.x} ${BL.y + 230}Z" fill="${C.glow}" opacity=".06" filter="url(#blur16)"/>`;
  return s;
}

// G5 · Grow: three thin green lines braiding into one rising line in the dark (no axes, no values, no grid).
function g5() {
  let s = '';
  const N = 60, top = 120, bottom = 1000, mergeY = 430;
  const line = (phase, op) => {
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const y = bottom - (bottom - top) * t;
      const amp = y > mergeY ? 70 * ((y - mergeY) / (bottom - mergeY)) ** 0.8 : 0;
      const drift = 300 - 160 * t; // rises toward the upper right
      const x = 90 + drift * 0 + 200 + 260 * t + amp * Math.sin(t * 13 + phase);
      pts.push(`${f(x)} ${f(y)}`);
    }
    return glowPath(`M${pts.join(' L')}`, { w: 1.8, op, halo: 9 });
  };
  s += line(0, 0.75) + line((2 * Math.PI) / 3, 0.75) + line((4 * Math.PI) / 3, 0.75);
  // the single line after the braid, brighter
  s += glowPath(`M${f(290 + 260 * ((bottom - mergeY) / (bottom - top)))} ${mergeY} L${550} ${top}`, { w: 2.6, op: 1, halo: 16 });
  s += `<circle cx="550" cy="${top}" r="40" fill="${C.glow}" opacity=".25" filter="url(#blur16)"/>`;
  return s;
}

// G6 · Create: a precise row of blank glass frames multiplying along a lane, kit greens, soft depth of field.
function g6() {
  let s = '';
  const vx = 690, vy = 300;
  const near = { x: 80, y: 700 };
  const at = (u) => ({ x: near.x + (vx - near.x) * u, y: near.y + (vy - near.y) * u, s: 1 - 0.85 * u });
  const base = (u) => { const p = at(u); return { x: p.x, y: p.y + 124 * p.s }; };
  const a = base(-0.3), b = base(0.95);
  s += glowPath(`M${f(a.x)} ${f(a.y)} L${f(b.x)} ${f(b.y)}`, { w: 2, op: 0.9, halo: 12 });
  const items = [];
  for (let i = 0; i < 9; i++) {
    const u = i * 0.105;
    const p = at(u);
    const w = 170 * p.s, h = 280 * p.s;
    const blur = i === 0 ? 3 : i > 5 ? 3 : 0;
    items.push(glassRect(p.x - w, p.y - h + 120 * p.s, w, h, 12 * p.s, 1 - u * 0.6, blur));
  }
  s += items.reverse().join('');
  return s;
}

const shots = { 'chapter-g2-automate': g2, 'chapter-g3-converse': g3, 'chapter-g4-build': g4, 'chapter-g5-grow': g5, 'chapter-g6-create': g6 };
for (const [name, fn] of Object.entries(shots)) {
  const svg = frame(fn());
  const file = path.join(out, `${name}.webp`);
  const info = await sharp(Buffer.from(svg)).resize(W, H).webp({ quality: 74, effort: 6 }).toFile(file);
  console.log(`${name}.webp ${(info.size / 1024).toFixed(1)} KB`);
}
