# Session Handoff — Artilect Designs Revamp (homepage)
> Last updated: 2026-11-26 19:38 local · Handed off by /handoff
> Resume with: `/syncup` in this directory

## What this work is about
This is a revamp of the **homepage only** of artilectdesigns.com, a Dubai interior design studio owned by Girish Mishra. It uses the Revamp Engine's stages, the same way as the other engine brands.

The homepage **must** showcase all three services: Interior Design, Project Management and Sustainability. Sarthak wants it warm and bright, never dark, and premium, with a "shock, what is this?" first impression. Work is built locally in this repo, never in the real site folder.

## State right now
- **2026-11-26 latest: v6.4 live** (tag `v6.4`, commit `a01ec4f`, same Vercel URL). v6.3: the three service names went back to the v6.1 face (Bricolage 75/800 caps, `--svc-display`; owner liked it), everything else stays Inter + Geist Mono. v6.4: responsive pass over 15 sizes (`audit/responsive-v64.mjs`, report `audit/report/RESPONSIVE-v64.md`): 44 px tap targets, short-phone dock clearance, PM 3-pin layout up to 1100 px, Green Thread stage capped at 960 px on tall tablets, service-name font pinned to an 11 KB instance. Probe 46 pass (P8 desktop 350/330 KB), parity PASS, thread-fit PASS at 15 sizes. Owner is sharing the link with his team.
- **2026-11-26 later: v6.2 live** (tag `v6.2`, commit `beea369`, redeployed to the same Vercel URL). Owner asked: (1) only one Artilect on the first screen → header logo pill hidden until the plate's logo has pressed off (`html.logo-gone`); (2) Artilect's real typography → Inter (headings ExtraLight 200, body 400, buttons 500) + Geist Mono caps labels, copied from 01_Artilect-AI/10_Handbook-Engine fonts; Bricolage/Newsreader removed. Display lines Inter caps 300 (desktop) / 400 (phone) so logo teal stays legible. Probe 46 pass, P8 desktop 339/330 KB; parity PASS; thread-fit PASS.
**Latest: v6.1**
- Tag `v6.1`, commit `f2e205d`, pushed.
- **Live at https://artilect-revamp-preview.vercel.app**, deployed 2026-11-26 at Sarthak's request. It is home only and noindex.
- Sarthak's verdict on v6: **"good"**. He asked for one fix, done in v6.1 (Sustainability shows each project only once, plus a phone and tablet fit). He said to keep Selected work as it is.

**Version history**

| Ver | Tag | Concept | Sarthak |
|---|---|---|---|
| v1 | v1 | Dark "As Built" | -1/10 |
| v2 | v2 | Room Opens (Next.js `site/`) | "not worth it" |
| v3 | v3 | Three Doors (arches) | "video not playing, gate shape not worth it" |
| v4 | v4 | Walk-Through | rejected |
| v5 | v5 | **Pressed Open**: apricot plate with 356 px ARTILECT type pressing off his film; critic shock 8/10, premium 7/10, 31/40 | Liked the hero concept, the type and the ID drawing → render |
| v6 | v6 | v5 + his changes (below) | "good" |
| v6.1 | v6.1 | Green Thread: one project per frame; responsive fixes | Asked for a deploy |

**What v6 changed (from `clients/artilect/design/DIRECTION-v6.md`)**
1. **Hero: the real logo SVG.** It is inlined and split into 8 glyphs in `src/lib/logo.js`, keeping the v5 press, staircase lift and single breath.
   - The plate is on sand `#E8D7BE`, the `--plate` token.
   - Desktop runs edge to edge at a 157 px cap height. Phone turns the logo 90°, reading bottom to top, at about 79 px.
   - The logo's A **and I** are teal in the file itself.
   - `audit/after-v6/hero-grounds.jpg` compares apricot, sand and cream.
2. **Headings in logo teal `#00C09F`** for the display names. The Newsreader h2s use `--teal-deep #006B59` to stay AA.
   - "Sustainability" switches to deep teal on phones only, because it can't reach 80 px.
   - Buttons stay Kiln `#C93F16`. The enquiry plate matches the hero.
3. **PM "Site walk"** (`sections/service/site-walk.js`):
   - Kiln and teal redlines with 5 pins over `completed/chicago-02.jpg`. Pin labels are verbatim from `design-pm.md`.
   - On scroll the pins tick, the lines retract, and the photo is left clean as "Snag & Handover". Phones show 3 pins.
