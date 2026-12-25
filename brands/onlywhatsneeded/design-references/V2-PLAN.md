# Only What's Needed — V2 plan (audit synthesis, plan, loop)

> Status: **approved**, 2026-11-03 (Sarthak). Decisions: (1) full V2 on all three pages; (2) whey panel behind the pouch at frame 0; (3) keep the small ¹ footnote marks visible; dashed placeholders reduced to at most one short line per component, details in the footer; (4) split "Add to bag | Buy now" bar on the PDP + slim "Shop protein" bar on home and Shop All; (5) request the 15 client inputs now, build in parallel.
> Drafted Owner verdict on V1: 5/10; target 10/10. Benchmark competitor named by the owner: The Whole Truth Foods.
> Inputs: `audit/report/V1-VISUAL-AUDIT.md` (eye audit), `audit/report/V1-CRO-AUDIT.md` (PM/CRO audit, 20-item checklist + mandatory D2C elements), `research/twt-teardown.md` (competitor teardown, study only), `audit/motion-parity/*.json` (phone motion gate). The approved concept (Front of Pack, `DESIGN-DIRECTION.md`) stays. V2 is amplitude, store-ness and conversion, not a new concept.

## 1. Scorecard: why 32/40 felt like 5/10

| Page | Rubric (V1 final) | Eye score 1440 / 390 | CRO checklist /20 | Mandatory D2C elements missing · partial | Phone motion gate |
|---|---|---|---|---|---|
| Home | 32/40 | 6 / 5 | 14 | 5 · 4 (of 14) | PASS (ratio 1.44) |
| Shop All | 32/40 | 5 / 4 | 14.5 | 1 · 4 (of 9) | PASS (0.62, borderline) |
| Product | 32/40 | 6 / 5 | 14.5 | 4 · 7 (of 19) | **FAIL** (0.57: Seven Stamps barely moves on a phone) |

The rubric measured craft and honesty. It did not measure visible impact or the buying path. Both audits agree on the cause: **the proof story lands; the store does not.**

## 2. The five root causes (ranked)

| # | Root cause | Evidence | What V2 does |
|---|---|---|---|
| 1 | **Buying path hidden.** On a phone the PDP shows no price and no CTA in the first screen (price at 849 px, Order Now at 1,417 px; viewport 844). Home offers no "Shop all" or "which protein" until 13.5k px. The bag is a toast | CRO audit, flow tests | Price + size chips + Add to bag + Buy now + policy ticks inside the first 844 px; sticky bar from the moment the gallery leaves; mock bag drawer on every ADD; chooser + "Shop all 14" under the home hero |
| 2 | **Too small, too pale.** Pouch 634 px at 1440 / 335 px at 390 (label unreadable); hero is paper + ink, the pastel world only exists inside the pouch pixels; H1 capped at 92 px; mono 11–13 px is the dominant texture | Visual audit §2.1–4; my own look | Pouch 820 px (78 vh) on a full-height whey panel at frame 0, 100 vw on phone; Archivo H1 128/60, H2 96/48; mono floor 13 px; whey = hero colour, other pastels as full-bleed bands where their product leads |
| 3 | **Draft furniture.** 16 superscripts, 10-item Sources lists, 34 dashed `[needs client input]` boxes (18 on the collection grid), "[Current year]" in the footer | Visual audit §2.5 | 0 placeholders above the footer. Unknowns live in one footer `<details>`; `?sources` keeps the inline notes for the fact-checker and the pitch |
| 4 | **Cards are spec rows, not store cards.** 9 objects per card, mono titles with pipes wrapping to 3 lines, mixed pouch scales, invisible hover, no quick add, no ₹/kg on the home cards, no filters/sort | Visual §2.6, CRO §13/17, TWT card anatomy | One card component: 4:5 tile, pouch at 72 % height on one baseline, Archivo 22 name + mono variant line, price, ★ rating (count verbatim), ₹/kg, "+" corner add, hover scale + rule draw; filters + sort; compare table |
| 5 | **Moments without a screenshot frame.** Unfold mid-frames are 1 px wireframes on flat blue; Colour Code docks into 24 px outlined squares; Seven Stamps rows start at 30 % opacity and the stamp is 18 px; on a phone the stamps section is a short list that is over by the second scroll stop | Visual §2.10, parity filmstrips | Unfold panels as label boxes (white, 2 px rules, 32–40 px text) with the pouch never leaving the page; chips 48–56 px with the pouch inside; one stamp component 96×40 (−6°, 2 px border, "PASSED" 20 px) and rows at full opacity; phone stamps paced to ≥ 60 % of desktop motion |

Secondary: rhythm (18 home sections, a blank pin-spacer screen, PDP repeats three home sections at full size), baked-text images and the leftover raster PASSED badge on every pack shot, no search/account icons, 38–43 unmarked unbuilt links per page, a picker that dead-ends (Isolate · 1 kg disables the button although the 500 g isolate exists).

