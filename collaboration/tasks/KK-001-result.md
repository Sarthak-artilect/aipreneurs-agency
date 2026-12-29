# KK-001 result: Kritika Khurana Jewels, research-first refinement and founder-facing pitch

| | |
|---|---|
| Job | `collaboration/jobs/KK-001.md` (Drive version 2026-12-25T12:22:59Z) |
| Run | 2026-12-25, Claude Code, on the owner's command |
| Status | **REVIEW_READY** (with blockers listed below) |
| Reviewers | Sarthak and Rohit, before any external pitch |
| Deployed / sent / spent | **2026-12-29: the KK-001 build was redeployed to the already-authorized preview link https://kk-revamp-preview.vercel.app at the owner's request** (noindex, not connected to the store). Nothing sent, nothing spent |

## Top 3 findings
1. **The founder is the brand's whole proof, and she was absent from the demo.** 1.8M people follow her; the brand account has 23.8K. The live site runs her films in the hero and under the Founder's Note; the November demo had neither. No spoken founder message exists on any authorized channel, only text interviews, so the brand's own film is used and labelled as such.
2. **Trust, not polish, is the objection.** The public reaction to the launch was about price for brass pieces and the no-return rule. Repairs, care and honest terms belong next to every buy button; the demo had them two screens below the first Add.
3. **The demo's catalogue has drifted.** The build is the October crawl (36 pieces, Luna 22 / Solaris 14). The live store today lists 49 (Luna 24 / Solaris 25) with new prices and a new footer WhatsApp number. A re-crawl is an owner decision.

Research, dated sources (31), evidence-to-change matrix (20 rows, 12 evidence-backed) and the 20-item sell checklist are synced under `brands/kritika-khurana-jewels/research/KK-001/`.

## Changes made (local build only, owner-directed)
| Where | Change | Kept untouched |
|---|---|---|
| Storytelling section ("I wanted to create pieces…") | the brand's own reel plays behind the text: portrait cut on phones, wide cut on desktop; muted, lazy, loops, poster only under reduced motion or when autoplay is refused | hero, Solaris, Luna, New Arrivals, All Shop, Shop by Form |
| Founder's Note | the brand's own 10-second film in a 3:4 frame with an explicit Play button; sound only on tap, native controls, pauses when hidden; labelled "From the brand's own film" | the quote and signature |
| Trust strip | repairs lead (evidence: the returns objection) | the other four promises |

Media: posters, `preload="none"`, intersection-based attach, reduced-motion fallback; no paid generation; assets downloaded from the live site for a local review build only, not redistributed.

## Before / after evidence (local paths in KK-revamp)
`clients/kritika-khurana-jewels/audit/kk-001/` → `before/`, `after/`, `live-2026-12-25/` (live site at 390 and 1440), `qa/`, `sell-probe/`, `QA-2026-12-25.md`. Screenshots stay local (media rule); the written QA report is synced to `brands/kritika-khurana-jewels/website-audit/kk-001/QA-2026-12-25.md`.

## Review path
https://kk-revamp-preview.vercel.app (the already-authorized review link; redeployed with this build on 2026-12-29 after the owner asked to see it there). Local: in `KK-revamp`, `node engine/tools/preview.js build kritika-khurana-jewels`, then serve `clients/kritika-khurana-jewels/preview/dist`.

## Deck
`KK-revamp/clients/kritika-khurana-jewels/pitch/kk-001-deck/` → `index.html` (editable source) + `KK-001-Proposal-AiPreneurs.pdf` (6 slides, 1920×1080, every page rendered and inspected). Slides: understanding the brand · what the current site misses · before/after (three real phone pairs) · how it helps the shopper · what AiPreneurs can deliver · demo link + free 30-minute call. No technical tables, no revenue or uplift claims, no pricing, no endorsements, no Microsoft affiliation, not presented as approved or paying work. Pitch drafts (email, WhatsApp) written, **not sent**. Deck and drafts stay local until approved (nonpublic sales material).

## QA, actual results
| Check | Result |
|---|---|
| Overflow + console errors, home / collection / product at 320, 390, 1440 | 0 / 0 |
| Manifesto film: lazy attach, plays, pauses off-screen, reduced motion → poster only | pass |
| Founder clip: idle has no src and no controls; Tab → Enter plays with sound and controls; ends → button regains focus | pass |
| Add to bag → drawer opens (390) | pass |
| Engine snap, desktop / mobile / reduced | 0 errors |
| Fact-checker | all fails fixed (unsupported "launch film", founder identity, "not public", "free shipping" removed or reworded) |
| Critic | 33/40, no dimension below 3 (target ≥ 32) |
| Conversion reviewer | 19/20 |
| Sell-probe (home) | first product at 2.6 screens (limit 2) and a 3.0-screen no-buy stretch at 5.5–8.5 (limit 1.5): **both pre-existing**, the November build measured 2.9; 8 products in the first 3 screens; headline at 0.7 s |
| Not tested | Lighthouse after the films; Safari and Firefox; a real phone; at 390 the manifesto source attaches before scrolling because the section overlaps the hero end |

## Blockers (detail: `brands/kritika-khurana-jewels/research/KK-001/BLOCKERS.md`)
1. No original founder message video exists on authorized channels; the brand's film is used with a label.
2. The live founder clip carries a "PREVIEW" strip; cropped out, the crop should be confirmed with the owner.
3. The person in the clip is assumed to be the founder; unverified.
4. Catalogue drift (36 → 49 products) and a new footer WhatsApp number on the live site.
5. ~~The public preview link still shows the November build.~~ Cleared 2026-12-29: redeployed.
6. Rights: assets are the brand's; use is limited to a private review build until the brand agrees.

## Next decision (owner)
| Decision | Options |
|---|---|
| Re-crawl the live catalogue before any pitch | yes / no |
| Send the deck | after Rohit's "it sells", and after blockers 3 and 6 are cleared |
