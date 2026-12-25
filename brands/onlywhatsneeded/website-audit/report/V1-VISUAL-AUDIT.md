# Only What's Needed — V1 visual audit (eye audit, not rubric)

> Reviewed 2026-11-03 by eye against: `audit/after/*.png` (V1), `audit/before/*.png` (live site), `library/benchmarks/kk/*.jpg` (quality bar), the Unfold / Colour Code / Seven Stamps frame sets, and the live preview at `http://localhost:4400/` (1440×900 and 390×844, hover, press and SPEC states).
> Context: rubric 32/40, Lighthouse 90–100, owner 5/10. The rubric measures correctness and smoothness; this audit measures what a founder *sees in 5 seconds*. V1 is not dark (good: "premium means bright"), it is **bright but flat, small and draft-looking**.

Measured in the live DOM (Playwright):

| | Home | Collection | Product |
|---|---|---|---|
| H1 at 1440 / 390 | 92 px / 49 px (token allows 140, hero caps it at 6.4vw) | 86 px / 56 px | **34 px mono** / 22 px mono |
| Hero image at 1440 / 390 | 634×498 (55 % of viewport height) / 335×263 (**31 %**) | six pouches at 201×123 / 113×99 | 672×672 / 390×390 |
| Visible `[needs client input]` boxes | 5 | **18** | **16** |
| Superscript footnote marks | **16** | 3 | 10 |
| Sections / page height | 18 / 15,066 px (16.7 viewports) | 11 / 5,215 px | 16 / 12,559 px (14 viewports) |
| Section backgrounds used | paper, whey, plant | **paper only** | paper, whey |

---

## 1. First impression (first viewport only)

| Page | What a founder sees in 5 s | Feel | Why |
|---|---|---|---|
| **Home 1440** | A heavy black headline on off-white, a mid-size blue pouch floating in empty paper, seven small lines of grey text and two boxy buttons | **6/10** | The headline and the pouch are the right raw material; there is no colour field, the pouch is a thumbnail (44 vw, label unreadable), and eyebrow + sub + mono line + stamp + cue + 2 CTAs + skip link splinter the message |
| **Home 390** | Headline at 49 px, a 263 px-tall pouch, a wrapped "CHECK TEST REPORTS" button, all on white | **5/10** | The pouch is 31 % of the screen; nothing is coloured; the stamp is an 11 px chip; the label is noise at that size |
| **Collection 1440** | "Shop all" next to a boxed 2×2 statistics table, six tiny pouches with captions, a chip bar with little swatch boxes, four pastel cards whose pouches are cut by the fold | **5/10** | Reads as an admin dashboard: data first, desire last. No pastel band anywhere on the page, so it feels like a plainer site than Home |
| **Collection 390** | Headline, three mono lines, two rows of 113 px pouches, chips whose swatches look like broken image icons, "14 of 14 shown" | **4/10** | Nothing is big enough to want; the chip swatches read as UI bugs |
| **Product 1440** | A Shopify-shaped PDP: gallery with the *baked* green "PASSED" badge still on the pack, mono title with pipes "| 1Kg Pack |", footnote marks ¹ ², ₹3,899 | **6/10** | The structure is right and the price is confident; the title is a database string, the badge is a raster leftover and the footnotes say "draft" |
| **Product 390** | A two-line breadcrumb, a square pale-blue gallery with the baked badge, a thumbnail strip, "View Test Results" *before* the product name, a 22 px mono title | **5/10** | The first screen never says what the product is; the name arrives at y = 690 |

Average ≈ 5.2/10, which is the owner's score.

---

## 2. The 10 things that make it read 5/10 (ranked)

