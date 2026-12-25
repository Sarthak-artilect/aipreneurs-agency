// Shopify port: sections/footer.liquid (+ linklists "footer-shop", "footer-help"; contact, social and payment text from
// settings_schema.json; snippets/newsletter-form.liquid). Shell rows S5, S6, S10 (DESIGN-DIRECTION §5 "Shell").
// Stone ground, 17 px links in 48 px rows, accordions on phones (open from 768 px). Contact exactly as in source/
// (pages__contact-us.md); policies open silwer.in, marked ↗ (S10); "Coming soon" ranges are text, never shop links;
// payment as the live site states it plus one placeholder for the rest. "Join the walk." capture on every page (home
// merged its own band into it: page length; the event keeps its page name, home_capture_submit / footer_capture_submit).
// One filled colour on screen, and it buys (CRO ★2): the footer's asks are outline capsules ("Join", WhatsApp, "Notify
// me"), so where the closing band meets the footer its lime "Shop Active" stays the only filled button.
// The registered address sits inside the Help accordion. The concept-preview line holds the open-questions block: the
// full list of facts the client still owes, so no placeholder needs to live above the footer.
import { img, linkAttrs, liveAttrs, liveMark, route, escapeHtml, formatPrice, needsInput } from '../../lib/data.js';
import { brand, livePages, openQuestions } from '../../lib/brand.js';
import { SERIES } from '../../lib/catalogue.js';
import { icon } from '../../lib/icons.js';
import { toast } from '../../lib/ui.js';

const live = (key) => `<a class="foot__link" ${liveAttrs(livePages[key].path)}>${escapeHtml(livePages[key].label)}${liveMark()}</a>`;

