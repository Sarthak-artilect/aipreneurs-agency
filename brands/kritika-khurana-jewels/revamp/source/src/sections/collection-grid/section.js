// Collection grid with filters. Shopify port: sections/main-collection-product-grid.liquid
// (filters = product_type + price ranges, blocks = editorial portrait tiles).
// - Filter chips: category (product_type) and price bands from the collection's real prices. Client-side, AND-ed.
// - Every 7th tile on phones (after 6 cards) and after every 8 cards on 4-column desktop is a full-width
//   editorial portrait, shown only when its piece matches the active filters. If the last row is short on desktop,
//   the next portrait closes it as a compact tile spanning the empty columns.
// - Art direction for the night ground: each card leads with the darkest on-model / tinted shot in its gallery and
//   keeps the white studio packshot as the hover image. Packshot-only rings (Ondre A/B/C) use night-plate versions
//   (scripts/luna-plates.mjs re-grounds the white studio floor on --luna-haze).
// - The moon-phase line under the sticky toolbar fills as you scroll through the grid.
// - Filtering animates with GSAP Flip (instant under reduced motion).
// CRO layer (design/CRO-SPEC.md, Collection):
// - Sort: featured (the collection's own order), price low-high / high-low, newest (products.json published_at).
// - Chip counts are faceted: each chip shows how many pieces it would show combined with the other active
//   filter, and a chip that would show 0 is disabled, so no combination can end in an empty grid.
// - Clear all resets filters and sort. State lives in the URL (?type=&price=&sort=), so links can land filtered.
// - Quick add on every card ("Add to bag" / "Choose letter" -> option picker -> bag).
// - A compact trust strip (shipping, repairs, prepaid) closes row 2 of whatever is showing.
import { getCollection, productsIn, getProduct, productImages, formatPrice, priceLabel, escapeHtml, img, linkAttrs, lqipStyle, isBuilt, liveMark, skyName } from '../../lib/data.js';
import { productCard, mountCards } from '../../lib/card.js';
import { render as trustStrip } from '../trust-strip/section.js';
import { render as proofLine } from '../proof-line/section.js';
import { gsap, ScrollTrigger, prefersReduced, smoothScrollTo, stopScroll, startScroll } from '../../lib/motion.js';
import { Flip } from 'gsap/Flip';
import { typeLabel } from '../luna-header/section.js';

gsap.registerPlugin(Flip);

// Portraits are real model shots of Luna pieces from the product galleries. They feature pieces whose cards the
// visitor has already passed a row or more earlier (Under The Stars #3, Zila #8, Eris #1), so a portrait reads as
// a story beat ("now see it worn"), never as a duplicate of the card beside it. layout() also enforces this under
// any filter: a portrait is skipped for a slot where its own card sits in the same or an adjacent row.
// `line`: which sentence of the product description to quote.
const PORTRAITS_BY = {};
PORTRAITS_BY.luna = [
  { handle: 'under-the-stars', file: 'under-the-stars-2.webp', w: 1333, h: 2000, pos: '50% 30%', line: 0 },
  // Zila quotes its first sentence only: the second ("oxidized silver") conflicts with its gold plating (source/missing.md).
  { handle: 'zila', file: 'zila-1.webp', w: 1333, h: 2000, pos: '50% 26%', line: 0 },
  { handle: 'eris', file: 'eris-4.webp', w: 1333, h: 2000, pos: '50% 18%', line: 1 },
];
// Solaris: on-body frames from Idalia, Elsa and Zook's own galleries (first description sentence each).
PORTRAITS_BY.solaris = [
  { handle: 'idalia', file: 'idalia-2.webp', w: 1333, h: 2000, pos: '50% 22%', line: 0 },
  { handle: 'elsa-1', file: 'elsa-1-4.webp', w: 1333, h: 2000, pos: '50% 28%', line: 0 },
  { handle: 'zook', file: 'zook-2.webp', w: 1333, h: 2000, pos: '50% 30%', line: 0 },
];

