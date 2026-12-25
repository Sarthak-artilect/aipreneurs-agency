// Shopify port: sections/hero-nine-am.liquid (settings: heading, subheading, image, inset image, swirl image, 2 CTAs).
// Home §5 row 3. H1 verbatim clause from source/content/pages__about-us.md ("…we’re thinking of your 9 AM commute
// and your 9 PM plan"), first letter capitalised; the day-to-night band uses a different about-us line, so it is not repeated.
// Sub: brand.fitSentence, the complete sentence from source/content/home.md (no trimming, no ellipsis).
// Image: on-body product photo. Inset: skin-fit-bodycon-dress-1 (the Skin Fit Bodycon Dress beside an
// auto-rickshaw in daylight, the 9 AM commute). home-image-8 is not used here: the live site served it as
// Kusha_JPG.jpg, so it is the founder portrait (founder section). Motion: swirl wipe once (§4.3), headline fade-up.
import { brand } from '../../lib/brand.js';
import { getProduct, linkAttrs, imgTag, lqipStyle, escapeHtml } from '../../lib/data.js';
import { productPhoto } from '../../lib/card.js';
import { swirlWipe, gsap, prefersReduced, splitWords } from '../../lib/motion.js';

const HERO_HANDLE = 'strapless-butt-lifting-bodysuit';

export function render() {
  const p = getProduct(HERO_HANDLE);
  const photo = productPhoto(p, 2);
  const inset = productPhoto(getProduct('skin-fit-bodycon-dress'), 1);
  return `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__inner container">
    <div class="hero__copy">
      <img class="hero__swirl" src="${brand.swirl.src}" width="${brand.swirl.width}" height="${brand.swirl.height}" alt="" aria-hidden="true" decoding="async">
      <p class="t-marker hero__marker">9 AM</p>
      <h1 class="t-h1 hero__title" id="hero-title">We’re thinking of your 9&nbsp;AM commute and your 9&nbsp;PM&nbsp;plan.</h1>
      <p class="t-lead hero__sub" data-hero-fade>${escapeHtml(brand.fitSentence)}</p>
      <div class="hero__cta" data-hero-fade>
        <a class="btn btn--solid" href="#shop-by-need">Shop by need</a>
        <a class="btn btn--ghost" ${linkAttrs('/pages/find-your-fit')}>Find your fit</a>
      </div>
    </div>
    <figure class="hero__media">
      <a class="hero__photo" ${linkAttrs('/products/' + HERO_HANDLE)}${lqipStyle(photo.file)}>
        ${imgTag(photo, { eager: true, sizes: '(min-width: 900px) 42vw, 100vw', alt: 'Strapless Butt Lifting Bodysuit in Beige, worn with jeans' })}
      </a>
      <div class="hero__inset"${lqipStyle(inset.file)} aria-hidden="true">
        ${imgTag(inset, { sizes: '(min-width: 900px) 16vw, 38vw', alt: '' })}
      </div>
      <figcaption class="hero__cap">
        <a class="hero__cap-link" ${linkAttrs('/products/' + HERO_HANDLE)}>Shown: Strapless Butt Lifting Bodysuit <span aria-hidden="true">→</span></a>
      </figcaption>
    </figure>
  </div>
</section>`;
}

export function mount(el) {
  swirlWipe(el.querySelector('.hero__swirl'), { delay: 0.35, duration: 2.4 });
  if (prefersReduced()) return;
  const title = el.querySelector('.hero__title');
  const words = splitWords(title);
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from(el.querySelector('.hero__marker'), { opacity: 0, y: 12, duration: 0.6 })
    .from(words, { yPercent: 110, opacity: 0, duration: 1.1, stagger: 0.05 }, 0.1)
    .from(el.querySelectorAll('[data-hero-fade]'), { opacity: 0, y: 20, duration: 0.9, stagger: 0.1 }, 0.55)
    .from(el.querySelector('.hero__photo'), { opacity: 0, y: 24, duration: 1.1 }, 0.2)
    .from(el.querySelector('.hero__inset'), { opacity: 0, y: 20, duration: 1.1 }, 0.6);
}
