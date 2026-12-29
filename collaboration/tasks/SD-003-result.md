# SD-003 result: Sarthak Dhama portfolio, complete visual reconstruction and cinematic experience (reworked, round 5: lights, frames, TV, Story Time; round 6: PS5, gaming sequence, copy, Rohit photo, jazz, discovery hints)

| | |
|---|---|
| Job | `collaboration/jobs/SD-003.md` (pasted by the owner into the Claude session on 2026-12-29; no Drive file id), then the owner's rework order "SD-003 — CRITICAL VISUAL FAILURE / IMMEDIATE REWORK" the same evening, then the consolidated order "SD-003 — FINAL PORTFOLIO REFINEMENT, STORYTELLING & INTERACTIVE LIGHTING" the same night (both pasted; appended to the job copy as addenda) |
| Run | 2026-12-29, Claude Code, in `sarthak-dhama-site` (the brand's own folder); first delivery with three agents under one consolidated credit approval, then the rework in four rounds, each checked by an independent reviewer agent on the deployed site |
| Supersedes | **SD-001 and SD-002.** Their result files stay as history |
| Status | **REVIEW_READY (round 6)** — the round-6 order ("final experience polish & PlayStation integration") is implemented and deployed on the review link; Gate C 27/27 + the 34-check round-6 gate on desktop and phone in fresh contexts; independent review pass 7 verdict "Yes", its four findings fixed and redeployed; Story Time still open until the subtitle track lands; production untouched; **the owner says "promote"** or lists changes. Earlier: **REVIEW_READY (round 5c)** — the consolidated order is implemented and deployed on the review link; Gate C passed in fresh contexts on desktop and phone; independent review pass 5 found two defects, both fixed and redeployed the same night; pass 6 confirmed every fix (verdict **Yes**) and found one keyboard-only issue, fixed and redeployed (script `home-hi_B0XjS.js`). **Story Time stays open** until ChatGPT's subtitle track is integrated and validated (the owner's own rule) |
| Reviewers | Sarthak (rubric owner); Rohit for the Rohit Khatri AI frame and the reels in the TV film and the Creative Lab |
| Deployed / sent / spent | **Review link only:** https://sarthak-dhama-v1-review.vercel.app (private Vercel project `sarthak-dhama-v1-review`, `X-Robots-Tag: noindex, nofollow`; round 6 = script `assets/home-DHieHi02.js`; round 5 was `assets/home-BwtdtyR-.js`). **Production untouched:** https://sarthak-dhama-v1.vercel.app. **8,019 Magnific credits over the job (645 in round 6: four stills 100, PS5 edits 225, music 320); before round 6: 7,374 credits** in the first delivery (cap 8,500, owner-approved); **0 credits in the rework and 0 in round 5**. One private Drive folder created for the subtitle consultation: https://drive.google.com/drive/folders/1v2LAO1-LthXKf3FRecGAV7pcgMouS33m (inside "Workflow Jobs (private)", readable by the two owner accounts only). Nothing sent, no domain, no production change |
| Commits | site `Sarthak-artilect/sarthak-dhama-site`: first delivery **74be17f** (tag `v3-review-sd003`), rework **68f9336** (tag `v3-review-sd003-rework`), round 5 **e42e1da** (tag `v3-review-sd003-round5`), round 5b after review pass 5 **7b9d570** (tag `v3-review-sd003-round5b`), round 6 **efe4790** (tag `v3-review-sd003-round6`; checkpoint `sd003-round6-base` = 0e1198b), round 5c after review pass 6 **b6267d5** (tag `v3-review-sd003-round5c`); checkpoint before the job `v1.1-review-sd001` = 213da47 |

## Round 6 · "Final experience polish & PlayStation integration" (owner's order of 2026-12-30; 645 credits)
Checkpoint tag `sd003-round6-base` (= 0e1198b). Deployed to the review link only as `assets/home-DHieHi02.js` (Vercel `dpl_FDS2SN8rxQZYUa6ZAd5ThHsa4pdB`). Full record: `sarthak-dhama-site/clients/sarthak-dhama/design/sd-003/SD-003.md` §13.

