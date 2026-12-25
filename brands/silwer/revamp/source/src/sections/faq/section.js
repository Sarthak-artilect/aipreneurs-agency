// Shopify port: sections/faq.liquid (collapsible blocks: question + answer; outputs FAQPage JSON-LD).
// Home 9 · FAQ (CRO H9): five questions with the FAQ page's own answers, verbatim (content/pages__faq.md): who it is
// for, size, delivery, returns, COD. Native <details>, all closed (page length), 60 px rows, 17 px text; the full FAQ
// stays on silwer.in (↗). The size answer marks its one cut ("…": the size chart it points to does not exist yet) and
// adds the product pages' fit line and a prefilled WhatsApp link for fit questions (CRO-SPEC "Size guide", S5).
import { escapeHtml, liveAttrs, liveMark } from '../../lib/data.js';
import { brand, livePages } from '../../lib/brand.js';
import { FAQ } from '../../lib/curation.js';
import { icon } from '../../lib/icons.js';

const extra = (f) => (f.fit || f.wa ? `<p class="fq__a fq__a--more">${f.fit ? escapeHtml(brand.fitLine) : ''}${f.wa ? ` <a class="link fq__wa" href="${brand.whatsapp.href}" target="_blank" rel="noopener" data-track="home_faq_whatsapp">${icon.whatsapp()}Questions about fit? WhatsApp us</a>` : ''}</p>` : '');

export function render() {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.fit ? `${f.a} ${brand.fitLine}` : f.a } })) };
  return `<section class="fq section" id="faq" aria-labelledby="fq-h">
  <div class="container fq__in">
    <div class="fq__head">
      <p class="t-eyebrow"><span class="num">06</span> · Questions</p>
      <h2 class="t-h2 fq__h" id="fq-h">Frequently Asked Questions</h2>
      <a class="link link--block" ${liveAttrs(livePages.faq.path)}>All questions${liveMark()}</a>
    </div>
    <div class="fq__list">
      ${FAQ.map((f) => `<details class="fq__i"><summary class="fq__q">${escapeHtml(f.q)}</summary><p class="fq__a">${escapeHtml(f.a)}</p>${extra(f)}</details>`).join('\n      ')}
    </div>
  </div>
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</section>`;
}
