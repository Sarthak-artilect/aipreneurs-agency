// Shopify port: sections/next-step.liquid (three blocks: featured product, link, contact). Platform port: custom component.
// Next step (V2-PLAN §5 Shop All "Pairs with / next step"; CRO audit "Page ends with a next step"): the page ends on
// three real ways forward, no dead end:
//   1. the one pack built in this preview, in full: 24g Whey Protein Concentrate | 1Kg Pack | Cocoa (products.json:
//      ₹3,899, ★4.5 (1,396), ₹/kg from the listed price) → its product page (collection_next_pdp);
//   2. the proof: "Every batch tested. Every result public" + the NABL line (pages__testing-proof.md) → Check test
//      reports (collection_reports);
//   3. contact: WhatsApp and email with the hours (contactus.md) (collection_whatsapp, collection_email).
// Motion, the same on phones and desktop: the three cells rise in view (initReveals); the pouch drifts up on desktop
// hover only as decoration (no information behind it).
import { escapeHtml, formatPrice, getProduct, packCut, linkAttrs, sizeOf, perKg } from '../../lib/data.js';
import { brand, reportsHref } from '../../lib/brand.js';

export function render() {
  const p = getProduct('whey-protein-2');
  const pouch = packCut('whey');
  const c = brand.contact;
  const [name] = p.title.split(' | ');
  return `
<section class="snext" aria-labelledby="snext-h">
  <div class="container">
    <h2 class="snext__h t-display" id="snext-h" data-reveal="widen"><span class="line">Next step</span></h2>
    <ul class="snext__grid" role="list" data-reveal-group="90">
      <li class="snext__cell snext__cell--pdp" data-pack="whey" data-reveal>
        ${pouch ? `<img class="snext__pouch" src="${pouch.src}" srcset="${pouch.srcset}" sizes="(max-width: 767px) 40vw, 16vw" width="${pouch.width}" height="${pouch.height}" alt="" loading="lazy" decoding="async">` : ''}
        <div class="snext__body">
          <p class="t-eyebrow">See one pack in full</p>
          <h3 class="snext__name">${escapeHtml(name.replace(/^\d+g\s+/, ''))}</h3>
          <p class="snext__var t-mono">${escapeHtml(sizeOf(p.title))}</p>
          <p class="snext__meta t-mono"><span class="t-price">${formatPrice(p.price_min)}</span> <span>${escapeHtml(perKg(p.price_min, 1))}</span> <span><span aria-hidden="true">★</span>${escapeHtml(String(p.rating))}<span class="visually-hidden"> out of 5</span> (${Number(p.review_count).toLocaleString('en-IN')})</span></p>
          <a class="btn btn--solid snext__go" ${linkAttrs(`/product/${p.handle}`)} data-track="collection_next_pdp">View the product <span aria-hidden="true">→</span></a>
        </div>
      </li>
      <li class="snext__cell" data-reveal>
        <p class="t-eyebrow">The proof</p>
        <h3 class="snext__t">${escapeHtml(brand.lines.everyBatch.text)}</h3>
        <p class="snext__p">${escapeHtml(brand.lines.nabl.text)}</p>
        <a class="btn btn--ghost snext__go" href="${escapeHtml(reportsHref)}" target="_blank" rel="noopener" data-track="collection_reports">Check test reports<span class="visually-hidden"> (opens the live site)</span> <span aria-hidden="true">↗</span></a>
      </li>
      <li class="snext__cell" data-reveal>
        <p class="t-eyebrow">Questions?</p>
        <h3 class="snext__t">Write to us.</h3>
        <p class="snext__p t-mono">${escapeHtml(c.hours)}</p>
        <a class="btn btn--ghost snext__go" href="${escapeHtml(c.whatsappHref)}" target="_blank" rel="noopener" data-track="collection_whatsapp">WhatsApp ${escapeHtml(c.whatsapp)}<span class="visually-hidden"> (opens WhatsApp)</span></a>
        <a class="snext__mail t-mono" href="${escapeHtml(c.emailHref)}" data-track="collection_email">${escapeHtml(c.email)}</a>
      </li>
    </ul>
  </div>
</section>`;
}
