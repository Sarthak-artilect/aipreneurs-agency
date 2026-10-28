// Conversion events. Names come from clients/<slug>/MEASUREMENT.md §2 (snake_case, GA4-compatible).
// track() pushes { event, ...props } to window.dataLayer (GTM / GA4 read it on the live site) and logs in dev.
// Any element with data-track="<event>" fires on click, with data-track-* attributes as parameters
// (data-track-section="hero" -> section: "hero"). The page key is added automatically.
// Port: the same dataLayer events, mapped in GTM or the platform's pixel settings.
import { client } from './data.js';

export function track(event, props = {}) {
  const payload = { event, page: document.body.dataset.page, ...props };
  (window.dataLayer = window.dataLayer || []).push(payload);
  if (import.meta.env?.DEV) console.info('[track]', payload);
  return payload;
}

/** Click delegation for [data-track]. Call once at boot. */
export function initTracking() {
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-track]');
    if (!el || el.tagName === 'FORM') return;
    const props = {};
    for (const [k, v] of Object.entries(el.dataset)) if (k.startsWith('track') && k !== 'track') props[k.slice(5).replace(/^./, (c) => c.toLowerCase())] = v;
    if (!props.label) props.label = (el.textContent || '').trim().slice(0, 60);
    track(el.dataset.track, props);
  });
}

/** WhatsApp deep link with a prefilled message. Number from client.json "whatsapp" (digits with country code). */
export function whatsappLink(text = '', number = client.whatsapp) {
  if (!number) return null;
  return `https://wa.me/${String(number).replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

/** Attribute string for a WhatsApp CTA: real link + tracking, or a visible placeholder link if no number is known. */
export function whatsappAttrs(text, section = '') {
  const href = whatsappLink(text);
  return href
    ? `href="${href}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-section="${section}"`
    : `href="#" data-unbuilt="whatsapp" data-track="whatsapp_click" data-track-section="${section}"`;
}
