# Version C: refinement and homepage polish, 2026-12-11 (evening)

Owner's brief: keep the Version C concept, fix the hero animation that runs too fast after a while, lighten the TODAY / NEXT / AHEAD background type, turn the stage white from Next until the green of Ahead, and give the whole homepage one spacing and type system. No redesign, no new concepts.

| | |
|---|---|
| **New review link** | https://the-aipreneurs-hero-c-v2.vercel.app (noindex, Vercel project `the-aipreneurs-hero-c-v2`, team Articlect) |
| **Previous link, untouched** | https://the-aipreneurs-hero-c.vercel.app (as Rohit saw it on 11 Dec) · code at git tag `hero-c-review-1` |
| **Production site** | unchanged (`the-aipreneurs-green`, its folder not touched) |
| **Source** | `full-site/preview/src/sections/hero-c/{run.js,section.css}`, `src/styles/{tokens,type}.css`, section CSS of pillars, process, cases, faq, read-more, galaxy |
| **Rebuild and ship** | `sh tools/stage-final.sh the-aipreneurs-hero-c-v2` then `vercel deploy --prod --yes --scope articlect --cwd deploy/the-aipreneurs-hero-c-v2` |

## 1. The animation glitch: what it was and what was done

**Symptom.** After the page had been open for a while (in practice: after leaving the tab and coming back, or after scrolling fast out of the hero and back) the parcels, the dashed line and the camera ran two or three times too fast and the scroll felt jumpy.

**Root cause** (`hero-c/run.js`, the scene loop). The loop was a `requestAnimationFrame` chain guarded by a `running` flag. Two places flipped the flag and re-queued a frame: the IntersectionObserver on the stage (off screen → stop, on screen → start) and `visibilitychange` (hidden → stop, visible → start). Neither cancelled the frame that was already queued when the pause began. While a tab is hidden the browser runs no frames at all, so "hidden" and "visible" arrive with no frame between them: the old frame was still queued, the handler queued a new one, and from then on both ran, each stepping the clock (`step(dt)`), the switches and the smoothing. Every return added another loop. The same race existed for a fast scroll out and back within one frame.

Checked, not guessed: `tools/loops.mjs` counts frame callbacks a second. Old build, 6 hide/show pairs with no frame between: **309 → 675 callbacks/s** (two extra loops per three pairs). New build, same test: **304 → 304**. Same on the live v2 URL.

