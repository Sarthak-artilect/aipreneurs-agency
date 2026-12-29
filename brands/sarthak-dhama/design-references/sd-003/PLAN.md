# SD-003 · the room, planned before a credit is spent

Date 2026-12-29 · job copy `aipreneurs-agency/collaboration/jobs/SD-003.md` · checkpoint tag `v1.1-review-sd001` (= commit 213da47, the V1.1 review build) · owner approval: all three stages, **cap 8,500 Magnific credits** (balance 42,375 at start; MCP generations always spend credits, Relax mode does not apply).

## 1. Why the V1.1 room (`intake/room-v2/variant-2.png`) was rejected
| Problem | Evidence in the image |
|---|---|
| Three-quarter camera: a dominant left wall | The rain window takes the left 35 %; the desk wall recedes; the TV sits on the **right side wall**, foreshortened |
| Empty chair, seen from behind | No person; the "character" of the site is absent from its own room |
| Frames tiny and crooked | Four frames at 110–205 painting px wide (2–4 % of the width) on a receding wall, so hung pictures looked pasted and misaligned |
| Objects spread across two walls | On phones the first view showed a window and a chair; the TV, frames and console needed a pan |
| UI forced into slanted quads | Monitor, laptop and TV were mapped with strong projective skew, which read as overlays, not screens |
| Decorative clutter | Pegboard, console, controller, two plants, bean bag and rug compete; nothing is the subject |
| Style | The painterly cel look itself was **good** (clean ink, warm lamp, cool spill, soft bloom) and is kept as the style reference |

## 2. Composition plan (16:9, one-point perspective, generated at 4K)
Camera: eye level (a standing viewer looking straight at the desk wall), lens ≈ 35 mm equivalent, no fisheye. The back wall fills the frame edge to edge; a plain sliver of side wall (< 6 % each side) is allowed for depth; ceiling line near the top edge; floor in the bottom 20 %.

Horizontal bands, as a share of the image width (x) and height (y):

| Zone | x | y | Content |
|---|---|---|---|
| Left sliver | 0–7 % | — | plain wall, a tall snake plant on the floor |
| Desk | 7–60 % | desk top at ≈ 62 % | a wide walnut desk, flat to the camera, front edge parallel to the frame |
| Laptop | 9–23 % | 50–63 % | open, screen facing the camera, lid tilted back ≈ 15°, dark screen with a faint reflection |
| Lamp | 24–29 % | 36–60 % | warm brass desk lamp, lit: the key light |
| Monitor | 29–47 % | 32–60 % | 32-inch monitor on a slim stand, **square to the camera**, rectangular, dark glossy screen, thin bezel |
| Sarthak + chair | 44–58 % | head top ≈ 30 %, seat ≈ 70 % | black and red gaming chair swivelled to face the camera; Sarthak seated, relaxed, three-quarter-front, looking at the viewer with an easy smile, left forearm on the desk, right hand on the armrest; navy button shirt with sleeves rolled once, dark trousers; he sits **to the right of the monitor so the whole screen stays clear** |
| Mug | 58–62 % | 58–63 % | plain cream ceramic mug with visible steam, on the desk's right end beside his elbow |
| Phone + notebooks | 12–20 % | 60–64 % | a phone lying flat and two notebooks at the desk's front left |
| Pegboard (project wall) | 9–25 % | 12–40 % | one tidy white pegboard with six pinned paper cards, flat to the wall |
| Frames | 50–66 % | 10–44 % | four picture frames in a 2 × 2 block, thin dark-wood frames, flat to the wall, fronts a plain muted mat (nothing printed): two tall 3:4 portrait (≥ 7 % of the width each) and two 3:2 landscape (≥ 7 % wide) |
| TV | 68–96 % | 12–46 % | a large wall-mounted TV (≈ 28 % of the width, 16:9) square to the camera, screen dark with a faint cool reflection, no stand |
| Sideboard | 67–97 % | 52–66 % | a low walnut media sideboard beneath the TV with a small speaker and a trailing plant; **no console, no controller** |
| Bean bag | 78–98 % | 66–95 % | one charcoal-grey bean bag on the floor, right of the chair |
| Floor | — | 78–100 % | pale oak boards, a round jute rug in front of the desk |

Light: evening. Warm amber key from the desk lamp on Sarthak's face and the desk; a soft cool blue spill from the TV side; a warm LED strip under the sideboard; gentle bloom; no RGB strips, no neon, no window (the light is motivated by the lamp and the TV).

Style: the painted cel look of the V1 painting (`intake/room-hero-source.png`, style reference only): clean ink lines, soft gouache shading, warm filmic grade, premium illustration, not photoreal, not a game render.

Character: an original illustrated version of the man in the portrait photo (`intake/portrait/portrait-hero.jpg`): short black hair swept up and back, full neat dark beard, strong brows, warm brown eyes, broad easy smile, lean build. A present-day model sheet is generated first (stage A, 2 × 75 credits at 2K) and the approved sheet is the second image reference for the room and for every Story Time shot.

