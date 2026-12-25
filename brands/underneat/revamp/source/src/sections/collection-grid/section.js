// Shopify port: sections/main-collection-product-grid.liquid (+ snippets/outfit-chips.liquid, snippets/facets.liquid,
// snippets/card-product.liquid). Outfit chips map to product metafields / tags; filters map to Shopify storefront
// filtering (tags, options, price, product type); sort maps to collection sort_by.
// Collection §5 rows 4–6 and signature §4.5 "Shop by outfit":
//  - Outfit chips: lists from lib/curation.js OUTFITS (each cites its sentence in collections__shapewear.md). The
//    line under the chips is the verbatim sentence for the chosen outfit. Choosing a chip reflows the grid with
//    GSAP Flip (<= 600 ms). Reduced motion: the grid changes instantly.
//  - Filters: Need, Style, Compression, Size, Colour, Price, Fabric (DESIGN-DIRECTION §5 row 5). Desktop: sticky
//    sidebar. Phone (< 1024 px): a bottom sheet (<dialog>) opened from a thumb-reachable "Filter" button.
//  - Grid: the 21 styles (23 listings minus the two colour-split duplicates and ₹0 items), card data from
//    lib/curation.js cardData(); compression meter only where tagged (§4.6), Airflow+ tag only where tagged.
//    First photo <handle>-1.webp, second photo on desktop hover. Sold-out state is live data, not shown.
import { productsIn, formatPrice, escapeHtml } from '../../lib/data.js';
import { DUPLICATES, OUTFITS, compressionOf, isAirflow, colours, swatchColour, SIZE_ORDER, splitSizes } from '../../lib/curation.js';
import { productCard, primeCardImages } from '../../lib/card.js';
import { gsap, Flip, ScrollTrigger, prefersReduced, crossfade, meterFill, stopScroll, startScroll, smoothScrollTo } from '../../lib/motion.js';

/* ---------- Data ---------- */
const ITEMS = productsIn('shapewear').filter((p) => !DUPLICATES.includes(p.handle) && p.price_min > 0);

// First and hover photo per product (index in the file name). Chosen by looking at each product's photos: on-body,
// one model, no text call-outs, face not cropped. Defaults: first 1, hover 2. The -1 photos of these three crop a
// second model through the face or arm at the frame edge (already 3:4, so object-position can't fix it).
const PHOTO = { 'mid-thigh-bodysuit': 2, 'brief-bodysuit': 2, 'short-sleeve-shapwear': 3 };
const HOVER = {
  'high-waist-tummy-tucker-shorts': 3, 'high-waist-brief': 3, 'sculpt-fit-padded-shorts': 3,
  'mid-thigh-bodysuit': 4, 'brief-bodysuit': 7, 'short-sleeve-shapwear': 5,
};

// Nine to Nine cue on the outfit chips (our UI labels, not brand claims): Everyday is the 9 AM outfit, the occasion
// outfits are 9 PM. Choosing a 9 PM chip turns this section to the evening scheme (data-scheme on the section;
// background crossfades over --t-base, instant under reduced motion).
const TIME = { everyday: '9 AM', saree: '9 PM', bodycon: '9 PM', lowback: '9 PM' };

// Verbatim sentences from source/content/collections__shapewear.md, shown under the chips for the chosen outfit.
const OUTFIT_LINE = {
  '': 'Think of this as a build-your-own shapewear closet, where sarees, kurtis, jeans, dresses, office wear, and weekend fits all find their match.',
  everyday: 'For everyday smoothing, High-Waist Briefs, High-Waist Tummy Tucker Shorts, and Mid-Waist Butt Lifting Shorts are easy staples that quietly deliver the benefits of high-waisted shapewear without stiffness.',
  saree: 'For sarees, Saree Shapewear keeps pleats neat and drapes polished, while the Strapless Butt Lifting Bodysuit works underneath for smooth, all-over support with no visible lines.',
  bodycon: 'Bodycon dresses and jumpsuits look their best with sculpted support.',
  lowback: 'Deep necklines finally feel wearable with the Open Bust Butt Lifting Bodysuit.',
};

