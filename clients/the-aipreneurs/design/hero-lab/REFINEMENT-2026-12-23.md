# v3: premium white homepage, hero logo and navigation (2026-12-23)

Owner's brief of 23 Dec ("Premium White Homepage, Hero & Navigation Refinement"), built as a **new version on a new link**.
Reference studied: thatworks.agency (principles adapted, nothing copied). Recoverable: git tag `hero-c-review-3-base`
(the v2 link's code as it was this morning), tags `hero-c-review-1` and `-2` before it.

**New review link: https://the-aipreneurs-v3.vercel.app** (new Vercel project `the-aipreneurs-v3`, team Articlect, noindex).
v2 (https://the-aipreneurs-hero-c-v2.vercel.app), v1 and production are untouched.

## 1. What the page is now

| # | Section | Change |
|---|---|---|
| 1 | **White hero with the logo** (new, `src/sections/hero-w`) | Premium nav pill, the green mark large and centred on a soft white wash, headline, supporting line, "Book a free 30-minute call", "See services" |
| 2 | **Version C** (`hero-c`) | The same transformation (gates, parcels, manual → on) on **white from the first frame**; opening headline kept; beats simplified (below); the green Ahead field closes it |
| 3 | **"More sales. Higher profit. Lower costs."** | The Ahead beat, with "The outcomes we build toward: a more connected, efficient business." (an aim, not a guarantee) |
| 4 | **Free 30-minute growth audit** (`#offer`) | White, centred: "A free 30-minute call. You leave with your first three steps." + the CTA |
| 5 | **Meet the Team** (founder) | Photo, name, role, quote, credentials. **Removed:** the newsletter / statistics proof pills |
| 6 | **Five ways in. One place to start.** (pillars) | Preserved as it was |
| 7 | Process, reel, cases, FAQ, read more, galaxy, form, footer | Process, FAQ and read-more flipped to white; reel, cases, galaxy stay night (the brand's dark rooms) |

**Removed:** the "Stay Three Steps Ahead" film and its scroll distance; the newsletter and dated statistics in the team section.

### The hero's words

| Beat | Headline | Line under it |
|---|---|---|
| White hero | **Your next stage of growth, built with AI.** (candidate; the brief's own "Helping brands unlock their next stage of growth." is one line in `lib/content.js`) | Better ecommerce. Intelligent automation. AI-powered customer experiences. |
| Opening of Version C | We put AI to work for growing brands. | We build your store, automate the manual work and answer your customers. |
| Today | Your business is growing. Your workload is growing with it. | (headline only) |
| 01 Build | Stores built to sell. | |
| 02 Automate | Less manual work. More time to grow. | |
| 03 Converse | Better customer conversations. | |
| Ahead | More sales. Higher profit. Lower costs. | The outcomes we build toward: a more connected, efficient business. |

## 2. The logo

Live three.js scene (`hero-w/logo3d.js`), **not a generated image, no paid generation used** (cost estimate: zero).
- Geometry: the brand's own three chevrons from `hero-d/mark.js`, extruded 20 units with a 3.2 unit bevel: the original proportions, nothing redrawn.
- Colour: vertex gradient in the brand's greens only: `#004a30` (band-3) at the foot → `#007049` (kit green) through the body → toward `#05a862` (the logo's green on black) at the top edge.
- Material: physical material with a clear coat (.7), low metalness (.06), roughness .34, a room environment at .38, one warm key light, a soft fill and a rim; ACES tone mapping. Depth comes from the bevel's highlights and a contact shadow under the mark, not from glow.
- Rest pose: a slight tilt (x .10 rad, y −.30 rad) so the extrusion reads when nothing moves; a 2 px breathing bob.
- Pointer: the mark leans toward the pointer (±.34 rad x, ±.62 rad y), damped (`1 − e^(−6·dt)`); fine pointers only, so phones get the resting mark, same render.
- First paint: a transparent PNG of the rest pose (`public/img/mark-3d.png`, 190 KB, made by `tools/logo-still.mjs`) is in the prerendered HTML; the scene loads after `load`, cross-fades in when ready, and stays on the still without WebGL or with reduced motion. The three.js chunk (565 KB raw, lazy) never blocks the first paint.
- Loop: one `start()/stop()` pair, cancelled on stop; the IntersectionObserver, `visibilitychange` and `pageshow` drive it (the 11 Dec fix, applied here too).
- Excluded, as the brief asks: neon outlines, glow, particles, random gradients, continuous rotation.

Close-up: `shots/qa-v3/logo-closeup.jpg`. Hero: `shots/live-v3/live-desk-01-open.jpg`, `live-phone-01-open.jpg`.

## 3. The navigation

Compact glass pill (max 880 px, radius 30, blur 18), fixed and centred; wordmark left, **Services · Our Work · Company**, "Book a call" right.
- **Integrated dropdown**: one panel that grows out of the pill (height animated, the pill's radius relaxes to 26, opaque white when open); a tile on the left, rows on the right (title + one grey line). Services → the five pillars; Our Work → the five cases and the reel; Company → Meet the team, How it works, FAQ, Contact, The AiPreneurs School (external). No careers or case-study pages: none exist, so none are linked.
- Desktop: hover opens after 70 ms and swaps groups; leaving the pill closes after 160 ms; click toggles; Enter/Space opens, ArrowDown enters the list, ArrowLeft/Right moves between items, Escape closes and returns focus, Tab out closes; scrolling 90 px from where it opened closes it; pointerdown outside closes.
- Phone (< 1024 px): "Menu" opens a full sheet with the three groups as expandable `<details>`, the hero CTA and the city; app and footer inert while open; Escape closes.
- Scheme follows the section under it: paper (white .78, line black .08) on white rooms, night (black .72, line white .12) over the reel, cases and galaxy; the CTA is emerald on paper, white with emerald type on night.

That Works measurements that shaped it (not copied): fixed black pill 680 × 56, radius 99, padding 5/5/5/30; dropdown as a white card attached under the pill, same width, image tile left, rows title 18 / grey 14 right; H1 64 px / .97 weight 400, tracking −.04em, centred; static 128 px logo PNG.

## 4. Palette and gradients (from `src/styles/tokens.css`; nothing invented)

| Token | Value | Use on the white page |
|---|---|---|
| `--bg` / `--paper` | #ffffff | page |
| `--ink` | #0a0a0a | type |
| `--ink-paper-dim` / `--ink-soft` | #5c5a55 | supporting lines (6.9:1) |
| `--surface` / `--surface-2` | #f5f5f3 / #ebebe8 | plates, tiles, hover rows |
| `--line` | rgb(0 0 0 / .1) | hairlines |
| `--brand` / `--band-2` | #007049 | kit green: logo on white, focus |
| `--cta` / `--cta-hover` | #00603c / #007049 | every button (white label, 7.67:1) |
| `--ember-text` | #00603c | green text on white |
| `--band-3` | #004a30 | deep end of the brand gradient; the Ahead field's base |
| `--band-1` / `--metal` | #2bd57e | glow: event colour only, a hairline at a gate's top edge |
| `--band-0` / `--band-4` | #e9f7ee / #0a1f16 | the aurora ramp's ends |
| `--accent-line` | #b7e2c7 | mint labels and hairlines on dark |
| `--shadow-soft` | 0 1px 2px rgb(0 0 0/.04), 0 12px 32px −14px rgb(0 0 0/.18) | cards, the open nav |
| Hero wash | radial 72 % × 58 % at 50 % 42 %: #ffffff → #fbfbfa (45 %) → #f1f1ef | behind the logo |
| Logo gradient | #004a30 → #007049 (50 %) → #05a862 (top) | the 3D mark, the nav tile |
| Gate gradient (Version C) | band-3 → band-2, a 30 % touch of #2bd57e at the top edge | the gates on white |
| Ahead field | base #004a30 with the aurora ramp (band-0 → band-1 → band-2 → band-3 → band-4 → night), night at the top | the closing beat |
| Night rooms | `--bg` #0a0a0a, `--ink` #ffffff, line rgb(255 255 255/.12) | reel, cases, galaxy |

Type: Clash Display (display), Schibsted Grotesk (body); hero h1 `clamp(40px, 5.9vw, 92px)` / .98, tracking −.035em, weight 500.

## 5. Tests (Chrome through Playwright; local dev build and the live link)

| Check | Result |
|---|---|
| Whole page, desk + phone, **live link** | 30 + 29 screens, 0 page errors, 0 console errors, 0 sideways scroll, 0 text under 14 px (`shots/live-v3/`) |
| Whole page, desk + phone, local | same (`shots/walk-v3/`, contact sheets `SHEET-v3-*.jpg`) |
| Reduced motion, desk + phone | 30 + 29 screens, 0 errors / sideways / small text; the still mark, no entry animation (`shots/walk-v3-reduced/`) |
| Loop count, **live link**: rest, 6 fast out-and-back scrolls, 6 hide/show, 4 hide-away-show-back, 12 real tab switches, 6 hide+show pairs with no frame between | 244–248 callbacks/s throughout (first reading higher while the entry plays); page errors none |
| Nav, desktop: hover each group, leave, click toggle, Enter / ArrowDown / Escape (focus back on "Services"), Tab out, scheme over the cases = night | all as designed, `errs: []` (`tools/nav-check.mjs`, `shots/qa-v3/nav-*.jpg`) |
| Nav, phone: Menu opens (aria-expanded, app inert), groups expand, closes | as designed |
| CTAs | hero, nav, offer, sticky bar: the same WhatsApp prefill (`bookAttrs`); `/contact/` 200 on the live link |
| Recordings | `rec/v3/v3-desk.mp4` (hero → pointer on the logo → the whole Version C → the offer, 47 s), `v3-phone.mp4`, `nav-v3-desk.mp4` (hover, click, keyboard, night pill), `nav-v3-phone.mp4` |
| Build | prerendered HTML carries the hero, nav and still; three.js is its own lazy chunk |

Not tested: real iPhones and Android phones, Safari, Firefox, screen readers; a real hidden tab in a real browser (headless Chrome never hides one). WhatsApp: no message sent.

## 6. Limitations and open points

- **Headline**: `lib/content.js` carries "Your next stage of growth, built with AI." The brief's "Helping brands unlock their next stage of growth." is the alternative; one line to swap. Owner's pick.
- **CTA labels**: the hero and the offer say "Book a free 30-minute call", the nav "Book a call", the sticky phone bar and the footer form still "Book a free audit" (`lib/brand.js`). Align once the owner picks one.
- "More sales. Higher profit. Lower costs." stays the Ahead headline with an outcomes line under it; Rohit to confirm it as a promise (R8).
- The nav tiles are built from what exists (green mark, a surface tile, the founder photo); no new photography.
- The three.js chunk is 565 KB raw (about 140 KB compressed), loaded after `load`; on a slow link the still shows until it arrives.
- The Version C recordings of 12 Dec are superseded by `rec/v3/`.
- Not through the site's review loop (critic, fact check, conversion review); not ported into the green site's repo.
- The review page artifact of 11 Dec was not updated; this report and the link are the review package.

## 7. Files

`full-site/preview/src/sections/hero-w/{section.js,section.css,run.js,logo3d.js}` (new), `header/{section.js,section.css}` (rewritten),
`hero-c/{section.js,section.css,run.js}` (white room, beats, offer, no film), `founder/`, `process/`, `faq/`, `read-more/` (paper),
`src/pages/home.js`, `src/lib/{brand,content}.js`, `src/styles/{tokens,base}.css`, `index.html`, `vite.config.js` (ssr noExternal),
`public/img/mark-3d.png` (force-added), root `package.json` (three 0.186.1); tools `logo-still.mjs`, `nav-check.mjs`, `film.mjs` (`v3`, `nav-v3`), `walk.mjs`;
evidence `shots/{live-v3,walk-v3,walk-v3-reduced,qa-v3,live-r3}/`, `rec/v3/`.
