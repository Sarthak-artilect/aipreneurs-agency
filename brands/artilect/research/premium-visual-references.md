# Premium Visual References: Artilect Designs homepage v2

Researched 2026-10-31, Stage 4 re-run. Follows `research/design-consultancy-references.md`, which still holds for structure and discovery; this file covers **look only**. Principles only; nothing here is to be copied.

**Question:** what makes the page right after a full-bleed video hero feel expensive, for a studio whose assets are interior renders and photos?

**Answer in one line:** a light page, bright untouched images, one big image at a time, and text beside the image, not on it. v1 did the opposite on all four.

Visual board: `research/captures-v2/_sheets/premium-vs-v1.jpg`

**How the numbers were taken**

| Label | Meaning |
|---|---|
| **P** pixel | Luminance (L, 0 to 1), p95 (brightest 5 % of the image) and saturation, read from screenshot pixels inside the image's on-screen box. sRGB values, not linear. Use for comparison only |
| **D** DOM | Sizes, positions, fonts, overlays and colours read from the live page in Chrome at 1440×900 and 390×844, at stops every half viewport (`captures-v2/_measure/<site>/probe.json`) |
| **F** frame | Seen by me in captured frames (`captures-v2/<site>/sheet-*.jpg`, `_measure/<site>/*.jpg`) |
| **M** motion | Worked out from how an image moved between stops. Easing and timing were not observed |
| **U** unverified | Not observed |

**Image share** = % of viewport covered by imagery, averaged across all stops after the first screen, including footers. "Peak" = the highest stop. All 12 sites returned HTTP 200 on 2026-10-31.

---

## 1. The sites

Chosen by eye for visual quality. Awards are listed only where the earlier file verified them; the others carry no award claim here.

### 1A. Look

