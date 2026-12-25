// Shopify port: sections/offers-band.liquid (blocks: title, text, small print, link). Home §8 "Offers & extras" (CRO H7).
// Three real items, said once: the FLAT150 first-order code with its small print (pages__special-offers-discount-codes.md),
// bulk orders on WhatsApp +91 9871584456 (pages__contact-us.md: "For any bulk enquiry"), and personalisation (fix
// round 3, fact check: no add-on price until the client confirms which sets and what it costs). Whether FLAT150 is still live is in the footer's open questions. Static.
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';

const BULK_WA = `https://wa.me/919871584456?text=${encodeURIComponent('Hi! I have a bulk enquiry')}`;

export function render() {
  return `
<section class="offers section" data-section="offers" aria-labelledby="offers-h">
  <div class="container">
    <h2 class="t-h2 offers__h" id="offers-h">Offers &amp; extras</h2>
    <ul class="offers__list" role="list">
      <li class="offer">
        <p class="t-eyebrow">New here?</p>
        <p class="offer__t">Code <strong class="offer__code t-num">FLAT150</strong>: flat ₹150 off your first order</p>
        <p class="t-small">“USE CODE "FLAT150" FOR A FLAT 150 OFF on your 1st order.” These codes are not applicable on sale or stock clearance, and cannot be combined.</p>
      </li>
      <li class="offer">
        <p class="t-eyebrow">Bulk orders?</p>
        <p class="offer__t">Bulk orders on WhatsApp</p>
        <a class="btn btn--outline offer__btn" href="${BULK_WA}" target="_blank" rel="noopener" data-track="home_bulk_whatsapp">WhatsApp ${escapeHtml(brand.contact.bulk.whatsapp)}<span class="visually-hidden"> (opens in a new tab)</span></a>
      </li>
      <li class="offer">
        <p class="t-eyebrow">Make it yours</p>
        <p class="offer__t">Personalise your nightwear</p>
        <a class="btn btn--outline offer__btn" ${linkAttrs('/pages/personalisation')} data-track="home_personalise">See personalisation</a>
      </li>
    </ul>
  </div>
</section>`;
}
