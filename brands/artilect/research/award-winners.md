# Award winners: architecture, interiors and hospitality (warm or light). Pass 5 research

Researched 2026-11-10 for the Artilect Designs homepage, fifth concept. Brief: warm, not dark, and the page must make the owner say "what is this?!". Board: `research/award-board.jpg`. Captures: `research/award/<site>/` (60-frame filmstrips at 1440 and 390, `report.json`, served JS and CSS). Study only: no asset, code or layout is copied.

**Evidence labels**

| Label | Meaning |
|---|---|
| **A** | Award read from the site's own Awwwards page or an Awwwards listing (fetched 2026-11-10), or from winners.webbyawards.com |
| **M** | Measured in Chrome today: computed fonts and sizes (`scratchpad type probe`), backgrounds, canvases and videos (`report.json`), mean luminance L (0 to 1) of three hero screenshots |
| **F** | Seen by me in the captured frames |
| **J** | Read from the served JS (signatures only, which are hints) |
| **U** | Unverified |

---

## 1. Long list: 21 award sites found (Awwwards architecture, interior and real-estate listings, 2023–2026)

L = mean luminance of three 1440 screenshots (load, +1100 px, +2200 px), measured. "Warm" = red minus blue channel > 10.

| # | Site | Award (A) | Look (M/F) | Kept? |
|---|---|---|---|---|
| 1 | Sculpting Harmony · gehry.getty.edu | Awwwards SOTD 17 Nov 2023 (7.89) + **Site of the Month Nov 2023**; **Webby winner 2024**, Architecture, Art & Design | Orange `#FFA441` opening, then film. L .67 / .43 / .23 | ✅ #1 |
| 2 | Son Daven · sondaven.com | SOTD 5 Jun 2026 (7.62) + **Site of the Month Jun 2026** | Sand `#A89474` and umber. L .40 | ✅ #2 |
| 3 | ERA Residence · era-residence.com | SOTD 31 Aug 2026 + **Site of the Month Aug 2026** | **Dark plum, arch window reveal** (F) | ❌ dark, and arches are banned |
| 4 | MERSI · mersi-architecture.com | SOTD 10 Apr 2026 (7.52) | Cream `#EDE7DE` and terracotta. L .55 | ✅ #3 |
| 5 | Shed · shed.design | SOTD 23 Mar 2026 (7.64) | White, saturated red and green photo, ultramarine. L .48–.76 | ✅ #4 |
| 6 | Marvell Tile & Stone · marvellco.com.au | SOTD 7 May 2026 (7.26) | Stone cream `#E9E4DF`. L .84 | ✅ #5 |
| 7 | Studio DADO · studiodado.com | SOTD 25 Feb 2026 (7.46) | Warm hero film, then white and taupe `#5D5346` | ✅ #6 |
| 8 | Studio X · thisisstudiox.com | SOTD 17 Apr 2026 (7.38) | Cream `#F2F0E6`, walnut and orange. L .20 → .74 | ✅ #7 |
| 9 | Jessica Mille Architecte · jessicamillearchitecte.com | SOTD 7 Feb 2024 (7.33) | Grey-cream `#F2F2F2` and burgundy `#612938`. L .74–.86 | ✅ #8 |
| 10 | Anuc Home · anuchome.com | SOTD 24 Oct 2025 (7.25) | White, giant black glyphs | ⚠️ alternate. Its glyphs are arch-shaped |
| 11 | Lusano · lusano.com | SOTD 18 Dec 2025 | Cream `#F7F4EF` and brown `#4A2214` (A). L .87 | Alternate (furniture store) |
| 12 | Telha Clarke · telhaclarke.com.au | SOTD 16 Feb 2026 (7.6) | Black and white | ❌ not warm |
| 13 | Kononenko · kononenkogroup.com | SOTD 23 Aug 2026 | White, WebGL renders (earlier file) | Covered in `premium-visual-references.md` |
| 14 | LPAS · lpas.com | SOTD 10 Oct 2026 | Light | Covered in `design-consultancy-references.md` |
| 15 | Sobha Privy · sobha-privy-collection.com | SOTD 23 Sep 2026 | Dubai, mostly dark | Covered earlier |
| 16 | Belgrade Arbor · belgradearbor.rs | SOTD 17 Oct 2026 | Forest green, dark (F, `reverse/belgrade-arbor`) | ❌ dark |
| 17 | Monolith · monolith.nyc | SOTD 11 Dec 2024 | Light, giant black type. L .59–.84 | Alternate |
| 18 | Oakame · oakame.com | SOTD 1 Nov 2024 | Warm wood, light. L .57–.77 | Alternate, weak wow |
| 19 | Springs · springs.estate | SOTD 8 Mar 2026 | Deep green. L .32 | ❌ dark |
| 20 | Quiet Cubes · quietcubes.com | SOTD 6 Dec 2025 | Near black. L .07 | ❌ dark |
| 21 | dhk Architects · dhk.co.za | SOTD 24 Jun 2025 | Dark. L .19 | ❌ dark |

