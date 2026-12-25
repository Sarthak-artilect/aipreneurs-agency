# Motion recipes

> Every recipe here needs its phone translation: see `MOBILE-PARITY.md` (rules, translation table, budgets, gate tool).

Proven motion for concept previews. The motion director picks from here first, then from the external references (`library/references/`). Every recipe must work on a 390 px phone on 4G and must have a `prefers-reduced-motion` end state.

## Stack rules (from two shipped brands)

| Layer | Use | Why |
|---|---|---|
| GSAP core + ScrollTrigger (+ Flip, ships in the `gsap` package) | All scroll-linked and timeline motion | Ports cleanly to a Shopify theme asset; one dependency |
| Lenis | Smooth scroll on desktop only (fine pointer, ≥ 1024 px) | Native scroll on phones feels better and is cheaper |
| View Transitions API (cross-document) | Page changes, ≤ 400 ms | Free in Chrome/Safari, no JS router |
| CSS transitions + IntersectionObserver | Reveals (`[data-reveal]`), hovers | No JS animation cost |
| Motion (motion.dev) | Only when a spring or layout animation can't be done with GSAP Flip | See `library/references/motion-dev/` for the comparison |
| Video loop (AI-generated, own footage) | Hero mood only, with a poster frame | See `library/references/motionsites/`; costs mobile data and LCP |
| WebGL / 3D | Not in previews | Too heavy for Indian 4G; a phase-2 upsell with commissioned models |

**Budget:**
- One hero moment per page; everything else is a quiet reveal.
- No pinned horizontal travel below 768 px; use scroll-snap rails instead.
- Entrances 600–1100 ms on `expo.out` (`cubic-bezier(.16,1,.3,1)`), nothing bounces.

**Known cost:** both previews scored mobile performance 73–78 because sections render client-side. Keep the hero image in the HTML-rendered part of the page and self-host fonts with `preload` (see `LEARNINGS.md`).

## Helpers in `engine/starter/preview/src/lib/motion.js`

| Helper | What it does | Reduced motion | First used |
|---|---|---|---|
| `initReveals()` + `[data-reveal]`, `[data-reveal-group]` | Fade-up on enter, staggered in groups | Shown at once | KK, Underneat |
| `wordRise(el)` / `splitWords(el)` | Masked word-by-word rise; screen readers get one clean copy | Text stays static | KK manifesto, founder note |
| `scrub(trigger, vars, build)` | Timeline scrubbed by scroll (outer wrappers only) | Returns null; render the end state | KK eclipse |
| `breatheType(el)` | Variable-font weight/optical size follow scroll (kinetic wordmarks) | Off | KK LUNA / SOLARIS |
| `lightSweep(el)` | Specular highlight follows cursor; on phones follows tilt or auto-sweeps | Off | KK cards (metal) |
| `swirlWipe(el)` | Clip-path wipe reveal of a brand graphic, once | Shown at once | Underneat hero swirl |
| `flipReflow(items, mutate)` | GSAP Flip grid reflow when filters change | DOM change only | Underneat outfit chips |
| `crossfade(el, swap)` | Fade out, swap content, fade in | Swap only | Underneat 9 AM / 9 PM toggle, colour gallery |
| `meterFill(root)` | Fills `.cmeter` meters on enter | Filled at once | Underneat compression meter |
| `hideOnScroll(header)` | Header hides on scroll down, shows on scroll up | Instant | Underneat header |
| `preloadNear(root)` / `settle()` | Load lazy images 800 px early; refresh triggers after fonts/images | — | both |
| `rail.js`: `railArrows`, `mountRailArrows` | Accessible prev/next for snap rails on ≥ 768 px | — | Underneat rails |

## Signature moments by brand (all scored ≥ 32/40)

| Moment | Brand | Technique | Section (see `library/patterns/SECTIONS.md`) |
|---|---|---|---|
| **The Eclipse**: scroll slides a moon disc over a sun disc and flips the whole site from gold day to silver night | KK | `scrub` + `data-sky` theme tokens on `<html>`, crossing 55 % flips the scheme | `hero-eclipse`, `lib/sky.js` |
| **Two worlds as chapters**: Solaris pieces rise into warm light, Luna pieces surface from dark | KK | Pinned chapter on desktop, stacked reveal on phones | `sky-chapter` |
| **Kinetic wordmark**: huge variable serif breathes with scroll | KK | `breatheType` | `luna-header` |
| **Founder note as constellation**: words brighten while faint stars connect | KK | `wordRise` + SVG lines | `founder-note` |
| **Orbit rail**: cards tilt as they cross the centre | KK | ScrollTrigger on a snap rail (desktop tilt only) | `orbit-rail` |
| **Light on metal** | KK | `lightSweep` | card styles |
| **Day → evening shift**: page moves from cream to cocoa when "your 9 PM plan" enters | Underneat | `data-scheme` token swap via ScrollTrigger (`lib/scheme.js`) | `day-to-night` |
| **Shop by need**: hovered card widens, others narrow; phone snap rail | Underneat | CSS `flex-grow` transition | `shop-by-need` |
| **Swirl wipe** | Underneat | `swirlWipe` | `home-hero` |
| **9 AM / 9 PM picks** toggle | Underneat | `crossfade` | `hour-picks` |
| **Shop by outfit** chips reflow the grid | Underneat | `flipReflow` | `collection-grid` |
| **Compression meter** | Underneat | `meterFill` + CSS sweep | `lib/compression.js` |
| **Colour-true gallery + bag bar** | Underneat | `crossfade`, sticky bar on scroll-away | `pdp-main`, `pdp-bagbar` |
| **Sticky add-to-bag on phones** | both | IntersectionObserver on the buy panel | `sticky-atc`, `pdp-bagbar` |

## Choosing for a new brand

1. Find the brand's own **hinge**: a binary or a journey already in its data (KK: Luna vs Solaris collections; Underneat: "9 AM commute / 9 PM plan"). The hero moment dramatises it, usually as a scheme swap on `<html>`.
2. Pick **one** hero technique per page from the tables above or from `references/motionsites/techniques.md`.
3. Supporting motion comes from the helper table. Add a new helper to the starter only when it is generic. Brand-only motion stays in the brand repo.
4. Write the plan into DESIGN-DIRECTION §3–4 with the reduced-motion end state for every moment.
