// Shopify port: sections/collection-filters.liquid + snippets/filter-sheet.liquid. Plan row `filters` (0.1 screen, ends by 329 px on a phone):
// area chips ordered by home count with counts (Downtown 23 first), a Filter button (sheet: bedrooms, sleeps at least, and the features
// the data supports, each with its count from products.json at build), Sort (availability = the live order, price, rating), Map, and the
// applied filters with "Clear all". The chips are links (?area=<slug>), so they work as plain links too; lib/stays.js holds the state.
// The Map opens the live site's map: it is not part of the preview, so the link is marked.
import { escapeHtml, LIVE_ORIGIN, linkAttrs, ext } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { stopScroll, startScroll, prefersReduced } from '../../lib/motion-core.js';
import { state, set, isDefault } from '../../lib/stays.js';

const chip = (a) => `<li><a class="chip chip--area" href="?area=${a.slug}" data-area="${a.slug}" data-track="collection_filter" data-track-value="area:${a.slug}"${a.on ? ' aria-current="true"' : ''}>${escapeHtml(a.name)}<span class="chip__n">${a.count}</span><span class="chip__x" aria-hidden="true">✕</span><span class="chip__clr visually-hidden">: selected, tap to clear</span></a></li>`;
const tog = (attr, val, label, count, track) => `<button class="chip chip--opt" type="button" ${attr}="${val}" aria-pressed="false" data-track="collection_filter" data-track-value="${track}"><span data-l>${escapeHtml(label)}</span><span class="chip__n">${count}</span></button>`;
const SORTS = [['avail', 'Availability'], ['price', 'Price: low to high'], ['rating', 'Rating: high to low']];
const SLIDERS = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>';

/** The count line: "73 homes · 56 with a price". */
export const countLine = (n, priced) => `${n} home${n === 1 ? '' : 's'} · ${priced} with a price`;
export const noteLine = (s) => (s.in ? brand.datesChosenLine : brand.noDatesLine);

export function render({ col }) {
  const f = col.facets;
  const crumbs = [{ l: 'Home', h: '/' }, { l: 'Stays', h: '/stays' }, { l: 'Dubai', h: '/stays/dubai' }];
  return `<section class="coll-filters" data-section="filters" aria-label="Areas, filter and sort">
  <div class="coll-bar">
    <div class="coll-rail" data-rail>
      <div class="coll-applied" data-applied hidden></div>
      <ul class="area-chips" role="list" aria-label="Areas" data-area-chips>
        ${col.areas.map((a) => chip({ ...a })).join('')}
      </ul>
    </div>
    <span class="coll-nav"><button type="button" data-area-nav="-1" aria-label="Earlier areas" disabled><span aria-hidden="true">‹</span></button><button type="button" data-area-nav="1" aria-label="More areas"><span aria-hidden="true">›</span></button></span>
    <button class="chip tool tool--filter" type="button" data-filter-open aria-haspopup="dialog" data-track="collection_filter_open">${SLIDERS}<span>Filter<span class="tool__s"> &amp; sort</span></span><span class="chip__n" data-filter-n hidden></span></button>
    <label class="tool tool--sort"><span class="visually-hidden">Sort homes</span>
      <select data-sort data-track="collection_sort" aria-label="Sort homes">${SORTS.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select></label>
    <a class="chip tool tool--map" href="${LIVE_ORIGIN}/stays/dubai" data-unbuilt="/stays/dubai#map" rel="noopener" data-track="collection_map">Map<span class="ext" aria-label="on bnbmehomes.com">↗</span></a>
  </div>
  <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="fs-h" data-filter-sheet hidden>
    <div class="sheet__scrim" data-fs-close></div>
    <div class="sheet__panel fs" tabindex="-1">
      <div class="sheet__top"><h2 id="fs-h" class="sheet__h">Filter and sort</h2><button class="icon-btn" type="button" data-fs-close><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span class="visually-hidden">Close</span></button></div>
      <fieldset class="fs__g fs__g--sort"><legend class="fs__l">Sort</legend><div class="fs__row">${SORTS.map(([v, l]) => `<button class="chip chip--opt" type="button" data-sort-opt="${v}" aria-pressed="${v === 'avail'}" data-track="collection_sort" data-track-value="${v}"><span data-l>${l}</span></button>`).join('')}</div></fieldset>
      <fieldset class="fs__g"><legend class="fs__l">Bedrooms</legend><div class="fs__row">${f.bedrooms.map((b) => tog('data-bed', b.key, b.label, b.count, `bedrooms:${b.key}`)).join('')}</div></fieldset>
      <fieldset class="fs__g"><legend class="fs__l">Sleeps at least</legend><div class="fs__row">${f.sleeps.slice(1).map((s) => tog('data-sleeps', s.n, `${s.n} guests`, s.count, `sleeps:${s.n}`)).join('')}</div></fieldset>
      <fieldset class="fs__g"><legend class="fs__l">Home has</legend><div class="fs__row">${f.features.map((x) => tog('data-feature', x.id, x.label, x.count, `feature:${x.id}`)).join('')}</div></fieldset>
      <a class="btn btn--ghost fs__map" href="${LIVE_ORIGIN}/stays/dubai" data-unbuilt="/stays/dubai#map" rel="noopener" data-track="collection_map">Map<span class="ext" aria-label="on bnbmehomes.com">↗</span></a>
      <div class="fs__foot"><button class="btn btn--ghost" type="button" data-clear data-track="collection_clear">Clear all</button><button class="btn btn--solid" type="button" data-fs-close data-fs-show data-track="collection_filter_apply">Show homes</button></div>
    </div>
  </div>
</section>
<div class="coll-results" data-results>
  <p class="coll-count" data-count aria-live="polite">${countLine(col.total, col.pricedCount)}</p>
  <p class="coll-line" data-line>${escapeHtml(brand.noDatesLine)}</p>
  <nav class="coll-crumbs" aria-label="Breadcrumb"><ol>${crumbs.map((c, i) => i === crumbs.length - 1
    ? `<li><span aria-current="page">${c.l}</span></li>`
    : `<li><a ${linkAttrs(c.h)} data-track="collection_crumb" data-track-value="${c.l}">${c.l}${ext(c.h)}</a></li>`).join('')}</ol></nav>
</div>`;
}