4. **Sustainability "Green Thread"** (`sections/service/green-thread.js`):
   - A teal thread runs through the 7 disciplines while the frame changes.
   - v6.1 frames, one project each:
     1. Saars film
     2. Kimbo Café Sharjah
     3. J&TJ Manchester (Built)
     4. Pret Al Jabriya
     5. J&TJ Riyadh Park (Render)
     6. J&TJ 360 Mall Kuwait
     7. J&TJ 322 7th Ave New York
   - Desktop pins for 1.4 screens. Phones and portrait tablets pin for 1.3 screens with a vertical thread. 1024–1279 px shows numbers only, with the active name above.
5. **Selected work**: five sticky stacking plates (RAK, Pittsburgh, SALT Abha, SALT Makkah, Aggreko), referencing the AiPreneurs "cases" stack.
   - The plate below scales to 0.94 and its photo zooms, with no darkening.

**Gates on v6.1**
- Motion parity: PASS (phone 1.09× desktop).
- `audit/probe-v6.mjs`: 38 pass.
  - P8 desktop weight fails: 372 KB before the film against a 330 KB budget, caused by the poster and fonts. v5 had the same.
  - P9 (real iPhone) not run.
- `audit/thread-fit-v6.mjs`: passes at 360, 390, 414, 768, 1024 and 1440.
- **Not run on v6 or v6.1:** fresh critic (shock and premium), fact-checker, Lighthouse.

**Not started**
- Port to the real Next.js site.
- Other pages.
- The engine's newer CRO and PM layers. This brand folder predates them.

## Key decisions made (and why)
- **Separate brand repo; never edit `01_Artilect-AI/Website`.** Sarthak: "do not change in that folder, clone, create a new repo". Pushing that repo's main deploys the live site.
- **Revamp-Engine is not modified for this job** (original brief). Learnings wait in this repo's `LEARNINGS.md`.
- **Warm and bright only.** No dark grounds, no veils or darkening over photos, and client photos are never graded. This comes from the v1 -1/10 (memory `premium-means-bright`). The sustainability page's own images (`site/public/media/sustainability/*`) are all near-black and are banned here.
- **No arches, gates or long pinned mask runways**, from the v3 rejection. Pins are kept at 1.4 screens or less.
- **The hero film plays from the HTML**: `<video autoplay muted loop playsinline>` with its sources inline, no lite mode and no `data-src`. v3's film failed because of such a guard.
- **The actual logo, never distorted at rest.** Sarthak asked for "the actual logo of Artilect in this big size". Distortion is allowed only while it moves.
- **Sand plate rather than apricot.** The teal A clashes with apricot. The board offers all three grounds if he wants to switch.
- **One project per Green Thread frame, and no project repeated anywhere on the page.** Sarthak: Key was showing "3–4 times". `renders/saars-04…06` are actually Key and were removed.
- **Facts.**
  - Copy comes only from `clients/artilect/source/content/*.md` and `site/src/data/`.
  - No LEED, sustainability or PM claim about any shown project; the PM markup is labelled a process illustration.
  - Built and Render labels appear only where the source supports them.
- **Typography stays Bricolage Grotesque + Newsreader.** Sarthak said "the headings are good". One ambiguous phrase, "typography should be followed by their own", was read as: keep the current type. It's not confirmed.
- **Do not publish Artilect pages as claude.ai artifacts.** A page carrying a real company's name and logo is treated as impersonation. Use the private Vercel preview instead.
- **Use a fresh critic each loop round.** Older critics anchored, and scored rejected pages 30–32/40. Judge by eye against the old page.
- **Sarthak's style:** visual, short replies (tables), option choices. Questions are not instructions.

## Files touched (v5 → v6.1, all under `clients/artilect/`)
- `design/DIRECTION-v6.md` (new): the v6 change spec on top of the v5 `DESIGN-DIRECTION.md`.
- `preview/src/lib/logo.js` (new): inline logo, split into 8 glyphs.
- `preview/src/lib/brand.js`: new strings with source comments (site walk, thread, plates).
- `preview/src/sections/hero-press/*`: logo plate, sand `--plate`, phone rotation.
- `preview/src/sections/service/section.js`, `section.css`: teal names; `site-walk.js` and `green-thread.js` (new).
- `preview/src/sections/work/*`: sticky stacking plates.
- `preview/src/sections/enquiry/*`: plate ground, teal line, and phone number nowrap.
- `preview/src/styles/tokens.css`, `base.css`: `--plate`, `--plate-font` (renamed), `--teal-deep`.
- `preview/index.html`: theme-color sand.
- `preview/scripts/v6-media.mjs` and `preview/public/img/v6/`: webp at 960 and 1600, including `gt-*` thread frames.
- `preview/src/lib/lqip.json`, `scripts/lqip.mjs`: now include `v6/`.
- `audit/` new files:
  - `probe-v6.mjs`, `frames-v6.mjs`, `thread-fit-v6.mjs`, `fact-questions.md`
  - `after-v6/` frames: `hero-grounds.jpg`, `pm-*`, `thread-*`, `thread-all-frames-*`, `work-*`, `final-sheet-*`
  - `motion-parity/home.json`

