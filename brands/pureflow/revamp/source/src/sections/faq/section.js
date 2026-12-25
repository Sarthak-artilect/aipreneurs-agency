// Shopify port: sections/faq.liquid (blocks: question + answer). Home 12 (CRO-SPEC H9). Seven questions verbatim from
// content/pages__faq.md (answers verbatim; the crawl's missing spaces after full stops restored), then delivery and
// returns from the policies (lib/brand.js policies, verbatim lines), then the WhatsApp help line (S5). Native
// <details>, no motion.
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { brand, policies } from '../../lib/brand.js';
import { whatsappLink, liveLink } from '../../lib/shell.js';

const QA = [
  { q: 'How Long Can I Wear PureFlow?', a: ['We recommend wearing PureFlow Nose Strips for a maximum of 8-10 hours for hygiene purposes. If you’re using them during workouts, remove them before showering post-session.', 'For those with conditions like a deviated septum or nasal valve collapse, switching to a fresh strip every 8 hours may provide the best results.'] },
  { q: 'Can I Use PureFlow for My Workouts?', a: ['Absolutely!', /* the next sentence (oxygen absorption, heart rate) is a physiological claim: left out */ 'PureFlow Nose Strips are designed for all kinds of sports and workouts, whether you’re into running, weightlifting, yoga, cycling, or even motocross. However, for high-contact sports like boxing, wrestling, or water-based activities, the strip’s wear time may be affected.', 'Pro Tip: Apply the strip at least 30 minutes before you start sweating for the best results!'] },
  { q: 'Will My Skin Peel Off?', a: ['Not at all! PureFlow Nose Strips are made from premium non-woven fabric, ensuring a secure but gentle hold. The adhesive is hypoallergenic and designed for sensitive skin, so it removes easily without causing irritation or peeling.'] },
  { q: 'Who should not use Nasal Strip?', a: ['Do not use if you are under 5 years of age', 'Do not use if you have severely sunburned nose'] },
  { q: 'Will I Suffocate?', a: ['Not at all! Your body is naturally designed to wake you up if breathing ever becomes difficult due to congestion—it’s smarter than we think!', 'Mouth breathing can actually trigger mucus production and nasal swelling, while nasal breathing helps prevent that. PureFlow Mouth Tape is also breathable and porous, allowing some airflow if needed.'] },
  { q: 'Who should not use Mouth Tape?', a: ['Do not use it if you have difficulty breathing through your nose. Avoid use if you are obese (BMI over 35) and not using a CPAP, or if you have very low blood pressure.', 'Do not use mouth tape if you have severe heart or respiratory issues, a cold, sinus infection, or ear infection.', 'Additionally, refrain from use if you have severely chapped lips, broken skin around the nose or mouth, or after consuming alcohol or sedatives.'] },
  { q: 'Will It Save My Marriage?', a: ['MAYBE...Ask your partner instead of us. The deal is that snoring and irritability from lack of rest are main drama starters. We could lend a hand with some of that.'] },
  { q: 'How long does delivery take?', a: [policies.shipping.lines[0], `${policies.shipping.lines[1]} · ${policies.shipping.lines[2]}`, policies.shipping.lines[3]], live: policies.shipping.live, label: 'Shipping policy' },
  { q: 'Can I return an order?', a: policies.returns.lines.slice(0, 4), live: policies.returns.live, label: 'Refund policy' },
];

export function render() {
  return `
<section class="faq section" data-section="faq" aria-labelledby="faq-h">
  <div class="container faq__in">
    <div class="faq__head">
      <p class="t-eyebrow">Is this safe?</p>
      <h2 class="t-h2" id="faq-h">Questions, answered by PureFlow</h2>
    </div>
    <div class="faq__list">
      ${QA.map((x) => `<details class="faq__i">
        <summary class="faq__q">${escapeHtml(x.q)}</summary>
        <div class="faq__a">${x.a.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}${x.live ? `<p>${liveLink(x.live, x.label, 'faq__link')}</p>` : ''}</div>
      </details>`).join('')}
      <div class="faq__help">
        <p class="faq__help-h">Still unsure? Ask PureFlow on WhatsApp</p>
        <p>${whatsappLink({ track: 'home_faq_whatsapp', msg: 'Hi PureFlow, I have a question about your nasal strips' })}<span class="faq__note t-small"> · ${escapeHtml(brand.contact.whatsappNote)} · <a class="faq__mail" href="mailto:${brand.contact.email}">${brand.contact.email}</a></span></p>
        <p>${liveLink('/pages/faq', 'All questions (FAQ)', 'faq__link')}</p>
      </div>
    </div>
  </div>
</section>`;
}
