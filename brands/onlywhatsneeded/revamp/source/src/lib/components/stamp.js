// The one stamp component (V2-PLAN §6 "Badges / icons"; audit §2.9-10). Shopify port: snippets/stamp.liquid.
// 96 x 40, rotated -6deg, 2 px ink border, green fill (--pass: fill only, never a surface), "PASSED" 20 px mono;
// small variant 64 x 28 / 14 px for cards. The word is the brand's own ("7 Critical Lab Tests PASSED" is printed on
// every pouch); no result values. Server HTML = pressed (end state). pressStamps() replays the press in view:
// scale 1.25 → 1 in 280 ms on --ease-stamp (the one allowed overshoot), the same on phones; reduced motion = static.
import { escapeHtml } from '../data.js';
import { prefersReduced, IS_BROWSER } from '../motion.js';

/** @param {{label?: string, small?: boolean, press?: boolean, tick?: boolean, cls?: string, attrs?: string}} o
 *  `attrs`: extra attributes for a section that presses the stamp itself (Seven Stamps: `data-stamp`). */
export function stamp({ label = 'PASSED', small = false, press = true, tick = true, cls = '', attrs = '' } = {}) {
  return `<span class="stamp${small ? ' stamp--s' : ''}${cls ? ` ${cls}` : ''}"${press ? ' data-press' : ''}${attrs ? ` ${attrs}` : ''} aria-hidden="true"><span class="stamp__t">${escapeHtml(label)}</span>${tick ? '<span class="stamp__tick">✓</span>' : ''}</span>`;
}

/** Press every [data-press] stamp in `root` once it is ≥ 50 % in view; it stays pressed (so screenshots and a
 *  scroll back never show an empty corner) and replays on tap. One shared observer. Under reduced motion / no IO
 *  the server state (pressed) stays. */
let io;
export function pressStamps(root = document) {
  if (!IS_BROWSER) return;
  const list = [...root.querySelectorAll('[data-press]:not([data-press-armed])')];
  if (!list.length || prefersReduced() || !('IntersectionObserver' in window)) return;
  io ??= new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting || e.target.classList.contains('is-pressed')) continue;
      requestAnimationFrame(() => e.target.classList.add('is-pressed'));
      io.unobserve(e.target);
    }
  }, { threshold: 0.5 });
  list.forEach((el) => {
    el.setAttribute('data-press-armed', '');
    el.classList.add('is-armed');
    el.addEventListener('click', () => { el.classList.remove('is-pressed'); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-pressed'))); });
    io.observe(el);
  });
}
