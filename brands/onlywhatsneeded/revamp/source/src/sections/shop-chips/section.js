// Shopify port: snippets/facet-filters.liquid (product_type chips + filter.v.option.flavour / size + sort_by; client-side
// here). Platform port: the shop-all-screen category rail, turned into a sticky filter + sort rail (audit C-6, C-7).
// Sticky filter + sort rail (V2-PLAN §5 Shop All; DESIGN-DIRECTION §4.6):
//   Row 1 — the live tabs verbatim (content/shop__all.md): All Products · Whey Protein · Yeast Protein · Plant Protein ·
//   Bundles · Merch. Every chip is 56 px tall with a 40 px swatch inside: the one pouch that lands there (The Colour
//   Code, lib/moments.js colourCode, started here), or a CSS swatch for All and Bundles. Counts are final from the first
//   frame.
//   Row 2 — Flavour (Cocoa · Unflavoured) and Pack size (500 g · 1 kg · 2 kg), read from the names, with live counts;
//   an option that would show nothing is disabled (no empty states); Sort (As listed · Price · ₹/kg · Rating) and the
//   "n of 14 shown" status. Phones: row 1 is a snap rail (right-edge fade) with a "Filter" toggle that opens row 2
//   inside the sticky rail; desktop shows both rows. Events: collection_filter (value "type:whey", "flavour:cocoa",
//   "size:1kg", "shelf:whey"), collection_sort (value = the sort key) — design/MEASUREMENT.md.
import { escapeHtml, cutout, shelfPack } from '../../lib/data.js';
import { FILTERS, FACETS, SORTS, shopAll, setFilter, setFacet, setSort, chipOf, getState, flavourOf, sizeKeyOf } from '../../lib/catalogue.js';
import { colourCode } from '../../lib/moments.js';
import { ScrollTrigger } from '../../lib/motion.js';
import { setPack } from '../../lib/world.js';

// Pressed chip: its pouch pastel inside a white border, never solid black.
const PRESS = { all: 'var(--metal)', whey: 'var(--whey)', yeast: 'var(--yeast)', plant: 'var(--plant)', bundles: 'var(--whey)', merch: 'var(--unflav)' };
const SHORT = { all: 'All', whey: 'Whey', yeast: 'Yeast', plant: 'Plant', bundles: 'Bundle', merch: 'Merch' };
// The swatch inside each chip (40 px, the chip's pastel): Whey / Yeast / Plant / Merch hold the one pouch that lands
// there ([data-dock-fill], The Colour Code; the isolate and unflavoured land on the Whey swatch and merge into it);
// All Products is a 5-colour bar and Bundles a split whey + shaker swatch, both drawn in CSS (DESIGN-DIRECTION §4.6).
// No pre-baked group thumbnail: until its pouch lands, a dock swatch is the empty pastel square.
const FILL = { whey: 'whey', yeast: 'yeast', plant: 'plant', merch: 'shaker' };
function swatch(key) {
  const k = FILL[key];
  if (!k) return `<span class="sw sw--${key}" aria-hidden="true">${key === 'all' ? '<i></i><i></i><i></i><i></i><i></i>' : '<i></i><i></i>'}</span>`;
  const c = k === 'shaker' ? cutout('shaker') : shelfPack(k);
  return `<span class="sw sw--dock${k === 'shaker' ? ' sw--shaker' : ''}" aria-hidden="true"><img class="sw__i" src="${c.src}" srcset="${c.srcset}" sizes="40px" width="${c.width}" height="${c.height}" alt="" data-dock-fill="${k}" loading="eager" decoding="async"></span>`;
}
const sliders = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" focusable="false"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><path d="M14 4v6M6 14v6"/></svg>';

