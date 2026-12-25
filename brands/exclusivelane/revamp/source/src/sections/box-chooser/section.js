// Shopify port: sections/collection-chooser.liquid (+ snippets/facets.liquid for the sheet). Chips map to Shopify
// storefront filters: compartments and material as product metafields (custom.compartments, custom.materials), budget
// as price ranges, art type as the live "Art Type" filter; sort maps to collection sort_by. Counts are filter counts.
// Collection #4–#5 (DESIGN-DIRECTION §5, §4.6; CRO-SPEC C2, C5, C6, S7):
//   "Which box is mine?": How many spices? 6 · 7 · 9 · 12 · Material (swatches cropped from the boxes' own photos) ·
//   Budget, with a count on every chip (the boxes that chip would show, given the other choices). Chips that would show
//   no box are greyed before the tap; a chosen chip is never greyed, so a choice never ends empty. "Filter & sort" opens
//   a sheet (phone: bottom sheet; wide: side panel) that adds Art type and Sort (Featured · Best selling · Price ↑ ↓);
//   choices there are staged and applied by "Show N boxes". "All 20" clears. Deep links (?spices=9 from the home
//   teaser, &material=brass, &budget=low, &art=hand-etched, &sort=price-asc) are applied before first paint by a tiny
//   inline script in coll-grid, and the chips light up here; on the phone rail the first lit chip is scrolled in beside
//   the "× All 20" chip (which sticks to the rail's start while a filter is on). A link that matches nothing shows all 20
//   and says so ("No match: showing all 20") in the board's count line and the live region.
//   Layout: phones and 768–1023 px use one swipe rail; from 1024 px the three groups sit on one row (the material chips
//   a non-wrapping scroll row) and the trust line moves up into the header's right column (coll-header).
//   Trust line under the chips (C5, lib/brand.js trustShort); short phones keep its returns fact only (the announcement
//   bar already carries free shipping and COD).
//   Docked title: phones get the sticky bar [WhatsApp] "Filter & sort · 20 boxes" [× All 20 while filtered] [bag] once
//   the chooser leaves (S5, S7), and while a filter is on the chip rail itself sticks to the top of the screen (under the
//   header when it is shown) until the grid has passed (fix round 2, DESIGN-DIRECTION §5 Collection #4); wide screens get
//   a slim dock under the header with "SPICE BOXES · 20" sliding in, the spice chips, sort and Filter & sort. Nothing
//   floats over the Filter button or any + Add: no chat bubble exists.
//   Where the change happens (fix round 2): on phones a tap whose grid starts low on the screen (below 40 %) brings the
//   grid up under the stuck rail (12 px gap) in the same 420 ms power2.inOut as the step-back, the header held away, so
//   the leaving boxes recede on screen while the matches rise; a tap or a sheet apply from below the grid's top first
//   jumps back to it (rail, dock, sheet), so the result is never off screen and never under the header or the dock.
// Motion §4.6 (the page's hero moment, on tap; fix rounds 1–2): the chip fills haldi and every match's stall tag inverts
// (haldi-ink with a "✓", 240 ms). Matches in view step forward as whole cards (scale 1.04, y −8, 240 ms). The others
// recede down the lane toward the dashed line (origin at the foot, x × .35 toward the grid's centre, y −40, rotateX 28°,
// scale .78, 420 ms power2.inOut, 30 ms per row) and fade out between 150 and 340 ms. At 260 ms, still overlapping, the
// grid closes up (lib/motion.js flipReflow, 600 ms power3.out): the leaving cards are lifted out of the flow at their box
// (under everything else, z-index 0) so they finish receding while the matches move in (z-index 1), and the boxes that
// come into view rise from the same receding pose, fading in from 360 ms (never two names or prices on top of each
// other); the matches settle at the end of the reflow. Cards off screen just hide or show. A second tap mid-way
// finishes the running one and starts from where things are. Same on phones (2 columns, rail, sheet).
// Reduced motion: DOM change only. Flip is loaded on idle on this page only.
import { escapeHtml, formatPrice, productsIn, img, inStockCount, chooserFacets, artSlug } from '../../lib/data.js';
import { CHOOSER } from '../../lib/curation.js';
import { trustLine } from '../../lib/components/trust.js';
import { icon } from '../../lib/components/icons.js';
import { stickyBar, barBag, barWhatsApp } from '../../lib/components/sticky-bar.js';
import { mountBar } from '../../lib/sticky-bar.js';
import { gsap, prefersReduced, loadFlip, flipReflow, whenIdle, stopScroll, startScroll, jumpTo, holdHeader } from '../../lib/motion.js';

/* ---------- Render (build time) ---------- */
const SORTS = [['featured', 'Featured'], ['best', 'Best selling'], ['price-asc', 'Price, low to high'], ['price-desc', 'Price, high to low']];
const nWord = (n) => `${n} ${n === 1 ? 'box' : 'boxes'}`;

