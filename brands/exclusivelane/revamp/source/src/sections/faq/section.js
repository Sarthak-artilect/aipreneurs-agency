// Shopify port: sections/faq.liquid (question / answer blocks) + FAQPage JSON-LD.
// Home #12 (DESIGN-DIRECTION §5; CRO-SPEC H9): six questions, every answer line verbatim (lib/brand.js homeFaq, each with
// its content file): free shipping on prepaid, COD and its ₹49, damaged / wrong / different + reverse pickup, delivery
// time (the ONE placeholder: the site says both 3–5 and 7–10 business days), bulk + GST invoice, why pieces vary.
// Accordion: native <details>, the first one open; input-driven, nothing moves at rest.
import { escapeHtml } from '../../lib/data.js';
import { homeFaq, missing, waLink } from '../../lib/brand.js';
import { icon } from '../../lib/components/icons.js';

export function render() {
  const items = homeFaq.map((f, i) => `<details class="acc__item"${i === 0 ? ' open' : ''}>
      <summary class="acc__q">${escapeHtml(f.q)}</summary>
      <div class="acc__a">${f.ask ? `<p>${missing[f.ask]()}</p>` : ''}${f.a.map((t) => `<p>${escapeHtml(t)}</p>`).join('')}</div>
    </details>`).join('');
  return `<section class="fq section" data-section="faq" aria-labelledby="fq-h">
  <div class="container fq__in">
    <div class="fq__head" data-reveal>
      <p class="t-eyebrow">Before you order</p>
      <h2 id="fq-h">Questions, answered in our own words</h2>
      <p class="fq__help">Something else? <a class="t-link fq__wa" href="${escapeHtml(waLink('Hi ExclusiveLane, I have a question'))}" target="_blank" rel="noopener" data-track="home_faq_whatsapp">${icon.whatsapp()} WhatsApp +91 9599198374</a></p>
    </div>
    <div class="acc fq__list">${items}</div>
  </div>
</section>`;
}
