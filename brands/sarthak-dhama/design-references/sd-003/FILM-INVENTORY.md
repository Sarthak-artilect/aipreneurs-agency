# TV films · clip inventory

## "Gaming break" (SD-003 round 6, 2026-12-30) · `preview/public/media/v3/tv-ps5.mp4` (+ `tv-ps5-720.mp4`, `tv-ps5-poster.jpg`)
The TV rests on the ambient drawn canvas (no footage). Clicking the TV or the PS5 beneath it runs a **drawn console boot** on the screen (`room.js` `ambient.boot`, 2.3 s: particles gathering, a centre glow, a horizontal light line, a soft flash to black; nothing borrowed from any console maker) and then this silent **14.67 s** sequence (1920 × 1080, 8.0 MB; 720p 2.4 MB). At the end the last frame holds 1.4 s, the ambient canvas returns under the camera, and after 20 s the room comes back on its own (or at once on Escape / "Back to the room").

| # | Timeline | Still (original, Flux.2 Klein 2k via Magnific, 25 credits each; `intake/film/ps5/STILLS.md`) | Move |
|---|---|---|---|
| 1 | 0.0–4.4 | `01-sunset-palms.png` · palm-lined avenue to a low sun over the sea, pastel art-deco blocks | slow push-in, fade in 0.8 s |
| 2 | 3.6–8.0 | `02-neon-street.png` · rain-wet neon street at night, a vintage convertible from behind | lateral drift, dissolve 0.8 s |
| 3 | 7.2–11.6 | `03-coast-highway.png` · coast highway at dusk (the car and a tower in it resemble generic 80s shapes; noted for the owner) | push-in, dissolve 0.8 s |
| 4 | 10.8–14.67 | `04-skyline-moon.png` · pastel skyline under a full moon, reflections | slow rise, fade out 1.2 s |

Built by `intake/film/ps5/build.sh` (ffmpeg `zoompan` + `xfade` + vignette). No trailer footage, no game logo, no studio branding, no playable UI. `data.js` → `film = { title: 'Gaming break', src, src720, poster, ambient: true, boot: 2300 }`. The round-5 "Selected work" film was removed from the deploy and moved to `intake/film/tv-selected/` (kept for the record).


## "Selected work" (SD-003 round 5, 2026-12-29) · `preview/public/media/v3/tv-selected.mp4` (+ `-720.mp4`, `-poster.jpg`)
The owner did not like the earlier montage; the TV now rests on an ambient drawn canvas (no recording, no text; `room.js` `ambient`) and plays this quiet film on click: three slow scrolls of real pages, one caption line each, 1 s dissolves, fade in/out, 1920 × 1080, 30 fps, silent, **29.8 s**. Captures re-recorded 2026-12-29 with Playwright at 1440 × 900 (`qa/../scratch tvsel/rec.cjs`: 9 s eased scroll + hold), inset 1584 × 990 on a dark field with the caption below the picture. Contact sheet: `shots/round5/tv-selected-sheet.jpg`.

| # | Timeline | Source page | Caption | Note |
|---|---|---|---|---|
| 1 | 0.0–10.6 | https://www.theaipreneurs.school/ (200) | The AiPreneurs School · Online store · live | fade in 0.8 s |
| 2 | 9.6–20.2 | https://artilect-website.vercel.app/ (200) | Artilect · Studio website · live | dissolve 1 s at 9.6 |
| 3 | 19.2–29.8 | https://the-aipreneurs-v3.vercel.app/ (200) | The AiPreneurs · Agency website · preview build | dissolve 1 s at 19.2, fade out 1.2 s |

`data.js` → `film = { title: 'Selected work', src, src720, poster, ambient: true }`. The previous film (`work-film.mp4`, inventory below) and the idle loop (`tv-idle.mp4`) were removed from the deploy (404).

