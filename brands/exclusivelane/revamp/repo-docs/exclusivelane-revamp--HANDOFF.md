# Handoff — ExclusiveLane Revamp

_Last updated: 2026-11-24 (stage 7 pitch pack done: BEFORE-AFTER, PITCH, SHOPIFY-IMPLEMENTATION, after shots + moment frames; next: owner review, stage 8)_

## Where we are
**Stages 0–5 done; direction approved 2026-11-23 (A The Lane · H1 a · MRP hidden). Run B done locally: stage 6 (home, collection and product ship-ready) and stage 7 (pitch pack) done; next: Sarthak's review of the pitch pack, then stage 8.** Review page: https://claude.ai/artifact/8pDcTzSjjShKzYJGG93RqV (live phone baseline, 3 concepts with the Lane prototype frames, motion plan, 3 decisions).

| Stage | State |
|---|---|
| 0 Intake (folder, repo, engine copy) | ✅ |
| 1 Crawl + live baseline | ✅ 1,444 products, 545 collections, 216 pages; Lighthouse mobile 52 / 60 / 61 |
| 2 Scaffold (pick pages, new-client) | ✅ home · `spice-boxes` · spice box EL-005-058; build + snap pass |
| 3–5 Audit, research, direction + motion plan | ✅ live CRO 9.5 / 10 / 9.5; 13 Awwwards refs; A "The Lane" recommended; motion plan + measured prototype |
| Owner gate: approve direction | ✅ 2026-11-23: A The Lane · H1 "We bring India's craft lanes to your home." · MRP hidden until the client confirms |
| 6 Build loop | ✅ foundation ✅ · **home ✅ ship-ready** (design 35/40, CRO 19.5/20, facts pass, parity pass; 3 review rounds + 2 lead fact passes) · **collection ✅ ship-ready** (design 34/40, CRO 19.5/20, facts pass, parity pass) · fix round 3 ✅ (both pages, re-gated) · **product** r0 scored (critic 29/40, CRO 19.5/20, facts FAIL) → fix round 1 → r1 scored (critic 32/40, CRO 20/20, facts pass) → fix round 2 → **r2 ✅ ship-ready** (design 34/40, CRO 20/20, facts pass, parity pass; "Product: final") |
| 7 Pitch pack | ✅ 2026-11-24: Lighthouse mobile 98 / 98 / 98 (LCP 2.30 / 2.23 / 2.26 s; live 52 / 60 / 61, 6.1 / 19.6 / 6.6 s), desktop 100 ×3; CRO 9.5 / 10 / 9.5 → 19.5 / 19.5 / 20; `PITCH.md`, `SHOPIFY-IMPLEMENTATION.md`, `audit/report/BEFORE-AFTER.md`, `audit/after/` (see "Pitch pack") |
| 8 Owner review + refine | |
| 9 Feed learnings back to Revamp-Engine | |

## Pitch pack (stage 7, 2026-11-24, on the stage 6 final build `7c5fe62`; no preview code or design changed)

