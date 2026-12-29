# SD-001 result: Sarthak Dhama portfolio, V1 refinement (V1.1 on a review link)

| | |
|---|---|
| Job | `collaboration/jobs/SD-001.md` (Drive file id 1a5kslkjrbRfQ-S2Uz1cQ-vMurdnRPj_1, Drive version 2026-12-29T06:36:31Z) |
| Run | 2026-12-29, Claude Code, on the owner's command ("Run job SD-001"), in `sarthak-dhama-site` (the brand's own folder); SD-002 ran in parallel without shared edits |
| Status | **REVIEW_READY** (placeholders and a records gap listed below) |
| Reviewers | Sarthak; Rohit for the Rohit Khatri AI frame and the film's reels |
| Deployed / sent / spent | **Review link only:** https://sarthak-dhama-v1-review.vercel.app (new private Vercel project `sarthak-dhama-v1-review`, noindex, owner-approved in chat). V1 production https://sarthak-dhama-v1.vercel.app untouched (tag `v1-room-live`). **300 Magnific credits** for the room art (owner-approved: "2 variants, ~300 credits"); one free Freepik photo. Nothing sent, no domain, no production change |

## What the review build has (job §1 to §8)
| § | Delivered |
|---|---|
| 1 Room art | New painting (Nano Banana Pro via Magnific, reference-guided from V1; variant 2 chosen): monitor, laptop and keyboard square to the viewer. Every hotspot box and projective quad re-measured on the new painting (hotspot overlay in the shots) |
| 2 Monitor | A real **Work** dashboard: Overview with brand cards and live captures, Live now, a page per brand (logo, role vs ownership, what, capture, builds) and a page per build. Order as asked: Artilect (real logo), The AiPreneurs (what we do), Green Soul, AiPreneurs School, Rohit Khatri AI (Instagram glyph), Amazon Ads, Shopify theme work, AI tooling. UrbanFiling and Viralfind removed |
| 3 Laptop | Two-pane message thread (starting points + thread), focus on open, keyboard, touch, Esc and tap-outside close |
| 4 TV | Silent 16:9 **"About my work"** film, 64.2 s, 1080 + 720 encodes with poster and chapters: three live-site scroll captures (theaipreneurs.school, artilect-website.vercel.app, the-aipreneurs-green.vercel.app), one tool render, four carousel slides and **five real reels** (animation-repos, ramayana-15-styles, cinematic-skill, mcp-explained, maps-timeline-tutorial). Editable project kept (EDL, cards, rebuild script). No third-party footage or music |
| 5 Wall | Studio website LIVE, AI content production LIVE + "some steps by hand", Green Soul support/cart agents LIVE, per the owner's chat decision "Both LIVE on my word" (see the gap below) |
| 6 Frames | Burj Khalifa photograph (licensed stock, no city named), Rohit Khatri AI page card from real media-kit covers (no numbers), Opus Edge capture, AiPreneurs School capture; the two weak decorative photos are gone |
| 7 PS5 | Original boot sequence on the TV screen (no console maker's assets), Play the film / Back to the room, Esc returns. Optional original jazz loop, **off by default**, visible Music button; a chime on the console |
| 8 Mug | Opens SD-002's **Story Time** player (animatic with a scratch voice, labelled as such); the clean placeholder card remains as the fallback |

## Tests (production build, Playwright, Mac Chrome; details in `sarthak-dhama-site/clients/sarthak-dhama/design/v1-room/SD-001.md`)
1440×900, 390×844 and 320×568: every door opens with its hash; every hash loads fresh and after a hash change; no horizontal overflow; Esc steps back in order; the film plays silently on open with native controls (720 source on phones, no autoplay under reduced motion); PS5 intro, music toggle and Story Time (play, captions, Esc, hash restore) pass; 0 console errors. Screenshots before (V1) and after: `design/v1-room/shots-sd001/` (local, media rule).

## Placeholders, gaps and things not verified
| Item | State |
|---|---|
| **"88 point"** on the Rohit page frame | not found in any record; nothing shown. On file only: "~88K followers before a ban" (operator hearsay) and a Lighthouse 88 → 97 |
| Green Soul agents LIVE | owner's word; the Ringg AI status file is an empty template; no go-live record |
| Artilect studio website LIVE | serves 200 at artilect-website.vercel.app; no custom domain; the site repo's own rule says production needs approval |
| Intake `projects.ts` | still carries the older statuses; the site follows the chat decision. Owner to confirm in writing, then the intake is updated |
| Green Soul and Amazon Ads marks | set in type, marked placeholder (tooltip); official files not in the workspace. A wrong Green Soul file (a theme demo's mark) was caught and removed |
| Instagram | generic glyph; the real page cannot be captured by automation (house rule) |
| Burj Khalifa | licensed Freepik photo, daytime; the dusk ones were Premium (150 credits, above the 100 cap); attribution kept locally |
| Opus Edge in the film | left out: opusedge.in answered HTTP 402 at record time; its caption card is ready |
| WhatsApp number | still missing |
| Not tested | real phones, Safari, Firefox, screen readers |

## Review path
1. Open the review link on a desktop and a phone; click the monitor, laptop, pegboard, frames, console, mug; try the Music button.
2. Decide: promote V1.1 to the production link, or list changes.
3. Confirm the three LIVE statuses in writing; send the official Green Soul and Amazon Ads marks and the WhatsApp number.

## Files
- Site repo `Sarthak-artilect/sarthak-dhama-site` (pushed 2026-12-29): `clients/sarthak-dhama/preview/` (source), `design/v1-room/SD-001.md` (notes, test table), `intake/film/` (EDL, FILM.md), `intake/room-v2/GENERATION.md`, `intake/audio/`, `intake/burj/LICENCE.md`.
- Here: `brands/sarthak-dhama/BRAND.md` (card), synced copies under `brands/sarthak-dhama/`, this file, `SD-002-result.md`.

Not run again unless the owner says so.
