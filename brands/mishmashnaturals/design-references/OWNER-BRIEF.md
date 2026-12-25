# Mishmash Naturals: owner brief

Read this before writing or judging anything for this brand. That applies to the auditor, researcher, art director, motion director, builder, critic and CRO reviewer, whether they run locally or in the cloud. The brief holds Sarthak's standing rules, which he learned on earlier brands and which are not all written in the engine files. It also holds the lead session's notes from the crawl. It does not choose the concept.

## 1. Owner rules (each one cost a rejected build)

| Rule | What it means here | Where it came from |
|---|---|---|
| **Premium means bright** | The live site is already bright: marigold yellow, cocoa buttons, pastel product staging. The new site stays bright and playful. Never grade or darken the brand's photos; pick better ones instead. A dark, effect-heavy build once scored 32/40 and the owner gave it −1/10. | Artilect, 2026-10-31 |
| **Compare by eye, not by score** | Before calling a concept or page good, put it beside `audit/before/*.png` and `library/benchmarks/kk/*.jpg` and ask whether it is clearly a step up. The live theme is tidy, with a working grid, ratings and a sticky buy bar. The step up has to be visible on a phone in the first two screens. | Artilect, The AiPreneurs |
| **Calm until touched** | An opening plays by itself on a timer and never waits for a scroll to start. After it, nothing moves at rest: no loops, no marquees, no drifting confetti or sparkles. Effects fire on scroll, hover or tap. Use fewer elements, not more. Playful does not mean busy. | The AiPreneurs hero, 2026-11-14 |
| **Scroll drives the big moment** | The signature moment is a transformation the visitor drives with scroll, covering a large area of the screen. A fade or a colour change alone is too weak. | Underneat vs KK |
| **Same feel on a phone** | Every motion has a phone version built in the same pass (`library/motion/MOBILE-PARITY.md`, `engine/tools/motion-parity.js`). | Standing rule, 2026-10-28 |
| **Readable first** | No text under 14 px; body text 16–17 px on phones. No text under the header or the sticky bar. Leave clear gaps between label, heading, sub-line and button. Check short screens: 390 × 664, 360 × 640, 1440 × 760 and 1366 × 768. Tap targets ≥ 48 px. The buyer is a parent on a phone, often with a child beside them. | Rohit Khatri, 2026-11-14 |
| **A store that converts** | The price, the "what's inside" line and the buy button sit in the first phone screen of the product page, the bag works, and trust sits beside every ask. CRO ≥ 17/20 with every ★ item met. On the live product page the sticky bar covers the price: check what is covered, not only positions. | Only What's Needed 2026-11-15, Silwer 2026-11-21 |
| **No paid media without his OK** | Do not plan the concept around generated video or images. **Never generate images of children.** If generated media would help, list it as an option with its credit cost and a no-cost fallback made from the brand's own photos. | 2026-10-31 |
| **Smooth on his screens** | Judge frame rate at 2× on 1470 × 840 (MacBook Air) and on 1920 × 1080 (4K monitor, 30 Hz). Give canvas and WebGL a pixel budget, and never put `shadowBlur` on a large canvas. | The AiPreneurs, 2026-11-14 |
| **Confident "we" messaging** | Headlines are a positive promise in the brand's own voice, not fear-led. Don't write lines like "adult makeup is poisoning your child". The brand's own frame is "Kids Want To Play. Parents Want Safety." | 2026-11 |
| **Change one thing at a time** | When he reacts to a page, ask whether his reaction is about the content or the motion before redesigning. | KK |
| **Visual, short answers** | Use tables and option choices when reporting to him, never long prose. | Standing |

## 2. Claims: what may and may not appear

Full detail is in `source/missing.md` → Hand notes (19 rows). `design/CRO-SPEC.md` §1–2 adds more once the audit fills it.

