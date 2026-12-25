// Shopify port: snippets/sticky-atc.liquid (product template). Product §13 sticky buy bar (CRO P18, shell S7):
// phones only (base.css hides .sbar from 768 px). Shown once the buy block's own "Add to bag" has scrolled above the
// screen (lib/sticky-bar.js mountBar: one write per state change), hidden over Make it a Match (it carries its own ask),
// over the footer and while a sheet is open. Slide up 240 ms; reduced motion: instant (base.css).
//   [Size M | Pick size]  [Add to bag · ₹1,799]  [Buy now]
// It follows the buy block's size and quantity (lib/pdp.js state, `pdp:change`). With a size: "Add to bag" adds that
// size and quantity ([data-add] → fold + bag drawer; pdp_bar_add_to_bag). Without one, the size chip and the add both
// open the size sheet (lib/quick-add.js), whose Add then sends pdp_bar_add_to_bag: never a dead tap.
// Buy now → the size sheet without a size, else the "not in this preview" toast (pdp_bar_buy_now).
import { escapeHtml } from '../../lib/data.js';
import { mountBar } from '../../lib/sticky-bar.js';
import { card, state, payload, addLabel, HANDLE } from '../../lib/pdp.js';
import { toast } from '../../lib/ui.js';

export function render() {
  return `<aside class="sbar sbar--pdp" data-sbar aria-label="Buy ${escapeHtml(card().name)}" aria-hidden="true">
  <div class="sbar__in sbar__in--pdp">
    <button class="sbar__size" type="button" data-quick="${HANDLE}" data-quick-track="pdp_bar_add_to_bag" data-track="pdp_bar_size" aria-haspopup="dialog" data-bar-size>Pick size</button>
    <button class="btn btn--solid sbar__add" type="button" data-bar-add>${addLabel()}</button>
    <button class="btn btn--outline sbar__buy" type="button" data-bar-buy data-track="pdp_bar_buy_now">Buy now</button>
  </div>
</aside>`;
}

export function mount(el) {
  const size = el.querySelector('[data-bar-size]');
  const add = el.querySelector('[data-bar-add]');
  let last = '';
  const paint = () => {
    const key = `${state.size}|${state.qty}`;
    if (key === last) return; // one write per change
    last = key;
    size.textContent = state.size ? `Size ${state.size}` : 'Pick size';
    size.setAttribute('aria-label', state.size ? `Size ${state.size}: change size` : 'Pick a size');
    add.textContent = addLabel();
    if (state.size) {
      add.dataset.add = payload(); add.dataset.track = 'pdp_bar_add_to_bag';
      add.removeAttribute('data-quick'); add.removeAttribute('data-quick-track'); add.removeAttribute('aria-haspopup');
    } else {
      add.removeAttribute('data-add'); add.dataset.track = 'pdp_bar_size';
      add.dataset.quick = HANDLE; add.dataset.quickTrack = 'pdp_bar_add_to_bag'; add.setAttribute('aria-haspopup', 'dialog');
    }
  };
  paint();
  addEventListener('pdp:change', paint);
  el.querySelector('[data-bar-buy]').addEventListener('click', () => {
    if (!state.size) size.click(); else toast('Checkout is not part of this preview');
  });
  mountBar(el, document.querySelector('[data-buy-add]'), { hide: [document.querySelector('[data-section="pdp-match"]')] });
}