export function mount(el, { col } = {}) {
  const sheet = el.querySelector('[data-filter-sheet]');
  const panel = sheet.querySelector('.sheet__panel');
  const openBtn = el.querySelector('[data-filter-open]');
  const names = Object.fromEntries([...el.querySelectorAll('a[data-area]')].map((a) => [a.dataset.area, a.firstChild.textContent]));
  const closeSheet = () => {
    if (sheet.hidden) return;
    sheet.classList.remove('is-open'); startScroll(); dispatchEvent(new CustomEvent('dialog:change'));
    const done = () => { sheet.hidden = true; };
    prefersReduced() ? done() : setTimeout(done, 240);
    openBtn.focus?.();
  };
  openBtn.addEventListener('click', () => {
    sheet.hidden = false; stopScroll(); dispatchEvent(new CustomEvent('dialog:change'));
    requestAnimationFrame(() => { sheet.classList.add('is-open'); panel.focus(); });
    dispatchEvent(new CustomEvent('coll:warm')); // fetch the rows now so "Show N homes" is accurate
  });
  sheet.querySelectorAll('[data-fs-close]').forEach((b) => b.addEventListener('click', closeSheet));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });
  sheet.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = [...sheet.querySelectorAll('button:not([disabled])')];
    if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === panel)) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
  });

  // area chips: same page, no reload (a modified click keeps the link)
  el.querySelector('[data-area-chips]').addEventListener('click', (e) => {
    const a = e.target.closest('a[data-area]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    set({ area: a.hasAttribute('aria-current') && a.dataset.area ? '' : a.dataset.area }); // the ✕ on the active chip clears the area
    dispatchEvent(new CustomEvent('coll:top'));
  });
  // the rail scrolls; its fades (--fl / --fr) are 0 where there is nothing more to reach; the arrows (from 1024 px) never hide, they disable
  const rail = el.querySelector('[data-rail]');
  const navs = [...el.querySelectorAll('[data-area-nav]')];
  const fade = () => (innerWidth >= 1024 ? 24 : 16);
  let railState = '';
  const railPaint = () => {
    const max = rail.scrollWidth - rail.clientWidth - 2, f = fade();
    const fl = rail.scrollLeft > 2 ? f : 0, fr = max > 0 && rail.scrollLeft < max ? f : 0;
    const k = `${fl}/${fr}`;
    if (k !== railState) { railState = k; rail.style.setProperty('--fl', `${fl}px`); rail.style.setProperty('--fr', `${fr}px`); navs[0].disabled = fl === 0; navs[1].disabled = fr === 0; }
  };
  navs.forEach((b) => b.addEventListener('click', () => rail.scrollBy({ left: Number(b.dataset.areaNav) * rail.clientWidth * 0.7, behavior: prefersReduced() ? 'auto' : 'smooth' })));
  rail.addEventListener('scroll', railPaint, { passive: true }); addEventListener('resize', railPaint); railPaint();
  const railTo = (left) => { rail.scrollTo({ left: Math.max(0, left), behavior: 'auto' }); railPaint(); };
  // sheet toggles
  sheet.addEventListener('click', (e) => {
    const b = e.target.closest('button.chip--opt');
    if (!b) return;
    if (b.dataset.bed != null) { const v = b.dataset.bed; set({ bedrooms: state.bedrooms.includes(v) ? state.bedrooms.filter((x) => x !== v) : [...state.bedrooms, v] }); }
    else if (b.dataset.sleeps != null) { const n = Number(b.dataset.sleeps); set({ guests: state.guests === n ? 2 : n }); }
    else if (b.dataset.feature != null) { const v = b.dataset.feature; set({ features: state.features.includes(v) ? state.features.filter((x) => x !== v) : [...state.features, v] }); }
  });
  const clearAll = () => set({ bedrooms: [], features: [], q: '', guests: 2, area: '' });
  sheet.querySelector('[data-clear]').addEventListener('click', clearAll);
  el.querySelector('[data-sort]').addEventListener('change', (e) => set({ sort: e.target.value }));
  sheet.querySelectorAll('[data-sort-opt]').forEach((b) => b.addEventListener('click', () => set({ sort: b.dataset.sortOpt })));
  el.querySelector('[data-applied]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-rm]');
    if (!b) return;
    const [k, v] = b.dataset.rm.split(':');
    if (k === 'area') set({ area: '' }); else if (k === 'q') set({ q: '' }); else if (k === 'guests') set({ guests: 2 });
    else if (k === 'bed') set({ bedrooms: state.bedrooms.filter((x) => x !== v) });
    else if (k === 'feature') set({ features: state.features.filter((x) => x !== v) });
    else if (k === 'clear') set({ bedrooms: [], features: [], q: '', guests: 2, area: '' });
  });

  // paint the state: pressed chips, the sort value, the applied list, the Filter count
  const labels = { 0: 'Studio', 1: '1 bedroom', 2: '2 bedrooms', 3: '3 bedrooms', 4: '4 bedrooms' };
  const featureName = Object.fromEntries([...sheet.querySelectorAll('[data-feature]')].map((b) => [b.dataset.feature, b.querySelector('[data-l]').textContent]));
  let appliedN = 0;
  let ready = isDefault(state); // arriving with a choice in the URL: the first frame stays the prerendered "All Dubai" until the matching homes are drawn
  const paint0 = (s) => {
    el.querySelectorAll('[data-area]').forEach((a) => { if (a.dataset.area === s.area) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    sheet.querySelectorAll('[data-bed]').forEach((b) => b.setAttribute('aria-pressed', String(s.bedrooms.includes(b.dataset.bed))));
    sheet.querySelectorAll('[data-sleeps]').forEach((b) => b.setAttribute('aria-pressed', String(s.guests === Number(b.dataset.sleeps))));
    sheet.querySelectorAll('[data-feature]').forEach((b) => b.setAttribute('aria-pressed', String(s.features.includes(b.dataset.feature))));
    el.querySelector('[data-sort]').value = s.sort;
    sheet.querySelectorAll('[data-sort-opt]').forEach((b) => b.setAttribute('aria-pressed', String(s.sort === b.dataset.sortOpt)));
    const items = [];
    if (s.q) items.push(['q:', `“${s.q}”`]);
    if (s.guests > 2) items.push(['guests:', `Sleeps ${s.guests}+`]);
    s.bedrooms.forEach((b) => items.push(['bed:' + b, labels[b]]));
    s.features.forEach((f) => items.push(['feature:' + f, featureName[f] || f]));
    const box = el.querySelector('[data-applied]');
    box.hidden = !items.length;
    box.innerHTML = items.length ? `<button class="coll-applied__clear" type="button" data-rm="clear:" data-track="collection_clear">Clear all</button><ul class="coll-applied__l" role="list">${items.map(([k, l]) => `<li><button class="chip chip--on" type="button" data-rm="${escapeHtml(k)}" aria-label="Remove ${escapeHtml(l)}">${escapeHtml(l)}<span class="x" aria-hidden="true">×</span></button></li>`).join('')}</ul>` : '';
    if (items.length !== appliedN) { appliedN = items.length; railTo(0); } // the rail scrolls back to its start when the filters change
    const n = s.bedrooms.length + s.features.length + (s.guests > 2 ? 1 : 0);
    const badge = el.querySelector('[data-filter-n]');
    badge.hidden = !n; badge.textContent = n || '';
  };
  const paint = (s) => paint0(ready ? s : { ...state, area: '', q: '', guests: 2, bedrooms: [], features: [] });
  const count = document.querySelector('[data-count]'), line = document.querySelector('[data-line]');
  addEventListener('coll:head', (e) => { ready = true; paint(state); count.textContent = countLine(e.detail.n, e.detail.priced); });
  const lineFor = (s) => { const t = noteLine(s); if (line.textContent !== t) line.textContent = t; };
  addEventListener('coll:state', (e) => lineFor(e.detail));
  addEventListener('coll:state', (e) => paint(e.detail));
  addEventListener('coll:shown', (e) => { sheet.querySelector('[data-fs-show]').textContent = e.detail.n === 1 ? 'Show 1 home' : `Show ${e.detail.n} homes`; });
  paint(state);
  // keep the selected chip fully clear of both fades inside its own rail (never scrolls the page): max(0, chip.offsetLeft - fade - 4)
  addEventListener('coll:state', (e) => { if (!e.detail.area || !ready) return; const c = el.querySelector('[data-area][aria-current]'); if (c) { const li = c.parentElement, x = li.offsetLeft; railTo(Math.max(x - fade() - 4, Math.min(x + li.offsetWidth + 2 - rail.clientWidth, x - fade()))); } }); // a chip too long for that (Jumeirah Beach Residence at 360) scrolls on until its right edge shows, never under the left fade
}