// Card art direction on the Luna ground: [primary, hover] from each product's own gallery.
// Solaris cards keep each gallery's own order (the bone ground takes the white packshots well).
const CARD_IMAGES = {
  eris: ['eris-3.webp', 'eris-2.webp'],
  ondre: ['ondre-2.webp', 'ondre-1.webp'],
  alai: ['alai-2.webp', 'alai-3.webp'],
  'circle-of-life': ['circle-of-life-2.webp', 'circle-of-life-1.webp'],
  cleo: ['cleo-1.webp', 'cleo-2.webp'],
  elas: ['elas-2.webp', 'elas-3.webp'],
  maialana: ['maialana-1.webp', 'maialana-3.webp'],
  'ondre-a': ['ondre-a-1-luna.webp', 'ondre-a-2.webp'],
  'ondre-b': ['ondre-b-1-luna.webp', 'ondre-b-2.webp'],
  'ondre-c': ['ondre-c-1-luna.webp', 'ondre-c-2.webp'],
  lyda: ['lyda-1.webp', 'lyda-2.webp'],
  aliz: ['aliz-2.webp', 'aliz-4.webp'],
  esttele: ['esttele-2.webp', 'esttele-3.webp'],
};

/** [primary, hover] image objects for a Luna card. Night-plate files reuse the source image's size and alt text. */
function cardImages(p, handle) {
  const gallery = productImages(p);
  const pick = handle === 'luna' ? CARD_IMAGES[p.handle] : null;
  if (!pick) return gallery;
  return pick.map((file) => {
    const base = gallery.find((g) => g.file === file.replace('-luna.webp', '.webp'));
    return base && { ...base, file, src: img(file) };
  }).filter(Boolean);
}

/** One verbatim sentence from the product description (label prefix such as "Product description:" dropped). */
function descLine(p, n = 0) {
  const text = (p.description_text || '').replace(/^\s*Product description:\s*/i, '').split(/\s*(?:Size:|Product Details:)/i)[0];
  const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean); // split at sentence ends only, so "99.9%" stays whole
  return (sentences[n] || sentences[0] || '').trim();
}

/** Price bands over this collection's real prices. "Under ₹3,000" doubles as the gifting entry (collection-gift). */
const BANDS = [
  { id: 'under-3000', label: `Under ${formatPrice(3000)}`, test: (n) => n < 3000 },
  { id: '3000-4999', label: `${formatPrice(3000)} – ${formatPrice(4999)}`, test: (n) => n >= 3000 && n < 5000 },
  { id: '5000-up', label: `${formatPrice(5000)} & up`, test: (n) => n >= 5000 },
];
const bandTest = Object.fromEntries(BANDS.map((b) => [b.id, b.test]));
function priceBands(items) {
  return BANDS.map((b) => ({ ...b, count: items.filter((p) => b.test(p.price_min)).length })).filter((b) => b.count);
}

/** Sort orders. Featured = the collection's own order (collections.json); newest = products.json published_at. */
export const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price, low to high' },
  { id: 'price-desc', label: 'Price, high to low' },
  { id: 'newest', label: 'Newest' },
];

const chip = (group, value, label, count, on = false) =>
  `<button class="chip" type="button" data-group="${group}" data-value="${escapeHtml(value)}" aria-pressed="${on}"><span class="chip__l">${escapeHtml(label)}</span> <span class="chip__n" data-n>${count}</span></button>`;

