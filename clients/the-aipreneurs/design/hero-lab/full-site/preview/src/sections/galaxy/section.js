// Shopify port: none (Port: static). Would be sections/closing-call.liquid (heading, text, CTA, video settings).
// Three-armed galaxy (DESIGN-DIRECTION §4.11) behind the closing call: our own revolving galaxy (rendered from code,
// three arms swept like chevrons, ember core, mint dust; a 120° turn loops). videoInView: loads near view, plays in
// view, pauses off-screen; poster on reduced motion or Save-Data. Square box 69vw bleeding right, radial vignette.
// Desktop: slides in with the section, scrubbed (text y -50 % -> 0, video y -45 % -> 0, Exo's values), from the
// section top at the viewport bottom to 30 %. The film box is masked by the radial vignette, so it has no flat edge.
// Phone (same pass, gsap.matchMedia): square box at 130vw, centred and bleeding both sides, text below; the film plays
// in view and the same slide-in runs at half the travel (fix r2), scrub .25.
// Fix r2 (flat edge): the box sits 8svh below the section top instead of overhanging it, and a black fade over the
// section's top edge (::after, above the film, under the text) hides the clip line while the box slides in.
// Copy: old-build COPY-r2 section 11, CTA per §0. Reply time (M2, S6) and the privacy line (S3) wait for the owner and
// are left out of the DOM, not shown as placeholders.
import './section.css';
import { closing } from '../../lib/content.js';
import { brand, cta, bookAttrs, policies } from '../../lib/brand.js';
import { media, escapeHtml } from '../../lib/data.js';
import { gsap, mm, DESK_Q, PHONE_Q, scrubValue, videoInView, lineRise } from '../../lib/motion.js';

const chev = '<svg class="chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l5 4-5 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

export function render() {
  return `
<section class="galaxy" id="book" data-section="galaxy" data-scheme="night" aria-labelledby="galaxy-title">
  <div class="galaxy__media" aria-hidden="true">
    <video class="galaxy__video" muted playsinline loop preload="none" tabindex="-1" poster="${media('galaxy-poster.webp')}"
      data-src="${media('galaxy-1000.mp4')}" data-src-phone="${media('galaxy-720.mp4')}" width="1000" height="1000"></video>
    <span class="galaxy__vignette"></span>
  </div>
  <div class="galaxy__text">
    <h2 class="galaxy__title t-h1" id="galaxy-title">${escapeHtml(closing.title)}</h2>
    <p class="galaxy__line t-lede">${escapeHtml(closing.line)}</p>
    <a class="btn btn--ember galaxy__cta" data-cta-primary ${bookAttrs('final')}>${cta.label}${chev}</a>
    <p class="galaxy__next t-small">${escapeHtml(closing.next)}</p>
    <p class="galaxy__email">Prefer email? <a class="link-underline" href="mailto:${brand.contact.email}" data-track="email_click" data-section="final">${brand.contact.email}</a></p>
    ${policies.privacy.line ? `<p class="galaxy__privacy t-small dim">${escapeHtml(policies.privacy.line)}</p>` : ''}
  </div>
</section>`;
}

export function mount(el) {
  const video = el.querySelector('.galaxy__video');
  const text = el.querySelector('.galaxy__text');
  const box = el.querySelector('.galaxy__media');
  videoInView(video, { threshold: 0.2 });
  lineRise(el.querySelector('.galaxy__title'));
  mm.add({ desk: DESK_Q, phone: PHONE_Q }, (c) => {
    const k = c.conditions.phone ? 0.5 : 1;
    const tl = gsap.timeline({ defaults: { ease: 'none' },
      // Ends at 'top 30%', so the headline is at rest before it can reach the section's top edge.
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 30%', scrub: c.conditions.phone ? 0.25 : scrubValue() } });
    tl.fromTo(text, { yPercent: -50 * k }, { yPercent: 0 }, 0)
      .fromTo(box, { yPercent: -45 * k, rotate: c.conditions.phone ? -12 : -20 }, { yPercent: 0, rotate: 0 }, 0);
    return () => gsap.set([text, box], { clearProps: 'all' });
  });
}