| Owner's section | Delivered |
|---|---|
| §2–3 **PS5, artwork preserved** | A PS5 with a DualSense inpainted into the round-5 masters under a protected mask (desktop: on the sideboard under the TV; phone: on a small new shelf under the switch); every pixel outside the mask byte-identical to the masters, the served webps differ only in the console region. New versioned folder `img/room-v4/`; no existing coordinate changed; one `ps5` door added (frames the TV) |
| §2 **both lighting states** | Night pictures re-derived from the new masters with the unchanged light map; alignment peak at zero shift in every view including the console close-up; recordings of repeated switching |
| §4 **TV + console** | Ambient canvas at rest; TV or PS5 click → camera on the TV → a drawn console boot (2.3 s, nothing borrowed) → a silent 14.7 s original Vice-City-flavoured sequence from four generated stills inside the exact screen, no controls, autoplay; end → ambient settle with the camera on the TV → room after 20 s or on Escape/Back; lights toggle during playback; no trailer footage, no logos, no playable UI |
| §5–7 **copy** | Production commentary removed from every visitor-facing view (stock/capture/not-a-trip/latest build/screenshot lines, "captures are captures", "real covers"); bare domains as shot labels; honest status lines kept. Dubai: "The next chapter." / "A place I'm working towards." Agency: logo + preview kept, "The agency I build with Rohit Khatri. In build.", the named services, link |
| §8 **Rohit photograph** | **No file named "Rohit latest" exists in ~/Downloads**; the owner-provided `Rohit DP.jpg` (1080², 2026-12-30 00:38) was used in every occurrence (frame, card, gallery, project page, board thumbnail, desktop, both composites re-rendered with a clean header); old files removed (404); title "AI Content Production System" and the ordered description; Rohit still unnamed in Story Time. Swap in minutes if another file was meant |
| §9 **jazz** | New 73.85 s seamless loop (Google Lyria 3 Pro via Magnific, 2 candidates, 320 credits; Rhodes, upright bass, brushed drums, soft sax; −20 LUFS); engine rewritten (Web Audio gapless loop, fades, off by default, starts only from the Music button, survives camera moves and light changes, remembered for the session, paused in Story Time, nothing stacked with the silent TV). **Licence: the tool states none; owner to confirm under the Freepik/Magnific account terms.** Owner should listen |
| §10–11 **discovery** | One subtle hint at a time near its object after 1.8 s (2.8 s dwell, 0.4 s gap, one pass, again only after 45 s idle, 3 runs max; labels adapted to real functions, e.g. frames "Explore the wall"); any press, wheel, key, hover, focus or opening stops them; never moves the camera or opens anything; reduced motion, aria-hidden, no dots. Caption "Make yourself at home. Everything has a story." |
| §12 **previous fixes** | All kept (cards via the monitor, composite clean, ✕ readable, monitor lit in the dark, film continues through a light change, Story Time, Tab never scrolls, geometry, no page errors) |
| §14–15 **QA** | On the deployed link in fresh contexts: `v4-check.cjs` 27/27 deployed checks desktop and phone; `r6-check.cjs` 34/34 both; `tab-scroll.cjs` 0 px; lights proof; boot/sequence frames; recordings (PS5 → boot → sequence → settle; discovery; light switching), desktop and phone. Independent review pass 7: verdict **Yes** (artwork, lights, TV/PS5, copy, music, hints, regressions PASS; the old Rohit files still served → fixed, plus three low findings fixed: project title/description, two hover tooltips, desktop film letterbox) and redeployed as `home-DHieHi02.js`; Gate C and the round-6 gate re-run clean on the final build |

**Deliverables (§16).** 1 review URL above · 2 before/after room `design/sd-003/shots/round6/art/before-after-*.jpg` · 3 only-the-PS5-region evidence `diff-room-webp.jpg`, `diff-room-phone-webp.jpg`, `intake/room-v3/round6/PS5.md` · 4 lights on/off `shots/round6/lights-desktop/`, `lights-phone/` · 5 PS5/TV recording `shots/round6/recordings/ps5-tv.mp4` (+ `recordings-phone/`) · 6 Rohit: `Rohit DP.jpg` used, "Rohit latest" not found · 7 cleaned copy: table above · 8 jazz: Lyria 3 Pro loop, licence to confirm · 9 discovery recording `recordings/discovery.mp4` · 10 regression results above · 11 credits 645 (8,019 / 8,500) · 12 commits: site efe4790, agency the commit that carries this file · 13 blockers: Story Time subtitles; licence confirmations (stills, music); "Rohit latest" name mismatch; still 03's generic car/tower; Opus logo rights, Rohit likeness consent, opusedge.in 402 (unchanged). **Not promoted to production.**

