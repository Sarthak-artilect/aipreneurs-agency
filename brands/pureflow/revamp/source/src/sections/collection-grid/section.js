// Shopify port: sections/main-collection-product-grid.liquid (filters from product groups, sort_by, the product-card
// snippet, the compare-strips section after row 2). Collection 2–5 (DESIGN-DIRECTION §5 Collection rows 2–5; CRO-SPEC
// C2, C3, C4, C5, C6).
// · Chips with counts from the brand's own groups (products.json has no types or tags): All · Nasal Strips (Pro, classic,
//   Junior) · Mouth Tape · Deep Sleep (the deep-sleep-collection's 4) · Bundles (Shark Sleep Bundle). Toggle "In stock".
//   Sort: Featured (the collection's own order) · Price, low to high · Price, high to low · Most reviewed (real counts).
//   The rail is sticky under the header; "Clear" appears once anything is set. GSAP Flip reflow (flipReflow) on change.
// · Trust line (C5), verbatim policy facts from lib/brand.js: under the chips from 768 px; on phones directly under card
//   row 1 (a full-width list item placed by CSS order), beside the first "+" buttons, so row 1 stays in the first screen.
// · Store cards (lib/card.js, one component for every grid): first row eager (prerendered into the HTML, LCP).
// · Phones: the collection's own description (verbatim, collections__frontpage.md) closes the grid, so row 1 sits high in
//   the first screen; from 768 px it is in the head.
// · The line-up (sections/line-up) is a full-width item placed after row 2 with CSS order; it shows only when strips are
//   in the list ("All" or "Nasal Strips").
// · The "Perform" feature tile (feature() below) breaks the grid after row 1: full width on phones and at 3-up, three
//   columns beside card 5 at 4-up (from 1200 px, 4:3 card media), so every row stays full. Shown with "All" only.
// Events (design/MEASUREMENT.md): collection_filter (value group:<key> | in-stock:on|off | clear), collection_sort (value),
// collection_card_quick / collection_card_add on the cards.
import { escapeHtml, productsIn, getCollection, img, lqipStyle, linkAttrs } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { shopAll } from '../../lib/catalogue.js';
import { storeCard, quickAdd, priceHtml } from '../../lib/card.js';
import { cardData } from '../../lib/catalogue.js';
import { trustStrip, LIVE_MARK } from '../../lib/shell.js';
import { noteViewed } from '../../lib/ui.js';
import { flipReflow, ScrollTrigger } from '../../lib/motion.js';
import * as lineUp from '../line-up/section.js';

const GROUPS = [
  { key: 'all', label: 'All' },
  { key: 'strips', label: 'Nasal Strips', handles: ['pureflow-nasal-strips', 'pureflow-nasal-strips-classic', 'pureflow-junior-nasal-strips'] },
  { key: 'tape', label: 'Mouth Tape', handles: ['pureflow-mouth-tape'] },
  { key: 'sleep', label: 'Deep Sleep', handles: productsIn('deep-sleep-collection').map((p) => p.handle) },
  { key: 'bundles', label: 'Bundles', handles: ['diwali-sleep-bundle'] },
];
const SORTS = [
  { v: 'featured', label: 'Featured' },
  { v: 'price-asc', label: 'Price, low to high' },
  { v: 'price-desc', label: 'Price, high to low' },
  { v: 'reviews', label: 'Most reviewed' },
];
// C5: the three facts beside the ask (shipping, returns with the sealed-packs rule, payment).
const TRUST = brand.trust.filter((l) => !/^Delivered/.test(l.text));
const groupOf = (h) => GROUPS.find((g) => g.handles?.includes(h))?.key || '';

/** The editorial tile after row 1 (Collection 4, KK-style break in the grid): an athlete wearing the Black Pro strip
 *  (products/pureflow-nasal-strips-4.webp, the clean crops made for home's PERFORM band: no printed text or review card in
 *  frame), the pack-line word "Perform" ("Perform | Breathe | Recover", products/pureflow-nasal-strips-1.webp), the
 *  "When to wear?" use "During Exercise" and the brand line "Feel the Flow | Own the day" (products__pureflow-nasal-strips.md),
 *  the Pro price and one ringed "+" (the pack sheet; never a solid button). The whole tile links to the product.
 *  Phones: full width, photo over a cyan panel. 768–1199: a full row. From 1200: three columns beside card 5. Reveal on
 *  scroll only (initReveals). Events: collection_feature_quick / collection_feature_add (design/MEASUREMENT.md). */
