// Shopify port: sections/founders-band.liquid (settings: tag text, story, names, image slot; block: review). Home §9
// "1500/-" (CRO H6, H8; DESIGN-DIRECTION §4.6). Every line verbatim: pages__about-us.md (Shark Tank, 1500/-, the sisters,
// "over 100K+ happy and fun customers" quoted as the brand's own claim) and the one visible review on the Pretty Gangsta
// page (Roshini; the crawl has no date, so none is shown). Rating worded as the store has it ("5 stars: 1").
// Founder photo: client input.
// Motion: the woven "1500/-" tag swings into place once (−14° → −3°, 1100 ms, settles) and the headline + story words
// rise inside their line masks (yPercent only, never opacity), the moment the band's top edge enters the viewport, on
// desktop and phone (phone × 0.8). Until then every word sits at its final place, so a still frame or a slow load
// shows the full band; a band already passed on load stays finished. Hover / tap nudges the tag once.
import { escapeHtml, linkAttrs, needsInput } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { gsap, mm, PIN_MQ, prefersReduced, splitWords } from '../../lib/motion.js';

const REVIEW = {
  name: 'Roshini', title: 'Just received these stunners',
  text: 'Amazing amazing amazing, what a bomb collection..completely in love bought all 6 new designs. Please keep launching more and more.',
  product: 'Pretty Gangsta', live: '/products/pretty-gangsta-tshirt-pjs-by-pc',
};

export function render() {
  return `
<section class="founders section" data-section="founders" aria-labelledby="founders-h">
  <div class="container founders__in">
    <div class="founders__tagwrap">
      <div class="founders__stitch" aria-hidden="true"></div>
      <p class="founders__tag" data-tag aria-hidden="true"><span class="founders__num">1500/-</span></p>
      <div class="founders__photo">${needsInput('Founder photo')}</div>
    </div>
    <div class="founders__text">
      <p class="t-eyebrow">${escapeHtml(brand.est)} · Meet the founders</p>
      <h2 class="t-h2 founders__h" id="founders-h" data-rise>${escapeHtml(brand.proof.started)}</h2>
      <p class="founders__story" data-rise>${escapeHtml(brand.proof.sharkTankFull)}</p>
      <p class="founders__names">${escapeHtml(brand.proof.founders)}. In their words, the brand now happily celebrates <q>${escapeHtml(brand.proof.customers)}</q>.</p>
      <figure class="review">
        <p class="review__rating t-num"><span aria-hidden="true">★</span> 5 stars · 1 review on <a class="link-underline" ${linkAttrs(REVIEW.live)}>${escapeHtml(REVIEW.product)}</a></p>
        <blockquote class="review__q"><p class="review__title">${escapeHtml(REVIEW.title)}</p><p>${escapeHtml(REVIEW.text)}</p></blockquote>
        <figcaption class="t-small">${escapeHtml(REVIEW.name)}</figcaption>
      </figure>
      <a class="btn btn--outline founders__cta" ${linkAttrs('/pages/about-us')} data-track="home_founders">Meet the founders</a>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const tag = el.querySelector('[data-tag]');
  gsap.set(tag, { rotation: -3, transformOrigin: '50% 0%' });
  if (prefersReduced()) return;
  const rises = [...el.querySelectorAll('[data-rise]')];
  const build = (phone) => () => {
    const words = rises.flatMap((r) => splitWords(r));
    const k = phone ? 0.8 : 1;
    let tl = null;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (e.boundingClientRect.top < 0) return; // already passed on load: stay finished
      tl = gsap.timeline()
        .fromTo(tag, { rotation: -14, y: -24 }, { rotation: -3, y: 0, duration: 1.1 * k, ease: 'expo.out' }, 0)
        .fromTo(words, { yPercent: 110 }, { yPercent: 0, duration: 1.1 * k, stagger: 0.035, ease: 'expo.out' }, 0.1);
    }, { threshold: 0 });
    io.observe(el);
    return () => { io.disconnect(); tl?.progress(1).kill(); gsap.set(words, { clearProps: 'transform' }); };
  };
  mm.add(PIN_MQ, build(false));
  mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', build(true));
  const nudge = () => { if (!gsap.isTweening(tag)) gsap.timeline().to(tag, { rotation: 0, duration: 0.3, ease: 'power2.out' }).to(tag, { rotation: -3, duration: 0.3, ease: 'power2.inOut' }); };
  tag.parentElement.addEventListener('click', nudge);
  if (matchMedia('(hover: hover)').matches) tag.addEventListener('pointerenter', nudge);
}
