// Shopify port: sections/series-compare.liquid (two product pickers: Active, Ease, each with its four part images and
// their state offsets from snippets/parts-stack.liquid; row blocks: label, part (upper/midsole/outsole/all/close),
// anchor (toe/mid/heel), Active value, Ease value; two collection CTAs with their series price; the callout aims and
// part edges below are theme settings per product).
// Collection 5 · SIDE BY SIDE (the collection's signature, DESIGN-DIRECTION §4.5; CRO C6 "help choosing").
// Active's stack on its sage tile and Ease's on its ember tile, side by side, each under its name and price. The
// visitor pulls the two stacks apart while reading: from the heading (desktop: the H2 at the light line; phones: the
// band fully on screen) to the fourth row (Heel), ≈ 420–460 px of scroll, the closed stacks (centred in their tiles)
// open into a full exploded view, the four parts' centres at 14 / 38 / 62 / 86 % of the tile's height, while the view
// pulls back to keep the whole stack framed (the closed stack is shown ~1.6× larger; the scale is derived each frame
// from how far the parts have spread, so a spread stack is never cropped). Then row by row the compare rows light their
// part in BOTH stacks: the lit part grows (scale 1.12), the others settle back (.94); every part stays at full opacity,
// so the photos keep their own colours. The row itself lights (stone + a 4 px lime bar).
// Callouts (fix round 2): each row names a region of the shoe (lib/curation.js `anchor`: both shoes face left, so toe
// = left, heel = right, mid = each tile's outer side). A 1.5 px slate tick runs from that side of the tile to a 6 px
// dot ON the region (lib/curation.js SBS_AIM: the collar, the heel counter, the laces / strap, the midsole wall, the
// outsole's toe or heel…), with a cream capsule at its outer end: the row's value where it is a number ("5 mm" /
// "4 mm"), else the row's name ("Upper"). A capsule always ends ≥ 6 px before its part's drawn edge (lib/parts-edges.json, the cut-outs'
// alpha): each stack steps away from its callout by what the capsule needs (at least 13 % of the tile), and the view
// scale keeps every part 8 px inside its tile. Phones (175 px tiles): number rows keep their capsule; word rows draw
// only the tick and the dot (the lit row right under the band carries the word). Weight: every part back to full
// size, both stacks lift 8 px, a two-line capsule "310 g / UK 8" sits in the stack's waist (no tick: it is the whole
// shoe). A row change re-aims in 0.5 s (the stacks side-step, the old callout fades out, the new one fades in once its
// part has landed).
// Over the last two rows (Weight, Made for) the scroll closes both stacks again, so they rest closed over the two
// priced buttons, "Shop Active · ₹5,499" (lime) and "Shop Ease · ₹4,299" (outline), with the promise line under them
// (a tap opens "Our promises"); the buttons filter the grid above in place ([data-cta-pair]: the sticky bar hides).
//   Desktop (≥ 1024 px): the stage is a CSS-sticky left column, centred in the screen (top ≥ 96 px); the heading, the
//   rows and the buttons scroll in the right column. Light line at 55 % of the screen; smoothing 0.8 s (Lenis adds its
//   own; the parts glide into place and land firmly, power2.out).
//   Phones (< 1024 px): the same two stacks in a sticky band at the top of the section, 40svh (≤ 40 % of the screen),
//   two columns at 390, each a name-and-price row over its stack; the rows scroll under it in the same two columns
//   (label 15 px above, values 17 px). Light line at 60 % (below the band); smoothing 0.6 s. Once the close has
//   finished, "Made for" goes dark, so its lime bar never slides under the band.
//   Built in one pass with gsap.matchMedia; CSS sticky, never pin.
// One owner per property: the open/close is ONE paused timeline (the parts' y) whose progress is a function of the
// scroll position (row tops cached on refresh) followed by a short catch-up tween; the lit state is a second function
// of the same position. Both are applied instantly on load and on refresh, so a reload in the middle of the section
// lands on the same frame as scrolling there. Lit scale is a GSAP tween on the parts (it composes with their y). The
// parts take no CSS `translate`: GSAP writes `translate: none` on every element it transforms (fix round 3: a CSS lift
// on the lit part never drew, while the callout maths assumed it, so Active's dots floated 15–40 source px above their
// part). Weight's 8 px lift is a CSS translate on the stack box, which GSAP never touches. frame() (the timeline's
// onUpdate, and the re-aim tween's) owns the view: one scale for both tiles, each tile's side-step and vertical
// centring, and the callouts' places (transforms only).
// DOM writes happen only when a value changes.
// Reduced motion (and no JS): a static two-column compare: both stacks at E as photographed, plain rows, not sticky
// (on phones the stacks sit above the table); the two priced buttons. Rows verbatim: lib/curation.js SIDE_BY_SIDE.
import { escapeHtml, formatPrice, linkAttrs } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { SERIES } from '../../lib/catalogue.js';
import { stackHtml, partsOf, GEOM, PART_KEYS, offset } from '../../lib/parts.js';
import EDGES from '../../lib/parts-edges.json';
import { icon } from '../../lib/icons.js';
import { gsap, ScrollTrigger, mm, PHONE_MQ, WIDE_MQ, prefersReduced } from '../../lib/motion.js';
import { SIDE_BY_SIDE, SBS_AIM as AIM } from '../../lib/curation.js';

