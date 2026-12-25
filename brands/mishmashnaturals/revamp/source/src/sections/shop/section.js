// Shopify port: sections/main-collection-product-grid.liquid (Search & Discovery filters in the sheet: product type, a
// "pieces" metafield, price ranges, availability; sort_by; snippets/card-product.liquid with quick add;
// snippets/trust-strip.liquid as a grid block after row 2; snippets/sticky-shop.liquid).
// Collection 2–4 (DESIGN-DIRECTION §5 Collection rows 2–4) · CRO C2, C3, C4, C5, S7 · first phone screen CRO-SPEC §5.
//   One wrapper (#shop) holds two sections, so the chip rail sticks only while the grid is on screen:
//   chips  Sticky rail under the header (it follows the header's hide / return: html.is-hdr-off, set by the header):
//          "Filters" + the chips All 31 · Makeup kits · Lips · Eyes · Cheeks · Body care · Name pouch (curated counts
//          from each product's contents, lib/data.js CATEGORIES; each with its rainbow dot). Chips are links
//          (?type=lips works with no JS) that filter in place once the page has mounted.
//   grid   "Showing 12 of 31 products" + Sort (a native select: Featured, Price low–high, high–low, Most reviewed,
//          Rating). The one card component (lib/card.js), 2 columns on phones, 3 from 768 px, 4 from 1024 px; Featured
//          leads with the kits, then single pieces, then body care (lib/collection.js FEATURED); no offer SKUs, no
//          sold-out items. The first 12, then "Show 19 more products". The trust strip (lib/shell.js, four stickers
//          from lib/brand.js) after row 2 of whatever is showing (CSS order, recomputed on every change). No policy line
//          under the grid (fix round 1: the trust strip covers it; the line sits by the ladder's and bundles' Adds).
//   Filters sheet (bottom sheet on phones, a left side sheet on desktop): Sort, Type, Pieces in the box (1–6), Price
//          (under ₹500 · ₹500–999 · ₹1,000–1,999 · ₹2,000+, from the real prices), Availability (all 31 are in stock;
//          sold-out items are not listed). Every option shows how many products carry it given the other filters,
//          and an option whose tap would leave nothing is greyed before the tap, so the grid never empties.
//   Sticky phone bar (S7): "Shop the 5-piece kit · ₹1,998" (Natural Radiance) once the first card row has left; it
//          steps aside over the next-step band's own button ([data-cta-pair]), the footer and any sheet.
// Deep links: ?type=lips (home tiles, the header's Shop menu, the footer) is applied before the first paint by
//   pages/collection.js head() (<html data-type>, CSS below), then owned here. Any ?type= link on this page filters in
//   place and brings the grid into view instead of reloading.
// Motion: cards rise in view ([data-reveal]); filter, sort and "show more" reflow the grid with Flip (flipReflow,
//   600 ms; new cards fade up 16 px). Same on phones. Reduced motion: the grid changes at once.
// Events (design/MEASUREMENT.md): collection_filter (chips and sheet: "type:lips", "pieces:2", "price:500"),
//   collection_sort, collection_filters_open / _apply / _clear, collection_filter_remove, collection_more,
//   collection_card_add (lib/card.js), collection_bar_shop, promise_open ("trust").
import { escapeHtml, formatPrice, linkAttrs, categoryPath, CATEGORIES, CURATED_COUNT, NR } from '../../lib/data.js';
import { card } from '../../lib/card.js';
import { trustStrip, shopBar } from '../../lib/shell.js';
import { icon } from '../../lib/icons.js';
import { makeDialog } from '../../lib/dialog.js';
import { mountBar } from '../../lib/sticky-bar.js';
import { FEATURED, FIRST, PRICE_BANDS, SORTS, factsOf } from '../../lib/collection.js';
import { flipReflow, smoothScrollTo, prefersReduced } from '../../lib/motion.js';

const TOTAL = CURATED_COUNT;
const sliders = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></svg>';
const tick = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg>';
const pieceLabel = (n) => `${n} ${n === 1 ? 'piece' : 'pieces'}`;
const word = (n) => (n === 1 ? 'product' : 'products');

