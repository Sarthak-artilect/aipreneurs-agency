// Port: static HTML partial + a small theme script; on Shopify, a snippet in theme.liquid (phones only).
// Default target: static HTML on Vercel (BRIEF A8 still open).
// Sticky ask (DD §4.9 M8, CP §3): phones < 768 px. 64 px glass bar with the full-width marigold "Book a free call"
// (cta_primary_click, section sticky; prefill C when checks are marked). Shown when no inline primary CTA is ≥ 50 %
// in view and neither the final band nor the footer is on screen (lib/cta-handover.js), so each screen holds exactly
// one solid primary. While it is up, <html>.sticky-on steps the header CTA down to an outline. The micro-line is
// dropped in the bar only (COPY.md 390 px notes); the label carries "free".
import { primaryCta } from '../../lib/brand.js';
import { ctaAttrs } from '../../lib/track.js';
import { ctaState } from '../../lib/cta-handover.js';
import { bindPicksCta } from '../../lib/plan-picks.js';

export function render() {
  return `<div class="sticky-cta sticky-ask" data-section="sticky-ask">
  <a class="btn btn--cta btn--block sticky-ask__btn" ${ctaAttrs('sticky')} tabindex="-1">${primaryCta.label}</a>
</div>`;
}

export function mount(el) {
  const link = el.querySelector('a');
  bindPicksCta(link, null);
  const phone = matchMedia('(max-width: 767px)');
  const html = document.documentElement;
  const sync = () => {
    const { inView, zone } = ctaState();
    const on = phone.matches && !inView && !zone;
    el.classList.toggle('is-on', on);
    html.classList.toggle('sticky-on', on);
    link.tabIndex = on ? 0 : -1;
    el.setAttribute('aria-hidden', String(!on));
  };
  addEventListener('cta:change', sync);
  phone.addEventListener('change', sync);
  sync();
}