function portraitTile(pt, i, col) {
  const p = getProduct(pt.handle);
  if (!p) return '';
  const cat = (p.category || '').toLowerCase();
  return `<li class="cgrid__tile cgrid__portrait${i % 2 ? ' cgrid__portrait--flip' : ''}" data-portrait data-handle="${escapeHtml(p.handle)}" data-type="${escapeHtml(p.category)}" data-price="${p.price_min}">
    <figure class="ptile">
      <a class="ptile__media" ${linkAttrs(`/products/${p.handle}`)} tabindex="-1" aria-hidden="true"${lqipStyle(pt.file)}>
        <span class="ptile__tag mono">Worn · ${String(i + 1).padStart(2, '0')}</span>
        <img src="${img(pt.file)}" width="${pt.w}" height="${pt.h}" alt="" style="object-position:${pt.pos}" loading="lazy" decoding="async" sizes="(min-width: 1024px) 45vw, 100vw">
      </a>
      <figcaption class="ptile__cap">
        <p class="eyebrow">Worn · ${escapeHtml(col.title)} · ${escapeHtml(p.category || '')}</p>
        <h3 class="ptile__name">${escapeHtml(p.title)}</h3>
        <p class="price ptile__price">${priceLabel(p)}</p>
        ${descLine(p, pt.line) ? `<p class="ptile__desc">${escapeHtml(descLine(p, pt.line))}</p>` : ''}
        <a class="btn btn--ghost ptile__cta" ${linkAttrs(`/products/${p.handle}`)} aria-label="View ${escapeHtml(p.title)} ${escapeHtml(cat)}, ${priceLabel(p)}${isBuilt(`/products/${p.handle}`) ? '' : ', on the live store'}">View piece <span aria-hidden="true">→</span></a>
      </figcaption>
      <span class="visually-hidden">Model wearing the ${escapeHtml(p.title)} ${escapeHtml(cat)}</span>
    </figure>
  </li>`;
}

export function render({ handle = 'luna', sky = 'luna' } = {}) {
  const col = getCollection(handle);
  const items = productsIn(handle);
  const types = [...new Set(items.map((p) => p.category))];
  const bands = priceBands(items);
  const portraits = PORTRAITS_BY[handle] || [];
  return `
<section class="cgrid cgrid--${sky}" data-sky="${sky}" aria-labelledby="cgrid-title" data-cgrid>
  <h2 class="visually-hidden" id="cgrid-title">All ${escapeHtml(col.title)} pieces</h2>
  <div class="cgrid__bar" data-bar>
    <div class="cgrid__mbar container" data-mbar>
      <button class="cgrid__open" type="button" data-sheet-open aria-haspopup="dialog" aria-controls="cgrid-sheet">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M4 7h10M18 7h2M4 17h2M10 17h10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle cx="16" cy="7" r="2" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="17" r="2" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
        <span>Filter &amp; sort</span><span class="cgrid__open-n" data-active-n hidden></span>
      </button>
      <p class="cgrid__summary" aria-live="polite"><span class="cgrid__sum-l" data-summary>All</span> <span class="cgrid__sum-n"><span data-shown-m>${items.length}</span> pieces</span></p>
      <button class="cgrid__clear cgrid__clear--m" type="button" data-clear-all hidden aria-label="Clear all filters and sort">Clear <span aria-hidden="true">×</span></button>
    </div>
    <div class="cgrid__bar-in container" data-filters>
      <div class="cgrid__railbox"><div class="cgrid__rail" data-rail>
        <div class="cgrid__group" role="group" aria-label="Filter by type">
          ${chip('type', '', 'All', items.length, true)}
          ${types.map((t) => chip('type', t, typeLabel(t), items.filter((p) => p.category === t).length)).join('')}
        </div>
        <span class="cgrid__sep" aria-hidden="true"></span>
        <div class="cgrid__group" role="group" aria-label="Filter by price">
          ${bands.map((b) => chip('price', b.id, b.label, b.count)).join('')}
        </div>
      </div><span class="cgrid__more mono" aria-hidden="true">→</span></div>
      <div class="cgrid__tools mono" data-tools>
        <p class="cgrid__count" aria-live="polite"><span data-shown>${items.length}</span><span class="cgrid__of"> of ${items.length}</span> pieces</p>
        <button class="cgrid__clear" type="button" data-clear-all hidden>Clear all <span aria-hidden="true">×</span></button>
        <label class="cgrid__sort"><span class="cgrid__sort-l">Sort</span>
          <select data-sort aria-label="Sort pieces">${SORTS.map((o) => `<option value="${o.id}">${escapeHtml(o.label)}</option>`).join('')}</select>
        </label>
      </div>
    </div>
    <div class="phase container" aria-hidden="true">
      <div class="phase__track"><div class="phase__fill"></div><div class="phase__moon"><span></span></div></div>
      <p class="phase__read mono">phase <span data-phase-n>00</span>/<span data-phase-of>${items.length}</span></p>
    </div>
  </div>
  <div class="container">
    ${items.some((p) => !isBuilt(`/products/${p.handle}`)) ? `<p class="cgrid__legend mono">${liveMark()} opens the piece on the live store</p>` : ''}
    <ul class="cgrid__list" role="list" data-list>
      ${items.map((p, i) => `<li class="cgrid__tile cgrid__card" data-card data-i="${i}" data-handle="${escapeHtml(p.handle)}" data-type="${escapeHtml(p.category)}" data-price="${p.price_min}" data-pub="${escapeHtml(p.published_at || '')}">
        ${productCard(p, { loading: i === 0 ? 'high' : i < 4 ? 'eager' : 'lazy', sizes: '(min-width: 1024px) 23vw, 46vw', reveal: false, images: cardImages(p, handle), actions: true })}
        ${p.available ? '' : '<p class="cgrid__na mono">Sold out</p>'}
      </li>`).join('')}
      ${portraits.map((pt, i) => portraitTile(pt, i, col)).join('')}
      <li class="cgrid__tile cgrid__trust" data-trust>${trustStrip({ keys: ['ship', 'repair', 'pay'], sky, label: `${skyName(sky)} promises` })}</li>
      <li class="cgrid__tile cgrid__proof" data-proof>${proofLine({ variant: 'tile', tag: 'div' })}</li>
    </ul>
    <div class="cgrid__empty" data-empty hidden>
      <p class="h3 italic">No pieces match these filters.</p>
      <button class="btn btn--ghost" type="button" data-clear>Show all ${items.length} pieces</button>
    </div>
  </div>
  <dialog class="cgrid__sheet" id="cgrid-sheet" aria-labelledby="cgrid-sheet-title" data-sheet>
    <div class="cgrid__sheet-in">
      <header class="cgrid__sheet-head">
        <h2 class="cgrid__sheet-title" id="cgrid-sheet-title">Filter &amp; sort</h2>
        <button class="cgrid__sheet-x" type="button" data-sheet-close aria-label="Close filters"><span aria-hidden="true">×</span></button>
      </header>
      <div class="cgrid__sheet-body" data-sheet-body data-lenis-prevent></div>
      <footer class="cgrid__sheet-foot">
        <button class="btn btn--ghost" type="button" data-clear-all-sheet>Clear all</button>
        <button class="btn btn--solid" type="button" data-sheet-close>Show <span data-shown-s>${items.length}</span> pieces</button>
      </footer>
    </div>
  </dialog>
</section>`;
}

