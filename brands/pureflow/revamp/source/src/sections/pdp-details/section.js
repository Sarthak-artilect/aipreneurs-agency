// Shopify port: sections/product-details.liquid (collapsible rows: product metafields). Product 7 (DESIGN-DIRECTION §5
// Product row 7; CRO-SPEC P14, add-ons "pieces per pack", "test and regulatory evidence beside the claim").
// Accordions verbatim from content/products__pureflow-nasal-strips.md (How to use? · When to wear? · Material used? ·
// Age Restrictions?), strips per pack from source/products.json, the quality wording verbatim from
// content/pages__faq.md ("Is this safe?"). Dimensions and pack contents are not in source/: one visible placeholder.
// The registration number is in the footer's open questions (one placeholder per component). Native <details>, no motion.
import { escapeHtml, getProduct, needsInput } from '../../lib/data.js';
import { packCount } from '../../lib/catalogue.js';

const P = getProduct('pureflow-nasal-strips');
const ROWS = [
  { q: 'How to use?', a: ['Make sure your nose is clean and dry to ensure optimal adhesion.', 'Remove the backing from the strip.', 'Position the strip across the bridge of your nose, ensuring it is centered and firmly in place.'], list: true },
  { q: 'When to wear?', a: ['Honestly, it can be worn anytime. It’s ideal for use:', 'While Sleeping: To reduce snoring, improve airflow, and enhance sleep quality.', 'During Exercise: To boost oxygen intake and optimize athletic performance.'] },
  { q: 'Material used?', a: ['What Makes PureFlow Nose Strip Great?', 'Ultra Strong single spring band', 'Soft hypoallergenic non-woven fabric'] },
  { q: 'Age Restrictions?', a: ['Our PureFlow Nasal Strips can be used by anyone over 5 years of age'] },
];
const QUALITY = [
  'Our products are manufactured in a state-of-the-art facility that is ISO-certified for quality assurance.',
  'Our manufacturer follows RoHS guidelines, ensuring that our nasal strips and mouth tapes are free from hazardous substances.',
  'Our officially registered medical devices in India are designed with your well-being in mind, providing safe and effective solutions you can trust.',
];

export function render() {
  const packs = P.options[1].values.map(packCount).join(' / ');
  return `
<section class="pdt" data-section="pdp-details" aria-labelledby="pdt-h">
  <div class="container pdt__in">
    <h2 class="t-h3" id="pdt-h">Details</h2>
    <div class="pdt__list">
      ${ROWS.map((r, i) => `<details class="faq__i"${i === 0 ? ' open' : ''}>
        <summary class="faq__q">${escapeHtml(r.q)}</summary>
        <div class="faq__a">${r.list ? `<ol class="pdt__ol">${r.a.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ol>` : r.a.map((x) => `<p>${escapeHtml(x)}</p>`).join('')}</div>
      </details>`).join('')}
      <details class="faq__i">
        <summary class="faq__q">What’s in a pack?</summary>
        <div class="faq__a"><p>Strips per pack: <span class="t-mono">${packs}</span>, in Black or Transparent.</p><p>${needsInput('Strip dimensions and pack contents')}</p></div>
      </details>
      <details class="faq__i">
        <summary class="faq__q">Is this safe?</summary>
        <div class="faq__a">${QUALITY.map((x) => `<p>${escapeHtml(x)}</p>`).join('')}</div>
      </details>
    </div>
  </div>
</section>`;
}
