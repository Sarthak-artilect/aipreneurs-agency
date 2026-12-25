// Shopify port: sections/product-measured.liquid (the side-profile image per product; spec blocks: label, value, line
// key; the line coordinates from a product metafield, lib/measured-lines.js).
// Product 4 · MEASURED (the product page's signature, DESIGN-DIRECTION §4.6; CRO P14 specs, footwear weight). The
// colour's own side profile (scripts/sides.mjs) with the spec rows verbatim. As each row passes its line on the
// screen, its dimension line draws onto the photo (stack, drop, ground-contact meter, collar, toe spring, heel spring)
// and its marker lands; weight and closure rows only light. ONE line at a time: each row's draw runs exactly while
// that row crosses the line ('top X%' → 'bottom X%', rows are contiguous), so the lit row is always the line being
// drawn. The line being drawn is char and 3 px (.is-now); finished lines go back to slate and stay drawn.
//   Desktop (≥ 1024 px): the photo is a CSS-sticky left column (7 of 12, top 96 px); the rows (88 px) scroll in the
//   right column and cross 40 % of the screen; each line's number sits on a cream capsule beside it.
//   Phones: the photo is a CSS-sticky panel under the header (at the very top while the header is away: html.is-hdr-off;
//   ≤ 40 % of the screen: 300 px at 844, 40svh on short screens);
//   the rows (17 px, 56 px tall) scroll under it and cross 60 % of the screen (below the panel). Six value capsules
//   would cover the shoe at 390 px, so each line ends on a 22 px numbered disc (1–6) and each length row carries the
//   same number: the photo and the list are keyed, and the cream readout under the photo names the line being drawn
//   ("2 · Heel-to-toe drop 5 mm"), then "6 measures drawn". Same payoff frame as desktop: every line drawn and named.
// Scrub without smoothing (scroll position = frame), so a reload in the middle lands on the same frame as scrolling
// there. Lines draw by stroke-dashoffset (pathLength 1), the dashed reference level by scaleX from the heel, markers by
// opacity + 8 px. DOM writes only when the lit row, the line being drawn or the readout changes; nothing at rest.
// Reduced motion (and no JS): every line and marker drawn, not sticky, no readout. Ease and every colour use their own
// photo and coordinates (lib/measured-lines.js); never another colour's photo with these numbers.
import { escapeHtml, img } from '../../lib/data.js';
import { info } from '../../lib/catalogue.js';
import { content } from '../../lib/product-content.js';
import { FEATURES, linesFor } from '../../lib/measured-lines.js';
import { gsap, ScrollTrigger, mm, PHONE_MQ, WIDE_MQ, prefersReduced } from '../../lib/motion.js';

const VB = '0 0 1200 820';
/** A line with its cream casing (it reads on sage, ember and the dark sole). `draw`: pathLength 1, so it can draw by
 *  stroke-dashoffset; dashed lines keep their own dash pattern (pathLength would rescale it) and draw by scale. */
const seg = (d, draw = true) => `<path class="ms__case" d="${d}"${draw ? ' pathLength="1"' : ''}/><path class="ms__ln" d="${d}"${draw ? ' pathLength="1"' : ''}/>`;

/** The spec rows with a line get the numbers 1–6, in row order (the readout and the discs use them). */
function numbered(c, L) {
  let n = 0;
  return c.specs.map((s) => ({ ...s, n: L[s.key] ? ++n : 0 }));
}