function chip(key, label, count) {
  const href = key === 'all' ? linkAttrs('/collections/shop-all#shop') : linkAttrs(`${categoryPath(key)}#shop`);
  return `<a class="chip crail__chip" ${href} data-chip="${key}" aria-current="${key === 'all'}" data-track="collection_filter" data-track-value="type:${key}"><span class="crail__dot" aria-hidden="true"></span>${escapeHtml(label)} <span class="num chip__n" data-n>${count}</span></a>`;
}

function opt(name, value, label, count, { type = 'checkbox', checked = false, track = 'collection_filter', trackValue } = {}) {
  return `<label class="cf__opt"><input class="cf__in" type="${type}" name="${name}" value="${escapeHtml(value)}"${checked ? ' checked' : ''} data-track="${track}" data-track-value="${escapeHtml(trackValue ?? `${name}:${value}`)}"><span class="cf__t">${label}</span>${count == null ? '' : `<span class="cf__n num" data-n>${count}</span>`}</label>`;
}

function filters(facts) {
  const count = (test) => facts.filter(test).length;
  return `<form class="cf" data-form aria-label="Filter and sort the products">
      <fieldset class="cf__g"><legend class="cf__h">Sort</legend>
        <div class="cf__opts">${SORTS.map(([v, l]) => opt('sort', v, l, null, { type: 'radio', checked: v === 'featured', track: 'collection_sort', trackValue: v })).join('')}</div>
      </fieldset>
      <fieldset class="cf__g"><legend class="cf__h">Type</legend>
        <div class="cf__opts">${opt('type', 'all', 'All', TOTAL, { type: 'radio', checked: true, trackValue: 'type:all' })}${CATEGORIES.map((c) => opt('type', c.key, escapeHtml(c.label), c.count, { type: 'radio', trackValue: `type:${c.key}` })).join('')}</div>
      </fieldset>
      <fieldset class="cf__g"><legend class="cf__h">Pieces in the box</legend>
        <div class="cf__opts">${[1, 2, 3, 4, 5, 6].map((n) => opt('pieces', String(n), pieceLabel(n), count((f) => f.pieces === n))).join('')}</div>
        <p class="cf__hint">A kit with a name pouch counts its makeup pieces (“5 pieces + name pouch” is 5).</p>
      </fieldset>
      <fieldset class="cf__g"><legend class="cf__h">Price</legend>
        <div class="cf__opts">${PRICE_BANDS.map((b) => opt('band', b.key, escapeHtml(b.label), count((f) => f.band === b.key), { trackValue: `price:${b.key}` })).join('')}</div>
      </fieldset>
      <fieldset class="cf__g"><legend class="cf__h">Availability</legend>
        <p class="cf__stock"><span class="cf__tick">${tick}</span><span>In stock: all <span class="num">${TOTAL}</span> products listed here are available. Sold-out items are not listed.</span></p>
      </fieldset>
    </form>`;
}

