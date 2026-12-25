# Futuristic moves: Artilect Designs homepage v3

Researched 2026-11-01. Third pass. Follows `ANALYSIS-v3.md`: the owner rejected v1 (dark tech) and v2 (calm, bright, anonymous). Patterns only; no code, image or layout is copied.

**The question:** which moments are futuristic and bright, and which put all three services into one transformation?

**The answer:** the film splits into three service panels, then each service arrives as a coloured arch world over bright rooms. Ranked table at the end.

| Label | Meaning |
|---|---|
| **O** | Seen by me in frames at 1440×900 or 390×844 |
| **D** | Live DOM sampled at scroll stops (rect, transform, clip, colour) |
| **C** | Read in the site's served JS or CSS |
| **I** | Inferred from the above |
| **E** | My estimate |
| **U** | Not verified |

Scroll length is in screens of that device (900 px desktop, 844 px phone). Evidence: `research/reverse/<site>/`, `research/reverse/_measure/`, `research/captures*/`.

---

## 1. Sites torn down

All returned HTTP 200 on 2026-11-01. Awards read from Awwwards listing pages today unless marked.

| # | Site | Type | Award | Bright? | Stack verified at runtime or in code |
|---|---|---|---|---|---|
| 1 | [White Desert](https://white-desert.com/) · Antarctica | Luxury hospitality | SOTD, Sep 11 2026 | Yes: white page, ice blue | GSAP ScrollTrigger pin, Next.js. No canvas |
| 2 | [ERA Residence](https://www.era-residence.com/) · ES | Real estate | Site of the Month, Aug 2026 | Yes: sky blue, cream | ScrollTrigger at runtime, 80+ triggers |
| 3 | [LPAS](https://lpas.com/) · US | Architecture and interiors | SOTD, Oct 10 2026 | Partly: film dimmed 60 % | GSAP pin plus containerAnimation, Lenis. Stack was hidden earlier; now read in code |
| 4 | [Stanzza](https://stanzza.design/) · ES | Interior studio, three disciplines | HM, Sep 14 2026 (earlier file) | Yes: paper, olive, navy | GSAP 3.15, sticky, scrub .8 |
| 5 | [Belgrade Arbor](https://belgradearbor.rs/en) · RS | Real estate | SOTD, Oct 17 2026 | Partly: three colour worlds | Lenis, 2 canvases, 48 MB video |
| 6 | [ecoLINEAR](https://ecolinearstudio.com/) · UK | Architecture studio | HM, Aug 18 2026 (earlier file) | Yes: `#ECECEC` page | GSAP DrawSVG in code. 0 video, 9 MB images |
| 7 | [Omniyat](https://www.omniyat.com/) · **Dubai** | Luxury real estate | None claimed | Yes | Sticky stages |
| 8 | [Exo Ape](https://exoape.com/) · studio | Bar set by the owner | None claimed | **No: technique only** | From `the-aipreneurs-revamp` teardown |

Reused without a new teardown: Kononenko (SOTD Aug 23 2026, WebGL), TARQ (HM Sep 29 2026), Tengile MalaMala (SOTD Oct 3 2026), Loam House (HM Sep 24 2026).

| Tried and dropped | Why |
|---|---|
| Delar | Dark, Tilda. SOTD is from Design Nominees; `awwwards.com/sites/delar` gives 404. Only idea: hero as three vertical panels |
| Hubtown | SOTD Jun 10 2026, India. Virtual scroll, `#020A19`, 5 frames captured. Not re-run: dark |
| TWODESIGNERS | SOTD is from **2010** |
| Studio Namma | SOTD May 8 2026, but a web agency |
| Nabil Issa | HM Aug 14 2026, but near-black type chapters. Earlier file covers it |

---

## 2. Moments

### M1. White Desert: one image cuts into three strips (closest to the brief)

| Field | Value |
|---|---|
| Frame by frame | Ice-plain photo fills the screen, "OUR CAMPS" in the centre. Title shrinks 90 → 60 px. Three vertical strips of the photo narrow at different speeds, third first, and ice shows through the gaps. Then the row travels sideways with camp cards on the ice (O, D) |
| Technique | One SVG `clipPath` of **3 `rect`s** on one image. GSAP sets each rect's `width` to 0 in a pinned timeline: rect 3 in 50 % of the phase, rect 2 in 75 %, rect 1 in 100 % (C) |
| Scroll | Pin from y 6300. Text phase about .9 screens, strips about 1.2 screens (I, from code durations and measured travel of .57 px per px). Whole pin about 2.5 screens + 1.5× sideways width (C) |
| % viewport changed | 100 % |
| Type | Display serif caps, Cardinal Classic Long in the font report, 90 → 60 px. Phone 32 → 24 px (C) |
| Colour | Image overlay only .1 (C). The colour behind is a second bright photo, not a fill (O) |
| Phone | **Kept** at 390: same strips, same pin, seen frame by frame (O, `sheet-phone.jpg` row 4) |
| Artilect | One film or still is cut into **three service panels**: see S1 |
| Cost | About 1 KB of logic, one image or one video decode. No extra media. Phone fit: good |

### M2. White Desert: mist from hero into white page, title blurs

| Field | Value |
|---|---|
| Frame by frame | Film in view, 256 px title low. Scrolling, the film holds still, cloud rises from the bottom, title blurs and climbs into it. Screen ends pure white, then a serif statement (O) |
| Technique | Film wrapper counter-translated 1:1 with scroll to hold it (D: y 299 at scroll 299). Cloud PNG in a sticky 100svh box, `rotateX 90 → 0`, `transform-origin: bottom`, no perspective. Title `blur 0 → 10 px` (C) |
| Scroll | 2 screens (hero box 1800 px) (D) |
| % viewport changed | 100 % |
| Type | Oswald 400, 256 px caps. Phone 80 px (D) |
| Colour | Film → `#FFFFFF`. The opposite of a dark fade |
| Phone | Same, 2 screens (O, D: sticky 844 in 1688) |
| Artilect | Hero film dissolves into daylight. Use a white bloom from a window side, not cloud. Keeps the page bright straight after the film |
| Cost | One PNG, or CSS gradient at 0 KB. `filter: blur` on large type costs on phones: blur at most 6 px there (E). Phone fit: good |

### M3. White Desert: panels that expand

| Field | Value |
|---|---|
| Frame by frame | Row of panels. Active one is wide and sharp, others narrow and frosted. Hover moves the wide state (O) |
| Technique | Active width 50 %, others 50 / (N−1) %, .75 s. Inactive overlay `backdrop-filter: blur(7.5px)`, content fades in .2 s (C) |
| Scroll | None, hover-driven. Height 85svh (C) |
| % viewport changed | The whole band, 85 % of screen height (C) |
| Type | Italic serif, about 42 px (E) |
| Phone | Becomes full-width stacked cards, all open (O) |
| Artilect | Three services as 50 / 25 / 25. Stanzza's "About us" does the same with colour off → on |
| Cost | About 1 KB, frosted only on desktop. Phone fit: good if tap-driven, not hover |

### M4. ERA: a coloured arch rises over a bright film

| Field | Value |
|---|---|
| Frame by frame | Bright pool scene, title overhead. Picture slowly zooms. A pale-blue arch rises from the bottom with curved text, fills the screen, and the next chapter sits inside (O) |
| Technique | **No mask.** Next section is a plain block with `border-radius: 720px 720px 0 0` (half the viewport width) scrolling over a sticky hero. Hero sticky 900 in 5220. Picture scale 1 → 2 with an accelerating curve: 1.01 at y 2400, 1.27 at 3600, 2 at 4500 (D) |
| Scroll | Hero 4.8 screens. Arch travel 1 screen (D) |
| % viewport changed | 100 %. Reused at y 15179 in `#F3F3EC`, so each world enters through an arch (D) |
| Type | Ambroise condensed Didone, 173 px, −2.4 % tracking. Phone 90 px (D) |
| Colour | Flat `#B5CEDB`. Film stays at full brightness until covered (O) |
| Phone | Same: hero 844 in 2727 (2.2 screens of travel), arch radius half of 390, title fixed behind (O) |
| Artilect | Each service world arrives through an arch. Artilect owns the motif: Café Delice doors, Key arched mirrors |
| Cost | About 0 KB. Transform only. Phone fit: good |
| Do not take | The opening: burgundy `#340C24`, arch not visible until about 9 s (O, `t13`) |

### M5. LPAS: service cards cross the film

| Field | Value |
|---|---|
| Frame by frame | Film with H1. Scrolling, colour-plated cards enter from the right and cross it, each with name, count and small photo. Film stays behind (O) |
| Technique | **Pinned sideways travel** with `containerAnimation`, not stacked panels as the earlier file said. Pin = 3× viewport width. Overlay `rgba(0,0,0,0 → .6)` on the film (C, D) |
| Scroll | 4320 px, **4.8 screens** for 5 cards. Travel .93 px per px (D) |
| % viewport changed | One card 54 %, image box height grows 450 → 615 px as it crosses (D) |
| Type | Aeonik 400, 56 px. Phone 44 px (D) |
| Colour | Muted: `#625653`, `#925434`, `#E3C1AA` (D) |
| Phone | Cards 390×275, 33 % of screen each, stacked over a sticky film. Image slides in `xPercent 120 → 0` on enter, not scrubbed (C, D) |
| Artilect | For three services 2.9 screens. **Do not take the .6 overlay**: it repeats v1. The phone version is the useful part: 33 % bands |
| Cost | 65 MB video hint at LPAS. Artilect can reuse one film. Phone fit: good |

### M6. Stanzza: three-discipline deck

| Field | Value |
|---|---|
| Frame by frame | Navy field, title, then three tall cards travel sideways: paper "Architecture" with a drawing, notched navy "Design" with five photos, paper "Delivery" with a site photo (O) |
| Technique | Sticky section with sideways scrub: Design card x 1279 → 849 over 2000 px, scrub .8 (D, C) |
| Scroll | Section 7 screens, sideways part about 2. Phone sticky 5064 in 10128: 6 screens (D) |
| % viewport changed | About 75 %, field stays (E) |
| Type | Instrument Serif about 50 px; numerals 120 / 107 px (D) |
| Colour | Navy gradient and paper `#F4F3EB` alternate card to card (O) |
| Phone | Sticky kept. Delivery card past frame cap earlier (U) |
| Artilect | Same three-part offer. Worth learning the **paper, colour, paper** rhythm and a drawing as first card. 7 screens is too long |
| Cost | Under 1 MB video. Phone fit: caution, long |

### M7. Stanzza: image grows out of a colour field

| Field | Value |
|---|---|
| Frame by frame | Olive field rises. Room image inset, name and stats beside it. Image grows to the edges and keeps zooming, field disappears (O) |
| Technique | Sticky stage 900 in 3087. Image 921×580 → 1309×824 → full bleed by y 3650 → 1784×1123 by y 4750 (D) |
| Scroll | Bleed in .55 screens, zoom hold 2 screens (D) |
| % viewport changed | 20 % → 100 % image share (D) |
| Type | Instrument Serif about 40 px (O) |
| Colour | Field disappears, and the room's colours take over. Bright throughout (O) |
| Phone | Sticky 844 in 2954 (D) |
| Artilect | Service worlds' inner move: colour field, bright room grows to the edges |
| Cost | About 0. Phone fit: good |

### M8. Belgrade Arbor: giant word, photos cross it, colour per chapter

| Field | Value |
|---|---|
| Frame by frame | Each chapter is a world: pine green, vanilla, cream, navy. "YOUR ROOTS" fills the width in cream on navy, leaf-shaped photos rise across it (O) |
| Technique | Plain section stack. Photos in SVG `mask-image` shapes move over static type. Letters enter once (O). The fixed 1420×900 canvas purpose is U |
| Scroll | About 1 screen per word (D) |
| % viewport changed | 100 % colour change on section cross, no scheme swap on `<html>`: body stays `#FDFBEF` (D) |
| Type | Editorial Old 300, **240 px**. Phone 96 px (D) |
| Colour | Navy `#314759`, vanilla `#FDFBEF`, sand `#CCBF99`, acid `#E7FD55` accent (D) |
| Phone | Same. Intro sticky 844 in 5064 (D) |
| Artilect | The chapter system. Word in display face, room crossing it |
| Cost | Type about 0. 48 MB video is not needed. Phone fit: good |

### M9. ecoLINEAR: drawing plots itself per service, cards stack

| Field | Value |
|---|---|
| Frame by frame | Bright grey page. Four services: a line plan plots in a frame for each: search glass, floor plan, wall section, brick build. Number and name swap beside it (O) |
| Technique | Sticky stage, GSAP DrawSVG stroke reveal (C). Opening: `[data-plan-line]` draw and image clip `inset(100% 0 0 0)` (C) |
| Scroll | Stage 900 in 4500: 4 screens of travel, 1 per service (D) |
| % viewport changed | About 30 %, a calm frame (E) |
| Type | Montserrat, about 32 px (E). Weak; do not take |
| Colour | `#ECECEC`, orange `#D98E36`, clay `#9D7460` (D) |
| Phone | **Stacked sticky cards**: tops 24, 34, 44 px, h 641 in 2638, older cards dim behind (O, D) |
| Artilect | Project Management world: Key section drawing plots, then the render fills it |
| Cost | SVG only. Needs tracing, see §3. Phone fit: good |

### M10. Omniyat: inset becomes the screen (Dubai bar)

| Field | Value |
|---|---|
| Frame by frame | Inset news image rises over the film, reaches the top, snaps to full bleed (O) |
| Technique | Scroll-driven scale .9 → 1 in a sticky stage (D) |
| Scroll | **160 px, .18 screens**, y 1780 to 1940 (D). The earlier file's 450 px was the approach, not the grow |
| % viewport changed | 81 % → 100 % |
| Type | Optima 48 px caps. Phone 28 px (earlier file) |
| Colour | White gaps between image stages |
| Phone | Same (earlier file) |
| Artilect | Short, sharp finish for the panel state: don't drag it |
| Cost | 0. Phone fit: good |

### M11. Exo Ape: reel grows, words converge

| Field | Value |
|---|---|
| Frame by frame | Small film centred, "Play" and "Reel" apart. They meet as the film fills the screen (O, earlier teardown) |
| Technique | Pinned 200vh. Video scale .25 → 1, words ±288 px → 0, linear (earlier teardown, O) |
| Scroll | 1 screen |
| % viewport changed | 6 % → 100 % area |
| Type | Lausanne 300, 10vw |
| Colour | Dark section: learn the mechanism only |
| Phone | Scale .6 → 1, words move outward |
| Artilect | Work section: "Walk" and "through" close around a bright film |
| Cost | Under 2 MB loop. Phone fit: good |

---

## 3. What Artilect already owns, measured

Film brightness from frames every 2 s: mean L, p95. Premium band in `premium-visual-references.md`: L .38 to .63, p95 .73 to .98.

| Asset | Size | L · p95 | Continuous shots | Best use | Watch |
|---|---|:-:|---|---|---|
| `marina-mall.mp4` | 1080p, 47.7 s | **.62** · .87 | **One 47 s shot** (scene test: 0 cuts) | Brightest. Service split or scrub | Pink Joe & The Juice branding |
| `cafe-delice.mp4` | 1080p, 36.7 s | .54 · .83 | Soft dissolves. **Doors open and camera walks through at 2.7 to 5.8 s** | Door move | 1080p only; no 4K source seen. Starts near black |
| `hero-saars.mp4` | 1080p, 18 s | .55 · .94 | 1.5 to 13 s glide, through glass door | Second door option | Cars, signage: least premium, per earlier file |
| `gharnata.mp4` | 1080p, 53.8 s | .51 · .88 | 3 to 6 s shots | Warm oak, trees: Sustainability visual | Do not imply LEED |
| `hessa.mp4` | 1080p, 49.6 s | .43 · .72 | 3 to 7 s shots | Lowest. Avoid | p95 below band |
| `hero-reel.mp4` | 1440p, 24.1 s | .51 · .84 | 8 clips, dissolves | Existing hero | Opens on pink drive-through |
| Raw films | 4K: Gharnata, Hessa, Saars; Marina 1080p | n/a | Same | Re-encode | 1.3 GB. ARTILECT mark baked in on the encoded cuts I saw; raws not opened frame by frame |
| Key renders `24-10-25/*.jpg` | 5760×4316 | Not measured | Stills | Terracotta and teal rooms | Six images |
| Key "sections" | 5120 to 5760 wide, 2:1 to 3:1 | Not measured | Stills | PM drawing | **These are coloured rendered elevations, not line drawings.** No CAD or plan file was found in Assets |

**Sequence cost, encoded today** (WebP q62, one image per scrub step, in scratchpad, nothing shipped):

| Clip | Desktop 1280×720 | Phone 540×960 |
|---|:-:|:-:|
| Delice doors, 3.1 s | 90 frames, **3.1 MB** | 72 frames, **1.7 MB** |
| Marina, 16 s | 120 frames, 4.7 MB | 90 frames, 1.9 MB |
| Saars door, 11.4 s | 120 frames, 7.4 MB | 90 frames, 3.1 MB |
| All-intra H.264, Saars, 720p, 15 fps | 5.2 MB | Not tested |

Door clip L runs .42 → .55: it gets brighter as you enter (pixels, six frames). Colour worlds from what is already there: Key terracotta, Key teal, brand `#00C09F`, and a moss green from planting. Exact values are for the art director and need the owner's OK.

---

## 4. Moves that put three services in one transformation

### S1. Film splits into three (recommended lead)

```
Desktop 1440                             Phone 390
┌──────────────────────┐                 ┌────────┐
│  bright film          │  full screen    │ film   │
│  ARTILECT word        │                 │        │
└──────────────────────┘                 └────────┘
        ↓ scroll 1.5 screens                   ↓ 1.3 screens
┌──────┐ ┌──────┐ ┌──────┐               ┌────────┐ Interior Design
│Inter.│ │  PM  │ │Sust. │ gaps open      ├────────┤ Project Mgmt
│      │ │      │ │      │ colour shows   ├────────┤ Sustainability
└──────┘ └──────┘ └──────┘               └────────┘ three bands, 33 % each
```

- **One decode:** the film runs in a single `<video>` cut by three `clipPath` rects (M1). Each slot then fades to its own bright still.
- **Phone:** rects turn into three horizontal bands, 33 % each, the proportion LPAS proves (M5).
- **Colour:** gaps show a world colour, not black. No overlay.
- **Variant:** arch-topped slots using ERA's radius and Artilect's arches. On phone three arches in a row are about 110 px wide, so keep bands there (E).

### S2. Three panels that expand

After S1 settles, the panels become 50 / 25 / 25 on hover or tap (M3). Tapping grows the panel into the page (M10), a ≤ 400 ms View Transition to the service page. Page transitions on these sites are U.

### S3. Stacked arch worlds

| World | Enters as | Inside |
|---|---|---|
| Interior Design | Arch, colour 1 | Word, then bright room grows from the field (M7) |
| Project Management | Arch, colour 2 | Section plots, render fills it (M9) |
| Sustainability | Arch, colour 3 | Word, planted rooms, LEED ID+C stated plainly |

Phone: same arches. Sticky is safe: ERA and ecoLINEAR both keep it.

### S4. Image-sequence scrub through a real walkthrough

- **Move:** scrolling opens the Café Delice doors and walks you in. The room you land in is the Interior Design world.
- **Evidence:** **none of the 33 captures in `captures*/` and `reverse/` loaded a numbered image sequence** (desktop asset scan, 20+ same-pattern files). A sequence packed in a sprite or loaded after the capture would be missed. Unproven here.
- **Rule:** `MOBILE-PARITY.md` bars scrubbing a large MP4. An image sequence is a separate case and must pass the gate at CPU ×4.
- **Fallback:** 72-frame failure → `playInView` short door loop with poster.

### S5. Green Thread line

- **Move:** one SVG line runs through all three worlds, using Artilect's own phrase "The Green Thread" (`content/sustainability.md`). It shows sustainability built in from the first decision, not added later.
- **Evidence:** inspired by ecoLINEAR's plotted lines. Not seen as a page-long thread anywhere.
- **Cost:** under 2 KB. Phone: same.

---

## 5. Six display typefaces (Google Fonts)

All 13 candidates loaded from `fonts.googleapis.com` today. **Fit** = largest size where the word fits 342 px (phone) or 1360 px (desktop), measured with real font metrics, at tracking 0.

| # | Face | Weight | "Sustainability" phone / desktop | Caps phone / desktop | Seen at | Why for Artilect |
|---|---|---|:-:|:-:|---|---|
| 1 | **Instrument Serif** | 400 | 73 / 292 | 60 / 238 | Stanzza (live) | Largest lowercase fit. Condensed, sharp, current. Italic for the second voice. Single weight |
| 2 | **Oswald** | 500 | 65 / 258 | 55 / 218 | White Desert, 256 px caps | Architectural caps for giant words, closest to a title block. Common, so needs tight setting |
| 3 | **Big Shoulders Display** | 800 | 68 / 269 | 64 / 254 | Not seen; suited | Built for large signage. Most stark and futuristic here. Risk: industrial |
| 4 | **Antonio** | 600 | 66 / 263 | 64 / 255 | Not seen; suited | Refined condensed caps. Calmer than Big Shoulders, keeps the 64 px caps fit |
| 5 | **Cormorant Garamond** | 500 | 64 / 253 | 44 / 175 | Loam House, live | Luxury contrast on bright rooms. Thin at small sizes, so 48 px and up |
| 6 | **Gloock** | 400 | 56 / 221 | 44 / 173 | Not seen; nearest free match to Belgrade's Editorial Old and ERA's Didone | Heavy high-contrast display. Personality v2 lacked. Wide: longest word limits it to 56 px |

Rejected: Unbounded (40 px fit), Syne (46), Bodoni Moda and Fraunces (53), Bricolage Grotesque (52). Inter and Space Grotesk excluded as asked. Test sheet: `reverse/_measure/fonts.jpg`.

**Note:** the logo is a clean sans. The face pairs with it, it doesn't replace it. "Management" fits about the same as "Sustainability", so "Project Management" should break into two lines.

---

## 6. Proposed order (for the art director, not locked)

| Scroll | Moment | Desktop | Phone |
|---|---|---|---|
| Hero | Marina or Delice film, three service names visible at once | 1 | 1 |
| Split | S1 | 1.5 | 1.3 |
| Interior Design | S3 arch, M7 grow. Optional S4 door | 2 | 1.8 |
| Project Management | S3 arch, M9 plot | 2 | 1.8 |
| Sustainability | S3 arch, word, S5 | 2 | 1.8 |
| Work | M11 reel | 1 | 1 |
| Enquiry | Daylight close (M2) | 1 | 1 |
| **Total for these** | | **10.5** | **9.7** |

Under the 15 phone-screen target from the earlier file, before any quiet bands. `RECIPES.md` allows one hero moment per page, so S1 is the hero; arches, type and plots stay the supporting system.

---

## 7. Do not take

| Item | Why |
|---|---|
| LPAS `.6` film overlay | Repeats v1. Use colour gaps |
| ERA 9 s opening, Exo Ape 4 s lock | Three names must show at once |
| Belgrade 48 MB, LPAS 65 MB video hints | Budget |
| 7 and 9 screen chapters (Stanzza, Belgrade intro) | Long |
| Hover-only states (M3) | Parity rule |
| Pink drive-through as the opening frame | Earlier finding stands |
| `media/sustainability/` plates | L .02 to .20, per earlier file |
| Any LEED claim on an image | Source doesn't state it |

---

## 8. Not verified

| Item | Status |
|---|---|
| Timing, easing feel | Filmstrips and stops, no screen recording. Numbers are positions; S1 feel is untested on Artilect footage |
| White Desert strips scroll length | Worked out from code durations plus measured travel, not sampled at each rect |
| White Desert strips on phone | Seen in frames; rect widths not sampled. My phone sampler landed off the pin |
| Mist on phone at CPU ×4 | Not run |
| ERA | `reverse/era-residence` stopped at 5 frames behind the preloader. Used live sampling (`_measure/era`). Arch start point on phone from frames |
| ERA SOTD Aug 31, Stanzza and ecoLINEAR awards | From the earlier file. ERA Site of the Month and ecoLINEAR's listing were seen today |
| Belgrade canvases, leaf mask motion | Purpose U. Letter entrance seen in filmstrip only |
| Kononenko | Sketches are in WebGL; nothing measurable in the DOM. Sampled frames only |
| TARQ | Split heading not re-measured; phone does not scroll in headless |
| Stanzza Delivery card on phone | Past frame cap |
| REA runtime tools | Not used. Playwright, served code and frames covered the moments |
| Image-sequence scrub | **No reference site found.** Cost measured on my encodes; phone smoothness not tested |
| Three-slot film on Safari | SVG `clipPath` on `<video>` not tested on iOS. Test first; fallback is three CSS `clip-path` copies of a still |
| Film rights, render or built status | Client's clients appear in every film. Owner must confirm |
| Key sections as line art | Must be traced. Quality unknown until tried; not an exact CAD drawing |
| Tiers and fees | Not applicable; not a store |
| Not reached | Velaa, bright avenue, Mejuma, Realevate, Lenval, 21 Oaks |

---

## 9. Ranked: the 8 best moves for Artilect

Fit scored on three services, brightness, owned assets. Phone fit from references above. Build cost is my estimate. Screens = desktop / phone.

| # | Move | Three services? | Learned from | Artilect assets | Screens | Cost | Phone |
|---|---|---|---|---|:-:|---|---|
| **1** | **Film splits into three panels** (S1) | **Yes, in one image** | White Desert M1, LPAS phone M5 | Marina (L .62) or reel, 3 v2 stills | 1.5 / 1.3 | Low. 1 video, 3 rects | Good, proven at 390; test iOS |
| **2** | **Arch colour worlds** (S3) | **Yes, as page structure** | ERA M4, Belgrade M8 | Delice and Key arches as motif, 3 colours | 1 each | Near 0 | Good, proven |
| **3** | **Giant service word, room crosses it** | Yes, one per world | Belgrade M8, White Desert M2 | 5760 px Key renders | Inside 2 | Near 0 | Good at 56 to 73 px |
| **4** | **Room grows out of a colour field** | Each world's payoff | Stanzza M7, Omniyat M10 | v2 service stills, Key renders | 1 / 1 | Near 0 | Good |
| **5** | **Panels expand, tap into service page** (S2) | **Yes, navigation** | White Desert M3, Omniyat M10 | Same as #1 | 0 | Low | Good if tap-based |
| **6** | **Door opens, walk in** (S4) | Interior only | Own footage; no reference | Delice 2.7 to 5.8 s, 3.1 / 1.7 MB | 1.5 / 1.3 | Medium | **Caution.** Gate at CPU ×4, loop fallback |
| **7** | **Drawing plots, render fills** | PM world | ecoLINEAR M9, Kononenko | Key sections, must be traced | 1 / 1 | Medium. Tracing | Good, stacked cards |
| **8** | **Daylight dissolve from film into page** | No: bright glue | White Desert M2 | Any film | 2 / 2 | Low | Good; limit blur |

**Keep in reserve:** Green Thread line (S5), reel zoom for Work (M11), colour-card rhythm (M6).

**Own these five:** chaptered worlds (#2), kinetic type (#3), scroll transformation (#1), app-like transition (#5), stark colour fields over bright rooms (#2, #4). Spectacle and clarity are the same element: the transformation is the service menu.

Sources: [Awwwards architecture](https://www.awwwards.com/websites/architecture/), [real estate](https://www.awwwards.com/websites/real-estate/), [hotel and restaurant](https://www.awwwards.com/websites/hotel-restaurant/), [Hubtown](https://www.awwwards.com/sites/hubtown), [Studio Namma](https://www.awwwards.com/sites/studio-namma), [Design Nominees: Delar](https://www.designnominees.com/sites/delar), and the live sites listed in §1.