Other SOTDs on the listings, not opened: OH Architecture (28 Apr 2025), Composites.archi (8 Apr 2025), McAlpine House (5 Apr 2025), Rickman (11 Jan 2025), Bélanger Salach "60" (29 Nov 2024), DEF (27 Jul 2024), Lyon Béton (8 May 2024), GKC (6 Nov 2025), Silver Pinewood (9 Oct 2025), Studio-name SOTMs with no architecture link (The Line Studio, Watson) were skipped. **No architecture or interiors site has won Awwwards Site of the Year** (A, the SOTY listing).

---

## 2. Ranked: the 8 warm or light winners with a real wow moment

Shock is my judgement from the frames (5 = "what is this?!"). Scroll is in viewports at 1440×900 (M). "Change" is the median and peak share of the screen whose pixels changed between scroll steps of 0.34 viewport (M; normal scrolling also counts, so read it as a relative figure).

| Rank | Site · award | Shock | The wow moment | Technique (M/J) | Scroll | Change median / peak | Display type at 1440 → 390 (M) | Phone (F) |
|:-:|---|:-:|---|---|:-:|:-:|---|---|
| 1 | **Sculpting Harmony** · SOTD + SOTM Nov 2023, Webby 2024 | 5 | Orange page, Gehry's pen sketch, then giant black letters that stretch and squash as you scroll and tear open onto a drone film of the building | 2 WebGL canvases, three.js ShaderMaterial (J); `intro-scrub.mp4` 1800×1000 scrubbed by scroll; GSAP, 80 triggers, 20 sticky | 55 vh | 41 % / 81 % | Kinetic title drawn on canvas (face U). Body Reckless 25.6 → 22.9 px, Roboto Mono labels | **Same move turned vertical**: letters stack up the screen (F). Best parity in the set |
| 2 | **Son Daven** · SOTD + SOTM Jun 2026 | 4.5 | The hero render shrinks into a card while the land around it breaks into vertical line bars, then becomes halftone mountains, sheep and pines on sand | 16 canvases at 1440 wide; `getContext('2d')` ×5 and `webgl` ×2 (J); video preloader (`preloader_sheep.mp4`); noise overlay | 37 vh | 33 % / 84 % | KTF Metro Roman caps 56 px (stats), wordmark about 170 px (F) → 97.5 px on phone | Same dissolve, 16 canvases kept on phone (M) |
| 3 | **MERSI** · SOTD Apr 2026 | 4 | An embossed "MS" monogram on cream fills with marble, then image tiles slide in from four sides and lock into a mosaic. A terracotta label card carries the project name | DOM and CSS, GSAP, Splide; `transition-curtains` and `grain-bg` (M); an endless vertical project loop (scrollHeight 900,425 px) | Endless loop | 8 % / 71 % (capture stalled in the loop) | Doner 700 20 px labels, Switzer 10.8 px meta; monogram is a graphic | Phone keeps the label card and drops the loop: 1,338 px tall (M) |
| 4 | **Shed** · SOTD Mar 2026 | 4 | "THIS IS SHED" at 231 px in white over a full-bleed, saturated hospitality interior. Then a ultramarine band of RETAIL / HOSPITALITY / WORKPLACE / EXHIBITION and a two-column list of client names | Video and DOM, GSAP and Nuxt; custom cursor `div.cursor` (M) | 6 vh | 61 % / 85 % | OwnersWeb 600 uppercase **231 → 100 px**, −1 % tracking | Same plate with type wrapped onto 2 lines (F) |
| 5 | **Marvell Tile & Stone** · SOTD May 2026 | 3.5 | A white 256 px wordmark sits over a cream field of small project photos drifting at different depths. The field streams on wheel, and the page never scrolls | One-screen app (scrollHeight 900), Motion One and Lenis (J). Drift ran for 13 steps, then stopped (M) | 1 vh (wheel-driven field) | 0 % / 23 % | Neue Montreal 700 **256 → 112 px** | Same field, narrower (F) |
| 6 | **Studio DADO** · SOTD Feb 2026 | 3 | "FORM FOLLOWS FEELING": a 211 px serif split across a warm hotel-bath film, then a white page with a taupe footer | 2 hero videos, GSAP; full-screen white, brown and black curtain layers (M) | 7.7 vh | 58 % / 83 % | Custom "disp" serif **211 → 68 px**, −2 % tracking | Words stack one per line over the film (F) |
| 7 | **Studio X** · SOTD Apr 2026, a **commercial and F&B interiors peer** | 2.5 | A compressed serif statement fills in word by word as you scroll; a client-name ticker over a walnut and orange close-up; a floating bottom dock with an orange "Start a Project" | DOM, GSAP and SplitText, Barba page transitions (`div.transition`), custom cursor (M) | 9.6 vh | 47 % / 80 % | Serrif Compressed 300 **72 → 42 px**, Saans body | Same dock on the phone (F) |
| 8 | **Jessica Mille Architecte** · SOTD Feb 2024, a **restaurant interiors peer** | 2.5 | The homepage *is* the work: a burgundy 198 px "RÉALISATIONS" over a grid of warm restaurant interiors, with an Immersive / Grid / List switch | DOM, GSAP and DrawSVG (J); a looping name marquee | 4.5 vh | 28 % / 71 % | Almarena Display 700 **198 → 100 px** | Two-column cards (F) |