export function render() {
  const facts = FEATURED.map((h) => ({ h, ...factsOf(h) }));
  const items = facts.map((f, i) => `<li class="cg__item${i >= FIRST ? ' is-more' : ''}" data-item data-h="${f.h}" data-cats="${f.cats.join(' ')}" data-pieces="${f.pieces}" data-band="${f.band}" data-price="${f.price}" data-rating="${f.rating}" data-count="${f.count}" data-f="${i}" style="order:${(i + 1) * 10}">
      ${card(f.h, { track: 'collection', h: 'h3', eager: i < 2, sizes: '(min-width: 1360px) 300px, (min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw' })}
    </li>${i === 3 ? `\n    <li class="cg__trust" data-trust>${trustStrip({ tone: 'canvas', label: 'Our promises' })}</li>` : ''}`).join('\n    ');
  const more = TOTAL - FIRST;
  return `<div class="shop" id="shop">
  <section class="crail" data-section="chips" aria-label="Filter the products">
    <div class="container crail__in">
      <button class="crail__btn" type="button" data-filters-open aria-haspopup="dialog" aria-controls="filters" data-track="collection_filters_open">${sliders}<span>Filters<span class="visually-hidden"> and sort</span></span><span class="crail__badge num" data-badge hidden></span></button>
      <nav class="crail__chips" aria-label="Product types" data-chips>
        ${chip('all', 'All', TOTAL)}
        ${CATEGORIES.map((c) => chip(c.key, c.label, c.count)).join('\n        ')}
      </nav>
    </div>
  </section>

  <section class="cgrid" data-section="grid" aria-labelledby="cgrid-h">
    <h2 class="visually-hidden" id="cgrid-h">All ${TOTAL} products</h2>
    <div class="container">
      <div class="cg__bar">
        <p class="cg__count" data-count role="status" aria-live="polite">Showing <span class="num">${FIRST}</span> of <span class="num">${TOTAL}</span> products</p>
        <label class="csort"><span class="csort__k">Sort</span><select class="csort__sel" data-sort data-track="collection_sort" aria-label="Sort the products">${SORTS.map(([v, l]) => `<option value="${v}"${v === 'featured' ? ' selected' : ''}>${l}</option>`).join('')}</select>${icon.down()}</label>
      </div>
      <div class="cg__on" data-on hidden>
        <span class="cg__tags" data-tags></span>
        <button class="cg__clear" type="button" data-clear data-track="collection_filters_clear">Clear all</button>
      </div>
      <ul class="cg" role="list" data-grid>
    ${items}
      </ul>
      <div class="cg__foot">
        <button class="btn btn--ghost cg__more" type="button" data-more data-track="collection_more"><span>Show <span class="num" data-more-n>${more}</span> more products</span></button>
      </div>
    </div>
  </section>

  <div class="sheet sheet--filters" id="filters" role="dialog" aria-modal="true" aria-labelledby="filters-h" hidden>
    <div class="sheet__scrim" data-dialog-close></div>
    <div class="sheet__panel">
      <span class="sheet__edge" aria-hidden="true"></span>
      <div class="sheet__top">
        <h2 class="sheet__h" id="filters-h">Filter and sort</h2>
        <button class="icon-btn" type="button" data-dialog-close>${icon.close()}<span class="visually-hidden">Close filters</span></button>
      </div>
      ${filters(facts)}
      <div class="cf__foot">
        <button class="btn btn--ghost" type="button" data-clear data-track="collection_filters_clear">Clear all</button>
        <button class="btn btn--solid" type="button" data-apply data-track="collection_filters_apply"><span>Show <span class="num" data-show>${TOTAL}</span> <span data-show-w>products</span></span></button>
      </div>
    </div>
  </div>

  ${shopBar({ page: 'collection', handle: NR, label: 'Shop the 5-piece kit', mode: 'link' })}
</div>`;
}

/* ------------------------------------------------------------------------------------------------------- behaviour */
const TYPES = new Set(['all', ...CATEGORIES.map((c) => c.key)]);
const LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.key, c.label]));
const BAND = Object.fromEntries(PRICE_BANDS.map((b) => [b.key, b.label]));

