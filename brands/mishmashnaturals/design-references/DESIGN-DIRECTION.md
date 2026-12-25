# Mishmash Naturals — Design Direction: **Happiness Inside**

> Status: **approved 2026-11-21** (owner: Sarthak). Locked. Every agent building this site reads this file first.
> Facts come only from `../source/`. Owner rules and claims: `OWNER-BRIEF.md`. Research: `../research/kids-beauty-care-references.md` (patterns cited as R1–R16 from its synthesis table, references by card number). Audit: `../audit/report/` (issues cited as S-, H-, C-, P-). Conversion spec: `CRO-SPEC.md` (§4 must-haves with their section, §5 first phone screens). Quality bar: `library/benchmarks/kk/`.
> §1 holds three full concepts so the owner can pick any of them (also in `concepts.json`); §2–§7 are written for the approved concept (A). §3 and §4 were completed by `revamp-motion-director` on 2026-11-21: the motion plan, phone translations, path geometry and performance budget.
>
> **Owner decisions (Sarthak, 2026-11-21)**
> 1. **Concept:** A **Happiness Inside**, as recommended. B and C stay in §1 as the rejected options.
> 2. **Home H1: option (b).** The H1 is the brand's own line **"Kids Want To Play. Parents Want Safety."** (`content/home.md`). The "we" line **"We make play-safe makeup for kids 3–14."** is the sub-line directly under it and stays in the first phone screen, because it carries ★1 (category + audience). The kicker is dropped. This overrides any kicker or "we"-line H1 in earlier drafts.
> 3. **Lead kit: option (b).** The hero's primary button is the **Kids Makeup Set with Personalised Pouch, ₹2,499, ★ 4.7 (137)** (`content/products__mishmash-playsafe-makeup-combo-copy.md`); Natural Radiance (₹1,998, ★ 4.9 (310)) is the second ask. The docked CTA pair, the end-of-scene buy card, the home sticky bar, the kits rail and the closing CTA all follow this order. The product page stays Natural Radiance, with its Into the Pouch upsell to ₹2,499. The page never implies that Natural Radiance comes with a pouch.
> 4. **Also accepted:** the motion director's dwell line "Tap a piece to see its ingredients" (§4.1).

---

## 1. Concept

### 1.1 The hinge: what Mishmash already says about itself

Mishmash never sells "makeup" alone. It sells **a little one, carried safely, with their own name on it**, and four separate parts of the brand's own data say so.

| # | Evidence (verbatim or seen) | Source |
|---|---|---|
| 1 | **The logo mark is a big marigold animal carrying a little white one in its pouch** (it reads as a mother kangaroo and her joey; the brand never names it), with a sparkle. The brief's "orange bunny" is the little one in the pouch | `assets/originals/brand/logo-1.svg`, `favicon-1.svg` (rendered and checked) |
| 2 | The Personalized Pouch is printed **"Your Kid's Name"** under a rainbow that arches over the same mark; the brand's own product photo captions it **"Keep your little one's happiness inside"** (pink caption with an arrow beside the pouch, not printed on the fabric: lead session, checked by eye). Copy: "A pouch as unique as your little one!", "printed with your child's name and bursting with joyful colours", "this pouch keeps their favourites safe while adding a magical, personal touch to every moment" | `assets/web/products/personalized-pouch-1.webp`, `-3.webp` ("AMAY"), `-4.webp` (a boy holding his "GAURISH" pouch); `content/products__personalized-pouch.md` |
| 3 | **The brand itself carries a child's name:** "The 'Mish' in Mishmash is Mishka." · "Mishka is my inspiration and the MISH in Mishmash Naturals" | `content/pages__about-us.md`, `content/home.md` |
| 4 | The pouch's rainbow has four bands, **red, yellow, green, blue, outer to inner**: the same four hues, in the same order, as the logo's letters (m-i-s-h / m-a-s-h) | `personalized-pouch-1.webp` (sampled `#E25028 #FAC91A #5E8C38 #1F308E`), `logo-1.svg` (`#FF334E #FFC64D #3AA076 #4D55FF`) |
| 5 | The pouch set is the store's second most-reviewed product: **Kids Makeup Set with Personalised Pouch, 4.7 (137), ₹2,499**: "made for dress-up moments & creative play", five named pieces (Coral Red Lip Balm, Rosy Cheeks Blush, Strawberry Lip Gloss, Vanilla Lip Gloss, Golden Glow Eyeshadow) + "Personalized Pouch: A cute custom pouch to store makeup and carry it anywhere easily" | `content/products__mishmash-playsafe-makeup-combo-copy.md`, `content/home.md` |
| 6 | The best-seller, **Natural Radiance Makeup Combo, 4.9 (310), ₹1,998**, is the five-piece kit without the pouch ("1 Kit (5 Products): 2x Lip Gloss - 12 ml, Blush - 2 g, Eyeshadow - 2 g, Lip Balm - 3 g") | `content/products__natural-radiance-ritual-complete-kids-face-care-combo.md` |
| 7 | **Personalisation is an open edge:** none of the 8 category leaders' product pages offers a name (Tuco, Tikitoro, Mamaearth, The Moms Co., Nailmatic, Piggy Paint, Starface, Bite) | research, UX benchmark + "Conversion lessons" |
| 8 | Every piece is staged on its own **pastel pedestal block** (pink, lilac, mint, peach) on a sky-to-pink ground; the glosses are shaped like ice lollies | `contact-sheet.jpg`; `strawberry-lip-gloss-1.webp`, `magic-sparkle-vanilla-lip-gloss-1.webp` |
| 9 | The brand's frame is play: "Kids Want To Play. Parents Want Safety." · "Kids Don't Need 'Performance Makeup.' They Need Play-Safe Makeup." · "Mishmash is designed for play, expression, and safety — not adult beauty standards." | `content/home.md`, `content/pages__5-reasons-why.md` |
| 10 | Colour comes from food: "Just like colorful cakes, we use edible tints… our beetroot shade comes from real dehydrated beetroot powder. Our eyeshadows use the same food-grade mica used for cupcake decorations." | product FAQ in `products__natural-radiance-ritual-…md` |

### 1.2 Three concepts

| | **A. Happiness Inside** ★ approved | **B. Pantry to Palette** | **C. Play Side, Safe Side** |
|---|---|---|---|
| **One line** | Mishmash is named after a child and prints every child's name on a pouch: scroll opens the pouch, its rainbow rises over the whole screen, the five pieces climb out onto it, and the name the visitor types prints on the pouch. | Every Mishmash colour starts in the kitchen: scroll drops each real ingredient into its piece and the piece fills with its colour, so a parent sees what goes on their child's face before they buy. | Every piece has two faces, the play side kids reach for and the label side parents read: scroll turns the whole kit over so both get their answer. |
| **Hinge** | The logo (a little one carried in a pouch) + the pouch ("Keep your little one's happiness inside", "Your Kid's Name") + Mishka, "the MISH in Mishmash" + the rainbow in the logo's four colours (evidence 1–7) | "Just like colorful cakes, we use edible tints…", beetroot powder, cupcake mica; an ingredient list per piece; ice-lolly glosses; the brand's own "What's Inside" photos pairing each piece with its fruit (evidence 8, 10) | "Kids Want To Play. Parents Want Safety." + "They Need Play-Safe Makeup." + the parent questions the brand prints on its own photos ("Is this actually safe for my child?") (evidence 9) |
| **Signature scroll moment** | **Out of the Pouch.** The cream rainbow pouch sits on a pastel sky with "Your Kid's Name" printed on it. Scroll runs the zip, the four rainbow bands lift off the print and grow into an arch over the whole screen, the five pieces climb out of the pouch and land along the arch, each labelled with its name and its ingredients; then the arch folds back into a buy card with the two kits and a "Type their name" field | **The Fill.** Five real ingredients (beetroot, strawberry, tomato, cocoa butter, sunflower) hover over five pieces; scroll drops each one into its piece, the piece fills with its colour from the bottom up, and a recipe line sets beside it ("Beetroot Extract → Rosy Cheeks Blush"); ends on the five full pieces and the price | **Turn It Over.** The five pieces stand large on pastel blocks, play faces forward, under "Kids Want To Play."; scroll turns them over one after another like cards; each back is a cream label with its ingredients verbatim; "Parents Want Safety." sets in as the last one turns, then the kit turns halfway back for the buy card |
| **Phone version (390 first)** | Pouch 300 px wide in the lower half; the arch grows **upwards**, taller than wide (about 360 × 560 px), the phone's own axis; pieces land at five points up and over it, labels alternate left and right at 17 px on cream capsules; the buy pair stays docked at the bottom; runway about 140 svh | Ingredients in a two-row cluster in the top half, pieces on blocks in a row at the bottom; one drop per ~25 svh; recipe line in the middle band at 17 px; buy pair docked | Five pieces in a 2–3 grid filling the screen; each turn ~20 svh; label text 17 px; buy pair docked |
| **Home** | Chapters are the four rainbow bands: 01 Play (red: kits and chooser) · 02 Colour (yellow: where each colour comes from) · 03 Safe (green: why kids need their own; experts; Ayush) · 04 Their name (blue: the pouch, gifting, Mishka) | Chapters by ingredient (Beetroot · Strawberry · Cocoa · Gold mica), each with its pieces and prices | Alternating Play and Safe bands |
| **Catalogue** | **Block by Block:** the kits stack up on pastel blocks by piece count (2 → 3 → 4 → 5 → 5 + name pouch → 6), each rung with its contents, price, rating and Add | Filter by colour source | A "label view" toggle that turns every card over |
| **Product** | **Into the Pouch:** the Natural Radiance pieces drop into the pouch, the zip closes and the name prints: "Make it theirs · ₹2,499" | Each piece with its ingredient photo | The four tiles turn over |
| **Palette direction** | Cream page, the pouch's rainbow (red, yellow, green, blue) as the chapter system, marigold brand bands, cocoa buttons, the pedestal pastels as product grounds | Cream "kitchen", each ingredient's colour as its chapter accent (beetroot pink, strawberry red, cocoa brown, gold) | Marigold play side, cream/mint label side, cocoa text |
| **Risk** | The pouch and pieces must be cut out locally from 6 photos with different light (name band blanked, zip pull separated); the rainbow arcs must be traced exactly over the printed ones or the lift-off frame breaks; the hero object is the ₹2,499 pouch set while the strongest proof is the ₹1,998 kit, so the page must never imply that the kit includes a pouch | About 10 ingredient cut-outs from composite photos with baked-in text; "filling" a piece means drawing colour over a photo (can look fake); a food frame can be misread as "kids may eat it", and mica and iron oxides are not food, so "every colour comes from nature" (only inside one image) must not be said; ingredient chapters are the category's common move (Truekind, Hungry Tiger, Palmo) | A two-sided binary sits in the family of KK, Underneat and MidNight Angels; five small cards turning is a modest area; no back-of-pack photos exist, so every back is a designed text card; it sets play against safety when the brand promises both; turning cards are hard to read in motion |
| **Hero image** | `products/personalized-pouch-1.webp` | `products/natural-radiance-ritual-complete-kids-face-care-combo-11.webp` | `products/natural-radiance-ritual-complete-kids-face-care-combo-1.webp` |

**Frames at 390 × 844, concept by concept** (sketched phone-first, `library/motion/MOBILE-PARITY.md`):

| Frame | A. Out of the Pouch | B. The Fill | C. Turn It Over |
|---|---|---|---|
| Load (after the timed opening) | H1 "Kids Want To Play. Parents Want Safety.", the "we" sub-line; the pouch on a pastel sky panel with "Your Kid's Name" just printed; CTA pair docked (pouch set ₹2,499 first); proof line | H1; five ingredients above, five pale pieces below on blocks; CTA pair | "Kids Want To Play." over five pieces on blocks; CTA pair |
| 25 % | Text lifts away; the sky panel grows to the full stage; the zip pull runs along the top seam and a slit opens | Beetroot drops; the blush pan fills pink; "Beetroot Extract → Rosy Cheeks Blush" | Pieces 1–2 turned: label backs with ingredients |
| 60 % | Four bands have lifted off the print into a screen-tall arch; five pieces stand along it, labels on alternating sides, "5 pieces · 1 pouch" | Three pieces full; strawberry dropping into the lolly gloss | All five turned; "Parents Want Safety." set |
| 100 % | The arch folds down into a 4-colour rule; pieces line up in front of the pouch like the brand's staging; the docked tray opens into the buy card: pouch set ₹2,499 first, then the 5-piece kit ₹1,998 · "Type their name" | Five full pieces in a row: "Just like colorful cakes, we use edible tints." + price | Kit half-turned (both faces) + buy card |

### 1.3 Recommendation: A, Happiness Inside (approved 2026-11-21)

1. **Only Mishmash can make it.** The logo, the second most-reviewed product, the founder's daughter and the colour order of the wordmark all point at the same picture: a little one carried safely, with a name on it. None of the 8 category leaders personalises (evidence 7).
2. **It is play, not beauty.** The hero object is a toy-like pouch and five pieces that come out of it, never a child's made-up face (H-12; owner caution). The brand's own copy for the set is "made for dress-up moments & creative play".
3. **It sells a better basket.** The moment ends on two real kits, the pouch set at ₹2,499 first (owner decision 3) and the 5-piece kit at ₹1,998 beside it, so the pouch set's ₹501 step is visible and wanted. The product page repeats it as "Into the Pouch". B and C live on as quiet chapters inside A (02 Colour, 03 Safe).

| Owner rule (`OWNER-BRIEF.md` §1) | A | B | C |
|---|---|---|---|
| Premium means bright | ✅ pastel sky, cream, rainbow, marigold | ✅ cream kitchen | ✅ |
| Scroll drives a large-area transformation | ✅ a pouch-sized rainbow grows to the whole screen and five pieces travel over it | ✅ five drops, but each one is small | ⚠️ five small cards turning |
| Calm until touched | ✅ the name prints once on a timer, then still | ✅ | ✅ |
| Own photos only, no generated children | ✅ 6 cut-outs from product photos | ⚠️ ~10 ingredient cut-outs from busy composites | ✅ but every back is a designed card |
| Store that converts | ✅ ends on two priced kits; adds a personalised upsell | ✅ ends on price | ✅ ends on price |
| Its own mechanism (not KK, Underneat, PureFlow, Born Good, OWN, Silwer, MidNight) | ✅ open a container, a path grows out of its print, contents climb out, a name goes on | ✅ drop and fill | ⚠️ a two-sided flip is close to the binary family |
| Frame on play, creativity and safety | ✅ | ⚠️ "edible" must never read as "eat it" | ✅ |
| Same feel on a phone | ✅ the arch grows upward, native to portrait | ✅ | ✅ |

### 1.4 Happiness Inside, in full

**Premise.** Mishmash began when a little girl copied her mother, and the brand is named after her. Its mark is a mother carrying her little one in a pouch, and its signature gift is a pouch with the child's own name on it. The store treats every kit as **something you carry home in that pouch**: the visitor opens it, the rainbow printed on it rises over the screen, the five pieces climb out and show what they are made of, and the child's name goes on the front. The name the visitor types follows them to the bag. The hero leads with the set that pouch belongs to, the Kids Makeup Set with Personalised Pouch (₹2,499, ★ 4.7 (137)); Natural Radiance (₹1,998, ★ 4.9 (310), five pieces without the pouch) is the second ask (owner decision 3).

