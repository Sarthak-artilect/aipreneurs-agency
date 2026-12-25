// Measurement (PAGE-PLAN §4 CTA map): every [data-track] click pushes { event, ...data-track-* } to window.dataLayer.
// Forms carry data-track as their event name but push from their own submit handler (only on a valid submit).
// Preview only: nothing leaves the page; set localStorage.trackDebug = 1 to log events in the console.
export function track(event, params = {}) {
  if (typeof window === 'undefined') return;
  const e = { event, ...params };
  (window.dataLayer ||= []).push(e);
  try { if (localStorage.getItem('trackDebug')) console.debug('[track]', e); } catch {}
}

const params = (el) => Object.fromEntries(Object.entries(el.dataset)
  .filter(([k]) => k.startsWith('track') && k !== 'track')
  .map(([k, v]) => [k.slice(5, 6).toLowerCase() + k.slice(6), v]));

export function initTrack() {
  document.addEventListener('click', (e) => {
    const el = e.target.closest?.('[data-track]');
    if (!el || el.tagName === 'FORM') return;
    track(el.dataset.track, params(el));
  }, true);
}
