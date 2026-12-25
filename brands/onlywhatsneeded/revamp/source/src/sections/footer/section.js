// Platform port: Mosaic storefront footer (navigation.json "footer" menu + contact settings).
// Shopify-style equivalent: sections/footer.liquid (menu = footer, contact + social blocks).
// Footer (DESIGN-DIRECTION §5 home row 13): ruled columns on paper, like the label's fine print. Every link and line
// is verbatim from source/navigation.json and source/content/contactus.md (via lib/brand.js). The copyright line
// is the live footer's own ("© 2025 …"); the current-year question sits in the needs list (V2 placeholder policy:
// one <details> "What the brand still needs to confirm" holds every open client input, lib/brand.js clientNeeds).
import { brand, nav, clientNeeds } from '../../lib/brand.js';
import { linkAttrs, escapeHtml } from '../../lib/data.js';

const out = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" focusable="false" class="fout"><path d="M9 5h10v10M19 5L6 18"/></svg>';
const link = (i) => (i.href && /^https?:\/\//.test(i.href)
  ? `<a class="flink" href="${escapeHtml(i.href)}" target="_blank" rel="noopener">${escapeHtml(i.label)}${out}<span class="visually-hidden"> (opens in a new tab)</span></a>`
  : `<a class="flink" ${linkAttrs(i.live || '/')}>${escapeHtml(i.label)}</a>`);

const ABOUT = ['Manufacturing', 'Our Story', 'Testing', 'FAQs', 'Blog'];
const HELP = ['Contact Us', 'Returns & Refunds', 'Privacy Policy', 'Terms of Service'];

export function render() {
  const pick = (labels) => labels.map((l) => nav.footer.find((f) => f.label === l)).filter(Boolean);
  const insta = nav.footer.find((f) => f.label === 'Follow us on Instagram');
  const c = brand.contact;
  return `
<footer class="site-footer" aria-labelledby="footer-title">
  <div class="container">
    <h2 class="visually-hidden" id="footer-title">${escapeHtml(brand.name)}: site links and contact</h2>
    <div class="ffoot__brand">
      <img src="${brand.logo.src}" width="${brand.logo.width}" height="${brand.logo.height}" alt="${escapeHtml(brand.logo.alt)}" loading="lazy" decoding="async" class="ffoot__logo">
      <p class="ffoot__line t-mono">${escapeHtml(brand.lines.everyBatch.text)}</p>
    </div>
    <div class="ffoot__cols">
      <nav class="fcol" aria-labelledby="f-about"><h3 class="t-eyebrow fcol__h" id="f-about">About</h3>
        <ul role="list">${pick(ABOUT).map((i) => `<li>${link(i)}</li>`).join('')}</ul></nav>
      <nav class="fcol" aria-labelledby="f-help"><h3 class="t-eyebrow fcol__h" id="f-help">Help</h3>
        <ul role="list">${pick(HELP).map((i) => `<li>${link(i)}</li>`).join('')}</ul></nav>
      <section class="fcol fcol--contact" aria-labelledby="f-contact"><h3 class="t-eyebrow fcol__h" id="f-contact">Contact Us</h3>
        <ul role="list" class="fcontact">
          <li><span class="fcontact__k">Email</span><a class="flink" href="${c.emailHref}">${escapeHtml(c.email)}</a><span class="fcontact__note">${escapeHtml(c.emailResponse)}</span></li>
          <li><span class="fcontact__k">WhatsApp</span><a class="flink" href="${c.whatsappHref}" target="_blank" rel="noopener">${escapeHtml(c.whatsapp)}</a><span class="fcontact__note">${escapeHtml(c.hours)}</span></li>
          ${insta ? `<li><span class="fcontact__k">Instagram</span>${link(insta)}</li>` : ''}
        </ul>
      </section>
    </div>
    <details class="ffoot__needs" id="needs">
      <summary>What the brand still needs to confirm <span class="needs-input">${clientNeeds.length} items</span></summary>
      <ol>${clientNeeds.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ol>
    </details>
    <div class="ffoot__legal">
      <p class="t-mono ffoot__pay" title="${escapeHtml(brand.payment.source)}">${escapeHtml(brand.payment.line)}</p>
      <p class="t-mono">${escapeHtml(brand.copyright)}</p>
      <p class="t-mono ffoot__addr">${escapeHtml(brand.legalName)}, ${escapeHtml(c.address)}</p>
      <p class="t-mono ffoot__note">Concept preview of onlywhatsneeded.in. Not the live store; the bag and votes are not live.</p>
    </div>
  </div>
</footer>`;
}
