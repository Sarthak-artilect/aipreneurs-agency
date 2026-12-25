// Sign-up step, opened by every [data-signup] button. It keeps what the visitor picked (video or plan), says before the
// button that nothing is connected, and starts clean each time. While it is open, html.dialog-open hides the phone bar.
// Port: point client.json "formEndpoint" at the real sign-up.
import './section.css';
import { mountForm } from '../../lib/forms.js';
import { smoothScrollTo } from '../../lib/motion.js';
import { spark } from '../header/section.js';

export const name = 'signup';
export const render = () => `
<dialog class="su" aria-labelledby="su-title">
  <div class="chrome">${spark()}<span class="mono">Get early access</span><span class="chip chip--dashed">Not connected</span></div>
  <div class="su__body">
  <h2 class="h3" id="su-title" tabindex="-1">Get early access to Viralfind</h2>
  <p class="su__pick" hidden></p>
  <form data-form="signup" data-track="signup_submit" novalidate>
    <div class="field">
      <label for="su-email">Email</label>
      <input id="su-email" name="email" type="email" autocomplete="email" inputmode="email" required pattern="[^@\\s]+@[^@\\s]+\\.[^@\\s]{2,}" data-error="Enter an email, like name@example.com">
    </div>
    <input type="hidden" name="picked">
    <p class="su__note">Sign-up is not connected yet. Nothing is saved or sent.</p>
    <button class="btn btn--solid" type="submit">Continue</button>
    <div class="su__done" data-form-success hidden>
      <p>That is as far as this version goes. Nothing was saved or sent.</p>
      <button class="btn btn--ghost" type="button" data-su-demo data-track="cta_back_demo">Back to the demo</button>
    </div>
  </form>
  </div>
  <button class="su__close" type="button" aria-label="Close">×</button>
</dialog>`;

export function mount(el) {
  const form = el.querySelector('form');
  const pick = el.querySelector('.su__pick');
  const note = el.querySelector('.su__note');
  const done = el.querySelector('[data-form-success]');
  let opener = null;
  const flag = (open) => {
    document.documentElement.classList.toggle('dialog-open', open);
    dispatchEvent(new Event('dialog:change'));
  };
  mountForm(form, { onSuccess: () => { note.hidden = true; } });

  const reset = () => {
    form.reset();
    form.querySelectorAll('.field__error').forEach((n) => { n.textContent = ''; });
    form.querySelectorAll('[aria-invalid]').forEach((n) => n.removeAttribute('aria-invalid'));
    form.querySelectorAll('.field, [type="submit"]').forEach((n) => { n.hidden = false; });
    note.hidden = false;
    done.hidden = true;
  };

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-signup]');
    if (!b) return;
    opener = b;
    reset();
    const text = b.dataset.signup;
    pick.hidden = !text;
    pick.textContent = text ? `Interested in: ${text}` : '';
    form.elements.picked.value = text || '';
    if (b.dataset.trackValue) form.dataset.trackValue = b.dataset.trackValue; else delete form.dataset.trackValue;
    if (b.dataset.regionKey) form.dataset.trackRegion = b.dataset.regionKey; else delete form.dataset.trackRegion;
    el.showModal();
    flag(true);
    // On a phone the keyboard would cover the note, so the heading takes focus there.
    // preventScroll: on phones, focusing inside the sheet otherwise scrolls the page behind it.
    (matchMedia('(pointer: coarse)').matches ? el.querySelector('#su-title') : form.elements.email).focus({ preventScroll: true });
  });
  el.addEventListener('close', () => {
    flag(false); // the phone bar comes back first, so focus can return to its button
    if (opener?.isConnected && document.activeElement !== opener) opener.focus({ preventScroll: true });
  });
  el.addEventListener('click', (e) => {
    if (e.target === el || e.target.closest('.su__close')) el.close();
    if (e.target.closest('[data-su-demo]')) {
      opener = document.querySelector('.chip[aria-pressed="true"]'); // carry on where the demo is
      el.close();
      smoothScrollTo(document.querySelector('#demo'), { offset: -(document.querySelector('.hd').offsetHeight + 12) });
    }
  });
}
