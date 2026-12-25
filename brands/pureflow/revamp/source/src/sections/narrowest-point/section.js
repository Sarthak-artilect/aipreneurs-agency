// Shopify port: sections/test-proof.liquid (blocks: area baseline/after, readouts, limits richtext, article link).
// Product 4 "The narrowest point" (DESIGN-DIRECTION §4.4, the product page's signature; §5 Product row 4; CRO-SPEC add-on
// "test and regulatory evidence beside the claim"). Every number and sentence is verbatim from
// content/blogs__news__we-tested-our-nasal-strips-on-36-people-here-s-what-we-found.md; the limits stand in the card and
// never animate. Computed, not quoted: the gained ring "+0.18 cm²" (0.82 − 0.64) and the radius ratio (§6).
//
// The moment, big (fix round 1): inside the mist card, a cyan PASSAGE BAND runs the card's full width. Two wall halves
// (the home hero's walls, §4.1) close it down to a narrow channel behind the baseline outline; as the visitor scrolls
// the walls part and the passage opens to the band's full height while the disc grows from the baseline (0.64 cm²) to
// the outer ring (0.82 cm²). The drawing is clamp(300px, 34vw, 480px). AREAS stay to scale: the paper disc is the
// baseline (radius ratio √(0.64 / 0.82) = 0.8835 of the outer ring) with a persistent dashed outline; the growing disc
// behind it shows the GAINED RING shaded in flow with a tide hatch, labelled "+0.18 cm²" outside the drawing. The area
// readout shows only the two measured values: 0.64 while the disc grows, switching straight to 0.82 as it lands. Then 36 dots fill
// (36 adults, each their own control), and the readouts LAND: their final values are in the HTML from the first byte
// (never a "0.0" beside a sourced label) and a 200 ms tide underline sweeps under each one (§4.7's confirm).
// Desktop (≥ 768 px): the card is sticky (top: header, 12 px while the header is hidden) inside a track 0.8 screen taller than the card, so it holds for
// 0.8 screen and leaves no gap after it; scrub .3: 0–.45 walls part + disc grows, .40–.80 dots, .70 readouts land.
// Phones: no pin; the drawing's own scroll scrubs walls and disc (0–.45), then the dots (.45–.85); it starts when the
// whole 0.64 outline is above the sticky bar and ends with the drawing's centre at 45 % (fix round 2), so the beat plays
// in clear view; the readouts land at 60 % visibility. Same payoff frame.
// Desktop (fix round 2): the band runs the full viewport width; the legend and caption fade in at .20–.32, once the
// walls have parted past them.
// Reduced motion (and before JS): the final frame (walls open, 0.82 cm², the ring, 36 dots, readouts underlined).
import { escapeHtml } from '../../lib/data.js';
import { liveLink } from '../../lib/shell.js';
import { gsap, mm, prefersReduced, PIN_MQ, PHONE_MQ } from '../../lib/motion.js';

const ARTICLE = '/blogs/news/we-tested-our-nasal-strips-on-36-people-here-s-what-we-found';
const BASE = 0.64, AFTER = 0.82;
const S0 = Math.sqrt(BASE / AFTER); // 0.8835: the baseline disc's radius as a share of the outer ring
const READS = [
  { v: '+38.5%', label: 'Average increase in peak nasal inspiratory flow' },
  { v: '−27.8%', label: 'Average reduction in measured nasal resistance' },
  { v: '97.2%', label: 'Functionally attached after 8 hours' },
  { v: '0', label: 'Moderate/severe skin reactions observed' },
];
const R = 100; // outer ring radius in the 240 × 240 drawing
const fmt = (v) => v.toFixed(2);
// "Average change" is the article's +28.4 % (the average of each person's change, which is why it is not 0.82 / 0.64 − 1):
// a static value, never counted (fix round 2: no invented in-between percents). Only the cm² readout follows the drawing.