| # | Problem | Evidence | Principle broken | Concrete fix |
|---|---|---|---|---|
| **1** | **No hero colour at frame 0.** The pastel world only exists inside the pouch pixels; the page the owner judges is `#FAFAF5` + ink | `after/home-desktop.png` y 0–900; `after/home-mobile.png` y 0–844; live `home-1440-0` | A premium hero sets its colour world in the first frame (KK: cream + gold ring + photo fills half the screen) | Keep Shelf = paper on the copy side, but put the pouch on a **full-height whey panel** (`--whey`, right 56 vw at 1440, pouch overlapping its left edge by 80 px, a 1 px ink shelf rule under the pouch). On phones the panel is full-bleed from the H1 baseline down and the CTAs sit on it. The Unfold then grows this panel into the flood (same animation, 0 new JS) |
| **2** | **The pouch is a thumbnail.** 634×498 at 1440, 335×263 at 390; the printed label (the whole concept) is unreadable at both | `zoom-hero-left` crop: label type ≈ 5 px; `unfold-390-000.png` | The subject of a product hero owns ≥ 70 % of the viewport height (live site hero: 80 %; KK: 70 %) | Pouch **820 px wide at 1440** (≈ 78 vh), from the 2000 px source at 1200/1600 w (budget already allows ≤ 110 KB for the 1600 w label crop); phone: **100 vw wide** (390 px → 306 px tall) bleeding past the gutters. Scoop stays. Feather the cut-out edge 1 px (the current edge is clean, keep the tool) |
| **3** | **Seven micro-lines under the H1.** Eyebrow 12 px, sub 18 px, mono 14 px, stamp 11 px, "Scroll to read the label ↓" 12 px, 2 CTAs, "Skip to products ↓" | `after/home-desktop.png` y 430–860 | One headline, one support line, one proof, one CTA pair (≤ 4 objects); KK's hero has 5 | Delete "Made together with Only What's Needed." (the eyebrow says it) and "Skip to products". Move "Scroll to read the label" to the bottom edge of the stage as the single cue (KK's "SCROLL TO ECLIPSE"). Stamp becomes the 96×40 stamp component (fix 9). Gaps: H1→line 24 px, line→stamp 32 px, stamp→CTAs 40 px |
| **4** | **The type scale does no work.** H1 92 px (hero caps the 140 px token at 6.4 vw), PDP H1 34 px mono, chips/captions/footnotes at 11–13 px mono are the dominant texture; body 16 px everywhere so every section has the same grey weight | live DOM table above; `after/product-desktop.png` buy panel; `after/collection-desktop.png` cards | Display : body ≥ 8 : 1; mono is an accent, not the body voice | Archivo H1 **128 px / 60 px** (1440 / 390), H2 **96 / 48**, H3 44 / 30; mono floor **13 px** (delete every 11–12 px rule); body 17 px on desktop. PDP title: Archivo **56 px** "24g Whey Protein Concentrate" + mono 16 px "1 kg · Cocoa" (no pipes). Numbers that matter (price, 255,036, 7/7) stay mono 600 at 48–160 px |
| **5** | **Draft furniture everywhere.** 16 superscripts on Home H2s and numbers ("Minimal ingredients in.²", "93.0%¹"), a 10-item SOURCES list above every footer, 18 dashed `[needs client input]` boxes on the collection grid (8 cards), 16 on the PDP, "[Current year — confirm]" in the footer | `after/collection-desktop.png` y 1900–3800; `after/home-desktop.png` y 14,300; `live-collection-390-spec` | A concept preview must look shipped; unknowns are one line in the footer (KK: "5 open questions +") | Superscripts off (keep `data-source` attributes for the fact checker); SOURCES → one `<details>` in the footer; on cards omit unknown rows (scoop size is not a required field) and show "New" instead of "No ratings yet"; placeholders remain only inside the footer details. Target: **0 visible placeholders above the footer** |
| **6** | **Cards are spec rows.** 9 objects per card (edition, mono title with pipes wrapping to 3 lines, 2 chip rows, rating, units, price, ₹/kg, SPEC, ADD); pouch scale differs tile to tile; bundles = pouch + a white box with a shaker; unflavoured tile uses a grey outside the palette; hover shows no visible change; SPEC flips to a mono table with a placeholder | `zoom-home-cards`, `zoom-coll-card-390`, `live-collection-1440-hover-card`, `live-collection-1440-spec` | A store card = image, name, price, one proof. The photo carries the brand so the type can be small (KK cards: 11 px caps and nothing else) | Image tile **4:5**, pouch cut-out at **72 % of tile height on the same baseline** for all 14 (bundles pre-composed: pouch + shaker on one baseline, same pastel); Archivo 22 px name (2 lines max) + mono 13 px "24g · 1 kg · Cocoa"; price 18 px mono; "★4.5 (1,396)"; **"+" 40 px square** in the corner; spec opens on tapping the name. Hover = image scale 1.03 + top rule draws (currently invisible); press = translateY 1 px |
| **7** | **Baked-text images and leftover badges.** PDP tile 1, every collection-row pouch and the Our Products tiles still carry the raster green "7 Critical Lab Tests PASSED" badge (DD §5 said crop it); the pie image is a 1376 px crop upscaled (soft); "What's inside?" / "World's Most Transparent Label" / Factory Tour lettering / GMP badge collage are raster UI; the PDP "What's not inside?" infographic duplicates the live strike-out beside it | `after/product-desktop.png` y 150–830 and y 5,000–6,000; `after/home-desktop.png` 05 Made; `unfold-1440-025.png` | In a system whose idea is "the label is the interface", raster type competes with live type and reads as borrowed | Crop pack shots to the **left 78 %** before cut-out (per DD §5); hero/label layer at **native 1×, never upscaled**; nutrition and amino tables stay as images but framed as "from the pack" zoom tiles with a 1 px rule; pie → live HTML (the 93.0/6.8/0.2 readouts already exist), keep one 160 px raster pie as a sticker; Factory Tour poster cropped to the forklift (left 62 %) + live "Factory Tour · 0:49 ▶" in mono; GMP collage cropped to its 2×2 photo grid; retire the "What's not inside?" icon image |
| **8** | **Rhythm: too long, two dead screens.** Home = 18 sections / 16.7 viewports; the Unfold's pin spacer renders as a **blank paper screen** between the hero and Our Products; the PDP has ≈ 1.4 empty viewports after Seven Stamps; every section uses the same 160 px padding so no section is a peak; the PDP repeats three Home sections (What's not, Choices, Made) at full size | `after-home-d` strip 2; `after-product-d` strips 3–4; section heights in the DOM table | One loud, one quiet; density varies; no empty frame in the static page | Home → **11 sections**: hero · products · what's in · what's not · tested · voted · made (video + GMP merged) · founder (+ OWN Rules as his fine print) · promise + closing merged · footer. Loud sections 120 px, quiet strips 64 px. The stage must fill its spacer (end state stays visible; 220 vh → 180 vh). PDP: cut the spacer; Choices / Made / What's not become ≤ 400 px summary strips linking to the Home chapters |
| **9** | **The pastel world is one tint.** Only `--whey` and `--plant` appear as surfaces; peach, blush and stone exist only in cards; the collection page has **no** pastel band; greys (`--ink-2`) at 12 px on blue read washed; the green proof is 11 px chips | DOM `bgs` row; `after/collection-desktop.png`; `after/home-desktop.png` 03 Tested chips | One hero colour + a coded family used at scale; status colour at a size that reads | Whey blue is the hero colour (bestseller). Each other pastel appears once as a full-bleed band where its product leads (Tally = plant, "Which protein is mine?" = 4 columns, each PDP = its pouch). `--whey-deep #79C7D3` once, for the closing CTA. Body on pastel = `#111`, `--ink-2` only at ≥ 14 px. Collection header on a `--haze` band. Header swatches = five **filled 14 px dots** in a pill (not outlined squares) |
| **10** | **The signature moments have no screenshot frame.** Unfold: best frame (025) is a soft upscaled label; 050–082 are 1 px wireframe boxes on flat blue (looks like a layout grid); end frame = a blue page with one small pie. Phone end frame = an almost empty blue screen with one panel. Colour Code: 201×123 pouches dock into 24 px outlined swatches that read as broken image icons. Stamps (desktop): rows start at 30 % opacity so the static page shows a greyed table; the stamp is an 18 px rectangle, smaller than the one printed on the pack | `unfold-1440-050/075/082/100.png`, `live-home-390-unfold30`, `ccode-1440-240.png`, `stamps-1440-0.png` | A moment needs one frame where the hero element is at maximum size and sharpness | **Unfold:** label layer from the 2000 px source at 1×; the five panels drawn as *label panels* (white boxes, 2 px ink rules, text 32–40 px) on the blue, not 1 px wireframes; the pouch never leaves the page (ends at the right edge at 40 %); end frame = chapter 01 H2 at 96 px. Phone: pouch grows to 100 vw, then the panel fills the screen. **Colour Code:** chips 48 px tall with the pouch cut-out inside; pouch row hides only after the dock completes. **Stamps:** rows at full opacity from frame 0, only the stamp animates; stamp component 96×40, rotated −6°, 2 px ink border, green fill, "PASSED" 20 px mono; the "7/7" counter 140 px (the phone version already does most of this: keep it) |

