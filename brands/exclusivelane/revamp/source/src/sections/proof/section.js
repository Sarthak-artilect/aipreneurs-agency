// Shopify port: sections/proof-quote.liquid (three review blocks + a product list; counts from the review app's metafields).
// Home #9 (DESIGN-DIRECTION §5; CRO-SPEC H6): "Where's it from?", the proof band on neel.
//   Lead quote, verbatim (pages__reviews.md): "everyone i've gifted this to has asked where it's from lol. Packaging was
//   sturdy and nothing arrived broken." — Gauri Bansal. Store count, verbatim: "from 1342 reviews".
//   Two more store reviews, verbatim openings: emma ("Lovely gift idea") and Shankar Shome ("Great service and excellent
//   product"). Store reviews are store proof only: none is attached to a product.
//   Count strip → product pages, each with the count its own live page shows (lib/curation.js REVIEWS): 67 · 38 · 36 · 32.
//   No stars, no average, no press names (the site shows no average and gives no press links).
// Motion: quiet fade up only (a review is read, not performed; §4.9).
import { escapeHtml, linkAttrs, productPath, getProduct, shortName, reviewsOf, fmtCount } from '../../lib/data.js';
import { storeReviews } from '../../lib/brand.js';
import { PROOF_PRODUCTS } from '../../lib/curation.js';

const quote = (r) => `“${escapeHtml(r.text)}${r.cut ? ' …' : ''}”`;

export function render() {
  const { lead, more, count } = storeReviews;
  const strip = PROOF_PRODUCTS.map(getProduct).filter((p) => p?.available && reviewsOf(p)).map((p) =>
    `<li><a class="pf__prod" ${linkAttrs(productPath(p.handle))} data-track="home_proof_product" data-track-value="${escapeHtml(p.handle)}"><span class="pf__prod-n t-num">${fmtCount(reviewsOf(p))} reviews</span><span class="pf__prod-name live-mark">${escapeHtml(shortName(p))}</span></a></li>`).join('');
  return `<section class="pf" data-section="proof" aria-labelledby="pf-h">
  <div class="container pf__in">
    <h2 class="pf__h" id="pf-h" data-reveal>Where's it from?</h2>
    <figure class="pf__lead" data-reveal>
      <blockquote><p>${quote(lead)}</p></blockquote>
      <figcaption><span class="pf__who">${escapeHtml(lead.name)}</span><span class="pf__src">Store review · ${escapeHtml(count)}</span></figcaption>
    </figure>
    <ul class="pf__more" role="list" data-reveal-group="90">${more.map((r) => `
      <li class="pf__card" data-reveal>
        <figure>
          <blockquote>${r.title ? `<p class="pf__title">${escapeHtml(r.title)}</p>` : ''}<p>${quote(r)}</p></blockquote>
          <figcaption><span class="pf__who">${escapeHtml(r.name)}</span><span class="pf__src">Store review</span></figcaption>
        </figure>
      </li>`).join('')}
    </ul>
    <div class="pf__strip" data-reveal>
      <p class="t-eyebrow">Review counts on the product pages</p>
      <ul class="pf__prods" role="list">${strip}</ul>
    </div>
  </div>
</section>`;
}