function feature() {
  const pro = cardData('pureflow-nasal-strips');
  return `<li class="cfeat" data-feature data-handle="${escapeHtml(pro.handle)}" data-reveal aria-labelledby="cfeat-h">
        <div class="cfeat__media"${lqipStyle('pureflow-nasal-strips-4-tall-w640.webp')}>
          <picture>
            <source media="(min-width: 768px)" srcset="${img('pureflow-nasal-strips-4-band-w640.webp')} 640w, ${img('pureflow-nasal-strips-4-band.webp')} 1280w" sizes="(min-width: 1200px) 50vw, 66vw" width="1280" height="640">
            <img class="cfeat__img" src="${img('pureflow-nasal-strips-4-tall-w640.webp')}" srcset="${img('pureflow-nasal-strips-4-tall-w640.webp')} 640w, ${img('pureflow-nasal-strips-4-tall.webp')} 856w" sizes="90vw" width="640" height="800" alt="A man in a cap breathing in, eyes closed, wearing a black PureFlow Pro nasal strip" loading="lazy" decoding="async">
          </picture>
        </div>
        <div class="cfeat__body">
          <p class="t-eyebrow cfeat__eyebrow">During Exercise</p>
          <h2 class="cfeat__word" id="cfeat-h">Perform</h2>
          <p class="cfeat__line">Feel the Flow | Own the day</p>
          <div class="cfeat__buy">
            <div class="cfeat__meta">
              <a class="cfeat__link" ${linkAttrs(pro.live)}>${escapeHtml(pro.title)}${pro.href ? '' : LIVE_MARK}</a>
              <p class="cfeat__price">${priceHtml(pro)}</p>
            </div>
            ${quickAdd(pro, 'collection_feature_add', 'card__add cfeat__add')}
          </div>
        </div>
      </li>`;
}

export function render() {
  const cards = shopAll();
  const count = (g) => (g.handles ? cards.filter((c) => g.handles.includes(c.handle)).length : cards.length);
  return `
<section class="cgrid" data-section="collection-grid" aria-label="Products">
  <div class="cfilter" data-cfilter>
    <div class="container cfilter__in">
      <div class="cfilter__chips" role="group" aria-label="Filter products">
        <button class="chip cfilter__clear" type="button" data-clear data-track="collection_filter" data-track-value="clear" hidden>Clear <span aria-hidden="true">×</span></button>
        ${GROUPS.map((g, i) => `<button class="chip" type="button" data-group="${g.key}" aria-pressed="${i === 0}" data-track="collection_filter" data-track-value="group:${g.key}">${escapeHtml(g.label)} <span class="chip__n t-mono">${count(g)}</span></button>`).join('')}
        <button class="chip chip--toggle" type="button" data-stock aria-pressed="false" data-track="collection_filter" data-track-value="in-stock">In stock <span class="chip__n t-mono">${cards.filter((c) => c.available).length}</span></button>
      </div>
      <label class="cfilter__sort">
        <span aria-hidden="true">Sort<span class="cfilter__sortval" data-sortval>: Featured</span></span>
        <select aria-label="Sort by" data-sort data-track="collection_sort">${SORTS.map((s) => `<option value="${s.v}">${s.label}</option>`).join('')}</select>
      </label>
    </div>
  </div>
  <div class="container">
    ${trustStrip({ lines: TRUST, cls: 'trust--line cgrid__trust', label: 'Shipping, returns and payment' })}
    <p class="visually-hidden" role="status" data-status></p>
    <ul class="cards cgrid__list" role="list" data-reveal-group="70">
      ${cards.map((c, i) => storeCard(c, { track: 'collection_card_add', eager: i < 2, reveal: i > 3, headingLevel: 2,
        attrs: `data-i="${i}" data-type="${groupOf(c.handle)}" data-price="${c.price}" data-reviews="${c.reviews ?? -1}" style="order:${i * 2}"` })).join('')}
      <li class="cgrid__trustrow">${trustStrip({ lines: TRUST, cls: 'trust--line cgrid__trust', label: 'Shipping, returns and payment' })}</li>
      ${feature()}
      ${lineUp.render()}
    </ul>
    <p class="cgrid__desc">${escapeHtml(getCollection('frontpage')?.description_text || '')}</p>
    <p class="cgrid__empty" data-empty hidden>Nothing here in stock. <button class="link-arrow" type="button" data-clear>Show all 9</button></p>
  </div>
</section>`;
}

