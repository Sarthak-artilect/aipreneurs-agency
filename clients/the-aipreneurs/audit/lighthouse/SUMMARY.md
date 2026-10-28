# Lighthouse — preview build (2026-10-28)

Lighthouse 12.8.2 on `npm run build -- the-aipreneurs`, served with `vite preview` (localhost:4391), headless Google Chrome on the owner's Mac. One page (`home`). Raw reports: `preview-home-mobile.json`, `preview-home-desktop.json`.

**Rerun after the round 2 fix pass (2026-10-28):** live hero (0-byte CSS glow at full strength from first paint, intro light on the Store lane), plan glow in the card column, picks on every CTA, CTA handover. The hero media added 0 bytes before LCP.

| Page | Device | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|---|
| home | mobile (Moto G, slow 4G, 4× CPU) | **98** | 98 | 100 | 58* | 1.5 s | 2.3 s | 30 ms | 0 |
| home | desktop | **100** | 98 | 100 | 58* | 0.3 s | 0.5 s | 0 ms | 0 |

Previous run (commit f6302bf, cloud container): mobile 95 · LCP 1.8 s · TBT 230 ms; desktop 100 · LCP 0.4 s. Lab runs on different machines are not directly comparable; both are inside the targets.

LCP element on both: the hero H1 ("Find out where AI fits your brand."), which is prerendered in `index.html`.

Targets (DD §7): mobile performance ≥ 85 ✅ · accessibility ≥ 95 ✅ · mobile LCP < 2.5 s ✅ (lab figure; the field target in MEASUREMENT §1 is checked after launch).

## Why the scores look like this

| Item | Cause | Action |
|---|---|---|
| \*SEO 58 | **Expected on staging.** `is-crawlable` fails because every page carries `noindex,nofollow` until the launch checklist is ticked. `robots-txt` fails because there is no `robots.txt` yet, so `vite preview` answers `/robots.txt` with the HTML page | Add `robots.txt` + `sitemap.xml` at the platform port; remove `noindex` at go-live. Expected SEO score afterwards: ~100 |
| Mobile 98 vs desktop 100 (round 1: TBT 230 ms) | Client-side rendering: only the header, hero and Three Lanes are in the HTML. The other sections (credentials → footer) are built by `main.js` after load, and GSAP + Lenis start on the main thread. On a 4×-throttled phone CPU that is the whole gap. Fonts (Clash Display + Schibsted Grotesk, self-hosted woff2) add a little to FCP but cause no layout shift (CLS 0) | Prerender every section at build time (open issue in HANDOFF.md); keep JS only for motion. Should bring TBT under 150 ms |
| Accessibility 98 | `heading-order`: the plan card title (`h3.plan-card__title`, Three Lanes) comes before its section `h2` in the DOM | Move the h2 above the card in the markup, or make the card title a `p` |

These are lab numbers on a local server, not the live URL. The launch checklist asks for Lighthouse on the live URL (`live-*.json`) before go-live.