## Round 5 · the consolidated order (2026-12-29 night, 0 credits)
| Owner's section | Delivered |
|---|---|
| §13–16 **Lights on / lights off** | The same painting under a second light map (procedural: tint, screen glows, lamp pool removed; no regeneration, no AI relight), so geometry is identical by construction. Wall switch on the bare wall (keyboard, `aria-pressed`) and the desk lamp as a natural control; 1.1 s cross-fade, instant on reduced motion, state kept for the session; screens stay on and the TV film keeps playing through a switch; monitor desktop and laptop Lab work in both states. **Proof on the deployed link:** edge-map alignment peak at dx 0, dy 0 in six views (desktop + phone, home + two zooms), overlay geometry identical before/after, repeated-switch recordings. `design/sd-003/LIGHTING.md` |
| §3 **Story Time** | Chapter cards removed: continuous 21-shot cut, 99.233 s, silent, no on-screen text, mentor unnamed (`story-film-v2.mp4`, new URLs). WebVTT subtitle renderer built (≤ 2 lines, fades, safe margins, responsive, reduced motion; verified locally with a test track). Final subtitles **not written** (ChatGPT's job); Story Time stays open until the track is in |
| §4 **Drive reference handoff** | **https://drive.google.com/drive/folders/1v2LAO1-LthXKf3FRecGAV7pcgMouS33m** — folder "SD-003 Story Time Reference (2026-12-29)" inside the private jobs folder: `Current_Story_Time.mp4` (proxy, exact timing), `Film_Overview.md`, `Shot_Timeline.md` (21 rows, HH:MM:SS.mmm measured on the exported film, max deviation 0 frames), `Contact_Sheet.jpg`, `Scene_Reference_Frames/` (50 JPEGs), `Existing_On_Screen_Text.md`, `Verified_Story_Facts.md` (owner facts only), `README.md`. 57/57 files verified; permissions inherited from the private parent (owner + Sarthak's account), nothing public; no prompts, strategy, credentials or client data inside |
| §7 **Centre frame** | The AiPreneurs agency: official wordmark, real capture of the preview build, purpose line, the owner-named services, link to the preview build |
| §8 **Right frames** | Dubai = aspiration ("A place I haven't stopped working towards."; photograph, licensed stock; never a trip). School frame → **Opus Edge** (official lockup, real store capture, prototype wording). Apertures unchanged, pictures cut to the aperture aspect, checked on both viewports |
| §9 **Rohit Khatri AI** | Real profile picture from the official profile (frame header, project page, both composites; the placeholder disc is gone), link to the profile, title "AI-powered content production system", the actual pipeline described (research, script, ElevenLabs voice, HeyGen avatar, scenes, cut-by-cut edit, assembly), automated stages vs human approval gates, no metrics |
| §10 **Project descriptions** | Systems, automated-vs-human and evidence rows on the project pages; wording re-checked against the brand folders, no new facts |
| §11 **TV** | At rest an ambient drawn canvas (no text, no recording); on click a quiet 29.8 s "Selected work" film: three slow scrolls of real pages (School store live, Artilect site live, agency preview build) with one caption each; silent, no controls, discreet exit, returns to the room. Old montage and idle loop removed (404). `design/sd-003/FILM-INVENTORY.md` |
| §12 **Board** | Six LIVE cards on the owner's word (studio website, content production system, support voice agent, support chat agent, cart-recovery agent, ticket-to-order flow), each with what it does; no Pilot/manual labels |
| §17 **Independent review** | **Pass 5** on the deployed link: every round-5 check PASS on desktop and phone (lights = light-map derivation, 98 % edge coincidence at zero shift, identical geometry; controls, keyboard, persistence, reduced motion, film continuity; TV, frames, Rohit page, board, Story Time cut); verdict **No** on two defects found independently: a board card opened its project off-screen on desktop (camera left on the pegboard) and the Rohit page composite had the picture pasted over its header text. **Fixed the same night (5b, 0 credits, redeployed):** card/Lab project opening flies the camera to the monitor first; Rohit composite re-exported from the original with the real picture in the original disc and a backed caption; card ✕ readable over white captures; stronger monitor light in the dark; the switch and lamp work while the film plays (keyboard edge case). Gate C re-run 27/27 desktop + phone. **Pass 6** (fresh contexts, desktop + phone): every fix confirmed (cards land on-screen; Rohit composite clean in file, gallery, project page and board; ✕ readable; monitor reads as on; lights toggle during the film with the film rolling), regressions clean, no page errors; verdict **Yes**. One new keyboard-only finding: Tab in a zoomed view scrolled the room and shifted the film; fixed (`#room` is no longer a scroll container), checked with 14 Tabs during the film and 10 in the frames close-up on both viewports (scroll 0, TV rect unchanged, film rolling); Gate C 27/27 again. Evidence `design/sd-003/shots/review-pass6/`, report `SD-003.md` §12c |
| §19 **Gate C** | `qa/v4-check.cjs` on the deployed link, fresh contexts: desktop and phone each 27/27 of the deployed checks; evidence `design/sd-003/shots/round5/`, `recordings/round5/` |

**Blockers / notes.** Story Time subtitles pending (ChatGPT) · Opus Edge logo rights are recorded as unknown in that project (used on this order only) · Rohit's written likeness consent is still not on file in the pipeline records (real picture used on this order only) · opusedge.in answers HTTP 402, the frame links to the preview capture · 0 credits this round.

## The rejection and its root cause (confirmed)
The owner rejected the first delivery from a screenshot: two chairs, PS5 and controller, TV footage over a GTA wallpaper, video outside the TV, the Burj outside its frame, screenshots floating on the wall, empty frames, statuses on a window, several dots on the monitor, a blank monitor, text over the laptop.

**Root cause: a stale browser cache, not the delivered painting.** SD-001 had served the painting and film at `/img/room/…` and `/media/…` with `Cache-Control: public, max-age=31536000, immutable`. SD-003 overwrote the same URLs. The owner's browser therefore kept the SD-001 painting (three-quarter room, PS5, GTA TV) and SD-001 film under the new V3 overlays, hotspots and frames, which produced every item on the list. Reproduced pixel for pixel by loading the V3 build over the old assets: `sarthak-dhama-site/clients/sarthak-dhama/design/sd-003/shots/root-cause-stale-cache.jpg` (next to the actual V3: `before-after-rework.jpg`). Evidence that the same paths were served before: `git ls-tree -r 213da47`.

**Fix.** Every changed asset lives in a versioned folder (`/img/room-v3/`, `/media/v3/`, `/media/v3/story/`); the old URLs are deleted (404); `vercel.json` keeps `immutable` for the hashed `/assets/` only and sends `max-age=0, must-revalidate` for `/img` and `/media`. The owner's first look at the review link should be a fresh browser or a hard reload.

## What the rework changed (0 credits)
| Owner's section | Done |
|---|---|
| §2 cache / asset versions | confirmed and fixed as above; deploy headers verified on the live site |
| §3 room artwork | the V3 painting itself passes Gate A (one chair, no PS5, straight-on, Sarthak seated). Local edits only: a fourth frame composited onto the desktop painting (now four frames with subjects), the light wall panel beside the monitor and a pegboard sticker repainted, the phone painting extended to 3072 × 6650 so a 390 or 320 phone shows the whole room width |
| §4 artwork vs dynamic content | every screen, frame, pin and status is an overlay on measured geometry; nothing is painted twice |
| §5 geometry + diagnostics | `scene.js` rebuilt per painting; `?geo=1` (developer only) draws every door box, screen quad with four corner coordinates, frame aperture, pin, TV quad, character box and camera home |
| §6 TV film | clip inventory with timestamps and sources `design/sd-003/FILM-INVENTORY.md` (14 shots; AI agents / automation have no genuine recording and are not faked); the video element now equals the screen quad exactly (measured 152,60 · 1149 × 782 on the recording), `object-fit: contain`, no controls, silent, ends → idle loop |
| §7 frames | dusk Burj Khalifa re-cut into its aperture; four frames filled (Burj, AiPreneurs page, Rohit Khatri AI page, Opus Edge page); apertures measured by flood fill |
| §8 pegboard | six statuses in one card style, inside the board region, readable at zoom |
| §9 typography | caption pinned bottom-left with a max width and height steps; never over the laptop or desk at any tested size |
| §10 indicators | yellow dots removed; hover / focus outline + glow, a one-time glint pass with labels after load (skips the caption area), keyboard focus labels, touch "‹ Back" pill |
| §11 laptop | PS5 gone; the Creative Lab viewer sizes portrait and landscape pieces inside its stage at every size; rail labels under the tiles, right-edge fade |
| §12 Story Time | unchanged: 109 s silent animated short, autoplay, no controls, discreet exit; end → room verified on the deployment |
| §13 gates | A raw artwork, B interactive, C deployed in fresh browser contexts: desktop + phone screenshots, TV playback recording, interaction recordings, phone tour; an independent reviewer agent inspected the actual deployed screenshots in four passes |
| §14 credits | 0 spent; one consolidated optional request below |

## Independent review (reviewer agent, fresh contexts, its own captures)
| Pass | Result |
|---|---|
| 1 | the owner's 18 complaints: 15 absent, 1 by design (dark monitor at rest), 1 mild (bean bag at the painting's edge), 1 partly (composition). Own findings: 2 blockers (TV picture cropped by the cover fit, Lab viewer cutting portrait reels), 6 should-fixes, 8 nits. "Not yet, but close" |
| 2 | everything fixed but the Lab viewer; four new points (rail labels, 390 cutting the board, glint while zoomed, an orphan word) |
| 3 | Lab viewer fixed. **"Yes, would show this to a demanding client as the corrected version"**, with the phone Back chip and the travel-recap portrait fixed first (both fixed) |
| 4 | round-4 deployment: a–d each PASS with measurements on the live site (Back pill 78 × 44; travel-recap 299 × 531 at 1280 and 314 × 559 at 390 inside the panel; 72 px rail fade; no label over the 768 caption in 0–10 s); openings at 1920 and 390 without regression. **Final verdict: "Yes — this deployed build is the corrected SD-003 I would show a demanding client."** Captures: `shots/review-pass4/` |

