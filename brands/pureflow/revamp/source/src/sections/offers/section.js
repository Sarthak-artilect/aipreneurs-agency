// Shopify port: sections/offers.liquid (blocks: subscription, combo (two products), bundle (one product)). Home 10
// (CRO-SPEC H7, C7). Only offers that exist: "Subscribe and Save Extra 15%" with its cancellation terms
// (products__pureflow-nasal-strips.md; policies__refund-policy.md); The Holy Combo = Pro 10 strips + Mouth Tape 10 tapes,
// the sum of the listed prices with no saving claimed (one composed image: holy-combo-card, both packs on flat --flow,
// the Pro pack cut above its badge row) (collections__the-holy-combo.md has no bundle price); the Shark
// Sleep Bundle at its listed price, compare-at struck, "What's inside" verbatim (products__diwali-sleep-bundle.md, not
// its Diwali copy). Every button carries data-track (design/MEASUREMENT.md). Quiet reveal.
import { escapeHtml, formatPrice, img, linkAttrs, getProduct } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { cardData } from '../../lib/catalogue.js';
import { addPayload } from '../../lib/card.js';
import { policyLine } from '../../lib/shell.js';
import { addToBag } from '../../lib/ui.js';

const first = (handle) => getProduct(handle).variants[0]; // the 10-pack (Black for the Pro strips): source/products.json

export function render() {
  const pro = cardData('pureflow-nasal-strips'), tape = cardData('pureflow-mouth-tape'), bundle = cardData('diwali-sleep-bundle');
  const vp = first(pro.handle), vt = first(tape.handle);
  const combo = [
    { handle: pro.handle, title: pro.title, price: vp.price, size: vp.title, img: pro.img?.small || null, qty: 1 },
    { handle: tape.handle, title: tape.title, price: vt.price, size: vt.title, img: tape.img?.small || null, qty: 1 },
  ];
  const sum = vp.price + vt.price;
  return `
<section class="offers section on-wall" data-section="offers" aria-labelledby="offers-h">
  <div class="container">
    <p class="t-eyebrow">Offers on pureflowtape.com</p>
    <h2 class="t-h2" id="offers-h">Ways to buy</h2>
    <ul class="offers__list" role="list" data-reveal-group="90">
      <li class="offer offer--sub" data-reveal>
        <p class="offer__big t-mono" aria-hidden="true">15%</p>
        <h3 class="t-h4 offer__h">${escapeHtml(brand.subscription.label)}</h3>
        <p class="offer__p">On Pro and Junior nasal strips and mouth tape. Choose Subscribe on the product page.</p>
        <p class="offer__terms readout">${escapeHtml(brand.subscription.termsVerbatim)}, on WhatsApp.</p>
        <a class="btn btn--ghost offer__btn" ${linkAttrs(pro.live)} data-track="home_offer_subscribe">Choose a Pro strips pack</a>
      </li>
      <li class="offer offer--combo" data-reveal>
        <div class="offer__media offer__media--two"><img src="${img('holy-combo-card-w640.webp')}" srcset="${img('holy-combo-card-w640.webp')} 640w, ${img('holy-combo-card.webp')} 1280w" sizes="(min-width: 900px) 30vw, 90vw" width="1280" height="640" alt="The Holy Combo: the PureFlow Pro Nasal Strips pack, black, and the PureFlow Mouth Tape pack" loading="lazy" decoding="async"></div>
        <h3 class="t-h4 offer__h">The Holy Combo</h3>
        <p class="offer__p">${escapeHtml(pro.title)} (Black, 10 strips) + ${escapeHtml(tape.title)} (10 tapes).</p>
        <p class="offer__rev t-readout">Pro strips ${pro.reviews} reviews · Mouth Tape ${tape.reviews} reviews</p>
        <p class="offer__terms readout"><span class="t-mono">${formatPrice(vp.price)} + ${formatPrice(vt.price)}</span>, smallest packs</p>
        <button class="btn btn--solid offer__btn" type="button" data-add-set="${escapeHtml(JSON.stringify(combo))}" data-track="home_combo_add">Add both to bag · <span class="t-mono">${formatPrice(sum)}</span></button>
      </li>
      <li class="offer offer--bundle" data-reveal>
        <div class="offer__media"><img src="${img(bundle.img.small)}" width="640" height="640" alt="${escapeHtml(bundle.img.alt)}" loading="lazy" decoding="async"></div>
        <h3 class="t-h4 offer__h">${escapeHtml(bundle.title)}</h3>
        <p class="offer__price"><span class="t-price">${formatPrice(bundle.price)}</span>${bundle.compare ? ` <s class="t-strike"><span class="visually-hidden">was </span>${formatPrice(bundle.compare)}</s>` : ''}</p>
        <p class="offer__p">What’s Inside Your Tranquility Box?</p>
        <ul class="offer__inside" role="list"><li>Premium Nasal Strips</li><li>Comfort Mouth Tape</li><li>Luxury Sleep Mask</li><li>Noise-Isolating Earbuds</li></ul>
        <button class="btn btn--ghost offer__btn" type="button" data-add="${addPayload(bundle)}" data-track="home_card_add">Add to bag · <span class="t-mono">${formatPrice(bundle.price)}</span></button>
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