## 3. Mandatory D2C elements: status per page (from the CRO audit)

Legend: ✅ have · ◐ partial · ✗ missing. Source column is where V2 gets the facts; `[client]` = needs client input (honest placeholder in the footer until supplied).

### Home
| Element | V1 | V2 | Source |
|---|---|---|---|
| Announcement / offer bar | ✅ | keep, merge into the header line ("Use OWN Wallet and save 5%") | navigation.json, live PDP bar |
| Header: search · account · bag | ◐ | search over the 14 cards; account → toast; bag with count + drawer | — |
| Hero: product + one CTA + proof | ✅ | pouch 820 px on the whey panel; "protein powder" in live text; price on Order Now | home.md, products.json |
| Trust strip near the top | ✗ | ruled strip under the hero: 7 tests · cancel before delivery · 7-day replacement · UPI & cards · delivery `[client]` | faqs.md, refunds-policy.md, live payment line |
| Bestsellers with price, rating + count, quick add | ✅ | new card component; "Shop all 14 →" under the grid | products.json, collections.json |
| "Which protein is mine?" entry | ✗ | the four chooser tiles under the hero; tap deep-links to the filtered collection | products.json highlights |
| Social proof block | ◐ | total verbatim review counts, "255,036 people voted" tally, reels `[client export]` | products.json, home-image-19 |
| Bundles / offers | ✗ | 2-card band: 1 kg + shaker ₹4,398 (₹200 less than separate), 500 g + shaker ₹2,399 (₹299 less); savings computed from listed prices | collections.json cards |
| Founder / story | ✅ | keep; OWN Rules folded in as the founder's fine print | pages__our-story.md |
| FAQ / objection block | ◐ | 4-question block before the closing CTA | pages__faqs.md |
| Email / WhatsApp capture | ✗ | one honest field: "Get the next vote and batch reports"; consent text `[client]`; submit → toast | contactus.md |
| App / wallet offer | ✅ | keep | navigation.json |
| Sticky CTA on phone | ✗ | slim bar after the hero: "Shop protein" · "Order the 1 kg whey ₹3,899" | — |
| Footer: policies, contact, payment marks | ◐ | UPI / cards / EMI marks (text-safe); shipping link `[client]` | navigation.json, live line |

### Shop All
| Element | V1 | V2 | Source |
|---|---|---|---|
| H1 + count + intro | ✅ | keep; collection header on a whey band | — |
| Filters (type, flavour, size) + sort | ◐ | chips keep; add flavour/size/price/₹/kg/rating sort; sticky rail | products.json, cards |
| Cards: image, name, protein/scoop, size, price, ₹/kg, rating + count, badges, variant chips, quick add | ◐ | new card component; badges only from source ("New" for yeast, "without lecithin") | products.json, cards |
| Bundle / combo offers | ◐ | savings line on the 4 combos | cards |
| Compare table (concentrate / isolate / plant / yeast) | ✗ | protein per scoop, scoop size `[client]` where missing, source, dairy, from-price, rating | products.json highlights |
| Trust strip | ◐ | the same strip under the chip rail | as home |
| No empty states; page ends with a next step | ✅ | keep (filtered fill tile, Pairs with) | — |

### Product
| Element | V1 | V2 | Source |
|---|---|---|---|
| Gallery with zoom + brand video | ◐ | video poster as tile 6 (never tile 1); badge-cropped tile 1 at 1× | products images, video-poster-1 |
| Title · rating + count linked | ✅ | Archivo 56 title + mono "1 kg · Cocoa" subline (no pipes) | products.json |
| Price, ₹/kg, offer | ✅ | moved into the first screen on phones; wallet line under the price | products.json, live bar |
| Variant picker | ◐ | never dead-ends: auto-select the available size, grey impossible options before the tap, "not made in this size" | products.json, cards |
| Quantity | ✗ | stepper 1–5 beside Add to bag | — |
| Add to cart + Buy now | ◐ | "Add to bag · ₹3,899" opens the drawer; ghost "Buy now" → toast | — |
| Delivery ETA / pincode | ✗ | pincode field → `[Delivery estimate: client]`; fee and COD `[client]` | missing.md |
| Offers / wallet | ◐ | "Save 5% with OWN Wallet in the app" under the price | terms, live bar |
| USP icons | ✅ | small icons on the 4 highlights | products.json |
| Ingredients + nutrition | ✅ | keep; label images as "from the pack" zoom tiles | product md, images -7/-8 |
| Reviews block (photos, verified, write-review) | ◐ | rating summary + 6 verbatim quotes from the client export; until then the block is a summary, not a list of gaps | `[client export]` |
| Q&A / FAQ | ◐ | 4 real Q&As; the 10 unanswered questions collapse to one line | pages__faqs.md |
| Cross-sell / bundles | ✅ | "₹200 less than separate" | cards |
| Sticky ATC on phone | ✅ | from the moment the gallery leaves; split "Add to bag · ₹3,899 | Buy now" | — |
| Trust / payment marks | ◐ | UPI / cards / EMI marks under the CTA | live line |
| Share · recently viewed · breadcrumbs | ✗ ✗ ✅ | Web Share button; sessionStorage rail; one-line breadcrumb on phones | — |

