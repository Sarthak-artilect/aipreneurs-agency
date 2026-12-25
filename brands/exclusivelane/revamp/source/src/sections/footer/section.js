// Shopify port: sections/footer.liquid (+ snippets/payment-marks.liquid, linklists footer-shop / footer-help / footer-about).
// Footer (CRO-SPEC S5, S6, S10; DESIGN-DIRECTION §5 Shell): the trust strip once more; the logo with its lane line and
// the brand's own lines; Shop · Help · About from navigation.json; contact (WhatsApp, email, hours, address, verbatim
// from pages__contact-us.md); payment marks; socials; "Open questions for ExclusiveLane" (every open client question,
// the one place they are listed); the concept-preview line. Links to pages outside the preview carry "↗" and toast.
import { escapeHtml, linkAttrs, collectionPath, img } from '../../lib/data.js';
import { brand, waLink, questions } from '../../lib/brand.js';
import { trustStrip, payMarks } from '../../lib/components/trust.js';
import { icon } from '../../lib/components/icons.js';

const COLS = [
  ['Shop', [['Dining', collectionPath('all-kitchen-dining')], ['Lighting', collectionPath('all-lighting')], ['Decor', collectionPath('all-decor')],
    ['Garden', collectionPath('all-garden')], ['Gifting', collectionPath('gifting')], ['Best-Sellers', collectionPath('best-sellers')], ['Spice Boxes', collectionPath('spice-boxes')]]],
  ['Help', [['Track Order', '/pages/track-order'], ['Shipping & Returns', '/pages/shipping-returns'], ['FAQs', '/pages/faqs'],
    ['Bulk Orders', '/pages/b2borders'], ['Contact Us', '/pages/contact-us'], ['Privacy Policy', '/policies/privacy-policy'], ['Terms & Conditions', '/pages/terms-conditions']]],
  ['About', [['About us', '/pages/about-us'], ['Artisan stories', '/pages/artisan-stories'], ['Reviews', '/pages/reviews']]],
]; // labels and paths: navigation.json footer + header

export function render() {
  const c = brand.contact;
  return `<footer class="ftr" data-section="footer">
  <div class="ftr__trust container">${trustStrip({ label: 'Shipping, returns and payment' })}</div>
  <div class="ftr__main container">
    <div class="ftr__brand">
      <span class="ftr__logo"><img src="${img(brand.logo.file)}" width="${brand.logo.width}" height="${brand.logo.height}" alt="${escapeHtml(brand.logo.alt)}" loading="lazy" decoding="async"><span class="ftr__lane" aria-hidden="true"></span></span>
      <p class="t-eyebrow">${escapeHtml(brand.tagline)}</p>
      <p class="ftr__line">${escapeHtml(brand.founded)}</p>
      <p class="ftr__line t-soft">${escapeHtml(brand.vision)}</p>
    </div>
    <nav class="ftr__cols" aria-label="Footer">${COLS.map(([h, links]) => `
      <div class="ftr__col">
        <h2 class="ftr__h">${escapeHtml(h)}</h2>
        <ul role="list">${links.map(([label, live]) => `<li><a class="ftr__a" ${linkAttrs(live)}>${escapeHtml(label)}</a></li>`).join('')}</ul>
      </div>`).join('')}
    </nav>
    <div class="ftr__contact">
      <h2 class="ftr__h">Talk to us</h2>
      <a class="btn btn--ghost ftr__wa" href="${escapeHtml(waLink('Hi ExclusiveLane, I have a question'))}" target="_blank" rel="noopener" data-track="footer_whatsapp">${icon.whatsapp()} WhatsApp ${escapeHtml(c.whatsapp)}</a>
      <ul class="ftr__facts" role="list">
        <li><a class="ftr__a" href="mailto:${escapeHtml(c.email)}" data-track="footer_email">${escapeHtml(c.email)}</a></li>
        <li><a class="ftr__a" href="${escapeHtml(c.tel)}" data-track="footer_call">${escapeHtml(c.whatsapp)}</a></li>
        <li>${escapeHtml(c.hours)}</li>
        <li>${escapeHtml(c.address)}</li>
      </ul>
      <ul class="ftr__social" role="list">${brand.social.map((s) => `<li><a class="ftr__a" href="${escapeHtml(s.href)}" target="_blank" rel="noopener">${escapeHtml(s.label)}</a></li>`).join('')}</ul>
    </div>
  </div>
  <div class="ftr__pay container">
    <p class="t-eyebrow">We accept</p>
    ${payMarks({ label: 'Payment methods' })}
  </div>
  <section class="ftr__q container" aria-labelledby="ftr-q-h">
    <details class="ftr__qd">
      <summary class="ftr__qs"><span id="ftr-q-h">Open questions for ExclusiveLane</span><span class="nav-n">${questions.length}</span></summary>
      <p class="t-small t-soft">Facts this preview could not confirm from the live site. Each shows as a dashed tag where a page needs it.</p>
      <ol class="ftr__ql">${questions.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}</ol>
    </details>
  </section>
  <div class="ftr__base container">
    <p>Concept preview for ExclusiveLane. Not the live store: nothing is ordered. Products, prices and policies are from exclusivelane.com (crawled 21 Nov 2026).</p>
    <p><span aria-hidden="true">↗</span> marks a page that is on the live site, not in this preview.</p>
  </div>
</footer>`;
}
