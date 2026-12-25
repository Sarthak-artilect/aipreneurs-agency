// Shell components every page reuses, as DOM-free string templates (they prerender), in Happiness Inside's language:
// the trust strip (H2, C5, P10), the one-line trust row, the sticky phone bars (S7, P18), the quantity stepper (P7).
// Behaviour: lib/ui.js (adds, steppers), lib/bag.js (drawer), lib/sticky-bar.js (mountBar).
// Shopify port: snippets/trust-strip.liquid, snippets/sticky-shop.liquid, snippets/quantity.liquid.
import { escapeHtml, keep, formatPrice, info, addPayload, linkAttrs, img } from './data.js';
import { brand } from './brand.js';
import { icon } from './icons.js';
import { ratingHtml } from './card.js';

/** Four stickers from brand.trust, each with the pouch's sparkle as its bullet: 2 × 2 on phones, one row from 768 px.
 *  `tone`: 'marigold' (home under the hero, the brand band) or 'canvas' (collection, product). */
export function trustStrip({ label = 'Our promises', cls = '', tone = 'marigold', promises = true } = {}) {
  return `<div class="trust-wrap trust-wrap--${tone}${cls ? ` ${cls}` : ''}">
  <ul class="trust" role="list" aria-label="${escapeHtml(label)}">
    ${brand.trust.map((t) => `<li class="trust__i${t.wide ? ' trust__i--wide' : ''}"><span class="trust__ic">${icon.sparkle()}</span><span class="trust__t">${keep(t.text)}</span></li>`).join('\n    ')}
  </ul>
  ${promises ? `<button class="trust__more" type="button" data-promise-open aria-haspopup="dialog" aria-controls="promises" data-track="promise_open" data-track-value="trust">Delivery and exchange details<span aria-hidden="true">${icon.chevron()}</span></button>` : ''}
</div>`;
}

/** The policy line under a buy button (P10) and in the bag (S3): verbatim short form, one line of small text. */
export const policyLine = (cls = '') => `<p class="policy-line${cls ? ` ${cls}` : ''}">${keep(brand.bagNote)}</p>`;

/** Quantity stepper (48 px): − n +. ui.js wires [data-qty-step] and fires `qty:change`. */
export function qtyStepper({ value = 1, max = 5, label = 'Quantity', id = '' } = {}) {
  return `<span class="qty" role="group" aria-label="${escapeHtml(label)}"${id ? ` id="${id}"` : ''} data-qty-stepper data-max="${max}">
  <button class="qty__b" type="button" data-qty-step="-1" aria-label="One less"${value <= 1 ? ' disabled' : ''}>${icon.minus()}</button>
  <span class="qty__n num" aria-live="polite" data-qty-value>${value}</span>
  <button class="qty__b" type="button" data-qty-step="1" aria-label="One more"${value >= max ? ' disabled' : ''}>${icon.plus()}</button>
</span>`;
}

/** Sticky phone shop bar for home and collection (S7): one cream capsule with the rainbow hairline on top and ONE
 *  cocoa capsule CTA that states the outcome and the price. `mode: 'add'` adds to the bag (data-add, `<page>_bar_add`);
 *  `mode: 'link'` goes to the product (`<page>_bar_shop`). Mount: mountBar(el, afterEl) (lib/sticky-bar.js).
 *  e.g. shopBar({ page: 'home', handle: POUCH_SET, label: 'Shop the set with their name' }) */
export function shopBar({ page, handle, label, mode = 'add' } = {}) {
  const x = info(handle);
  if (!x) return '';
  const text = `${escapeHtml(label)} · <span class="num">${formatPrice(x.price)}</span>`;
  const cta = mode === 'add'
    ? `<button class="btn btn--solid sbar__cta" type="button" data-add="${addPayload(x)}" data-track="${page}_bar_add">${text}</button>`
    : `<a class="btn btn--solid sbar__cta" ${linkAttrs(x.path)} data-track="${page}_bar_shop">${text}</a>`;
  return `<aside class="sbar" data-sbar aria-label="Quick shop" aria-hidden="true" inert>
  <div class="sbar__in sbar__in--one">${cta}</div>
</aside>`;
}

/** Product page sticky buy bar (P18): thumb · ★ rating · price · "Add to bag". Shown only once the main Add to bag has
 *  scrolled above the viewport (mountBar(el, mainButton)). */
export function buyBar(handle, { track = 'pdp_bar_add_to_bag' } = {}) {
  const x = info(handle);
  if (!x) return '';
  return `<aside class="sbar sbar--buy" data-sbar aria-label="Add ${escapeHtml(x.name)} to bag" aria-hidden="true" inert>
  <div class="sbar__in" data-fly-root>
    <img class="sbar__thumb" data-fly-src src="${img(`${x.img}-400.webp`)}" width="400" height="400" alt="" loading="lazy" decoding="async">
    <p class="sbar__txt">${x.rating ? `<span class="sbar__rating t-rating">${ratingHtml({ value: x.rating.value, count: x.rating.count })}</span>` : ''}<span class="sbar__price t-price">${formatPrice(x.price)}</span></p>
    <button class="btn btn--solid sbar__cta" type="button" data-add="${addPayload(x)}" data-track="${track}">Add to bag</button>
  </div>
</aside>`;
}
