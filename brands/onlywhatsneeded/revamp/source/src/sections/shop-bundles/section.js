// Shopify port: sections/bundle-receipts.liquid (product_list of bundles; each block's parts are product settings; the
// savings are computed in Liquid from the listed prices). Platform port: custom component.
// Bundles with savings (V2-PLAN §3 Shop All "Bundle / combo offers"; CRO audit C-10): each shaker combo as a ruled
// receipt: the two listed parts with their listed prices, "Separately" (their sum, struck through as it enters),
// "Together" (the combo's listed price, collections.json shop-all card) and the difference. Arithmetic on listed prices
// only (lib/catalogue savingsOf). The isolate + shaker combo is listed at ₹3,998, above its parts (₹3,099 + ₹699), so it
// has no receipt here (it stays in the grid; the footer's open list asks the client). "Add bundle" → the bag drawer
// (collection_bundle_add). Motion, the same on phones and desktop: the receipt rises in view, the "Separately" rule
// strikes through (scaleX 0 → 1, 500 ms) and the saving tag presses (280 ms, the stamp ease); reduced motion: static.
import { escapeHtml, formatPrice, packCut, crop, sizeOf } from '../../lib/data.js';
import { shopAll, savingsOf } from '../../lib/catalogue.js';
import { cardItem } from '../../lib/components/store-card.js';

const COMBOS = ['whey-cocoa-shaker-combo', 'whey-cocoa-500g-shaker-combo', 'plant-cocoa-1kg-shaker-combo', 'isolate-cocoa-shaker-combo'];
const partName = (x) => (x.capacity ? x.title.trim() : `${x.title.split(' | ')[0].replace(/^\d+g\s+/, '').trim()} · ${sizeOf(x.title) || ''}`);

/** The receipts (<li>s) for a list of combo handles; only combos that cost less than their parts. W3: shared with the
 *  home closing band (sections/home-close), which passes its own event name and id prefix. */
export function receipts(handles = COMBOS, { track = 'collection_bundle_add', idp = 'bund' } = {}) {
  const items = shopAll();
  const list = handles.map((h) => savingsOf(h, items)).filter((s) => s && s.less > 0);
  const shaker = crop('metal-shaker-1-card', [320, 640, 752]);
  const receipt = (s, i) => {
    const c = cardItem(s.it);
    const pouch = packCut(s.it.media?.[0]);
    const add = escapeHtml(JSON.stringify({ handle: c.handle, title: c.title, price: c.price, size: c.size, qty: 1, img: pouch?.file || null }));
    return `<li class="bund" data-pack="${s.it.pack}" data-reveal>
      <div class="bund__tile" aria-hidden="true">
        ${pouch ? `<img class="bund__pouch" src="${pouch.src}" srcset="${pouch.srcset}" sizes="(max-width: 767px) 40vw, 14vw" width="${pouch.width}" height="${pouch.height}" alt="" loading="lazy" decoding="async">` : ''}
        <span class="bund__plinth"><img src="${shaker.src}" srcset="${shaker.srcset}" sizes="(max-width: 767px) 18vw, 6vw" width="${shaker.width}" height="${shaker.height}" alt="" loading="lazy" decoding="async"></span>
      </div>
      <div class="bund__body">
        <h3 class="bund__name" id="${idp}-${i}">${escapeHtml(c.name)} <span class="bund__plus t-mono">${escapeHtml(c.variant.replace(/^\d+g · /, ''))}</span></h3>
        <dl class="bund__sum t-mono">
          ${s.parts.map((x) => `<div class="bund__row"><dt>${escapeHtml(partName(x))}</dt><dd>${formatPrice(x.price)}</dd></div>`).join('')}
          <div class="bund__row bund__row--sep"><dt>Separately</dt><dd><span class="bund__strike">${formatPrice(s.sum)}</span></dd></div>
          <div class="bund__row bund__row--tot"><dt>Together</dt><dd class="t-price">${formatPrice(s.price)}</dd></div>
        </dl>
        <p class="bund__save t-mono"><span>${formatPrice(s.less)} less than separate</span></p>
        <button class="btn btn--solid bund__add" type="button" data-add="${add}" data-track="${track}" aria-describedby="${idp}-${i}">Add bundle · ${formatPrice(s.price)}</button>
      </div>
    </li>`;
  };
  return { html: list.map(receipt).join(''), count: list.length };
}

export function render() {
  const { html, count } = receipts();
  return `
<section class="bunds" aria-labelledby="bunds-h">
  <div class="container">
    <header class="bunds__head">
      <p class="t-eyebrow">Bundles</p>
      <h2 class="bunds__h t-display" id="bunds-h" data-reveal="widen"><span class="line">Pack + shaker,</span><span class="line">for less</span></h2>
      <p class="bunds__sub">Each saving is the listed bundle price against the listed prices of its two parts.<span class="bunds__swipe t-mono" aria-hidden="true"> Swipe for all ${count} →</span></p>
    </header>
    <ul class="bunds__grid" role="list" data-reveal-group="90">${html}</ul>
  </div>
</section>`;
}
