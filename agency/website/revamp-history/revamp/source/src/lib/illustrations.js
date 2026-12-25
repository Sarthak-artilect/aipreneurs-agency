// Five service drawings, one per pillar. Owner review 2026-10-31: the method is Leo9's (research/reverse/leo9/TEARDOWN.md:
// one fine line weight, one signature coloured dot per discipline, a few solid black offset shadows, a framing rectangle
// and a dotted ring), the drawings are ours. Leo9's own files are never used.
// Every drawing is inline SVG on an 800 x 800 box. Parts carry classes the pillars section animates:
// .l = a line that draws itself (pathLength 1), .s = a solid that fades in, .d = a coloured dot that grows.
// White fills let a part sit in front of another, which is what gives the drawing its depth.

const INK = '#0b0b12';
const line = (d, fill = 'none') => `<path class="l" pathLength="1" d="${d}" fill="${fill}"/>`;
const box = (x, y, w, h, r = 0, fill = '#fff') => line(rr(x, y, w, h, r), fill);
const rr = (x, y, w, h, r) => (r
  ? `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`
  : `M${x} ${y}H${x + w}V${y + h}H${x}Z`);
const solid = (d, fill = INK) => `<path class="s" d="${d}" fill="${fill}"/>`;
const dot = (x, y, r, fill = 'var(--ill)') => `<circle class="d" cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const hair = (pts) => line(pts);
const dotted = (d) => `<path class="dots" d="${d}" fill="none"/>`;
const circle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const g = (inner, t = '') => `<g class="ill-part"${t ? ` transform="${t}"` : ''}>${inner}</g>`;

/* Shared objects */
function rack(x, y, w = 250, h = 66, n = 3, gap = 16) {
  let o = '';
  for (let i = 0; i < n; i++) {
    const yy = y + i * (h + gap);
    o += box(x, yy, w, h) + hair(`M${x + 60} ${yy + h / 2}H${x + w - 60}M${x + w - 40} ${yy + h / 2}H${x + w - 14}`) + dot(x + 28, yy + h / 2, 7);
  }
  return g(o);
}
function chip(x, y, s = 84) {
  let o = box(x, y, s, s);
  for (let i = 1; i <= 6; i++) {
    const k = (i * s) / 7;
    o += hair(`M${x + k} ${y - 16}V${y}M${x + k} ${y + s}V${y + s + 16}M${x - 16} ${y + k}H${x}M${x + s} ${y + k}H${x + s + 16}`);
  }
  return g(o + dot(x + s / 2, y + s / 2, 10));
}
function phone(x, y, w, h, inner = '') {
  return g(box(x, y, w, h, 14) + box(x + (w - 46) / 2, y, 46, 12) + inner);
}
function grid(x, y, cols, rows, s = 24, gap = 10) {
  let o = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) o += box(x + c * (s + gap), y + r * (s + gap), s, s);
  return o;
}
function browser(x, y, w, h, inner = '') {
  return g(box(x, y, w, h, 6) + hair(`M${x} ${y + 34}H${x + w}`) + dot(x + 20, y + 17, 5, INK) + dot(x + 38, y + 17, 5, INK) + dot(x + 56, y + 17, 5, INK)
    + box(x + 84, y + 9, w - 180, 16, 8) + inner);
}
function ruler(x, y, w, h, ticks = 12) {
  let o = box(x, y, w, h);
  for (let i = 1; i < ticks; i++) { const k = (i * h) / ticks; o += hair(`M${x + w} ${y + k}H${x + w - (i % 3 ? 12 : 24)}`); }
  return g(o);
}
function arrow(d, x, y, a) { // d: the line, x y: tip, a: 0 right, 90 down
  return g(hair(d) + `<path class="s" d="M0 0L-13 -7V7Z" fill="${INK}" transform="translate(${x} ${y}) rotate(${a})"/>`);
}
function card(x, y, w, h) {
  return g(box(x, y, w, h, 8) + hair(`M${x + 16} ${y + 22}H${x + w - 16}M${x + 16} ${y + 40}H${x + w - 40}`));
}
function spark(x, y, r) {
  const k = r * 0.16;
  return `M${x} ${y - r}Q${x + k} ${y - k} ${x + r} ${y}Q${x + k} ${y + k} ${x} ${y + r}Q${x - k} ${y + k} ${x - r} ${y}Q${x - k} ${y - k} ${x} ${y - r}Z`;
}
function gear(cx, cy, R, teeth = 10) {
  let d = '';
  const r2 = R * 0.8;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2, s = (Math.PI * 2) / teeth / 4;
    const P = (rad, t) => `${(cx + rad * Math.cos(t)).toFixed(1)} ${(cy + rad * Math.sin(t)).toFixed(1)}`;
    d += `${i ? 'L' : 'M'}${P(r2, a - s * 1.4)}L${P(R, a - s * 0.8)}L${P(R, a + s * 0.8)}L${P(r2, a + s * 1.4)}`;
  }
  return `${d}Z`;
}

/* 1. Build: a store takes shape on a pen path */
function build() {
  const bag = (x, y) => `M${x} ${y + 60}H${x + 170}L${x + 188} ${y + 216}Q${x + 190} ${y + 236} ${x + 170} ${y + 236}H${x}Q${x - 20} ${y + 236} ${x - 18} ${y + 216}Z`;
  return browser(120, 150, 560, 400, grid(150, 214, 2, 2, 74, 16) + hair('M470 226H640M470 248H600M470 270H620') + box(470, 300, 120, 40, 20))
    + ruler(62, 92, 60, 460)
    + chip(36, 590)
    + g(hair('M250 300H330M520 300H600') + box(238, 288, 24, 24) + box(588, 288, 24, 24) + box(413, 288, 24, 24, 0, INK))
    + g(solid(bag(310, 248)) + line(bag(326, 232), '#fff') + line('M372 292V262Q372 214 412 214Q452 214 452 262V292') + dot(412, 360, 34))
    + phone(620, 330, 150, 300, grid(644, 374, 3, 2, 26, 10) + hair('M644 470H746M644 492H720') + dot(694, 590, 10, '#ff4a12'))
    + g(box(170, 590, 330, 170, 6) + hair('M196 628H300M196 654H360M196 680H270') + dotted('M380 720L420 640L460 720Z'))
    + arrow('M500 676H590', 600, 676, 0)
    + g(`<path class="s" d="M560 120L606 232L622 188L668 172Z" fill="#fff" stroke="${INK}" stroke-width="2"/>`, 'translate(70 20)');
}

/* 2. Automate: a job moves through a wired workflow on its own */
function automate() {
  const node = (x, y, w = 160, h = 76, on = false) => g(box(x, y, w, h, 10) + hair(`M${x + 54} ${y + 28}H${x + w - 18}M${x + 54} ${y + 48}H${x + w - 44}`) + dot(x + 28, y + h / 2, 10, on ? 'var(--ill)' : INK));
  return node(40, 90) + node(40, 300, 160, 76, true) + node(40, 510)
    + g(hair('M200 128H270V330H300M200 338H300M200 548H270V346H300'))
    + g(solid(gear(428, 346, 150, 12)) + line(gear(412, 330, 150, 12), '#fff') + line(circle(412, 330, 62), '#fff') + dot(412, 330, 30))
    + g(solid(gear(610, 150, 82, 9)) + line(gear(600, 140, 82, 9), '#fff') + line(circle(600, 140, 30), '#fff'))
    + rack(530, 280, 220, 58, 3, 14)
    + g(box(120, 660, 560, 26, 13) + [170, 290, 410, 530, 630].map((x) => line(circle(x, 673, 8))).join(''))
    + g(box(200, 596, 66, 62) + hair('M200 616H266M233 596V616') + box(330, 596, 66, 62) + hair('M330 616H396M363 596V616') + box(460, 596, 66, 62) + hair('M460 616H526M493 596V616') + dot(493, 638, 9))
    + arrow('M558 628H640', 650, 628, 0)
    + g(box(300, 40, 190, 118, 8) + hair('M348 74H460M348 100H460M348 126H430') + hair('M318 70l7 7 12-14M318 96l7 7 12-14') + line(rr(316, 118, 18, 18, 0)))
    + arrow('M412 158V178', 412, 186, 90);
}

/* 3. Converse: a shopper asks, an answer comes back, a person is on hand */
function converse() {
  const bubble = (x, y, w, h, tail = 1) => `M${x + 40} ${y}H${x + w - 40}Q${x + w} ${y} ${x + w} ${y + 40}V${y + h - 40}Q${x + w} ${y + h} ${x + w - 40} ${y + h}H${x + (tail > 0 ? 130 : w - 60)}L${x + (tail > 0 ? 70 : w - 10)} ${y + h + 56}L${x + (tail > 0 ? 84 : w - 120)} ${y + h}H${x + 40}Q${x} ${y + h} ${x} ${y + h - 40}V${y + 40}Q${x} ${y} ${x + 40} ${y}Z`;
  const msg = (x, y, w, on) => g(box(x, y, w, 40, 16) + hair(`M${x + 16} ${y + 20}H${x + w - 18}`) + (on ? dot(x + w - 16, y + 20, 6) : ''));
  return phone(70, 110, 250, 500, msg(94, 170, 150) + msg(146, 226, 150, true) + msg(94, 282, 170) + msg(146, 338, 150) + box(94, 540, 202, 40, 20) + dot(276, 560, 10))
    + g(solid(bubble(300, 188, 390, 240)) + line(bubble(284, 170, 390, 240), '#fff') + dot(390, 290, 24, INK) + dot(478, 290, 34) + dot(566, 290, 24, INK))
    + g(line('M520 560V540Q520 470 590 470Q660 470 660 540V560') + box(494, 548, 48, 92, 16) + box(638, 548, 48, 92, 16) + line('M662 640V668Q662 696 630 696H596') + line(circle(584, 696, 14), '#fff'))
    + g([40, 76, 112, 148, 112, 76, 150, 92, 52].map((h, i) => hair(`M${130 + i * 26} ${690 - h / 2}V${690 + h / 2}`)).join('') + box(106, 630, 276, 120, 8, 'none'))
    + g(line(circle(150, 90, 54), '#fff') + solid('M126 72Q126 66 134 66H144L150 84L140 92Q146 106 160 112L168 102L186 108V118Q186 126 178 126Q126 122 126 72Z'))
    + arrow('M300 60H420Q470 60 470 110V150', 470, 158, 90)
    + dotted('M700 120L740 200L660 200Z')
    + dot(690, 470, 9, '#ff4a12');
}

/* 4. Grow: every channel feeds one rising line */
function grow() {
  const bars = [[230, 90], [296, 150], [362, 120], [428, 216], [494, 280], [560, 350]];
  return g(box(150, 110, 520, 470, 8) + hair('M200 170V520H640') + [230, 300, 370, 440].map((y) => hair(`M196 ${y}H204`)).join(''))
    + g(bars.map(([x, h]) => box(x, 520 - h, 44, h)).join(''))
    + g(line('M214 420C300 400 340 330 400 300S520 210 620 130') + `<path class="s" d="M0 0L-16 -9V9Z" fill="${INK}" transform="translate(626 124) rotate(-40)"/>`)
    + dot(582, 164, 26)
    + g(solid(`${circle(118, 256, 74)}M170 310L256 396`) + line(circle(106, 244, 74), '#fff') + line(circle(106, 244, 48)) + line('M160 298L240 378') + box(226, 364, 30, 30, 0, INK))
    + g(box(560, 620, 200, 130, 6) + hair('M560 624L660 696L760 624') + dot(736, 646, 11, '#ff4a12'))
    + g(line('M70 620H330L250 700V760L170 790V700Z', '#fff') + hair('M112 650H288M152 690H248'))
    + g(box(380, 640, 130, 110, 6) + `<path class="s" d="M430 672L470 695L430 718Z" fill="${INK}"/>`)
    + phone(680, 210, 96, 180, hair('M698 260H758M698 280H740M698 300H750') + dot(728, 346, 9, INK))
    + arrow('M676 300H640', 632, 300, 180)
    + dotted('M40 80L90 170L-10 170Z');
}

/* 5. Create: one idea becomes frames, cuts and ads */
function create() {
  const clap = `M0 0H240V150H0Z`;
  return g(solid(rr(176, 176, 450, 310, 6)) + box(160, 160, 450, 310, 6) + line('M160 420H610') + [190, 240, 290, 340, 390, 440, 490, 540, 590].map((x) => hair(`M${x} 420V470`)).join('')
    + dot(385, 288, 62) + `<path class="s" d="M365 256L419 288L365 320Z" fill="#fff"/>`)
    + g(line(clap, '#fff') + hair('M0 44H240M30 0L60 44M90 0L120 44M150 0L180 44M210 0L232 34') + hair('M24 84H180M24 112H130'), 'translate(40 40) rotate(-6)')
    + g(box(560, 330, 200, 300, 8) + hair('M584 560L630 490L668 534L694 504L736 560Z') + line(circle(690, 410, 26)) + hair('M584 590H736'))
    + g(box(70, 540, 460, 96) + [0, 1, 2, 3, 4].map((i) => box(90 + i * 86, 560, 72, 56, 0, i === 2 ? INK : '#fff')).join(''))
    + g(line('M70 690H530') + hair('M170 680V700M300 680V700M430 680V700') + dot(300, 690, 10))
    + g(line(spark(680, 150, 66), '#fff') + line(spark(560, 78, 30), '#fff') + line(spark(748, 268, 22), '#fff'))
    + g(line('M620 700L720 660L760 700L700 780L620 780Z', '#fff') + hair('M660 700L700 740'))
    + dotted('M60 300L120 400L0 400Z')
    + dot(538, 96, 9, '#ff4a12');
}

const SCENES = { build, automate, converse, grow, create };

/** One drawing as inline SVG. Decorative text alternative comes from content.js (pillar alt). */
export function illustration(name, alt = '') {
  return `<svg class="ill" viewBox="-20 0 820 800" role="img" aria-label="${alt}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${SCENES[name]()}</svg>`;
}
