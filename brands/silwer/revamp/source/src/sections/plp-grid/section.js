// Shopify port: sections/main-collection-product-grid.liquid (Search & Discovery filters as the sheet / rail: colour,
// size, availability, price; sort_by; the series heads from the product type metafield; snippets/card-product.liquid
// with quick add; snippets/trust-strip.liquid as a grid block after the first row; a "compare" promo block).
// Collection 2–4 (CRO C2, C3, C4, C5; first phone screen CRO-SPEC §5):
//   Sticky chips "All 5 · Active 3 · Ease 2" (cream, each series with its 14 px swatch; only the selected chip is
//   filled ink) + "Filter & sort" (phones: a bottom sheet behind a 48 px capsule; below 440 px it reads "Filter" with
//   its icon, "& sort" kept for screen readers, and the chips are 4 px slimmer a side, so the three chips and the word
//   fit whole down to 360 px; desktop: a side rail from Colour down, and Sort as one capsule select "Sort: Featured"
//   beside the count).
//   Filters: Sort (Featured, Price low–high, high–low, Rating; in the sheet on phones), Colour (5, one each), Size
//   UK / India 6–11 with the number of STYLES made in that size and in stock (products.json `available`; never a pair
//   or unit count), Price as two chips "₹4,299 · Ease (2)" / "₹5,499 · Active (3)" (the live filter's "₹0 – ₹5,499"
//   range is gone, C-4), In stock only, Clear all. Each option shows how many styles carry it (given the other
//   filters); every tap is tested before it is offered: an option whose toggle (ticking OR unticking) would leave no
//   style is greyed and disabled, so the grid never empties. Safety net: at 0 matches the grid says "No pair matches
//   these filters" with a visible Clear all (phones too). A ticked option that is held (unticking it would empty the
//   grid) is dashed, and its group says "Untick another filter first"; ticked options drop their count.
//   Phones: while a sheet filter is on, a slim cream line under the chips says what is showing and lets each filter go
//   in one tap: "Showing 3 of 5 · Size 11 × · Clear all" ("3 of 5" under 400 px; the tags wrap to a second row rather
//   than scroll out of sight) in the sticky bar, so it stays with the grid. The bar's count is visually hidden there
//   but stays the live region, so a screen reader hears every change. A series chip no style is left for (given the
//   other filters) is aria-disabled="true": greyed, and a tap neither filters nor sends an event.
//   The grid: the one card component (lib/card.js) grouped under series heads in the Featured view: Active (Ice Blue,
//   Ink Blue, Lime White), Ease (Castle Grey, Kohl Black, each saying which sizes are in stock). Phones: 2 columns, the
//   first two cards' name, price and rating inside 844 px; row 2 pairs Lime White with an "Active or Ease?" tile that
//   jumps to Side by Side. Desktop: 3 columns; the Ease row ends on an Ease series tile on ember (the same jump).
//   The trust row ("Free delivery 5–7 working days · 10-day returns, free pickup · COD +₹199", lib/brand.js) sits
//   after the first row of whatever is showing (CSS order; recomputed on every filter change). It is one button that
//   opens "Our promises" (the header's sheet), so "free pickup" is never read without its terms (serviceable pin codes).
//   ?series=active|ease (home hero, tiles, menu, bar) pre-filters: pages/collection.js head() marks <html data-plp>
//   before the first paint; mount() takes the state over. Every series link that points at this page filters in place
//   and scrolls to the grid instead of reloading.
// Motion: cards rise in view (data-reveal, every device); filter and sort changes reflow the grid with Flip (lib/motion
// flipReflow, 500 ms, power3.out; new cards fade up 16 px). Reduced motion: the grid changes at once.
// Events (design/MEASUREMENT.md): collection_filter (value "series:active", "colour:ink-blue", "size:8", "price:4299",
// "in-stock"; checkboxes add on: true / false, lib/track.js), collection_sort (sheet radios on phones, the select on
// desktop), collection_filters_open / _apply / _clear, collection_filter_remove (a tag on the phone line, "size:11"),
// collection_card_sizes / collection_card_add,
// collection_compare_jump, collection_notify, promise_open (value "collection_trust").
import { escapeHtml, formatPrice, img, linkAttrs } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { SERIES, all } from '../../lib/catalogue.js';
import { card } from '../../lib/card.js';
import { icon } from '../../lib/icons.js';
import { makeDialog } from '../../lib/dialog.js';
import { flipReflow, smoothScrollTo, prefersReduced } from '../../lib/motion.js';

