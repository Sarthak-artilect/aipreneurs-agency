// Shopify port: snippets/sticky-atc.liquid inside sections/main-product.liquid (the same product form, mirrored quantity).
// Product #11 (DESIGN-DIRECTION §5; CRO-SPEC P18, S7): the phone buy bar, "Add to bag · ₹999" + "Buy now". It is on
// whenever the main Add to bag button is off the screen (scrolled past, or still under the fold on a short phone: the
// bar is there from scroll 0), and steps aside while that button is on screen, over the footer and while a dialog
// (bag, zoom, menu, search) is open. Phones only (base.css hides .sbar from 768 px). Nothing floats over it: there is
// no chat bubble; WhatsApp stays in the header and the help lines. Its Add reads the page's quantity (data-qty-from)
// and its price follows it (pdp-main). Mounted by main.js in phase 1 from data-sbar-after / data-sbar-out
// (lib/sticky-bar.js), so a fast scroller has it before the motion chunk lands. Motion: one 240 ms slide (base.css).
import { getProduct, cardItem, formatPrice } from '../../lib/data.js';
import { stickyBar, barBuy } from '../../lib/components/sticky-bar.js';
import { addPayload } from '../../lib/components/stall-card.js';
import { HANDLE } from '../../lib/pdp.js';

export function render() {
  const p = getProduct(HANDLE);
  const c = cardItem(p);
  const price = formatPrice(p.price_min);
  const main = `<button class="btn btn--solid btn--block pbar__add" type="button" data-add="${addPayload(c)}" data-qty-from="#pdp-qty" data-track="pdp_bar_add_to_bag">Add to bag · <span class="btn__price" data-line-price>${price}</span></button>`;
  return stickyBar({ label: 'Buy', showAfter: '#pdp-add', out: true, main, after: barBuy({ track: 'pdp_buy_now' }) });
}
