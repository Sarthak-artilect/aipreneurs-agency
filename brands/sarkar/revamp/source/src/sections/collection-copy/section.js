// Shopify port: sections/collection-copy.liquid (collapsible richtext = collection.description; FAQ blocks → FAQPage JSON-LD).
// DESIGN-DIRECTION §5 Collection #9: collapsed <details>. The brand-voice SEO copy needs client approval, so it is a
// visible placeholder. The live block is not reused where it conflicts with the product pages (§6): "Eau de Parfum"
// vs "parfum at 25% oil concentration" (designer note kept in the pitch notes, not on the page). Only the three live FAQ answers that make neither claim
// are kept, verbatim (content/collections__shop-all.md).
import './section.css';
import { escapeHtml, needsInput } from '../../lib/data.js';

const FAQ = [
  ['Where can I buy Sarkar Perfume online?', 'You can buy authentic Sarkar Perfumes directly from the official Sarkar website for guaranteed authenticity and the latest product launches.'],
  ['Which Sarkar perfume should I choose?', 'Each fragrance has a unique scent profile. Whether you prefer fresh, woody, leather, or oud-based fragrances, the Sarkar collection offers options for different preferences and occasions.'],
  ['Is this the official Sarkar Perfume website?', 'Yes. This is the official online destination to explore and purchase Sarkar Perfumes by Bhuvan Bam.'],
];

export function render() {
  return `<section class="ccopy" id="about-collection" data-square="light" aria-labelledby="ccopy-title">
  <div class="container">
    <details class="ccopy__d">
      <summary class="ccopy__sum"><h2 class="ccopy__title" id="ccopy-title">About the collection</h2><span class="ccopy__icon" aria-hidden="true"></span></summary>
      <div class="ccopy__body">
        <p>${needsInput('Brand-voice SEO copy, client approval')}</p>
        <h3 class="ccopy__faqh">Frequently Asked Questions</h3>
        <dl class="ccopy__faq">${FAQ.map(([q, a]) => `<div><dt>${escapeHtml(q)}</dt><dd>${escapeHtml(a)}</dd></div>`).join('')}</dl>
      </div>
    </details>
  </div>
</section>`;
}