export function mount(el) {
  const touch = !matchMedia('(hover: hover)').matches;
  // Touch: the grid runs its own one-time entrance sweep (below) instead of the shared idle/tilt sweep.
  if (touch) el.querySelectorAll('.cgrid__card [data-sweep]').forEach((m) => m.removeAttribute('data-sweep'));
  mountCards(el);
  // Paint each photo in the same frame it is decoded (no blurred LQIP flash when a fast scroll lands on a row).
  el.querySelectorAll('.card__img:not(.card__img--alt), .ptile img').forEach((i) => { i.decoding = 'sync'; });
  const list = el.querySelector('[data-list]');
  const cards = [...list.querySelectorAll('[data-card]')];
  const portraits = [...list.querySelectorAll('[data-portrait]')];
  const shown = el.querySelector('[data-shown]');
  const phaseN = el.querySelector('[data-phase-n]');
  const phaseOf = el.querySelector('[data-phase-of]');
  let progress = 0;
  const updatePhase = () => {
    const total = cards.filter((c) => !c.hidden).length;
    phaseN.textContent = String(Math.round(progress * total)).padStart(2, '0');
  };
  const empty = el.querySelector('[data-empty]');
  const chips = [...el.querySelectorAll('.chip')];
  const trustLi = list.querySelector('[data-trust]');
  const proofLi = list.querySelector('[data-proof]');
  const sortSel = el.querySelector('[data-sort]');
  const clearBtns = [...el.querySelectorAll('[data-clear-all]')];
  const shownM = el.querySelector('[data-shown-m]');
  const shownS = el.querySelector('[data-shown-s]');
  const summary = el.querySelector('[data-summary]');
  const activeN = el.querySelector('[data-active-n]');
  const types = new Set(cards.map((c) => c.dataset.type));
  const state = { type: '', price: '', sort: 'featured' };
  const desk = matchMedia('(min-width: 1024px)');

  const typeOk = (li, t = state.type) => !t || li.dataset.type === t;
  const priceOk = (li, pr = state.price) => !pr || bandTest[pr](Number(li.dataset.price));
  const matches = (li) => typeOk(li) && priceOk(li);
  const cmp = {
    featured: (a, b) => a.dataset.i - b.dataset.i,
    'price-asc': (a, b) => a.dataset.price - b.dataset.price || a.dataset.i - b.dataset.i,
    'price-desc': (a, b) => b.dataset.price - a.dataset.price || a.dataset.i - b.dataset.i,
    newest: (a, b) => (b.dataset.pub > a.dataset.pub ? 1 : b.dataset.pub < a.dataset.pub ? -1 : a.dataset.i - b.dataset.i),
  };

  /** Faceted counts: each chip counts what it would show with the other group's active filter. 0 = disabled. */
  function syncChips() {
    for (const b of chips) {
      const { group, value } = b.dataset;
      const n = cards.filter((c) => (group === 'type' ? typeOk(c, value) && priceOk(c) : typeOk(c) && priceOk(c, value))).length;
      b.querySelector('[data-n]').textContent = n;
      const on = state[group] === value;
      b.setAttribute('aria-pressed', String(on));
      const off = n === 0 && !on;
      b.disabled = off;
      b.classList.toggle('is-off', off);
    }
    sortSel.value = state.sort;
    const active = [state.type, state.price, state.sort !== 'featured' ? state.sort : ''].filter(Boolean);
    clearBtns.forEach((b) => { b.hidden = !active.length; });
    // Phone bar: one row. The active filters read as a short summary next to the "Filter & sort" button.
    const label = (g, v) => el.querySelector(`.chip[data-group="${g}"][data-value="${CSS.escape(v)}"] .chip__l`)?.textContent || v;
    const parts = [state.type && label('type', state.type), state.price && label('price', state.price),
      state.sort !== 'featured' && SORTS.find((o) => o.id === state.sort)?.label].filter(Boolean);
    summary.textContent = parts.length ? parts.join(' · ') : 'All';
    activeN.hidden = !active.length;
    activeN.textContent = String(active.length);
  }

  /** URL holds the state (?type=Ring&price=under-3000&sort=newest), so the gifting entry and shared links land filtered. */
  function writeUrl() {
    const u = new URL(location.href);
    for (const k of ['type', 'price', 'sort']) {
      const v = state[k];
      if (v && !(k === 'sort' && v === 'featured')) u.searchParams.set(k, v); else u.searchParams.delete(k);
    }
    history.replaceState(history.state, '', u);
  }
  function readUrl() {
    const q = new URLSearchParams(location.search);
    const t = q.get('type'), pr = q.get('price'), so = q.get('sort');
    if (t && types.has(t)) state.type = t;
    if (pr && bandTest[pr]) state.price = pr;
    if (so && cmp[so]) state.sort = so;
    // A link could combine two filters that match nothing: keep the price, drop the type.
    if (!cards.some(matches)) state.type = '';
  }

  /** Put matching cards in order, then drop an eligible portrait after every N cards (6 phone, 8 desktop).
   *  A short final row on desktop is closed by the next portrait spanning the empty columns. */
  function layout() {
    const cols = desk.matches ? 4 : 2;
    const every = desk.matches ? 8 : 6;
    const vis = cards.filter(matches).sort(cmp[state.sort]);
    const pool = portraits.filter(matches);
    const at = new Map(vis.map((c, i) => [c.dataset.handle, i]));
    // First portrait whose own card is outside card indices [lo, hi] (the rows touching this slot).
    const take = (lo, hi) => {
      const j = pool.findIndex((pt) => { const k = at.get(pt.dataset.handle); return k === undefined || k < lo || k > hi; });
      return j < 0 ? null : pool.splice(j, 1)[0];
    };
    const order = [];
    let since = 0;
    for (const li of portraits) { li.style.gridColumn = ''; li.classList.remove('cgrid__portrait--tail'); }
    vis.forEach((c, i) => {
      order.push(c); since++;
      const k = i + 1; // cards placed so far; the slot sits between rows ending at k-1 and starting at k
      // Trust strip closes row 2 (full width), whatever the filters and sort.
      if (k === cols * 2 && k < vis.length) { order.push(trustLi); since = 0; }
      // Founder + press proof further down (row 5 on phones, row 3 on desktop), so proof stays near every ask.
      if (k === cols * (desk.matches ? 3 : 5) && k < vis.length) { order.push(proofLi); since = 0; }
      if (k % every === 0 && k < vis.length && pool.length) {
        const li = take(k - cols, k + cols - 1);
        if (li) { order.push(li); since = 0; }
      }
    });
    const tail = since % cols;
    const n = vis.length;
    const tailLi = pool.length && n && cols - tail >= 2 && tail > 0 ? take(n - tail - cols, n - 1) : null;
    if (tailLi) {
      const li = tailLi;
      li.style.gridColumn = `span ${cols - tail}`;
      li.classList.add('cgrid__portrait--tail');
      order.push(li);
    }
    if (!order.includes(trustLi)) order.push(trustLi); // fewer than two rows showing: it closes the grid instead
    if (!order.includes(proofLi)) order.push(proofLi);
    const all = [...cards, ...portraits, trustLi, proofLi];
    for (const li of all) li.hidden = !order.includes(li);
    // Keep hidden tiles at the end so DOM order (and keyboard order) equals visual order.
    for (const li of order) list.append(li);
    for (const li of all) if (li.hidden) list.append(li);
    shown.textContent = vis.length;
    shownM.textContent = vis.length;
    shownS.textContent = vis.length;
    phaseOf.textContent = String(vis.length).padStart(2, '0');
    updatePhase();
    empty.hidden = vis.length > 0;
  }

  function apply() {
    const animate = !prefersReduced();
    const flipState = animate ? Flip.getState(list.querySelectorAll('.cgrid__tile')) : null;
    layout();
    if (animate) {
      Flip.from(flipState, {
        duration: 0.8, ease: 'expo.out', absolute: true, nested: true, stagger: 0.02, prune: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.03 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.3 }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    } else ScrollTrigger.refresh();
  }

  /** Commit a state change: chips, URL, grid; deep in the grid, bring the first result back under the sticky bar. */
  const bar = el.querySelector('[data-bar]');
  const sheet = el.querySelector('[data-sheet]');
  const toTop = () => smoothScrollTo(list, { offset: -(bar.offsetHeight + 90) });
  const commit = ({ scroll = false } = {}) => {
    syncChips();
    writeUrl();
    apply();
    if (sheet.open) return; // the sheet scrolls the grid into place when it closes
    if (scroll || list.getBoundingClientRect().top < 0) toTop();
  };
  el.addEventListener('click', (e) => {
    const c = e.target.closest('.chip');
    if (e.target.closest('[data-clear], [data-clear-all], [data-clear-all-sheet]')) {
      state.type = ''; state.price = ''; state.sort = 'featured';
      commit();
      const first = el.querySelector('.chip[data-group="type"][data-value=""]');
      if (first.offsetParent) first.focus(); else el.querySelector('[data-sheet-open]').focus();
      return;
    }
    if (!c || c.disabled) return;
    const { group, value } = c.dataset;
    state[group] = state[group] === value && group === 'price' ? '' : value; // price chips toggle off
    commit();
  });
  sortSel.addEventListener('change', () => { state.sort = sortSel.value; commit(); });
  // Other sections (gifting band) can ask for a filter: { type, price, scroll }.
  window.addEventListener('cgrid:filter', (e) => {
    const d = e.detail || {};
    if ('price' in d && (d.price === '' || bandTest[d.price])) state.price = d.price;
    if ('type' in d && (d.type === '' || types.has(d.type))) state.type = d.type;
    if (!cards.some(matches)) state.type = '';
    commit({ scroll: !!d.scroll });
  });
  readUrl();
  syncChips();
  desk.addEventListener('change', layout);

  /* ---------- Phones: filters and sort live in a bottom sheet; the sticky bar is one row ---------- */
  const filters = el.querySelector('[data-filters]');
  const sheetBody = el.querySelector('[data-sheet-body]');
  const phone = matchMedia('(max-width: 767px)');
  const place = () => {
    if (phone.matches) { if (filters.parentElement !== sheetBody) sheetBody.append(filters); }
    else { if (sheet.open) sheet.close(); if (filters.parentElement !== bar) bar.querySelector('[data-mbar]').after(filters); }
  };
  place();
  phone.addEventListener('change', place);
  let sheetOpener = null;
  el.querySelector('[data-sheet-open]').addEventListener('click', (e) => {
    sheetOpener = e.currentTarget;
    sheet.showModal();
    stopScroll();
    sheet.querySelector('.chip[aria-pressed="true"]')?.focus();
  });
  sheet.addEventListener('click', (e) => {
    if (e.target === sheet || e.target.closest('[data-sheet-close]')) sheet.close();
  });
  sheet.addEventListener('close', () => {
    startScroll();
    sheetOpener?.focus({ preventScroll: true });
    if (list.getBoundingClientRect().top < 0 || state.type || state.price) toTop();
  });

  /* ---------- Stuck bar: a solid ground reaching the top of the screen, so no text shows around the nav ---------- */
  let stuckRaf = 0;
  const syncStuck = () => {
    stuckRaf = 0;
    const top = parseFloat(getComputedStyle(bar).top) || 0;
    bar.classList.toggle('is-stuck', bar.getBoundingClientRect().top <= top + 1 && list.getBoundingClientRect().bottom > top + bar.offsetHeight);
  };
  addEventListener('scroll', () => { if (!stuckRaf) stuckRaf = requestAnimationFrame(syncStuck); }, { passive: true });
  syncStuck();
  // Chip rails: a "→" cue shows while there are more chips off to the right.
  el.querySelectorAll('[data-rail]').forEach((rail) => {
    const sync = () => rail.parentElement.classList.toggle('is-more', rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 4);
    rail.addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
    sync();
  });
  // Light sweep: one specular pass across each card photo as it enters (1100 ms, --ease-out). Skipped under
  // reduced motion. On touch this is the sweep; on desktop the cursor-follow highlight takes over afterwards.
  if (!prefersReduced() && 'IntersectionObserver' in window) {
    const sio = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-lit'); sio.unobserve(e.target); }
    }, { threshold: 0.45 });
    el.querySelectorAll('.cgrid__card .card__media').forEach((m) => sio.observe(m));
  }
  layout();

  // Entrance: tiles rise into place in rows as they enter (inner wrapper = the card article).
  if (!prefersReduced()) {
    // Cards already on the first screen are painted at once (the first photo is the page's LCP); the rest rise in.
    const later = [...list.querySelectorAll('.cgrid__card .card, .ptile')].filter((c) => c.getBoundingClientRect().top > innerHeight);
    ScrollTrigger.batch(later, {
      start: 'top 92%', once: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out', clearProps: 'transform' }),
    });
    gsap.set(later, { opacity: 0 });
    // Portrait photos drift inside their frame (scrub on the image, the tile's outer media wrapper clips it).
    portraits.forEach((li) => {
      const im = li.querySelector('img');
      gsap.fromTo(im, { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: 'none',
        scrollTrigger: { trigger: li, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });
  }

  // Moon-phase line: fills across the grid, and the little moon waxes from new to full.
  const fill = el.querySelector('.phase__fill');
  const moon = el.querySelector('.phase__moon');
  ScrollTrigger.create({
    trigger: list, start: 'top 70%', end: 'bottom bottom',
    onUpdate: (self) => {
      const p = self.progress;
      progress = p;
      updatePhase();
      fill.style.transform = `scaleX(${p})`;
      moon.style.left = `${p * 100}%`;
      moon.style.setProperty('--phase', p.toFixed(3));
    },
  });
}
