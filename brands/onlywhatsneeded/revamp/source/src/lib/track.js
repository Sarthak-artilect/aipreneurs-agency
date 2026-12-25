// Events (CRO checklist ★19; design/MEASUREMENT.md lists every name). Delegated: any click on [data-track] and a VALID
// PIN-code submit push a plain object to window.dataLayer (GTM / GA4 ready; nothing is sent anywhere in the preview).
// Payload: the button's data-add JSON when it has one (handle, price, qty, size), the PIN for the pincode check, and
// `value` from data-track-value (Shop All filter chips: "type:whey", "size:1 kg"). A <select data-track> (Shop All sort)
// pushes on change, with its value.
// Platform port: assets/track.js (same dataLayer contract).
const push = (o) => (window.dataLayer = window.dataLayer || []).push(o);
export function initTrack() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-track]');
    if (!b || b.matches('form, select')) return; // the PIN form fires on a valid submit only (below), never on taps inside it
    if (b.disabled || b.getAttribute('aria-disabled') === 'true') return;
    let d = {};
    try { d = JSON.parse(b.dataset.add || '{}'); } catch {}
    const o = { event: b.dataset.track, handle: d.handle, price: d.price, qty: d.qty, size: d.size };
    if (b.dataset.trackValue) o.value = b.dataset.trackValue;
    push(o);
  });
  document.addEventListener('change', (e) => {
    const s = e.target.closest?.('select[data-track]');
    if (s) push({ event: s.dataset.track, value: s.value });
  });
  document.addEventListener('submit', (e) => {
    const f = e.target.closest?.('[data-pin]');
    const pin = f?.querySelector('input')?.value.trim();
    if (f && /^[1-9][0-9]{5}$/.test(pin || '')) push({ event: f.dataset.track || 'pdp_pincode_check', pin });
    // Any other form with data-track (the home email capture): one event on a VALID submit, no field values sent.
    const g = e.target.closest?.('form[data-track]:not([data-pin])');
    const em = g?.querySelector('input[type="email"]');
    if (g && (!em || (em.value.trim() && em.checkValidity()))) push({ event: g.dataset.track });
  });
}
