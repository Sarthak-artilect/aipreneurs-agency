# V2 responsive audit (2026-11-14)

Build audited: `preview-v2/` as of `b5ebb6b` (the `/v3/` review link). Nothing was changed for the audit.
Visual report with every frame: https://claude.ai/artifact/MNN1719CntWp74B58MGhTV (private to Sarthak).

Method: 23 screen sizes × 18 resting frames (414 frames). Each frame measured for text cut off by the stage edge, text on text,
text under the top bar or bottom ruler, text over artwork, world-card fit, text under 14 px and sideways scroll; then every
size's contact sheet checked by eye (iPad layouts and big-monitor scaling were caught by eye, not by the measurements).

| Verdict | Sizes |
|---|---|
| Good (10) | 430×932, 390×844, 412×915, 360×800, 344×882 (Fold), 1180×820 (iPad sideways), 1024×768, 1280×1024, 1440×900, 1920×1080 |
| Needs work (11) | 390×664 (iPhone Safari with toolbars), 375×667, 360×640, 744×1133, 820×1180, 1024×1366, 1366×768, 1440×760, 2560×1440, 2560×1080, 3440×1440 |
| Broken (2) | 844×390, 667×375 (phones held sideways) |

Ranked findings (fix numbers used with Sarthak):

1. **Phones held sideways (broken).** Layout is chosen by width only (`isPhone = innerWidth <= 720`, `@media (max-width: 720px)`), so a sideways phone gets the desktop layout at a third of the height: world cards squash into strips, About and Contact cut off, head covers the name. Fix: a short-landscape layout (height ≤ ~500 px) or a "turn your phone upright" card.
2. **About doesn't fit on short phones.** 390×664 / 375×667 / 360×640: "About" slides under the top bar, last fact rows run into or off the bottom. Fix: story first, facts on the next scroll step on short phones.
3. **Build terminal covers the copy on short phones.** Kit and `.sys-copy` placed by % of height meet. Fix: smaller kit, copy lower.
4. **Contact hits Rohit's hair on short laptops** (1440×760, 1366×768): hair and thought icons reach the link pills (up to 32 % of the Instagram pill); hero lid words sit on the ruler labels. The measured end pose in `v2.js` only runs on phones. Fix: use it on laptops too; lift the avatar on short laptops.
5. **Upright tablets get a squeezed desktop layout** (744–1024 wide, portrait): About facts column 1–2 words per line on iPad mini, small world cards, small Contact avatar. Fix: stacked phone layouts on portrait tablets, larger type.
6. **Big monitors: content stops growing** (2560×1440, 2560×1080, 3440×1440): clamp maximums (paragraphs 23 px) leave Beliefs/About small; Worlds shows 3–4 cards at once. Fix: height-based maximums, cards sized by height.
7. **Labels under 14 px**: chips 13 px, `.proj-k` 13.5 px, About `dt` 13 px, sticker 13 px (phones; chips also on iPads and 1024 px laptops). Fix: 14–15 px minimum.
8. **Phones: lid words and end sticker touch the bottom ruler** (5–17 px and 11–24 px). Fix: lift both.

Passed: no sideways scroll on any size, no page errors; Hello, 12+ years, Hype, Invite and Gurgaon clean on all 23 sizes; Vrindavan clean except sideways phones.

The probe script is kept outside the repo (scratchpad `resp_probe.mjs`); it can become an engine tool on request.

## Fixed 2026-11-14: phones and laptops (Sarthak's priority)

Findings 1, 2, 3, 4, 7 and 8 are fixed. 5 (upright tablets) and 6 (big monitors) are not, by choice.

