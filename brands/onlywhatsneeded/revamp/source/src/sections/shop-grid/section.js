// Shopify port: sections/main-collection-product-grid.liquid (product cards + one editorial band block; filters =
// product_type + flavour / size options; sort_by). Platform port: PRODUCT_CARD_GRID with a custom card template.
// Shop All V2 grid (V2-PLAN §5 Shop All, §6 Cards): all 14 shop-all handles in the live collection order, each the shared
// store card (lib/components/store-card.js: 4:5 pastel tile, pouch at 72 % on one baseline, Archivo name, mono variant,
// price, ₹/kg from the listed price and pack size, rating verbatim, "+" quick add → drawer, event collection_card_add).
// Bundle and 2 kg cards carry one computed line: listed combo price vs the listed prices of its parts (lib/catalogue
// savingsOf; the isolate combo costs more than its parts, so it carries none: the client is asked in the footer list).
// 4 columns from 768 px, 2 on phones. One pastel editorial band after card 6 (2 columns wide on desktop, so every row
// fills; full width on phones): Yeast Protein (no "New" tag: unconfirmed, asked in the footer list), in its own blush world with the brand's pour
// photo (products/yeast-cocoa-1kg-8) and three of its highlights verbatim. Filters / sort (sections/shop-chips) reflow
// the grid with flipReflow (Flip chunk loads on the first tap); the band hides while any filter or sort is on, and a
// closing tile fills the last row of a filtered set with that protein's facts and "Show all 14".
import { escapeHtml, LIVE_ORIGIN, formatPrice, packCut, sizeOf, getProduct } from '../../lib/data.js';
import { SUBFILTERS, shopAll, filterLabel, setFilter, savingsOf, flavourOf, sizeKeyOf, FACETS, getState } from '../../lib/catalogue.js';
import { pic } from '../../lib/chapter.js';
import { preloadNear, ScrollTrigger, gsap, mm, prefersReduced, lenis } from '../../lib/motion.js';
import { flipReflow } from '../../lib/flip.js';
import { storeCard, cardItem } from '../../lib/components/store-card.js';
import { pressStamps } from '../../lib/components/stamp.js';
import { passes } from '../shop-chips/section.js';
import * as chooser from '../protein-chooser/section.js';

const BAND_AT = 6;

/** One store card per handle, with the data the rail filters and sorts on. */
function card(it, items) {
  const c = cardItem(it);
  if (!c) return '';
  const sv = savingsOf(it.handle, items);
  if (sv && sv.less > 0) c.note = `${formatPrice(sv.less)} less than ${sv.parts[0].handle === sv.parts[1]?.handle ? 'two 1 kg packs' : 'separate'}`;
  const kgn = it.kg && it.size?.kg ? Math.round(it.price / it.size.kg) : '';
  const attrs = [
    `data-i="${it.i}"`, `data-flavour="${flavourOf(it)}"`, `data-size="${sizeKeyOf(it)}"`, `data-price="${it.price || ''}"`,
    `data-kgn="${kgn}"`, `data-rating="${it.rating?.star || ''}"`, `data-rcount="${it.rating?.count || ''}"`,
  ].join(' ');
  return storeCard(c, { track: 'collection_card_add', attrs });
}

