# Scroll performance audit · both concepts (2026-11-11)

Tool: `engine/tools/scroll-perf.mjs` (12 s top→bottom scroll; desktop 1440×900 @2x with wheel input; phone 390×844 @3x, touch, CPU 4× slower). Raw: `before.json`, `after.json`. Times are ms of work during the run (lower is better).

| Run | fps | janky frames % | long tasks | style | layout | raster | GPU |
|---|---|---|---|---|---|---|---|
| V1 desktop | 60 → 60 | 0 → 0 | 0 → 0 | 1409 → 182 | 55 → 38 | 136 → 114 | 1021 → 816 |
| V1 phone | 55.8 → 60 | 6.6 → 0 | 2 → 0 | 2405 → 360 | 148 → 120 | 88 → 97 | 419 → 429 |
| V2 desktop | 60 → 60 | 0 → 0.1 | 0 → 0 | 742 → 416 | 265 → 164 | 908 → 695 | 1573 → 1085 |
| V2 phone | 59.9 → 60 | 0.2 → 0 | 0 → 0 | 1468 → 251 | 352 → 165 | 159 → 76 | 659 → 331 |

## Causes found and fixed
| # | Version | Cause | Fix |
|---|---|---|---|
| 1 | both | Chapter colour tweened as an inherited CSS variable on a top element → whole page restyled every frame | fixed colour per section/layer; only one backdrop/stage `background-color` tweens |
| 2 | both | Double smoothing (Lenis + scrub delay) felt like lag | Lenis `lerp 0.12`, `scrub: true` with Lenis, phones ≤ 0.3 |
| 3 | V2 | 3 full-screen blend-mode grain layers, one animated at 4.8× screen size | one static grain tile, normal blending, off on phones |
| 4 | V2 | Dust canvas redrawn every frame forever | draws only while scrolling (+1 s); DPR 1 on phones |
| 5 | V2 | Hero zoom ×22 and 11 filled, screen-sized ring layers ×9 | zoom ×6, one stroked SVG ring layer ×5, promoted once |
| 6 | V2 | Idle loops (wave, blink, thoughts, birds, cursor) ran while hidden | paused off-hero and in hidden tabs |
| 7 | V2 | Ruler moved with `left` + canvas size reads = a layout every frame | transform + cached sizes |
| 8 | V1 | Pen tip measured paths + 4 rects every frame | geometry cached per refresh |
| 9 | V1 | Mid-scroll `ScrollTrigger.refresh()` from lazy scenes | scenes built up front, one refresh after fonts/load |
| 10 | V1 | Header backdrop blur over a changing colour; clip-path dock; per-frame getComputedStyle | opaque bar on touch, transform-only dock, cached pointer state |

## Responsive and correctness fixes
- V2: avatar sized to the stage (`cqh`/`cqw`), so tablets and the iOS address bar no longer crop it; rebuilds on height change (desktop); lid intro no longer fights the scroll; cursor returns after the ending; skip link works; reduced-motion page has no overflow or overlaps; chrome colours readable on every chapter.
- V1: BUILD 3 columns at 1024–1279 (no "Microsof t" break); LEARN hype words clear of the headline and rules at 768–1279; rail fits ≤880 px tall screens; resize listener leak and frozen breathing loop fixed; one brow timeline.
- Both: no horizontal overflow at 360 / 390 / 768 / 1024 / 1280 / 1440; phone motion parity PASS.

## Not changed (needs a decision)
- GPU compositing time is still ~0.8–1 s per 12 s on desktop for both: that is the cost of full-screen illustrated scenes at Retina density. Going lower means simpler scenes (fewer simultaneous layers), a design change.

## 2026-11-12 · glitch audit against the reference (Chrome, 1440×900)

