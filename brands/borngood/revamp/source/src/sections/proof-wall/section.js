// Shopify port: sections/proof-wall.liquid (heading lines; blocks: figure, label, quote, source; two list blocks).
// Home §5 row 6 (CRO-SPEC H5), DESIGN-DIRECTION §4.3. The live home heading "toxins out, goodness in" (content/home.md)
// set big; every figure carries the brand's own sentence and its source. Computed figures are labelled "computed".
// "Free from sulphates / phosphates" is held out until the client settles it against the ingredient table (§6).
// Motion — desktop: the two lines split apart, scrubbed (top 80 % → top 20 %); the wave strike draws through line 1
// once at 50 % in view; the figures count once (countUp: the HTML always holds the final value). Phone: playInView
// once at 50 %: strike draws, both lines rise in place, figures count. Reduced motion: strike drawn, final numbers.
// Phones: the six figures as a 2 × 3 grid (number + label), each verbatim quote behind a "source" <details>.
import { escapeHtml, linkAttrs, needsInput } from '../../lib/data.js';
import { gsap, ScrollTrigger, mm, PIN_MQ, PHONE_MOTION_MQ, prefersReduced, countUp, playInView, EASE_OUT } from '../../lib/motion.js';

const FACTS = [
  { fig: '<span data-count>72</span>%', k: 'USDA Certified BioBased',
    q: 'This is a USDA Certified BioBased Product 72%. It contains 72% organic carbon making it more biodegradable than traditional detergents that typically contain 40% organic carbon.',
    src: 'Fragrance Liquid Laundry Detergent' }, // products__fragrance-detergents.md
  { fig: '<span data-count>89</span>%', k: 'BioBased ingredients',
    q: 'some of our products such as our Toilet Bowl Cleaner and Floor Cleaners are made up of 89% BioBased ingredients.',
    src: 'We Care' }, // pages__caring.md
  { fig: '<span data-count>40</span> ml', k: 'a load, against 60 ml',
    q: 'Use one capful (40ml) for a normal load of 6-7 kg … Traditional detergents ask you to use 60ml for a normal load.',
    src: 'FAQs', computed: '25 against 17 washes a litre (1,000 ml ÷ 40 and ÷ 60)' }, // pages__faqs.md
  { fig: 'at par', k: 'or better, tested at Bureau Veritas',
    q: 'Our products are tested at Bureau Veritas and are proven to clean at par or better than traditional detergents.',
    src: 'Fragrance Liquid Laundry Detergent' }, // products__fragrance-detergents.md
  { fig: '<span data-count>2</span>×', k: 'pledged: twice the plastic we sell, recycled or processed',
    q: 'Born Good has pledged to recycle or process TWICE (that\'s right two times) the amount of plastic we sell.',
    src: 'About Us' }, // pages__about.md
  { fig: '<span data-count>2,976</span>', k: 'reviews',
    q: 'Based on 2976 reviews', src: 'Reviews' }, // pages__reviews.md
];
const OUT = ['acid slurry', 'Parabens', 'LAS', '1,4-Dioxane']; // pages__caring.md ("ZERO toxins such as …"); sulphates / phosphates held (§6)
const IN = ['Citric extracts from citrus fruits', 'C18 palmitic surfactant from palm oil', 'Glycerine from vegetable oil']; // products__fragrance-detergents.md "Key Ingredients"

