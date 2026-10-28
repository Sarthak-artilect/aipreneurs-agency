// Port: static HTML partial; on Shopify, sections/faq.liquid (question/answer blocks) + the FAQPage JSON-LD snippet.
// Default target: static HTML on Vercel (BRIEF A8 still open).
// FAQ (DD §5 row 10, COPY.md Home row 10 + "FAQ"), Paper scheme. Native <details> (no JS animation); each <summary>
// fires faq_open with question_id on expand (lib/track.js). The last answer carries the low-commitment WhatsApp
// link (prefill B, whatsapp_click, section faq). The same words are in the FAQPage JSON-LD (vite.config.js).
import { prefill } from '../../lib/brand.js';
import { whatsappAttrs } from '../../lib/track.js';
import { planLine } from '../../lib/plan-line.js';
import { FAQS, FAQ_TITLE, ASK_LINK, fillPlaceholders } from './content.js';

const wrap = (s) => `<span class="needs-input">${s}</span>`;

export function render() {
  const items = FAQS.map((f) => `<details class="faq__item" data-reveal>
        <summary class="faq__q" data-track="faq_open" data-track-section="faq" data-track-question_id="${f.id}">
          <span>${f.q}</span><span class="faq__icon" aria-hidden="true"></span>
        </summary>
        <div class="faq__a">
          <p>${fillPlaceholders(f.a, wrap)}</p>
          ${f.ask ? `<p class="faq__ask"><a class="text-link" ${whatsappAttrs(prefill.B, 'faq')}>${ASK_LINK}</a></p>` : ''}
        </div>
      </details>`).join('\n      ');
  return `<section class="faq" id="faq" data-scheme="paper" data-section="faq" aria-labelledby="faq-title">
  ${planLine()}
  <div class="container faq__inner">
    <h2 class="t-h2 faq__title" id="faq-title" data-reveal>${FAQ_TITLE}</h2>
    <div class="faq__list" data-reveal-group="60">
      ${items}
    </div>
  </div>
</section>`;
}