Also seen (fold into the fixes above): the Tally founder crop cuts the head at the right edge (`home-image-19` crop); the announcement bar is a 32 px black band with 13 px mono on every page (merge into the header as a right-side mono line); "Vote now ↗" bold is the only nav accent; the PDP mobile breadcrumb wraps to two lines (60 px before anything happens).

---

## 3. Already 10/10 (keep; do not rebuild)

| Keep | Where |
|---|---|
| **"What's not inside." strike-out**: giant mono words with the rule drawn through, on whey blue — the strongest frame on the site | Home ch.02, PDP §6 |
| **The Tally**: 255,036 at ~160 px mono on plant lavender, the 58/42 bars as ruled HTML, 84 % / 70 readouts | Home ch.04 |
| **Seven Stamps on the phone**: ruled rows, rotated green stamps pressing in, "7/7" counter, sticky order bar underneath | PDP §4 at 390 |
| **OWN Rules**: Rule 4 set at display size inside mono fine print (the concept in one section) | Home §10 |
| Archivo 800 with −0.02 em tracking: "Food meets democracy.", "Proof Over Promises.", "Built by Votes." are the right voice | All H1/H2 |
| The ruled label-box language: 1 px ink rules, 0 radius, mono captions, the "01 / 05" sticky chapter index | Site-wide |
| Black 48 px CTA with mono label, outlined secondary CTA; the 3-step picker; the policy ticks; the EMI line | PDP buy panel, hero |
| "Which protein is mine?" four pastel tiles | Collection §4 |
| Founder quote in Archivo with the photo on white (`yeast-cocoa-1kg-1`) | Home §11 |
| Gloved-hands testing photo (`home-image-17`) and the 7-row PASSED table structure | Home ch.03 |
| Footer: three ruled columns, contact block with response time, "Concept preview" line | All pages |
| Cut-out quality: edges are clean (checked at 3× on the hero); keep `engine/tools/cutout.js`, only feed it the badge-cropped sources | Hero, cards |

