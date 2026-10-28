// Conversion events. Names come from clients/the-aipreneurs/MEASUREMENT.md §2 (snake_case, GA4-compatible).
// track() pushes { event, ...props } to window.dataLayer (GTM / GA4 read it on the live site) and logs in dev.
// Any element with data-track="<event>" fires on click, with data-track-* attributes as parameters
// (data-track-section="hero" -> section: "hero"). The page key is added automatically.
// Port: the same dataLayer events, mapped in GTM or the platform's pixel settings.
import { client } from './data.js';
import { primaryCta, prefill } from './brand.js';

/** Every event name used on this site (MEASUREMENT.md §2). Sections reference these, never free strings. */
export const EVENTS = Object.freeze({
  cta: 'cta_primary_click', // any "Book a free call" (params: section, label, dest)
  whatsapp: 'whatsapp_click', // NON-primary WhatsApp links only (FAQ, footer)
  email: 'email_click', // mailto:
  faq: 'faq_open', // FAQ item expanded (param: question_id)
  scroll: 'scroll_75', // 75 % depth, once per page view
  planCheck: 'plan_check_add', // "add to your plan" tap (params: lane, check) — COPY C44, owner decision 2 = yes
  lead: 'lead_submit', // not used: no form on the page (kept for lib/forms.js if one is added)
});
/** data-track-section values allowed by MEASUREMENT.md §2. */
export const SECTIONS = ['header', 'hero', 'audit', 'services', 'team', 'faq', 'final', 'sticky', 'footer'];

export function track(event, props = {}) {
  const payload = { event, page: document.body.dataset.page, ...props };
  (window.dataLayer = window.dataLayer || []).push(payload);
  if (import.meta.env?.DEV) console.info('[track]', payload);
  return payload;
}

let tracking = false;
/** Click delegation for [data-track], plus scroll_75. Call once at boot. */
export function initTracking() {
  if (tracking) return;
  tracking = true;
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-track]');
    if (!el || el.tagName === 'FORM') return;
    // faq_open fires on expand only: a <summary> whose <details> is currently closed.
    if (el.tagName === 'SUMMARY' && el.parentElement?.open) return;
    const props = {};
    for (const [k, v] of Object.entries(el.dataset)) if (k.startsWith('track') && k !== 'track') props[k.slice(5).replace(/^./, (c) => c.toLowerCase())] = v;
    if (!props.label) props.label = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60);
    track(el.dataset.track, props);
  });
  initScrollDepth();
}

/** scroll_75: once per page view, when 75 % of the page height has been reached. */
function initScrollDepth() {
  let done = false;
  const check = () => {
    if (done) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (max > 0 && scrollY / max >= 0.75) { done = true; removeEventListener('scroll', check); track(EVENTS.scroll); }
  };
  addEventListener('scroll', check, { passive: true });
}

/** WhatsApp deep link with a prefilled message. Number from client.json "whatsapp" (digits with country code). */
export function whatsappLink(text = '', number = client.whatsapp) {
  if (!number) return null;
  return `https://wa.me/${String(number).replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

/** Attribute string for a NON-primary WhatsApp link (whatsapp_click). Default text: prefill B ("quick question"). */
export function whatsappAttrs(text = prefill.B, section = '') {
  const href = whatsappLink(text);
  return href
    ? `href="${href}" target="_blank" rel="noopener" data-track="${EVENTS.whatsapp}" data-track-section="${section}"`
    : `href="#" data-unbuilt="whatsapp" data-track="${EVENTS.whatsapp}" data-track-section="${section}"`;
}

/**
 * Attribute string for a primary "Book a free call" CTA (cta_primary_click, dest=whatsapp), prefill A by default.
 * `primary: true` adds [data-cta-primary] so the sticky ask (M8) steps aside while this button is in view.
 */
export function ctaAttrs(section, { text = prefill.A, label = '', primary = false } = {}) {
  const href = whatsappLink(text);
  return `href="${href || '#'}"${href ? ' target="_blank" rel="noopener"' : ' data-unbuilt="whatsapp"'} data-track="${EVENTS.cta}" data-track-section="${section}" data-track-dest="${primaryCta.dest}"${label ? ` data-track-label="${label}"` : ''}${primary ? ' data-cta-primary' : ''}`;
}

/** Attribute string for the email link (email_click). */
export const emailAttrs = (email, section = '') => `href="mailto:${email}" data-track="${EVENTS.email}" data-track-section="${section}"`;