## Evidence (all in `sarthak-dhama-site/clients/sarthak-dhama/design/sd-003/`)
| Item | File |
|---|---|
| Root cause | `shots/root-cause-stale-cache.jpg`, `shots/before-after-rework.jpg`, `shots/before-after-phone.jpg` |
| Raw artwork | `shots/raw-painting-rework-1920.jpg`, `shots/raw-phone-painting-rework-1080.jpg`, `shots/painting-3-vs-4-frames.jpg`, enlarged crops `shots/enlarged-*.jpg` |
| Deployed opening views | `shots/open-{1920x1080,1440x900,1280x720,768x1024,390x844,320x568}.jpg` |
| Frame alignment | `shots/geo/` (diagnostics overlay at three sizes + six zooms), `shots/zoom-frames.jpg`, `GEOMETRY.md` |
| TV playback | `recordings/tv-playback.mp4` (65 s, click → film → room), `tv-playback-sheet.jpg`, `tv-playback-last-frame.jpg` |
| Interaction | `recordings/interactions.mp4`, `laptop.mp4`, `phone-tour.mp4` (+ sheets) |
| Round fixes | `shots/fixes/` |
| Report | `SD-003.md` (§7 root cause, §8–8d rounds, §9 Gate C table, §10 review, §11 spend request), `FILM-INVENTORY.md`, QA scripts `qa/` |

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

