// Shopify port: none (Port: static). Would be sections/contact-direct.liquid (settings: phone, email, city).
// Direct (DESIGN-DIRECTION §5 contact row 4): WhatsApp / call (one number, brand.json lists it as 'WhatsApp/phone',
// so one row with two actions: wa.me with the "quick question" prefill, and tel:), email, Gurugram, India.
// Numbers set with tabular figures and a thin space after +91 so the display face never closes the gap.
// Prerendered into contact/index.html. No hours, street or reply time: not supplied (missing.md L8, M2, S6).
// Motion (same pass, gsap.matchMedia): each line rises (lineRise grammar) and its hairline draws left to right as it
// enters; on desktop the row's chevron slides forward on hover. Phone: same rise and draw, staggered per line, and
// the arrow sits visible at rest (no hover). Reduced motion: everything in place.
import './section.css';
import { contact } from '../../lib/content.js';
import { brand, cta, whatsappLink } from '../../lib/brand.js';
import { escapeHtml } from '../../lib/data.js';
import { gsap, mm, DESK_Q, PHONE_Q, prefersReduced, EASE_OUT } from '../../lib/motion.js';

const phoneIcon = '<svg class="direct__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h3l1.4 4.2-2 1.5a12 12 0 0 0 5.8 5.8l1.5-2 4.2 1.4v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.6 5.5a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
const thin = (v) => escapeHtml(v).replace(/^\+91\s+/, '+91&#8201;');
const arrow = '<svg class="direct__arrow" viewBox="0 0 30 30" aria-hidden="true"><path d="M8 3l13 12-13 12" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>';

export function render() {
  const c = brand.contact;
  // brand.json: WhatsApp and phone are the same number (contact.whatsapp === contact.phone).
  const num = `<li class="direct__row"><div class="direct__link direct__link--split">
          <span class="direct__label t-label">WhatsApp / call</span>
          <span class="direct__value"><span class="direct__text direct__text--num">${thin(c.whatsapp)}</span></span>
          <span class="direct__acts">
            <a class="direct__act" href="${escapeHtml(whatsappLink(cta.prefillQuestion))}" target="_blank" rel="noopener" data-track="whatsapp_click" data-section="direct" aria-label="${escapeHtml(`WhatsApp ${c.whatsapp} (opens in a new tab)`)}">${arrow}<span class="direct__act-t">WhatsApp</span></a>
            <a class="direct__act" href="${escapeHtml(c.phoneHref)}" data-track="phone_click" data-section="direct" aria-label="${escapeHtml(`Call ${c.phone}`)}">${phoneIcon}<span class="direct__act-t">Call</span></a>
          </span>
        </div><span class="direct__rule" aria-hidden="true"></span></li>`;
  const rows = [
    { label: 'Email', value: c.email, href: `mailto:${c.email}`, track: 'email_click' },
    { label: 'Based in', value: c.city },
  ];
  const row = (r) => {
    const inner = `<span class="direct__label t-label">${escapeHtml(r.label)}</span><span class="direct__value"><span class="direct__text">${escapeHtml(r.value)}</span></span>${r.href ? arrow : ''}`;
    return `<li class="direct__row">${r.href
      ? `<a class="direct__link" href="${escapeHtml(r.href)}"${r.ext ? ' target="_blank" rel="noopener"' : ''} data-track="${r.track}" data-section="direct"${r.ext ? ` aria-label="${escapeHtml(`${r.label} ${r.value} (opens in a new tab)`)}"` : ''}>${inner}</a>`
      : `<div class="direct__link direct__link--static">${inner}</div>`}<span class="direct__rule" aria-hidden="true"></span></li>`;
  };
  return `
<section class="direct" data-section="direct" data-scheme="night" aria-labelledby="direct-h2">
  <div class="direct__inner">
    <h2 id="direct-h2" class="t-label direct__title">${escapeHtml(contact.directTitle)}</h2>
    <address class="direct__addr">
      <ul role="list" class="direct__list">
        ${num}
        ${rows.map(row).join('\n        ')}
      </ul>
    </address>
  </div>
</section>`;
}

export function mount(el) {
  if (prefersReduced()) return;
  const rows = [...el.querySelectorAll('.direct__row')];
  mm.add({ desk: DESK_Q, phone: PHONE_Q }, (c) => {
    const phone = c.conditions.phone;
    rows.forEach((r, i) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: r, start: phone ? 'top 92%' : 'top 88%', once: true } });
      tl.fromTo(r.querySelector('.direct__text'), { yPercent: 105, rotate: 6 }, { yPercent: 0, rotate: 0, duration: 1.1, ease: EASE_OUT, delay: phone ? 0 : i * 0.08 }, 0)
        .fromTo(r.querySelector('.direct__label'), { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.8, ease: EASE_OUT, clearProps: 'transform,opacity' }, 0.1)
        .fromTo(r.querySelector('.direct__rule'), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut' }, 0.05);
      const a = r.querySelector('.direct__acts') || r.querySelector('.direct__arrow');
      if (a) tl.fromTo(a, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.8, ease: EASE_OUT, clearProps: 'transform,opacity' }, 0.3);
    });
  });
}