export function render({ page } = {}) {
  const track = page === 'home' ? 'home_capture_submit' : 'footer_capture_submit';
  const capture = `
  <section class="foot__capture" aria-labelledby="join-h">
    <div class="foot__capture-copy">
      <h2 class="t-h3" id="join-h">${escapeHtml(brand.lines.join)}</h2>
      <p class="t-body">${escapeHtml(brand.lines.joinSub)}</p>
    </div>
    <form class="capture" data-capture data-track="${track}" novalidate>
      <label class="capture__label" for="foot-email">Email address</label>
      <div class="capture__row">
        <input class="capture__in" id="foot-email" name="email" type="email" autocomplete="email" inputmode="email" required placeholder="you@example.com" aria-describedby="foot-email-msg">
        <button class="btn btn--ghost capture__go" type="submit">Join</button>
      </div>
      <p class="capture__msg" id="foot-email-msg" role="status" aria-live="polite"></p>
      <p class="t-small capture__consent">Consent line ${needsInput('Wording')}</p>
    </form>
  </section>`;
  return `<footer class="site-footer">
  <div class="container">${capture}
  <div class="foot__grid">
    <section class="foot__brand" aria-label="Contact Silwer">
      <a class="foot__logo" href="${route('/') || './'}"><img src="${img(brand.logo.file)}" width="${brand.logo.width}" height="${brand.logo.height}" alt="Silwer, home" loading="lazy"></a>
      <p class="foot__line">${escapeHtml(brand.lines.evolve)}</p>
      <a class="btn btn--ghost foot__wa" href="${brand.whatsapp.href}" target="_blank" rel="noopener" data-track="footer_whatsapp">${icon.whatsapp()} WhatsApp ${escapeHtml(brand.whatsapp.display)}</a>
      <ul class="foot__contact" role="list">
        <li><a class="foot__link" href="mailto:${brand.contact.email}">${icon.mail()} ${escapeHtml(brand.contact.email)}</a></li>
        <li><a class="foot__link" href="${brand.contact.phoneHref}">${icon.phone()} ${escapeHtml(brand.contact.phone)}</a></li>
        <li class="foot__hours">${escapeHtml(brand.contact.hours)}</li>
      </ul>
    </section>

    <details class="foot__col" open>
      <summary class="foot__h">Shop</summary>
      <ul role="list">
        <li><a class="foot__link" ${linkAttrs('/collections/all?series=active')}>${SERIES.active.name} <span class="foot__meta">${SERIES.active.count} colours · <span class="num">${formatPrice(SERIES.active.price)}</span></span></a></li>
        <li><a class="foot__link" ${linkAttrs('/collections/all?series=ease')}>${SERIES.ease.name} <span class="foot__meta">${SERIES.ease.count} colours · <span class="num">${formatPrice(SERIES.ease.price)}</span></span></a></li>
        <li><a class="foot__link" ${linkAttrs('/collections/all')}>All <span class="num">5</span> styles</a></li>
        <li class="foot__soon">Coming soon: ${brand.comingSoon.map(escapeHtml).join(' · ')} <button class="foot__notify" type="button" data-toast="Notify me is not part of this concept preview" data-track="footer_notify">Notify me</button></li>
      </ul>
    </details>

    <details class="foot__col" open>
      <summary class="foot__h">Help</summary>
      <ul role="list">
        <li>${live('returns')}</li><li>${live('warranty')}</li><li>${live('shipping')}</li><li>${live('faq')}</li>
        <li>${live('contact')}</li><li>${live('privacy')}</li><li>${live('terms')}</li>
        <li class="foot__addr">${escapeHtml(brand.contact.address)}</li>
      </ul>
    </details>

    <details class="foot__col" open>
      <summary class="foot__h">Pay and follow</summary>
      <ul class="foot__pay" role="list" aria-label="Payment">
        ${brand.payment.methods.map((m) => `<li class="foot__mark">${escapeHtml(m)}</li>`).join('')}
        <li class="foot__mark">Secure checkout</li>
      </ul>
      <p class="foot__pay-more">${brand.payment.other}</p>
      <ul role="list" class="foot__social">
        ${brand.social.map((s) => `<li><a class="foot__link" href="${s.href}" target="_blank" rel="noopener">${escapeHtml(s.label)}${s.handle ? ` <span class="foot__meta">${escapeHtml(s.handle)}</span>` : ''}${liveMark().replace('silwer.in', s.label)}</a></li>`).join('')}
      </ul>
    </details>
  </div>

  <div class="foot__preview">
    <p class="foot__concept"><strong>Concept preview</strong> for Silwer. The bag, checkout, search and sign-up are working mock-ups; nothing is ordered or sent. Every fact is from silwer.in; nothing is invented.</p>
    <details class="foot__q">
      <summary class="foot__q-h">Open questions for Silwer <span class="num">(${openQuestions.length})</span></summary>
      <ol class="foot__q-list">${openQuestions.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}</ol>
    </details>
    <p class="foot__legal">Silwer is designed and marketed by ${escapeHtml(brand.legal)}, Gurgaon. Made in India.</p>
  </div>
  </div>
</footer>`;
}

export function mount(el) {
  // Accordions on phones (closed), open lists from 768 px (summary inert there).
  const wide = matchMedia('(min-width: 768px)');
  const cols = [...el.querySelectorAll('.foot__col')];
  const apply = () => cols.forEach((d) => { d.open = wide.matches; });
  apply();
  wide.addEventListener('change', apply);
  cols.forEach((d) => d.querySelector('summary').addEventListener('click', (e) => { if (wide.matches) e.preventDefault(); }));

  // Capture: labelled field, honest states; nothing is sent (track.js fires footer_capture_submit on a valid submit).
  const form = el.querySelector('[data-capture]');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    const msg = form.querySelector('.capture__msg');
    if (!form.checkValidity()) {
      input.setAttribute('aria-invalid', 'true');
      msg.textContent = 'Please enter an email address like name@example.com.';
      input.focus();
      return;
    }
    input.removeAttribute('aria-invalid');
    msg.textContent = 'Thank you. In this concept preview nothing is sent.';
    form.classList.add('is-done');
    toast('Signed up (preview only: nothing is sent)');
  });
}
