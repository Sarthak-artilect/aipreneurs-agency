// Shopify port: snippets/whatsapp-button.liquid (rendered in layout/theme.liquid, number in theme settings).
// Floating WhatsApp button on every page, as on the live store (source/content/social-links.md: wa.me/919217921784,
// prefilled "Hi, I would like to know more about you"). Bottom right; it rises above the phone sticky bars
// (home shop bar, PDP add-to-bag bar) via CSS :has(), so it never covers their buttons. It appears after the
// first 160 px of scroll, so it never covers a first-screen control.
import { brand, escapeHtml } from '../../lib/data.js';

export function render() {
  return `
<div class="wa-float">
  <a class="wa-float__btn" href="${brand.whatsapp.url}" target="_blank" rel="noopener" aria-label="Chat with ${escapeHtml(brand.name)} on WhatsApp (opens WhatsApp)">
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M12 3.2a8.7 8.7 0 0 0-7.5 13.2L3.3 20.8l4.5-1.2A8.7 8.7 0 1 0 12 3.2Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M9.2 7.9c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.8 2.2.9 2.6.7 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3l-1.7-.8c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.3-.8-.7-1.3-1.5-1.4-1.8-.2-.3 0-.4.1-.5l.4-.5.3-.4v-.5l-.9-1.9Z" fill="currentColor"/></svg>
    <span class="wa-float__label mono" aria-hidden="true">WhatsApp</span>
  </a>
</div>`;
}

export function mount(el) {
  const sync = () => el.classList.toggle('is-on', scrollY > 160);
  addEventListener('scroll', sync, { passive: true });
  sync();
}
