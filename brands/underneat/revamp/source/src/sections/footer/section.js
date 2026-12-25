// Shopify port: sections/footer.liquid (+ linklists "footer-customer-service", "footer-policies", "footer-brand";
// contact and social from settings_schema.json). Always the evening scheme (DESIGN-DIRECTION §5 home row 11).
import { brand, footerNav, nav, itemAttrs } from '../../lib/brand.js';
import { linkAttrs, escapeHtml } from '../../lib/data.js';

export function render({ page } = {}) {
  const c = brand.contact;
  // Home sets the promise large just above the footer (§5 row 10), so the footer does not repeat it there.
  const promise = page === 'home' ? '' : `
      <blockquote class="sfoot__promise">
        <p class="t-quote t-quote--md">${escapeHtml(brand.promise)}</p>
      </blockquote>`;
  return `
<footer class="site-footer" data-scheme="evening">
  <div class="container">
    <div class="sfoot__top">
      <a class="logo-pill sfoot__logo" ${linkAttrs('/')} aria-label="Underneat home">
        <img src="${brand.logo.src}" width="${brand.logo.width}" height="${brand.logo.height}" alt="Underneat" loading="lazy" decoding="async">
      </a>
      ${promise}
      <div class="sfoot__help">
        <p class="t-eyebrow">Not sure of your size?</p>
        <div class="sfoot__cta">
          <a class="btn btn--solid" ${linkAttrs(nav.fit.live)}>Find your fit</a>
          <a class="btn btn--ghost" href="${c.whatsappHref}" target="_blank" rel="noopener">WhatsApp us</a>
        </div>
      </div>
    </div>

    <div class="sfoot__grid">
      ${footerNav.map((col) => `
      <nav class="sfoot__col" aria-label="${escapeHtml(col.title)}">
        <h2 class="sfoot__h">${escapeHtml(col.title)}</h2>
        <ul role="list">${col.links.map((l) => `<li><a class="link-underline" ${itemAttrs(l)}>${escapeHtml(l.label)}</a></li>`).join('')}</ul>
      </nav>`).join('')}
      <div class="sfoot__col sfoot__contact">
        <h2 class="sfoot__h">Contact</h2>
        <ul role="list">
          <li><span class="sfoot__k">WhatsApp</span> <a class="link-underline" href="${c.whatsappHref}" target="_blank" rel="noopener">${c.whatsapp}</a></li>
          <li><span class="sfoot__k">Email</span> <a class="link-underline" href="mailto:${c.email}">${c.email}</a></li>
          <li><address>${escapeHtml(c.address)}</address></li>
        </ul>
        <ul class="sfoot__social" role="list">
          ${brand.social.map((s) => `<li><a class="chip" href="${s.href}" target="_blank" rel="noopener">${s.label}</a></li>`).join('')}
        </ul>
      </div>
    </div>

    <div class="sfoot__base">
      <p>Concept preview for ${brand.name}. Products, prices and policies are taken from underneat.in; the bag and checkout are not live.</p>
      <p class="t-marker" aria-hidden="true">9 PM</p>
    </div>
  </div>
</footer>`;
}