**Peers on what Artilect sells:** Studio X (commercial F&B interiors, Asia-Pacific), Jessica Mille (restaurants), Shed (retail and hospitality brand environments), Studio DADO (hospitality interiors). **The two shock-level winners are not studios:** an exhibition and a hotel launch. Their *moves* transfer; their content model does not.

### Frame by frame: the top three

**Sculpting Harmony** (`award/sculpting-harmony/frames-desktop`)
| Step | What is on screen |
|---|---|
| load | Flat orange `#FFA441`, a thin black Gehry pen sketch, the line "turn your sound on" |
| s001–s002 | "SCULPTING" rises in letters about 300–450 px tall. Each letter has its own vertical stretch, like a squeezed accordion |
| s003–s005 | "HARMONY" joins. The orange plate lifts and the letters compress toward the top, revealing a scroll-scrubbed aerial film beneath |
| s006–s020 | Full-bleed film scrubs as you scroll; 25 px Reckless captions fade in, one sentence at a time |
| s021–s024 | Hard cut to a flat green `#16A147` chapter plate with a black scribble and "SHIP IN THE BOX" in the same kinetic letters |
| later | Interview video, "SAILING THE SEA OF SOUND" in green, photo essay on white, blue `#4596FF` chapter "SAILS" |

**Son Daven** (`award/son-daven/frames-desktop`)
| Step | What is on screen |
|---|---|
| load | Sheep video preloader, then a full-bleed sunrise render of the hotel with "SON DAVEN" in wide caps |
| s001–s006 | Wordmark docks into the header. "Up to 10% / 30%" figures appear on the render |
| s007–s009 | **The render shrinks to a framed card. The land around it turns into vertical line bars** that keep the mountain silhouette on sand |
| s010–s016 | Bars resolve into halftone pines, sheep and wild flowers; a centred caps quote sits between them on umber |
| s030–s035 | A dark field of particles sweeps diagonally and bursts into "WHY SON DAVEN CAPTIVATE" on sand |
| s036–s050 | Tilted photo cards scatter across sand with halftone branches |
| end | "CONSTRUCTION TIMELINE": a film strip with years ’26 and ’29 |