export function render() {
  const items = shopAll();
  const count = (k) => (k === 'all' ? items.length : items.filter((x) => x.groups.includes(k)).length);
  const facetN = (name, v) => items.filter((x) => (name === 'flavour' ? flavourOf(x) : sizeKeyOf(x)) === v).length;
  const chip = (f, i) => {
    const n = count(f.key);
    return `<button class="chip" type="button" data-filter="${f.key}" data-track="collection_filter" data-track-value="type:${f.key}" aria-pressed="${f.key === 'all'}" aria-controls="shop-grid" aria-label="${escapeHtml(f.label)}, ${n} ${n === 1 ? 'product' : 'products'}" style="--chip-c:${PRESS[f.key]};--i:${i}">${swatch(f.key)}<span class="chip__l" aria-hidden="true">${escapeHtml(f.label)}</span><span class="chip__s" aria-hidden="true">${SHORT[f.key]}</span><span class="chip__n t-num" aria-hidden="true" data-dock-count="${n}">${n}</span></button>`;
  };
  const facet = (name, label) => `<div class="facet" role="group" aria-labelledby="facet-${name}">
        <span class="facet__k t-mono" id="facet-${name}">${label}</span>
        ${FACETS[name].map((o) => `<button class="fchip t-mono" type="button" data-facet="${name}" data-value="${o.key}" data-track="collection_filter" data-track-value="${name}:${o.key}" aria-pressed="false" aria-controls="shop-grid">${escapeHtml(o.label)} <span class="fchip__n t-num" data-facet-n>${facetN(name, o.key)}</span></button>`).join('')}
      </div>`;
  return `
<nav class="chips" id="filters" data-chips aria-label="Filter and sort products">
  <div class="chips__in container">
    <div class="chips__rail" data-rail role="group" aria-label="Product type">${FILTERS.map(chip).join('')}</div>
    <span class="chips__edge" data-rail-edge aria-hidden="true"></span>
    <button class="chips__toggle" type="button" data-more-toggle aria-expanded="false" aria-controls="chips-more">${sliders}<span class="chips__tl t-mono">Filter</span><span class="chips__badge t-num" data-more-badge hidden></span></button>
  </div>
  <div class="chips__more container" id="chips-more" data-more>
    ${facet('flavour', 'Flavour')}
    ${facet('size', 'Pack size')}
    <label class="sort"><span class="facet__k t-mono">Sort</span>
      <span class="sort__box"><select class="sort__sel t-mono" data-sort data-track="collection_sort" aria-controls="shop-grid">${SORTS.map((o) => `<option value="${o.key}">${escapeHtml(o.label)}</option>`).join('')}</select><span class="sort__chev" aria-hidden="true"></span></span>
    </label>
    <p class="chips__status t-mono" aria-live="polite"><span data-status-n>${items.length}</span> of ${items.length} shown</p>
    <button class="chips__clear t-mono" type="button" data-clear hidden>Clear filters</button>
  </div>
</nav>`;
}

const PACK_FOR = { whey: 'whey', concentrate: 'whey', isolate: 'isolate', yeast: 'yeast', plant: 'plant' };
/** Does a grid card (its data-* from shop-grid) pass the type / flavour / size state? */
export const passes = (li, s) => (s.key === 'all' || (li.dataset.groups || '').split(' ').includes(s.key))
  && (!s.flavour || li.dataset.flavour === s.flavour) && (!s.size || li.dataset.size === s.size);

