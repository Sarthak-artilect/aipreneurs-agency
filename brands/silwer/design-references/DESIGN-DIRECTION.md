# Silwer — Design Direction: **Part by Part**

> Status: **approved**, 2026-11-21 (owner: Sarthak). Locked. Every agent building this site reads this file first.
> Facts come only from `../source/`. Owner rules and claims: `OWNER-BRIEF.md`. Research: `../research/footwear-walking-references.md` (patterns cited as R1–R19 from its synthesis table). Audit: `../audit/report/` (issues cited as H-, C-, P-, S-). Conversion spec: `CRO-SPEC.md` (§4 must-haves, §5 first phone screens). Quality bar: `library/benchmarks/kk/`.
> §1 holds three full concepts so the owner can pick any of them; §2–§7 are drafted for the recommended one (A). §3 and §4 were completed by `revamp-motion-director` (2026-11-21).
>
> **Owner decisions (2026-11-21)**
> 1. Concept: **A Part by Part**. B and C stay in §1 as the rejected options.
> 2. Home H1: **"For the Seasoned."**, verbatim.
> 3. FIRST500: **left out of the preview entirely** until the client gives its terms. This overrides every FIRST500 line below (home section 4's "New here? FIRST500" line, the promise sheet, the bag): drop them. The offer stays recorded as a fact in `CRO-SPEC.md` §1 and as a client question.
> 4. Build: run locally (not the cloud).

---

## 1. Concept

### 1.1 The hinge: what Silwer already says about itself

Silwer never sells softness. It sells **decisions you can count**: every part of the shoe is named, measured and justified, and the brand says so in its own words.

| # | Evidence (verbatim) | Source |
|---|---|---|
| 1 | **"Made to last, part by part. Seven parts, each made in a material we chose over a cheaper one. This is where the price of your pair goes. Tap a tile to look closer"** | `content/products__silwer-active-ink-blue.md` |
| 2 | "Every part, chosen on purpose. The exact toe spring angle. A sole firm enough to keep you steady and soft enough for cushioning. A wide toe box…" (Our Story, chapter 03) | `content/pages__our-story.md` |
| 3 | Every part has a number: stack 25 mm · drop 5 mm · ground contact 85 % · toe spring 18 mm · heel spring 12 mm · collar 60 mm · 310 g (Active); 4 mm · 90 % · 15 mm · 10 mm · 240 g (Ease) | `content/products__silwer-active-ink-blue.md`, `products__silwer-ease-castle-grey.md` |
| 4 | **The brand already photographs its shoes taken apart**: an exploded view of upper, insole, midsole and outsole exists for all five products | `assets/web/products/silwer-active-ink-blue-8.webp`, `-ice-blue-8`, `-lime-white-8`, `silwer-ease-castle-grey-11.webp`, `-kohl-black-11` |
| 5 | Body Science pairs every change in the ageing foot with a part: fat pad → midsole, width → toe box, arch → footbed, stride → rocker sole, balance → heel counter, each as a "Silwer Response" | `content/pages__bodyscience.md` |
| 6 | "Make functional look fantastic." (Our Story, chapter 05) against "hospital aesthetics or in-trend options designed for twenty-year-old bodies" | `content/pages__our-story.md` |
| 7 | "Precision Rocker Geometry: A calibrated toe spring and heel bevel work together to smoothly roll your foot forward without destabilizing you." · "Slowing down isn't part of the plan." | `content/products__silwer-active-ink-blue.md` |
| 8 | Two series on two grounds: Active on sage (sampled `#c4d3ca`), Ease on orange (`#d85630`–`#ec5624`); lime S mark | `contact-sheet.jpg`, `assets/originals/brand/logo-1.svg` |
| 9 | "After 18 months and 8 versions" · testers' complaints fixed part by part ("Told them the toe box felt tight… the next one they sent me had more room") | `content/pages__our-story.md`, `content/home.md` |

### 1.2 Three concepts

| | **A. Part by Part** ★ recommended | **B. Drawn to Measure** | **C. Roll Forward** |
|---|---|---|---|
| **One line** | Silwer shows you what you are paying for: scroll takes the shoe apart, every part lands with its material and its number, and the pair closes up again at its price. | Every Silwer starts as a measured drawing; scroll develops it into the shoe you would want to be seen in: functional becomes fantastic. | Scrolling is walking: the shoe rolls heel to toe on its rocker, and each phase of the step shows the part doing the work. |
| **Hinge** | "Made to last, part by part… This is where the price of your pair goes." + exploded-view photos of all 5 products + the numbers per part (evidence 1–5) | "Make functional look fantastic." + the market it rejects + testers on looks ("doesn't look like a typical functional shoe") + the brand's own line icons (evidence 3, 6) | "Precision Rocker Geometry… roll your foot forward" + toe/heel spring numbers + "Slowing down isn't part of the plan." (evidence 3, 7) |
| **Signature scroll moment** | **The Teardown.** The big assembled Active on its sage panel lifts apart into four layers spread over the whole screen (upper, insole, midsole, outsole), each landing with its name, material and number; the headline slices into strips and parts with them; the stack closes again into a buy card at ₹5,499 | **The Develop.** A measured line drawing of the Active on cream paper (dimension lines for stack, drop, toe spring, heel spring, collar) develops heel-to-toe into the colour photograph; the paper floods to sage behind the front; the dimensions detach and dock as a spec rail; "Functional." re-sets as "Fantastic." | **The Step.** A full-width side-profile Active rocks on a ground line: heel strike (heel spring 12 mm, heel counter), midstance (a lime contact bar fills to 85 %, stack 25 mm, drop 5 mm), toe-off (toe spring 18 mm); the ground line runs under it with distance ticks; the headline steps forward word by word |
| **Phone version (390 first)** | The layers separate **vertically**, the phone's own axis: the sage panel grows from 300 px to the full stage, upper rises to the top, outsole drops to the bottom, labels alternate left/right at ≥ 17 px; the buy pair stays docked at the bottom; scrub 130 svh | The drawing fills the width in the upper half; the develop front travels heel→toe as you scroll 120 svh; dimensions dock under the shoe as a 2 × 2 spec grid; same end frame (photo + price) | The shoe fills the width in the upper half, the ground line runs edge to edge; three phases of ~45 svh each; captions in the lower half; same rotation and contact bar |
| **Home** | Chapters are parts: the Teardown → Choose Active or Ease → "The Silwer Lining": five body changes, each answered by the part (from the teardown) → Version 8 tester notes pinned to the parts they fixed → proof → FAQ → close | Alternates drawn chapters (Body Science, specs, comparison as measured drawings) with photographed chapters (the men on balconies, cafés, courts: `brand/home-image-1…4`) | Chapters are the phases of a step: Land · Roll · Push off, each with its part, number and one sourced body fact; then "the miles ahead" lifestyle chapter |
| **Catalogue** | **Side by Side**: Active and Ease stacks lift apart in parallel as the compare rows scroll; ends on "Shop Active · ₹5,499 / Shop Ease · ₹4,299" | Cards are photographs; the compare is two measured drawings with their numbers, buy button under each | Cards rock heel→toe once on hover / in view; the compare reads how each rolls (toe spring 18 vs 15 mm, drop 5 vs 4 mm) |
| **Product** | **Measured** (dimension lines drawn on the side profile as spec rows scroll) + the seven tiles become "tap a part": the tapped part lifts out of the exploded Ink Blue | "Show the measurements" toggle over the gallery; specs drawn onto the photo | "Watch it roll": a scrub slider the visitor drags rocks the gallery's side view |
| **Palette direction** | Cream and paper bench, char ink, the series grounds (sage, ember) as product surfaces, lime only for the S, buttons and the contact bar | Cream drafting paper, slate dimension lines, lime marks; colour arrives only with the photo | Cream, a char ground line, lime contact bar, sage and ember worlds |
| **Risk** | The four layers come from one composite photo; closed back together they may not form a perfect shoe → fallback below. The research's top pattern is used by others (X-BIONIC, PUMA microsites, both offline): Silwer's twist is the price and the body-to-part mapping | **The first frame is a pale line drawing**: the owner rated a small pale hero 5/10 (PATTERNS §2 rule 9). Needs an accurate traced SVG of the shoe; a weak trace looks like clip-art; a soft develop front reads as a crossfade | The core motion is a ±12° rotation of one photo: it may read small (the brief asks for a large-area transformation) and gimmicky; a rotated photo with a baked floor shadow looks fake; "assists the rolling motion" sits close to a biomechanical claim |
| **Hero image** | `products/silwer-active-ink-blue-8.webp` (exploded view) | `products/silwer-active-ink-blue-4.webp` (side profile on sage) | `products/silwer-active-ink-blue-3.webp` (walking) |

**Frames at 390 × 844, concept by concept** (sketched phone-first, `library/motion/MOBILE-PARITY.md`):

| Frame | A. The Teardown | B. The Develop | C. The Step |
|---|---|---|---|
| Load (after the timed opening) | H1, sub, assembled shoe on a 300 px sage panel, CTA pair, proof | H1, the drawn shoe on cream with five dimensions, CTA pair | H1, shoe on its ground line (heel down), CTA pair |
| 25 % | H1 sliced into 4 strips, sliding up; panel grown to full stage | Front at the heel: heel counter in colour, the rest drawn | Heel strike: tilt back, heel arc 12 mm drawn |
| 60 % | Four layers spread top to bottom, labels on alternating sides, counter 03/04 | Front mid-shoe: paper turns sage behind it, 3 dimensions docked | Midstance: flat, lime contact bar at 85 % |
| 100 % | Layers closed; buy card "₹5,499 · Shop Active" under the shoe | Full photo on sage, "Fantastic.", spec rail, price | Toe-off: tilt forward, toe arc 18 mm; shoe steps into the product rail |

### 1.3 Recommendation: A, Part by Part

1. **It opens on the big colour product and ends on its price.** Bright and product-first from the first frame (PATTERNS §2 rule 9); the buy pair is docked through the whole moment (rule 10). B opens pale; C moves too little.
2. **Every frame is the brand's own photograph.** Exploded views exist for all five pairs, so there is no tracing, no illustration and no paid media; the vertical lift is native to a phone.
3. **It turns the brand's strongest sentence into the store's argument**: "This is where the price of your pair goes." The ₹5,499 question (Neeman's sells at ₹2,499, research UX table) is answered by the parts, and Body Science, specs and price become one story.

| Owner rule (`OWNER-BRIEF.md` §1) | A | B | C |
|---|---|---|---|
| Premium means bright | ✅ sage + cream throughout | ⚠️ pale first frame | ✅ |
| Scroll drives a large-area transformation | ✅ full-stage lift | ✅ full-stage develop | ⚠️ one rotating object |
| Calm until touched | ✅ timed settle, then still | ✅ timed draw, then still | ✅ |
| No plan on paid media | ✅ own photos only | ⚠️ needs an accurate hand-traced SVG | ⚠️ a walking clip would help |
| Store that converts | ✅ ends on price; answers "why ₹5,499" | ✅ ends on price | ✅ |
| Its own mechanism (not KK, Underneat, PureFlow, Born Good, OWN, MidNight) | ✅ lift-apart | ✅ develop | ✅ rocker |
| Same feel on a phone | ✅ vertical is native | ✅ | ✅ |

### 1.4 Part by Part, in full

**Premise.** Silwer is a shoe you can take apart. The store treats every pair as a set of decisions, each with a material and a number, and shows them the way an engineer would: lift the layers, name them, measure them, close them up, and put the price under the closed pair. The visitor drives the teardown; the price is never more than a thumb away.

**Why it fits this brand, from evidence**
- **Catalogue:** two series, five pairs, sizes UK/India 6–11 (`products.json`, `collections.json`: Active 3, Ease 2; Everyday and Arrive 0). The two series differ part by part (lacing vs strap, mesh vs knit, 310 g vs 240 g), so a part-by-part comparison is the honest way to choose (`products__silwer-active-ink-blue.md`, `products__silwer-ease-castle-grey.md`).
- **Imagery:** consistent studio shots on flat sage (Active) and orange (Ease) grounds, plus an exploded view and feature cards per product (`contact-sheet.jpg`; `assets/web/products/*-8.webp`, `*-11.webp`). Real 40+ men in daylight (`brand/home-image-1…4.webp`).
- **Names and language:** "The Silwer Anatomy", "Made to last, part by part.", "Every part, chosen on purpose.", named systems AceFoam™, SwiftLoop™, Step&Go™ (`pages__bodyscience.md`, product content).
- **Brand voice:** "Our feet evolve with time. So should our footwear." (`home.md`) · "We asked for complaints, not compliments, and we got them." (`pages__our-story.md`). Calm, specific, quietly scientific.

**Where the "ahead of the market" feel comes from** (research synthesis, `footwear-walking-references.md`)
| Pattern | How it shows up |
|---|---|
| R1 scroll-driven product transformation (Shupatto, Lightweight, Blunt) | The Teardown (home), Side by Side (collection), tap-a-part (product), built from stills, pinned inside a normal page |
| R2 chaptered science story (/zeroz, Neko) | "The Silwer Lining": five body changes, each answered by a part, sources under every number |
| R3 measurement graphics (Function, Allbirds) | Measured (product): dimension lines drawn where each number is taken |
| R5 kinetic statement type (Blunt, Lightweight) | The H1 slices into strips and parts with the shoe; part names set huge in a wide grotesk; numbers count once |
| R6 series as worlds | Active owns sage, Ease owns ember: grounds, tiles, chooser, cards |
| R8 app-like transitions | Card → product page carries the shoe photo (View Transitions ≤ 400 ms) |
| R10, R11 price in the first screen; compare ends in buy buttons; skip-to-buy | Hero CTAs carry prices and stay docked during the teardown; Side by Side ends on two priced buttons |
| R12 founder reason + trust trio; R14 readable body | Trust strip under the hero; 17–18 px body, 14 px floor |
| Avoided: R15 marquees, R16 WebGL, R17 dark grounds, R18 scroll hijack, R19 condition shopping | — |

**What Part by Part is not.** Not a scheme flip (KK "Two Skies", Underneat "Nine to Nine"): the palette never swaps. Not a widening passage (PureFlow "Wide Open"): nothing widens; the toe box is a part with a number, not a metaphor. Not a wash (Born Good) or a push-in-and-unfold (OWN "Front of Pack") or a window reveal (MidNight Angels). The mechanism is **lift apart along the shoe's own axis, label, close up, price**.

**Compared with the live site, by eye** (`audit/before/*.png`): the live site already has the exploded photo (gallery tile 8) and the seven tiles, but as a static image and a carousel of 11 px labels. Part by Part makes them the signature, sets the numbers large, puts the series colours on the surfaces, and puts name, rating, price, colour and sizes in the first phone screen. The calm, cream, honest tone stays.

**Rejected**
- **B. Drawn to Measure.** The best brand line ("Make functional look fantastic"), but it opens on a pale drawing (owner rule) and depends on a hand-traced SVG that can cheapen the shoe. Kept as the product page's **Measured** moment.
- **C. Roll Forward.** The most physical idea, but one rotating photo is a small transformation and sits close to a biomechanics claim. Its numbers (toe spring, heel spring, contact) live inside the Teardown and Measured.
- Also weighed and dropped: **Version 8** (a v1→v8 card stack: there are no photos of versions 1–7, so seven of eight cards would be invented; kept as the tester-notes chapter), **This Foot** (a foot morphing from 35 to 55: decline-framed, medical-adjacent, and a widening shape too close to PureFlow), **Step In** (zoom through the Ease collar opening: a widening portal, too close to PureFlow, and needs a step-in clip the brand doesn't have).

### 1.5 Paid media (options only; nothing in the plan depends on them)

| Option | Helps | Cost | No-cost fallback (in the plan) |
|---|---|---|---|
| One image edit that renders the exploded Ink Blue fully assembled at the same angle (Nano Banana Pro) | A seamless closed frame for the Teardown | 1–3 generations; quote with the tool's own price check before any spend | The four layers closed with a designed 8–12 px float gap ("floating stack"), checked by eye at 390 and 1440 |
| A short step-in clip (concept C only) | Roll Forward realism | Video generation; quote first | Rotation of a clean cut-out with a drawn shadow |
| Client shoot: the seven parts as a flat-lay | A richer "tap a part" on the product page | Client time, no credits | The seven verbatim tiles + the exploded layers |

---

## 2. Tokens

```css
:root {
  /* Palette: every value sampled from the brand's own files (sample → file), or marked derived */
  --cream:     #fbfaf6; /* page ground: live --background (source/current-tokens.json); og-image-1 left edge #fbf8f0 */
  --paper:     #f3f1eb; /* derived: cream −4 % L; the "bench" behind teardown layers, part tiles, spec rows */
  --stone:     #ece8df; /* live --accent #ece7dd; the brand's icon tiles brand/home-image-5…7 #edeae4: cards, sheets, trust strip */
  --char:      #13110f; /* live --foreground; logo-1.svg wordmark (black). 18.0:1 on cream, 16.7:1 on paper */
  --char-soft: #645d51; /* live --muted-foreground. 6.2:1 on cream, 5.8:1 on paper. Never on sage (4.2:1) or ember */
  --sage:      #c4d3ca; /* ACTIVE world: photo ground sampled from products/silwer-active-ink-blue-1.webp (top band). Char on it 12.1:1 */
  --sage-hi:   #dce6df; /* derived: lighter sage for large Active panels carrying text. Char 14.7:1 */
  --ember:     #e2562a; /* EASE world: photo ground sampled products/silwer-ease-castle-grey-1/-5 (#d85630–#ec5624). Char text only (5.0:1); never white text (3.75:1) */
  --lime:      #bed442; /* logo-1.svg S mark #BED442 (two capsules). Fills only: buttons with char text 11.4:1, the contact bar, the S. Never text or meaningful lines on cream (1.6:1) */
  --slate:     #3f5961; /* derived from the favicon ground #4d6972 (brand/favicon-1.webp), darkened to 7.15:1 on cream: links, dimension lines, focus ring */
  --moss:      #4a5a1a; /* derived: lime darkened to 7.3:1 on cream: small accent text (eyebrows, "8 % off", "In stock") */

  /* Starter surface names (preview/src/styles/tokens.css) */
  --bg: var(--cream);
  --ink: var(--char);
  --metal: var(--lime);        /* the brand accent: primary button fill, the S, contact bar */
  --haze: var(--stone);        /* cards, sheets, trust strip */
  --accent-line: var(--slate); /* rulers, dimension lines, needs-input tags */
  --focus: var(--slate);
  --ink-soft: var(--char-soft);/* fixed value, not the starter's mix: guarantees 6.2:1 */
  --line: color-mix(in oklab, var(--char) 14%, transparent);
  --world: var(--sage);        /* series surface; [data-series="ease"] sets --world: var(--ember) */
  --world-hi: var(--sage-hi);  /* [data-series="ease"] → var(--ember) (no light orange: photos are shot on full ember) */

  /* Type: Google Fonts only */
  --display: "Archivo", "Arial", system-ui, sans-serif;               /* wide grotesk: font-stretch 112 % headings, 125 % part names, 100 % UI */
  --body: "Atkinson Hyperlegible Next", system-ui, sans-serif;         /* designed for low-vision legibility: the audience is 40+ */
  --mono: "Atkinson Hyperlegible Mono", ui-monospace, monospace;       /* numbers, sizes, counters; tabular */

  /* Type scale (phone → desktop). Nothing under 14 px anywhere */
  --fs-xs: 14px;                                  /* floor: legal lines, source lines, helper text only */
  --fs-sm: 15px;                                  /* labels, card meta */
  --fs-base: clamp(17px, .3vw + 16px, 18px);      /* body: 17 px on phones, 18 px on desktop */
  --fs-lg: clamp(19px, .6vw + 16px, 22px);
  --fs-h4: clamp(22px, 1vw + 18px, 28px);
  --fs-h3: clamp(26px, 2vw + 18px, 40px);
  --fs-h2: clamp(34px, 3.6vw + 20px, 72px);
  --fs-h1: clamp(48px, 7vw + 20px, 128px);
  --lh-body: 1.55;

  /* Shape: the S mark is two capsules; the brand's icon tiles are rounded squares */
  --radius-pill: 999px;   /* every button and chip is a capsule */
  --radius-card: 20px;    /* cards, panels, tiles (brand/home-image-5…7) */
  --tap: 48px;            /* minimum target (owner rule, 40+) */

  /* Motion */
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --ease-lift: cubic-bezier(.2, .8, .2, 1);   /* parts lifting and closing: firm, no overshoot */
  --t-fast: 240ms; --t-base: 600ms; --t-slow: 1100ms;
}
[data-series="ease"] { --world: var(--ember); --world-hi: var(--ember); }
```

**Rules**
- Body text is `--char` (never grey on a coloured ground). `--char-soft` only on cream, paper and stone.
- Lime is a fill, never text. The primary button: lime capsule, char label. The secondary: char outline capsule on cream, or cream capsule on sage/ember.
- On ember only char text, ≥ 17 px. On sage char text at any size.
- Display face only for H1/H2, part names and big numbers; weight 600–700, `font-stretch: 112%`; part names in caps at `125%`. Body never in the display face.
- Numbers (mm, g, %, ₹, sizes) in `--mono` with `font-variant-numeric: tabular-nums`.
- Balance by area: ~70 % cream/paper/stone, ~20 % series grounds (always as product surfaces), ~8 % char, ~2 % lime.

**Palette check against shipped systems.** Refero is robots-blocked for our agent (`library/references/refero/README.md`); the check uses the palettes the research probed on award sites: Allbirds `#ECE9E2/#212121` (cream + near-black), Function Health `#FEF9EF` + one warm accent, Shupatto light grey + one object, Ohm greige. Silwer's cream + char + one accent (lime) + product grounds sits in the same family and keeps the live site's identity (keep-list 2).

**Google Fonts URL** (verified 200, 2026-11-21; variable axes returned as ranges). Self-host the woff2 with `preload` for the display and body files (`LEARNINGS.md`):
`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&family=Atkinson+Hyperlegible+Mono:wght@400..600&family=Atkinson+Hyperlegible+Next:wght@400..700&display=swap`
Font budget: if the motion director's performance budget allows two families only, drop the Mono and set numbers in Archivo with `tabular-nums` (Born Good and MidNight Angels precedent).

**Logo:** `source/assets/originals/brand/logo-1.svg` (169 × 40: black wordmark + `#BED442` S), used as is, never redrawn or recoloured. On sage and ember grounds it sits as is (char wordmark reads 12:1 / 5:1). Favicon: `assets/web/brand/favicon-1.webp`. The brand's four line icons (`brand/home-image-5…8.webp`) are reused as images where they fit (breathable upper, insole, sole, foot); new small icons for the trust strip follow their stroke style and are not brand marks.

---

## 3. Motion principles (completed by `revamp-motion-director`, 2026-11-21)

| Principle | Rule for this site |
|---|---|
| **Tone: engineered, not playful** | Parts move on straight axes, like a technical exploded view: on phones up and down the screen with a side-step that makes room for each label; on desktop along the exploded photo's own diagonal. Timed motion uses `--ease-lift` (in GSAP `power3.out`; no CustomEase needed) or `--ease-out` (`expo.out`). Scrubbed timelines run `ease: 'none'` (the scroll is the easing) and each part's travel inside them uses `power3.out`, so it lands firmly. No `back`, `elastic`, springs, spin or wobble. Reveals 600 ms (`--t-base`); the opening 0.9 s. |
| **Calm until touched** | One thing plays by itself: **The Settle** (§4.2), once per page load, on a timer that starts when the hero parts are decoded, never on scroll. After it: 0 running tweens, 0 rAF work. No loops, marquees, idle sweeps (do not use `lightSweep`: its 6 s idle sweep breaks the rule), auto-rotating announcement bar, carousel autoplay or video (the live catalogue clips are not used, `C-1`). Every other effect is driven by scroll position, hover or tap, and stops when the input stops. |
| **One hero moment per page** | Home: **The Teardown** (§4.1, opened by §4.2). Collection: **Side by Side** (§4.5). Product: **Measured** (§4.6). Everything else is quiet: `initReveals`, one-shot `playInView` scenes and state changes (§4.3, 4.4, 4.7, 4.8). |
| **The buying path never waits** | The hero CTA pair is in the HTML at first paint and never leaves the screen during the Teardown: it docks in a cream tray at the bottom of the stage, grows into the buy card at the end, and hands over to the sticky bar in the same slot (§4.1). The product buy block (price, sizes, Add to bag) is never animated, never at opacity 0, never covered by a moving layer. Bag count and subtotal change in the frame of the add (§4.8). |
| **Readable during motion (40+)** | Text ≥ 14 px at every frame; part labels ≥ 17 px, part names ≥ 23 px. A label appears only after its part has stopped (never read on the move), and the Teardown holds a still **dwell** of 18 % of its runway for reading. No label, number or line under the header (stage rows start at 64 px; the header is 56 px) or under the docked tray or the sticky bar. Numbers on photos sit on cream capsules. |
| **Phones first, same feel** | Every moment has a phone row (parity table below), built in the same section file: `mm.add('(max-width: 1023px)', …)` and `mm.add('(min-width: 1024px)', …)` (768–1023 px tablets use the phone choreography: they are portrait). No pinned horizontal travel. One sticky stage on the whole site (the Teardown: exactly one screen tall, runway 130 svh, at the cap). Every other sticky panel ≤ 40 % of the screen. Stages use `svh` and `ScrollTrigger.config({ ignoreMobileResize: true })`. Stages are CSS `position: sticky`, never `pin: true` (no pin-spacer reflow on iOS). |
| **Reduced motion / Save-Data** | `prefers-reduced-motion`: no Settle, no sticky stage, no scrub; each moment shows its named static frame (§4); nothing is left at opacity 0. Save-Data keeps the motion (the hero parts are 30 KB at phone size) but caps every `srcset` at 2× and loads gallery images 2–14 only on swipe. |
| **What may animate** | `transform`, `opacity`, SVG `stroke-dashoffset`, and `clip-path` on one flat-colour layer (the Teardown's sage ground, first 16 % of its runway only). Never `width`, `height`, `top`, `filter` (no `drop-shadow` on cut-outs: the floor shadow is a static gradient element), `box-shadow` or `backdrop-filter` on anything that moves. Counter text is written only when its value changes. |
| **Stack** | GSAP core + ScrollTrigger + Flip (already in `lib/motion.js`) with `mm` for both variants. Lenis on desktop only (`initLenis`); in the brand copy of `lib/motion.js`, load it with a dynamic `import('lenis')` so phones never download it. CSS transitions for reveals and hovers. Cross-document View Transitions (already in `base.css`) for card → product. No Motion (motion.dev), no canvas, no WebGL, no video. |
| **Owner's screens** | Smooth means: no frame over 33 ms during the Teardown scrub at 2× on 1470 × 840; even pacing at 1920 × 1080 @2× on the 30 Hz monitor (scrub smoothing 0.5 on top of Lenis keeps 30 Hz from stepping); ≤ 10 % of frames over 50 ms on the phone at 4× CPU. The parity tool runs at 1× only (LEARNINGS 2026-11-14), so measure 2× by hand in the Performance panel before calling it smooth. |
| **Large-area check** | Load frame → payoff frame, the Teardown changes **≈ 85 % of the phone screen and ≈ 95 % of the desktop screen**: sage grows from 36 % (phone) / 55 % (desktop) of the screen to 100 %, the text block leaves, and four parts with four labels fill it. A transformation, not a fade. |
| **Gate** | `node engine/tools/motion-parity.js silwer home collection product` must PASS: phone motion ≥ 60 % of desktop, no section that moves on desktop is still on the phone, ≤ 10 % long frames, CLS ≤ 0.1, 0 px overflow at 390, every finished frame visible in reduced motion. Desktop hover effects (card second image, tile lift) have in-view or tap twins on phones. |

## 4. Signature moments

Helpers named here are in `preview/src/lib/motion.js` unless marked **NEW HELPER** (two, generic, at the end of §4). Brand-only code stays in its section file.

### Teardown media: the brand's own photos, zero cost (checked 2026-11-21)

Only five files in `source/assets/` show a shoe taken apart: `silwer-active-{ink-blue,ice-blue,lime-white}-8` and `silwer-ease-{castle-grey,kohl-black}-11`. Every other image shows whole shoes, close-ups or soles. Key from the JPG originals in `source/assets/originals/products/` (the `web/` WebPs are re-encodes of the same frames). A test key of each (colour distance from the row-sampled ground, then connected components) gave:

| File (originals) | Used for | Test key result | Builder recipe → output (`preview/public/img/parts/`, script `preview/scripts/parts.mjs`, committed) |
|---|---|---|---|
| `silwer-active-ink-blue-8.jpg` (1080 × 1350, light grey ground) | **Teardown, Settle, Silwer Lining, Tap a part, closing echo, Side by Side (Active)** | **Clean.** The four largest components are exactly the four parts: upper x 214–805 · y 237–639; insole 253–810 · 563–752; midsole 287–881 · 663–932; outsole 236–837 · 918–1187. The baked labels and leader lines are separate components (largest 365 px²) and never touch a part. Tightest gaps between neighbours: upper → insole 45 px, insole → midsole 47, midsole → outsole 102 | Distance threshold 36 → keep the 4 largest components → fill holes by flood-filling from each box edge (the toe's reflective strip keys as a hole) → drop the baked grey floor shadow under the outsole (threshold 60 in the bottom 30 px of its box) → 1 px feathered edge. Each part at 0.65× / 1.0× / 1.5× of source (`lanczos3`; unsharp σ 0.6 on the 1.5×), alpha WebP q 80: `active-{upper,insole,midsole,outsole}-{s,m,l}.webp`. **Measured: 30 / 69 / 124 KB per set of four** |
| same | **LCP still** | — | The four parts composited at state **O** (below) on a **transparent** ground, box source x 200–900 · y 230–1108 (700 × 878), alpha WebP q 78: `active-stack-open-{420,630,960,1200}.webp`. **Measured: 40 / ≈ 68 / 103 / 137 KB.** Transparent, so the CSS `--sage` panel is the only sage on screen and the swap to live parts has no colour seam |
| `silwer-ease-castle-grey-11.jpg` (1600 × 2000) | **Side by Side (Ease)** | Upper (318–1143 · 270–794) and insole (377–1153 · 731–1019) clean. **The white midsole splits** into a top piece and a side piece (white on light grey). The outsole is the brand's plan drawing (outline + two grey pads, 372–1204 · 1368–1701) | Midsole: foreground = distance > 16 **or** brightness > ground + 7, morphological close r 6, largest component, fill holes. Tested clean except one notch at the heel rim: close r 9, or fill it by hand. Outsole: outline + both pads kept as one layer, interior transparent (it reads as the brand's drawing; the alt text says so). 0.45× / 0.7× of source: `ease-{upper,insole,midsole,outsole}-{s,m}.webp` (estimate ≤ 40 KB for the phone set; measure on export) |
| `silwer-active-ice-blue-8.jpg`, `silwer-active-lime-white-8.jpg`, `silwer-ease-kohl-black-11.jpg` | Tap a part on the four generic product pages (§7 "No dead ends") | Kohl Black clean (dark parts). Ice Blue and Lime White: the white midsoles split as on Ease | Same recipes; the Ice Blue and Lime White midsoles use the Ease midsole rule |
| `silwer-active-ink-blue-4.jpg` (1200 × 1500, side profile on sage, no labels) | **Measured, Notes on the parts, Silwer Lining ④** | Shoe x 99–1109 · y 478–994; ground y 994; sole top (where the blue upper starts) y 836–847 at the forefoot (x 219–349), y 797–806 at the heel (x 909–989); toe underside lifts 107–137 px at x 104–129; heel underside lifts 41 px at x 1079; collar top y ≈ 515 at x 1029 | **No key.** Crop full width, y 300–1060 (1200 × 760; leaves 56 css px of empty sage above the collar at phone size) and let the photo fill its panel edge to edge. Its ground is `#b6c8bb`, darker than `--sage`, so never place it on a `--sage` box. `active-side-{780,1200}.webp`: **≈ 38 / 94 KB** (measured on the same band) |
| `silwer-active-ink-blue-9.jpg` | Silwer Lining ② toe box | Toe close-up on white with the brand's dashed arc; caption baked in below | Crop x 0–1600 · y 0–1150 (above the caption): `active-toebox-600.webp`, **24 KB** (measured) |

**Three states of the Active stack** (upward shift per part, source px; measured so the tightest gap between neighbours becomes the stated value):

| State | Upper | Insole | Midsole | Outsole | Looks like | Used as |
|---|---|---|---|---|---|---|
| **E** exploded, as photographed | 0 | 0 | 0 | 0 | The brand's own diagram without its labels | Desktop payoff (spread further to fill the screen); reduced-motion figure |
| **O** half open | 0 | −17 | −36 | −82 | Parts clearly apart, compact | LCP still; start of The Settle |
| **C** rest: the "floating stack" (10 px gaps) | 0 | −35 | −72 | −164 | A compact exploded spec, parts almost touching | Rest frame, scrub frame 0, end frame, buy card |

A full close (parts overlapping into one shoe) was tested and **rejected**: the outsole is photographed from below and the midsole from above, so overlapped they read as a mistake. C is the closed state; §1.5's "floating stack" fallback is now the plan. The floor shadow is one static element under the stack (`radial-gradient`, `--char` at 10 %) that moves and scales with the stack; never a filter.

### 4.1 The Teardown (home hero: the site's signature)

| | Desktop (≥ 1024 px) | Phone (< 1024 px; built at 390, checked at 360 × 640 and 390 × 664) |
|---|---|---|
| **What the visitor sees** | Text column left, the sage panel right with the Ink Blue stack. Scrolling spreads the sage to full bleed; the H1 slices into four strips that lift away; the four parts separate along the photo's diagonal and fill the screen, each part's name (huge, wide caps), material and numbers arriving in a side column with a slate leader to the part, as in the brand's own diagram. A counter steps 01 → 04 and a slate ruler on the right edge fills. A still frame for reading. Then the parts close, the stack slides left and the buy card lands beside it: the brand's sentence, the price and the two buttons | The CRO-SPEC load frame. The thumb grows the sage panel to the full screen, the H1 slices and lifts away, and the four parts lift into four rows, top to bottom, side-stepping in a zig-zag (upper right, insole left, midsole right, outsole left: the order of the brand's diagram) so that each label sits beside its own part. Counter 01 → 04, ruler on the right edge. A still frame. The parts close and the docked tray grows into the buy card |
| **Section and range** | Section 280 vh, CSS `position: sticky` 100 vh stage → holds for **1.8 screens**. `scrub(section, { start: 'top top', end: 'bottom bottom', scrub: 0.5 })` | Section 230 svh, sticky 100 svh stage → holds for **1.3 screens** (≈ 1,100 px of thumb travel at 844). Same `scrub()`, `scrub: 0.4`, native scroll. The stage sticks after the first 92 px (promise bar + header); `hideOnScroll(header, { offset: 40 })` on home so the header is gone before it sticks |
| **Frame 0 geometry** | Text 5 cols (546 px at 1440), panel 7 cols (x 618–1392, stage height − 48, r 20). **H1 `font-size: min(var(--fs-h1), 6.4vw)` from 1024 px:** the token's 121 px at 1440 would set "Seasoned." 672 px wide in a 546 px column (measured 5.60 em in Archivo `wdth` 112); 92 px fits (515 px); 1366 → 87 px, 1920 → 123 px. Stack scale `s = min(.8, (stageH − 230) / 951)`: .68 at 900 tall (stack 455 × 535 css px), .62 at 840, .55 at 760, .80 at 1080 (the cap keeps the upper at or under its 1.5× export at 2×) | Stage coordinates (load frame minus 92 px): eyebrow 16–36, H1 42–146 (50 px, two lines: "For the" 186 px, "Seasoned." 280 px, measured), sub 154–204, panel 216–516 (390 × 300; `clamp(200px, 36svh, 300px)` tall), CTAs 532–580, proof 592–632, "Scroll to take it apart" at 644 (14 px, static, no animated arrow). Stack `s = min(.30, (panelH − 40) / 868)`: .30 at 844 (state C 201 × 236 css px), .23 at 664 |
| **Timeline** (scrub progress) | **.00–.16 Open.** A dedicated flat sage layer (`contain: strict`, nothing inside it) goes `clip-path: inset(<panel rect> round 20px)` → `inset(0 round 0)`. H1 → 4 strips (`sliceLines`, NEW HELPER): `yPercent: −140`, `opacity: 0`, stagger .02, x alternating ±8 px. Eyebrow, sub, proof: `y −24`, `opacity 0` by .10. The stack moves from the panel centre to the stage centre. The CTA pair stays bottom-left; its cream tray (capsule, hairline, 72 px) fades in .06–.16. Counter "01 / 04" and ruler (top 96, x 1392) fade in .12–.16. **.14–.62 Lift.** Part k (0 = upper … 3 = outsole) starts at .14 + .10k and travels .18 (`power3.out`) from C to its spread position: vertical = state E, scaled to fill `stageH − 230` (spare height shared by the three gaps); lateral fan: upper −4 vw, insole −1.5 vw, midsole +1.5 vw, outsole +4 vw. At its start + .12 its label rises 16 px and fades in (.06) in its side column (upper and midsole left, insole and outsole right; columns 420 px wide at x 48 and x 972), and its leader draws (`stroke-dashoffset` 1 → 0 over .05; slate 1.5 px, `pathLength="1"`, 4 px dot on the part). Leader anchors, source px (builder checks by eye): upper toe box (300, 560), insole (700, 600), midsole (420, 800), outsole (700, 1000). The counter writes "0k / 04" when part k starts; the ruler's lime fill `scaleY` → k / 4. **.62–.80 Dwell.** Nothing moves. **.80–1.00 Close.** Labels and leaders fade (.80–.84); parts return to C from the bottom up (.82–.94, `power2.inOut`); the stack slides to x 38 % and scales .85; the tray travels up and right into the buy card (x 52–90 %, .88–1.00) | **.00–.16 Open.** The same sage clip, from `inset(216px 0 calc(100% − 516px) 0 round 20px)`. The same H1 strips (x ±6 px). The text block fades by .10. The CTA pair moves from 532 to the bottom slot (`bottom: calc(12px + env(safe-area-inset-bottom))`) and its cream tray (76 px) fades in .06–.16. Counter and ruler (top 64, x 382) .12–.16. **.14–.62 Lift.** The same per-part timing; each part travels from C into its row. Rows fill from 104 px to `100svh − 84px` (4 rows: pitch 164 px at 844, 119 px at 664). Layer column = 54 % of the inner width minus 8 px; label column = 46 % (164 px at 390, 150 px at 360). Labels rise beside their part; a 24 px slate tick draws from label to part instead of a long leader. Same counter and ruler. **.62–.80 Dwell.** **.80–1.00 Close.** Labels fade; the parts close to C from the bottom up; the stack scales .8 and sits above the tray; the tray grows upward into the buy card (.88–1.00) |
| **Labels** (verbatim, `products__silwer-active-ink-blue.md`) | Name: Archivo `wdth` 125, caps, `wght` 700, `clamp(40px, 3.9vw, 72px)` (56 px at 1440; OUTSOLE measured 352 px in a 420 px column). Material 18 px. Numbers Archivo `tabular-nums` 18 px. **Upper** "Engineered jacquard mesh" · Collar height 60 mm. **Insole** "Built with open-cell foam" (no number). **Midsole** "High-elastic EVA" · Stack height 25 mm · Heel-to-toe drop 5 mm. **Outsole** "TPR rubber" · Ground-contact area 85 % · Toe spring 18 mm · Heel spring 12 mm | Name `min(24px, 6.4vw)` (24 px at 390, 23 px at 360; OUTSOLE measured 150 / 144 px in 164 / 150 px columns). Material 17 px (wraps: "Engineered jacquard mesh" is 200 px). Numbers 17 px. The same text, except on stages under 720 px tall each part keeps one number line (Collar height 60 mm · none · Stack 25 mm, drop 5 mm · Ground-contact area 85 %); toe and heel spring stay in Measured and Side by Side |
| **Payoff frames** | (a) Dwell: full-bleed sage, the four parts down the diagonal, four labels with leaders, counter 04 / 04, tray bottom-left. **Screen changed ≈ 95 %.** (b) End: stack C on the left, buy card on the right: "Seven parts, each made in a material we chose over a cheaper one." (22 px) · **₹5,499** · MRP ₹5,999 · 8 % off · "See all seven parts →" (product page `#parts`) · **Shop Active · ₹5,499** / **Shop Ease · ₹4,299** | (a) Full-screen sage, four parts zig-zag top to bottom, each with its label, counter 04 / 04, tray at the bottom. **Screen changed ≈ 85 %.** (b) Stack C above the buy card: the same sentence (17 px, two lines at 358 px; measured 504 px wide), price row, link, and the two capsules |
| **Handover to the buying path** | Desktop has no sticky bar: after the hold the section scrolls away and the trust strip follows; the header returns on up-scroll | The tray and the starter's sticky bar share one slot and one geometry. `mountBar(sbar, heroEnd)`, where `heroEnd` is a 1 px sentinel at `bottom: calc(100svh − 1px)` inside the section: it crosses the viewport top in the frame the hold ends, so the bar turns on as the tray leaves. The CTA pair is on screen from load to the footer |
| **Technique** | `scrub()` + `sliceLines` (NEW) + `liveLayers` (NEW, through §4.2), inline SVG leaders, CSS sticky stage. GSAP rather than CSS scroll timelines: one timeline drives 13 elements with per-part offsets, and Firefox lacks scroll timelines. `will-change: transform` on the four parts only while the section is within one screen (`onToggle`) | The same code in the phone branch of `mm` |
| **Reduced motion** | No Settle, no sticky stage (section 100 vh). The hero is the load frame with the LCP still (state O). Directly under it, a static **"Part by part"** figure on sage: the four parts at state E with their labels and leaders (the desktop composition, not moving), then the buy card | The same: under the hero, the static zig-zag figure (four rows, four labels), then the buy card. Every label visible |
| **Cost** | ≈ 4 KB gz section JS + 1 KB helpers. Media: LCP still 103 KB (960w at 2×), parts 124 KB (`-l`) after LCP. LCP risk **low** if the hero is prerendered (budget) | Same 5 KB JS. Media: still **40 KB at 2×, ≈ 68 KB at 3×**; parts **30 / 69 KB** after LCP. Per-frame repaint: one flat fill during Open, compositor-only after |

### 4.2 The Settle (home: the opening, once, on a timer)

| | Desktop | Phone |
|---|---|---|
| **What** | The stack arrives half open (the LCP still, state O) and closes by itself into its resting floating stack (C), from the bottom up, like parts pressed into place. Then nothing moves | Same |
| **Trigger** | `liveLayers(still, parts)` (NEW HELPER) waits for the four part images' `decode()`, then swaps them in in one frame (identical composition, so the swap is invisible), no sooner than 300 ms after the still has painted so the still is seen. The Settle starts at once. If the parts are not decoded within 2.5 s, the still stays and §4.1's Open beat carries the stack from O instead, so nothing snaps. If the visitor scrolls during the Settle it jumps to its end (`tl.progress(1)`) and the scrub takes over | Same |
| **Timing** | Outsole 0–700 ms, midsole 80–780 ms, insole 160–860 ms, `power3.out`; the floor shadow tightens (`scaleX` 1.06 → 1, `opacity` .7 → 1) over 0–900 ms. **Total 0.9 s.** Distances at s .68: insole 12 px, midsole 24 px, outsole 56 px | The same timing. Distances at s .30: 5, 11 and 25 px (visible but quiet) |
| **Buying path** | H1, sub, CTAs and proof are final at first paint and never move during it | Same |
| **Reduced motion** | No Settle and no swap: the still (O) stays, and the hero does not fetch the parts (the static figure below lazy-loads them) | Same |
| **Cost** | 0.6 KB JS; no extra media (§4.1 needs the parts anyway) | Same |

### 4.3 The Silwer Lining (home chapter; quiet)

| | Desktop | Phone |
|---|---|---|
| **What** | Left (5 cols): a paper tile, CSS sticky (`top: 96px`, 70 vh tall), holding the part for the current row. Right (7 cols): the five rows, each ≥ 60 vh. As a row crosses the middle of the screen, the current part lifts out (`y −24`, `opacity 0`, 300 ms) and the next lifts in (`y 24 → 0`, 600 ms, `power3.out`); counter 1 / 5 → 5 / 5 | Five stacked cards, no sticky. Each card: a paper tile (358 × 224) with its part, then the text. `playInView(card, build, { tapToReplay: false })` at 50 %: the part lifts 24 px into place and a 3 px slate rule under the part name draws (`scaleX` 0 → 1), 700 ms. Counter "1 / 5" in each card's eyebrow |
| **Part images** | ① Midsole → `active-midsole-m` · ② Toe box → `active-toebox-600` · ③ Footbed → `active-insole-m` · ④ Rocker sole → `active-side-780` (the toe and heel lift show) · ⑤ Heel counter → `active-upper-m` framed on its heel (`object-position: 88% 45%`, scale 1.8 inside the tile). All cached from the hero except ② and ④ | The same images at `-s` / 600w |
| **Trigger** | ScrollTrigger `onToggle` per row (a state, not a scrub) | `playInView` |
| **Reduced motion** | Each row shows its own small static part image; the sticky tile is hidden | All parts in place, rules drawn |
| **Cost** | < 1 KB; +24 KB (toe box) and +38 KB (side), lazy | Same |

### 4.4 Notes on the parts (home, Version 8; quiet)

Facts first: only two tester notes name a part. **Manoj Srivastava** ("Told them the toe box felt tight…") → toe box; **Rohit Rajkumar** ("The heel was my sticking point…") → heel. **Vimal Kapoor** ("where my feet gave out on longer walks") and **Ashok Soni** name no part, so they sit unpinned under the shoe: pinning them would invent a fix.

| | Desktop | Phone |
|---|---|---|
| **What** | `active-side-1200` centred (8 cols). Manoj's note top-left with a slate leader to the toe box (source ≈ 300, 700); Rohit's top-right to the heel (≈ 1000, 650); Vimal and Ashok in a row below. Each leader draws (600 ms) and its note rises once, at 50 % visibility. No pin | `active-side-780` in a sticky panel (`top: 0`, 390 × 247: 29 % of 844, 37 % of 664); the notes scroll under it as cards. When Manoj's card crosses 55 % of the viewport, a slate dot ring appears on the toe box and a short leader draws from the panel's bottom edge to it; Rohit's card does the same at the heel; Vimal's and Ashok's clear the dots. Reversible (`onToggle`) |
| **Reduced motion** | Leaders drawn, notes shown | Both dots and leaders drawn, notes listed |
| **Cost** | < 1 KB, inline SVG, image shared with §4.3 | Same |

### 4.5 Side by Side (collection signature)

| | Desktop | Phone |
|---|---|---|
| **What the visitor sees** | H2 "Active or Ease? Part by part." Left (6 cols, CSS sticky, `top: 96px`, `calc(100vh − 120px)` tall): Active's stack on a sage tile and Ease's on an ember tile, side by side (309 px each at 1440), each under its name and price. Right (6 cols): the compare rows. The two stacks lift apart together as the section arrives; then row by row the matching part lights in both stacks while the others dim, and the row lights. At "Made for" both stacks close, and the last row is the two priced buttons | The same two stacks in a sticky band at the top of the section: two 175 px columns (Active on sage, Ease on ember), each a 28 px name-and-price row over its stack. The rows scroll under the band in the same two 175 px columns (row label 15 px above, values 17 px). The same explode, the same lights, the same close, and the same two priced buttons as the last row |
| **Trigger and timing** | Explode, scrubbed: `start: 'top 80%'`, `end: 'top 20%'`, `scrub: 0.5`; both stacks C → E in one timeline. Lights: per row, a ScrollTrigger toggle at the middle of the screen runs a 400 ms tween (`power3.out`): the matching part `y −16 px`, the others `opacity .35`; the row's ground goes cream → stone with a 4 px lime bar on its left. Reversible on scroll up. "Made for" row: both stacks back to C (600 ms) | Explode scrubbed over the band's arrival (`start: 'top 85%'`, `end: 'top top'`, `scrub: 0.4`); lights as on desktop, triggered at 60 % of the viewport (below the band); close at "Made for" |
| **Row → part** | Upper, Closure, Opening, Heel → upper · Midsole, Drop, Stack → midsole · Outsole, Contact, Toe spring, Heel spring → outsole · Weight → every part back to full and both stacks lift 8 px together · Made for → close. (No compare row names the insole, so it never lights) | Same |
| **Geometry** | Stacks at s ≈ .40 at 1440 (≈ 270 px wide; state E 380 px tall) | Band `min(40svh, 300px)`: 300 px at 844 (36 %), 265 px at 664 (40 %). Stacks at s .22 (148 px wide, state E 209 px tall) on both. The collection's sticky chips stop sticking at the end of the grid section, so they never stack on top of the band |
| **Payoff** | Two exploded stacks, the current part and row lit; at the end, closed stacks over two priced buttons. **Screen changed ≈ 45 %** | The same in the band. **≈ 40 %** |
| **Reduced motion** | A static two-column table: both stacks at E, no dimming, plain rows, two priced buttons | The same, stacks above the table (not sticky) |
| **Cost** | ≈ 2.5 KB. Media: Active parts (cached from home, else `-m` 69 KB) + Ease parts `-m` (≈ 60 KB, estimate) | ≈ 2.5 KB. Active `-s` 30 KB + Ease `-s` ≈ 40 KB, lazy with `preloadNear` |

### 4.6 Measured (product signature, below the buy block)

| | Desktop | Phone |
|---|---|---|
| **What the visitor sees** | The side profile pinned on the left (7 cols, CSS sticky, `top: 96px`); spec rows on the right (5 cols, 64 px each, 18 px). As each row passes the middle of the screen, its dimension line draws onto the photo and its number lands beside the line: stack, drop, toe spring, heel spring, collar, then the ground-contact meter. Weight and Closure rows only light (they are not lengths). By the last row every line is drawn | The side profile in a sticky panel (`top: 0`, 390 × 247, ≤ 40 %); rows (17 px, 56 px each) scroll under it and draw the same lines. The crop leaves 56 css px of empty sage above the collar, so a returning header never covers a line or number |
| **Lines** (inline SVG over the photo, `viewBox="0 0 1200 760"` = the crop, `vector-effect: non-scaling-stroke`, slate 1.5 px; numbers are HTML on cream capsules, ≥ 17 px) | **Stack height 25 mm:** vertical at x 960 from y 676 to 500, with end ticks. **Heel-to-toe drop 5 mm:** a dashed level line from the heel's sole top (y 500) forward to x 300, then a short vertical down to the forefoot sole top (y 540). **Toe spring 18 mm:** ground line at y 694 from x 99 to 330, and the gap up to the toe's underside at x 115. **Heel spring 12 mm:** at x 1080, from the ground (694) up to the heel's underside (653). **Collar height 60 mm:** at x 1060, from the sole top (497) to the collar top (215). **Ground-contact area 85 %:** a lime meter under the sole (track x 99–1109 at y 714, 6 px; fill `scaleX` .85 from the centre), labelled as an area, not a footprint. Crop coordinates = source y − 300; builder checks by eye | The same SVG and coordinates; numbers 17 px, placed outside the shoe where they fit |
| **Trigger** | Per row, scrubbed: `start: 'top 70%'`, `end: 'top 45%'`; `stroke-dashoffset` 1 → 0, then its number fades in; it stays drawn | Per row: `start: 'top 75%'`, `end: 'top 50%'` (below the panel) |
| **Buying path** | Below the buy block, highlights and delivery card; never overlaps the buy block | The section has `padding-bottom` equal to the sticky bar's height, so the last row and the panel clear it |
| **Reduced motion** | Every line and number drawn | Same |
| **Cost** | ≈ 1.5 KB JS, ≈ 2 KB inline SVG, `active-side-1200` 94 KB lazy | The same JS; `active-side-780` 38 KB lazy |

### 4.7 Tap a part (product, "Made to last, part by part."; quiet)

| | Desktop | Phone |
|---|---|---|
| **What** | The exploded Ink Blue (state E, `-m` parts) on paper beside the seven tiles. Clicking a tile (hover previews it): **Outsole, Midsole, Insole, Upper** lift 20 px out of the stack along their free side and the other parts dim to .4 (300 ms, `power3.out`). **Lacing, Lining, Heel counter** have no separate part in the photo: the upper lifts 14 px and a slate ring draws around the region (source boxes on `-8`, builder checks by eye: lacing x 360–560 · y 255–470; lining, the black collar, x 560–790 · y 237–330; heel counter x 690–805 · y 300–560). The tile shows `aria-pressed`; its text is always visible | The same, tap-driven, with the 2-column tile grid under the figure and press feedback `scale(.97)` for 120 ms. Nothing is selected at load and nothing plays by itself |
| **Reduced motion** | The selection swaps at once; the ring is drawn at once | Same |
| **Cost** | < 1 KB; parts already cached | The same; `-s` parts 30 KB |

### 4.8 Into the bag (every add)

| | Desktop | Phone |
|---|---|---|
| **What** | Bag count and subtotal change in the frame of the add. The drawer slides in (`lib/bag.js`, 300 ms); the new line's shoe thumbnail drops 16 px onto its series tile (sage or ember) over 120–420 ms, `power3.out` | The same, with a full-width drawer; the sticky bar hides while it is open (`mountBar`) |
| **Reduced motion** | The drawer appears at once; no drop | Same |
| **Cost** | < 0.5 KB; restyles `lib/bag.js` | Same |

**Supporting motion (no new moments):** `initReveals` for cards, tiles and quotes (`[data-reveal-group]` 90 ms) · Choose your pair: the tile's shoe rises 6 px on hover (desktop, 240 ms) and once when it comes into view (all devices) · closing CTA (home 11): `playInView(band, build, { tapToReplay: false })`, the parts close O → C once in 900 ms (an echo of §4.2) · collection H1: `wordRise` once · filter chips: `flipReflow(items, mutate, { duration: .5 })` · header: `hideOnScroll` · card → product: cross-document View Transition, `view-transition-name` set on the clicked card's image only (in `pageswap` / `pagereveal`) and matched by gallery tile 1, 380 ms as in `base.css`; tile 1 must be in the prerendered HTML · `preloadNear` and `settle` on every page. **Not used:** `lightSweep` (idle sweep), `breatheType`, `swirlWipe`, any video or loop.

### Phone parity table

| # | Moment | Desktop technique | Phone technique | Same payoff frame? | Phone cost |
|---|---|---|---|---|---|
| 4.1 | The Teardown | Sticky stage held 1.8 screens: sage clips to full bleed, H1 strips, parts spread along the diagonal, labels in side columns with leaders, dwell, close into the buy card | Sticky stage (one screen tall) held **1.3 screens**: the same open; parts lift into 4 zig-zag rows with labels beside them; dwell; the tray grows into the buy card, then the sticky bar takes the same slot | Yes: four named parts on full sage, then stack + price + two buttons | 5 KB JS; still 40–68 KB + parts 30–69 KB |
| 4.2 | The Settle | Timer after decode, O → C in 0.9 s | Same | Yes | 0.6 KB |
| 4.3 | The Silwer Lining | Sticky part tile; row toggles swap the part | `playInView` per card: the part lifts in, the rule draws | Yes: each change answered by its part | < 1 KB; +62 KB lazy |
| 4.4 | Notes on the parts | Notes around the shoe, leaders draw once | Sticky 29 % panel; each card crossing pins a dot and a leader | Yes: Manoj → toe box, Rohit → heel | < 1 KB |
| 4.5 | Side by Side | Sticky 6-col stage, scrubbed explode, row toggles | Sticky band ≤ 40 %, the same explode and toggles in 2 × 175 px | Yes: both stacks apart, part and row lit, two priced buttons | 2.5 KB; ≈ 70 KB lazy |
| 4.6 | Measured | Sticky photo (7 cols), per-row scrubbed lines | Sticky 29 % panel, the same per-row lines | Yes: every line drawn | 1.5 KB; 38 KB |
| 4.7 | Tap a part | Click, with hover preview | Tap, with press feedback | Yes | < 1 KB |
| 4.8 | Into the bag | Drawer + thumbnail drop | Same | Yes | < 0.5 KB |

### Performance budget (MOBILE-PARITY §2 is the floor)

| Measure | Budget | Notes |
|---|---|---|
| **JS, gzipped, per page** | **Phone ≤ 85 KB:** GSAP + ScrollTrigger + Flip 55.3 KB (measured, `library/references/motion-dev/README.md`), shell (render, bag, sticky bar, track) ≤ 20 KB, page motion ≤ 10 KB (home ≈ 7, collection ≈ 3.5, product ≈ 3). Desktop adds Lenis 5.5 KB through a dynamic `import()` | Well under the 25 KB cap for animation code beyond GSAP |
| **Hero media (home)** | Phone: LCP still **≤ 70 KB** (40 KB at 2×, ≈ 68 KB at 3×); parts **≤ 70 KB**, after LCP. Desktop: ≈ 103 + 124 KB. `fetchpriority="high"` and `<link rel="preload" as="image" imagesrcset imagesizes>` on the still | No video anywhere (the live catalogue ships 23.6 MB of it) |
| **LCP image (product, collection)** | Product: gallery tile 1 = `silwer-active-ink-blue-1` (pair on sage), **27 KB** at 780w on phones, 67 KB at 1200w on desktop (measured). Collection: the H1, or card 1 at 480w (≈ 10 KB) | Same preload rules |
| **Image weight per page, phone at 2×** (first screen / full scroll, gallery not swiped) | Home **≤ 120 KB / ≤ 650 KB** · Collection **≤ 80 KB / ≤ 350 KB** · Product **≤ 60 KB / ≤ 450 KB** (gallery images 2–14 load only on swipe; `preloadNear` the next tile only) | Every below-fold image `loading="lazy"` with `sizes`; cards 480w / 720w |
| **Fonts** | **Two families.** Drop Atkinson Hyperlegible Mono: checked in the font file, it has **no ₹ and no → glyph**. Builder: `--mono: var(--display)` with `font-stretch: 100%` and `tabular-nums` (Archivo has `tnum` and ₹, checked). **Archivo** self-hosted, instanced to `wdth` 100–125 and `wght` 600–700 and subset to Latin + ₹ (`fontTools varLib.instancer`, then `pyftsubset --flavor=woff2`): ≈ 35 KB (PureFlow shipped 35.8 KB, OWN 34 KB). Google's own Latin file is 90 KB for every axis range requested (measured), so do not ship it as is. **Atkinson Hyperlegible Next** Latin: 34 KB (measured). Both preloaded, `font-display: swap`, metric-matched fallbacks (`size-adjust`). Total ≈ 69 KB | No font has ★: ratings use an inline SVG star. Atkinson Next has no →: arrow links set the arrow in Archivo or use an inline chevron |
| **LCP element in server HTML** | **Required.** Home: eyebrow, H1, sub, the still `<img>`, CTAs, proof. Product: the buy block and gallery tile 1. Collection: the header and the first two cards. Prerender each page's first sections into its HTML at build (a Vite `transformIndexHtml` plugin that calls the sections' `render()`); JS only mounts motion. **LCP < 2.5 s on mobile (4G, 4× CPU)**; Lighthouse mobile ≥ 85 | The starter renders client-side (LEARNINGS: mobile 73–78). This is the single biggest lever |
| **Smoothness** | ≤ 10 % of frames over 50 ms (phone, 4× CPU) · no frame over 33 ms at 2× on 1470 × 840 · even pacing on 1920 × 1080 @2× at 30 Hz | Measure 2× by hand; the gate runs at 1× |
| **Per-frame repaint** | Compositor-only, except the sage clip (a flat fill, Open beat only), the leader and dimension SVG boxes (≤ 0.4 MP device px) and four counter writes | No `filter`, `drop-shadow`, `backdrop-filter` or `box-shadow` on anything that moves |
| **GPU memory** | Desktop parts at `-l`: ≈ 1.9 MP of textures (≈ 8 MB); `will-change` only while the Teardown is within one screen | — |
| **At rest** | 0 tweens and 0 rAF work once the Settle ends | Check in the Performance panel |
| **CLS** | ≤ 0.1: the hero panel, stack box, label slots and buy card have fixed boxes; the still and the parts share one `aspect-ratio` box | — |
| **Canvas / WebGL / video** | None | Phase-2 upsell: a true 3D exploded view from the manufacturer's CAD (RKD Products), drag to turn; client files only; ≤ 3 MP desktop, ≤ 1.4 MP phone |

### Media options (none required; no spend without the owner's OK)

| Option | Would help | Tool and cost | Free fallback (in the plan) |
|---|---|---|---|
| Upscale `silwer-active-ink-blue-8.jpg` to 2160 × 2700 before keying | Sharper parts on the owner's 2× screens (the desktop upper shows at up to 1.5× its source pixels) | **Nano Banana Pro**, prompt "upscale and enhance this image to 4K quality" (never Seedream or SeedEdit). One generation; run the tool's own price check first | `lanczos3` 1.5× export with unsharp σ 0.6, desktop scale capped at .8 (planned) |
| Render the four parts fully assembled at the same angle (§1.5) | A true closed shoe instead of the floating stack | Nano Banana Pro edit, 1–3 generations, priced first. **Risk:** a generated shoe can change the lacing, logo or proportions; it must be checked by eye against `-1` and `-4`. Not recommended | State C, the floating stack (planned, tested) |
| Layered source files or CAD from the client; a flat-lay of the seven parts | Separate lacing, lining and heel counter for Tap a part; a phase-2 3D view | Client time, no credits (client question 18) | Rings on the upper for those three (planned) |
| A video loop (the motionsites pattern) | Nothing this concept needs | **Rejected:** it moves at rest (calm until touched), it is paid media, and it is heavy on phones | — |

### NEW HELPERs (generic; proposed for `engine/starter/preview/src/lib/motion.js`)

- `liveLayers(still, layers, { minShow = 300, timeout = 2500 } = {}) → Promise<boolean>`. Waits for every layer `<img>`'s `decode()`. Once the still has been on screen for `minShow` ms, it shows the layers and hides the still in one `requestAnimationFrame` (both share one box, so the swap is invisible). Resolves `true` on swap. Resolves `false` and leaves the still if a layer fails or `timeout` passes. Reduced motion: resolves `false` at once, without fetching. For any hero whose LCP is a flattened still of layers that move later.
- `sliceLines(el, { strips = 4 } = {}) → HTMLElement[]`. Makes `strips` `aria-hidden` copies of a heading, each clipped to one horizontal band (`clip-path: inset(...)`, set once and never animated) and stacked over the original, which becomes visually hidden (screen readers get one clean copy, as in `splitWords`). Returns the strips for a timeline to move. Reduced motion: does nothing and returns `[]`. Call it after `document.fonts.ready`.

---

## 5. Pages

Page routes and live paths are in `../client.json`. Every must-have row in `CRO-SPEC.md` §4 appears in one of these tables (its ID is in "Carries"). The first phone screen of each page is in `CRO-SPEC.md` §5 and mapped in pixels below each table. "Pattern" names a proven section in `library/patterns/SECTIONS.md` / `library/conversion/PATTERNS.md` §7 whose structure is reused (never its look).

**Card component (one, everywhere: home rail, collection grid, cross-sell, search, recently viewed).** Image on its own series ground (`<handle>-1.webp`; hover/second image `-4`), one baseline for all five shoes; name "Active — Ink Blue" (series in display, colour in body); type line ("Walking & jogging" / "Walking", from the product titles); price `₹5,499` + `MRP ₹5,999` struck + `8 % off` (Active only; Ease shows `₹4,299` alone, never "MRP ₹0", S-8); rating verbatim `★ 5.0 (6)`; one differentiator ("Lace-up, set once" / "Open-top strap"); quick-add capsule "+" 48 px in the image corner → size sheet (6–11, sold-out sizes greyed before the tap from `products.json` `available`) → add → drawer opens. Whole card tappable. No badges (no source for "bestseller"). Pattern: OWN `store-card`, KK `option-picker`.

### Shell (every page)

| Section | Content (source file) | Layout and motion | Carries |
|---|---|---|---|
| Announcement bar | One static line, 14 px on stone: "Free delivery · 10-day returns, free pickup ›". Tap opens **Our promises** sheet: free standard delivery 5–7 working days; Express ₹199, 3–4 working days; return or exchange within 10 days of delivery, unused with tags, free reverse pickup; refunds in 5–7 business days after the check; COD +₹199 cash handling charge (non-refundable); 90-day limited warranty on manufacturing defects; India only (`pages__faq.md`, `pages__shipping-policy.md`, `pages__return-refund-policy.md`, `pages__warranty-policy.md`, `audit/before/*.png`) | 36 px tall, no auto-rotation (calm until touched); sheet slides up `--t-fast`. Pattern: KK `announcement-bar` (made static) | S1, H7 |
| Header | `logo-1.svg`; desktop menu: **Shop** (Active 3 · Ease 2 · All 5), Body Science ↗, Our Story ↗, Journal ↗ (live-site links marked ↗ "opens silwer.in", S10); right: search, WhatsApp, account (toast), bag with live count. Phone: menu · logo · search · WhatsApp · bag (account in the menu). All targets 48 px, all named (`S-3`, `S-4`) (`navigation.json`) | 56 px, cream, hairline; hides on scroll down, shows on up | S2, S10 |
| Search | Overlay over the 5 products + the two series + quick links "Size guide", "Delivery & returns"; results are cards; empty state lists the 5 pairs (`products.json`) | Full-screen sheet on phone | S4 |
| WhatsApp | `wa.me/918130346990?text=Hi Silwer, I have a question about sizing` (prefilled, `S-11`); in the header, beside the buy block, in the footer (`pages__contact-us.md`) | — | S5 |
| Bag drawer | `lib/bag.js` restyled: line item on its series-ground tile, "Ink Blue · UK 8", stepper, line price, remove; subtotal; policy line "Free delivery in 5–7 working days · 10-day return or exchange, free pickup"; "COD available: +₹199"; Checkout → toast "Checkout is not part of this preview" | Slides from the right 300 ms; moment §4.8 | S3 |
| Sticky phone bar | Home and collection: after the hero/header block scrolls out: "Shop Active · ₹5,499" (lime) + "Ease · ₹4,299" (outline). Product: see Product 12. Hidden over the footer and while a dialog is open (`lib/sticky-bar.js`) | 64 px + safe area; one 300 ms slide. Pattern: KK `sticky-shop` | S7 |
| Footer | **Contact:** hello@silwer.in · +91 81303 46990 (WhatsApp) · Monday to Friday, 10am – 6pm · Mymoai Care Private Limited, Gurgaon address. **Help:** Return & Refund, Warranty, Shipping, FAQs, Privacy, Terms, Contact (↗). **Shop:** Active, Ease, All; "Coming soon: Everyday · Arrive · Women's range" marked, never as shop links (`S-7`). **Pay:** "UPI and Cash on Delivery (+₹199) · Secure checkout · `[other methods: needs client input]`". **Social:** Instagram @wearesilwer, Facebook, LinkedIn. **Concept preview** line with the open-questions block (§6) (`navigation.json`, `pages__contact-us.md`, policy pages) | Stone ground, 17 px links in 48 px rows; accordions on phone | S5, S6, S10 |
| Page description | Home and product keep the live title/meta (`pages.json`). Collection: "Men's Walking Shoes for 40+ \| Silwer Active & Ease" + a specific meta and OG image (`C-2`). One H1 per page; modal titles are not headings (`S-13`) | — | S8 |
| Events | `data-track` on every CTA, quick add, form and WhatsApp link, names from `MEASUREMENT.md` (`lib/track.js`) | — | S9 |

### Home

Target length ≤ 10 phone screens (live: 14.5). Chapters carry a small label + counter ("01 The pair") so 40+ readers keep their place (R-Lightweight).

| # | Section | Content (source file) | Layout (390 → 1440) | Motion | Carries · Pattern |
|---|---|---|---|---|---|
| 1 | **Hero: The Teardown** | Eyebrow "Men's walking shoes · 40+" (category + audience in live text; it replaces the live eyebrow "Elevating the 40+ lifestyle", which never names the product). H1 **"For the Seasoned."** (`home.md`; owner decision 2). Sub "Our feet evolve with time. So should our footwear." (`home.md`). Primary **"Shop Active · ₹5,499"**, secondary **"Shop Ease · ₹4,299"** (`products.json`). Proof line: "After 18 months and 8 versions · Active Ink Blue ★ 5.0 (6 reviews)" (`pages__our-story.md`, `products__silwer-active-ink-blue.md`). Stage: the assembled Active Ink Blue (layers of `-ink-blue-8`) on sage | 390: stacked, shoe panel 300 px, CTAs in one row; 1440: text 5 cols left, sage panel 7 cols right | §4.1 + §4.2 | H1 · KK `hero-eclipse` (scrub structure) |
| 2 | Trust strip | 4 facts, 17 px, line icons: "Free delivery · 5–7 working days" · "10-day return or exchange · free pickup" · "Cash on Delivery · +₹199" · "90-day warranty · manufacturing defects" (`pages__faq.md`, `pages__return-refund-policy.md`, `pages__warranty-policy.md`) | 2 × 2 on stone (phone), 4-up row (desktop) | — | H2 · KK `trust-strip` |
| 3 | **Choose your pair** | Two series tiles on their own grounds: **Active** · "Built for movement. Made for more." · 3 colours · ₹5,499 · "Elastic lacing for easy entry" · Shop Active (3); **Ease** · "Opens wide on top. Adapts to you." · 2 colours · ₹4,299 · "Hook-and-loop strap" · Shop Ease (2) (`home.md`, product content, `collections.json`). Under them one slim marked line: "Coming soon: Everyday · Arrive · Women's range — Notify me" (toast) (`home.md`, `S-10`) | Two tall tiles side by side (phone 175 px each, cut-out shoe on its ground); desktop 2 × 6 cols | Tile shoe rises 6 px on hover / once in view | H3, S10 · OWN `home-chooser` |
| 4 | The range | All 5 cards (card component), label "All five pairs", "Shop all 5 →" (no FIRST500 line: owner decision 3) | Snap rail on phone (1.15 cards visible); 5-up on desktop | Reveal | H4, H7 · OWN `store-card` |
| 5 | **The Silwer Lining** | Eyebrow "The Silwer Lining" · H2 "Every feature, designed to keep pace with you." (`home.md`). Five cards, each **part first** (positive), then the reason with its source: ① **Midsole** — "Not just soft—purposefully absorptive." · the plantar fat pad: "By your mid-50s, it thins from 18mm down to roughly 9mm." (Jahss et al., Foot & Ankle International). ② **Toe box** — "Silwer's anatomically wide toe box is shaped around your foot at 50, not 25." · "72% of older adults are wearing the wrong shoe width right now." (American Podiatric Medical Association). ③ **Footbed** — "An anatomically mapped footbed… The right shape in the exact right place." · "30% of Indians experience a progressive arch collapse over time." (Indian Medical Association). ④ **Rocker sole** — "Our specific toe spring and heel angle create a precision rocker geometry." · "20% shorter stride after 50." (Menz et al., Age and Ageing; Body Science wording only, never home's "after 60"). ⑤ **Heel counter** — "An exceptionally firm heel counter securely locks your foot into a stable, neutral position." · Dr. Rahul Tiwari: "A firm counter provides stability and holds the foot in position through every step." (`pages__bodyscience.md`, `home.md`). Footnote 14 px, verbatim: "we're a footwear brand, not a medical provider, so we're not able to make claims about specific conditions." (`pages__faq.md`). Link "Read the Body Science ↗" | Phone: stacked cards, counter 1/5, part image on paper tile; desktop: pinned image left, rows right | §4.3 | H5 |
| 6 | **Version 8** | H2 "After 18 months and 8 versions, this is how we got there." · "We asked for complaints, not compliments, and we got them." · "What you are holding is the eighth version of our shoe, and it won't be the last." (`pages__our-story.md`). Founders: Pranjal Singh (Strategy & Growth), Pravaal Singh (Product & Operations), Saahil Chopraa (Brand & Communications) · one line `[Founder photos: needs client input]`. Tester notes pinned to parts, each labelled "Tester · prototype pair": Manoj Srivastava, Noida (toe box), Rohit Rajkumar, Pune (heel), Vimal Kapoor, New Delhi (longer walks), Ashok Soni, Gurugram (`home.md`, `H-10`). Link "Our Story ↗" | Side-profile shoe in a sticky panel ≤ 40 % (phone); centred shoe with notes around it (desktop) | §4.4 | H8, H6 (testers) |
| 7 | **Real walks · Real words** | Ratings row, verbatim per pair: Active Ink Blue 5.0 (6) · Ice Blue 5.0 (6) · Lime White 5.0 (5) · Ease Castle Grey 4.7 (11) · Kohl Black 5.0 (1) — no store-wide average. Three buyer reviews verbatim with their product: SS (Ink Blue), Anonymous (Ink Blue: "The ink blue colour looks really elegant."), Jagdish Nangia (Castle Grey). Three experts verbatim with credentials: Dr. Rahul Tiwari, Apurva Kulkarni, Dr. Swaroop Patel (`collections__all.md`, product content, `home.md`) | Ratings as a row of 5 capsule chips; quotes in a snap rail; experts as 3 cards (photos `[needs client input]`, initials until then) | Reveal | H6 |
| 8 | Compare | H2 "No other shoe checks every box." The honest table verbatim, 8 rows, columns Silwer / Orthopedic / Branded / Sports, "Partial" kept (`home.md`). Ends "Shop the collection · from ₹4,299" | Phone: Feature + Silwer + one chosen column, segmented control "Compare with: Orthopedic · Branded · Sports" (tap), 17 px; desktop: full table | Row reveal | H5 · OWN `shop-compare` |
| 9 | FAQ | 5 questions with the FAQ's own answers: Who is Silwer designed for? · How do I choose the right size? · What is your delivery timeline? · What is your return and exchange policy? · Do you offer Cash on Delivery (COD)? (`pages__faq.md`) | `<details>` accordion, 48 px rows, 17 px | — | H9 · KK `faq` |
| 10 | Capture | "Join the walk." · "New arrivals, expert tips and exclusive offers for the seasoned." (live footer, `audit/before/home-mobile.png`); labelled email field, 48 px button, consent line `[wording: needs client input]`; submit → toast | One row on stone | — | H10 · KK `capture` |
| 11 | Closing CTA | "Every mile deserves better feet." · "The ultimate upgrade for feet that refuse to slow down." (`home.md`) · "Shop Active · ₹5,499" / "Shop Ease · ₹4,299" · proof beside: "Free delivery · 10-day returns, free pickup · ★ 5.0 (6) on Ink Blue" | Sage band, assembled shoe small | The shoe's layers close once in view (echo of §4.1) | H11 · OWN `home-close` |
| 12 | Footer | Shell | — | — | S5, S6 |

### Collection (`/collections/all`)

| # | Section | Content (source file) | Layout (390 → 1440) | Motion | Carries · Pattern |
|---|---|---|---|---|---|
| 1 | Header | Breadcrumb "Home / Shop all"; eyebrow "5 styles · men's walking shoes"; H1 **"Every mile deserves better feet."** (`collections__all.md`); line "Men's walking shoes for 40+ in two series: Active ₹5,499 and Ease ₹4,299." (facts from `products.json`) | Compact: H1 32 px phone, 2 lines | H1 words rise once | C1 |
| 2 | Series chips + filters (sticky) | Chips "All 5 · Active 3 · Ease 2"; **Filters** bottom sheet: Colour (5, one each), Size 6–11 with in-stock counts per size from `products.json` (`available`), In stock only, Price as two chips "₹4,299 · Ease (2)" / "₹5,499 · Active (3)" (`C-4`); **Sort**: Featured, Price low–high, high–low, Rating; clear-all; no empty states (`products.json`) | 48 px chips; sticky under the header; sheet on phone, side rail on desktop | Grid reflows with Flip | C2 · Underneat `collection-grid` |
| 3 | Grid | The 5 cards, grouped under series headers in the "All" view: **Active** "Lace-up, set once · 3 colours" (Ice Blue, Ink Blue, Lime White), **Ease** "Open-top strap · 2 colours" (Castle Grey, Kohl Black; Castle Grey shows "Sizes 7–9 in stock") | Phone 2 columns, first card name and price inside 844 px; desktop: Active row 3 cards, Ease row 2 cards + an Ease series tile on ember | Card reveal per row | C3, C4 |
| 4 | Trust strip | One line under the grid's first row: "Free delivery 5–7 working days · 10-day returns, free pickup · COD +₹199" (§1 facts) | Stone capsule row, 15–17 px | — | C5 · KK `trust-strip` |
| 5 | **Side by Side** | H2 "Active or Ease? Part by part." (our line). Rows (verbatim from both product pages): Upper — Engineered jacquard mesh / Soft high-bulk knit · Closure — "Lacing: Set once, step in" / "Strap: Hook and loop" · Opening — wide-entry collar / "Open top, Adjustable volume" · Heel — "Firm, shaped support" / "Firm counter, pull tab" · Midsole — High-elastic EVA / High-elastic EVA (AceFoam™ named on the Ease page) · Outsole — TPR rubber / TPR rubber · Weight (UK 8) 310 g / 240 g · Drop 5 mm / 4 mm · Contact 85 % / 90 % · Toe spring 18 mm / 15 mm · Heel spring 12 mm / 10 mm · Stack 25 mm / 25 mm · Made for — "your morning jog, weekend sport and evening stroll" / "the morning walk, an afternoon in the garden". Ends: **"Shop Active · ₹5,499"** / **"Shop Ease · ₹4,299"** | Phone: 2 columns of 175 px under a ≤ 40 % sticky band with both stacks; desktop: pinned stage left, rows right | §4.5 (hero moment) | C6 · OWN `shop-compare` |
| 6 | Tester notes | Three verbatim tester notes labelled "Tester · prototype pair" (Manoj Srivastava, Rohit Rajkumar, Sanjeev Chopra) (`collections__all.md`, `C-10`) | Snap rail | Reveal | — |
| 7 | Next step | "Not sure of your size?" → size guide sheet (fit line + FAQ tip + chart `[needs client input]`) and WhatsApp; "How a Silwer is engineered → Body Science ↗"; two priced buy buttons | Sage band | — | C8 · OWN `shop-next` |
| 8 | Recently viewed | Session rail of cards; hidden when empty | Snap rail | — | C9 · KK `recently-viewed` |
| — | Bundles | n/a: no bundles or packs exist (`collections.json`, `products.json`) | — | — | C7 (n/a) |
| 9 | Footer | Shell, with "Join the walk." capture | — | — | S5, S6 |

### Product (`/products/silwer-active-ink-blue`)

| # | Section | Content (source file) | Layout (390 → 1440) | Motion | Carries · Pattern |
|---|---|---|---|---|---|
| 1 | **Buy block** (first screen) | Breadcrumb "Home / Active / Ink Blue" (one line). H1 "Silwer Active — Ink Blue"; type "Men's Walking & Jogging Shoes". Price row: **₹5,499** · MRP ₹5,999 struck · 8 % off · right: **★ 5.0 · 6 reviews** → `#reviews`; "Inclusive of all taxes". Gallery: 14 images, tile 1 = `-ink-blue-1` (pair on sage), then `-4, -2, -5, -7, -6, -3, -14, -8, -9…-13`; swipe with dots and "1 / 14", tap to zoom (product fix round 2: 10 per pair, the infographic cards with baked-in body-outcome text held back, `lib/product-content.js`). Colour "Ink Blue" + 3 photo swatches (Ice Blue, Lime White link to their pages). Size (UK / India) 6 7 8 9 10 11 in **one row** + "Size guide" (full words, `P-2`); fit line verbatim: "Silwer shoes fit true to size. If you are between sizes or have a wider foot, we recommend sizing up." Quantity stepper + **"Add to bag · ₹5,499"** (label "Choose your size" until a size is set; tapping it then scrolls to the sizes, `P-9`); **"Buy now"** secondary (toast). Policy line: "Free delivery in 5–7 working days · 10-day return or exchange, free pickup · COD +₹199". Under it: "Questions about fit? WhatsApp us" + Share (Copy link, WhatsApp, Facebook, X, Pinterest, Email) (`products.json`, `products__silwer-active-ink-blue.md`, policy pages) | Phone: title and price **above** the gallery (Kuru/Orthofeet order, audit benchmark), gallery 250 px, all of P3–P8 + policy line inside 844 px (map below); desktop: gallery 7 cols (2-up grid), sticky info column 5 cols (keep-list 14) | None on the buy block | P1–P10, P19 · OWN `pdp-main`, KK `product-main` |
| 2 | Delivery and payment | Pincode check (6 digits; result: "Standard delivery: free, 5–7 working days · Express ₹199, 3–4 working days · Cash on Delivery: +₹199 cash handling charge"; `[serviceability by pincode: needs client input]`); "Dispatched within 3 working days (Standard), 1 working day (Express)"; payment: "UPI and Cash on Delivery · Secure checkout · `[other methods: needs client input]`" (`pages__shipping-policy.md`, `pages__faq.md`, `live-dom-390.json`) | Stone card under the buy block | — | P11, P12 · KK `product-main` pincode |
| 3 | Highlights | "The Active Essential" + "A definitive shoe built for comfort that holds up - through your morning jog, weekend sport and evening stroll." + 4 highlights with line icons: "Foot-shaped toe box for natural splay" · "Adaptive midsole absorbs heavy impact" · "Precision rocker rolls foot forward" · "Quick-entry collar for easy access"; then "Slowing down isn't part of the plan." + its paragraph; how to put it on: "Lacing: Set once, step in" with the Quick-Entry Collar photo (`-ink-blue-11`) | 2 × 2 icon grid; paragraph 17 px | Reveal | P13, footwear "how to put on" |
| 4 | **Measured** | Spec rows verbatim: Weight (UK size 8) 310 g · Stack height 25 mm · Heel-to-toe drop 5 mm · Ground-contact area 85 % · Collar height 60 mm · Toe spring 18 mm · Heel spring 12 mm · Closure: Elastic lacing for easy entry. Note 14 px: "Lines show where each measure is taken; the photo is not to scale." | Phone: ≤ 40 % sticky photo, 48 px rows under it; desktop: photo pinned left, rows right | §4.6 (hero moment) | P14 (specs), footwear weight |
| 5 | **Made to last, part by part.** | "Seven parts, each made in a material we chose over a cheaper one. This is where the price of your pair goes." + the seven tiles verbatim: Outsole TPR rubber · Midsole High-elastic EVA · Insole Open-cell PU, Natural fabric lined · Upper Engineered jacquard mesh · Lacing Set once, step in · Lining Superior lycra · Heel counter Firm, shaped support; one line `[Lining and insole materials: confirm, client question 10]` | Exploded Ink Blue on paper with the tiles as a 2-column grid (phone) / beside it (desktop) | §4.7 | P14 (materials), footwear materials |
| 6 | Details | Accordions, 48 px rows, 17 px, verbatim: **Design** · **Material** · **Size & fit** (fit line; FAQ tip "Try shoes on later in the day… look for a thumb's width of space at the toe."; size chart UK/India 6–11 with foot length in cm `[needs client input]`; toe-box width `[needs client input]`) · **Care** "Hand wash only. Air dry. Brush off mud and clean gently with a damp cloth." · **What's in the box** `[needs client input]` · **Other information** (origin India; designed and marketed by Mymoai Care Private Limited; manufactured by RKD Products Pvt Ltd, Noida; customer care) | Open by default: Size & fit | — | P14, footwear size guide, fit, width, care, box |
| 7 | Compare | "No other shoe checks every box." The product page's own 7-row table verbatim (its "Easy on/off" row differs from home's: quote each page's own) | Same segmented control as home | Row reveal | P14 (support) |
| 8 | Reviews | "In their own words." · 5.0 · 6 reviews · bars (5★ 6, 4★ 0, 3★ 0, 2★ 0, 1★ 0) · the 6 reviews verbatim with names; "Write a review" (toast; fixes "Share you Experience!", `P-13`); photos `[reviews export: needs client input]` (`products__silwer-active-ink-blue.md`) | Summary card + list, "Show more" after 3 | — | P15, P4 target · KK `product-reviews` |
| 9 | Product FAQ | 5 questions with the FAQ's own answers: How do I choose the right size? · What is your delivery timeline? · What is your return and exchange policy? · Do you offer Cash on Delivery (COD)? · Are Silwer shoes suitable for people with foot conditions? (`pages__faq.md`) | Accordion | — | P16 · OWN `pdp-faq` |
| 10 | Cross-sell | "Explore more from the collection": Ice Blue, Lime White, Castle Grey, Kohl Black as cards (rating + quick add); no bundles exist | Snap rail / 4-up | — | P17 · OWN `pdp-pairs` |
| 11 | Recently viewed | Session rail | Snap rail | — | P19 |
| 12 | Sticky buy bar (phone) | Thumb · "Ink Blue · UK 8" (or "Choose your size") · **₹5,499** · "Add to bag" capsule. Appears only once the main Add to bag has scrolled out above; never at load, so it never covers the price (`P-1`); follows the picker state; hidden over the footer and dialogs | 64 px + safe area | 300 ms slide | P18 · KK `sticky-atc`, Underneat `pdp-bagbar` |
| 13 | Footer | Shell | — | — | S5, S6 |

**Footwear add-ons** (PAGE-ESSENTIALS): size guide with measurements → Product 6 (chart `[needs client input]`) · fit note → Product 1 under the sizes · width → Product 6 `[needs client input]` · materials → Product 5 · care → Product 6 · how to put on → Product 3 · weight → Product 4 · model's size: n/a (none stated) · discreet packaging: n/a · what's in the box → Product 6 `[needs client input]`.

---

## 6. Facts and gaps

**Rules.** Facts only from `source/`. Unknowns are visible `[needs client input]` tags (at most one short line per component above the footer; the full list in the footer's open-questions block). Ratings appear only verbatim with their count, per product. Brand claims are quoted as the brand's words, never restated as independent facts.

**Verified outside the crawl** (by the auditor's live checks, 2026-11-20/21, `audit/cro-probe/`): the announcement bar "Use code FIRST500 to get ₹500 off your order" (`audit/before/*.png`); review counts on the live cards and product pages; the product page's "COD* & UPI Available" with "*COD on eligible orders. ₹199 convenience charge applies." (`live-dom-390.json`); the capture line "New arrivals, expert tips and exclusive offers for the seasoned." (`audit/before/home-mobile.png`).

**Data choices made in this direction**
- Heel-to-toe drop: the spec line per product (Active 5 mm, Ease 4 mm); never one brand-wide number; never "5 to 6mm".
- Stride: Body Science wording "20% shorter stride after 50" with Menz et al.; home's "after 60" is not used.
- Hero labels avoid the two material conflicts: insole is "built with open-cell foam" (Material paragraph), lining is not named in the hero. The product page quotes the seven tiles verbatim with one confirmation line.
- AceFoam™ is named only on the Ease side (the Ease page names it); the Active midsole is "High-elastic EVA".
- Body Science stats chosen are the four with a named source and no condition attached; the balance row uses Dr. Tiwari's quote instead of the fall-risk statistic (no prevention implied).
- Testers vs buyers: only quotes whose text says so are labelled "Tester · prototype pair"; product-page reviews are labelled with their product. Castle Grey duplicates: at most one of each.
- Ease prices show ₹4,299 alone (no "MRP ₹0").
- Concept copy we wrote (owner to approve): "Men's walking shoes · 40+" (eyebrow), "Active or Ease? Part by part." (collection H2), "Choose your pair", "All five pairs", the alternative H1 in decision 2, and the short policy line wording (built from the policy pages, no new promise).

**The site must NOT say**
- Any relief, cure or prevention promise for a condition (pain, diabetes, arthritis, falls, plantar fasciitis…); no shopping by condition. "Premium cushioning for long-term relief" and "Goodbye, tired feet." are not used.
- A store-wide rating, pairs sold, customer counts, press or awards.
- "India's first footwear for the seasoned", "~500 million people over 40", "leading podiatrists… clinically backed" (client question 11; `C-9`).
- "Free COD", or COD without its ₹199 charge; an MRP for Ease.
- Live "X left" stock counts, countdowns, "selling fast", "bestseller".
- Any material name beyond the brand's own words; any width figure or cm size chart until supplied.
- "Shop Women", Everyday or Arrive as buyable.

**Open client questions** (from `source/missing.md` and `CRO-SPEC.md` §2)
1. Size chart: foot length (cm) per UK/India size 6–11; toe-box width guidance.
2. FIRST500 terms: minimum order, expiry, first order only, combinable with the MRP discount.
3. Payment methods beyond COD and UPI (cards, net banking, wallets, EMI).
4. Any figure to publish (pairs sold, customers); never invented.
5. Founder photos and permission; expert photo permission.
6. Reviews export with customer photos.
7. Remove the Castle Grey duplicate reviews.
8. Confirm Ease has no MRP (preview shows ₹4,299 only).
9. One heel-drop line; one stride wording (after 50 vs after 60).
10. Bill of materials: lining (bamboo vs lycra vs bamboo-lycra); insole (open-cell PU vs high-elastic EVA).
11. Support or drop: "India's first footwear for the seasoned", "~500 million people over 40", "leading podiatrists… clinically backed".
12. What is in the box (spare laces, insoles, bag).
13. Weight for sizes other than 8 (optional).
14. Launch timing and prices for the women's range, Everyday and Arrive.
15. Newsletter and WhatsApp consent wording.
16. Per-size stock display: default is not to show it.
17. Pincode serviceability (list or courier API) for free reverse pickup and Express.
18. **New:** may we cut the exploded-view photos (`*-8.webp`, `*-11.webp`) into layers for the Teardown and Side by Side? (They are the brand's own images; asked as a courtesy.)

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/`. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, each with a `Shopify port:` comment naming its Liquid file.

**Store shell from the starter:** `lib/bag.js` (mock bag drawer), `lib/track.js` (`data-track` → `dataLayer`), `lib/sticky-bar.js`, `[data-add]` buttons. Restyle them in this direction's language (capsules, series tiles, stone sheets); do not rebuild them.

**Concept-specific build notes**
- **Layer cut-outs (zero cost, own photos):** exact source files, measured part boxes, key recipes, export sizes and weights are in §4 "Teardown media" (key from the JPG originals; the Ease, Ice Blue and Lime White white midsoles need the brightness rule + morphological close; the side profile `-ink-blue-4` is cropped, not keyed). Scripts live in `preview/scripts/` (`parts.mjs`) and are committed; outputs in `preview/public/img/parts/`.
- **LCP:** a single pre-composited frame of the stack at its half-open spacing (state O, §4), on a transparent ground over the CSS sage panel, in the server-rendered HTML with `fetchpriority="high"`; the live layers replace it invisibly once decoded (`liveLayers`, §4.2).
- **Series worlds:** `data-series="active|ease"` on cards, tiles and panels sets `--world`; no scheme swap on `<html>`.
- **No dead ends (PATTERNS §2 rule 12):** build generic product pages for the other four pairs from `products.json` + their `content/` files (same sections, their own specs, tiles and reviews), so swatches, cards, search and cross-sell never drop the visitor on silwer.in. Body Science, Our Story, Journal and policy pages stay live links, marked ↗ before the tap (S10).
- **Data:** products and collections through `src/lib/data.js`; brand facts, policies and the verbatim lines in `src/lib/brand.js`, each with its `source/` file in a comment; the five Silwer Lining rows, the tester notes and the compare rows in one `src/lib/curation.js` with their source sentences.
- **Fonts:** self-hosted woff2, two families (Archivo instanced to `wdth` 100–125 / `wght` 600–700 with ₹; Atkinson Hyperlegible Next); no Mono, numbers in Archivo `tabular-nums` (§4 performance budget); `font-display: swap`, both preloaded.

**Targets:**
- Design rubric ≥ 32/40 with no dimension below 3; CRO checklist ≥ 17/20 with every ★ item met; phone motion gate PASS.
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95 (live: home 35, catalogue 63, product 42).
- No text under 14 px; body 17–18 px on phones; contrast ≥ 4.5:1; targets ≥ 48 px. Check 390 × 844, 390 × 664, 360 × 640, 1440 × 900, 1440 × 760, 1366 × 768.
- No horizontal overflow at 360 and 390 px. Works in Safari, Chrome and Firefox.
