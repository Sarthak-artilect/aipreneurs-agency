// Events (CRO checklist ★19; design/MEASUREMENT.md lists every name). Delegated: any click on [data-track] and any
// VALID submit of a form[data-track] push a plain object to window.dataLayer (GTM / GA4 ready; the preview sends
// nothing anywhere). Payload: the button's data-add JSON when it has one (handle, price, qty, size), `value` from
// data-track-value (filter chips: "type:rings"), the PIN for a form[data-pin], and nothing else: no field values.
// A <select data-track> (sort) pushes on change with its value.
// Shopify port: assets/track.js (same dataLayer contract).
const push = (o) => (window.dataLayer = window.dataLayer || []).push(o);
export function initTrack() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-track]');
    if (!b || b.matches('form, select')) return; // forms fire on a valid submit only (below), never on taps inside them
    if (b.disabled || b.getAttribute('aria-disabled') === 'true') return;
    let d = {};
    try { d = JSON.parse(b.dataset.add || '{}'); } catch {}
    const o = { event: b.dataset.track };
    for (const k of ['handle', 'price', 'qty', 'size']) if (d[k] != null) o[k] = d[k];
    if (b.dataset.trackValue) o.value = b.dataset.trackValue;
    push(o);
  });
  document.addEventListener('change', (e) => {
    const s = e.target.closest?.('select[data-track]');
    if (s) push({ event: s.dataset.track, value: s.value });
  });
  document.addEventListener('submit', (e) => {
    const f = e.target.closest?.('form[data-track]');
    if (!f || !f.checkValidity()) return;
    if (f.matches('[data-pin]')) {
      const pin = f.querySelector('input')?.value.trim();
      if (/^[1-9][0-9]{5}$/.test(pin || '')) push({ event: f.dataset.track, pin });
      return;
    }
    // data-track-value on a form is a plan or niche key set by the page. Field values are never sent.
    const o = { event: f.dataset.track };
    if (f.dataset.trackValue) o.value = f.dataset.trackValue;
    if (f.dataset.trackRegion) o.region = f.dataset.trackRegion; // india or global, from a plan button
    push(o);
  });
}