// Need: solution-area tags in products.json (case varies: "Tummy", "waist", "HIP", "butt", "thigh").
const NEEDS = ['Tummy', 'Waist', 'Hip', 'Butt', 'Thigh'];
const needsOf = (p) => { const t = (p.tags || []).map((x) => x.toLowerCase()); return NEEDS.filter((n) => t.includes(n.toLowerCase())); };

// Style: from products.json `category` and titles. "Dress" = the one title containing "Dress" (category Bodysuit);
// "Saree shapewear" = the saree listing (category null); "Brief" = category Underwear (High Waist Brief, Cheeky Brief).
const STYLES = ['Bodysuit', 'Shorts', 'Brief', 'Saree shapewear', 'Dress'];
function styleOf(p) {
  if (/dress/i.test(p.title)) return 'Dress';
  if (/saree/i.test(p.title)) return 'Saree shapewear';
  if (p.category === 'Underwear') return 'Brief';
  if (p.category === 'Shorts') return 'Shorts';
  if (p.category === 'Bodysuit') return 'Bodysuit';
  return null;
}

// Compression: tags "Light compression" / "Medium compression" only (mapped in curation.compressionOf). Labels use the
// PDP scale words (Low · Mid · High, products__strapless-butt-lifting-bodysuit.md) so filter, card and legend agree.
// No product is tagged high.
const COMPRESSION = [{ key: 'low', label: 'Low' }, { key: 'mid', label: 'Mid' }];

// Size: option values split into single sizes ("M/L" -> M, L; "XL-XXL" -> XL, XXL) so one chip matches every cut.
// SIZE_ORDER and splitSizes live in lib/curation.js (the card's size range uses the same split).
const sizesOf = splitSizes;

// Colour: the collection's own filter list (source/content/collections__shapewear.md "Color Beige Black Brown Petal Pink Deep Red").
const COLOURS = ['Beige', 'Black', 'Brown', 'Petal Pink', 'Deep Red'];

const PRICE_MIN = Math.min(...ITEMS.map((p) => p.price_min));
const PRICE_MAX = Math.max(...ITEMS.map((p) => p.price_min));

const FACETS = new Map(ITEMS.map((p) => [p.handle, {
  need: needsOf(p), style: styleOf(p), compression: compressionOf(p), sizes: sizesOf(p),
  colours: colours(p), price: p.price_min, airflow: isAirflow(p),
}]));
const SIZES = SIZE_ORDER.filter((s) => ITEMS.some((p) => FACETS.get(p.handle).sizes.includes(s)));
const countWhere = (fn) => ITEMS.filter((p) => fn(FACETS.get(p.handle))).length;
const outfitHandles = (key) => (key ? OUTFITS.find((o) => o.key === key)?.handles || [] : null);
const outfitCount = (key) => { const hs = outfitHandles(key); return hs ? ITEMS.filter((p) => hs.includes(p.handle)).length : ITEMS.length; };

/* ---------- Markup ---------- */
const chipBox = (name, value, label, count, extra = '') => `
  <label class="fchip"><input type="checkbox" name="${name}" value="${escapeHtml(value)}"><span>${extra}${escapeHtml(label)}${count != null ? ` <span class="fchip__n t-count">${count}</span>` : ''}</span></label>`;

const group = (legend, body, id) => `
  <fieldset class="fgroup" id="fg-${id}">
    <legend class="fgroup__h">${legend}</legend>
    <div class="fgroup__opts">${body}</div>
  </fieldset>`;
// Secondary groups (Size, Colour, Price, Fabric) fold into <details> so the desktop sidebar fits without inner
// scrolling. Closed by default; opened by code when a shortcut or URL sets one of their filters.
const fold = (legend, body, id) => `
  <details class="fgroup fgroup--fold" id="fg-${id}">
    <summary class="fgroup__sum">${legend}<span class="fgroup__sel t-count" data-sel="${id}"></span></summary>
    <fieldset class="fgroup__set"><legend class="visually-hidden">${legend}</legend>
      <div class="fgroup__opts">${body}</div>
    </fieldset>
  </details>`;