**Fix.**
- One owner for the loop: `start()` / `stop()`; both cancel the queued frame (`cancelAnimationFrame`), `start()` is a no-op while running. The observer uses the newest entry of a batch (`e[e.length - 1]`), so an out-and-back inside one frame cannot leave the loop stopped or doubled.
- `visibilitychange` restarts only if the stage is in view; `pageshow` (back/forward cache) re-measures and restarts.
- Frame time is clamped to 0 … 50 ms, and the first frame after a start measures from a fresh timestamp, so no catch-up jump after a pause.
- The film loop after the offer (hero-d's) now pauses on a hidden tab and no longer fights the hero for the header colour (it owns the header only from the offer down).

Not the cause, checked and left alone: delta-time maths (already capped), scroll sync (a passive listener setting a target the loop eases to), the smoothing constants, Lenis/GSAP ticker (lag smoothing already off).

## 2. The watermark (TODAY / NEXT / AHEAD)

- Stroke 1 px at 13 % white → 1 px at **8 % of the current ink** (white on black and green, black on white), so it is a texture behind the scene, not a second headline.
- Size `clamp(150px, 31vw, 520px)` → `clamp(140px, 27vw, 440px)`; phones `clamp(120px, 34vw, 220px)` and 1svh lower, so it sits under the gates rather than behind the copy.
- Same travel with scroll, same chapter changes.

## 3. The room: black → white → green

| Scroll share | Room | What changes |
|---|---|---|
| 0 … .19 | **Black** (Today) | as before |
| .19 … .27 | black → **white** | as the first gate switches on (Build), the whole stage turns white: background, vignette (fades out), headline and copy to ink, kicker and chapter tag to emerald, scroll hint, button hairline, canvas: track line, parcels (pale card, mint once stamped, emerald stamps), gate outline, labels, glow (dimmer on white) |
| .27 … .79 | **White** (Build, Automate, Converse) | the site header reads "paper" (green logo, dark nav) |
| .79 … .89 | white → **green** (Ahead) | the existing deep-green field, the gates close into the mark, the pass of light, the lock: unchanged. Words flip to white at .86 … .89, once the field is dark enough to carry them; header back to night |

Implementation: the loop writes five custom properties on `#hero` (`--c-bg`, `--c-ink`, `--c-brand`, `--c-vig`, `--c-paper`) only when they change; every colour in the hero CSS is written against them (`color-mix` for the alphas), and the canvas reads one `tone(night, paper, ahead)` helper. Reduced motion still shows the single finished (green) frame.

## 4. Homepage spacing, type and hierarchy

- Three rhythm tokens in `tokens.css`: `--section-y: clamp(84px, 12.5vw, 192px)`, `--head-gap: clamp(44px, 6vw, 96px)` (head → body), `--card-pad: clamp(20px, 2.4vw, 36px)`. Pillars, process, cases, FAQ and read-more heads now use `--head-gap` (they had `--s-8`, `--s-9` and `--s-7` between them); read-more takes the section distance top and bottom; cases keep their 12svh top but never under 96 px.
- Heading scale: `--fs-h2` 7.5vw → 6.4vw (cap 136 → 112 px), `--fs-h1` 11vw → 9vw (cap 200 → 156 px); display line-height .9/.88 → .94/.9. The hero stays the loudest voice; "Already running." and "Bring your brand." stop competing with it.
- Section heads: gap between tag, title and sub `--s-4` → `--s-5`; on phones `--s-4`.
- Process: ghost stage numbers 22vw at 8 % → 18vw at 6 % (less competition with the cards), cards on `--card-pad`.
- FAQ: rows 64 → 72 px tall, question line-height 1.25, title-to-list gap on `--head-gap`.
- Galaxy (closing call): stack gap `--s-5` → `--s-6`.
- Phone pillars cards: inner padding `--s-4` → `--s-5`, stack gap `--s-2` → `--s-3`, list gaps 4/14 → 6/16 px.
- Hero copy: sub line-height 1.4 → 1.45, block gap and top offset a touch more air, foot 12 → 14 px off the bottom.

Left alone on purpose (the brief): the headline, the Version C mechanics, parcels, the manual-to-on story, the service copy, the Ahead ending and logo, the offer and tower film, the statement, founder and cases content, the footer.

## 5. Tests

| Check | Result |
|---|---|
| Loop test (`tools/loops.mjs`): fast scroll out/back ×6, hide/show ×6, both ×4, hide+show with no frame between ×6 | old build 309 → 675 callbacks/s; **new build and live v2: steady 304 … 309**, no page errors |
| Whole-page walk (`tools/walk.mjs`), desktop 1440 × 900 and phone 390 × 844, 33 screens each, local and live | 0 page errors, 0 console errors, 0 sideways scroll, 0 visible text under 14 px |
| Hero stops at laptop 1280 × 620, small phone 320 × 568, tablet 834 × 1112, wide 1920 × 1080 | 0 errors, 0 sideways, 0 small text; button on screen at every stop |
| Reduced motion, desktop and phone | flat layout, finished green frame, no loop |
| Free-audit button | same `wa.me` prefill as before, on screen at every hero stop at every size |
| Performance | one loop (the hero), one loop (the film), nothing new per frame; variables written only on change |

Sheets: `shots/before/SHEET-before-*.jpg`, `shots/after/SHEET-after-*.jpg`, `shots/after/PAIRS-desk.jpg`, `PAIRS-phone.jpg`, `shots/qa/SHEET-qa.jpg` (four more sizes), `SHEET-reduced.jpg`, `shots/live/` (the v2 URL). Recordings: `rec/full-desk.mp4`, `rec/full-phone.mp4` (the whole hero scroll into the offer, about 40 s each).

## 6. Open and not done

- **Rohit's approval** is still the gate; this pass does not change D3.
- The white-to-green turn has a brief crossfade moment (p ≈ .85 … .87) where the words are dark on a mid green before they go white. It lasts a few per cent of the scroll; if it bothers Rohit the ink can flip earlier at the cost of a moment of white on light green.
- The real hidden-tab case could not be reproduced in headless Chrome (it never hides a tab); the bug was reproduced by firing hide and show with no frame between, which is exactly what a hidden tab produces. Worth one look in a real browser: open the v2 link, switch tabs for a while, come back.
- Chrome only, emulated sizes. Not on real iPhones or Android phones, Safari, Firefox or a screen reader.
- The full-site copy is still not through the site's review loop (critic, fact check, conversion review) and is not the production build.
- The film section still says "Stay three steps ahead." (unchanged, flagged before).

## 7. Follow-up, 12 Dec: the scroll cursor over the hero

Owner report: the desktop "Scroll" cursor disc showed on the sections below but not over the hero. Cause: the disc (`src/lib/cursor.js`) only appears inside an element with `data-cursor`; the old hero-d root carried `data-cursor="Scroll"`, the new hero-c section did not (only its film section did). Fix in `hero-c/section.js`: the `#hero` section now carries `data-cursor="Scroll"`. In `run.js` the hero's `data-scheme` follows the room (night on black and green, paper on white), so the disc's ink follows the room too. Over the CTA button the disc steps aside as everywhere else. Checked local and on the live v2 URL with `tools/cursor-check.mjs` (desktop 1440 × 900, Chrome): disc visible with "Scroll" at the top (white ink), on the white stage (black ink) and on the green (white ink); shrinks over the button; 0 errors. Shots `shots/qa/cursor-hero-*.jpg`, `shots/live/cursor-hero-*.jpg`.
