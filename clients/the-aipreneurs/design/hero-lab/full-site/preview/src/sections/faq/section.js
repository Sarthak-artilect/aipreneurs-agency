// Shopify port: none (Port: static). Would be sections/faq.liquid (blocks: question + answer; outputs FAQPage JSON-LD).
// FAQ (DESIGN-DIRECTION §5 home row 11). Seven Q&As from old-build COPY-r2 (the new-agency placeholder removed),
// native <details> in the initial HTML; the same text is the FAQPage JSON-LD (lib/seo.js). Pattern: Underneat
// collection-faq. Motion (fix r2): the answer opens and closes with a height tween (.5 s open, .35 s close) and the
// chevron turns with it (.is-open drives the CSS rotate, so it turns at the start of a close too), the same on desktop
// and phone; ScrollTrigger re-measures when it settles. Native <details> stays (keyboard, find-in-page, no JS).
// The heading rises (lineRise) on both. Reduced motion: native instant toggle.
import './section.css';
import { faq, faqIntro } from '../../lib/content.js';
import { escapeHtml } from '../../lib/data.js';
import { markSvg } from '../../lib/logo.js';
import { whatsappLink, cta } from '../../lib/brand.js';
import { gsap, ScrollTrigger, lineRise, prefersReduced, EASE_OUT } from '../../lib/motion.js';

export function render() {
  const last = faq.length - 1;
  return `
<section class="faq" id="faq" data-section="faq" data-scheme="paper" aria-labelledby="faq-title">
  <div class="faq__in">
    <h2 class="faq__title t-h2" id="faq-title">${escapeHtml(faqIntro.title)}</h2>
    <div class="faq__list">
      ${faq.map((f, i) => `
      <details class="faq__item" id="faq-${f.id}" data-track="faq_open" data-question-id="${f.id}">
        <summary class="faq__q"><span>${escapeHtml(f.q)}</span><span class="faq__chev" aria-hidden="true">${markSvg()}</span></summary>
        <div class="faq__a"><div class="faq__a-in">
          <p>${escapeHtml(f.a)}</p>
          ${i === last ? `<p><a class="link-underline faq__wa" href="${escapeHtml(whatsappLink(cta.prefillQuestion))}" target="_blank" rel="noopener" data-track="whatsapp_click" data-section="faq">Not ready for a call? Ask one question on WhatsApp<span class="visually-hidden"> (opens in a new tab)</span></a></p>` : ''}
        </div></div>
      </details>`).join('')}
    </div>
  </div>
</section>`;
}

export function mount(el) {
  lineRise(el.querySelector('.faq__title'));
  el.querySelectorAll('details').forEach((d) => {
    const sum = d.querySelector('summary');
    const ans = d.querySelector('.faq__a');
    d.classList.toggle('is-open', d.open);
    // Opened another way (find-in-page, a #hash): keep the chevron in step.
    d.addEventListener('toggle', () => { if (!d.dataset.busy) d.classList.toggle('is-open', d.open); ScrollTrigger.refresh(); });
    sum.addEventListener('click', (e) => {
      if (prefersReduced()) return; // native instant toggle
      e.preventDefault();
      const opening = !d.classList.contains('is-open');
      d.dataset.busy = '1';
      d.classList.toggle('is-open', opening);
      gsap.killTweensOf(ans);
      if (opening) {
        d.open = true;
        gsap.fromTo(ans, { height: 0, opacity: 0 }, { height: () => ans.scrollHeight, opacity: 1, duration: 0.5, ease: EASE_OUT,
          onComplete: () => { gsap.set(ans, { clearProps: 'height,opacity,overflow' }); delete d.dataset.busy; ScrollTrigger.refresh(); } });
      } else {
        gsap.to(ans, { height: 0, opacity: 0, duration: 0.35, ease: 'power2.inOut',
          onComplete: () => { d.open = false; gsap.set(ans, { clearProps: 'height,opacity,overflow' }); delete d.dataset.busy; ScrollTrigger.refresh(); } });
      }
      gsap.set(ans, { overflow: 'hidden' });
    });
  });
}