const SIZES = '(min-width: 1024px) 270px, 150px'; // the stacks' size on screen when closed (the view's scale included)
const ALT = {
  active: 'Silwer Active Ink Blue taken apart into its four layers: upper, insole, midsole and outsole',
  ease: 'Silwer Ease Castle Grey taken apart into its four layers: upper, insole, midsole, and the outsole as the brand draws it, an outline with its two grip pads',
};

// Each row's aim (where its tick ends, on the region it names): lib/curation.js SBS_AIM, checked against the cut-outs'
// alpha by scripts/parts-edges.mjs.

const callout = () => '<span class="sbs__co" aria-hidden="true"><span class="sbs__lead"></span><span class="sbs__dot"></span><span class="sbs__cap"></span></span>';

const col = (key) => {
  const s = SERIES[key];
  return `<figure class="sbs__col" data-series="${key}">
        <figcaption class="sbs__name"><span class="sbs__series">${s.name}</span> <span class="num">${formatPrice(s.price)}</span></figcaption>
        <div class="sbs__tile" data-sbs-tile><div class="sbs__shift" data-sbs-shift>
          ${stackHtml({ product: key, frame: 'E', state: 'E', sizes: SIZES, alt: ALT[key] })}
        </div>
          ${callout()}${callout()}
        </div>
      </figure>`;
};

const btn = (key, cls) => {
  const s = SERIES[key];
  return `<a class="btn ${cls} sbs__btn" ${linkAttrs(`/collections/all?series=${key}#shop`)} data-track="collection_compare_shop" data-track-value="${key}"><span>Shop ${s.name}</span><span class="visually-hidden"> · </span><span class="num">${formatPrice(s.price)}</span></a>`;
};

/** The capsule's words: the row's value when it is a number, else the row's name (a phrase would cover the shoe). */
const capText = (r, key) => (r.num ? r[key] : r.label);

