// Shopify port: sections/bundles.liquid (blocks: combo (two products), bundle (one product)); styles shared with
// sections/offers (home). Collection 6 (DESIGN-DIRECTION §5 Collection row 6; CRO-SPEC C7). Only offers that exist:
// The Holy Combo = Pro 10 strips (Black) + Mouth Tape 10 tapes, the sum of the listed prices with no saving claimed
// (collections__the-holy-combo.md has no bundle price; source/products.json). The packs are labelled "Our pick of packs",
// so the choice reads as ours for the preview, not as the brand's fixed combo; the Shark Sleep Bundle at its listed price
// with compare-at struck (higher than the price), "What's inside" verbatim (products__diwali-sleep-bundle.md, not its
// Diwali copy). One solid button (the combo); the bundle's is outlined, so a phone screen holds one solid ask (the
// sticky bar goes quiet here). Quiet reveal.
import { escapeHtml, formatPrice, img, linkAttrs, getProduct } from '../../lib/data.js';
import { cardData } from '../../lib/catalogue.js';
import { addPayload } from '../../lib/card.js';
import { policyLine, LIVE_MARK } from '../../lib/shell.js';
import { addToBag } from '../../lib/ui.js';

const first = (handle) => getProduct(handle).variants[0]; // the 10-pack (Black for the Pro strips)

export function render() {
  const pro = cardData('pureflow-nasal-strips'), tape = cardData('pureflow-mouth-tape'), bundle = cardData('diwali-sleep-bundle');
  const vp = first(pro.handle), vt = first(tape.handle);
  const combo = [
    { handle: pro.handle, title: pro.title, price: vp.price, size: vp.title, img: pro.img?.small || null, qty: 1 },
    { handle: tape.handle, title: tape.title, price: vt.price, size: vt.title, img: tape.img?.small || null, qty: 1 },
  ];
  return `
<section class="cbund section on-wall" data-section="bundles" aria-labelledby="cbund-h">
  <div class="container">
    <p class="t-eyebrow">The Holy Combo · Shark Sleep Bundle</p>
    <h2 class="t-h2" id="cbund-h">Bundles</h2>
    <ul class="offers__list cbund__list" role="list" data-reveal-group="90">
      <li class="offer offer--combo" data-reveal>
        <div class="offer__media offer__media--two"><img src="${img('holy-combo-card-w640.webp')}" srcset="${img('holy-combo-card-w640.webp')} 640w, ${img('holy-combo-card.webp')} 1280w" sizes="(min-width: 900px) 44vw, 90vw" width="1280" height="640" alt="The Holy Combo: the PureFlow Pro Nasal Strips pack, black, and the PureFlow Mouth Tape pack" loading="lazy" decoding="async"></div>
        <h3 class="t-h4 offer__h"><a class="cbund__link" ${linkAttrs('/collections/the-holy-combo')}>The Holy Combo${LIVE_MARK}</a></h3>
        <p class="offer__p">Our pick of packs: ${escapeHtml(pro.title)} (Black, 10 strips) + ${escapeHtml(tape.title)} (10 tapes).</p>
        <p class="offer__rev t-readout">Pro strips ${pro.reviews} reviews · Mouth Tape ${tape.reviews} reviews</p>
        <p class="offer__terms readout"><span class="t-mono">${formatPrice(vp.price)} + ${formatPrice(vt.price)}</span>, smallest packs</p>
        <button class="btn btn--solid offer__btn" type="button" data-add-set="${escapeHtml(JSON.stringify(combo))}" data-track="collection_combo_add">Add both to bag · <span class="t-mono">${formatPrice(vp.price + vt.price)}</span></button>
      </li>
      <li class="offer offer--bundle" data-reveal>
        <div class="offer__media"><img src="${img(bundle.img.small)}" width="640" height="640" alt="${escapeHtml(bundle.img.alt)}" loading="lazy" decoding="async"></div>
        <h3 class="t-h4 offer__h">${escapeHtml(bundle.title)}</h3>
        <p class="offer__price"><span class="t-price">${formatPrice(bundle.price)}</span>${bundle.compare ? ` <s class="t-strike"><span class="visually-hidden">was </span>${formatPrice(bundle.compare)}</s>` : ''}</p>
        <p class="offer__p">What’s Inside Your Tranquility Box?</p>
        <ul class="offer__inside" role="list"><li>Premium Nasal Strips</li><li>Comfort Mouth Tape</li><li>Luxury Sleep Mask</li><li>Noise-Isolating Earbuds</li></ul>
        <button class="btn btn--ghost offer__btn" type="button" data-add="${addPayload(bundle)}" data-track="collection_bundle_add">Add to bag · <span class="t-mono">${formatPrice(bundle.price)}</span></button>
      </li>
    </ul>
    ${policyLine('offers__policy')}
  </div>
</section>`;
}

export function mount(el) {
  el.querySelector('[data-add-set]')?.addEventListener('click', (e) => {
    let items = [];
    try { items = JSON.parse(e.currentTarget.dataset.addSet); } catch {}
    items.forEach((it, i) => addToBag(it, { open: i === items.length - 1 }));
  });
}
