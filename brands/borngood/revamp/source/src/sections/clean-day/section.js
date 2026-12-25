// Shopify port: sections/closing-cta.liquid (heading = the tagline, button link, trust line from the policies).
// Home §5 row 12 (CRO-SPEC H11), DESIGN-DIRECTION §4.8. The tagline on every label, "HAVE A CLEAN DAY!"
// (assets/web/brand/logo-1.webp), set lower-case in the kinetic face, then four wave bands (sky, blush, butter, lilac)
// that rise one after another and rest stacked like the foot of a label; the button and trust line sit ON the bands
// (static, visible from the start), and the footer's wave follows with no gap (its ground = the last band, lilac).
// This is the page's only big tagline: the footer keeps just the logo lockup. Desktop: scrubbed top 85 % → bottom bottom (bands rise, words stretch wdth 75 → 100, wght 300 → 800).
// Phone: playInView once at 30 % in view (1.6 s): bands 600 ms each, 250 ms apart; words stretch 900 ms, in two lines.
// Reduced motion: the bands at rest, the words at full width.
import { escapeHtml } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { SHOP_ALL, shopAllAttrs } from '../../lib/curation.js';
import { trustLine } from '../../lib/components/trust.js';
import { waveSvg } from '../../lib/wave.js';
import { gsap, mm, PIN_MQ, PHONE_MOTION_MQ, prefersReduced, playInView, EASE_OUT, EASE_WAVE } from '../../lib/motion.js';

const BANDS = ['laundry', 'floors', 'kitchen', 'hands'];

export function render() {
  const [a, b] = ['have a', 'clean day!'];
  return `<section class="close section" aria-labelledby="close-h" data-close>
  <div class="container close__in">
    <h2 class="close__h" id="close-h" aria-label="${escapeHtml(brand.tagline)}"><span class="close__w" data-close-w><span>${a}</span> <span>${b}</span></span></h2>
  </div>
  <div class="close__foot">
    <div class="close__bands" aria-hidden="true">${BANDS.map((g, i) => `<div class="close__band" data-ground="${g}" style="--i:${i}" data-close-band>${waveSvg({ cls: 'close__wave', fill: 'var(--haze)', band: 'var(--metal)', strokeWidth: 3 })}</div>`).join('')}</div>
    <div class="container close__cta" data-close-cta>
      <a class="btn btn--solid close__btn" ${shopAllAttrs()} data-track="home_close_shop">shop all ${SHOP_ALL.count} products</a>
      ${trustLine({ cls: 'close__trust' })}
    </div>
  </div>
</section>`;
}

const axes = (el) => { const s = { wdth: 75, wght: 300 }; const w = () => { el.style.fontVariationSettings = `"wdth" ${s.wdth.toFixed(1)}, "wght" ${Math.round(s.wght)}, "opsz" 96`; }; return { s, w }; };

export function mount(el) {
  if (prefersReduced()) return;
  const words = el.querySelector('[data-close-w]');
  const bands = [...el.querySelectorAll('[data-close-band]')];
  mm.add(PIN_MQ, () => {
    const { s, w } = axes(words);
    // ends as the section's foot meets the viewport's, so the bands are up before the footer wave shows under them
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom bottom', scrub: 0.6 } })
      .fromTo(bands, { yPercent: 100 }, { yPercent: 0, ease: 'none', stagger: 0.15, duration: 0.55 }, 0)
      .fromTo(s, { wdth: 75, wght: 300 }, { wdth: 100, wght: 800, ease: 'none', duration: 1, onUpdate: w }, 0);
  });
  // Start frame set by GSAP (a CSS translate would be read as px and added to yPercent). The bands sit below the fold
  // at load, so setting them here never flashes.
  mm.add(PHONE_MOTION_MQ, () => playInView(el, () => {
    const { s, w } = axes(words);
    return gsap.timeline()
      .fromTo(bands, { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: EASE_WAVE, stagger: 0.25 }, 0)
      .fromTo(s, { wdth: 75, wght: 300 }, { wdth: 100, wght: 800, duration: 0.9, ease: EASE_OUT, onUpdate: w }, 0.1);
  }, { threshold: 0.3, replay: false, tapToReplay: false }));
}
