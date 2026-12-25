// Shopify port: sections/product-faq.liquid (question / answer blocks; answers from product metafields and shop policies).
// Product #8 (DESIGN-DIRECTION §5; CRO-SPEC P16): six questions a buyer asks at this box, every answer a verbatim line
// with its file (lib/pdp.js FAQ): size (both unit lines), capacity per compartment (photo 7's own "Volume of each
// container -50 ML" + "Capacity: 50 ml"), wood (the spec's MATERIAL line), cleaning (the spice-box collection's wood
// lines), gift box (the one placeholder "Gift box and gift wrap": client question 10; then the description's own gift line,
// labelled "From the box's own description", which is where the "for whom" line lives on phones), shipping, COD and
// returns. A WhatsApp line for anything else (prefilled), and from 768 px a compact "Add to bag · ₹999" under it (fix round
// 1, CRO item 3: the last buy button was 4.7 screens up; it reads the buy block's quantity and its price follows it).
// Phones keep the sticky bar instead. Native <details>, the first open; nothing moves at rest.
import { escapeHtml, needsInput, getProduct, cardItem, formatPrice } from '../../lib/data.js';
import { waLink, brand } from '../../lib/brand.js';
import { addPayload } from '../../lib/components/stall-card.js';
import { FAQ, NAME, SKU, HANDLE } from '../../lib/pdp.js';
import { icon } from '../../lib/components/icons.js';

const quote = (o) => `<figure class="pfq__quote"><blockquote><p>${escapeHtml(o.text)}</p></blockquote><figcaption class="pfq__src">${escapeHtml(o.src)}</figcaption></figure>`;

export function render() {
  const p = getProduct(HANDLE);
  const price = formatPrice(p.price_min);
  const items = FAQ.map((f, i) => `<details class="acc__item"${i === 0 ? ' open' : ''}>
      <summary class="acc__q">${escapeHtml(f.q)}</summary>
      <div class="acc__a pfq__a">${f.ask ? `<p>${needsInput(f.ask)}</p>` : ''}${f.a.map((t) => `<p>${escapeHtml(t)}</p>`).join('')}${f.quote ? quote(f.quote) : ''}</div>
    </details>`).join('');
  return `<section class="pfq section" data-section="pdp-faq" aria-labelledby="pfq-h">
  <div class="container pfq__in">
    <div class="pfq__head" data-reveal>
      <p class="t-eyebrow">Questions</p>
      <h2 id="pfq-h">Before you add it to your bag</h2>
      <p class="pfq__help">Something else? <a class="pfq__wa" href="${escapeHtml(waLink(`Hi ExclusiveLane, I have a question about the ${NAME} (${SKU})`))}" target="_blank" rel="noopener" data-track="pdp_whatsapp" data-track-value="faq">${icon.whatsapp()} WhatsApp ${escapeHtml(brand.contact.whatsapp)}<span class="visually-hidden"> (opens WhatsApp)</span></a></p>
      <button class="btn btn--solid pfq__add" type="button" data-add="${addPayload(cardItem(p))}" data-qty-from="#pdp-qty" data-track="pdp_faq_add_to_bag">Add to bag · <span class="btn__price" data-line-price>${price}</span></button>
    </div>
    <div class="acc pfq__list">${items}</div>
  </div>
</section>`;
}