const SORTS = [['featured', 'Featured'], ['price-asc', 'Price: low to high'], ['price-desc', 'Price: high to low'], ['rating', 'Rating']];
const GROUP_BASE = { active: 10, ease: 60 };
const colourKey = (x) => x.handle.replace(/^silwer-(active|ease)-/, '');
const sliders = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>';
/** "Free delivery 5–7 working days" → ["Free delivery", "5–7 working days"]; "10-day returns, free pickup" → […]. */
const split = (s) => { const m = s.match(/^(.*?)(?:,\s*|\s+(?=[+\d]))(.*)$/); return m ? [m[1], m[2]] : [s, '']; };
const trustIcons = ['truck', 'return', 'cash'];

function chip(v, label, count, extra = '') {
  const href = v === 'all' ? linkAttrs('/collections/all#shop') : linkAttrs(`/collections/all?series=${v}#shop`);
  const sw = v === 'all' ? '' : '<span class="plp-chip__sw" aria-hidden="true"></span>';
  return `<a class="chip plp-chip" ${href} data-plp-chip="${v}"${v === 'all' ? '' : ` data-series="${v}"`} aria-current="${v === 'all'}" data-track="collection_filter" data-track-value="series:${v}"${extra}>${sw}${label} <span class="num" data-n>${count}</span></a>`;
}
const caret = '<svg class="plp-sort__caret" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
/** Desktop: Sort as one capsule select in the chips bar ("Sort: Featured"); phones sort inside the sheet. */
const sortSelect = () => `<label class="plp-sort"><span class="plp-sort__k">Sort:</span><select class="plp-sort__sel" data-plp-sort data-track="collection_sort">${SORTS.map(([v, l]) => `<option value="${v}"${v === 'featured' ? ' selected' : ''}>${l}</option>`).join('')}</select>${caret}</label>`;

function opt(name, value, label, count, { swatch = '', type = 'checkbox', checked = false, track = 'collection_filter', trackValue } = {}) {
  return `<label class="plp-opt${swatch ? ' plp-opt--sw' : ''}"><input type="${type}" name="${name}" value="${escapeHtml(value)}"${checked ? ' checked' : ''} data-track="${track}" data-track-value="${escapeHtml(trackValue ?? `${name}:${value}`)}">${swatch}<span class="plp-opt__t">${label}</span>${count == null ? '' : `<span class="plp-opt__n num" data-n>${count}</span>`}</label>`;
}

/** Under a group whose ticked option is held (unticking it would empty the grid): what to do instead. */
const HELD = '<p class="plp-f__held" data-plp-held hidden>Untick another filter first</p>';

