# Kritika Khurana Jewels

| | |
|---|---|
| Group | Cold outreach |
| Website | https://kritikakhuranajewels.in |
| What they sell | Jewellery brand (from the name; the crawl did not capture a home description) |
| Status | **Job KK-001 done 2026-12-25, REVIEW_READY** (first 1-on-1 brand): research-first refinement, the brand's own films in the preview (local build), a 6-slide founder deck. Before that: final not approved by Rohit ("fancy, but does not sell", 2026-12-08). |
| Preview | https://kk-revamp-preview.vercel.app (**KK-001 build with the films, redeployed 2026-12-29 at the owner's request**) · https://kk-revamp-audit.vercel.app (audit page) |
| Code | `../../../KK-revamp/` · repo `Sarthak-artilect/kk-revamp` · last commit 2026-12-25 (KK-001) · baseline tag `kk-001-base` |
|  | `../../../KK-revamp-outreach/` · repo `none` · last commit — · 0 uncommitted |
| Deck | `deck/2026-11-11-growth-audit.pdf` · `deck/2026-11-26-website-concept.pdf` · `deck/2026-11-29-v5-your-pages-rebuilt-for-mobile.pdf` · **2026-12-25 KK-001 proposal, 6 slides: local only** (`KK-revamp/clients/kritika-khurana-jewels/pitch/kk-001-deck/`, not published until approved) |
| Pitch kit | `../../../KK-revamp-outreach/` (MEASURED.md, SPINE.md, audit.html, deck.html, email.md, storyboard.html, video-script.md) |

## Site structure (preview build)
Page type: store/site · 3 page(s)

| Page | Route |
|---|---|
| home | `/` |
| collection | `/collections/luna/` |
| product | `/products/medusa/` |

## Last handoff: `KK-revamp/HANDOFF.md` (verbatim)
> Last updated: 2026-11-12 12:43 local · Handed off by /handoff
- 1. Get Sarthak's review notes on the deck PDF and apply them. Rebuild with `deck-pdf.mjs`.
- 2. Fill the deck placeholders from Sarthak: investment, test budget, contact line.
- 3. Optional: put a password or private host in front of the preview before sending, since the brand's images are on a public link.
- 4. Optional polish: phone LCP is still 3.0–3.7 s against a 2.5 s target, and Luna shows a "Luna collection story — needs client input" tag.

## Deck sources
- `deck/2026-11-11-growth-audit.pdf` ← `~/Desktop/AI-Workspace/01_Projects/KK-revamp/clients/kritika-khurana-jewels/pitch/deck/KK-Growth-Audit-AiPreneurs.pdf`
- `deck/2026-11-26-website-concept.pdf` ← `~/Downloads/Kritika Khurana Jewels - Website Concept - The AiPreneurs.pdf`
- `deck/2026-11-29-v5-your-pages-rebuilt-for-mobile.pdf` ← `~/Desktop/AI-Workspace/01_Projects/KK-revamp-outreach/deck.pdf`

## 1-on-1 plan (job KK-001, 2026-12-25; sources in `research/KK-001/RESEARCH-2026-12-25.md`)
- Who buys, and what makes them buy: the founder's own audience (1.8M follow her; the brand account has 23.8K). Evidence says they buy her taste and story; the launch reaction online was about price for brass and the no-return rule, so trust and honest terms decide, not more polish.
- Why the current preview does not sell: no founder on video anywhere; her proof (1.8M, press) sits 2+ screens below the first Add; policies and care are hidden; the catalogue in the demo is the October crawl (36 pieces) while the live store has 49 with new prices.
- What the site must change (ranked): 1. her films where shoppers decide (done in KK-001) 2. honest promises at every button (repairs lead the trust strip; more in bucket A) 3. catalogue re-sync 4. a quick-add row near the Founder's Note 5. reviews once they exist (bucket B).
- Rohit's verdict: pending (REVIEW_READY).
- Decision log: 2026-12-25 owner ran job KK-001 (ChatGPT brief); preserve hero/Solaris/Luna/New Arrivals/Shop by Form; no deploy, no outreach without approval. 2026-12-29 owner asked to see it on Vercel → KK-001 build redeployed to the existing preview link. Open: re-crawl, current WhatsApp number, send.
