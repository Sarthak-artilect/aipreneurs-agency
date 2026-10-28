// Port: static HTML block (prerendered from ./markup.js); on Shopify, sections/hero.liquid. Default target: static
// HTML on Vercel (BRIEF A8 still open).
// Hero (DD §5 row 2). The markup is written into index.html at build time (vite.config.js) so the offer and the H1
// paint before any JS. Law 1: nothing animates in above the fold, so mount() has no motion. The CTA is tracked by the
// shared [data-track] delegation (cta_primary_click, section hero) and watched by lib/cta-handover.js
// ([data-cta-primary]) so the header CTA and the sticky ask step aside while it is on screen.
export const prerendered = '[data-section="hero"]';
export const render = () => '';
export function mount() {}