| # | Finding | Cause | Fix |
|---|---|---|---|
| 1 | V2: back at the hero after reaching the end, the name, kicker, selection box and birds stayed invisible until reload | The hide tween used `autoAlpha` on elements inside `#heroInner`, which is hidden when the tween first runs; GSAP then records an autoAlpha start of 0 and reverses to 0 | Tween `opacity` instead |
| 2 | V2: text showed whole, then animated ("Hi, I'm Rohit." and every other staggered entrance) | `invalidateOnRefresh` made ScrollTrigger revert the timeline on refresh, wiping the from-state of all staggered tweens except the first target | Removed; resize already rebuilds the timeline |
| 3 | Both: scroll felt fast, no glide | Lenis `lerp 0.12, ×1` and an 86vh/unit spacer vs the reference's `0.085, ×0.9` and 95vh/unit. 600 px wheel flick: ours 600 px settling in 0.79 s, reference 540 px in 1.13 s | Reference values in V2 and V1; V2 spacer 95vh (84vh phone) |
| 4 | V2 contact: thought objects sat on the contact pills | avatar offset too small | offset 0.21 of stage height, thoughts 0.7 scale |

Check: 7 round trips (short, Hello, middle, end slow, end jump, nav, frantic) return the hero to its start state; V1 hero identical after a full trip. fps 60, 0 long tasks, both versions, both profiles.

## 2026-11-12 · V2 readability

Cause: all small text was set in Big Shoulders (condensed display face) at 11–20 px, part of it at 56–80% opacity, under the grain.

| Element | Before | After |
|---|---|---|
| Navbar (brand, nav) | 15 px / 13 px phone, w600, 80% paper | 17 px / 15 px phone, w700–800, full paper, .06em tracking |
| Navbar pill | 13 px Big Shoulders | 14 px DM Sans |
| Ruler labels | 11 px, 56% paper (contrast 3.0–3.4) | 13 px, w700, 90% paper |
| Scroll hint | 14 px, 56% paper | 15 px, w700, 90% paper |
| Paragraphs, hero role, card meta | Big Shoulders 16–20 px | DM Sans 15–19 px, line-height 1.5, 32em column |
| Chrome backing | none | soft dark fade behind header and ruler |
| Phone hello | lower sparkles sat on the paragraph | hidden on phones |


## V2 story pass 3 (2026-11-14): Sarthak's scroll-by-scroll feedback

Scope: V2 only. Source: Sarthak's review of the reference and our build, Rohit's founder context and storytelling brief.

| Screen | Change |
|---|---|
| Hero | Avatar redrawn from the avatar video (full rounded beard, more hair volume, short neck, broad shoulders, black polo with chevrons). He sits at a laptop: one hand waves on arrival and at the end, otherwise he types. Role line sits on the laptop lid. |
| Hello | Greeting fills the screen (20vw). Credentials line: 12+ years, multiple startups, led tech for multiple brands, ex-Microsoft. |
| Build | "I build Products." Copy walks startups → brands → Xbox Commerce → AI. |
| Years | "12+ years. In technology. Still learning. Still building." |
| Beliefs | Four beliefs rewritten with fuller paragraphs; strike screen gets a setup line and a positive close. |
| Gurgaon | Cyber City skyline, elevated viaduct, a metro that crosses with the scroll (was a scooter). One-line copy is a placeholder until Sarthak supplies it. |
| Worlds | One world per scroll step as a stack of paper cards, new cover illustrations, 01–06 counter. |
| Vrindavan | New chapter before About: temple spires, ghats, a boat on the Yamuna, diyas, peacock feather and flute. |
| About | Two columns: the story, then Now / Before / Also / Experience rows. |
| Contact | "Building something?" plus a one-line invitation. |

Timeline: TOTAL 30 → 36.2 units (spacer 2850vh → 3439vh desktop). Beliefs hold 1.3 units each (was 1.1).

### Typography audit (computed, 1440 × 900 and 390 × 844)

