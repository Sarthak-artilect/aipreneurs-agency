# SD-003 result: Sarthak Dhama portfolio, complete visual reconstruction and cinematic experience

| | |
|---|---|
| Job | `collaboration/jobs/SD-003.md` (pasted by the owner into the Claude session on 2026-12-29; no Drive file id) |
| Run | 2026-12-29, Claude Code, in `sarthak-dhama-site` (the brand's own folder); three agents in parallel (room painting, TV film re-cut, Story Time) under one consolidated credit approval |
| Supersedes | **SD-001 and SD-002.** Their conflicting requirements (three-quarter painting, PS5 console, 64 s film, animatic Story Time) are withdrawn; their result files stay as history |
| Status | **REVIEW_READY** (no mandatory visual requirement left open; the optional items are listed below) |
| Reviewers | Sarthak (rubric owner); Rohit for the Rohit Khatri AI frame and the reels in the TV film and the Creative Lab |
| Deployed / sent / spent | **Review link only:** https://sarthak-dhama-v1-review.vercel.app (private Vercel project `sarthak-dhama-v1-review`, `X-Robots-Tag: noindex, nofollow`). **Production untouched:** https://sarthak-dhama-v1.vercel.app. **7,374 Magnific credits** (balance 42,375 → 35,004 + 3 pending; owner-approved cap 8,500: "All three, cap 8,500"). Nothing sent, no domain, no production change |
| Commits | site `Sarthak-artilect/sarthak-dhama-site` **74be17f** (tag `v3-review-sd003`; checkpoint before the job `v1.1-review-sd001` = 213da47) |

## Delivered against the job
| Area | Delivered |
|---|---|
| Room painting | New 5468 × 3072 front-facing painting (Nano Banana Pro through Magnific, present-day character sheet as the only reference): no left wall, TV on the front wall, Sarthak seated in the black/red gaming chair facing the viewer and recognisable from the portrait, monitor + laptop + mug + pegboard + frames + bean bag. A separate 3072 × 5504 phone painting with the same elements. The lower-left frame his head crossed was taken off the wall with a local fill (0 credits): three frames hang on the desktop painting, four on the phone |
| Idle life | Breathing (cut-out of man + chair, both paintings), steam, monitor sheen. Blink not done (eyes-closed frame skipped for budget; crop box recorded for later) |
| Monitor | The Work dashboard (brands, roles, captures, statuses) inside the measured screen quad; UrbanFiling and Viralfind absent |
| Laptop | **Creative Lab**: a console-inspired, original, silent experience that grows out of the laptop; 8 real pieces (5 reels, travel tool, carousel, CAD build) with their sources named; keyboard rail; nothing routed through the TV. Standalone PS5, its hotspot and the chime removed |
| TV | 9.8 s silent idle loop; click → the **re-cut 47.8 s** silent "About my work" film (cold open on motion, three movements, split screen, phone wall, kinetic captions, 0 audio) inside the TV, no conventional chrome, a "Leave" pill; ends → idle resumes |
| Dubai photo | Golden/blue-hour Burj Khalifa, Freepik Premium 22494791 (licence in the brand's intake), no labels, cut to the tall aperture |
| Frames | Every mat aperture flood-measured on the paint; assets cut to aperture shapes; projective mapping; character layer above the frames (`design/sd-003/GEOMETRY.md`) |
| Story Time | **109.1 s silent animated short**, 9 chapters Meerut → present, 21 generated clips (Kling 2.5) from character sheets at three ages, 9 code-set chapter cards, 0 audio streams (ffprobe, both renders). Opened from the mug by an iris match cut; autoplay muted + playsInline; no player UI; end hold then back to the room; reopen restarts; Esc / Leave; reduced motion → Play button + the written story |
| Geometry | `scene.js` rebuilt from scratch for both paintings (desk + phone scenes) |
| Responsive | Tested at 1920 × 1080, 1440 × 900, 1280 × 720, 768, 390, 320; dedicated phone composition below 761 px |
| QA | Doors, TV, Lab, Story (autoplay, currentTime progression, end → room, reopen, Esc), reduced motion, deep links, overflow, console (0 errors), ffprobe, deploy headers: table in `sarthak-dhama-site/clients/sarthak-dhama/design/sd-003/SD-003.md`; screenshots `design/sd-003/shots/` (opening view × 6 sizes, zoomed doors, enlarged character / screens / frames, before/after painting), recordings `design/sd-003/recordings/` (interactions, laptop) |
| Rubric | Self-assessment 90 / 100 (aesthetics 21, front-facing 20, character 17, geometry 14, lighting 9, implementation 9); all mandatory gates pass; the owner's score decides |

## Credits
| Stage | Credits |
|---|---|
| A · character sheet, room rounds, expand/erase, phone painting, Burj stock, two cut-outs | 1,761 |
| B · child + college sheets, 3 motion tests (gate 3/3 ≥ 7) | 945 |
| C · 20 stills + 21 clips, 2 retries | 4,815 |
| Account balance moved | **7,374** (ledgers sum to 7,521; Magnific charged a few items under the simulated cost) |

## Open points (none blocks the review)
| Item | State |
|---|---|
| Blink | eyes-closed frame not produced (≈ 75 credits if wanted) |
| Story Time shots c06-s01, c07-s02 | scored 7/10 by the agent's QA (speech bubbles with illegible glyphs; light motif reads as a glow); retry optional |
| 320 × 568 | the hero copy covers most of the room at that height (CSS tweak if the owner cares) |
| Opus Edge | store answered HTTP 402 at record time; absent from the TV film; its page hangs in a frame on the phone painting only |
| Real devices | iOS Safari / Android Chrome not testable from this machine |
| Records carried from SD-001 | three LIVE statuses on the owner's word; "88 point" unexplained; official Green Soul / Amazon Ads marks and WhatsApp number still missing |

## Review path
1. Open https://sarthak-dhama-v1-review.vercel.app on a desktop (1440+) and a phone; wait for the room, click the TV, the laptop, the mug, the frames, the pegboard, the monitor, Sarthak.
2. Score against the SD-003 rubric; anything under the bar goes back as a new job (or a note here).
3. Say "promote" to replace V1 on production; nothing moves without that word.