function filtersHtml() {
  return [
    group('Need', NEEDS.map((n) => chipBox('need', n, n, countWhere((f) => f.need.includes(n)))).join(''), 'need'),
    group('Style', STYLES.map((s) => chipBox('style', s, s, countWhere((f) => f.style === s))).join(''), 'style'),
    group('Compression', COMPRESSION.map((c) => chipBox('compression', c.key, c.label, countWhere((f) => f.compression === c.key),
      `<span class="fchip__meter" data-level="${c.key}" aria-hidden="true"><i></i><i></i><i></i></span>`)).join(''), 'compression'),
    fold('Size', SIZES.map((s) => chipBox('size', s, s, null)).join(''), 'size'),
    fold('Colour', COLOURS.map((c) => chipBox('colour', c, c, countWhere((f) => f.colours.includes(c)),
      `<span class="fchip__sw" style="--sw:${swatchColour(c)}" aria-hidden="true"></span>`)).join(''), 'colour'),
    fold('Price', `
      <div class="fprice">
        <label class="fprice__label" for="fprice">Up to <output class="t-price" for="fprice" data-price-out>${formatPrice(PRICE_MAX)}</output></label>
        <input class="fprice__range" id="fprice" type="range" name="price" min="${PRICE_MIN}" max="${PRICE_MAX}" step="1" value="${PRICE_MAX}">
        <p class="fprice__ends t-count" aria-hidden="true"><span>${formatPrice(PRICE_MIN)}</span><span>${formatPrice(PRICE_MAX)}</span></p>
      </div>`, 'price'),
    fold('Fabric', chipBox('airflow', '1', 'Airflow+', countWhere((f) => f.airflow)), 'fabric'),
  ].join('');
}

// First 6 cards (three rows on phones, two on desktop) load eagerly at normal priority; the rest are lazy and
// primed 1500 px ahead by primeCardImages().
const cardItem = (p, i) => `
  <li class="cgrid__item" data-handle="${escapeHtml(p.handle)}">${productCard(p.handle, {
    photo: PHOTO[p.handle] || 1, hover: HOVER[p.handle] || 2, reveal: false, eager: i < 6, priority: 'auto',
    sizes: '(min-width: 1024px) 24vw, (min-width: 768px) 31vw, 46vw' })}</li>`;