| Text | Before (desktop / phone) | Now (desktop / phone) |
|---|---|---|
| Greeting | 194 / 51 px | 288 / 80 px |
| Paragraphs | 18.7 / 16 px | 22.3 / 17 px |
| Belief headlines | 66 px, weight 500 | 66 px, weight 700 |
| Line under "12+ years" | 22 px, 80 % strength | 25.9 px, full strength |
| Strike setup line | 31.7 px, regular | 34.6 px, bold |
| World card text | 15 px, white on olive | 17.3 px, ink on cream |
| About paragraphs / facts | 18.7 px | 20.2 / 19.4 px |
| Placeholder pills | 13 px condensed | 14 px DM Sans |

### Checks after this pass

- motion-parity gate: PASS (phone/desktop motion ratio 3.33, 0 % long frames on the 4× slowed phone, CLS 0, no overflow, reduced motion ok).
- scroll-perf: 60 fps, 0 long tasks, desktop and phone.
- Round trip top → end → top, 3 times each on desktop and phone: name returns, hand back to typing, counter back to 01.

### Unverified claims now on the page (Sarthak's direction, Rohit to confirm)

- "12+ years" (Rohit's notes: not verified).
- "Led tech for multiple brands" (his notes say product leadership at Upscalio).
- "Based out of Gurgaon" (his notes say Delhi region).

## V2 story pass 4 (2026-11-14, same day, Sarthak's second round)

| Screen | Change |
|---|---|
| Build | A line under "Products.": "The kind you use, the kind you visit, the kind that lasts." It holds for a beat (0.6 units) before the kit assembles. |
| Beliefs 1 | "I'd rather build it than talk about it." replaced with "An idea isn't real until it runs." and a new paragraph. |
| Gurgaon | The yellow placeholder line under the heading is removed until Sarthak sends the line. `v2.js` animates a `p.body-copy.place-copy` again as soon as one is put back. |
| Worlds | Back to a horizontal rail, but stepped: one world per scroll step, each card comes in from the right and rests fully in view (0.45 units moving, 0.45 resting). Cards are dead straight and all the same height (Sarthak: the tilted paper cards read as misaligned). On desktop the rail passes behind the heading column through a soft left fade (`.deck` mask) and the next card peeks at the right edge; on phones one card fills the row and leaves past the screen edge. |
| Worlds cover 1 | The chemistry flask is gone. New cover: an app window being built, a phone preview with a check, and a "TESTING" tag. |
| Contact | Real email (rohitkhatripm@gmail.com, mailto), Instagram (@rohitkhatri.ai) and LinkedIn (linkedin.com/in/rohitkhatri) pills, all supplied by Sarthak. No YouTube pill (his call). |
| Bottom ruler | The "Vrindavan" label is removed (Sarthak: that chapter is a surprise). The chapter itself is unchanged. |
| Contact, short phones | New: on phone screens up to 740 px tall (a phone browser with its toolbars showing) the contact block is tighter, and the end pose is computed from the links' position: the head drops a little further if that keeps the thought icons clear, otherwise the icons tuck back in. Before this the lower pill sat on the hair at 360 × 700; the earlier checks only used 390 × 844. |

Timeline: TOTAL 36.2 → 36.95 units (Build +0.5, Worlds +0.25). The Beliefs block is now relative to `L.beliefs` like the chapters after it.

### Checks after this pass

- motion-parity gate: PASS (phone/desktop motion ratio 3.36, 0 % long frames on the 4× slowed phone, p95 17 ms, CLS 0, no overflow, reduced motion ok).
- scroll-perf, two runs: 60 fps on desktop and phone; one 52 ms long task in one of the two desktop runs, none in the other.
- Round trip top → end → top, 3 times each on desktop (1440 × 900) and phone (390 × 664): name returns, counter back to 01, rail back at its start, avatar back at rest.
- Contact end pose screenshotted at 390 × 844, 390 × 664, 360 × 700, 360 × 640 and 375 × 548: the pills clear the head on all five; at 375 × 548 the sticker covers part of the beard.
- Reduced motion: Worlds renders as a stacked list of six cards, the Build line is visible.

Not done: the scroll does not snap. A stop in the middle of a rail move shows a card in transit (about half of each step).
