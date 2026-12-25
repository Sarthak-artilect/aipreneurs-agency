// Shopify port: sections/footer.liquid (+ linklists "footer-shop", "footer-help", "footer-company", "footer-investors";
// contact, address and legal ids from settings_schema.json). DESIGN-DIRECTION §5 Sitewide "Footer":
// Shop; Help (policies, Track Order, Store Locator / kiosks); Company (About, Blogs) and all investor pages (H-5);
// contact (support email, toll free, WhatsApp chat, hours); the fraud notice verbatim (owner decision 3: footer only);
// "We are proudly Indian ❤️"; Recode Studios Limited, Ludhiana. Every fact from lib/brand.js (verbatim from source/).
// The open questions for the brand sit here once, behind "Concept preview" (CRO: no draft furniture above the footer).
// Motion: one pink swipe draws across the top when ≥ 50 % in view (data-reveal="draw" → drawStroke); reduced: drawn.
import { brand, openQuestions, NEEDS } from '../../lib/brand.js';
import { linkAttrs, route, ROOT, escapeHtml } from '../../lib/data.js';
import { swipeSvg } from '../../lib/swipe.js';
import { TABS } from '../header/section.js';

const help = [
  ['Shipping Policy', '/pages/shipping-policy'], ['Refund Policy', '/policies/refund-policy'],
  ['Privacy Policy', '/policies/privacy-policy'], ['Terms of Service', '/policies/terms-of-service'],
  ['Data Deletion Policy', '/pages/data-deletion-policy'], ['Store Locator', '/pages/locations'],
  ['Raise a ticket', '/pages/contact-us'],
];
const company = [
  ['About Us', '/pages/about-us'], ['Contact Us', '/pages/contact-us'], ['Blogs', '/blogs/beauty'],
  ['Aflairza Professional', '/collections/aflairza-professional'],
];
const investors = [
  ['Board of Directors', '/pages/board-of-directors'], ['Offer Documents', '/pages/drhp'], ['Annual Report', '/pages/annual-report'],
  ['Industry Report', '/pages/industry-report'], ['Policies', '/pages/investor-relation'],
  ['Composition of the Committee', '/pages/composition-of-the-committee'], ['Earnings Call/Investor Meet', '/pages/earnings-call-investor-meet'],
  ['Corporate Announcement', '/pages/corporate-announcement'],
];

const col = (title, links, extra = '') => `<nav class="ftr__col" aria-label="${escapeHtml(title)}">
  <h2 class="ftr__h t-label">${escapeHtml(title)}</h2>
  <ul role="list">${links.map(([l, h]) => `<li><a class="ftr__a" ${linkAttrs(h)}>${escapeHtml(l)}</a></li>`).join('')}${extra}</ul>
</nav>`;

const ext = (label, href, track) => `<li><a class="ftr__a" href="${href}" target="_blank" rel="noopener"${track ? ` data-track="${track}"` : ''}>${escapeHtml(label)}<span class="visually-hidden"> (opens the live site in a new tab)</span></a></li>`;

export function render() {
  const c = brand.contact;
  const home = route('/') ?? ROOT;
  return `
<footer class="ftr" aria-labelledby="ftr-title">
  <div class="ftr__swipe" data-reveal="draw" data-draw-ms="700">${swipeSvg({ color: 'var(--pink)', width: 96, drawn: true })}</div>
  <div class="ftr__in">
    <div class="ftr__brand">
      <h2 class="visually-hidden" id="ftr-title">${escapeHtml(brand.name)}</h2>
      <a class="ftr__logo" href="${home}"><img src="${brand.logo.src}" width="${brand.logo.width}" height="${brand.logo.height}" alt="${escapeHtml(brand.name)} home" loading="lazy" decoding="async"></a>
      <p class="ftr__voice t-h3">${escapeHtml(brand.voice.tagline)}.<br>${escapeHtml(brand.voice.indian)}</p>
      <div class="ftr__contact">
        <a class="btn btn--solid ftr__wa" href="${brand.whatsapp}" target="_blank" rel="noopener" data-track="footer_whatsapp">WhatsApp us · chat only</a>
        <ul class="ftr__lines" role="list">
          <li><span class="t-label">Toll free</span> <a class="ftr__a" href="${c.tollFreeHref}" data-track="footer_call">${escapeHtml(c.tollFree)}</a></li>
          <li><span class="t-label">Email</span> <a class="ftr__a" href="mailto:${c.email}" data-track="footer_email">${escapeHtml(c.email)}</a></li>
          <li><span class="t-label">Hours</span> ${escapeHtml(c.hours)}</li>
        </ul>
      </div>
    </div>

    <div class="ftr__cols">
      ${col('Shop', TABS.map((t) => [t.label, t.href]))}
      ${col('Help', help, ext('Track Your Order', brand.trackOrder, 'footer_track_order'))}
      ${col('Company', company, `<li class="ftr__social"><span class="t-label">Instagram</span> ${NEEDS.instagram()}</li>`)}
      ${col('Investors', investors)}
    </div>

    <div class="ftr__trust">
      <p class="ftr__kiosk"><span class="t-label">Find us IRL</span> ${brand.kiosks.length} kiosks: ${brand.kiosks.map(escapeHtml).join(' · ')}. <a class="ftr__a" ${linkAttrs('/pages/kiosk-locations')}>Kiosk locations</a></p>
      <p class="ftr__pay"><span class="t-label">Pay</span> ${escapeHtml(brand.payment)}</p>
      <p class="ftr__fraud" role="note"><span class="t-label">Stay safe</span> ${escapeHtml(brand.fraud)}</p>
    </div>

    <details class="ftr__qs">
      <summary><span class="t-label">Concept preview</span> for ${escapeHtml(brand.name)} · open questions for the brand (${openQuestions.length})</summary>
      <ol>${openQuestions.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}</ol>
      <p class="t-small">Prices, shades and policies are quoted from the live store. Reviews and ratings come from the live Judge.me widget in production; nothing here is ordered.</p>
    </details>

    <p class="ftr__legal">© ${escapeHtml(brand.legalName)} · ${escapeHtml(c.address)} · CIN: ${escapeHtml(c.cin)} · GST: ${escapeHtml(c.gst)}</p>
  </div>
</footer>`;
}
