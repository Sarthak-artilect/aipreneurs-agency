# Session Handoff — KK Revamp (Kritika Khurana Jewels)
> Last updated: 2026-11-12 12:43 local · Handed off by /handoff
> Resume with: `/syncup` in this directory

## What this work is about
This is the pilot of Sarthak's website-revamp business (The AiPreneurs). We pitch Kritika Khurana Jewels (kritikakhuranajewels.in, a Shopify store run by founder @thatbohogirl) two services:

1. A rebuilt, conversion-ready store, already built as a live preview.
2. A founder-led Meta ads funnel.

The pitch pack is now done: a growth-audit deck in the same AiPreneurs template used for Only What's Needed (OWN). Sarthak reviews it before it goes to the founder.

## State right now
**Done this session**
- **Meta ads audit**, done in Sarthak's logged-in Chrome against the Ad Library and Instagram. File: `clients/kritika-khurana-jewels/research/meta-ads/META-ADS-AUDIT.md`. Findings:
  - KK runs 3 ads, all started 8–9 Nov 2026: 2 near-identical catalog carousels and a "SUGAR 10% off" ad.
  - No video and no founder in any ad.
  - Founder has 1.8M followers; the brand has 23.8K.
  - 4 brands, including Joules By Radhika (jewellery), already run her face in their ads.
  - Live competitor ads in India: Palmonas ~570, Joules By Radhika ~130, Isharya ~82, Outhouse ~65, Suhani Pittie 0.
- **Live-site audit** (subagent), in `audit/report/{SUMMARY,home,collection,product}.md`, `audit/lighthouse/live-*`, `research/meta-ads/raw/pixel.json`. Findings:
  - Phone speed 47/62/70, LCP 10.7 s on Home, Home page weighs 41.9 MB because of a 31 MB video.
  - An email popup opens within 6 s on every page.
  - Meta Pixel 1083520017831859 records PageView and ViewContent; there is no GA4.
- **Preview QA** (subagent): 11 bugs found, 9 fixed. File: `audit/report/PREVIEW-QA.md`.
- **CRO and product layer**, per the owner's request ("CRO optimized, layer of PM, high CVR, pitch as a business"):
  - Spec: `design/CRO-SPEC.md`.
  - Three builder passes, then an independent CRO review (`audit/report/V2-CRO-AUDIT.md`): Home 19, Luna 18, Medusa 18.5 out of 20.
  - A fact check, then a combined fix round, then a re-fact-check: **all 39 pages pass**, followed by 6 small polish fixes.
  - The store now has 39 pages: Home, `/collections/luna/`, `/collections/solaris/`, and all 36 `/products/<handle>/`.
  - Added: bag drawer, search, announcement bar, trust strip, WhatsApp float, founder and press proof near every buy button, pincode check, gift box line, honest policy lines, and responsive images.
- **Deployed:** https://kk-revamp-preview.vercel.app. Lighthouse mobile on Vercel scores 86/88/94, with LCP of 3.4/3.7/3.0 s.
- **Deck:** 21 slides in `clients/kritika-khurana-jewels/pitch/deck/`, as `index.html` plus `KK-Growth-Audit-AiPreneurs.pdf`, exported with `engine/tools/deck-pdf.mjs`. The PDF was opened for Sarthak. Everything is committed and pushed (`0c144da`).

**In progress / half-done**
- Waiting on Sarthak's review of the deck.
- The deck still has placeholders in red: investment, Meta test budget, and the contact line.

**Not started yet**
- Sending the pitch.
- Password-protecting the preview (needs a paid Vercel plan, or another host).
- Porting the design to her Shopify theme.

## Key decisions made (and why)
- **The deck reuses the OWN Growth Audit template exactly:** AiPreneurs branding, Clash Display + Schibsted Grotesk, green, 1920×1080. Sarthak asked for "same look as OMW". OMW means OWN (onlywhatsneeded-revamp).
- **Facts only from `source/`.**
  - Gaps go to `source/missing.md` and to the footer's "Open questions for Kritika".
  - Nothing invented: no reviews, ratings, stock, urgency or "bestseller".
  - Follower counts and press links are now recorded in `source/content/social-links.md`, with the date.
- **The owner's design decisions stay locked:**
  - Round eclipse hero with the Eos Choker and Estelle Choker photos.
  - Instrument Serif headings.
  - Product page buy block directly under the price, with the description in an accordion.
- **Real pages for all 36 products and Solaris.** The demo must never drop the viewer onto the old live store.
- **Deploy from a frozen copy of `dist/`.** A rebuild during an upload mixed two builds and deleted the `.vercel` link, and once created a stray "dist" Vercel project. That project was deleted.
- **Sarthak prefers visual, short answers:** tables and options.

