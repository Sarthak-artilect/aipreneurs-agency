// Shopify port: sections/collection-faq.liquid (question / answer blocks) + FAQPage JSON-LD.
// Collection #8 (DESIGN-DIRECTION §5; SEO, care): the collection page's own three questions, answers cut to their own
// sentences (lib/curation.js COLL_FAQ, collections__spice-boxes.md): what goes in a spice box; cleaning a wooden box
// ("wiping it with the help of a dry clean cloth"); storing spices. A WhatsApp help line for anything else (prefilled).
// Accordion: native <details>, the first open; input-driven, nothing moves at rest.
import { escapeHtml } from '../../lib/data.js';
import { waLink } from '../../lib/brand.js';
import { COLL_FAQ } from '../../lib/curation.js';
import { icon } from '../../lib/components/icons.js';

export function render() {
  const items = COLL_FAQ.map((f, i) => `<details class="acc__item"${i === 0 ? ' open' : ''}>
      <summary class="acc__q">${escapeHtml(f.q)}</summary>
      <div class="acc__a">${f.a.map((t) => `<p>${escapeHtml(t)}</p>`).join('')}</div>
    </details>`).join('');
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: COLL_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') } })) };
  return `<section class="cfq section" data-section="coll-faq" aria-labelledby="cfq-h">
  <div class="container cfq__in">
    <div class="cfq__head" data-reveal>
      <p class="t-eyebrow">About spice boxes</p>
      <h2 id="cfq-h">Filling, cleaning, storing</h2>
      <p class="cfq__help">A question about one box? <a class="t-link" href="${escapeHtml(waLink('Hi ExclusiveLane, I have a question about a spice box'))}" target="_blank" rel="noopener" data-track="collection_faq_whatsapp">${icon.whatsapp()} WhatsApp +91 9599198374</a></p>
    </div>
    <div class="acc cfq__list">${items}</div>
  </div>
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</section>`;
}
