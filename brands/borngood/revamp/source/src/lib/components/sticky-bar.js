// Sticky phone bar markup (CRO-SPEC S7, P18; DESIGN-DIRECTION §4.5). Behaviour: lib/sticky-bar.js mountBar().
// A static wave edge on top in the room's --metal; bottle-pill buttons; phones only (hidden from 768 px in CSS).
//   Home / collection: stickyBar({ shop: { label: 'shop all 43 products', live, track }, add: { card, track } })
//   Product:           stickyBar({ add: { payload, label: 'Add to bag · ₹199', track }, buy: { track } })
// Render it inside the page's own section (DOM-free), then mountBar(el.querySelector('[data-sbar]'), heroEl).
// Shopify port: snippets/sticky-bar.liquid.
import { escapeHtml, formatPrice, linkAttrs } from '../data.js';
import { addPayload } from './store-card.js';

/**
 * @param {object} o
 * @param {{label:string, live?:string, href?:string, attrs?:string, track:string}} [o.shop]  ghost/primary link (attrs: the whole href part)
 * @param {{card?:object, payload?:string, label?:string, track:string}} [o.add] [data-add] button (card = cardItem())
 * @param {{label?:string, track:string}} [o.buy] "Buy now" (toast in the preview)
 */
export function stickyBar({ shop, add, buy, label = 'Shop' } = {}) {
  const parts = [];
  if (shop) {
    const href = shop.attrs || (shop.href ? `href="${escapeHtml(shop.href)}"` : linkAttrs(shop.live));
    parts.push(`<a class="btn ${add ? 'btn--ghost' : 'btn--solid'} sbar__shop" ${href} data-track="${escapeHtml(shop.track)}">${escapeHtml(shop.label)}</a>`);
  }
  if (add) {
    const payload = add.payload || addPayload(add.card);
    const text = add.label || `Add ${add.card?.pack ? `${add.card.pack.split(' · ').pop()} ` : ''}· ${formatPrice(add.card.price)}`;
    parts.push(`<button class="btn btn--solid sbar__add" type="button" data-add="${payload}" data-track="${escapeHtml(add.track)}"${add.card ? ` aria-label="Add to bag: ${escapeHtml(`${add.card.title}, ${add.card.pack}, ${formatPrice(add.card.price)}`)}"` : ''}>${escapeHtml(text)}</button>`);
  }
  if (buy) parts.push(`<button class="btn btn--ghost sbar__buy" type="button" data-buy-now data-track="${escapeHtml(buy.track)}">${escapeHtml(buy.label || 'Buy now')}</button>`);
  return `<aside class="sbar sbar--${parts.length}" data-sbar aria-label="${escapeHtml(label)}" aria-hidden="true">
  <div class="sbar__in">${parts.join('')}</div>
</aside>`;
}