---

## 4. Visual direction for V2 (same concept, same palette; polish and amplitude)

| Element | V1 | V2 |
|---|---|---|
| **Hero** | Paper field; pouch 634 px (44 vw) floating; H1 92 px; 7 text objects; label unreadable | Whey panel right 56 vw behind an **820 px pouch** (78 vh) on a drawn shelf rule; H1 **128 px**, 2 lines; one mono proof line; stamp 96×40; 2 CTAs; single scroll cue at the stage edge. Phone: pouch **100 vw** on a full-bleed pastel field, H1 60 px, CTAs on the pastel |
| **Type scale** | H1 92 (capped) / H2 88 / PDP H1 34 mono / mono 11–13 as the main texture / body 16 | Archivo H1 128/60, H2 96/48, H3 44/30; mono floor 13; body 17/16; PDP title Archivo 56 + mono subline; counters and prices mono 600 at 48–160 |
| **Colour hierarchy** | Paper + one blue tint + black; green at 11 px; greys on pastel | Paper (shelf) + **whey as the hero colour** + the other four pastels only where their product leads; `--whey-deep` once (closing CTA); ink on pastel always `#111`; green only as stamps ≥ 20 px; header dots filled |
| **Photography / cut-outs** | 828 w cut-outs with the baked badge; label crop upscaled; infographics with baked type; founder crop cuts the head | 1200/1600 w cut-outs from the 2000 px sources with the badge cropped (left 78 %); label layer at 1× only; textures, scoop, shake and pour crops from the product sets with no baked type; founder with the full head in frame |
| **Cards** | 9 objects, mono title with pipes, 2 chip rows, placeholders, mixed pouch scales, no hover | 4:5 tile, pouch at 72 % height on one baseline (bundles pre-composed); Archivo 22 name + mono 13 variant line; price 18; ★ rating; "+" corner button; spec on name tap; hover scale 1.03 + rule draw; 0 placeholders |
| **Badges / icons** | 11 px green chip; outlined pastel squares in the header; chips with swatch boxes; raster PASSED badge on photos | One **stamp component** (96×40, −6°, 2 px border, 20 px mono) used in hero, cards' corner on hover, PDP; header = five 14 px filled dots; filter chips = pill with the 32 px pouch cut-out inside |
| **Spacing scale** | `--section-y` 160 on every section; 18 Home sections; blank pin spacers | 11 Home sections; loud 120 px / quiet 64 px; no section under 560 px or over 100 vh except the three moments; spacers filled by the stage |
| **Motion visibility on phone** | Unfold ends on an empty blue screen with one small panel; Colour Code pouches fade into swatch boxes; stamps good | Unfold: pouch → 100 vw → label panel fills the screen (32 px text) → chapter 01 H2 at 48 px with the pouch edge still visible; Colour Code: 56 px chips with the pouch inside; Seven Stamps unchanged |

**Images to lean on** (`source/assets/web/`):