function filters(list) {
  const sizes = [...new Set(list.flatMap((x) => x.sizes.map((s) => s.size)))].sort((a, b) => a - b);
  const prices = [...new Set(list.map((x) => x.price))].sort((a, b) => a - b);
  const seriesOf = (p) => Object.values(SERIES).find((s) => s.price === p);
  const sw = (x) => `<span class="plp-opt__sw" data-series="${x.series.key}"><img src="${img(`${x.img}-480.webp`)}" width="480" height="600" alt="" loading="lazy" decoding="async"></span>`;
  return `<form class="plp-f" data-plp-form aria-label="Filter and sort the styles">
      <fieldset class="plp-f__g plp-f__g--sort"><legend class="plp-f__h">Sort</legend>
        <div class="plp-f__opts">${SORTS.map(([v, l]) => opt('sort', v, l, null, { type: 'radio', checked: v === 'featured', track: 'collection_sort', trackValue: v })).join('')}</div>
      </fieldset>
      <fieldset class="plp-f__g"><legend class="plp-f__h">Colour</legend>
        <div class="plp-f__opts plp-f__opts--col">${list.map((x) => opt('colour', colourKey(x), `${escapeHtml(x.colour)} <span class="plp-opt__s">${x.series.name}</span>`, 1, { swatch: sw(x) })).join('')}</div>
        ${HELD}
      </fieldset>
      <fieldset class="plp-f__g"><legend class="plp-f__h">Size (${escapeHtml(brand.sizeSystem)}) <span class="plp-f__hint"><span class="plp-f__dot" aria-hidden="true">· </span>styles in stock in this size</span></legend>
        <div class="plp-f__opts plp-f__opts--size">${sizes.map((s) => opt('size', s, `<span class="num">${s}</span>`, list.filter((x) => x.inStock.includes(s)).length)).join('')}</div>
        ${HELD}
      </fieldset>
      <fieldset class="plp-f__g"><legend class="plp-f__h">Price</legend>
        <div class="plp-f__opts">${prices.map((p) => opt('price', String(p), `<span class="num">${formatPrice(p)}</span> · ${seriesOf(p)?.name || ''}`, list.filter((x) => x.price === p).length)).join('')}</div>
        ${HELD}
      </fieldset>
      <fieldset class="plp-f__g"><legend class="plp-f__h">Availability</legend>
        <div class="plp-f__opts">${opt('stock', '1', 'In stock only', list.filter((x) => x.inStock.length).length, { trackValue: 'in-stock' })}</div>
        ${HELD}
      </fieldset>
    </form>`;
}

const seriesHead = (key) => {
  const s = SERIES[key];
  return `<li class="plp-sh" data-plp-head-row data-group="${key}" style="order:${GROUP_BASE[key]}">
      <h2 class="plp-sh__h" data-series="${key}">${s.name}</h2>
      <p class="plp-sh__m"><span class="plp-sh__line">${escapeHtml(s.line)} · </span>${escapeHtml(s.differentiator)} · <span class="num">${s.count}</span> colours</p>
    </li>`;
};

const item = (x, i, o) => `<li class="plp-item" data-plp-card data-group="${x.series.key}" data-colour="${colourKey(x)}" data-sizes="${x.inStock.join(' ')}" data-price="${x.price}" data-rating="${x.rating?.score || 0}" data-count="${x.rating?.count || 0}" data-o="${o}" style="order:${o}">
      ${card(x, { track: 'collection', h: 'h3', eager: i < 2, stock: true, sizes: '(min-width: 1024px) 24vw, (min-width: 768px) 30vw, 46vw' })}
    </li>`;

/** Phones: row 2 of Active pairs Lime White with this tile; it jumps to Side by Side. Series grounds as halves. */
const tilePhone = () => `<li class="plp-tile plp-tile--phone" data-plp-tile data-group="active" style="order:50">
      <a class="plp-tile__a" href="#side-by-side" data-plp-jump data-track="collection_compare_jump">
        <span class="plp-tile__half" data-series="active"><span class="plp-tile__s">${SERIES.active.name}</span><span class="plp-tile__f"><span class="num">310 g</span> (UK <span class="num">8</span>) · laces</span></span>
        <span class="plp-tile__q">Active or Ease? <span class="plp-tile__go">Compare <span class="arrow" aria-hidden="true">↓</span></span></span>
        <span class="plp-tile__half" data-series="ease"><span class="plp-tile__s">${SERIES.ease.name}</span><span class="plp-tile__f"><span class="num">240 g</span> (UK <span class="num">8</span>) · strap</span></span>
      </a>
    </li>`;
