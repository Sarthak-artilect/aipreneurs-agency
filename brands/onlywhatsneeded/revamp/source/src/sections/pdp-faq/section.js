// Platform port: ACCORDION "Questions? Ask Away. We've got the answers!" (same widget + FAQPage JSON-LD, P-17).
// Shopify-style: sections/collapsible-content.liquid. DESIGN-DIRECTION §5 product row 10. The PDP accordion's 10
// questions are read from the live-page screenshot (footnote); their answers load client-side and were not captured,
// so they collapse to one plain sentence-case line (the open item sits in the footer's needs list; another product's
// answers are never borrowed). W2: the row says "See 10 more questions (answers to come)" (13 distinct questions
// exist, the cancel question repeats; never "all 14"), and the duplicate "All FAQs" link under it is gone. First, the
// 4 Q&As of /pages/faqs, verbatim (lib/brand.js faqs). JSON-LD covers only the Q&As with real answer text (faqLd, used by the page head).
import { escapeHtml } from '../../lib/data.js';
import { faqs } from '../../lib/brand.js';
import { srcMark } from '../../lib/chapter.js';
import { pdpQuestions, FAQ_SOURCE } from '../../lib/pdp.js';
import { pdpHead } from '../../lib/pdp-ui.js';

const item = (q, a, i) => `<li class="pfaq__i"><details class="pfaq__d">
  <summary class="pfaq__q"><span class="pfaq__n t-num">${String(i + 1).padStart(2, '0')}</span><span>${escapeHtml(q)}</span><span class="pfaq__plus" aria-hidden="true"></span></summary>
  <div class="pfaq__a">${a}</div>
</details></li>`;

export function render() {
  // Title verbatim (pages.json widget title), set as two display lines + the sub line.
  return `
<section class="psec pfaq" id="faq" aria-labelledby="faq-h">
  <div class="container pfaq__grid">
    <div>${pdpHead('faq-h', "FAQ's", ['Questions?', 'Ask Away.'], { sub: "We've got the answers!" })}</div>
    <div class="pfaq__lists">
      <h3 class="pfaq__h t-mono">From our FAQs page</h3>
      <ol class="pfaq__list" role="list">${faqs.map((f, i) => item(f.q, `<p>${escapeHtml(f.a)}</p>`, i)).join('')}</ol>
      <details class="pfaq__more-q">
        <summary class="pfaq__sum t-mono"><span class="pfaq__sumt">See ${pdpQuestions.length} more questions (answers to come)${srcMark(FAQ_SOURCE)}</span></summary>
        <ol class="pfaq__qs t-mono" start="${faqs.length + 1}">${pdpQuestions.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}</ol>
      </details>
    </div>
  </div>
</section>`;
}

/** FAQPage JSON-LD: only Q&As whose answer text is in source/ (the 4 of /pages/faqs). */
export const faqLd = import.meta.env.SSR ? () => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}) : null;
