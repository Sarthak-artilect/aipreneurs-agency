// "Has a refundable rate" (collection cards): one rule, run at build (card.js), on load, on pageshow, when dates change and after every list redraw.
// Shows only when check-in is 6 or more calendar days after today in Dubai (lib/dates.js). Check-in on a card = the earlier of its printed start date and the picked check-in.
// Hidden = the text is invisible and hidden from screen readers; the 18 px row stays (the consent-bar sums need it).
import { dubaiToday, refundableAt, cardCheckIn } from './dates.js';

export function paintRefund(root, picked = '') {
  const today = dubaiToday();
  root.querySelectorAll('.card[data-card]').forEach((c) => {
    const f = c.querySelector('[data-free]');
    if (!f) return;
    const on = refundableAt(cardCheckIn(c.dataset.from || '', picked), today);
    if (f.hasAttribute('data-off') === !on) return; // write only on a change
    f.toggleAttribute('data-off', !on);
    if (on) f.removeAttribute('aria-hidden'); else f.setAttribute('aria-hidden', 'true');
  });
}
