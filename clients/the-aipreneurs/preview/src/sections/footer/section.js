// Port: static HTML footer partial (default target: static HTML on Vercel, BRIEF A8 still open); on Shopify,
// sections/footer.liquid (contact from settings, linklist "footer-services", legal text setting).
// Footer (DD §5 row 12, COPY.md Home › Footer). Contact paths: WhatsApp/phone (whatsapp_click, prefill B) and email
// (email_click), city; hours, socials and every legal item are visible placeholders (missing L8, M8, M5/G5).
// Services: the five pillar names → #services until /services/* pages ship (CP §8). Sister-agency line only if
// S5 = yes (brand.sisterLine, null today). "Motion: On/Off" switch (DD law 11). Giant logo-11.svg at the bottom.
// [data-cta-zone]: the sticky ask hides over the footer (DD §3.5).
import { brand } from '../../lib/brand.js';
import { whatsappAttrs, emailAttrs } from '../../lib/track.js';
import { setMotion, motionSwitchedOff } from '../../lib/motion.js';

export function render() {
  const c = brand.contact;
  const logo = brand.logo.dark;
  const services = brand.pillars.map((p) => `<li><a class="footer__link" href="#services">${p}</a></li>`).join('');
  const off = motionSwitchedOff();
  return `<footer class="footer" data-cta-zone>
  <div class="container footer__grid">
    <section class="footer__group" aria-labelledby="f-contact">
      <h2 class="footer__head t-eyebrow" id="f-contact">Contact</h2>
      <ul role="list" class="footer__list">
        <li><a class="footer__link" ${whatsappAttrs(undefined, 'footer')}>WhatsApp / phone: ${c.whatsappDisplay}</a></li>
        <li><a class="footer__link" ${emailAttrs(c.email, 'footer')}>${c.email}</a></li>
        <li class="footer__text">${c.address}</li>
        <li class="footer__text">Hours: ${c.hours}</li>
      </ul>
    </section>
    <section class="footer__group" aria-labelledby="f-services">
      <h2 class="footer__head t-eyebrow" id="f-services">Services</h2>
      <ul role="list" class="footer__list">${services}</ul>
    </section>
    <section class="footer__group" aria-labelledby="f-follow">
      <h2 class="footer__head t-eyebrow" id="f-follow">Follow</h2>
      <p class="footer__text">${brand.socials}</p>
    </section>
    <section class="footer__group" aria-labelledby="f-legal">
      <h2 class="footer__head t-eyebrow" id="f-legal">Legal</h2>
      <p class="footer__text footer__legal">
        <span>© 2026 ${brand.legal.company}</span>
        <span>GSTIN ${brand.legal.taxId}</span>
        <span>Privacy ${brand.legal.privacy}</span>
        <span>Terms ${brand.legal.terms}</span>
      </p>
      ${brand.sisterLine ? `<p class="footer__text">${brand.sisterLine}</p>` : ''}
      <button class="footer__motion" type="button" role="switch" aria-checked="${!off}" aria-label="${off ? 'Turn page animation on' : 'Turn page animation off'}">
        <span class="footer__motion-track" aria-hidden="true"><span class="footer__motion-dot"></span></span>
        <span>Motion: ${off ? 'Off' : 'On'}</span>
      </button>
    </section>
  </div>
  <div class="container footer__mark">
    <img src="${logo.src}" width="${logo.width}" height="${logo.height}" alt="${logo.alt}" loading="lazy" decoding="async">
  </div>
</footer>`;
}

export function mount(el) {
  const sw = el.querySelector('.footer__motion');
  sw?.addEventListener('click', () => setMotion(sw.getAttribute('aria-checked') !== 'true'));
}
