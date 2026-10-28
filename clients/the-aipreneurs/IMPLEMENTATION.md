# The AiPreneurs — Implementation

> Stage 7, 2026-10-28. Source of truth: the preview in `preview/` (Vite + vanilla JS + GSAP + Lenis). BRIEF A8 (platform) is still `need` (missing M7). The plan below uses the **default target: a static site on Vercel**. The site is one service landing page with no catalogue, cart or checkout, so a static host is the cheapest and fastest option. The Shopify mapping is listed too, because every section's `Port:` comment names one, in case the owner picks a platform.

## 1. Platform decision (owner)

| Option | Fit | Cost / effort | Recommendation |
|---|---|---|---|
| **Static on Vercel** (deploy `preview/dist`) | Exact match to the preview, fastest load, no CMS | Free tier is enough; ~0.5 day to go live | **Recommended now** |
| Static + Astro on Cloudflare | Planned for the SEO pages side track (`research/seo-aeo-geo-plan.md`) | Port sections to `.astro` components, ~2–3 days | When the SEO pages start |
| Webflow / WordPress | Owner edits copy without a developer | Rebuild M1/M7 as embeds, 4–6 days | Only if the owner must self-edit |
| Shopify | Not needed (no products sold online) | Section map below, 4–5 days | No |

## 2. Section → template map

Effort = porting to the platform named (static: wiring and checks only, since the markup already exists).

| # | Section (`preview/src/sections/`) | Static (Vercel) | Astro / Shopify equivalent | Data / settings | Effort static · port |
|---|---|---|---|---|---|
| 1 | `header` | in `index.html` (move from JS to prerender) | `Header.astro` · `sections/header.liquid` | logo, anchors, CTA (`lib/offer.js`) | 0.1 d · 0.3 d |
| 2 | `hero` | prerendered (`markup.js`) ✅ | `Hero.astro` · `sections/hero.liquid` | eyebrow, H1, sub, CTA, credential line | 0 · 0.3 d |
| 3 | `credential-strip` | prerender | `Credentials.astro` · blocks: person + exact line | `brand.js` proof | 0.1 d · 0.2 d |
| 4 | `three-lanes` (M1) | prerendered poster ✅ + `section.js`, `lib/lanes*.js` as script | Component + theme script (GSAP) | lane checks (COPY C37), plan card rows | 0 · 1 d |
| 5 | `how-it-works` | prerender | 3 step blocks, step 2 "human" | reply time `[needs client input]` | 0.1 d · 0.2 d |
| 6 | `pillar-chapters` (M3, M4) | prerender + `lib/plan-picks.js` | 5 chapter blocks (lane, verb, line, checks, tags, still) | `offer.md` table, 5 stills in `public/img` | 0.2 d · 0.8 d |
| 7 | `sealed-slots` (M6) | prerender | up to 4 blocks (pillar tag + case link) | owner's proof pass (S-proof) | 0.1 d · 0.3 d |
| 8 | `team` | prerender | blocks: photo, name, exact credential | photos S2 | 0.1 d · 0.2 d |
| 9 | `human-node` (M5) | prerender + small script | section + script | — | 0.1 d · 0.3 d |
| 10 | `faq` | prerender; FAQPage JSON-LD already in `<head>` ✅ | Q/A blocks + JSON-LD snippet | `faq/content.js` | 0.1 d · 0.3 d |
| 11 | `final-return` (M7) | prerender + scrub script | section + script | privacy line, reply time | 0.1 d · 0.4 d |
| 12 | `footer` | prerender | footer partial | contact, legal (M5), socials (M8) | 0.1 d · 0.2 d |
| — | `sticky-ask` (M8) + `lib/cta-handover.js` | prerender + script | snippet in the layout | — | 0.05 d · 0.2 d |
| | **Total** | | | | **≈ 1.3 d static** · ≈ 5 d port |

The static figure includes the open "prerender every section" task (§6 risk 1). Today only the hero and Three Lanes are in the HTML; the header is mounted by JS into `#header-root`.

## 3. Forms, booking and payments

