# ExclusiveLane: owner brief

Read this before writing or judging anything for this brand: the auditor, researcher, art director, motion director, builder, critic and CRO reviewer, locally and in the cloud. It holds Sarthak's standing rules (learned on earlier brands, not all written in the engine files) and the lead session's notes from the crawl. It does not choose the concept.

## 1. Owner rules (each one cost a rejected build)

| Rule | What it means here | Where it came from |
|---|---|---|
| **Premium means bright** | The live site is white with cyan buttons and warm, styled product photos on wood. The new one stays bright and warm. Never grade or darken the brand's photos; pick better ones. A dark, effect-heavy build scored 32/40 and the owner gave it −1/10. | Artilect, 2026-10-31 |
| **Compare by eye, not by score** | Before a concept or page is called good, put it beside `audit/before/*.png` and `library/benchmarks/kk/*.jpg` and ask: is this clearly a step up? This live site is a stock theme with a PageFly layer, so the step up should be obvious. | Artilect, The AiPreneurs |
| **Calm until touched** | An opening plays by itself on a timer; it never waits for a scroll to start. After it, nothing moves at rest: no loops, no marquees, no drifting decoration. Effects fire on scroll, hover or tap. Fewer elements, not more. | The AiPreneurs hero, 2026-11-14 |
| **Scroll drives the big moment** | The signature moment is a transformation the visitor drives with scroll, covering a large area of the screen. A fade or a colour change alone is too weak. | Underneat vs KK |
| **Same feel on a phone** | Every motion has a phone version built in the same pass (`library/motion/MOBILE-PARITY.md`, `engine/tools/motion-parity.js`). | Standing rule, 2026-10-28 |
| **Readable first** | No text under 14 px; body 16–17 px on phones. No text under the header or the sticky bar. Clear gaps between label, heading, sub-line and button. Check short screens: 390 × 664, 360 × 640, 1440 × 760, 1366 × 768. Tap targets ≥ 44 px. | Rohit Khatri, 2026-11-14 |
| **A store that converts** | Price, rating and the buy button in the first phone screen of the product page, a working bag, trust beside every ask. CRO ≥ 17/20 with every ★ item met. Nothing floats over the buy bar (the live WhatsApp bubble does). | Only What's Needed, 2026-11-15 |
| **No paid media without his OK** | Do not plan the concept around generated video or images. If one would help, list it as an option with its credit cost and a no-cost fallback made from the brand's own photos. | 2026-10-31 |
| **Smooth on his screens** | Judge frame rate at 2× on 1470 × 840 (MacBook Air) and 1920 × 1080 (4K monitor, 30 Hz). Give canvas and WebGL a pixel budget; no `shadowBlur` on a large canvas. | The AiPreneurs, 2026-11-14 |
| **Confident "we" messaging** | Headlines are a positive promise in the brand's voice ("We collaborate with 120+ Indian artisans…" style), not pain-led and not discount-led. | 2026-11 |
| **Change one thing at a time** | When he reacts to a page, ask whether it is the content or the motion before redesigning. | KK |
| **Visual, short answers** | Tables and option choices when reporting to him; no long prose. | Standing |

## 2. Claims: what may and may not appear

Full detail and the conflict table: `source/missing.md` → Hand notes, and `design/CRO-SPEC.md` §1–2 once the audit fills them.

