// Shopify port: snippets/sticky-bar.liquid (home template). Shell S7: the phone bar + bag, shown once the hero's primary CTA
// has scrolled out (lib/sticky-bar.js mountBar writes only on state change), hidden at the footer and while a sheet is open.
// PM addendum 2026-11-26 (the senior's answer): "Shop women's PJs · 77" while the product rails are on screen; when the
// offers band comes into view it becomes the hero set's quick add "Pretty Gangsta · Add to bag · ₹1,799" (same size sheet →
// bag flow as the hero chip, event home_bar_add). It stays up over the closing band (which leaves room under its buttons)
// and hides while an input has focus (the capture field, the phone keyboard). Phones only (base.css).
import { linkAttrs, countOf, escapeHtml, formatPrice } from '../../lib/data.js';
import { cardData } from '../../lib/catalogue.js';
import { stickyBar } from '../../lib/shell.js';
import { mountBar } from '../../lib/sticky-bar.js';
import './section.css';

const HANDLE = 'pretty-gangsta-tshirt-pjs-by-pc';

export function render() {
  const n = countOf('all-sleepwear-women');
  const c = cardData(HANDLE);
  const add = c ? `<button class="btn btn--solid" type="button" data-bar-add hidden data-quick="${HANDLE}" data-quick-track="home_bar_add" data-track="home_bar_add" aria-haspopup="dialog">${escapeHtml(c.name)} · Add to bag · <span class="t-num">${formatPrice(c.price)}</span></button>` : '';
  return stickyBar({ label: 'Shop', main: `<a class="btn btn--solid" data-bar-shop ${linkAttrs('/collections/all-sleepwear-women')} data-track="home_bar_shop">Shop women's PJs · <span class="t-num">${n}</span></a>${add}` });
}

export function mount(el) {
  mountBar(el, document.querySelector('[data-hero-cta]'));
  const shop = el.querySelector('[data-bar-shop]');
  const add = el.querySelector('[data-bar-add]');
  const offers = document.querySelector('[data-section="offers"]');
  if (add && offers) {
    let mode = null, raf = 0;
    const set = () => {
      raf = 0;
      const m = offers.getBoundingClientRect().top < innerHeight ? 'add' : 'shop';
      if (m === mode) return;
      mode = m; shop.hidden = m === 'add'; add.hidden = m !== 'add';
    };
    addEventListener('scroll', () => { raf ||= requestAnimationFrame(set); }, { passive: true });
    set();
  }
  // Hidden while a field has focus.
  const typing = (e) => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
  document.addEventListener('focusin', (e) => { if (typing(e)) el.classList.add('is-typing'); });
  document.addEventListener('focusout', (e) => { if (typing(e)) el.classList.remove('is-typing'); });
}
