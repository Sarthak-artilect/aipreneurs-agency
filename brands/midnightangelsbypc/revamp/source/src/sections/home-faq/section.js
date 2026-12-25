// Shopify port: sections/faq.liquid (blocks: question + answer richtext). Home §10 (CRO H9). The five buying questions
// (size, delivery, tracking, international, returns + the final-sale rule from pages__exchange-or-return-form.md), every answer verbatim from pages__faqs.md, the returns answer from policies__refund-policy.md
// (via brand.js policies: the Return/Refund paragraph in order, then the damaged-product rule apart), and a "More answers"
// link to the store's FAQ page. Native <details>, no motion beyond the browser's own. Phone: one column. ≥ 1024 px (fix
// round 3): heading + More answers left (5 fr), accordion right (7 fr), the founders band's grid.
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { policies } from '../../lib/brand.js';

const FAQ = [
  { q: 'How do I select my size?', a: ["A size chart is given under each product along with the product description. We'd request you to read it thoroughly before ordering or WhatsApp us on +919871584456 help you understand the sizing better."] },
  { q: 'I just placed my order. When will I receive it?', a: [
    'Standard Shipping time is 5-7 working days for all orders (except PERSONALISED items)',
    'Express Shipping time is 2-3 working days for all orders (except PERSONALISED items)',
    'Personalised items may take 3-4 days longer to dispatch.',
    'ORDERS PLACED DURING ANY WEBSITE WIDE SALE SHIPPING TIME IS 12-15 WORKING DAYS APPROX.',
  ] },
  { q: 'How can I track my order?', a: ['To track your order, WhatsApp on +918851202616 / 7428384525 or email on help@midnightangelsbypc.com and one of our team member will revert within 24 hours. Our agents are available from MON-SAT 10AM-7PM ONLY.'] },
  { q: 'Do you ship internationally?', a: ['Yes! Our website ships WORLDWIDE. You can shop directly from www.midnightangelsbypc.com'] },
  { q: 'How do returns work?', a: [...policies.returns.lines, policies.returns.exclusions, `Damaged piece: ${policies.returns.damaged}`] },
];

export function render() {
  return `
<section class="faq section" data-section="faq" aria-labelledby="faq-h">
  <div class="container faq__in">
    <div class="faq__side">
      <h2 class="t-h2" id="faq-h">Questions, answered</h2>
      <a class="faq__more link-underline" ${linkAttrs('/pages/faqs')} data-track="home_faq_more">More answers <span aria-hidden="true">→</span></a>
    </div>
    <div class="faq__list">
      ${FAQ.map((f) => `
      <details class="faq__item">
        <summary class="faq__q">${escapeHtml(f.q)}<span class="faq__icon" aria-hidden="true"></span></summary>
        <div class="faq__a">${f.a.map((l) => `<p>${escapeHtml(l)}</p>`).join('')}</div>
      </details>`).join('')}
    </div>
  </div>
</section>`;
}
