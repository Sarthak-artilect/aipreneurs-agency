// Shopify port: sections/product-highlights.liquid (blocks: tile / bullet; the review block from the reviews app).
// Product 3 · Highlights (DESIGN-DIRECTION §5 Product row 3; CRO P13). What the product's own page prints beside its
// buy button, verbatim (lib/pdp.js):
//   - makeup pages: the four tiles ("Ayurvedic & Toxin-Free", "Safe for Kids 3–12 Yrs", "Edible-Safe Ingredients",
//     "Easily Washable"); the "No Dyes & Fragrances" badge is dropped (P-6: the ingredients list food-grade colours and
//     strawberry oil);
//   - body-care pages: their highlight bullets (minus the no-irritation promises, lib/product-content.js);
//   - the pouch: its "What's inside" lines; pages the crawl has no page for: the ✔ lines of their own description;
//   - "Reviewed by Ayurveda consultants (BAMS), 40+ yrs experience · Meet them ›" where the page prints it;
//   - the one review the page prints under its button (Taruni Singh, Meera Kapoor), verbatim, captioned "as shown on
//     our product pages" (it is the same review on many pages: it is not this product's review export).
// Motion: [data-reveal] (600 ms rise), staggered; phones the same.
import { escapeHtml, keep } from '../../lib/data.js';
import { icon } from '../../lib/icons.js';
import { pdp } from '../../lib/pdp.js';

export function render({ handle }) {
  const m = pdp(handle);
  let bullets = m.bullets;
  if (m.isPouch) {
    const i = m.d.intro.items.findIndex((it) => /^What.s inside:?$/i.test(it.text));
    bullets = i >= 0 ? m.d.intro.items.slice(i + 1).filter((it) => !it.label && !/^Whether/.test(it.text)).map((it) => it.text) : [];
  } else if (!m.tiles.length && !bullets.length) {
    bullets = m.d.intro.items.filter((it) => /^✔/.test(it.text)).map((it) => it.text.replace(/^✔️?\s*/, ''));
  }
  if (!m.tiles.length && !bullets.length && !m.review) return '<div hidden data-none></div>';
  return `<section class="phl section" data-section="highlights" aria-labelledby="phl-h">
  <div class="container phl__in">
    <h2 class="visually-hidden" id="phl-h">Highlights</h2>
    ${m.tiles.length ? `<ul class="phl__tiles" role="list" data-reveal-group="90">
      ${m.tiles.map((t) => `<li class="phl__t" data-reveal><span class="phl__ic" aria-hidden="true">${icon.sparkle()}</span><h3 class="phl__th">${keep(t.h)}</h3><p class="phl__tp">${keep(t.p)}</p></li>`).join('\n      ')}
    </ul>` : bullets.length ? `<ul class="phl__bul" role="list" data-reveal-group="70">
      ${bullets.map((b) => `<li data-reveal><span class="phl__ic" aria-hidden="true">${icon.sparkle()}</span><span>${keep(b)}</span></li>`).join('\n      ')}
    </ul>` : ''}
    <div class="phl__side">
      ${m.reviewedLine ? `<p class="phl__rev">Reviewed by Ayurveda consultants (BAMS), 40+ yrs experience · <a class="link" href="#experts">Meet them ›</a></p>` : ''}
      ${m.review ? `<figure class="phl__q" data-reveal>
        <blockquote><p>${escapeHtml(m.review.text)}</p></blockquote>
        <figcaption><span class="phl__qn">${escapeHtml(m.review.name)}</span> <span class="phl__qc">as shown on our product pages</span></figcaption>
      </figure>` : ''}
    </div>
  </div>
</section>`;
}