| Item | Today | At launch |
|---|---|---|
| Primary action | "Book a free call" → `https://wa.me/919667752043?text=<prefill A>` (`client.json` `whatsapp`). The final band and sticky bar switch to prefill C (the visitor's picks) once anything is added to the plan | Unchanged until the calendar exists |
| Booking calendar (missing H1/M11) | — | Put the booking URL in `lib/offer.js` `primaryCta` (`dest: 'calendar'`) and rebuild. Every CTA follows, and `data-track-dest` becomes `calendar`. Add the calendar's confirmation postMessage → `booking_completed` (MEASUREMENT §2) |
| Forms | None on the page (WhatsApp replaces the form). `lib/forms.js` is kept for later | If a form is added: Vercel serverless function or Formspree into `client.json` `formEndpoint`; keep `lead_submit` |
| Payments | None. All services are "price on request", and the call is free | Not in scope. Any paid audit or sprint (missing M6) would go through Razorpay / Stripe payment links, not this page |
| WhatsApp prefill texts | Draft A / B / C (COPY C35) | Owner approves (S4) |

## 4. Deploy steps

### Staging (private, `noindex`)
1. `npm ci && npm run build -- the-aipreneurs` → `clients/the-aipreneurs/preview/dist/`.
2. Vercel project `the-aipreneurs-site`: root `clients/the-aipreneurs/preview`, build command `npx vite build`, output `dist`. Node ≥ 22.
3. Keep `<meta name="robots" content="noindex,nofollow">` (already in `index.html`), and add Vercel password protection or a `X-Robots-Tag: noindex` header in `vercel.json`.
4. Record the staging URL in `HANDOFF.md`. Run Lighthouse on it into `audit/lighthouse/staging-*.json`.

### Production
1. Owner supplies domain (M7), analytics IDs (M9), legal pages (M5/S3) and the calendar link.
2. Add `public/robots.txt`, `public/sitemap.xml` (one URL), favicon and OG image (1200×630 from gradient 02 + »» wordmark), and a 404 page.
3. Add GTM to `index.html` behind the consent pattern. Map the `dataLayer` events per MEASUREMENT §3.
4. Remove `noindex`, set `client.json` `liveOrigin`, build, deploy to production, and point the domain (A/CNAME to Vercel), HTTPS automatic.
5. Run `LAUNCH-CHECKLIST.md` → Lighthouse `live-*.json` → tag `v1`.

## 5. Assets still to produce (local, not in the cloud run)

| Asset | Status |
|---|---|
| 5 chapter stills (`public/img/chapter-g2…g6-*.webp`) | Present as code-drawn kit-palette compositions (`scripts/stills.mjs`, 780×975 WebP); swap for the final generated stills locally if wanted (DD §4.14) |
| Optional desktop video loop (DD §4.11) | Not made; optional |
| Rohit / Sarthak photos | Owner (S2); monogram rings until then. Never generated |
| OG image, favicon set | To make at production step 2 |

## 6. Risks

| # | Risk | Impact | Mitigation |
|---|---|---|---|
| 1 | Most sections are rendered client-side | SEO / AI-search crawlers that don't run JS see no services or FAQ copy (the FAQ JSON-LD is in the HTML). Mobile TBT is 230 ms | Prerender every section at build time like `hero` / `three-lanes` (≈ 0.5 d), before go-live |
| 2 | Promise lines not yet confirmed (C19, C20, C21, C34, C35, C37, C38) | A public promise the owner hasn't approved | Owner confirms before go-live (LAUNCH-CHECKLIST) |
| 3 | No client proof yet | Trust rests on two credential lines | Sealed slots + sample action plan (S1) as soon as possible |
| 4 | WhatsApp as the "booking" step | Calls can't be counted automatically. The owner counts threads by hand | Ship the calendar (H1) and switch the key event to `booking_completed` |
| 5 | Privacy line vs ad pixels (C34) | "We use your details only to reply" must stay true once Meta / Google pixels run | Privacy page (S3) and consent pattern before pixels go live |
| 6 | Font licence | Clash Display (Fontshare / ITF free licence) and Schibsted Grotesk (OFL) are self-hosted from the school site's files | Owner keeps the licence notes on file. The Neue Haas trial files are not used (X2) |
| 7 | Motion-heavy hero on low-end phones | Jank on old Android | Reduced-motion and "Motion off" end states exist. Lab TBT is 230 ms. Recheck field LCP / INP after launch |
