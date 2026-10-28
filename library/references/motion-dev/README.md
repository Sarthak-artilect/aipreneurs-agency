# Motion (motion.dev) vs GSAP vs CSS scroll-driven vs View Transitions

**For:** the motion director at pipeline step 6 (motion choice) and the builder at step 7.
**Our stack today:** Vite + vanilla JS + **GSAP 3 / ScrollTrigger + Lenis**. Sections must port to Shopify OS 2.0, which means plain `<script>` modules with no React.
**Fetched:** 2026-10-26 · `catalog.json` lists 213 examples (all 108 vanilla JS ones plus 105 relevant React ones), with measured bundle sizes.

## Verdict

| Decision | Call |
|---|---|
| Default engine | **Keep GSAP + ScrollTrigger + Lenis.** It has pinned and scrubbed timelines, SplitText (now free), Flip, and years of Shopify-theme precedent. |
| Add Motion? | **Only as `motion/mini` + `scroll` + `inView` (about 7.7 KB gz)** for small sections that don't need GSAP timelines, e.g. a Shopify section that loads alone on a page without GSAP. Don't run both engines on one page. |
| CSS scroll-driven animations | **First choice for simple scroll reveals and parallax** (`animation-timeline: view()`), with an `@supports` guard. It costs 0 KB, runs off the main thread, and suits theme sections best. |
| View Transitions | **Use for PDP gallery → lightbox, collection grid → PDP, and filter re-layout.** Native same-document transitions now, cross-document (`@view-transition`) for Shopify page navigations. Motion's `animateView` (7.3 KB gz) is an optional wrapper that adds springs and interruption handling. |
| ⚠ Licence check | GSAP is free (including commercial use and all plugins) under Webflow's **Standard "no charge" licence**, not MIT. Motion's own comparison page says that licence **forbids use in tools that compete with Webflow** and can be terminated. Our URL→preview revamp platform is a site generator, so **Sarthak should read gsap.com/standard-license** before productising. (The page was offline when fetched; the restriction is as quoted by motion.dev.) Motion is MIT. |

## Bundle cost (measured: esbuild minify + gzip -9, today's versions)

| Import | gz KB | Notes |
|---|---:|---|
| `motion` `inView` only | **0.7** | IntersectionObserver wrapper |
| `motion/mini` `animate` | **3.8** | WAAPI only (no springs on independent transforms) |
| `motion` `scroll` only | 4.4 | Uses native ScrollTimeline where supported |
| `motion/mini` + `scroll` + `inView` | **7.7** | ← the "light Motion" kit |
| `motion` `animateView` | 7.3 | View Transitions wrapper |
| `motion` `animate` (hybrid) | 26.4 | Springs, any value, sequences |
| `motion` animate + scroll + inView + stagger | 29.8 | |
| `motion` `animateLayout` | 37.8 | FLIP-style layout animation (vanilla) |
| `motion` hover + press + drag | 42.4 | Gestures pull in a lot |
| `gsap` core | 28.3 | |
| **`gsap` + ScrollTrigger** | **46.2** | ← our current baseline |
| gsap + ScrollTrigger + SplitText | 49.3 | SplitText is free since the Webflow deal |
| gsap + ScrollTrigger + Flip | 55.3 | |
| `lenis` | 5.5 | MIT, works with both engines |
| CSS scroll-driven / View Transitions | **0** | Browser-native |

## Capability matrix

