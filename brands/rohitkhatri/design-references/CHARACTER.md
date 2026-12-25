# Illustrated Rohit: character concept (draft, 2026-11-05)

> For concept **Show Your Work** (`DESIGN-DIRECTION.md`). Identity reference: `source/assets/owner/*.png`. Original art only: nothing is traced from the photos, and nothing is borrowed from nesilnoble.com's character.
> Build: hand-built inline SVG first (free). Rive and AI character sheets are later options (§7).

## 1. What we read from the photos

| Trait | Photo evidence | How the drawing says it |
|---|---|---|
| Hair | Voluminous, swept back and up, wavy, longer on top (`newlook-indoor-selfie.png`, `newlook-sidelit-portrait.png`); shorter sides in the studio shoots (`shoot02`, `shoot03`) | **The signature shape:** one big backward wave, like a breaking crest, rising ~35 % above the skull with 2–3 loose strands at the front. Sides close-cropped (a darker, tighter shape) |
| Beard | Full, dense, rounded jaw, joined moustache, darker at the chin (`shoot02`, `newlook-indoor-selfie`) | A solid ink "U" mass from ear to ear that hides the mouth corners. The mouth shows as a small notch inside it |
| Brows | Strong, straight, low-set (`shoot02-front-close`) | Two thick ink bars. They are his main expression tool |
| Eyes | Almond, calm, slightly heavy lids | Almond shapes with a lid line and small round pupils. Not big round cartoon eyes |
| Glasses | Thin metal, elongated-hexagon frames, worn as sunglasses (`newlook-sidelit-portrait.png`). None in the other 6 photos. The brief asks for round | Owner option (§5) |
| Clothes | Plain dark crew-neck tees (black and charcoal), dark trousers (`shoot05-fullbody-black2`) | Plain dark tee, no logo; charcoal trousers; simple dark shoes |
| Build | Average-athletic, upright, still posture | Upright, relaxed stance; hands often busy (pencil, mug, stamp) |
| Skin | Sampled: lit `#D9A07F` (`shoot02` cheek), shadow `#9C6548`, deep `#7D543F` (`newlook-indoor-selfie` jaw) | Flat skin `#D9A07F` with one shade `#9C6548`. **These never change** (§4) |

## 2. Silhouette and shape language

- **Silhouette test:** filled solid black at 48 px tall, he must still read as Rohit from the **hair wave + beard U + glasses bar** alone. Those three shapes are the logo of the character.
- **Proportion:** full figure at **1 : 4.5** (head : body). Big enough to read the face at 390 px, with a body that can work: draw, stamp, carry, sit, ride. A bust-only version is used only in the phone dock.
- **Shapes:**
  - Head: a soft **rounded hexagon**, the frame shape blown up to a face.
  - Hair: one **wave**.
  - Beard: one **U**.
  - Body: a **trapezoid tee** with straight sleeves.
  - Hands: **mitten + thumb**, 4 fingers drawn only when pointing or holding.
