// Shopify port: sections/collapsible-content.liquid (FAQ page blocks). Six questions, answers verbatim from
// pages__frequently-asked-questions-faq.md (lib/data.js faq). Native <details>: works without JS, keyboard-ready.
import { faq, escapeHtml, LIVE_ORIGIN, brand } from '../../lib/data.js';

// render({ only }) shows a subset by exact question (PDP: shipping, payments, care, repairs), same verbatim answers.
export function render({ only = null, eyebrow = 'Before you buy' } = {}) {
  const items = only ? only.map((q) => faq.find((f) => f.q === q)).filter(Boolean) : faq;
  return `
<section class="faq section" data-sky-follow aria-labelledby="faq-title">
  <div class="container faq__inner">
    <div class="faq__head">
      <p class="eyebrow">${escapeHtml(eyebrow)}</p>
      <h2 class="h2" id="faq-title">Questions, <span class="italic metal">answered</span></h2>
      <p class="small faq__help">Still unsure? <a class="link-underline" href="${brand.whatsapp.url}" target="_blank" rel="noopener">WhatsApp us <span aria-hidden="true">↗</span><span class="visually-hidden"> (opens WhatsApp)</span></a><br><a class="link-underline" href="mailto:${brand.contact.email}">${brand.contact.email}</a><br><a class="link-underline" href="tel:${brand.contact.phone.replace(/\s/g, '')}">${brand.contact.phone}</a></p>
    </div>
    <div class="faq__list">
      ${items.map((f, i) => `<details class="faq__item"${i === 0 ? ' open' : ''}>
        <summary class="faq__q"><span>${escapeHtml(f.q)}</span><span class="faq__icon" aria-hidden="true"></span></summary>
        <div class="faq__a">${f.a.map((a) => `<p>${escapeHtml(a)}</p>`).join('')}</div>
      </details>`).join('')}
      <a class="faq__all mono link-underline" href="${LIVE_ORIGIN}/pages/frequently-asked-questions-faq" target="_blank" rel="noopener">All FAQs on the live store ↗</a>
    </div>
  </div>
</section>`;
}