## Files touched
- `clients/kritika-khurana-jewels/research/meta-ads/`: `META-ADS-AUDIT.md`, `raw/pixel.json`, `creatives/kk-active-ads-2026-11-11.jpg`.
- `clients/kritika-khurana-jewels/audit/`:
  - `report/`: SUMMARY, home, collection, product, PREVIEW-QA, V2-CRO-AUDIT.
  - `lighthouse/`: live, preview, vercel and v2 runs, plus summaries.
  - Screenshots: `before/`, `after/`, `after-v2/`.
- `clients/kritika-khurana-jewels/design/CRO-SPEC.md`: new. Contains the 20-point CRO checklist, the must-have elements per page, and the verified facts.
- `clients/kritika-khurana-jewels/source/content/social-links.md`: Instagram and WhatsApp links, follower counts, press URLs. `source/missing.md`: added Zila material, dispatch vs delivery, conditional exchange, and Halo size.
- `clients/kritika-khurana-jewels/preview/`: many changes.
  - New sections: bag-drawer, search-overlay, announcement-bar, trust-strip, capture, press-strip, spotted, gifting, faq, sticky-shop, whatsapp-float, option-picker, recently-viewed, collection-gift, product-reviews, proof-line.
  - New libraries: `lib/bag.js`, `lib/recent.js`, `lib/srcset.json`.
  - Pages: `src/pages/{collection,product}.js` (renamed from luna and medusa). `vite.config.js` generates the 36 product pages and Solaris.
  - Images: `scripts/responsive.mjs`, `public/img/w/`.
- `clients/kritika-khurana-jewels/pitch/deck/`: `index.html`, `_body.html`, `img/`, `fonts/`, `KK-Growth-Audit-AiPreneurs.pdf`.
- `engine/tools/deck-pdf.mjs`: new. Screenshots every slide and exports the PDF. `engine/tools/shoot.js` falls back to 1× for very long pages.
- `README.md`: live links and frozen-copy deploy steps.

## Environment / setup notes
- **Git:** branch `main`, working tree clean, last commit `0c144da`. Repo `Sarthak-artilect/kk-revamp` (private). The gh account must be **Sarthak-artilect**, never AIPRENEURS07.
- **Commands:**
  - Build: `npm run build -- kritika-khurana-jewels`
  - Dev: `npm run dev -- kritika-khurana-jewels`
  - Screenshots: `node engine/tools/snap.js kritika-khurana-jewels home collection product`
  - Deck PDF: `node engine/tools/deck-pdf.mjs clients/kritika-khurana-jewels/pitch/deck/index.html <out.pdf> [shotsDir]`
- **Deploy (Vercel project `articlect/kk-revamp-preview`):** build, copy `dist/` to a temp folder, then run `vercel link --yes --project kk-revamp-preview && vercel deploy --prod --yes && rm -f .env.local`. The Vercel CLI is logged in as sarthak-artilect. The upload is about 40 MB, so it's slow on this connection. `.env.local` holds a Vercel OIDC token written by the CLI; delete it and never commit it.
- **Playwright** uses installed Google Chrome (`channel: 'chrome'`). The bundled headless shell download never finished.
- **Lighthouse:** `npx -y lighthouse@13.6.0`.
- **Meta research** needs the Claude in Chrome extension connected, with Sarthak logged in to Facebook.

## Next steps (ordered)
1. Get Sarthak's review notes on the deck PDF and apply them. Rebuild with `deck-pdf.mjs`.
2. Fill the deck placeholders from Sarthak: investment, test budget, contact line.
3. Optional: put a password or private host in front of the preview before sending, since the brand's images are on a public link.
4. Optional polish: phone LCP is still 3.0–3.7 s against a 2.5 s target, and Luna shows a "Luna collection story — needs client input" tag.
5. After the founder says yes: Ads Manager and Events Manager access, then purchase events, Conversions API, catalog feed and GA4, then port the product page and A/B test it.

## Open questions / blockers
- **For Sarthak:** the investment and pricing, the Meta test budget, and the contact details on the last slide.
- **For Kritika** (also in the store's footer "Open questions"):
  - The exchange policy conflict between her two policy pages.
  - Zila: silver or gold?
  - Halo: Big/Small vs "One size".
  - Dispatch vs delivery within 7–10 days.
  - An About / Our Story page.
  - Piece sizes.
  - The Lumi and Phe tone.
  - Reviews and customer photos.
  - The WhatsApp consent wording.
  - Gift note or wrap.