export function render() {
  const rows = SIDE_BY_SIDE.rows.map((r) => `<div class="sbs__row" role="row" data-sbs-row data-key="${r.key}" data-part="${r.part}" data-anchor="${r.anchor}" data-cap-a="${escapeHtml(capText(r, 'active'))}" data-cap-e="${escapeHtml(capText(r, 'ease'))}"${r.sub ? ` data-cap-sub="${escapeHtml(r.sub)}"` : ''}${r.num ? ' data-cap-num' : ''}>
          <span class="sbs__l" role="rowheader">${escapeHtml(r.label)}</span>
          <span class="sbs__v${r.num ? ' num' : ''}" role="cell">${escapeHtml(r.active)}</span>
          <span class="sbs__v${r.num ? ' num' : ''}" role="cell">${escapeHtml(r.ease)}${r.easeNote ? `<span class="sbs__note">${escapeHtml(r.easeNote)}</span>` : ''}</span>
        </div>`).join('\n        ');
  return `<section class="sbs" id="side-by-side" aria-labelledby="sbs-h">
  <div class="container sbs__body" data-sbs-body>
    <div class="sbs__head" data-sbs-head>
      <p class="t-eyebrow">Help choosing</p>
      <h2 class="t-h2 sbs__h" id="sbs-h">${escapeHtml(SIDE_BY_SIDE.h2)}</h2>
    </div>
    <div class="sbs__run" data-sbs-run>
    <div class="sbs__stage" data-sbs-stage>
      ${col('active')}
      ${col('ease')}
    </div>
    <div class="sbs__table" role="table" aria-label="Active and Ease compared, part by part" data-sbs-rows>
      <div role="rowgroup" class="sbs__thead">
        <div class="sbs__row sbs__row--h" role="row">
          <span class="sbs__l" role="columnheader">Part</span>
          <span class="sbs__v" role="columnheader" data-series="active">${SERIES.active.name}</span>
          <span class="sbs__v" role="columnheader" data-series="ease">${SERIES.ease.name}</span>
        </div>
      </div>
      <div role="rowgroup">
        ${rows}
      </div>
    </div>
    </div>
    <div class="sbs__buy" data-cta-pair>
      ${btn('active', 'btn--solid')}
      ${btn('ease', 'btn--ghost')}
      <button class="sbs__promise" type="button" data-promise-open aria-haspopup="dialog" aria-controls="promises" data-track="promise_open" data-track-value="collection_compare">${escapeHtml(brand.promise)}<span class="sbs__chev">${icon.chevron()}</span></button>
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------------------------------------------ behaviour */
const PCT = [0.14, 0.38, 0.62, 0.86]; // part centres at full spread, as a share of the tile's height
const STEP = 0.13; // at full spread each stack steps away from its callout by at least this share of its tile's width
// a capsule ends at least 6 px before its part's drawn edge: 7 here, because the edge bands are whole source px and the
// capsule's place is rounded to 0.1 px (measured at 1440, 1366, 390 and 360 with 6: 5.7–5.9 px on a few rows)
const CLEAR = 7;
const MARGIN = 8; // every part, the lit one at 1.12 included, stays this far inside its tile (px)
const LIT = 1.12, REST = 0.94; // the lit part's scale, the others' (about each part's centre)
const W_LIFT = 8; // Weight: both stacks lift 8 px (CSS translate on .stack, inside the view's scale)
const REAIM = 0.5; // s: a row change re-aims the view and the callouts

export function mount(el) {
  if (prefersReduced()) return; // the static compare: stacks at E, plain rows, not sticky
  const rows = [...el.querySelectorAll('[data-sbs-row]')];
  const tiles = [...el.querySelectorAll('[data-sbs-tile]')];
  const stacks = tiles.map((t) => t.querySelector('.stack'));
  const shifts = tiles.map((t) => t.querySelector('[data-sbs-shift]'));
  const parts = stacks.map((s) => partsOf(s));
  const keys = stacks.map((s) => s.dataset.stack); // ['active', 'ease']
  // two callout slots per tile, used in turn, so a row change cross-fades (the old one keeps its place while it fades)
  const slots = tiles.map((t) => [...t.querySelectorAll('.sbs__co')].map((co) => ({
    el: co, lead: co.querySelector('.sbs__lead'), dot: co.querySelector('.sbs__dot'), cap: co.querySelector('.sbs__cap'), sp: null, tf: ['', '', ''],
  })));
  const act = [0, 0];
  el.classList.add('is-live');

  // will-change on the parts only while the section is within a screen
  ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => el.classList.toggle('is-near', s.isActive) });

  /**
   * Geometry, in px, measured on every refresh (CSS sizes the stacks so the lit upper fits at 14 %). Per tile:
   * H, W the tile; w, u, boxH the stack box (frame E) and one source px; off the box's left in the tile at scale 1;
   * c[k], cx[k] each part's centre in the box, h[k], hw[k] its height and half width; yC[k] the closed stack centred in
   * the tile (state C); yE[k] the spread (centres at PCT of H). sC: the closed view's scale, shared, so both closed
   * shoes stay one width (≤ 86 % of the tile's width).
   */
  let G = [], sC = 1.5;
  const measureGeom = () => {
    G = stacks.map((s, i) => {
      const key = keys[i], g = GEOM[key], f = g.frames.E;
      const H = tiles[i].clientHeight, W = tiles[i].clientWidth, w = s.clientWidth, u = w / f.w, boxH = s.clientHeight;
      const P = PART_KEYS.map((k) => g.parts[k]);
      const c = P.map((p) => (p.y - f.y + p.h / 2) * u);
      const cx = P.map((p) => (p.x - f.x + p.w / 2) * u);
      const top = (P[0].y - f.y) * u - offset(key, 'C', 0) * u;
      const bottom = (P[3].y - f.y + P[3].h) * u - offset(key, 'C', 3) * u;
      const dC = boxH / 2 - (top + bottom) / 2;
      const yC = P.map((_, k) => -offset(key, 'C', k) * u + dC);
      const yE = P.map((_, k) => PCT[k] * H - H / 2 + boxH / 2 - c[k]);
      const h = P.map((p) => p.h * u), hw = P.map((p) => (p.w * u) / 2);
      const span = (ys) => { const lo = Math.min(...c.map((v, k) => v + ys[k] - h[k] / 2)); const hi = Math.max(...c.map((v, k) => v + ys[k] + h[k] / 2)); return [hi - lo, (lo + hi) / 2]; };
      const [extC, mC] = span(yC), [extE, mE] = span(yE);
      return { key, f, P, H, W, w, u, boxH, off: (W - w) / 2, c, cx, h, hw, yC, yE, extC, mC, extE, mE, closedH: bottom - top };
    });
    sC = Math.max(1, Math.min(...G.map((t) => Math.min((0.86 * t.W) / t.w, (0.82 * t.H) / t.closedH))));
  };

  /* The lit row's pose: which part is lit, each part's scale, and the lift (box px; only Weight lifts: the whole stack). */
  let pose = { lit: -1, weight: false };
  const scOf = (k) => (pose.lit < 0 ? 1 : k === pose.lit ? LIT : REST);
  const liftOf = () => (pose.weight ? -W_LIFT : 0);

  /** A source point of part k → box px (x from the box's left at scale 1, y from its top), as displayed. */
  const ptX = (t, k, sx) => t.off + t.cx[k] + scOf(k) * ((sx - t.f.x) * t.u - t.cx[k]);
  const ptY = (t, k, sy, ys) => t.c[k] + ys[k] + liftOf() + scOf(k) * ((sy - t.f.y) * t.u - t.c[k]);
  /** The outermost drawn x on `side` (−1 left, 1 right) of any part crossing the box band [ya, yb]; null if none. */
  const bandEdge = (t, side, ya, yb, ys) => {
    const E = EDGES[t.key], step = E.step;
    let best = null;
    for (let k = 0; k < 4; k++) {
      const sc = scOf(k), top = t.c[k] + ys[k] + liftOf() - (sc * t.h[k]) / 2, bot = top + sc * t.h[k];
      if (bot < ya || top > yb) continue;
      const src = (y) => t.f.y + (t.c[k] + (y - t.c[k] - ys[k] - liftOf()) / sc) / t.u; // box y → source y
      const p = t.P[k], arr = E[PART_KEYS[k]], n = arr.length / 2;
      const b0 = Math.max(0, Math.floor((src(Math.max(ya, top)) - p.y) / step));
      const b1 = Math.min(n - 1, Math.floor((src(Math.min(yb, bot)) - p.y) / step));
      for (let b = b0; b <= b1; b++) {
        if (arr[2 * b] === arr[2 * b + 1]) continue;
        const X = ptX(t, k, side < 0 ? arr[2 * b] : arr[2 * b + 1]);
        if (best === null || (side < 0 ? X < best : X > best)) best = X;
      }
    }
    return best;
  };
  /** The whole stack's drawn extent [left, right] in box px (each part's box at its scale). */
  const allX = (t) => {
    let lo = Infinity, hi = -Infinity;
    for (let k = 0; k < 4; k++) { const a = t.off + t.cx[k], d = scOf(k) * t.hw[k]; lo = Math.min(lo, a - d); hi = Math.max(hi, a + d); }
    return [lo, hi];
  };
  /** The callout's anchor in box px: its aim, or for Weight the waist between the insole and the midsole. */
  const aimOf = (t, sp, ys) => (sp.aim
    ? [ptX(t, sp.k, sp.aim[0]), ptY(t, sp.k, sp.aim[1], ys)]
    : [null, (t.c[1] + ys[1] + t.h[1] / 2 + t.c[2] + ys[2] - t.h[2] / 2) / 2 - W_LIFT]);

  /**
   * The view for one tile at scale s: the side-step x that gives the current callout's capsule its clearance and
   * keeps every part MARGIN inside the tile, and the largest scale at which both hold. q: how far the stacks have
   * spread (the minimum step grows with it, so the closed stack is centred).
   */
  const OFFX = () => (phone ? 6 : 12); // a capsule's distance from the tile's edge
  let phone = false;
  const solve = (i, sp, s, q, ys) => {
    const t = G[i];
    const side = sp ? sp.side : i === 0 ? -1 : 1; // no callout: Active steps right, Ease left (as before)
    const [aL, aR] = allX(t);
    const W2 = t.W / 2;
    let sMax = (t.W - 2 * MARGIN) / (aR - aL), lo = MARGIN - W2 - s * (aL - W2), hi = t.W - MARGIN - W2 - s * (aR - W2);
    const base = STEP * q * t.W;
    let x = side < 0 ? base : -base;
    if (sp && sp.pill) {
      // the capsule's band, one edge band (EDGES step, at the lit scale) wider above and below: a band's edges are its
      // rows' outermost alpha, so a part whose wall leans into the capsule's top or bottom row is still caught
      const yc = aimOf(t, sp, ys)[1], hb = (sp.h / 2 + 2) / s + EDGES[t.key].step * t.u * LIT;
      const e = bandEdge(t, side, yc - hb, yc + hb, ys);
      if (e !== null) {
        const room = t.W - MARGIN - OFFX() - sp.w - CLEAR;
        if (side < 0) { lo = Math.max(lo, OFFX() + sp.w + CLEAR - W2 - s * (e - W2)); sMax = Math.min(sMax, room / (aR - e)); }
        else { hi = Math.min(hi, t.W - OFFX() - sp.w - CLEAR - W2 - s * (e - W2)); sMax = Math.min(sMax, room / (e - aL)); }
      }
    }
    x = side < 0 ? Math.min(hi, Math.max(lo, x)) : Math.max(lo, Math.min(hi, x));
    return { x, sMax };
  };

  /**
   * Each frame (timeline update or re-aim tween): (1) the view's scale: one for both tiles, the largest that keeps
   * every part inside 88 % of the tile's height (never above sC) and lets each callout clear its part; (2) each tile's
   * side-step and a vertical nudge that keeps its stack's extent centred while the parts travel at staggered speeds
   * (0 when closed and when fully spread, so the end frames are exact); (3) the callouts: capsule at the tile's edge
   * level with its aim, tick from the capsule (phones' word rows: from the tile's edge) to the dot on the aim.
   * During a re-aim the scale and steps blend from where they were. Transforms only; writes skipped when unchanged.
   */
  let sNow = 0, blend = 1, from = null, view = { s: 1, x: [0, 0] }, capS = Infinity;
  const xNow = [null, null], nudge = [null, null];
  const write = (slot, n, node, v) => { if (slot.tf[n] !== v) { slot.tf[n] = v; node.style.transform = v; } };
  const frame = () => {
    const ys = parts.map(({ layers }) => layers.map((l) => gsap.getProperty(l, 'y')));
    const ext = G.map((t, i) => {
      let lo = Infinity, hi = -Infinity;
      t.c.forEach((c, k) => { lo = Math.min(lo, c + ys[i][k] - t.h[k] / 2); hi = Math.max(hi, c + ys[i][k] + t.h[k] / 2); });
      return [hi - lo, (lo + hi) / 2];
    });
    const q = G.map((t, i) => Math.min(1, Math.max(0, (ext[i][0] - t.extC) / (t.extE - t.extC || 1))));
    const sp = G.map((t, i) => (slots[i][act[i]].on ? slots[i][act[i]].sp : null));
    // the part's scale (capS) arrives with the spread: the closed stack keeps its own (sC) and leaves it as it opens
    const qm = Math.max(...q), cap = capS < sC ? sC + (capS - sC) * qm : sC;
    let s = Math.max(0.6, Math.min(cap, ...G.map((t, i) => (0.88 * t.H) / ext[i][0])));
    for (let pass = 0; pass < 2; pass++) s = Math.max(0.6, Math.min(s, ...G.map((t, i) => solve(i, sp[i], s, q[i], ys[i]).sMax)));
    let xs = G.map((t, i) => solve(i, sp[i], s, q[i], ys[i]).x);
    if (blend < 1 && from) { const e = blend * blend * (3 - 2 * blend); s = from.s + (s - from.s) * e; xs = xs.map((x, i) => from.x[i] + (x - from.x[i]) * e); }
    view = { s, x: xs };
    if (Math.abs(s - sNow) > 0.0005) { sNow = s; gsap.set(shifts, { scale: s }); }
    G.forEach((t, i) => {
      const ty = s * (t.mC + (t.mE - t.mC) * q[i] - ext[i][1]);
      if (nudge[i] === null || Math.abs(ty - nudge[i]) > 0.05 || Math.abs(xs[i] - xNow[i]) > 0.05) { nudge[i] = ty; xNow[i] = xs[i]; gsap.set(shifts[i], { x: xs[i], y: ty }); }
      const W2 = t.W / 2, toX = (X) => W2 + xs[i] + s * (X - W2), toY = (Y) => t.H / 2 + ty + s * (Y - t.boxH / 2);
      slots[i].forEach((slot) => {
        const sp = slot.sp;
        if (!sp) return;
        const [ax, ay] = aimOf(t, sp, ys[i]);
        const Y = toY(ay), o = OFFX();
        const cx = sp.side < 0 ? o : t.W - o - sp.w;
        if (sp.pill) write(slot, 0, slot.cap, `translate3d(${cx.toFixed(1)}px, ${Math.min(t.H - sp.h - 4, Math.max(4, Y - sp.h / 2)).toFixed(1)}px, 0)`);
        if (ax === null) return;
        const X = toX(ax);
        const x0 = sp.pill ? (sp.side < 0 ? cx + sp.w : cx) : (sp.side < 0 ? o : t.W - o);
        const len = Math.max(0, sp.side < 0 ? X - x0 : x0 - X);
        write(slot, 1, slot.lead, `translate3d(${(sp.side < 0 ? x0 : x0 - len).toFixed(1)}px, ${Y.toFixed(1)}px, 0) scaleX(${(len / 100).toFixed(4)})`);
        write(slot, 2, slot.dot, `translate3d(${X.toFixed(1)}px, ${Y.toFixed(1)}px, 0)`);
      });
    });
  };

  /* Callout spec for row r in tile i (null: no callout). Sizes are measured once per row and breakpoint. */
  let sizes = new Map();
  const specOf = (r, i) => {
    const row = rows[r], d = row.dataset, key = keys[i];
    if (d.part === 'close') return null;
    const all = d.part === 'all', num = row.hasAttribute('data-cap-num');
    return {
      r, k: all ? -1 : PART_KEYS.indexOf(d.part),
      side: d.anchor === 'toe' ? -1 : d.anchor === 'heel' ? 1 : key === 'active' ? -1 : 1,
      aim: all ? null : AIM[key][d.key] || null,
      pill: !phone || num, num, text: i === 0 ? d.capA : d.capE, sub: d.capSub || '', w: 0, h: 0,
    };
  };
  const capHtml = (sp) => (sp.sub ? `<span>${escapeHtml(sp.text)}</span><span class="sbs__sub">${escapeHtml(sp.sub)}</span>` : escapeHtml(sp.text));
  /** Every capsule's size, in one layout read per refresh (hidden copies in the first tile). */
  const measureCaps = () => {
    sizes = new Map();
    const box = document.createElement('div');
    box.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;pointer-events:none';
    const items = [];
    rows.forEach((_, r) => tiles.forEach((__, t) => {
      const sp = specOf(r, t);
      if (!sp || !sp.pill) return;
      const c = document.createElement('span');
      c.className = `sbs__cap${sp.num ? ' num' : ''}`;
      c.innerHTML = capHtml(sp);
      box.append(c);
      items.push([`${r}:${t}`, c]);
    }));
    tiles[0].append(box);
    items.forEach(([id, c]) => sizes.set(id, [c.offsetWidth, c.offsetHeight]));
    box.remove();
  };
  const specFull = (r, t) => {
    const sp = specOf(r, t);
    if (sp && sp.pill) [sp.w, sp.h] = sizes.get(`${r}:${t}`) || [0, 0];
    return sp;
  };
  /**
   * The view's scale per part (fix round 2): the smallest scale any row lighting that part needs at full spread, so
   * the view pulls back only when the lit part changes (with the swap), never between rows of one part.
   */
  let gS = [];
  const groupScales = () => {
    const keep = pose;
    const need = rows.map((row, r) => {
      const part = row.dataset.part;
      if (part === 'close') return Infinity;
      pose = { lit: part === 'all' ? -1 : PART_KEYS.indexOf(part), weight: part === 'all' };
      const sp = G.map((t, i) => specFull(r, i));
      let s = Math.max(0.6, Math.min(sC, ...G.map((t) => (0.88 * t.H) / t.extE)));
      for (let pass = 0; pass < 2; pass++) s = Math.max(0.6, Math.min(s, ...G.map((t, i) => solve(i, sp[i], s, 1, t.yE).sMax)));
      return s;
    });
    pose = keep;
    gS = rows.map((row) => Math.min(...rows.map((o, k) => (o.dataset.part === row.dataset.part ? need[k] : Infinity))));
  };
  const fill = (slot, sp) => {
    slot.sp = sp;
    const cap = slot.cap, html = capHtml(sp);
    if (cap.innerHTML !== html) cap.innerHTML = html;
    cap.classList.toggle('num', sp.num);
    slot.el.classList.toggle('no-pill', !sp.pill);
    slot.el.classList.toggle('no-lead', !sp.aim);
  };
  slots.forEach((ss) => ss.forEach((slot) => { slot.on = false; }));

  const build = (isPhone) => {
    phone = isPhone;
    measureGeom();
    measureCaps();
    groupScales();
    sNow = 0; nudge.fill(null); xNow.fill(null); blend = 1; from = null;
    // fromTo with immediateRender (GSAP's default): a staggered part whose start is still ahead of the playhead shows
    // its FROM state (closed), not the photographed state the HTML holds
    const ex = gsap.timeline({ paused: true, onUpdate: frame });
    stacks.forEach((s, i) => {
      const { layers, shadow } = parts[i];
      layers.forEach((l, k) => ex.fromTo(l, { y: () => G[i].yC[k] }, { y: () => G[i].yE[k], duration: 0.7, ease: 'power3.out' }, k * 0.1));
      if (shadow) ex.fromTo(shadow, { y: () => G[i].yC[3] }, { y: () => G[i].yE[3], duration: 0.7, ease: 'power3.out' }, 0.3);
    });

    // Rows, cached on refresh (document y, compared at the light line). Open: from the start (desktop: the H2 at the
    // line; phones: the band's top at 40 % of the screen, the band fully in view) to the "Heel" row (the last upper
    // row); close: "Weight" → the end of the last row.
    const line = phone ? 0.6 : 0.55;
    const smooth = phone ? 0.6 : 0.8;
    const iB = rows.map((r) => r.dataset.part).lastIndexOf('upper');
    const iC = rows.findIndex((r) => r.dataset.part === 'all');
    const h2 = el.querySelector('#sbs-h'), run = el.querySelector('[data-sbs-run]');
    let tops = [], bottom = 0, start = 0;
    const measureRows = () => {
      const y0 = scrollY;
      tops = rows.map((r) => r.getBoundingClientRect().top + y0);
      bottom = rows[rows.length - 1].getBoundingClientRect().bottom + y0;
      start = phone ? run.getBoundingClientRect().top + y0 + innerHeight * (line - 0.4) : h2.getBoundingClientRect().top + y0;
    };
    const target = () => {
      const y = scrollY + innerHeight * line;
      const A = start, B = tops[iB], C = tops[iC], D = bottom;
      if (y <= A) return 0;
      if (y < B) return (y - A) / (B - A);
      if (y <= C) return 1;
      if (y < D) return 1 - (y - C) / (D - C);
      return 0;
    };
    let tw = null;
    const drive = (instant) => {
      const t = target();
      tw?.kill(); tw = null;
      // instant (load, refresh): pass through the far end first, so every part re-records its (re-measured) values
      if (instant) { ex.progress(t < 0.5 ? 1 : 0, true); ex.progress(t); frame(); return; }
      if (Math.abs(ex.progress() - t) < 0.0005) return;
      tw = gsap.to(ex, { progress: t, duration: smooth, ease: 'power2.out' });
    };

    // Lights: the row whose top has passed the line owns the state (phones: none once the close has finished)
    let cur = -2, litTw = [], aimTw = null, before = null;
    const set = (i, instant) => {
      if (i === cur) return;
      cur = i;
      if (instant) { el.classList.add('no-tr'); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('no-tr'))); }
      rows.forEach((r, k) => { const on = k === i; if (r.classList.contains('is-lit') !== on) r.classList.toggle('is-lit', on); });
      const row = i >= 0 ? rows[i] : null;
      const part = row ? row.dataset.part : '';
      const lit = part === 'upper' || part === 'midsole' || part === 'outsole' ? part : '';
      if (lit) el.dataset.lit = lit; else delete el.dataset.lit;
      const state = part === 'all' ? 'weight' : part === 'close' ? 'closed' : '';
      if (state) el.dataset.sbsState = state; else delete el.dataset.sbsState;
      pose = { lit: lit ? PART_KEYS.indexOf(lit) : -1, weight: part === 'all' };
      capS = i >= 0 ? gS[i] : before ? gS[0] : Infinity;
      // re-aim: the view blends from where it is to the new row's solution; the callouts cross-fade
      from = { s: view.s, x: [...view.x] };
      tiles.forEach((tile, t) => {
        const old = slots[t][act[t]];
        const sp = i >= 0 ? specFull(i, t) : null;
        if (old.on) { old.on = false; old.el.classList.remove('is-on'); }
        if (!sp) return;
        act[t] ^= 1;
        const nxt = slots[t][act[t]];
        fill(nxt, sp);
        nxt.on = true; nxt.tf = ['', '', '']; nxt.el.classList.add('is-on');
      });
      aimTw?.kill(); aimTw = null;
      if (instant) { blend = 1; from = null; }
      else { blend = 0; aimTw = gsap.to({ v: 0 }, { v: 1, duration: REAIM, ease: 'none', onUpdate() { blend = this.targets()[0].v; frame(); }, onComplete: () => { blend = 1; from = null; frame(); } }); }
      // lit part grows, the others settle back; nothing dims. The previous row's scale tweens are killed first, so an
      // instant set (load, refresh) is never undone by a tween still running
      litTw.forEach((tw) => tw.kill()); litTw = [];
      parts.forEach(({ layers }) => layers.forEach((l) => {
        const k = l.dataset.part;
        const sc = !lit ? 1 : k === lit ? LIT : REST;
        if (instant) gsap.set(l, { scale: sc }); else litTw.push(gsap.to(l, { scale: sc, duration: 0.4, ease: 'power3.out' }));
      }));
      frame();
    };
    const pick = (instant = false) => {
      const y = scrollY + innerHeight * line;
      let i = -1;
      for (let k = 0; k < tops.length; k++) if (tops[k] <= y) i = k;
      if (phone && y >= bottom) i = -1;
      const b = y < tops[0];
      if (b !== before) { before = b; cur = -2; } // the scale cap differs before the first row and after the last
      set(i, instant);
    };

    // One trigger over the whole section: its onUpdate also fires on the jump past either end (a skipped section
    // still lands closed and unlit)
    const st = ScrollTrigger.create({
      trigger: el, start: 'top bottom', end: 'bottom top',
      onUpdate: () => { drive(false); pick(); },
      onRefresh: () => { measureGeom(); measureCaps(); groupScales(); ex.invalidate(); sNow = 0; nudge.fill(null); xNow.fill(null); measureRows(); cur = -2; before = null; pick(true); drive(true); },
    });
    measureRows();
    ex.invalidate();
    pick(true);
    drive(true);

    return () => {
      tw?.kill(); aimTw?.kill(); st.kill(); ex.kill(); litTw.forEach((t) => t.kill());
      rows.forEach((r) => r.classList.remove('is-lit'));
      delete el.dataset.lit; delete el.dataset.sbsState;
      pose = { lit: -1, weight: false };
      parts.forEach(({ layers, shadow }) => gsap.set([...layers, shadow].filter(Boolean), { clearProps: 'transform' }));
      gsap.set(shifts, { clearProps: 'transform' });
      slots.forEach((ss) => ss.forEach((slot) => { slot.on = false; slot.sp = null; slot.tf = ['', '', '']; slot.el.classList.remove('is-on'); [slot.cap, slot.lead, slot.dot].forEach((n) => { n.style.transform = ''; }); }));
    };
  };

  mm.add(PHONE_MQ, () => build(true));
  mm.add(WIDE_MQ, () => build(false));
}