export function render() {
  return `
<section class="cgrid-sec" aria-labelledby="outfit-h">
  <div class="container">
    <div class="outfits" data-reveal>
      <div class="outfits__head">
        <p class="t-eyebrow">Shop by outfit</p>
        <h2 class="outfits__h" id="outfit-h">What are you wearing it under?</h2>
      </div>
      <div class="outfits__chips" role="group" aria-label="Filter by outfit">
        <button class="chip outfit-chip" type="button" aria-pressed="true" data-outfit="">All <span class="t-count">${outfitCount('')}</span></button>
        ${OUTFITS.map((o) => `<button class="chip outfit-chip" type="button" aria-pressed="false" data-outfit="${o.key}">${TIME[o.key] ? `<span class="outfit-chip__time" data-time="${TIME[o.key] === '9 PM' ? 'pm' : 'am'}">${TIME[o.key]}<span aria-hidden="true"> ·</span></span> ` : ''}${escapeHtml(o.label)} <span class="t-count">${outfitCount(o.key)}</span></button>`).join('')}
      </div>
      <p class="outfits__line" data-outfit-line>${escapeHtml(OUTFIT_LINE[''])}</p>
    </div>

    <div class="cgrid__layout">
      <dialog class="cfilters" id="cfilters" aria-labelledby="cfilters-h" data-lenis-prevent>
        <form class="cfilters__form" data-filter-form>
          <div class="cfilters__head">
            <h2 class="cfilters__title" id="cfilters-h">Filter</h2>
            <button class="cfilters__close" type="button" data-filter-close aria-label="Close filters">×</button>
          </div>
          <div class="cfilters__body">${filtersHtml()}</div>
          <div class="cfilters__foot">
            <button class="btn btn--ghost btn--sm" type="button" data-filter-clear>Clear all</button>
            <button class="btn btn--solid btn--sm cfilters__show" type="button" data-filter-close data-show-n>Show ${ITEMS.length} pieces</button>
          </div>
        </form>
      </dialog>

      <div class="cgrid__main">
        <div class="cgrid__bar">
          <p class="cgrid__count t-count" aria-live="polite" data-count>Showing ${ITEMS.length} of ${ITEMS.length} pieces</p>
          <button class="cgrid__filter-btn" type="button" data-filter-open aria-haspopup="dialog" aria-controls="cfilters">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>
            Filter<span data-fab-n hidden></span>
          </button>
          <label class="cgrid__sort"><span class="visually-hidden">Sort by</span>
            <select name="sort" data-sort>
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
            </select>
          </label>
          <div class="cgrid__active" data-active></div>
        </div>
        <ul class="cgrid" role="list" data-grid>${ITEMS.map((p, i) => cardItem(p, i)).join('')}</ul>
        <div class="cgrid__empty" data-empty hidden>
          <p class="t-h4">No pieces match all of these filters.</p>
          <button class="btn btn--solid btn--sm" type="button" data-filter-clear-all>Clear filters</button>
        </div>
      </div>
    </div>
  </div>
  <button class="btn btn--solid cgrid__fab" type="button" data-filter-open data-fab aria-haspopup="dialog" aria-controls="cfilters">
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>
    Filter<span class="cgrid__fab-n" data-fab-n hidden></span>
  </button>
</section>`;
}