// The product page's ingredient table (built page): its anchor; else the marked placeholder link.
const ingredientsLink = () => linkAttrs('/products/fragrance-detergents').replace(/^href="([^"#]+)"$/, 'href="$1#ingredients"');

const STRIKE = 'M4 34 C 70 10, 130 52, 200 30 S 330 8, 400 30 S 520 52, 596 26';

export function render() {
  return `<section class="proof section" aria-labelledby="proof-h" data-proof>
  <div class="container">
    <h2 class="proof__h" id="proof-h">
      <span class="proof__l1" data-proof-l1><span class="proof__l1-t">toxins out,</span><svg class="proof__strike" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="${STRIKE}" pathLength="1" data-proof-strike/></svg></span>
      <span class="proof__l2" data-proof-l2>goodness in</span>
    </h2>
    <ul class="proof__facts" role="list">${FACTS.map((f) => `<li class="pfact">
      <p class="pfact__fig">${f.fig}</p>
      <p class="pfact__k">${escapeHtml(f.k)}</p>
      <details class="pfact__d" data-pfact-d>
        <summary class="pfact__sum">source<span class="visually-hidden">: ${escapeHtml(f.src)}</span></summary>
        <blockquote class="pfact__q"><p>“${escapeHtml(f.q)}”</p><p class="pfact__src">— ${escapeHtml(f.src)}</p></blockquote>
        ${f.computed ? `<p class="pfact__c"><span class="t-mono">${escapeHtml(f.computed)}</span> <span class="computed">computed</span></p>` : ''}
      </details>
    </li>`).join('')}</ul>
    <div class="proof__lists">
      <div class="plist plist--out"><h3 class="plist__h">out</h3><ul role="list">${OUT.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul></div>
      <div class="plist plist--in"><h3 class="plist__h">in</h3><ul role="list">${IN.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul></div>
    </div>
    <p class="proof__foot">
      <a class="btn btn--ghost" ${ingredientsLink()} data-track="home_proof_ingredients">see every ingredient</a>
      <span class="proof__cert">${needsInput('USDA listing / Bureau Veritas report')}</span>
    </p>
  </div>
</section>`;
}

export function mount(el) {
  // Desktop shows every source quote open; phones keep them behind "source" (the 2 × 3 grid stays a glance).
  const ds = [...el.querySelectorAll('[data-pfact-d]')];
  const wide = matchMedia('(min-width: 1024px)');
  const syncOpen = () => ds.forEach((d) => { d.open = wide.matches; });
  syncOpen(); wide.addEventListener('change', syncOpen);
  if (prefersReduced()) return; // CSS end frame: strike drawn, numbers final
  const l1 = el.querySelector('[data-proof-l1]');
  const l2 = el.querySelector('[data-proof-l2]');
  const strike = el.querySelector('[data-proof-strike]');
  const counts = [...el.querySelectorAll('[data-count]')];
  const facts = el.querySelector('.proof__facts');
  const counters = (tl, at) => counts.forEach((c, i) => { const t = countUp(c, { duration: 1.1, immediateRender: false }); if (t) tl.add(t, at + i * 0.12); });

  mm.add(PIN_MQ, () => {
    // Travel: 6vw, capped so each line ends ≥ 28 px inside the viewport (the heading's box is never transformed).
    const h = el.querySelector('.proof__h');
    const room = (side) => { const r = h.getBoundingClientRect(); return Math.max(0, side < 0 ? r.left - 28 : innerWidth - 28 - r.right); };
    const vw = (side) => Math.min(innerWidth * 0.06, room(side));
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 80%', end: 'top 20%', scrub: 0.6, invalidateOnRefresh: true } })
      .fromTo(l1, { x: 0 }, { x: () => -vw(-1), ease: 'none' }, 0)
      .fromTo(l2, { x: 0 }, { x: () => vw(1), ease: 'none' }, 0);
    const once = gsap.timeline({ paused: true });
    once.fromTo(strike, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: EASE_OUT }, 0);
    counters(once, 0.2);
    const st = ScrollTrigger.create({ trigger: facts, start: 'top 75%', once: true, onEnter: () => once.play() });
    return () => { st.kill(); once.kill(); };
  });
  mm.add(PHONE_MOTION_MQ, () => playInView(el.querySelector('.proof__h'), () => {
    const tl = gsap.timeline();
    tl.fromTo(strike, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: EASE_OUT }, 0)
      .fromTo(l1, { y: 24 }, { y: 0, duration: 0.6, ease: EASE_OUT }, 0) // phones: both lines rise in place (no slide off the edge)
      .fromTo(l2, { y: 24 }, { y: 0, duration: 0.6, ease: EASE_OUT }, 0.3);
    counters(tl, 0.5);
    return tl;
  }, { threshold: 0.5, replay: false, tapToReplay: false }));
}
