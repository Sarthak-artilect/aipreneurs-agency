// Shopify port: sections/faq.liquid (the same section as home, with the Nasal Strip FAQ blocks). Product 10
// (DESIGN-DIRECTION §5 Product row 10; CRO-SPEC P16). The four Nasal Strip FAQs and the disclaimer "Who should not use
// Nasal Strip?", verbatim from content/pages__faq.md (the crawl's missing spaces after full stops restored; the
// workouts answer leaves out its physiological sentence, as on home), then delivery and returns from the policies and
// the WhatsApp help line (S5). Styles: faq/section.css. Native <details>, no motion.
import { escapeHtml } from '../../lib/data.js';
import { brand, policies } from '../../lib/brand.js';
import { whatsappLink, liveLink } from '../../lib/shell.js';

const QA = [
  { q: 'Who is PureFlow for?', a: ['Everyone! If you snore, struggle with sleep, wake up with a dry mouth, or want to improve your workouts, give PureFlow Nose Strips a try. Many people think they’re breathing well through their nose—until they try PureFlow and experience a whole new level of airflow.'] },
  { q: 'How Long Can I Wear PureFlow?', a: ['We recommend wearing PureFlow Nose Strips for a maximum of 8-10 hours for hygiene purposes. If you’re using them during workouts, remove them before showering post-session.', 'For those with conditions like a deviated septum or nasal valve collapse, switching to a fresh strip every 8 hours may provide the best results.'] },
  { q: 'Can I Use PureFlow for My Workouts?', a: ['Absolutely!', 'PureFlow Nose Strips are designed for all kinds of sports and workouts, whether you’re into running, weightlifting, yoga, cycling, or even motocross. However, for high-contact sports like boxing, wrestling, or water-based activities, the strip’s wear time may be affected.', 'Pro Tip: Apply the strip at least 30 minutes before you start sweating for the best results!'] },
  { q: 'Will My Skin Peel Off?', a: ['Not at all! PureFlow Nose Strips are made from premium non-woven fabric, ensuring a secure but gentle hold. The adhesive is hypoallergenic and designed for sensitive skin, so it removes easily without causing irritation or peeling.'] },
  { q: 'Important Disclaimer - Who should not use Nasal Strip?', a: ['Do not use if you are under 5 years of age', 'Do not use if you have severely sunburned nose'] },
  { q: 'How long does delivery take?', a: [policies.shipping.lines[0], `${policies.shipping.lines[1]} · ${policies.shipping.lines[2]}`, policies.shipping.lines[3]], live: policies.shipping.live, label: 'Shipping policy' },
  { q: 'Can I return an order?', a: policies.returns.lines.slice(0, 4), live: policies.returns.live, label: 'Refund policy' },
  { q: 'How do I cancel a subscription?', a: policies.subscription.lines },
];

export function render() {
  return `
<section class="faq section pfaq" data-section="pdp-faq" aria-labelledby="pfaq-h">
  <div class="container faq__in">
    <div class="faq__head">
      <p class="t-eyebrow">Nasal Strip FAQ</p>
      <h2 class="t-h2" id="pfaq-h">Questions, answered by PureFlow</h2>
    </div>
    <div class="faq__list">
      ${QA.map((x) => `<details class="faq__i">
        <summary class="faq__q">${escapeHtml(x.q)}</summary>
        <div class="faq__a">${x.a.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}${x.live ? `<p>${liveLink(x.live, x.label, 'faq__link')}</p>` : ''}</div>
      </details>`).join('')}
      <div class="faq__help">
        <p class="faq__help-h">Still unsure? Ask PureFlow on WhatsApp</p>
        <p>${whatsappLink({ track: 'pdp_faq_whatsapp', msg: 'Hi PureFlow, I have a question about the Pro Nasal Strips' })}<span class="faq__note t-small"> · ${escapeHtml(brand.contact.whatsappNote)} · <a class="faq__mail" href="mailto:${brand.contact.email}">${brand.contact.email}</a></span></p>
        <p>${liveLink('/pages/faq', 'All questions (FAQ)', 'faq__link')}</p>
      </div>
    </div>
  </div>
</section>`;
}