| Use (the brand's own words, verbatim) | Never use (no source, contradicted, or someone else's) |
|---|---|
| "Kids Want To Play. Parents Want Safety." · "Baby Products Are Too Mild. Adult Products Are Too Harsh." · "Because growing skin isn't baby skin — and it's not adult skin either." · "Mama & Kids approved, always." · "The 'Mish' in Mishmash is Mishka." | Any medical promise ("treats eczema", "hypoallergenic", "clinically proven", "no reaction ever"). The brand itself says "We still recommend a patch test." |
| "As Seen on Shark Tank India" | A Shark Tank season, episode, deal or valuation (none is stated) |
| "Ayush Certified", "Approved by Ayush Mantralaya", and the FAQ's precise line (formulations AYUSH approved; facility certified by the Department of AYUSH) | "No dyes", "fragrance-free" (the ingredients list food-grade colours and strawberry oil) |
| "No parabens, sulphates or talc" · "Edible-safe ingredients" · "Safe even if accidentally ingested" · "Easily Washable… no makeup remover needed", each verbatim and attributed to the brand | "India's first" as a headline (if used at all: verbatim, client to confirm) |
| Per-product card ratings, verbatim ("4.9 (310)", "4.7 (137)"); client to confirm which of the two counts per page is current | A store-wide average rating, a total review count, or "bestselling in India" |
| "Join 5,000+ Moms" (once, verbatim) · the six "<child>'s mother says" quotes · Taruni Singh's review | New testimonials, new expert quotes (the three consultants are never quoted on the site) |
| The three consultants' names and credentials as shown on home (Dr. Era Singh's two descriptions conflict: client to confirm) | The KSP Awards 2022 runner-up title, which belongs to an event organiser, not Mishmash |
| ₹2.4 Cr pre-seed (Inflection Point Ventures, IIT Delhi Angels Network, 20 Sep 2025); founders Kanika Singh Chopda, Labdhi Chopda, Aditi Chaturvedi; Raipur | Countdown timers, "only X left", invented scarcity; offer SKUs (B1G3, B2G2, "99") shown as products |
| Free gift worth ₹699 above ₹1,499 (offer terms: client to confirm) · dispatch 1–2 business days, delivery 5–7 working days · non-returnable once opened; exchange if damaged or expired within 48 hrs | "Easy returns"; "free shipping above ₹499" without "client to confirm" (the policy says all orders) |
| Age: product pages "3–12 yrs"; brand copy "3–14" (never mixed in one view) | Mixing the two age ranges, or "for babies", or "from 2 years" |

## 3. What the lead session saw in the brand's own data

This is evidence for the art director to weigh, with the source file for each item. These are observations, not the concept: find the hinge yourself and argue it.

| Observation | Source |
|---|---|
| The brand defines itself by a gap: "Baby Products Are Too Mild. Adult Products Are Too Harsh. Most brands ignore the 3–14 age gap." Growing skin is "not baby skin — and it's not adult skin either." | `content/home.md`, `pages__5-reasons-why.md` |
| The colours come from food. "Just like colorful cakes, we use edible tints"; "our beetroot shade comes from real dehydrated beetroot powder"; "the same food-grade mica used for cupcake decorations." Ingredient lists pair each product with a fruit or vegetable: Beetroot Extract (blush), Tomato Seed Oil and Strawberry Oil (gloss, balm), Shea and Cocoa Butter. | product FAQ in `products__natural-radiance-ritual-complete-kids-face-care-combo.md`, ingredient blocks |
| It started with a child copying her mother: "my daughter loved copying everything I did, including makeup". Then came an allergic reaction to adult makeup "during a school event". The brand is named for her: "Mishka is my inspiration and the MISH in Mishmash Naturals." | `home.md`, `pages__about-us.md`, funding article |
| A *mishmash* is a mix, and mixing is what parents praise: "She loves mixing shades and creating her own little looks"; "The colours blend well". | home testimonials |
| The kit is a set of 5 small things (2 lip glosses, a blush, an eyeshadow, a lip balm), each with its own ingredient and job ("Blush → natural pink tint", "Eyeshadow → safe shimmer"). | product page "What's Inside" |
| The product photography is pastel toy-block staging: each item stands on its own coloured pedestal (pink, lilac, mint, peach). The personal-care range has illustrated kids on the bottles, with fruit, coconut and aloe scenes. | `source/contact-sheet.jpg` |
| The name on the pouch: "Your Kid's Name" personalised pouch, and a "Kids Makeup Set with Personalised Pouch" with 137 ratings. | products, contact sheet |
| Washing off is part of the promise: "Comes off with mild soap and water — no makeup remover needed." | product page |
| They sell face to face at kids' fairs: "Real Moments From Our Stall", "Try-before-you-buy convenience for parents", with stalls in Hyderabad, Indore, Mumbai and Bangalore. | `home.md`, `pages__previous-events.md` |
| The logo carries a small orange bunny between "mish" and "mash"; the theme is marigold yellow with cocoa-brown buttons. | header, `current-tokens.json`, `audit/before/` |

**Cautions.** These concepts are already taken: KK's day/night flip ("Two Skies"), Underneat's "Nine to Nine", PureFlow's "Wide Open", Born Good's "One Good Bottle", Only What's Needed's "Front of Pack", Silwer's "Part by Part" (an exploded teardown), MidNight Angels' "Sleep to Slay". Mishmash's concept needs its own mechanism. Kids' makeup draws criticism about early beauty pressure, so keep the frame on play, creativity and safety, never on looking older or prettier.

## 4. Fixed by the lead session (do not reopen)

- **Pages:** home; the "Shop All" collection (`shop-all`, "Safe Kids Makeup & Care", 42 products, both lines); the product **Natural Radiance Makeup Combo** (`natural-radiance-ritual-complete-kids-face-care-combo`, "4.9 (310)", 24 photos, ₹1,998 vs ₹3,701).
- **Live Lighthouse:** `audit/lighthouse/live-summary.md`. Home on a phone scores performance 39, with LCP 7.8 s and 15.8 MB loaded (two autoplay videos, 8.5 MB).
- **Live CRO baseline, keep-list and top 10 fixes:** filled in by the audit (`audit/report/SUMMARY.md`, `design/CRO-SPEC.md` §3).