**MERSI** (`award/mersi/frames-desktop/load-*`, `s000–s003`)
| Step | What is on screen |
|---|---|
| load 0.4–2.6 s | Cream page, a blind-embossed "MS" outline, two tiny captions |
| s000 | The monogram fills with a grey marble photo |
| s001 | Tiles enter from the corners: terracotta sofa bottom-left, a room top-right |
| s002 | A four-column mosaic of one room, cut into strips. The terracotta card says "Naya · Levallois · Résidentiel 2025" |
| loop | Scrolling cycles projects. Each has its own colour card: terracotta `#AE4F2D`, ochre `#BB7E4A`, sage `#657B69` |

---

## 3. Shock techniques for Artilect, built only from assets it owns

Owned assets checked today: `site/public/video/hero-reel.mp4` (24.1 s, 2560×1440, 17 MB); walkthroughs `cafe-delice` (36.7 s), `gharnata` (53.8 s), `hessa` (49.6 s), `marina-mall` (47.7 s), `hero-saars` (18 s), all 1920×1080. In `Assets/24-10-25` (read-only), the **Key** renders are six 5760×4316 interiors and exteriors: terracotta ceiling, teal panel, arched windows, warm timber. That folder also holds **seven coloured elevations**, long strips 5760 × 1952–3752 (front, left, right, rear, sections 01–03). Plus bright stills in `site/public/media` and the real logo.

| # | Technique (seen on) | Artilect version, owned assets only | Build | Cost | Phone fit |
|---|---|---|---|:-:|---|
| **T1** | **Kinetic title plate that tears open onto the film** (Sculpting Harmony) | A warm plate (sand or terracotta) holds "ARTILECT" or the three service words at 300 px or more. Scrolling squashes each letter on its own curve and lifts the plate to reveal the **hero-reel playing at full bleed**. The film plays, not scrubs: the owner wants his film running | Variable-width display face (wdth axis) or per-letter `scaleY` with GSAP ScrollTrigger. DOM text, so no WebGL is needed. Film starts muted on load *behind* the plate, so it is already playing when revealed | Low–mid (1 to 1.5 days) | ✅ Same move, letters stacked vertically as Sculpting does on 390 |
| **T2** | **Render dissolves into line work** (Son Daven) | A **coloured elevation** strip draws in as vertical bars sampled from its own luminance. On scroll the bars resolve into the full-colour **Key render** of the same space. This is "drawing becomes room" on sand, not on black | Canvas 2D: sample the image into N columns, draw bars whose length tracks luminance, cross-fade to the photo. One canvas, 1440 wide, about 120–180 bars | Mid (2 days) | ✅ Same, about 60 bars at 390. Static elevation if `prefers-reduced-motion` |
| **T3** | **Monogram fills with material, then the page assembles** (MERSI) | The Artilect logo outline, blind-embossed on cream, fills with a crop of the terracotta Key ceiling. Then 4–6 tiles (walkthrough stills, Key render, a built photo) fly in from the edges and lock into the first screen | CSS `mask-image` with the logo SVG, plus a GSAP timeline of 6 tweens. Under 1.8 s and skippable | Low (0.5 day) | ✅ Same, 3 tiles |
| **T4** | **Floating project field around a giant wordmark** (Marvell) | A 256 px "Artilect" wordmark on stone cream, with 10–14 small project stills drifting at 3 depths. Wheel or drag moves the field; tap opens the project | DOM plus a transform loop (rAF), no WebGL | Low–mid (1 day) | ✅ 112 px wordmark, 6–8 stills, touch drag |
| **T5** | **Loud type over a saturated room** (Shed) | "DESIGN INTENT, DELIVERED ON SITE" at about 230 px in white over the brightest Key interior, ungraded. Then a terracotta band names the three services at 120 px or more | DOM and CSS only | Low | ✅ 100 px, two lines |
| **T6** | **Flat colour chapter plates with a hand line** (Sculpting Harmony chapters, MERSI cards) | Each service opens on a flat warm plate (Interior Design terracotta, Project Management ochre, Sustainability sage) with a line drawn from an elevation and the service name in kinetic type. ⚠️ **Too close to v3's three colour worlds**: use only as card colour, never as full-screen worlds | SVG `stroke-dashoffset` draw plus T1's type | Low | ✅ |
| **T7** | **Statement writes itself in a compressed serif, plus a bottom dock** (Studio X) | "Design intent, delivered on site" fills word by word. A floating bottom dock carries Menu and an orange "Start a Project" | SplitText-style word opacity tied to scroll | Low | ✅ The dock is the best phone pattern in the set |
| **T8** | **The homepage is the work, with a view switch** (Jessica Mille) | Projects as Immersive / Grid / List, F&B projects in warm photos | DOM and Flip | Low–mid | ✅ |

