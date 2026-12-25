# Sarthak Dhama · V1 "the room" (2026-12-25)

**Live preview:** https://sarthak-dhama-v1.vercel.app (private, `noindex`; Vercel project `sarthak-dhama-v1`, scope `articlect`)
**Source:** `clients/sarthak-dhama/preview/` (Vite, vanilla JS, no framework). Build: `node engine/tools/preview.js build sarthak-dhama`. Dev: `node ../../../node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4530` from the preview folder. Deploy: copy `dist/` into `clients/sarthak-dhama/deploy/sarthak-dhama-v1/` (keeps `vercel.json`) and run `vercel deploy --prod --yes --scope articlect` there.
**Owner brief:** "Portfolio Website — V1 Reverse-Engineered Build" (2026-12-25): reverse engineer the concept of vivektiwari.com closely, adapt it to Sarthak, deploy a preview; V2 (story, journey) comes later.

## 1. What the reference does (vivektiwari.com, inspected 2026-12-25)

| Layer | How the reference works | Ours |
|---|---|---|
| Page | No scrolling page at all. One fixed, painted room (4776 × 2688 image, `cover`-scaled); wheel zooms, drag pans, pinch on touch; `Esc` steps back | Same model: 5504 × 3072 painting, wheel/drag/pinch, `Esc`, zoom buttons top right, an `Esc` pill when zoomed |
| Caption | Name, one-line pitch, city + email, three pills (See my work · Read my magazine · Ask my agent), a "how to" line, social icons | Name, "I build the systems behind the business.", role line + email, pills **See my work · Services · Book a call**, how-to line, corner pills **Message me** + handle. No city (owner rule), no social icons (no cleared URLs) |
| Doors | Objects are clickable: monitor → a fake macOS desktop; laptop → chat with his agent; phone → reels; frames → photos; pegboard → pinned items; books → shelf; magazine → PDF; TV / console → games & trailers | Monitor → desktop; laptop → message thread; phone → moving portrait; frames → work gallery; pegboard → "On the desk right now"; TV, console, bean bag → Lab; notebooks → About |
| Zoom-in | Clicking a door flies the camera to the object, dims the room, then opens the card | Same (`frameBox` fly, 650 ms, then open); cards dim and blur the room, the desktop keeps the bezel crisp |
| Desktop | Menu bar with app name and clock, windows (Files, Career, Apps, Notes, Music, Mail), a magnifying dock, iOS-style home grid on phones, `Done` sheets | Menu bar (SD · app · Services/About/My path/Toolkit/Mail · Back to the room · clock), windows **Projects, Services, About, My path, Toolkit, Mail**, magnifying dock, draggable windows, phone home grid + full-screen sheets with `Done`/`Back` |
| Pictures in frames | Real project images mapped into the painted frames with quads | Real captures (AiPreneurs store, Opus Edge) and two labelled illustrations mapped with a projective `matrix3d` into the four frames; six pinned notes mapped onto the pegboard cards |
| Phone | A separate portrait painting and an automatic slow pan ("tour", skippable) | The same wide painting, focus on the desk, a 7 s pan across the room on first load (any touch stops it), pulsing hint dots on the doors |
| Fallback | `<noscript>` with the essentials, `llms.txt` | `<noscript>` with the essentials |

What was **not** copied: his painting, his copy, fonts (Outfit → Manrope), colours, his agent (we have no backend: the laptop writes an email), magazine, music, books, games.

## 2. Content adapted (all from `clients/sarthak-dhama/intake/` and `BRIEF.md`)

| Place | Source |
|---|---|
| Hero line, role, email, handle | `site.ts` → `hero.headline`, `person` |
| Projects window (14 projects, honest stamps, qualifiers dashed) | `projects.ts` |
| Services window (7 cards in the owner's D2 order, no prices, "Scoped before priced") | `services.ts` + `newsletter.md` (Newsletter marked "Draft copy, owner to confirm") |
| About (lead, paragraphs, four blocks, method, audit, things I say) | `site.ts` |
| My path (independent builds · Green Soul · degree) | `timeline.md`; institution names withheld (not cleared) |
| Toolkit | `site.ts` → `about.toolkit` |
| Pegboard pins | the IN BUILD / PILOT / IN USE / LIVE projects |
| Gallery | `intake/work/` captures and illustrations, each captioned |
| Lab | `projects.ts` → `lab`, pictures from `intake/lab/`, all captioned as illustrations |
| Phone card | `intake/portrait/portrait-hero.mp4` |

Rules kept: no numbers beyond the cleared ones, no city, no testimonials, no logos, illustrations labelled, statuses never upgraded.

## 3. Hero art

Generated 2026-12-25 with Nano Banana Pro through the Magnific connector (two variants, 300 credits; variant 2 used). Source 5504 × 3072 PNG kept locally at `intake/room-hero-source.png` (git-ignored, 20 MB). Served as `public/img/room/room.webp` (3840 w) and `room-1920.webp`. Contains everything the brief asked for: laptop, black-and-red gaming chair, bean bag right, PS5-style console, TV with a GTA-6-inspired sunset drive (no real artwork), pegboard, frames. Door and frame coordinates: `src/scene.js`.

## 4. Placeholders and open items

| Item | State |
|---|---|
| WhatsApp number | not supplied: **Book a call opens an email** (`bookCall()` switches to `wa.me` once `person.whatsapp` is set in `src/data.js`) |
| Newsletter card | draft copy, "3 sent" per owner (log says 4) |
| Institution names in My path | withheld |
| Social links | none shown (no cleared URLs) |
| Monitor "lock screen" overlay, a phone-specific painting, lamp light toggle | not built (V2 candidates) |
| Real-device testing (iPhone/Android, Safari, Firefox), screen readers | not done; checked in headless Chrome at 1440 × 900 and 390 × 844 only |

## 5. Checks run

Playwright (Mac Chrome) against the live URL: load, zoom, every door, desktop windows, phone sheets; 0 console errors, 0 failed requests. Screenshots in `shots/`.