function figure(x, specs) {
  const f = FEATURES[x.handle];
  const L = linesFor(x.handle);
  const byKey = Object.fromEntries(specs.map((s) => [s.key, s]));
  const groups = Object.entries(L).map(([k, l]) => {
    let g = '';
    if (l.ext) g += `<g class="ms__ext">${seg(l.ext)}</g>`;
    if (l.dash) g += `<g class="ms__dash" data-ms-dash>${seg(l.dash, false)}</g>`;
    if (l.d) g += `<g class="ms__solid">${seg(l.d)}</g>`;
    if (l.lead) g += `<path class="ms__lead" d="${l.lead}"/>`;
    if (l.meter) {
      const m = l.meter, w = m.x1 - m.x0, frac = byKey.contact?.meter || 0.85;
      g += `<rect class="ms__track" x="${m.x0}" y="${m.y - 7}" width="${w}" height="14" rx="7"/><rect class="ms__fill" x="${m.x0 + (w * (1 - frac)) / 2}" y="${m.y - 5}" width="${w * frac}" height="10" rx="5" data-ms-fill data-origin="${(m.x0 + m.x1) / 2} ${m.y}"/>`;
    }
    return `<g class="ms__g" data-ms-line="${k}">${g}</g>`;
  }).join('\n          ');
  // One marker per line: the value on a cream capsule (desktop) and the line's number on a disc (phones)
  const caps = Object.entries(L).map(([k, l]) => (byKey[k] ? `<span class="ms__cap" style="--cx:${((l.cap[0] / 1200) * 100).toFixed(2)}%;--cy:${((l.cap[1] / 820) * 100).toFixed(2)}%"><span class="ms__mark" data-ms-cap="${k}"><span class="ms__capin num">${escapeHtml(byKey[k].value)}</span><span class="ms__disc num">${byKey[k].n}</span></span></span>` : '')).join('');
  const first = specs[0]; // the row that lights first (Weight: no line, so no disc); the readout always names the lit row
  return `<figure class="ms__fig" style="--band:${f.band}">
        <div class="ms__frame">
          <img class="ms__img" src="${img(`parts/${f.file}-780.webp`)}" srcset="${img(`parts/${f.file}-780.webp`)} 780w, ${img(`parts/${f.file}-1200.webp`)} 1200w" sizes="(min-width: 1024px) 56vw, 100vw" width="1200" height="760" alt="Silwer ${escapeHtml(x.series.name)} ${escapeHtml(x.colour)} from the side, with a line drawn where each measure is taken" loading="lazy" decoding="async">
          <svg class="ms__svg" viewBox="${VB}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
          ${groups}
          </svg>
          <div class="ms__caps" aria-hidden="true">${caps}</div>
        </div>
        <p class="ms__readout" aria-hidden="true" data-ms-readout><span class="ms__disc num" data-ms-rn${first.n ? '' : ' hidden'}>${first.n || ''}</span><span class="ms__rl" data-ms-rl>${escapeHtml(first.label)}</span> <span class="ms__rv num" data-ms-rv>${escapeHtml(first.value)}</span></p>
      </figure>`;
}

