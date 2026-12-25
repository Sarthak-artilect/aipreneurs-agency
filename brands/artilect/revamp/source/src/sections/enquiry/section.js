// Next port: site/src/components/home/HomeEnquiry.tsx. Shopify port: n/a (Next.js site).
// §5.11 + §4.4, v6 §2: the plate returns once as the bookend, matching the hero: the same --plate ground (sand), the line in
// logo teal (Inter at the display weight), the same press. LET'S DESIGN / WHAT'S NEXT, fit to the measure, is the h2
// (accessible name from home.md). Once, at top 60 %, the 21 glyphs press up from their baselines (the load-in's factory),
// then the button and contact details arrive 200 ms after the last letter. No pin, no lift. Reduced / no JS: at rest.
import './section.css';
import { brand, enquiry } from '../../lib/brand.js';
import { escapeHtml } from '../../lib/data.js';
import { arrow } from '../../lib/ui.js';
import { gsap, ScrollTrigger, isLive } from '../../lib/motion.js';
import { pressIn, pressLetters } from '../hero-press/press.js';

export function render() {
  const { contact: c, cta } = brand;
  return `
<section class="enquiry" id="contact" data-world="plate" data-section="enquiry">
  <div class="enquiry__in">
    <h2 class="eplate" aria-label="${escapeHtml(enquiry.title)}">${enquiry.plate.map((l) => `<span class="eline" aria-hidden="true"><span class="eline__in">${pressLetters(l)}</span></span>`).join('')}</h2>
    <div class="enquiry__foot">
      <a class="btn btn--solid enquiry__btn" href="${cta.href}">${escapeHtml(cta.label)}${arrow()}</a>
      <address class="enquiry__contact">
        <a href="${c.emailHref}">${escapeHtml(c.email)}</a>
        <a href="${c.phoneHref}">${escapeHtml(c.phone)}</a>
        <span>${escapeHtml(c.location)}</span>
      </address>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  if (!isLive()) return;
  const letters = [...el.querySelectorAll('.pl-i')];
  const foot = el.querySelector('.enquiry__foot');
  const tl = pressIn(letters, { stagger: 0.022, up: 0.4, settle: 0.15 }).pause();
  tl.fromTo(foot, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out', clearProps: 'transform' }, '+=0.2');
  gsap.set(foot, { opacity: 0 });
  const fire = () => { if (!tl.isActive() && tl.progress() === 0) tl.play(); };
  ScrollTrigger.create({ trigger: el, start: 'top 60%', once: true, onEnter: fire });
  if (/[?&]probe=1/.test(location.search)) window.__enquiry = { tl };
}