## Story Time (round 5) · `preview/public/media/v3/story/story-film-v2.mp4` (+ `-v2-720.mp4`, `story-poster-v2.jpg`, `story-sheet-v2.jpg`)
The same 21 shots as the SD-002/SD-003 film, **without the nine chapter cards**: continuous cut, 0.4 s dissolves, 1.5 s end hold, **99.233 s** (2977 frames), silent, no on-screen text, the mentor never named. Built by `story/film/build.py` with `EDL=story/film/EDL-nocards.json` (segments reused, 0 credits). Shot-by-shot timestamps measured on the exported file: `story/reference-package/Shot_Timeline.md` (the package sent to the subtitle writer). **Subtitles (round 7):** the owner's English track `Story_Time_EN.vtt` (21 cues, first person, mentor unnamed; the `.srt` twin archived beside it in `story/subtitles/`) is served as `preview/public/media/v3/story/story-en.vtt` (`story.subtitles`). Sync verified against this exact export: shot i starts at i × 4.6417 s and every cue starts ≈ 0.2 s after its shot (0.20, 4.85, 9.48 … 92.88 → 99.05 s), confirmed on a cue-by-cue frame sheet; no timing change was needed. The renderer (`story.js`): ≤ 2 lines, warm white on a soft dark pill with shadow, lower third (7 vh / 9 vh on phones), `clamp(17px, 1.55vw, 26px)` / 15 px on phones, fades between cues, hidden in the gaps; a light switch during the film touches neither the video nor the cue clock. **Background music (round 7, later the same day):** the owner's `the_mountain-life-story-149913.mp3` extended to 98.8 s and levelled to −17.7 LUFS (`intake/audio/round7/MUSIC.md`), served as `story-bed-v1.mp3` and played by `story.js` in step with the film, with a Sound/Muted button beside Leave; the film file itself stays silent.

---

# "About my work" · previous TV film (SD-003 rework; replaced in round 5, kept for the record)

Built from `intake/film/EDL.json` (the edit decision list `intake/film/build.py` assembles). Timeline seconds on the 1920×1080, 30 fps, silent output `preview/public/media/v3/work-film.mp4`; starts overlap the previous shot by the transition length. Sources are repository paths (`clients/sarthak-dhama/…`) or the content-pipeline output folder named in the EDL.

