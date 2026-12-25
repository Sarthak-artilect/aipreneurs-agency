# ExclusiveLane — Design Direction: **The Lane**

> Status: **approved**, 2026-11-23 (owner: concept A · headline a · MRP a). Locked: every agent building this site reads this file first and changes nothing here without the owner.
> Facts come only from `../source/`. Owner rules and claims: `OWNER-BRIEF.md`. Research: `../research/handcrafted-homeware-references.md` (patterns cited as R1–R19 from its synthesis table). Audit: `../audit/report/` (issues cited as H-, C-, P-). Conversion spec: `CRO-SPEC.md` (§4 must-haves, §5 first phone screens, both filled for concept A). Quality bar: `library/benchmarks/kk/`.
> §1 holds three concepts so the owner can pick any of them; §2–§7 are drafted for the recommended one (A). §3–§4 (motion plan and performance budget) completed by `revamp-motion-director`, 2026-11-21, with a measured probe of the home signature in `probes/lane-probe/`.
> **Owner decisions (2026-11-23):** 1 · concept **A The Lane**. 2 · home H1 **(a)** "We bring India's craft lanes to your home." ("Handcrafted In India" stays in the eyebrow). 3 · struck-through MRP **(a) hidden** everywhere until the client confirms it is a real former price: show the price alone with "Inclusive of all taxes", no % off, no "You save". The motion director's small deviations in §4 (boards at the named weight 700, boards pass under the camera, hero sticky from scroll 0, Courier Prime 400 only and not preloaded) are accepted with the approval.

---

## 1. Concept

### 1.1 The hinge: what ExclusiveLane already says about itself

ExclusiveLane's name is a place, and the store already behaves like one: a lane of workshops you walk down, with a door for every kitchen object, every karigar and every art form.