**Top 3 for Artilect: T1 + T2 + T3**, in that order down the page:
1. **T3 loader**: the logo fills with terracotta. This is the first "what is this", under 2 s.
2. **T1 hero**: giant warm letters squash and tear open onto *his* film, playing. This fixes "video not playing" by design: the film is already running under the plate.
3. **T2 services**: each service is an elevation drawing that resolves into a Key render or walkthrough still. Drawing, then render, then built, but bright, on sand.

None of the three uses arches, gates or long pinned mask runways. T1's pin is about 1.5 viewports; Sculpting's runs far longer.

---

## 4. Warm palettes seen (hex measured unless marked A)

| Site | Ground | Ink | Accents |
|---|---|---|---|
| Sculpting Harmony | `#FFA441` orange | `#000000` | `#16A147` green, `#4596FF` blue, `#FF6359` red, white |
| Son Daven | `#A89474` sand | `#2C2824` umber | white, film grain |
| MERSI | `#EDE7DE` cream | `#1A1A1A` | `#AE4F2D` terracotta, `#BB7E4A` ochre, `#657B69` sage, `#DC633F` |
| Marvell | `#E9E4DF` stone | `#35311F` (A) | `#B1A781` olive-sand nav text |
| Studio DADO | `#FFFFFF` | `#000000` | `#5D5346` taupe footer |
| Studio X | `#F2F0E6` / `#EAE7DB` | `#1D1D1D` | orange CTA (hex not measured, U) |
| Jessica Mille | `#F2F2F2` | `#612938` burgundy | warm photos |
| Lusano (A) | `#F7F4EF` | `#4A2214` | none |
| Artilect's own Key renders (F) | warm plaster | n/a | Terracotta ceiling, teal panel, timber: **a palette he already owns** |

## 5. Display faces seen