export function mount(el) {
  const html = document.documentElement;
  const grid = el.querySelector('[data-grid]');
  const form = el.querySelector('[data-form]');
  const sheet = el.querySelector('#filters');
  const trust = el.querySelector('[data-trust]');
  const chips = [...el.querySelectorAll('[data-chip]')];
  const railChips = el.querySelector('[data-chips]');
  const sortSel = el.querySelector('[data-sort]');
  const moreBtn = el.querySelector('[data-more]');
  const countEl = el.querySelector('[data-count]');
  const on = el.querySelector('[data-on]');
  const tagsEl = el.querySelector('[data-tags]');
  const badge = el.querySelector('[data-badge]');
  const gridSec = el.querySelector('.cgrid');
  const items = [...grid.querySelectorAll('[data-item]')].map((li) => ({
    li, h: li.dataset.h, cats: li.dataset.cats.split(' ').filter(Boolean), pieces: li.dataset.pieces, band: li.dataset.band,
    price: Number(li.dataset.price), rating: Number(li.dataset.rating), count: Number(li.dataset.count), f: Number(li.dataset.f),
  }));
  // The pre-paint classes (is-more) are replaced by `hidden` from here on.
  items.forEach((it) => it.li.classList.remove('is-more'));

  const fromUrl = () => { const v = new URLSearchParams(location.search).get('type'); return TYPES.has(v) ? v : 'all'; };
  const S = { type: html.dataset.type || fromUrl(), pieces: new Set(), band: new Set(), sort: 'featured', expanded: false };
  if (S.type !== 'all') S.expanded = true; // a deep link shows the whole type (as the pre-paint CSS did)

  const pass = (it, s) => (s.type === 'all' || it.cats.includes(s.type))
    && (!s.pieces.size || s.pieces.has(it.pieces))
    && (!s.band.size || s.band.has(it.band));
  const EMPTY = { type: 'all', pieces: new Set(), band: new Set() };
  const countIf = (except, test) => items.filter((it) => pass(it, { ...S, [except]: EMPTY[except] }) && test(it)).length;
  const afterToggle = (name, value) => {
    const T = { ...S, pieces: new Set(S.pieces), band: new Set(S.band) };
    if (T[name].has(value)) T[name].delete(value); else T[name].add(value);
    return items.filter((it) => pass(it, T)).length;
  };
  const sorters = {
    featured: (a, b) => a.f - b.f,
    'price-asc': (a, b) => a.price - b.price || a.f - b.f,
    'price-desc': (a, b) => b.price - a.price || a.f - b.f,
    reviews: (a, b) => b.count - a.count || a.f - b.f,
    rating: (a, b) => b.rating - a.rating || b.count - a.count || a.f - b.f,
  };
  const matching = () => items.filter((it) => pass(it, S)).sort(sorters[S.sort]);
  const cols = () => getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length || 2;

  /** The trust strip sits after row 2 of what is showing (or at the end when fewer rows show). */
  const placeTrust = () => {
    const shown = items.filter((it) => !it.li.hidden).length;
    const o = String(shown > cols() * 2 ? cols() * 2 * 10 + 5 : 9999);
    if (trust.style.order !== o) trust.style.order = o;
  };

  const layout = () => {
    const list = matching();
    const limit = S.expanded ? Infinity : FIRST;
    const rank = new Map(list.map((it, i) => [it, i]));
    items.forEach((it) => {
      const r = rank.get(it);
      const show = r != null && r < limit;
      const was = it.li.hidden;
      if (was === show) it.li.hidden = !show;
      if (show) {
        const o = String((r + 1) * 10);
        if (it.li.style.order !== o) it.li.style.order = o;
        // a card brought in by a filter or "show more" is faded in by Flip: it never waits for the scroll reveal
        if (was) it.li.querySelector('[data-reveal]')?.classList.add('is-in');
      }
    });
    html.removeAttribute('data-type'); // the pre-paint state is owned here from now on
    placeTrust();
  };

  const tagLabel = (name, v) => (name === 'pieces' ? pieceLabel(Number(v)) : name === 'band' ? escapeHtml(BAND[v]) : escapeHtml(LABEL[v] || v));
  const paintControls = () => {
    const list = matching();
    const vis = list.length;
    const shown = S.expanded ? vis : Math.min(vis, FIRST);
    // chips: counts given the sheet's filters; a chip nothing is left for is greyed (aria-disabled) and inert to taps
    chips.forEach((c) => {
      const v = c.dataset.chip;
      const n = countIf('type', (it) => v === 'all' || it.cats.includes(v));
      const out = c.querySelector('[data-n]');
      if (out.textContent !== String(n)) out.textContent = n;
      const cur = String(S.type === v);
      if (c.getAttribute('aria-current') !== cur) c.setAttribute('aria-current', cur);
      const off = !n && S.type !== v;
      if ((c.getAttribute('aria-disabled') === 'true') !== off) { if (off) c.setAttribute('aria-disabled', 'true'); else c.removeAttribute('aria-disabled'); }
    });
    form.querySelectorAll('input').forEach((inp) => {
      const { name, value } = inp;
      if (name === 'sort') { inp.checked = S.sort === value; return; }
      if (name === 'type') {
        const n = countIf('type', (it) => value === 'all' || it.cats.includes(value));
        inp.checked = S.type === value;
        inp.disabled = !n && !inp.checked;
        const out = inp.closest('.cf__opt').querySelector('[data-n]');
        if (out.textContent !== String(n)) out.textContent = n;
        inp.closest('.cf__opt').classList.toggle('is-off', inp.disabled);
        return;
      }
      const n = countIf(name, (it) => it[name] === value);
      const ticked = S[name].has(value);
      inp.checked = ticked;
      // greyed before the tap: an option nothing carries, or any tap (unticking too) that would leave nothing
      const dead = (!ticked && !n) || afterToggle(name, value) === 0;
      inp.disabled = dead;
      inp.closest('.cf__opt').classList.toggle('is-off', dead);
      const out = inp.closest('.cf__opt').querySelector('[data-n]');
      if (out && out.textContent !== String(n)) out.textContent = n;
    });
    if (sortSel.value !== S.sort) sortSel.value = S.sort;
    const active = S.pieces.size + S.band.size + (S.type !== 'all' ? 1 : 0);
    badge.textContent = active; badge.hidden = !active;
    el.querySelector('[data-show]').textContent = vis;
    el.querySelector('[data-show-w]').textContent = word(vis);
    const typeTxt = S.type === 'all' ? '' : ` · ${escapeHtml(LABEL[S.type])}`;
    countEl.innerHTML = shown < vis
      ? `Showing <span class="num">${shown}</span> of <span class="num">${vis}</span> ${word(vis)}${typeTxt}`
      : vis === TOTAL ? `All <span class="num">${TOTAL}</span> products` : `<span class="num">${vis}</span> of <span class="num">${TOTAL}</span> products${typeTxt}`;
    const rest = vis - shown;
    moreBtn.hidden = rest <= 0;
    el.querySelector('[data-more-n]').textContent = rest;
    // the "filters on" line: each sheet filter is one tap to remove (a held one, whose removal would empty the grid, is not)
    const tags = [...[...S.pieces].map((v) => ['pieces', v]), ...[...S.band].map((v) => ['band', v])];
    on.hidden = !tags.length;
    tagsEl.innerHTML = tags.map(([n, v]) => {
      const held = afterToggle(n, v) === 0;
      return `<button class="cg__tag" type="button" data-off="${n}" data-v="${escapeHtml(v)}" data-track="collection_filter_remove" data-track-value="${n === 'band' ? 'price' : n}:${escapeHtml(v)}"${held ? ' disabled' : ''}>${tagLabel(n, v)}${held ? '' : ' <span aria-hidden="true">×</span><span class="visually-hidden">, remove this filter</span>'}</button>`;
    }).join('');
    // last, once the Filters badge has its final width: the chosen chip is always in sight in the rail (a deep link to "Name pouch" starts scrolled to it)
    const curChip = chips.find((c) => c.dataset.chip === S.type);
    if (curChip && railChips) {
      // clear of the 28 px fade at the right edge; the rail scrolls sideways only (never the page)
      const r = curChip.getBoundingClientRect(), box = railChips.getBoundingClientRect();
      if (r.left < box.left + 4) railChips.scrollLeft -= box.left + 4 - r.left;
      else if (r.right > box.right - 36) railChips.scrollLeft += r.right - (box.right - 36);
    }
  };

  const syncUrl = () => {
    const u = new URL(location.href);
    if (S.type === 'all') u.searchParams.delete('type'); else u.searchParams.set('type', S.type);
    u.hash = '';
    if (u.href !== location.href) history.replaceState(history.state, '', u.href);
  };

  const apply = ({ animate = true } = {}) => {
    paintControls();
    if (animate && !prefersReduced()) flipReflow([...grid.children], layout, { duration: 0.6 });
    else layout();
    syncUrl();
  };
  // The grid comes into view below the header (it returns on the way up) and the sticky rail.
  const toGrid = () => {
    const hdr = document.querySelector('[data-site-header]')?.offsetHeight || 0;
    if (gridSec.getBoundingClientRect().top < hdr + 80) smoothScrollTo(el, { offset: -hdr - 2 });
  };

  // after a jump from elsewhere on the page, keyboard and screen-reader users land on the first card of the new view
  const focusFirst = () => matching()[0]?.li.querySelector('.card__link')?.focus({ preventScroll: true });

  chips.forEach((c) => c.addEventListener('click', (e) => {
    e.preventDefault();
    if (c.getAttribute('aria-disabled') === 'true' || S.type === c.dataset.chip) return;
    S.type = c.dataset.chip;
    apply();
    toGrid();
  }));
  form.addEventListener('change', (e) => {
    const inp = e.target;
    if (inp.name === 'sort') S.sort = inp.value;
    else if (inp.name === 'type') S.type = inp.value;
    else if (S[inp.name]) S[inp.name][inp.checked ? 'add' : 'delete'](inp.value);
    apply();
  });
  form.addEventListener('submit', (e) => e.preventDefault());
  sortSel.addEventListener('change', () => { S.sort = sortSel.value; apply(); });
  const clear = () => { S.type = 'all'; S.pieces.clear(); S.band.clear(); S.sort = 'featured'; apply(); };
  el.querySelectorAll('[data-clear]').forEach((b) => b.addEventListener('click', clear));
  tagsEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-off]');
    if (!b || b.disabled) return;
    S[b.dataset.off].delete(b.dataset.v);
    apply();
  });
  moreBtn.addEventListener('click', () => {
    const first = items.filter((it) => !it.li.hidden).length;
    S.expanded = true;
    apply();
    // keyboard and screen-reader users land on the first card that just appeared
    const next = matching()[first];
    next?.li.querySelector('.card__link')?.focus({ preventScroll: true });
  });

  // The Filters sheet: a bottom sheet on phones, a left side sheet on desktop (CSS); changes apply at once
  const dlg = makeDialog(sheet, { initialFocus: () => sheet.querySelector('.sheet__top [data-dialog-close]') });
  const opener = el.querySelector('[data-filters-open]');
  opener.addEventListener('click', () => dlg.open(opener));
  el.querySelector('[data-apply]').addEventListener('click', () => {
    dlg.close({ returnFocus: false });
    toGrid();
    opener.focus({ preventScroll: true });
  });

  // Other parts of the page ask for a filter (Block by Block's "See all 5 duos")
  addEventListener('collection:filter', (e) => {
    const d = e.detail || {};
    S.type = TYPES.has(d.type) ? d.type : 'all';
    S.pieces = new Set((d.pieces || []).map(String));
    S.band.clear(); S.sort = 'featured'; S.expanded = true;
    apply({ animate: false });
    toGrid();
    focusFirst();
  });

  // Every ?type= link that points at this page (the header's Shop menu, the phone menu, the footer, the next-step band)
  // filters in place and brings the grid into view instead of reloading.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="type="]');
    if (!a || a.hasAttribute('data-chip') || e.defaultPrevented) return;
    let u;
    try { u = new URL(a.href, location.href); } catch { return; }
    const v = u.searchParams.get('type');
    if (u.pathname !== location.pathname || !TYPES.has(v)) return;
    e.preventDefault();
    if (a.closest('.shop-menu')) document.querySelector('[data-shop-toggle]')?.click();
    S.type = v; S.pieces.clear(); S.band.clear(); S.sort = 'featured'; S.expanded = true;
    apply({ animate: false });
    toGrid();
    focusFirst();
  });

  let nCols = cols(), rz = 0;
  addEventListener('resize', () => {
    cancelAnimationFrame(rz);
    rz = requestAnimationFrame(() => { const c = cols(); if (c !== nCols) { nCols = c; placeTrust(); } });
  }, { passive: true });

  apply({ animate: false });

  // Sticky phone bar (S7): once the first row of cards has left the screen (whatever is showing first).
  const firstRow = { getBoundingClientRect: () => (items.find((it) => !it.li.hidden && Number(it.li.style.order) === 10)?.li || grid).getBoundingClientRect() };
  mountBar(el.querySelector('[data-sbar]'), firstRow);
}