**Why it fits this brand, from evidence**
- **Catalogue:** a "Personalize Pouch" collection (7), three kits in stock sold "with Pouch" (₹1,699–₹2,499), the pouch alone at ₹549 (`collections.json`, `products.json`); the four look-alike kits differ only by which pieces are inside (`products__sunshine-glow-makeup-combo.md`, `products__shin-sparkle-makeup-combo.md`, `products__mishmash-naturals-kids-magical-makeup-combo.md`, product content), which makes "what's inside" the honest way to choose.
- **Imagery:** the pouch photographed front, back, with "AMAY", and with a real boy holding "GAURISH" (`personalized-pouch-1…4.webp`); every piece on its own pastel pedestal (`contact-sheet.jpg`).
- **Names and language:** "Your Kid's Name", "Keep your little one's happiness inside", "little treasures", "Mama & Kids approved, always.", "Perfect for: Birthdays, return favors, or fun weekend play with mom!" (pouch and product pages, `home.md`).
- **Founder voice:** "Like most kids, my daughter loved copying everything I did, including makeup… Mishka is my inspiration and the MISH in Mishmash Naturals ✨" (`home.md`).

**Where the "ahead of the market" feel comes from** (research synthesis table)
| Pattern | How it shows up |
|---|---|
| R1 scroll-driven transformation of the product (Aardvark's box opens, Palmo's coconut cracks) | Out of the Pouch (home), Block by Block (collection), Into the Pouch (product), all from the brand's own cut-outs as layered 2D transforms, no 3D |
| R2 chaptered worlds (Bombon's realms, Duroc's "Méli-Mélo") | Home chapters are the pouch's four rainbow bands: Play, Colour, Safe, Their name |
| R3 fact stickers on the product (Palmo, Partake) | Each piece lands with a cream sticker carrying its verbatim ingredients; the trust strip is a row of stickers with the pouch's sparkle |
| R4 scroll-linked kinetic type (Bombon, Ring Pop) | **Puff type**: chapter words and the child's name inflate from Nunito 300 to 1000 with scroll, like the logo's bubble letters; never loops |
| R5 shoppable scene | Tap a piece on the arch or on the product page to see its job and ingredients |
| R7 bright base, one accent per chapter | Cream base; one rainbow band per chapter; marigold for brand bands |
| R8 app-like transitions | Card → product page carries the product image (View Transitions ≤ 400 ms) |
| R9 the brand argued as gaps | Chapter 03 keeps the brand's own Problem / Real Need / Mishmash Way |
| R10 parent-founded origin as proof | Chapter 04: Mishka, Kanika's story, beside the pouch ask |
| UX lesson: personalisation as the edge | A name field in the hero's buy card, on the product page and in the bag |
| Avoided: R13 WebGL, R14 pre-rendered film, R15 marquees, R16 pop-ups and countdowns | — |

**What Happiness Inside is not.** Not a scheme flip (KK "Two Skies", Underneat "Nine to Nine", MidNight "Sleep to Slay"): the ground never changes mode. Not a widening passage (PureFlow): nothing opens between walls. Not a wave wash (Born Good): no wipe crosses the screen. Not a label unfold (OWN): there is no camera push and no document panels; the print stays on the pouch while a rainbow grows out of it as a path. Not a teardown (Silwer): nothing is taken apart; a container opens, its contents come out, and a name goes on. The mechanism is **open the pouch → the rainbow rises → the pieces climb out → the name prints**.

**Compared with the live site, by eye** (`audit/before/*.png`): the live home opens on a wordless video and a ₹599/₹699 clash, then a marigold product rail; the pouch appears only as a ₹549 card. Happiness Inside opens on the brand's own line as a live-text H1 ("Kids Want To Play. Parents Want Safety."), the "we" sub-line that names the category and the audience ("We make play-safe makeup for kids 3–14."), the brand's most personal object, and a priced button for the set that pouch belongs to (₹2,499). It keeps the marigold, the cocoa buttons, the pastel pedestals and the chunky serif (keep-list), and it puts "4.9 (310)", the price and Add to bag in the first phone screen of the product page.

### 1.5 Rejected, and what each one leaves behind

