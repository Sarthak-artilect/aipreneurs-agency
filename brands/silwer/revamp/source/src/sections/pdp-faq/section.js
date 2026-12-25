// Shopify port: sections/faq.liquid (the same section as home's; the product template's own blocks).
// Product 9 · PRODUCT FAQ (CRO P16). Five questions with the FAQ page's own answers, verbatim (content/pages__faq.md):
// size (its one cut marked "…", plus the fit line and a prefilled WhatsApp link), delivery, returns, COD, and the
// brand's own answer for foot conditions ("we're a footwear brand, not a medical provider"). Home's FAQ markup and
// styles (sections/faq). Motion: none.
import { escapeHtml, liveAttrs, liveMark } from '../../lib/data.js';
import { brand, livePages } from '../../lib/brand.js';
import { FAQ } from '../../lib/curation.js';
import { FAQ_CONDITIONS } from '../../lib/product-content.js';
import { icon } from '../../lib/icons.js';

const LIST = [...FAQ.slice(1), FAQ_CONDITIONS]; // size, delivery, returns, COD (home's, verbatim) + foot conditions
const extra = (f) => (f.fit || f.wa ? `<p class="fq__a fq__a--more">${f.fit ? escapeHtml(brand.fitLine) : ''}${f.wa ? ` <a class="link fq__wa" href="${brand.whatsapp.href}" target="_blank" rel="noopener" data-track="product_whatsapp">${icon.whatsapp()}Questions about fit? WhatsApp us</a>` : ''}</p>` : '');

export function render() {
  // structured data: each FAQ answer as the FAQ page states it (the fit line shown under the size answer is not part of it)
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: LIST.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  return `<section class="fq fq--pdp section" id="faq" aria-labelledby="fq-h">
  <div class="container fq__in">
    <div class="fq__head">
      <p class="t-eyebrow">Questions</p>
      <h2 class="t-h3 fq__h" id="fq-h">Before you order</h2>
      <a class="link link--block" ${liveAttrs(livePages.faq.path)} data-track="product_faq_all">All questions${liveMark()}</a>
    </div>
    <div class="fq__list">
      ${LIST.map((f) => `<details class="fq__i"><summary class="fq__q">${escapeHtml(f.q)}</summary><p class="fq__a">${escapeHtml(f.a)}</p>${extra(f)}</details>`).join('\n      ')}
    </div>
  </div>
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</section>`;
}
