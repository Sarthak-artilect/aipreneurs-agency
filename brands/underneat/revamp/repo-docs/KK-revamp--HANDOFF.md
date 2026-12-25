# Session Handoff — KK Revamp (Kritika Khurana Jewels)
> Last updated: 2026-12-25 18:40 local · Handed off by /handoff
> Resume with: `/syncup` in this directory

<!-- resume-card v1 -->
**Project:** KK Revamp (`kk-revamp`) · **Updated:** 2026-12-25 18:40 +05:30 · **Snapshot:** snap-20261225T125814Z-c1cab3
**Task:** Job KK-001 (ChatGPT brief, owner command): research-first home refinement with the brand's own films + 6-slide founder deck · **Workstream:** first 1-on-1 brand
**Verified state:** local build has the brand film behind the manifesto (muted, lazy, poster under reduced motion) and the brand clip in the Founder's Note (explicit Play, sound on tap)
**Verified state (cont.):** QA 15/15 (320/390/1440, 0 errors), critic 33/40, CRO 19/20, fact check fixed; sell-probe: first product 2.6 screens, no-buy stretch 3.0 (pre-existing fails)
**Verified state (cont.):** deck rendered and inspected (6 slides, PDF); nothing deployed, nothing sent, nothing spent; public preview still shows the November build
**Next 3:** 1. Sarthak + Rohit review the local build, deck and `research/KK-001/BLOCKERS.md` 2. Decide the redeploy of `preview/dist` 3. Decide the catalogue re-sync (49 live vs 36)
**Blockers:** no spoken founder video exists on authorized channels (brand clip used, labelled); live footer WhatsApp number differs from the brief; see BLOCKERS.md (6 items)
**Decisions pending (owner):** redeploy to kk-revamp-preview (yes/no) · re-crawl catalogue (yes/no) · send the deck (needs Rohit's "it sells") · founder identity in the clip (confirm)
**Key files:** `clients/kritika-khurana-jewels/research/KK-001/`, `clients/kritika-khurana-jewels/audit/kk-001/QA-2026-12-25.md`, `clients/kritika-khurana-jewels/pitch/kk-001-deck/`
**Verification:** `node engine/tools/kk001-qa.mjs` 15/15 PASS · `snap.js kritika-khurana-jewels home` 0 errors · sell-probe home: 2 gate fails (pre-existing) · critic 33/40 · CRO 19/20
**More:** see "## KK-001 (2026-12-25)" below
<!-- /resume-card -->

## KK-001 (2026-12-25)
**What:** the owner's shared ChatGPT→Claude job queue (Google Drive "Workflow" folder) delivered job KK-001. Brief copy and version: `aipreneurs-agency/collaboration/jobs/KK-001.md`. Result summary (public): `aipreneurs-agency/collaboration/tasks/KK-001-result.md`.

**Done**
- Baseline: commit `499a15e`, tag `kk-001-base`; KK-revamp-outreach (not a git repo) backed up to `00_System/backups/KK-revamp-outreach-2026-12-25.tgz`.
- Research (31 dated sources): `research/KK-001/RESEARCH-2026-12-25.md`, `CHANGE-MATRIX.md` (20 rows, 12 evidence-backed), `SELL-CHECKLIST.md` (20 items), `BLOCKERS.md` (6).
- Home refinements, owner-directed, hero/Solaris/Luna/New Arrivals/All Shop/Shop by Form untouched:
  - Manifesto ("I wanted to create pieces…"): the brand's own hero reel plays behind the text. Portrait cut from 7 s (logo intro skipped), wide cut for desktop; muted, loop, `preload="none"`, IntersectionObserver attach/pause, poster-only under reduced motion or when autoplay is refused. Files: `sections/manifesto/section.{js,css}`, `preview/public/video/brand-reel-*.mp4` + posters.
  - Founder's Note: the brand's own 10-second film (cropped 3:4 to remove the "PREVIEW" strip), explicit Play button, sound only on tap, native controls, pauses when hidden, sticky shop bar stays quiet while it plays. Labelled "From the brand's own film". Files: `sections/founder-note/section.{js,css}`, `sticky-shop/section.js`, `preview/public/video/founder-clip.mp4` + poster.
  - Trust strip now leads with repairs (matrix #9): `pages/home.js`.
  - `lib/data.js`: `vid()` helper. Source originals in `source/assets/video/` are git-ignored.
- QA: `audit/kk-001/QA-2026-12-25.md` (15/15; 320/390/1440 home, collection, product; film lazy/playing/paused/reduced; founder clip idle/keyboard/play; bag drawer). Shots: `audit/kk-001/{before,after,live-2026-12-25,qa,sell-probe}/`.
- Reviews: fact-checker (all fails fixed), critic 33/40 (no dimension < 3), conversion reviewer 19/20, sell-probe (2 pre-existing gate fails: first product at 2.6 screens, no-buy stretch 3.0 screens at 5.5–8.5).
- Deck: `pitch/kk-001-deck/index.html` + `KK-001-Proposal-AiPreneurs.pdf` (6 slides, 1920×1080, rendered to `slides/`, every page inspected). `PITCH-DRAFT.md` holds email + WhatsApp drafts, not sent. Both stay local (not synced to the public repo).

**Known limits**
- At 390 px the manifesto video src attaches before scrolling (the section overlaps the hero end). Harmless, but not "lazy" there.
- Lighthouse not re-run after the films. The web copies total ~6 MB, all lazy.
- The founder clip's spoken message does not exist; the clip is the brand's own film with its music. Owner must confirm the person in it is the founder before the deck goes out.
- The catalogue in the build is the October crawl (36 products, Luna 22 / Solaris 14). Live store today: 49 products (Luna 24 / Solaris 25) and a new footer WhatsApp number. The deck's live screenshots are from today; the demo is not re-synced.

**Rules kept:** no deployment, no production edit, no spending, no outreach; authorized assets only (downloaded from the live site, used in a local build for the owner's review); restricted/nonpublic materials local.

**Commands**
- Build: `node engine/tools/preview.js build kritika-khurana-jewels` · serve: `cd clients/kritika-khurana-jewels/preview/dist && python3 -m http.server 4321`
- QA: `node engine/tools/kk001-qa.mjs` · shots: `node engine/tools/kk001-shots.mjs` · snap: `node engine/tools/snap.js kritika-khurana-jewels home`
- Sell-probe: `node ../Revamp-Engine/engine/tools/sell-probe.js kritika-khurana-jewels --base http://127.0.0.1:4321 --out clients/kritika-khurana-jewels/audit/kk-001/sell-probe --no-gate home`
- Deck: `node engine/tools/deck-pdf.mjs clients/kritika-khurana-jewels/pitch/kk-001-deck/index.html clients/kritika-khurana-jewels/pitch/kk-001-deck/KK-001-Proposal-AiPreneurs.pdf clients/kritika-khurana-jewels/pitch/kk-001-deck/slides`
- Git: `git fetch` fails under the active gh account; use `T=$(gh auth token --user Sarthak-artilect)` and push to `https://Sarthak-artilect:${T}@github.com/Sarthak-artilect/kk-revamp.git`. Never write the token into a file.

## Earlier handoff (2026-11-12), kept verbatim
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
