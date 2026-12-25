# Agency references: The AiPreneurs revamp (2026-10-31)

Replaces the award-site search this round: the owner hand-picked these nine and named the moments. Each was reverse engineered; details, measurements and evidence are in `reverse/<site>/TEARDOWN.md`. SEO patterns: `reverse/noirandblanco/SEO-HARVEST.md`. Owner's words: `../source/docs/owner-brief-2026-10-31.md`.

The `stack` field in the `report.json` files was a loose regex and is wrong for several sites. Trust the TEARDOWN stack lines.

| Site | Real stack | Moment | How it really works (measured) | Phone | Fit |
|---|---|---|---|---|---|
| Darkroom | Framer | Gradient band | White → colour → black band: two alpha PNG domes over a white section, unfold 1:1 with scroll, rotateX 90→0. Needs a LIGHT section above; pale tint above L90, most saturated next to black | Missing on theirs; we must add it | High, rebuild in CSS so hue is one variable |
| Darkroom | Framer | Orbit sphere | Three bordered ellipse divs, sticky at top 260, spins to set angles as text blocks cross centre, spring not scrub; inactive text 0.3 | Inline under each block | Medium |
| Exo Ape | Nuxt 2 + GSAP core, hand-driven timelines | Preloader | Logo fills 2 s, clip-path wipe + page scale-in 2–3 s, text rises 2.5 s, wheel unlocks 4 s | Same | High |
| Exo Ape | same | Hero | Static 2400 px JPG drifts at half scroll speed, title at full speed | Native scroll | High, image not video keeps LCP |
| Exo Ape | same | Cursor | 86 px frosted circle, lerp 0.1, "Scroll" on hero image, "View" on work | None; needs a phone answer | High |
| Exo Ape | same | Reel | Video scales 0.25→1 with words converging | Words split outward | High |
| Exo Ape | same | Galaxy | Pre-rendered H.264 1200×500, 15 s loop, 1.08 MB, radial vignette | Same video | High; make our own |
| Codilar | GSAP + ScrollTrigger | Service stack | Pinned, scrub 2, one grid cell, y offsets 0/60/120/180, cards rise from below, cards behind tilt rotationX −20 (a squash), titles shrink 0.5 | rotationX −10 | High |
| Codilar | same | Case stack | CSS sticky tops 150→250, scale 0.85→0.97, fill greys; no pin | All top 100 | High |
| Leo9 | jQuery + ScrollMagic + GSAP 3.6 + lottie | Discipline swap | Sticky word blocks 990 px each, separate sticky visual, triggered lottie cross-fade 0.2 s, frame morph 1 s | Right column hidden, stacked sticky cards | High |
| Schbang | Next + Motion + Lenis | Footer matrix | 2D canvas, logo sampled to a ~110-column glyph grid, spring particles, flick on pointer, burst on click, then route | Same code; we add auto-sweep | High, ~3–4 KB JS |
| Schbang | same | Feel | Lenis 0.05, hero video grows to full bleed in 600 px, curtain footer, spring parallax, label cursor | | High |
| Wallaroo | Hand JS + Lenis | Process | DOM timeline: 2 px spine scaleY fill, 48 px numbered nodes, alternating cards ±40 px | Left rail ≤ 768 | High; make activation reversible |
| Morningside | Webflow IX2 | Statement | 4 blocks in sticky 100vh inside 450vh; each fades 0→1, blur 5→0, prior ghosts to 20 %, stack slides up in steps | Same, 460vh | High |
| LeftClick | CSS only | Founders | 3-up cards, portrait cutouts on grey (not white), no entrance motion, proof sits outside the card | Row with 128 px portrait | Layout only; the motion is ours |
| Noir & Blanco | Uncode (WordPress) | SEO block | ~1,200 words + ~150 links in raw HTML, collapsed max-height 4 px, click opens. ~676 sitemap pages: `{service}-agency-in-{city}`, listicles, cost pages | 7,492 px open | Pattern yes, link farm no |

## Corrections to the owner's reading
- Exo Ape's hero shows a Venetian church (S. Maria della Salute look), not a Russian monument. It is a still image, not video.
- Exo Ape's "Scroll" cue is a hover label on the hero image, not a mouse-move effect.
- LeftClick's founders section has no animation.
- Darkroom's band has no phone version and needs a light section above it. Our page is dark, so the band needs a designed light moment.
