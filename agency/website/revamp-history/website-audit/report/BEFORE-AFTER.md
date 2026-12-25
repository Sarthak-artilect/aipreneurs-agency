# The AiPreneurs — before / after

Before: the rejected "Three Lanes" build (`audit/before/`, Lighthouse `audit/lighthouse/before-home-*.json`, audit `audit/report/SUMMARY.md`).
After: this concept preview, Run B, 2026-10-31 (`audit/after/`, Lighthouse `audit/lighthouse/preview-*.json`).

## Lighthouse (lab, local `vite preview`, Lighthouse 12.8.2, headless Chromium in the cloud container)

| Page | Device | Build | Perf | A11y | Best pr. | SEO* | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|---|---|
| Home | Mobile | Before | 98 | 98 | 100 | 58 | 1.5 s | 2.3 s | 30 ms | 0 |
| Home | Mobile | **After** | **86** | **100** | 100 | 61 | 1.9 s | 3.5 s | 180 ms | 0 |
| Home | Desktop | Before | 100 | 98 | 100 | 58 | 0.3 s | 0.5 s | 0 ms | 0 |
| Home | Desktop | **After** | **97** | **96** | 100 | 61 | 0.4 s | 0.9 s | 10 ms | 0 |
| Contact | Mobile | **After** (new page) | **95** | 100 | 100 | 61 | 1.5 s | 2.7 s | 120 ms | 0.004 |
| Contact | Desktop | **After** (new page) | **100** | 100 | 100 | 61 | 0.4 s | 0.5 s | 0 ms | 0 |

\*SEO is low on both builds only because the preview is `noindex` and has no `robots.txt` by design. Both fixes are in `IMPLEMENTATION.md` §4; nothing else fails.

**Reading it.** The old build was fast because it showed almost nothing: two images, small type on black. The new home carries a full-screen photographic hero, five pillar stills, two videos and a preloader, and still clears the mobile target (performance ≥ 85, accessibility ≥ 95, CLS ≤ 0.1). Two items miss:

| Item | Cause | Fix |
|---|---|---|
| Home mobile LCP 3.5 s (target < 2.5 s) | LCP element is the hero title; render delay 3.0 s is the logo preloader (§4.1) holding the page on a slowed phone. The direction expected this ("if mobile drops under 85, cut the minimum first") | Shorten the phone preloader minimum, or let the title paint under the cover. Check on a real phone and on the live URL |
| Home desktop accessibility 96: `color-contrast` | The Swap dims the four inactive pillars to `#333` / `#595959` / `#30302e` on black, and Lighthouse reads them in that dimmed state | Raise the inactive pillar text to ≥ 3:1 (large) / 4.5:1 (body), or `aria-hidden` the dimmed copies while one pillar is active |

Old build note: its heading-order failure is gone (accessibility 100 on mobile).

## What changed, against the audit (`audit/report/SUMMARY.md`)

| Audit ID | Before | After | Evidence |
|---|---|---|---|
| W-1 Proof empty | 4 dashed "[needs client input]" cards, initials tiles | Four real work plates from the owner's LIVE portfolio: two anonymous ("a D2C brand"), Amazon ads with human approval, AiPreneurs School named and linked. No placeholders in the DOM | `after/home-desktop.png` Work; fact-check pass |
| W-2 No imagery | 2 `<img>`, line art | Day Monument hero (F1 → F2 → F3), five pillar stills, AI reel, galaxy loop, Rohit cut-out (to approve) | `after/home-*.png` |
| W-3 Timid scale | 90 px H1 in 40 % of the width | H1 "Find out where AI fits your brand." full width on first view; section heads 7–11vw | `after/home-desktop.png` top |
| W-4 Dead black space | Narrow islands in 1440 | Sticky, full-bleed stages; each scroll runway carries a moment. (Full-page stills show runways as black; the filmstrips show what a visitor sees) | `after/home-motion-filmstrip.jpg` |
| W-5 Hero is a diagram | Three thin lines | Three Steps: logo-shaped blades push the day to golden hour, ember sunset, then white | filmstrip rows 0–2 |
| W-6 Motion invisible (1.7–3.3 % of pixels) | | Hero 54 % desktop / 93 % phone, reel 95 % / 72 %, band 9 % / 64 %, founder 32 % / 39 %, cases 19 % / 29 % peak pixel change | `audit/motion-parity/home.json` |
| W-7 Five identical blocks | Same layout ×5 | The Swap: one pillar at a time with its own still | `after/home-desktop.png` |
| W-9 One-note palette | Black + green + marigold | Ember: one colour event (the band) plus the CTA; green stays in the logo | |
| W-10 Plain footer | | Glyph-matrix footer of the real mark | `after/*-desktop.png` bottom |

## Screens

| | Before | After |
|---|---|---|
| Home desktop | `audit/before/home-desktop.png` | `audit/after/home-desktop.png` |
| Home phone | `audit/before/home-mobile.png` | `audit/after/home-mobile.png` |
| Home phone, reduced motion | `audit/before/home-mobile-reduced.png` | `audit/after/home-mobile-reduced.png` |
| Contact | (did not exist) | `audit/after/contact-{desktop,mobile,mobile-reduced}.png` |
| Motion, desktop vs phone | `audit/before/home.jpg` | `audit/after/{home,contact}-motion-filmstrip.jpg` |
| Preloader | none | `audit/after/home-preloader-{desktop,phone}.jpg` |

## Gates

| Gate | Home | Contact |
|---|---|---|
| Critic (≥ 32/40, no dimension < 3) | 32/40 after the owner-approved round 3 | 31/40 (stopped at the round cap) |
| Fact-check | pass (3 LOW notes) | pass (1 LOW note) |
| Motion parity | PASS, ratio 0.96 | PASS, ratio 1.26 |
| Overflow at 390 px, page errors | none | none |
