// Shopify port: sections/footer.liquid (linklists "footer-shop", "footer" (policies); contact and social from
// settings_schema.json; payment marks as text). Shell S5, S6, S10 (CRO-SPEC §4; DESIGN-DIRECTION §5 "Footer").
// Mist surface, ink text, logo tile, one flow line on top. Every fact is from lib/brand.js (verbatim from source/).
// Contact: WhatsApp +91-7009562473 prefilled, "chat only, no calls" (the brand's "(No calling available)"), email.
// Payment marks UPI · VISA · MasterCard (COD only once confirmed). Policies: source/navigation.json footer labels.
// Links to pages outside the preview carry "↗" before the tap (toast on tap). The "Open questions for PureFlow"
// block holds every [needs client input] once, so pages stay free of draft furniture.
import { brand, nav, policies, openQuestions } from '../../lib/brand.js';
import { escapeHtml } from '../../lib/data.js';
import { liveLink, whatsappLink, paymentMarks } from '../../lib/shell.js';

export function render() {
  const year = new Date().getFullYear();
  return `
<footer class="site-footer" aria-labelledby="footer-h">
  <h2 class="visually-hidden" id="footer-h">PureFlow store information</h2>
  <span class="seam" aria-hidden="true"></span>
  <div class="foot container">
    <div class="foot__brand">
      <img class="foot__logo" src="${brand.logo.src}" width="${brand.logo.width}" height="${brand.logo.height}" alt="${escapeHtml(brand.logo.alt)}" loading="lazy" decoding="async">
      <p class="foot__line">Breathe better. Live better.</p>
      <p class="foot__shark t-readout">${escapeHtml(brand.sharkTank)}</p>
    </div>

    <nav class="foot__col" aria-labelledby="foot-shop">
      <h3 class="foot__h" id="foot-shop">Shop</h3>
      <ul role="list">${nav.shop.map((i) => `<li>${liveLink(i.live, i.label, 'foot__link')}</li>`).join('')}</ul>
    </nav>

    <section class="foot__col" aria-labelledby="foot-help">
      <h3 class="foot__h" id="foot-help">Help</h3>
      <ul role="list">
        <li>${whatsappLink({ track: 'footer_whatsapp', label: `WhatsApp ${brand.contact.whatsapp}`, cls: 'foot__link foot__link--strong' })}<span class="foot__note">${escapeHtml(brand.contact.whatsappNote)}</span></li>
        <li><a class="foot__link" href="mailto:${brand.contact.email}">${brand.contact.email}</a></li>
        <li>${liveLink('/pages/faq', 'Is this safe? (FAQ)', 'foot__link')}</li>
        <li>${liveLink(brand.blog.live, brand.blog.label, 'foot__link')}</li>
        <li><a class="foot__link" href="${brand.instagram.href}" target="_blank" rel="noopener">Instagram ${escapeHtml(brand.instagram.handle)}<span class="visually-hidden"> (opens Instagram)</span></a></li>
      </ul>
    </section>

    <section class="foot__col" aria-labelledby="foot-policy">
      <h3 class="foot__h" id="foot-policy">Policies</h3>
      <ul role="list">${nav.policies.map((i) => `<li>${liveLink(i.live, i.label, 'foot__link')}</li>`).join('')}</ul>
      <ul class="foot__facts t-readout" role="list">
        <li>${escapeHtml(policies.shipping.summary)}</li>
        <li>${escapeHtml(policies.returns.summary)}</li>
      </ul>
    </section>

    <div class="foot__pay">
      <p class="foot__h foot__h--inline">We accept</p>
      ${paymentMarks()}
    </div>

    <details class="foot__q">
      <summary class="foot__qs"><span>Open questions for PureFlow</span><span class="foot__qn t-readout">${openQuestions.length}</span></summary>
      <p class="t-small">This concept preview uses only facts from pureflowtape.com. These are the facts we still need from you; each one appears on the pages as <span class="needs-input">[needs client input]</span> where it matters.</p>
      <ol class="foot__ql">${openQuestions.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}</ol>
    </details>

    <div class="foot__base">
      <p>© ${year} PureFlow · <span class="needs-input">[Company name, address and GSTIN — needs client input]</span></p>
      <p>Concept preview, not the live store: nothing here is ordered. <span class="live-mark" aria-hidden="true">↗</span> marks a page on the live site.</p>
    </div>
  </div>
</footer>`;
}
