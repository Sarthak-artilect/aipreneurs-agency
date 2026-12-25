// Shopify port: sections/buy-once.liquid (product picker + variant list for the ladder; collection picker for bundles;
// richtext offer line). Home §5 row 7 (CRO-SPEC H7). The brand's own rule, verbatim: "We suggest buying our bottle only
// ONCE." and the line after it (content/pages__caring.md). The pack ladder of the Fragrance Liquid Laundry Detergent
// (Japanese Cypress; packs and prices from products.json) with ₹ per litre and loads at 40 ml a load (both COMPUTED,
// labelled), each with an add. The three in-stock bundles as store cards with the saving against MRP (computed).
// The live site's offer line, tagged "offer as on the live site" (owner decision 3). Rows draw their wave once.
import { escapeHtml, img, srcset, formatPrice, groundOf, getProduct } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { cardItem, packsOf } from '../../lib/curation.js';
import { storeCard, addPayload } from '../../lib/components/store-card.js';
import { policyLine } from '../../lib/components/trust.js';

const HANDLE = 'fragrance-detergents';
// Variant title → the pack shot whose label shows that pack (checked by eye: yellow "japanese cypress fragrance" foot
// and the size printed on it; manifest source names JC_1L_Bottle / 2L pouch / 3 L can / 5 L can). null = no photo.
const LADDER = [
  ['Japanese Cypress / 1 L Bottle', 'fragrance-detergents-15.webp'],
  ['Japanese Cypress / 2L refill', 'fragrance-detergents-22.webp'],
  ['Japanese Cypress / 3L Can', 'fragrance-detergents-20.webp'],
  ['Japanese Cypress / 5L Can', 'fragrance-detergents-19.webp'],
];
const LOADS_PER_L = 25; // 1,000 ml ÷ 40 ml a normal load (products__fragrance-detergents.md dose line)
const BUNDLES = ['fresh-home-collection', 'wardrobe-essentials-bundle', 'home-hygiene-essentials-bundle'];
const WAVE = 'M0 8 C 40 1, 80 1, 120 8 S 200 15, 240 8 S 320 1, 360 8 S 440 15, 480 8';

function row([title, file], card) {
  const k = packsOf(getProduct(HANDLE)).find((x) => x.title === title);
  if (!k) return '';
  const g = file ? groundOf(file) : {};
  const size = title.split(' / ').pop();
  const payload = addPayload({ ...card, img: file ? { file } : null }, k); // the bag thumb = this pack's own photo
  return `<li class="lad__row" data-reveal>
    ${file ? `<span class="lad__thumb" style="--ground:${g.ground || 'var(--sky)'}"><img class="${g.badge ? 'lad__img--badge' : ''}" src="${img(file.replace(/\.webp$/, '-480.webp'))}" srcset="${srcset(file, 1125)}" sizes="88px" width="1125" height="1300" alt="${escapeHtml(`${card.title}, ${size}`)}" loading="lazy" decoding="async"></span>` : '<span class="lad__thumb lad__thumb--none" aria-hidden="true"></span>'}
    <span class="lad__body">
      <span class="lad__pack">${escapeHtml(size)}</span>
      <span class="lad__price"><b>${formatPrice(k.price)}</b>${k.mrp && k.mrp > k.price ? ` <span class="t-mrp">MRP <s>${formatPrice(k.mrp)}</s></span>` : ''}</span>
      <span class="lad__unit"><span class="t-mono">${formatPrice(k.perL)}/L · ${Math.round(k.litres * LOADS_PER_L)} loads</span> <span class="computed">computed</span></span>
    </span>
    <button class="btn btn--tonal lad__add" type="button" data-add="${payload}" data-track="home_ladder_add" aria-label="Add to bag: ${escapeHtml(`${card.title}, ${k.label}, ${formatPrice(k.price)}`)}">Add · ${formatPrice(k.price)}</button>
    <svg class="lad__wave" viewBox="0 0 480 16" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="${WAVE}" pathLength="1"/></svg>
  </li>`;
}

export function render() {
  const card = cardItem(HANDLE);
  const one = packsOf(getProduct(HANDLE)).find((x) => x.title === LADDER[0][0]);
  const refill = packsOf(getProduct(HANDLE)).find((x) => x.title === LADDER[1][0]);
  const freebie = brand.offers.find((o) => /freebie/i.test(o.text));
  const bundles = BUNDLES.map((h) => cardItem(h)).filter(Boolean);
  return `<section class="once section" aria-labelledby="once-h">
  <div class="container">
    <header class="once__head" data-reveal>
      <p class="once__kicker">refills, cans and bundles</p>
      <h2 class="t-h2 once__h" id="once-h">We suggest buying our bottle only ONCE.</h2>
      <p class="once__lede">For larger households and homes that love to clean, our five litre packing is a great choice.</p>
    </header>
    <div class="once__grid">
      <div class="once__ladder">
        <h3 class="once__sub">${escapeHtml(card.title)} <span>· Japanese Cypress</span></h3>
        <ol class="lad" role="list" data-reveal-group="90">${LADDER.map((l) => row(l, card)).join('')}</ol>
        ${policyLine('once__policy')}
        <p class="once__save"><span class="t-mono">2L refill ${formatPrice(refill.price)} against two 1 L Bottles at ${formatPrice(one.price)} each (${formatPrice(one.price * 2)}</span> <span class="computed">computed</span><span class="t-mono">)</span></p>
        <blockquote class="once__quote"><p>“The overall plastic content is 70% lower than that of traditional plastic bottles making them much better for our planet.”</p><p class="once__src">— on the refill packs</p></blockquote>
      </div>
      <div class="once__bundles">
        <h3 class="once__sub">bundles</h3>
        <ul class="once__cards" role="list">${bundles.map((c) => storeCard(c, { track: 'home_card_add', note: c.mrp > c.price ? `you save ${formatPrice(c.mrp - c.price)} on MRP (computed)` : '' })).join('')}</ul>
        ${freebie ? `<p class="once__offer"><span class="once__offer-t">${escapeHtml(freebie.text)}</span> <span class="once__tag">${escapeHtml(freebie.tag)}</span></p>` : ''}
      </div>
    </div>
  </div>
</section>`;
}