/** Desktop: the Ease row's third cell, an Ease series tile on ember with the same jump. */
const tileWide = () => `<li class="plp-tile plp-tile--wide" data-plp-tile data-group="ease" style="order:90">
      <a class="plp-tile__a" href="#side-by-side" data-plp-jump data-series="ease" data-track="collection_compare_jump">
        <span class="plp-tile__name">${SERIES.ease.name}</span>
        <span class="plp-tile__line">${escapeHtml(SERIES.ease.line)}</span>
        <span class="plp-tile__meta">${escapeHtml(SERIES.ease.closure)}</span>
        <span class="plp-tile__cta">Compare with Active <span class="arrow" aria-hidden="true">↓</span></span>
      </a>
    </li>`;

/** One button: the three facts, and a tap opens "Our promises" (header sheet: pickup for serviceable pin codes, COD terms). */
const trustRow = () => `<li class="plp-trust" data-plp-trust>
      <button class="plp-trust__l" type="button" data-promise-open aria-haspopup="dialog" aria-controls="promises" data-track="promise_open" data-track-value="collection_trust">
        ${brand.trustLine.map((t, i) => { const [a, b] = split(t); return `<span class="plp-trust__i"><span class="plp-trust__ic">${icon[trustIcons[i]]()}</span><span class="plp-trust__t">${escapeHtml(a)}<span class="plp-trust__d">${escapeHtml(b)}${i === 1 ? `<span class="plp-trust__more">${icon.chevron()}</span>` : ''}</span></span></span>`; }).join('\n        ')}
        <span class="visually-hidden"> · Our promises: full delivery, return and payment terms</span>
      </button>
    </li>`;