## Environment / setup notes
- **Repo:** `Sarthak-artilect/artilect-revamp` (private), branch `main`.
  - Working tree clean at handoff.
  - Last commit `f2e205d` "Artilect v6.1: Green Thread shows 7 different projects; tablet and phone fit".
  - Tags `v1` … `v6`, `v6.1`.
  - The gh account must be Sarthak-artilect.
- **Build:** `npm run build -- artilect` from the repo root.
- **Local preview:** `nohup npx vite preview clients/artilect/preview --port 4380 --host 127.0.0.1 > /tmp/artilect-4380.log 2>&1 &`, then open http://localhost:4380. The server stops between sessions, so restart it first.
- **Vercel deploy** (team `articlect`, project `artilect-revamp-preview`, CLI logged in as sarthak-artilect). Deploy from a scratch copy of `preview/dist`, never from inside the repo:
  1. Add `vercel.json` with an `X-Robots-Tag: noindex, nofollow` header and `"trailingSlash": true`.
  2. Add `.vercelignore` listing `.env*` and `.vercel`.
  3. Run `vercel deploy --prod --yes --scope articlect`.
  4. Delete `.env.local`.

  The last staging copy is in the session scratchpad.
- **Gates:**
  - `node engine/tools/motion-parity.js --out clients/artilect/audit home=http://127.0.0.1:4380/ --steps 36`
  - `node clients/artilect/audit/probe-v6.mjs`
  - `node clients/artilect/audit/thread-fit-v6.mjs`
  - `node clients/artilect/audit/frames-v6.mjs` (reshoots the frames)
- **Lighthouse:** `CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npx -y lighthouse@12.8.2`. SEO 58 is only the deliberate noindex.
- **ffmpeg:** `uv run --with imageio-ffmpeg python -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"`. Pillow via `uv run --with pillow`.
- **Read-only assets:**
  - `01_Artilect-AI/Website/Assets` (raw films, renders, company profile PDF)
  - `site/public/media` (projects/, completed/, renders/)
- **No secrets** were used. WebKit isn't installed, so Safari and iPhone are untested.

## Next steps (ordered)
1. Wait for Sarthak's or Girish's review of https://artilect-revamp-preview.vercel.app. Questions are not instructions: change nothing until he says so.
2. On go-ahead:
   - Run a **fresh critic** (shock and premium tests) and the **fact-checker** on v6.1.
   - Fix the top issues, at most 2 rounds.
   - Re-run parity, probe and thread-fit, then redeploy to the same Vercel project.
3. Optional polish:
   - P8 desktop weight (poster and font subset).
   - Lower page (process, logos, quotes) still reads plain.
   - Smear in the owner's reel at about 10–12 s.
4. Later, only with explicit go-ahead: port to the Next.js `site/` or the real site; other pages through the engine (and the newer CRO/PM layers); feed learnings to Revamp-Engine (stage 9).

## Open questions / blockers
- **Girish to confirm** (`clients/artilect/audit/fact-questions.md`):
  - Q-v6-1: Did Artilect run PM on Joe & The Juice Chicago Streeterville? Until confirmed, it is shown as an illustration.
  - Q-v6-2: Are the 6 Green Thread projects right, and which projects had sustainability or LEED work?
  - Q-v6-4: The "Saars Green" film shows a Joe & The Juice sign. Is it the right film?
- **Earlier confirmations still open:**
  - 15+ years
  - 10+ rollouts
  - "more than a hundred"
  - Built and Render labels
  - film brand rights
  - the Key "Drawing" label
- **Sarthak's choices pending:**
  - plate ground (sand, apricot or cream)
  - whether to let the desktop logo bleed off the edges for more size
  - whether to run the critic and fact-check loop now