| # | Evidence (verbatim where quoted) | Source |
|---|---|---|
| 1 | **The name and the mark.** "ExclusiveLane". The logo is an EL monogram in a cyan square (`#00AEEE`, sampled) whose L is one bent stroke, over a wordmark that sits on a **dashed cyan line, like a lane marking** | `assets/web/brand/logo-1.webp`, `favicon-1.webp` |
| 2 | **"take a stroll along the lanes of culture and tradition"** (the clause only; the sentence ends on "luxury handicrafts", a word we don't use) | `content/home.md` |
| 3 | "we have crafted this platform that connects you to the artisans of India" · "inspired by Indian routes of culture and heritage" | `content/home.md` |
| 4 | The home page already sorts the store into **three rows of doors**: Shop By Category (6 circles), **Shop By Karigars** (Suman Ji, Pragati Ji, Geeta Ji, Azaad Ji, Abdul Ji, Anwar Ji, each a real collection), **Indian Art Forms** (Warli, Madhubani, Dhokra, Pyrography, Hand-Carved, Hand-Etched) | `content/home.md`, `collections.json` |
| 5 | Art forms come from places: Warli "coming from the North Sahyadri Range in Maharashtra"; Madhubani "Coming from the Mithila region" | `collections.json` (`warli-art`, `madhubani-art`) |
| 6 | The karigars are photographed **at work, hands on the piece**: Suman Ji painting a Warli pot, Pragati Ji painting a pot on a wheel, Geeta Ji with a brush, Azaad Ji and Anwar Ji with wood, Abdul Ji at a lathe | `collections.json` → `image` of each karigar collection (viewed 2026-11-21; fetch before Run B, §6) |
| 7 | The lane ends in a home. The best-seller calls itself "This simple, ethnic hand-made for home-made spice box", "finished to detail by hand"; buyers write "a gift for my mother", "Bought this for my sister's new home", "everyone i've gifted this to has asked where it's from" | `content/products__sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058.md`, `content/pages__reviews.md` |
| 8 | Photography: warm top-down and three-quarter shots on sheesham tables, cream and mustard walls, saturated hand-painted colour (Warli white, blue pottery, brass) | `source/contact-sheet.jpg` |
| 9 | Mission: "Design & Co-create functional products with craftsmen by fusing multiple art forms & materials for the urban market & consumers." | `content/home.md`, `content/pages__about-us.md` |
| 10 | The store already mixes scripts in its own titles: the terracotta collection is called **"Choose लोकल"** | `collections.json` (`all-terracotta`) |

### 1.2 Three concepts

| | **A. The Lane** ★ recommended | **B. Hand-made, Home-made** | **C. A World in One Box** |
|---|---|---|---|
| **One line** | ExclusiveLane is the lane between India's craft workshops and your home; the store is that lane, and your scroll walks it. | Every piece crosses from a karigar's hands to someone's home; the store shows both ends and the crossing. | The best-seller is a masala dabba; open it and the whole store is inside. |
| **Hinge** | The brand's name and dashed-lane logo, its own line "take a stroll along the lanes of culture and tradition", and a home page already sorted into doors by category, karigar and art form (evidence 1–5) | The best-seller's "hand-made for home-made", six karigars photographed hands-on, a catalogue named for what the hand did (Hand-Carved 45, Hand-Etched 45, Hand-Engraved, Hand-Enameled), reviews about homes and gifts (evidence 6, 7) | The home slide "A World Of Flavours in one Box", the spice box as the one category with its own home rail, 3 of 5 product reviews praising the glass lid (`home.md`, `products__…el-005-058.md`) |
| **Signature scroll moment** | **Into the Lane.** The flat hero tilts back into a street of stalls built from the store's own photos, the logo's dashed line running down its middle to the horizon. Scroll walks you down it past standing signboards (KITCHEN, KARIGARS, ART FORMS, GIFTS) to a crossroads, where the end stalls flatten into the "Pick a lane" grid | **The Turn.** A 3 × 2 wall of the six karigars' hands at work turns tile by tile, like a split-flap board, into a product from each maker's own collection photographed in a home; the six then gather into one priced shelf | **Lift the Lid.** The top-down spice box fills the screen under its glass lid; scroll hinges the lid up toward you, the box sinks back into a tile, and the other 19 boxes rise around it into the shelf |
| **Phone version (390 first)** | Same tilt on a 2-stall-wide lane, pinned ≈ 1.4 screens; signboards span the lane like market gateway boards; same end frame (the 2 × 3 "Pick a lane" grid) | 2 × 3 wall at full width, the same turn over ≈ 1.2 screens; same end shelf | The lid swings up out of the top of the screen over ≈ 1 screen; same end grid |
| **Home** | Chapters are lanes with signboards: Kitchen → Karigars → Art forms → Where's it from? → Gifts, each ending in products you can add | Alternates "hand" chapters (karigars, techniques) with "home" chapters (kitchen, table, walls, gifting) | Chapters are what else lives in the kitchen, then the rest of the house |
| **Collection** | **Which box is mine?** Three chip questions; matching boxes step forward, the rest step back down the lane | Cards carry the hand (technique) and the home (where it goes) | The 20 boxes as the inside of the big box |
| **Product** | **Hand-made for home-made**: the box travels its own short lane from the karigar's workshop to a kitchen | The same crossing at product scale | Lid opens on the gallery |
| **Palette direction** | Lime-wash white and jute, sheesham ink, the logo's cyan for the lane and the buttons, four bright chapter tints sampled from the products (turmeric, terracotta, indigo, leaf) | Workshop off-white and kraft, sheesham ink, home tints | Sheesham, glass, spice colours |
| **Risk** | The 3D CSS plane must stay smooth on mid Android and must not look like a 2012 "3D gallery"; the "lane" metaphor sits near PureFlow's "passage", so the mechanism and colour must stay ExclusiveLane's own (see "What The Lane is not") | Opens on makers, not products (store clarity in the first screen); a maker-led hero edges toward Sarkar's story even with six; "two lives of one object" echoes MidNight's Sleep → Slay; 600 px maker photos soften on desktop | Narrows a 1,444-product homeware store to one kitchen object; a lid reveal sits near MidNight's window; compartments tempt a "nine" device (Underneat) and spice colours a wash (Born Good); a faked glass pane can look cheap |
| **Hero image** | `products/sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058-2.webp` (spices on jute) | karigar collection images (to fetch) | `products/…el-005-058-2.webp` |

**Frames at 390 × 844, concept by concept** (sketched phone-first, `library/motion/MOBILE-PARITY.md`):

| Frame | A. Into the Lane | B. The Turn | C. Lift the Lid |
|---|---|---|---|
| Load (after the timed opening) | Eyebrow, H1, CTAs, proof, trust strip; the best-seller photo below with its stall tag (name, ₹999, 67 reviews, + Add); a dashed cyan line drawn from the logo down to the photo | H1 + a 2 × 3 wall of six karigars at work, names on the tiles, CTA | H1, the spice box under its glass lid filling the stage, price tag |
| 25 % | Stage pinned. The plane tilts back (≈ 0 → 55°): the photo becomes the nearest stall; a second column of stalls appears; the dashed line runs to a soft horizon | Tiles 1–2 turn to Suman Ji's and Pragati Ji's pieces, styled at home | The glass lid hinges up toward you |
| 60 % | Walking: gateway signboards KITCHEN, KARIGARS, ART FORMS, GIFTS stand up and pass overhead, each widening as it nears | All six turned: six homes with names and prices | The box sinks to a tile; other boxes rise |
| 100 % | The crossroads: the six end stalls flatten into the "Pick a lane" grid with counts; the page carries on | The six gather into one priced shelf | The 20 boxes form the shelf |

### 1.3 Recommendation: A, The Lane

1. **It could only be ExclusiveLane.** The concept is the brand's own name, drawn from its own logo and its own sentence, and it turns the home page's existing three rows of doors (category, karigar, art form) into a walkable store. No other brand can say "pick a lane".
2. **It opens on the product and the price, and ends on the shop.** Frame 0 is the best-seller with ₹999 and "67 reviews"; the transformation is the catalogue becoming a street, and its last frame is a real grid of categories with counts. The signature runs beside the buying path, never on top of it (PATTERNS §2 rule 10).
3. **Every pixel is the store's own photography.** No illustration, no 3D model, no paid media; the lane is a CSS 3D plane of product photos, and the many-makers story (six karigars side by side) never becomes one man carrying the site.

| Owner rule (`OWNER-BRIEF.md` §1) | A | B | C |
|---|---|---|---|
| Premium means bright | ✅ lime-wash + jute, photos untouched | ✅ | ✅ |
| Scroll drives a large-area transformation | ✅ the whole screen becomes a street | ✅ full-wall turn | ⚠️ one lid, then a grid |
| Calm until touched | ✅ ≤ 1 s timed opening, then still | ✅ | ✅ |
| No plan on paid media | ✅ own photos only | ✅ maker photos are 1080 px (fetched) | ⚠️ a convincing glass lid wants a render |
| Store that converts | ✅ price + Add in frame 0; ends on a grid | ⚠️ first screen is makers, not products | ✅ |
| Its own mechanism (not KK, Underneat, PureFlow, Born Good, OWN, MidNight, Recode, Silwer, Sarkar) | ✅ tilt into a street + walk + crossroads | ⚠️ near MidNight's two lives, Sarkar's maker | ⚠️ near MidNight's window, Underneat's nine |
| Same feel on a phone | ✅ a lane is vertical by nature | ✅ | ✅ |

### 1.4 The Lane, in full

**Premise.** ExclusiveLane is the lane between India's craft workshops and your home. The store is that lane: the hero tilts the catalogue into a street of stalls and your scroll walks it, every chapter is a turning with its own painted signboard (Kitchen, Karigars, Art forms, Gifts), every card carries a stall tag that says who or what made it, and every lane ends at the bag. Bright, warm, and still until you move.

**Why it fits this brand, from evidence**
- **Catalogue:** the store already has the lanes. Kitchen & Dining is the biggest street (696 products, 401 in stock), Spice Boxes is the only category with its own home rail (20, all in stock); six karigar collections (Suman Ji 41, Abdul Ji 21, Geeta Ji 17, Azaad Ji 5, Anwar Ji 5, Pragati Ji 4); six art-form collections (Warli 51 …); four material collections (Made in Wood 174, Choose लोकल 36, Made in Brass 33, Made in Ceramic 425) (`collections.json`).
- **Imagery:** the products are shot from above or at three-quarters on sheesham tables, so a tilted plane of them reads like looking down a row of market stalls (`contact-sheet.jpg`, the 20 spice boxes). The karigar photos are real workshops in daylight (evidence 6).
- **Names and language:** "Lane" (name, logo), "lanes of culture and tradition", "routes of culture and heritage", "connects you to the artisans of India" (`home.md`); "hand-made for home-made" (best-seller description).
- **Voice:** plain, warm, mission-led: "Founded in 2012, with a vision to promote crafts globally & help small artisans earn a living." · "Our vision is to create a global brand from India which is synonymous with craft." (`home.md`).

**Where the "ahead of the market" feel comes from** (research synthesis, `handcrafted-homeware-references.md`)

| Pattern | How it shows up |
|---|---|
| R5 scroll-driven transformation (Hungry Tiger, Agrumea) | Applied to the **whole catalogue**, not one object: the store tilts into a street (home); the product travels its own lane (PDP) |
| R1 chaptered craft worlds (Gourou, Davaris) | Lanes: each chapter has a painted signboard and its own bright tint taken from the products |
| R2 kinetic type tied to the making | Signboards in a variable-width face: each widens as you reach it, then rests |
| R7 giant type index (Object & Archive) | The art-form lane: Warli, Madhubani, Dhokra, Pyrography, Hand-Carved, Hand-Etched as a huge tappable index with their verbatim origins |
| R8 maker on the card (Rye Island, Camlin) | **Stall tags**: "Azaad Ji · Sheesham", "Hand-Etched · Brass". No Indian leader does this (research UX table) |
| R11 stark bright palette | Lime-wash white; the products and four sampled tints supply all colour |
| R3 bilingual type (optional) | Only where the brand already does it: "Choose लोकल" on the terracotta stall. No new Devanagari |
| R10 app-like transitions | Card → PDP: the photo grows into the gallery (View Transitions ≤ 400 ms) |
| R13, R15, R16 spec rail, buy button reachable, gift words at the product | First-screen buy block, sticky bars, highlights open (not collapsed), honest gift and delivery lines |
| Avoided: R18 marquees/popups, R19 WebGL/3D models/video | — |

**What The Lane is not.** Not a scheme flip (KK "Two Skies", Underneat "Nine to Nine"): the palette never swaps. Not a widening passage (PureFlow "Wide Open"): nothing widens; the lane is a street of stalls seen in perspective, and its cyan is ExclusiveLane's own logo and button colour. Not an exploded product (Silwer), a colour wash (Born Good), a push into a label (OWN), a window reveal or word swap (MidNight), a swipe ribbon (Recode). Not one maker carrying the site (Sarkar): six karigars stand side by side at the same size, none is featured, and none is given a story the brand hasn't told. Not a "nine" device (Underneat): the spice box's compartments are a spec line, never a count-up or a 3 × 3 motif. The mechanism is **tilt the store into a street, walk it, arrive at a crossroads**.

**Compared with the live site, by eye** (`audit/before/*.png`). The live site is a stock theme: an expired Diwali poster as the hero, cyan buttons, three rows of circles (category, karigar, art form), the story at 3,578 px with a blank image, a WhatsApp bubble on the buy bar. The Lane keeps what is good (bright white, warm photos on wood, the cyan as the action colour, the three browse rows, the karigar photos, real counts) and turns the rows into lanes with signboards, the circles into stalls, the karigars into shopfronts that open, and puts name, price, reviews, Add to bag and the honest policy line in the first phone screen. Beside the KK benchmark: a site-wide signature (the street) where KK has the eclipse, chapters where KK has skies, kinetic signboards where KK has the breathing wordmark.

**Rejected**
- **B. Hand-made, Home-made.** The best single line in the data ("hand-made for home-made"), but the hero would open on six makers instead of a product and a price, a maker-led opening edges toward Sarkar's "One Man. Every Piece.", and "one object, two lives" echoes MidNight's Sleep → Slay. Kept as the product page's moment (§4.7) and on every card (stall tags).
- **C. A World in One Box.** Strong product focus, but it shrinks a 1,444-product homeware store to one kitchen object, the lid reveal sits near MidNight's window, and the box's compartments and spice colours pull toward Underneat's "nine" and Born Good's wash. Its "Which box is mine?" idea lives on the collection page.
- Also weighed and dropped: **No Two Alike** (the handmade-variation line as the concept: no photos show two units of the same product, so the variation would have to be faked); **Art That Works** (art form × object from the mission: needs motif illustration the brand doesn't own, and a macro-to-object pull-back upscales 1,100 px photos past sharpness); **Where's it from?** (the reviews' question as a provenance map: strong proof, small as a hero; kept as the proof chapter's title).

### 1.5 Paid media (options only; nothing in the plan depends on them)

| Option | Helps | Cost | No-cost fallback (in the plan) |
|---|---|---|---|
| ~~Upscale the six karigar photos~~ (not needed: the originals are 1080 × 1080, fetched 2026-11-21) | — | — | Show them at ≤ 540 px wide, sharp at 2× (plan default) |
| A clean cut-out of the closed spice box (`…el-005-058-3.webp`) | The travelling box on the PDP (§4.7) | 1 image edit; quote first | `mix-blend-mode: multiply` of the white-ground photo on the lime-wash lane (plan default). **Done for free in fix round 2:** `engine/tools/cutout.js` (local background removal, no regeneration) gave a clean edge at 2×, so no paid edit is needed |
| A generated "craft lane" street image or video for the hero | A literal street | Video/image credits | Not recommended: it would be stock-like and not the brand's. The lane is built from the store's own product photos |

### 1.6 Decisions for the owner

| # | Decision | Options (owner's pick, 2026-11-23, in **bold**) |
|---|---|---|
| 1 | Concept | **A The Lane** (recommended) · B Hand-made, Home-made · C A World in One Box |
| 2 | Home H1 | **(a)** "We bring India's craft lanes to your home." (our line on the brand's own "lanes") · (b) "Handcrafted In India" verbatim as H1, with (a) as the sub-line |
| 3 | Struck-through MRP (₹1,749 on the spice box; 1,440 of 1,444 products show one, median 52 % off) | **(a)** hide until the client confirms it is a real former price (recommended; the price alone, "Inclusive of all taxes") · (b) show it as the live site does |

---

## 2. Tokens

```css
:root {
  /* Palette: sampled from the brand's own files (k-means / region average, 2026-11-21) or marked derived */
  --chuna:        #fbf8f1; /* lime-wash white, page ground. Derived: the bright cream wall behind the Warli key holder
                              (#f7f0da, products/in-key-geneous-warli-hand-painted-wooden-key-holder-with-dhokra-art-el-012-062-1-w1200) lifted toward white */
  --jute:         #f2e9d8; /* soft surface: image wells, sheets, bands. Derived from the plaster wall #e2d4bc (…el-005-058-1) and cream #ebdbc8 (gayatri-mantra-terracotta-wall-hanging-el-002-019-1) */
  --kraft:        #ead6ae; /* stall tags. Derived: jute #c89147 (…el-005-058-2) at 85 % lightness */
  --sheesham:     #2e1b0e; /* ink. Sampled: deep sheesham shadow #2f1404 (…el-005-058-2), warmed for text */
  --sheesham-mid: #674532; /* secondary text. Sampled: sheesham front face (…el-005-058-3) */
  --lane:         #00aeee; /* the logo's cyan (brand/favicon-1, logo-1): the lane line and the primary button fill */
  --lane-deep:    #00719f; /* derived: lane cyan darkened for focus rings and text links */
  --plaster:      #d9c9ae; /* hairlines, needs-input tags. Derived from plaster #bfae92 (…el-005-058-1) */

  /* Chapter tints (bright surfaces) and their inks for signboards */
  --haldi: #f8e5b0;  --haldi-ink: #7a5300;  /* turmeric: key-holder yellow #deb01c (el-012-062-1), turmeric heap #dda65a (…el-005-058-2) */
  --mitti: #f4dbc4;  --mitti-ink: #8a4b17;  /* terracotta: #c07731 (gayatri-mantra-terracotta-wall-hanging-el-002-019-1) */
  --neel:  #dce6f3;  --neel-ink:  #1b4f8f;  /* indigo: key-holder blue #1c67be (el-012-062-1) */
  --patta: #dee9d2;  --patta-ink: #2f5220;  /* leaf: key-holder green #305220 (el-012-062-1) */

  /* Starter surface names (preview/src/styles/tokens.css) */
  --bg: var(--chuna);
  --ink: var(--sheesham);          /* 15.5:1 on chuna, 13.6:1 on jute */
  --metal: var(--lane);            /* brand accent: lane line, primary button fill; ink text on it 6.5:1 */
  --haze: var(--jute);
  --accent-line: var(--plaster);
  --focus: var(--lane-deep);       /* 5.1:1 on chuna, 5.4:1 on white */
  --ink-soft: var(--sheesham-mid); /* replaces the starter's color-mix: 8.0:1 on chuna, 7.0:1 on jute */

  /* Type: Google Fonts only */
  --display: "Anek Devanagari", system-ui, sans-serif; /* Ek Type (Mumbai). Variable wdth 75–125, wght 100–800; Latin + Devanagari
                                                          (the Devanagari subset downloads only where "Choose लोकल" appears) */
  --body: "Mukta", system-ui, sans-serif;             /* Ek Type. Humanist, very legible at 16–18 px; Latin + Devanagari */
  --mono: "Courier Prime", ui-monospace, monospace;   /* stall tags, eyebrows, specs: the typed kraft label, ≥ 14 px only */

  /* Motion */
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --t-fast: 240ms; --t-base: 600ms; --t-slow: 1100ms;

  /* Shape and scale overrides */
  --radius-card: 6px;   /* signboard corners, not pills */
  --radius-pill: 999px; /* chips only */
  --fs-xs: 14px;        /* owner rule: nothing under 14 px (the starter default is 12) */
}
```

**Contrast (computed):** ink on chuna 15.5 · ink on jute 13.6 · ink-soft on chuna 8.0 · ink on lane cyan 6.5 · lane-deep on chuna 5.1 · ink on kraft 11.5 · chapter inks on their tints 5.1–7.1. Lane cyan on chuna is 2.4:1, so cyan is **never text and never a line that carries meaning**: it is the dashed lane line (decoration), the button fill (with ink text) and the bag count badge (ink numeral).

**Rules**
- Buttons: primary = cyan fill, sheesham text, 48 px tall, 6 px radius (a signboard, not a pill); secondary = sheesham outline. One primary per view.
- Chapter tints are surfaces for whole chapters and signboards; product photos are never tinted, graded or darkened. Never a dark section.
- Type: display (Anek) for H1/H2 and signboards only. H1 wght 600, wdth 100. Signboards uppercase, wght 750, wdth animates 75 → 125 with scroll (§4.3). Body Mukta 17 px on phones, 18 px desktop, line-height 1.5. Prices Mukta 600. Mono (Courier Prime) 14–16 px uppercase for stall tags, eyebrows and specs.
- Money is written in ₹ everywhere (₹999, ₹49, ₹30, ₹25,000); policy wording is otherwise verbatim.
- **Palette check.** Refero is manual-only for us (robots.txt blocks our agent; `library/references/refero/README.md`), so balance was checked against the research references with verified palettes: Big Sur (white + saturated objects), Agrumea (cream + one deep accent), Davaris (warm cream/peach), Camlin (white + saturated product). The Lane sits between them: warm white, one brand accent, colour from the products.

Google Fonts URL for the page `<head>` (self-host with `preload` in the build, per `LEARNINGS.md`):
`https://fonts.googleapis.com/css2?family=Anek+Devanagari:wdth,wght@75..125,400..800&family=Courier+Prime:wght@400;700&family=Mukta:wght@400;500;600;700&display=swap`

**Logo:** use `source/assets/web/brand/logo-1.webp` exactly as it is. The original on the store's CDN is only **80 × 60 px** (checked 2026-11-21), and the live header shows it at that size: use it at 80 × 60 CSS px, never upscaled, never redrawn or recoloured. The dashed lane line is a graphic drawn beside it, not part of it. Ask for the vector (client question 15).

---

## 3. Motion principles

> Completed by `revamp-motion-director`, 2026-11-21, for concept A. The home signature was built as a measured probe before this plan was written: `probes/lane-probe/` (scene code, image script, timing script; generated files are git-ignored).

| Principle | Rule |
|---|---|
| Tone | A walk down a lane: steady, forward, unhurried. Things **lie back, stand up, roll up, step forward**. Nothing bounces, spins, drifts or overshoots (no `back` or elastic eases). |
| Tokens | Entrances `--t-base` 600 ms to `--t-slow` 1100 ms on `--ease-out`. Travel (shutters, the PDP box, step-back) on `--ease-inout`; grid reflow `power3.out` 600 ms. Micro-states `--t-fast` 240 ms. Scrubbed scenes follow scroll with `scrub: .5`: half a second of follow makes a thumb flick feel like walking, and lets the gate see the motion (§4.11). |
| Calm until touched | One opening (§4.2): ≤ 1 s, once per session, starts by itself at first paint, never waits for a scroll. After it, nothing moves at rest: no loops, marquees, auto-rotating bars, idle sway or video. Every other motion answers a scroll, hover or tap and settles within 0.6 s of the input stopping. |
| One hero per page | Home **Into the Lane** (§4.1) · Collection **Which box is mine?** (§4.6) · Product **Hand-made for home-made** (§4.7). Supporting moments: §4.2–4.5 and §4.8. Everything else is a quiet reveal (§4.9). |
| Beside the buying path (`CRO-SPEC.md` §5) | Price, rating, Add to bag, Buy now and the policy line never animate in, never move and are never covered. The LCP image has no entrance and is never at opacity 0. Sticky bars sit above every scene, and pinned scenes keep their content out of the bar's 72 px. |
| Large area (audit W-6) | Each signature states how much of the screen it moves. §4.11 sets a floor per section, read from the `pixels` columns of `motion-parity.js`. A section that passes parity but misses its floor is a HIGH fix. |
| Native scroll | GSAP + ScrollTrigger on real `scrollY`. Runways use `position: sticky` in `svh`, never `pin: true` (no pin-spacer, no iOS jump). `ScrollTrigger.config({ ignoreMobileResize: true })`. `overflow-x: clip` stays on `body` (already in `base.css`). Lenis on `DESKTOP_MQ` only, loaded by `import()`. Keyboard, anchors, find-in-page and scroll restoration all keep working. |
| Phones first | Every moment has its phone row (table in §4.10), built in the same section file in the same pass through `mm.add()`. A pin is never taller than the screen. Phone travel ≤ 1.4 screens on home and ≤ 1 screen on the PDP. No pinned horizontal travel below 768 px; rails are scroll-snap. |
| 3D budget | One `perspective` root on one page (home). The lane has ≤ 9 composited layers (probe: 9). Inside the scene, only `transform` and `opacity` change: no `filter`, no `clip-path` animation, no shadows. The horizon haze is a static gradient that only fades. Nothing that flattens 3D (opacity < 1, filter, mask, clip-path, `overflow` other than `clip`, blend modes) goes on a `preserve-3d` element: fades go on leaves. `will-change: transform` on the 7 moving 3D elements only while the runway is within one screen. No canvas, WebGL or video. |
| Reduced motion | The finished frame of every moment, in normal flow. Hero: frame 0 then the "Pick a lane" grid. Signboards at rest width, shutters open, art-form rows all shown, chooser changes instant, PDP lane at its end frame, bag instant, no View Transition. The lane's street photos are never requested. |
| Save-Data | Motion stays because it is cheap. The street reuses the six Pick-a-lane photos instead of loading its own, and the kinetic font is skipped (boards stay at rest width in the static face). |
| The owner's screens | Smooth means ≤ 5 % of frames over 1.45 × the display frame (the 25th-percentile frame time, `LEARNINGS.md` 2026-11-14) at 2× on 1470 × 840 and 1920 × 1080 (30 Hz), plus the gate's phone rule (≤ 10 % of frames over 50 ms at 4× CPU). |
| Stack | GSAP 3 + ScrollTrigger in `main`. Flip loaded lazily on the collection only. Lenis on desktop only. CSS for reveals and micro-states. CSS `animation-timeline: view()` for the collection rows behind `@supports`. Cross-document View Transitions. No Motion library (one engine per page) and no new npm dependency. |

**Probes run for this plan (2026-11-21)**

| Probe | Result | What it decides |
|---|---|---|
| **Into the Lane** scene (floor, track, hero photo, 4 boards, ground, haze = 9 layers; 12 street photos at 480 px, hero at 960 px), headless Chrome, scripted wheel scroll through the runway | Two runs. **At 30 fps** (the headless compositor's rhythm in run 1, the same as the owner's 4K screen): 390 × 844 @3× with CPU 4×, **1.7 %** of frames over 50 ms, p95 33.5 ms; 390 × 664 @2×, 2.0 %; 1470 × 840 @2×, 1.9 %; 1920 × 1080 @2×, 1.6 % over 1.45 × the display frame. **At 60 fps** (run 2): **0 %** over 50 ms on every target, and 2.1 / 2.3 / 1.1 / 0.9 % over 1.45 × 16.7 ms; p95 16.8 ms | The CSS 3D lane fits every target. Headless raster is not a real mid-range Android, so it must be confirmed on a device (§4.14) |
| Frames at 0 / 12 / 25 / 45 / 65 / 85 / 100 %, at 390 and 1470 | Reads as a **market street**, not a gallery: the tinted boards standing in the lane and the converging cyan road marking carry it. The end grid flattens cleanly. Frame 0 matches `CRO-SPEC.md` §5 at 844 and at 664 | Approved. Three fixes are folded into §4.1: boards hidden until the photo has shrunk, copy gone by 8 %, photo 1 px above the ground |
| Pixel change between those frames (the `motion-parity.js` rule: 96 px wide, RGB delta > 48) | Phone: 68 / 43 / 39 / 41 / 65 % per step, **81 %** from frame 0 to the end. Desktop: 70 / 36 / 34 / 35 / 53 %, 70 % overall | W-6 floors in §4.11 |
| Image weights (sharp; WebP q68, AVIF q50) | Hero `…el-005-058-2` at 960 px: 122 KB WebP / **84 KB AVIF**; at 480 px: 44 / 32 KB. 12 street photos at 480 px: 327 KB (27 KB on average); 360 px is about 60 % of that. Karigar photos at 480 px: 23–29 KB | Budgets in §4.12 |
| Fonts (Google CSS API, woff2, Latin) | Anek with wdth + wght axes 114 KB · Anek wdth-only at the named weight 700: **49 KB** · Anek static 600: **18.8 KB** · Mukta 400 / 600: 13.5 / 13.9 KB · Courier Prime 400: 11.2 KB · **Anek's Devanagari file: 726 KB**, but "लोकल" alone (`text=`): 2.7 KB | Font plan in §4.12 |
| Starter build today (`preview/dist`) | `main` 61.2 KB gz (GSAP + ScrollTrigger + Flip + Lenis + shell). **The bag chunk is 2.09 MB gz**, because `lib/data.js` bundles all of `products.json` (12.3 MB) and `collections.json` (3.5 MB) | The biggest Lighthouse risk is data, not motion (§4.12) |

## 4. Signature moments

| # | Page · section | Moment | Trigger | Technique | JS (KB gz) | Media | Moves on screen |
|---|---|---|---|---|---:|---|---|
| 4.1 | Home · `hero-lane` | **Into the Lane** ★ hero | Scroll through a sticky runway | Brand `lib/lane.js`: one GSAP scrub driving a CSS 3D scene | 3.0 | Street photos after `load`: ≤ 150 KB phone / ≤ 450 KB desktop | 70–100 % |
| 4.2 | Home · hero | **The opening: a lane from the logo** | First paint, by itself, once per session | CSS keyframes + a 0.2 KB inline head script | 0.2 | 0 | ≈ 15 % |
| 4.3 | Home chapters, collection header and next lane | **Signboards** | Scroll position | NEW HELPER `axisScrub` | 0.4 | Kinetic font 49 KB, after LCP | 4–8 % |
| 4.4 | Home · `karigars` | **Shutters up** | Grid ≥ 50 % in view (phone 35 %) | `playInView` (+ `resetWhenOut`) | 0.5 | 0 extra | ≈ 45 % |
| 4.5 | Home · `art-forms` | **The art-form index** | A row crosses the middle | ScrollTrigger `toggleClass` + CSS transitions; `crossfade` | 0.7 | ≤ 60 KB thumbnails | ≈ 12 % |
| 4.6 | Collection · `box-chooser` + `coll-grid` | **Which box is mine?** ★ hero | Tap a chip | Step-back tween + `flipReflow` (+ `enterFrom` / `leaveTo`) | 1.4 + Flip 9 (lazy) | ≈ 14 KB swatches | 40–70 % of the grid |
| 4.7 | Product · `pdp-hand-to-home` | **Hand-made for home-made** ★ hero | Scroll through a sticky runway | `scrub()` + `splitWords` | 1.2 | ≈ 26 KB | ≈ 60 % |
| 4.8 | Every page · bag drawer | **Into the bag** | Tap any Add | CSS / WAAPI inside the lazy `lib/bag.js` | 0.3 | 0 | Drawer |
| — | Collection and rails → product | **Card → gallery** (shell) | Navigation | Cross-document View Transition | 0.3 | 0 | 100 % |

### 4.1 Into the Lane (home hero, the signature)

| | |
|---|---|
| **Where** | Home `hero-lane` (§5 home #2 and #4). Frame 0 is the hero exactly as `CRO-SPEC.md` §5 draws it: copy, trust strip, then the best-seller photo with its stall tag. On the first scroll the copy lifts away and the photo **lies back on its bottom edge like a table top**. As it shrinks into the near-left stall, the lane opens around it: a jute street of stalls in perspective, with the logo's dashed cyan line running up the middle to a lime-wash horizon. Scrolling walks the lane. Four tinted boards (KITCHEN, KARIGARS, ART FORMS, GIFTS) lie painted on the road ahead, **stand up and widen as you reach them**, then slide under you as you pass. At the end the street flattens, and its six far stalls become the **"Pick a lane"** grid, with real links and counts. |
| **Changed from the brief** | (1) The brief pinned once the photo reached the top. Here the whole hero is the sticky stage from scroll 0, and the photo pivots where it already sits, at the bottom of the first screen. The first screen and the end frame are the same, the phone pin is shorter, and the photo never crosses the copy. (2) The boards are low market boards that pass under the camera, not gateways overhead. An overhead pass needs a street-level camera, which squeezes the photos into a sliver. |
| **Trigger and timing** | Scroll only. The scrub starts at scroll 0 and ends at the runway's bottom, with `scrub: .5`. Phone travel 140svh (≈ 1,180 px at 844); desktop 200svh. Phase easing is applied inside the scrub (table below). Nothing plays before the first scroll. |
| **Technique** | Brand code `lib/lane.js` (≈ 3 KB gz) with GSAP + ScrollTrigger: `gsap.to(proxy, { p: 1, ease: 'none', onUpdate: () => render(proxy.p), scrollTrigger: { trigger: runway, start: 0, end: 'bottom bottom', scrub: .5 } })`. `render(p)` only writes `transform` and `opacity` on ≤ 9 elements. All geometry (stall width, the photo's slot, walk distance) is measured in ScrollTrigger's refresh, never on scroll. Two `mm.add()` branches (phone, ≥ 768) so a resize across 768 rebuilds. **Why GSAP, not CSS `animation-timeline`:** the phases span nine elements, the board width steps, and Firefox has no scroll timelines. **Why not WebGL:** preview rule (phase-2 upsell, §4.13). Working scene code: `probes/lane-probe/index.html` (a measured probe, not production code). |

**Scene (one stage, 9 composited layers)**

```
section.lane-runway[data-section="hero-lane"]   height: calc(100svh + var(--travel)), set in CSS at first paint
└ .lane-stage      sticky, top 0, 100svh, overflow: clip, perspective, perspective-origin 50% 22% (desktop 50% 20%)
  ├ .lane-copy     flat: eyebrow, H1, sub, CTAs, proof, trust strip (phone: grid row 1; desktop: left 5 columns)
  ├ .lane-floor    preserve-3d, transform-origin 50% 100% (= stage bottom), rotateX(θ)                      layer 1
  │ └ .lane-track  preserve-3d, translate3d(0, walk, 0)                                                      layer 2
  │   ├ .lane-ground  leaf: jute street, stall photos without own transforms (one texture), kraft labels,
  │   │               dashed centre line (repeating gradient); aria-hidden; opacity                         layer 3
  │   ├ .lane-hero    leaf: best-seller <picture> + stall tag; its box IS frame 0; translateZ(1px) + scale
  │   │               into its slot; LCP                                                                     layer 4
  │   ├ .lane-board ×4  leaves, origin 50% 100%, rotateX(stand), wdth in 10 steps; aria-hidden              layers 5–8
  │   └ .lane-cross   leaf: "Pick a lane" H2 + 6 real links with names and counts (the end frame)
  └ .lane-haze     flat gradient over the top 42 %, opacity only                                             layer 9
```

| Value | Phone (< 768) | Desktop (≥ 768) |
|---|---|---|
| Runway travel | 140svh | 200svh |
| Perspective / vanishing point | 760 px / 50 % 22 % | 1100 px / 50 % 20 % |
| Lane width and stalls | Full width: 2 stalls of ≈ 167 px with a 40 px centre gutter | min(1100 px, 92vw): 4 stalls (2 each side), 80 px gutter |
| Tilt θ | 0 → 55° | 0 → 55° |
| Photos in the scene | Hero + 9 street (≤ 12) + the 6 Pick-a-lane tiles | Hero + 19 street (≤ 20) + the 6 tiles |
| Street photo size | 360 px AVIF/WebP, ≤ 150 KB in total | 480 px, ≤ 450 KB in total (AVIF) |
| Ground texture | 390 × ≈ 2,450 CSS px (≈ 8.6 MP at 3×) | 1100 × ≈ 3,000 (≈ 13.2 MP at 2×) |
| The photo's slot | Near-left stall, scale ≈ .43 from bottom-left | Near stall right of the line, scale ≈ .30 |

| Progress p | What the visitor sees | What `render(p)` writes |
|---|---|---|
| 0 | Frame 0 (`CRO-SPEC.md` §5). Nothing moving | — |
| 0–.08 | Copy and trust strip lift 60 % and fade; they stop taking taps at .06 | copy transform, opacity |
| 0–.25 | The photo lies back on its bottom edge (θ 0 → 55°, `power2.inOut` within the scrub) and shrinks into its slot; the floor lies back with it | floor `rotateX`; photo translate + scale |
| .06–.25 | The street rises out of the haze (ground 0 → 1 by .20); haze 0 → 1 by .25 | ground, haze opacity |
| .20–.28 | Boards appear, lying flat on the road ahead (only once the photo has left their area) | board opacity |
| .25–.80 | **Walk** (linear): the track moves ≈ 1,175 px (phone) / ≈ 1,630 px (desktop) toward you. Each board stands up (0 → −55°, facing you) and widens (wdth 75 → 125 in 10 steps) over the 1.6 rows before the near edge, then slides out under the bottom of the screen | track translate; board `rotateX` + `font-variation-settings` (≤ 10 relayouts per board) |
| .80–1 | **Crossroads**: θ 55 → 0 (`power2.inOut`) while the track brings the six far stalls to the top. Street and boards fade (.80–.90) and the haze clears. The "Pick a lane" heading and the stall names and counts fade in (.90–1). The links take taps from .97 | floor, track, ground, cross labels |
| 1 | End frame: the Pick-a-lane grid (phone 2 × 3, desktop 3 × 2) between 64 px from the top and the sticky bar's 72 px. The stage then scrolls up, and the "Dining 401 · Lighting 143 …" link row follows in normal flow (`pick-a-lane`) | — |

**What fills the street** (bright, clean images only: no "LUXURY" stamp, no dark ground; chosen in `lib/curation.js`)

| Row | Phone (2 stalls) | Desktop (4 stalls) |
|---|---|---|
| 0 | The best-seller photo + 'Twelve Blends' | The best-seller + 3 spice boxes |
| KITCHEN | 2 spice boxes | 4 (spice boxes, jars) |
| KARIGARS | 2 pieces from two karigar collections, **not faces**: the six faces appear together and equal in §4.4, so no maker is singled out in the street | 4 pieces from 4 karigar collections |
| ART FORMS | A Warli piece, a Madhubani piece | Warli, Madhubani, Dhokra, Pyrography |
| GIFTS | 2 from `gifting` | 4 from `gifting` |
| End | The six category photos of the real Pick-a-lane grid (Spice Boxes 20 · Jars & Containers 39 · Coffee Mugs 74 · Table Lamps 52 · Pendant Lamps 27 · Dinner Sets 5) | Same |

Street labels are the chapter word in mono, painted on the ground (decoration). The street shows no prices: the price lives in frame 0 and on the cards below.

**Build rules**
- **LCP.** `.lane-hero img` is in the prerendered HTML with `fetchpriority="high"`, preloaded through `imagesrcset` (480/960 AVIF + WebP, `sizes="(min-width: 1024px) 58vw, 100vw"`). No entrance, never at opacity 0. Its layout box is its frame-0 box, and the scene only adds transforms. Its scale stays ≤ 1, so it is rasterised sharp at frame 0 and only ever shrinks.
- **Street photos** are not in the HTML `src`. After `load`, on idle, decode them (`img.decode()`) and insert them in one batch (one repaint of the ground layer). Until then the stalls are jute wells, and the street still reads (probe).
- **Layering.** The photo sits `translateZ(1px)` above the ground. Boards stay hidden until p .20. No opacity, filter, clip-path, mask or overflow on `.lane-floor` or `.lane-track`. `will-change: transform` on floor, track, photo and the 4 boards, and `will-change: opacity` on ground and haze, only while the runway is within one screen (ScrollTrigger `onToggle`).
- **Short screens** (390 × 664, 360 × 640): the photo fills the space under the copy (`grid-template-rows: auto 1fr`, 220–420 px tall). End-grid tiles are `min(square, (100svh − 200px) / 3 − label)`, so the grid fits above the sticky bar (it fits at 664 in the probe).
- **Header and bar.** `hideOnScroll` hides the header during the walk, and the end frame keeps 64 px free for its return. The phone home bar ("Shop spice boxes · from ₹999") sits above the stage and is shown by `lane.js` at p ≥ .06. The CTA fades inside the sticky stage rather than scrolling out, so an IntersectionObserver on it would never fire. Under reduced motion, `mountBar`'s normal observer drives the bar.
- **Accessibility.** Street and boards are `aria-hidden`; the H2 and the six links are the real "Pick a lane". When focus moves into `.lane-cross`, the page scrolls to the runway's end first (`smoothScrollTo`), so a tabbed link is never a moving far stall. The stall labels are visible by default in CSS; JS hides them only when the scene mounts, so no-JS and reduced motion keep them.

**Is it a dated "3D gallery"?** The probe frames were checked against the six tells:

| 2010s tell | The Lane |
|---|---|
| Photos float in a dark void | Bright lime-wash, a jute street, a lime-wash haze |
| Coverflow, or a ring turning on Y | Only the floor tilts on X and the camera walks forward; nothing turns on Y |
| Reflections, drop shadows, glossy frames | None: the photos lie flat like goods on a stall |
| Tilt or parallax that follows the pointer | Scroll only; the pointer does nothing |
| The photos are the whole show | Type and the brand mark carry it: tinted boards stand up and widen, and the logo's cyan line is the road marking |
| Ends in a lightbox, or nowhere | Ends in a working grid of six categories with counts |

The critic puts frames 25 / 60 / 100 % at 390 and 1440 beside `library/benchmarks/kk/home-*.jpg`. If they read as a photo gallery, fix in this order: bigger boards and more tint → fewer, larger stalls (phone 6) → a steeper camera (60°) → last resort: keep only the photo's tilt and flatten the street into a 2D lane map.

| | |
|---|---|
| **Phone translation** | The same scene with its own geometry, not a shrunken desktop stage: a 2-stall lane at full width, 760 px perspective, 140svh travel in a 100svh sticky stage (never taller than the screen), native momentum scroll with `scrub: .5`. Same beats (lie back → walk past four boards → flatten) and the same payoff frame: the Pick-a-lane grid, 2 × 3 here and 3 × 2 on desktop |
| **Reduced motion** | No runway (`height: auto`) and no sticky. Frame 0 (copy + photo with its stall tag), then "Pick a lane" (H2, six tiles with names and counts, link row) in normal flow. Ground, boards and haze are `display: none`, and the street photos are never requested. CSS only (`html.js` + the media query), so it needs no JS |
| **Cost** | JS ≈ 3.0 KB gz. Media: the LCP photo at 960 px, 84 KB AVIF / 122 KB WebP; street ≤ 150 KB phone / ≤ 450 KB desktop, after `load`. The six grid photos belong to Pick-a-lane anyway. **LCP risk: low** (a static image in the HTML, preloaded). **CLS:** the runway height comes from CSS at first paint and is never set by JS |
| **How the gate judges it** | `hero-lane` writes styles on every scrubbed frame at both widths. The `scrub: .5` follow shows in the tool's 120 → 1020 ms screenshot pair. Peak pixels ≥ 40 % at both widths, and the frame check passes (§4.11). Reduced-motion pass: street and boards are `display: none`, so nothing is left at opacity 0 |

### 4.2 The opening: a lane from the logo (home, once per session)

| | |
|---|---|
| **Where** | Home hero, first paint. The real logo (80 × 60) is in place from the first frame. A 2 px dashed cyan line extends from it. On the phone it runs down the 20 px left gutter, from under the header to the photo's top-left corner. On desktop it is an **L**, the logo's own bent stroke: along under the header to the column gutter, then down to the photo's corner. The H1 words rise with it. Then nothing moves. When the lane starts, the line leaves with the copy as the painted lane line takes over. |
| **Trigger and timing** | Starts at first paint by itself; never waits for a scroll. Line: 900 ms `--ease-inout`, 100 ms delay (desktop: the horizontal run 0–350 ms, the vertical run 350–1000 ms). H1: 8 words, each `translateY(.5em)` → 0 and opacity 0 → 1 over 600 ms `--ease-out`, with a 50 ms stagger, so it is done at 950 ms. Total ≤ 1 s. |
| **Technique** | CSS only. The line is an SVG `<path>` with `stroke-dasharray: 6 6` in a wrapper revealed by `@keyframes` on `clip-path: inset()`. The H1 is prerendered with one `<span class="w" style="--i:n">` per word, with the spaces kept so screen readers read one sentence. Once per session: an inline `<head>` script (0.2 KB, in `try`) adds `html.seen` when `sessionStorage.el_open` exists or the URL has a hash, and CSS skips the keyframes under `html.seen`. The key is written on `animationend`. |
| **Guard** | The photo, stall tag, CTAs, proof and trust strip have no entrance (`CRO-SPEC.md` §5). FCP comes from the header and eyebrow, which are not animated. |
| **Phone translation** | The same timing; a straight line instead of the L. Same payoff: the line ends at the photo while the H1 lands. |
| **Reduced motion, or seen this session** | Line drawn, H1 static. |
| **Cost** | 0.2 KB inline JS, ≈ 1 KB of CSS and SVG, 0 media. No LCP risk. |
| **How the gate judges it** | It finishes before the tool's first stop (the tool waits 1.8 s after load), so it adds nothing to either width. The reduced-motion pass finds the H1 visible. |

### 4.3 Signboards (home chapter heads, collection header, next lane)

| | |
|---|---|
| **Where** | Home chapter heads: KITCHEN (haldi), KARIGARS (neel), ART FORMS (mitti), GIFTS (patta). Each is a full-width board in its tint, lettered in its ink. Also the collection's "Spice Boxes" header board and its "Next lane" boards. |
| **Trigger and timing** | Scroll position only. Home boards: wdth 75 → 125 as the board travels from the bottom of the screen to the middle, then 125 → 75 as it leaves (`peak`). The collection header starts at 125 (its rest at the top of the page) and narrows to 75 as it scrolls away. Then the chip rail docks under the header with a mono "SPICE BOXES · 20" label sliding in (240 ms). That is the "docks as the sticky title" of §5, without spending phone height on a second sticky bar. (As built, fix round 2: on phones the chip rail itself sticks while a filter is on, so the result of a tap is seen under it; see §4.6.) |
| **Technique** | **NEW HELPER** in `lib/motion.js`: `axisScrub(el, { axes = { wdth: [75, 125] }, peak = false, steps = 10, rest, ...scrollTriggerVars })`. It generalises `breatheType` to any variable axes (Anek has `wdth`, not `opsz`), adds an optional mid-peak, and quantises to `steps` so each step is one relayout of one line inside a fixed-size board (`contain: layout paint`, `white-space: nowrap`), ≤ 20 per pass. `scrub: .5`. Generic, so it belongs in the starter. |
| **Type** | One kinetic font file shared by these boards, the lane's boards and the art-form index: Anek with `wdth` 75–125 at a single weight. That is either Google's named instance 700 (49 KB) or 750 pinned with fontTools `varLib.instancer` (the boards' specified weight). Font size is set so the longest word at wdth 125 fills ≤ 92 % of its board (measure "ART FORMS" and "KARIGARS" at build); it never wraps. |
| **Phone translation** | The same helper and range on full-width boards. Same payoff: each board at full width at mid-screen. |
| **Reduced motion / Save-Data** | Rest width (wdth 100). Save-Data uses the static face. |
| **Cost** | 0.4 KB helper. The 49 KB font loads after LCP (not preloaded). No LCP risk: the collection board first renders in the preloaded static 600 face. |
| **How the gate judges it** | `kitchen-lane`, `art-forms`, `gifts`, `coll-header` and `next-lane` write `font-variation-settings` at both widths. Peak pixels ≥ 3 % desktop / 4 % phone. |

### 4.4 Shutters up (home, Karigars)

| | |
|---|---|
| **Where** | Home `karigars`. Six equal shopfronts in the live order: Suman Ji, Pragati Ji, Geeta Ji, Azaad Ji, Abdul Ji, Anwar Ji. Each starts behind a painted, ribbed shutter in a chapter tint, with the maker's name lettered on it. When the row comes into view, the shutters roll up one after another into a drum at the top. Each maker appears at work, and the name drops to a kraft tag with the collection count ("SUMAN JI · 41"). |
| **Trigger and timing** | `playInView` when the grid is ≥ 50 % visible (phone 35 %, because the 2 × 3 grid is taller than half a screen). Each shutter moves `translateY(0 → −100%)` over 750 ms `--ease-inout`, with a 110 ms stagger in reading order. Each photo goes from `scale 1.06` to 1 over 900 ms `--ease-out`. Each tag rises 12 px and fades in over 240 ms once its shutter passes 60 %. Done in ≈ 1.45 s. It replays on re-entry, and resets only when the grid is fully off screen, so a shutter never snaps shut in view. Desktop hover: the photo zooms to 1.03 (600 ms). A tap opens the karigar's collection (no tap-to-replay, because the tiles are links). |
| **Technique** | The existing `playInView`, plus a small **NEW HELPER option** `resetWhenOut: true` (reset to frame 0 at intersection ratio 0, play at the threshold). Generic. Each shutter is a div with `repeating-linear-gradient` ribs in the tint and its ink, with the name in the display face, inside a photo box with `overflow: clip`. Only transform and opacity change. |
| **Rules** | Equal size, no featured maker. Names, photos and counts only (§6). Chapter inks on their tints are 5.1–7.1:1. |
| **Phone translation** | A 2 × 3 grid at full width, with the same roll and order (row by row). Same payoff: six open shopfronts, each with its tag. |
| **Reduced motion** | Shutters rolled into their 12 px drum strip, with photos and tags visible. |
| **Cost** | 0.5 KB. The karigar photos (`brand/karigar-*.webp`, 1080 px in source) at 480 px (phone) / 720 px (desktop), 23–29 KB each at 480: needed anyway, so 0 extra media. |
| **How the gate judges it** | The observer fires at a stop, and the 1.45 s timeline spans the tool's 120 → 1020 ms window at both widths. Peak pixels ≥ 25 % desktop / 30 % phone. |

### 4.5 The art-form index (home, Art forms)

| | |
|---|---|
| **Where** | Home `art-forms`. Warli Art, Madhubani Art, Dhokra Art, Pyrography Art, Hand-Carved and Hand-Etched as huge lines with their counts. The line you are reading widens, and its piece and its verbatim origin come forward. |
| **Trigger and timing** | Each row is active while it crosses the middle band (ScrollTrigger `start: 'top 55%'`, `end: 'bottom 45%'`, `toggleClass: 'is-near'`). Active: wdth 75 → 125 and ink-soft → ink, as a CSS transition over 600 ms `--ease-out`. On desktop, hovering a row activates it too: the same state, never hover-only. |
| **Desktop** | Index on the left (7 columns). On the right (5 columns), a sticky piece panel (`position: sticky` inside the section, never a pin) shows the active row's piece and its origin line ("North Sahyadri Range in Maharashtra", "Mithila region"; the other four show their count). It swaps with `crossfade` (600 ms) and a step forward (scale .96 → 1). |
| **Phone translation** | Each row carries its own 72 px thumbnail on the right, with its origin or count line under the name; that height is reserved, so nothing shifts. On the active row, the same widening, the thumbnail scales 1 → 1.15 and the line goes to full ink. Same payoff: the row you are on, wide, with its piece. Font size so that "Hand-Carved" at wdth 125 fits beside the thumbnail (≈ 38–40 px). |
| **Reduced motion** | All rows at wdth 100 and full ink, with every thumbnail and origin line visible. The desktop panel shows Warli. |
| **Cost** | 0.7 KB. Six piece photos: phone thumbnails at 160 px (≤ 10 KB each), desktop panel at 480 px (≈ 25 KB each). The materials row is static; "Choose लोकल" uses a 2.7 KB subset. |
| **How the gate judges it** | Class toggles and `transitionrun` at both widths. Peak pixels ≥ 8 % desktop / 10 % phone. |

### 4.6 Which box is mine? (collection, hero moment)

| | |
|---|---|
| **Where** | Collection `box-chooser` + `coll-grid`. The chips are How many spices? (6 · 7 · 9 · 12), Material (swatches cropped from the boxes' own photos) and Budget. Tap one: the matching boxes step forward, the rest step back down the lane and leave, then the grid closes up around the matches. |
| **Trigger and timing** (as built, fix rounds 1–2) | A tap (calm at rest). **0 ms:** the chip fills haldi; every match's stall tag inverts (haldi-ink with a "✓", 240 ms); the counts roll ("20 boxes" → "4 of 20", 240 ms). **0–240 ms:** matches in view step forward as whole cards (scale 1 → 1.04, y −8, `power2.out`). **0–420 ms:** the others recede down the lane toward the dashed line: origin at the card's foot, x pulled toward the grid's centre (× .35), y −40, `rotateX(28deg)`, scale .78, `perspective 900`, `power2.inOut`, 30 ms per row; they fade out between 150 and 340 ms (every row gone by 340). **260–860 ms:** `flipReflow` (600 ms `power3.out`) closes the grid up while they still recede: the leaving cards are lifted out of the flow at their box; boxes that come into view rise from the same receding pose and fade in from 360 ms (180 ms), never on top of a leaving card. The matches settle (1.04 → 1, 300 ms) as the reflow lands. **Paint order:** leaving cards z 0, arrivals z 1, moving matches z 2, so an opaque card always covers a fading one. Clearing plays the same rule backwards (returning cards rise from the pose). A second tap mid-way finishes the running one (`Flip.killFlipsOf`) and starts from where things are. Cards off screen just hide or show. **Where it plays:** on phones, a chip tap whose grid starts below 40 % of the screen brings the grid's top 12 px under the stuck rail in the same 420 ms `power2.inOut`, with the header held away, so the leaving cards recede on screen while the matches rise; a tap, a sheet apply, a dock chip or a sort change made from below the grid's top first jumps back to it (phones: under the stuck rail; wide: the chooser's chip row 12 px under the top), so the result is never off screen and never under the header or the dock. Reduced motion: an instant jump instead of the glide. |
| **Technique** | `flipReflow` with the NEW options `{ enterFrom, leaveTo, arrive, enterFade, enterDelay }` (generic). The step-back, the glide (a GSAP tween writing `scrollTo`, killed by a touch or a wheel) and the header hold (`holdHeader` in `lib/motion-base.js`, which `hideOnScroll` respects) are brand code; transforms and opacity only. Flip is loaded with `import()` on idle on the collection page only (+9 KB). GSAP, ScrollTrigger and the page's sections load after first paint (on idle after `load`, or on the first scroll, pointerdown, touchstart or keydown); a chip tap before then is held and replayed. Deep links (`?spices=9` from the home teaser, `material=`, `budget=`, `art=`, `sort=`) are applied before first paint by an inline script after the grid (≈ 1.3 KB): it hides, orders and lights the matches, presses the chips, shows "× All 20", writes the count line and names values no box has ("No match for gold"), with no animation, so the first row is never delayed. |
| **Quiet layer** | Grid rows 3 and on stand up once as they enter: `rotateX(10deg) translateY(24px)` → none, origin bottom, through the shared in-view reveal (a one-shot `[data-reveal]`, not the planned CSS `view()` timeline, which left every lower row at its first frame in full-page captures). Only cards still below the screen when the sections mount are marked; a card that a filter moves into rows 1–2 is shown at once. Rows 1–2 (the first phone screen and the LCP) never animate. The dashed lane line in the column gutter is static. |
| **Phone translation** | The same sequence in 2 columns. Chips sit in one swipe rail ("× All 20" sticks to its start while a filter is on), plus the "Filter & sort" sheet (slides up over 300 ms `--ease-out`; applying from the sheet plays the same step-back and reflow once it closes, with the same glide or jump). **While a filter is on, the rail sticks** 6 px under the top of the screen on a band of page colour (under the header when it is shown, sliding with it), and steps up and away once the grid has passed (compare and FAQ have no rail over them); the bottom bar keeps "Filter · 4 boxes" and "× All 20". Same payoff: only the matching boxes, closed up, with their tags lit. |
| **Reduced motion** | DOM change only (`flipReflow` already does this), instant chip state, static rows, a jump instead of the glide. |
| **Cost** | Chooser ≈ 2.5 KB gz in the page chunk, plus Flip 9 KB lazy; the pre-paint script ≈ 1.3 KB inline. Swatches: 7 crops of ≈ 2 KB at 160 px. The grid's height changes only after a tap (input-driven, so no CLS). |
| **Tap gate (fix round 2)** | 390 × 844 and 360 × 640, CPU 4×, chips "9", "Sheesham", "₹999–1,499": the grid's on-screen area changes ≥ 40 % from 0 to 1000 ms, ≤ 10 % of frames over 50 ms, and after the glide row 1's photo, price and + Add sit below the stuck rail's band and above the bottom bar. |
| **How the gate judges it** | `motion-parity.js` scrolls and never taps, so it sees only the quiet layer (CSS scroll timelines write no DOM, so both widths read 0 and nothing is "lost") and the header board. The tap moment is gated by the critic's tap check (§4.11). |

### 4.7 Hand-made for home-made (product, hero moment)

| | |
|---|---|
| **Where** | Product `pdp-hand-to-home`, under the open highlights. One short lane from a workshop to a kitchen. At one end, Azaad Ji at work, tagged "In Azaad Ji's collection", with the verbatim "finished to detail by hand". At the other end, the box styled on jute (`…-2`). The closed box (`…-3`, cut out of its white ground since fix round 2; it was multiplied onto the lime-wash) travels the dashed cyan line between them and comes to rest on the kitchen photo's corner while "hand-made for home-made" fills in word by word. **Fix round 2 (critic r1 HIGH): "near stall, far stall"**, the lane's own perspective: the photo you stand at is near and large, the one you walk to is far and small (scale .56, `rotateX` 14°), and scrolling walks you down the lane so they swap. The workshop recedes into its outer corner (p 0–.70) while the kitchen comes forward out of its own (.30–1); the payoff frame has the kitchen as the biggest image in the panel. No wipe, no curtain, no drift, nothing moves at rest. (Plan before round 2: the workshop lay back a little, scale 1 → .92, 0 → 12°, and the kitchen stood up, .92 → 1, 12° → 0.) |
| **Trigger and timing** | A sticky 100svh panel in a runway (phone travel 100svh, desktop 120vh), `scrub: .5`. p 0–.15: the line draws out of the workshop photo. p .10–.80: the box travels the line (`x` linear, `y` on `sine.inOut`, so it follows a gentle curve; rotation −4° → 0). p .55–.95: the five words go from 15 % to full ink, one step each. p .80–1: the box settles into the kitchen photo (scale .92 → 1, `--ease-out`) and the line ends at its edge. Nothing bounces. |
| **Technique** | The existing `scrub()` with a timeline, and the existing `splitWords`, scrubbed so it reverses (`wordRise` is one-shot). Sticky in CSS. No MotionPath plugin: two eased axes are enough. No blend mode since fix round 2: the box is a WebP cut-out with alpha (`engine/tools/cutout.js`, background removal only, `--threshold 150`), so it never turns into a see-through ghost over a photo. Transform origins: wide, workshop `0 100%` and kitchen `100% 100%` (both photos stand on one ground line); phones, workshop `0 0` and kitchen `100% 100%`. The line runs under both photos, so it always meets each at its drawn edge. |
| **Layout** | Desktop (≥ 1024): left → right in a 100vh panel, both photos laid out at the near size `--ph: min(60vh, 34vw, 600px)` (490 at 1440 × 900, 600 at 1920 × 1080; a fourth term keeps the middle column ≥ 300 px at 1024–1100), the far one drawn at .56; the panel's content block centred while pinned; the stage container widens to 1800 px so the lane stays long at 1920 (box travel 414 px at 1440 × 900, 571 at 1920 × 1080). Phone (< 768): top → bottom in a 100svh panel, `--fh: clamp(200px, 36svh, 300px)` (workshop height), `--kw: clamp(180px, 31svh, 262px)` (kitchen side), far .56; the maker tag sits on the workshop photo's bottom-left corner and follows it; the line runs down, then steps right under the kitchen photo at the box's resting height. Under 840 px tall the finish quote sits in the column beside the workshop photo (the workshop held narrow enough to leave it ≥ 120 px), so the near kitchen never reaches the phrase. The panel's bottom padding equals the sticky buy bar's height plus the safe area, so nothing sits under the bar, and the bar stays above the panel. |
| **Facts** | Verbatim lines only; "In Azaad Ji's collection" states collection membership. If client question 16 says a karigar collection does not mean "made by", the workshop end becomes a strip of all six karigars, with no single name (same motion). |
| **Phone translation** | The same scene, vertical: sticky 100svh, travel of 1 screen. Same payoff frame: the box in the kitchen and the phrase complete. **Plan B**, if the phone frame check fails: `playInView` plays the same timeline in 1.6 s once the panel is half in view (tap to replay), with no pin. |
| **Reduced motion** | No pin. The end frame: both photos upright at their layout size, the line drawn and ending under the kitchen photo, the cut-out box resting on its corner (the same ending as with motion since fix round 2), the phrase in full ink. |
| **Cost** | 1.2 KB. Azaad Ji at 480–1080 px (≈ 13–62 KB by screen), the box cut-out at 160–480 px (3–11 KB), `…-2` reused from the gallery (cached). No LCP risk (far below the fold; files only after the LCP paint). The cut-out is free and local (no paid edit). |
| **How the gate judges it** | `pdp-hand-to-home` scrubs at both widths. **Measure since fix round 2 (lead, 2026-11-24, after critic r1; the tool samples about 2 stops in this runway, and the follow finishes most of each step before its 120 ms shot):** (1) frame check, frame 0 → end, **≥ 30 % desktop and ≥ 35 % phone**, at 1440 × 900, 1920 × 1080 and 390 × 844; (2) `motion-parity.js` peak pixels **≥ 8 % desktop and ≥ 20 % phone**. Replaces the 25 % / 30 % peak floor. **Measured on the round-2 build:** frame 0 → end, box shown (box hidden): 1440 × 900 **35.0 %** (34.3) · 1920 × 1080 **32.7 %** (32.0) · 390 × 844 **43.3 %** (41.7); also 1440 × 760 35.9 · 1366 × 768 37.7 · 1470 × 840 37.6 · 390 × 664 35.9 · 360 × 640 37.6. Per step (0 → .25 → .5 → .75 → 1): 1440 × 900 10.9 / 16.4 / 18.1 / 14.8 · 390 × 844 14.3 / 21.6 / 22.4 / 16.1. Parity tool: **13.2 % / 23.2 %** (second run 10.4 / 22.1). Round 1 for comparison: frame 0 → end 17.6 % (1440), 19.9 % (1920), 24.5 % (390); tool 5.5 / 13.1 %. **Critic r2 (final):** frame 0 → end 33.6 / 32.2 / 42.3 % (all short and laptop screens pass); the tool's phone reading ranged **18.7–23.2 %** over 6 runs and moves with machine load, so **for this runway the frame check decides**; the tool reading is advisory. |

### 4.8 Into the bag (every page, micro)

| | |
|---|---|
| **Where** | The `lib/bag.js` drawer, on every page. |
| **Trigger and timing** | A tap on any "+ Add" or "Add to bag". The drawer opens at once (existing 300 ms slide, never delayed). From 80 ms, the new line item slides in along the drawer's dashed cyan edge: `translateX(24px)` → 0 with opacity, 320 ms `--ease-out`. The bag count rolls (the old number up and out, the new one in) over 240 ms. No bounce on the header icon. Done within 400 ms. |
| **Technique** | CSS transitions / WAAPI inside the lazy bag chunk. The dashed edge is a static `repeating-linear-gradient`. |
| **Phone translation** | The same, in a full-width sheet. |
| **Reduced motion** | Drawer and item appear at once, and the count updates. |
| **Cost** | 0.3 KB in the lazy bag chunk, 0 media. |
| **How the gate judges it** | Not scrolled, so `motion-parity.js` does not measure it. `cro-probe.js` checks that the drawer opens with the line item, and the critic checks the 400 ms by eye. |

**Shell: card → product page.** The card photo grows into the gallery's first image. This uses cross-document View Transitions, already in `base.css` (`@view-transition { navigation: auto }`); remove the obsolete `<meta name="view-transition">` from the page HTML. On click, give that card's image `view-transition-name: pdp-photo` (0.3 KB); the PDP gallery's first image carries the same name in CSS. Group 380 ms `--ease-out`, root crossfade 260 ms. The card uses the same file as the gallery's first image (`…-2` for EL-005-058), so the morph never swaps photos. Phone: the same (Chrome on Android, Safari on iOS 18.2+); other browsers just navigate. Reduced motion: none (`base.css`). No Lighthouse effect, because Lighthouse loads pages directly.

### 4.9 Quiet layer (everything else; nothing here moves at rest)

| Section | Motion | Helper |
|---|---|---|
| Best-Sellers, Kitchen and "Next on the shelf" rails | Cards fade up in groups; arrows on desktop | `initReveals` + `[data-reveal-group]`, `mountRailArrows` |
| Pick-a-lane link row, Gifts tiles, PDP highlights, trust lines | Fade up | `initReveals` |
| Proof quote | Fade up (no word animation: a review is read, not performed) | `initReveals` |
| Our story, first line | Word rise, once | `wordRise` |
| End of the lane | The dashed line draws to the CTA once, on entry, 900 ms `--ease-inout` | `playInView(…, { replay: false, tapToReplay: false })` with a clip-path tween |
| PDP review bars | 5★ 51 % and 4★ 49 % fill on entry, 900 ms | `meterFill` |
| PDP gallery zoom | Tap → same-document View Transition to full screen, 300 ms | `document.startViewTransition` |
| Header, mega menu, phone drawer, search | Hides on scroll down, shows on scroll up; menus 240–300 ms `--ease-out` | `hideOnScroll` |
| Sticky bars | Slide up over 240 ms when the hero CTA or main button leaves; hidden over the footer | `lib/sticky-bar.js` |
| Accordions (FAQ, details) | Open over 240 ms (`grid-template-rows` 0fr → 1fr); input-driven | CSS |
| Cards | Desktop hover: the second image crossfades over 240 ms, and the tag fills kraft → haldi. Phone: press scale .97 | CSS |

### 4.10 Phone parity

| # | Moment | Desktop technique | Phone technique (< 768 px) | Same payoff frame? | Phone cost |
|---|---|---|---|---|---|
| 4.1 | Into the Lane | Sticky 100vh stage, 200svh travel, 4-stall lane, perspective 1100 | Sticky 100svh stage, 140svh travel, 2-stall lane, perspective 760, same phases | Yes: the Pick-a-lane grid (3 × 2 / 2 × 3) | 3 KB JS; ≤ 150 KB street photos after `load`; 9 layers; ground ≈ 8.6 MP |
| 4.2 | The opening | L-shaped line + word rise (CSS) | Straight line + word rise (CSS) | Yes | 0.2 KB |
| 4.3 | Signboards | `axisScrub` with a mid-peak | Same | Yes | 0.4 KB + 49 KB font |
| 4.4 | Shutters up | 3 × 2 (home fix round 2: six in a row were ≈ 210 px, the smallest photos on the page), `playInView` at 50 % | 2 × 3, `playInView` at 35 % | Yes | 0.5 KB |
| 4.5 | Art-form index | Index + sticky piece panel, `crossfade` | Inline thumbnails, the same widening | Yes: the active row, wide, with its piece | 0.7 KB + ≤ 60 KB thumbnails |
| 4.6 | Which box is mine? | 4 columns, three chip groups | 2 columns, chip rail + sheet | Yes | 1.4 KB + 9 KB lazy |
| 4.7 | Hand-made for home-made | Left → right, 120vh | Top → bottom, 100svh (plan B: `playInView`) | Yes | 1.2 KB + ≈ 26 KB |
| 4.8 | Into the bag | Side drawer | Full-width sheet | Yes | 0.3 KB |
| — | Card → gallery | View Transition | View Transition | Yes | 0.3 KB |

### 4.11 How `motion-parity.js` and the W-6 area check judge the plan

Run: `node engine/tools/motion-parity.js exclusivelane home collection product` must PASS. Then read the area floors from each report's `sections[].desktopVisual` and `phoneVisual`.

| Section (`data-section`) | Moment | What the tool sees | Peak pixels ≥ desktop / phone |
|---|---|---|---:|
| `hero-lane` | 4.1 | Style writes on every scrubbed frame at both widths; the `.5` s follow shows in the 120 → 1020 ms pair | 40 % / 40 % |
| `karigars` | 4.4 (+ 4.3 head) | The observer-played timeline inside the stop window | 25 % / 30 % |
| `pdp-hand-to-home` | 4.7 | Scrub writes (about 2 of 12 stops fall in its runway) | **8 % / 20 %** + the frame check (§4.7: frame 0 → end ≥ 30 % desktop / ≥ 35 % phone at 1440 × 900, 1920 × 1080, 390 × 844). Lead, 2026-11-24, after critic r1. Round 2 reads 13.2 / 23.2 % (10.4 / 22.1 on a second run; critic r2: 8.1–11.3 / 18.7–20.8 % over 4 runs, load-dependent); frame check 35.0 / 32.7 / 43.3 % (critic 33.6 / 32.2 / 42.3). **The frame check decides for this runway; the tool reading is advisory.** |
| `art-forms` | 4.5 (+ 4.3 head) | Class toggles, `transitionrun` | 8 % / 10 % |
| `kitchen-lane`, `gifts`, `coll-header`, `next-lane` | 4.3 | `font-variation-settings` writes | 3 % / 4 % |
| `box-chooser`, `coll-grid` | 4.6 | Scroll layer only (no DOM writes at either width, so nothing is "lost") | Tap check below |
| bag drawer | 4.8 | Not measured | `cro-probe.js` |

**Rules so the gate reads the page correctly**
- Every section root carries `data-section="<name>"` (the tool keys sections by it; a prerender `data-s` attribute is not read). Sticky bars and the bag get their own `data-section`, so nothing lands in the `page` bucket. Lenis toggles classes on `<html>` on desktop only, which would read as "page lost on the phone".
- Keep `scrub ≥ .4` on scrubbed scenes. The tool compares screenshots taken 120 ms and 1020 ms after an instant jump, so a lag-free scrub reads as 0 % pixels.
- **Frame check for the hero (W-6, design level).** Use the probe's method on the built page: screenshots at 0 / 25 / 45 / 65 / 85 / 100 % of the runway. Every step must change ≥ 30 % of the viewport, and frame 0 → end ≥ 70 % (probe: 34–70 % per step, 81 % phone, 70 % desktop).
- **The owner's screens** (not in the tool yet; `LEARNINGS.md` open item): `probes/lane-probe/run.mjs` against the built page at 1470 × 840 @2× and 1920 × 1080 @2×, wheeling through the runway: ≤ 5 % of frames over 1.45 × the 25th-percentile frame.
- **Tap check for §4.6:** Playwright at 390 (CPU 4×) and 1440. Tap the "9" chip, take screenshots at 0 and 1000 ms, and diff inside `coll-grid`: ≥ 40 % changes. rAF deltas over that second: ≤ 10 % over 50 ms on the phone.

### 4.12 Performance budget (Lighthouse mobile ≥ 85 on all three pages; live 52 / 60 / 61)

| Measure | Budget (the `MOBILE-PARITY.md` §2 phone budgets are the floor) | Plan |
|---|---|---|
| **Page data in the browser** | ≤ 15 KB gz per page | Today 2.09 MB gz. Port `scripts/trim-source-plugin.mjs` and `scripts/prerender-plugin.mjs` from the Born Good preview (`../borngood-revamp/clients/borngood/preview/scripts/`; generic, proven at Lighthouse 95–98). With them, sections render at build and the browser keeps only mount data. The search index (in-stock handle, title, price and image, ≈ 890 rows) is a separate JSON fetched on first search focus, ≤ 40 KB gz. **The lead session copies both plugins into this repo before Run B**: the cloud run cannot read sibling folders |
| **JS on first load, gz** | Home phone ≤ 75 KB; collection ≤ 85 KB; product ≤ 75 KB | `main` (GSAP + ScrollTrigger ≈ 46, shell ≈ 12) + page sections ≈ 8 + data ≤ 10. Flip (9) is lazy on the collection; Lenis (5.5) is a desktop-only `import()`. Both are bundled into `main` today (61.2 KB) |
| **Animation JS beyond GSAP** | ≤ 25 KB gz per page | Home ≈ 6 (lane 3.0, `axisScrub` .4, shutters .5, index .7, reveals and rails .5, opening .2, bag .3 lazy). Collection ≈ 2.5, plus Flip 9 lazy. Product ≈ 2.2 |
| **LCP element in server-rendered HTML** | Yes, on every page | Home: the `.lane-hero` `<picture>` + H1. Collection: the header board + the first card row (2 images eager, the first `fetchpriority="high"`). Product: gallery image 1 (`…-2`) + H1 + price + Add to bag. Each is preloaded via `imagesrcset` and has no entrance |
| **Hero media** | A still only; no video on any page | Home LCP `…-2`: 480/960 px = 32/84 KB AVIF (44/122 KB WebP); the PDP uses the same file. Lane street ≤ 150 KB phone / ≤ 450 KB desktop, after `load` and skipped under reduced motion and Save-Data |
| **Fonts** | Self-hosted; ≤ 2 files preloaded, from ≤ 2 families | Preload Anek static 600 Latin (18.8 KB, the H1) + Mukta 400 Latin (13.5 KB). Load with `swap`, no preload: Mukta 600 (13.9), the Anek `wdth` kinetic file (49), Courier Prime 400 only (11.2; drop 700), and the "लोकल" subset (2.7). Total ≈ 109 KB, against 114 KB + 726 KB that the default Google CSS pulls, because its Devanagari file loads on any page that shows "Choose लोकल". Fallback metrics (`size-adjust`, `ascent-override`) so the H1's font swap does not move the photo |
| **First-view phone weight (home)** | ≤ 350 KB | HTML + inline critical CSS ≤ 30, CSS ≤ 15, JS ≤ 75, preloaded fonts 32, LCP image 84 → ≈ 240 KB |
| **Whole page, fully scrolled** | Phone ≤ 1.8 MB; desktop ≤ 3.5 MB | Lazy `srcset` (360/480/960) with real `sizes` on every rail |
| **TBT** | ≤ 150 ms (4× CPU) | Below-the-fold sections mount in idle slices (`scheduler.yield()` / `requestIdleCallback`), one `ScrollTrigger.refresh()` after fonts, no layout reads in scroll handlers |
| **CLS** | ≤ .05 (the gate allows .1) | Runway heights in CSS at first paint; width and height on every image; reserved origin lines; no heights set by JS |
| **Smoothness** | Phone ≤ 10 % of frames over 50 ms (4× CPU); owner's screens ≤ 5 % over 1.45 × the display frame | Probe: 0 % over 50 ms at 60 fps, ≤ 2.0 % at 30 fps; 0.9–2.3 % over 1.45 × the display frame |
| **3D scene** | ≤ 9 layers; ground texture ≤ 9 MP phone / ≤ 14 MP desktop | Probe: 9 layers; 8.6 / 13.2 MP |
| **Third parties** | None in the preview | Pitch note: the live store loads ≈ 2 MB of third parties (pickrr 967 KB, GTM 511, Judge.me 233, Facebook 215, `live-summary.md`). The Shopify port must defer them, or the score falls back toward 52 |

### 4.13 Media

| Item | Source | Cost |
|---|---|---|
| Hero `…el-005-058-2` at 480/960 (AVIF + WebP) | Own photo; a build step with sharp | Free |
| Street photos (phone 9 at 360 px, desktop 19 at 480 px), art-form pieces (6), category photos (6), material swatches (7 crops) | Own catalogue (`source/assets/web/products/`), bright and clean, recorded in `lib/curation.js` | Free |
| Six karigar photos at 480/720 | `source/assets/web/brand/karigar-*.webp`, already fetched at 1080 px (one is 988 px). §1.5's upscale option is no longer needed | Free |
| Fonts | Self-hosted subsets (§4.12) | Free |
| Optional: a clean cut-out of the closed box `…-3` for §4.7 | Nano Banana Pro, 1 edit; needs the owner's OK and a quote first | Not needed: fix round 2 made the cut-out locally with `engine/tools/cutout.js` (background removal only), and the box no longer uses multiply |
| Video | None. No brand footage exists and no paid media is planned; the lane is built from the store's photos | — |
| **Phase-2 upsell** | A WebGL lane (real depth, light and depth of field along the street), and filmed 6 s loops inside the six workshops for the shutters (the brand's own footage, poster first) | Quote separately |

### 4.14 Open risks

| Risk | What settles it | Fallback |
|---|---|---|
| The probe ran in headless Chrome. A real mid-range Android (and an iPhone) may raster the tilted ground more slowly | Before the pitch: the built page on one real Android (or a cloud device) plus an iPhone, with the §4.11 frame checks | In order: phone street to 6 photos → split the ground into one leaf per row → boards rotate only, no `wdth` steps |
| Safari with `preserve-3d` inside a sticky stage with `overflow: clip` (Safari has flattened 3D under `overflow` before) | Check on a real iPhone at the first build | Move `overflow: clip` from the stage to the runway |
| The 2 MB data bundle | The trim and prerender plugins (§4.12) | No Lighthouse run means anything until this is fixed |
| The tap moment (§4.6) and the bag (§4.8) are invisible to `motion-parity.js` | The critic's tap check (§4.11) | — |
| Small deviations from §1–2 and the brief: boards at the named weight 700 unless pinned to 750; boards pass under the camera, not overhead; the hero is sticky from scroll 0 | Accepted with the owner's approval, 2026-11-23 | Each is a one-line change |

---

## 5. Pages

Routes are in `../client.json`. Every must-have row of `CRO-SPEC.md` §4 has a section here (its ID is in the **Carries** column); `CRO-SPEC.md` §5 holds the first phone screen of each page.

**Data rules (all pages)**
- **In-stock products only** (`products.json` → `available`). Counts are in-stock products of the collection, computed in `lib/data.js`, the same rule everywhere.
- **Card ("stall card")**: square image on jute (white-ground photos multiplied so the white disappears), a second image on hover; **stall tag** in kraft and Courier Prime: the karigar if the product sits in a karigar collection ("AZAAD JI · SHEESHAM"), else the art type from the collection filter ("HAND-ETCHED · BRASS"), else the material; short name (title up to the first "("); spec line from the description's MATERIAL / Capacity lines ("Sheesham · 9 compartments · 50 ml each"); price `price_min` as "₹999"; review count **only where the crawl shows one** (spice boxes: 67, 38, 32, 3, 2, 1, 1); "+ Add" (cyan, 44 px) opens the bag drawer; the whole card links to the product. No MRP, no % off (owner decision 3a: hidden until the client confirms it). No "bestseller" badge (the rail title carries the store's own label).
- **Images:** a clean image per product (skip the "LUXURY"-stamped and dark-ground shots; the builder records the chosen index in `lib/curation.js`, the critic checks it).
- **WhatsApp** (+91 9599198374, prefilled "Hi ExclusiveLane, I have a question about …") lives in the header, inside the sticky bars and on the PDP help line: **never a floating bubble**.

### Shell (every page)
| Section | Content (source file) | Carries |
|---|---|---|
| Announcement bar | One static line: "Free shipping on prepaid orders · COD shipping flat ₹49" (`pages__shipping-returns.md`, `pages__faqs.md`); a › tap shows "Return or replacement if damaged, wrong or different" (`policies__refund-policy.md`) then "WhatsApp +91 9599198374". 36 px, jute, mono 14 px. No auto-rotation | S1 |
| Header | Real logo (80 × 60). Menu (7): Dining · Lighting · Decor · Garden · Gifting · Karigars · Art forms → `all-kitchen-dining`, `all-lighting`, `all-decor`, `all-garden`, `gifting`, `artisan`, `art-forms` (`navigation.json`), mega menu / phone drawer with in-stock counts (Dining 401, Lighting 143, Decor 191, Garden 70, Gifting 67; karigars and art forms with their counts). Icons: search, WhatsApp, account (toast), bag with live count. Phone: ☰ · logo · search · WhatsApp · bag. Hides on scroll down, returns on scroll up. No seasonal stores | S2, S5 |
| Search | Overlay over in-stock titles (`products.json`), suggestions: Spice boxes · Warli · Table lamps · Brass | S4 |
| Bag drawer | Restyled `lib/bag.js`: header "Your bag" on a kraft tag; line items with stall tag, quantity, remove; "Gift wrapping ₹30" checkbox (`home.md` cart drawer); subtotal; policy line; payment line (the live drawer's "COD charges and discount will be calculated at checkout." is dropped until client Q3 confirms the prepaid discount: CRO-SPEC S3); Checkout → "not in this preview" toast. Dashed cyan lane line along its edge (§4.8) | S3 |
| Sticky phone bars | Home: [WhatsApp] "Shop spice boxes · from ₹999" [bag] once the hero CTA leaves. Collection: "Filter & sort (20)" + bag. Product: "₹999 · Add to bag" + "Buy now" once the main button leaves. Hidden over the footer and while a sheet is open. Nothing floats over them | S7 |
| Footer | Shop (Dining, Lighting, Decor, Garden, Gifting, Best-Sellers) · Help (Track Order, Shipping & Returns, FAQs, Bulk Orders, Contact Us) · About (About us, Artisan stories, Reviews) (`navigation.json`); contact: WhatsApp +91 9599198374, care@exclusivelane.com, "Monday to Friday: 10:00AM - 6:00PM", "742, Udyog Vihar, Phase-5, Gurugram 122002" (`pages__contact-us.md`); payment marks Visa · Mastercard · Amex · UPI · Net banking · COD (`pages__shipping-returns.md`, `pages__faqs.md`); Instagram, Facebook, Twitter, Pinterest; "Open questions for ExclusiveLane" block (§6); "Concept preview" line | S5, S6 |
| Head + links | Per-page `<title>`, meta description, one visible H1, OG image (S8, CRO-SPEC); every link outside the three built pages carries a small "↗ live site" mark and a toast (S10); `data-track` names from `MEASUREMENT.md` (S9) | S8, S9, S10 |

### Home
| # | Section | Content (source file) | Layout (phone → desktop) | Motion | Carries |
|---|---|---|---|---|---|
| 1 | Announcement, header | Shell | — | — | S1, S2 |
| 2 | **Hero: Into the Lane** | Eyebrow (mono) "Handcrafted In India · Founded in 2012" (`home.md`). H1 "We bring India's craft lanes to your home." (concept copy on the brand's "lanes of culture and tradition", `home.md`; decision 2). Sub "Spice boxes, lamps, Warli pots and dinner sets, handcrafted and hand-painted with artisans across India." (concept copy on "uniquely handcrafted and hand-painted products", `home.md`, and "across India", `pages__about-us.md`). Primary "Shop spice boxes · from ₹999" → collection; secondary "Shop by karigar or art form" → #lanes. Proof "67 reviews on this spice box · first in our Best-Sellers · from 1342 reviews" (`collections__spice-boxes.md`, `collections.json` `best-sellers` position 1 of 95, `pages__reviews.md`; fact correction 2026-11-23: no source calls it "our best-selling spice box"). Stage: `…el-005-058-2.webp` with stall tag "Spice Box With Spoon In Sheesham Wood · ₹999 · 67 reviews · + Add" | Phone: copy block, trust strip (#3), then the stage from ≈ 515 px (its top ≈ 330 px and the stall tag inside the first screen). Desktop: copy + trust strip in the left 5 columns, the stall in the right 7 | §4.2 opening, §4.1 signature | H1 |
| 3 | Trust strip, "milestones" | Free shipping on prepaid orders · COD shipping flat ₹49 · Return or replacement if damaged, wrong or different · Cards, UPI, net banking, COD (`pages__shipping-returns.md`, `pages__faqs.md`, `policies__refund-policy.md`) | Rendered inside the hero under the CTAs: phone 2 × 2 in the first screen, desktop one row; mono 14 px with short dashed cyan separators | — | H2 |
| 4 | **Pick a lane** | The lane's end frame. Six category stalls from the live home circles with in-stock counts: Spice Boxes 20 · Jars & Containers 39 · Coffee Mugs 74 · Table Lamps 52 · Pendant Lamps 27 · Dinner Sets 5 (`home.md`, `collections.json`), each a deep link; text row: Dining 401 · Lighting 143 · Decor 191 · Garden 70 · Best-Sellers 95 | Phone 2 × 3, desktop 3 × 2 + link row | End of §4.1, then static | H3 |
| 5 | Best-Sellers | The store's own label and collection (`best-sellers`, 95 in stock), live order first: Spice Box With Spoon In Sheesham Wood (67 reviews), Gayatri Mantra Terracotta Wall Hanging (8), 8 Terracotta Warli Handpainted Pots With Sheesham Wood Frame (9), 35.6 cm Pyramid Table Lamp (36), 'Old Martaban' jar set (`home.md`), then in-stock members; "Shop all 95 →" | Snap rail: 1.6 cards per view phone, 4 desktop | Quiet reveal | H4 |
| 6 | **KITCHEN** lane | Signboard KITCHEN on haldi. Line verbatim: "Add rich vibes of traditional flavours to your cooking space and make your spice storage organized and aesthetic." (`collections.json` `spice-boxes`). Rail of 8 spice boxes (EL-005-058, 'Twelve Blends' 38, Hand Engraved Rectangular 32, Hand Engraved Square, 'Mandala-Etched' brass 3, 'Indigo Baagh', 'The Dancing Peacock', 'Floral Hand-Etched' steel). "Which box is mine?" teaser chips (6 · 7 · 9 · 12 compartments) deep-link into the collection's filter. "Shop all 20 spice boxes →" | Haldi band, snap rail | §4.3 signboard | H4, H3 |
| 7 | **KARIGARS** lane | Signboard KARIGARS. Six stalls, live order: Suman Ji 41 · Pragati Ji 4 · Geeta Ji 17 · Azaad Ji 5 · Abdul Ji 21 · Anwar Ji 5 (`collections.json`; photos = each collection's image). Line verbatim: "Design & Co-create functional products with craftsmen by fusing multiple art forms & materials for the urban market & consumers." (`home.md`). Names, photos and counts only: no bios, villages or quotes | Phone 2 × 3, desktop 3 × 2 (≈ 420 px tiles at 1440; home fix round 2), equal size | §4.4 Shutters up | H5 |
| 8 | **ART FORMS** lane | Signboard ART FORMS on mitti. Index: Warli Art 51 · "North Sahyadri Range in Maharashtra"; Madhubani Art 7 · "Mithila region"; Dhokra Art 7; Pyrography Art 7; Hand-Carved 21; Hand-Etched 28 (`collections.json`). Materials row: Made in Wood 174 · Choose लोकल 36 · Made in Brass 33 · Made in Ceramic 425. Closing line verbatim: "our products are handcrafted by traditional craftsmen in rural India, resulting in unique products that may have slight differences from each other." (`pages__shipping-returns.md`) | Phone rows with inline thumbnails; desktop index left, piece right | §4.5 | H5 |
| 9 | **Where's it from?** (proof) | Large quote: "everyone i've gifted this to has asked where it's from lol. Packaging was sturdy and nothing arrived broken." — Gauri Bansal. "from 1342 reviews". Two more store reviews verbatim: emma "Bought this for my sister's new home and she absolutely loved it"; Shankar Shome "My first order got lost by the courier company. I reached out to the exclusive lane team and they were extremely prompt and helpful. …" (`pages__reviews.md`). Count strip linking to products: Spice Box 67 · 'Twelve Blends' 38 · 35.6 cm Pyramid Table Lamp 36 · Hand Engraved Rectangular 32. No stars, no average, no press (no links) | Neel band; the quote large in display type | Quiet reveal | H6 |
| 10 | **GIFTS** lane | Signboard GIFTS on patta. Tiles: Gifting (67 in stock, `gifting`) · Wedding gifts · Housewarming gifts · Corporate gifting (`pages__wedding-gifts.md`, `pages__housewarming-gifts.md`, `pages__corporate-gifting.md`). Facts: gift wrapping ₹30 in the bag (`home.md`); "For gift cards please email us at care@exclusivelane.com" (`pages__gift-cards.md`); bulk "minimum cart value of Rs.25000", GST invoice (`pages__b2borders.md`); no discount percentage (Bulk Orders says 33 %, Corporate Gifting 38 % for the same order: client question 21). No coupon codes | Phone 2 × 2 tiles + fact lines; desktop 4 tiles | §4.3 signboard | H7 |
| 11 | Our story | "Founded in 2012, with a vision to promote crafts globally & help small artisans earn a living." · "Our vision is to create a global brand from India which is synonymous with craft." (`home.md`); co-founders Kaushal and Dhruv by name (`pages__about-us.md`; no photos in source, so none shown); link to Artisan Stories. Ask beside it: "Shop the Best-Sellers" | Two columns desktop, stacked phone | `wordRise` on the first line | H8 |
| 12 | FAQ | 6 questions, verbatim answers: free shipping on prepaid (`pages__shipping-returns.md`); COD and its ₹49 (`pages__faqs.md`); damaged / wrong / different + reverse pickup (`policies__refund-policy.md`, `pages__shipping-returns.md`); how long delivery takes → `[needs client input]` (the one placeholder); bulk and GST invoice (`pages__b2borders.md`); why pieces vary (handmade line) | Accordion | — | H9 |
| 13 | New on the lane (capture) | One labelled Email field, neutral line "Leave your email for news from ExclusiveLane." (no source states what the emails carry; no WhatsApp sign-up exists), placeholder `[needs client input]` for what the emails carry and the consent wording; honest success message (fact correction, round 1) | One row | — | H10 |
| 14 | **End of the lane** (close) | The dashed line ends at "Shop spice boxes · from ₹999" + "Shop Best-Sellers"; "from 1342 reviews" and the trust line beside it | Full-width jute band | The lane line completes on entry | H11 |
| 15 | Footer | Shell | — | — | S5, S6 |

### Collection (`spice-boxes`)
| # | Section | Content (source file) | Layout (phone → desktop) | Motion | Carries |
|---|---|---|---|---|---|
| 1 | Announcement, header | Shell | — | — | S1, S2 |
| 2 | Breadcrumb | Home / Spice Boxes | One line | — | — |
| 3 | Signboard header | H1 "Spice Boxes" as a haldi signboard; "20 boxes · ₹999–₹3,499" (computed, `products.json`); line verbatim, cut at the clause: "Add rich vibes of traditional flavours to your cooking space and make your spice storage organized and aesthetic." (`collections.json`) | ≤ 170 px on phone | §4.3: the board narrows and docks as the sticky title | C1 |
| 4 | **Which box is mine?** | Chip rail (sticky under the header; as built: on phones it sticks while a filter is on and steps away after the grid, wide screens dock as the slim bar of §4.3): **How many spices?** 6 (1) · 7 (9) · 9 (5) · 12 (3); **Material** Sheesham · Brass · Mango · Acacia · Teak · Beech · Steel (a box counts under every material its MATERIAL line names; swatches cropped from the boxes' own photos); **Budget** ₹999–1,499 (5) · ₹1,500–2,499 (7) · ₹2,500+ (8). "Filter & sort" sheet adds Art type (Hand-Carved, Hand-Etched, Hand-Engraved, Hand-Enameled, Pyrography, from the live filter) and Sort (Featured · Best selling · Price low–high · Price high–low · Newest); counts on every chip, clear-all, no empty states | Phone: one scroll-snap chip rail + Filter button; desktop: three chip groups in a row | §4.6 hero moment | C2, C6 |
| 5 | Trust line | Free shipping on prepaid orders · COD ₹49 · Return or replacement if damaged, wrong or different | One line under the rail | — | C5 |
| 6 | Grid | 20 stall cards (data rules above); the two listings sharing SKU EL-005-199_IC show no compartment count (§6) | 2 columns phone, 4 desktop; dashed lane line in the gutter | §4.6 quiet layer | C3, C4 |
| 7 | Side by side | Compare table for 6 boxes: Spice Box With Spoon (₹999, sheesham, 9 × 50 ml, 20.3 × 20.3 × 5.1 cm, 67 reviews) · 'Twelve Blends' (₹1,399, sheesham, 12 × 45 ml, 25.1 × 19.6 × 5.3 cm, 38) · Hand Engraved Rectangular (₹1,499, sheesham, 12 × 90 ml, 26.4 × 20.3 × 6.4 cm, 32) · Hand Engraved Square (₹999, sheesham, 9 × 80 ml, 20.3 × 20.3 × 6.4 cm) · 'Mandala-Etched' (₹3,499, brass, 7 × 100 ml, 20.7 × 20.7 × 6.7 cm, 3) · 'Floral Hand-Etched' (₹1,739, stainless steel, 7 × 100 ml, 20.5 × 20.5 × 10.4 cm) (`products.json` descriptions); "+ Add" under each column | Desktop table; phone: swipe columns with a fixed row-label column | Quiet reveal | C6 |
| 8 | Spice box FAQ | The collection's 3 questions, answers trimmed to verbatim sentences (what goes in; cleaning wood "by wiping it with the help of a dry clean cloth"; storing) (`collections__spice-boxes.md`) | Accordion | — | (SEO, care) |
| 9 | Next lane | Jars & Containers 39 · Oil Bottles 4 · Kitchen Storage 96 (in stock), "Back to all lanes" | Signboard row | §4.3 | C8 |
| 10 | Recently viewed | Session rail, hidden when empty | Snap rail | — | C9 |
| 11 | Footer | Shell | — | — | S5, S6 |
| — | Bundles | **Dropped:** no spice-box bundle or combo exists in `collections.json`; gift wrapping ₹30 in the bag is the offer shown. Client question 19 | — | — | C7 |

### Product (`sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058`)
| # | Section | Content (source file) | Layout (phone → desktop) | Motion | Carries |
|---|---|---|---|---|---|
| 1 | Announcement, header | Shell | — | — | S1, S2 |
| 2 | Breadcrumb | Home / Spice Boxes / Spice Box With Spoon In Sheesham Wood (truncated) | One line, 28 px | — | P1 |
| 3 | **Gallery + buy block** | Gallery: all 8 photos, order 2 · 4 · 7 · 1 · 3 · 5 · 6 · 8 (`assets/web/products/…el-005-058-*.webp`), dots + "1/8", tap to zoom; stall tag on the image: "In Azaad Ji's collection · Sheesham wood · Handcrafted · Made in India" (`collections.json` `azaad-ji`, spec block); under the dots the verbatim handmade line. Buy block: H1 "Spice Box With Spoon In Sheesham Wood", SKU EL-005-058; "67 reviews · 34 five-star, 33 four-star" → reviews; "₹999" + "Inclusive of all taxes" (no MRP, no % off: owner decision 3a; no coupon box); quantity stepper + "Add to bag · ₹999" (cyan); "Buy now" (outline, toast); policy line "Free shipping on prepaid orders · COD shipping flat ₹49 · Return or replacement if damaged, wrong or different from the image"; delivery row "Delivery time `[needs client input]`" with a pincode field that shows the same note; payment marks; help line "Questions? WhatsApp +91 9599198374" + "For bulk orders: WhatsApp +91 9599198374" (`products__…el-005-058.md`); share | Phone: gallery ≈ 330 px, then the block (first-screen plan in `CRO-SPEC.md` §5). Desktop: sticky two-column gallery left, block right | Card → gallery View Transition only | P1–P12, P19 |
| 4 | Highlights (open, not collapsed) | Sheesham wood · Glass lid ("attached glass lid for easy viewing") · 9 compartments, 50 ml each · 20.3 × 20.3 × 5.1 cm (8 × 8 × 2 in) · 721 g · 1 box, 1 spoon (`products.json`, product page specs) | 2 × 3 icon chips phone, one row desktop | Quiet reveal | P13 |
| 5 | **Hand-made for home-made** | Verbatim: "finished to detail by hand, maintaining the natural feel and brown colour of the wood" · "This simple, ethnic hand-made for home-made spice box also doubles up as the perfect gift for mothers and grandmothers and all of your cooking-loving loved ones." (description, mojibake cleaned); Azaad Ji's collection photo; `…-3.webp` (closed box) travelling to `…-2.webp` (styled) | Pinned panel ≤ 1 screen | §4.7 hero moment | Made-by add-on |
| 6 | Details | Accordions, **Specifications open by default**: Specifications (SKU, art type, material, dimensions in inches and cm, colour, weight, capacity, package content, country of origin, "Marketed By: Etail Marketing Pvt Ltd …"), Description (cleaned verbatim), Care ("the brown colour visible is actually the natural colour of the wood" … "wiping it with the help of a dry clean cloth", `collections__spice-boxes.md`), Shipping & returns (verbatim lines + one line "Delivery time and return window: `[needs client input]`") | Accordions | — | P14 |
| 7 | Reviews | "67 reviews", bars 5★ 34 (51 %) · 4★ 33 (49 %) · 3–1★ 0; quotes verbatim: Preeti Singh, Aisha Khan, Riya Singh ("I bought this spice box as a gift for my mother…"), Rishi Sharma (including "I wish there were more of them"); "Write a review" → toast. Not quoted: Blessy (a GrabOn coupon mention). No photos (none in source) · ≥ 768: compact "Add to bag · ₹999" beside "Write a review" (`pdp_reviews_add_to_bag`) | Summary left, quotes right on desktop; stacked phone | Quiet reveal | P15 |
| 8 | FAQ | Size? (8 × 8 × 2 in / 20.3 × 20.3 × 5.1 cm) · How much does each compartment hold? ("Volume of each container -50 ML", image 7) · Which wood? (spec "Sheesham Wood") · How do I clean it? (wood line) · Does it come in a gift box? `[needs client input]` · Shipping, COD, returns (verbatim) · ≥ 768: compact "Add to bag · ₹999" in the heading column (`pdp_faq_add_to_bag`) | Accordion | — | P16 |
| 9 | Next on the shelf | 'Twelve Blends' (38 reviews), Hand Engraved Rectangular (32), Hand Engraved Square (₹999), Spice Box With Container & Spoon (2), then in-stock Jars & Containers and Oil Bottles; quick add | Snap rail | — | P17 |
| 10 | Recently viewed | Session rail | Snap rail | — | P19 |
| 11 | Sticky buy bar | "₹999 · Add to bag" + "Buy now"; appears when the main button leaves, steps aside while it is on screen; WhatsApp stays in the header | Phone only | Slides up `--t-fast` | P18 |
| 12 | Footer | Shell | — | — | S5, S6 |

**Category add-ons (handcrafted homeware):** material and finish → highlights + Details; size, capacity, contents → highlights (open) + compare table; care → Details (wood line; per-product care where the description has it, e.g. 'Twin Tones', 'Golden Flower', 'Indigo Baagh'); handmade variation → under the gallery dots and in the art-forms lane; made by → stall tag + §4.7; gifting → FAQ, bag gift wrap, Gifts lane; returns rule beside the button → policy line; bulk → PDP help line + Gifts lane. Detail per row in `CRO-SPEC.md` §4.

---

## 6. Facts and gaps

**Rules.** Use only `source/` facts. Unknowns are visible placeholders such as `[needs client input]`, at most one per component above the footer; the full list sits once in the footer's "Open questions" block. Where the live site contradicts itself (`source/missing.md` → conflict table), never pick a side.

**Verified outside the crawl (2026-11-21)**
- **Karigar photos.** The six karigar collection images (URLs in `collections.json` → `image`) show each maker at work (§1.1, evidence 6). **Fetched 2026-11-21** at 1080 × 1080 (Geeta Ji 988 × 1080) into `source/assets/web/brand/karigar-<handle>.webp`; no paid media needed.
- **Logo.** The CDN original of `logo-1` is 80 × 60 px; no larger file exists on the store.
- **Fonts.** Anek Devanagari (wdth 75–125, wght 100–800; Devanagari + Latin), Mukta and Courier Prime confirmed on the Google Fonts CSS API.

**Data notes from this run**
- Two listings share SKU EL-005-199_IC ("Spice Box With Floral Burnt Design In Sheeham Wood", "Sheesham Wood Spice Box With Floral Work"), and the shared description says both "9 interior chambers" and "4 chambered container": no compartment count on their cards; client question 17.
- The live material filter (Sheesham 11, Brass 3, Mango 1, Stainless Steel 1, Teak 1) covers 17 of 20 boxes; the preview computes material chips from each MATERIAL line, so its counts differ from the live filter.
- Some spice boxes carry their own care text ('Twin Tones'; 'Golden Flower', including "Salt is a big No in Brass spice box"; 'Indigo Baagh'); EL-005-058 has none, so it uses the collection's wood line.
- "Comes in a Premium Box — A thoughtful gift for every celebration" is image 2 of **EL-005-153** (Spice Box With Container & Spoon), not of EL-005-058. EL-005-058's image 1 shows an illustrated box but makes no claim: its gift box stays `[needs client input]`.
- Several first images carry a "LUXURY" stamp (e.g. 'Floral-Etched' brass, 'The Dancing Peacock', the circular floral box); several catalogue photos have dark grounds (yellow and blue Warli matkis, the Pyramid lamp): neither appears in the hero, the lane or the first card row.
- One EL-005-058 review (Blessy) mentions a GrabOn coupon: not quoted. The "Gifts for Homemakers" collection exists but is not used as a label.

**The site must NOT say**
- An artisan count or a years figure as fact (100+ vs 120+; 2012 vs "seven years"; "12 lakh" vs "10 lakh" customers). "Founded in 2012" is the only such number used.
- "FREE RETURNS", "Ships in 24 Hours", any delivery days or return window, "Handpicked. 100% Natural.", "luxury" or "best you can get" superlatives.
- Any karigar biography, village, quote, or "made by" beyond collection membership ("In Azaad Ji's collection").
- Any history, place or technique for an art form beyond the collections' own lines (only Warli and Madhubani origins are stated).
- A store-wide average rating, stars without a count, a review on a product it doesn't describe, Shark Tank, press names without links, Diwali codes, HELLO/CART codes or "Extra 3% Off on Prepaid Orders" until confirmed.
- New Devanagari beyond the brand's own "Choose लोकल".

**Open client questions** (from `source/missing.md` Hand notes and Audit additions, plus this run)
1. Which artisan count and years figure is current (100+ / 120+; 2012 / "seven years")? "12 lakh" or "10 lakh" customers?
2. Delivery promise (3–5 or 7–10 business days) and return window (5 days or 72 hours)? Cancellation rule?
3. Which offers and coupon codes are live after Diwali (ELDW, HELLO, CART codes, "Extra 3% Off on Prepaid Orders")?
4. Short stories, villages and crafts for each karigar on the home page, with consent to name them.
5. May the site mention Shark Tank India?
6. Is +91 9599198374 the WhatsApp number to use (the FAQ shows +91 8800905536)?
7. Is the MRP a real former price (1,440 of 1,444 products show one)?
8. EL-005-058's wood: "Sheesham Wood" (spec) or "sheesham beach wood" (description, FAQ)?
9. Care instructions per material (wood, brass, steel, ceramic, terracotta).
10. Does EL-005-058 ship in the illustrated box in its photos? Is gift wrap (₹30) available on every product?
11. Judge.me review export with photos and product mapping; may we show an average (the markup carries 4.51 for EL-005-058)?
12. Press links and dates (YourStory, NextBigWhat).
13. Can the store expose a pincode delivery estimate (Shiprocket is installed)?
14. Do Shopify Analytics sessions and conversions still record with the speed-score app's stubs?
15. **New:** the logo as a vector (SVG) or a ≥ 600 px file.
16. **New:** does a karigar collection mean that karigar made the piece (EL-005-058 sits in "Azaad Ji")?
17. **New:** SKU EL-005-199_IC is listed twice; how many compartments does it have (9 or 4)? Merge the listings?
18. **New:** consent wording for the email / WhatsApp capture.
19. **New:** any spice-box combo or bundle to offer?
20. **New:** photos of the co-founders (Kaushal, Dhruv) for the story band, if wanted.

---

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/`. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, each with a `Shopify port:` comment naming its Liquid file.

**Store shell from the starter:** `lib/bag.js` (mock bag drawer), `lib/track.js` (`data-track` → `dataLayer`), `lib/sticky-bar.js`, `[data-add]` buttons. Restyle them; do not rebuild them.

| Area | Sections (suggested names) |
|---|---|
| Shell | `announcement`, `header` (+ mega menu, drawer, search overlay), `footer`; components `lib/components/stall-card.js`, `trust-strip.js`, `signboard.js` |
| Home | `hero-lane` (+ brand-only `lib/lane.js` for the 3D plane), `pick-a-lane`, `best-sellers`, `kitchen-lane`, `karigars` (shutters), `art-forms`, `proof`, `gifts`, `story`, `faq`, `capture`, `lane-end` |
| Collection | `coll-header`, `box-chooser` (+ filter sheet), `coll-grid`, `compare`, `coll-faq`, `next-lane`, `recently-viewed` |
| Product | `pdp-main`, `pdp-highlights`, `pdp-hand-to-home`, `pdp-details`, `pdp-reviews`, `pdp-faq`, `pdp-shelf`, `recently-viewed`, `pdp-bar` |

- **Data:** products and collections through `src/lib/data.js` (in-stock filter, counts); brand facts and policy lines in `src/lib/brand.js`, each with its `source/` file in a comment; lists and per-box chooser attributes (material, compartments, ml, dimensions, chosen image index) in `src/lib/curation.js`, each with the description line it comes from.
- **Images:** copy only used files from `source/assets/web/` to `preview/public/img/`; `srcset` 480 / 960 / 1500; the hero stall image preloaded with `fetchpriority="high"` and in the HTML-rendered part of the page; lane stalls ≤ 480 px and loaded on idle after LCP; karigar photos fetched first (§6).
- **Shopify port:** the lane is a section with a collection-list setting (stalls) and block settings (signboards); stall tags come from karigar-collection membership (or a `custom.made_by` metafield once the client answers question 16).
- No new npm dependencies (GSAP Flip ships inside `gsap`).

**Targets:**
- Design rubric ≥ 32/40; CRO checklist ≥ 17/20 with every ★ item met; mobile parity gate PASS.
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95 (live: 52 / 60 / 61).
- No horizontal overflow at 390 px; tap targets ≥ 44 px; no text under 14 px; check 390 × 664, 360 × 640, 1440 × 760, 1366 × 768.
- Works in Safari, Chrome and Firefox.
