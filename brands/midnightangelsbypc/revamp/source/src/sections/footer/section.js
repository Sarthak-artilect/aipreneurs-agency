// Shopify port: sections/footer.liquid (+ linklists "main-menu" (Shop) and "footer" (Help); contact, social and
// payment blocks from settings_schema.json). Carries S5 (one WhatsApp path), S6 (policies, contact, payment marks)
// and the single "Open questions in this preview" block (no draft furniture above the footer).
// Sheet cream, never dark (DESIGN-DIRECTION §2 Rules). 4 columns from 768 px; <details> accordions on phones.
import { brand, nav, helpLinks, openQuestions } from '../../lib/brand.js';
import { linkAttrs, escapeHtml } from '../../lib/data.js';

const ext = (href, label, track = '') => `<a class="link-underline" href="${href}" target="_blank" rel="noopener"${track ? ` data-track="${track}"` : ''}>${escapeHtml(label)}<span class="visually-hidden"> (opens in a new tab)</span></a>`;
const col = (title, body, open = false) => `<details class="foot__col" data-foot-col${open ? ' open' : ''}>
  <summary class="foot__h">${title}<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg></summary>
  <div class="foot__body">${body}</div>
</details>`;

export function render() {
  const shop = `<ul class="foot__list" role="list">${nav.map((n) => `<li><a class="link-underline" ${linkAttrs(n.live)}>${escapeHtml(n.label)}${n.count ? ` <span class="t-num foot__n">${n.count}</span>` : ''}</a></li>`).join('')}</ul>`;
  const help = `<ul class="foot__list" role="list">${helpLinks.map((h) => `<li><a class="link-underline" ${linkAttrs(h.live)}>${escapeHtml(h.label)}</a></li>`).join('')}</ul>`;
  const c = brand.contact;
  const contact = `<ul class="foot__list foot__contact" role="list">
    <li>WhatsApp ${ext(brand.whatsapp, c.whatsapp, 'footer_whatsapp')}<br><span class="t-small">${escapeHtml(c.hours)}</span></li>
    <li><a class="link-underline" href="mailto:${c.email}">${escapeHtml(c.email)}</a></li>
    <li>Instagram ${ext(brand.instagram.href, brand.instagram.handle)}</li>
    <li class="t-small">${escapeHtml(c.address)} ${escapeHtml(c.addressNote)}</li>
  </ul>`;
  const pay = `<ul class="foot__list" role="list">
    <li>${escapeHtml(brand.payment.stated)}</li>
    <li>${brand.payment.marks}</li>
    <li class="t-small">${escapeHtml(brand.policyLine)}</li>
    <li class="t-small">${escapeHtml(brand.saleShipLine)}</li>
    <li class="t-small">${escapeHtml(brand.saleLine)}</li>
  </ul>`;
  return `
<footer class="site-footer" aria-labelledby="foot-brand">
  <div class="foot container">
    <div class="foot__brand">
      <h2 class="visually-hidden" id="foot-brand">${escapeHtml(brand.name)}</h2>
      <a class="foot__logo" ${linkAttrs('/')} aria-label="MidNight Angels by PC home"><img src="${brand.logo.src}" width="${brand.logo.width}" height="${brand.logo.height}" alt="${escapeHtml(brand.logo.alt)}" loading="lazy" decoding="async"></a>
      <p class="foot__line">${escapeHtml(brand.line)}</p>
      <p class="foot__proof t-eyebrow">${escapeHtml(brand.proof.line)}</p>
    </div>
    <div class="foot__cols">
      ${col('Shop', shop)}
      ${col('Help', help)}
      ${col('Contact', contact)}
      ${col('Pay &amp; delivery', pay)}
    </div>
    <details class="foot__q">
      <summary class="foot__qh">Open questions in this preview <span class="t-num">${openQuestions.length}</span></summary>
      <ol class="foot__qlist">${openQuestions.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}</ol>
    </details>
    <div class="foot__base t-small">
      <p>© 2026, MidNight Angels by PC</p>
      <p>Concept preview: prices and policies are quoted from the live store; the bag is not live and nothing is ordered.</p>
    </div>
  </div>
</footer>`;
}

export function mount(el) {
  // Columns are open on tablets and desktops, accordions on phones.
  const mq = matchMedia('(min-width: 768px)');
  const sync = () => el.querySelectorAll('[data-foot-col]').forEach((d) => { d.open = mq.matches; });
  sync();
  mq.addEventListener('change', sync);
  el.querySelectorAll('[data-foot-col] > summary').forEach((s) => s.addEventListener('click', (e) => { if (mq.matches) e.preventDefault(); }));
}
