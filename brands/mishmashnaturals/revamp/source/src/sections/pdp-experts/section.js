// Shopify port: sections/product-experts.liquid (blocks: consultant, certificate image, event).
// Product 9 · Experts + AYUSH (DESIGN-DIRECTION §5 Product row 9; beauty add-on "certification evidence"). Verbatim from
// the product pages' own block (content/products__natural-radiance-…-combo.md "Expert-Guided & Child-Safe"): the lede,
// the three consultants with the credit lines the PRODUCT pages print (the home page words two of them differently:
// client to confirm, missing.md note 12); never a quote from them (none exists). "We are Ayush Certified" with the FAQ's
// precise wording, as text only: the photo the live page shows beside it (Natural Radiance gallery -18) is a Chem Master
// organic-material declaration, not an AYUSH certificate (fix round 1, F1; client question: the certificate image). "As Seen in Top Kids' Exhibitions": the four stalls (content/pages__previous-events.md), never the
// organiser's award. Motion: [data-reveal].
import { escapeHtml, keep, liveAttrs, liveMark } from '../../lib/data.js';

const LEDE = 'Our formulations are reviewed by experienced Ayurvedic and dermatology consultants to ensure safety for children.';
const EXPERTS = [
  { name: 'Dr. S.P. Singh', ini: 'SP', cred: 'Ayurveda Consultant (BAMS) · Previous Founder Nagarjuna Pharmaceutical (Ayurvedic medicine & Personal Care)', yrs: '40 yrs Experience' },
  { name: 'Dr. Era Singh', ini: 'ES', cred: 'Ayurveda Consultant (BAMS)', yrs: '40 yrs Experience' },
  { name: 'Dr. Umesh Aggarwal', ini: 'UA', cred: 'Ayurveda Consultant (BAMS)', yrs: '37 yrs Experience' },
];
const AYUSH = 'Our products are Ayurvedic. The ingredients are naturally sourced, our formulations are AYUSH approved, and the manufacturing facility is certified by the Department of AYUSH.';
const STALLS = [['Hyderabad', 'The carousel Co'], ['Indore', 'Humpy Bumpy'], ['Mumbai', 'KidTown Fair Exhibition'], ['Bangalore', 'Sunday Soul Sante Bangalore']];

export function render() {
  return `<section class="pex section" id="experts" data-section="experts" data-chapter="safe" aria-labelledby="pex-h">
  <div class="container pex__in">
    <div class="pex__head">
      <h2 class="t-h2 pex__h" id="pex-h">Expert-Guided &amp; Child-Safe</h2>
      <p class="t-lede pex__lede">${escapeHtml(LEDE)}</p>
    </div>
    <ul class="pex__list" role="list" data-reveal-group="90">
      ${EXPERTS.map((e) => `<li class="pex__e" data-reveal><span class="pex__ini" aria-hidden="true">${e.ini}</span><div><h3 class="pex__n">${escapeHtml(e.name)}</h3><p class="pex__c">${escapeHtml(e.cred)}</p><p class="pex__y">${escapeHtml(e.yrs)}</p></div></li>`).join('\n      ')}
    </ul>
    <div class="pex__cert" data-reveal>
      <p class="pex__ch">We are Ayush Certified</p>
      <p class="pex__ct">${keep(AYUSH)}</p>
    </div>
    <div class="pex__stalls">
      <h3 class="pex__sh">As Seen in Top Kids’ Exhibitions</h3>
      <ul class="pex__sl" role="list">${STALLS.map(([c, e]) => `<li><strong>${escapeHtml(c)}</strong> ${escapeHtml(e)}</li>`).join('')}</ul>
      <a class="link link--block" ${liveAttrs('/pages/previous-events')}>Our events${liveMark()}</a>
    </div>
  </div>
</section>`;
}
