# Recode Studios — Design Direction: **Seven Swipes**

> Status: **approved** by Sarthak, 2026-11-15 (concept A Seven Swipes + motion plan §3–4). Locked. Every agent building this site reads this file first. It is locked once the owner approves it.

### Owner decisions (Sarthak, 2026-11-15)
| # | Decision |
|---|---|
| 1 | Concept **A · Seven Swipes**. B and C stay only as the small accents already planned (glitch tap on Pixel Party / Glitter Glitch, chat-voice in The Moods). |
| 2 | Free shipping stated everywhere as **"Free shipping on prepaid orders above ₹499 · all orders above ₹1,000"** (their shipping policy page, `content/pages__shipping-policy.md`). |
| 3 | **Clean first screen:** real logo in black only (no shade-tinted logo), no age gate, fraud warning moved to the footer. |
| 4 | Audit `SUMMARY.md` not needed; page reports are the audit record. |

> Facts come only from `../source/`. Research: `../research/beauty-cosmetics-references.md` (patterns cited as R#). Audit: `../audit/report/home.md`, `collection.md`, `product.md` (issues cited as H-, C-, P-). `audit/report/SUMMARY.md` and `design/CRO-SPEC.md` do not exist in this brand folder yet (engine copy `9f46c1f` predates them); the first-phone-screen tables in §5 stand in for CRO-SPEC §5 until the auditor writes it.

## 1. Concept

**Seven Swipes.** Recode is a week of colour. The brand's own mark on every lip product is a zig-zag **swipe** of colour beside the bullet; the site is built from that swipe. The home hero is a pinned Velvet Vibes crayon that draws one swipe per scroll step, **Sunday → Saturday**, stacking the seven weekday shades into a single ribbon that ends as the shade picker. Below it, the eight "mood" shades (Red Flag Energy, Pink Era Activated…) and the rest of the range are told in the brand's Gen-Z names, set as kinetic type. The stage is bright white so the product supplies every colour.

**Why it fits this brand, from evidence.**
- **The catalogue already numbers a week.** Velvet Vibes Lip Crayon, ₹299 (MRP ₹349), 15 shades, all in stock: 01 Cocoa Glaze, 02 Cherry Chaos, 03 Bubblegum Blur, 04 Pink Era Activated, 05 Red Flag Energy, 06 Berry Byte, 07 Vintage Crush, 08 Pastel Pulse, then **09 Sunday, 10 Monday, 11 Tuesday, 12 Wednesday, 13 Thursday, 14 Friday, 15 Saturday** (`products.json`, handle `recode-velvet-vibes-lip-crayon-1-5-g`). The data itself splits into "moods" (01–08) and "the week" (09–15); the audit asks for exactly that grouping (P-2).
- **The swipe is their own photography.** All 36 Velvet Vibes photos are crayon + zig-zag swatch stroke on white (`assets/web/products/recode-velvet-vibes-lip-crayon-1-5-g-1…36.webp`); the same bullet + swatch-smear-on-white style runs across True Stay, liners and shimmers (`contact-sheet.jpg`; audit `collection.md`: "Product photography is the strongest asset on the site"). We animate their mark; we don't invent one.
- **The word is theirs.** The Velvet Vibes description promises "comfortable wear in a single swipe" (`products.json`, `description_text`).
- **The names are the voice.** Gen-Z lines across the range: Red Flag Energy, Pink Era Activated, Berry Byte (Velvet Vibes), Pixel Party and Glitter Glitch (Shimmers, ₹199), B.F.F / R.O.F.L / L.O.L (Let Me Gloss U), Pookie Kajal, Rizz Matte Black Eyeliner, We Stole Da Show Concealer, Lash Decode Mascara, Set & Forget, Snap Ready (`products.json`). The audit: "the shade names … are the most 'Recode' thing in the catalogue and never appear on home" (`home.md`).
- **Brand voice, verbatim:** "Affordable Luxury", "It's time to Recode your glam game with Recode Studios !", "We are proudly Indian ❤️", "a decade of experience in designing, producing, and managing cosmetic products globally", "partnerships with top manufacturers in Germany, Taiwan, and Thailand" (`content/pages__about-us.md`). "A range of beauty products that suits your mood" (`content/home.md`, "Why shop with Recode").
- **Brand graphics:** the black brush-script RECODE® wordmark (`assets/web/brand/logo-1.webp`, sampled #212020) and the hot-pink figure monogram (`favicon-1.webp`, sampled #F92A79). The brush stroke of the logo and the swatch stroke of the photos are the same gesture.

**Where the "ahead of the market" feel comes from** (research synthesis, `beauty-cosmetics-references.md`).
- **R3 scroll-driven transformation:** the seven-swipe hero (Nymphai's mask growth and Rahasya's text fill, translated into a crayon stroke).
- **R4 chaptered worlds:** "The Week" and "The Moods" as chapters (Ring Pop's shop-by-moment, Rahasya's everyday chapters).
- **R1 shade takeover:** on the PDP, picking a shade retints the stroke, the shade name, the sticky bar and the bag line (Lacoste colour-cycling identity).
- **R2 kinetic shade-name type:** names set at poster scale on the variable width/weight axes; Pixel Party gets a pixel mask, Glitter Glitch a glitch slice (recent.design Shopify Design).
- **R6 name-led cards with swatch dots** (Switch Nails, r.e.m., SUGAR), **R8 app-like swatch-morph transitions**, **R9 stark bright base** (kept white, never dark: owner rule).
- No Indian peer (Nykaa, SUGAR, Kay Beauty, MyGlamm, Lakmé) turns its shade library into the interface; they list it.

### The three concepts

| | **A. Seven Swipes** (chosen) | **B. Decoded** | **C. Say It in Shade** |
|---|---|---|---|
| One-line idea | A week of colour: one crayon swipe per day, Sunday → Saturday, then the moods. | Recode is a code: the site "decodes" a scrambled screen into colour. | Shade names are messages; the store talks like a group chat. |
| Hinge + source | Velvet Vibes 09 Sunday → 15 Saturday; zig-zag swatch photos; "in a single swipe" (`products.json`, `assets/web/products/recode-velvet-vibes-…`) | Brand name RECODE; "Recode your glam game" (`pages__about-us.md`); Lash Decode, Berry Byte, Pixel Party, Glitter Glitch (`products.json`) | Red Flag Energy, Pink Era Activated, B.F.F / R.O.F.L / L.O.L, Pookie, Rizz, We Stole Da Show (`products.json`) |
| Hero scroll transformation | Pinned crayon draws 7 swipes; strokes stack into a week ribbon; day name morphs on the width axis; ribbon collapses into 7 shade dots = the picker | A pixel mosaic built from the products' swatch colours scrambles the RECODE wordmark; scroll "decodes" the pixels into the Velvet Vibes swatch photo, then the type unscrambles into the H1 | A chat thread: shade names arrive as bubbles; scroll "applies" each bubble, the type fills with lipstick colour left to right, then floods the page in Red Flag Energy |
| Palette / type | White stage, 7 sampled weekday shades + favicon pink; Bricolage Grotesque (wdth axis) + Figtree (Martian Mono dropped, §7) | Off-white + pixel greys + favicon pink; a mono-led system (Martian Mono display) | White + bubble pinks; rounded heavy display, lowercase text-speak |
| Risk | Rests on one ₹299 product for the hero; weekday shades have no descriptions (undertone, finish) | Glitch/pixel is a trend look (Y2K/tech); scrambled text fights "Affordable Luxury" and the 14 px readability rule; a mosaic over photos costs phone CPU | Slang ages fast and reads juvenile next to a listed company and "Affordable Luxury"; a chat UI blurs with the WhatsApp/AI chat overlays the audit wants removed (H-7) |
| Verdict | **Chosen.** Strongest data hinge, drawn from their own photos, bright by nature, and the hero ends in a buying control. | Rejected as the spine. Kept as one micro-moment: Pixel Party / Glitter Glitch tiles get a pixel/glitch mask on hover/tap. | Rejected as the spine. Kept as voice: mood shades as kinetic names in chapter 2. |

**Also rejected:** *Indian places* (foundations Baghnagar, Indraprastha, Madras, Sindhu). Only two of the four are in stock (03 Madras and 03 Sindhu are sold out, `products.json`), and foundations aren't the core colour story. Too thin to carry a site; usable later as a foundation-page chapter.

## 2. Tokens

Colours sampled with PIL from the brand files (median non-white pixel of each swatch stroke). The weekday mapping follows the photo order (photo 9 = "09 Sunday" packshot, its stroke in photo 12, and so on); the builder confirms each stroke against its labelled packshot before shipping. The Refero catalogue in `library/references/refero/` is still an empty template, so balance was checked against the research's stark-base references (R9: OMR, Nymphai, r.e.m.): one white stage, one ink, one brand accent, product colour everywhere else.

```css
:root {
  /* Stage (bright, never dark: owner rule) */
  --paper:      #ffffff;  /* swatch-photo white: product shots sit on it seamlessly */
  --blush:      #fdf1f2;  /* soft surface, a light tint of Sunday */
  --ink-0:      #1f1719;  /* logo black #212020, warmed a touch */
  --ink-2:      #5c5053;  /* secondary text, about 7.6:1 on white */
  --pink:       #f92a79;  /* favicon monogram: display accents, fills. About 3.9:1 on white: large type only */
  --pink-deep:  #c8125b;  /* text-safe pink, about 5.4:1 on white: links, sale price, small labels */
  /* The Week (Velvet Vibes 09–15, stroke samples) */
  --sun: #c76b66; --mon: #a75849; --tue: #e0535d; --wed: #a53a38;
  --thu: #884740; --fri: #882d2c; --sat: #8f2c46;
  /* The Moods (Velvet Vibes 01–08, stroke samples) */
  --m01-cocoa-glaze: #7a4644;   --m02-cherry-chaos: #803155;
  --m03-bubblegum-blur: #a15056; --m04-pink-era: #c65c66;
  --m05-red-flag: #b92826;      --m06-berry-byte: #b35768;
  --m07-vintage-crush: #c14554; --m08-pastel-pulse: #985a68;
  --shade: var(--sun);           /* the live shade; JS sets it */

  /* Type: Google Fonts only */
  --display: "Bricolage Grotesque", "Arial Narrow", sans-serif; /* variable wdth 75–100, wght 200–800, opsz: kinetic names */
  --body:    "Figtree", system-ui, sans-serif;
  --mono:    "Figtree", system-ui, sans-serif;                  /* Martian Mono dropped (2-family rule): Figtree 600, tabular-nums, +0.06em tracking for "09 · SUN", prices, counts */

  /* Motion */
  --ease-out: cubic-bezier(.16, 1, .3, 1);     /* reveals */
  --ease-swipe: cubic-bezier(.7, 0, .2, 1);    /* stroke draw: fast attack, soft tail, like a hand */
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --t-fast: 200ms; --t-base: 480ms; --t-slow: 900ms;
}
/* Starter surface mapping (preview/src/styles/tokens.css) */
:root {
  --bg: var(--paper);
  --ink: var(--ink-0);
  --metal: var(--pink);          /* signature accent */
  --haze: var(--blush);
  --accent-line: color-mix(in oklab, var(--ink-0) 18%, transparent);
  --focus: var(--pink-deep);
}
```

**Contrast rules.** Body text is `--ink` / `--ink-2` on white. Shade colours are used for strokes, dots, fills and type ≥ 32 px only. Primary buttons are `--ink` with white text; the live shade shows as a swipe under the button label and a dot inside it, never as the button fill (Sunday on white is about 3.7:1 and fails for small text). Minimum text 14 px; prices 16 px.

Google Fonts URL:
`https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=Figtree:wght@400;500;600;700&display=swap`

**Logo:** the real black brush wordmark, `source/assets/web/brand/logo-1.webp`. Never redrawn. The brief calls it a "red wordmark"; the file is black (#212020). Default: shown as-is in black. Whether it may also appear as a single-colour mask in the live shade is owner decision 3. The pink monogram (`favicon-1.webp`) is the favicon and the bag-drawer empty state.

**Aflairza Professional stays separate:** its door uses its own artwork (`assets/web/brand/home-image-7.webp`) on a neutral card; no week colours, no swipe.

## 3. Motion principles

> Motion plan by `revamp-motion-director`, 2026-11-15 (draft). Built on the art director's brief; owner decisions 1–3 applied.

| Principle | Rule |
|---|---|
| Tone | Quick and hand-made, like a crayon on a lip. Strokes draw on `--ease-swipe` in 500–700 ms; type settles on `--ease-out` in 320–480 ms; colour moves on `--t-base`. Nothing bounces, overshoots or loops. |
| Calm until touched | The hero opening plays itself once (Sunday's swipe, ≤ 1.2 s). After that, scroll or touch moves everything. Hover and tap effects stay on cards, dots and names. No marquee, no idle loops, no auto-advancing carousels (H-3). |
| One hero moment per page | Home: Seven Swipes. Collection: Swipe ribbon. Product: Shade takeover. Glitch tiles, Moods fill, swatch-morph and bag swipe are small moments. Everything else is a quiet in-view reveal (`initReveals`), with content visible by default (H-8). |
| Bright stage | Motion never darkens or tints a photo. Shade colour lands on strokes, dots, type ≥ 32 px and at most a 6 % `--shade` wash behind the buy panel. The logo stays the real black wordmark and never animates. |
| Phones first | Every moment is specified at 390 × 844 first. The only pin is a sticky stage exactly 100svh tall. No horizontal pinned travel below 768 px; rails use scroll-snap. Phones use native scroll (no Lenis, no ScrollTrigger snap). |
| Cheap properties only | Animate `transform`, `opacity`, `clip-path`, SVG `stroke-dashoffset` and registered colour custom properties. Never use canvas, `filter: blur`, `shadowBlur`, `mix-blend-mode` over large areas, or `backdrop-filter` on moving layers. The crayon's shadow is baked into its cut-out file, not added with CSS `filter`. |
| Pixel budget (@2x) | At most one SVG layer repaints per frame, and its box is at most 1.2 MP of device pixels on desktop (1920 × 1080 @2x) and 0.5 MP on phones. Completed strokes sit in a separate static SVG that never repaints. Target ≥ 50 fps at @2x on 1470 × 840 and 1920 × 1080, including the owner's 30 Hz monitor (no adaptive quality ladder; nothing here needs one). |
| Load order | The LCP (H1 + Sunday crayon + Sunday stroke, drawn) is static HTML in `index.html`, with no JS dependency. GSAP loads as a deferred module only on home. Collection and product ship no GSAP on load: CSS, IntersectionObserver and View Transitions only, with Flip imported on the first chip tap. |
| Reduced motion / Save-Data | Finished frames only: all seven swipes drawn and stacked, the 7-dot picker visible with no pin, names already filled, the ribbon drawn full, takeover colour changes instant. Nothing is left at opacity 0. Save-Data also skips preloading the six extra crayon cut-outs: the day crayon swaps to the stroke colour only. |
| Stack | GSAP 3 + ScrollTrigger (home), `gsap.matchMedia()` through `mm` for the phone/desktop variants in one file, Lenis on desktop only (dynamic import), cross-document View Transitions ≤ 400 ms, CSS transitions with IntersectionObserver for the rest. No Motion (motion.dev), no video, no WebGL. Must pass `node engine/tools/motion-parity.js recode home collection product`, plus a manual @2x check on 1470 × 840 and 1920 × 1080 (the gate runs at @1x; LEARNINGS 2026-11-14). |

**Helpers.** Use the existing `scrub`, `mm`, `PIN_MQ`, `initReveals`, `playInView`, `flipReflow`, `crossfade`, `hideOnScroll`, `smoothScrollTo`, `preloadNear` and `settle`. One generic helper is proposed:

> **NEW HELPER** `drawStroke(target, { duration = 600, delay = 0, from = 1, to = 0, restart = false } = {}) → Promise<void>`. CSS-only SVG stroke draw (no GSAP): sets `pathLength="1"` and `stroke-dasharray: 1` on each `<path>` in `target`, then transitions `stroke-dashoffset` from `from` to `to` on `--ease-swipe`. `restart` redraws from `from` (used for the PDP shade change). Under reduced motion it jumps to `to` and resolves at once. Generic: any brand with a hand-drawn line (underlines, meters, signatures). It goes in `lib/motion-lite.js` (no GSAP import) so collection and product can use it without loading GSAP. Brand-only code (the day stepper, the glitch CSS) stays in the section files.

## 4. Signature moments

Durations use the §2 tokens: `--t-fast` 200 ms, `--t-base` 480 ms, `--t-slow` 900 ms; `--ease-swipe`, `--ease-out`, `--ease-inout`.

### 4.1 Seven Swipes (home hero, the page's one hero moment)

| | Desktop (≥ 768 px) | Phone (< 768 px), same feel |
|---|---|---|
| **What the visitor sees** | White stage. The H1, sub, price and CTA sit left at a fixed position and never move. A Velvet Vibes crayon cut-out (angled 30°) sits right. On load it draws Sunday's zig-zag swipe across the full width behind the H1. Each scroll step draws the next day's swipe 14 px below the last in that day's colour. The big day name ("SUNDAY") squeezes on the width axis and re-expands as "MONDAY". The mono label counts "09 · SUN" → "15 · SAT", and the CTA's under-swipe takes the day's colour. After Saturday the seven strokes contract into seven dots in a row: the shade picker, with "Add Saturday · ₹299". | Same beats in a 100svh sticky stage. Copy takes the top 55 % (logo, offer line, H1, price, two CTAs) and stays put; the crayon and strokes take the bottom 45 %. Strokes span the screen width at 18 px stroke width. Day name sits above the strokes at 18vw. The payoff is the same: seven strokes contract into seven 36 px tap dots plus "Add [day] · ₹299". |
| **Trigger and timing** | Opening: on `DOMContentLoaded` + 150 ms, Sunday's stroke redraws 0 → 1 in 700 ms `--ease-swipe` while the crayon travels its path. This runs once and doesn't block LCP, because the static HTML already shows the stroke drawn and JS resets it only after first paint. Scroll: the sticky stage spans 100svh + 6 × 60vh (days) + 50vh (picker beat). Strokes are scrubbed (`scrub: 0.4`) per 60vh step. ScrollTrigger `snap: { snapTo: 1/7, duration: .35, ease: 'power2.inOut', delay: .08 }` so the stage always rests on a finished day. Day-name swap is **stepped, not scrubbed**: on crossing a step, a 320 ms tween runs `wdth` 100 → 75 (word swaps at the midpoint) → 100 on `--ease-out`. Label and CTA retint use the `--shade` var transition (`--t-fast`). Picker beat: strokes `scaleX` → 0.04 and translate to their dot positions (600 ms of scroll), dots scale 0 → 1 with 40 ms stagger. "Skip the week ↓" is always visible and calls `smoothScrollTo` to the section end. | Opening: identical (700 ms, once). Scroll: sticky stage 100svh + 6 × 35svh + 30svh (about 340svh in total), native scroll, `scrub: true` (no smoothing lag on touch), **no snap** (it fights momentum on iOS). The stepped day-name swap, label count and retint run the same as desktop, triggered on step crossing. `ScrollTrigger.config({ ignoreMobileResize: true })` and `svh` units so the address bar never jumps the pin. "Skip the week ↓" sits in the copy block, always visible. |
| **Technique** | Sticky CSS wrapper (`position: sticky`, no `pin: true`, so no pin-spacer reflow) + `scrub()` timeline (existing helper) inside `mm.add(PIN_MQ)`. Strokes: inline SVG `<path pathLength="1">` traced once from photo 12's zig-zag, `stroke-dashoffset` 1 → 0. The **active** stroke lives in its own SVG sized to its bounding box (≤ 1.2 MP @2x); finished strokes move to a static SVG. Crayon: `<img>` cut-out moved with `x/y/rotation` keyframes sampled once at mount from `getPointAtLength` (12 points per stroke; no MotionPathPlugin). Day crayon swap: opacity crossfade of 7 stacked cut-outs (`--t-fast`). Day name: one word in a fixed-width box with `contain: layout paint`, so the `font-variation-settings` tween never reflows the page. Picker dots are real `<button>`s in the HTML from the start. | Same section file, `mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)')` branch. Same SVG and crayon technique, stroke box ≤ 0.5 MP @3x. Not a shrunken desktop: its own layout (copy over stage), its own step length (35svh) and its own stroke weight. |
| **Payoff frame** | Seven stacked swipes → seven dots with Saturday selected, "Add Saturday · ₹299" active. | Identical frame, stacked under the copy. |
| **Reduced motion / Save-Data** | No pin (wrapper `height: auto`), all seven strokes drawn and stacked with day labels "09 · SUN … 15 · SAT" beside them, the picker dots below them, Sunday selected. Save-Data: same animation, but the six extra crayon cut-outs aren't preloaded; only the Sunday crayon shows and the stroke carries the day. | Same finished frame, single column. |
| **Cost** | Section JS ≈ 4 KB gz (+ GSAP/ST, home only). SVG paths ≈ 3 KB inline. Sunday crayon cut-out: WebP/AVIF 1200 w ≤ 60 KB, eager, `fetchpriority=high`. Six other crayons ≤ 25 KB each (≤ 150 KB), loaded on first scroll or idle, never on load. LCP risk: low, because the first frame is static HTML. | Sunday crayon 640 w ≤ 35 KB eager; the others at 480 w ≤ 18 KB each, on first scroll. LCP is the H1 or the Sunday crayon, both in HTML. |

### 4.2 The Moods (home, small moment)

| | Desktop | Phone, same feel |
|---|---|---|
| **What the visitor sees** | Eight shade names (01 Cocoa Glaze … 08 Pastel Pulse) in two columns, Bricolage 800 at wdth 75, as an ink outline. When a name comes into view a swipe in its colour fills the letters left to right, then "₹299 · Add" settles beneath. Hover: the name widens wdth 75 → 100 and its swipe glyph redraws. | One name per full-width line. Each fills left to right when it is ≥ 50 % in view. Tapping the name selects that shade on the "Add" chip (press scale .97). No hover-only content: price and Add are always visible. |
| **Trigger and timing** | IntersectionObserver at 0.5. Fill 700 ms `--ease-swipe`, price chip 320 ms `--ease-out` 120 ms later. Fill plays once. Hover width change 320 ms `--ease-out`. | Same observer and timings. Fill plays once per line; tapping the name replays the fill (`playInView`-style tap replay). |
| **Technique** | CSS only. Two stacked copies of the name: the base has `-webkit-text-stroke: 1.5px var(--ink-0)` with a transparent fill; the overlay (`aria-hidden`) is solid in `--mXX` with `clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)` when `.is-in`. It reuses `initReveals`' `.is-in` class through a `data-reveal="fill"` variant at threshold 0.5. The swipe glyph uses `drawStroke` (NEW HELPER). | Same CSS, one column. |
| **Payoff frame** | All eight names filled in their shade, each with price and Add. | Same. |
| **Reduced motion** | Names solid in shade colour, no outline stage. | Same. |
| **Cost** | ≈ 0.5 KB JS, no media. Clip-path repaint is limited to one text line. | Same. |

### 4.3 Glitch tiles (home, small, Pixel Party and Glitter Glitch only)

| | Desktop | Phone, same feel |
|---|---|---|
| **What the visitor sees** | On the two Shimmer tiles, hovering the name plays a pixel mask once on "Pixel Party" (the name resolves from 8 px blocks) and a three-slice horizontal glitch on "Glitter Glitch". Mascara (the third tile) has no effect. | The effect plays once the first time each tile is ≥ 60 % in view, and again on each tap of the name. The name is not the link; the image and Add stay the tap targets. |
| **Trigger and timing** | `mouseenter`, once per hover. Pixel: `mask-size` stepped 32 px → 4 px → none in 420 ms `steps(5)`. Glitch: two `aria-hidden` copies with `clip-path` slices and `translateX(±6px)` in 360 ms `steps(6)`, then clean. | `playInView(el, build, { threshold: .6, replay: false })` for the first play; tap replays. Same durations. |
| **Technique** | CSS keyframes. The pixel mask is an inline SVG grid as `mask-image`. JS only adds and removes a class. | Same CSS, `playInView` (existing helper) to trigger it. |
| **Reduced motion** | Static clean name. | Same. |
| **Cost** | ≈ 0.4 KB JS, ≈ 1 KB CSS, no media. | Same. |

### 4.4 Swipe ribbon (collection hero moment)

| | Desktop | Phone, same feel |
|---|---|---|
| **What the visitor sees** | An 8 px zig-zag crayon stroke runs under the sticky chip bar. It extends as you scroll the grid, and the colour at its tip is the swatch of the card row in view (sampled per product). A mono count "08 / 23" sits at its end. Cards: hovering a card turns its swatch dot into a short stroke. | Same ribbon at 6 px under the sticky chips, same count, native scroll. Card dots turn into strokes when a card is ≥ 50 % in view (once), instead of on hover. |
| **Trigger and timing** | Scroll-linked to grid progress (top of grid at the chip bar → end of grid), 1:1 with scroll and no smoothing. Card dot → stroke 500 ms `--ease-swipe`. Chip filter reflow: `flipReflow` ≤ 600 ms. | Same. Dot → stroke runs in view. Chip reflow via `flipReflow`. |
| **Technique** | **CSS scroll-driven animation**: `animation-timeline: view()` on the grid drives `stroke-dashoffset` (Chrome, Edge and Safari 26 support it). Where it isn't supported (`@supports not (animation-timeline: view())`, i.e. Firefox), a 1 KB rAF scroll listener sets the offset. The stroke is a single `<path>` with a `linearGradient` whose stops are the products' swatch colours in grid order (built at render), so the reveal shows "the colour in view" without per-frame colour work. Card strokes use `drawStroke`. Flip is dynamically imported on the first chip tap. | Same technique. The repaint box is 390 × 10 px, which is negligible. |
| **Payoff frame** | Full ribbon: the whole shelf's colour range in one stroke, "23 / 23". | Same. |
| **Reduced motion** | Full ribbon drawn statically; the count still updates (it is a progress readout, not motion). Dots shown as strokes. | Same. |
| **Cost** | ≈ 1.5 KB JS on load (no GSAP), Flip ≈ 9 KB gz only on the first chip tap. No media. | Same. |

### 4.5 Swatch-morph (collection → product)

| | Desktop | Phone, same feel |
|---|---|---|
| **What the visitor sees** | Clicking a card: its swatch dot grows and stretches into the product page's shade swipe, and the card packshot moves into the gallery's first frame. | Same, on tap. |
| **Trigger and timing** | Navigation. 360 ms `--ease-out`; the old page fades out in `--t-fast`. | Same, 360 ms. |
| **Technique** | **Cross-document View Transitions** (`@view-transition { navigation: auto; }`; the preview pages are separate HTML files). On `pageswap`, the clicked card's dot gets `view-transition-name: shade-swipe` and its image gets `pdp-hero`. The product page names its swipe and first gallery image the same, then clears the names after `pagereveal`. No `blocking=render` link, so the PDP's LCP is never held back. Fallback: plain navigation (Firefox, older Safari). | Same. iOS Safari 18.2+ supports cross-document View Transitions. |
| **Reduced motion** | `::view-transition-group(*) { animation: none }`: instant page change. | Same. |
| **Cost** | ≈ 0.6 KB JS + CSS. No media (it reuses the same image URL, so it is cache hot). | Same. |

### 4.6 Shade takeover (product hero moment)

| | Desktop | Phone, same feel |
|---|---|---|
| **What the visitor sees** | Click a dot: the sticky gallery jumps to that shade's packshot, and the swipe under the product name redraws in the new colour. The shade label sets kinetically as "05 · RED FLAG ENERGY" (letters rise and widen wdth 75 → 100). The CTA's under-swipe, the dot ring and a faint 6 % `--shade` wash behind the buy panel shift to the shade. The URL updates (`?variant=`). Hover on a dot previews: the name appears in a tooltip and the swipe tints, without committing. | Tap a dot (36 px targets in two labelled rows, "The Moods 01–08" and "The Week 09–15"): the gallery snaps to the shade's photo, the swipe redraws, the name sets kinetically, and the **sticky bar's dot and label** update. The hover preview is replaced by the selected name always showing in full above the dots. |
| **Trigger and timing** | Click. `--shade` transition 480 ms (`--t-base`, `--ease-inout`). Swipe redraw 600 ms `--ease-swipe` (`drawStroke` with `restart`). Name: per-letter clip rise + `wdth` 75 → 100 in 420 ms `--ease-out`, 15 ms stagger. Gallery: smooth `scrollTo` on the snap rail (≤ 400 ms). | Tap. The same timings, so the payoff lands at the same moment. |
| **Technique** | CSS custom properties: `@property --shade { syntax: '<color>'; inherits: true }` so the colour itself transitions. JS sets one variable on the product root, with no per-element JS. `drawStroke` (NEW HELPER) for the swipe. The name animation is CSS keyframes on split letters; screen readers get one clean copy, as in `splitWords`. No GSAP on this page. | Same. The sticky bar (IntersectionObserver on the buy panel, existing starter pattern) reads `--shade`. |
| **Payoff frame** | Gallery on the chosen packshot, swipe and name in that shade, Add to bag ready. | Same, and the sticky bar shows the shade. |
| **Reduced motion** | Colour, photo and name change instantly; the swipe is shown drawn. | Same. |
| **Cost** | ≈ 3 KB JS gz (picker + takeover + `drawStroke`). Gallery images: the selected shade's packshot is eager with `fetchpriority=high` (LCP, in HTML); a shade's photo is fetched when its dot is hovered or touched (`pointerdown`). | Same. On the first tap, a 640 w packshot is ≤ 40 KB. |

### 4.7 Bag swipe (bag drawer, small)

| | Desktop | Phone, same feel |
|---|---|---|
| **What the visitor sees** | Each line shows its shade dot + "05 · Red Flag Energy". The free-shipping meter is a crayon stroke with two marks, **₹499 prepaid** and **₹1,000 all orders** (owner decision 2). It draws to the bag total when the drawer opens and extends when an item is added. | Same drawer (bottom sheet), same meter, same marks. |
| **Trigger and timing** | Drawer open or bag change. Stroke 600 ms `--ease-swipe`; on add, the new line's dot scales 0 → 1 in `--t-fast`. | Same. |
| **Technique** | `drawStroke` with `to = 1 − total / 1000`; the meter is a 300 px SVG. CSS for the dot. | Same. |
| **Reduced motion** | Meter set to its value at once. | Same. |
| **Cost** | ≈ 0.5 KB JS. | Same. |

### 4.8 Quiet motion (everything else)

| Where | Motion | Helper |
|---|---|---|
| Header | Hides on scroll down, returns on scroll up | `hideOnScroll` |
| Home: Shop by door | The swipe behind each label draws once when ≥ 50 % in view (phone and desktop) | `drawStroke` + `initReveals` |
| Home: Bestsellers, Pairs with | Cards rise in view, staggered 90 ms; snap rails; arrows ≥ 768 px | `initReveals`, `mountRailArrows` |
| Home: True Stay | A dot tap swaps the photo | `crossfade` |
| Home: Brand band | "Affordable Luxury…" fills once in view, like the Moods fill (not scrubbed, so the hero stays the only scroll moment) | `initReveals` `fill` variant |
| All | Lazy images load 800 px early; triggers re-measure after fonts load | `preloadNear`, `settle` |

### 4.9 Phone parity table

| # | Moment | Desktop technique | Phone technique | Same payoff frame? | Phone cost |
|---|---|---|---|---|---|
| 1 | Seven Swipes | Sticky 100vh stage, 7 × 60vh, `scrub` 0.4 + snap, SVG stroke draw, crayon keyframes, stepped wdth swap | Sticky 100svh stage (exactly screen height), 6 × 35svh + 30svh, `scrub: true`, no snap, copy top 55 % / stage bottom 45 % | Yes: 7 strokes → 7 shade dots + "Add [day] · ₹299" | ≈ 4 KB JS + GSAP/ST; 35 KB eager crayon + ≤ 108 KB lazy |
| 2 | The Moods | 2 columns, in-view clip fill, hover widen | 1 column, in-view clip fill, tap replays + selects | Yes: 8 filled names with price + Add | ≈ 0.5 KB |
| 3 | Glitch tiles | Hover plays once | Plays once in view (60 %), tap the name replays | Yes: clean name after the mask | ≈ 0.4 KB |
| 4 | Swipe ribbon | CSS scroll-driven stroke under chips, hover dot → stroke | Same ribbon; in-view dot → stroke | Yes: full-range ribbon, "23 / 23" | ≈ 1.5 KB (Flip on demand) |
| 5 | Swatch-morph | Cross-document View Transition, 360 ms | Same | Yes: dot → PDP swipe | ≈ 0.6 KB |
| 6 | Shade takeover | Click dot; `@property --shade`, `drawStroke`, kinetic name, hover preview | Tap dot; same, plus the sticky bar; name always visible (no hover) | Yes: gallery, swipe, name, CTA in the shade | ≈ 3 KB |
| 7 | Bag swipe | Drawer meter stroke | Bottom-sheet meter stroke | Yes | ≈ 0.5 KB |

### 4.10 Performance budget (the phone budgets in `MOBILE-PARITY.md` §2 are the floor)

| Measure | Home | Collection | Product |
|---|---|---|---|
| Mobile Lighthouse | ≥ 85 | ≥ 85 | ≥ 85 |
| JS gz, total on load | ≤ 85 KB (GSAP + ST ≈ 45 KB, app + sections ≤ 40 KB); Lenis dynamic import, desktop only | ≤ 30 KB (no GSAP; Flip ≈ 9 KB on the first chip tap) | ≤ 30 KB (no GSAP) |
| Animation JS beyond GSAP | ≤ 12 KB | ≤ 3 KB | ≤ 5 KB |
| Hero media on load (phone) | Sunday crayon ≤ 35 KB + inline SVG ≤ 4 KB | First 4 card images ≤ 30 KB each | Selected packshot ≤ 60 KB |
| Fonts | **2 families, self-hosted woff2 Latin subsets, `font-display: swap` with `size-adjust` fallbacks.** Bricolage Grotesque variable (wght + wdth, opsz pinned to save weight) ≤ 70 KB, preloaded. Figtree 400–700 variable ≤ 35 KB, preloaded. **Martian Mono is dropped** (a third family breaks the 2-family rule): the "09 · SUN" labels and prices use Figtree 600 with `tabular-nums` and +0.06em tracking. Confirmed in §2. | same | same |
| LCP element | H1 + Sunday crayon `<img>` (eager, `fetchpriority=high`, width and height set) + the Sunday stroke, all as **static HTML in `index.html`**, visible with JS off | H1 + first card image in static HTML | First packshot + H1 in static HTML |
| CLS | ≤ 0.1 (offer line has reserved height; sticky stage height comes from CSS, not JS) | ≤ 0.1 | ≤ 0.1 |
| Frame rate | ≥ 50 fps @2x on 1470 × 840 and 1920 × 1080; ≤ 10 % of frames over 50 ms on a 4× CPU phone | same | same |

**Video hero:** none. The concept is drawn from the brand's own swatch photos; a loop would add weight and LCP risk for no gain. **Phase-2 upsell:** a tap-to-load WebGL Velvet Vibes crayon on the product page (research R11), poster first, never in the preview.

## 5. Pages

Routes in `../client.json`: home `/`, collection `/collections/best-lipsticks/`, product `/products/recode-velvet-vibes-lip-crayon-1-5-g/`. Patterns reused from `library/patterns/SECTIONS.md` are named (KK = Two Skies sections); the visual language is new.

### Sitewide
| Element | Content (source) | Notes | Must-haves carried |
|---|---|---|---|
| Header | Logo; tabs **Lips · Eyes · Face · Skin & Body · Combos · Bestsellers** (map to `navigation.json` URLs: best-lipsticks, eye-makeup-products, face-products / foundation-and-concealer / powders, recode-face-wash-scrub / shower-gels-body-wash, recode-combos); search; bag | "Recode" prefix dropped; Investors, Board, DRHP etc. move to the footer (H-5). Phone: logo + search + bag on top, the 6 tabs as an app-style bottom bar (Nykaa pattern, research UX table) | Clear nav, bag count |
| Offer line | One line: "Free shipping on prepaid orders above ₹499 · all orders above ₹1,000" (owner decision 2) + "COD available on most pin codes" (`pages__shipping-policy.md`) | Static, reserved height, no marquee (H-3, H-6) | One shipping rule |
| Overlays | At most one floating element (WhatsApp chat, +91 98778 16471, `pages__contact-us.md`). Age gate `[confirm legal need]`; fraud notice moves to the footer and contact page | (H-7) | No modal on the first screen |
| Bag drawer | Shade dot + name per line, qty, price, crayon-stroke free-shipping meter, "Checkout", COD/UPI line | Moment 7 | Editable bag, totals |
| Footer | Shop; Help (Shipping, Refund, Privacy, Terms, Track Order `shop-recodestudios.clickpost.ai`, Store Locator / 14 kiosks); Company (About, Blogs, Investors and all corporate pages); Contact: support@recodestudios.com, toll free 1800 419 4959 (Mon–Fri 10:00–17:00); fraud notice verbatim; "We are proudly Indian ❤️" | Recode Studios Limited, Ludhiana address (`pages__contact-us.md`) | Policies, contact |

### Home
| # | Section | Content (source file) | Layout | Motion | Must-haves |
|---|---|---|---|---|---|
| 1 | Header + offer line | Above | Sticky, white | Hides on scroll down, returns on up | Nav, bag |
| 2 | **Hero: Seven Swipes** | H1 **"We make affordable luxury colour for every day of your week."** Sub: "Velvet Vibes Lip Crayon · 15 shades · ₹299 ~~₹349~~". Credentials: "Proudly Indian · Featured on Shark Tank India, CNBC Awaaz" (press row in `audit/before/home-desktop.png`, H-9; `[logo files needed from client]`). CTA **"Shop Velvet Vibes · ₹299"**, secondary "Shop all lips". Crayon cut-out from photos 9/13/17/21/25/29/33; strokes in `--sun…--sat` | Sticky stage (phone: copy top 55 %, crayon + strokes bottom 45 %) | Moment 1 | Promise, price, CTA, proof in the first screen |
| 3 | Proof strip | `[★ rating — needs client input]` · "6,422 reviews" (Judge.me count in `content/home.md`; render from the live widget in production) · press logos `[client files]` · shipping "Free shipping on prepaid orders above ₹499 · all orders above ₹1,000" · "COD available" | One row, 4 cells on `--blush` | Static | Review count, press, shipping |
| 4 | Shop by door | Lips · Eyes · Face · Skin & Body · Combos, each a packshot on white with a swipe of its hero product's colour behind the label; Aflairza Professional as a sixth, visually separate door | Phone: 2-col grid, 3 rows (replaces 7 rows of tiles, `home.md` Mobile). Pattern: KK "Category portals" | Swipe draws in view | Category paths |
| 5 | **The Moods** | Velvet Vibes 01–08 names + ₹299 + "Add" | Full-width name lines | Moment 2 | Add to bag from home |
| 6 | Bestsellers rail | Real in-stock products with review counts from `content/home.md`: Perfect Grip Primer 12 ML ₹629 (176), Clay Matte 2.0 Liquid Lipsticks 2 ML × 10 ₹799, 100 ML Perfect Grip Spray ₹584 (216), Set & Forget Translucent 01 ₹549 (95), Rizz Matte Black Eyeliner ₹179 (101), Concealer Refill ₹249 (138). Stars `[needs client input]`; recheck stock at build | Snap rail, name-led cards (R6), Quick Add. Pattern: KK "Orbit rail" (no tilt on phone) | In-view card rise | Cards with price + Quick Add |
| 7 | True Stay | 8 True Stay shades (₹449, MRP ₹499) as **one card with 8 dots**, each dot links to its shade URL (C-4) | Card + dot row | Dot tap swaps photo | Shade choice |
| 8 | Glitter & Pixel | Shimmers 13 Pixel Party and 8 Glitter Glitch (₹199 ~~₹249~~), Lash Decode Black Mascara 9 ML ₹449 | 3 tiles | Moment 3 | Price, Add |
| 9 | Brand band | "Affordable Luxury. It's time to Recode your glam game." + "a decade of experience in designing, producing, and managing cosmetic products globally" + partnerships in Germany, Taiwan and Thailand (verbatim, `pages__about-us.md`) | Big type on white, one pink swipe under "Recode" | Scroll text fill (R3) | Brand credibility |
| 10 | Find us IRL | 14 mall kiosks (Pacific Mall, Omaxe Mall; Delhi NCR, Dehradun) (`pages__kiosk-locations.md`) | One line + "Store locator" | Static | Trust |
| 11 | Service band | "Free shipping on prepaid orders above ₹499 · all orders above ₹1,000"; delivery up to 3–20 days by ground courier (`pages__shipping-policy.md`); COD on most pin codes; returns only for damaged, defective, expired or wrong items, with an unboxing video (`policies__refund-policy.md`); support Mon–Fri 10–5 | 4 plain cells. Pattern: KK "Promise band" | Static | Honest policies |
| 12 | Footer | Above | | — | |

**Home, first phone screen (390 × 844)**
| What | For whom | Proof | CTA wording | Inside 844 px |
|---|---|---|---|---|
| "We make affordable luxury colour for every day of your week." | Indian Gen-Z and young women arriving from Instagram, ₹200–₹800 basket | "Proudly Indian · Featured on Shark Tank India, CNBC Awaaz"; 6,422 reviews (live widget) | **Shop Velvet Vibes · ₹299** / Shop all lips | Logo + bag, offer line, H1, price, both CTAs, crayon with Sunday's swipe, "Skip the week ↓", bottom tab bar. No popup |

### Collection (`best-lipsticks`, 23 products)
| # | Section | Content (source) | Layout | Motion | Must-haves |
|---|---|---|---|---|---|
| 1 | Header | H1 **"Lipsticks"** + one line in their voice: "Bullets, crayons, liquids and glosses. Affordable Luxury in every shade." `[confirm]` + count "23" | Compact, ≤ 180 px on phone (C-1, C-5) | Moment 4 begins | H1, count |
| 2 | Chips | Format: Bullet · Crayon · Liquid · Gloss · Liner · Mini sets; Finish: Matte · Gloss (from titles only, C-2); sort; "In stock" | Sticky chip bar, horizontal scroll | Swipe ribbon under it (moment 4) | Filters that work |
| 3 | Grid | Name-led cards: line + shade as the title ("True Stay · 01 Cherry Rush", "Velvet Vibes · 15 shades"), swatch dots + count, ₹ price + MRP, `[★ — live widget]`, Quick Add; sold-out sorted last (C-3, C-7, C-8). True Stay grouped into one 8-dot card | Phone 2-col, desktop 4-col; all 23 on one page | Swatch dot → stroke on hover/in view; moment 5 on tap | Price, shade, Quick Add on every card |
| 4 | Shade help | "Not sure? Start with the week" → Velvet Vibes | One band | — | Help choosing |
| 5 | Service band + footer | As home | | | Policies |

**Collection, first phone screen (390 × 844):** offer line, header (H1 + count), chips, and **the first 2 product cards with price and Quick Add visible**. The live page starts products about 1,600 px down on desktop and buries them behind 14 circles and a video strip on phone (C-1).

### Product (Velvet Vibes Lip Crayon)
| # | Section | Content (source: `products.json`) | Layout | Motion | Must-haves |
|---|---|---|---|---|---|
| 1 | Gallery | 36 photos; first frame = the selected shade's packshot (eager, `fetchpriority=high`, sized) (P-1); alt "Velvet Vibes Lip Crayon, 05 Red Flag Energy" (P-8) | Phone 4:5 at about 50 % of screen height, swipe; desktop sticky left | Moment 6 swaps frames | Image |
| 2 | Buy panel | H1 "Velvet Vibes Lip Crayon" · "1.5 g" · **₹299** ~~₹349~~ · "Inclusive of all taxes" · `[★ — live widget]`. Picker: 15 round dots in two labelled rows **"The Moods 01–08"** and **"The Week 09–15"**, selected name in full ("09 · Sunday") (P-2). Qty. **Add to bag**. Policy line: "COD on most pin codes · Damaged or wrong items replaced (unboxing video needed); no returns once opened" (P-3) | Under the image; no EMI banner (P-6) | Moment 6 | Name, price, picker, qty, Add to bag, policy line |
| 3 | Pincode check | Delivery estimate (keep the live app) | Inline | — | Delivery |
| 4 | About it | Verbatim overview + 6 key features | Accordion open by default | — | Description |
| 5 | Facts accordions | **Ingredients** `[needs client input]` · **Wear time** `[needs client input]` · **How to apply** `[needs client input]` · **Made in India**: Manufactured by KASCAP Glass Pvt. Ltd., Taloja; M.L. No. MH/105213; earliest expiry 03/29 (verbatim) · **Shipping** and **Returns** in plain words (policies) | Accordions | — | Honest policies |
| 6 | Reviews | Judge.me widget (live); no AI summary, no "people viewing" counter (P-4) | | — | Real reviews |
| 7 | Pairs with | Color Bomb Lip Liner Sets ₹999, Made in Germany Matte Lip Liner Smacker ₹299, Let Me Gloss U ₹149 | Snap rail | In-view rise | Cross-sell below the fold |
| 8 | Sticky bar (phone) | Shade dot + name, ₹299, **Add to bag**; appears only after the main button scrolls out (P-7) | Bottom, above safe area | Dot retints with shade | Persistent CTA |

**Product, first phone screen (390 × 844):** image (about 50 %), then name, 1.5 g, ₹299 ~~₹349~~, the 15-dot picker with the selected name, qty, **Add to bag**, and the policy line, all inside 844 px. The live page shows a blank grey gallery with title and price below the fold (`product.md`).

## 6. Facts and gaps

**Verified extras (outside the structured data):**
- Judge.me total "6422" reviews and per-product counts (e.g. Perfect Grip Primer 12 ML 176, Clay Matte × 10 368) appear in the crawled text `content/home.md`; star values do not. Counts render from the live widget in production; static counts in the preview carry a `[live widget]` tag.
- Press row "Featured on: Business Insider, Shark Tank India, CNBC Awaaz, Financial Express, ETRetail" seen in `audit/before/home-desktop.png` (audit H-9). Logo files are not in `source/`.
- The logo file is black, not red (`logo-1.webp`, sampled #212020); the favicon monogram is pink #F92A79.
- Contact: support@recodestudios.com, toll free 1800 419 4959, WhatsApp chat +91 98778 16471, Mon–Fri 10:00–17:00 (`pages__contact-us.md`).

**Banned claims:**
- No star ratings typed by hand; no "bestseller" badge without the client's data.
- No "vegan", "cruelty-free", "dermatologically tested", wear-time or ingredient claims unless a product description says so (`missing.md` hand notes).
- "Made in Germany" only on the 4 products whose titles say it; Velvet Vibes is Made in India (KASCAP). The Germany/Taiwan/Thailand partnership line stays in the brand band, never beside a specific product.
- No financial or investor claims (listed company; investor pages exist).
- No "people viewing" counters; no countdown timers without a real end date (H-8, P-4).
- No sold-out product as a hero (Lip Smacker Lipstick, Gloss Fix, 03 Madras, 03 Sindhu).

**Data hygiene to raise:** `-copy` handles with mismatched titles (e.g. `recode-blue-pookie-kajal-0-3g-copy` is titled "Caramel Pookie Kajal"); vendor spelled two ways; internal collections ("Wizzy Best Selling -- DO NOT DELETE", "Sold out Product"). Exclude them from the preview.

**Client questions** (from `source/missing.md` + this direction):
1. One free-shipping rule: header says above ₹999 + ₹35 off prepaid; home says ₹500; policy says ₹499 prepaid / ₹1,000 all. **Resolved:** owner chose the policy rule (decision 2).
2. Star ratings per product and overall (Judge.me), and permission to show them.
3. Velvet Vibes per shade: finish, undertone, ingredients, wear time, how to apply. Confirm the photo-to-weekday mapping.
4. Press logo files and the context of the Shark Tank India feature.
5. Is the age gate legally required? Can the fraud notice move off the first screen?
6. Is there a story behind the weekday shade names (a campaign or line idea)? If so, their words go into the hero sub.
7. Lifestyle/model photos with Velvet Vibes on lips (none in source; the hero uses packshots + strokes until supplied).
8. Unpublish or redirect the `-copy` duplicates.

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/`. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, each with a `Shopify port:` comment naming its Liquid file. Hero strokes are inline SVG paths traced once from the zig-zag in photo 12 and recoloured by token; the crayon is a cut-out of the real packshot (background removed, not redrawn). Shade colours come from the §2 tokens keyed by variant number.

**Targets:**
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95 (live home: 11).
- LCP image eager + `fetchpriority=high`; no lazy hero (H-2). CLS ≤ 0.1.
- No horizontal overflow at 390 px. Minimum text 14 px.
- `motion-parity.js recode home|collection|product` PASS.
- Works in Safari, Chrome and Firefox.

## Appendix · Media prepared for the build (2026-11-15)
| Day | Shade | Crayon cut-out (cap off, transparent, 1200 h + 640 h) | Stroke-only photo (trace the SVG path / sample colour) |
|---|---|---|---|
| Sun | 09 Sunday | `preview/public/img/crayons/sun-{1200,640}.webp` (photo 11) | photo 12 |
| Mon | 10 Monday | `…/mon-*.webp` (photo 15) | photo 16 |
| Tue | 11 Tuesday | `…/tue-*.webp` (photo 18; its collar is dark grey in the brand's own photo, not an edit) | photo 19 |
| Wed | 12 Wednesday | `…/wed-*.webp` (photo 24) | photo 22 |
| Thu | 13 Thursday | `…/thu-*.webp` (photo 27) | photo 28 |
| Fri | 14 Friday | `…/fri-*.webp` (photo 30) | photo 31 |
| Sat | 15 Saturday | `…/sat-*.webp` (photo 35) | photo 34 |

Photos are `source/assets/web/products/recode-velvet-vibes-lip-crayon-1-5-g-<n>.webp`; each cut-out's label band reads its own day, which confirms the mapping. Cut-outs are background removal only (no regeneration, no upscaling); ~17–19 KB at 1200 h. Shadow is not baked in: if the hero needs one, use a pre-rendered soft ellipse image, never CSS `filter`.