/** Every chip of the chooser: { f, v, label, n, swatch } with its count on the whole collection. */
function chipModel() {
  const list = productsIn('spice-boxes');
  const facets = (k) => list.reduce((acc, p) => { for (const v of chooserFacets(p)[k]) acc[v] = (acc[v] || 0) + 1; return acc; }, {});
  const sp = facets('spices'), mat = facets('material'), bud = facets('budget'), art = facets('art');
  return {
    spices: CHOOSER.spices.filter((n) => sp[n]).map((n) => ({ f: 'spices', v: String(n), label: `${n} spices`, html: `${n}<span class="bx__sp"> spices</span>`, n: sp[n] })),
    material: CHOOSER.materials.filter(([k]) => mat[k]).map(([k, label, file, pos]) => ({ f: 'material', v: k, label, n: mat[k], swatch: [file, pos] })),
    budget: CHOOSER.budget.filter(([k]) => bud[k]).map(([k, lo, hi]) => ({ f: 'budget', v: k, label: hi === Infinity ? `${formatPrice(lo)}+` : `${formatPrice(lo)}–${formatPrice(hi).replace('₹', '')}`, n: bud[k] })),
    art: CHOOSER.arts.filter((a) => art[artSlug(a)]).map((a) => ({ f: 'art', v: artSlug(a), label: a, n: art[artSlug(a)] })),
  };
}

const swatch = ([file, pos]) => `<img class="sw" src="${img(`${file}-160.webp`)}" width="160" height="160" alt="" loading="lazy" decoding="async" style="object-position:${pos}">`;
const chip = (c, { sheet = false } = {}) =>
  `<button class="chip bx__chip" type="button" aria-pressed="false" data-f="${c.f}" data-v="${escapeHtml(c.v)}"${sheet ? '' : ` data-track="collection_filter" data-track-value="${c.f}:${escapeHtml(c.v)}"`}>${c.swatch ? swatch(c.swatch) : ''}<span>${c.html || escapeHtml(c.label)}</span> <span class="chip__n"><span data-n>${c.n}</span><span class="visually-hidden"> ${c.n === 1 ? 'box' : 'boxes'}</span></span></button>`;
const group = (id, label, chips, opts, more = '') =>
  `<div class="bx__group" role="group" aria-labelledby="${id}"><span class="bx__gl" id="${id}">${escapeHtml(label)}</span><div class="bx__chips">${chips.map((c) => chip(c, opts)).join('')}</div>${more}</div>`;
// Laptops: the material chips are one scroll row; this arrow walks it for a mouse (shown by JS only while it scrolls).
const moreBtn = `<button class="bx__more" type="button" data-more aria-controls="bx-mat-row" aria-label="More materials" hidden>${icon.chevron()}</button>`;
const sortSelect = (id) =>
  `<label class="bx__sort" for="${id}"><span>Sort</span><select id="${id}" data-sort data-track="collection_sort">${SORTS.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select></label>`;