export function mount(el) {
  const rail = el.querySelector('[data-rail]');
  const edge = el.querySelector('[data-rail-edge]');
  const chips = [...el.querySelectorAll('[data-filter]')];
  const fchips = [...el.querySelectorAll('[data-facet]')];
  const sel = el.querySelector('[data-sort]');
  const toggle = el.querySelector('[data-more-toggle]');
  const badge = el.querySelector('[data-more-badge]');
  const clear = el.querySelector('[data-clear]');
  const statusN = el.querySelector('[data-status-n]');
  const cards = () => [...document.querySelectorAll('#shop-grid [data-item]')];
  const hdr = document.getElementById('header-root');
  // Sit under the header while it shows, at the very top while it hides (hideOnScroll toggles .is-hidden).
  let top = null;
  const sync = () => { const t = hdr && !hdr.classList.contains('is-hidden') ? `${hdr.offsetHeight}px` : '0px'; if (t !== top) { top = t; el.style.setProperty('--chips-top', t); } };
  if (hdr) new MutationObserver(sync).observe(hdr, { attributes: true, attributeFilter: ['class'] });
  sync();

  // Fade mask only while there is more rail to the right (class written on change only).
  // Phones: the edge is a 2 px swipe track under the chips whose thumb shows how much of the rail is in view and where
  // (the chips are sized so the visible rail always ends on a chip boundary, so the track is the "more →" cue).
  let more = null, thumb = '', pos = '';
  const edgeSync = () => {
    const m = rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 4;
    if (m !== more) { more = m; el.classList.toggle('has-more', m); }
    const cs = getComputedStyle(rail), pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const span = rail.scrollWidth - pad, view = rail.clientWidth - pad, max = rail.scrollWidth - rail.clientWidth;
    const t = span > 0 ? Math.min(1, view / span).toFixed(3) : '1', q = max > 0 ? (rail.scrollLeft / max).toFixed(3) : '0';
    if (t !== thumb) { thumb = t; edge.style.setProperty('--thumb', t); el.classList.toggle('has-scroll', +t < 1); }
    if (q !== pos) { pos = q; edge.style.setProperty('--pos', q); }
  };
  rail.addEventListener('scroll', edgeSync, { passive: true });
  addEventListener('resize', edgeSync, { passive: true });
  edgeSync();

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    el.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  // Phones (W2 r2): a facet / sort / clear tap closes the panel, so the results show right under the rail. The badge
  // on the Filter button keeps the active count; focus returns to the button.
  const closeOnPhone = () => {
    if (getComputedStyle(toggle).display === 'none' || toggle.getAttribute('aria-expanded') !== 'true') return;
    setOpen(false);
    if (el.contains(document.activeElement)) toggle.focus({ preventScroll: true });
  };
  // Esc closes the phone Filter panel and hands focus back to the Filter button (CRO W2).
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || toggle.getAttribute('aria-expanded') !== 'true') return;
    const a = document.activeElement;
    if (a && a !== document.body && !el.contains(a)) return; // another dialog (bag, search) owns this Esc
    e.preventDefault();
    setOpen(false);
    toggle.focus();
  });
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]');
    if (b && b.getAttribute('aria-disabled') !== 'true') setFilter(b.dataset.filter, { source: 'chips' });
    const f = e.target.closest('[data-facet]');
    if (f && f.getAttribute('aria-disabled') !== 'true') { setFacet(f.dataset.facet, f.dataset.value, { scroll: true }); closeOnPhone(); }
    if (e.target.closest('[data-clear]')) { setFilter('all', { source: 'reset' }); closeOnPhone(); }
  });
  sel.addEventListener('change', () => { setSort(sel.value, { scroll: true }); closeOnPhone(); });

  // One pass per state change; every write only when its value changes.
  const set = (node, attr, v) => { if (node.getAttribute(attr) !== v) node.setAttribute(attr, v); };
  const text = (node, v) => { if (node.textContent !== v) node.textContent = v; };
  const update = () => {
    const s = getState();
    const list = cards();
    const on = chipOf(s.key);
    chips.forEach((c) => {
      // W3 r1: a sub-filter (?type=isolate / concentrate) shows its parent chip as partly pressed ("mixed"), never
      // as the full Whey set; the grid label carries "1 of 14 · Whey Protein Isolate".
      set(c, 'aria-pressed', c.dataset.filter !== on ? 'false' : on !== s.key ? 'mixed' : 'true');
      const n = list.filter((li) => passes(li, { ...s, key: c.dataset.filter })).length;
      set(c, 'aria-disabled', String(!n && c.dataset.filter !== 'all'));
    });
    fchips.forEach((f) => {
      const name = f.dataset.facet, v = f.dataset.value;
      const n = list.filter((li) => passes(li, { ...s, [name]: v })).length;
      set(f, 'aria-pressed', String(s[name] === v));
      set(f, 'aria-disabled', String(!n && s[name] !== v));
      text(f.querySelector('[data-facet-n]'), String(n));
    });
    if (sel.value !== s.sort) sel.value = s.sort;
    text(statusN, String(list.filter((li) => passes(li, s)).length));
    const active = (s.flavour ? 1 : 0) + (s.size ? 1 : 0) + (s.sort !== 'listed' ? 1 : 0);
    badge.hidden = !active; text(badge, active ? String(active) : '');
    clear.hidden = !(active || s.key !== 'all');
    const pressed = chips.find((c) => c.dataset.filter === on);
    // keep the pressed chip in view inside the rail (the rail's own scroll, never animated by the dock)
    if (pressed && (pressed.offsetLeft < rail.scrollLeft || pressed.offsetLeft + pressed.offsetWidth > rail.scrollLeft + rail.clientWidth)) {
      rail.scrollTo({ left: pressed.offsetLeft - 16, behavior: 'smooth' });
    }
    if (PACK_FOR[s.key]) setPack(PACK_FOR[s.key]);
  };
  addEventListener('shop:filter', update);
  update();

  // The Colour Code: the dock runs from the top of the page for at least 60% of the viewport, or until the rail locks
  // under the (hidden) header if that is further.
  const header = document.querySelector('[data-ccode]');
  const railTop = () => { let t = 0, n = el; while (n) { t += n.offsetTop; n = n.offsetParent; } return t; };
  colourCode(header, { rail, edge, start: 0, end: () => Math.max(innerHeight * 0.6, railTop()) });
  ScrollTrigger.refresh();
}
