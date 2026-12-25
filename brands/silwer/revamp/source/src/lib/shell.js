// Shell components every page reuses, as DOM-free string templates (they prerender) in Part by Part's language:
// the trust strip (H2, C5, P10), the one-line trust row, the sticky phone shop bar (S7), the quantity stepper (P7) and
// the size chips (P6). Behaviour lives in lib/ui.js (adds), lib/bag.js (drawer), lib/sticky-bar.js (mountBar).
// Shopify port: snippets/trust-strip.liquid, snippets/sticky-shop.liquid, snippets/quantity.liquid, snippets/size-picker.liquid.
import { escapeHtml, formatPrice, linkAttrs } from './data.js';
import { brand } from './brand.js';
import { SERIES } from './catalogue.js';
import { icon } from './icons.js';

/** Four facts with line icons: 2 × 2 on stone (phones), one row from 768 px. `label` names the list for screen readers. */
export function trustStrip({ label = 'Our promises', cls = '' } = {}) {
  return `<ul class="trust${cls ? ` ${cls}` : ''}" role="list" aria-label="${escapeHtml(label)}">
  ${brand.trust.map((t) => `<li class="trust__i"><span class="trust__ic">${icon[t.icon]()}</span><span class="trust__t">${escapeHtml(t.title)}<span class="trust__d">${escapeHtml(t.detail)}</span></span></li>`).join('\n  ')}
</ul>`;
}
/** The short promise line ("Free delivery · 10-day returns, free pickup") as a quiet text button that opens "Our
 *  promises" (the header's sheet: free reverse pickup for serviceable pin codes, the COD terms), so "free pickup" is
 *  never read without its terms. 48 px tall; `cls` sets its place, `where` the promise_open value. */
export function promiseLink(cls, where) {
  return `<button class="promise-link ${cls}" type="button" data-promise-open aria-haspopup="dialog" aria-controls="promises" data-track="promise_open" data-track-value="${where}">${escapeHtml(brand.promise)}<span class="promise-link__chev" aria-hidden="true">${icon.chevron()}</span><span class="visually-hidden"> · Our promises</span></button>`;
}
/** One line of capsules (collection under the filters, product under the button). */
export function trustLine({ label = 'Delivery and returns' } = {}) {
  const ic = ['truck', 'return', 'cash'];
  return `<ul class="trust trust--line" role="list" aria-label="${escapeHtml(label)}">
  ${brand.trustLine.map((t, i) => `<li class="trust__i"><span class="trust__ic">${icon[ic[i]]()}</span>${escapeHtml(t)}</li>`).join('\n  ')}
</ul>`;
}

/** The sticky phone bar for home and collection (S7): "Shop Active · ₹5,499" (lime) + "Shop Ease · ₹4,299" (outline),
 *  set like the home hero's CTA pair (same row, same sizes), so the Teardown's hand-over keeps one geometry.
 *  Links into the filtered catalogue. Mount with mountBar(el, afterEl) once the page's hero sentinel exists. */
export function shopBar(page = 'home') {
  const a = SERIES.active, e = SERIES.ease;
  return `<aside class="sbar sbar--shop" data-sbar aria-label="Shop the two series" aria-hidden="true">
  <div class="sbar__in">
    <a class="btn btn--solid" ${linkAttrs('/collections/all?series=active')} data-track="${page}_bar_shop" data-track-value="active">Shop ${a.name} · <span class="num">${formatPrice(a.price)}</span></a>
    <a class="btn btn--ghost" ${linkAttrs('/collections/all?series=ease')} data-track="${page}_bar_shop" data-track-value="ease">Shop ${e.name} · <span class="num">${formatPrice(e.price)}</span></a>
  </div>
</aside>`;
}

/** Quantity stepper (48 px): − n +. `name` keeps the value for a form; ui.js wires [data-qty-step]. */
export function qtyStepper({ value = 1, max = 5, label = 'Quantity', id = '' } = {}) {
  return `<span class="qty" role="group" aria-label="${escapeHtml(label)}"${id ? ` id="${id}"` : ''} data-qty-stepper data-max="${max}">
  <button class="qty__b" type="button" data-qty-step="-1" aria-label="One less"${value <= 1 ? ' disabled' : ''}>−</button>
  <span class="qty__n" aria-live="polite" data-qty-value>${value}</span>
  <button class="qty__b" type="button" data-qty-step="1" aria-label="One more"${value >= max ? ' disabled' : ''}>+</button>
</span>`;
}

/** Size chips 6–11 (UK / India) in one row, as a radio group. Sold-out sizes are greyed and struck BEFORE the tap and
 *  stay focusable-but-unselectable (aria-disabled), so a screen reader hears "sold out". Nothing is preselected. */
export function sizeChips(sizes, { selected = null, name = 'size', label = `Size (${brand.sizeSystem})` } = {}) {
  return `<ul class="sizes" role="radiogroup" aria-label="${escapeHtml(label)}" data-sizes="${name}">
  ${sizes.map((s, i) => {
    const on = selected === s.size;
    const tab = on || (!selected && i === sizes.findIndex((z) => z.available)) ? 0 : -1;
    return `<li><button class="size${s.available ? '' : ' is-sold'}" type="button" role="radio" aria-checked="${on}" tabindex="${tab}" data-size="${escapeHtml(s.size)}"${s.available ? '' : ' aria-disabled="true"'}>${escapeHtml(s.size)}${s.available ? '' : '<span class="visually-hidden"> (sold out)</span>'}</button></li>`;
  }).join('')}
</ul>`;
}