export function mount(el) {
  const list = el.querySelector('.cgrid__list');
  const cards = [...list.querySelectorAll('[data-card]')];
  const lu = list.querySelector('.lu');
  const feat = list.querySelector('[data-feature]');
  const chips = [...el.querySelectorAll('[data-group]')];
  const stockBtn = el.querySelector('[data-stock]');
  const sortSel = el.querySelector('[data-sort]');
  const clears = [...el.querySelectorAll('[data-clear]')];
  const status = el.querySelector('[data-status]');
  const empty = el.querySelector('[data-empty]');
  const rail = el.querySelector('[data-cfilter]');
  const state = { group: 'all', stock: false, sort: 'featured' };

  lineUp.mount(lu);

  const group = () => GROUPS.find((g) => g.key === state.group);
  const sorters = {
    featured: (a, b) => a.dataset.i - b.dataset.i,
    'price-asc': (a, b) => a.dataset.price - b.dataset.price || a.dataset.i - b.dataset.i,
    'price-desc': (a, b) => b.dataset.price - a.dataset.price || a.dataset.i - b.dataset.i,
    reviews: (a, b) => b.dataset.reviews - a.dataset.reviews || a.dataset.i - b.dataset.i,
  };

  const apply = () => {
    const g = group();
    const show = cards.filter((c) => (!g.handles || g.handles.includes(c.dataset.handle)) && (!state.stock || !c.classList.contains('is-sold')));
    const order = [...show].sort(sorters[state.sort]);
    const luOn = state.group === 'all' || state.group === 'strips';
    flipReflow([...cards, lu, feat], () => {
      cards.forEach((c) => { c.hidden = !show.includes(c); });
      order.forEach((c, i) => { c.style.order = String(i * 2); });
      lu.hidden = !luOn;
      feat.hidden = state.group !== 'all' || state.stock; // the Pro feature belongs to the full line-up only
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.group === state.group)));
      stockBtn.setAttribute('aria-pressed', String(state.stock));
      const dirty = state.group !== 'all' || state.stock || state.sort !== 'featured';
      clears[0].hidden = !dirty;
      empty.hidden = show.length > 0;
    }, { duration: 0.5, onComplete: () => ScrollTrigger.refresh() });
    status.textContent = `${show.length} product${show.length === 1 ? '' : 's'}${g.handles ? ` in ${g.label}` : ''}${state.stock ? ', in stock' : ''}`;
  };

  el.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-group]');
    if (chip) {
      if (state.group === chip.dataset.group) return;
      state.group = chip.dataset.group;
      return apply();
    }
    if (e.target.closest('[data-stock]')) { state.stock = !state.stock; return apply(); }
    if (e.target.closest('[data-clear]')) {
      Object.assign(state, { group: 'all', stock: false, sort: 'featured' });
      sortSel.value = 'featured';
      showSort();
      return apply();
    }
    // Recently viewed (C9): a tap on a product link is a view.
    const link = e.target.closest('.card__link, .lu__name, .cfeat__link');
    if (link) noteViewed(link.closest('[data-handle]')?.dataset.handle || (link.dataset.unbuilt || link.getAttribute('href') || '').match(/products\/([\w-]+)/)?.[1]);
  });
  const sortVal = el.querySelector('[data-sortval]');
  const showSort = () => { sortVal.textContent = `: ${sortSel.selectedOptions[0]?.textContent || ''}`; };
  sortSel.addEventListener('change', () => { state.sort = sortSel.value; showSort(); apply(); });

  // Sticky chip rail: stuck under the header; it rides up when the header hides (transform only).
  if ('IntersectionObserver' in window) {
    const sentinel = document.createElement('div');
    sentinel.className = 'cfilter__sentinel';
    sentinel.setAttribute('aria-hidden', 'true');
    rail.before(sentinel);
    let stuck = null;
    const hh = document.getElementById('header-root')?.offsetHeight || 100; // the rail sticks at top: var(--header-h)
    new IntersectionObserver(([e]) => {
      const s = !e.isIntersecting && e.boundingClientRect.top < hh;
      if (s !== stuck) { stuck = s; rail.classList.toggle('is-stuck', s); }
    }, { rootMargin: `-${hh + 1}px 0px 0px 0px` }).observe(sentinel);
  }

  // Cross-document view transition: the tapped card's image becomes the product page's first gallery tile.
  let tapped = null;
  list.addEventListener('pointerdown', (e) => { tapped = e.target.closest('[data-card]'); }, { passive: true });
  addEventListener('pageswap', (e) => {
    if (!e.viewTransition || !tapped || !/\/products\//.test(e.activation?.entry?.url || '')) return;
    const media = tapped.querySelector('.card__media');
    media.style.viewTransitionName = 'pdp-hero';
    e.viewTransition.finished.catch(() => {}).finally(() => { media.style.viewTransitionName = ''; });
  });
}