/** The editorial band: Yeast Protein (products.json highlights 0, 1 and 3, verbatim; first sentence of 0). */
function band(items) {
  const p = getProduct('yeast-cocoa-1kg');
  const it = items.find((x) => x.handle === 'yeast-cocoa-1kg');
  if (!p || !it) return '';
  const lines = [p.highlights[0].replace(/^(24g protein per 38g scoop\.).*$/, '$1'), p.highlights[1], p.highlights[3]];
  const packs = items.filter((x) => x.groups.includes('yeast'));
  const add = escapeHtml(JSON.stringify({ handle: p.handle, title: p.title, price: p.price_min, size: sizeOf(p.title), qty: 1, img: packCut('yeast')?.file || null }));
  return `<li class="gband" data-band data-pack="yeast" aria-labelledby="gband-h">
  <div class="gband__media">${pic('yeast-cocoa-1kg-8-pour', [480, 800], { w: 800, h: 1656, alt: `${p.title.trim()}: a cocoa shake being poured into a glass`, sizes: '(max-width: 767px) 42vw, 18vw', cls: 'gband__img' })}</div>
  <div class="gband__copy" data-reveal>
    <h3 class="gband__h t-display" id="gband-h">Yeast Protein</h3>
    <ul class="gband__lines" role="list">${lines.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul>
    <p class="gband__from t-mono">From <span class="t-num">${formatPrice(Math.min(...packs.map((x) => x.price)))}</span> · ${packs.length} packs</p>
    <div class="gband__ctas">
      <button class="btn btn--solid gband__add" type="button" data-add="${add}" data-track="collection_band_add">Add 1 kg · ${formatPrice(p.price_min)}</button>
      <button class="btn btn--ghost" type="button" data-band-filter="yeast" data-track="collection_filter" data-track-value="band:yeast" aria-controls="shop-grid">See both packs</button>
    </div>
  </div>
</li>`;
}

export function render() {
  const items = shopAll();
  const out = [];
  items.forEach((it, i) => {
    out.push(card(it, items));
    if (i + 1 === BAND_AT) out.push(band(items));
  });
  return `
<section class="sgrid" id="shop" aria-labelledby="sgrid-h">
  <div class="container">
    <header class="sgrid__head">
      <h2 class="sgrid__h t-eyebrow" id="sgrid-h" data-grid-label>${escapeHtml(filterLabel('all'))}</h2>
    </header>
    <ul class="cards cards--4 sgrid__grid" id="shop-grid" role="list" data-reveal-group="60">${out.join('')}<li class="gfill" data-filler hidden>${chooser.fillerFacts()}<button class="gfill__btn t-mono" type="button" data-filler-all>Show all ${items.length} products <span aria-hidden="true">→</span></button></li></ul>
  </div>
</section>`;
}

/** schema.org ItemList of the live product URLs (audit C-12), for the page head. Build-time only. */
export const itemListLd = import.meta.env.SSR ? () => JSON.stringify({
  '@context': 'https://schema.org', '@type': 'ItemList', name: 'Shop all',
  itemListElement: shopAll().map((it, i) => ({ '@type': 'ListItem', position: i + 1, url: `${LIVE_ORIGIN}/product/${it.handle}` })),
}) : null;

const num = (v) => (v === '' || v == null ? null : Number(v));
const SORT = {
  'price-asc': (a, b) => num(a.dataset.price) - num(b.dataset.price),
  'price-desc': (a, b) => num(b.dataset.price) - num(a.dataset.price),
  'kg-asc': (a, b) => (num(a.dataset.kgn) ?? Infinity) - (num(b.dataset.kgn) ?? Infinity),
  'rating-desc': (a, b) => (num(b.dataset.rating) ?? -1) - (num(a.dataset.rating) ?? -1) || (num(b.dataset.rcount) ?? 0) - (num(a.dataset.rcount) ?? 0),
};
const LABEL = Object.fromEntries([...FACETS.flavour, ...FACETS.size].map((o) => [o.key, o.label]));