| | GSAP + ScrollTrigger | Motion (vanilla) | CSS scroll-driven | View Transitions |
|---|---|---|---|---|
| Vanilla JS | ✅ native | ✅ `animate/scroll/inView/hover/press/drag/animateView/animateLayout` | ✅ pure CSS | ✅ `document.startViewTransition` |
| Scroll-linked scrub | ✅ `scrub`, best-in-class | ✅ `scroll(anim,{target,offset})`, can run on the GPU timeline | ✅ `scroll()` / `view()` timelines | — |
| Pinning | ✅ `pin:true` (JS) | `position:sticky` + tall container (by design) | `sticky` + view timeline | — |
| Multi-step timelines | ✅ timelines and labels | ⚠ `animate([...sequence])`, simpler | ⚠ keyframes only | — |
| Springs | ⚠ via eases | ✅ real springs | ⚠ `linear()` approximations | ⚠ via Motion |
| Layout / FLIP | ✅ Flip plugin | ✅ `animateLayout` (vanilla) | — | ✅ native |
| Split text | ✅ SplitText (free) | 💰 `splitText` is **Motion+ only** | — | — |
| Off main thread | ❌ JS ticks | ✅ WAAPI and ScrollTimeline where possible | ✅ | ✅ |
| Shopify theme fit | Good (common in premium themes) | Good (ESM, small) | **Best** (no JS) | **Best** for page transitions |
| Licence | Webflow Standard (free, restricted) | **MIT** | — | — |
| Browser support (2026) | All | All (falls back to JS) | Chromium + Safari 26; Firefox behind a flag → **guard with `@supports`** | Same-doc: all modern; cross-doc: Chromium + Safari |

## When to use which (rules for the motion director)

| Effect | Pick |
|---|---|
| Hero intro choreography, split-line headings, pinned storytelling, horizontal scroll strip | **GSAP** timeline + ScrollTrigger + SplitText |
| Fade or slide reveals of cards and images as they enter | **CSS `view()` timeline** → fallback `inView` (0.7 KB) or a GSAP batch |
| Image parallax, progress bars | **CSS scroll timeline**, else `motion` `scroll` (4.4 KB) or a GSAP scrub |
| Smooth scroll | **Lenis** (keep it). Disable on touch and for `prefers-reduced-motion`. |
| Gallery → fullscreen, grid → PDP image morph, filter reflow | **View Transitions** (+ `animateView` for springs) |
| Add-to-cart micro-interaction, cart-drawer spring, magnetic button | `motion/mini` or GSAP. Pick whichever engine is already on the page. |
| WebGL / Three.js product scenes | Either can drive values. Motion has a `threeEffect` helper (examples below). Treat it as a hero-only luxury. |

## Notable examples (live pages are public; 💰 = source code gated by Motion+)