| # | Fix |
|---|---|
| 1 | Phones held sideways (touch, landscape, ≤ 500 px tall) show a "Turn your phone upright" card (`.turn`). Reduced-motion visitors keep the stacked page instead. |
| 2 | About measures itself on phones (`v2.js`): when the story and the facts don't fit between the safe lines together, `#about.split` shows the story, then the facts on the next scroll step in the same place. About holds 0.8 units longer for everyone (TOTAL 36.95 → 37.75). |
| 3 | Build kit at full size on phones (no 0.82 scale, so chips and terminal text stay at 14 px). Where it would meet the paragraph, `v2.js` lifts it over the faded word and fades the "I build" label with the word. |
| 4 | The measured end pose now runs on every screen, using the hair position at the last frame (2 % below the avatar's top once the lid is back at 10°; the old 8.5 % was the resting head). The hero lid words stay above the ruler labels (`.role` top capped by `--safe-b`). The end cursor no longer gets pulled back to the name when someone reaches Contact before the hero intro has finished. |
| 7 | Nothing under 14 px: chips, card labels, About labels, sticker, terminal bar and ruler labels raised. |
| 8 | Phone ruler box is 16 px (ticks and play head only), the sticker sits on `--safe-b`. |

Spacing order (in `v2.css` `:root`): two safe lines (`--safe-t` = top bar + 12 px, about 104 px on a laptop and 60 px on a phone; `--safe-b` = ruler + 12 px, 56 / 44 px) that no reading text crosses, used by Worlds, About, Contact, Gurgaon and the hero lid; three gaps between texts: `--gap-1` 6 px (label → heading), `--gap-2` 10–16 px (heading → the line under it), `--gap-3` 14–24 px (text → next text or buttons), scaled by screen height.

Checks after the fix: re-measured all 10 phone and 6 laptop sizes. No text on text, nothing under the top bar or on the ruler, no cut-off text, smallest text 14 px. Left: on phones 375 px wide or narrower the end sticker overlaps Rohit's hair (its own yellow background keeps it readable), and at 360 × 640 the lid words come within 3 px of the ruler's play-head zone (the ticks stay clear). Motion-parity gate PASS, scroll-perf 60 fps desktop and phone with 0 long tasks, three round trips each on 1440 × 900, 1440 × 760 and 390 × 664 (About two steps forward and back), reduced-motion page with nothing hidden.

## Texture parity (2026-11-14)

Sarthak: on the laptop the chapter colours read as fabric, on the phone as flat fills. Cause: the grain tile (`grain.png`, 160 × 160, at 160 CSS px and 55 % opacity over the whole stage) was switched off at ≤ 720 px in the perf pass `4ad5279`, as a precaution after three blend-mode grain layers (one animated) were replaced by one static tile. Nothing else differs between the two backgrounds: same chapter colours, same header and ruler shading, dust at the same density.

Fix: the same tile, size and opacity on phones, as its own composited layer (`will-change: transform`) so it is rasterised once and only blended per frame. Measured on the 390 × 844 phone profile with the CPU slowed 4×: still 60 fps, p95 16.8 ms, worst frame 17 ms, 0 janky frames, 0 long tasks; GPU time 376 → 515 ms and draw 396 → 622 ms over the 14.8 s scroll. Emulated in desktop Chrome, not on a real phone GPU. Motion-parity gate PASS.

## Thought icons (2026-11-14)

Sarthak: some of the icons that come out of the open head were hidden. Cause: our lid hinges on the right (`LID_HINGE 300 152`) and, open at 78°, stands over the right half of the head; the code and book icons sat there (behind the lid, which is drawn after the thoughts) and the sparkle was half covered. The reference (nesilnoble.com, frames s001–s003) hinges its lid on the left and launches its objects to the other side, fanning out as they rise. Fix: the six icons now stream up and to the left out of the left half of the cavity (head y 38–128, mirror of the reference), all clear of the lid at 1440 × 900, 1440 × 760, 390 × 844 and 390 × 664. On laptops the top three graze the bottom of the name, as the reference's do; on phones they sit under it. At the end the lid closes back to 10° over them, so they now go back in on every screen (before, on tall screens they stayed out at 0.7), and the end pose only has to keep the hair under the contact links. When the links wrap onto two rows (phones), the "Your turn" cursor points at the last link so its tag doesn't sit on a button. Motion-parity gate PASS.