## 4. The Whole Truth: what to learn, what to own (study only; nothing copied)

| TWT does (and it converts) | OWN V2's own-data version |
|---|---|
| Per-kg price on every size chip; "Best Deal" flag on the big pack | ₹/kg in mono on every card and chip (products.json); the 2 kg pack's lower ₹/kg shown as a plain fact |
| Card = mini buy box (size chips + Add to cart + rating pill) | Card component with the sizes that exist and a "+" add; ruled 0-radius label boxes, not rounded colour cards |
| Price, sizes, quantity, ATC in the first screen; sticky buy bar on desktop and a bottom ATC | BUY NOW bar on phone | Same jobs, OWN's language: sticky label strip with price + batch stamp on desktop; split bottom bar on phone, gated by the parity tool |
| Announcement bar carries three promises (dispatch window, auto-applied discounts, loyalty) | OWN's real promises only: 7 tests · cancel before delivery · 7-day replacement · wallet 5 %; delivery window `[client]` |
| Ingredient list that sums to 100 % with flavour tabs | The Unfold already lifts OWN's printed label into live 93.0 / 6.8 / 0.2 % rows; V2 makes those panels large |
| Reviewer cards with photo + occupation; "4.6 · 3,076 verified reviews" | Counts verbatim now; quotes only from the client export; the Tally (255,036 votes) is the proof type TWT cannot show |
| Pincode check, free-shipping threshold, replacement link, BNPL | Only the policies OWN has; thresholds stay placeholders |
| Colour-confident commerce pages (all pink), big narrow display type, sketch warmth | OWN's own pastels at scale (whey as hero colour, one band per product world), Archivo at 128 px, warmth from the founder, the factory and real powder/shake textures (no sketches, no pink) |

**What OWN owns and TWT cannot show:** per-batch test results in the page (TWT links out to Notion), the 7th test (amino acid profile), products voted on by the public, the full nutrition label front-of-pack. V2 puts each of these within one scroll of a buy button.

## 5. V2 per page (before → after)

### Home (18 sections → 11)
hero (whey panel, 820 px pouch, H1 128, stamp, 2 CTAs, one scroll cue) → trust strip → "Which protein is mine?" (4 tiles) → Our Products (6 cards, quick add, "Shop all 14 →") → What's in (label panels from the Unfold end state) → What's not (keep) → Tested (7 rows + stamp component) → Voted / The Tally (keep) → Made (factory video + partner-facility lines, merged) → Founder (+ OWN Rules fine print) → Bundles + FAQ (4) + capture + closing CTA on `--whey-deep` → footer (with the Sources/unknowns details). Sticky phone CTA after the hero.

### Shop All
whey-band header (H1 + count + intro + trust strip) → Colour Code shelf (pouches 100–110 px tall, chips 48–56 px with the pouch inside, counts always final) → filters + sort rail (sticky) → grid of 14 store cards (4 per row at 1440, 2 at 390) with one pastel editorial band → compare table → bundles with savings → Pairs with / next step → footer.

### Product
first screen (phone): breadcrumb (one line) · gallery (tile 1 badge-cropped at 1×) · Archivo title + subline · ★4.5 · 1,396 · price + ₹/kg + wallet line · size chips with ₹/kg · quantity · Add to bag + Buy now · cancel / 7-day / UPI ticks. Then Seven Stamps (rows full opacity, 96×40 stamps, phone paced) → What's in (label zoom tiles) → What's not (≤ 400 px strip) → Reviews (summary + quotes `[client]`) → Made (≤ 400 px strip) → FAQ (4 real + 1 collapsed line) → Pairs with + bundle savings → recently viewed → footer. Sticky split bar from the moment the gallery leaves.

## 6. Visual direction V2 (from the visual audit §4; same concept, same palette)

