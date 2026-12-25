// Shopify port: sections/newsletter.liquid ({% form 'customer' %}, tags "newsletter"). Home §11 (CRO H10). Heading and
// line verbatim from content/home.md ("Get Exclusive Offers & Discounts" / "Drop your email below & we will notify you
// first…"). One email field, "Notify me", a success toast; the consent wording is client input. The preview sends nothing:
// track.js pushes home_capture_submit on a valid submit only, never the address.
import { needsInput } from '../../lib/data.js';
import { toast } from '../../lib/ui.js';

export function render() {
  return `
<section class="capture section" data-section="capture" aria-labelledby="capture-h">
  <div class="container capture__in">
    <div class="capture__text">
      <h2 class="t-h2" id="capture-h">Get Exclusive Offers &amp; Discounts</h2>
      <p>Drop your email below &amp; we will notify you first whenever we launch something new &amp; special offers</p>
    </div>
    <form class="capture__form" data-track="home_capture_submit" novalidate>
      <label class="capture__label t-small" for="capture-email">Email</label>
      <input class="capture__in-email" id="capture-email" name="email" type="email" required autocomplete="email" inputmode="email" placeholder="Your email">
      <button class="btn btn--outline capture__btn" type="submit">Notify me</button>
      <p class="capture__consent t-small">${needsInput('Consent wording')}</p>
      <p class="capture__msg t-small" aria-live="polite" data-msg></p>
    </form>
  </div>
</section>`;
}

export function mount(el) {
  const form = el.querySelector('form');
  const input = form.querySelector('input');
  const msg = form.querySelector('[data-msg]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!input.checkValidity()) { msg.textContent = 'Please enter a valid email address'; input.focus(); return; }
    msg.textContent = "You're on the list";
    setTimeout(() => form.reset(), 0); // after track.js has seen the valid submit
    toast('Thanks! You are on the list (preview: nothing was sent)');
  });
}