| Face | Where | Size 1440 → 390 | Character |
|---|---|---|---|
| Kinetic grotesk on canvas (name U) | Sculpting Harmony | about 300–450 px letters (F) | Per-letter stretch |
| OwnersWeb 600 caps | Shed | 231 → 100 px | Heavy, loud |
| Neue Montreal 700 | Marvell | 256 → 112 px | Clean, tight |
| "disp" serif caps (real name obscured, U) | Studio DADO | 211 → 68 px | High-contrast serif |
| Almarena Display 700 caps | Jessica Mille | 198 → 100 px | Wide, French |
| Serrif Compressed 300 | Studio X | 72 → 42 px | Compressed editorial serif |
| KTF Metro Roman / Blueline | Son Daven | 56 px stats, 97.5 px phone wordmark | Wide caps with an engraved feel |
| Doner 700 + Switzer Variable | MERSI | 20 px labels | Chunky brand cards |
| Reckless 400 / 200 | Sculpting Harmony body | 25.6 → 22.9 px | Warm text serif |

---

## 6. Why v1–v4 were not shocking, measured against these winners

| | v1 "As Built" | v2 "The Room Opens" | v3 "Three Doors" | v4 "Walk-Through" | What the winners do |
|---|---|---|---|---|---|
| Biggest type at 1440 | U | U | U | **96 px** (`clamp(56px, 6.67vw, 128px)` in the preview CSS, M) | **198–256 px** (Shed, Marvell, DADO, Mille); Sculpting's letters are larger still |
| Colour | Dark stage, regraded photos | Light paper, calm | Three full-screen colour worlds | Light, product UI | **One** warm ground plus ink, with the photos left untouched |
| The event | Seam reveal on black | None: rooms just sit | Arch mask runways all over the page | Film docks into a panel | **One** transformation that changes 70–85 % of the screen (peaks M), then calm |
| Film | Removed | Plays | Did not play (lazy `data-src`, lite mode) | Plays, then shrinks into a dock | Film is the *reward*. Something covers it, then it tears open (Sculpting) or dissolves (Son Daven) |
| Drawings | Floor plan | None | None | None | Line work is the hero material (Gehry sketch, Son Daven bars). **Artilect owns 7 large coloured elevations, unused in v1–v4** |
| Loader | None | None | None | None | Branded 1–2 s intro (MERSI monogram, Son Daven sheep video, Sculpting sketch) |

In short: v1–v4 were either calm (v2, v4) or busy everywhere (v3). The winners pick **one oversized, warm, physical moment**, push it past 200 px or 80 % of the screen, and keep everything around it quiet.

---

## 7. Could not verify

| Item | Why |
|---|---|
| Awwwards SOTD and SOTM category filters (`/websites/sites_of_the_day/architecture/`) | 404 to WebFetch. My direct requests got 403 after five pages, so I stopped and did not work around it. Awards come from the category listing pages (WebFetch) and each site's own Awwwards page |
| Listing coverage | I sampled architecture listing pages 1–18 and 20; pages 3 and 19 were not opened. Only page 1 of interior-design and real-estate was read. Some 2023–2024 SOTDs may be missing |
| FWA and CSS Design Awards | FWA had no architecture result (earlier pass: the listing returned 500). The CSSDA architecture gallery showed only Nov 2026 nominees, so no FWA or CSSDA award is claimed |
| Godly, siteinspire | Not checked (Godly redirects to recent.design; its catalogue has only CLOU Architects for architecture) |
| Sculpting Harmony title face, and whether the letters are WebGL or 2D canvas | Drawn on canvas, so the face is not in the DOM. three.js and ShaderMaterial are present in the JS (J), but the split is unconfirmed |
| Son Daven bars: canvas 2D or WebGL | Both contexts appear in the JS (J) |
| MERSI full loop and Marvell drift beyond 13 steps | The captures stalled: MERSI in its endless loop, Marvell's field after step 13. The rest of the behaviour is U |
| Studio X orange hex, Studio DADO face name | Not measured or obscured |
| Page transitions, cursor behaviour | Seen as DOM hints only (Shed and Studio X cursor elements, Studio X Barba, MERSI curtains). No navigation was clicked |
| v1–v3 largest type size | Not re-measured in this pass |
| Safari and iPhone | WebKit is not installed. Phone results are Chrome mobile emulation at 390×844 |
