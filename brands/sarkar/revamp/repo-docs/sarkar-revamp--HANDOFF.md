# Handoff — Sarkar Revamp

_Last updated: 2026-11-26 (PM sell-path pass, home + collection, PM accepted after 3 fix rounds). Older notes below are history._

## UPDATE 2026-11-26: PM sell-path pass, PM accepted
| Measure (phone, sell-probe) | Before | After |
|---|---|---|
| Home: first product with a price | 3.0 screens (behind a scroll-locked film) | 0.5 (all four parfums on screen 1) |
| Home: 4th different product | 3.3 screens | 0.8 |
| Home: scroll held | 2.5 screens | 0 |
| Home: longest stretch with nothing to buy | 3.5 screens | 1.0 |
| Shop All: first parfum card | 2.2 screens | 0.7 (card top 417 px) |
| Shop All: products in the first 3 screens | 5 | 9 (live 12: full cards kept on purpose) |
| Lighthouse mobile home / Shop All / Orion (one laptop, median of 3) | — | 96 / 94 / 94 |

- The One & Only now plays on "Tap to play" (about 9 s) and never holds the scroll. Shop All opens on The Four with the filter bar; Make a Move sits lower, opening on The King's Move. The finder result fits its box (nothing jumps). Filters never leave an empty block. The header, filter bar and The Four are prerendered.
- Plan and brief: `clients/sarkar/design/SELL-PLAN.md`, `design/PM-PASS-BRIEF.md`. Critic home 32 (target 33; not re-scored after the last fixes), collection 32. Motion parity PASS, facts pass. This folder predates the conversion layer (no CRO score; gaps listed in the plan's openQuestions).
- Orion measures 94 / 2.9 s on this laptop both before and after the pass (the 97 / 2.0 s from 27 Oct was a cloud run).
- **Re-crawled 2026-11-26 (night)**, report in `clients/sarkar/source/RECRAWL-2026-11-26.md`; the old crawl is in `source-2026-10-26/`. The preview now shows the live prices and review counts: Throne ₹1,999 / ~~2,499~~ (877 reviews), Regal and Noble ₹1,199 / ~~1,499~~, Orion ₹1,199 / ~~1,499~~ (1,186 reviews), Legacy Set and gift sets ₹1,599 / ~~1,999~~; duos unchanged. **These are Black Friday sale prices**, so re-crawl after the sale. Policy lines are unchanged; Orion's review list was rebuilt from the live widget.
- **New on live, not on our pages:** Gambit (₹2,399), Crest (₹1,199) and the duo The Alter Ego (₹3,599). The live home puts them about 1.4 screens down, under a full-screen Black Friday film. Whether they belong on our home page is a PM decision.
- Design papers (SELL-PLAN, DESIGN-DIRECTION, research, audit/report) still quote the 26 Oct prices as history.
- **Next round (in openQuestions):** inline the two small stylesheets on Shop All (LCP 2.52 → under 2.5 s); a shorter collection card; a trial path on the product page.
- **Deployed preview:** `sarkar-revamp-preview.vercel.app` has had the PM-pass build since 2026-11-26, still with the October prices. Sarthak chose to wait for the Black Friday sale to end. Then re-crawl, update the prices and redeploy.
- **New launch, approved 2026-11-27, to build after the sale:**
  - a "Just arrived" row under The Four on home (about 0.9 screen);
  - Gambit, Crest and The Alter Ego added to Shop All (15 products);
  - The Alter Ego priced from `products.json` on build day, and the ₹3,599 vs ₹3,999 mismatch goes to the founder.
  - Brief: the addendum at the end of `design/PM-PASS-BRIEF.md`. Step 0 is fetching the three product pages and photos.
- **Next for Sarkar, after Black Friday, in one pass:**
  1. re-crawl the prices;
  2. build the launch row and the Shop All additions;
  3. critic, fact-check, PM accept;
  4. redeploy `sarkar-revamp-preview`.

## Where we are
**Stages 0–7 done; stage 8 Runs C and D done (cloud, 2026-10-27).** All three pages pass: home 33, collection 32, product 34 /40, facts pass. Next: Sarthak reviews the preview and pitch; open items below.

| Stage | State |
|---|---|
| 0 Intake (folder, repo, engine copy) | ✅ |
| 1 Crawl + live baseline | ✅ 44 pages, 81 products (12 real), 196 images; Lighthouse home mobile 41 |
| 2 Scaffold (pick pages, new-client) | ✅ collection `shop-all`, product `orion` |
| 3–5 Audit, research, direction + motion plan | ✅ local: **One Man. Every Piece.** |
| Owner gate: approve direction | ✅ approved 2026-10-26 |
| 6 Build loop | ✅ cloud Run B: home 31, collection 32 (ship-ready), product 30 /40; facts pass on all three |
| 7 Pitch pack | ✅ `PITCH.md`, `SHOPIFY-IMPLEMENTATION.md`, `audit/report/BEFORE-AFTER.md`, `audit/after/`, `audit/lighthouse/preview-*.json` |
| 8 Owner review + refine | 🔄 Run C fix round done (C1–C6); owner review next |
| 9 Feed learnings back to Revamp-Engine | |

## Run B results (2026-10-26)
| Page | r0 | r1 | r2 | Facts | Ship-ready |
|---|---|---|---|---|---|
| home | 29 | 30 | **31** | pass ×3 | no (1 short) |
| collection (`shop-all`) | 30 | 30 | **32** | pass ×3 | yes |
| product (`orion`) | 30 (facts fail) | 30 (facts fail) | **30** | pass | no |

Lighthouse preview vs live (mobile perf): home 41→73, collection 74→84, product 66→72; desktop 98/100/98. Mobile LCP 3.5–4.8 s (target 2.5 s): Google Fonts render-blocking + JS-rendered sections + small Orion cut-out. SEO 58 is the deliberate noindex.

## Run D results (2026-10-27, collection polish + one product fix)
| Step | What | Commit |
|---|---|---|
| D1 | Make a Move result is a full-scale reveal (kings 340 px at 1440, 253 px at 390; name at h2 size; price + ATC on screen) | `2e15265` |
| D2 | Arrows route around bottles and labels (12 pairs × 4 widths, 0 intersections) | `c74889c` |
| D3 | Phone: result card above the board, board anchored under the thumb; desktop: no empty card during autoplay | `ae2c0ab` |
| D4 | Collection H1 on the §2 display scale (40 px phone) | `4b8fc42` |
| D5 | Orion phone: price + ATC on the first screen (390, 360, 375) | `1b143c6` |
| D6 | Collection r1 31 → fix → **r2 32/40**, facts pass ×2; product confirm **34/40**, facts pass | `60bb7d1` |

D6 notes: the collection fix round rebuilt the board header (ebony band, one-line "Shop all" H1, The King's Move played on load), removed the picked-state ghost, tightened gaps, made Throne's button ebony. Its r2 HIGH findings were collisions it introduced; after scoring (not re-scored, cap) the new "Make your move" closing band was removed (not in §5; covered two bottles at 390) and the H1 was moved off the board's edge.

Spec deviations to confirm (owner): D2 first king's slide (≤10 % away from the arrow, was ~18 % toward its partner); D3 dropped the reveal's clip-open and title word-rise so the card is never blank; D5 phone buy panel puts service lines after the piece switch (and DOM/tab order differs from the visual order); D6 collection board header now plays a move itself and the H1 reads "Shop all" (eyebrow "SARKAR PARFUMS") instead of "Shop all SARKAR parfums".

Lighthouse (mobile, median of 3): home 95 (LCP 2.4 s, Run C), collection 98 (2.0 s), product 97 (2.0 s; one run 2.9 s); desktop 100 ×3.

## Run C results (2026-10-27, critics scored against library/benchmarks/kk/)
| Page | C-r1 | C-r2 | Facts | Ship-ready |
|---|---|---|---|---|
| home | **33** | — | pass | yes |
| product (`orion`) | **32** (mobile 3) | — | pass | yes |
| collection (`shop-all`) | **31** (futuristic 3, hierarchy 3) | 28, fix round **reverted** | fail → pass after alt-text fix | no (1 short) |

Collection: the round-1 fact check asked to replace the summed review counts; the fix round swapped them for a 5-star share (hides Regal's 27 % 1-star share, against §6) and scored 28, so it was reverted to the C4 state. Only the fact fix was kept (no colour words in alt text); final fact check pass. The 31 was scored before that alt-text change (invisible).

Lighthouse preview (mobile, median of 3): perf home 95, collection 99, product 97; LCP 2.4 / 2.1 / 2.5 s (ranges 2.3–2.6, 2.0–2.1, 2.3–2.7); desktop 100 ×3. SEO 58 = deliberate noindex.

Spec deviations to confirm (owner): desktop hero track 400vh → 360vh and the bottle travel eased `power3.inOut` instead of `expo.out` (C1); Hanken preload skipped on product (no Hanken in its first screen; C5); DESIGN-DIRECTION §4.1 text still describes the 1×4 desktop strip with snap.

## Next steps (stage 8, open issues from the last critic rounds)
> **v1** (tag) = all pages pass after Run D. **v1.1** (tag, 2026-10-27, local) fixed: one chess mapping sitewide (Throne a1, Regal b1, Noble a2, Orion b2), uppercase Orion eyebrows, Rank by Rank phone fit + no dead gap, desktop persona colour field, Orion form before the piece switch (tab order). Owner-approved as-built changes are listed at the end of DESIGN-DIRECTION.md. Still open below, minus the struck items.
1. **Collection (32):** ~~chess coordinates contradict~~ (fixed v1.1); the move now appears in both the header and the builder (signature shown twice); header kings are hidden until JS (CSS fallback shows them after 3.5 s); phone filter rail hides Citrus/Fresh off-screen; pitch-notes chip and ①② markers make the hero look annotated.
2. **Product (34):** ~~bottle cut on phones, navy gap, lowercase eyebrow~~ (fixed v1.1); occasion line sits below ATC on phones (approved).
3. **Home (33):** ~~desktop colour field~~ (fixed v1.1); bare board at p=0 on phones; dark squares grey between seats on phones.
4. Pitch-notes drawer lists all six notes on every page ("each number matches a marker on the page" is only true sitewide).
5. Orion cut-out resolution is capped by the 1000 px source files (see Gotchas).
6. Send `PITCH.md` + preview link to Sarthak for the founder call.

## Decisions made
- **Concept approved:** One Man. Every Piece. Bhuvan Bam takes each board square as that scent's persona (`{piece}-3.webp`) and hands the king to the board; "The One & Only." lands, then the board folds into The Four. Headline "Power isn't inherited. It's built."; all 4 seats in full (260svh, skip link); no press quotes on the site; founder IDENTITY text as a words-only band; prices mirror the live site.
- Repo on **Sarthak-artilect**, never AIPRENEURS07 (Sarthak, 2026-10-26; reversed an earlier move). The copy at AIPRENEURS07 (same name) is stale; don't use it. Recreated `Sarthak-artilect/sarkar-revamp` with the full history.
- Build loop and pitch (stages 6–7) run in the cloud on Sarthak's credits, never locally.
- Collection `shop-all`: the main nav entry, with the 12 real products and none of the 65 pack-of-N combos. Product `orion`: the most reviews (967) and the lowest 1-star share.
- Concept hinge found in the data: **chess** (chess-piece bottles; duo names The King's Move, The Endgame, ...).

## Gotchas
- Image numbering (verified): Orion 3 = Bhuvan Bam, 5 = notes, 7 = car; Throne/Regal/Noble 3 = Bhuvan Bam, 4 = notes. Images claim "formulated in France/Spain", IFRA and cruelty-free; none of these are site text until the client confirms.
- Motion risks: the JS budget needs Lenis on desktop only plus a trimmed products.json; the board needs 4 bottle cut-outs (background removal only).
- Subagents can be blocked from writing report files; save their returned content in the main session.
- `products.json` bodies are empty; notes and claims are only in `content/products__*.md`.
- `missing.md` "no About page" is a false positive: `/pages/know-sarkar` is the story.
- zsh doesn't word-split `set -- $var`; loop with `${spec%%:*}` instead.