/* ---------- Behaviour ---------- */
export function mount(el) {
  const grid = el.querySelector('[data-grid]');
  const items = [...grid.children];
  const byHandle = new Map(items.map((li) => [li.dataset.handle, li]));
  const form = el.querySelector('[data-filter-form]');
  const dialog = el.querySelector('#cfilters');
  const chips = [...el.querySelectorAll('[data-outfit]')];
  const line = el.querySelector('[data-outfit-line]');
  const countEl = el.querySelector('[data-count]');
  const showN = el.querySelector('[data-show-n]');
  const activeEl = el.querySelector('[data-active]');
  const empty = el.querySelector('[data-empty]');
  const sortEl = el.querySelector('[data-sort]');
  const fab = el.querySelector('[data-fab]');
  const openers = [...el.querySelectorAll('[data-filter-open]')];
  const fabNs = [...el.querySelectorAll('[data-fab-n]')];
  let lastOpener = fab;
  const priceOut = el.querySelector('[data-price-out]');
  const desktop = matchMedia('(min-width: 1024px)');

  const state = { outfit: '', sort: 'featured' };
  const initial = new URLSearchParams(location.search).get('outfit');
  if (initial && OUTFITS.some((o) => o.key === initial)) state.outfit = initial;

  const read = () => {
    const fd = new FormData(form);
    return {
      need: fd.getAll('need'), style: fd.getAll('style'), compression: fd.getAll('compression'),
      size: fd.getAll('size'), colour: fd.getAll('colour'), airflow: fd.has('airflow'), price: Number(fd.get('price')),
    };
  };
  const any = (want, have) => !want.length || want.some((w) => have.includes(w));
  function matches(p, f) {
    const x = FACETS.get(p.handle);
    const hs = outfitHandles(state.outfit);
    return (!hs || hs.includes(p.handle))
      && any(f.need, x.need) && any(f.style, [x.style]) && any(f.compression, [x.compression])
      && any(f.size, x.sizes) && any(f.colour, x.colours) && (!f.airflow || x.airflow) && x.price <= f.price;
  }
  function ordered(list) {
    if (state.sort === 'price-asc') return [...list].sort((a, b) => a.price_min - b.price_min);
    if (state.sort === 'price-desc') return [...list].sort((a, b) => b.price_min - a.price_min);
    return list;
  }

  /** Visible pills for each active filter (not the outfit, which has its own chips). */
  function renderActive(f) {
    const pills = [
      ...f.need.map((v) => ['need', v, v]), ...f.style.map((v) => ['style', v, v]),
      ...f.compression.map((v) => ['compression', v, `${COMPRESSION.find((c) => c.key === v).label} compression`]),
      ...f.size.map((v) => ['size', v, `Size ${v}`]), ...f.colour.map((v) => ['colour', v, v]),
      ...(f.airflow ? [['airflow', '1', 'Airflow+']] : []),
      ...(f.price < PRICE_MAX ? [['price', '', `Up to ${formatPrice(f.price)}`]] : []),
    ];
    activeEl.innerHTML = pills.map(([n, v, l]) =>
      `<button class="apill" type="button" data-remove="${n}" data-value="${escapeHtml(v)}">${escapeHtml(l)}<span aria-hidden="true"> ×</span><span class="visually-hidden">, remove filter</span></button>`).join('')
      + (pills.length > 1 ? '<button class="apill apill--clear" type="button" data-filter-clear>Clear all</button>' : '');
    fabNs.forEach((n) => { n.hidden = !pills.length; n.textContent = pills.length ? ` · ${pills.length}` : ''; });
    // Show a count on each folded group that has a selection, and keep such groups open.
    const sel = { size: f.size.length, colour: f.colour.length, price: f.price < PRICE_MAX ? 1 : 0, fabric: f.airflow ? 1 : 0 };
    for (const [k, n] of Object.entries(sel)) {
      const out = form.querySelector(`[data-sel="${k}"]`);
      if (out) out.textContent = n ? ` · ${n}` : '';
      if (n) form.querySelector(`#fg-${k}`).open = true;
    }
    return pills.length;
  }

  let introDone = false;
  let batch = [];
  function apply({ animate = true } = {}) {
    const f = read();
    const visible = ordered(ITEMS.filter((p) => matches(p, f)));
    const show = new Set(visible.map((p) => p.handle));
    const mutate = () => {
      for (const p of visible) grid.append(byHandle.get(p.handle));
      for (const li of items) { if (!show.has(li.dataset.handle)) { grid.append(li); li.hidden = true; } else li.hidden = false; }
      empty.hidden = visible.length > 0;
    };
    countEl.textContent = `Showing ${visible.length} of ${ITEMS.length} pieces`;
    showN.textContent = visible.length ? `Show ${visible.length} piece${visible.length === 1 ? '' : 's'}` : 'No matches';
    priceOut.textContent = formatPrice(f.price);
    renderActive(f);

    if (!animate || prefersReduced()) { mutate(); meterFill(grid); if (introDone || prefersReduced()) ScrollTrigger.refresh(); return; }
    if (!introDone) { introDone = true; batch.forEach((t) => t.kill()); gsap.set(items, { clearProps: 'opacity,transform' }); }
    // §4.5: Flip from the old layout to the new one. Leaving cards fade out where they were; arriving cards rise in.
    const h0 = grid.offsetHeight;
    const flipState = Flip.getState(items, { props: 'opacity' });
    mutate();
    const h1 = grid.offsetHeight;
    gsap.fromTo(grid, { height: h0 }, { height: h1, duration: 0.6, ease: 'power3.out', clearProps: 'height' });
    Flip.from(flipState, {
      duration: 0.6, ease: 'power3.out', absolute: true, scale: false, simple: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'transform' }),
      onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.3, ease: 'power1.out' }),
      onComplete: () => { meterFill(grid); ScrollTrigger.refresh(); },
    });
  }

  function setOutfit(key, { animate = true } = {}) {
    state.outfit = key;
    // 9 PM outfits: the section switches to the evening token set (CSS crossfades; reduced motion: instant).
    if (TIME[key] === '9 PM') el.dataset.scheme = 'evening'; else delete el.dataset.scheme;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.outfit === key)));
    const swap = () => { line.textContent = OUTFIT_LINE[key]; };
    animate ? crossfade(line, swap, { duration: 0.5 }) : swap();
    apply({ animate });
    const url = new URL(location.href);
    key ? url.searchParams.set('outfit', key) : url.searchParams.delete('outfit');
    history.replaceState(null, '', url);
  }

  chips.forEach((c) => c.addEventListener('click', () => { if (c.dataset.outfit !== state.outfit) setOutfit(c.dataset.outfit); }));
  form.addEventListener('input', (e) => {
    if (e.target.name === 'price') { priceOut.textContent = formatPrice(Number(e.target.value)); return; }
    apply();
  });
  // Price applies on release (so the grid doesn't reflow on every pixel of the drag).
  form.addEventListener('change', (e) => { if (e.target.name === 'price') apply(); });
  sortEl.addEventListener('change', () => { state.sort = sortEl.value; apply(); });

  const clearAll = () => {
    form.reset();
    if (state.outfit) setOutfit(''); else apply();
  };
  el.addEventListener('click', (e) => {
    const rm = e.target.closest('[data-remove]');
    if (rm) {
      const { remove: n, value: v } = rm.dataset;
      if (n === 'price') form.elements.price.value = PRICE_MAX;
      else form.querySelectorAll(`input[name="${n}"]`).forEach((i) => { if (i.value === v) i.checked = false; });
      apply();
      (activeEl.querySelector('.apill') || countEl).focus?.();
      return;
    }
    if (e.target.closest('[data-filter-clear], [data-filter-clear-all]')) clearAll();
  });

  /* Phone: bottom sheet. Desktop: the same <dialog> is shown as a static sidebar (CSS), never opened modally. */
  const close = () => { if (dialog.open) dialog.close(); };
  openers.forEach((b) => b.addEventListener('click', () => {
    if (desktop.matches) return;
    lastOpener = b; dialog.showModal(); stopScroll(); dialog.querySelector('input')?.focus({ preventScroll: true });
  }));
  dialog.addEventListener('click', (e) => { if (e.target === dialog || e.target.closest('[data-filter-close]')) close(); });
  dialog.addEventListener('close', () => { startScroll(); lastOpener.focus({ preventScroll: true }); });
  desktop.addEventListener('change', close);

  // Shortcuts from other sections (compression legend): set one filter, then bring the grid into view.
  window.addEventListener('collection:filter', (e) => {
    const { name, value } = e.detail || {};
    form.querySelectorAll(`input[name="${name}"]`).forEach((i) => { i.checked = i.value === value; });
    smoothScrollTo(el.querySelector('.cgrid__main'), { offset: -96 });
    setTimeout(() => apply(), prefersReduced() ? 0 : 450);
  });

  // The floating Filter button shows only while the grid is on screen and the static Filter pill has scrolled away
  // (phones; the grid now starts on the first screen, so the two must not show together).
  if ('IntersectionObserver' in window) {
    const seen = { grid: false, bar: true };
    const sync = () => fab.classList.toggle('is-on', seen.grid && !seen.bar);
    new IntersectionObserver(([e]) => { seen.grid = e.isIntersecting; sync(); }, { rootMargin: '0px 0px -30% 0px' })
      .observe(el.querySelector('.cgrid__main'));
    new IntersectionObserver(([e]) => { seen.bar = e.isIntersecting; sync(); })
      .observe(el.querySelector('.cgrid__bar'));
  }

  // Row reveal (one batch per row as it enters). Reduced motion: shown at once.
  if (!prefersReduced()) {
    gsap.set(items, { opacity: 0, y: 24 });
    batch = ScrollTrigger.batch(items, {
      start: 'top 92%', once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, clearProps: 'transform' }),
    });
  }

  // Phones/tablets: the bottom sheet scrolls, so every group starts open there.
  if (!desktop.matches) form.querySelectorAll('.fgroup--fold').forEach((d) => { d.open = true; });
  primeCardImages(grid);
  if (state.outfit) setOutfit(state.outfit, { animate: false }); else apply({ animate: false });
}
