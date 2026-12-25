// Shopify port: n/a (Pique is not a store). Port: static HTML section / Next.js <WhyItWins/> / Framer section.
// #8 Why it wins (PAGE-PLAN §2b #8, New Leaf). Eyebrow "Why It Wins" (brief heading) + the four brand.json why_it_wins
// lines, verbatim, as a large list. Beside them the founding-creator card (lib/founding.js, labelled "Preview card"; the
// founding price is a visible gap) and a mid-page "Join the waitlist" (opens the sheet). Pique has no reviews, so this
// is the honest pre-launch case: the brand's own lines + a real offer next to the ask. The card is the same component
// the waitlist form personalises: once the visitor joins (here, #11 or the sheet), it shows their name.
// Motion (phone = desktop): each line draws a fern tick when the list is >= 50 % in view (320 ms, 90 ms stagger).
// Reduced motion: ticks drawn. Desktop: lines left, card + CTA right. Phone: lines, card, CTA under the card.
import { escapeHtml } from '../../lib/data.js';
import { brand, HEADINGS } from '../../lib/brand.js';
import { check } from '../../lib/icons.js';
import { leafGlyph } from '../../lib/logo.js';
import { foundingCard, nameCard, joined } from '../../lib/founding.js';
import { gsap, playInView, prefersReduced } from '../../lib/motion.js';

export function render() {
  return `
<section class="sec wy" id="why" data-section="why" aria-labelledby="wy-title">
  <div class="sec__in wy__grid">
    <div class="wy__main">
      <h2 class="sec__eyebrow" id="wy-title">${HEADINGS.why}</h2>
      <ul class="wy__list" role="list">${brand.whyItWins.map((w) => `
        <li class="wy__i"><span class="wy__tick">${check}</span><span>${escapeHtml(w)}</span></li>`).join('')}
      </ul>
    </div>
    <div class="wy__side">
      ${foundingCard({ cls: 'wy__card' })}
      <a class="btn wy__cta" href="#waitlist" data-join data-track="cta_waitlist_why">${leafGlyph}${escapeHtml(brand.cta)}</a>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const card = el.querySelector('.fc');
  addEventListener('waitlist:joined', (e) => nameCard(card, e.detail.name, { mark: !prefersReduced() }));
  if (joined.name) nameCard(card, joined.name, { mark: false });
  if (prefersReduced()) return;
  el.classList.add('is-armed');
  const paths = [...el.querySelectorAll('.tick__path')];
  playInView(el.querySelector('.wy__list'), () => gsap.timeline()
    .fromTo(paths, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.32, stagger: 0.09, ease: 'power2.out' }, 0.05)
    .fromTo(el.querySelectorAll('.wy__tick'), { scale: 0.8 }, { scale: 1, duration: 0.32, stagger: 0.09 }, 0.05), { threshold: 0.5 });
}