export function render({ handle }) {
  const x = info(handle);
  const c = content(handle);
  const specs = numbered(c, linesFor(handle));
  return `<section class="ms" id="measured" data-series="${x.series.key}" aria-labelledby="ms-h" data-ms>
  <div class="container ms__grid">
    <div class="ms__stage" data-ms-stage>
      ${figure(x, specs)}
    </div>
    <div class="ms__copy">
      <p class="t-eyebrow ms__eyebrow">Specifications</p>
      <h2 class="t-h2 ms__h" id="ms-h">Engineered for the miles ahead.</h2>
      <dl class="ms__rows" data-ms-rows>
        ${specs.map((s) => `<div class="ms__row${s.text ? ' ms__row--text' : ''}" data-ms-row="${s.key}"${s.n ? ` data-n="${s.n}"` : ''}><dt>${s.n ? `<span class="ms__disc ms__num num" aria-hidden="true">${s.n}</span>` : ''}${escapeHtml(s.label)}</dt><dd class="${s.text ? '' : 'num'}">${escapeHtml(s.value)}</dd></div>`).join('\n        ')}
      </dl>
      <p class="ms__note">Lines show what each measure refers to (our drawing); the photo is not to scale.</p>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  if (prefersReduced()) { el.classList.add('is-still'); return; }
  el.classList.add('is-live'); // CSS hides the undrawn lines and markers only now (no JS / reduced motion: all drawn)
  const rows = [...el.querySelectorAll('[data-ms-row]')];
  const groups = Object.fromEntries([...el.querySelectorAll('[data-ms-line]')].map((g) => [g.dataset.msLine, g]));
  const readout = { n: el.querySelector('[data-ms-rn]'), l: el.querySelector('[data-ms-rl]'), v: el.querySelector('[data-ms-rv]') };
  const lineRows = rows.map((r, i) => (groups[r.dataset.msRow] ? i : -1)).filter((i) => i >= 0);
  const parts = (k) => {
    const g = groups[k];
    return g && {
      solid: [...g.querySelectorAll('.ms__solid path, .ms__ext path')],
      dash: g.querySelector('[data-ms-dash]'),
      lead: g.querySelector('.ms__lead'),
      fill: g.querySelector('[data-ms-fill]'),
      track: g.querySelector('.ms__track'),
      cap: el.querySelector(`[data-ms-cap="${k}"]`),
    };
  };

  // What the visitor reads: the lit row (the row crossing the line), the line being drawn (.is-now) and the readout.
  // Each is written only when it changes. Nothing is lit before the first row reaches the line, and the readout always
  // names the lit row (before any, the first: Weight, which has no line and so no disc), so the two never disagree
  // (fix round 2: Weight was lit at the first frame while the readout said "1 Stack height"); once every line is
  // drawn it reads "6 measures drawn".
  let lit = -1, now = null, said = '';
  const apply = (state) => {
    let i = -1;
    state.forEach((p, k) => { if (p > 0) i = k; }); // the last row whose top has passed the line = the row crossing it
    if (i !== lit) { if (lit >= 0) rows[lit].classList.remove('is-on'); if (i >= 0) rows[i].classList.add('is-on'); lit = i; }
    const g = i >= 0 ? groups[rows[i].dataset.msRow] : null;
    const drawing = g && state[i] < 1 ? g : null;
    if (drawing !== now) { now?.classList.remove('is-now'); drawing?.classList.add('is-now'); now = drawing; }
    const done = lineRows.every((k) => state[k] >= 1);
    const r = done ? -1 : Math.max(0, i);
    const key = r < 0 ? 'done' : String(r);
    if (key === said) return;
    said = key;
    if (r < 0) {
      readout.n.hidden = true; readout.l.textContent = `${lineRows.length} measures drawn`; readout.v.textContent = '';
    } else {
      const n = rows[r].dataset.n;
      readout.n.hidden = !n; readout.n.textContent = n || '';
      readout.l.textContent = rows[r].querySelector('dt').lastChild.textContent;
      readout.v.textContent = rows[r].querySelector('dd').textContent;
    }
  };
  const reset = () => { if (lit >= 0) rows[lit].classList.remove('is-on'); now?.classList.remove('is-now'); lit = -1; now = null; said = ''; };

  const build = (line) => {
    const state = new Array(rows.length).fill(0);
    const sts = rows.map((row, i) => {
      const p = parts(row.dataset.msRow);
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
      if (p) {
        if (p.dash) tl.fromTo(p.dash, { scaleX: 0, svgOrigin: '960 0' }, { scaleX: 1, svgOrigin: '960 0', duration: 0.45 }, 0); // from the heel; the origin in both states (GSAP's smoothOrigin would otherwise shift it)
        if (p.solid.length) tl.fromTo(p.solid, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6 }, p.dash ? 0.35 : 0);
        if (p.track) tl.fromTo(p.track, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0);
        if (p.fill) tl.fromTo(p.fill, { scaleX: 0, opacity: 1, svgOrigin: p.fill.dataset.origin }, { scaleX: 1, svgOrigin: p.fill.dataset.origin, duration: 0.7 }, 0.1); // from the track's centre
        if (p.lead) tl.fromTo(p.lead, { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.75);
        if (p.cap) tl.fromTo(p.cap, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.2 }, 0.75);
      }
      tl.to({}, { duration: 0.01 }, 0.99); // every row's timeline runs 0 → 1
      // the row draws exactly while it crosses the line: the next row starts where this one ends (one line at a time)
      return ScrollTrigger.create({
        trigger: row, start: `top ${line}`, end: `bottom ${line}`, scrub: true, animation: tl,
        onUpdate: (s) => { state[i] = s.progress; apply(state); },
        onRefresh: (s) => { state[i] = s.progress; tl.progress(s.progress); apply(state); },
      });
    });
    apply(state);
    return () => { sts.forEach((s) => s.kill()); reset(); };
  };
  mm.add(PHONE_MQ, () => build('60%'));
  // desktop: 40 % (fix round 2), so Stack starts once the stage has pinned and the lit row sits beside the photo's middle
  mm.add(WIDE_MQ, () => build('40%'));
}