export function mount(el) {
  const grid = el.querySelector('#shop-grid');
  const label = el.querySelector('[data-grid-label]');
  const filler = el.querySelector('[data-filler]');
  const fills = [...filler.querySelectorAll('[data-filler-for]')];
  const bandEl = grid.querySelector('[data-band]');
  preloadNear(el);
  pressStamps(el);
  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-filler-all]')) setFilter('all', { source: 'reset' });
    const b = e.target.closest('[data-band-filter]');
    if (b) setFilter(b.dataset.bandFilter, { source: 'band' });
  });

  // The band's pour photo drifts against the scroll: 16 % travel on desktop, 8 % on phones (same feel, MOBILE-PARITY
  // §1 parallax row); transform only; reduced motion: still.
  const img = bandEl?.querySelector('.gband__img');
  if (img && mm && !prefersReduced()) {
    const drift = (amt) => gsap.fromTo(img, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: bandEl, start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => { drift(8); });
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => { drift(4); });
  }

  let last = '';
  addEventListener('shop:filter', ({ detail: { scroll } }) => {
    const s = getState();
    const sig = JSON.stringify(s);
    if (sig === last) return; // DOM writes only on change
    last = sig;
    const plain = s.key === 'all' && !s.flavour && !s.size && s.sort === 'listed';
    const cards = [...grid.querySelectorAll(':scope > [data-item]')];
    const all = [...grid.children];
    // Every card is final from here on: no pending scroll reveal (it used to rise 28 px with a stagger delay of up to
    // 1.2 s after a filter). CSS drops the reveal transition under .is-filtered.
    if (!grid.classList.contains('is-filtered')) {
      grid.classList.add('is-filtered');
      grid.querySelectorAll('[data-reveal]').forEach((n) => { n.classList.add('is-in'); n.style.removeProperty('--reveal-delay'); });
    }
    flipReflow(all, () => {
      if (scroll) requestAnimationFrame(toGrid); // after the new layout: Flip plays while the page settles on the grid
      const order = [...cards].sort((a, b) => (SORT[s.sort]?.(a, b) || 0) || a.dataset.i - b.dataset.i);
      order.forEach((li) => { li.hidden = !passes(li, s); grid.append(li); });
      if (bandEl) { bandEl.hidden = !plain; order[BAND_AT - 1]?.after(bandEl); }
      grid.append(filler);
      // A filtered set's last row is closed by a one-column tile with that protein's facts and "Show all".
      const shown = order.filter((li) => !li.hidden).length;
      const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
      const gap = plain ? 0 : (cols - (shown % cols)) % cols;
      filler.hidden = !gap;
      fills.forEach((f) => { f.hidden = f.dataset.fillerFor !== s.key; });
    }, { duration: 0.3, inPlace: true, onComplete: () => ScrollTrigger.refresh() });
    // W3 r1: a sub-filter arrival (?type=isolate) says how many of the whole range it shows: "1 of 14 · Whey Protein Isolate".
    const sub = SUBFILTERS[s.key] ? `${cards.filter((li) => passes(li, s)).length} of ${cards.length}` : '';
    const t = [sub, filterLabel(s.key), LABEL[s.flavour], LABEL[s.size]].filter(Boolean).join(' · ');
    if (label.textContent !== t) label.textContent = t;
  });

  // W2 fix: after any chip / facet / sort / shelf tap the grid's top settles just under the sticky rail, both widths
  // (it used to stay put on an emptied box at 390, or jump at 1440). The header keeps its current state during this
  // programmatic scroll (html.scroll-adjust), so the offset measured here holds when the scroll ends.
  const html = document.documentElement;
  let settleT = 0;
  function toGrid() {
    const bar = document.querySelector('[data-chips]');
    const hdr = document.getElementById('header-root');
    const hdrH = hdr && !hdr.classList.contains('is-hidden') ? hdr.offsetHeight : 0;
    const y = Math.max(0, Math.round(el.getBoundingClientRect().top + scrollY - (bar?.offsetHeight || 0) - hdrH));
    if (Math.abs(y - scrollY) < 4) return;
    html.classList.add('scroll-adjust');
    clearTimeout(settleT);
    const done = () => { clearTimeout(settleT); settleT = setTimeout(() => html.classList.remove('scroll-adjust'), 120); };
    if (lenis) lenis.scrollTo(y, { duration: 0.4, onComplete: done, force: true });
    else {
      window.scrollTo({ top: y, behavior: prefersReduced() ? 'auto' : 'smooth' });
      if ('onscrollend' in window) addEventListener('scrollend', done, { once: true });
      settleT = setTimeout(() => html.classList.remove('scroll-adjust'), 1200); // fallback
    }
  }
}
