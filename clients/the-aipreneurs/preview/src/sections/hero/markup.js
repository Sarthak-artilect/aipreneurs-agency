// Port: static HTML block in index.html (default target: static HTML on Vercel, BRIEF A8 still open); on Shopify,
// sections/hero.liquid (eyebrow, heading, subheading, CTA label/url and credential line as section settings).
//
// Hero (DD §5 row 2 + "Above the fold at 390 × 844"; COPY.md Home row 2). PURE module (no DOM, no GSAP, relative
// imports only): vite.config.js prerenders it into index.html so the offer is complete at first paint (law 1) and the
// H1 is the LCP element (law 13). Nothing here animates in. The »» and the idle lane tops that sit under this text
// at first paint are the top of the Three Lanes stage (../three-lanes/markup.js), which follows in flow.
import { primaryCta, prefill, waHref, CREDENTIALS } from '../../lib/offer.js';

export const COPY = {
  eyebrow: 'Free AI growth audit',
  h1: 'Find out where AI fits your brand.', // owner-fixed (BRIEF Decisions, 2026-10-28)
  sub: 'Free 30-min call for early and growing D2C brands. We review your store, ads and workflows. You leave with an action plan.',
};

export function heroMarkup({ whatsapp }) {
  const href = waHref(whatsapp, prefill.A);
  const { rohit, team } = CREDENTIALS;
  return `<section class="hero" data-section="hero" aria-labelledby="hero-title">
  <div class="container hero__inner">
    <p class="hero__eyebrow t-eyebrow">${COPY.eyebrow}</p>
    <h1 class="hero__title t-h1" id="hero-title">${COPY.h1}</h1>
    <p class="hero__sub t-lead">${COPY.sub}</p>
    <div class="hero__cta">
      <a class="btn btn--cta btn--lg btn--block" href="${href}" target="_blank" rel="noopener" data-track="${primaryCta.event}" data-track-section="hero" data-track-dest="${primaryCta.dest}" data-cta-primary>${primaryCta.label}</a>
      <p class="cta-micro">${primaryCta.micro}</p>
    </div>
    <p class="hero__cred"><span>${rohit.person}, ${rohit.line}</span><span class="hero__sep" aria-hidden="true"> · </span><span>${team.line}</span></p>
  </div>
</section>`;
}
