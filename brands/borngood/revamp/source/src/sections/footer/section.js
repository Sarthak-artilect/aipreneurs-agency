// Shopify port: sections/footer.liquid (linklists "footer-rooms", "footer-company", "footer-policies"; shop settings for
// contact, social and payment icons) + snippets/open-questions.liquid (preview only, removed at launch).
// Shell (DESIGN-DIRECTION §5 Shell; CRO-SPEC S5, S6): on --bottle (bright, never dark) under a still label wave.
// The logo lockup leads; the big tagline lives once, in the home page's closing section (clean-day), not here.
// Shop by room (in-stock counts), Our company (navigation.json footer, labels verbatim), the four policies with their
// one-line summaries, contact (care@borngood.in, +91 7539987773, hours, Hosur address), payment marks as on the live
// footer, Instagram / Facebook / YouTube, the legal name, the pooled-review note the cards point to, and ONE block
// listing every open client question (the only place the full list appears).
import { escapeHtml, linkAttrs, img } from '../../lib/data.js';
import { brand, policies, footerLinks, openQuestions } from '../../lib/brand.js';
import { ROOM_MENU, STORY_LINK } from '../../lib/curation.js';
import { waveSvg } from '../../lib/wave.js';

const list = (items) => `<ul role="list">${items.join('')}</ul>`;
const ext = (href, label) => `<a class="ftr__a" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}<span class="visually-hidden"> (opens in a new tab)</span></a>`;

export function render() {
  const year = 2026; // as on the live footer: "Copyright © Be Better Personal Care Private Limited 2026"
  const rooms = ROOM_MENU.map((r) => `<li><a class="ftr__a" ${linkAttrs(r.live)}>${escapeHtml(r.label)} <span class="ftr__n">${r.count}</span></a></li>`);
  rooms.push(`<li><a class="ftr__a" ${linkAttrs(STORY_LINK.live)}>${escapeHtml(STORY_LINK.label)}</a></li>`);
  const company = footerLinks.company.map((l) => `<li><a class="ftr__a" ${linkAttrs(l.live)}>${escapeHtml(l.label)}</a></li>`);
  const pol = footerLinks.policies.map((l) => `<li><a class="ftr__a" ${linkAttrs(l.live)}>${escapeHtml(l.label)}</a></li>`);
  const c = brand.contact;
  return `<footer class="ftr" aria-labelledby="ftr-h">
  <div class="ftr__wave" aria-hidden="true">${waveSvg({ fill: 'var(--bottle)', band: 'var(--metal)', strokeWidth: 4 })}</div>
  <div class="ftr__body">
    <div class="container">
      <div class="ftr__lead">
        <img class="ftr__logo" src="${img(brand.logo.file)}" width="${brand.logo.width}" height="${brand.logo.height}" alt="${escapeHtml(brand.logo.alt)}" loading="lazy" decoding="async">
        <h2 class="visually-hidden" id="ftr-h">Born Good: shop, help and policies</h2>
      </div>

      <div class="ftr__grid">
        <nav class="ftr__col" aria-label="Shop by room"><h3 class="ftr__h">shop by room</h3>${list(rooms)}</nav>
        <nav class="ftr__col" aria-label="Our company"><h3 class="ftr__h">our company</h3>${list(company)}</nav>
        <div class="ftr__col">
          <h3 class="ftr__h">policies</h3>
          ${list(pol)}
          <p class="ftr__small">${escapeHtml(policies.shipping.summary)}</p>
          <p class="ftr__small">${escapeHtml(policies.returns.summary)}</p>
        </div>
        <div class="ftr__col">
          <h3 class="ftr__h">talk to us</h3>
          <ul role="list">
            <li><a class="ftr__a" href="mailto:${c.email}">${escapeHtml(c.email)}</a></li>
            <li><a class="ftr__a" href="tel:${c.tel}">${escapeHtml(c.phone)}</a></li>
          </ul>
          <p class="ftr__small">${escapeHtml(c.hours)}</p>
          <address class="ftr__small">${escapeHtml(c.address)}</address>
          <ul class="ftr__social" role="list">${brand.social.map((s) => `<li>${ext(s.href, s.label)}</li>`).join('')}</ul>
        </div>
      </div>

      <div class="ftr__pay">
        <p class="ftr__h ftr__h--inline">we accept</p>
        <ul class="ftr__marks" role="list" aria-label="Payment marks as on the live footer">${brand.paymentMarks.map((m) => `<li class="ftr__mark">${escapeHtml(m)}</li>`).join('')}</ul>
        <p class="ftr__small">${escapeHtml(brand.paymentMarksNote)} · ${escapeHtml(brand.codLine)}</p>
      </div>

      <p class="ftr__small ftr__pooled" id="pooled-note"><span aria-hidden="true">*</span> 438 reviews: ${escapeHtml(brand.pooledNote)}</p>

      <details class="ftr__open">
        <summary><span class="needs-input">[${openQuestions.length} open questions — needs client input]</span> <span class="ftr__open-h">What this preview still needs from Born Good</span></summary>
        <ol class="ftr__qs">${openQuestions.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}</ol>
      </details>

      <div class="ftr__legal">
        <p>Copyright © ${escapeHtml(brand.legalName)} ${year}</p>
        <p>Concept preview by the revamp team. Not the live store: nothing here is ordered.</p>
      </div>
    </div>
  </div>
</footer>`;
}