| Theme | Vanilla JS | React (concept only, port the idea) |
|---|---|---|
| Scroll-linked | [Parallax](https://motion.dev/examples/js-parallax) · [Scroll fade in/out](https://motion.dev/examples/js-scroll-fade) · [Scroll pinning](https://motion.dev/examples/js-scroll-pinning) · [Lenis smooth scroll](https://motion.dev/examples/js-lenis-smooth-scroll) · [Three.js scroll logo](https://motion.dev/examples/js-three-scroll) | [Scroll zoom hero](https://motion.dev/examples/react-scroll-zoom-hero)💰 · [Scroll image reveal](https://motion.dev/examples/react-scroll-image-reveal)💰 · [Horizontal scroll](https://motion.dev/examples/react-scroll-horizontal) · [Text lines on scroll](https://motion.dev/examples/react-scroll-text-lines)💰 · [Hide header on scroll](https://motion.dev/examples/react-scroll-hide-header) · [Footer reveal](https://motion.dev/examples/react-footer-reveal)💰 |
| Scroll-triggered | [Scroll-triggered](https://motion.dev/examples/js-scroll-triggered) · [Scroll highlight](https://motion.dev/examples/js-scroll-highlight)💰 | [Word reveal on scroll](https://motion.dev/examples/react-text-scroll-word-reveal) |
| Layout / view | [Layout animation](https://motion.dev/examples/js-layout-animation) · [Shared layout](https://motion.dev/examples/js-shared-layout-animation) · [Reorder](https://motion.dev/examples/js-reorder-items) · [View animation](https://motion.dev/examples/js-view-animation) · [Shared view](https://motion.dev/examples/js-shared-view-animation) · [Page wipe](https://motion.dev/examples/js-page-wipe) · [Tab select](https://motion.dev/examples/js-tab-select) · [App Store card](https://motion.dev/examples/js-app-store)💰 | [Modal shared layout](https://motion.dev/examples/react-modal-shared-layout)💰 · [animateView clip-path](https://motion.dev/examples/react-animate-view-clip-path) |
| Page transitions | [Curtains: showcase](https://motion.dev/examples/js-curtains-showcase)💰 · [iris](https://motion.dev/examples/js-curtains-iris)💰 · [clip wipe](https://motion.dev/examples/js-curtains-clip-wipe)💰 · [pixels](https://motion.dev/examples/js-curtains-pixels)💰 (13 variants) | — |
| Springs / gesture | [Spring](https://motion.dev/examples/js-spring) · [Spring follow cursor](https://motion.dev/examples/js-spring-follow-cursor)💰 · [Card stack](https://motion.dev/examples/js-card-stack)💰 · [Tilt card](https://motion.dev/examples/js-tilt-card)💰 · [Gestures](https://motion.dev/examples/js-gestures) | [Magnetic cursor](https://motion.dev/examples/react-cursor-magnetic)💰 · [Cursor trail](https://motion.dev/examples/react-cursor-trail)💰 |
| Text effects | [Split text](https://motion.dev/examples/js-split-text)💰 · [Wavy](https://motion.dev/examples/js-split-text-wavy)💰 · [Scramble](https://motion.dev/examples/js-scramble-text)💰 · [Typewriter](https://motion.dev/examples/js-typewriter)💰 · [Text reveal](https://motion.dev/examples/js-text-reveal)💰 · [Fill text](https://motion.dev/examples/js-loading-fill-text)💰 | [Rolling text button](https://motion.dev/examples/react-rolling-text-button) · [Ticker hover](https://motion.dev/examples/react-ticker-text-hover-effect)💰 |
| Gallery / carousel (most useful for jewellery) | [Image reveal slider](https://motion.dev/examples/js-image-reveal-slider)💰 · [Lightbox](https://motion.dev/examples/js-lightbox)💰 · [iOS slider](https://motion.dev/examples/js-ios-slider)💰 | 28 `react-gallery-*` ([showcase](https://motion.dev/examples/react-gallery-showcase), [coverflow](https://motion.dev/examples/react-gallery-coverflow), [runway](https://motion.dev/examples/react-gallery-runway), [helix](https://motion.dev/examples/react-gallery-helix), [film](https://motion.dev/examples/react-gallery-film)…) and 17 `react-carousel-*` ([parallax](https://motion.dev/examples/react-carousel-parallax), [thumbnail gallery](https://motion.dev/examples/react-carousel-thumbnail-gallery)…) 💰 |
| Commerce UI | [Add to basket](https://motion.dev/examples/js-add-to-basket) · [Accordion](https://motion.dev/examples/js-accordion) · [Modal](https://motion.dev/examples/js-modal)💰 · [Hold to confirm](https://motion.dev/examples/js-hold-to-confirm)💰 | [Mega menu](https://motion.dev/examples/react-mega-menu)💰 · [Add to basket](https://motion.dev/examples/react-add-to-basket) |

**Counts:** the sitemap has 512 examples (react 235 · vue 163 · js 108 · svelte 6). Of the 213 we catalogued, **140 are Motion+ gated** (live demo visible, source paid). Each catalogue entry carries `section`, `themes`, `built_with` (the APIs used) and `motionscore` (Motion's A–F render-cost grade).

## How to use it
1. Treat motion.dev examples as **idea boards**: watch the live demo, then rebuild the effect in our engine (usually GSAP) or in CSS.
2. Don't buy Motion+ just for split text. GSAP SplitText is free and already fits our stack.
3. Always ship a `prefers-reduced-motion` path, and animate only transform, opacity, clip-path and filter (Motion's performance guide agrees with ours).