| # | Site | Type | Image share mean / peak | Largest feature image at 1440 | Image L · p95 · sat | Treatment | Page colour | Heading at 1440 / 390 |
|---|---|---|:-:|---|:-:|---|---|---|
| 1 | **Omniyat** · [omniyat.com](https://www.omniyat.com/) · **Dubai** | Luxury real estate | 82 % / 100 % | Full-bleed 1440×900 | .45 · .73 · .08 | Natural, cool. No overlay on the feature images; 20 % black and a bottom gradient on one news slide | `#FFFFFF` | 48 / 28 px Optima, caps, 400 |
| 2 | **Aman** · [aman.com](https://www.aman.com/) | Luxury hospitality | 26 % / 55 % | Inset 915×570 + 439 wide pair, 25 px gutter | .44 · .87 · .17 | Warm, natural. No overlay | `#F3EEE7`, `#E6E2DB` | 31 / 24 px Lyon, 400 |
| 3 | **Cheval Blanc** · [chevalblanc.com](https://www.chevalblanc.com/en/) | Luxury hospitality | 35 % / 80 % | Inset 1168×657, then 538×807 portraits | .63 · .98 · .12 | High-key, natural. Gradient on the hero video only | `#FFFFFF` | 48 / 40 px Ramillas, 400 |
| 4 | **Belmond** · [belmond.com](https://www.belmond.com/en) | Luxury hospitality | 44 % / 93 % | Full-bleed 1440+ | .49 · .89 · .20 | Warm, saturated. No overlay | `#F4F4F2` | 64 / 35 px Sebenta, 400 |
| 5 | **Rosewood** · [rosewoodhotels.com](https://www.rosewoodhotels.com/en/default) | Luxury hospitality | 36 % / 80 % | 720×900 half-page, 1440×724 full-bleed | .47 · .91 · .12 | Natural. No overlay found at image centre | `#FAFBF5`, `#F0EEE0` | 48 / 32 px Austin Light, 300 |
| 6 | **AvroKO** · [avroko.com](https://avroko.com/) | Hospitality interior studio, closest to Artilect's F&B work | 24 % / 43 % (lead slide not counted) | Lead slide about 1327 wide (F), 626×482 below | .57 · .79 · .13 | Warm, saturated. No overlay | `#F7F5EF` | 60 / 45 px Roslindale, 300 |
| 7 | **Joseph Dirand** · [josephdirand.com](https://josephdirand.com/) | Top interior architect | 53 % / 53 % | Inset 936×624 | .48 · .86 · .10 | Natural daylight. No overlay | `#E5E5E5` | No headings. 12 px captions |
| 8 | **Vincent Van Duysen** · [vincentvanduysen.com](https://vincentvanduysen.com/) | Top architect and interiors | 100 % / 100 % | Full-bleed 1440×1080 | .38 · .83 · .17 | Muted, warm wood, some black and white. No overlay | Image only | 24 px name only |
| 9 | **dsgn Interior** · [dsgninterior.se](https://dsgninterior.se/) · Awwwards HM (earlier file) | Interior studio | 100 % / 100 % | Full-bleed 1440×900 | .42 · .78 · .11 | Warm. **Only a 15 % brown veil** `rgba(89,64,54,.15)` | Image only | 124 / 64 px Cera Pro, 500, −4.7 % tracking |
| 10 | **Kononenko** · [kononenkogroup.com](https://kononenkogroup.com/) · Awwwards SOTD (earlier file) | Architecture bureau, **render-led** | Not measured (WebGL) | Full-bleed renders (F) | Not measured | Bright, natural renders (F) | `#FFFFFF` | 131 px grotesque, 88 px serif, 400, −3 % / 42 px |
| 11 | **Studio Piet Boon** · [pietboon.com](https://www.pietboon.com/) | Interior studio | 16 % / 31 % | Inset 530×400 | .45 · .83 · .07 | Muted, natural | `#E9EAE3` | 33 px Avenir, 500 |
| 12 | **Kelly Wearstler** · [kellywearstler.com](https://www.kellywearstler.com/) | Top interior designer | Partial (popup) | Full-bleed video, 4-tile row (F) | .48 · .77 · .27 (phone) | Saturated, graded. No overlay | `#FFFDFA`; footer `#0F0F0F` | 24 px Druk Wide, Caslon body |

### 1B. Composition, motion, phone

| # | Site | Sections | How a feature section is composed | Text vs image | Space between image rows, desktop / phone | Motion on images | Phone version of the section |
|---|---|:-:|---|---|:-:|---|---|
| 1 | Omniyat | 9 | One image fills the screen, one short heading sits on its calm area. White bands between groups | Heading on image, on sky or sea | 578 / 495 px | **Grows** 1296×810 → 1440×900 (90 → 100 %), **sticky** stages, scale 1.5 → 1 on a later image (M) | Same grow, 351 → 390 wide. Full-bleed 390×844, 28 px text |
| 2 | Aman | About 6 | Two images side by side, 63.5 / 30.5 split. Label, title, two lines, link below each | Always below | 480 / 222 px | None seen on images (M). Hover only | Inset, 25 px gutters, 341×449 stacked. Full-width Reserve bar |
| 3 | Cheval Blanc | 9 | **Three alternating chapters**: 2:3 portrait and text, mirrored left, right, left. Label, 48 px title, three short paragraphs | Beside, 120 px gap | 192 / 388 px | **Light parallax**: image moves at 0.87 of scroll speed (M) | Edge-to-edge 394×591, then 40 px title and text below |
| 4 | Belmond | 5 | Full-bleed image with two words travelling across it ("Trains,", "By Belmond") | One or two words on image only | 164 / 203 px | Image starts about 5 % oversized and settles; words move up over it (M) | Full-bleed 406×878, 35 px words |
| 5 | Rosewood | About 8 | 50/50: image fills half, tinted cream panel holds centred text. Also three portrait rail | Beside; caps title on image only for film slides | 204 / 224 px | Slides and swipe rails (F) | Inset 320×400 above centred text |
| 6 | AvroKO | About 7 | Large lead image with a thin caption row, then image and text pairs on cream | Beside or below | 372 / sparse | Locomotive smooth scroll. Image effects U | Inset 359×269, 16 px gutters, text below |
| 7 | Dirand | 1 long feed | One image per screen, centred, caption under it. Nothing else | Caption below | 96 / small | **None.** Paged scroll | 270×180 images in a column, 60 px side margins. Weakest phone in the set |
| 8 | Van Duysen | 1 | Full-screen slideshow, slow crossfade, no copy | None | n/a | Crossfade (F). 61 MB of images | Full-bleed crop (1125 wide), first slide seen |
| 9 | dsgn | About 6 | Full-screen image per project, one word centred | Name on image, nothing else | Stacked, no gap | Sections stack over one another on scroll (F, M) | 64 px, full-bleed. **Only first screen captured** |
| 10 | Kononenko | 10 | White statement band, then full-bleed render. Text chapters with sketches | Beside or below | 433 / 69 px | 1 canvas, sticky 900 in 1800 (D). Sketches draw in (F) | Images inset, 42 px headings, text-heavy |
| 11 | Piet Boon | About 8 | Text block, then carousels of 530×400 images | Beside | 609 / 412 px | Carousels only (F) | Inset 333×400 |
| 12 | Wearstler | About 5 | Full-bleed video, then a row of four tiles, then two half-bleed tiles | Label under tile, or small name on image | 119 / 142 px | Video. Rest U | Inset 357×358 |

**Reading the table:** two families look premium, and both are bright.

| Family | Sites | Image share | Why it works |
|---|---|:-:|---|
| **Immersion** | Omniyat, Van Duysen, dsgn | 82 to 100 % | Images are calm enough to carry a heading with no veil |
| **Gallery on paper** | Aman, Cheval Blanc, Rosewood, AvroKO, Dirand | 24 to 53 % | Light page frames each image; text stays out of it |

Piet Boon (16 %, 530 px images) has the lowest share measured. It reads tidy but catalogue-like, the least premium of the 12.

---

## 2. Rules that separate premium from cheap

| # | Rule | Measured on these sites | Cheap version |
|---|---|---|---|
| 1 | **Light page** | 10 of 10 sites with a visible page colour use white or off-white behind feature sections, `#E5E5E5` to `#FFFFFF`. The other two are all image. **0 of 12 use a dark page.** Dark appears only in a footer (Wearstler `#0F0F0F`, Cheval Blanc taupe `#6F625D`) or an action bar (Aman `#313131`, Rosewood `#013D2D`) | Black stage with images emerging from it |
| 2 | **Bright, natural images of rooms** | Image L .38 to .63, median **.47**. p95 .73 to .98, median **.83**: every image has real highlights. Warm tone R−B up to +.17 (P). Frames show rooms, light and material, not client signage (F, not exhaustive) | L under .30, muddy shadows, logos and products as subject |
| 3 | **No dark veil on feature images** | 9 of the 11 measured: none seen on feature images (Kononenko not measured). Strongest veil on a feature image: dsgn at **15 %**, tinted brown. Heavier treatment appears only on hero films and news slides, such as Omniyat's 20 to 50 % (D) | Black gradient to make text legible |
| 4 | **One dominant image at a time** | The lead image takes at least 60 % of width (Aman 63.5 %, Dirand 65 %, Cheval 81 %, Omniyat 90 to 100 %) or at least 85 % of height (Cheval 2:3 portrait at 90 %, Rosewood 100 %) | Many competing elements, or small tiles (Piet Boon 530×400) |
| 5 | **Text beside the image, not on it** | Aman, AvroKO, Dirand, Piet Boon: 0 text over feature images. Cheval: 2 of 75 strings. On feature images, text is **one heading of 1 to 6 words at 48 px or more** on a calm area (Omniyat sky, dsgn, Belmond). Short body text on an image appears only on hero films and film slides (Omniyat, Rosewood), not feature rooms (D, F) | Paragraphs, chips, checklists on the photo |
| 6 | **Quiet type, normal weight, no tech signals** | Feature headings 31 to 64 px (median about 48), or very large 124 to 131 px at 400 to 500 weight with −3 to −4.7 % tracking. **No display heading is lighter than 300, and those two are serifs. No monospace among the fonts measured on any page.** 7 of 12 lead with a serif or flared face; Kononenko and Wearstler mix one in | Hairline display type, mono labels, numbered rails |
| 7 | **Breath, and one idea per screen** | First gap after hero media: 256 to 495 px, median **372 px** (Aman 280, Belmond 306, Cheval 438, Rosewood 256, Omniyat 450, Kononenko 495). Hard edge, no fade, on Belmond and Cheval. Gap between image rows: 96 to 609 px, median 372 px. Feature copy: about 4 elements (label, title, short text, link) (D, F) | Continuous pinned sequence, no pause |
| 8 | **Motion moves the picture, slowly** | Omniyat 90 → 100 % grow; Cheval 0.87 parallax; Belmond about 5 % settle; Aman and Dirand static. No wipes, seams or masks seen on feature images. All kept on phone where the site scrolled normally (M) | Effects that compete with the room |

### What follows the hero

Film or image, measured from the DOM.

| Site | Straight after the hero | Height |
|---|---|:-:|
| Belmond | Off-white band, 48 px welcome line, then full-bleed image | 306 px |
| Cheval Blanc | White band, 40 px centred line, then inset image at 81 % width | 438 px |
| Rosewood | White band, 48 px heading, then three portraits | 256 px |
| Aman | Cream, heading and link, then image pair | 280 px |
| Gilles & Boissier (partial capture) | White band with caption, then inset image | Not measured |
| Omniyat | Video stays sticky, an inset image grows into it, then white band | 450 px |

**Pattern:** after a loud opening image, luxury sites go quiet. A light band with one sentence comes first, and the next image only arrives after that pause.

### Light or dark for warm interiors

**Light.** Every site here with warm interiors (Aman, Cheval Blanc, AvroKO, Dirand, Rosewood) sits them on white or warm off-white. Warm wood and leather have mid-tones that look rich next to a light page. On black, only the light fittings show and the room falls away, which is what happened in v1.

| Point | Evidence |
|---|---|
| Hero continuity | Artilect's daylight hero video posters are L .44 to .58, so a light page continues them. A black stage after them would be a hard tonal cut |
| Dark images are fine, dark pages are not | Neri&Hu (excluded, partial) places a dim image, L .22, on white and it still looks considered |
| Dark-led counterexample | Bulgari Hotels opens on black with text only. It looks thin (F, judgement) |
| Allowed dark | Footer or contact band only, as Wearstler does (Cheval Blanc uses a dark taupe) |

---

## 3. What v1 did wrong

Judged from `audit/scrub/final/` frames, `audit/after/final-sheet.jpg` and `audit/before/home-desktop-sheet.jpg`.

**The owner's "downgraded" is measurable: the images got darker than the old site's.**

| Image L on screen | Old site (v0) | v1 | Premium set |
|---|:-:|:-:|:-:|
| Mean | .38 to .58 (image grids, includes some page white) | **.07 to .29** | .38 to .63 |
| p95 highlights | .74 to 1.00 | **.17 to .63** | .73 to .98 |
| Full-frame L | .70 (whole sheet) | **.08 to .20** | n/a |

| Rule | v1 | Evidence |
|---|---|---|
| 1 Light page | **Fail.** `#0a0a0a` stage, `#0a0f0d` for Sustainability | Frames; full frame L .08 to .20 |
| 2 Bright images | **Fail.** The chosen plates were the dimmest available: source L .34 and .27, while the library has 153 images at 1600 px or wider, many at L .50+. Subject is a counter with doughnuts, pink boxes and menu boards, not a room. The "built" photo shows halos and a painted look when enlarged | `render-counter.jpg` sharpness 456, `built-counter.jpg` 275, against 1100+ for Aggreko renders (same measure) |
| 3 No veil | **Fail.** Render dropped from L .34 to .24–.26 on screen, about −26 %. p95 .77 → .55–.61. Left half fades to black. Sustainability plate reduced to L **.07**, nearly invisible | `desktop-0_520.jpg`, `desktop-0_815.jpg` |
| 4 One dominant image | **Fail.** Image is full-bleed but shared with a seam, ghost word, plan overlay and tags. The plan takes the first service screen | `desktop-0_170.jpg`, `desktop-0_520.jpg` |
| 5 Text off image | **Fail.** PM frame carries on the photo: scope checklist, 2 captions, 2 labels, seam, rail, sub-heading, two paragraphs, CTA and giant word, 10+ elements against about 4 in the premium set. Body text of about 15 px on a dim photo | `desktop-0_520.jpg` |
| 6 Type | **Fail.** 132 px Inter at **weight 200**, half ghosted. Mono caps labels throughout. Reads as tech product, not studio. Teal outline buttons add to it | `home.css --asb-word`, frames |
| 7 Breath | **Fail.** Five acts in one pinned stage. No pause after the hero, no space between services | `final-sheet.jpg` |
| 8 Motion | **Fail.** Seams, wipes, ghost lettering and tag drops all draw attention to the effect. The room is never simply shown | Frames |

**Why the critic gave it 32/40:** `design/RUBRIC.md` line 7 literally asks for **"dark warm imagery"**, the real plan, and the locked mono, teal and extralight type, so it scored v1's failures as brand fidelity. No criterion measures image brightness, veil strength or element count. That rubric line needs changing, and the checks in section 5 should be added.

**What v1 got right, keep it:** three services named plainly, one enquiry action always in reach, and phone parity.

---

## 4. Three compositions for the three services

Shared by all three: **light page, no overlays, no blueprint, no seam, no mono labels on images, no giant ghost word.** Straight after the hero, a light band of about 360 px with one sentence that names the three services. Contact or footer may stay dark.

### A. Paper Gallery (from Aman, Cheval Blanc)

```
Desktop                                  Phone
┌────────────────────────────────┐       ┌──────────┐
│ ┌────────────────┐  ┌───────┐  │       │┌────────┐│
│ │  lead 915×570  │  │  439  │  │       ││ 342×430││
│ │                │  │       │  │       │└────────┘│
│ └────────────────┘  └───────┘  │       │ Name 40  │
│ Interior Design     text, link │       │ text     │
└────────────────────────────────┘       │ link     │
                                         └──────────┘
```
- Mirrored per service. Gap 300 to 400 px. Parallax 0.87 at most.
- **Phone:** inset with 24 px gutters, text below.
- **Good:** safest, clearest, lightest to build.
- **Risk:** may look like a tidier v0. Least "new".

### B. Grand Stage (from Omniyat, dsgn)

```
Desktop                                  Phone
┌────────────────────────────────┐       ┌──────────┐
│                                │       │          │
│        full-bleed image        │       │   full   │
│  Interior Design               │       │   bleed  │
│                                │       │  Name 40 │
└────────────────────────────────┘       │          │
  white band: one line, link             └──────────┘
```
- Three full screens, sticky stacking. Heading on image.
- **Phone:** 390×844 full-bleed, text band under.
- **Good:** biggest impact.
- **Risk:** high. Omniyat has empty sky and dsgn has calm rooms. **Artilect's interiors are busy, so a heading on them needs a veil, which repeats v1.** Also three hero-sized images straight after a video hero leaves no pause.

### C. Grow and Settle, recommended (from Omniyat's grow, Aman's and Cheval's text placement)

```
Desktop 1440                                 Phone 390
────────── light band, about 360 px ──────   ──── band, about 280 ────
Interior Design             one-line promise  Interior Design      44 px
(64 px)                                       one-line promise
  ┌──────────────────────────────────┐       ┌──────────┐
  │      image starts 1296 wide      │  →    │ 351 → 390│ 4:5, grows
  └──────────────────────────────────┘ grows │  edge to │ to edge
┌────────────────────────────────────────┐   │  edge    │
│        full-bleed 1440×810             │   └──────────┘
│        no text on it                   │   caption
└────────────────────────────────────────┘   short text
 caption                                     link
 text + link         ┌───────────┐                 ┌──────┐
 (5 columns)         │ second    │                 │281×  │ offset right
                     │ image     │                 │375   │
                     └───────────┘                 └──────┘
───────────── 200 px gap ─────────────       ───── 120 px gap ─────
```

| Spec | Desktop 1440 | Phone 390 |
|---|---|---|
| Service name | Inter 400, 64 px, −3 % tracking, ink | Inter 400, 44 px. Test "Sustainability" fits 342 px (estimate) |
| Image grow | 90 → 100 % width over about 450 px of scroll, transform only | 351 → 390 px over about 420 px. Same feel, per the parity rule |
| Image inside | Optional 0.87 parallax. No overlay, no filter | Same |
| Copy | About 4 elements, on paper: name, promise, 2 lines, link | Same, stacked. Body 16 to 17 px |
| Second image | Portrait, mirrored left, right, left per service | 72 % width, offset, alternating sides |
| Length | About 2.2 screens each | About 2 screens each; about 7 in all |
| Reduced motion | Static at full width | Same |

**Why C:** it keeps the one spectacular moment (a room opening to the page edges), matching the earlier verdict that the move should explain and not decorate. Every word stays on paper, so no veil is ever needed, and busy images are fine. It is visibly a step above v0 because the lead image, 1440×810, has about 5× the area of the largest v0 tile (about 640×360, from the sheet).

### Images for C

All measured, all inside the premium band. **None of the v1 plates and none of `media/sustainability/` (L .02 to .20, dark) are reused.**

| Service | Lead | Second | Lead L · p95 | Notes |
|---|---|---|:-:|---|
| Interior Design | `2025/08/Artilect-3-37-scaled.jpg` 2560×1653 | `2025/08/Artilect-3-36-scaled.jpg` | .46 · .85 | Emtelle, Jebel Ali, office. Warm timber, no large signage. Label as render if it is one (U) |
| Project Management | `completed/pittsburgh-01.jpg`, crop to 1790×1006 to remove the sign | `completed/aggreko-01.jpg` | .51 · .78 | From the `completed` folder, so built work (confirm). Real delivered rooms are the proof for PM |
| Sustainability | `projects/kimbo-cafe-al-zahia/hero.jpg`, crop to 1790×1006 | `completed/salt-abha-03.jpg` | .44 · .77 | Planting and daylight. **Visual only.** Neither is stated as a LEED project, so the copy must not imply it |

Crop out client logos. Bake one consistent mild warm grade into all six files, keeping L .45 to .55 and p95 at least .75. Do not darken them at runtime.

### Paper colour

| Option | Value | Status |
|---|---|---|
| Stay in tokens | `--color-paper #FFFFFF`, soft band `#F5F5F5` | Allowed now. Same as Cheval Blanc, Omniyat, Kononenko |
| Warm paper | About `#F6F3EE`, between Aman `#F3EEE7` and AvroKO `#F7F5EF` | Better with warm rooms, but a **new neutral**. DESIGN-DIRECTION line 68 locks identity, so it needs the owner's OK |

### Type constraint

7 of 12 sites lead with a serif or flared face and 2 more mix one in, but Inter is locked. dsgn (Cera Pro) and Kononenko (grotesque) show a sans can look premium at weight 400 to 500 with tight tracking. So move from Inter 200 to Inter 400. A display serif is an owner decision, not an assumption.

---

## 5. Suggested critic checks for v2

| Check | Pass |
|---|---|
| Feature image L on screen | At least .40 |
| p95 | At least .73 |
| Overlay on feature images | At most 15 % |
| Text on feature image | At most one heading of 1 to 6 words, no body |
| Elements per service section | About 4 |
| Heading weight | At least 400 in Inter |
| Page colour under service sections | Light |

---

## 6. What could not be captured

| Item | Limit |
|---|---|
| **Motion** | Not filmed. Worked out from positions at half-viewport stops. Easing, timing and hover are U. Page transitions not tested |
| **Video** | Seen as still frames only |
| **Kononenko** | Images run in WebGL, so share and brightness were not measured. Judged by eye |
| **AvroKO desktop** | Virtual scroll. Lead slide not counted, so image share is understated. Sizes for it come from frames |
| **dsgn phone** | Page does not scroll in headless phone mode, even with touch gestures. First screen only |
| **Van Duysen** | Slideshow. Desktop slides seen, phone first slide only |
| **Dirand** | 26,465 px long. 24 frames plus 6 measured stops, so top of feed only. Cookie bar visible |
| **Kelly Wearstler** | Signup popup covered most of the captured desktop frames. Partial data, flagged in the table |
| **Sections and "about" counts** | Counted by eye from frames unless a DOM figure is given |
| **Page colour count** | Kelly's desktop and Omniyat's interludes were read in part; Van Duysen and dsgn have no visible page |
| **Rule 2 signage** | Based on the frames I looked at, not every image |
| **Rule 3, Rosewood and Belmond** | Overlay check samples the centre of each image only. A gradient at an edge could be missed |
| **Render or built status** | Taken from folder names. Client must confirm |
| **"Premium"** | My judgement from frames plus measurements. No user test |

**Tried and excluded**

| Site | Why |
|---|---|
| Pierre Yovanovitch | Promo modal blocked the page after two screens |
| Gilles & Boissier | Popup after three screens; used only as partial evidence for the post-hero pattern |
| Rottet Studio | Page is a short word-mask teaser with no feature sections |
| Neri&Hu | Single-screen slideshow; capture stayed on one view |
| Bergman Design House | Short page, yacht-led, nothing on service sections |
| Bulgari Hotels | Black text-led opening, thin imagery. Used as the dark counterexample |
| Nine To Five | Awwwards SOTD per earlier file, but a modal dimmed every frame, so the look could not be judged |

**Not reached:** One&Only, Liaigre, Vervoordt and The One High Line gave no curl response and were not tried in a browser. Six Senses returned 403 to curl and was not tried. Studio KO, Dimore, Studio Ilse, Kokai, Tristan Auer and Minotti were candidates not captured.

**Risk outside this brief:** the hero stays as decided, but the hero video is a pink Joe & The Juice drive-through with cars and a baked-in watermark, L .44 to .58. It is the least premium asset now left on the page, so the sections after it must carry the look.