| Concept | Why not the lead | What survives inside A |
|---|---|---|
| **B. Pantry to Palette** | The strongest safety proof, but ~10 cut-outs from busy composites, "filling" drawn over photos, a food frame that must never read as "eat it", and the category's most common move | Chapter **02 Colour** (home) and the ingredient line on every piece's sticker |
| **C. Play Side, Safe Side** | The brand's best line, but a two-faced flip sits with the binary concepts already taken, the area is small, and it sets play against safety | The home H1 itself, the brand's line "Kids Want To Play. Parents Want Safety." (owner decision 2), and **Turn It Over** as a quiet tap on the product page's piece cards (product 5, §4.5) |
| Also weighed: **Wash Off** (paint the screen in the five shades, then wash it clean) | The wash is Born Good's wave mechanism | "Easily Washable" as a trust sticker and FAQ |
| Also weighed: **The Gap** ("not baby skin, not adult skin": a gap opens and Mishmash fills it) | A gap that opens is PureFlow's mechanism, and it frames other products negatively | The verbatim Problem / Need / Way chapter |
| Also weighed: **Just Like Mama** (a mirror: the child copies the mother's look) | Its frame is looking older (owner caution); no founder photo | "Mama & Kids approved, always." in the founder block |
| Also weighed: **Block Party** (the pedestals as toy blocks stacking into a tower) | A build-up on the home hero reads as the reverse of Silwer's teardown | The collection's moment, **Block by Block**, where stacking is the comparison itself |

### 1.6 Media for the concept (own photos, zero cost; paid options listed only)

**Cut-outs to make locally and commit before the cloud run.** `source/assets/originals/` is gitignored, so the cloud cannot see the originals. Make these on Sarthak's Mac, check each by eye at 2× on cream and on the pastel sky, and commit them to `clients/mishmashnaturals/preview/public/img/cutouts/` (WebP with alpha, ≤ 40 KB each at 2× phone size). Nothing is generated: backgrounds are removed and one printed placeholder name is painted out.

| Output | Source file (originals) | How | Notes |
|---|---|---|---|
| `pouch-front.webp` | `products/personalized-pouch-1.webp` (1080², pouch on white) | Crop away the caption text, erase the arrow tail that touches the top-left seam by hand, then `node engine/tools/cutout.js` (white ground) | **Blank the name band** ("Your Kid's Name") with the band's own canvas (clone from the clean right end of the band) so the name can be live text; keep the rainbow, sparkles and the mark untouched |
| `pouch-zip.webp` | same file | Hand-cut the silver zip pull (top right) as its own layer; patch the seam behind it with canvas | The pull travels along the seam in Out of the Pouch |
| `pouch-print-trace.json` | same file | Measure the rainbow: centre, the four band radii and widths, and the band ends, in the cut-out's pixel space | The SVG arch must sit exactly on the print at frame 0 |
| `piece-strawberry-gloss.webp` | `products/strawberry-lip-gloss-1.png` | Remove the gradient ground and pedestal: macOS Preview "Remove Background" or a hand mask (`cutout.js` needs a white ground, so it does not apply) | Gloss + its box; clean the bottom edge where it met the pedestal |
| `piece-vanilla-gloss.webp` | `products/magic-sparkle-vanilla-lip-gloss-1.png` | same | Gloss + box |
| `piece-blush.webp` | `products/natural-blush-highlighter-kids-1.png` | same | Open compact + box |
| `piece-eyeshadow.webp` | `products/golden-glow-natural-eye-shadow-1.png` | same | Open compact + box |
| `piece-balm.webp` | `products/coral-red-natural-lip-balm-1.png` | same | Tube + box |
| `nr-staged-4x3.webp` | `products/natural-radiance-ritual-complete-kids-face-care-combo-1.png` (1620²) | **Crop only** (no cut-out): about y 12–86 %, which removes the Shark Tank badge and the bottom text strip and keeps the callout labels | Product page gallery tile 1 and its LCP |
| ~~`hero-still.webp`~~ | — | **Not needed** (motion plan §4, Media). The home LCP is `pouch-front.webp` itself: an `<img>` in the prerendered HTML, on the CSS sky panel, with `fetchpriority="high"`. Export it at 600 w and 900 w. | A separate composite would add a request and a flash when it is swapped |

Also commit `logo-1.svg` and `favicon-1.svg` to `preview/public/img/brand/`. Fallback if a piece cuts badly: the same piece from the staged frame of `natural-radiance-ritual-…-1.png` (consistent light, smaller). Scale the five to their real size order, with one shared contact shadow drawn in CSS (never `drop-shadow` on a moving layer).

**Paid options (nothing in the plan depends on them; quote with the tool's own price check before any spend; never generate children):**
| Option | Helps | No-cost fallback in the plan |
|---|---|---|
| One image edit rendering the pouch open with its zip undone (Nano Banana Pro) | A literal open pouch at the end frame | Pieces rise from behind the pouch's top edge (z-order) with a drawn slit; the inside of the pouch is never shown |
| Client shoot: the five pieces and the pouch in one flat-lay, same light | Perfectly matched cut-outs | The five single shots, normalised |

---

## 2. Tokens

```css
:root {
  /* Grounds: sampled from the logo, the live theme and the pouch (sample → file) */
  --cream:      #FFF7E6; /* logo-1.svg cream fill; live #fff7e5 (current-tokens hex #3). Page ground */
  --canvas:     #F1E9D7; /* pouch canvas, sampled personalized-pouch-1.webp (#eee8d8–#f2e9da). Cards, sheets, the bag drawer */
  --marigold:   #FFC64D; /* logo-1.svg #FFC64D = live --clr-bg-accent and primary button bg. Announcement bar, trust strip, closing band, footer */
  --marigold-soft: #FFE6B2; /* live #ffe6b2. Chip fills, selected states. Cocoa on it 13.8:1 */

  /* Ink */
  --cocoa:      #331414; /* logo-1.svg outline and eyes. 15.8:1 on cream, 10.7:1 on marigold, 13.9:1 on canvas */
  --cocoa-soft: #6B4A3A; /* derived: cocoa lifted. 7.4:1 on cream, 5.0:1 on marigold. Secondary text only */
  --navy:       #1F308E; /* the pouch's name print and blue band (sampled); close to live heading #141633. 10.5:1 on cream, 7.2:1 on marigold */

  /* Rainbow: the pouch print, outer to inner (same four hues and order as the logo letters #FF334E #FFC64D #3AA076 #4D55FF) */
  --rb-red:     #E25028; /* fills and type ≥ 24 px only (3.6:1 on cream) */
  --rb-yellow:  #FAC91A; /* fills only, never text (1.5:1 on cream) */
  --rb-green:   #5E8C38; /* fills and type ≥ 24 px only (3.7:1) */
  --rb-blue:    #1F308E; /* = --navy */
  --red-ink:    #B8321A; /* derived from --rb-red for small text (sale %, errors): 5.6:1 on cream */
  --green-ink:  #3F6A22; /* derived from --rb-green for small text ("In stock", ticks): 6.0:1 on cream */

  /* Pedestal pastels: product grounds and chapter panels (sampled from the staged product shots) */
  --pink:   #F4C6E8; /* strawberry-lip-gloss-1 / natural-blush-highlighter-kids-1 lower ground */
  --lilac:  #E8CFEF; /* natural-radiance-…-1 left pedestal */
  --mint:   #C5E9D7; /* natural-radiance-…-1 top ground */
  --peach:  #F6D8BF; /* natural-radiance-…-1 right pedestal */
  --sky:    #AEE5FE; /* magic-sparkle-vanilla-lip-gloss-1 mid ground */
  --peri:   #C6CFFE; /* the single shots' top ground (vanilla, strawberry) */
  --blush:  #FFB3D5; /* logo cheek: the "added" pop, tiny fills only */
  --stage:  linear-gradient(180deg, var(--peri) 0%, var(--sky) 42%, var(--pink) 100%); /* the brand's own staging ground: hero and Into the Pouch panels. Cocoa ≥ 11:1 on all three stops */

  /* Starter surface names (preview/src/styles/tokens.css) */
  --bg: var(--cream);
  --ink: var(--cocoa);
  --metal: var(--marigold);        /* the brand accent surface */
  --haze: var(--canvas);           /* cards, sheets, drawer */
  --accent-line: var(--navy);      /* links, rules, needs-input tags */
  --focus: var(--navy);
  --ink-soft: var(--cocoa-soft);   /* fixed value (guarantees 7.4:1), not the starter's mix */
  --line: color-mix(in oklab, var(--cocoa) 14%, transparent);
  --glass: color-mix(in oklab, var(--cream) 72%, transparent);
  --chapter: var(--rb-red);        /* [data-chapter="colour|safe|name"] sets --rb-yellow | --rb-green | --rb-blue */

  /* Type: Google Fonts only, two families */
  --display: "Caprasimo", Georgia, serif;           /* the live heading face (keep-list "chunky display serif"): H1, H2, product names */
  --body: "Nunito", system-ui, sans-serif;          /* variable 200–1000: body 400–600, UI 700–800, Puff type and the name 300→1000, prices 800 tabular */
  --mono: var(--body);                              /* no mono family: numbers use Nunito tabular-nums */

  /* Type scale (phone → desktop). Nothing under 14 px */
  --fs-xs: 14px;                                 /* floor: legal lines, sticker sub-lines */
  --fs-sm: 15px;                                 /* labels, card meta, proof line */
  --fs-base: clamp(17px, .25vw + 16px, 18px);    /* body: 17 px phones */
  --fs-lg: clamp(19px, .6vw + 16px, 22px);
  --fs-h4: clamp(22px, 1vw + 18px, 28px);
  --fs-h3: clamp(26px, 2vw + 18px, 40px);
  --fs-h2: clamp(32px, 3.4vw + 20px, 68px);
  --fs-h1: clamp(38px, 5.6vw + 18px, 104px);     /* 38–40 px at 390 */
  --fs-hero: clamp(28px, 7.9vw, 60px);          /* home H1 only, one sentence per line: "Parents Want Safety." is 11.07 × the size in Caprasimo, so ≈ 31 px at 390, 28 px at 360, 60 px on desktop */
  --fs-puff: clamp(64px, 11vw + 20px, 200px);    /* chapter words */
  --lh-body: 1.55;

  /* Shape: the pouch is soft and stitched; the logo letters are bubbles */
  --radius-pill: 999px;   /* buttons, chips, stickers */
  --radius-card: 24px;    /* cards, panels, sheets */
  --radius-stage: 32px;   /* hero and pouch panels */
  --tap: 48px;
  --stitch: 2px dashed color-mix(in oklab, var(--cocoa) 22%, transparent); /* the pouch's stitch line: card and drawer edges only */

  /* Motion (confirmed by the motion director, §3; GSAP names in §3) */
  --ease-out: cubic-bezier(.16, 1, .3, 1);       /* expo.out */
  --ease-inout: cubic-bezier(.65, 0, .35, 1);    /* power2.inOut */
  --ease-land: cubic-bezier(.22, 1.2, .36, 1);   /* back.out(0.6): a soft landing with a hint of give (settle ≤ 1.3 %), once per landing, never looped */
  --ease-in: cubic-bezier(.32, 0, .67, 0);       /* power2.in: pieces falling into the pouch (§4.7) */
  --t-fast: 240ms; --t-base: 600ms; --t-slow: 1100ms;
}
[data-chapter="colour"] { --chapter: var(--rb-yellow); }
[data-chapter="safe"]   { --chapter: var(--rb-green); }
[data-chapter="name"]   { --chapter: var(--rb-blue); }
```

**Rules**
- Body text is always `--cocoa` (or `--cocoa-soft` on cream and canvas only). Rainbow colours are surfaces, arcs and big type, never small text. Yellow is never text.
- Buttons: primary is a cocoa capsule with a cream label (15.8:1), 52 px tall; secondary is a cream capsule with a 2 px cocoa outline. On marigold both stay cocoa-led. Links are navy.
- **Puff type** (chapter words, the child's name): Nunito 300→1000, cocoa face with a 4–6 px offset "shadow" in the chapter's band colour (the logo mark's own red offset outline). Decorative copies are `aria-hidden`; the real heading sits beside them in Caprasimo.
- Caprasimo for H1, H2 and product names only (one weight, 400). Never body, never under 22 px.
- Prices in Nunito 800 with `tabular-nums`; "₹" (U+20B9) is added to the self-hosted Nunito latin file by subsetting (§4 performance budget), so the 35.5 KB latin-ext file is never loaded. Check that the glyph renders.
- Product photos are never darkened, tinted or graded (owner rule). Pastel grounds come from the photos themselves.
- Balance by area: ~55 % cream and canvas, ~20 % pastel product grounds, ~12 % marigold bands, ~8 % rainbow, ~5 % cocoa.

**Palette check against shipped systems.** Refero is robots-blocked for our agent (`library/references/refero/README.md`), so the check uses the award palettes the research verified: **Hungry Tiger `#F7AC32 / #823513`** is the same marigold-on-cocoa pair as the live theme (Awwwards SOTD, card 5) and shows it can read premium; **Bombon `#ECE7F2 / #9175B8`** shows a pastel ground with one saturated accent per realm (our chapters); **Mr. Pops `#FEE5CA / #B00E2F`** and **Aardvark `#FFFFFF / #FAED8F`** confirm a warm cream base with one strong colour. Mishmash keeps a cream base, one band colour per chapter, and the full four-hue rainbow for the signature only.

**Google Fonts URL** (checked 200 on 2026-11-21; Nunito returned `font-weight: 200 1000`; both have latin-ext). Self-host the woff2 with `preload` for the display file and the Nunito latin file (`LEARNINGS.md`):
`https://fonts.googleapis.com/css2?family=Caprasimo&family=Nunito:ital,wght@0,200..1000;1,400..700&display=swap`
Not used by any earlier brand (KK Instrument Serif/Geist, Underneat Fraunces/DM Sans, Born Good Young Serif/Bricolage, PureFlow and OWN Archivo, MidNight Anybody/Figtree, Silwer Archivo/Atkinson).

**Logo:** `source/assets/originals/brand/logo-1.svg` (134 × 50) as is: never redrawn or recoloured. Favicon: `favicon-1.svg`. The mark alone (the mother and little one) may appear as a small sticker only by cropping the real SVG. In copy, never name the animal.

---

## 3. Motion principles

> The art director wrote the brief; `revamp-motion-director` completed it on 2026-11-21 (approved with the direction, 2026-11-21). The bar is KK's eclipse and kinetic wordmarks (`library/motion/RECIPES.md`, `library/benchmarks/kk/`). Phone rules: `library/motion/MOBILE-PARITY.md`. Motion must never cover or delay the first phone screens in `CRO-SPEC.md` §5.

**Feel.** Toys set down on a table. Things rise, glide on a short arc and settle once on `--ease-land`. In GSAP that is `back.out(0.6)`, a settle of 1.3 % or less: never a bounce, and never chained. Entrances take `--t-base` (600 ms), the opening about `--t-slow` (1.1 s) and UI feedback `--t-fast` (240 ms). No wobble, spin, confetti, sparkle drift or loops.

**Owner rules, as build rules**

| Rule (`OWNER-BRIEF.md` §1) | What it means in code |
|---|---|
| Calm until touched | Exactly one thing per page plays by itself, once per load, on a timer: the home **Name Print** (§4.2) and the collection header's **Shop all** puff (§4.3). The product page has no opening. There are no loops, intervals, marquees, autoplay video or autoplay carousels anywhere, and the announcement bar is static. Don't use `lightSweep` (it has an idle auto-sweep). Scrubbed scenes snap to whole beats and then stop. |
| Scroll drives the big moment | Home: **Out of the Pouch** (§4.1), a one-screen sticky frame in which the rainbow grows from a print-sized twin to an arch over the whole screen. About 70 % of a phone screen changes. The collection and product moments are scroll-driven too (§4.6, §4.7). |
| Same feel on a phone | Every moment below has a phone row. Both variants live in one section file under `mm.add()`. Gate: `motion-parity.js`. |
| Smooth on his screens | No canvas and no WebGL. The only element repainted every frame is the hero arch SVG, and only during its rise and fold: at most one viewport, 4 paths, no filters. Everything else is `transform` / `opacity` on at most 12 composited layers. `will-change` is set only while the hero is active. Never put `filter: drop-shadow` or `box-shadow` on a moving layer: the contact shadow under the pieces is a static radial-gradient ellipse. |
| Reduced motion | The page is complete and static. Every moment shows its finished frame (listed per moment), nothing is left at opacity 0, and there is no sticky runway. |
| Conversion first | The LCP image, H1, hero CTAs and proof line are server-rendered and **never** start at opacity 0. The CTA pair can be tapped at every scroll position of the hero (§4.1, docked tray). The product buy block (P3–P10) has no motion at all, and the product sticky bar appears only after the main button has scrolled away. |
| No generated media | Every moving image is the brand's own photo, cut out (§1.6). The arch, slit, blocks and rule are drawn in SVG or CSS. |

**Stack** (no new npm dependencies)

| Layer | Use here | Notes |
|---|---|---|
| GSAP + ScrollTrigger | Out of the Pouch (scrub + label snap), Puff type, Block by Block (desktop), Into the Pouch (desktop), staggered reveals | Already in the starter. Set `ScrollTrigger.config({ ignoreMobileResize: true })` and `invalidateOnRefresh: true` on every scene that measures. |
| CSS `position: sticky`, not `pin: true` | The home hero frame (the only sticky stage on the site) | No pin-spacer jumps on iOS. ScrollTrigger still scrubs the scene. |
| GSAP Flip | `flipReflow` on collection chips; `Flip.fit(…, { getVars: true })` for the hero's pouch and tray slots | Imported by the starter. |
| `playInView` (starter) | Phone versions of §4.4, §4.6, §4.7 | Threshold .5–.6. Use `tapToReplay: false` where the element holds links. |
| CSS transitions + `initReveals` | Reveals, hovers, Turn It Over, sticky bars | 0 KB JS. |
| Cross-document View Transitions | Card → product: the card image morphs into gallery tile 1 (≤ 400 ms) | `@view-transition { navigation: auto }`. Set `view-transition-name` on the tapped card's image only (in `pageswap`) and on product tile 1. Browsers without support get a plain page load. |
| Lenis | Desktop only (`DESKTOP_MQ`), loaded by a **dynamic import** inside `initLenis()` | Phones never download it (5.5 KB gz). If Lenis and ScrollTrigger's snap fight, snap with `lenis.scrollTo(labelY, { duration: .5 })` on `scrollEnd` instead. |
| Video, canvas, WebGL, Lottie | **None** | See "Video hero" below. |

**Properties.** Animate only these:
- `transform` and `opacity`.
- `clip-path`, briefly, on small elements, or on the hero sky for the first 10 % of the runway.
- SVG `stroke-dashoffset`.
- The hero arch's path `d` (4 paths).
- The `wght` axis, on short words only (15 letters or fewer), inside boxes whose width is locked at the final weight with `contain: layout paint`, so no line reflows.

**Tokens** (§2, confirmed; one added)

| Token | CSS | GSAP | Use |
|---|---|---|---|
| `--ease-out` | `cubic-bezier(.16,1,.3,1)` | `expo.out` | Entrances, glides, sheets |
| `--ease-inout` | `cubic-bezier(.65,0,.35,1)` | `power2.inOut` | Zip pull, Turn It Over |
| `--ease-land` | `cubic-bezier(.22,1.2,.36,1)` | `back.out(0.6)` | A piece or block landing (settle ≤ 1.3 %, once) |
| `--ease-in` **(new)** | `cubic-bezier(.32,0,.67,0)` | `power2.in` | Pieces falling into the pouch (§4.7) |
| `--t-fast` / `--t-base` / `--t-slow` | 240 / 600 / 1100 ms | .24 / .6 / 1.1 | Feedback / entrances / the opening |

**Reduced motion and Save-Data.**
- `prefers-reduced-motion: reduce`: no runway, scrub, snap, puff, turn or fly. Each moment renders its end frame and taps swap state at once. View Transitions are off.
- The hero scene and its reduced-motion layout use **the same DOM**: JS positions the stickers, pieces and buy card in the scene; without that, CSS lays them out as a normal block. There is no duplicate copy.
- **Save-Data:** motion stays, because it costs no media beyond the five pieces, which are content. The stall film never preloads: poster only, with the label "Play · 2.4 MB". `preloadNear` is skipped.

**Before JS.** The hero runway exists only while the scene is live. In CSS the hero section is one screen tall; `hero.js` adds `data-live`, which sets the runway height, after it has built the timeline. If the module fails, the visitor gets a normal static page, never a dead scroll.

**Gates the builder runs:**
1. `node engine/tools/motion-parity.js mishmashnaturals home collection product`: no section loses its motion on the phone, phone motion ≥ 60 % of desktop, ≤ 10 % long frames at 4× CPU, CLS ≤ 0.1, 0 px overflow, reduced-motion pass.
2. `node engine/tools/cro-probe.js mishmashnaturals`: the hero CTAs are inside 844 px at every stop of the runway, and product P3–P10 are uncovered.
3. By eye on Sarthak's screens: the MacBook Air (1470 × 840 at 2×) and the 1920 × 1080 30 Hz monitor. In Chrome's Performance panel, no frame may go over 33 ms during the arch rise.

Sections carry the `data-section` names the gates report: `hero`, `trust`, `play`, `kits`, `colour`, `safe`, `proof`, `name`, `faq`, `capture`, `close`; `coll-head`, `chips`, `grid`, `ladder`, `bundles`; `buy`, `delivery`, `highlights`, `into-pouch`, `inside`, `details`, `reviews`.

## 4. Signature moments

Each page has one hero moment: **home §4.1**, **collection §4.6**, **product §4.7**. §4.2–§4.5 and §4.8 support them. Everything else is a plain `[data-reveal]`: 600 ms, `--ease-out`, 16 px rise, 90 ms stagger. **Large area** means the share of the screen that changes at the moment's peak.

### 4.1 Out of the Pouch (home hero): the site's signature

- **Where:** Home §5 row 1.
  - **At load,** the visitor sees the first screen from CRO §5, unchanged: the H1 "Kids Want To Play. Parents Want Safety.", the sub-line "We make play-safe makeup for kids 3–14.", the cream pouch on the pastel sky with "Your Kid's Name" printed on it (§4.2), the two CTAs (pouch set ₹2,499 first, then the 5-piece kit ₹1,998) and the proof line.
  - **As they scroll:**
    1. The copy lifts away and the sky fills the screen.
    2. The silver zip pull runs along the top seam and a slit opens.
    3. **The print's rainbow rises out of the open pouch**, an exact twin of the print, and grows into an arch over the whole screen.
    4. The five pieces climb out one by one and land along the arch. A card names each one and lists its ingredients.
    5. The arch folds flat into a four-colour shelf, the pieces line up on it in front of the pouch, and the CTA tray opens into the buy card.
- **Change from the brief:** the bands rise **from behind the pouch, out of the open zip**, instead of peeling off the printed face.
  - It is the same picture at the moment it appears: a twin of the print, measured from `pouch-print-trace.json` (§4.1a).
  - It avoids a double image on the face and a front/back layer swap.
  - It states the concept literally: what was inside comes out.
  - The print stays on the pouch the whole time.
- **Opening:** only §4.2 plays by itself. The H1, sub, CTAs and proof line are static at first paint and do not rise (the brief had the H1 words rise; dropped for LCP and "tappable from the first frame").
- **Frame:** a sticky frame of exactly `100svh` (phone) or `100vh` (desktop).
  - **Runway** (scroll while the frame is stuck): **phone 160svh**, section 260svh; **desktop 220vh**, section 320vh. The brief said about 140svh; the extra 20svh gives each piece about 85 px of thumb travel.
  - **Range:** the timeline runs from `top top` (after the 92 px bar and header have scrolled away) to `bottom bottom`.
  - **Scrub:** `0.3` on phones, `0.6` on desktop (with Lenis).
- **The CTA tray:** the primary CTA "Shop the set with their name · ₹2,499" (the pouch set, owner decision 3), the secondary "Or just the 5-piece kit · ₹1,998 ›" (Natural Radiance) and the proof line form one element (152 px: 52 + 4 + 48 + 6 + 42).
  - During `open` it glides (transform only) from its first-screen position to a dock at the frame bottom (`bottom: max(12px, env(safe-area-inset-bottom))`).
  - It stays docked, and at the end it becomes the buy card's footer. It is never faded and never `inert`.
  - The home sticky bar appears only after the whole hero section has gone (`mountBar(bar, heroSection)`), so the bar and the tray never overlap.

**Timeline** (progress through the runway; the same labels on both sizes)

| Progress | Beat | What moves (transform / opacity unless noted) |
|---|---|---|
| 0 | `start` | The load frame |
| 0–0.12 | **open** | H1 and sub-line: y 0 → −32 px, opacity → 0 (0–0.06). Sky panel `clip-path: inset(… round 32px)` → `inset(0 round 0)` (0–0.10; the only clip animation). Pouch → its stage slot and tray → its dock (`Flip.fit` vars computed on refresh, 0–0.12). The header hides (`hideOnScroll`). |
| 0.08–0.20 | **unzip** | The zip pull travels right → left along the seam to 22 % of its length (`power2.inOut`). The slit grows `scaleX` 0 → 1 from the right, behind the pull: a 6 px (phone) / 10 px (desktop) capsule in `color-mix(in oklab, var(--cocoa) 28%, var(--canvas))`. |
| 0.16–0.40 | **rise** | Arch geometry G0 → G1 (§4.1a), `power3.out`. The cap crosses the seam at about 0.18, then climbs and widens. The 4 paths' `d` changes. |
| 0.34–0.66 | **climb** | Piece *i* (0–4) starts at 0.34 + 0.05 *i* and lasts 0.12. First 40 %: it rises out of the slit to seam − 0.55 h, scale .7 → .85, `power2.out`. Last 60 %: it glides to its anchor (x `power2.inOut`, y `power3.out`, which makes an arc), scale → 1, settling on `back.out(0.6)`. After it lands (+0.01, over 0.03), the ingredient card updates and a dashed curl draws from the card to the piece (`drawOn`). Order: blush, vanilla gloss, strawberry gloss (the crown), eyeshadow, coral balm. |
| 0.66–0.84 | **dwell** | Nothing moves: reading time. That is 18 % of the runway, about 240 px of thumb travel on an 844 px phone. |
| 0.84–0.94 | **fold** | The card and the curl fade (0.84–0.86). The legs retract, then the arch flattens into the four-stripe shelf at the buy card's top edge (G1 → G2). At 0.85 the pieces switch to in front of the pouch (z-index; none overlaps the pouch at that moment), then travel to the shelf and stand on it in size order in front of the pouch's lower third. One static contact-shadow ellipse fades in. The zip pull runs back (the pouch closes) and the slit goes back to `scaleX` 0. |
| 0.86–0.96 | **card** | The tray's background panel grows upward into the card (`scaleY`, origin bottom). The card body is revealed from the top (`clip-path: inset(100% 0 0 0)` → `inset(0)` on a small element). Its buttons lose `inert` at 0.92. |
| 0.96–1 | `end` | Nothing moves. The frame unsticks and scrolls away with the card. |

- **Snap:** `snap: { snapTo: 'labelsDirectional', duration: { min: 0.2, max: 0.6 }, delay: 0.1, ease: 'power1.inOut' }`, with labels at 0, 0.12, 0.40, 0.46, 0.51, 0.56, 0.61, 0.66, 0.75, 0.96 and 1. A scroll never rests mid-flight, and each snap finishes one beat (340 px or less).
- **Ingredient card** (one card that updates as each piece lands; full verbatim lists in the brand's order, from `products__mishmash-playsafe-makeup-combo-copy.md`):

  | Piece | Ingredients |
  |---|---|
  | Rosy Cheeks Blush | Beetroot Extract, Kaolin Clay, Shea Butter, Vitamin E |
  | Vanilla Lip Gloss | Castor Oil, Cocoa Butter, Tomato Seed Oil, Vanilla Extract, Vitamin E |
  | Strawberry Lip Gloss | Cocoa Butter, Tomato Seed Oil, Strawberry Oil, Vitamin E |
  | Golden Glow Eyeshadow | Mica, Iron Oxides, Kaolin Clay, Shea Butter, Natural Food-Grade Gold Colour |
  | Coral Red Lip Balm | Beetroot Extract, Tomato Seed Oil, Strawberry Oil, Vitamin E |

  The brief's stickers shortened these lists (for example, Golden Glow without Mica and Iron Oxides). A short list labelled "ingredients" reads as complete, so the card shows each full list. Style: name 17 px Nunito 800, list 15 px, cream capsule card with a 2 px cocoa outline, plus the counter "3 / 5". In the dwell it reads "5 pieces · 1 pouch" and "Tap a piece to see its ingredients" (our line; owner-approved 2026-11-21). Tapping or clicking a piece (48 px hit area) shows its list again and puts a 2 px ring on the piece.
- **Desktop (≥ 1024 px, landscape):**
  - **Load frame:** copy in the left 6 columns (the two-sentence H1 at `--fs-hero`, at most 60 px, needs about 665 px for "Parents Want Safety."); the sky stage in the right 6 columns with the pouch, at most 460 CSS px wide (which keeps the 890 px cut-out at 1.9× or more on 2× screens).
  - **Risen frame at 1440 × 900:**
    - **Tray:** centred at the bottom, CTAs side by side (780–876).
    - **Pouch:** centred above the tray (about 440 wide, 478–768).
    - **Arch:** springs from the print line (y ≈ 599), outer radius 527, four 40 px bands, legs running off the bottom edge beside the pouch.
    - **Pieces:** `clamp(120px, 15vh, 170px)` tall, on the cap at 162°, 126°, 90°, 54° and 18°. Each has a 17 px name tag on the side facing the centre.
    - **Ingredient card:** 360 px wide, in the middle of the arch. During the dwell the pouch eases down to 0.75 scale so the card never covers it.
  - **End frame:** a centred 560 px column with the "What's inside" line, the pouch (about 380 wide), the pieces on the shelf, and the card (both kits side by side, the pouch set first, "Type their name ›", the CTA row).
- **Phone translation (< 1024 px; tablets use it too), same feel, same payoff:**
  - **Same technique:** sticky frame, scrub and snap. Everything moves vertically; the frame is exactly one screen and nothing travels sideways.
  - **Risen frame at 390 × 844:**
    - **Header:** hidden, with 64 px clearance kept for when it returns.
    - **Tray:** docked at 682–832.
    - **Pouch:** 300 × 198 at 472–670.
    - **Arch:** outer radius `min((W − 30)/2, 0.36 H)` = 180, four bands of `clamp(18px, 5.6vw, 26px)` = 22 px, centre y 244. The legs run down behind the pouch, so the rainbow grows **out of** the pouch, taller than wide: about 360 × 410 visible above it.
    - **Pieces:** 84 px tall, at the top of the left leg (cx − ρc, cy + 12), at 140°, at the crown, at 40°, and at the top of the right leg. All five sit in the top half, so the ingredient card (260 × at most 150, centred at about 310–462) has the space between the legs and above the pouch.
  - **Names:** a 360 px arch leaves no room for five 17 px labels, so the phone shows one ingredient card at a time and recalls names by tap. Desktop also shows the name tags.
  - **Short screens** (`max-height: 720px`, for example 390 × 664 and 360 × 640):
    - The pouch is at most 26 % of the frame.
    - During climb and dwell, the pouch sinks until only its top 40 % shows above the tray, which frees space for the card; it rises back for the end frame.
    - Each of the card's two kit rows becomes one line (name, price, Add).
  - **End frame:**
    - At the top: "In the set: 2 lip glosses · blush · eyeshadow · lip balm · Personalized Pouch" (from the pouch set's own "1 Kit (6 Products): 2xLip Gloss - 12 ml, Blush - 2 g, Eyeshadow - 2 g, Lip Balm - 3 g, Personalized Pouch - 1 unit").
    - The pouch, with the five pieces standing on the shelf in front of it.
    - The card at about 472–832: two rows with ★ rating, price and Add, in this order: **Kids Makeup Set with Personalised Pouch** · 5 pieces + Personalized Pouch · ★ 4.7 (137) · ₹2,499 (₹4,628 struck) · Add; then **Natural Radiance Makeup Combo** · 5 pieces · ★ 4.9 (310) · ₹1,998 (₹3,701 struck) · Add. Then "Type their name ›", the CTA pair and the proof line. The Natural Radiance row never mentions the pouch.
  - **Duration:** the opening takes 1.1 s; the scene is about 2 screens of thumb travel.
- **Name field (change from the brief):** the card's "Type their name ›" is a button, not an input. It opens the **name sheet**, a canvas bottom sheet on phones and a right-hand sheet on desktop, holding:
  - the pouch, printing the name live (§4.2), and the input;
  - "Add the pouch set · ₹2,499" and "Or just the pouch · ₹549";
  - "*Our team will call you for name confirmation".

  An input inside a scrubbed sticky frame would let the iOS keyboard scroll the page and scrub the scene.
- **Reduced-motion end state:** there is no runway. The hero is the load frame with the name already printed. Below it, in the same section, comes a static block:
  - the four-stripe rule;
  - the five pieces, each with its name and full ingredient list (phone: five rows, each a 64 px cut-out with its text; desktop: five columns);
  - the buy card.

  Nothing is left at opacity 0.
- **Technique:**
  - GSAP timeline + ScrollTrigger on a CSS-sticky frame, using the existing `scrub(trigger, vars, build)` with `start: 'top top'`, `end: 'bottom bottom'` and `snap`.
  - `Flip.fit` for the slot fits.
  - Brand module `sections/hero/arch.js` for the arch geometry (§4.1a).
  - NEW HELPERS `drawOn` (the curl) and `puffLetters` (§4.2).
  - Desktop and phone live in one file under `mm.add(…)`.
- **Cost:**
  - **JS:** about 6 KB gz of brand code.
  - **Phone media, about 95 KB:**
    - `pouch-front` at 600 w, ≤ 40 KB: the LCP.
    - `pouch-zip`, ≤ 3 KB.
    - Five pieces at about 200 px tall, ≤ 10 KB each, `fetchpriority="low"`.
  - **Desktop media, about 190 KB:** the pouch at 900 w (≤ 75 KB) and the pieces at 360 px tall (≤ 22 KB each).
  - **Per frame:** at most 4 path `d` writes (rise and fold only) and at most 10 transforms.
  - **LCP risk: low.** The LCP is the pouch `<img>` in the prerendered HTML (see the budget).
  - **Large area:** about 70 % of a phone screen changes during the rise, because the sky fills the screen and the arch covers 360 × 410; about 60 % on desktop.
- **motion-parity.js check:**
  - Section `hero` moves at every stop inside the runway, on both sizes.
  - Phone pixel change there is at least 60 % of desktop (expected about 0.9–1.1).
  - No more than 10 % long frames while the thumb scroll crosses the runway at 4× CPU.
  - The reduced-motion pass finds the pieces, the ingredient text and the buy card visible.
  - The filmstrip frames each show a whole beat (snap).
  - `cro-probe`: both CTAs are inside 844 px at every stop.

### 4.1a Out of the Pouch: path geometry (`pouch-print-trace.json`)

The arch must first appear as the print's twin, so its first geometry is measured from the print. Measure it when the cut-outs are made (§1.6) and commit `preview/public/img/cutouts/pouch-print-trace.json` next to `pouch-front.webp`.

**Method** (run on the source by the motion director on 2026-11-21; the numbers below are provisional):
1. Classify each pixel as one of the four sampled band colours (Δ RGB < 75).
2. From a seed centre, cast a ray every 2° from 8° to 172°.
3. Fit a circle (least squares, Kåsa) to each of the three **inner** boundaries: red/yellow, yellow/green and green/blue. These are crisp (rms ≤ 1.3 px).
4. Set the outer and inner edges at the fitted boundaries ± one band width. Measured directly, those two edges are noisy (rms about 8 px) because of the fabric edge and the mark.
5. Accept the trace when the three centres agree within 3 px and each rms is ≤ 1.5 px.
6. Check by eye at 2×: draw the four arcs over the cut-out. The overlay should disappear into the print.

**Provisional values**, in source px of `products/personalized-pouch-1.webp` (1080 × 1080; the file is a JPEG despite its extension). Replace `crop` with the cut-out's crop box in source px; the builder maps through it.

```json
{
  "source": "products/personalized-pouch-1.webp", "frame": [1080, 1080],
  "crop": { "x": 0, "y": 0, "w": 1080, "h": 1080 },
  "body": { "x0": 86, "y0": 252, "x1": 976, "y1": 836 },
  "seam": { "y": 262, "x0": 130, "x1": 950 },
  "zipPull": { "x0": 848, "y0": 142, "x1": 944, "y1": 268, "slider": [930, 262] },
  "arch": { "cx": 555.0, "cy": 483.6, "edges": [208.7, 172.7, 136.7, 100.7, 64.7], "band": 36.0,
            "colors": ["#E25028", "#FAC91A", "#5E8C38", "#1F308E"], "sidesTo": 496, "fitRms": [0.85, 0.92, 1.22] },
  "nameBand": { "y0": 497, "y1": 650, "text": { "x0": 211, "y0": 538, "x1": 867, "y1": 604 } },
  "legs": { "y": [660, 700, 740],
            "edges": [[312, 362.5, 409.5, 454.5, 497, 592, 630, 677.5, 724.5, 771],
                      [259, 329.5, 384, 436.5, 487.5, 592, 644, 696, 748.5, 812],
                      [149, 275.5, 344.5, 409.5, 472.5, 598, 658.5, 723.5, 790.5, 908]] },
  "mark": { "x0": 515, "y0": 310, "x1": 600, "y1": 470 }
}
```

**What the values describe:**
- **The arch:** a semicircle of four 36 px bands centred at (555, 484), with band edges at radii 209 / 173 / 137 / 101 / 65 (red outermost). Its sides run straight down to the name band at y 496.
- **The name band** (y 497–650): blank in the cut-out; it holds the live name. Navy, Nunito 900, fitted to the old text box (211–867 × 538–604, which is type of about 94 px in source).
- **The legs:** below the name band they flare outward to the peach base. Each row of `legs.edges` lists the ten band edges from left to right. Only the closing echo (home 12) uses them.
- **Zip pull and mark:** both bounding boxes are approximate (the mark was measured by eye).

**Screen mapping:** `k = pouchImg.width / crop.w`. A source point (sx, sy) sits at (pouchBox.left + (sx − crop.x)·k, pouchBox.top + (sy − crop.y)·k). Recompute it on every ScrollTrigger refresh.

**The arch path** lives in brand module `sections/hero/arch.js`: one `<svg>` the size of the frame with `contain: strict`, holding 4 `<path>`s with `fill: none`, butt caps, stroke = the band colour, and `stroke-width` = band width + 0.5 px so seams never show.

- **Geometry:** a geometry is { cx, cy, Ro, w, L }: centre, outer radius, band width and leg length. Band *i* (0 = red … 3 = blue) runs on radius ρᵢ = Ro − w(i + 0.5), with path `M cx−ρᵢ,cy+L V cy A ρᵢ ρᵢ 0 0 1 cx+ρᵢ,cy V cy+L`.
- **G0, the print twin (hidden):** cx is the print's centre on screen, Ro = 208.7·k, w = 36·k, and L reaches the pouch bottom. cy is lowered so the cap's top sits 4 px under the seam, fully behind the pouch.
- **G1, risen:**
  - **Phone:** Ro = min((W − 30)/2, 0.36 H), w = `clamp(18px, 5.6vw, 26px)`, cy = 64 + Ro. The legs reach down to the print line, behind the pouch.
  - **Desktop:** cy = the print line, Ro = min(0.42 W, cy − 72), w = `clamp(32px, 2.8vw, 48px)`. The legs reach the frame bottom + 8 px.
- **Rise (G0 → G1):** interpolate cx, cy, Ro, w and L through one `power3.out` proxy, scrubbed. Write the 4 `d` strings only when the proxy changes.
- **Fold (G1 → G2):**
  1. In the first 40 % of the fold, L → 0.
  2. Then the cap flattens. The outer band's chord C goes from 2Ro to the card width − 48, and its sagitta h goes from Ro to 0. The radius is R = (C²/4 + h²)/(2h). The bands stay concentric at R − w(i + 0.5) over the same angle, w → 3 px, and the chord's baseline moves to the card's top edge.
  3. Below h = 0.5 px, draw straight lines `M x0,yᵢ H x1`.

  G2 is the card's four-stripe top rule, which stays as that element afterwards.
- **Anchors:** pieces sit on the stack's middle radius ρc = Ro − 2w, at the angles above (θ measured from the +x axis, with y up), or on a leg at x = cx ∓ ρc.
- **Plan B**, if the rise breaks the frame budget on his screens:
  - The cap becomes one prebuilt SVG at G1 size, scaled up from G0 with `transform` only.
  - Each leg becomes a four-stripe `div` scaled in Y.
  - This runs purely on the compositor, but the risen arch keeps the print's chunky ratio: each band is 17 % of the radius, so about 31 px on a phone and about 90 px on desktop.

### 4.2 The Name Print (home opening; every name field)

- **Where:** in the home hero, the pouch's name band (the opening). It also runs live wherever a name is typed: the hero name sheet, home 08 "Their name", and product 4 "Into the Pouch". The navy name prints onto the blank band letter by letter, and each letter puffs from thin to bold like the pouch's own print.
- **Trigger and timing:**
  - **Start:** the opening begins 200 ms after both `heroImg.decode()` and `document.fonts.load('900 1em Nunito')` resolve. If they haven't resolved 2,000 ms after `DOMContentLoaded`, the name is shown already printed with no animation. It is never a gate.
  - **Letters:** "Your Kid's Name" has 15 characters, staggered 45 ms. Each letter takes 420 ms on `--ease-out`: scale .55 → 1, y 10 → 0 px, `wght` 300 → 900, and opacity 0 → 1 within its first 120 ms. The whole print takes about 1.05 s and then never moves again.
  - **On input:** the new letter puffs (420 ms) and deleted letters vanish at once. If the name would overflow the band, the line refits with `transform: scale()` over 240 ms (the fit is measured at weight 900).
  - **Allowed names:** letters, spaces and hyphens, up to 12 characters in the preview.
- **Technique:**
  - NEW HELPER `puffLetters` (below), plus brand `lib/name.js`: one `sessionStorage` store, to which every pouch on the page subscribes.
  - The letters are prerendered as `aria-hidden` inline-blocks with one visually hidden clean copy, and their widths are locked at weight 900.
  - The HTML holds the letters in their final state. A `.js` + `(prefers-reduced-motion: no-preference)` CSS rule sets them to opacity 0 before first paint. A CSS safety animation shows them at 3 s if the script never runs.
- **Phone translation:** identical. The letters are about 28 px on the 300 px pouch, above the 14 px floor. **Payoff frame:** the same printed name.
- **Reduced-motion end state:** the name is printed at load, and typed letters appear at once.
- **Cost:**
  - JS: about 1.2 KB gz (helper + name store). No media.
  - LCP risk: none (the LCP is the pouch image).
  - Large area: small by design, because it is the one beat that plays by itself.
- **motion-parity.js check:** the print finishes before the tool's first stop (1.8 s after load). Check that filmstrip frame 0 shows the printed name on both sizes, and that the reduced-motion pass finds nothing hidden.

### 4.3 Puff type (home chapters; collection header)

- **Where:**
  - **Home:** the chapter words Play · Colour · Safe · Their name (home rows 3, 5, 6 and 8), set huge beside their Caprasimo headings. Each one inflates from thin to its heaviest weight as it scrolls in, with its band-colour offset shadow and a rainbow arc segment drawing above it.
  - **Collection:** "Shop all", behind the H1, puffs once on load. This is the collection page's opening.
- **Trigger and timing:**
  - **Home:** scrubbed from the word's `top 90%` to `top 50%` (about 40 % of the screen), `wght` 300 → 1000, scrub 0.5. The arc draws over the same range: an SVG segment in the chapter's band colour, 10 px on phones and 16 px on desktop. Motion stops when the scroll stops.
  - **Collection:** `puffLetters(el, { from: 300, to: 1000, stagger: .06, duration: .6 })`, once, after fonts load. If fonts haven't loaded within 1.5 s, the word shows at 1000 with no animation.
- **Technique:**
  - Existing `breatheType(word, { from: [300, 0], to: [1000, 0], start: 'top 90%', end: 'top 50%', scrub: .5 })`. Nunito has no `opsz` axis, so the second value is ignored.
  - NEW HELPER `drawOn` for the arc.
  - The offset shadow is a static `text-shadow: 5px 5px 0 var(--chapter)` with no blur.
  - The word is `aria-hidden`; its box width is fixed at weight 1000 with `contain: layout paint`.
- **Phone translation:** the same scrub. The word is 64–80 px on one line (`--fs-puff`); "Their name" wraps inside its own box. **Payoff frame:** the same (word at 1000, arc drawn).
- **Reduced-motion end state:** words at 1000, arcs drawn.
- **Cost:** about 0.6 KB gz (`drawOn`) on top of the existing helper; one word's text is repainted per frame. No media. **Large area:** the word and arc span the full phone width, about 20 % of the screen.
- **motion-parity.js check:** the `play`, `colour`, `safe` and `name` sections log style changes on both sizes. The collection's `coll-head` is checked in filmstrip frame 0.

### 4.4 Where the colour comes from (home 02)

- **Where:** home row 5. Five piece cards stand on their pastel grounds. As the row enters, each piece rises onto its pedestal, its ingredient sticker (full verbatim list) slides in beside it with a dashed curl (the brand's own callout arrows on `natural-radiance-…-1`), and the FAQ line "Just like colorful cakes, we use edible tints…" sets word by word.
- **Trigger and timing (desktop):** plays once, when the row is 40 % in view. Per card:
  - the piece moves y 24 → 0 px over 600 ms, `back.out(0.6)`;
  - the sticker moves x −12 → 0 px and fades in over 600 ms, `--ease-out`, starting at +150 ms;
  - the curl draws over 500 ms, starting at +300 ms.

  The five cards are staggered 120 ms. The FAQ line uses `wordRise` once.
- **Technique:** a GSAP timeline + ScrollTrigger (`once: true`), NEW HELPER `drawOn` (dashed), and the existing `wordRise`.
- **Phone translation:** one card per row. `playInView(card, build, { threshold: .5, replay: false, tapToReplay: false })` plays the same 0.9 s scene for each card as it enters, and `wordRise` sets the line. **Payoff frame:** the same five cards with their stickers and curls.
- **Reduced-motion end state:** everything in place.
- **Cost:** about 0.5 KB gz. The five piece cut-outs are lazy (the same files as the hero, so cached), plus the swatch photo (lazy, about 35 KB on phones). **Large area:** about 35 % of a phone screen per card.
- **motion-parity.js check:** `colour` moves on both sizes.

### 4.5 Turn It Over (product 5; tap)

- **Where:** product row 5, "What's inside".
  - **Front of each piece card:** the photo, the name, its "Key Benefits" job and its **ingredients, verbatim**. The CRO add-on asks for the ingredients beside the photo.
  - **Back:** a "Turn over ↻" button turns the card to its cream back, which carries that piece's **How to use** (verbatim) and "Tip: Wash off easily with mild soap and water". Tapping again turns it back.
- **Change from the brief:**
  - The turn no longer hides the ingredients (CRO-SPEC).
  - It is **not** used on home 03's Problem / Real Need / Mishmash Way cards, where it would hide the brand's argument behind taps. Those cards get a three-step reveal instead (§5 updated).
- **Trigger and timing (desktop, `(hover: hover)`):**
  - **Hover:** the card lifts −4 px and the turn chip fades in (240 ms).
  - **Turn:** click, Enter or Space on the 48 px button turns the card `rotateY` 0 → 180° over 400 ms on `--ease-inout`, with `perspective: 900px`, `preserve-3d` and `backface-visibility: hidden`.
- **Technique:** a CSS transition on a class that a 10-line handler toggles. The hidden face is `inert`, and the button carries `aria-pressed`. No GSAP.
- **Phone translation:** there is no hover, so the button is always visible and a tap anywhere on the card toggles it. The turn is the same 400 ms. **Payoff frame:** the same back face.
- **Reduced-motion end state:** no rotation; the faces swap at once. The How to use text also sits in Product 6 (an accordion, open by default), so no content can be reached by tap only.
- **Cost:** about 0.3 KB; no media. **Large area:** one card per tap (about 45 % of the phone's width).
- **motion-parity.js check:** the turn isn't scroll-driven, so check that the reduced-motion pass shows all front-face text, and test the turn by hand at 390 and 1440.

### 4.6 Block by Block (collection): the page moment

- **Where:** collection row 5, "Which kit is theirs?". Pastel toy blocks drop and stack into a ladder of kits by piece count, one block per piece, coloured by type:
  - gloss `--pink`, blush `--peach`, eyeshadow `--mint`, balm `--lilac`;
  - name pouch: canvas with the four-stripe rule.

  So the difference between look-alike kits shows as colour: Natural Radiance has two pink glosses, Kids Magical has two lilac balms. Each rung's name, rating, price and Add stay still.
- **Trigger and timing (desktop):**
  - **Layout:** eight towers side by side (2 · 3 · 4 · 4 · 5 · 5 · 5 + pouch · 6), no pin.
  - **Scrub:** one timeline, scrubbed from the section's `top 80%` to `top 25%` (about 55vh), scrub 0.6.
  - **Blocks:** each falls from y −140 px (opacity 0 → 1 in its first 20 %) and settles on `back.out(0.6)`. They stack bottom-up, tower by tower from left to right, 0.04 apart.
  - **Labels:** never move.
- **Technique:** a GSAP timeline + ScrollTrigger (existing `scrub`). The blocks are CSS, with no images, and each carries a 15 px type word.
- **Phone translation:** the rungs become rows (no towers, no sideways travel), and each row's blocks stack **sideways** as the row enters:
  - `playInView(row, build, { threshold: .6, replay: false, tapToReplay: false })`;
  - blocks move x −24 → 0 and fade in over 360 ms on `back.out(0.6)`, staggered 70 ms (0.8 s or less per row);
  - name, rating, price and the 48 px Add sit under the blocks and stay still.

  **Payoff frame:** the same full ladder.
- **Reduced-motion end state:** the towers and rows are already built.
- **Cost:** about 1.2 KB gz; no media. LCP risk: none (it sits below the grid). **Large area:** about 40 % on desktop (eight towers across the screen), about 25 % per row on phones.
- **motion-parity.js check:** `ladder` moves on both sizes, and the phone logs at least 15 % of desktop's hits.

The collection's quieter beats:
- Chips use the existing `flipReflow` (600 ms, the same on phones).
- Grid rows use `[data-reveal]`.
- Card hover shows a second frame (CSS, `(hover: hover)` only).

### 4.7 Into the Pouch (product): the page moment

- **Where:** product row 4, below the buy block. The price and Add to bag are already in the first screen and never move. This scene is the bookend of §4.1:
  1. The five pieces hover in a row above the open pouch and drop in one by one.
  2. The zip closes and the name prints.
  3. Then comes "Make it theirs." with the pouch set and the single pouch, priced.
- **Trigger and timing (desktop):**
  - **Layout:** two columns, the pouch stage in the left 6 and the copy in the right 6. No pin.
  - **Scrub:** one timeline, scrubbed from `top 70%` to `center 45%` (about 65vh), scrub 0.6.

  | Progress | What happens |
  |---|---|
  | 0–0.12 | Nothing moves: the pieces are visible in their row and the slit is open. |
  | 0.12–0.66 | Piece *i* falls at 0.12 + 0.1 *i*, for 0.14 each: y to seam + 0.6 h on `--ease-in`, x converging on the slit, scale → .85. It disappears behind the pouch's top edge. |
  | 0.66–0.82 | The zip pull runs left → right and the slit closes. |
  | 0.84 | The name prints once (`puffLetters`, time-based). It stays printed if the visitor scrolls back. |

  The copy, the prices and both buttons stay still and tappable throughout.
- **Technique:** a GSAP timeline + ScrollTrigger (existing `scrub`), `puffLetters`, and the same pouch layers and trace as §4.1.
- **Phone translation:** one inline stage (358 × about 250) above the copy.
  - `playInView(stage, build, { threshold: .5 })` plays the same scene in 2.8 s: drops of 0.5 s each at 0.22 s stagger, the zip in 0.5 s, the name in 0.9 s.
  - It replays when the stage re-enters and when it is tapped.
  - The name field sits under the stage, and typing prints on the stage's pouch live.

  **Payoff frame:** the same closed pouch with the name, beside the priced buttons.
- **Reduced-motion end state:** the pouch is closed with the name printed. The pieces aren't rendered (the copy names all five).
- **Cost:** about 1.5 KB gz. Media: the hero's pouch and five pieces, lazy with `preloadNear` (about 95 KB on phones, cached if the visitor came from home). LCP risk: none (the product LCP is `nr-staged-4x3.webp`). **Large area:** about 45 % on desktop, about 30 % on phones.
- **motion-parity.js check:** `into-pouch` moves on both sizes. `cro-probe`: the buy block is uncovered and the sticky bar is hidden at load.

### 4.8 Into the bag (every add)

- **Where:** every `[data-add]`: the hero card, product cards, Block by Block, the product page, the name sheet and the sticky bars. The drawer (the "pouch", a canvas sheet) opens with its rainbow top edge drawing across, and the product's photo flies into its new line.
- **Trigger and timing:** on add:
  1. The bag count updates in the same frame.
  2. The drawer opens over 360 ms on `--ease-out`: on phones a bottom sheet (`translateY` 100 % → 0), on desktop from the right (`translateX`).
  3. The four-stripe edge grows `scaleX` 0 → 1 over 400 ms, starting at +120 ms.
  4. A clone of the source image flies into the line's thumbnail slot over 420 ms (x `power2.inOut`, y with a 60 px lift) and lands as the sheet settles.
  5. The new line's ground fades from `--marigold-soft` to canvas over 1.1 s, then stays still.
- **Technique:** starter `bag.js` (`open({ added: true })`) and NEW HELPER `flyTo`.
- **Phone translation:** identical: a bottom sheet, with the thumbnail flying down into it. **Payoff frame:** the same line in the open drawer.
- **Reduced-motion end state:** the drawer appears at once, with no fly; the count updates.
- **Cost:** about 0.6 KB gz; no media. **Large area:** about 85 % of a phone screen (the sheet).
- **motion-parity.js check:** tap only, so check it by hand. The reduced-motion pass is unaffected.

### Quiet beats (supporting, not moments)

| Where | Motion | Phone | Reduced motion |
|---|---|---|---|
| Card → product | View Transition: the card image becomes gallery tile 1 in 380 ms on `--ease-out`. Natural Radiance's card uses the same `nr-staged-4x3` crop so the morph is clean. | Same | Off (plain load) |
| Header | `hideOnScroll`; the 2 px rainbow hairline is static | Same | Instant |
| Home 3, chooser tiles | Hover: the tile's piece rises 6 px (240 ms) | Rises once at 60 % in view (`[data-reveal]`) | Risen |
| Home 6, Safe steps | Problem → Need → Way rise in order (`[data-reveal-group]`, 120 ms) | Same | Shown |
| Home 9, founder | `wordRise` on "The 'Mish' in Mishmash is Mishka." | Same | Static |
| Home 7, proof | Reveal; the stall film plays only on tap (poster, `preload="none"`) | Same | Poster |
| Home 12, closing | The small pouch's rainbow draws once in view (4 × `drawOn`, 80 ms stagger, 700 ms) | Same | Drawn |
| Sticky bars | One 300 ms slide (`lib/sticky-bar.js`) | Same | Instant |
| Product gallery | Native swipe with snap and a counter; tap to zoom (240 ms fade) | Same | Instant |

### Phone parity table

| # | Moment | Desktop technique | Phone technique (< 1024 px) | Same payoff frame? | Phone cost |
|---|---|---|---|---|---|
| 4.1 | Out of the Pouch | Sticky 100vh frame, scrubbed (0.6, Lenis), label snap. The arch's `d` morphs G0 → G1 → G2. Five pieces on the cap with name tags, one ingredient card, centred end card. 320vh | Sticky **100svh** frame, scrubbed (0.3), same snap labels. The arch grows **upward** out of the pouch (taller than wide), pieces in the top half, one ingredient card, names shown on tap. 260svh. CTA tray docked | Yes: five pieces out on the rainbow, then on the shelf in front of the named pouch, then the buy card with both kits | About 6 KB gz; about 95 KB media (LCP 40 KB); 4 path writes + ≤ 10 transforms per frame |
| 4.2 | The Name Print | `puffLetters` on a timer; live on input | Same | Yes | About 1.2 KB |
| 4.3 | Puff type | `breatheType` scrub 300 → 1000 + `drawOn` arc | Same scrub; 64–80 px word | Yes | About 0.6 KB |
| 4.4 | Where the colour comes from | One in-view timeline, five cards staggered | `playInView` per card | Yes | About 0.5 KB; lazy photos |
| 4.5 | Turn It Over | Hover hint + click to turn (CSS, 400 ms) | Tap to turn; button always visible | Yes | About 0.3 KB |
| 4.6 | Block by Block | Eight towers, scrubbed drops, no pin | Rows stacking sideways, `playInView` per row | Yes | About 1.2 KB; no media |
| 4.7 | Into the Pouch | Scrubbed drops + zip + print, two columns, no pin | Inline stage, `playInView` 2.8 s, tap to replay | Yes | About 1.5 KB; about 95 KB lazy |
| 4.8 | Into the bag | Right-hand drawer + `flyTo` | Bottom sheet + `flyTo` | Yes | About 0.6 KB |

### New starter helpers

These are generic. Add them to `engine/starter/preview/src/lib/motion.js` through the engine too, not only in this brand.

- **`NEW HELPER puffLetters(el, { text = el.textContent, from = 300, to = 900, stagger = 0.045, duration = 0.42, startAt = 0 } = {}) → gsap.core.Timeline | null`**
  1. Splits `text` into `aria-hidden` inline-block letters, plus one visually hidden copy.
  2. Locks each letter's width at weight `to`, measured once fonts are ready.
  3. Animates the letters from index `startAt` onward: scale .55 → 1, y 10 → 0, opacity 0 → 1, `"wght"` from → to.

  `startAt` lets a text field puff only the letter just typed. Reduced motion: letters at `to`; returns null.
- **`NEW HELPER drawOn(path, { duration = 0.7, ease = 'expo.out', delay = 0, scrollTrigger } = {}) → gsap.core.Tween | null`**
  - SVG stroke draw-on: `stroke-dasharray` = the path length, `stroke-dashoffset` from the length to 0.
  - For a dashed stroke it wraps the path in an auto-made mask whose solid copy draws, so the dash pattern survives.
  - The returned tween can go inside a scrubbed timeline.

  Reduced motion: drawn; returns null.
- **`NEW HELPER flyTo(src, target, { duration = 0.42, lift = 60, onLand } = {}) → gsap.core.Timeline | null`**
  - Clones `src` (an image) into a fixed layer and flies it into `target`'s box on an arc: x `power2.inOut`, y up by `lift` then down, scaling to fit.
  - Removes the clone afterwards.
  - Built for add-to-bag.

  Reduced motion: no clone; calls `onLand`.

**Existing helpers:**
- **Used as they are:** `scrub`, `breatheType`, `wordRise`, `initReveals`, `playInView`, `flipReflow`, `hideOnScroll`, `preloadNear`, `settle`, `mm`.
- **Not used:**
  - `lightSweep`: its idle sweep breaks calm until touched.
  - `swirlWipe`, `crossfade` and `meterFill`: not needed here (the ingredient card uses a plain 240 ms opacity tween).

### Media this plan needs (no generated media; nothing from another brand)

| Item | Source | Notes | Weight |
|---|---|---|---|
| `pouch-front.webp` at 600 w and 900 w | §1.6 cut-out | **The home LCP.** It replaces `hero-still.webp` (last row). | ≤ 40 KB / ≤ 75 KB |
| `pouch-zip.webp` | §1.6 | The pull only, with the seam patched behind it | ≤ 3 KB |
| The five pieces at about 200 px and about 360 px tall | §1.6 cut-outs | The same files serve §4.1, §4.4 and §4.7 | ≤ 10 KB / ≤ 22 KB each |
| `pouch-print-trace.json` | Measured on the cut-out | §4.1a (provisional values already measured) | < 2 KB |
| Stall film + poster | `brand/home-video-4.jpg`: despite the name, a 19 s HEVC 1080p clip from an exhibition stall | Transcode to H.264 720p (Firefox and older Chrome can't play HEVC), ≤ 2.5 MB. Add a poster WebP (≤ 40 KB) taken from the clip. Plays on tap only. | 0 KB until tapped |
| Fonts | Google Fonts files, self-hosted | Nunito subset (see the budget) | About 61 KB |
| `hero-still.webp` | — | **Not needed.** The pouch cut-out `<img>` on the CSS sky panel *is* the prebuilt still. A separate composite would add a request and a flash when it is swapped. | 0 |

**Video hero: not used.** The brand's own films don't fit the concept or the rules:
- `home-video-1` and `-2` are the festive "Are You Kidding Sale" ad (a past sale, with children on screen).
- `home-video-3` is a 117 s, 24.6 MB activity-class film with children.
- `home-video-4` is the stall clip, kept for the proof section behind a tap.

Calm until touched rules out a loop anyway, and the live site's autoplay video is its biggest LCP cost (H-2). There is nothing to generate.

**Phase-2 upsell (not in the preview):** a real-time 3D pouch on desktop, with a cloth unzip and the five pieces as scanned models rising onto a 3D rainbow. This 2D scene stays as the phone and fallback version. Budget: a render target of about 1.4 MP, with the loop stopped off-screen. It needs commissioned 3D models.

### Performance budget (page set; `MOBILE-PARITY.md` §2 is the floor)

| Item | Budget (phone, slow 4G, CPU 4×) |
|---|---|
| JS gzipped per page | **Home ≤ 90 KB; collection and product ≤ 85 KB.** That is GSAP + ScrollTrigger + Flip at about 55 KB (the starter's static import), plus brand motion (home about 9 KB, collection about 3 KB, product about 4 KB, against a 25 KB cap), plus app and sections at 25 KB or less. Lenis (5.5 KB) loads on desktop only, by dynamic import. The hero scene is built after first paint; the other scenes are built when the browser is idle. |
| Hero media | **Phones ≤ 100 KB:** the LCP pouch at 600 w (≤ 40 KB), preloaded with `fetchpriority="high"` and `imagesrcset`; the zip; the five pieces at `fetchpriority="low"`. **Desktop ≤ 190 KB.** Both are under the brief's 250 KB cap. No video, canvas or WebGL on any first screen; the stall film costs 0 bytes until it is tapped. |
| Fonts | **2 families in 2 files, self-hosted woff2, both preloaded,** with `font-display: swap` and size-adjusted fallbacks (Georgia for Caprasimo, Arial for Nunito) so CLS stays ≤ 0.1. Caprasimo latin is **20.8 KB** (measured). Nunito variable 200–1000 latin is **39.2 KB** (measured); subset it with ₹ (U+20B9) added (`pyftsubset … --flavor=woff2`, which needs `pip install brotli`) to about 40 KB, for **about 61 KB in total**. Don't load Nunito's latin-ext file just for the ₹ (35.5 KB, measured). Don't use the Google Fonts URL in production. |
| LCP element | Home: `pouch-front.webp` (an `<img>` with a fixed aspect ratio) in **server-rendered HTML**. The H1 is the runner-up and is in the HTML too. Collection: card 1's image. Product: `nr-staged-4x3.webp`. This preview renders sections client-side (`index.html` has an empty `#app`), so copy the prerender plugin from `borngood-revamp` (`scripts/prerender-plugin.mjs` + its `vite.config.js` hook). Target LCP < 2.5 s (live: 7.8 s). |
| Motion runtime | ≤ 10 % of frames over 50 ms on the 4× phone across the hero runway. No frame over 33 ms on the MacBook Air at 2× during the arch rise. Nothing animates at rest: the Performance panel is idle 2 s after load. |
| Stability and weight | CLS ≤ 0.1. 0 px overflow at 360 and 390 px. Images outside the hero are lazy, with `sizes`. Home transfer on load ≤ 450 KB (live: 15.8 MB). |
| Lighthouse mobile | **Performance ≥ 85** on all three pages (live: 39 / 36 / 20); accessibility ≥ 95. |

---

## 5. Pages

Page routes and live paths are in `../client.json`. Every must-have row in `CRO-SPEC.md` §4 appears in one of these tables (its ID is in "Carries"). The first phone screen of each page is in `CRO-SPEC.md` §5 and mapped in pixels under each table. "Pattern" names a proven section in `library/patterns/SECTIONS.md` / `library/conversion/PATTERNS.md` §7 whose structure is reused (never its look).

**Curation rule (every list, search and count).** Show only real, available products: drop the 6 offer SKUs in `shop-all` (the three "Buy 2 … at ₹750", "Special Offer Applied: Daily Care Essentials @999", the two "B2G2" copies) and the 5 sold-out items. `shop-all` = 42 − 11 = **31** products. Offers live in their own block (missing.md note 1, C-3, A6, A11). The Kids Makeup Set with Personalised Pouch uses its live handle `mishmash-playsafe-makeup-combo-copy` (C-10).

**Age rule.** Home and collection say **3–14** (headers only). The product page says **3–12 yrs** (its own line). Cards never carry an age, so the two never meet in one view.

**Card component (one, everywhere: home rail, collection grid, cross-sell, search, recently viewed).** Product image on its own pastel pedestal ground (a clean gallery frame, never a tile with baked badges; hover shows a second frame); name in Caprasimo 19–20 px (the full short name, no "(will call…)" notes, C-5); a "what's inside" line from the product's Net Quantity ("5 pieces", "3 pieces", "Pouch"); rating verbatim "★ 4.9 (310)"; price "₹1,998" + "₹3,701" struck + "46% off" (computed); quick-add capsule "+" 48 px at the image corner → adds and opens the drawer; the whole card is tappable. A canvas card with a stitched edge (`--stitch`). The "Bestseller" badge only for members of the store's own `best-selling-kids-makeup` collection (client to confirm, A10, S-8). Pattern: OWN `store-card`.

### Shell (every page)

| Section | Content (source file) | Layout and motion | Carries · Pattern |
|---|---|---|---|
| Announcement bar | One static line on marigold: "Free gift worth ₹699 on orders above ₹1,499 · Free shipping within India ›" (bar and product page say ₹699; offer terms: client, S-1, A1). Tap opens the **Our promises** sheet: "Free shipping and Free delivery on all orders within India"; "We usually dispatch the orders within 1-2 business days"; "Most orders are delivered within 5-7 working days across most locations in India but it can take up to 10 days for remote locations"; non-returnable once opened, exchange if damaged or expired, reported within 48 hrs of receipt; gift terms `[needs client input]` (`policies__shipping-policy.md`, `policies__refund-policy.md`) | 36 px, 14–15 px text, no rotation (calm until touched). Pattern: KK `announcement-bar` (made static) | S1 |
| Header | `logo-1.svg` centred; phone: menu · logo · search · bag (48 px each, S-4); desktop: **Shop** (Makeup kits · Lips · Eyes · Cheeks · Body care · Name pouch, curated counts), About ↗, Blog ↗, Events ↗, then search, account (toast), bag with live count (`navigation.json`) | 56 px cream with a 2 px four-colour rainbow hairline under it; hides on scroll down, returns on scroll up (`hideOnScroll`) | S2, S10 · Underneat `header` |
| Search | Sheet over the 31 curated products + the six categories; quick links "Delivery & exchange", "Name pouch"; results are cards (`products.json`) | Full-screen sheet on phone | S4 · KK `search-overlay` |
| Contact | `tel:+918602060608`, `mailto:customercare@mishmashnaturals.com`, "Monday to Saturday, 10 am to 6 pm", in the menu, under the product policy line and in the footer; a WhatsApp link only once the client gives a number (S-5, A5) | — | S5 |
| Bag drawer ("the pouch") | `lib/bag.js` restyled: a canvas sheet with a rainbow top edge; line items with thumbnail, stepper, line price, remove; for a pouch item: "Name: AARYA · *Our team will call you for name confirmation" (verbatim note, `products__personalized-pouch.md`); subtotal; gift progress "₹X away from the free gift worth ₹699 [terms: client]"; policy line "Free shipping · Dispatched in 1–2 business days · Non-returnable once opened; exchange if damaged or expired, reported within 48 hrs"; Checkout → toast "Checkout is not part of this preview" | Slides up from the bottom on phone, from the right on desktop; §4.8 | S3 · KK `bag-drawer` |
| Sticky phone bar | Home: after the hero section has gone, a cream capsule bar "Shop the set with their name · ₹2,499" (the hero's primary, owner decision 3). Collection: after the first card row leaves, "Shop the 5-piece kit · ₹1,998". Product: see Product 11. Hidden over the footer and while a dialog is open (`lib/sticky-bar.js`) | 64 px + safe area, rainbow hairline on top; one 300 ms slide | S7 · KK `sticky-shop` |
| Footer | Marigold. **Contact** (above). **Help:** Shipping, Refund, Privacy, Terms (↗). **Shop:** the six categories. **Pay:** "`[payment methods: needs client input]`" (no marks until confirmed, A4). **Social:** Instagram @mishmash_naturals, Facebook, YouTube @mishmash_naturals. Marketer line. **Concept preview** line with the open-questions block (§6) (`navigation.json`, policy pages) | 17 px links in 48 px rows; accordions on phone | S5, S6, S10 · KK `footer` |
| Page description | One H1 per page (§5 tables). Live titles and descriptions kept, but placed in `<head>` (S-2); page-specific OG images on https (S-10); no "Season 5" (H-11) | — | S8 |
| Events | `data-track` on every CTA, quick add, filter, name field (event only, never the name), capture and contact link (`MEASUREMENT.md`; new names in §7) | — | S9 |

### Home

Target ≤ 13 phone screens including the hero section (260 svh on phones, §4.1) (live: about 9, but with no H1, trust strip, FAQ or capture, and two autoplay videos). Chapters carry a small counter ("01 Play") and their band colour.

| # | Section | Content (source file) | Layout (390 → 1440) | Motion | Carries · Pattern |
|---|---|---|---|---|---|
| 1 | **Hero: Out of the Pouch** | H1 **"Kids Want To Play. Parents Want Safety."** (the brand's own line, `content/home.md`; owner decision 2), one sentence per line. Sub-line directly under it: **"We make play-safe makeup for kids 3–14."** (our line from "Play-Safe Makeup", `pages__5-reasons-why.md`, and "kids aged 3–14", `home.md`; approved). It carries ★1 (category + audience) and never leaves the first phone screen. No kicker and no second sub: the AYUSH, food-grade and washable facts sit in the trust strip (home 2) and chapters 02–03. Stage: the pouch on the pastel sky with "Your Kid's Name". Primary **"Shop the set with their name · ₹2,499"** → Kids Makeup Set with Personalised Pouch (`products__mishmash-playsafe-makeup-combo-copy.md`; owner decision 3); secondary **"Or just the 5-piece kit · ₹1,998 ›"** → Natural Radiance. Proof line: "★ 4.7 (137) the set · ★ 4.9 (310) the kit · As Seen on Shark Tank India" (card ratings verbatim, `content/home.md`; counts: client to confirm, because the two product pages also show badges of 58 and 193). End-frame buy card (§4.1): the pouch set first (5 pieces + Personalized Pouch · ★ 4.7 (137) · ₹2,499 · Add), then Natural Radiance (5 pieces · ★ 4.9 (310) · ₹1,998 · Add), then "Type their name ›". The Natural Radiance row never sits beside the pouch or mentions it | 390: H1 at `--fs-hero` (≈ 31 px, 2 lines), sub-line Nunito 800 20 px with `text-wrap: balance` (2 lines), the stage takes the remaining height (`flex: 1 1 auto`, min 150 px: 416 px at 844, 236 px at 664), CTAs full width; 1440: copy 6 cols left (H1 ≤ 60 px, sub-line 24 px on one line, CTAs side by side), stage 6 cols right | §4.1 + §4.2 | H1 · KK `hero-eclipse` (scrub structure) |
| 2 | Trust strip | Four stickers on marigold, each with the pouch's sparkle as its bullet: "Free shipping within India" · "Dispatched in 1–2 business days" · "Exchange if damaged or expired (tell us within 48 hrs)" · "AYUSH-approved formulas". Payment: client (`policies__shipping-policy.md`, product content) | 2 × 2 on phone, 4-up on desktop, 15–17 px | — | H2 · KK `trust-strip` |
| 3 | **01 Play: pick what they'll play with** | Puff word "Play". Six tiles with curated counts that deep-link to collection chips: Makeup kits · Lips · Eyes · Cheeks · Body care · Name pouch; each on its pastel ground with one product cut-out (`collections.json`, curation rule) | 2 × 3 tiles (phone), 6-up (desktop) | §4.3; the tile's piece rises 6 px on hover / once in view | H3 · OWN `home-chooser` |
| 4 | Kits rail | 8 cards, the hero's two kits first in the same order: Kids Makeup Set with Personalised Pouch 4.7 (137), Natural Radiance 4.9 (310), Sunshine Glow 4.9 (104), Shimmery Glam 4.8 (46), Kids Magical 4.8 (23), Natural Beauty Trio 4.9 (22), Sweet Coral Duo 4.68 (19), Complete Beauty Kit 4.7 (49); "Shop all 31 →" (`home.md`, `products__complete-beauty-kit.md`, `products.json`) | Snap rail, 1.2 cards visible (phone); 4-up rows (desktop) | Reveal | H4 · OWN `store-card` |
| 5 | **02 Colour: where each colour comes from** | Puff word "Colour". H2 "Produced with Natural Ingredients & Food-grade Colors" + "We use gentle, time-tested ingredients that nourish kids' skin, without harsh chemicals." (`home.md`). Five piece cards, each with its ingredients verbatim (pouch set and NR content); the FAQ answer "We use only natural and food-grade colors! Just like colorful cakes, we use edible tints, food-grade mica, and natural powders…" (product FAQ); the brand's swatch photo (`natural-radiance-…-4.webp`) captioned "The five shades on skin (brand photo)" | One card per row (phone), 5-up (desktop), yellow band | §4.4 | H5 |
| 6 | **03 Safe: why kids needed their own** | Puff word "Safe". H2 "Why Kids Needed Their Own Care & Makeup" + "Because growing skin isn't baby skin — and it's not adult skin either." The three steps verbatim: The Problem / The Real Need / The Mishmash Way (`home.md`). Then "Mishmash is designed for play, expression, and safety — not adult beauty standards." (`pages__5-reasons-why.md`); "No parabens, sulphates or talc"; the FAQ's AYUSH wording; the three consultants with their home-page credentials (Dr. Era Singh's line: client to confirm), photos `[needs client input]` or initials; "Our formulations are reviewed by experienced Ayurvedic and dermatology consultants to ensure safety for children." (`home.md`) | Three step cards stacked (phone) / 3-up; experts as a row of three | §4.3 Puff word; the three steps rise in order (`[data-reveal-group]`). No Turn It Over here, so the argument is never hidden behind a tap (§4.5) | H5, H6 (experts) · Underneat `brand-promise` |
| 7 | **Real kids, real parents** | Ratings row per kit, verbatim (no store-wide average); Taruni Singh's review verbatim; two dated product reviews verbatim (Mansi Shah, Neha Kapoor); the six "<child>'s mother says –" cards, verbatim from `content/home__testimonials.md` (captured from the live HTML by the lead session); "Real Moments From Our Stall": Hyderabad, Indore, Mumbai, Bangalore with dates (`pages__previous-events.md`), stall videos behind a tap with posters; "As Seen on Shark Tank India" | Quotes as 2–3 visible text cards (H-5); stall tiles in a snap rail | Reveal | H6 · KK `proof-line` |
| 8 | **04 Their name** | Puff word "Their name". H2 **"Keep your little one's happiness inside."** (the pouch's own line). "A pouch as unique as your little one!" + "Whether it's for school, travel, or gifting, this pouch keeps their favourites safe while adding a magical, personal touch to every moment." Name field (prints on the pouch, §4.2). Offers: Kids Makeup Set with Personalised Pouch ₹2,499 (₹48 less than the kit + pouch bought separately: ₹1,998 + ₹549 = ₹2,547), Personalized Pouch ₹549, Sunshine Glow Makeup with Pouch ₹1,999, Sparkle beauty trio with Pouch ₹1,699; Add Gift Wrap ₹50; "Perfect for: Birthdays, return favors, or fun weekend play with mom!" (product pages); the real boy with his "GAURISH" pouch (`personalized-pouch-4.webp`) | Pouch panel + offer cards (phone stacked; desktop 5/7) | §4.2 on input | H7 · KK `gifting`, OWN `shop-bundles` |
| 9 | Founder: Mishka | "The 'Mish' in Mishmash is Mishka." + Kanika's story, short and verbatim ("Like most kids, my daughter loved copying everything I did, including makeup. But after she had an allergic reaction to adult products, I knew kids needed something safer…") + "Mama & Kids approved, always." + "Backed by Inflection Point Ventures and IIT Delhi Angels Network (₹2.4 Cr pre-seed, 20 Sep 2025)" linking to the brand's own article; founder photo `[needs client input]` (`home.md`, `pages__about-us.md`, `blogs__behind-the-brand__raipur-…md`) | Inside chapter 04, beside the pouch ask | `wordRise` once | H8 · KK `founder-note` |
| 10 | FAQ | Six: What gives the color in your products? · My child has sensitive skin. Can they use this? · What if my child accidentally eats the product? · Are Mishmash Naturals products truly Ayurvedic? (without "Beauty-Temp", P-7) · When will my order arrive? (shipping policy) · Can I return or exchange? (policy). The age question stays on the product page (age rule) | `<details>`, 48 px rows, 17 px | — | H9 · KK `faq` |
| 11 | Capture | "Tips, tutorials and offers from Mishmash" (the blog has Tips & Tutorials, `blogs__tips-tutorials-makeup-for-kids.md`); one email field, 48 px button, consent line `[wording: needs client input]`; submit → toast | One row on canvas | — | H10 · KK `capture` |
| 12 | Closing CTA | "Join 5,000+ Moms who chose gentle care for their kids" (verbatim, once, `home.md`) · **"Shop the set with their name · ₹2,499"** · text links "Or just the 5-piece kit · ₹1,998" and "Explore body care" · proof beside it: "★ 4.7 (137) the set · ★ 4.9 (310) the kit · Free shipping within India" | Marigold band with the pouch small and its rainbow | The pouch's rainbow draws once in view (an echo of §4.1) | H11 · OWN `home-close` |
| 13 | Footer | Shell | — | — | S5, S6 |

**Home first phone screen** (re-measured for the approved H1 and lead kit; widths measured with the Caprasimo and Nunito font files: "Parents Want Safety." is 11.07 × the font size, so ≈ 31 px fits the 358 px line at 390; the proof line is 490 px at 15 px, so 2 lines):

| y at 390 × 844 | y at 390 × 664 | Element |
|---|---|---|
| 0–36 | 0–36 | Announcement bar (static) |
| 36–92 | 36–92 | Header: menu · logo · search · bag |
| 108–176 | 108–176 | H1 "Kids Want To Play." / "Parents Want Safety." (Caprasimo ≈ 31 px, 2 lines) |
| 186–238 | 186–238 | Sub-line "We make play-safe makeup for kids 3–14." (Nunito 800, 20 px, 2 balanced lines) |
| 252–668 | 252–488 | Stage: pastel sky panel with the pouch and "Your Kid's Name" printed (pouch ≈ 330 × 218 at 440–658; at 664 ≈ 260 × 172 at 306–478, inside the 26 % short-screen cap of §4.1) |
| 680–732 | 500–552 | Primary "Shop the set with their name · ₹2,499" (cocoa, 52 px) |
| 736–784 | 556–604 | Secondary "Or just the 5-piece kit · ₹1,998 ›" (48 px) |
| 790–832 | 610–652 | Proof line "★ 4.7 (137) the set · ★ 4.9 (310) the kit · As Seen on Shark Tank India" (15 px, 2 lines) |

At 360 × 640 the H1 is 28 px (315 px wide) and the same stack ends at 628. The CTA tray (680–832) is the element §4.1 docks at 682–832 in the risen frame. The home sticky bar stays hidden while the hero is on screen.

### Collection (`/collections/shop-all`)

| # | Section | Content (source file) | Layout (390 → 1440) | Motion | Carries · Pattern |
|---|---|---|---|---|---|
| 1 | Header | Breadcrumb "Home / Shop all"; H1 **"Safe Kids Makeup & Care"** (`collections.json` title); "31 products · makeup and body care" (curated count); description, its verbatim second sentence: "Explore toxin-free lip gloss, blush, eyeshadow, and makeup kits specially designed for children aged 3–14." clamped to 2 lines with "more" (`collections.json`) | Compact; H1 30 px on phone | Puff "Shop all" behind the H1, once (§4.3) | C1 |
| 2 | Chips + filters (sticky) | Chips: All 31 · Makeup kits · Lips · Eyes · Cheeks · Body care · Name pouch (curated counts, each with a rainbow dot); **Filters** sheet: type, pieces (1 · 2 · 3 · 4 · 5 · 6), price bands from real prices (under ₹500 · ₹500–999 · ₹1,000–1,999 · ₹2,000+), in stock; **Sort:** Featured, Price low–high, high–low, Most reviewed, Rating (all real); clear-all; no empty states (`products.json`, `collections.json`) | 56 px rail under the header; bottom sheet (phone), side rail (desktop) | Grid reflow with Flip | C2 · Underneat `collection-grid` |
| 3 | Grid | Card component; page 1 leads with the kits, then singles, then body care; no offer SKUs | 2 columns (phone), 4 (desktop) | Reveal per row | C3, C4 |
| 4 | Trust strip | After row 2: the four stickers (home 2) | One row of stickers | — | C5 · KK `trust-strip` |
| 5 | **Block by Block** | H2 "Which kit is theirs?" (our line). Rungs by piece count, contents verbatim from each product page: **2 pieces · ₹999** (five duos, e.g. Sweet Coral Duo 4.68 (19)) → **3 · ₹1,399** (Natural Beauty Trio 4.9 (22): blush, vanilla gloss, eyeshadow) → **4 · ₹1,699** Sunshine Glow 4.9 (104), *vanilla gloss*, vs Shimmery Glam 4.8 (46), *strawberry gloss* → **5 · ₹1,998** Natural Radiance 4.9 (310), *two glosses*, vs **₹1,999** Kids Magical 4.8 (23), *two lip balms* → **5 + their name pouch · ₹2,499** (4.7 (137)) → **6 · ₹2,999** Complete Beauty Kit 4.7 (49). Each rung: blocks colour-coded by piece type (gloss, blush, eyeshadow, balm, pouch), price, rating, Add (`products__*.md`) | Rows stacking sideways (phone), towers (desktop) | §4.6 (hero moment) | C6 · OWN `shop-compare` |
| 6 | Pouch bundles + offers | The pouch sets with the computed difference (home 8); "Buy 1 Get 1 Free" as one offer block, never as cards: "Code b1g1 auto-applied" `[offer terms and dates: needs client input]` (`pages__buy1-get1.md`) | Two cards | — | C7 · OWN `shop-bundles` |
| 7 | Next step | "Not sure which kit?" → Block by Block; "Explore Body care" chip; "Call us · Mon–Sat 10–6" (tel:); closing button "Shop the 5-piece kit · ₹1,998" | Marigold band | — | C8 · OWN `shop-next` |
| 8 | Recently viewed | Session rail of cards; hidden when empty | Snap rail | — | C9 · KK `recently-viewed` |
| 9 | Footer | Shell | — | — | S5, S6 |

**Collection first phone screen (390 × 844):** 0–92 bar + header · 104–124 breadcrumb · 132–204 H1 (2 lines) · 210–232 count · 240–288 description (2 lines) · 300–356 chip rail · 368–680 first row of two cards (image 175 px square, name, "5 pieces", rating, price, quick add at ~632–680).

### Product (`/products/natural-radiance-ritual-complete-kids-face-care-combo`)

| # | Section | Content (source file) | Layout (390 → 1440) | Motion | Carries · Pattern |
|---|---|---|---|---|---|
| 1 | **Buy block** (first screen) | Breadcrumb "Home / Makeup kits / Natural Radiance" (one line). H1 **"Natural Radiance Makeup Combo"**. Row: "★ 4.9 (310 reviews)" → `#reviews` (P-9: count client to confirm) + chip "Made for Kids 3–12 yrs". Gallery: 17 frames, tile 1 = `nr-staged-4x3.webp` (cropped `-1`, no badge or text strip), then `-3, -4, -7, -10, -11, -13, -15, -19, -17, -18, -9, -8, -14, -12, -16, -2`; a "5 pieces" tag on the image, counter "1 / 17", swipe, tap to zoom; tiles `-5, -6, -20, -21, -22, -23, -24` held back (§6). Price: **₹1,998** · ₹3,701 struck · "46% off" · "Inclusive of all taxes · Free gift worth ₹699 above ₹1,499*" (terms: client). **What's inside:** "2 lip glosses · blush · eyeshadow · lip balm" (from "1 Kit (5 Products)"). Quantity stepper + **"Add to bag · ₹1,998"**; **"Buy now"** (toast). Policy line: "Free shipping · Dispatched in 1–2 business days · Non-returnable once opened; exchange if damaged or expired, reported within 48 hrs". Under it: "Questions? Call us · Mon–Sat 10–6" (tel:) + Share (copy link, WhatsApp share) (`products.json`, product content, policy pages) | Phone: title, rating and price around a 4:3 gallery whose height is `clamp(180px, 100svh − 552px, 292px)`; all of P3–P10 inside 844 px (map below); desktop: gallery 7 cols (2-up grid), sticky buy column 5 cols | None on the buy block | P1–P10, P19 · OWN `pdp-main`, KK `product-main` |
| 2 | Delivery and payment | Pincode field (6 digits) → "Dispatched within 1–2 business days · delivered in 5–7 working days (up to 10 days for remote locations) · Free shipping" + "`[COD and serviceability by pincode: needs client input]`"; payment line "`[payment methods: needs client input]`" (`policies__shipping-policy.md`, A4) | Canvas card under the buy block | — | P11, P12 · KK `product-main` pincode |
| 3 | Highlights | The four tiles verbatim: **Ayurvedic & Toxin-Free** "AYUSH-approved formulas, made with plant-derived ingredients. No parabens, sulphates or talc." · **Safe for Kids 3–12 Yrs** "Derma-tested and reviewed by Ayurveda consultants (BAMS). We still recommend a patch test for first-time use." · **Edible-Safe Ingredients** "Made with food-grade colors and butters — safe even if a small amount is licked or swallowed." · **Easily Washable** "Comes off with mild soap and water — no makeup remover needed." + "Reviewed by Ayurveda consultants (BAMS), 40+ yrs experience · Meet them ›". Taruni Singh's review beside them, verbatim. The "No Dyes & Fragrances" badge is dropped (P-6) | 2 × 2 sticker tiles (phone) | Reveal | P13 · Underneat `pdp-how` |
| 4 | **Into the Pouch** | H2 "Make it theirs." (our line). The NR pieces drop into the pouch, the zip closes, the name prints (typed, or "Your Kid's Name"). Copy: "Kids Makeup Set with Personalised Pouch: Coral Red Lip Balm, Rosy Cheeks Blush, Strawberry Lip Gloss, Vanilla Lip Gloss, Golden Glow Eyeshadow + a Personalized Pouch" (verbatim names) · **₹2,499** · ★ 4.7 (137) · "₹501 more than this kit, ₹48 less than adding the pouch separately" (computed) · buttons **"Switch to the pouch set · ₹2,499"** and **"Add just the pouch · ₹549"** · "*Our team will call you for name confirmation" (`products__mishmash-playsafe-makeup-combo-copy.md`, `products__personalized-pouch.md`) | ≤ 40 % sticky pouch panel (phone) / pouch left, copy right (desktop) | §4.7 (hero moment) | P17 (bundle), personalisation add-on |
| 5 | What's inside | Five piece cards: name, job (verbatim "Key Benefits": "Blush → Gives a natural pink tint & nourishes skin" …), ingredients verbatim (Blush: Beetroot Extract, Kaolin Clay, Shea Butter, Vitamin E; Lip Gloss: Cocoa Butter, Tomato Seed Oil, Strawberry Oil, Vitamin E; Lip Balm: Coral Red Natural Food Grade Color, Tomato Seed Oil, Strawberry Oil, Vitamin E; Gold Eyeshadow: Mica, Iron Oxides, Kaolin Clay, Shea Butter, Golden Natural Food Grade Color); the swatch photo `-4` as "Shades in this kit" (fixed shades, no picker; names: client, A8) | Card stack (phone), 5-up (desktop) | §4.5 (tap to turn) | P14; beauty: ingredients, shades |
| 6 | Details | Accordions, 48 px rows, 17 px, verbatim: **How to use** (per piece + "Tip: Wash off easily with mild soap and water") · **Product info** (Net Quantity, Expiry 24 months, Country of Origin India, Storage, Marketer, Manufacturer) · **Safety** ("Caution: For external use only. Patch test before use.") · **Returns** ("Return Policy: Non-returnable unless damaged on delivery" + the 48-hour exchange rule) | How to use open by default | — | P14; beauty: how to use, safety |
| 7 | Reviews | "4.9 · 310 reviews" · bars 5★ 271 · 4★ 34 · 3★ 5 · 2★ 0 · 1★ 0 · ~~dated reviews verbatim (Mansi Shah 06/23/2026, Neha Kapoor 03/29/2026, and others from the export)~~ **dropped in product fix round 1: not in source/ (a live screenshot only); they wait for the reviews export (CRO-SPEC §2 "Review count")**; the brand's own "<child>'s mother says –" quotes instead · photo reviews `[reviews export: needs client input]` · "Write a review" (toast) | Summary card + list, "Show more" after 3 | — | P15, P4 target · KK `product-reviews` |
| 8 | Product FAQ | The five verbatim questions and answers (Q1 without "Beauty-Temp", P-7), including the age answer ("specially made for kids aged 3 years and above", below the fold); plus "When will it arrive?" and "Can I return it?" from the policies | Accordion | — | P16 · OWN `pdp-faq` |
| 9 | Experts + Ayush | The three consultants as on this page ("Ayurveda Consultant (BAMS)", years); the certificate frame (`-18`) with the FAQ's precise wording; "As Seen in Top Kids' Exhibitions" with the four stalls | Row of three + certificate | Reveal | beauty: certification evidence |
| 10 | Pairs with + other kits | "Pairs with": Personalized Pouch ₹549, Add Gift Wrap ₹50, Mishmash Naturals Daily Use Rose Lip Balm ₹299, Mishmash Naturals Kids Face Wash ₹349 (cards, quick add); "Other kits" rail without this product or sold-out items (P-13), ending "Compare all kits →" (Block by Block) | Snap rails | — | P17 · OWN `pdp-pairs` |
| 11 | Sticky buy bar (phone) | Thumb · "★ 4.9" · **₹1,998** · "Add to bag" capsule. Appears only once the main Add to bag has scrolled above the viewport, never at load, so it never covers the price (P-1, P-12); hidden over the footer and dialogs | 64 px + safe area | 300 ms slide | P18 · Underneat `pdp-bagbar` |
| 12 | Recently viewed | Session rail | Snap rail | — | P19 · KK `recently-viewed` |
| 13 | Footer | Shell | — | — | S5, S6 |

**Product first phone screen (390 × 844):** 0–36 bar · 36–92 header · 100–120 breadcrumb · 128–192 H1 (Caprasimo 26 px, 2 lines) · 198–222 rating + "Made for Kids 3–12 yrs" · 230–522 gallery (292 px, "5 pieces" tag) · 532–588 price + "Inclusive of all taxes · Free gift…" · 594–638 what's inside · 648–700 stepper + "Add to bag · ₹1,998" · 706–754 "Buy now" · 762–828 policy line. Nothing covers it: the sticky bar stays hidden until the main button leaves, the announcement bar is static, and the header has no overlay. At 390 × 664 the gallery clamps to 180 px and Add to bag sits at 536–588.

**Beauty add-ons** (PAGE-ESSENTIALS): ingredients → Product 5 · how to use → Product 6 · skin type → Product 3 tile + FAQ · shade picker with real swatches → Product 5 (the brand's swatch photo; a fixed-shade kit; names: client) · safety notes verbatim → Products 3, 6, 8 · age → Product 1 chip · washability → Product 3 · certification → Product 9 · personalised name → Product 4.

---

## 6. Facts and gaps

**Rules.** Facts only from `source/`. Unknowns are visible `[needs client input]` tags (at most one short line per component above the footer; the full list in the footer's open-questions block). Ratings appear only verbatim with their count, per product. Brand claims are quoted as the brand's words, never strengthened.

**Verified outside the crawl** (by the audit's live checks, 2026-11-21, `audit/cro-probe/`): the announcement bar text "Get Free Gift worth ₹699 free on all orders above ₹1499"; the ₹599 values in the hero video and banners (S-1); the visible "4.9 (310 Reviews)" and the hidden Judge.me "193 reviews" (A2); no payment marks and no WhatsApp anywhere (A4, A5); the mother quote card titles ("Naisha's mother says –" and others, `live-dom-check.json`; the quote bodies are now in `content/home__testimonials.md`, captured verbatim by the lead session).

**Checked in this pass (2026-11-21)**
- The logo mark is a large animal carrying a little one in its pouch (rendered `logo-1.svg` and `favicon-1.svg`); the brief's "orange bunny" is the little one. The brand never names the animal, so neither do we.
- The pouch rainbow (sampled) and the logo letters share four hues in the same order.
- Natural Radiance and the pouch set name the same five pieces, but their lip balm ingredient lines differ (NR: "Coral Red Natural Food Grade Color, Tomato Seed Oil…"; set: "Beetroot Extract, Tomato Seed Oil…"). Each page quotes its own list; "the same five" is said only by name (client question 10).
- Computed prices: NR 46 % off (₹1,998 vs ₹3,701); set − kit = ₹501; kit + pouch = ₹2,547, so the set is ₹48 less; pouch 21 % off (₹549 vs ₹699).
- Curated `shop-all` count: 31 (42 − 6 offer SKUs − 5 sold out).
- Google Fonts URL returns 200; Nunito serves the full 200–1000 weight axis.

**Data choices made in this direction**
- Age: home and collection 3–14 (headers only), product 3–12 yrs; no age on cards; the home FAQ leaves out the age question.
- Gift: ₹699 above ₹1,499 (bar and product page), shown once per page in live text, terms marked; ₹599 never shown.
- Shipping: the policy's "all orders within India"; the ₹499 threshold is not shown.
- Reviews: card counts verbatim, 310 (Natural Radiance) and 137 (the pouch set); their product pages also show badges of 193 and 58: client to confirm.
- Gallery tiles held back until the client confirms their claims: `-5` ("Every colour comes from nature", ISO and GMP badges), `-6` ("100% Natural", "India's 1st"), `-20` ("94% of moms confirmed complete removal"), `-21` ("10–12 First Real Makeup", a beauty frame), `-22` (claims about adult makeup), `-23` ("Loved by 12,000+ moms", 96/94/98 %), `-24` ("100% chemical free").
- Children in photos: only the brand's own; play and pride frames first (the boy with his "GAURISH" pouch, the girl with her pouch at the table); frames of a child applying gloss sit late in the product gallery and never in a hero (H-12).
- Concept copy we wrote (approved with the direction, 2026-11-21): the home sub-line "We make play-safe makeup for kids 3–14." (the H1 is the brand's verbatim line); the hero CTAs "Shop the set with their name" and "Or just the 5-piece kit"; "Shop the 5-piece kit" (collection); "Make it theirs.", "Which kit is theirs?", "Pick what they'll play with", "Tap a piece to see its ingredients", the chapter words Play / Colour / Safe / Their name, and the short policy line wording (from the policy pages, no new promise). The earlier hero sub joined from tile fragments is dropped.

**The site must NOT say**
- Any medical promise: "treats", "hypoallergenic", "clinically proven", "no reaction ever". "No skin irritation or redness" appears only verbatim on the product page, always beside the patch-test line (P-17).
- "No dyes", "fragrance-free", "100% chemical free", "every colour comes from nature/food".
- "India's first" as a headline; a Shark Tank season, episode or deal; the KSP award; "12,000+ moms" or any survey percentage.
- A store-wide rating or total review count; "bestselling in India"; "Bestseller" outside the store's Best Sellers collection.
- Countdowns, "only X left", invented scarcity; offer SKUs as products; "easy returns".
- Anything that frames makeup as looking older or prettier ("first real makeup", "glam"), or implies that children may eat the products. "Shimmery Glam Makeup Combo" is shown as a product name only.
- That Natural Radiance comes with a pouch.
- New testimonials, expert quotes, or any quote attributed to the consultants.

**Open client questions** (from `source/missing.md`, `CRO-SPEC.md` §2, and this pass)
1. Gift value and terms: ₹699 or ₹599; which gift; does it stack with the kit discounts?
2. Free shipping: all orders (policy) or above ₹499 (offer pages)?
3. Payment methods (UPI, cards, net banking, wallets, Simpl, COD and any fee).
4. WhatsApp number and hours.
5. Review counts: are 310 (Natural Radiance) and 137 (the pouch set) current; can the "193" and "58" badges go? A reviews export with photos.
6. The six "mother says" quotes (text now captured in `content/home__testimonials.md`): may we show them with first names only, as on the live site?
7. Age: 3–12 (product) vs 3–14 (brand) vs 3+ (FAQ, About): which goes where?
8. Remove the "No Dyes & Fragrances" badge?
9. Natural Radiance contents: the second gloss's name; "12 ml" each or total; shade names for the swatch photo.
10. Are the pieces in Natural Radiance and in the Kids Makeup Set with Personalised Pouch the same products (their lip balm ingredient lists differ)?
11. Personalisation: maximum name length, characters allowed, the fonts offered ("choose the name & font"), and whether the name can be entered online instead of by call.
12. Gallery tiles `-5, -6, -20, -21, -22, -23, -24`: confirm their claims (12,000+ vs 5,000+ moms; 94/96/98 %; "100% chemical free"; ISO and GMP) or drop them.
13. Founder photo (Kanika, optionally with Mishka) and permission; expert photos.
14. Expert credentials: one line each for Dr. Era Singh and Dr. Umesh Aggarwal.
15. Shark Tank: season, episode, deal (until then "As Seen on Shark Tank India" only).
16. "Bestseller": a sales-ranked list, or the Best Sellers collection as the source?
17. Offer SKUs: may they be hidden from browsing; the B1G1 terms and dates; is the festive sale over?
18. Email capture: the offer (if any) and the consent wording.
19. Pincode serviceability (a GoKwik API) for the delivery check.
20. **New:** may we cut out the pouch and the five pieces from your product photos and paint out the "Your Kid's Name" placeholder for a live name? (Your own images; asked as a courtesy.)

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/`. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, each with a `Shopify port:` comment naming its Liquid file.

**Store shell from the starter:** `lib/bag.js` (mock bag drawer), `lib/track.js` (`data-track` → `dataLayer`), `lib/sticky-bar.js`, `[data-add]` buttons. Restyle them in this direction's language (canvas sheet, stitched edges, rainbow hairline, cocoa capsules); do not rebuild them.

**Concept-specific build notes**
- **Cut-outs before the cloud run:** the outputs in §1.6, committed to `preview/public/img/cutouts/` with the measured rainbow trace. The cloud cannot read `source/assets/originals/`.
- **The name** (`src/lib/name.js`): one store for the typed name (letters, spaces and hyphens; ≤ 12 characters in the preview; limit: client), kept in `sessionStorage` only, printed by every pouch on the page and shown in the bag line of pouch items. Events send `home_name_typed` / `pdp_name_typed` with no value: the child's name never enters `dataLayer`.
- **Pouch items in the bag:** the set and the single pouch carry the name as a line property (`properties[Name]` in the Shopify port), with the verbatim call-back note.
- **LCP:** `pouch-front.webp` (600 w / 900 w) in the server-rendered HTML. This preview renders sections client-side, so copy the prerender plugin from `borngood-revamp` (§4 budget). On the product page `nr-staged-4x3.webp` with `fetchpriority="high"` and a fixed aspect ratio (CLS, P-3).
- **No dead ends (PATTERNS §2 rule 12):** generic product pages for all 31 curated products from `products.json` + their `content/` files (same sections; Into the Pouch only on makeup kits); About, Blog, Events and the policy pages stay live links marked ↗ (S10).
- **Data:** products and collections through `src/lib/data.js` with the curation rule; brand facts, policies and verbatim lines in `src/lib/brand.js`, each with its `source/` file in a comment; the Block by Block rungs and the piece ingredients in `src/lib/curation.js` with their source sentences.
- **New events** (add to `MEASUREMENT.md`): `home_name_typed`, `home_hero_kit` (the secondary hero CTA, Natural Radiance; `home_hero_shop` is now the pouch set), `collection_ladder_add`, `pdp_pouch_switch`, `pdp_pouch_add`, `pdp_name_typed`, `pdp_call`.
- **Fonts:** self-hosted woff2, two families in two files: Caprasimo 400 latin (20.8 KB), and Nunito variable latin subset with ₹ U+20B9 added (about 40 KB; no latin-ext file). `font-display: swap` with size-adjusted fallbacks; both files preloaded (§4 budget).

**Targets:**
- Design rubric ≥ 32/40 with no dimension below 3; CRO checklist ≥ 17/20 with every ★ item met; phone motion gate PASS.
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95 (live: home 39, collection 36, product 20).
- No text under 14 px; body 17 px on phones; contrast ≥ 4.5:1; targets ≥ 48 px. Check 390 × 844, 390 × 664, 360 × 640, 1440 × 900, 1440 × 760, 1366 × 768.
- No horizontal overflow at 360 and 390 px. Works in Safari, Chrome and Firefox.
