# v4: final hero, navigation and premium visual refinements (2026-12-23, evening)

Owner's brief of 23 Dec evening ("Final Hero, Navigation & Premium Visual Refinements"), a targeted pass on v3.
Same review link, redeployed: **https://the-aipreneurs-v3.vercel.app**. Recoverable: git tag `hero-c-review-4-base`
(v3 as it was before this pass); `hero-c-review-3-base` is v2's code.

## 1. What changed

| § | Ask | Done |
|---|---|---|
| 1 | Opening headline glitch | Found and fixed (§2). Headline is now **We put AI to work for growing brands.** Supporting line unchanged |
| 2 | Glossy text sweep | One pass of light over the supporting line, continuing onto the call line (§3). Reduced motion: none |
| 3 | Hero interaction | Hover (fine pointer) or tap on the mark: its three chevrons switch on in turn, as the gates do in Version C, and the sweep plays again (§4) |
| 4 | Nav dropdowns | Picture tiles removed from all three groups (founder photo too, for consistency); rows in two columns; panel height follows each group |
| 5 | Repeated headline | Version C's opening beat and its scroll share are gone: the stage opens on **Today** right after the hero (section 410vh, was 440vh) |
| 6 | Messaging | Today + "Orders, replies and store updates are still manual." · Build **Ecommerce built for higher conversions.** · Automate unchanged · Converse **Better conversations. More opportunities to convert.** · Ahead unchanged (Build's and Converse's supporting lines were dropped on the owner's second look, §6) |
| 7 | Background progression | **White** (hero, Today) → **black** from the moment Build begins (p .19 to .27 of the story) → the **existing green gradient** at Ahead; symmetric on the way back up |
| 8 | Sequence | hero → Today (white) → Build / Automate / Converse (black) → Ahead (green) → offer → team → Five ways → the rest. No film, no repeated intro |
| 9 | Everything else | untouched |

## 2. The headline glitch

The title used the site's `lineRise` (SplitText line masks, each line rising from below). With Clash Display at
line-height .98 the mask box is shorter than the glyphs, so during the rise the viewer saw half-letters cut flat at the
mask edge (captured at 0.7 s: `tools/tmp` frames, now removed), and descenders could be clipped at rest. Fix: the title
arrives as one piece (opacity + 22 px rise, 1.15 s, expo.out), no masks. Verified frame by frame at 0.3 to 4.6 s.

## 3. The sweep (thatworks.agency, inspected)

Measured on their credibility line: `background-clip: text`, gradient `rgba(0,0,0,.7) 0–42 %, rgba(255,255,255,.75) 50 %,
rgba(0,0,0,.7) 58–100 %`, `background-size 300% 100%`, `background-position 100% → 0%`, 2.5 s linear, repeating.
Ours (`hero-w/section.css .hw__gloss`): the same mechanism, our ink (`--ink-paper-dim` #5c5a55) with a band of lighter
grey (#c4c4bf, never white, so the words never vanish), 100° so the band leans like the mark, eased
(`cubic-bezier(.5,0,.25,1)`), **one pass** 1.25 s after the entry starts: the supporting line over 2.1 s, the call line
("Free 30-minute call for your next step. Opens WhatsApp.") starting .95 s later over 1.9 s, so the light hands from
one to the other. It plays again only when the mark is woken, at most every 4 s. No repeat loop. Reduced motion: off.
Browsers without `background-clip: text` get the plain ink.

## 4. The mark, woken

`logo3d.js`: the mark is now three meshes (one per chevron, same geometry and gradient). `wake()` runs the switch-on the
gates use in Version C: chevron by chevron, .16 s apart, each over .9 s (the gates' switch time), a lift of its own green
(emissive #05a862, peak .42) and an 11-unit step toward the viewer, then rest. A wake while one is playing is ignored.
Triggers: `pointerenter` on the mark with a mouse, `pointerdown` on touch. The lean toward the pointer stays. Rest pose,
colours, material and the PNG still are unchanged (the still is the rest pose).

## 5. Tests (Chrome through Playwright)

| Check | Result |
|---|---|
| Headline frames 0.3–4.6 s after load | whole glyphs at every frame; `is-glossing` set; no page errors |
| Wake frames after hover | chevrons light in turn, back to rest |
| Whole page desk + phone (local) | 30 + 29 screens, 0 errors / sideways / text < 14 px (`shots/walk-v4/`) |
| Reduced motion desk + phone | same, no sweep, still mark (`shots/walk-v4-reduced/`) |
| Loop count: rest, scroll-outs, hide/show, 12 real tab switches, hide+show pairs | 244–248 callbacks/s steady, no page errors |
| Nav desk hover / click / keyboard / Tab-out; panel heights 247 / 227 / 208; night over cases; phone sheet | all pass, `errs: []` (`shots/qa-v4/`) |
| Hero stops desk (Today white, Build/Automate/Converse black, Ahead green, mark) | `shots/qa-v4/v4-desk-0*.jpg` |
| Live link after redeploy | see the row added below once run |
| Recordings | `rec/v4/gloss-v4-desk.mp4` (entry + sweep), `logo-v4-desk.mp4` (wake), `nav-v3-desk.mp4` + `-phone` (simplified dropdowns), `v4-desk.mp4` + `v4-phone.mp4` (white → black → green into the offer) |

Pre-existing, not from this pass: four GSAP "target not found" console warnings from `sections/cases/section.js`
(plates without `.m-step` nodes), there since 11 Dec; harmless.

## 6. Owner's second look (same evening), done and redeployed

| Note | Change |
|---|---|
| The "Scroll" cursor disc shows on section 2 but not on the hero | The hero (`hero-w`) is now a `data-cursor="Scroll"` zone: disc on the white hero, steps aside over the two buttons, paper ink |
| Build and Converse carry too much text; check hierarchy and spacing | Their supporting lines are gone: kicker + headline only. Today and Ahead keep their one line. Hierarchy per beat: 14 px mono kicker → display headline → (one body line where kept) |
| "I never asked you to change the background for How it works; it should be black as before" | `sections/process` restored from tag `hero-c-review-3-base` (night scheme, its own styles); the header turns dark over it as before |
| "Rohit Khatri is not meet the team, meet the founder" | Founder eyebrow, the Company dropdown row ("Meet the founder", "Rohit Khatri, who you work with.") and the phone sheet say **Meet the founder** |
| "Keep FAQ and Read More black like before" | `sections/faq` and `sections/read-more` restored from the same tag (night scheme). After the hero the page runs offer (white) → founder, services (white) → How it works, reel, work, FAQ, read-more, galaxy, three-to-send (black), as before v4 |
| "On the first scroll there should be an animation: first Today, then the order line, then the arrow of the logo, then the headline, all in one or two seconds" | First build (rejected the same night, "does not make any good sense"): a 1.7 s sequential reveal of tag, line, gate, headline. Replaced by **the rush**, after a ChatGPT consultation (`gpt/imports/brief-today-workload-compression-20261223.md`, owner-approved with one change): the Today composition is complete and still as the stage comes up; the first time the stage is 70 % on screen (the change: the brief said at progress .07) the orders pour in from the left, fast, and pile up behind the gate still run by hand, the one nearest the gate first (.1–.55 s), the ones behind it later (to .9 s), so the queue closes up in front of the visitor. Work already through the gate only fades up. It is a draw-time offset from each parcel's true position (`hero-c/run.js`, the parcel loop) that decays to zero: the simulation, camera and clocks never change, so the hand-over has no seam; a fast scroll toward Build resolves it early (p .14–.20); a page opened part-way in, or with reduced motion, shows the queue as it is. Nothing else moves |
| "Ecommerce built for high conversion should be stores and websites built for high conversion" | Build's headline is **Stores and websites built for high conversion.** |

Checked: disc states over the hero (blank, the mark, the button → aside), hero stops desk, nav check, whole page desk + phone after the process restore, live HTML. The rush: 10 fps frames from the recordings desk and phone (`shots/arrival/sheet-desk.png`, `sheet-phone.png`; `rec/v5/rush-v5-{desk,phone}.mp4`: slow scroll in, back out and in again with no second rush, a fresh page and a fast scroll to Build), `tools/arrival.mjs` desk + phone no console errors, whole page desk 30 + phone 29 0 errors, loops 244–248/s through 12 tab switches, live walk and live chunk after the redeploy.

## 7. Limitations

- The call line now reads "Free 30-minute call for your next step. Opens WhatsApp." in the hero; the offer section and the sticky bar keep "Free · 30 min · opens WhatsApp" and "Book a free audit" (one label still to pick, as before).
- Wake on phones needs a tap on the mark; nothing announces it (the mark is decorative).
- Not tested on real phones, Safari, Firefox, screen readers.
