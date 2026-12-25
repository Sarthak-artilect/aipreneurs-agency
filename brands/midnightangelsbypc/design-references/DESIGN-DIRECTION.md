# MidNight Angels by PC — Design Direction: **Sleep to Slay**

> Status: **approved**, 2026-11-15 (Sarthak). Every agent building this site reads this file first. It is locked.
>
> **Owner decisions (these override anything below):**
> 1. Concept: **Sleep to Slay**, as written.
> 2. Hero set: **Pretty Gangsta** opens The Get-Up (same set as the product page; kids twin for Make it a Match).
> 3. Policy lines: **quote the written policy pages verbatim**, not the cart text. COD: "Shipping charges on COD (Cash On Delivery) are extra 150/- per total order within India." (`policies__shipping-policy.md`), short form "COD: ₹150 extra per order". Returns: "15-day returns as store credit" (`policies__refund-policy.md`), with the ₹100-per-product deduction in the full returns text. Every COD `[needs client input]` and returns `[confirm]` marker in this file and in `CRO-SPEC.md` is resolved by this decision. Never use "Easy Returns" or "free COD above ₹2,000". The live conflict stays in the pitch as a fix.
> 4. Still open, keep as placeholders: founder photo, Shark Tank episode link, payment marks, email consent wording. FLAT150 appears only as an offer that exists (Home 8).
> 5. Fonts: Martian Mono is dropped (2 families: Anybody + Figtree with tabular numbers), per the motion budget.
> Facts come only from `../source/`. Research: `/research/sleepwear-loungewear-references.md` (patterns cited as R#). Audit: `../audit/report/{home,collection,product}.md` (issues cited as H-, C-, P-). Conversion spec: `CRO-SPEC.md` (must-have elements and the first phone screen of every page).
> §3 and §4: motion plan, phone translations and performance budget completed by `revamp-motion-director`, 2026-11-15.

## 1. Concept

**Sleep to Slay.** The store runs on the brand's own tagline. Every set has two lives: laid out on the sheet (**Sleep**) and worn out into the world (**Slay**). The home hero lets the visitor *get the set up*: scrolling lifts the flat-laid PJs off the sheet, the chest print opens like a window onto the same set worn on a sunny street, the word SLEEP turns into SLAY, and the whole interface switches from sheet-cream Sleep mode to Angel-pink Slay mode. Both modes are bright. "MidNight" is in the name; the page is never dark.

**The hinge, from evidence.**

| Evidence | What it shows | Source |
|---|---|---|
| The logo itself carries the tagline | Pink script "from Sleep to Slay" under the wordmark; pink "Mid", black "Night Angels by PC®" | `assets/web/brand/logo-1.webp` |
| The brand repeats it in its own words | "…bringing out the comfiest yet most stylish outfits from Sleep💤 to Slay🔥" (footer); meta description "Sleep to Slay with your favourite Lounge & Travel wear brand" | `content/home.md`, `pages.json` |
| The product copy describes both lives | "From any loungewear-related events or to grace your nighttime rest." "Experience luxurious, loud, trend forward comfort" | `products.json` (`pretty-gangsta-tshirt-pjs-by-pc`) |
| The About page names the range as sleep, lounge and travel wear | "a fresh, young and quirky company of sleep, lounge & travel wear… not only gives you comfort but makes you stand out too!" | `content/pages__about-us.md` |
| The photos already show both lives of one set | Flat-lays on white: Pretty Gangsta (`pretty-gangsta-tshirt-pjs-by-pc-4`), BE HOT (`be-hot-tshirt-pjs-by-pc-2`), Sardines (`sardines-tshirt-pjs-by-pc-10`). The same sets worn in bed (`be-hot-…-6`), at a café (`pretty-gangsta-…-9`), on a beach promenade (`sardines-…-1`), in a supermarket (`be-hot-…-4`) | `assets/web/products/`, `contact-sheet.jpg` |
| Two worlds in the catalogue | At-home sets: classic and bow shirt sets, satin, velvet (Classic Nightwear (Women) 31, BOW PYJAMAS 34; in the 77: Velvet 10, Satin 7). Out-in-the-world sets: Tshirt PJs by PC 16, Silly Sicily 11, Sweatshirt PJs by PC 5, shot on sunny coasts and in cafés | `collections.json`, `products.json`, `contact-sheet.jpg` |
| Slogan prints are the newest line and carry the voice | "Pretty Gangsta", "BE HOT" (print: "Plans for the day: be Hot"), "Soft Girl Era", "Baddie", "Pasta Club", "Hot Mommy Club" | `products.json`, product photos |
| Then everyone you love | Matching sets: Family Matching Pyjama Sets 18, All Couple Nightwears 17, Kids Nightwear 49, Classic Nightwears (Men) 12, MOM & BABY!; Pretty Gangsta has a kids twin (₹1,299–₹1,499, sizes 2–12) | `collections.json`, `products.json` |
| Girl-power founders | "Parina Chugh and Punya Chugh, (co-founders, entrepreneurs and sisters)"; "scores big for girl power"; "Featured on Season 2 of SHARK TANK INDIA"; "Started with only 1500/- rupees" | `content/pages__about-us.md` |

**World structure (home chapters).** 01 **SLEEP** (the sets you live in at home) → 02 **SLAY** (the slogan T-shirt PJs and print sets worn out) → 03 **MATCH** (the same prints for the kids, couples, mom and baby). Each chapter has its own mode and its own kinetic word.

**Where the "ahead of the market" feel comes from** (research synthesis, `research/sleepwear-loungewear-references.md`).
- **R3 Scroll-driven transformation, flat print → worn set:** the hero (The Get-Up). The research flagged it ⚠️ "only with real photos". The brand owns three flat-lay + worn pairs, so it is real.
- **R2 Kinetic slogan type:** one variable face (Anybody, width 50–150, weight 100–900) does the storytelling. SLEEP is set narrow and thin (drowsy), SLAY wide and heavy (loud). The same axes animate print names on the PDP title once, then rest.
- **R1 Chaptered worlds:** SLEEP · SLAY · MATCH chapters, each with one shoppable rail (Yestalgia chapters, Max Mara journey: structure only).
- **R7 "Who are you matching with?" bundler:** the PDP's hero moment and home chapter 03 (Printfresh, Little Sleepies). None of the Indian peers does it.
- **R4 App-like transitions:** View Transitions card → PDP: the card image grows into the gallery.
- **R5** bright palette where the prints supply the colour; **R6** shoppable look; **R10** honest fit line; **R12** Shark Tank strip; **R13** manifesto voice; **R14** free-shipping line in the bag.
- Left out, per the research: WebGL, sound, countdowns, endless marquees, dark grading (R17–R19).

**Three concepts considered**

| Concept | Premise | Evidence | Signature hero moment | Palette | Risk | Verdict |
|---|---|---|---|---|---|---|
| **A. Sleep to Slay** | Every set has two lives, on the sheet and out in the world; the site moves between them | Tagline in the logo and footer (`logo-1.webp`, `content/home.md`); flat-lay + worn pairs (`products/*`); "nighttime rest" + "loungewear-related events" (`products.json`) | **The Get-Up**: scroll lifts the flat-lay, the chest print opens onto the worn street photo, SLEEP morphs to SLAY, the site flips to Slay mode | Sheet cream + Angel pink (logo) + gingham red (prints) | Many Pretty Gangsta photos are night shots (car, stairwell); the Slay side could drift dark. Rule: daylight photos only in the hero, chapter leads and first gallery slot | **Chosen** |
| B. Postcards from the Med | The new prints as an Italian-summer trip, each set a postcard | Amalfi, Aperol Spritz, Pasta Club, Silly Sicily (11), La Dolce Vita, Vitamin Sea, Sardines; coast and café shoots (`products.json`, `contact-sheet.jpg`) | A postcard stack that flips from Amalfi to Sicily as you scroll | Lemon, sea blue, terracotta | Covers only part of the 77 women's sets; seasonal (the live home leads with Christmas, velvet, sweatshirts); the "Italian journey" look belongs to the Max Mara reference | **Rejected:** a campaign, not a store. Its prints live inside the SLAY chapter |
| C. The Whole Gang | One print for the whole family: her, the kids, couples, mom and baby | Family 18, Couple 17, Kids 49, Men 12, MOM & BABY!; Pretty Gangsta kids twin (`collections.json`, `products.json`) | One figure multiplies into a matching family as you scroll | Gingham red, cream, sea blue | The brand is women-first ("FOR HER" first in the menu, 77 women's sleepwear sets, "girl power"); twins exist for only some prints; the hero needs group photos the brand doesn't own | **Rejected** as the hero; kept as the PDP moment "Make it a Match" and home chapter 03 |

## 2. Tokens

Palette sampled from the brand's own files, then checked for contrast (WCAG ratios computed 2026-11-15). Refero is manual-only for us (`library/references/refero/README.md`: robots.txt blocks our agent, `catalog.json` is empty), so no Refero system was checked. The balance rule comes from the research instead (R5: "white or cream base, ink type, one sunny accent per chapter"; Halfdays, Ring Pop).

```css
:root {
  /* palette: sampled */
  --sheet:      #F7F2E8;  /* Sleep surface: the cream tee of Pretty Gangsta (#E4E0D4 sampled from pretty-gangsta-…-4), lifted to a page tone */
  --blush:      #FDEAF1;  /* Slay surface: logo pink at ~10 % on white */
  --angel:      #E05098;  /* logo "Mid" + "from Sleep to Slay" script (sampled #E05098 / #F070B0 from logo-1.webp). Fills, large display, focus ring. Never small text on light (3.26:1) */
  --angel-deep: #B8246E;  /* DERIVED: angel darkened. Primary button fill (sheet text 5.67:1), small pink text (5.35:1 on sheet) */
  --gingham:    #A0282E;  /* pyjama red of Pretty Gangsta / BE HOT (sampled #A02830). SLEEP chapter accent, Sale label. 6.63:1 on sheet */
  --sea:        #2B5C8A;  /* Pasta Club door blue (sampled #285888 from pasta-club-…-1). MATCH chapter accent. 6.27:1 on sheet */
  --plum:       #1F1420;  /* ink: plum-black, warmer than the logo's #080808. 15.96:1 on sheet, 15.45:1 on blush */
  --plum-2:     #5E4E5A;  /* secondary text. 6.94:1 on sheet, 6.71:1 on blush (no grey body text) */

  /* starter surface names: SLEEP mode (default) */
  --bg: var(--sheet);
  --ink: var(--plum);
  --metal: var(--angel-deep);   /* brand accent: primary buttons, active chips, price chips */
  --haze: #FFFFFF;              /* cards, drawers, sheets */
  --accent-line: #E3D9C8;       /* stitched hairlines, woven-label borders */
  --focus: var(--angel);

  /* type: Google Fonts only */
  --display: "Anybody", "Arial Narrow", sans-serif;  /* variable wdth 50–150, wght 100–900: SLEEP narrow-thin → SLAY wide-heavy. Echoes the tall condensed logo caps */
  --body: "Figtree", system-ui, sans-serif;         /* friendly geometric, clear at 14–16 px */
  --mono: "Martian Mono", ui-monospace, monospace;  /* sizes, counts, chest measurements, chapter numbers */

  /* motion */
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --t-fast: 240ms; --t-base: 600ms; --t-slow: 1100ms;

  --radius-card: 18px;   /* soft like a pillow corner (starter default 2px is too sharp) */
  --radius-pill: 999px;
}

/* SLAY mode: <html data-mode="slay">, set by The Get-Up at 55 % and by chapter 02 / the PDP */
:root[data-mode="slay"] {
  --bg: var(--blush);
  --accent-line: #F4C6D9;
  --focus: var(--angel-deep);
}
/* Chapter accents (data-chapter on the section, not the page) */
[data-chapter="sleep"] { --chapter: var(--gingham); }
[data-chapter="slay"]  { --chapter: var(--angel-deep); }
[data-chapter="match"] { --chapter: var(--sea); }
```

**Rules.** Body text is `--ink` or `--plum-2`, never grey on cream. `--angel` only as a fill, a ≥ 32 px display word, or a 2 px focus ring. Primary button: `--angel-deep` fill, `--sheet` text, 52 px tall. Secondary: 1.5 px `--ink` outline. No dark sections: the footer is `--sheet`. Photos are shown as shot, never darkened or tinted.

**Type use.** Display face only for the kinetic words (SLEEP / SLAY / MATCH, the PDP print name, "1500/-") and H1/H2. H1 on phones: Anybody `wdth 92, wght 760`, 30/34 px, max 3 lines. Body 16 px; small text 14 px minimum; line length 34–68 characters. Kinetic words sit in their own line box, sized so the widest state (wdth 150) fits 390 px minus gutters without wrapping.

Google Fonts URL for the page `<head>`:
`https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,100..900&family=Figtree:wght@400;500;600;700&family=Martian+Mono:wght@400;500&display=swap`

**Logo:** `source/assets/web/brand/logo-1.webp` (943×227, transparent, black and pink with the "from Sleep to Slay" script). Use it as it is on the light surfaces; never redraw, recolour or crop off the script. Favicon: `favicon-1.webp`.

**Brand graphics (CSS only, no new illustration):** a stitched hairline (dashed `--accent-line`) like a sheet seam; woven-label tags (small rounded rectangles with a folded corner) for trust facts and counts; a gingham cloth (two `repeating-linear-gradient`s in `--gingham` at 12 %) used only as the edge of the Sleep stage.

## 3. Motion principles

Completed by the motion director, 2026-11-15. The bar is KK's eclipse (`library/motion/RECIPES.md`): three layers change together. Phone rules: `library/motion/MOBILE-PARITY.md`.

| Rule | What it means here |
|---|---|
| **Fabric, not machines** | Things settle, lift, unfold and fold. Ease `--ease-out` (expo.out) for entrances, `--ease-inout` for anything that runs both ways (Get-Up tap, mode flip). No overshoot, no `back`/`elastic`/`bounce` eases. Distances ≤ 24 px outside the hero stage |
| **Calm until touched** | Each page has one self-playing opening (home: Get-Up settle ≤ 1.2 s, once per session; PDP: the print name sets once ≤ 0.9 s). After that, nothing moves unless the visitor scrolls, taps or hovers. No autoplay, idle loops, marquees, auto-sweeps, rotating bars or parallax at rest |
| **One hero moment per page** | Home: **The Get-Up**. Collection: **The Wardrobe Switch**. PDP: **Make it a Match**. Everything else is a quiet reveal, a word that sets once, or touch feedback |
| **The buying path never waits** | H1, proof line, CTA, price chip and the PDP buy block are in the server-rendered HTML, at full opacity, at their final position at first paint. They are never `[data-reveal]`, never inside a pinned or transformed wrapper, never start at opacity 0. Motion runs beside them. The CRO-SPEC §5 pixel budgets are fixed: no moment may change the height of anything in the first phone screen (all stages are fixed-size boxes; changes happen inside them with `clip-path` and `transform`) |
| **Nothing above the fold reveals** | `[data-reveal]` only on elements that start below the first viewport. Cards, chips and the first gallery photo in the first screen render finished |
| **Bright both ways** | Sleep mode (`--sheet`) and Slay mode (`--blush`) are both light. The mode flip is a background-colour change of `--t-base` (600 ms) on `<html>`. Nothing darkens, no photo gets a tint, overlay or filter |
| **Readable first** | Kinetic words that are also text (collection H1 word, PDP name) start legible (≥ wght 400, ≥ wdth 70) and are never hidden mid-morph for more than 240 ms per letter. Decorative words (SLEEP/SLAY/MATCH) are `aria-hidden` with a real heading beside them. Nothing below 14 px |
| **Phones first** | Every moment is drawn at 390 × 844 first. No pinning below 768 px (`PIN_MQ`); rails are native scroll-snap; hover effects have a scroll or tap equivalent with the same payoff frame. Both variants live in one `mm.add()` block per section |
| **Reduced motion** | Every moment has a finished frame (below). The mode flip still happens, instantly. Save-Data: the same finished frames plus no speculative image preloads (print windows on the grid off; Get-Up worn photo loads on first scroll or tap, not on idle) |
| **Off-screen = stopped** | Every timeline pauses when its section leaves view (`playInView` does this; scrubs are naturally idle). No `requestAnimationFrame` loop exists anywhere in the preview |
| **Cheap properties only** | Animate `transform`, `opacity`, `clip-path`, `font-variation-settings` (only inside a `contain: layout paint` box of fixed size) and the `--bg` token. Shadows: fade a pre-blurred pseudo-element's opacity; never animate `box-shadow` or `filter` (both show as dropped frames on the owner's 4K 30 Hz screen) |
| **Stack** | GSAP 3 + ScrollTrigger + Flip (already in `lib/motion.js`), Lenis on desktop only, cross-document View Transitions (already in `base.css`, 260/380 ms), CSS transitions for hovers and presses. No WebGL, no canvas, no video, no Motion library (one engine per page) |

**Duration tokens in use.** `--t-fast` 240 ms: presses, chips, sheets, header pill, sticky bars. `--t-base` 600 ms: crossfades, Flip reflows, mode flip, print windows, word sets on phone. `--t-slow` 1100 ms: the Get-Up opening, Get-Up tap play, chapter word sets on desktop. Hover-out and close: 0.66 × the open time.

## 4. Signature moments

Eight moments. Each names its helper: existing ones from `engine/starter/preview/src/lib/motion.js`; three `NEW HELPER`s are generic enough for the starter (signatures at the end of this section); brand-only code lives in `lib/mode.js` and the section files.

### 4.1 The Get-Up (home hero moment)

| | |
|---|---|
| **Where** | Home §1. A fixed-size stage card (sheet cream, gingham cloth edge) holds the Pretty Gangsta flat-lay tilted −6° with the word SLEEP across its top and the price chip "Pretty Gangsta · ₹1,799 · Add +" on its corner. As the visitor scrolls, the set straightens and lifts, a round window opens from the chest print onto the same set worn at a café, SLEEP becomes SLAY and the whole page turns from cream to blush. Scrolling back puts it back to bed |
| **Opening (plays itself once)** | After `document.fonts.load('200 1em Anybody')` (wait ≤ 400 ms; if the font is late, skip the opening and show the rest frame). SLEEP letters drop 16 px → 0 with opacity 0 → 1, stagger 60 ms, 900 ms `expo.out`; the flat-lay settles `y −8 → 0`, rotate −4° → −6°, 1100 ms `expo.out`, **starting at opacity 1** (it is the LCP candidate). Ends ≤ 1.2 s. Runs only when `scrollY === 0` at load and once per session (`sessionStorage`); later visits show the rest frame |
| **Scroll timeline (desktop ≥ 768 px)** | Hero section pinned (copy column + stage) for **120 vh** of scroll, `scrub: 0.6`. Progress: 0–0.30 straighten −6° → 0° and lift `scale 1 → 1.08`, shadow pseudo-element opacity 0 → 1 · 0.10–0.45 **SLEEP → SLAY** (`morphWord`: "SL" stays; E, E, P tip back `rotateX 0 → −90°` from the baseline and fade; A, Y rise from 60 % below; axes wdth 50 → 150, wght 200 → 900) · 0.25–0.85 window opens: worn photo (`pretty-gangsta-…-9`) under `clip-path: circle(r at x y)`, r 0 → 75 % (enough to clear the corners), origin = chest-print point from `lib/curation.js` · 0.40–0.85 the card fills its box: `clip-path: inset(6% round 18px) → inset(0 round 18px)` (the layout box never resizes; this replaces the brief's 1:1 → 4:5 change) · **0.55 `data-mode` sleep → slay** (`lib/mode.js`, both directions) · 0.85–1.0 the payoff frame holds. Copy column (H1, proof, CTA) does not move during the pin |
| **Touch / click** | Tap or click on the stage tweens the same timeline to the other end in 1.1 s `--ease-inout` (forward or back), disables its ScrollTrigger until scroll returns to the top or the hero leaves view, then re-enables and resyncs. Three set dots (8 px visible, 44 px hit area, inside the stage box): Pretty Gangsta (`-4` → `-9`), BE HOT (`be-hot-…-2` → `-4`), Sardines (`sardines-…-10` → `-1`). Switching uses `crossfade` (600 ms) on both images and the chip's name; the timeline keeps its progress; chip width is fixed so nothing shifts. All three are ₹1,799 |
| **Technique** | GSAP timeline + ScrollTrigger pin (`scrub()` helper with `pin: true`, `PIN_MQ`), `NEW HELPER morphWord` for the word, brand `lib/mode.js` for the flip, `crossfade` for set dots. Why GSAP: three layers in one scrubbed, reversible timeline with a callback at 55 % (the KK eclipse pattern); CSS scroll timelines cannot run the mode callback or the tap override |
| **Blend gotcha (builder)** | The flat-lay's white is removed with `mix-blend-mode: multiply` against the cream stage. The **img itself** must carry the transform. No ancestor up to the stage background may have `transform`, `opacity < 1`, `filter` or `will-change` (each makes a new stacking context, the multiply then blends against transparent and the white box shows). The fill-the-box clip goes on the stage background element, not on a wrapper. Fallback if this fails in Safari: build-time alpha versions of the 3 flat-lays (sharp, near-white → alpha, no AI) |
| **Phone translation (< 768 px)** | **Same three layers, no pin.** The timeline is scrubbed by the first **160 px** of page scroll (`start: 0`, `end: +=160`, `scrub: 0.4`), so the payoff frame lands while ≥ 75 % of the stage is still on screen. Re-timed so the word finishes before it scrolls away: word 0–0.35 (done by 56 px of scroll, word still visible), straighten/lift 0–0.40, window 0.15–0.90, mode flip at 0.55 (88 px). Tap to play forward/back 1.1 s, same as desktop; dots the same. Payoff frame: worn café photo filling the stage, SLAY wide-heavy, blush page, price chip in place. Never pinned, never a shrunken desktop stage; H1, proof and CTA (460–656 px) only move with the visitor's own scroll |
| **Reduced motion** | Finished Slay frame from first paint: worn photo fills the stage, SLAY at wdth 150 / wght 900, `data-mode="slay"`, the flat-lay as a 96 px inset labelled "Sleep" in the stage corner; dots swap instantly; no opening |
| **Cost** | JS ≈ 3 KB gz (section) + `morphWord` ≈ 1 KB. Media: flat-lay 720 w ≤ 60 KB (LCP, eager, `fetchpriority="high"`), worn photo 720 w ≤ 90 KB (preloaded on `requestIdleCallback` after load; Save-Data: on first scroll/tap). Other two sets: ≤ 150 KB each pair, loaded on dot tap only (desktop: on idle after the worn photo). LCP risk: low if the stage `<img>` and the H1 are in the prerendered HTML and the opening never sets opacity 0 on the image |

### 4.2 Kinetic words (home chapters SLEEP / SLAY / MATCH; PDP name; closing CTA)

| | |
|---|---|
| **Where** | Home §4, §5, §7: each chapter's big word sets itself once in its own personality as the chapter arrives. SLEEP sinks in narrow and thin, letters one by one like eyes closing. SLAY punches out wide and heavy. MATCH steps in pairs (MA · TC · H). PDP: "Pretty Gangsta" sets once on load from medium to its final wide-heavy cut. Home §12: "Sleep in it. Slay in it." replays SLEEP → SLAY on tap only |
| **Trigger and timing** | Desktop: once at `top 75%`. SLEEP: letters `y 24 → 0`, wght 100 → 200 at wdth 50, stagger 120 ms, 1100 ms `expo.out`. SLAY: wdth 100 → 150, wght 500 → 900, `scaleX .92 → 1`, 600 ms `expo.out`, no stagger. MATCH: pairs from `x ±16 → 0`, stagger 140 ms, 900 ms. Hover re-plays the set once (debounced; not again until the pointer leaves); then rest. SLAY chapter also sets `data-mode="slay"` while ≥ 50 % in view (`lib/mode.js`), back to sleep when it leaves. PDP name: on load after fonts, wdth 70 / wght 500 → wdth 100 / wght 800, 900 ms, legible throughout, inside a fixed line box |
| **Technique** | `NEW HELPER kineticSet` (returns a paused timeline of axes + per-letter transforms) fed to `playInView` (`replay: false`) and a `pointerenter` handler. Closing CTA: `morphWord` on tap. Why: `breatheType` scrubs wght/opsz continuously, which breaks "nothing moves at rest"; these words set once |
| **Phone translation (< 768 px)** | Same sets and same axes at the phone size, triggered by `playInView` at **50 % visible**, once; tap on the word replays it (replaces hover). Durations × 0.8 (SLEEP 880 ms, SLAY 480 ms, MATCH 720 ms). Each word's line box is sized to its widest state (SLAY at wdth 150 / wght 900) at 390 px minus gutters, so nothing wraps or collides. Payoff frame identical |
| **Reduced motion** | Words render at their final axes, no transforms; mode still switches with the SLAY chapter, instantly |
| **Cost** | JS ≈ 1.5 KB gz (`kineticSet`), 0 media. Font: no extra cost (Anybody is already the display face). LCP risk: none on home (below the fold); PDP name starts legible and in its final box, so it is a valid LCP text candidate |

### 4.3 Print window cards (every product card)

| | |
|---|---|
| **Where** | Every `store-card` (home rails, collection grid, PDP rail). At rest the card shows image 1. Touch it and a small round window opens from the chest print onto image 2 (the worn or flat-lay pair), a mini Get-Up |
| **Trigger and timing** | Desktop: `pointerenter` opens `clip-path: circle(0 → 80% at x y)` on image 2, 600 ms `expo.out`; `pointerleave` closes, 400 ms `--ease-inout`. Focus-visible on the card does the same (keyboard parity) |
| **Technique** | `NEW HELPER windowReveal(card, { origin, mode })`, CSS transition on `clip-path` driven by a class (no GSAP tick). Origin per image from `lib/curation.js`. Image 2 is `loading="lazy"` and excluded from `preloadNear` (already the case for `.card__img--alt`) |
| **Phone translation (< 768 px)** | **Rails:** the card that snaps to the centre opens its window (600 ms) and keeps it open while centred; it closes (400 ms) when another card takes the centre. Detected with `scrollsnapchange` where supported, else an IntersectionObserver on the rail (`threshold: 0.9`). **2-column grid:** the window opens when a card crosses a centre band of the screen (`rootMargin: -42% 0px -42% 0px`) and closes when it leaves the band, so at most one row is open at a time, driven only by the visitor's scroll. Same payoff frame (image 2 seen through the chest window). Tap still goes to the PDP |
| **Reduced motion** | No window; image 1 only, image 2 is in the PDP gallery. Save-Data: same |
| **Cost** | JS < 1 KB gz. Media: image 2 at 360 w ≤ 30 KB per card, loaded only when the card is within one screen of the band/centre. LCP risk: none (image 2 never loads before first paint) |

### 4.4 Make it a Match (PDP hero moment; home chapter 03; collection band)

| | |
|---|---|
| **Where** | PDP §5 (hero moment), Home §7, Collection §6. Chips "Just me · + Mini" ("+ Partner" only where a couple twin exists). Tapping "+ Mini" makes room: the main set's photo slides to share the frame and the kids' twin (`pretty-gangsta-kids-tshirt-pjs-by-pc-1`) steps in beside it with its own price and size picker; the button becomes "Add both to bag" |
| **Trigger and timing** | Tap/click on a chip. `flipReflow` 600 ms `power3.out`: main photo 100 % → 50 % width, twin enters `x 24 → 0` + opacity 0 → 1 (Flip `onEnter`), second picker appears below with the same entry. Chip pill indicator slides 240 ms. "Just me" reverses (400 ms). On "Add both", two folds (§4.7) run 120 ms apart |
| **Technique** | `flipReflow` (existing) + CSS for the chip indicator. Why Flip: the layout really changes (two pickers, two prices); Flip animates it without hand-measured tweens |
| **Phone translation (< 768 px)** | Same tap and Flip, same 600 ms: two photos side by side (≈ 170 px each), each with its picker and price; the section grows downward only (it starts below the first screen, ≈ 860 px, so the buy block never moves). Home/collection: one pair per snap slide; the pair's chip works per slide. Payoff frame: both sets side by side with two prices and "Add both to bag" |
| **Reduced motion** | Instant layout swap, no slide or fade |
| **Cost** | JS ≈ 1.5 KB gz (section). Media: twin photo 400 w ≤ 40 KB, loaded when the section is within one screen (`preloadNear`). LCP risk: none |

### 4.5 The Wardrobe Switch (collection hero moment)

| | |
|---|---|
| **Where** | Collection §1–2. Chips All 77 · T-shirt PJs 16 · Printed sets · Satin 7 · Velvet 10. Tap one: the line word in the H1 ("For Her: **All Sleepwear**") changes to the chosen line in that line's own type personality, the fabric note swaps, and the grid reshuffles to show only that line |
| **Trigger and timing** | Tap/click. H1 word: `morphWord` 600 ms (outgoing letters tip back, incoming rise, stagger 30 ms; axes per line: All wdth 92 / wght 760 · T-shirt PJs 150/900 · Printed sets 100/700 · Satin 70/400 · Velvet 120/600). Fabric note: `crossfade` 600 ms. Grid: `flipReflow` 600 ms. All three start together; the H1's accessible text updates at once (the visible letters are `aria-hidden` during the morph) |
| **Technique** | `morphWord` (NEW) + `crossfade` + `flipReflow` (existing). The H1 word sits in a fixed 2-line box sized to the longest line name at its axes, so the chips below never move (CRO-SPEC §5: chips 256–300 px) |
| **Phone translation (< 768 px)** | Same three layers on tap, same payoff frame. Flip only the cards inside or within 200 px of the viewport (≈ 6); the rest swap instantly, so the reflow stays smooth at 4× CPU. Duration 480 ms. If the visitor taps a sticky chip deep in the grid, the page first scrolls to the grid top (`smoothScrollTo`, 400 ms) and then reflows. Fixed H1 box at 390 px, max 2 lines at 30 px |
| **Reduced motion** | Word, note and grid swap instantly |
| **Cost** | JS ≈ 2 KB gz (section) + Flip (in the shared bundle). Media: none new (cards already lazy). LCP risk: none (first-screen cards render finished; the morph only runs on tap) |

### 4.6 The 1500/- tag (home founders band)

| | |
|---|---|
| **Where** | Home §9. A woven-label tag reading "1500/-" in huge Anybody hangs from a stitch and swings into place once as the band arrives; the verbatim sentence "Started with only 1500/- rupees" and the Shark Tank line rise word by word beside it. No counter (it would imply data) |
| **Trigger and timing** | Desktop: once at `top 70%`. Tag: `rotate −14° → −3°` from a top-centre origin, `y −24 → 0`, 1100 ms `expo.out` (settles, no overshoot). Words: `wordRise` stagger 35 ms, 1100 ms. Hover on the tag nudges it −3° → 0° → −3° once (600 ms) |
| **Technique** | GSAP tween via `playInView` (`replay: false`) + `wordRise` (existing). The same tag swing (shorter: −8° → −3°, 600 ms) is the reveal for the print-studio tags in Home §6 |
| **Phone translation (< 768 px)** | Same swing and word rise, `playInView` at 50 % visible, once; tap the tag for the nudge (replaces hover). Payoff frame identical |
| **Reduced motion** | Tag at −3°, words static |
| **Cost** | JS < 0.5 KB. Media: none (founder photo slot is a placeholder until the client sends one). LCP risk: none |

### 4.7 Set into the bag (all pages)

| | |
|---|---|
| **Where** | Every add: card quick add (after the size sheet), hero price chip, PDP buttons, Make it a Match. The set's image folds in half like a pyjama set going into a drawer and drops into the bag icon; the count ticks; the bag drawer slides open |
| **Trigger and timing** | Tap/click on add (touch-triggered only). The button shows "Added" at once (0 ms). A clone of the image: `scaleY 1 → .5` (fold, 160 ms `--ease-inout`), then travels to the visible bag icon with `scale → .18`, opacity → 0 (240 ms `expo.out`); total ≤ 400 ms. Bag count bumps `scale 1 → 1.15 → 1` (240 ms, not a bounce ease). The drawer starts opening at 250 ms (overlaps), so the visitor never waits |
| **Technique** | Brand code, no new starter helper: a ≈ 30-line `foldTo(source, target)` GSAP timeline called from the brand's `addToBag` hook (`lib/ui.js`). Target = first visible element of `[data-bag-icon]` (header bag, or the sticky bar's bag on phones when the header is hidden); if none is visible, skip the flight and open the drawer |
| **Phone translation (< 768 px)** | Same fold and flight, same ≤ 400 ms, aimed at the sticky bar's bag when the header is hidden. Payoff: count bumps, drawer opens |
| **Reduced motion** | No clone; count updates, drawer opens instantly |
| **Cost** | JS < 1 KB. Media: none (clones the loaded image). LCP risk: none |

### 4.8 Card → PDP View Transition

| | |
|---|---|
| **Where** | Collection grid, home rails, PDP rail. Tapping a card: its image grows into the PDP gallery's first photo, the rest of the page crossfades |
| **Trigger and timing** | Navigation. The clicked card's image gets `view-transition-name: pdp-hero` on `pageswap`; the PDP's first gallery image has the same name on `pagereveal`. Group 380 ms `--ease-out`; root 260/380 ms (existing `base.css`). Only one element is named per navigation |
| **Technique** | Cross-document View Transitions (existing `@view-transition { navigation: auto; }` in `base.css`), 0 KB. Firefox and older Safari: instant navigation |
| **Phone translation (< 768 px)** | Same, 380 ms (the card image grows from its rail or grid slot into the 260 × 325 gallery slot). Payoff frame identical |
| **Reduced motion** | Already handled in `base.css` (animations off) |
| **Cost** | 0 KB. LCP risk: low; the PDP's first image must still be eager + `fetchpriority="high"` in the HTML, the transition only borrows it |

### Quiet motion (not moments)

| Element | Desktop | Phone | Reduced motion |
|---|---|---|---|
| Reveals below the fold (`initReveals`, `[data-reveal-group]` 90 ms) | Fade-up 16 px, 600 ms | Same | Shown at once |
| Header (`hideOnScroll`) + Sleep/Slay pill | Hide/show 240 ms; pill crossfades on mode change | Same | Instant |
| Announcement bar | Slide 240 ms on arrow tap; no autoplay | Swipe or tap | Instant swap |
| "Which one is mine?" pillow tiles | Hover `scale 1.03`, 240 ms | Press `scale .97`, 120 ms | No scale |
| Buttons, chips, size pills | Press `scale .97` | Same | No scale |
| Bottom sheets, bag drawer, sticky bars | Slide 240 ms `--ease-out` | Same | Instant |
| Rail arrows (`mountRailArrows`) | ≥ 768 px only | Native swipe + dots | — |
| Lenis (`initLenis`) | Desktop only | Native scroll | Off |

### Phone parity table

| # | Moment | Desktop technique | Phone technique (< 768 px) | Same payoff frame? | Phone cost |
|---|---|---|---|---|---|
| 4.1 | The Get-Up | Pinned 120 vh scrub, 3 layers + mode flip at 55 %; tap plays 1.1 s | No pin; same timeline scrubbed by first 160 px of scroll, word re-timed to finish by 56 px; tap 1.1 s | Yes: worn photo fills stage, SLAY, blush, chip | ≈ 4 KB JS; +90 KB worn photo on idle |
| 4.2 | Kinetic words | `kineticSet` at top 75 %, hover re-plays | `playInView` at 50 %, tap re-plays, × 0.8 time | Yes | ≈ 1.5 KB JS |
| 4.3 | Print windows | Hover/focus clip circle 600 ms | Rail: centred snap card opens; grid: centre band opens one row | Yes: image 2 through the chest window | < 1 KB JS; ≤ 30 KB per opened card |
| 4.4 | Make it a Match | Chip tap → `flipReflow` 600 ms | Same, side-by-side 170 px photos; one pair per snap slide on home/collection | Yes | ≈ 1.5 KB JS; ≤ 40 KB twin photo |
| 4.5 | Wardrobe Switch | `morphWord` + `crossfade` + `flipReflow` 600 ms | Same, Flip limited to ≈ 6 visible cards, 480 ms | Yes | ≈ 2 KB JS |
| 4.6 | 1500/- tag | Swing + `wordRise` at top 70 %, hover nudge | `playInView` at 50 %, tap nudge | Yes | < 0.5 KB JS |
| 4.7 | Set into the bag | Fold + flight to header bag ≤ 400 ms | Same, to sticky-bar bag when header hidden | Yes | < 1 KB JS |
| 4.8 | Card → PDP | Cross-document View Transition 380 ms | Same | Yes | 0 KB |

### New helpers for the starter (`engine/starter/preview/src/lib/motion.js`)

| Helper | Signature | Why generic |
|---|---|---|
| `NEW HELPER morphWord` | `morphWord(el, { from: 'SLEEP', to: 'SLAY', keep = 'auto', axes: [{ wdth, wght }, { wdth, wght }], duration = 0.6, stagger = 0.03 }) → gsap.Timeline (paused)` | Kinetic word swap is a row in MOBILE-PARITY §1; any brand with a binary (KK Luna/Solaris, Underneat 9 AM/9 PM). Keeps shared leading letters, tips the rest out and new ones in, tweens variable axes inside a fixed `contain: layout paint` box; screen readers get the final word. Reduced motion: final word, final axes |
| `NEW HELPER kineticSet` | `kineticSet(el, { from: { wdth, wght }, to: { wdth, wght }, letters: 'each' \| 'pairs' \| 'none', y = 24, duration = 1.1, stagger = 0.12 }) → gsap.Timeline (paused)` | A one-shot variable-font set; pairs with `playInView`. `breatheType` scrubs forever, which breaks "calm until touched" |
| `NEW HELPER windowReveal` | `windowReveal(card, { origin: [x%, y%], mode: 'hover' \| 'snap' \| 'band', open = 0.6, close = 0.4 }) → cleanup()` | Any two-image product card; carries its own phone translation (snap/band) so builders can't ship a hover-only effect |

Brand-only: `lib/mode.js` (`data-mode` at 55 % of the hero + chapter overrides). It is the third brand with a scheme flip (KK `sky.js`, Underneat `scheme.js`); note in `LEARNINGS.md` as a candidate starter helper after this build.

### Video, canvas, WebGL

- **No video hero.** The concept is the brand's own flat-lay → worn photo pairs; a loop would add 1–4 MB and fight "nothing moves at rest". No new media is generated.
- **No canvas, no WebGL** in the preview, so no pixel budget applies. **Phase-2 upsell:** a cloth simulation of the flat-lay lifting off the sheet (three.js, the real set scanned or photographed as a texture), capped at ≈ 1.4 MP on phones and ≈ 3 MP on desktop, loop stopped off-screen.

### Performance budget (page set; MOBILE-PARITY §2 is the floor)

| Measure | Budget (phone, 4G, CPU 4×) | How |
|---|---|---|
| JS, gzipped, per page | ≤ 110 KB total: GSAP + ScrollTrigger + Flip ≈ 55 KB; brand motion code (sections + `mode.js` + 3 new helpers) ≤ 18 KB; app code (bag, ui, track, sticky bar, sections) ≤ 37 KB. Lenis (5.5 KB) loaded by dynamic `import()` only under `DESKTOP_MQ` | Module scripts `defer`; nothing blocks first paint |
| Hero media, home first screen | ≤ 140 KB: flat-lay 720 w ≤ 60 KB (eager, `fetchpriority="high"`), logo ≤ 15 KB, LQIP for the rest. Worn photo ≤ 90 KB after load (idle). Other set pairs only on dot tap | `srcset` 480/720/1080 w; `sizes` set on every image (audit H-11) |
| Hero media, PDP first screen | First gallery photo (`-9`) at 520 w ≤ 70 KB eager; the 0.3 peek photo lazy-eager ≤ 50 KB; twin photo only near view | ≈ 1.3 photos at 260 × 325 px, 2× DPR |
| Collection first screen | First 2 card images at 360 w ≤ 35 KB each, eager; rest lazy; image 2 per card only near the band | — |
| Total page weight on load | ≤ 600 KB home, ≤ 500 KB collection and PDP (live: 7.1–7.2 MB) | — |
| Fonts | **At most 2 families**, self-hosted woff2, Latin subset, `font-display: swap`, `<link rel="preload">` both: Anybody variable (wdth 50–150, wght 100–900) ≤ 75 KB; Figtree variable (400–700) ≤ 30 KB. Metric-matched fallbacks (`size-adjust`, `ascent-override`) for "Arial Narrow" and system-ui so the 3-line H1 doesn't shift. **Martian Mono is a third family: not loaded.** Its role (sizes, counts, chart numbers, chapter numbers) uses Figtree 500 with `font-variant-numeric: tabular-nums` and +0.04 em tracking (art director to confirm) | No Google Fonts request in production |
| LCP element in server-rendered HTML | **Yes, required.** Home: the stage flat-lay `<img>` or the H1, both prerendered into `index.html` (Vite build prerenders the hero `render()`; LEARNINGS item 1). Collection: first card image. PDP: first gallery image + H1 | LCP ≤ 2.5 s on Lighthouse mobile; render delay is what cost KK/Underneat (73–78) |
| Lighthouse mobile | Performance ≥ 85 every page; CLS ≤ 0.1; TBT ≤ 200 ms | — |
| Motion gate | `node engine/tools/motion-parity.js midnightangelsbypc` PASS: phone/desktop pixel-motion ratio ≥ 0.6, ≤ 10 % frames over 50 ms, 0 px overflow at 390 px, reduced-motion pass with nothing at opacity 0 | — |
| Owner screens | Check by eye on a MacBook Air at 2× and a 4K 30 Hz monitor before calling it smooth: Get-Up scrub, mode flip and Wardrobe Switch reflow. At 30 Hz keep `scrub` lag (0.6 desktop) so steps blend; no `box-shadow`/`filter` animation; `will-change` only during an active tween | — |
| Third parties | None in the preview (no GTM, pixel or Clarity; `track.js` writes to `dataLayer` only) | — |

## 5. Pages

Routes in `../client.json`. Pages stay as pre-chosen: home; collection `all-sleepwear-women` (the menu's FOR HER, 77 sets, holds both worlds); product `pretty-gangsta-tshirt-pjs-by-pc` (the hero set, 12 photos, a kids twin, a verbatim review).

**Card data everywhere (one `store-card` component; pattern: OWN `store-card`, KK `option-picker`):** short name (title before " - ", e.g. "Pretty Gangsta"), line label ("Tshirt PJs by PC" or the product type), price from `price_min` as "₹1,799" ("from ₹1,299" when variants differ), compare-at shown only when it is higher than the price (the velvet cards' lower compare-at is a data error, audit H-9), size range first–last from `options` ("S–3XL"), review count only where the live collection shows it (e.g. Sardines "7 reviews", `content/collections__all-sleepwear-women.md`), **never "214 reviews"**, no stars without a rating value. Image 1 = the brightest on-model daylight photo (builder picks, critic checks: no night shot first, faces not cut), image 2 = the print-window image. Quick add "+" (44 px) opens a size sheet → bag drawer. At most one badge: "Sale" where `on_sale` is true. Names drop the "- Tshirt PJs by PC" suffix (audit C-7).

### Shell (every page)
| Section | Content (source file) | Layout | Motion | Carries |
|---|---|---|---|---|
| Announcement bar | Three messages, changed by tap or swipe, no autoplay (calm until touched): "Free shipping on all prepaid orders" (cart: "Get FREE SHIPPING on all prepaid orders.") · "As Seen On SHARK TANK INDIA" (live bar) · "15-day returns as store credit" `[confirm wording]` (`policies__refund-policy.md`). Drops "Easy Returns Available" | 32 px stitched band, `--ink` 14 px text | none at rest; slide on tap | S1 |
| Header | `logo-1.webp`; 7 items rebuilt from `navigation.json` (live: 56 links): **For Her** (`all-sleepwear-women`, 77) · **T-shirt PJs by PC** (16) · **Matching Sets** (Family 18 · Couple 17 · Mom & Baby) · **Kids** (`kids`, 49) · **For Him** (Classic 12 · Co-ords 10 · Bomber 9) · **Christmas PJs** (6) · **Meet the Founders**. "SPOTTED in Bigg Boss House" (5) sits inside For Her. Search, account (toast), bag with live count, a small Sleep/Slay pill that mirrors `data-mode` | 56 px; phone: menu left, logo centre, search + bag right | hides on scroll down, returns on scroll up | S2, S4 |
| Search overlay | Over `products.json` (251 products; exclude `personalise-your-nightwear`); "Popular" = real collection names (Tshirt PJs by PC, Silly Sicily, Family Matching Pyjama Sets, Christmas PJs) | full-screen sheet on phone | sheet slide `--t-fast` | S4 |
| Bag drawer ("the folded sheet") | Starter `lib/bag.js`: lines with size, qty, remove, subtotal; "Free shipping on all prepaid orders"; COD line `[needs client input: ₹150 per COD order, or free above ₹2,000?]`; "15-day returns as store credit" `[confirm]`; a "Make it a match" suggestion when the line has a twin; Checkout → "not in this preview" toast | right drawer, `--haze`, stitched top seam | §4.7 | S3 |
| Sticky phone bar | Home and collection: "Shop women's PJs · 77" + bag, once the hero CTA leaves. PDP: §5 Product row 13 | 64 px bottom bar, safe-area padding | slide up `--t-fast` | S7 |
| WhatsApp path | One number until the client picks: +91 7428384525 (Mon–Sat 10:00am–7:00pm, `pages__contact-us.md`), prefilled message; a line in the footer and under the PDP button, not a floating bubble over content (audit P-2, C-10) | inline links | — | S5 |
| Footer | Sheet cream, never dark. Columns: Shop (the 7 menu items) · Help (FAQs, Contact Us, Place Exchange/Return Request, Exchange/Return Policy, Shipping, Refund, Privacy, Terms; `navigation.json`) · Contact (WhatsApp +91 7428384525, help@midnightangelsbypc.com, "Night Angels By PC, … Sector-37, 122004 Gurugram HR", Instagram @midnightangelsbypc, Facebook) · payment marks `[needs client input]` (COD named). Brand line verbatim: "…from Sleep💤 to Slay🔥". One "Open questions in this preview" block lists every client question (§6) | 4 columns desktop, accordion phone | — | S5, S6 |
| Meta | Home `<title>` "Printed PJs for Women & Matching Family Sets · MidNight Angels by PC"; collection "Women's Sleepwear & Printed Pyjama Sets · MidNight Angels by PC"; product "Pretty Gangsta T-shirt PJs · MidNight Angels by PC"; specific meta descriptions from facts; OG = a product photo, not the logo; one H1 per page; cart labels are not headings (audit H-10, H-12, P-6) | `<head>` | — | S8 |
| Tracking | `data-track` names from `MEASUREMENT.md` on every CTA, add, form and WhatsApp link | — | — | S9 |
| Honest links | Unbuilt pages marked; tapping shows a "Not in this preview" toast; never sends the visitor to the live site | — | — | S10 |

### Home
Target length ≤ 7 phone screens (live: 11.6). The order follows the three worlds; a way to buy is in every screen.

| # | Section | Content (source file) | Layout | Motion | Carries |
|---|---|---|---|---|---|
| 1 | Hero: **The Get-Up** | Kinetic SLEEP → SLAY (decorative, `aria-hidden`; the logo script says the same). **H1:** "We make printed PJs for women, and matching sets for the whole family." **Proof line:** "As Seen On SHARK TANK INDIA · EST. 2017 · MADE IN INDIA" (`pages__about-us.md`, live bar). **Primary CTA:** "Shop women's PJs · 77" → collection. **Secondary link:** "Matching sets for kids & couples →". Stage: flat-lay `pretty-gangsta-…-4` → worn `pretty-gangsta-…-9`; price chip "Pretty Gangsta · ₹1,799 · Add +" (opens the size sheet) | Phone: word + stage (≈ 360 px), then H1, proof, CTA. Desktop: copy left, stage right | §4.1 | H1, H4 (price chip), H6 (proof line) |
| 2 | Trust strip: woven labels | Four labels: "Free shipping on all prepaid orders" · "Delivered in 5–7 working days" ("Standard Shipping time is 5-7 working days", `pages__faqs.md`) · "15-day returns as store credit" `[confirm]` · "MADE IN INDIA". COD stays in the bag drawer until confirmed | Phone 2×2 grid; desktop one row (pattern: KK/Underneat `trust-strip`) | static | H2 |
| 3 | "Which one is mine?" | Six pillow tiles with real counts from `collections.json`: For Her 77 · T-shirt PJs by PC 16 · Family Matching 18 · Couple 17 · Kids 49 · For Him 12. One daylight photo per tile from `assets/web/products/` | Phone 2×3 grid, desktop 6 across (pattern: Underneat `shop-by-need`, KK `category-portals`) | hover/tap: the pillow "fluffs" (scale 1.03) | H3 |
| 4 | Chapter 01 **SLEEP** | Kinetic SLEEP (gingham accent). Line from the About page: "the comfiest yet stylish set of outfits that not only gives you comfort but makes you stand out too!" Rail of 6 at-home sets with quick add, from `all-sleepwear-women`: Hearts On Display Nightwear ₹2,300 · Stripes Bow Nightwear ₹1,500 (Sale, was ₹1,700) · Lilac Bows Nightwear ₹1,500 (Sale) · Silly Sicily Polkas Nightwear (Pink) ₹2,000 · one satin and one velvet set (prices from `products.json`). Lead photo: an at-home shot (`home-image-7.webp`) | Phone snap rail with a "See all 77" end card; desktop 4-up | §4.2; cards §4.3 | H4 |
| 5 | Chapter 02 **SLAY** | Kinetic SLAY (Angel accent; `data-mode="slay"` while in view). Line: "luxurious, loud, trend forward comfort" (`products.json`). **Shop the look:** `amalfi-tshirt-pjs-by-pc-1` (beach) with one hotspot → Amalfi ₹1,799. Rail: the 16 Tshirt PJs by PC at ₹1,799 with quick add, print names large | Phone: look photo full width, then snap rail; desktop: look left, 2×3 grid right (pattern: KK `shop-the-look`) | §4.2; hotspot dot static until tapped | H4 |
| 6 | What makes it different: the print studio | A tee close-up (`pretty-gangsta-tshirt-pjs-by-pc-5`) with four woven tags, each verbatim: "Exclusive Hand Drawn Designs" (product highlights) · "entirely handmade" (`pages__about-us.md`) · "Pure Cotton lycra (top) \| Cotton Rayon (bottom)" (Tshirt PJs, `products.json`) · "No Shrinkage / No Colour Bleed" (product highlights). Plus the size fact "T-shirt PJs in S to 3XL" | Phone: photo, then the tag list; desktop: tags around the photo | tags swing in once at 50 % in view | H5 |
| 7 | Chapter 03 **MATCH** | Kinetic MATCH (sea accent). Make it a Match pairs, real twins only (`products.json`): Pretty Gangsta ₹1,799 + Kids from ₹1,299 · Amalfi + Kids · Sardines + Kids · Hearts On Display ₹2,300 + Kids from ₹1,550. Links: Family Matching Pyjama Sets (18), Couple (17), MOM & BABY! | Phone: one pair per snap slide (two photos side by side, two prices, "Add both"); desktop: 3 pairs | §4.4 | H4, H7 |
| 8 | Offers that exist | One band, three real items: "New here? FLAT150: flat ₹150 off your first order" (`pages__special-offers-discount-codes.md`, with its small print "not applicable on sale or stock clearance", "cannot be combined") `[confirm FLAT150 is live]` · "Bachelorette or pyjama party? Bulk orders on WhatsApp +91 9871584456" (the live card line, now said once, audit H-8) · "Personalise your nightwear" → the personalisation page (₹250 add-on) | Phone: stacked woven labels; desktop: 3 columns | static | H7 |
| 9 | Founders + proof: **1500/-** | Tag: "Started with only 1500/- rupees" (§4.6). Verbatim: "Featured on Season 2 of SHARK TANK INDIA, the founders shared their journey of building the brand from scratch and supporting their family through a crisis." Names: Parina Chugh and Punya Chugh, sisters, EST. 2017. Brand claim quoted as theirs: "over 100K+ happy and fun customers". Verbatim review: Roshini, "Just received these stunners": "Amazing amazing amazing, what a bomb collection..completely in love bought all 6 new designs. Please keep launching more and more." (`products__pretty-gangsta-…md`). Founder photo `[needs client input]`; Shark Tank episode link → open question (§6), the line links to the About page meanwhile. Replaces the empty grey Shark Tank box (audit H-3). CTA "Meet the founders" | Phone: tag, story, review card; desktop: photo slot left, story right | §4.6 | H6, H8 |
| 10 | FAQ | Five Q&As verbatim from `pages__faqs.md` and `policies__refund-policy.md`: "How do I select my size?" · "I just placed my order. When will I receive it?" · "Do you ship internationally?" · "How can I track my order?" · returns (store credit within 15 days, ₹100 per product, exclusions) | accordion, 1 column (pattern: KK `faq`) | native `<details>` | H9 |
| 11 | Capture | Heading verbatim "Get Exclusive Offers & Discounts"; line "Drop your email below & we will notify you first whenever we launch something new & special offers". One email field, button "Notify me", consent line `[needs client input]`, success toast. FLAT150 shown as the reward only if the owner says so | single row (pattern: KK `capture`) | — | H10 |
| 12 | Closing CTA | "Sleep in it. Slay in it." Kinetic SLEEP → SLAY replays on tap only. Primary "Shop women's PJs · 77"; secondary "Shop T-shirt PJs · ₹1,799" | centred band on `--blush` | word morph on tap | H11 |
| — | Footer | Shell | | | S5, S6 |

### Collection (`all-sleepwear-women`)
| # | Section | Content (source file) | Layout | Motion | Carries |
|---|---|---|---|---|---|
| 1 | Header | Breadcrumb "Home / For Her". **H1** (kinetic, morphs with §4.5): "For Her: All Sleepwear". Count "77 sets · ₹1,450–₹3,500". One line from facts: "T-shirt PJs, printed shirt sets, satin and velvet. Sizes S to 3XL, some sets to 6XL." (size facet: 3XL 75, 4XL 66, 5XL 20, 6XL 15, `content/collections__all-sleepwear-women.md`). Drops the "Collection:" prefix (audit C-9) | compact, ≤ 160 px on phone | §4.5 (word) | C1 |
| 2 | **The Wardrobe Switch** | Chips with counts computed from `products.json` at build: All 77 · T-shirt PJs by PC 16 · Printed sets (Printed Nightwear 58 minus the 16) · Satin 7 · Velvet 10. Each chip swaps a one-line fabric note quoted from that line's own "Material:" lines in `products.json`; a line whose fabric varies says "Fabric on each product page" | chip row, sticky with the filter bar | §4.5 Flip reflow | C6 |
| 3 | Filters and sort | Size S–6XL with counts; Line (types grouped: T-shirt PJs · Printed · Satin · Velvet, fixing the one-item type values, audit C-4); price bands from real prices; Sort: Featured · Price low–high · high–low · Newest. Client-side, AND-ed | phone: "Filter · Sort" bar opening a bottom sheet; desktop: sticky left rail (pattern: Underneat and KK `collection-grid`) | sheet `--t-fast` | C2 |
| 4 | Trust line | One row of woven labels: "Free shipping on all prepaid orders · 15-day returns as store credit `[confirm]` · Delivered in 5–7 working days" | one line, swipeable on phone | static | C5 |
| 5 | Grid | 77 store cards, 24 then "Load more"; 2 columns on phone, 4 on desktop; every 9th tile a full-width daylight look photo with one hotspot. The first card's image starts inside the first phone screen | grid | cards §4.3; card → PDP §4.8 | C3, C4 |
| 6 | Make it a Match | After row 3 of the grid: "Twin with your mini": women's set + kids twin pairs from `products.json` (Pretty Gangsta, Amalfi, Sardines, Baddie, Mon Cheri, Soft Girl Era), both prices shown, no bundle saving claimed (none exists) | snap rail | §4.4 | C7 |
| 7 | Next step | End of the grid: "Family Matching Pyjama Sets (18)" · "Couple (17)" · "Kids (49)" tiles + "Back to top" (pattern: OWN `shop-next`) | 3 tiles | hover fluff | C8 |
| 8 | Recently viewed | `localStorage` rail, hidden when empty (pattern: KK `recently-viewed`) | rail | — | C9 |
| — | Sticky bar + footer | Shell | | | S7 |

### Product (`pretty-gangsta-tshirt-pjs-by-pc`)
Mode: Slay (`data-mode="slay"`). Every fact verbatim from `products.json` and `content/products__pretty-gangsta-tshirt-pjs-by-pc.md`.

| # | Section | Content (source file) | Layout | Motion | Carries |
|---|---|---|---|---|---|
| 1 | Breadcrumb | "For Her / Tshirt PJs by PC / Pretty Gangsta" | one 14 px line | — | P1 |
| 2 | Gallery | All 12 photos, daylight first: `-9` (café), `-4` (flat-lay), `-8`, `-10`, `-5`, `-1`, then the rest. Phone: snap rail with ≈ 1.3 photos visible (≈ 260 × 325 px) and dots; tap → full-screen zoom. Desktop: 2-column sticky grid | phone ≈ 325 px tall | View Transition from the card | P2 |
| 3 | Buy block | **H1** "Pretty Gangsta" (kinetic once on load: narrow-thin → wide-heavy, inside a fixed line box so nothing shifts) + line "Tshirt PJs by PC". "★ 5.0 · 1 review" → reviews. **₹1,799**. Size pills S M L XL 2XL 3XL (all in stock), "Size guide" (bottom sheet with the verbatim chart) and "Model wears S" ("MODEL IS WEARING SIZE SMALL"). Quantity stepper + **"Add to bag · ₹1,799"** (solid, primary) on one row; "Buy it now" (outline, secondary). Under the button: "Free shipping on all prepaid orders · 15-day returns as store credit `[confirm]`" and "Delivered in 5–7 working days". Payment marks: one line, `[needs client input]` | all inside 844 px (CRO-SPEC §5) | name sets once; button press scale .97 | P3–P10, P12 |
| 4 | Help line | "Not sure about the size? Chat with us" (live: "NOT SURE ABOUT THE SIZE? (CHAT WITH US)") → WhatsApp (size help per `pages__faqs.md`); Share (Web Share API / copy link) | inline, under the policy line | — | P19 |
| 5 | **Make it a Match** | "Just me · + Mini". + Mini = "Pretty Gangsta - Kids - Tshirt PJs by PC": ₹1,299 (sizes 2, 4), ₹1,499 (6–12), photo `pretty-gangsta-kids-tshirt-pjs-by-pc-1`, its own size picker; "Add both to bag". No couple twin exists for this print, so no "+ Partner" chip here | phone: two photos side by side, two pickers; desktop: beside the buy block | §4.4 | P17 |
| 6 | Highlights | Four tiles: "Premium Soft Fabrics" · "Exclusive Hand Drawn Designs" · "No Shrinkage / No Colour Bleed" (verbatim) · the live "15 days Easy Returns" tile shown as "15-day returns as store credit" until the client confirms (audit P-4) | 2×2 woven labels | static | P13 |
| 7 | Details (open, not collapsed) | "Material: Pure Cotton lycra (top) \| Cotton Rayon (bottom)" · "Color: Light Cream (Top) Red (Bottom)" · "Print: Pretty Gangster" · "Round Neck Tshirt" · "Sleeve: Half" · "Pyjamas: Full with pockets." · "MODEL IS WEARING SIZE SMALL" · "WASHING: HAND WASH ONLY" · the colour note verbatim. Size chart table inline (S chest 32–34 … 3XL 52–54; shirt, sleeve and pyjama lengths; "ALL MEASUREMENTS (CHEST & WAIST) ARE BODY MEASUREMENTS"; "PYJAMAS HAVE ELASTIC ON WAIST FOR COMFORT."). Manufactured & marketed by Night Angels by PC, Gurugram; country of origin India. "Limited Edition drop" left out until the client confirms a run size | two columns desktop, stacked phone | reveal | P14, category add-ons |
| 8 | Delivery and returns | "Standard Shipping time is 5-7 working days." "Express Shipping time is 2-3 working days." Free shipping on prepaid; COD `[needs client input]`. Returns summary, verbatim terms: within 15 days, "STORE CREDIT only (with time limit of 6 months)", ₹100 per product, size-only exchange, no return on Sale, 999 Club, personalised or already-exchanged items; unboxing video for damage (`policies__refund-policy.md`). Pincode check dropped: no serviceability data in `source/` | accordion, first panel open | — | P11 |
| 9 | Reviews | "5.0 · 1 review"; Roshini, 06/21/2026, "Just received these stunners", text verbatim. "Write a review" → toast. Nothing beyond this | one card (pattern: KK `product-reviews`) | reveal | P15 |
| 10 | Product FAQ | Size, delivery, international shipping, exchange: verbatim from `pages__faqs.md` and the refund policy | accordion | — | P16 |
| 11 | More Slay sets | Rail of the other 15 Tshirt PJs by PC at ₹1,799 with quick add | snap rail | cards §4.3 | P17 |
| 12 | Recently viewed | `localStorage` rail, hidden when empty | rail | — | P19 |
| 13 | Sticky buy bar (phone) | Once the main button leaves the screen: selected size (or "Pick size"), "Add to bag · ₹1,799", "Buy now" secondary; hides over the footer (pattern: KK `sticky-atc`, Underneat `pdp-bagbar`) | 64 px bottom bar | slide up `--t-fast` | P18 |
| — | Footer | Shell | | | S6 |

## 6. Facts and gaps

**Verified facts in use** (all in `source/`; nothing was verified outside the crawl):
- Tagline "from Sleep to Slay": in the logo image (`assets/web/brand/logo-1.webp`, checked by eye 2026-11-15) and the footer text (`content/home.md`).
- EST. 2017; sisters Parina Chugh and Punya Chugh; "Featured on Season 2 of SHARK TANK INDIA"; "Started with only 1500/- rupees"; "over 100K+ happy and fun customers" (quoted as the brand's own claim); "MADE IN INDIA"; "entirely handmade" (`pages__about-us.md`).
- Store promises: free shipping on all prepaid orders; standard delivery 5–7 working days, express 2–3; returns as store credit within 15 days with ₹100 per product; the exclusions (`policies__*.md`, `pages__faqs.md`).
- Pretty Gangsta facts, sizes, chart and review: `products.json`, `content/products__pretty-gangsta-tshirt-pjs-by-pc.md`, `pages__sizing-chart-tshirt-pjs-women-nightwear.md`.
- Counts: `collections.json` (77, 16, 18, 17, 49, 12, 11, 10, 9, 6, 5). Twins and prices: `products.json`.

**The site must NOT:**
- Show "214 reviews" or any rating beyond what a product page shows (Pretty Gangsta: 5.0, 1 review).
- Say "Easy Returns" or "free returns": returns are store credit with a ₹100 deduction per product.
- State a COD rule until the client picks one, or a dispatch promise beyond the delivery windows.
- Call the brand plus-size (sizes run S–3XL on T-shirt PJs, up to 6XL on some sets).
- Claim celebrity endorsement beyond the collection names ("SPOTTED in Bigg Boss House", "Shop Ashnoor Kaur's BIGG BOSS look!").
- Use "Limited Edition drop", "Bestseller", stock counts, countdowns, or "as seen in" without a link.
- Name a fabric that is not in the product's own "Material:" line.
- Say anything about how a photo was made.
- Darken, tint or grade photos, or put a night photo in the hero, a chapter lead or the first gallery slot.

**Client questions** (from `source/missing.md`; listed once in the footer's open-questions block):
1. COD shipping: ₹150 extra per COD order (policy) or free above ₹2,000 (cart)?
2. Returns wording under the button: is "15-day returns as store credit" right? Exchange is marked "[CURRENTLY UNAVAILABLE]" on the product page.
3. "214 reviews" on 19 cards: are reviews pooled? A Judge.me export is needed for proof beyond the visible verbatim reviews.
4. Payment marks to show (UPI, cards, net banking, wallets).
5. One support WhatsApp and one email (four numbers and several emails are in use).
6. Any dispatch-within-N-days promise; pincode data.
7. Founder photo, a verbatim founder line, and a Shark Tank episode link or clip.
8. Model height for the fit note.
9. "Limited Edition drop": run size, or drop the phrase.
10. Email consent wording; show `FLAT150` as the sign-up reward? Is FLAT150 still live?
11. The shipping policy still mentions Covid-19 and lockdowns.
12. Instagram follower count with a date, if wanted as proof.

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/`. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, each with a `Shopify port:` comment naming its Liquid file.

**Store shell from the starter:** `lib/bag.js` (mock bag drawer), `lib/track.js` (`data-track` → `dataLayer`), `lib/sticky-bar.js`, `[data-add]` buttons. Restyle them in the Sleep to Slay language (woven labels, stitched seams, pillow corners); do not rebuild them.

**Concept engine:** `lib/mode.js` sets `<html data-mode="sleep|slay">` (ScrollTrigger at 55 % of the hero, per-chapter overrides; the header pill mirrors it). `lib/kinetic.js` animates `font-variation-settings` (wdth, wght) and per-letter transforms inside fixed line boxes (no layout shift). The print window is a `clip-path: circle()` whose origin (chest-print x/y) is stored per image in `lib/curation.js`, set by the builder and checked by the critic.

**Images:** `source/assets/web/` only. The hero LCP image (`pretty-gangsta-…-4`) is eager with `fetchpriority="high"`; the worn photo preloads after first paint; everything else is lazy with responsive sizes (audit H-11, P-11).

**Targets:**
- Design rubric ≥ 32/40; CRO checklist ≥ 17/20 with every ★ item met; mobile parity PASS.
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95.
- No horizontal overflow at 390 px. Text ≥ 14 px.
- Works in Safari, Chrome and Firefox.