Negative: text, letters, logos, watermark, signature, a second person, a window, console or controller, RGB lighting, fisheye, warped or trapezoid screens, a frame with a printed picture, extra limbs, a photoreal face.

## 3. The prompts
### A1 · present-day character sheet (NB Pro `imagen-nano-banana-2`, 16:9, 2K, count 2, reference: the portrait)
"Character model sheet of one Indian man in his mid-twenties, an original illustrated version of the man in the reference photo: short black hair swept up and back with a slight wave, full neat dark beard, strong brows, warm brown eyes, broad easy smile, lean build; navy button shirt with the sleeves rolled once, dark trousers. Panels on one plain warm-grey background: full-body front view, three-quarter view and profile in a relaxed stance; four expression heads (curious, focused, grinning, tired-but-happy); one study of him seated in a black and red gaming chair, swivelled toward the viewer, relaxed. Premium cinematic cel illustration: clean ink lines, soft two-tone gouache shading, warm filmic grade. Same man in every panel. No text, no letters, no logos, no watermark."

### A2 · the room (NB Pro, 16:9, 4K, count 2 per round, references: character sheet + V1 painting for style)
"Premium cinematic illustration of a creator's work room, one-point perspective, camera at standing eye level looking straight at the back wall, 35 mm lens, no distortion; the back wall fills the frame, only a thin plain sliver of side wall at each edge. On the left of the back wall a tidy white pegboard with six pinned paper cards. Below it a wide walnut desk parallel to the frame: an open laptop at the left end with its dark screen facing the camera, a lit brass desk lamp, a 32-inch monitor on a slim stand square to the camera with a dark glossy rectangular screen, a phone lying flat and two notebooks at the front left, a plain cream ceramic mug with rising steam at the right end. In front of the desk, right of the monitor, a black and red gaming chair swivelled to face the camera, and seated in it the man from the reference sheet: relaxed, three-quarter-front, looking at the viewer with an easy smile, left forearm on the desk, right hand on the armrest, navy button shirt with sleeves rolled, dark trousers; the monitor screen stays fully visible beside him. On the wall above and right of him, four thin dark-wood picture frames in a neat two-by-two block, flat to the wall, two tall portrait and two landscape, their fronts a plain muted mat with nothing printed. On the right third of the back wall a large wall-mounted TV square to the camera, screen dark with a faint cool reflection; beneath it a low walnut media sideboard with a small speaker and a trailing plant; a charcoal bean bag on the floor to the right; a tall snake plant at the far left; pale oak floor with a round jute rug. Evening light: warm amber from the desk lamp on his face and the desk, a soft cool blue spill from the TV side, a warm strip of light under the sideboard, gentle bloom. Style of the second reference: clean ink lines, soft gouache shading, warm filmic grade, premium painted cel illustration. No text, no letters, no logos, no watermark, no window, no console, no controller, no RGB strips, no second person, screens perfectly rectangular."

### A3 · phone composition (NB Pro, 9:16, 4K, count 2, references: the chosen room + character sheet)
"The same room, same man, same style and light as the reference, recomposed for a tall portrait frame: camera straight at the back wall. From top to bottom: the large wall-mounted TV high on the wall, the two-by-two block of empty picture frames beneath it to the right and the small pegboard to the left, then the walnut desk with the monitor square to the camera, the open laptop facing the camera at the left, the lamp, the steaming mug at the right, and the man seated in the black and red gaming chair facing the viewer, relaxed, the monitor fully visible beside him; the bean bag and rug at the bottom. Everything on one wall, nothing cropped out, screens rectangular. No text, no logos, no watermark."

## 4. Scoring (the job's rubric)
| Criterion | Weight |
|---|---:|
| Overall aesthetics | 25 |
| Front-facing composition | 20 |
| Character quality and resemblance | 20 |
| Screen and frame geometry | 15 |
| Lighting and coherence | 10 |
| Implementation suitability (rectangular screens, frames ≥ 7 % wide, mug and laptop reachable, nothing overlapping) | 10 |

Accept at ≥ 90. Mandatory gates regardless of score: one-point front-facing camera; Sarthak seated, face visible, not covering a screen or a frame; TV, frames, monitor, laptop and mug all on the front composition; no console; no text.

## 5. Budget ledger (cap 8,500)
| Stage | Item | Unit | Planned | Spent | Note |
|---|---|---|---:|---:|---|
| A | present-day sheet, 2K 16:9 | 75 | 150 | | |
| A | room candidates, 4K 16:9 | 150 | 600 | | two rounds of two |
| A | refinement / retouch (eyes-closed crop, fixes) | 150 | 300 | | only if needed |
| A | phone composition, 4K 9:16 | 150 | 300 | | |
| A | Burj dusk photo (Freepik premium) | 150 | 150 | | |
| B | child + college sheets, 2K | 75 | 300 | | |
| B | three test shots: stills + Kling 2.5 5 s 720p | 75 + 140 | 645 | | the gate for stage C |
| C | the film: ~19 more stills, ~19 clips, 2 hero clips at 1080p, retries | | ≈ 5,600 | | only if the tests pass |
| | **Total** | | **≈ 8,045** | | |
