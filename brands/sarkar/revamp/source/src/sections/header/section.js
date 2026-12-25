// Shopify port: sections/header.liquid (+ sections/announcement-bar.liquid in the header group, snippets/menu-drawer.liquid).
// Menu = linklist "main-menu" (labels and paths from source/navigation.json); logo = settings.logo (logo-1.webp, never redrawn);
// service-bar lines = announcement blocks (condensed from pages__shipping-policy.md + pages__refund-policy.md, see lib/brand.js).
// DESIGN-DIRECTION §5 home #1–2: one mono line on ebony (ticker on narrow screens); logo centre; drawer on phones;
// a square piece-colour dot shows the active --piece (html[data-piece], lib/motion setPiece); hides on scroll down.
import { hideOnScroll, prefersReduced } from '../../lib/motion.js';
import { bagCount, toast } from '../../lib/ui.js';
import { render, ssrId } from './markup.js';

export { render, ssrId };

export function mount(root) {
  const hdr = root.querySelector('.hdr');
  const btn = root.querySelector('.hdr__menu');
  const drawer = root.querySelector('.drawer');
  const close = root.querySelector('.drawer__close');
  const html = document.documentElement;
  hideOnScroll(hdr, { offset: 160 });

  /* Drawer: modal on phones, focus kept inside, Esc closes, focus returns to the menu button. */
  const focusables = () => [...drawer.querySelectorAll('a[href], button:not([disabled])')];
  const setOpen = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    html.classList.toggle('menu-open', open);
    if (open) {
      drawer.hidden = false;
      requestAnimationFrame(() => { drawer.classList.add('is-open'); close.focus(); });
    } else {
      drawer.classList.remove('is-open');
      const done = () => { if (!drawer.classList.contains('is-open')) drawer.hidden = true; };
      prefersReduced() ? done() : setTimeout(done, 380);
      btn.focus();
    }
  };
  btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
  close.addEventListener('click', () => setOpen(false));
  drawer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return setOpen(false);
    if (e.key !== 'Tab') return;
    const f = focusables(); const first = f[0]; const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  drawer.addEventListener('click', (e) => { if (e.target.closest('a[href]:not([data-unbuilt])')) setOpen(false); });
  matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches && html.classList.contains('menu-open')) setOpen(false); });

  /* Cart: preview-only counter (lib/ui addToBag dispatches bag:change). */
  const bag = root.querySelector('.hdr__bag');
  const countEl = root.querySelector('[data-bag-count]');
  { const n = bagCount(); if (String(n) !== countEl.textContent) { countEl.textContent = n; bag.setAttribute('aria-label', `Cart, ${n} items`); } }
  addEventListener('bag:change', (e) => {
    countEl.textContent = e.detail.count;
    bag.setAttribute('aria-label', `Cart, ${e.detail.count} items`);
    bag.classList.remove('is-bump'); void bag.offsetWidth; bag.classList.add('is-bump');
  });
  bag.addEventListener('click', () => toast('Cart — preview only'));
}
