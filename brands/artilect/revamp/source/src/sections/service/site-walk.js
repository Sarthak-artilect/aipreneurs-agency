// Next port: site/src/components/home/SiteWalk.tsx. Site walk (DIRECTION-v6 §3): Project Management's media IS the service,
// the way Interior Design's drawing → render is. A built photo (Joe & The Juice, Streeterville, Chicago) gets a designer's
// site redline in kiln and teal hairlines: a dimension on the fluted counter end, an alignment line on the ceiling, a circle
// on a finish detail, a dimension along the back counter, brackets on a pendant, and numbered pins whose labels are verbatim
// from content/design-pm.md. Scroll-scrubbed: the marks draw in one by one and the pins land; each pin turns into a tick;
// the lines retract; the photo stands clean and the caption reads "Snag & Handover".
// PROCESS ILLUSTRATION ONLY. The source never says Artilect project-managed this site: the caption says "· Built", never
// "managed by"; audit/fact-questions.md asks the owner to confirm (Q-v6-1).
// Phone (< 768): the same sequence with the three pins flagged phone: true (labels placed so they never collide).
// Reduced motion / no JS: the clean photo with "Snag & Handover", and the five steps in a visually hidden list.
import { escapeHtml } from '../../lib/data.js';

/* Marks in the photo's own pixels (2000 × 1493; the frame keeps that exact ratio, so % positions need no crop maths).
   c: stroke colour. pin: [x, y]. dir: the label's side. */
const MARKS = [
  { pin: [1012, 1048], dir: 'r', paths: [['kiln', 'M962 856H1036M962 1240H1036'], ['kiln', 'M1012 856V1240'], ['kiln', 'M998 870L1026 842M998 1254L1026 1226']] },
  { pin: [1450, 292], dir: 'l', paths: [['teal', 'M880 440L1990 170'], ['teal', 'M866 456L894 424M1976 186L2004 154']] },
  { pin: [1657, 723], dir: 'l', circle: [1565, 815, 130] },
  { pin: [1495, 1160], dir: 'r', paths: [['kiln', 'M1000 1040L1990 1280'], ['kiln', 'M1007 1011L993 1069M1997 1251L1983 1309']] },
  { pin: [716, 600], dir: 'l', paths: [['teal', 'M716 440V390H766M874 390H924V440M924 550V600H874M766 600H716V550']] },
];
const VW = 2000, VH = 1493;
const TICK = '<svg class="walk__tick" viewBox="0 0 16 16" aria-hidden="true"><path pathLength="1" d="M3 8.5l3.2 3.2L13 4.6"/></svg>';

/** Markup for the frame's overlay (inside .svc__frame) and the pins. pins: brand.js worlds.pm.media.pins. */
export function walkLayer(pins) {
  const svg = MARKS.map((m, j) => {
    const ph = pins[j].phone ? ' data-phone' : '';
    const parts = m.circle
      ? `<circle class="walk__ln walk__ln--kiln" pathLength="1" cx="${m.circle[0]}" cy="${m.circle[1]}" r="${m.circle[2]}" transform="rotate(-120 ${m.circle[0]} ${m.circle[1]})"/>`
      : m.paths.map(([c, d]) => `<path class="walk__ln walk__ln--${c}" pathLength="1" d="${d}"/>`).join('');
    return `<g class="walk__mk" data-j="${j}"${ph}>${parts}</g>`;
  }).join('');
  const pinEls = MARKS.map((m, j) => `<span class="walk__pin walk__pin--${m.dir}" data-j="${j}"${pins[j].phone ? ' data-phone' : ''} style="left:${(m.pin[0] / VW * 100).toFixed(2)}%;top:${(m.pin[1] / VH * 100).toFixed(2)}%">`
    + `<span class="walk__dot"><span class="walk__n">${j + 1}</span>${TICK}</span><span class="walk__label">${escapeHtml(pins[j].label)}</span></span>`).join('');
  return `<svg class="walk__svg" viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${svg}</svg><div class="walk__pins" aria-hidden="true">${pinEls}</div>`;
}

const clamp = (x) => Math.min(1, Math.max(0, x));
const inOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const backOut = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };

/**
 * Drives the overlay from a progress p (0 → 1). phone: only the data-phone marks count (3), spaced wider.
 * Beats: draw .04 → .54 (each mark .16, pin lands half-way); ticks .58 → .72; lines retract .76 →; pins leave .82 →; handover .92.
 */
export function siteWalk(frame, stageEl, { walk, done }) {
  let marks = [], pins = [], phone = null, last = -1;
  const pick = (isPhone) => {
    phone = isPhone;
    const allM = [...frame.querySelectorAll('.walk__mk')], allP = [...frame.querySelectorAll('.walk__pin')];
    marks = allM.filter((m) => !isPhone || m.hasAttribute('data-phone'));
    pins = allP.filter((p) => !isPhone || p.hasAttribute('data-phone'));
    marks.forEach((m) => { m._ln = [...m.querySelectorAll('.walk__ln')]; });
    pins.forEach((p) => { p._dot = p.querySelector('.walk__dot'); p._lab = p.querySelector('.walk__label'); p._tick = p.querySelector('.walk__tick path'); p._n = p.querySelector('.walk__n'); });
    last = -1;
  };
  function set(p) {
    p = clamp(p);
    if (p === last) return;
    last = p;
    const n = marks.length, span = 0.46 / n;
    for (let j = 0; j < n; j++) {
      const ds = 0.04 + j * span, draw = inOut(clamp((p - ds) / 0.16));
      const rp = inOut(clamp((p - (0.76 + j * 0.02)) / 0.1));
      // draw: offset 1 → 0; retract: 0 → −1 (the line runs off its far end)
      const off = rp > 0 ? -rp : 1 - draw;
      for (const l of marks[j]._ln) l.style.strokeDashoffset = off.toFixed(4);
      marks[j].style.visibility = draw > 0 && rp < 1 ? 'visible' : 'hidden';
      const pin = pins[j];
      const land = clamp((p - (ds + 0.08)) / 0.08), tk = clamp((p - (0.58 + j * 0.025)) / 0.04), out = clamp((p - (0.82 + j * 0.02)) / 0.08);
      const sc = land > 0 ? backOut(land) * (1 - out) : 0;
      pin._dot.style.transform = `scale(${sc.toFixed(3)})`;
      pin._lab.style.opacity = (clamp((land - 0.3) / 0.7) * (1 - clamp(out * 1.6))).toFixed(3);
      pin._lab.style.transform = `translate3d(${((1 - clamp(land)) * (pin.classList.contains('walk__pin--l') ? 10 : -10)).toFixed(1)}px,0,0)`;
      pin.style.visibility = sc > 0.001 ? 'visible' : 'hidden';
      pin.classList.toggle('is-ticked', tk > 0.5);
      pin._tick.style.strokeDashoffset = (1 - tk).toFixed(3);
      pin._n.style.opacity = (1 - tk).toFixed(3);
    }
    const handed = p >= 0.92;
    if (stageEl.dataset.state !== (handed ? 'done' : 'walk')) {
      stageEl.dataset.state = handed ? 'done' : 'walk';
      stageEl.querySelector('.walk__stage-t').textContent = handed ? done : walk;
    }
  }
  return { pick, set, state: () => ({ p: last, phone, marks: marks.length, ticked: pins.filter((x) => x.classList.contains('is-ticked')).length, stage: stageEl.dataset.state }) };
}