export function render() {
  const total = inStockCount('spice-boxes');
  const m = chipModel();
  const filterBtn = (cls, track) => `<button class="btn btn--ghost ${cls}" type="button" data-filter-open aria-haspopup="dialog" aria-controls="bx-sheet" data-track="${track}">${icon.filter()}<span>Filter &amp; sort</span><span class="bx__active" data-active-n hidden></span></button>`;
  const sheet = `<div class="fs" id="bx-sheet" hidden data-sheet>
  <div class="fs__scrim" data-sheet-close></div>
  <div class="fs__panel" role="dialog" aria-modal="true" aria-labelledby="fs-h" tabindex="-1">
    <div class="fs__top"><h2 class="fs__h" id="fs-h">Filter &amp; sort</h2><button class="icon-btn" type="button" data-sheet-close aria-label="Close filters">${icon.close()}</button></div>
    <div class="fs__body">
      <fieldset class="fs__set"><legend class="bx__gl">Sort</legend><div class="fs__sorts">${SORTS.map(([v, l], i) => `<label class="fs__radio"><input type="radio" name="fs-sort" value="${v}"${i === 0 ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div></fieldset>
      ${group('fs-g-sp', 'How many spices?', m.spices, { sheet: true })}
      ${group('fs-g-mat', 'Material', m.material, { sheet: true })}
      ${group('fs-g-bud', 'Budget', m.budget, { sheet: true })}
      ${group('fs-g-art', 'Art type', m.art, { sheet: true })}
    </div>
    <div class="fs__foot">
      <button class="btn btn--quiet" type="button" data-sheet-clear data-track="collection_clear">Clear all</button>
      <button class="btn btn--solid fs__show" type="button" data-sheet-apply data-track="collection_sheet_apply" data-track-value="all"><span>Show <span data-sheet-n>${nWord(total)}</span></span></button>
    </div>
  </div>
</div>`;
  const dock = `<div class="bx-dock" data-dock data-section="sticky-bar" aria-hidden="true" inert>
  <div class="container bx-dock__in">
    <p class="bx-dock__label"><span>Spice Boxes</span> · <span data-coll-n>${total}</span></p>
    <div class="bx-dock__chips" role="group" aria-label="How many spices?">${m.spices.map((c) => chip(c)).join('')}<button class="chip bx__clear" type="button" data-clear data-track="collection_clear" hidden>All ${total}</button></div>
    ${sortSelect('bx-sort-dock')}
    ${filterBtn('bx-dock__open', 'collection_filter_open')}
  </div>
</div>`;
  // Phone bar: WhatsApp (as on the home bar) · Filter & sort with the count · "× All 20" while a filter is on · the bag.
  const bar = stickyBar({ label: 'Filter and sort', showAfter: '.bx .bx__trust',
    before: barWhatsApp({ track: 'collection_bar_whatsapp', msg: 'Hi ExclusiveLane, I have a question about a spice box' }),
    main: `<button class="btn btn--ghost btn--block bx-bar__open" type="button" data-filter-open aria-haspopup="dialog" aria-controls="bx-sheet" data-track="collection_bar_filter">${icon.filter()}<span data-bar-label>Filter &amp; sort · ${nWord(total)}</span></button>`,
    after: `<button class="chip bx__clear bx-bar__clear sbar__side" type="button" data-clear data-track="collection_clear" hidden>All ${total}</button>${barBag()}` });
  return `<section class="bx" data-section="box-chooser" aria-labelledby="bx-h">
  <div class="container bx__in" data-bx-panel>
    <div class="bx__head">
      <h2 class="bx__q" id="bx-h">Which box is mine?</h2>
      <div class="bx__tools"><button class="chip bx__clear" type="button" data-clear data-track="collection_clear" hidden>All ${total}</button>${sortSelect('bx-sort')}${filterBtn('bx__open', 'collection_filter_open')}</div>
    </div>
    <div class="bx__rail" data-rail>
      <span class="bx__lead" aria-hidden="true">Which box<br>is mine?</span>
      ${filterBtn('bx__fbtn', 'collection_filter_open')}
      <button class="chip bx__clear" type="button" data-clear data-track="collection_clear" hidden>All ${total}</button>
      ${group('bx-g-sp', 'How many spices?', m.spices)}
      ${group('bx-g-mat', 'Material', m.material, undefined, moreBtn)}
      ${group('bx-g-bud', 'Budget', m.budget)}
    </div>
    ${trustLine({ cls: 'bx__trust' })}
  </div>
  ${dock}
  ${bar}
  ${sheet}
</section>`;
}

/* ---------- Behaviour (browser) ---------- */
const GROUPS = ['spices', 'material', 'budget', 'art'];
const ATTR = { spices: 'spices', material: 'mat', budget: 'budget', art: 'art' };
const empty = (sort = 'featured') => ({ spices: new Set(), material: new Set(), budget: new Set(), art: new Set(), sort });
const clone = (s) => ({ ...Object.fromEntries(GROUPS.map((g) => [g, new Set(s[g])])), sort: s.sort });
const active = (s) => GROUPS.reduce((n, g) => n + s[g].size, 0);
/** "spices:9,material:brass,sort:price-asc" (the sheet's apply event value); "all" when nothing is chosen. */
const describe = (s) => [...GROUPS.flatMap((g) => [...s[g]].map((v) => `${g}:${v}`)), ...(s.sort !== 'featured' ? [`sort:${s.sort}`] : [])].join(',') || 'all';

/* The receding pose (§4.6): toward the lane line in the grid's middle, lying back from the card's foot. `dx` is the
   horizontal pull for that card (grid centre − card centre) × .35, read before any write. */
const RECEDE = { transformPerspective: 900, transformOrigin: '50% 100%', y: -40, rotateX: 28, scale: 0.78 };
const LEAVE = 0.42, REFLOW_AT = 0.26, REFLOW = 0.6, ROW_STAGGER = 0.03;
// Leaving cards fade out between 150 and 340 ms (every row gone by 340); arriving cards fade in from 360 ms.
const FADE_FROM = 0.15, FADE_END = 0.34, ENTER_AT = 0.36;
/** Phones: the stuck rail's band (6 px of page colour above and below the 48 px rail) and the gap under it. */
const BAND = 6, GAP = 12, GLIDE = 0.42;

export function mount(el) {
  const grid = document.querySelector('[data-grid]');
  if (!grid) return;
  const cells = [...grid.querySelectorAll(':scope > .cg__cell')].sort((a, b) => a.dataset.feat - b.dataset.feat);
  const TOTAL = cells.length;
  const panel = el.querySelector('[data-bx-panel]');
  const rail = el.querySelector('[data-rail]');
  const sheet = el.querySelector('[data-sheet]');
  const live = document.querySelector('[data-coll-live]');
  const vals = (c, g) => (c.dataset[ATTR[g]] || '').split(' ').filter(Boolean);
  const has = (c, g, v) => vals(c, g).includes(v);
  const matches = (c, s, except) => GROUPS.every((g) => g === except || !s[g].size || [...s[g]].some((v) => has(c, g, v)));
  const KEYS = { featured: (c) => +c.dataset.feat, best: (c) => +c.dataset.best, 'price-asc': (c) => +c.dataset.price * 100 + +c.dataset.feat, 'price-desc': (c) => -c.dataset.price * 100 + +c.dataset.feat };
  const result = (s) => cells.filter((c) => matches(c, s)).sort((a, b) => (KEYS[s.sort] || KEYS.featured)(a) - (KEYS[s.sort] || KEYS.featured)(b));

  // State from the URL (the inline script in coll-grid has already hidden and ordered the cells to match, by the same
  // rule). A value no box has is dropped and named ("No match for gold"); a choice that matches nothing shows all 20 and
  // says so. Never an empty grid.
  const fromUrl = () => {
    const q = new URLSearchParams(location.search);
    const s = empty(KEYS[q.get('sort')] ? q.get('sort') : 'featured');
    const dropped = [];
    for (const g of GROUPS) for (const v of (q.get(g) || '').toLowerCase().split(/[\s,|]+/).filter(Boolean)) { if (cells.some((c) => has(c, g, v))) s[g].add(v); else dropped.push(v); }
    const none = active(s) > 0 && !result(s).length;
    const out = none ? empty(s.sort) : s;
    const note = dropped.length || none ? `${dropped.length ? `No match for ${dropped.join(', ')}` : 'No match'}${active(out) ? ' · ' : `: showing all ${TOTAL}`}` : '';
    return { s: out, note, all: !active(out) };
  };
  const start = fromUrl();
  let state = start.s;

  /* Chips: pressed state, counts given the other groups, greyed when they would show nothing. */
  const syncChips = (root, s) => {
    root.querySelectorAll('[data-f][data-v]').forEach((b) => {
      const g = b.dataset.f, v = b.dataset.v;
      const on = s[g].has(v);
      const n = cells.filter((c) => matches(c, s, g) && has(c, g, v)).length;
      const dead = !on && n === 0;
      if (b.getAttribute('aria-pressed') !== String(on)) b.setAttribute('aria-pressed', String(on));
      if (b.disabled !== dead) b.disabled = dead;
      const out = b.querySelector('[data-n]');
      if (out && out.textContent !== String(n)) { out.textContent = n; out.nextElementSibling.textContent = ` ${n === 1 ? 'box' : 'boxes'}`; }
    });
  };
  const roll = (node, text) => {
    if (node.textContent === text) return;
    node.textContent = text;
    if (prefersReduced()) return;
    node.classList.remove('is-roll'); void node.offsetWidth; node.classList.add('is-roll');
  };
  const countLine = document.querySelector('.ch__count');
  const barLabel = el.querySelector('[data-bar-label]');
  const syncCounts = (s) => {
    const list = result(s);
    const n = list.length, a = active(s);
    const label = a ? `${n} of ${TOTAL}` : String(TOTAL);
    document.querySelectorAll('[data-coll-n]').forEach((x) => roll(x, label));
    const prices = list.map((c) => +c.dataset.price);
    const range = `${formatPrice(Math.min(...prices))}–${formatPrice(Math.max(...prices))}`;
    document.querySelectorAll('[data-coll-range]').forEach((x) => roll(x, prices.length > 1 && Math.min(...prices) !== Math.max(...prices) ? range : formatPrice(prices[0])));
    countLine?.querySelector('.ch__miss')?.remove();
    countLine?.classList.remove('is-miss');
    if (barLabel) { const t = a ? `Filter · ${nWord(n)}` : `Filter & sort · ${nWord(TOTAL)}`; if (barLabel.textContent !== t) barLabel.textContent = t; }
    el.querySelectorAll('[data-clear]').forEach((b) => { if (b.hidden !== !a) b.hidden = !a; });
    el.closest('.bx')?.classList.toggle('is-filtered', a > 0);
    el.querySelectorAll('[data-active-n]').forEach((x) => { x.hidden = !a; x.textContent = a ? String(a) : ''; });
    el.querySelectorAll('[data-sort]').forEach((x) => { if (x.value !== s.sort) x.value = s.sort; });
    // The payoff (§4.6 d): while a filter is on, every match's stall tag is lit (inverted, with a ✓) from the tap on.
    const on = new Set(list);
    for (const c of cells) { const m = a > 0 && on.has(c); if (c.classList.contains('is-match') !== m) c.classList.toggle('is-match', m); }
    grid.classList.toggle('is-filtered', a > 0);
    if (live) live.textContent = a ? `Showing ${n} of ${TOTAL} spice boxes` : `Showing all ${TOTAL} spice boxes`;
    const q = new URLSearchParams();
    for (const g of GROUPS) if (s[g].size) q.set(g, [...s[g]].join(','));
    if (s.sort !== 'featured') q.set('sort', s.sort);
    const url = `${location.pathname}${q.toString() ? `?${q}` : ''}${location.hash}`;
    if (url !== `${location.pathname}${location.search}${location.hash}`) history.replaceState(history.state, '', url);
  };
  const syncAll = () => { syncChips(panel, state); syncChips(el.querySelector('[data-dock]'), state); syncCounts(state); };

  /* Phone rail (and 768–1023): bring the first lit chip in beside "× All 20" (sticky at the rail's start), at once.
     From 1024 px only the material row scrolls: its first lit chip is brought to the row's start. */
  const scrolls = (x) => x && x.scrollWidth > x.clientWidth + 1;
  const showPressed = () => {
    const chip = rail?.querySelector('[data-f][aria-pressed="true"]');
    if (!chip) return;
    if (scrolls(rail)) {
      const clear = rail.querySelector(':scope > .bx__clear');
      const pad = parseFloat(getComputedStyle(rail).paddingLeft) || 0;
      const lead = clear && !clear.hidden ? clear.offsetWidth + 8 : 0;
      rail.scrollTo({ left: Math.max(0, chip.offsetLeft - pad - lead), behavior: 'instant' });
      return;
    }
    const row = chip.closest('.bx__chips');
    if (scrolls(row)) row.scrollTo({ left: Math.max(0, chip.offsetLeft - row.firstElementChild.offsetLeft), behavior: 'instant' }); // the row is position: relative
  };

  /* The rail scrolls under the stuck "× All 20" (fix round 3, MED 5): an item cut by the pill's right edge ("s 9",
     "GET") is brought out whole, 8 px after it. */
  const clearPill = (r) => {
    const clear = r.querySelector(':scope > .bx__clear');
    if (!clear || clear.hidden || !scrolls(r)) return;
    const edge = clear.getBoundingClientRect().right + 8;
    for (const x of r.querySelectorAll('.bx__lead, .bx__fbtn, .bx__gl, [data-f]')) {
      const b = x.getBoundingClientRect();
      if (!b.width || b.right <= edge - 8) continue; // hidden (display: none) or wholly under the pill
      if (b.left < edge) r.scrollLeft += b.left - edge;
      return;
    }
  };

  const cols = () => (innerWidth >= 1100 ? 4 : innerWidth >= 768 ? 3 : 2); // .cards breakpoints (components.css)

  /* The grid: hide / show / order (the same as the inline pre-paint script); data-vi = the visible index (rows 1–2
     never animate in; the store-proof line sits after row 2 by it). `keep`: leaving cells still receding, out of flow. */
  const mutate = (list, keep = []) => {
    const on = new Set(list), held = new Set(keep);
    for (const c of cells) {
      const show = on.has(c) || held.has(c);
      // A card that arrives through a filter is shown here: its one-shot reveal is spent (never a second entrance).
      if (show && c.hidden) c.firstElementChild?.classList.add('is-in');
      if (c.hidden === show) c.hidden = !show;
      if (!on.has(c)) delete c.dataset.vi;
    }
    const want = [...list, ...cells.filter((c) => !on.has(c))];
    const now = [...grid.children].filter((x) => x.classList.contains('cg__cell'));
    if (want.some((c, i) => now[i] !== c)) want.forEach((c) => grid.append(c));
    // The store-proof row follows the fourth match in the DOM (keyboard order; CSS order places it after row 2).
    const proof = grid.querySelector(':scope > .cg__proof'), anchor = list[3] || list[list.length - 1];
    if (proof && anchor && anchor.nextElementSibling !== proof) anchor.after(proof);
    const top = cols() * 2; // rows 1–2 never wait for an in-view reveal (a card that moved up there is shown at once)
    list.forEach((c, i) => {
      if (c.dataset.vi !== String(i)) c.dataset.vi = i;
      if (i < top && c.firstElementChild?.hasAttribute('data-reveal')) c.firstElementChild.classList.add('is-in');
    });
  };

  /* The hero moment (§4.6). Elements this run wrote inline styles on, so the next tap clears only those (never all 20). */
  let run = null, leavers = [], Flip = null;
  const dirty = new Set();
  const unstay = () => grid.querySelectorAll(':scope > .is-staying').forEach((c) => c.classList.remove('is-staying'));
  const dropLeavers = () => {
    if (!leavers.length) return;
    gsap.killTweensOf(leavers);
    gsap.set(leavers, { clearProps: 'all' }); // position, box, transform and opacity, and GSAP's own cache
    for (const c of leavers) { c.hidden = true; c.classList.remove('is-leaving'); dirty.delete(c); grid.append(c); }
    leavers = [];
  };
  /** A run still going: finish it at once (Flip to its end, every inline style this run wrote cleared). */
  const finish = () => {
    if (run) { run.kill(); run = null; }
    Flip?.killFlipsOf(cells, true);
    dropLeavers();
    unstay();
    if (dirty.size) { const d = [...dirty]; gsap.killTweensOf(d); gsap.set(d, { clearProps: 'all' }); dirty.clear(); }
    grid.classList.remove('is-moving');
  };
  /* Where the change happens (fix round 2). The grid's top should sit under whatever is stuck at the top of the screen:
     phones while filtered, the stuck rail's band (+ 12 px); wide, the chooser's own chip row (12 px under the top, the
     dock then steps away); otherwise 12 px. The header is held away while the page moves itself (lib/motion-base.js
     holdHeader). plan(): a JUMP (instant, before anything is
     measured) when the grid's top is above that line (a tap deep in the page, the sheet, the dock, the bar's "× All"),
     a GLIDE (phones, a chip tap whose grid starts below 40 % of the screen: the grid comes up while the step-back plays,
     420 ms power2.inOut; reduced motion: a jump), or nothing. */
  const PHONE = matchMedia('(max-width: 767px)');
  const topFor = (next) => {
    if (PHONE.matches) return active(next) ? BAND + rail.offsetHeight + BAND + GAP : GAP;
    // Wide: the chooser's chip row comes back into view 12 px under the top, the result right under it (the dock steps
    // away as the chooser shows, so nothing covers row 1).
    return grid.getBoundingClientRect().top - rail.getBoundingClientRect().top + GAP;
  };
  const maxY = () => document.documentElement.scrollHeight - innerHeight;
  const plan = (next, glide) => {
    const top = grid.getBoundingClientRect().top;
    const want = topFor(next);
    const y = Math.max(0, Math.min(maxY(), Math.round(scrollY + top - want)));
    if (top < want - 1) return { jump: y };
    // Every width (fix round 3, MED 6): at 1440 × 900 only row 1 was on screen, so a tap changed 28–31 % of the grid.
    if (glide && top > innerHeight * 0.4) return prefersReduced() ? { jump: y } : { glide: y };
    return null;
  };
  let holdTimer = 0, glideTo = null, glideTween = null;
  const hold = (ms) => { holdHeader(true); clearTimeout(holdTimer); holdTimer = setTimeout(() => holdHeader(false), ms); };
  const stopGlide = () => { glideTween?.kill(); glideTween = null; glideTo = null; };
  const doJump = (y) => { stopGlide(); hold(320); jumpTo(y); };
  const doGlide = (y) => {
    stopGlide();
    hold(GLIDE * 1000 + 320);
    const from = scrollY, p = { t: 0 };
    glideTo = y;
    glideTween = gsap.to(p, { t: 1, duration: GLIDE, ease: 'power2.inOut',
      onUpdate: () => window.scrollTo({ top: Math.round(from + (y - from) * p.t), behavior: 'instant' }),
      onComplete: () => { glideTween = null; glideTo = null; } });
  };
  // A finger or a wheel during the glide takes over: the page stops where it is.
  ['touchstart', 'wheel'].forEach((t) => addEventListener(t, () => { if (glideTween) stopGlide(); }, { passive: true }));
  /** Px the page will still move up (a running glide): cards that far below the screen count as in view. */
  const ahead = () => (glideTo == null ? 0 : Math.max(0, glideTo - scrollY));

  async function apply(next, { animate = true, glide = false } = {}) {
    const list = result(next);
    state = next;
    syncAll(); // 0 ms: the chip fills, the counts roll, the matches' tags light up (the phone rail sticks)
    const pl = plan(next, glide);
    if (pl?.jump != null) doJump(pl.jump); // before the READ below: the step-back plays where the visitor looks
    if (!animate || prefersReduced()) { finish(); mutate(list); return; }
    if (pl?.glide != null) doGlide(pl.glide);
    Flip ??= await loadFlip();
    if (state !== next) return; // a newer tap arrived while Flip was loading: it runs instead
    finish();
    // READ first (one layout): the visible cells' boxes, the grid's centre and the screen (plus what a glide brings in).
    const vh = innerHeight + ahead();
    const gr = grid.getBoundingClientRect();
    const cx = gr.left + gr.width / 2;
    const after = new Set(list);
    const box = new Map();
    for (const c of cells) if (!c.hidden) box.set(c, { r: c.getBoundingClientRect(), x: c.offsetLeft, y: c.offsetTop, w: c.offsetWidth, h: c.offsetHeight });
    const inView = (c) => { const b = box.get(c); return b && b.r.bottom > 0 && b.r.top < vh; };
    const leaving = [...box.keys()].filter((c) => !after.has(c) && inView(c));
    const staying = [...box.keys()].filter((c) => after.has(c) && inView(c));
    const rows = [...new Set(leaving.map((c) => Math.round(box.get(c).r.top)))].sort((a, b) => a - b);
    // WRITE. Paint order from the tap on: leaving cards at the bottom (.is-leaving: z-index 0, no taps), arrivals over
    // them (z 1), the matches that move on top (.is-staying: z 2), so a card never shows through another.
    grid.classList.add('is-moving');
    for (const c of leaving) c.classList.add('is-leaving');
    for (const c of staying) c.classList.add('is-staying'); // over the arrivals (z 2), the arrivals over the leavers
    const tl = gsap.timeline({ onComplete: () => { dropLeavers(); unstay(); grid.classList.remove('is-moving'); if (run === tl) run = null; } });
    run = tl;
    leavers = leaving; // finish() / a second tap clears them whatever the stage
    const fwd = staying.map((c) => c.firstElementChild);
    fwd.forEach((x) => dirty.add(x));
    if (fwd.length) tl.to(fwd, { scale: 1.04, y: -8, duration: 0.24, ease: 'power2.out' }, 0);
    let end = 0;
    for (const c of leaving) {
      const b = box.get(c);
      const at = rows.indexOf(Math.round(b.r.top)) * ROW_STAGGER;
      dirty.add(c);
      tl.to(c, { ...RECEDE, x: (cx - (b.r.left + b.r.width / 2)) * 0.35, duration: LEAVE, ease: 'power2.inOut' }, at);
      const f0 = Math.min(FADE_FROM + at, FADE_END - 0.1); // every row has faded by 340 ms
      tl.to(c, { opacity: 0, duration: FADE_END - f0, ease: 'power1.in' }, f0);
      end = Math.max(end, at + LEAVE);
    }
    const reflowAt = leaving.length ? REFLOW_AT : 0;
    tl.add(() => {
      flipReflow(staying, () => {
        // The leaving cards finish receding out of the flow, at the box they had (the grid closes up under them).
        for (const c of leaving) {
          const b = box.get(c);
          Object.assign(c.style, { position: 'absolute', left: `${b.x}px`, top: `${b.y}px`, width: `${b.w}px`, height: `${b.h}px`, margin: '0' });
        }
        mutate(list, leaving);
      }, {
        duration: REFLOW,
        enterFrom: { ...RECEDE, x: (i, c) => c._dx || 0, opacity: 0 },
        enterFade: 0.18,
        enterDelay: leaving.length ? ENTER_AT - REFLOW_AT : 0, // after the leaving cards have faded (360 ms)
        // Boxes that come into view (hidden before, or off screen) rise from the same receding pose; off screen: no cost.
        arrive: () => {
          const fresh = list.filter((c) => !staying.includes(c));
          const g2 = grid.getBoundingClientRect(), mid = g2.left + g2.width / 2, bottom = innerHeight + ahead();
          const seen = [];
          for (const c of fresh) { const r = c.getBoundingClientRect(); if (r.bottom > 0 && r.top < bottom) { c._dx = (mid - (r.left + r.width / 2)) * 0.35; seen.push(c); } }
          seen.forEach((c) => dirty.add(c));
          return seen;
        },
      });
    }, reflowAt);
    // The matches settle as the reflow lands.
    if (fwd.length) tl.to(fwd, { scale: 1, y: 0, duration: 0.3, ease: 'power2.out', clearProps: 'transform' }, reflowAt + REFLOW - 0.3);
    tl.set({}, {}, Math.max(end, reflowAt + REFLOW)); // the timeline lasts until both the step-back and the reflow end
  }

  /* Rail, dock and selects: a tap applies at once. */
  const toggle = (s, g, v) => { const n = clone(s); if (n[g].has(v)) n[g].delete(v); else n[g].add(v); return n; };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-f][data-v]');
    if (b && !b.closest('[data-sheet]')) {
      if (b.disabled) return;
      const x = b.getBoundingClientRect().left;
      apply(toggle(state, b.dataset.f, b.dataset.v), { glide: !!b.closest('[data-rail]') }); // syncs the chips and "× All 20" first
      const r = b.closest('[data-rail]'), dx = b.getBoundingClientRect().left - x;
      if (r && dx) r.scrollLeft += dx; // the chip stays under the finger when "× All 20" appears or goes
      if (r) clearPill(r);
      return;
    }
    if (e.target.closest('[data-clear]')) { apply(empty(state.sort)); }
  });
  el.querySelectorAll('[data-sort]').forEach((s) => s.addEventListener('change', () => { const n = clone(state); n.sort = s.value; apply(n); }));

  /* The sheet: staged choices, "Show N boxes" applies once it has closed. */
  let staged = null, opener = null;
  const sheetPanel = sheet.querySelector('.fs__panel');
  const applyBtn = sheet.querySelector('[data-sheet-apply]');
  const syncSheet = () => {
    syncChips(sheet, staged);
    sheet.querySelector('[data-sheet-n]').textContent = nWord(result(staged).length);
    sheet.querySelectorAll('input[name="fs-sort"]').forEach((r) => { r.checked = r.value === staged.sort; });
    applyBtn.dataset.trackValue = describe(staged); // collection_sheet_apply sends what it applies
  };
  const openSheet = (from) => {
    opener = from; staged = clone(state); syncSheet();
    sheet.hidden = false;
    document.documentElement.classList.add('dialog-open'); dispatchEvent(new CustomEvent('dialog:change'));
    stopScroll();
    requestAnimationFrame(() => { sheet.classList.add('is-open'); sheetPanel.focus(); });
  };
  const closeSheet = (then) => {
    if (sheet.hidden) return;
    sheet.classList.remove('is-open');
    document.documentElement.classList.remove('dialog-open'); dispatchEvent(new CustomEvent('dialog:change'));
    startScroll();
    setTimeout(() => { sheet.hidden = true; opener?.focus?.({ preventScroll: true }); then?.(); }, prefersReduced() ? 0 : 300);
  };
  el.querySelectorAll('[data-filter-open]').forEach((b) => b.addEventListener('click', () => openSheet(b)));
  sheet.addEventListener('click', (e) => {
    const b = e.target.closest('[data-f][data-v]');
    if (b) { if (!b.disabled) { staged = toggle(staged, b.dataset.f, b.dataset.v); syncSheet(); } return; }
    if (e.target.closest('[data-sheet-close]')) return closeSheet();
    if (e.target.closest('[data-sheet-clear]')) { staged = empty('featured'); syncSheet(); return; }
    if (e.target.closest('[data-sheet-apply]')) {
      const next = staged;
      closeSheet(() => {
        // apply() brings the grid's top under the stuck rail / the screen top first (jump from deep in the page, glide
        // from the top on phones), header held away, so row 1 is never under the header (fix round 2, HIGH 3).
        apply(next, { glide: true });
        showPressed();
      });
    }
  });
  sheet.addEventListener('change', (e) => { if (e.target.name === 'fs-sort') { staged.sort = e.target.value; syncSheet(); } });
  sheet.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }
    if (e.key !== 'Tab') return;
    const f = [...sheetPanel.querySelectorAll('button:not([disabled]), input, select, [tabindex="0"]')].filter((x) => x.offsetParent);
    if (!f.length) return;
    if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === sheetPanel)) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  /* Docked title: phone bar and wide dock, both written only when their state changes (lib/sticky-bar.js). On phones
     the panel is display: contents (so the rail can stick over the grid), so the bar follows the trust line under it. */
  mountBar(el.querySelector('[data-sbar]'), el.querySelector('.bx__trust') || panel);
  const dock = el.querySelector('[data-dock]');
  const hdr = document.getElementById('header-root');
  const setHdr = () => el.style.setProperty('--bx-hdr', `${hdr?.offsetHeight || 0}px`); // the dock and the stuck rail sit under it
  setHdr(); addEventListener('resize', setHdr, { passive: true });
  mountBar(dock, panel, { isPast: () => panel.getBoundingClientRect().bottom < 0 && grid.getBoundingClientRect().bottom > 160 });
  // Phones, filtered: the stuck rail steps up and away once the grid has passed under it (compare, FAQ: no rail over
  // them) and comes back when the grid does. One observer, a class written only on change.
  if ('IntersectionObserver' in window) {
    let done = null;
    new IntersectionObserver(([e]) => {
      const d = !e.isIntersecting && e.boundingClientRect.bottom < 120;
      if (d !== done) { done = d; el.classList.toggle('rail-done', d); }
    }, { rootMargin: '-120px 0px 0px 0px' }).observe(grid);
  }

  /* Laptops: the material row's arrow (› walks on, ‹ at the end goes back). Written only when its state changes. */
  const more = el.querySelector('[data-more]');
  const matRow = more?.parentElement.querySelector('.bx__chips');
  if (more && matRow) {
    matRow.id = 'bx-mat-row';
    let mode = null, raf = 0;
    const sync = () => {
      raf = 0;
      const next = !scrolls(matRow) ? 'off' : matRow.scrollLeft + matRow.clientWidth >= matRow.scrollWidth - 4 ? 'back' : 'on';
      if (next === mode) return;
      mode = next;
      more.hidden = next === 'off';
      more.classList.toggle('is-back', next === 'back');
      more.setAttribute('aria-label', next === 'back' ? 'Back to the first materials' : 'More materials');
      matRow.classList.toggle('is-end', next === 'back');
    };
    const queue = () => { raf ||= requestAnimationFrame(sync); };
    matRow.addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue, { passive: true });
    more.addEventListener('click', () => matRow.scrollTo({ left: mode === 'back' ? 0 : matRow.scrollLeft + matRow.clientWidth * 0.7, behavior: prefersReduced() ? 'instant' : 'smooth' }));
    sync();
  }

  // Deep link (?spices=9 …): the cells are already hidden and ordered; sync the DOM state and the chips, no animation.
  // The way back is on screen: the "× All 20" chip and the board's "5 of 20 boxes" (no toast: it would sit over a + Add).
  mutate(result(state));
  syncAll();
  showPressed();
  if (start.note && countLine) { // the same note the pre-paint script wrote (it names URL values: text only, never HTML)
    const m = Object.assign(document.createElement('span'), { className: 'ch__miss', textContent: start.note });
    countLine.prepend(m);
    countLine.classList.toggle('is-miss', start.all);
    if (live) live.textContent = start.all ? `${start.note} spice boxes` : `${start.note.replace(/ · $/, '')}. ${live.textContent}`;
  }
  whenIdle(() => loadFlip().then((f) => { Flip = f; })); // ready before the first tap (lazy chunk, this page only)
}