export function render() {
  const dots = Array.from({ length: 36 }, (_, i) => `<circle class="np__dot" cx="${10 + (i % 12) * 20}" cy="${10 + Math.floor(i / 12) * 20}" r="6"/>`).join('');
  return `
<section class="np" id="narrowest-point" data-section="narrowest-point" aria-labelledby="np-h">
  <div class="container">
    <div class="np__track">
      <div class="np__card">
        <div class="np__head">
          <div>
            <p class="t-eyebrow">PureFlow Pro · 36 adults · internal testing</p>
            <h2 class="t-h2" id="np-h">The narrowest point</h2>
          </div>
          <div class="np__intro">
            <p class="np__lead">Minimum nasal cross-sectional area, or MCA, is a measurement of the narrowest measured region within the nasal passage.</p>
            <p class="np__links">${liveLink(ARTICLE, 'Read the full test', 'link-arrow').replace('<a ', '<a data-track="pdp_test_article" ')}</p>
          </div>
        </div>

        <div class="np__band">
          <span class="np__wall np__wall--top" aria-hidden="true"></span>
          <span class="np__wall np__wall--bot" aria-hidden="true"></span>
          <ul class="np__key" role="list">
            <li><span class="np__sw np__sw--base" aria-hidden="true"></span><span>Average baseline <span class="t-mono">0.64 cm²</span></span></li>
            <li><span class="np__sw np__sw--after" aria-hidden="true"></span><span>After applying PureFlow Pro <span class="t-mono">0.82 cm²</span></span></li>
            <li class="np__pct">Average change <span class="t-mono np__pv" data-pct>+28.4%</span></li>
          </ul>
          <figure class="np__fig">
            <div class="np__draw">
              <svg class="np__rings" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
                <defs><pattern id="np-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" class="np__hb"/><rect width="2.5" height="8" class="np__hl"/></pattern></defs>
                <circle class="np__ring" cx="120" cy="120" r="${R}"/>
                <circle class="np__disc" cx="120" cy="120" r="${R}"/>
                <circle class="np__base" cx="120" cy="120" r="${(R * S0).toFixed(2)}"/>
              </svg>
              <p class="np__area"><span class="visually-hidden">Average baseline ${BASE} cm², after applying PureFlow Pro ${AFTER} cm²</span><span class="np__ar" aria-hidden="true"><span class="np__num" data-area>${fmt(AFTER)}</span><span class="np__unit">cm²</span></span></p>
              <p class="np__gain" data-gain><span class="np__gl" aria-hidden="true"></span><span><span class="t-mono">+0.18 cm²</span> gained</span></p>
            </div>
          </figure>
          <div class="np__people">
            <svg class="np__dots" viewBox="0 0 240 60" aria-hidden="true" focusable="false">${dots}</svg>
            <p class="np__cap">36 adults. Each participant acted as their own control.</p>
          </div>
        </div>
        <p class="np__cap np__cap--fig">Diagram: the outlines are drawn to scale by area. They show the measured averages, not a nose.</p>

        <div class="np__side">
          <div class="np__limits">
            <p>The results below come from our own internal product-development testing. This was not a clinical trial, was not independently conducted, and has not been peer reviewed.</p>
            <p>These numbers are averages from our internal testing and should not be interpreted as results every user will experience.</p>
          </div>
          <ul class="np__reads" role="list">
            ${READS.map((r, i) => `<li class="np__read readout" style="--i:${i}"><p class="np__v">${r.v}</p><p class="np__l">${escapeHtml(r.label)}</p></li>`).join('')}
          </ul>
        </div>
      </div>
      <div class="np__room" aria-hidden="true"></div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const band = el.querySelector('.np__band');
  const draw0 = el.querySelector('.np__draw');
  const walls = [...el.querySelectorAll('.np__wall')];
  const disc = el.querySelector('.np__disc');
  const area = el.querySelector('[data-area]');
  const gain = el.querySelector('[data-gain]');
  const dots = [...el.querySelectorAll('.np__dot')];
  if (prefersReduced()) { el.classList.add('is-landed'); return; } // the rendered final frame

  let lastA = '', landed = null;
  const s = { v: S0 };
  const draw = () => {
    gsap.set(disc, { scale: s.v, svgOrigin: '120 120' });
    // Only the two measured values are ever shown: 0.64 while the disc grows, 0.82 once it has landed (no counted
    // in-between values, which were never measured).
    const a = fmt(s.v >= 0.999 ? AFTER : BASE);
    if (a !== lastA) { lastA = a; area.textContent = a; }
  };
  /** The readouts land once: their values are already final; the 200 ms underline confirms them (CSS). Written on change. */
  const land = (on) => { if (on === landed) return; landed = on; el.classList.toggle('is-landed', on); };
  // Walls start hugging the baseline outline: each half's inner edge sits r0 from the band's centre line.
  // The walls close on the drawing's centre line (not the band's: on phones the key and dots stack inside the band), so
  // their split point is measured (--np-cy) whenever ScrollTrigger refreshes these function values. The channel left
  // between them at rest is 0.36 of the baseline disc's diameter: a narrow passage behind the drawing.
  const r0 = () => {
    const cy = Math.round(draw0.offsetTop + draw0.offsetHeight / 2);
    band.style.setProperty('--np-cy', `${cy}px`);
    return draw0.offsetWidth * (R / 240) * S0 * 0.36;
  };

  const key = el.querySelector('.np__key');
  const people = el.querySelector('.np__people');
  // Phones: the scrub starts when the whole baseline outline (its bottom is 0.868 of the drawing's width below the
  // drawing's top) sits 8 px above the sticky bar, so the 0.64 → 0.82 beat plays in clear view at 844 and 664 px.
  const barTop = () => innerHeight - ((document.querySelector('.sbar--pdp')?.offsetHeight) || 80);
  const phoneStart = () => `top ${Math.round(barTop() - 8 - draw0.offsetWidth * (0.5 + (R / 240) * S0))}px`;

  mm.add({ desk: PIN_MQ, phone: PHONE_MQ }, (ctx) => {
    const { desk } = ctx.conditions;
    s.v = S0; draw(); land(false);
    gsap.set(dots, { opacity: 0.15 });
    gsap.set(gain, { opacity: 0 });
    // Desktop: the legend and the dot caption sit in the band's side columns; at rest the walls close the passage to a
    // channel narrower than them, so they fade in only once the walls have parted past them (.20–.32): no line ever
    // runs through their text.
    if (desk) gsap.set([key, people], { autoAlpha: 0 });
    const track = el.querySelector('.np__track');
    const card = el.querySelector('.np__card');
    // The card holds at 12 px: the header is hidden while scrolling down into it (section.css), so the scrub starts there.
    const hdr = () => 12;
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: desk
        ? { trigger: track, start: () => `top ${hdr()}px`, end: () => `+=${Math.max(1, track.offsetHeight - card.offsetHeight)}`, scrub: 0.3, invalidateOnRefresh: true,
            onUpdate: (st) => land(st.progress >= 0.7) }
        : { trigger: draw0, start: phoneStart, end: 'center 45%', scrub: 0.25, invalidateOnRefresh: true },
    });
    tl.fromTo(walls[0], { yPercent: 0, y: () => -r0() }, { yPercent: -100, y: 0, duration: 0.45 }, 0)
      .fromTo(walls[1], { yPercent: 0, y: () => r0() }, { yPercent: 100, y: 0, duration: 0.45 }, 0)
      .to(s, { v: 1, duration: 0.45, onUpdate: draw }, 0)
      .to(gain, { opacity: 1, duration: 0.15 }, 0.3);
    if (desk) tl.to([key, people], { autoAlpha: 1, duration: 0.12 }, 0.2).to(dots, { opacity: 1, duration: 0.05, stagger: 0.35 / dots.length }, 0.4);
    else tl.to(dots, { opacity: 1, duration: 0.05, stagger: 0.35 / dots.length }, 0.45); // after the disc has landed
    tl.to({}, { duration: 0.15 }, 0.85);
    let io = null;
    if (!desk && 'IntersectionObserver' in window) {
      // Phones: the readouts land once at 60 % visibility (values never change; only the underline plays).
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { land(true); io.disconnect(); } }, { threshold: 0.6 });
      io.observe(el.querySelector('.np__reads'));
    } else if (!desk) land(true);
    return () => {
      io?.disconnect();
      gsap.set([...walls, gain, ...dots, key, people], { clearProps: 'all' });
      lastA = ''; s.v = 1; draw(); gsap.set(disc, { clearProps: 'transform' }); land(true);
    };
  });
}