## Open points and accepted items
| Item | State |
|---|---|
| Blink | eyes-closed frame not produced (≈ 75 credits if wanted) |
| Story Time shots c06-s01, c07-s02 | scored 7/10 (illegible speech-bubble glyphs; light motif reads as a glow); retry optional |
| Accepted as is | 1024 × 768 landscape shows the wide painting with its sides cut; ≈ 24 % wall above the TV in the 390 opening (the tall painting's price for the whole room width); faint pin ghosts; the film's own captions; the 1920 Lab viewer's spare column |
| Opus Edge | store answered HTTP 402 at record time; absent from the TV film; its page hangs in the fourth frame |
| Real devices | iOS Safari / Android Chrome not testable from this machine |
| Records carried from SD-001 | three LIVE statuses on the owner's word; "88 point" unexplained; official Green Soul / Amazon Ads marks and WhatsApp number still missing |

## Consolidated optional spend request (nothing was needed for the corrections)
| Option | Credits |
|---|---|
| Blink frame | ≈ 75 |
| Story Time retries c06-s01 + c07-s02 | ≈ 240 |
| A different premium Burj photograph | Freepik Premium download, priced at search time |
| Full room regeneration | ≈ 300–600, only if the actual V3 in a fresh browser still does not please |

## Review path
1. Open https://sarthak-dhama-v1-review.vercel.app in a **fresh browser or after a hard reload**, desktop (1440+) and phone; wait for the room, click the TV, the laptop, the mug, the frames, the pegboard, the monitor, Sarthak.
2. Score against the SD-003 rubric; anything under the bar goes back as a note here or a new job.
3. Say "promote" to replace V1 on production; nothing moves without that word.
