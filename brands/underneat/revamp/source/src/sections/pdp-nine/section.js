// Shopify port: sections/product-nine-to-nine.liquid (setting "colour scheme: evening"; two blocks: time, label,
// quote, citation, image) + assets/scheme.js.
// Product page Nine to Nine hinge (DESIGN-DIRECTION §1, §4.1, §7): the PDP opens in the day scheme and turns evening
// here, so the details, pairings, reviews and footer below read as 9 PM.
// Facts, all verbatim from source/content/products__strapless-butt-lifting-bodysuit.md:
//   heading  the brand's clause "we’re thinking of your 9 AM commute and your 9 PM plan" (brand.hinge,
//            source/content/pages__about-us.md), quoted and cited as the brand's words. Only the clause is shown: the
//            sentence's first half ("sweat-proof perforation") describes the range, not this bodysuit (fact-check M1).
//   9 AM     "Breathable, adaptive stretch fabric keeps you cool and comfortable all day." (Product details and highlights)
//   9 PM     "Perfect strapless shapewear for off-shoulder dresses, tube tops, one-shoulder gowns, and deep-neck saree
//            blouses." (FAQ "Is this bodysuit really strapless?")
// The card labels "Daily use" / "Special events" are the two halves of the verbatim PDP line "Great for: Daily use and
// special events with flexible shaping." (compression block, products__strapless-butt-lifting-bodysuit.md).
// Photos: strapless-butt-lifting-bodysuit-2 (Beige, with jeans, bright daylight studio) and -21 (Candy, with jeans,
// dark evening backdrop), chosen by looking at the files.
// Motion: a coral rule draws from 9 AM to 9 PM as the band scrolls in (scrubbed); when the band's top passes 45% of
// the viewport, <html data-scheme> turns "evening" (lib/scheme.js; --t-slow colour ease) and returns to day above it.
// Reduced motion: rule drawn from the start, scheme switch instant (base.css).
import { brand } from '../../lib/brand.js';
import { getProduct, productImages, imgTag, lqipStyle, escapeHtml } from '../../lib/data.js';
import { scrub } from '../../lib/motion.js';
import { schemeTrigger } from '../../lib/scheme.js';
import { HANDLE } from '../pdp-main/section.js';

// The clause only, split from the verbatim sentence (text unchanged), as the home day-to-night section does.
const CLAUSE = (brand.hinge.split(/(?=we’re thinking)/)[1] || brand.hinge).trim();
const AM_LINE = 'Breathable, adaptive stretch fabric keeps you cool and comfortable all day.';
const PM_LINE = 'Perfect strapless shapewear for off-shoulder dresses, tube tops, one-shoulder gowns, and deep-neck saree blouses.';

const CARDS = [
  { time: '9 AM', label: 'Daily use', line: AM_LINE, cite: 'Product highlights', photo: 2, scheme: 'day',
    alt: 'Strapless Butt Lifting Bodysuit in Beige, worn with jeans' },
  { time: '9 PM', label: 'Special events', line: PM_LINE, cite: 'From the product FAQ', photo: 21, scheme: 'evening',
    alt: 'Strapless Butt Lifting Bodysuit in Candy, worn with jeans against a dark evening backdrop' },
];

export function render() {
  const all = productImages(getProduct(HANDLE));
  const photo = (i) => all.find((m) => m.file === `${HANDLE}-${i}.webp`);
  return `
<section class="pnine" id="nine-to-nine" data-scheme="evening" aria-labelledby="pnine-h">
  <div class="container pnine__inner">
    <header class="pnine__head" data-reveal>
      <p class="pnine__clock" aria-hidden="true"><span class="pnine__am">9 AM</span><span class="pnine__rule"><span class="pnine__fill" data-fill></span></span><span class="pnine__pm">9 PM</span></p>
      <h2 class="pnine__h" id="pnine-h"><span class="brand-says">${escapeHtml(CLAUSE)}</span></h2>
      <p class="t-cite">In the brand’s words, from the Underneat story (underneat.in/pages/about-us)</p>
    </header>

    <div class="pnine__pair">
      ${CARDS.map((c) => {
        const m = photo(c.photo);
        return `
      <article class="pnine__card pnine__card--${c.scheme === 'day' ? 'am' : 'pm'}" data-scheme="${c.scheme}" data-reveal>
        ${m ? `<div class="pnine__media"${lqipStyle(m.file)}>${imgTag(m, { sizes: '(min-width: 900px) 40vw, 100vw', alt: c.alt })}</div>` : ''}
        <div class="pnine__copy">
          <p class="t-marker">${c.time}</p>
          <h3 class="pnine__ch">${escapeHtml(c.label)}</h3>
          <p class="pnine__q"><span class="brand-says">${escapeHtml(c.line)}</span></p>
          <p class="t-cite">${escapeHtml(c.cite)}</p>
        </div>
      </article>`;
      }).join('')}
    </div>

  </div>
</section>`;
}

export function mount(el) {
  schemeTrigger(el, { start: 'top 45%' });
  const fill = el.querySelector('[data-fill]');
  scrub(el, { start: 'top 90%', end: 'top 30%' }, (tl) => tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: 'none' }));
}
