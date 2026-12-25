// Shopify port: sections/collection-dates-bar.liquid. Plan row `dates-bar` (0.1 screen): one pill, "Add dates · 2 guests", that opens the dates
// and guests sheet (a lazy chunk). Sticks under the header once scrolled (CSS, no draw animation: the gold rod is already drawn).
// Guests hide homes that sleep fewer; dates only relabel cards whose nights differ ("Price for your dates on the next step"):
// nothing is computed (lib/stays.js). The label follows the state through the `coll:state` event the page's controller sends.
import { escapeHtml } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
const CAL = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3.5v4M16 3.5v4"/></svg>';

export function render() {
  return `<div class="dates-pill coll-pill" data-section="dates-bar" data-sbar>
  <button class="dates-pill__in coll-pill__btn" type="button" data-dates-open data-track="collection_dates_open" aria-haspopup="dialog">
    <span class="coll-pill__i">${CAL}</span>
    <span class="coll-pill__t"><span class="coll-pill__d" data-pill-text>Add dates · 2 guests</span><span class="coll-pill__p">${escapeHtml(brand.proofShort)}</span></span>
    <span class="coll-pill__go" data-pill-go>Add your dates</span>
  </button>
</div>`;
}

const fmt = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
export const datesLine = (s) => (s.in ? `${fmt(s.in)} → ${fmt(s.out)}` : 'Add dates');
export const guestsLine = (n) => `${n} guest${n === 1 ? '' : 's'}`;

export function mount(el) {
  const text = el.querySelector('[data-pill-text]');
  const go = el.querySelector('[data-pill-go]');
  addEventListener('coll:state', (e) => {
    const s = e.detail;
    text.textContent = `${datesLine(s)} · ${guestsLine(s.guests)}`;
    go.textContent = s.in ? 'Change' : 'Add your dates';
  });
  // Sticky state (§4.3): the 1 px marker after the header section sits where the pill rests. `.is-stuck` when it reaches the header's foot; one write per change, one rAF per scroll.
  const mark = document.querySelector('[data-pill-mark]');
  if (mark) {
    let raf = 0, stuck = null;
    const check = () => {
      raf = 0;
      const on = mark.getBoundingClientRect().top <= (document.documentElement.classList.contains('header-hidden') ? 0 : 48);
      if (on !== stuck) { stuck = on; el.classList.toggle('is-stuck', on); }
    };
    const q = () => { raf ||= requestAnimationFrame(check); };
    addEventListener('scroll', q, { passive: true }); addEventListener('resize', q); addEventListener('header:hide', q);
    check();
  }
  el.querySelector('[data-dates-open]').addEventListener('click', () => import('./dates-sheet.js').then((m) => m.open()));
}
