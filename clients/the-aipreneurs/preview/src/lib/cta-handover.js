// CTA hand-over (DD §3.5, CP §5, CRO ★2 "one solid primary per screen").
// Watches every [data-cta-primary] button (hero, audit, team, final) and [data-cta-zone] areas (footer).
// Sets on <html>:
//   .cta-in-view  a primary button shows above the sticky-bar line -> header CTA steps down; sticky ask hides
//   .cta-zone     a zone (footer) is in view                         -> sticky ask hides
//   .sticky-on    set by the sticky-ask section when its bar is up -> header CTA (phones) steps down to an outline
// Dispatches window "cta:change" with { inView, zone }. Call watchPrimaryCtas() once after all sections mount.
// r2 CRO fix: a primary counts as in view as soon as any of it shows ABOVE the sticky bar (root shrunk by the bar
// + 8 px), so a button peeking over the bar never sits beside a second marigold bar. A zone that holds its own
// primary (the final band) is not watched as a zone: its button hands over itself, so the sticky ask stays up over
// the FAQ until the final button is actually on screen.
// Port: a small theme script; same data attributes.
const inView = new Set();
const zones = new Set();
let ioCta, ioZone;
const BAR = 72; // --sticky-h 64 + 8

export function ctaState() { return { inView: inView.size > 0, zone: zones.size > 0 }; }

export function watchPrimaryCtas(root = document) {
  const html = document.documentElement;
  const emit = () => {
    html.classList.toggle('cta-in-view', inView.size > 0);
    html.classList.toggle('cta-zone', zones.size > 0);
    window.dispatchEvent(new CustomEvent('cta:change', { detail: ctaState() }));
  };
  if (!('IntersectionObserver' in window)) return;
  const watch = (set) => (entries) => {
    for (const e of entries) e.isIntersecting ? set.add(e.target) : set.delete(e.target);
    emit();
  };
  ioCta ??= new IntersectionObserver(watch(inView), { rootMargin: `0px 0px -${BAR}px 0px`, threshold: 0 });
  ioZone ??= new IntersectionObserver(watch(zones), { threshold: 0 });
  root.querySelectorAll('[data-cta-primary]').forEach((el) => ioCta.observe(el));
  root.querySelectorAll('[data-cta-zone]').forEach((el) => { if (!el.querySelector('[data-cta-primary]')) ioZone.observe(el); });
}
