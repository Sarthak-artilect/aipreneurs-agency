// Hero: The Eclipse. Shopify port: sections/hero-eclipse.liquid (two image pickers, heading, two CTAs).
// Scroll drives a moon disc (Luna portrait) over a sun disc (Solaris portrait); crossing 55% flips the sky.
// Owner feedback 2026-10-26: keep this round eclipse transition, but with portraits that look into camera
// and show the jewellery (Eos Choker / Estelle Choker), plus a sentence headline instead of a stacked wordmark.
import { brand, getProduct, img, countOf, linkAttrs, escapeHtml } from '../../lib/data.js';
import { gsap, ScrollTrigger, prefersReduced } from '../../lib/motion.js';
import { applySky, getSky } from '../../lib/sky.js';

// Square crop of a 2:3 portrait: object-position keeps the face and the choker inside the circle.
const SUN = { file: 'eos-choker-1.webp', w: 1333, h: 2000, product: 'eos-choker', pos: '50% 46%', sky: 'Solaris' };
const MOON = { file: 'esttele-1.webp', w: 1333, h: 2000, product: 'esttele', pos: '50% 44%', sky: 'Luna' };

export const HANDLES = [SUN.product, MOON.product];
/** Disc width (see .hero__eclipse --d). Also used by the LCP preload in index.html: keep the two in sync. */
export const SIZES = '(min-width: 900px) min(40vw, 600px), min(74vw, 620px)';

const nice = (t) => t.replace(/\b([A-Z])([A-Z]+)\b/g, (_, a, b) => a + b.toLowerCase());
const alt = (c) => `Model wearing the ${nice(getProduct(c.product).title)} from ${c.sky}`;

export function render() {
  // The tagline is the live site's announcement bar (source/content/announcement-bar.md).
  const [lead, place] = brand.announcement.split(/(?=La La Land)/i);
  return `
<section class="hero" aria-labelledby="hero-title" data-hero>
  <div class="hero__stage">
    <div class="hero__stars" aria-hidden="true"></div>
    <div class="hero__eclipse">
      <svg class="hero__arc" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <circle class="hero__arc-track" cx="50" cy="50" r="49" pathLength="1"/>
        <circle class="hero__arc-fill" cx="50" cy="50" r="49" pathLength="1"/>
      </svg>
      <div class="hero__corona" aria-hidden="true"></div>
      <div class="hero__discs">
        <figure class="hero__disc hero__sun">
          <img src="${img(SUN.file)}" width="${SUN.w}" height="${SUN.h}" style="object-position:${SUN.pos}" alt="${escapeHtml(alt(SUN))}" sizes="${SIZES}" fetchpriority="high" decoding="async">
        </figure>
        <div class="hero__moon-track">
          <figure class="hero__disc hero__moon">
            <img src="${img(MOON.file)}" width="${MOON.w}" height="${MOON.h}" style="object-position:${MOON.pos}" alt="${escapeHtml(alt(MOON))}" sizes="${SIZES}" fetchpriority="low" decoding="async">
          </figure>
        </div>
      </div>
      <p class="hero__cue mono" aria-hidden="true"><span></span>Scroll to eclipse</p>
    </div>
    <div class="hero__copy">
      <p class="eyebrow hero__kicker">Kritika Khurana Jewels</p>
      <h1 class="hero__title" id="hero-title">${escapeHtml(lead.trim())} <em>${escapeHtml(place || '')}</em></h1>
      <p class="hero__sub">Handcrafted in India. Two skies to choose from: Solaris and Luna.</p>
      <div class="hero__ctas">
        <a class="btn btn--solid" ${linkAttrs('/collections/solaris')}>Shop Solaris <span class="mono">${countOf('solaris')}</span></a>
        <a class="btn btn--ghost" ${linkAttrs('/collections/luna')}>Shop Luna <span class="mono">${countOf('luna')}</span></a>
      </div>
      <p class="hero__proof mono">Free standard shipping within India · Free repairs for 6 months</p>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  if (prefersReduced()) { el.classList.add('is-static'); return; }
  const q = (s) => el.querySelector(s);

  // Intro: the sun rises, the copy lifts.
  // Starts visible (opacity .4, not 0) so the LCP portrait counts as painted on the first frame.
  gsap.from(q('.hero__sun'), { scale: 0.86, opacity: 0.4, duration: 1.6, ease: 'expo.out' });
  gsap.from(el.querySelectorAll('.hero__copy > *'), { y: 24, opacity: 0, duration: 1.1, stagger: 0.08, delay: 0.15, ease: 'expo.out' });
  gsap.from(q('.hero__cue span'), { opacity: 0, y: 12, duration: 1, delay: 0.5 });

  // Scroll: the moon portrait crosses the sun portrait (outer track), the corona flares, the sky turns.
  const tl = gsap.timeline({ defaults: { ease: 'none' },
    scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.7 } });
  tl.fromTo(q('.hero__moon-track'), { xPercent: 62, opacity: 0 }, { xPercent: 0, opacity: 1 }, 0)
    .fromTo(q('.hero__arc-fill'), { strokeDashoffset: 1 }, { strokeDashoffset: 0 }, 0)
    .fromTo(q('.hero__moon img'), { opacity: 0.18, scale: 1.12 }, { opacity: 1, scale: 1 }, 0.25)
    .fromTo(q('.hero__corona'), { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1.04, duration: 0.35 }, 0.65)
    .fromTo(q('.hero__cue'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.15, immediateRender: false }, 0);

  // Sky flips only when the eclipse is crossed; it never persists (only the nav toggle does).
  let side = null;
  ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom',
    onUpdate(self) {
      const s = self.progress > 0.55 ? 'luna' : 'sol';
      if (side === null) { side = s; return; }
      if (s !== side) { side = s; if (getSky() !== s) applySky(s, { persist: false }); }
    },
    onRefresh(self) { if (side === null) side = self.progress > 0.55 ? 'luna' : 'sol'; } });
}