| Use | Files |
|---|---|
| Hero and PDP tile 1 (whey) | `products/whey-protein-2-1.webp` (2000², pouch + scoop; crop the badge), `brand/home-image-11.webp` (2000², whey, **no badge**), `brand/home-image-6.webp` (1080², whey, no badge) |
| The other four worlds (crop the badge) | `brand/home-image-9.webp` plant, `brand/home-image-10.webp` yeast, `brand/home-image-12.webp` isolate, `brand/home-image-13.webp` unflavoured; PDP tile 1s: `products/plant-cocoa-1kg-1.webp`, `products/yeast-cocoa-1kg-2.webp`, `products/whey-isolate-500g-1.webp`, `products/whey-unflavoured-1kg-mix-1.webp` |
| Gallery (back, gussets) | `products/whey-protein-2-12.webp`, `products/whey-protein-2-11.webp` (and the matching `-12/-13` of the other packs) |
| Shaker | `brand/home-image-14.webp`, `products/metal-shaker-1.webp` |
| People | `products/yeast-cocoa-1kg-1.webp` (founder on white, keep), `brand/home-image-19.webp` (founder pointing; crop with the head in), `brand/home-image-23.webp` (crop to the 2×2 facility photos) |
| Proof and process | `brand/home-image-17.webp` (gloved hands, keep), `brand/home-image-15.webp` (lab bench; crop the caption), `brand/video-poster-1.webp` (crop out the lettering) |
| Texture and use (crop away the baked headings) | `products/whey-protein-2-6.webp` (four powder textures, bottom 60 %), `products/plant-cocoa-1kg-6.webp` (cocoa pile), `products/whey-protein-2-9.webp` (full scoop), `products/whey-isolate-500g-9.webp` (shake glass), `products/yeast-cocoa-1kg-8.webp` (pouring shake), `products/whey-unflavoured-1kg-mix-3.webp` (food bowls) |

**Images to retire from the preview** (baked UI or duplicates of live HTML): `brand/home-image-16/18/20/21/22.webp` (captioned pie, "Built by Votes" card, phone-mockup poll, review cards, icon list), `brand/home-image-3.webp` and `-8.webp` (live hero banner with the NEW LAUNCH ribbon), `brand/home-image-1/2.webp` (icons), `brand/favicon-1.webp`, `products/whey-protein-2-2.webp` (*packaging may vary), `products/whey-protein-2-3/-4/-5/-10.webp` and `products/whey-protein-3/4/5/8/9.webp` (infographics with baked headings), `products/metal-shaker-2…5.webp`, `products/whey-isolate-500g-8.webp` (comparison table). Keep `whey-protein-2-7/-8` (nutrition, amino) only as zoom tiles.

---

## 5. Benchmark: 5 things KK does better, by eye

| # | KK (`library/benchmarks/kk`) | V1 |
|---|---|---|
| 1 | **Image share.** The hero is ≈ 45 % photograph (a 560 px ring portrait with the jewellery in focus); every collection screen is ≥ 70 % imagery, product worn on a person | Hero ≈ 24 % image; collection header = six 201×123 thumbnails; zero product-in-use imagery although the source has scoop, shake and pour shots |
| 2 | **One idea per viewport.** Hero = headline 72 px serif, one line, two pills, one cue (5 objects) | 9 text objects under the H1; the collection first screen holds a headline, a stats table, a pouch row, chips and a grid |
| 3 | **Card system.** Every card: 3:4 portrait, name, price, dot-category, 11 px tracked caps for "+ Add / View piece"; the photo carries the brand | Mixed pouch scales, 3-line mono titles, two chip rows, SPEC + ADD, dashed placeholders in 8 of 14 cards |
| 4 | **Colour discipline and scale.** Cream + near-black + one gold; the dark Luna world is a full-bleed chapter with "LUNA" at ≈ 300 px | One pastel tint repeated as a section background; display type never passes 92 px; the collection page has no colour band |
| 5 | **Finish.** Open questions are one footer link ("5 open questions +"); no superscripts, no in-page sources; grain and 1 px rules give the cream material | 16 superscripts and a 10-item SOURCES list on Home, 34 placeholder boxes across the three pages, flat `#FAFAF5` with nothing on it |

**Order of work for V2:** hero (fixes 1–3) → draft furniture (5) → cards (6) → image cropping (7) → type scale (4) → rhythm (8) → colour bands (9) → moment frames (10). The first five change what the owner sees in the first screenshot; the last five change the scroll.
