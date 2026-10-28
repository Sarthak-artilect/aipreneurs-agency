// No form on the home page today: the WhatsApp prefill replaces it (COPY.md "Forms"; MEASUREMENT.md lead_submit = not used).
// When the booking tool arrives: fields, labels, data-error messages and the success text come verbatim from COPY.md "Forms"
// (button "Confirm my free call", privacy line brand.js policies.privacyLine).
// Lead and contact forms: native validation with inline errors, a privacy line, a visible success state, events.
// Markup: <form data-form="lead" data-track="lead_submit" novalidate> with <label> + <input required> pairs and an
// element [data-form-success] (hidden) holding the success message from COPY.md "Forms".
// Sends JSON to client.json "formEndpoint" when set (Formspree / Web3Forms / the platform's endpoint); otherwise the
// preview simulates success and says so. Fires form_start on first input and the form's data-track on success.
// Port: the platform's form or a serverless endpoint; keep the field names and the events.
import { client } from './data.js';
import { track } from './track.js';
import { toast } from './ui.js';
import { brand } from './brand.js';

/** Network error, COPY.md "Forms" (booking tool, later). */
export const FORM_ERROR = `That didn't go through. Try again, or message us on WhatsApp: ${brand.contact.whatsappDisplay}.`;

export function mountForm(form, { endpoint = client.formEndpoint, onSuccess } = {}) {
  if (!form || form.dataset.mounted) return;
  form.dataset.mounted = '1';
  const name = form.dataset.form || 'form';
  let started = false;
  form.addEventListener('input', () => { if (!started) { started = true; track('form_start', { form: name }); } });

  const showError = (input) => {
    const id = `${input.id || input.name}-error`;
    let msg = form.querySelector(`#${CSS.escape(id)}`);
    if (!msg) { msg = Object.assign(document.createElement('p'), { id, className: 'field__error' }); input.after(msg); }
    msg.textContent = input.validity.valid ? '' : input.dataset.error || input.validationMessage;
    input.setAttribute('aria-invalid', String(!input.validity.valid));
    input.setAttribute('aria-describedby', id);
  };
  form.querySelectorAll('input, select, textarea').forEach((el) => el.addEventListener('blur', () => showError(el)));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fields = [...form.querySelectorAll('input, select, textarea')];
    fields.forEach(showError);
    const bad = fields.find((f) => !f.validity.valid);
    if (bad) { bad.focus(); return; }
    const button = form.querySelector('[type="submit"]');
    button?.setAttribute('disabled', '');
    const data = Object.fromEntries(new FormData(form));
    let ok = true;
    if (endpoint) {
      try {
        const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ form: name, page: document.body.dataset.page, ...data }) });
        ok = r.ok;
      } catch { ok = false; }
    } else {
      toast('Preview: the form is not connected yet');
    }
    button?.removeAttribute('disabled');
    if (!ok) { toast(FORM_ERROR); return; }
    track(form.dataset.track || 'lead_submit', { form: name });
    const success = form.querySelector('[data-form-success]');
    if (success) {
      form.querySelectorAll('.field, [type="submit"]').forEach((el) => (el.hidden = true));
      success.hidden = false;
      success.setAttribute('tabindex', '-1');
      success.focus();
    }
    onSuccess?.(data);
  });
}

/** Mount every form[data-form] in root. */
export const initForms = (root = document) => root.querySelectorAll('form[data-form]').forEach((f) => mountForm(f));
