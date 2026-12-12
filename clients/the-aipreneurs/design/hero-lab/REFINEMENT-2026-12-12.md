# Version C, pass 3: brand colours, the green opening, the hero's words, the page after the hero (2026-12-12)

Owner's brief of 12 Dec ("Brand Consistency, Hero Messaging & Homepage Refinement"), on the v2 review copy. Not a redesign:
Version C's mechanics, parcels, gates, logo lock and the tower film are as they were. Recoverable: git tag `hero-c-review-2`
(the code behind the v2 link as it was on the morning of 12 Dec) and `hero-c-review-1` (the 11 Dec link).

Review link (same project, redeployed): https://the-aipreneurs-hero-c-v2.vercel.app · v1 and production untouched.

## 1. Brand colours and the logo

The hero used the School "glow" green (#2bd57e, the kit's event colour for under 10 % of a screen) for everything that was
on: gate fills, the running line, halos, the dot, the button, the locked mark. The brand's own treatment, from
`src/styles/tokens.css` and the live pages:

| Token | Value | Where the brand uses it | Now used in the hero for |
|---|---|---|---|
| `--brand` / `--band-2` | #007049 | logo on white, the green cover, chevron blades, the matrix nodes | gate body on white; the gradient's middle |
| `--band-3` | #004a30 | the brand gradient's deep end (contact hero, blades) | the gradient's foot; the Ahead field (was #003e28) |
| `--cta` | #00603c | every "Book a free audit" button, white label | the hero button (was glow green with black type) |
| `--accent-line` (mint) | #b7e2c7 | labels and hairlines on dark | labels on black and on the field (unchanged) |
| hero-d's logo green on black | #05a862 | the 3D logo's face as it landed on the live site | gate top on black; the running line and dot on black |
| `--metal` (glow) | #2bd57e | event colour only | a 30 % touch at the very top edge of a gate on white, nothing else |

- **Gates and the mark**: filled with the brand gradient (deep at the foot, kit green through the body, a touch of light at
  the top), not a flat neon. On the green field the whole mark turns **white**: white on brand green is the brand's own
  logo treatment (the cover, the header on green), so the opening and the closing of the hero now share one palette.
- **Halos**: the resting glow is .05 on black (was .11), gone on white and on the field; the switch-on flash is .14 (was .30).
- **Button**: the site's CTA (emerald, white label) in the black and the white room, the same as the header's; white with
  emerald type on the green field and on the film's end (the on-dark variant). The kicker's dot follows the room's brand.
- **Turn to green**: shorter (p .79 to .865, words flip at .83 to .855), so the dark-words-on-mid-green moment is gone.
- Background treatment kept: black, white, green, same timing, same vignette.

Before/after: `shots/after-r2/PAIRS-colour-desk.jpg`, `PAIRS-colour-phone.jpg` (before = the v2 link as it was on 12 Dec morning).

## 2. The green opening, restored

The live site's opening (sections/hero-d: brand green, white wordmark, then the headline one line at a time on a clock,
then the cover rises off the top) is back in front of the stage, with hero-d's own numbers: lines at .9, 1.5 and 2.1 s,
held to 3.6 s, lines out .3 s, the green rises .45 to 1.25 s. Any wheel, touch, key, pointer or scroll hurries it (1.6x,
all lines at once): a visitor who moves is on the page within about a second. No cover with reduced motion, without
script, or when the page opens part-way down. The site header fades in as the cover leaves, as before. The stage's own
words wait under the cover and come in as the green lifts. Not restored: the flying mark that grew into the 3D logo (there
is no 3D logo in Version C). One page h1 (the cover's headline is decorative).
Measured (Chrome, desktop and phone): lines 1/3/3 at 1.2/2.4/3.3 s, rising at 4.1 s, gone by 5.3 s; hurried by a wheel tick
at .6 s, gone by 1.6 s. The hero's own loop runs under it from the start; the loop count is steady after it (see §6).

**Slow connections.** The first live check ran on a congested link (the page's CSS and script took 5 to 7 s to arrive) and
showed what hero-d always had: a blank green screen until the script and the fonts were in. Fixed so it cannot happen:
the wordmark and the three lines now play from CSS on the page's own clock as soon as the stylesheet paints (the same
timings), the script joins that clock wherever it arrives (mid-way it continues, after the hold it rises at once, after
the 7 s CSS failsafe it never brings the cover back), and fonts are waited for .6 s at most. Measured on a simulated
50 KB/s link: the wordmark is on screen as soon as the CSS is, the lines follow, the failsafe clears the cover at about
10 s, the script (arriving at about 17 s) docks it without a replay. `tools/cover-check.mjs` (`SLOW=1`), `tools/timing-check.mjs`,
`tools/resource-timing.mjs`.

## 3. The hero's words, final, in order

| Beat | Kicker | Headline | Line under it |
|---|---|---|---|
| Opening (cover, then stage) | AI services agency for D2C brands | **We put AI to work for growing brands.** | We build your store, automate the manual work and answer your customers. |
| Today | Today | **Your business is growing. Your workload is growing with it.** | Manual processes, missed sales opportunities and repetitive customer queries limit how efficiently you can scale. |
| Next · 01 Build | 01 Build | **Stores and websites that work for your brand.** | Conversion-focused ecommerce experiences designed around your products and customers. |
| Next · 02 Automate | 02 Automate | **Less manual work. More time to grow.** | We automate repetitive tasks and everyday business operations. |
| Next · 03 Converse | 03 Converse | **Every customer conversation matters.** | AI-powered assistance across WhatsApp, chat and phone, with a human when one is needed. |
| Ahead | Ahead | **More sales. Higher profit. Lower costs.** | A more connected, efficient business, built to scale. |
| Closing (film) | Free AI growth audit | **Stay three steps ahead.** | (the offer line above the film: "A free 30-minute call. You leave with your first three steps.") |

Edits to the brief's draft: the Today line says "limit how efficiently you can scale" (shorter than "can limit how efficiently
your business scales"); Converse keeps "with a human when one is needed" (the FAQ promises it). No statistics, no guarantees.
"More sales. Higher profit. Lower costs." is the owner's headline: an outcome statement, not a number; **Rohit to confirm**
he is comfortable with it as a promise.

## 4. Removed and restored on the home page

| | What | Why |
|---|---|---|
| Removed | The sunset story (sections/statement): "You've seen the AI hype, and what it can do." / "But your team still isn't using it." / "Talk to us. We train your team, or build the workflows for them." + the Rohit moment inside it + "Stay three steps ahead." payoff + the School line | the hero now says all of it; the founder section carries Rohit |
| Kept | The offer line + the tower film with "Stay three steps ahead." and its button | the brief's closing; it is the hero's last word and the bridge to Rohit |
| Restored | The green opening cover | §2 |
| Order now | cover → hero (Today, Build, Automate, Converse, Ahead, the mark) → offer → film → **Rohit Khatri** → pillars → process → reel → cases → FAQ → read more → galaxy → form → footer | |

The seam film → founder: the film ends full-screen black, the founder's black lid rises off its paper (its existing dome),
so the hand-over is black to black, then paper. On phones the lid is shorter now (.6 × section + 10svh, was 1.1 × + 22svh):
there was a near-empty white screen between the film and the portrait. The sticky chapter meter's "Today" chapter starts at
the founder (it started at the statement). The statement module stays in the repo; the contact page is untouched.

## 5. Type, spacing, aesthetics

Checked again on the whole-page walks (29 screens desktop, 29 phone, plus laptop / small / tablet / wide for the hero): the
11 Dec rhythm tokens hold; nothing added. Changes in this pass are the ones above (no halo on white, one button system, the
white mark, the founder's phone lid) and the shorter turn to green. Open on the sections below the hero: nothing found that
needs a change in this pass.

## 6. Tests (Chrome through Playwright, local build and the live link)

| Check | Result |
|---|---|
| Loop count at rest, after 6 fast out-and-back scrolls, 6 hide/show, 4 hide-away-show-back, 12 tab switches, 6 hide+show pairs with no frame between | 304–309 callbacks/s throughout (the first reading is higher while the cover's own loop runs; it stops when the cover docks) |
| Whole page, desk + phone | 0 page errors, 0 console errors, 0 sideways scroll, 0 text under 14 px |
| Hero at 1280 × 620, 320 × 568, 834 × 1112, 1920 × 1080 | 0 errors / sideways / small text |
| Reduced motion, desk + phone | 29 screens each, 0 errors / sideways / small text; no cover, flat hero on the green field |
| Cover: clock and hurried, desk + phone; simulated 50 KB/s link | as §2; 0 errors; one h1; no blank screen, no replay |
| Scroll cursor disc over the hero (black, white, green), aside over the button | as before |
| Seam film → founder, desk + phone | `shots/qa-r2/seam-*.jpg` |
| Recordings | `rec/full-r2-desk.mp4`, `rec/full-r2-phone.mp4` (cover → hero → offer → film → founder) |
| CTA | `/contact/` 200 on the live link; the hero button is the same `bookAttrs('hero')` link as before |

On the live link today: the loop test passed (304–309/s after 12 tab switches and 6 hide+show pairs), the HTML is the new
build (cover in, statement out), `/contact/` 200. The whole-page walk on the live link **did not finish**: this machine's
connection to Vercel in Chrome was slow all afternoon (HTML 1.5 to 4.6 s, CSS and scripts 5 to 7 s, while curl fetched
each file in .27 s), and the walk timed out twice, even with a 120 s navigation timeout. The same build passed the walk
locally; rerun `tools/walk.mjs … https://the-aipreneurs-hero-c-v2.vercel.app/ desk,phone` on a normal connection.

Not tested: real phones, Safari, Firefox, screen readers; a real hidden tab in a real browser (headless Chrome never hides one).

## 7. Needs approval or a decision

- **Rohit**: the whole pass (D3), the Ahead headline as a promise, the white mark on green as the closing.
- The cover plays on every visit (as hero-d did on the live site); a one-per-30-days skip, as the old preloader had, is one line if wanted.
- The sticky meter's "Today" at the founder: fine, or drop the chapter there.
- Port into the green site's repo after approval; the review loop (critic, fact check, conversion) on the full-site copy still has not run.

## 8. Evening, owner's two asks: no opening cover; the sunset gradient on the Ahead field

- **The green opening cover is off again** (owner, 12 Dec evening). The page opens on the stage (Today, black) with the
  header in place, as the morning's v2 did. The cover's markup, styles and script are removed from hero-c; the live site's
  hero-d still has its own. `tools/cover-check.mjs` now only confirms there is none (cover: none, header visible at once).
- **The sunset gradient** that the removed statement section used ("You've seen the AI hype…", the School aurora ramp:
  band-0 → band-1 → band-2 → band-3 → band-4 → night) is now the Ahead field of the hero, turned so night is at the top
  under the words and the glow rises from under the line; the pale end stays below the screen. It fades in with the field
  (`--c-ahead`), over the flat band-3 that stays as the base colour, so the words, the white mark and the button keep their
  contrast. The gate's base fill fades with it so no flat patch shows on the gradient. §1's colour table otherwise holds.
- Checked locally: hero stages desk + phone (0 errors / sideways / small text), whole page desk + phone, loop count;
  redeployed to the v2 link. Shots `shots/after-r3/`.
