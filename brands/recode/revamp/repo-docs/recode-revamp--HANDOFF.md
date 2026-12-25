# Handoff — Recode Studios Revamp

_Last updated: 2026-11-26 (PM sell-path pass committed: 5c2fcb0). The 2026-11-16 notes below are still true except where this block says otherwise._

## UPDATE 2026-11-26: PM sell-path pass (home + collection), PM accepted
| Measure (phone, sell-probe) | Before | After |
|---|---|---|
| Home: scroll held by the hero | 3 screens | 0 |
| Home: products in the first 3 screens | 1 | 10 |
| Home: 4th different product | 7.2 screens | 1.2 |
| Home: buy button on screen 1 | none | "Add Sunday · ₹299" |
| Collection: longest stretch with nothing to buy | 2.5 screens | 0.5 |
| Lighthouse mobile home / collection | 99 / 87 | 95 / 87 (home desktop 100) |

- Plan and brief: `clients/recode/design/SELL-PLAN.md`, `design/PM-PASS-BRIEF.md`. Critic 33 / 32, CRO 17.5 / 17.5, motion-parity PASS, facts pass.
- Seven Swipes is now a timed play (~2 s, once on load), not scroll-driven. PITCH.md, BEFORE-AFTER.md and `audit/after/` home + collection shots updated.
- **Open for the owner:** which lipstick the ads show (product page `?variant=` links already preselect a shade); press logos and the rating widget (still placeholders).
- **Not done:** the live preview (`recode-revamp-preview.vercel.app`) still shows the old build; redeploy only on Sarthak's yes.

## Where we are
**Stages 0–7 done.** Build loop passed (home 32, collection 32, product 33 / 40; facts + parity pass). Pitch pack written 2026-11-16. Next: **stage 8 owner review** (Sarthak reviews PITCH.md + preview, then the founder pitch).

