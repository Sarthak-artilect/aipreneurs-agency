// Lead, waitlist and contact forms (sites whose primary action is an enquiry, a sign-up or a demo, not a bag):
// native validation with inline errors, a visible success state, and an optional endpoint.
// Markup: <form data-form="lead" data-track="lead_submit" novalidate> with <label> + <input required> pairs inside
// .field wrappers, and an element [data-form-success] (hidden) holding the success message.
// Events: `form_start` on the first input; the form's own data-track name on a valid submit is pushed by lib/track.js
// (delegated), so it is not pushed again here. Sends JSON to client.json "formEndpoint" when set; otherwise the preview
// says the form is not connected and still shows the success state, so the flow can be judged.
// Port: the platform's form or a serverless endpoint; keep the field names and the events.
import { client } from './data.js';
import { toast } from './ui.js';

export function mountForm(form, { endpoint = client.formEndpoint, onSuccess } = {}) {
  if (!form || form.dataset.mounted) return;
  form.dataset.mounted = '1';
  const name = form.dataset.form || 'form';
  let started = false;
  form.addEventListener('input', () => { if (!started) { started = true; (window.dataLayer = window.dataLayer || []).push({ event: 'form_start', form: name }); } });

  const showError = (input) => {
    const id = `${input.id || input.name}-error`;
    let msg = form.querySelector(`#${CSS.escape(id)}`);
    if (!msg) { msg = Object.assign(document.createElement('p'), { id, className: 'field__error' }); input.after(msg); }
    msg.textContent = input.validity.valid ? '' : input.dataset.error || input.validationMessage;
    if (input.validity.valid) input.removeAttribute('aria-invalid'); else input.setAttribute('aria-invalid', 'true');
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
    } else if (!form.querySelector('[data-form-success]')) {
      toast('Preview: the form is not connected yet'); // a form with its own message needs no toast
    }
    button?.removeAttribute('disabled');
    if (!ok) { toast('Something went wrong. Please try again.'); return; }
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

/** Mount every form[data-form] in root. Call it from a section's mount(). */
export const initForms = (root = document) => root.querySelectorAll('form[data-form]').forEach((f) => mountForm(f));