- **Line, two layers** (this is the concept's grammar):
  1. **Pencil layer:** `--pencil` 1.25 px construction lines, guide circles, a centre line and proportion ticks. Visible in sketch states, then erased.
  2. **Ink layer:** `--ink` monoline, 2.5 px at 390 / 3 px at 1440, round caps, with a slight hand wobble baked into the paths (not random at runtime).
- **Fills:** flat. No gradients, no drop shadows (brand guide §11). One shade shape per part, on the side away from the light.
- **One volt accent:** a tiny glint on the glasses and the pencil tip, the only yellow on his body.

## 3. Rig (SVG, named groups; pivots in viewBox units)

ViewBox `0 0 400 900` (full figure), with a separate bust symbol `0 0 400 420` for the phone dock.

| Group id | Parts | Pivot | Moves |
|---|---|---|---|
| `#rk` | root | feet centre (200 880) | x/y travel, Flip between slots |
| `#rk-torso` | tee, shade, neck | hips (200 560) | lean ±6°, breathe scaleY 1.00↔1.012 (3.2 s) |
| `#rk-head` | everything above the neck | neck (200 300) | tilt ±8°, nod |
| `#rk-hair-back` / `#rk-hair-wave` / `#rk-strands` | hair layers | wave root (170 120) | the wave sways 2° on turns; strands lag 80 ms (overlap) |
| `#rk-face` | face shape, ears, shade | — | — |
| `#rk-brow-l` / `#rk-brow-r` | brow bars | inner end | raise / furrow / skeptic (one up) |
| `#rk-eye-l` / `#rk-eye-r` | white, `.pupil`, `.lid` | eye centre | pupils follow (max 6 px x / 4 px y); blink = lid scaleY 0→1→0 (120 ms) every 3–6 s |
| `#rk-glasses` | frame, bridge, `.glint` | bridge (200 205) | push-up y −6 then back; glint sweeps across the lens (clip) |
| `#rk-beard` | beard U, moustache, `.mouth` (4 shapes) | chin | beard scaleY 1.03 on a smile; mouth swaps: closed · smile · talk-a · talk-o |
| `#rk-arm-l` / `#rk-arm-r` | upper, fore, hand | shoulder; elbow; wrist | poses below |
| `#rk-hand-*` | 5 hand shapes: open, point, hold (pencil/stamp), mug, thumb-tap (glasses) | wrist | swapped by visibility, never morphed |
| `#rk-legs` | trousers, shoes | hips | stand, step A/B (walk), cross-legged sit |
| `#rk-props` | pencil, stamp, mug, laptop, book, wrench, mic, lamp | hand socket | attached to `#rk-hand-hold` |
| `#rk-pencil-layer` | all construction lines | — | stroke-dashoffset draw/erase |
| `#rk-ink-layer` | all outlines | — | stroke-dashoffset trace |
| `#rk-fill-layer` | all flat fills | — | clip-path wipe from the left |

Budget: ≤ 40 KB gzipped for the full sheet (body + bust + 8 props), ≤ 70 paths in the default pose, no filters and no masks except the fill clip.

## 4. How he re-tints per chapter (and what never re-tints)

| Part | Rule |
|---|---|
| Skin, hair, beard, brows, eyes | **Fixed.** They are his real identity; a person's skin never takes a background colour. This is a deliberate break from the reference, which derives its character's skin from the background |
| Tee | `color-mix(in oklab, var(--tee) 88%, var(--bg))`: always dark, carrying a whisper of the chapter tint |
| Shade shapes on tee and trousers | `color-mix(in oklab, var(--ink) 70%, var(--bg))` |
| Rim line (a 1.5 px light edge on the side away from the shade) | `color-mix(in oklab, var(--bg) 60%, #fff)` |
| Glasses glint, pencil tip | `--volt`, except in the volt chapters, where they switch to `--paper` |
| Props | each takes its world tint (book = school mint, wrench = agency blush, mic = content volt, lamp = dharma mist) |
| Pencil layer | `--pencil` everywhere |

## 5. The glasses (owner decision 2)

| Option | Look | Pros | Cons |
|---|---|---|---|
| **A · Round thin metal** (brief) | Two thin circles, a keyhole bridge | Friendly, "curious"; what the brief asked for | Not what he wears in any photo. A round-glasses-and-beard cartoon is a common avatar trope |
| **B · Elongated hexagon, thin metal** (photo, recommended) | Two wide flat hexagons, a straight bridge, with clear lenses in the drawing | Truly his (`newlook-sidelit-portrait.png`); the hexagon becomes the head shape and the site's frame motif, a unique silhouette bar | Reads slightly "cool". We soften it with clear lenses and a glint |
| **C · None by default** | No glasses; he puts them on as a gesture | Matches 6 of 7 photos | Loses the brief's ask and the push-up microinteraction |

Whichever is chosen, the glasses are one group (`#rk-glasses`), so swapping is a single symbol change.

## 6. Expressions and poses per chapter

| Chapter | Pose | Expression | Hand / prop | Phone (dock or centre) |
|---|---|---|---|---|
| 00 THINK (sketch) | Standing, 3/4 view, weight on one leg, head tilted 4° | Neutral, eyes closed (not inked yet) | Arms down | Centre, bottom 55 % |
| 00 THINK (alive) | Same, then turns to face the visitor | Eyes open, a blink, the small "closed smile" | Right hand pushes glasses up | Centre, then docks bottom-right as the doors fill |
| 01 BUILD | Walking along the table; stamping | Focused: brows level and lowered 2 px | Stamp in the right hand | Centre at each stamp beat; dock between |
| 02 LEARN | Arms folded, then one hand on the chin | **Skeptic:** left brow up, as each hype word is struck | — | Dock; steps to centre for the closing line |
| 03 SHARE | Holds each world's prop up | Open smile (beard lifts) | Book · wrench · mic · lamp | Beside each band, bust only |
| 04 OPEN | Reaching up to the pegboard | Curious: brows up, pupils up | Takes a tool down | Centre beside the 2-col board |
| 05 BEYOND | Cross-legged seated, hands on knees | Calm, eyes closed, a slow breathe loop | Mug of chai beside him [needs a real detail to confirm, `missing.md` #12] | Centre, slowed |
| 06 REPEAT | Standing, holding a pencil out to the visitor | Warm smile, looking at the camera | Pencil, offered | Centre above the 4 buttons |
| Worlds page | Inside the lift car; one hand on the rail | Neutral → smiles as each door opens | — | In the car |
| Open Workshop page | At the pegboard, then sitting on the workbench | Curious → pleased | Tool in hand | Top of the board |

## 7. Not Nesil: the difference checklist

| nesilnoble character | Illustrated Rohit |
|---|---|
| Bust only, centred under the name | Full figure (1 : 4.5) who travels and works |
| Round head, flat scalloped black hair cap that opens like a lid | Rounded-hex head; a tall backward hair **wave**; the head never opens |
| Big circular eyes with large pupils, clean-shaven | Almond eyes, heavy straight brows, thin frames, a **full beard U** |
| Waving hand as the idle | Working hands: pencil, stamp, mug, glasses push-up |
| Skin colour derived from the background | True skin tones that never re-tint |
| 3 px black stroke on dusky purples | Two-layer pencil + ink line on bright volt/paper tints |
| Thoughts pop out of the open skull | Things get **drawn and shipped** around him: wireframes, stamps, tools |
| Figma selection box and cursor in the hero | No design-tool UI. Pencil, ink, graph paper, rubber stamp, pegboard |

## 8. Build approach

| Step | What | Cost |
|---|---|---|
| 1 | Hand-built inline SVG: 3 turnaround sketches (front, 3/4, profile) drawn from the §1 traits, then the rig in §3, in the preview repo | Free (builder time) |
| 2 | Owner review of one A4 character sheet (front, 3/4, 6 expressions, glasses A/B/C) exported from that SVG | Free |
| 3 | Optional: a paid AI character sheet (e.g. Higgsfield character-sheet workflow) seeded from the owner photos, to explore styles before the SVG is final. Used as **reference only**; final art stays vector | **Cost to be quoted before any generation** (credit-spend rule) |
| 4 | Optional phase 2: rebuild the rig in Rive for state machines (blink, look, tap), as small islands (Huy Phan / Razorpay pattern, research #9–10) | Rive free tier + build time; quote on request |

Rohit approves the character before any page uses it; he should be recognisable to his own audience.