| # | Timeline | Movement | Shot type | Source · in–out (s) | Caption on screen | Origin |
|---|---|---|---|---|---|---|
| 00 | 0.0–2.8 (2.8 s) | open | flicker | `pipeline output: 2026-12-18-ramayana-15-styles-reel/edit/v4_no_music.mp4` 0.0–4.5 | Sarthak Dhama / builds things that run | Ramayana reel 0–4.5 s at 1.6x: the hero frame changes style four times in 2.8 s; clip sits right of centre, title on the left |
| 01 | 2.8–7.2 (4.4 s) | 1 · sites and stores | scroll | `intake/captures/school-scroll.mp4` 2.0–6.4 | theaipreneurs.school · live Shopify store | https://www.theaipreneurs.school/ (200), 1440x900, recorded 2026-12-29; in-point 2.0 s so the page is already scrolling on the cut |
| 02 | 6.9–10.0 (3.1 s) | 1 · sites and stores | scroll | `intake/captures/artilect-scroll.mp4` 3.3–6.4 | Artilect Designs · studio website | https://artilect-website.vercel.app/ (200); the page only starts moving at ~3.5 s of the recording |
| 03 | 9.7–13.1 (3.4 s) | 1 · sites and stores | scroll | `intake/captures/agency-scroll.mp4` 1.9–5.3 | The AiPreneurs · agency website | https://the-aipreneurs-green.vercel.app/ (200); 3D chevrons → CTA → 'Stay three steps ahead' |
| 04 | 13.1–16.7 (3.6 s) | 1 · sites and stores | split | `intake/captures/school-scroll.mp4 · intake/captures/agency-scroll.mp4`  | theaipreneurs.school / The AiPreneurs | two site scrolls side by side, both running; 952x800 panels (page scaled to 1280 wide, left-aligned crop) slide in from each edge; captions sit on the band below |
| 05 | 16.3–22.3 (6.0 s) | 2 · tools and systems | portrait | `travel-recap renderer output: Travel_Wrapped_asset.mp4` 18.0–24.0 | Travel-recap renderer · animated route map | renderer output with anonymous example data; slow push-in |
| 06 | 22.0–27.5 (5.5 s) | 2 · tools and systems | kenburns | `pipeline output: 2026-12-02-executive-photoshoot-carousel/slides/01.png · 2026-12-02-executive-photoshoot-carousel/slides/02.png · 2026-12-02-executive-photoshoot-carousel/slides/03.png · 2026-12-02-executive-photoshoot-carousel/slides/06.png`  | Carousel engine · one prompt to branded slides |  |
| 07 | 27.2–29.7 (2.5 s) | 3 · content on a pipeline | reelslide | `pipeline output: 2026-12-13-animation-repos-reel/edit/final_v5.mp4` 8.0–10.5 | animation-tools reel |  |
| 08 | 29.7–32.2 (2.5 s) | 3 · content on a pipeline | reelslide | `pipeline output: 2026-12-19-mcp-explained-reel/edit/final_v2_no_music.mp4` 2.0–4.5 | MCP explainer reel |  |
| 09 | 32.2–34.7 (2.5 s) | 3 · content on a pipeline | reelslide | `pipeline output: 2026-12-28-maps-timeline-tutorial-reel/edit/final_no_music.mp4` 3.5–6.0 | Travel-recap tutorial reel |  |
| 10 | 34.7–37.2 (2.5 s) | 3 · content on a pipeline | reelslide | `pipeline output: 2026-12-18-ramayana-15-styles-reel/edit/v4_no_music.mp4` 5.5–8.0 | 15 animation styles reel |  |
| 11 | 37.2–39.7 (2.5 s) | 3 · content on a pipeline | reelslide | `pipeline output: 2026-12-13-cinematic-skill-reel/edit/final_v4.mp4` 4.5–7.0 | documentary-style reel |  |
| 12 | 39.7–44.7 (5.0 s) | 3 · content on a pipeline | reelwall | `pipeline output: 2026-12-18-ramayana-15-styles-reel/edit/v4_no_music.mp4 · 2026-12-13-cinematic-skill-reel/edit/final_v4.mp4 · 2026-12-28-maps-timeline-tutorial-reel/edit/final_no_music.mp4`  | reels, produced on the pipeline | three phones fan out from the centre; centre = documentary reel from its first frame, sides at 0.82 scale |
| 13 | 44.2–47.8 (3.6 s) | close | endcard | `intake/film/cards/card-close-bg.png`  | Scoped before priced. / workwithsarthakdhama@gmail.com |  |

Total: 47.8 s.

## Coverage against the brief
| Theme the brief names | In the film | Evidence |
|---|---|---|
| Artilect (studio website) | Yes, shot 02 full-bleed scroll | `intake/captures/artilect-scroll.mp4`, recorded from artilect-website.vercel.app |
| Website / commerce builds | Yes, shots 01, 03, 04 (school store, agency site, split screen) | `intake/captures/school-scroll.mp4`, `agency-scroll.mp4` |
| AI agents / automation | **Only indirectly**: the travel-recap renderer (05) and the carousel engine (06) are tool outputs. No screen recording of a voice/chat agent, a ticket flow or an automation exists in `intake/` (the only captures are the three site scrolls; the Green Soul work is illustrated, not recorded). | `intake/captures/` listing |
| Rohit Khatri AI content | Yes, shots 00 and 07–12 (five reels, phone wall) | pipeline output folder named in the EDL |
| Creative outputs | Yes, shots 05–06 and the reels | as above |
| AiPreneurs (school + agency) | Yes, shots 01, 03, 04 | captures |

What would close the automation gap without inventing anything: a screen recording of a real agent conversation or automation run from the owner (or a consented client), added as a `scroll`/`clip` segment in movement 2.