| Stage | State |
|---|---|
| 0 Intake (folder, repo, engine copy) | ✅ |
| 1 Crawl + live baseline | ✅ 109 pages, 322 products, 2,237 images, nav 33/17 links; Lighthouse mobile 11 / desktop 48 |
| 2 Scaffold (pick pages, new-client) | ✅ collection `best-lipsticks`, product `recode-velvet-vibes-lip-crayon-1-5-g`; build + snap pass |
| 3 Audit | ✅ `audit/report/home.md` (H-1…15), `collection.md` (C-1…9), `product.md` (P-1…10). `SUMMARY.md` NOT written (harness blocked the subagent; waiting on Sarthak's OK) |
| 4 Research | ✅ `research/beauty-cosmetics-references.md`: 11 Awwwards-verified refs, live-checked at 390 px, leaders table, 12-pattern fit table |
| 5 Direction + motion plan | ✅ direction written: A Seven Swipes (recommended), B Decoded, C Say It in Shade; rubric rows 1–2. Sarthak chose **A Seven Swipes**, shipping ₹499 prepaid / ₹1,000 all, clean first screen, no SUMMARY.md (recorded at top of DESIGN-DIRECTION.md). Motion plan written (§3–4, 10 moments, no canvas/WebGL; Martian Mono dropped; shipping rule applied). Owner **approved** 2026-11-15 (locked). Crayon cut-outs prepared (direction appendix) |
| Owner gate: approve direction | ✅ 2026-11-15 |
| 6 Build loop | ✅ home 32, collection 32, product 33 / 40; facts pass; mobile parity pass; home JS 82 KB gz (commits 17b6dbb, a364f22, 14b3af0) |
| 7 Pitch pack | ✅ 2026-11-16: `audit/lighthouse/preview-{home,collection,product}-{mobile,desktop}.{json,html}` + live collection/product reports; `audit/report/BEFORE-AFTER.md` (mobile 11→99 home, 24→87 collection, 30→93 product after self-hosting fonts); `audit/after/*.png` (9 shots) + `audit/before/product-velvet-vibes-*.png`; `PITCH.md`; `SHOPIFY-IMPLEMENTATION.md` (≈150 h). Committed |
| 8 Owner review + refine | |
| 9 Feed learnings back to Revamp-Engine | |

## Next steps (resume exactly here)
- **Stage 8 owner review:** Sarthak reads `clients/recode/PITCH.md`, `audit/report/BEFORE-AFTER.md`, `SHOPIFY-IMPLEMENTATION.md` and the preview. Fonts self-hosted 2026-11-16, all pages ≥ 85 mobile. Preview SEO 58 is the deliberate noindex.

Older (stage 6, done):
0. **Fix round 3** (home + collection), from the critics' remaining lists (full text in workflow run wf_f2ba9ccd-0c4 output):
   - Home: Face door + Bestseller 1 use the primer photo with QR sticker (swap to colour product); proof strip as 4-cell blush band with full shipping line; Aflairza door breaks grid; reduced-motion hero strokes stacked 14 px apart with labels; section gaps clamp(64px,8vw,120px) + chapter labels; swatch-stroke under bestseller titles; bag meter prepaid `>` not `>=`.
   - Collection: end-of-grid ribbon as a full-width 40 px stroke payoff; subtitle → "A range of beauty products that suits your mood"; hide empty review lines; titles as "Line · shade".
   - Product: desktop gallery mostly empty (MED).
   - Trim home JS toward 85 KB gz.
Old steps (done):
1. `design/DESIGN-DIRECTION.md` has 3 concepts (done) → show Sarthak a compact table + short options (pick 1 / mix / redo). If it's missing or half-written → re-run `revamp-art-director` with the brief in "Art director brief" below.
2. After his pick: run `revamp-motion-director` (every moment needs technique, cost, reduced-motion state and a **phone translation**, `library/motion/MOBILE-PARITY.md`).
3. Owner gate → then Run B at claude.ai/code (prompt in `CLOUD-BRIEF.md`) or run `revamp-loop` locally on request.
4. SUMMARY.md: Sarthak said not needed.

## Quality guardrails (don't drop these on a model switch)
- Concepts come from the brand's own data hinges: Velvet Vibes 09–15 = Sunday→Saturday; Gen-Z shade names (Red Flag Energy, Pink Era Activated, Berry Byte, Pixel Party, Glitter Glitch); Recode/Decode wordplay (Lash Decode); foundations named Baghnagar/Indraprastha/Madras/Sindhu.
- Hero = scroll-driven transformation (not a fade/colour change); KK benchmark `library/benchmarks/kk/` is the bar.
- Owner taste: bright premium (never darken client photos), openings play themselves, nothing moves at rest except the hero, effects on hover, real logo; confident "we" headlines; phones first, 14 px min.
- Research best-fit patterns: shade takeover (CSS vars), weekday scroll chapters with pinned crayon, kinetic shade-name type. Ruled out on phones: WebGL worlds, sound, gated intros.
- Facts: ratings/reviews (Judge.me 6,422) are live-only → `[needs client input]`. "Made in Germany" only on 12 products; Velvet Vibes is Made in India. Free-shipping threshold inconsistent live → placeholder.
- Audit top issues to fix in the preview: perf (36 apps), lazy hero LCP, 33-link menu, popups, 4 shipping thresholds, truncated shade names, fake "viewing" counter.

## Decisions made
- Slug `recode` (domain default would have been "shop").
- Collection **Recode Lipsticks** (`best-lipsticks`, 23 own-label): the core colour story. Product **Velvet Vibes Lip Crayon** (₹299, 36 photos, 15 shades all in stock). Lip Smacker (67 photos, song-title shades) rejected: sold out.

## Gotchas
- The live theme writes `<Style>` with a capital S; the HTML parser swallowed every page body as CSS. Fixed in `engine/crawl/page.js` (`normalizeHtml`, also used by assets/tokens) and in the engine. Pages were re-crawled with `--no-images`; assets are from the first full crawl (`crawl-summary.json` → `note`).
- Material/dimension gaps in `missing.md` are jewellery rules; see the hand notes for the real cosmetics gaps.
- Ratings/reviews are live (reviews app) but not in `source/`: placeholders only.
- Playwright: set `PLAYWRIGHT_SKIP_BROWSER_GC=1`. Lighthouse: use system Chrome (`CHROME_PATH`).