| Use (the brand's own words, verbatim) | Never use (no source, contradicted, or stale) |
|---|---|
| "Handcrafted In India", "Founded in 2012, with a vision to promote crafts globally & help small artisans earn a living." "Our vision is to create a global brand from India which is synonymous with craft." | One artisan count or years figure as fact while the site conflicts (100+ vs 120+; "seven years" vs 2012): quote one source verbatim with its wording, or `[needs client input]` |
| Art-form origins as the collections state them (Warli: "North Sahyadri Range in Maharashtra"; Madhubani: "Mithila region") | Invented histories, villages, dates or techniques for an art form or a karigar |
| Karigar names as shown (Suman Ji, Pragati Ji, Geeta Ji, Azaad Ji, Abdul Ji, Anwar Ji) and their photos | Any karigar biography, quote or village (none exists on the site) |
| Product specs from the description block (SKU, material, dimensions, weight, package content, "slight color or design variation") | "Handpicked. 100% Natural." (spice box slide) · "Ships in 24 Hours" · "FREE RETURNS" as an unconditional promise |
| Per-product rating counts verbatim ("67 reviews"); store page "from 1342 reviews"; review texts that plainly describe that product | A store-wide average rating; a review moved to another product; Shark Tank (unconfirmed); Diwali codes and sale banners (Diwali was 8 Nov) |
| Free shipping in India on prepaid orders; COD shipping flat Rs 49; returns for damaged, wrong or different items; cards, UPI, net banking, COD | Delivery days (3–5 vs 7–10) and the return window (5 days vs 72 hours) until the client confirms |

## 3. What the lead session saw in the brand's own data

Evidence for the art director to weigh, with files. These are observations, not the concept: find the hinge yourself and argue it.

| Observation | Source |
|---|---|
| The home page already sorts the catalogue three ways a visitor can feel: **by category** (circles), **by karigar** (six named makers with photos, each a real collection) and **by art form** (Warli, Madhubani, Dhokra, Pyrography, Hand-Carved, Hand-Etched). | `home.md`, `collections.json` (`suman-ji` 41, `abdul-ji` 21, `geeta-ji` 17 …; `warli-art` 51) |
| Materials are a fourth axis the store already uses: Made in Wood (174), Terracotta (36), Brass (33), Ceramic (425), Iron. Spice boxes alone span sheesham, mango, teak, acacia, beech, brass and steel. | `collections.json` (`all-wood`, `all-terracotta`, `all-brass`, `all-ceramic`), spice-box titles |
| The best-seller is a **masala dabba**: a sheesham box with a glass lid and nine compartments, shot top-down full of spices in nine colours. The spice-box category is the only one with its own home rail; the best two spice boxes carry 67 and 38 reviews. | product EL-005-058, `collections__spice-boxes.md`, `audit/before/home-*.png` |
| Customers buy for someone: "gift for my mother", "everyone i've gifted this to has asked where it's from", "Bought this for my sister's new home". The site has wedding, housewarming, corporate and Diwali gifting pages. | `pages__reviews.md`, `pages__wedding-gifts.md`, `pages__housewarming-gifts.md`, `pages__corporate-gifting.md` |
| "As this product is handcrafted there might be a slight color or design variation, which is natural and hence makes the product unique." appears on product after product: the brand frames variation as proof of the hand. | product descriptions |
| Photography is consistent and warm: styled on wood tables in warm light, saturated hand-painted colour (Warli white on terracotta and black, blue-and-red ceramics, brass). | `source/contact-sheet.jpg` |
| The mission names what the crafts are up against: "non-functional product design, competition from China & low sales of handicrafts", and promises "functional products … fusing multiple art forms & materials for urban market". | `pages__about-us.md` |
| 38 % of the catalogue (554 of 1,444) is out of stock; the menu has 221 links and 545 collections. The current site is a catalogue; the story sits below the fold. | `products.json`, `navigation.json` |

Cautions: earlier concepts are taken. KK's day/night flip ("Two Skies"), Underneat's "Nine to Nine" (do not use the nine compartments as a "nine" device that echoes it), Born Good's "One Good Bottle", Only What's Needed's "Front of Pack", PureFlow's "Wide Open", Recode's "Seven Swipes", MidNight Angels' "Sleep to Slay", Silwer's "Part by Part" (an exploded product), and above all **Sarkar's "One Man. Every Piece."**, a single-maker story: ExclusiveLane's karigar angle must not become one craftsman carrying the site. ExclusiveLane's concept must be its own mechanism.

## 4. Fixed by the lead session (stage 2)

- Pages: home; collection **Spice Boxes** (`spice-boxes`); product **Spice Box With Spoon In Sheesham Wood** (`sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058`). Why: see `CLOUD-BRIEF.md` → pre-chosen pages.
- Live Lighthouse (mobile): home 52, collection 60, product 61; SEO 75 on all three. `audit/lighthouse/live-summary.md`.
- Images: full galleries for the 14 home products and all 20 spice boxes; one 1200 px image for every other product (`source/missing.md` → Info · Assets). Grids use in-stock products only.

## 5. Fixed by the audit (stage 3, do not reopen)

- Live conversion baseline: home 9.5, collection 10, product 9.5 out of 20 (`audit/report/SUMMARY.md`).
- The phone buying path is the pitch: the WhatsApp chat window (z-index 999999999) covers the product's BUY NOW bar and the collection's Filter button; Add to cart sits 1.35 screens down behind three expired coupon codes; home opens on an expired Diwali sale; no page states shipping, COD or returns beside a button.
- Honest replacements for the live promises: "Free shipping on prepaid orders · COD flat Rs 49 · Return or replacement if damaged, wrong or different · Cards, UPI, net banking, COD". Never "FREE RETURNS" or "Ships in 24 Hours".
- Keep-list (bright white store, warm photos on wood, the top-down nine-spice photo, browse by category / karigar / art form, real per-product review counts, spec block, filters and sort, sticky buy bar, WhatsApp as the help line, the brand's own mission lines) and top 10 fixes: `audit/report/SUMMARY.md`.
- Research: `research/handcrafted-homeware-references.md` (13 Awwwards-verified references, UX table of 8 leaders). No category leader puts the maker or the art form on the product card: that gap is ExclusiveLane's to own.