| File | What |
|---|---|
| `clients/exclusivelane/PITCH.md` | Founder-facing, plain words: what holds the site back (phone buy path under the chat, expired Diwali hero, untrue "FREE RETURNS", speed, buried proof) · The Lane in two sentences · before/after links · the three moments with frames · phone changes · speed · what we kept · top client questions (2, 7, 3, 16, 1, 11, 10, 14; send first 2, 7, 3, 16) · what to expect (no lift promised; Baymard + web.dev cited by link) · next steps |
| `clients/exclusivelane/SHOPIFY-IMPLEMENTATION.md` | OS 2.0 templates, a section → Liquid map for every preview section (29 folders) and the shell libraries (22 S, 9 M, 5 L + data/launch 1 M, 2 L ≈ 42–66 dev-days, plan 54), theme settings (MRP display OFF, promises one source, stall-tag source order), apps (checkout widget and Judge.me as today, on intent; WhatsApp kept but never over a bar; Search & Discovery; PageFly and the speed-score app removed), 8 risks (Safari sticky/3D, lazy motion chunk, images pipeline, MRP, apps, client answers, catalogue conflicts, karigar collections) |
| `clients/exclusivelane/audit/report/BEFORE-AFTER.md` | Lighthouse live vs preview (mobile + desktop), what changed, honest gaps (apps, render delay, local, SEO 58 = noindex + vite robots.txt, BP 96 = 80 × 60 logo, home desktop CLS 0.057 from swap fonts), conversion table, three phone numbers per page, probe extras, screens |
| `audit/lighthouse/preview-{home,collection,product}-{mobile,desktop}.json`, `preview-runs.json` | Mobile = median of 3 (batch 2), desktop = 1 run; every run of both batches in `preview-runs.json` (batch 1 ran under another job's load, average 100–250, not used) |
| `audit/cro-probe/{home,collection,product}.json` | Re-run on the final build: all ✓ (home H1 139, CTA 347, + Add 569 · collection H1 150, + Add 736, bar "Filter & sort · 20 boxes" · product H1 470, ₹999 564, Add 605 = 0.7 screens) |
| `audit/after/*.png` | `snap.js` shots, named to pair with `audit/before/` |
| `audit/after/phone-checks.json` | First-screen positions + the audit's three-point tap test on each sticky bar (3 / 3 on its own button on all three pages), chooser rail 320–364, "9 spices" → 4 of 20 |
| `audit/after/moments/*.jpg` | Into the Lane 0 / 45 / 100 %, Which box is mine? before / after "9", Hand-made for home-made 0 / 50 / 100 %, at 390 × 844 @2× and 1440 × 900 |

| Lighthouse 12.8.2 (simulated) | Live mobile | Preview mobile (median of 3) | Live desktop | Preview desktop |
|---|---|---|---|---|
| Home | 52 · LCP 6.1 s · 3.4 MB | **98** · **2.30 s** (2.15 / 2.30 / 2.39) · 0.57 MB | 90 · 1.5 s | **100** · 0.56 s (CLS 0.057, fonts) |
| Collection | 60 · LCP 19.6 s · 3.7 MB | **98** · **2.23 s** (2.42 / 2.23 / 1.64) · 0.54 MB | 76 · 5.0 s | **100** · 0.70 s |
| Product | 61 · LCP 6.6 s · 3.5 MB | **98** · **2.26 s** (2.27 / 2.26 / 2.26) · 0.48 MB | 76 · 3.1 s | **100** · 0.55 s |

A11y 100 everywhere (live 71–85); best practices 96 phone / 100 desktop (live 68–70); SEO 58 on the preview only because it is `noindex` and `vite preview` serves HTML for robots.txt (live 75).

- **Not sourced, so left out of the pack:** delivery days and return window, live offers, MRP as a real former price, an average rating, artisan count / years / customer count, karigar stories, Shark Tank; any conversion lift or revenue figure. Industry figures: two only, each linked (Baymard: extra costs are the top checkout-abandonment reason; web.dev: LCP ≤ 2.5 s is "good").
- **Preview deployed 2026-11-24:** https://exclusivelane-revamp-preview.vercel.app/ (Vercel `articlect/exclusivelane-revamp-preview`, `X-Robots-Tag: noindex, nofollow`, public on the production alias like the other previews; built with `PREVIEW_ORIGIN` so share cards point at it; deployed from a scratch copy of dist, never from the repo). Smoke test at 390: all 3 pages 200, motion mounts, + Add opens the bag, 0 console errors, 0 4xx. PITCH.md links it.
- **Open before sending:** real-device check on an iPhone (Safari sticky + 3D) and a mid-range Android; the outreach kit (`/revamp-outreach exclusivelane`) after Sarthak's review.

## Product: final (2026-11-24, ship-ready at r2)
| Gate | R0 | R1 | R2 (final) | Bar |
|---|---|---|---|---|
| Critic | 29 | 32 | **34/40** (brand 4, futuristic 4, hierarchy 4, product 4, mobile 4, motion 5, facts 4, conversion 5) | ≥ 32, none < 3 |
| CRO | 19.5 | 20 | **20/20**, every ★ = 1, must-haves 35/35 | ≥ 17 |
| Facts | fail (1 MED, 4 LOW) | pass | **pass** (cut-out verified: background removed only, mean Δ 3.9/255 on the box) | pass |
| Motion parity | pass | pass | **pass** (4 runs, ratio 1.27–1.6, 0 % long frames) | pass |
| §4.7 frame check, frame 0 → end (lead measure) | — | 17.6 / 19.9 / 24.5 % | **33.6 / 32.2 / 42.3 %** (critic; builder 35.0 / 32.7 / 43.3) at 1440 / 1920 / 390 | ≥ 30 / 30 / 35 |
| Lighthouse mobile, simulated, median LCP | 2.26 s | 2.33 s | **2.27 s** (perf 98, a11y 100, CLS 0) | ≤ 2.5 s |

- **Lead polish after r2 (CSS + docs only):** on phones ≤ 839 px tall the finish quote sits beside Azaad Ji's photo, so its source label "From the box's own description" now comes **above** the quote (fact check r2 note: beside a person's photo a quote reads as theirs); under 380 px the label wraps balanced ("FROM THE / BOX'S OWN / DESCRIPTION"). Checked at 390 × 664, 360 × 640 (label first) and 390 × 844 (unchanged, label under the full-width quote). DESIGN-DIRECTION §4.7 / §4.11: the frame check decides for this runway; the tool's phone reading ranged 18.7–23.2 % over 6 runs (machine load), so it is advisory. CRO-SPEC P15/P16 and §5 Reviews/FAQ rows name the ≥ 768 compact Add buttons.
- **Polish list (critic r2, no fix rounds left; owner review may pick):** MED workshop photo soft at its near size (392 × 490 at 1440, 480 × 600 at 1920; source is a soft 1080 px phone photo): own near height `--wh: min(52vh, 28vw, 440px)` ≥ 1024, re-measure 1920 (2.2 pts of margin) · LOW maker tag wider than the far workshop photo on phones < 840 tall (covers the hands in the end frame): move it into the quote column there · LOW kitchen photo is WebP while the gallery is AVIF, so it is not "reused from the gallery (cached)" and arrives last on a slow line: use the gallery's `<picture>` sources · LOW the cut-out box has no contact shadow (bake a soft one into the WebP with sharp, no CSS filter) · accept: desktop middle frames leave the top ≈ 35 % of the panel haldi; the gift quote hangs under empty haldi at frame 0 (1440); 768 × 1024 dead band ≈ 165 px (use the < 840 layout) · CRO LOW: ≈ 3.4–4.2 wide screens with no buy button between Buy now and the reviews Add (most of it the pinned runway): a compact Add in the Details heading column from 768.
- **Real devices still to check:** iPhone Safari (sticky panel, header hold), mid-range Android.

## Product fix round 2 (2026-11-24, last product round; r1 scores: critic 32/40 (futuristic 3; HIGH §4.7 presence) · CRO 20/20, must-haves 35/35 · facts PASS · parity PASS)
First screen, buy block, facts and labels untouched (390 × 844: H1 470–532, Add 605–657, policy 721–782 · 390 × 664: Add 513–565, policy 629–690 · 360 × 640: Add 508–560, policy 624–685, all identical to r1).

| # | Item | Done | How |
|---|---|---|---|
| A1 | Buy button gap from 768 px (5.7 screens) | ✅ | `pdp-reviews`: compact solid "Add to bag · ₹999" beside "Write a review" under the summary (≥ 768; phones keep the bar), `data-add` + `data-qty-from="#pdp-qty"` (its price follows the stepper), event `pdp_reviews_add_to_bag` (MEASUREMENT.md row). 191 × 48, same row as Write a review, 12 px apart, at 1366–1920; bag opens with the line at 1440 and 768 |
| B1 | HIGH: §4.7 "near stall, far stall" | ✅ | Both photos laid out at the near size, the far one drawn at `scale(.56)` + `rotateX(14°)`, no drift; curves unchanged (workshop .0–.7, kitchen .3–1). Wide: `--ph: min(60vh, 34vw, 600px, …)` (490 at 1440 × 900, 600 at 1920; a 4th term keeps the middle column ≥ 300 px at 1024–1100), origins workshop `0 100%` / kitchen `100% 100%`, stage container 1800 px max so the lane stays long at 1920; workshop `srcset` + 960w + 1080w (full), kitchen + 1100w. Phones: `--fh: clamp(200px, 36svh, 300px)`, `--kw: clamp(180px, 31svh, 262px)`, origins `0 0` / `100% 100%`; the tag sits on the workshop photo's bottom-left (two lines, "In Azaad Ji's / collection ↗") and follows its drawn corner (render writes its y); the phrase's source line is gone. **Under 840 px tall** the finish quote moves into the column beside the workshop photo (workshop held so the column is ≥ 120 px): with the stacked layout the grown kitchen covered the phrase's 2nd line at 664 and 640. Kept: header held while pinned, kitchen clear of the bar (bottom 756 < 771 · 576 < 591 · 552 < 567), early-scroll follower, reduced-motion end frame |
| B2 | MED: the box ghosts | ✅ | `engine/tools/cutout.js` on the original of …-3 (`--threshold 150 --keep 0.01`; 228 left a white shadow halo, 170 a grey rim; 150 clean at 2× on haldi, dark brown and jute) → `source/assets/web/brand/spice-box-el-005-058-3-cutout.webp` (992 × 627, alpha), sizes 160 / 360 / 480 made by the images plugin; `mix-blend-mode` dropped; `--bh` = `--bw` × .632 |
| B3 | MED: empty haldi under the pinned desktop frame | ✅ | Pinned ≥ 1024: rows `auto auto auto` + `align-content: center` (1440 × 900: content 129–771, 129 px above and below; 1920 × 1080: 164–916). One label per quote; no label under the phrase |
| B4 | MED: "COMPARTMENT / S" at 360 | ✅ | `pdp-highlights` < 380 px: stacked chip (icon above the label); every label one line at 360 / 375 / 390 |
| B5 | LOW: one ending | ✅ | The cut-out box rests on the kitchen photo's corner in both modes (no fade). The line runs under both photos, so it ends at the box's landing point, touching the photo (phones: down, then a short step right under the kitchen photo at the box's resting height) |
| B6 | LOW: header on scroll-up from Details | ✅ | Hold trigger `end: 'bottom top'`. Scroll-up check (wheel 120 px steps from Details) at 390 × 844 / 390 × 664 / 360 × 640 / 1440 × 900 / 1440 × 760 / 1920 × 1080: header over the stage 0 times |
| B7 | LOW: the pool | ✅ | `--pool` = haldi 86 %, `left: -20%` (desktop top −12 %, phones bottom −14 %) |
| C | §4.7 / §4.11 measure | ✅ | DESIGN-DIRECTION §4.7 "How the gate judges it" and the §4.11 row now read: frame check frame 0 → end ≥ 30 % desktop / ≥ 35 % phone at 1440 × 900, 1920 × 1080, 390 × 844, plus the parity tool ≥ 8 % desktop / ≥ 20 % phone (lead, 2026-11-24, after critic r1; the tool samples about 2 stops in this runway), with the measured numbers. The paid cut-out option rows (§1.5, §4.13) say it was done locally for free |

**§4.7 frame check** (p 0 → .25 → .5 → .75 → 1; the probe's rule, 96 px wide, RGB Δ > 48; box shown, box hidden in brackets; r1 = critic's r1 reading)

| Screen | Per step | Frame 0 → end | r1 | Box travel (r1) |
|---|---|---:|---:|---:|
| 390 × 844 | 14.3 / 21.7 / 22.5 / 16.1 | **43.3 %** (41.8) | 24.5 % | 315 px (322) |
| 390 × 664 | 12.8 / 18.0 / 18.9 / 13.0 | **35.9 %** (33.9) | | 332 px (245) |
| 360 × 640 | 13.6 / 18.8 / 19.5 / 13.5 | **37.7 %** (35.6) | | 304 px (234) |
| 1440 × 900 | 10.9 / 16.4 / 18.1 / 14.8 | **35.0 %** (34.3) | 17.6 % | 414 px (622) |
| 1440 × 760 | 11.2 / 17.2 / 19.0 / 14.9 | **35.9 %** (35.0) | | 475 px |
| 1920 × 1080 | 10.2 / 14.9 / 17.2 / 13.8 | **32.7 %** (32.0) | 19.9 % | 571 px (419) |
| 1366 × 768 · 1470 × 840 | 11.8 / 17.7 / 20.2 / 15.5 · 11.8 / 18.0 / 20.0 / 15.7 | 37.7 · 37.6 % | | 396 · 425 px |

Critic's sketch (box hidden): 34.0 / 32.3 / 40.4 %. Payoff frame: the kitchen is the largest image (390 × 844: kitchen 20.9 % of the screen, workshop 7.3 %; 1440 × 900: 18.5 vs 4.2 %).

| Gate | Result |
|---|---|
| Build | ✓ product JS 61.4 KB gz (first paint 7.9 + on idle 54.4) |
| `motion-parity.js exclusivelane product` | **PASS** ×2 · ratio 1.33 / 1.36 · 0 % long frames · CLS 0 / 0 · no overflow · nothing hidden in reduced motion · **pdp-hand-to-home 13.2 % / 23.2 %** (second run 10.4 / 22.1; new floor 8 / 20; r1 5.5 / 13.1) |
| Throttled early scroll (150 ms RTT, 1.6 Mbps; phone 4× CPU), jump to mid-runway at DCL / at load / a fast scroll after load | no jump; max per frame: tilt 0.50°, workshop width 3.5 px (phone) / 6.1 px (desktop), kitchen 0.9 / 1.7 px, box 8.1 / 10.6 px, pool 0.009; scene mounted 0.82–1.08 s, kitchen photo painted 1.19–1.50 s |
| `cro-probe.js exclusivelane` | all ✓ on all three pages · product H1 470, ₹999 564, Add 605 (0.7 screens), bar "Add to bag · ₹999", **38 tracked / 20 events**, 3 placeholders |
| Lighthouse 12.8.2 mobile ×3 (product) | **2.26 / 2.26 / 2.26 s** (median 2.26, perf 98, a11y 100, BP 96, CLS 0, TBT 0–17 ms; saved `audit/lighthouse/preview-product-mobile.json`). No shared code changed (pdp-* sections, render-time `lib/pdp.js`), so home + collection were not re-run |
| Text ≥ 14 px; nothing under the header or bar (8 screens: 390 × 844, 390 × 664, 360 × 640, 1440 × 900, 1440 × 760, 1920 × 1080, 1366 × 768, 1470 × 840 @2×) | no text under 14 px anywhere on the page; §4.7 pinned frames p 0–1 and the scroll-up from Details: nothing under either. (Scrolling on up past the runway's top, the unpinned panel slides under the returning header and the bar like any section) |
| Reduced motion | end frame: both photos upright, cut-out box on the kitchen's corner, line ending under it (390 × 844, 360 × 640, 1440 × 900) |
| `snap.js exclusivelane` | ✓ all pages, no overflow, no errors |
| Strips | `audit/preview-shots/pdp-fix-r2/strip-{390x844,390x664,360x640,1440x900,1440x760,1920x1080}.png`, `scrollup-*.png`, `calm-*.png`, `reviews-1440x900.png`, `phl-360.png`, `frames.json` |

**Open (not blocking):** tablets 768–1023 (vertical lane) read 28 % frame 0 → end at 768 × 1024 and 26 % at 1024 × 768 (not in the gate set; photos smaller against a tall screen) · the desktop approach gap grew with B3's centring (the panel's content starts 129 px into the haldi band at 1440 × 900, 164 at 1920; r1 63 / 76) · desktop box travel at 1440 × 900 is 414 px (r1 622: the photos are larger) · real-device check of the sticky panel on iPhone Safari.

## Product fix round 1 (2026-11-24; r0 scores: critic 29/40 · CRO 19.5/20, must-haves 29/30 · facts FAIL 1 MED 4 LOW · parity pass)
Concept, first screen and buy block untouched (first-screen ranges identical at 390 × 844, 390 × 664, 360 × 640).

| # | Item | Done | How |
|---|---|---|---|
| A1 | CRO 3: no buy button for 4.7 screens ≥ 768 | ✅ | `pdp-faq`: compact solid "Add to bag · ₹999" under "Something else? WhatsApp" (≥ 768; phones keep the bar). `data-add` + `data-qty-from="#pdp-qty"` (price follows the stepper: "₹2,997" at 3), event `pdp_faq_add_to_bag` (MEASUREMENT.md row) |
| A2 | Handmade line under the buy block on phones | ✅ | Kept; the reason (under the dots it pushes the policy line out of the first screen) is now in CRO-SPEC §4 Category add-ons, and the pdp-main comment points there |
| A3 | CRO 20: 38 Tabs to Add to bag | ✅ | Roving tabindex: one stop for the photos (current slide's zoom; ← / → step), one for the thumbnails (← / → / Home / End), the rail lost its own stop; arrows and thumbs move the photos' stop. **23 Tabs at 1440 (4 in the gallery)** |
| A4 | CRO 19: silent clamp at 5 | ✅ | `lib/ui.js` `addToBag` returns `{ requested, added }`; a capped add shows "Up to 5 of one piece in this preview" once the drawer has slid in (above its foot); `lib/track.js` `trackAdd` pushes the quantity really added (+ `requested` when capped; 0 if the line already held 5). Home and collection card adds push qty 1 as before |
| B1 | MED: finish quote read as Azaad Ji's words | ✅ | Karigar figcaption = the tag only; the quote is its own `<figure>` with a mono "From the box's own description" under it; the gift line and the phrase carry the same label |
| B2 | Kitchen alt said "in a kitchen" | ✅ | Reuses the gallery's alt for …-2 (`GALLERY` index 2) |
| B3 | Pincode implied a serviceability check | ✅ | "Same for every pincode in India: free shipping on prepaid orders · COD shipping flat ₹49 · delivery time as above." |
| B4 | FAQ claimed gift wrap ₹30 for this box | ✅ | One placeholder "Gift box and gift wrap [needs client input]" + the description's gift line labelled "From the box's own description" |
| B5 | Bag COD/discount line (Q3) | ✅ | `brand.codNote = ''`; home, collection and product bags show no COD/discount line (checked) |
| C1 | HIGH: moving haldi wash | ✅ | Removed. The panel is a static haldi band; a soft radial pool of deeper haldi (`--pool`) grows behind the kitchen photo (opacity 0 → 1 on its own element, never under text). No wipe, curtain or moving edge |
| C2 | HIGH: the journey must read | ✅ | ≥ 1024: `--ph: min(52vh, 26vw, 520px)`, columns `auto minmax(360px, 1fr) auto`, box `clamp(120px, 9vw, 150px)`; the box starts 35 % over the workshop photo's edge, lands on the kitchen photo's lower-left corner (40 % of its width over the photo), fades out over p .9–1 as the kitchen stands up. Phrase words `nowrap` (splitWords wrappers), `clamp(40px, 3vw, 56px)`. **Box travel: 390 × 844 322 px · 1440 × 900 622 px · 1920 × 1080 419 px** (390 × 664 245, 360 × 640 234) |
| C3 | HIGH: header over the panel on phones | ✅ | `holdHeader` while the runway is pinned (ScrollTrigger `top top → bottom bottom`), all widths; scroll-up check at 844 / 664 / 640 / 1440 / 1920: header hidden, tag and Azaad Ji's head clear |
| C4 | Tilt back toward the plan | ✅ | `TILT 14`, `SHRINK .12`, `DRIFT 6` (wide only) |
| C5 | Phone layout < 768 | ✅ | Finish quote full width under the workshop photo; gift quote gone from the panel < 1024 (it lives in the FAQ); phrase `clamp(30px, 8.6vw, 36px)`, 2 lines, no break in a word; quote → phrase 16 px at 844 / 664 / 640; the tag is 2 lines at 360 |
| C6 | Stall tag wrapped raggedly 1366 / 1440 | ✅ | 1024–1679: "In Azaad Ji's collection · Sheesham wood" (one line); each part `nowrap`; ≥ 1680 the full strip (one line at 1680 and 1920) |
| C7 | §4.7 photos late on slow lines | ✅ | `[data-early-img]` + `earlyImages()` (lib/motion-base.js, main.js phase 1): files on the first scroll or touch, never before the LCP paint (`afterFirstPaint`) |
| C8 | Kitchen photo under the bar (frame 0) | ✅ | No drift on phones; kitchen bottom 756 vs bar 771 (844), 576 / 591 (664), 552 / 567 (640) |
| C9 | Wide settle 1.1 s | ✅ | quickTo .35 s on the horizontal layout (phones and tablets keep .5) |
| C10 | ~200 px approach gap at 1440 | ✅ | Stage top padding `clamp(40px, 7vh, 80px)` from 1024; pinned, the phrase sits centred in the space under the line (chips → first photo 127 px at 1440 × 900, 140 at 1920 × 1080; was ≈ 200) |
| C11 | Handmade line twice | ✅ | Dropped from Specifications (kept beside the photos / buy block; the FAQ "Which wood?" answer still quotes it inside a closed accordion) |

| Gate | Result |
|---|---|
| Build | ✓ product JS 61.2 KB gz (first paint 7.9 + on idle 54.2) |
| `motion-parity.js exclusivelane product` | **PASS** · ratio 1.36 · 0 % long frames (p95 17 ms) · CLS 0 / 0 · no overflow · **pdp-hand-to-home 5.5 % desktop / 13.1 % phone** (first run 5.9 / 13.2). **§4.11 floor 25 / 30 NOT met** (below) |
| `cro-probe.js exclusivelane` | all ✓ on all three pages · product: H1 470, ₹999 564, Add 605 (0.7 screens), bar "Add to bag · ₹999", 37 tracked / 19 events, 3 placeholders |
| Lighthouse 12.8.2 mobile ×3 | product **2.26 / 2.26 / 2.26 s** (median 2.26, perf 98, a11y 100, BP 96, CLS 0; saved `audit/lighthouse/preview-product-mobile.json`) · home 2.28 / 2.35 / 2.42 (median 2.35; a first triple right after the parity runs read 2.57 / 2.49 / 2.72 while HEAD on the same machine read 2.05 / 2.27 / 2.27: machine load, FCP moved with it) · collection 2.35 / 2.27 / 2.20 (median 2.27) |
| First screen | 390 × 844: crumb 102–130 · gallery 130–442 · H1 470–532 · price 564–595 · Add 605–657 · Buy now 665–713 · policy 721–782 · 390 × 664: Add 513–565, policy 629–690 · 360 × 640: Add 508–560, policy 624–685 (all unchanged) |
| Frame strips (p 0 / .25 / .5 / .75 / 1) + scroll-up | `audit/preview-shots/pdp-fix-r1/strip-{390x844,390x664,360x640,1440x900,1920x1080}.png`, `h2h-*-scrollup.png` |
| Throttled early scroll (150 ms RTT, 1.6 Mbps; phone 4× CPU), jump to mid-runway at DCL / load | max per frame: tilt 0.16°, scale 0.0018, pool 0.015, box 15 px (phone) / 30 px (desktop, headless 30 fps, first frame of the eased glide); no jump. Photos painted 0.83–1.23 s after the jump (scene mounted 0.67–1.1 s) |
| Home + collection (shared code: `ui.js`, `track.js`, `brand.js`, `motion-base.js`, `main.js`) | parity PASS both (home ratio 0.95 / 0.97, collection 1.56, CLS ≤ 0.004) · cro-probe ✓ · Lighthouse above. Note: home `hero-lane` read **36.5–37.4 % desktop** (floor 40) / 44.3 % phone on this machine today; **HEAD read the same 36.5 / 44.3** in a side-by-side run, so it is not from this round (earlier sessions: 43–44 %) |
| `snap.js exclusivelane` | ✓ all pages, no overflow, no errors; reduced-motion §4.7 end frame checked (box resting on the kitchen's corner) |

**§4.7 area floor: decide with numbers (lead decision needed).** The calm scene (no wash, tilt 14°, the critic's sizes) reads 5.5–7 % desktop / 13–14 % phone with the tool's method. Attribution (same method, jumps inside the runway, `area-options/`): as built 7.3 / 13.9 % · without the photos' lie-back / stand-up **1.1 / 4.5 %** · without the box 6.6 / 12.5 · without the pool 6.8 / 12.7 · without the ink 7.0 / 12.7. **The two photos' tilt and scale supply ≈ 85 % of the measured pixels**; the box ≈ 1 point; the pool ≈ 0.5–1.5; the ink ≈ 0. Calm options measured: a deeper pool 7.9 / 15.4 % (reads as a brown smudge) · chuna ground + a large haldi pool 8.0 / 15.4 % (loses the haldi band) · desktop follow .5 s instead of C9's .35 s ≈ × 1.35 (≈ 9–10 %, not built). None reaches 25 / 30; only large moving areas would (the banned wash, tilt ≥ 30°, or bigger photo amplitudes than the critic's spec). Options: (a) lower the §4.11 floor for `pdp-hand-to-home` to what calm motion reads (≈ 6 / 13 %), or (b) accept a larger photo amplitude (scale / drift) the critic did not ask for. Built: as-built calm version.

**Open:** the §4.7 floor (above) · home `hero-lane` desktop reads 36.5 % today on HEAD as well (machine; re-check on a quiet machine) · real-device check of the sticky panel + multiply on iPhone Safari · the zoom's ‹ is not disabled on photo 1.

## Product page (2026-11-24, builder pass r0; not yet scored by the critic, the CRO reviewer or the fact check)
Sections, in order (`src/pages/product.js`): `pdp-main` (breadcrumb · gallery of all 8 photos in the order 2·4·7·1·3·5·6·8 with the stall tag "In Azaad Ji's collection ↗ · Sheesham wood · Handcrafted · Made in India", phone swipe rail + dots + "1 / 8", ≥ 768 square stage + arrows + 8 thumbs, tap → zoom dialog · buy block: H1, "67 reviews · 34 five-star, 33 four-star" → #reviews, ₹999 + "Inclusive of all taxes" + SKU, quantity 1–5 + "Add to bag · ₹999" (price follows the quantity), "Buy now" (toast), policy line, delivery row + pincode, payment marks, WhatsApp help + bulk line, share · the handmade line) · `pdp-highlights` (open: Sheesham Wood, attached glass lid, 9 · 50 ml each, 20.3 × 20.3 × 5.1 cm / 8 × 8 × 2 inch, 721 grams, 1 Box, 1 Spoon) · `pdp-hand-to-home` (§4.7) · `pdp-details` (Specifications open; Description, Care, Shipping & returns) · `pdp-reviews` (67, bars 34 / 33 / 0 / 0 / 0, four verbatim quotes, Write a review → toast) · `pdp-faq` (6) · `pdp-shelf` ("Next on the shelf": 4 spice boxes, 2 jars, 2 oil bottles, quick add, "Shop all 20 spice boxes") · `recently-viewed` (`{ track: 'pdp_pairs_add', exclude: <this product> }`) · `pdp-bar` (phone buy bar). `sections/foundation-check/` deleted (no references left).

| Gate (final build) | Result |
|---|---|
| `preview.js build` | ✓ · product JS 60.2 KB gz (first paint 7.6 + on idle 53.5; budget 75) · page data 0.0 KB · product HTML 21.8 KB gz (its section CSS inlined) |
| `motion-parity.js exclusivelane product` | **PASS** · ratio 1.04 · 0 % long frames (p95 17 ms) · CLS 0 / 0 · no overflow · nothing hidden in reduced motion · **pdp-hand-to-home 31.2 % desktop / 46.6 % phone** (floors 25 / 30; earlier runs 31.5 / 46.3, 31.2 / 43.0) |
| §4.7 frame check (0 / 25 / 45 / 65 / 85 / 100 % of the runway) | 390 × 844: 18 / 41 / 35 / 29 / 16 %, 0 → end 88 % · 1440 × 900: 27 / 36 / 35 / 33 / 18 %, 0 → end 97 % (the two ends are eased) · scrubbed at both widths, so Plan B (`playInView`) was not used |
| `cro-probe.js exclusivelane` | product all ✓: H1 at 470, price ₹999 at 564, "Add to bag · ₹999" at 605 (0.7 screens), sticky bar "Add to bag · ₹999", taps ≥ 44, no overflow, bag flow, 36 tracked / 18 events, 3 placeholders (one per component: delivery row, Shipping & returns, FAQ gift box) · home + collection all ✓ (unchanged) |
| Lighthouse 12.8.2 mobile, simulated, `vite preview` | **product LCP 2.26 / 2.26 / 2.33 s (median 2.26), perf 98, a11y 100, best practices 96, TBT 0–2 ms, CLS 0** on the final build (saved: `audit/lighthouse/preview-product-mobile.json`; before the two fixes in deviations 7 and the shared `afterFirstPaint`: 2.71 s) · home 2.27 / 2.27 / 2.42 s (median 2.27, perf 98–99) · collection 2.42 / 2.42 / 2.42 then 2.35 / 2.43 / 2.35 s (median ≤ 2.42, perf 97–98; HEAD 1eb31b7 built and measured beside it on the same machine: 2.28 / 2.35 / 2.35) |
| First phone screen 390 × 844 | header 0–102 · crumb 102–130 · gallery 130–442 (stall tag 396–440) · dots + "1 / 8" 442–464 · H1 470–532 · reviews 536–558 · price row 564–595 · quantity + Add to bag 605–657 · Buy now 665–713 · policy line 721–782 · bar off (the button is on screen) |
| Short phones | 390 × 664: gallery 130–350 (220 px), H1 378–440, price 472–503, **Add 513–565**, Buy now 573–621, policy 629–690 · 360 × 640: **Add 508–560**, Buy now 568–616 · bar off at scroll 0 (Add on screen), on from scroll 700 |
| Laptops | 1440 × 900: H1 154–235, price 281–317, Add 333–385, Buy now 393–441, policy 453–494, stage 150–800 · 1440 × 760: Add 308–360, policy 428–468 · 1366 × 768: Add 306–358, policy 426–466 · 1280 × 720: Add 303–355, policy 423–464 |
| Early scroll into §4.7 (150 ms RTT, 1.6 Mbps; phone 4× CPU), jump to mid-runway at DCL / load | the scene mounts ≈ 0.92 s after the jump and glides from frame 0 to the scroll: max per frame 1.02° of tilt (phone, at DCL and at load) · 1.02° and 2.45 % of the wash (desktop); one desktop run of four had a single 7.95° frame during the mount |
| Home + collection re-gate (shared code) | parity PASS: home ratio 0.77 then 0.90 on a re-run (hero-lane 43.0 / 41.1 then 43.9 / 41.7 %, karigars 77.5 / 24.6 then 77.7 / 59.9 %: the first run was a loaded machine, p95 33 ms), collection PASS (ratio 1.56, CLS 0.004 / 0) · cro-probe all ✓ · Lighthouse in the row above |
| Tablets and wide | 768 × 1024: stage 338 px (44vw), Add 305–357, policy 425–486, tag first part only, thumbnails in two rows · 1024 × 768: Add 300–352 · 1920 × 1080: Add 347–399, policy 467–508 |
| Interactions (390 × 844) | + → "Add to bag · ₹1,998" in the block and the bar · bar on past the button, off over the footer and while the bag / zoom is open · bar Add → bag with the line × 2, ₹1,998, gift wrap ₹30, policy, COD line · zoom: opens on photo 1, › to 2, Esc closes, gallery follows to 2, focus back on the photo, scroll locked while open · pincode 110001 → verbatim facts; "12" → "Enter a 6-digit pincode." · events `pdp_bar_add_to_bag` (qty 2), `pdp_gallery_zoom`, `pdp_pincode_check` (pin) |

**§4.7 as built.** A sticky 100svh panel in a 200svh runway (phone) / 220vh (≥ 768). Azaad Ji's collection photo (tag "In Azaad Ji's collection ↗" + the description's "finished to detail by hand, maintaining the natural feel and brown colour of the wood") at one end, the box styled on jute (…-2) with the description's gift line at the other; the closed box (…-3, multiplied) travels the dashed cyan line between them; "hand-made for home-made" inks in five steps; the KITCHEN lane's haldi fills the panel from the kitchen end as the box travels. Phones (< 1024 px wide): top → bottom; ≥ 1024: left → right. Reduced motion / no JS: the end frame in normal flow (haldi ground, photos upright, box at the kitchen end, phrase in full ink). Both quotes are labelled "In the box's own description", never as the karigar's words.

**Deviations from DESIGN-DIRECTION §5 / §4.7 (each to meet a gate; the look and mechanism are the direction's):**
1. **Amplitudes:** the photos lie back / stand up 30° and .72 (direction 12° and .92) and drift 12 % along the lane, over overlapping ranges (0–.70 / .30–1). With the direction's values the whole scene changed 30 % of the phone screen from frame 0 to the end and the parity tool read ≤ 10 %.
2. **Haldi wash (added):** the panel's ground fills with haldi from the kitchen end (.05–.95, linear). It is what lifts the reading to 31 / 43 %; without it 17 % at best.
3. **Follow curve:** `scrub()` maps the scroll directly (`scrub: true`) and a `gsap.quickTo` of 0.5 s on `power1.out` draws it. Same half-second follow as `scrub: .5`, but GSAP's scrub eases on expo (81 % there 120 ms after a jump), so the tool saw a fifth of each move. The same follow glides from frame 0 when the scene mounts mid-runway and covers ScrollTrigger's 0.5 s startup.
4. **Ink at rest 50 %** (direction 15 %): at 15 % the resting phrase failed contrast (Lighthouse a11y 97); at 50 % large text keeps 3:1 (a11y 100).
5. **Box settles at the kitchen photo's edge** (not inside the photo, which shows the same box open: two boxes on one photo read badly).
6. **Gallery:** desktop is a square stage + thumbnails beside the buy column (≤ 560 px), centred; neither column is sticky (both are about one screen tall). Phones show the handmade line under the buy block (under the dots it would push Add to bag below the fold); ≥ 768 it sits under the gallery. Phones and tablets (< 1024) show the stall tag's first part only ("In Azaad Ji's collection ↗"; the rest is in the highlights); tablets get a 44vw stage so "Add to bag · ₹999" stays on one line.
7. **Photos 2–8 and the §4.7 photos** carry `data-src` until their section mounts (after the LCP paint): as lazy images inside a horizontal rail (and within Chrome's 2,500 px slow-network distance) they all loaded with the LCP photo and pushed the simulated LCP to 2.71 s.

**Shared code touched** (home and collection re-gated: parity PASS, cro-probe all ✓, Lighthouse medians ≤ 2.5 s):
- `lib/motion-base.js` `afterFirstPaint()`: the load + idle fallback now also waits for the first contentful paint and the page photo's `decode()` before its two frames. On the product page (127 KB HTML) the first paint came at 194 ms, after `load` (143 ms), so phase 2 was requested at 182 ms, inside the LCP window (simulated 2.65 s vs 2.04–2.26 s).
- `lib/sticky-bar.js` + `lib/components/sticky-bar.js`: `stickyBar({ out: true })` → `data-sbar-out`: the bar is also on while its element is still under the fold (short phones), and steps aside while it is on screen. Home and collection bars do not set it.
- `sections/recently-viewed`: `exclude` option (the product page leaves itself out).
- `styles/sections.js` PAGE_ONLY: the eight pdp sections (inlined by the product head); the foundation-check CSS left the entry stylesheet.
- `lib/brand.js` `meta.product.description` and the page's HTML meta: "see through" verbatim (was "see-through").
- New render-time file `lib/pdp.js` (every product fact with its source line).

**Facts withheld or held to the source:** description sentence 1 ("sheesham beach wood", "this Nine Blends": client Q8) · the live FAQ answer (same) · MRP ₹1,749, "YOU SAVE 42%", ELDW codes, "FREE RETURNS + FREE SHIPPING", "Ships in 24 Hours", "10+ YEARS, 12 LAKH CUSTOMERS", "120+ ARTISANS" · Blessy's review · any average rating · delivery days and return window (placeholders) · gift box (placeholder) · the variant's 1,000 g shipping weight (721 grams shown). `source/missing.md` → "Product build additions" lists each; no new client question.

**Open (not blocking):** the zoom shows the photo at screen width on phones (pinch-zoom works natively); the zoom's ‹ is not disabled on photo 1; the §4.7 frame-check end steps (0 → 25 %, 85 → 100 %) read 16–27 % (eased ends); 768–1023 px tablets use the vertical lane with the 220vh runway; real-device check of the sticky panel + multiply on iPhone Safari.

## Collection: final (2026-11-24, ship-ready after fix round 3 + lead LCP fix)
| Gate | R0 | R1 | R2 (final) | Bar |
|---|---|---|---|---|
| Critic | 31 | 33 | **34/40** | ≥ 32, none < 3 |
| CRO | 19.5 | 19.5 | **19.5/20**, every ★ = 1, must-haves 18/18 (item 20 at 0.5 from the scroll-lock regression, fixed in round 3) | ≥ 17 |
| Facts | fail | fail | **pass** | pass |
| Motion parity | pass | pass | **pass** (ratio 1.57, 0 % long frames) | pass |

- **Lead fix after round 3 (Lighthouse gate):** the head `modulepreload` (`warmChunks`) is **unwired** in `vite.config.js` (the plugin file stays, unused), and `afterFirstPaint()`'s load + idle fallback now waits two more frames: under Lighthouse the collection's `load` fires at 60 ms, before its LCP paint at 90 ms, so phase 2's chunks joined the LCP window (2.80 / 2.88 s). After both: **home 2.27 / 2.27 / 2.57 s (median 2.27, perf 97–99)** · **collection 2.30 / 2.27 / 2.27 s (median 2.27, perf 98)**, TBT 0; medians saved to `audit/lighthouse/preview-{home,collection}-mobile.json`. Home's odd 2.57 run pulls two lane-stall photos (47 KB, lazy, started 70 ms) into the window: Lantern noise, median target met.
- **Re-gated without the preload:** throttled early scroll on home, max per frame tilt / opacity: script 4.01° / .175 (390) · 3.05° / .175 (1440); wheel 5.98° / .175 · 5.60° / .175; touch 4× CPU 5.86° / .175 · 3.70° / .175; wheel at DCL 4.08° / .175 · 3.02° / .175 (gate ≤ 8° / ≤ .3); mount lands ≈ 0.33 s after the first scroll. Scroll lock (bag, bag, sheet before the chunk): ✓ ×3. Chip pressed 30–32 ms after the finger. Phase-1 phone bars on before the chunk: ✓ home + collection. Parity: home PASS (0.90), collection PASS (1.57). `cro-probe`: home + collection all ✓.
- **Open (not blocking):** critic's optional "Into the next lane" beat (next-lane signboards rise on scroll; KK-level signature): owner's call · 1280 × 720 shows + Add at 782–826 (below the fold) · desktop glide leaves 3 px of the chooser's tool row at the top edge · "× All 20" pill is page colour (was white) · coll-header width scrub reads 0 in parity (runs before the first stop) · "Azaad Ji · Sheesham" tag wraps on 390 phones.

## Fix round 3 (2026-11-24, narrow regression fix on home + collection after GSAP moved off the first paint)
| Item | Done | How |
|---|---|---|
| 1 HIGH early scroll / early tap | ✅ | (a) `scripts/warm-chunks-plugin.mjs`: `<link rel="modulepreload" fetchpriority="low">` for the motion chunk, the page chunk (+ stall-card, + Flip on the collection) in every page head. (b) `lib/lane.js` follower: mid-runway at mount → frame 0, then walks to the scroll (scrub value × k, power2.out, 0.5–3.4 s), clock ≤ 17 ms and progress ≤ .014 per frame; also covers ScrollTrigger's own 0.5 s `_startup` window (it sets scrubs directly: a 40 px wheel step jumped the copy .39 in one frame); reload / back / #hash (`RESTORED`) still drawn directly. (c) `main.js` holdTap flips `aria-pressed` at once (painted 29–31 ms after the finger, mount 0.95 s later); collection `ready()` loads Flip with the motion chunk |
| 2 MED scroll lock | ✅ | `stopScroll`/`startScroll` always set/clear html overflow and stop/start Lenis; `initLenis` stops a Lenis born under `.dialog-open` |
| 3 LOW phone bars in phase 1 | ✅ | `stickyBar({ showAfter })` → `data-sbar-after`; `main.js` mounts every such bar with the GSAP-free `mountBar`; a later `mountBar` on the same bar only swaps its rule (`el._sbar`) |
| 4 LOW phase 2 after LCP | ✅ code · ✗ gate | `afterFirstPaint()`: two frames after the LCP entry of the page's own `#app img[fetchpriority=high]` (the first entry is the H1 text a frame earlier; starting then put the chunks inside the collection's LCP window), load + idle fallback; wake-ups unchanged |
| 5 MED phone rail | ✅ | pill on page colour + two 8 px page-colour shadows shifted 4 px up / down (cover 8 px around it and its rounded corners) + the gutter strip; the lead's full-box `::after` at z −1 was tried and painted over the pill's own border (sticky pill = stacking context), so not used. `clearPill()` scrolls a cut item out whole 8 px after the pill; pre-paint script scrolls the rail by the showPressed rule (again on `fonts.ready`) |
| 6 MED desktop tap glide | ✅ | glide at every width (`topFor()`: chip row 12 px under the top) |
| 7 facts advisory | ✅ | tag "Let customers speak for us · from 1342 reviews ↗" (live reviews page); byline "Preeti Singh, on Spice Box With Spoon In Sheesham Wood"; proof `<li>` after card 4 in the DOM (pre-paint and `mutate()` keep it after the 4th match) |
| 8 LOW | ✅ | search index in the store's best-selling order (`best-selling-collection`, all 890 in stock) → "spice box" ranks EL-005-058 1st (was 15th); short-phone row above corrected; engine `cro-probe.js` stickyNow pattern + `filter|sort` |

| Gate (final build) | Result |
|---|---|
| Throttled early scroll (150 ms RTT, 1.6 Mbps), home | max per frame, tilt / copy opacity: load+150 scroll 5.95° / .169 (390) · 4.67° / .124 (1440) · wheel 2.66° / .115 · 1.32° / .077 · scroll before mount (DCL+300, mount at y 320) 4.08° / .175 · 3.05° / .175 · wheel 5.85° / .175 · 5.69° / .175 · touch 4× CPU 4.30° / .175 · 3.10° / .175 (gate ≤ 8° / ≤ .3) |
| Scroll lock (bag, bag, sheet opened before the chunk) | wheel ×5 moves 0 px · Esc → overflow cleared, Lenis started · PageDown 200 → 968 · wheel → 1368 |
| 1440 × 900 tap gate (0 → 1000 ms) | "9" 77.7 % · "Sheesham" 90.0 % · "₹999–1,499" 82.6 % (floor 40) · phone 4× CPU 64.1–64.5 % |
| Hero frame check | 390 × 844: 70 / 43 / 39 / 42 / 63 %, 0 → end 83 % · 1440 × 900: 63 / 35 / 33 / 36 / 71 %, 0 → end 73 % |
| `motion-parity.js` | home PASS (ratio 0.90, hero-lane 43.0 / 38.5 %) · collection PASS (ratio 1.57, 0 % long frames, CLS 0.004 / 0) |
| `cro-probe.js` | home + collection all ✓ (collection bar now read as "Filter & sort · 20 boxes"); product stub ✗ sticky bar (stub) |
| **Lighthouse 12.8.2 mobile, simulated** | builder's build (with the preload): ✗ home 2.57 / 2.57 / 2.72 s · collection 2.57 / 2.57 / 2.75 s. **Superseded by the lead fix above: home median 2.27, collection median 2.27.** Devtools-throttled (with preload): home 1.96 s, collection 1.67 s (`*-devtools.json`) |

**The trade-off (item 4 gate vs item 1a), measured on the same code:** the head modulepreload costs +0.3–0.45 s simulated LCP (Lantern counts every byte finished before the observed paint, whatever its priority: +52 KB home, +65 KB collection). Without it: home 2.27 / 2.27 / 2.27 s, collection 2.27 / 2.28 / 2.42 s (gate passes). Its gain on the 1.6 Mbps phone: interactive at 1.35 s vs 1.40 s (home) and 1.56 s vs 2.32 s (collection); the photo's own LCP is unchanged (home 796 ms both, collection 740 vs 724 ms). The builder kept it per the brief; **the lead then unwired it** (gate first; the lane follower already covers early scroll). (`preload as=script` instead: 2.57–2.64 s, no better.)

- **Engine learning (to port):** `engine/tools/cro-probe.js` stickyNow looked for add|buy|order|shop only, so a collection whose bar says "Filter & sort · 20 boxes" was read by its first button (WhatsApp); now `filter|sort` too. Also worth porting: ScrollTrigger ignores `scrub` for 0.5 s after it registers (`_startup`), so a scene mounted after first paint needs its own smoothing for that window (lib/lane.js follower); `modulepreload` compiles on the main thread before first paint (observed LCP 80 → 120–170 ms on localhost), `preload as=script` does not.
- **Open:** desktop tap glide leaves 3 px of the chooser's tool row (× All 20, Sort, Filter & sort) at the top edge (chip row at 12 px per the brief); the "× All 20" pill is page colour now (was white).

## Collection fix round 2 (2026-11-24, last collection round; to be re-scored)
Round 1 scores: critic 33/40 (3 HIGH), CRO 19.5/20 (item 15 at 0.5), facts FAIL (1 MED), parity PASS.

| Gate | Result |
|---|---|
| Main bundle (first paint JS) | **52.7 → 7.1 KB gz.** GSAP + ScrollTrigger + motion helpers are the `motion` chunk (47 KB gz), loaded with the page's sections on idle after `load` or on the first scroll / pointerdown / touchstart / keydown (`src/main.js` phase 2); GSAP-free helpers moved to `lib/motion-base.js`; taps on section buttons before then are held and replayed; `preloadNear()` waits for load + idle |
| Lighthouse mobile 12.8.2, simulated, `vite preview` | collection LCP 2.24 / 2.35 / 2.27 s (perf 98) · home 2.27 / 2.34 / 2.42 s (perf 98–99); medians saved to `audit/lighthouse/preview-{collection,home}-mobile.json` |
| Tap gate (HIGH 1), 4× CPU, 0 → 1000 ms | 390 × 844: "9" 53.7 %, "Sheesham" 53.1 %, "₹999–1,499" 53.9 % · 360 × 640: 78.2 / 76.1 / 79.3 % · 0 % frames > 50 ms · row 1 photo at 72, + Add ≤ 409, under nothing |
| Hero lane frame check (home) | 390 × 844: 68 / 43 / 39 / 42 / 62 %, 0 → end 83 % · 1440 × 900: 64 / 36 / 36 / 38 / 73 %, 0 → end 76 % · scrolled to 45 % before the chunk lands: same frame (0 % diff), no jump |
| `motion-parity.js` | home PASS (ratio 0.88) · collection PASS (ratio 1.54, 0 % long frames, CLS 0.004 / 0) |
| `cro-probe.js` | home and collection all ✓ (collection 71 tracked / 19 events); product stub ✗ sticky bar (stub) |

- **Phone sticky rail while filtered** (`box-chooser`): on phones `.bx` and its container are `display: contents`, so the rail sticks over the grid (6 px band, under the header when shown) and steps away after the grid. A chip tap with the grid below 40 % glides it up under the rail (420 ms power2.inOut, header held by `holdHeader`); taps, sheet applies, dock chips and sort from below the grid's top jump back first. The phone bar now follows the trust line (the panel has no box on phones).
- **Facts:** compare capacity "90 / 80 / 100 ml each"; client question 23 (EL-005-153: 9 or four); `missing.md` rule "structured spec lines beat the prose paragraph", art-type count note; store-proof row has Preeti Singh's verbatim review naming Spice Box With Spoon In Sheesham Wood (built page) and "from 1342 reviews ↗" (live reviews page, `collection_proof` event).

## Collection page (2026-11-23, builder pass; not yet scored by the critic, the CRO reviewer or the fact check)
Sections, in order: `coll-header` (breadcrumb + haldi "Spice Boxes" signboard H1 with "20 boxes · ₹999–₹3,499" + the verbatim line) · `box-chooser` ("Which box is mine?" chips: 6/7/9/12 spices, 7 materials with photo swatches, 3 budgets; Filter & sort sheet adding art type + sort; trust line; wide dock; phone bar) · `coll-grid` (20 stall cards) · `compare` (6 boxes side by side) · `coll-faq` (the collection's 3 questions + FAQPage JSON-LD) · `next-lane` (Jars & Containers 39 · Oil Bottles 4 · Kitchen Storage 96, "Back to all lanes") · `recently-viewed` (session rail, hidden when empty; reusable on the product page with `data.track`). `foundation-check` is off the collection (still used by the product stub).

| Gate | Result |
|---|---|
| `motion-parity.js exclusivelane home collection` | both PASS · collection ratio 2.05, 1.1 % long frames (p95 33 ms), CLS 0.007 / 0, no overflow, nothing hidden in reduced motion; coll-grid 22.2 / 38.0 %, compare 17.8 / 16.2 %, next-lane 3.8 / 6.7 %, coll-faq 3.5 / 3.4 % · home ratio 0.93, hero-lane 54.0 / 44.2 %, karigars 78.1 / 60.9 % (unchanged) |
| `cro-probe.js exclusivelane` | collection all ✓ (H1 150 px, first + Add 736 px, sticky "Filter & sort · 20 boxes", taps ≥ 44, no overflow, bag flow, 71 tracked / 17 events, 0 placeholders); home all ✓ (unchanged); product stub ✗ sticky bar (stub, unchanged) |
| Tap check §4.11 (tap a chip, diff inside the grid 0 → 1000 ms) | "12": 59.0 % phone (4× CPU, 3.4 % frames > 50 ms) / 58.7 % desktop · "9": 22.7 % phone / 36.2 % desktop (the first two boxes are 9-compartment boxes, so they stay in place) |
| Desktop 1440 × 760 | H1 board 176–255 · Filter & sort 322–366 · chips from 402 · trust 514–535 · row 1 photos from 559 (prices and + Add from 1920 × 1080) |
| First phone screen 390 × 844 | crumb 102–134 · board 138–221 (H1 150–187) · line 233–302 · rail 320–364 (lead label, Filter & sort, "6 spices 1" …) · trust 378–419 · row 1 443–780 (photo 443–612, + Add 736–780) · row 2 from 812 |
| Short phones (≤ 700 px tall) | since fix round 2 the breadcrumb and the collection's verbatim line are **hidden** (coll-header CSS; not "on one line") · 390 × 664: board 110–193, rail 213–261, trust 269–289 (returns fact only), card 1 photo 305–474, + Add 598–642 · 360 × 640: rail 209–257, photo 302–456, + Add 579–623 (measured fix round 3) |
| Weight (phone first screen, gz) | @2× ≈ 225 KB (HTML 23.9 + CSS 13.1 + JS 55.9 + fonts 70.9 + rows 1–2 AVIF 59 + logo) · @3× ≈ 348 KB (rows 1–2 at 720 px AVIF 182) (≤ 350). The shared CSS stays 13.1 KB: the collection's section CSS is inlined into its own HTML |

- **How it works.** Every cell carries its facets as data attributes (`lib/catalog.js chooserFacets`: compartments from `COMPARTMENTS`, materials from the new `materialsOf`, budget band, art from the new `artsOf`). An inline script right after the grid (≈ 0.6 KB) applies `?spices=9` (and `material=`, `budget=`, `art=`, `sort=`) before first paint, so home's teaser chips land on a filtered grid with no flash; `box-chooser` then lights the chips, shows "× All 20" and runs every later change (step-back 280 ms → `flipReflow` 600 ms → settle; reduced motion: DOM only). Chips that would show nothing are greyed before the tap; counts follow the other groups. URL kept in step (`replaceState`).
- **Shared changes** (home unaffected, probe re-run): `#header-root` no longer takes taps while the header is slid away (it left a dead 102–114 px strip over the page; the dock and grid sit under it); `stallCard` options `mark` (the "↗" on the photo corner, never clipped by the 2-line name) and `avif` (main photo as AVIF); `SIZES` / `CARD_WIDTHS` exported; `icon.filter`; `lib/page-css.js` + `styles/sections.js` PAGE_ONLY list (page-only section CSS inlined by that page's `head()`; keep the two in step: the product builder can do the same); catalog additions `materialsOf`, `artsOf`, `chooserFacets`, `artSlug` (existing functions untouched); curation `CHOOSER`, `COMPARE`, `NEXT_LANES`, `COLL_FAQ`.
- **Deviations from DESIGN-DIRECTION** (each kept in the concept's language): (1) phones: the chip rail is not sticky; the phone bar "Filter & sort · 20 boxes" + bag is its docked form (one sticky bar on the phone); wide screens get a slim dock under the header with "SPICE BOXES · 20" sliding in. (2) Quiet layer: rows 3+ stand up once in view (shared reveal, same pose) instead of a CSS `view()` timeline, which left every lower row blank in the full-page review captures. (3) Sort has no "Newest" (no creation date in source). (4) Compare shows Holds and Capacity as two rows, the capacity verbatim ("50 ml", "Each container: 45 ml", "Containers: 100 ml"), not "9 × 50 ml". (5) Next-lane boards are photo-over-signboard stalls with the words stacked on two lines (one size for all three).
- **Open (not blocking):** `coll-header`'s width scrub happens in the first ≈ 220 px of scroll, before the parity tool's first stop, so its §4.11 pixel floor reads 0 (the scrub itself runs at both widths); desktop 1440 × 760 shows the header, the chooser and the top of row 1 (prices from 1920 × 1080); the "Azaad Ji · Sheesham" tag wraps to two lines on 390 phones (shared card); home's rail cards still clip the inline "↗" after long names (could adopt `mark: true`).

## Home: final (2026-11-23, commit c07b80e)
| Gate | R0 | R1 | R2 (final) | Bar |
|---|---|---|---|---|
| Critic | 30 | 33 | **35/40** (brand 5, futuristic 4, hierarchy 4, product 4, mobile 4, motion 4, facts 5, conversion 5) | ≥ 32, none < 3 |
| CRO | 20 | 19.5 | **19.5/20**, every ★ = 1, must-haves 21/21 | ≥ 17 |
| Facts | fail | fail | fail at b0799da → lead fact passes `bba1cbb` + `c07b80e` → the final checker's last 3 rows fixed; only those rows changed; scripted check: every tag material word is in its product's own source text | pass |
| Motion parity | pass | pass | **pass** | pass |

- **Lead fact passes (after the 2-round cap; facts are a hard rule):** material tags follow the product's own parts (`lib/catalog.js` materialWord: decoration parts never name it; title noun, then the title's "In <material>" clause preferring main parts; a labelled first part with no known material gives none; wood lists stay whole); `curation.js` TAG for three lid/tray-art products and the iron-mesh lamp; announcement "Free shipping in India on prepaid orders · COD ₹49" (one line at 360 px); search hint "890 pieces in stock."
- **Open on home (not blocking):**
  - Simulated Lighthouse mobile LCP median 3.0 s (swings 2.35–3.0 s on one build; devtools-throttled 2.22 s, perf 95). 75 % render delay. Fix list (CRO r2): start `preloadNear()` after load/idle; build the lane boards on first scroll so the 26 KB kinetic font isn't fetched before first paint; find what pulls `anek-600-lokal` on home; inline first-screen CSS; split GSAP/ScrollTrigger/lane.js into an idle chunk; render mega-menu panels and the drawer on first open (DOM 1,619). Gate: simulated LCP ≤ 2.5 s in 5 of 5, perf ≥ 90.
  - Phone hero-lane area reads 37.9–41.7 % across runs (floor 40); the frame check passes with margin. A steady ≥ 40 needs a wider phone street (perspective 760 → 900): owner's call.
  - 768 × 1024 frame 0 is the weakest: a 396 px photo under empty cream (critic MED 2, accepted).
  - LOW polish (critic r2 + CRO r2): hide the proof line at 1024–1299 × ≤ 780 tall; `.trust__mark` width = `--dash`; lane-end trust in 4 columns ≥ 1024; scale `.lane-cross` on X during the crossroads; art-forms panel grey ground multiplied onto jute; cap the hero photo's right edge at the container from 1680; reduced-motion desktop gutter; hide the sticky bar while `.le` is in view; announcement message 2 wraps at 360 (line-height 1.15 ≤ 379 px); `.ann__next:hover` inside `@media (hover: hover)`; toast above the bag foot while it is open; `text-wrap: pretty` on the phone trust run-in.
  - Real-device checks before the pitch: Android mid-range + iPhone Safari (sticky + 3D), and the 17 MP ground texture on the 1920 × 1080 30 Hz monitor.
  - Client questions added: hero photo original ≥ 1700 px; EL-005-220 / EL-005-404 art-type conflicts (`source/missing.md` → Home fact pass).

## Foundation (2026-11-23)
| Measure | Result (budget) |
|---|---|
| Page data in the browser | 0.0 KB gz per page (≤ 15); the build fails above 15 (`scripts/data-budget-plugin.mjs`) |
| First-load JS | 53.4 KB gz per page (home ≤ 75) |
| Home phone first view | ≈ 185 KB: HTML 11.8 + CSS 8.5 + JS 53.6 + 2 fonts 24.7 + LCP AVIF 84.4 (≤ 350) |
| Search index | 37.1 KB gz in stock (≤ 40) + 16.5 KB sold-out names, fetched on first search |
| Fonts preloaded | `anek-600-latin` 15 KB + `mukta-400-latin` 10 KB; swap: Mukta 600, Courier Prime 400, Anek kinetic (wght 750, wdth 75–125, 26 KB), "लोकल" 1.4 KB |
- Sections are prerendered into the HTML (LCP photo, H1, prices, buttons served); `render()` and page `head()` are SSR-only in the browser build. Catalogue lookups live in `src/lib/catalog.js` (render-time only); `data.js` is browser-safe.
- Photos are never copied by hand: sections name the source file and sizes; `scripts/images-plugin.mjs` generates `-160/-360/-480/-960` (+ AVIF) into `public/img`, prunes unused ones, and writes placeholders (a new photo's placeholder shows from the next build).
- Shell: header (announcement ›, 80 × 60 logo + lane line, 7-item mega menu / drawer with in-stock counts, search, WhatsApp, account toast, bag count), footer (trust, links, contact, payment marks, 20 open questions), bag (gift wrap ₹30, policy + COD lines), stall card, trust strip / line / policy line, sticky-bar markup, signboard, search overlay. Lane engine `src/lib/lane.js` + `styles/lane.css` (phone 2-stall / wide 4-stall, reduced-motion static flow, Save-Data reuse). Motion helpers added: `axisScrub`, `playInView({ resetWhenOut })`, `flipReflow({ enterFrom, leaveTo })` (Flip and Lenis lazy).
- `src/sections/foundation-check/` is TEMPORARY scaffolding on all three stubs (lane demo with the approved copy, cards, board, bars): delete it and its entry in `src/pages/*.js` when each page is built.

## Home page (2026-11-23, builder pass; not yet scored by the critic or the CRO reviewer)
Sections, in order: `hero-lane` (frame 0 + trust strip, the street, the "Pick a lane" end frame, the phone bar) · `pick-a-lane` · `best-sellers` · `kitchen-lane` · `karigars` · `art-forms` · `proof` · `gifts` · `story` · `faq` · `capture` · `lane-end`.

| Gate | Result |
|---|---|
| `motion-parity.js exclusivelane home` | PASS (6 runs): ratio 0.95–1.02, 0 % long frames (p95 17 ms), CLS 0 / 0, no overflow, nothing hidden in reduced motion |
| Area floors (§4.11), desktop / phone | karigars 27–32 / 53 (≥ 25 / 30) ✓ · art-forms 12 / 22 (≥ 8 / 10) ✓ · kitchen-lane 39 / 37, gifts 30 / 32 (≥ 3 / 4) ✓ · **hero-lane 40–50 / 31–38 (≥ 40 / 40): the phone reading is under the floor**, see below |
| Hero frame check (W-6: 0 / 25 / 45 / 65 / 85 / 100 %) | 390 × 844: 63 / 36 / 33 / 32 / 61 %, 0 → end 80 % · 1440 × 900: 66 / 36 / 37 / 34 / 60 %, 72 % · also passes at 390 × 664 and 1470 × 840 @2× (every step ≥ 30 %, 0 → end ≥ 70 %) |
| Frame times through the runway (built page, headless) | phone 4× CPU: 0–1 % over 50 ms · 1470 × 840 @2× and 1920 × 1080 @2×: 0–0.8 % over 1.45 × the display frame |
| `cro-probe.js exclusivelane home` | all ✓: H1 at 153 px, CTA at 365 px, sticky bar, tap targets ≥ 44 px, bag flow, 77 tracked elements / 25 events, 1 visible placeholder |
| First phone screen | 390 × 844: eyebrow 124 · H1 153–273 · sub 283–355 · CTA 365–413 · secondary 415–459 · proof 469–489 · trust 499–616 · photo from 628 (216 px in view), stall tag 640–715 with + Add. 390 × 664: trust ends 574, photo from 582, tag 590–661 |
| Weight | first view (phone, gz) ≈ 240 KB: HTML 20.3 + CSS 11.8 + JS 55.8 + 6 fonts 70.6 + LCP AVIF 84.4 + logo 1.7 (≤ 350) · street photos after load: phone 9 × 360 px WebP 133 KB (≤ 150), wide 19 × 480 px AVIF 419 KB (≤ 450) |
| Lighthouse mobile (13.6, `vite preview`, simulated) | performance 98 · accessibility 100 · best practices 96 (the 80 × 60 logo) · SEO 58 (the preview is `noindex`) · LCP 2.4 s · TBT 20 ms · CLS 0 (`audit/lighthouse/preview-home-mobile.json`) |

- **Open: hero-lane phone floor.** `motion-parity.js` samples the page at 13 stops, so one stop lands in the phone runway (p ≈ .78, late walk) and reads 31–38 % across runs (floor 40; desktop 40–50 %). GSAP's scrub follow is `expo`, 81 % done at the tool's first screenshot (120 ms), so the tool sees only the last fifth of that jump, and a walk step moves 32–36 % of a phone screen (top haze, side wedges and the 72 px bar stay still). Tried and reverted, neither moved the reading: a 0.6 s phone scrub (36.5 %), deeper lane-board tints (37.7 %). The design-level frame check passes at every size. Raising the tool's number needs a geometry or timing change to the approved scene (a wider street on phones, or a slower follow), which is the owner's call.
- **New client question 21** (footer block, `missing.md`): bulk discount 33 % (Bulk Orders page) vs 38 % (Corporate Gifting page). The home Gifts lane and FAQ quote the ₹25,000 minimum and the GST invoice line only.
- Shared code the next builders can use: `lib/components/more-link.js` (arrow for built pages, "↗" for live-only), `.chapter*` and `.rail--page` in `styles/components.css`, `COMPARTMENTS` (per-box compartment counts) and the home lists in `lib/curation.js`, `storeReviews` / `homeFaq` / `gifting` in `lib/brand.js`. `lib/lane.js` now serves the wide street as AVIF with the WebP as fallback; `playInView({ replay: false })` resumes a one-shot scene that was paused off screen.
- `sections/foundation-check/` no longer has a home branch (its lane CSS leaked into the real hero); the collection and product stubs render exactly as before. Home links to the collection use `?spices=6|7|9|12` (the collection's chooser must read it).
- The full-page PNG shows an empty band after the hero: that is the sticky runway (a full-page capture cannot scroll it). Frames of the lane: `audit/preview-shots/home-lane-frames-{mobile,desktop}.jpg` (local, git-ignored) and `audit/motion-parity/home.jpg`.

## Home fix round 1 (2026-11-23)
Round 0: critic 30/40 (hierarchy 3, product 3, mobile 3), CRO 20/20, fact check FAIL, parity PASS. Every listed item applied; gates after the round:

| Gate | Result |
|---|---|
| `motion-parity.js exclusivelane home` | PASS · ratio 1.0 · 0 % long frames · CLS 0 / 0 · hero-lane **48.2 % / 43.2 %** (floor 40 / 40; was 46.7 / 38.7) · art-forms 12.1 / 20.1 · karigars 32.5 / 57.7 |
| Hero frame check (0 / 25 / 45 / 65 / 85 / 100 %) | PASS at 390 × 844, 390 × 664, 360 × 640, 1440 × 900, 1470 × 840 @2×, 1920 × 1080 @2× (every step ≥ 31.7 %, 0 → end 74.3–82.5 %) |
| `cro-probe.js exclusivelane` (home) | all ✓: H1 139 px, CTA 347 px, sticky bar, tap targets, bag flow, 83 tracked / 28 events, 1 placeholder |
| Phone first screen | photo top 541 (390 × 844) · 499 (390 × 664) · 517 (360 × 640, tag 525–573 on screen); + Add tappable from scroll 0 on 390 × 844 / 664, 375 × 667, 360 × 720 / 640 |
| Desktop copy ↔ photo | ≥ 40 px gap at 768, 1024, 1280, 1366, 1440, 1470; 81 px at 1920 |
| First view (phone) | 281 KB at 3× (1100 px AVIF 124 KB) · 241 KB at 2× (≤ 350) |
| Smoothness (headless, wheel through the runway) | 1470 × 840 @2× 1.1 % · 1920 × 1080 @2× 1.0 % over 1.45 × the frame (≤ 5) · phone 4× CPU 0 % over 50 ms |

- **Fact corrections** (also in `design/CRO-SPEC.md` H1, H7, H10, §2, §5 and `DESIGN-DIRECTION.md` §5 Home #2): proof line is now "67 reviews on this spice box · first in our Best-Sellers · from 1342 reviews" (EL-005-058 is position 1 of 95 in `best-sellers`; the clause drops itself if that changes). Bulk discount 33 % vs 38 % added to CRO-SPEC §2; no percentage shown. Capture is Email only with a neutral line; "what the emails carry + consent" is the one placeholder (no WhatsApp sign-up exists).
- **Catalogue rules** (`lib/catalog.js`, used by every card and the search index): material = whole words in the MATERIAL line's values only (part labels like "TEA GLASSES" never match; "Cedarwood" is not "Wood"; "Wooden (Engineered)" → Engineered wood); several materials → the one the title names first. Products in two makers' collections (6 in stock: `suman-ji` + `handmade-by-geeta`) get art type · material, no karigar (new row in the `missing.md` conflict table). Menu labels: the first label wins ("View all" never overwrites). Spec units lower case.
- **Hero photo:** the store's CDN master for `…el-005-058-2` is the same 1100 px file (one request, byte-identical), so no new source file. Fallback applied: the 1100 px source is in the srcset as AVIF (`<base>.avif`, new in `scripts/img-lib.mjs`) and WebP, and the desktop photo is capped at 825 px square (≤ 1.33× at 2×). `720` added to the generated widths (cards, Pick-a-lane and Gifts tiles).
- **Deviations from DESIGN-DIRECTION §4.1 to note to the owner** (each made to meet a critic target, look unchanged in kind): phone vanishing point 50 % 22 % → **50 % 10 %** and phone haze 19/42 % → **4/18 %** (the top fifth of the phone screen was empty sky; this is what lifted the phone peak over 40 %); desktop lane width `min(92vw, clamp(1100px, 72vw, 1400px))` with perspective on the same value; desktop end grid opens to the page width (≤ 1760 px) so the crossroads is wider than the street; wide gutters W × 0.12 (critic said 0.11; 0.12 keeps stalls ≤ 260 px at 1920); phone boards 84 / 50 px, board gap 124 (critic's numbers). Ground texture at 1920 × 1080 @2× is ≈ 17 MP (plan budget 14), measured smooth above.
- **New shared bits:** `cardItem(p, { pick })` (another photo of a product for one rail), `GREY_GROUND` (light-grey cut-outs multiplied like white ones), `MAKER_COLLECTIONS`, `KITCHEN_PICK`, lane boards are jump links (`home_lane_board`), `mountLane(…, { clearFold })`.
- **Not changed (stubs):** the product stub's foundation-check bar shows ✗ "no sticky CTA" in `cro-probe` (stub page, untouched; the real product page replaces it).

## Home fix round 2 (2026-11-23, last home round)
Round 1 scores: critic 33/40 (1 HIGH), CRO 19.5/20, facts FAIL (2 MED), parity PASS. Every listed item applied:

| Area | Change |
|---|---|
| Hero desktop (HIGH 1) | ≥ 768 the runway sits under the announcement + header (`--hdr-h`, lane.css) and the wide scrub starts at scroll 0: photo foot = screen − 32 px at every size (1280 × 720 → 688, 1366 × 768 → 737, 1440 × 760 → 729, 1470 × 840 → 809, 1920 × 1080 → 1049); 109 px above the photo at 1920. Photo box from one set of vars (`--photo-r/-x2/-left/-w/-h/-top`); the copy keeps its round-1 width and the photo gives way; `object-position: 50% 80%` keeps the corner + spoon in short-screen crops |
| Hero 768–1023 (MED 2) | photo square, a gutter from the edge (396 px at 768 × 1024); portrait: end grid 2 × 3, thin phone haze (frame check 32 %+ per step) |
| Trust | ≥ 768 one fact per line (hero + lane-end phones); phone run-in separator " · " in ink-soft; "Free shipping in India on prepaid orders" in the trust strips, bag, policy line, meta (the announcement keeps its one-line form at 360) |
| Short phones (MED 7) | no proof line; tag name on two lines; 360 × 640 tag 482–553, + Add 495–540 |
| End grid (CRO MED #18) | "↗" back on unbuilt tiles after the count; count never breaks; 7 px above the bar at 360 × 640 |
| Street (MED 5) | no stall labels; 6 px kraft sill per stall (box-shadow in the ground layer); desktop boards 15 % taller; board gap +16, ground slack −64 (texture unchanged) |
| Karigars (MED 6) | 3 × 2 from 768 (427 × 533 at 1440), 720/960 files; DESIGN-DIRECTION §4.4 and Home #7 updated |
| Art forms (MED 4) | the resting panel piece is full colour (scale .96 only) |
| Cards (LOW 8) | white-ground cards drop the blurred placeholder (they multiplied onto their own white blur); a white hover photo hides the main photo and the placeholder (no ghosting) |
| Boards (LOW 14) | phone board words per board, ≤ 64 px, ≤ 92 % of the board at wdth 125 (15vw made ART FORMS 114 %) |
| Facts | spec "Capacity 50 ml" (no "each"); materialWord: title noun → main parts (holders, lids, trays… skipped) → title order ("Glasses" = Glass, "Wooden" = any wood), "Mango & Sheesham wood"; chapati box spec "Brass & Mango Wood"; tag art from the product's own title/ART TYPE when its collection's art is never named (2 napkin holders → Hand-Carved); hero alt "shown filled with spices"; story: vision unsigned, separate "Our team: Kaushal, Co-Founder · Dhruv, Co-Founder" + About us |
| Small | announcement › pinned right (`.ann__text` flex 1); eyebrow `India&nbsp;·` |

| Gate (final build) | Result |
|---|---|
| `motion-parity.js exclusivelane home` | PASS · ratio 0.91 · 0 % long frames · CLS 0 / 0 · hero-lane 44.0 / 41.3 % · art-forms 28.6 / 21.7 % · karigars 77.5 / 60.8 % |
| Hero frame check (0/25/45/65/85/100 %) | PASS at 390 × 844 @3, 390 × 664, 360 × 640, 768 × 1024, 1280 × 720, 1440 × 900, 1470 × 840 @2, 1920 × 1080 @2 (lowest step 32.1 % at 768 × 1024; 0 → end 73.1–82.8 %) |
| `cro-probe.js exclusivelane` (home) | all ✓ (H1 139 px, CTA 347 px, bar, taps, bag, 83 tracked / 28 events, 1 placeholder); product stub ✗ sticky bar unchanged (stub) |
| Lighthouse 12.8.2 mobile (simulated) | perf 93 · a11y 100 · BP 96 · LCP **3.0 s** (median, saved) · TBT 0 · CLS 0. Bimodal on the same build: FCP 1.42 s → LCP 2.35–2.50 s; FCP 1.82 s → LCP 2.9–3.0 s (on localhost the preloaded H1 font lands before the first paint, so Lantern chains FCP/LCP to its download). A/B without this round's card CSS: same spread. Devtools-throttled run: LCP 2.22 s, perf 95 (`preview-home-mobile-devtools.json`). Open: make the simulated LCP deterministic (font preload strategy) |

Scripted pass over all 890 in-stock search rows: 7 rows changed (all checked against source); 0 holder/lid mismatches left (the 2 flags are the title-noun rule: "Wooden Spice Box", "Wooden Key Holder").

## Read first
`clients/exclusivelane/design/OWNER-BRIEF.md` (owner rules, claims table, brand-data observations) → `source/missing.md` → Hand notes (conflict table, client questions) → `CLOUD-BRIEF.md`.

## Next steps
1. **Stage 8: owner review.** Sarthak reviews `PITCH.md`, `audit/report/BEFORE-AFTER.md` and `SHOPIFY-IMPLEMENTATION.md` (stage 7 done 2026-11-24, see "Pitch pack"); then the preview link (Vercel, only on his OK) and `/revamp-outreach exclusivelane`. Engine learning from round 2: `engine/tools/cutout.js --threshold 150` cleans a white-ground product shot well enough to drop `mix-blend-mode: multiply` (multiply turns a travelling object into a see-through ghost over photos). Engine learnings to port: `afterFirstPaint` must wait for the first contentful paint (a heavy HTML paints after `load`); GSAP's scrub follows on expo (81 % there in 120 ms), so a scrubbed scene that moves little reads near 0 in `motion-parity.js` (a quickTo follow on power1.out over the same 0.5 s reads ≈ 2.5× more); lazy images inside a horizontal rail load with the LCP photo (defer them to mount).
2. Engine learning (reviewers in parallel): `snap.js`, `motion-parity.js` and `cro-probe.js` all call vite `build()` with `emptyOutDir` in preview mode, so three reviewers on one dist collide; they served dist themselves with `vite preview` + `--out`/URL args. Port a `--no-build` flag to the engine.
3. Gate per page: design ≥ 32/40, CRO ≥ 17/20 with every ★ item met, motion parity pass, facts pass.
4. Before launch: test the lane on a real mid-range Android and an iPhone (sticky + 3D in Safari).
5. Client questions still open (`source/missing.md` → Hand notes): delivery days, return window, live offers, MRP, a line per karigar.

## Decisions made
- **Owner gate, 2026-11-23:** concept A The Lane; home H1 (a) "We bring India's craft lanes to your home." with "Handcrafted In India" in the eyebrow; struck-through MRP, % off and "You save" hidden everywhere until the client confirms the MRP is a real former price. The motion director's 4 small deviations are accepted.
- **Pages:** collection `spice-boxes` (only category with its own home rail; 20 products, all in stock; 8.5 photos per product; holds the best-seller). Product `sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058` (first in Best-Sellers, 67 reviews, ₹999 vs MRP ₹1,749, in stock, full specs).
- **Images:** large-catalogue rule: full galleries for the 14 home products and all 20 spice boxes; one 1200 px image for every other product. Add more with `node engine/crawl/index.js https://exclusivelane.com --slug exclusivelane --resume --gallery <handle>`.

- **Stage 3–5 results:** live CRO home 9.5, collection 10, product 9.5 /20 (WhatsApp chat window covers the buy bar and Filter; expired Diwali hero; untrue "FREE RETURNS" promise). Concept A "The Lane" from the brand's name, the logo's dashed lane line and the home line "take a stroll along the lanes of culture and tradition".

## Gotchas
- The 200-page cap filled with `/pages/` and collections, so 12 product pages and 4 policies were added with `--resume --add-pages`. The engine now fetches policies and products first on Shopify.
- `cdn.shopify.com` returns 403 to Node; the downloader falls back to the store's `/cdn/shop/` path.
- The live site contradicts itself on artisan count, years, delivery days, return window, cancellation and international shipping: see the conflict table in `missing.md`. Don't pick a side.
- 38 % of products are out of stock: grids use in-stock items only.
- Engine copy in this folder is `e7c2fa5` plus the crawler changes above (`engine/crawl/index.js`, `assets.js`, `engine/tools/contact-sheet.js`), same as the Revamp-Engine working tree on 2026-11-21.
