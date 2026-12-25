// Shopify port: snippets/sticky-bar.liquid (collection template). Shell S7: the phone bar once the collection header
// has scrolled out: the bag (live count, the fold target §4.7 when the header is hidden) and "Filter & sort · 77 sets"
// (opens the same sheet as the bar in the page; the count follows the Wardrobe Switch and the filters). Every set needs
// a size, so the bar never adds directly. lib/sticky-bar.js mountBar writes only on state change; hidden over the
// footer and while a sheet is open. Phones only (base.css). Outline, not solid: the solid ask on each screen belongs to an
// add (a look tile, a ready Make it a Match pair, the size sheet), one solid per phone screen (CRO).
import { stickyBar } from '../../lib/shell.js';
import { mountBar } from '../../lib/sticky-bar.js';
import { items } from '../../lib/wardrobe.js';

export function render() {
  return stickyBar({ label: 'Shop', main: `<button class="btn btn--outline sbar__filter" type="button" data-bar-filter data-track="collection_bar_filter" aria-haspopup="dialog" aria-controls="fsheet"><span>Filter &amp; sort · <span class="t-num" data-bar-n>${items.length}</span> sets</span></button>` });
}

export function mount(el) {
  mountBar(el, document.querySelector('[data-section="col-head"]'));
  const n = el.querySelector('[data-bar-n]');
  addEventListener('wardrobe:count', (e) => { if (n.textContent !== String(e.detail.n)) n.textContent = e.detail.n; });
  el.querySelector('[data-bar-filter]').addEventListener('click', (e) => dispatchEvent(new CustomEvent('wardrobe:filter', { detail: { opener: e.currentTarget } })));
}