export function render() {
  const list = all();
  const n = list.length;
  const groups = ['active', 'ease'];
  let k = 0;
  const rows = groups.map((g) => {
    const xs = list.filter((x) => x.series.key === g);
    return [
      seriesHead(g),
      ...xs.map((x, i) => { const html = item(x, k, GROUP_BASE[g] + 10 * (i + 1)); k += 1; return html + (g === 'active' && i === 1 ? `\n    ${trustRow()}` : ''); }),
      g === 'active' ? tilePhone() : tileWide(),
    ].join('\n    ');
  }).join('\n    ');

  return `<section class="plp-shop" id="shop" aria-labelledby="plp-shop-h">
  <h2 class="visually-hidden" id="plp-shop-h">All ${n} styles</h2>
  <div class="plp-bar" data-plp-bar>
    <div class="container plp-bar__in">
      <nav class="plp-bar__chips" aria-label="Series">
        ${chip('all', 'All', n)}
        ${chip('active', SERIES.active.name, SERIES.active.count)}
        ${chip('ease', SERIES.ease.name, SERIES.ease.count)}
      </nav>
      <button class="plp-bar__btn" type="button" data-plp-open aria-haspopup="dialog" aria-controls="plp-filters" data-track="collection_filters_open">${sliders}<span class="plp-bar__lbl">Filter<span class="plp-bar__lbl2"> &amp; sort</span></span><span class="plp-bar__badge num" data-plp-badge hidden></span></button>
      <p class="plp-bar__count" data-plp-count role="status" aria-live="polite"><span class="num">${n}</span> styles</p>
      <button class="plp-bar__clear" type="button" data-plp-clear data-track="collection_filters_clear" hidden>Clear all</button>
      ${sortSelect()}
    </div>
    <div class="plp-on" data-plp-on hidden>
      <div class="container plp-on__in">
        <span class="plp-on__n" data-plp-on-n></span>
        <span class="plp-on__tags" data-plp-on-tags></span>
        <button class="plp-on__clear" type="button" data-plp-clear data-track="collection_filters_clear">Clear all</button>
      </div>
    </div>
  </div>
  <div class="container plp-body">
    <div class="sheet plp-sheet" id="plp-filters" role="dialog" aria-modal="true" aria-labelledby="plp-f-h" hidden>
      <div class="sheet__scrim" data-dialog-close></div>
      <div class="sheet__panel">
        <div class="sheet__top">
          <p class="sheet__h" id="plp-f-h">Filter and sort</p>
          <button class="icon-btn" type="button" data-dialog-close>${icon.close()}<span class="visually-hidden">Close filters</span></button>
        </div>
        ${filters(list)}
        <div class="plp-f__foot">
          <button class="btn btn--ghost" type="button" data-plp-clear data-track="collection_filters_clear">Clear all</button>
          <button class="btn btn--ink" type="button" data-plp-apply data-track="collection_filters_apply">Show <span class="num" data-plp-show>${n}</span> <span data-plp-word>styles</span></button>
        </div>
      </div>
    </div>
    <div class="plp-main">
      <div class="plp-empty" data-plp-empty hidden>
        <p class="plp-empty__t">No pair matches these filters.</p>
        <button class="btn btn--ghost" type="button" data-plp-clear data-track="collection_filters_clear">Clear all</button>
      </div>
      <ul class="plp-grid" role="list" data-plp-grid>
    ${rows}
      </ul>
      <p class="plp-soon">Coming soon: ${brand.comingSoon.map(escapeHtml).join(' · ')} <button class="plp-soon__b" type="button" data-toast="Notify me is not part of this concept preview" data-track="collection_notify">Notify me</button></p>
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------------------------------------------ behaviour */
export function mount(el) {
  const html = document.documentElement;
  const grid = el.querySelector('[data-plp-grid]');
  const form = el.querySelector('[data-plp-form]');
  const sheet = el.querySelector('#plp-filters');
  const trust = el.querySelector('[data-plp-trust]');
  const chips = [...el.querySelectorAll('[data-plp-chip]')];
  const heads = [...grid.querySelectorAll('[data-plp-head-row]')];
  const tiles = [...grid.querySelectorAll('[data-plp-tile]')];
  const items = [...grid.querySelectorAll('[data-plp-card]')].map((li) => ({
    li, group: li.dataset.group, colour: li.dataset.colour, sizes: li.dataset.sizes.split(' ').filter(Boolean),
    price: li.dataset.price, rating: Number(li.dataset.rating), count: Number(li.dataset.count), o: Number(li.dataset.o),
  }));
  const total = items.length;
  const wideMq = matchMedia('(min-width: 1024px)');

  const fromUrl = () => { const v = new URLSearchParams(location.search).get('series'); return v === 'active' || v === 'ease' ? v : 'all'; };
  const S = { series: html.dataset.plp || fromUrl(), colour: new Set(), size: new Set(), price: new Set(), stock: false, sort: 'featured' };

  /** Does an item pass a filter state? Within a group the ticks are OR (Ink Blue or Ice Blue); across groups AND. */
  const pass = (it, s) => (s.series === 'all' || it.group === s.series)
    && (!s.colour.size || s.colour.has(it.colour))
    && (!s.size.size || [...s.size].some((z) => it.sizes.includes(z)))
    && (!s.price.size || s.price.has(it.price))
    && (!s.stock || it.sizes.length > 0);
  const match = (it) => pass(it, S);
  const EMPTY = { series: 'all', colour: new Set(), size: new Set(), price: new Set(), stock: false };
  /** How many styles carry an option, given every OTHER filter (the number shown beside it). */
  const countIf = (except, test) => items.filter((it) => pass(it, { ...S, [except]: EMPTY[except] }) && test(it)).length;
  /** How many styles the grid would show after this tap (ticking or unticking): 0 means the tap is disabled. */
  const afterToggle = (name, value) => {
    const T = { ...S, colour: new Set(S.colour), size: new Set(S.size), price: new Set(S.price) };
    if (name === 'stock') T.stock = !S.stock; else if (T[name].has(value)) T[name].delete(value); else T[name].add(value);
    return items.filter((it) => pass(it, T)).length;
  };
  const sortSel = el.querySelector('[data-plp-sort]');
  const empty = el.querySelector('[data-plp-empty]');
  const sorters = {
    'price-asc': (a, b) => a.price - b.price || a.o - b.o,
    'price-desc': (a, b) => b.price - a.price || a.o - b.o,
    rating: (a, b) => b.rating - a.rating || b.count - a.count || a.o - b.o,
  };

  /** The trust row goes after the first row of what is showing (heads span a full row and end a row). */
  const placeTrust = () => {
    const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length || 2;
    const flow = [...grid.children].filter((c) => c !== trust && !c.hidden && getComputedStyle(c).display !== 'none')
      .map((c) => ({ c, o: Number(c.style.order) || 0 })).sort((a, b) => a.o - b.o);
    let last = null, n = 0;
    for (const f of flow) {
      const isHead = f.c.hasAttribute('data-plp-head-row');
      if (isHead) { if (n) break; continue; }
      last = f; n += 1;
      if (n >= cols) break;
    }
    const o = String(last ? last.o + 5 : 35);
    if (trust.style.order !== o) trust.style.order = o;
  };

  const paintControls = () => {
    const vis = items.filter((it) => match(it)).length;
    chips.forEach((c) => {
      const v = c.dataset.plpChip;
      const n = countIf('series', (it) => v === 'all' || it.group === v);
      c.querySelector('[data-n]').textContent = n;
      c.setAttribute('aria-current', String(S.series === v));
      // aria-disabled="true" (an empty value reads as not disabled, and lib/track.js would still send the tap); removed
      // when the chip is live again. CSS styles [aria-disabled]
      const off = !n && S.series !== v;
      if ((c.getAttribute('aria-disabled') === 'true') !== off) { if (off) c.setAttribute('aria-disabled', 'true'); else c.removeAttribute('aria-disabled'); }
    });
    form.querySelectorAll('input').forEach((inp) => {
      const { name, value } = inp;
      if (name === 'sort') { inp.checked = S.sort === value; return; }
      const n = name === 'colour' ? countIf('colour', (it) => it.colour === value)
        : name === 'size' ? countIf('size', (it) => it.sizes.includes(value))
        : name === 'price' ? countIf('price', (it) => it.price === value)
        : countIf('stock', (it) => it.sizes.length > 0);
      const on = name === 'stock' ? S.stock : S[name].has(value);
      inp.checked = on;
      // Greyed before the tap: an unticked option no style carries, or ANY tap (unticking included) that would leave 0
      const dead = (!on && !n) || afterToggle(name, value) === 0;
      inp.disabled = dead;
      const o = inp.closest('.plp-opt');
      o.classList.toggle('is-off', dead && !on); // struck: nothing to add
      o.classList.toggle('is-held', dead && on); // ticked and held: unticking it would empty the grid (untick another first)
      const out = o.querySelector('[data-n]');
      if (out && out.textContent !== String(n)) out.textContent = n;
    });
    form.querySelectorAll('[data-plp-held]').forEach((p) => { const h = !p.closest('fieldset').querySelector('.plp-opt.is-held'); if (p.hidden !== h) p.hidden = h; });
    paintOn(vis);
    if (sortSel && sortSel.value !== S.sort) sortSel.value = S.sort;
    const active = S.colour.size + S.size.size + S.price.size + (S.stock ? 1 : 0) + (S.sort !== 'featured' ? 1 : 0);
    const badge = el.querySelector('[data-plp-badge]');
    badge.textContent = active; badge.hidden = !active;
    el.querySelector('[data-plp-show]').textContent = vis;
    el.querySelector('[data-plp-word]').textContent = vis === 1 ? 'style' : 'styles';
    el.querySelector('[data-plp-count]').innerHTML = vis === total ? `<span class="num">${total}</span> styles` : `Showing <span class="num">${vis}</span> of <span class="num">${total}</span> styles`;
    el.querySelectorAll('[data-plp-clear]').forEach((b) => { if (b.closest('.plp-bar__in')) b.hidden = !active && S.series === 'all'; });
  };

  /** Phones: "Showing 3 of 5 · Size 11 × · Ink Blue × · Clear all" while a sheet filter is on (written on change only). */
  const on = el.querySelector('[data-plp-on]');
  const onN = el.querySelector('[data-plp-on-n]');
  const onTags = el.querySelector('[data-plp-on-tags]');
  const tagLabel = (name, value) => {
    if (name === 'size') return `Size <span class="num">${escapeHtml(value)}</span>`;
    if (name === 'price') return `<span class="num">${formatPrice(Number(value))}</span>`;
    if (name === 'stock') return 'In stock';
    const inp = form.querySelector(`input[name="colour"][value="${CSS.escape(value)}"]`);
    return escapeHtml(inp?.closest('.plp-opt').querySelector('.plp-opt__t').firstChild.textContent.trim() || value);
  };
  let onKey = '';
  function paintOn(vis) {
    const tags = [...['colour', 'size', 'price'].flatMap((n) => [...S[n]].map((v) => [n, v])), ...(S.stock ? [['stock', '1']] : [])];
    const key = `${vis}|${tags.join(';')}`;
    if (key === onKey) return;
    onKey = key;
    on.hidden = !tags.length;
    if (!tags.length) return;
    onN.innerHTML = `<span class="plp-on__w">Showing </span><span class="num">${vis}</span> of <span class="num">${total}</span>`;
    // a held filter (removing it would empty the grid) is shown but not removable, as in the sheet
    onTags.innerHTML = tags.map(([n, v]) => {
      const held = afterToggle(n, n === 'stock' ? '1' : v) === 0;
      return `<button class="plp-on__tag" type="button" data-plp-off="${n}" data-v="${escapeHtml(v)}" data-track="collection_filter_remove" data-track-value="${n === 'stock' ? 'in-stock' : `${n}:${escapeHtml(v)}`}"${held ? ' disabled' : ''}><span class="plp-on__pill">${tagLabel(n, v)}${held ? '<span class="visually-hidden">, held: untick another filter first</span>' : ' <span aria-hidden="true">×</span><span class="visually-hidden">, remove this filter</span>'}</span></button>`;
    }).join('');
  }

  const layout = () => {
    const featured = S.sort === 'featured';
    const vis = new Set(items.filter((it) => match(it)));
    items.forEach((it) => { it.li.hidden = !vis.has(it); });
    heads.concat(tiles).forEach((h) => { h.hidden = !featured || !items.some((it) => vis.has(it) && it.group === h.dataset.group); });
    const first = heads.find((h) => !h.hidden); // the first visible series head has no rule above it
    heads.forEach((h) => { if (h.classList.contains('is-first') !== (h === first)) h.classList.toggle('is-first', h === first); });
    if (featured) items.forEach((it) => { it.li.style.order = it.o; });
    else [...vis].sort(sorters[S.sort]).forEach((it, i) => { it.li.style.order = 200 + i * 10; });
    html.removeAttribute('data-plp'); // the pre-paint state is now owned here
    // Safety net (no tap should reach it): an empty grid always says so and offers Clear all, phones included
    if (empty.hidden !== (vis.size > 0)) empty.hidden = vis.size > 0;
    placeTrust();
  };

  const syncUrl = () => {
    const u = new URL(location.href);
    if (S.series === 'all') u.searchParams.delete('series'); else u.searchParams.set('series', S.series);
    u.hash = '';
    if (u.href !== location.href) history.replaceState(history.state, '', u.href);
  };

  const apply = ({ animate = true } = {}) => {
    paintControls();
    if (animate && !prefersReduced()) flipReflow([...grid.children], layout, { duration: 0.5 });
    else layout();
    syncUrl();
  };

  // Chips: filter in place (links keep working without JS: they reload with ?series=)
  chips.forEach((c) => c.addEventListener('click', (e) => {
    e.preventDefault();
    if (c.getAttribute('aria-disabled') === 'true' || S.series === c.dataset.plpChip) return;
    S.series = c.dataset.plpChip;
    apply();
  }));

  // Filters: every change applies at once (the grid reflows behind the sheet on phones)
  form.addEventListener('change', (e) => {
    const inp = e.target;
    if (inp.name === 'sort') S.sort = inp.value;
    else if (inp.name === 'stock') S.stock = inp.checked;
    else if (S[inp.name]) S[inp.name][inp.checked ? 'add' : 'delete'](inp.value);
    apply();
  });
  form.addEventListener('submit', (e) => e.preventDefault());
  // Desktop: the Sort select in the chips bar (the sheet's radios are hidden from 1024 px)
  sortSel?.addEventListener('change', () => { S.sort = sortSel.value; apply(); });
  const clear = () => {
    S.series = 'all'; S.colour.clear(); S.size.clear(); S.price.clear(); S.stock = false; S.sort = 'featured';
    apply();
  };
  el.querySelectorAll('[data-plp-clear]').forEach((b) => b.addEventListener('click', clear));
  onTags.addEventListener('click', (e) => {
    const b = e.target.closest('[data-plp-off]');
    if (!b) return;
    const n = b.dataset.plpOff;
    if (n === 'stock') S.stock = false; else S[n].delete(b.dataset.v);
    apply();
  });

  // Phones: the form is a bottom sheet; from 1024 px it is the side rail (no dialog)
  const dlg = makeDialog(sheet, { initialFocus: () => sheet.querySelector('.sheet__top [data-dialog-close]') });
  el.querySelector('[data-plp-open]').addEventListener('click', (e) => dlg.open(e.currentTarget));
  el.querySelector('[data-plp-apply]').addEventListener('click', () => {
    dlg.close({ returnFocus: false });
    if (el.getBoundingClientRect().top < 0) smoothScrollTo(el, { offset: 0 });
    el.querySelector('[data-plp-open]').focus({ preventScroll: true });
  });
  const setMode = () => {
    if (wideMq.matches) {
      if (dlg.isOpen()) dlg.close({ returnFocus: false });
      sheet.hidden = false;
      ['role', 'aria-modal', 'aria-labelledby'].forEach((a) => sheet.removeAttribute(a));
      sheet.setAttribute('aria-label', 'Filter and sort');
    } else {
      if (!dlg.isOpen()) sheet.hidden = true;
      sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-labelledby', 'plp-f-h');
      sheet.removeAttribute('aria-label');
    }
    placeTrust();
  };
  wideMq.addEventListener('change', setMode);
  let cols = 0, rz = 0;
  addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => {
    const c = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    if (c !== cols) { cols = c; placeTrust(); }
  }); }, { passive: true });

  // "Active or Ease?" tiles: a smooth jump to Side by Side
  el.querySelectorAll('[data-plp-jump]').forEach((a) => a.addEventListener('click', (e) => {
    const t = document.getElementById('side-by-side');
    if (!t) return;
    e.preventDefault();
    smoothScrollTo(t, { offset: -8 });
  }));

  // Every series link that points at this page (sticky bar, Side by Side, next step, the menu tiles) filters in place
  // and brings the grid into view, with the other filters cleared, instead of reloading the page. The grid lands under
  // the header (it shows on the way up), so the sticky chips are never covered.
  const toGrid = () => smoothScrollTo(el, { offset: -(document.querySelector('[data-site-header]')?.offsetHeight || 0) });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="series="]');
    if (!a || a.hasAttribute('data-plp-chip')) return;
    let u;
    try { u = new URL(a.href, location.href); } catch { return; }
    const v = u.searchParams.get('series');
    if (u.pathname !== location.pathname || (v !== 'active' && v !== 'ease')) return;
    e.preventDefault();
    const shop = a.closest('.shop-menu');
    if (shop) document.querySelector('[data-shop-toggle]')?.click(); // close the desktop Shop menu
    S.series = v; S.colour.clear(); S.size.clear(); S.price.clear(); S.stock = false; S.sort = 'featured';
    apply({ animate: false });
    toGrid();
  });

  setMode();
  apply({ animate: false });
  cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
}
