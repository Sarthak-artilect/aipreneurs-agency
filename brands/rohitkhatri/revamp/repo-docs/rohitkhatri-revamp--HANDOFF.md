# Session Handoff — Rohit Khatri (rohitkhatri.ai)
> Last updated: 2026-11-14 · Resume with `/revamp rohitkhatri`

## Latest (2026-11-14): V2 story pass 4, waiting on Sarthak's review
- V2 (`clients/rohitkhatri/preview-v2/`) follows Sarthak's scroll-by-scroll feedback. Pass 3: avatar redrawn at a laptop, credentials in Hello, Gurgaon (Cyber City + metro), Worlds cards, new Vrindavan chapter, two-column About. Pass 4 (same day): a line under "I build Products.", belief 1 rewritten ("An idea isn't real until it runs."), Worlds back to a horizontal rail that steps one world per scroll (he rejected cards rising from below, then tilted cards: they must be straight and aligned), new cover for world 1 (app window + phone + TESTING tag, was a chemistry flask), Gurgaon placeholder line removed for now, Contact has the real email, Instagram and LinkedIn (no YouTube, Sarthak's call), contact end pose fixed for short phone screens. The bottom ruler has no Vrindavan label on purpose: Sarthak wants that chapter to be a surprise. Art in `preview-v2/scenes.js`. Details and checks: `clients/rohitkhatri/audit/perf/AUDIT.md` (last two sections).
- **Review link (not shared with Rohit): https://rohitkhatri-concepts.vercel.app/v3/** · `/v2/` still shows the 2026-11-12 build Rohit saw. Promote by copying `preview-v2` over `v2/` in the deploy folder once Sarthak approves.
- Rohit's two briefs: `clients/rohitkhatri/source/founder-context.md`, `storytelling-brief.md`. He objected to pass 2 because it reused his brief's example lines; pass 3 rewrote all of them.
- Waiting on: the Gurgaon one-liner (Sarthak; nothing shows under the heading until he sends it), Rohit's confirmation of "12+ years", "led tech for multiple brands" and Gurgaon, plus links, email and product names.
- Responsive audit done 2026-11-14 (`clients/rohitkhatri/audit/responsive/V2-RESPONSIVE.md`, visual report https://claude.ai/artifact/MNN1719CntWp74B58MGhTV): 10 sizes good, 11 need work, 2 broken (phones held sideways). Eight ranked fixes. Sarthak chose phones and laptops first: 1, 2, 3, 4, 7, 8 fixed the same day, plus a spacing order in `v2.css` `:root` (`--safe-t`, `--safe-b`, `--gap-1..3`; details at the end of that file). 5 (upright tablets) and 6 (big monitors) are still open.
- World cards for the School, Agency and Dharma Code carry their real logos on the cover (`preview-v2/logos/`): School and Agency from `AiPreneurs-School/Brand-Deck/assets` (lockup white on brand green #007049, wordmark green), Dharma Code emblem cut from the image Sarthak sent on 2026-11-14 (WhatsApp image in Downloads).
- Music: one Sound button in the header like the reference (bars + "Click/Tap for sound" nudge); music plays only when it is pressed and stops when pressed again, at 0.225 (half the reference). Two versions for Sarthak to compare, chosen by the link: `/v3/` = the bansuri + sitar piece across the whole site (streamed <audio> into a Web Audio gain, `audio/bansuri.mp3` from `versions/make-audio.py`); `/v3/?music=calm` = Calm Ambient loop under the story with a breath crossfade to the bansuri opening + sitar loop for exactly the Vrindavan chapter (decoded Web Audio loops, `audio/calm-ambient.mp3` + `audio/sitar-bansuri.mp3` from `versions/make-audio-loops.py`; loop points from analysing the tracks). All three files at -20.5 LUFS. Code: `preview-v2/sound.js` (two engines, MODE from the URL).
- rohitkhatri.ai world: cover is a phone showing a snapshot of the public Instagram profile taken 2026-11-14 (`logos/instagram-profile.webp`: header rebuilt with photo + handle only, no follower count or bio because the bio still says Sr.PM @microsoft; rows 1, 3, 4 of the grid, the Nvidia-gossip row left out). Card links to Instagram; YouTube link still a placeholder. Free resources cover carries GitHub's mark (Octicons `mark-github`). Re-take the snapshot before launch.
- Thought icons out of the open head now stream up-left, clear of the right-hinged lid (mirror of the reference); they go back in when the lid closes at the end.
- Phones now carry the same fabric grain as desktop (it was switched off at ≤ 720 px in the earlier perf pass); still 60 fps on the slowed phone profile.
- Open offers to Sarthak: hard scroll snapping in Worlds (not built; a stop mid-move shows a card in transit), real screenshots for the world covers once links arrive.
- Deploy: copy `preview-v2` into the deploy copy outside the repo as `v3/` and run `vercel deploy --prod` there (Vercel blocks in-repo deploys).

## What this is
A new personal "world" site for Rohit Khatri (rohitkhatri.ai does not resolve yet). Owner brief: `clients/rohitkhatri/source/BRIEF.md`. Reference to beat: nesilnoble.com (study only).

## State
| Stage | Status | Where |
|---|---|---|
| 0 Intake | ✅ | repo Sarthak-artilect/rohitkhatri-revamp |
| 1 Crawl + baseline | ✅ | `reference/nesilnoble/` (crawl, ref-capture, REA `TEARDOWN.md`), `source/web/theaipreneurs-school/`, `audit/lighthouse/live-summary.md` (ref mobile 65 / LCP 6.4 s) |
| 2 Scaffold | ✅ | pages: home, `/collections/worlds/`, `/products/open-workshop/`; build passes |
| 3 Audit | ✅ | `audit/report/SUMMARY.md` |
| 4 Research | ✅ | `research/personal-world-references.md` (11 verified award refs) |
| 5 Direction + motion | ✅ draft | `design/DESIGN-DIRECTION.md`, `CHARACTER.md`, `STORYBOARD.md` — recommended concept A "Show Your Work" (The Inking) |
| ⏸ Owner gate | ✅ approved 2026-11-06 | A Show Your Work · hexagon glasses · yellow+ink+5 tints · build locally |
| 6 Build loop (home) | ✅ 3 rounds | r0 27 → r1 28 → **r2 33/40 (ship bar met)**; parity PASS; facts fixed by hand (dfbb141) |
| Preview | live (private) | https://claude.ai/artifact/EFsospbm1jWgBi86fVnH1D (home only) |

## Facts
Only ✅ rows in `source/FACTS.md`. No follower/subscriber numbers (45,000+ vs 2,499 conflict). Gaps in `source/missing.md`.

## Next
1. Sarthak reviews the homepage prototype; refine with `/revamp-page rohitkhatri home "…"`.
2. Collect Rohit's inputs (`source/missing.md`, incl. #15 first-person voice).
3. Then build Worlds (The Lift) and Open Workshop (The Shadow Board) pages.
4. Stage 9: feed the prerender plugin, stickyScene/drawStroke/chapterTint helpers and rig-render script back to the engine starter.
- Concept board (private artifact): https://claude.ai/artifact/VFPvL5Tb9BfeTmchCaJnJ2 · source design/board/index.html

## Open after round cap (owner review decides)
- HIGH-1 hair likeness in the close-up: critic r1 said scalloped = curly, r2 says smooth lobes = helmet; wants 6–8 uneven tufts, lower crown, side hair joining the beard as sideburns. Owner to judge before another redraw.
- MED: phone payoff dead band under doors; figure crops in REPEAT (desktop) and BEYOND (phone); hero door URL chips (keep only [confirm]); sleeve cap on raised pen arm.
- LOW: bubble clipped in phone close-up; merge 3 venture cards; merge Build/Collaborate/Talk tiles into one line.

## 2026-11-11 · V2 concept added (V1 untouched)
| Item | Where |
|---|---|
| V2 "Inside the Mind of a Builder" (reference-faithful to nesilnoble.com: fixed stage, one scrubbed timeline, head lid, tunnel, kinetic type, rail) | `clients/rohitkhatri/preview-v2/` (static, no build; GSAP/Lenis in `vendor/`) |
| Avatar V2 | `preview-v2/avatar.js` + `head-paths.js` (face r3 from the hf podcast photo; no glasses) |
| Both versions together | `node clients/rohitkhatri/versions/build.mjs` → `clients/rohitkhatri/dist-versions/` (chooser + v1/ + v2/, badges injected in copies only) |
| Preview (private) | https://claude.ai/artifact/GxW78bWkZNr5Tg3KEuaPhD · old V1-only link EFsospbm1jWgBi86fVnH1D kept |
| Parity | V2 PASS (`audit/motion-parity-v2/`) |
| Note | rohitkhatri.ai has no live site (root forwards to www, which has no DNS), so "the reference" = nesilnoble.com |
| Open | Rohit's OK for first-person voice; city for a "Based in" scene (used "Product at Microsoft" instead); contact email/links; music toggle not built (no audio asset) |