| Element | V1 | V2 |
|---|---|---|
| Hero | paper field, pouch 44 vw, H1 92, 7 text objects | whey panel right 56 vw, pouch 820 px (78 vh) on a shelf rule, H1 128 (2 lines), one mono proof line, stamp 96×40, 2 CTAs, one scroll cue. Phone: pouch 100 vw on a full-bleed pastel field, H1 60, CTAs on the pastel |
| Type scale | H1 92 (capped) / PDP H1 34 mono / mono 11–13 everywhere / body 16 | Archivo H1 128/60, H2 96/48, H3 44/30; mono floor 13; body 17/16; PDP title Archivo 56 + mono subline; counters and prices mono 600 at 48–160 |
| Colour | paper + one blue tint + black; green at 11 px | paper + whey as the hero colour + the other four pastels once each where their product leads; `--whey-deep` once (closing CTA); ink on pastel `#111`; green only as stamps ≥ 20 px; header = five filled 14 px dots |
| Cut-outs | 828 w with the baked badge; label crop upscaled | 1200/1600 w from the 2000 px sources, badge cropped (left 78 %); label layer at 1× only; powder, scoop, shake and pour crops; founder with the full head |
| Cards | 9 objects, pipes, placeholders, mixed scales, no hover | 4:5 tile, pouch 72 % height on one baseline (bundles pre-composed), Archivo 22 name, mono 13 variant, price 18, ★ rating, "+" corner, hover scale 1.03 + rule draw, 0 placeholders |
| Badges / icons | 11 px chips, outlined squares, raster PASSED badge | one stamp component (96×40, −6°, 2 px border, 20 px mono); filter pills with the 32 px pouch inside |
| Spacing | 160 px everywhere; 18 sections; blank spacers | loud 120 / quiet 64; 11 home sections; stages fill their spacers |
| Phone motion | Unfold ends on an empty screen; chips become outlined squares; stamps rush | pouch → 100 vw → label panel fills the screen → chapter 01 H2 at 48 px; chips with the pouch inside; stamps paced to the gate |

## 7. The loop (V2), all local

| Step | What | Who | Gate to pass |
|---|---|---|---|
| W0 Foundation V2 | type scale and colour tokens; stamp and card components; bag drawer + count; trust strip; sticky phone bar; placeholder policy (footer details + `?sources`); badge-cropped 1200/1600 w cut-outs; image retire list applied | builder (1 pass) | build + snap on all 3 pages, parity tool runs, 0 placeholders above the footer |
| W1 Product V2 | §5 product; picker fix; Seven Stamps amplitude + phone parity | builder → critic ∥ fact-checker ∥ CRO reviewer ∥ parity → fix (≤ 2 rounds) | see ship bar |
| W2 Shop All V2 | §5 collection; card component; filters/sort; compare; Colour Code amplitude | same loop | same |
| W3 Home V2 | §5 home; hero panel; 11 sections; chooser; bundles; capture; Unfold amplitude | same loop | same |
| W4 Pitch pack V2 | Lighthouse (live vs V1 vs V2), parity report, BEFORE-AFTER, PITCH refresh with the TWT comparison written as OWN's own-data story, IMPLEMENTATION delta | general agent | committed |
| Owner review | by eye, page by page, 390 first | Sarthak | 10/10 or change notes |

**Ship bar per page (raised from V1):** rubric ≥ 34/40 with no dimension < 4 · CRO checklist ≥ 17/20 with every ★ item met · parity PASS (phone ≥ 60 %) · 0 placeholders above the footer · Lighthouse mobile ≥ 85 · fact check pass. A page that misses the bar after 2 rounds gets one owner-approved extra round, as on V1 home.

Order is product → collection → home because the buying path is the biggest gap and the home hero is the biggest visual change (do it last, on a finished card and stamp system). Expect about the same run time as V1 (roughly a day of agent runs).

## 8. Decisions for the owner

1. **Scope:** full V2 on all three pages (recommended), or store-first (product + collection now, home later).
2. **Hero colour at frame 0:** whey panel behind the pouch (recommended), or keep the paper hero.
3. **Draft furniture:** hide footnote marks and placeholders by default (0 above the footer; `?sources` for the fact-checker and pitch) — this replaces the V1 round-3 decision for small ¹ marks — or keep the marks visible.
4. **Phone bottom bar:** TWT-style split "Add to bag | Buy now" on the PDP + a slim "Shop protein" bar on home and collection (recommended), or sticky CTA only on the PDP.
5. **Client inputs:** request the 15 items now and build V2 in parallel with honest placeholders folded into the footer (recommended), or wait for the data.

## 9. Client inputs V2 depends on (15)
delivery window, shipping fee, COD, free-shipping threshold · review text + photos + "verified" flag + Real Feedback reels · 10 PDP FAQ answers · scoop size and servings (concentrate), nutrition per scoop as text, allergens · review counts for the 2 kg packs and combos; isolate combo price (₹3,998 is ₹200 above its parts) · which pack is the bestseller; "new launch" label for yeast · capture consent wording · press / creator mentions · a shaker PNG · a photo of the without-lecithin pack · 2 kg pack shots · vote and poll dates · which unflavoured price is current (₹3,499 or ₹3,399) · footer year.
