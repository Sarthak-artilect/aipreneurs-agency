// Port: components/SiteFooter.tsx (footer + consent bar). Shell rows S5, S6, S10. One footer on all three pages, 324 px on a
// phone at load (cap 338, CRO-SPEC §5 stack): logo · two 44 px contact pills · one row of three 44 px disclosure buttons
// (Guests · Owners · Company; each opens its list under the row, closed at load) · the open-questions disclosure · the DTCM
// line · the payment-marks tag. Desktop: the three groups open as columns. Links to unbuilt pages carry "↗".
// The consent bar (first visit only, 64 px at most, never over a price or Reserve) is rendered here, in the footer's wrapper.
import { ROOT, linkAttrs, ext, escapeHtml } from '../../lib/data.js';
import { brand, footerGroups, openQuestions } from '../../lib/brand.js';
import { needsInput } from '../../lib/data.js';

const CONSENT_KEY = 'bnbme:consent';

const li = (l) => `<li><a class="f-a" ${linkAttrs(l.href)}${/^https?:/.test(l.href) ? ' rel="noopener"' : ''} data-track="footer_link">${escapeHtml(l.label)}${ext(l.href)}</a></li>`;

export function render() {
  return `<div class="shell-foot" data-section="footer">
<footer class="site-footer" id="site-footer">
  <div class="site-footer__in container">
    <div class="f-top">
      <a class="f-logo" href="${ROOT}" aria-label="bnbme, home"><img src="${ROOT}${brand.logo.file}" width="${brand.logo.width}" height="${brand.logo.height}" alt="${escapeHtml(brand.logo.alt)}" loading="lazy" decoding="async"></a>
      <div class="f-contact">
        <a class="f-pill" href="${brand.whatsapp}" target="_blank" rel="noopener" data-track="footer_whatsapp">WhatsApp ${brand.contact.phone}</a>
        <a class="f-pill" href="mailto:${brand.contact.email}" data-track="footer_email">${brand.contact.email}</a>
      </div>
    </div>
    <div class="f-groups" data-f-groups>
      <div class="f-tabs" role="group" aria-label="More from bnbme">
        ${footerGroups.map((g) => `<button class="f-tab" type="button" aria-expanded="false" aria-controls="fg-${g.id}" data-f-tab="${g.id}">${g.label}</button>`).join('')}
      </div>
      ${footerGroups.map((g) => `<div class="f-list" id="fg-${g.id}" data-f-list="${g.id}" hidden><h2 class="f-h">${g.label}</h2><ul role="list">${g.links.map(li).join('')}</ul></div>`).join('')}
    </div>
    <details class="f-open"><summary class="f-open__s">Concept preview: open questions for bnbme</summary>
      <ol class="f-open__l">${openQuestions.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}</ol></details>
    <p class="f-legal">${escapeHtml(brand.legal)}</p>
    <p class="f-pay">${needsInput('Payment marks')}</p>
  </div>
</footer>
<aside class="consent" id="consent" role="region" aria-label="Cookies" data-consent>
  <div class="consent__in container">
    <p class="consent__t">We use cookies. <a class="consent__a" ${linkAttrs('/privacy')} data-track="consent_privacy">Privacy${ext('/privacy')}</a></p>
    <button class="consent__b" type="button" data-consent-set="essential" data-track="consent_essential">Essential only</button>
    <button class="consent__b consent__b--ok" type="button" data-consent-set="all" data-track="consent_all">Accept all</button>
  </div>
</aside>
</div>`;
}

export function mount(el) {
  // Disclosures: one open at a time on phones; all three show as columns from 768 px (CSS ignores [hidden] there).
  const tabs = [...el.querySelectorAll('[data-f-tab]')];
  const lists = new Map([...el.querySelectorAll('[data-f-list]')].map((l) => [l.dataset.fList, l]));
  tabs.forEach((t) => t.addEventListener('click', () => {
    const open = t.getAttribute('aria-expanded') !== 'true';
    tabs.forEach((x) => { const on = open && x === t; x.setAttribute('aria-expanded', String(on)); lists.get(x.dataset.fTab).hidden = !on; });
  }));
  // Consent: remembered in this browser; the bar leaves with a 220 ms slide.
  const bar = el.querySelector('[data-consent]');
  const html = document.documentElement;
  const done = () => { html.classList.add('consent-done'); dispatchEvent(new CustomEvent('consent:change')); };
  let stored = null;
  try { stored = localStorage.getItem(CONSENT_KEY); } catch {}
  if (stored) done();
  bar.querySelectorAll('[data-consent-set]').forEach((b) => b.addEventListener('click', () => {
    try { localStorage.setItem(CONSENT_KEY, b.dataset.consentSet); } catch {}
    done();
  }));
}
