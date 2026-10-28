// CTA hand-over (DD §3.5, CP §5, CRO ★2 "one solid primary per screen").
// Watches every [data-cta-primary] button (hero, audit, team, final) and [data-cta-zone] areas (final band, footer).
// Sets on <html>:
//   .cta-in-view  a primary button is ≥ 50 % in view  -> header CTA steps down to an outline; sticky ask hides
//   .cta-zone     the final band or footer is in view  -> sticky ask hides
//   .sticky-on    set by the sticky-ask section when its bar is up -> header CTA (phones) steps down to an outline
// Dispatches window "cta:change" with { inView, zone }. Call watchPrimaryCtas() once after all sections mount.
// Port: a small theme script; same data attributes.
const inView = new Set();
const zones = new Set();
let io;

export function ctaState() { return { inView: inView.size > 0, zone: zones.size > 0 }; }

export function watchPrimaryCtas(root = document) {
  const html = document.documentElement;
  const emit = () => {
    html.classList.toggle('cta-in-view', inView.size > 0);
    html.classList.toggle('cta-zone', zones.size > 0);
    window.dispatchEvent(new CustomEvent('cta:change', { detail: ctaState() }));
  };
  if (!('IntersectionObserver' in window)) return;
  io ??= new IntersectionObserver((entries) => {
    for (const e of entries) {
      const set = e.target.hasAttribute('data-cta-zone') ? zones : inView;
      const on = e.target.hasAttribute('data-cta-zone') ? e.isIntersecting : e.intersectionRatio >= 0.5;
      on ? set.add(e.target) : set.delete(e.target);
    }
    emit();
  }, { threshold: [0, 0.5, 1] });
  root.querySelectorAll('[data-cta-primary], [data-cta-zone]').forEach((el) => io.observe(el));
}
