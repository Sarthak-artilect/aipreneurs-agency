// Shopify port: snippets/facets.liquid inside sections/main-collection-product-grid.liquid (filter.param_name
// "filter.p.tag" for the piece families, "filter.v.price" for the bands; the JS below becomes the theme's facets.js).
// DESIGN-DIRECTION §5 Collection #3: sticky chip rail. Family: Leather (Throne) · Oud (Regal) · Citrus (Noble) ·
// Fresh (Orion), the shop-all card labels; price bands from the live sale prices (lib/shelf.js). One choice per group,
// groups AND-ed. Filters really filter every card on the shelf ([data-filter-item] in The Four, The Moves and The Full
// Board & Gifts); empty groups say so. Motion: flipReflow (Underneat collection-grid pattern). Reduced motion: instant.
// The bar is sticky inside the shelf wrapper only, so it is released before Make a Move.
import './section.css';
import { render, ssrId } from './markup.js';
import { flipReflow } from '../../lib/motion.js';

export { render, ssrId };

export function mount(el) {
  const state = { fam: null, band: null };
  const chips = [...el.querySelectorAll('.fchip')];
  const shown = el.querySelector('[data-shown]');
  const clear = el.querySelector('[data-clear]');
  const items = () => [...document.querySelectorAll('[data-filter-item]')];

  const fits = (it, st) => (!st.fam || it.dataset.fam.split(' ').includes(st.fam))
    && (!st.band || it.dataset.band === st.band);
  const matches = (it) => fits(it, state);
  const none = document.createElement('p');
  none.className = 'container shelf-empty shelf-none';
  none.hidden = true;
  none.innerHTML = 'Nothing on the shelf matches these filters.<button type="button" data-clear-filters>Clear filters</button>';
  el.after(none);

  function apply({ animate = true } = {}) {
    const all = items();
    const mutate = () => {
      for (const it of all) it.hidden = !matches(it);
      // A group with no match collapses (no message); only an empty shelf shows one line with Clear filters.
      document.querySelectorAll('[data-filter-group]').forEach((g) => {
        const any = [...g.querySelectorAll('[data-filter-item]')].some((it) => !it.hidden);
        g.hidden = !any;
      });
    };
    if (animate) flipReflow(all, mutate, { duration: 0.56 }); else mutate();
    const n = all.filter((it) => !it.hidden).length;
    shown.textContent = String(n);
    none.hidden = n > 0;
    // A chip whose pick would leave the shelf empty is greyed before the tap (the pressed chip always stays live).
    for (const c of chips) {
      const g = c.dataset.group;
      const pressed = state[g] === c.dataset.key;
      const test = { ...state, [g]: c.dataset.key };
      const ok = pressed || all.some((it) => fits(it, test));
      if (ok) c.removeAttribute('aria-disabled'); else c.setAttribute('aria-disabled', 'true');
    }
    clear.hidden = !state.fam && !state.band;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(state[c.dataset.group] === c.dataset.key)));
    window.dispatchEvent(new CustomEvent('shelf:filter', { detail: { ...state, shown: n } }));
  }

  el.addEventListener('click', (e) => {
    const c = e.target.closest('.fchip');
    if (c) {
      if (c.getAttribute('aria-disabled') === 'true') return;
      const g = c.dataset.group;
      state[g] = state[g] === c.dataset.key ? null : c.dataset.key;
      return apply();
    }
    if (e.target.closest('[data-clear]')) { state.fam = null; state.band = null; apply(); chips[0]?.focus(); }
  });
  // "Clear filters" links inside empty groups
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-clear-filters]')) return;
    state.fam = null; state.band = null; apply();
  });

  /* Phones: the rail scrolls sideways. A "Price →" cue shows while the price chips are off-screen. */
  const rail = el.querySelector('.fbar__rail');
  const more = el.querySelector('[data-more]');
  const priceGroup = el.querySelectorAll('.fbar__group')[1];
  const syncMore = () => {
    const over = rail.scrollWidth - rail.clientWidth > 4;
    const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
    more.hidden = !over || atEnd;
    rail.classList.toggle('is-end', atEnd);
  };
  more.addEventListener('click', () => {
    const x = priceGroup ? priceGroup.offsetLeft - rail.offsetLeft - 16 : rail.scrollWidth;
    rail.scrollTo({ left: x, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  rail.addEventListener('scroll', syncMore, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(syncMore).observe(rail);
  syncMore();

  /* Sticky offset follows the header (it hides on scroll down). */
  const hdr = document.querySelector('.hdr');
  if (hdr) {
    const sync = () => el.classList.toggle('is-under', !hdr.classList.contains('is-hidden'));
    new MutationObserver(sync).observe(hdr, { attributes: true, attributeFilter: ['class'] });
    sync();
  }
}
