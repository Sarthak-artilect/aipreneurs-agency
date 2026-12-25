// Product-page helpers shared by its sections (DOM-free string templates: they prerender). Shopify port: the product
// template's snippets (snippets/size-fit.liquid; the gallery alt text is each media item's alt in the admin).
import { escapeHtml, needsInput } from './data.js';
import { brand } from './brand.js';

/** Alt text per gallery photo, from what each shot shows (the shot lists are the same for every colour of a series;
 *  the infographic cards carry the brand's own headline, quoted). Only the shots the gallery shows (lib/product-content.js
 *  `gallery`: the cards with baked-in body-outcome text are held back, fix round 2). */
const SHOTS = {
  active: {
    1: (c) => `Silwer Active ${c}, the pair on a sage ground`,
    4: (c) => `Silwer Active ${c} from the side`,
    2: (c) => `The ${c} pair from above, on a stone step`,
    5: (c) => `One ${c} shoe from the front`,
    7: (c) => `The ${c} pair tipped back to show the outsole tread`,
    6: (c) => `The ${c} pair worn on a red bench, with the brand's labels for the wide toe box and the midsole`,
    3: (c) => `The ${c} pair worn on a walk, with the brand's labels on the shoe`,
    14: (c) => `The ${c} pair from above, on a stone step and a sage mat`,
    10: () => 'The brand\'s "High-Contact Outsole" card: the tread, and the shoe from the side',
    11: () => 'The brand\'s "Quick-Entry Collar" card: the heel opening from above',
  },
  ease: {
    1: (c) => `Silwer Ease ${c}, the pair on an orange ground`,
    4: (c) => `Silwer Ease ${c} from the side, its strap across the top`,
    2: (c) => `The ${c} pair from above, on a stone step`,
    7: (c) => `One ${c} shoe from the front, its open top`,
    5: (c) => `One ${c} shoe from the side, lifted off the ground`,
    6: (c) => `The ${c} pair, one tipped up to show the outsole`,
    12: (c) => `The ${c} pair from behind, SILWER on each heel`,
    13: (c) => `Both ${c} outsoles`,
    3: (c) => `The ${c} pair worn on a red bench, with the brand's labels for the upper and the midsole`,
    8: () => 'The brand\'s "High-Contact Outsole" card: the outsole, and the shoe from the side',
  },
};
export const galleryAlt = (x, k) => (SHOTS[x.series.key][k] || ((c) => `Silwer ${x.series.name} ${c}`))(x.colour);

/**
 * Size & fit (the size-guide sheet from the buy block and the Details accordion share it): sizes, the colour's sizes
 * in stock, the fit line, the FAQ's tip, the toe-box line, ONE placeholder line for what is missing (foot length in
 * cm, toe-box width: client question 1), and WhatsApp. `c` = lib/product-content.js content(handle).
 */
export function sizeFitHtml(x, c) {
  const all = x.sizes.map((s) => s.size);
  const stock = x.inStock.length < all.length ? `<p class="plp-size__stock">In stock in ${escapeHtml(x.colour)}: <span class="num">UK ${x.inStock.join(', ')}</span></p>` : '';
  return `<p class="plp-size__row"><span class="plp-size__k">Sizes</span> ${escapeHtml(brand.sizeSystem)}: <span class="num">${all.join(' · ')}</span></p>
        ${stock}
        <p class="plp-size__fit">${escapeHtml(brand.fitLine)}</p>
        <p class="plp-size__tip"><span class="plp-size__k">From our FAQ</span> ${escapeHtml(brand.sizeTip)}</p>
        <p class="plp-size__tip"><span class="plp-size__k">Wide Toe Box</span> ${escapeHtml(c.toeBox)}</p>
        <p class="plp-size__ph">${needsInput('Foot length in cm per size, and toe-box width')}</p>
        <a class="btn btn--ghost btn--block plp-size__wa" href="${brand.whatsapp.href}" target="_blank" rel="noopener" data-track="product_whatsapp">Ask us on WhatsApp</a>`;
}
