# Session Handoff — Aipreneurs Agency
> Last updated: 2026-12-12 17:08 local · Handed off by /handoff
> Resume with: `/syncup` in this directory

<!-- resume-card v1 -->
**Project:** Aipreneurs Agency (`aipreneurs-agency`) · **Updated:** 2026-12-12 17:08 +05:30 · **Snapshot:** snap-20261211T130736Z-060625
**Task:** Version C pass 3 (12 Dec): brand greens, new hero words, statement off the page, founder after the film; evening: no cover, sunset gradient on Ahead · **Workstream:** hero P0
**Verified state:** https://the-aipreneurs-hero-c-v2.vercel.app serves pass 3 (noindex). v1 link and production untouched. Hero NOT approved by Rohit. Tag `hero-c-review-2` = before pass 3.
**Verified state (cont.):** Local, last build: loop steady 304–309/s through tab switches; page desk+phone 29 screens each, 0 errors/sideways/text<14 (reduced, 4 sizes: afternoon build).
**Verified state (git):** commit 5f2debd on `main`, 9 ahead of origin, not pushed. Live: HTML is the last build (no cover, c-hue in); the live page walk never finished on today's slow link.
**Next 3:** 1. Owner checks v2 in a real browser and phone, sends it to Rohit 2. Rohit approves or sends back (D3, the Ahead headline) 3. Port into the green site's repo via its review loop
**Blockers:** Rohit's approval
**Decisions pending (owner):** push the 9 commits or not · sticky meter's "Today" at the founder · D1, D2, D4 to D8
**Key files:** `clients/the-aipreneurs/design/hero-lab/REFINEMENT-2026-12-12.md`, `clients/the-aipreneurs/design/hero-lab/full-site/preview/src/sections/hero-c/run.js`, `LAUNCH-TRACKER.md`
**Verification:** `hero-lab/tools/`: `walk.mjs` (REDUCED, HERO, NAVTIMEOUT), `loops.mjs`, `cover-check.mjs` (SLOW=1), `seam-check.mjs`, `cursor-check.mjs`, `film.mjs full-r2`; `rec/full-r2-*.mp4`
**More:** see "## State right now" and "## Open questions / blockers" below
<!-- /resume-card -->

## What this work is about
The goal is to launch The AiPreneurs agency site and start client acquisition inside the sprint of 10 to 17 Dec 2026. The hero is the P0. On 11 Dec the owner chose Version C ("The line"), a finished prototype went out for Rohit inside a full copy of the site (https://the-aipreneurs-hero-c.vercel.app). Later on 11 Dec the owner, happy with the direction, sent a refinement brief: fix the hero animation that runs too fast after the page has been open a while, lighten the TODAY / NEXT / AHEAD watermark, turn the stage white from Next until the green of Ahead, and give the whole homepage one spacing and type system. No redesign. That pass is done and live on a second link; Rohit's approval is still the gate.

## State right now
- Done 2026-12-12 (evening), owner's two asks: the green opening cover is **off again** (markup, styles and script removed from hero-c; the page opens on the stage with the header), and the Ahead field is the **sunset gradient** the removed statement section had (aurora ramp, night at the top, glow rising from under the line; `.c-hue`, opacity `--c-ahead`, gate base fill fades with it). Hero stages and whole page desk + phone clean, loop steady; redeployed to v2; report §8; commit 5f2debd.
- Done 2026-12-12 (afternoon), pass 3 on the owner's brief, all in `clients/the-aipreneurs/design/hero-lab/` (report `REFINEMENT-2026-12-12.md`):
  - **Brand colours** (`hero-c/run.js`, `section.css`): the glow green (#2bd57e) is out of the hero but for a hairline highlight; gates and the mark are the brand gradient (band-3 #004a30 → band-2 #007049), the logo's green on black (#05a862, hero-d's), and white on the green field (the brand's logo-on-green, as the cover); the field is band-3; halos .05 on black, none on white; the hero button is the site's emerald CTA (white type), white with emerald type on the field and on the film's end; the turn to green is shorter (p .79 to .865, words flip .83 to .855).
  - **Green opening cover restored** (hero-d's, `section.js` markup, `section.css`, `cover()` in `run.js`): wordmark then the three lines at .9/1.5/2.1 s, held to 3.6 s, rises off the top by about 5 s; any input hurries it (about 1 s); none with reduced motion, no script, or a page opened part-way down. The cover plays from CSS before the script arrives (a slow link showed a blank green screen on the first live check); the script joins the page clock, never replays, fonts waited .6 s at most; CSS failsafe at 7 s.
  - **Hero words** per the brief (table in the report §3): Today "Your business is growing. Your workload is growing with it."; Build / Automate / Converse; Ahead "More sales. Higher profit. Lower costs." (owner's headline; Rohit to confirm as a promise).
  - **Home page order** (`src/pages/home.js`): statement (the hype story) removed; cover → hero → offer → film "Stay three steps ahead." → founder → the rest. Founder carries `data-chapter="1"` for the sticky meter; its phone lid is shorter (`founder/section.css`).
  - **Tools**: `cover-check.mjs` (SLOW=1 simulates 50 KB/s), `seam-check.mjs`, `timing-check.mjs`, `resource-timing.mjs`, `film.mjs full-r2`, `walk.mjs` NAVTIMEOUT. Evidence: `shots/before-r2`, `shots/after-r2` (PAIRS-colour-*.jpg, SHEET-full-*.jpg), `shots/qa-r2` (sizes, reduced, seam, slow), `shots/live-r2`, `rec/full-r2-desk.mp4` (54 s), `rec/full-r2-phone.mp4`.
  - Deployed twice to `the-aipreneurs-hero-c-v2` (last: with the CSS-first cover). Committed ca59651 (not pushed).
  - Known: today's connection to Vercel from Chrome was slow (HTML 1.5 to 4.6 s, CSS and scripts 5 to 7 s in Playwright, while curl fetched each in .27 s); the live loop test and the live HTML passed; the live whole-page walk timed out and is being retried with a 120 s navigation timeout.
- Done 2026-12-12 (morning), owner report "the Scroll cursor does not show over the hero": the hero-c `#hero` section had no `data-cursor` zone (the old hero-d root had one), so the desktop disc never appeared there. Fixed in `hero-c/section.js` (`data-cursor="Scroll"`) and `run.js` (the hero's `data-scheme` follows the room, so the disc's ink is white on black and green, black on white; it still steps aside over the CTA). New `tools/cursor-check.mjs`; shots `shots/qa/cursor-hero-*.jpg`, `shots/live/cursor-hero-*.jpg`; report §7. v2 redeployed and checked on the live URL. Commit addd54b.
- Done the evening before (2026-12-11), all in `clients/the-aipreneurs/design/hero-lab/`:
  - **Animation glitch, root cause and fix** (`full-site/preview/src/sections/hero-c/run.js`). The scene loop was a rAF chain guarded by a flag; the stage's IntersectionObserver and `visibilitychange` each flipped the flag and queued a new frame without cancelling the one already queued. A hidden tab runs no frames, so hide and show arrive with no frame between: the old frame survived, a new one joined it, two loops stepped the clock, then three. Fix: one `start()`/`stop()` pair that cancels the queued frame, newest IO entry wins, `pageshow` restart, dt clamped 0…50 ms, the film loop pauses on a hidden tab. Reproduced with `tools/loops.mjs` (fires hide+show with no frame between): old build 309 → 675 callbacks/s, new 304 → 304, same on the live v2 URL. Headless Chrome never really hides a tab, so the real-tab case is the simulation plus the code, not seen live.
  - **Watermark**: stroke 13 % white → 8 % of the current ink; 31vw → 27vw (phone 34vw, 1svh lower).
  - **The room**: black (Today) → white as the first gate switches on (p .19–.27) through Build, Automate, Converse → the existing Ahead green (p .79–.89; words flip to white at .86–.89). The loop writes `--c-bg --c-ink --c-brand --c-vig --c-paper` on `#hero`; all hero CSS and every canvas colour read them (`tone(night, paper, ahead)`); the site header follows (paper on white, night otherwise); the film loop no longer sets the header above the offer. Button stays glow green with an ink hairline on white. Reduced motion unchanged (one green still).
  - **Homepage rhythm** (`src/styles/tokens.css`, `type.css`, section CSS): `--section-y clamp(84px,12.5vw,192px)`, new `--head-gap`, `--card-pad`; h2 7.5vw → 6.4vw (cap 112), h1 11vw → 9vw (cap 156), display line-height .94; pillars/process/cases/faq/read-more/galaxy heads on the tokens; process ghosts 18vw/.06; FAQ rows 72 px; phone pillars cards roomier; hero copy a little more air.
  - **New review link**: https://the-aipreneurs-hero-c-v2.vercel.app, Vercel project `the-aipreneurs-hero-c-v2` (team Articlect), built with `sh tools/stage-final.sh the-aipreneurs-hero-c-v2`. The v1 project and link are untouched; git tag `hero-c-review-1` marks v1's code. Production (`the-aipreneurs-green`) untouched.
  - **Tools** (`hero-lab/tools/`): `loops.mjs` (frame-callback counter, HEADFUL=1 opens a window), `walk.mjs` (every section at desk/phone/laptop/small/tablet/wide, HERO=1 hero only, REDUCED=1, reports errors, sideways, text < 14 px), `sheet.mjs` (contact sheet), `pairs.mjs` (before/after), `film.mjs full`, `stage-final.sh [project]`.
  - **Evidence**: `shots/before/`, `shots/after/` (incl. `PAIRS-desk.jpg`, `PAIRS-phone.jpg`, `SHEET-after-*.jpg`), `shots/qa/` (4 sizes + reduced), `shots/live/` (v2 URL), `rec/full-desk.mp4`, `rec/full-phone.mp4`. Report: `REFINEMENT-2026-12-11.md`. Tracker: top note + §2a row + limits.
  - Committed: e4d15be (not pushed).
- In progress / half-done: nothing half-built.
- Not started yet: the review loop on the full-site copy (critic, fact check, conversion review), the port into the green site, real-phone testing, every other launch blocker (A1 to A3, A5 to A8, packages, outreach).
- Not tested: real iPhones and Android phones, Safari, Firefox, screen readers, a real hidden tab in a real browser (see above), whether anyone answers on WhatsApp.
- Earlier the same day (archived handoff `.claude/handoffs/HANDOFF-2026-12-11-*.md`): Version C final, the review page artifact, the first full-site copy and v1 link, the Vercel email block and its fix.

## Key decisions made (and why)
- Owner, 11 Dec evening (the brief): refine, do not redesign; keep headline, Version C mechanics, parcels, manual-to-on story, service copy, Ahead ending and logo. Every change in this pass stays inside that.
- New Vercel project for v2 instead of overwriting v1 → the brief says to preserve the current live version until the update passes review; Rohit may still be looking at v1.
- White arrives with the first switch-on (p .19–.27), not at the Today beat → the brief wants Today black and Next white; the gate lighting the room is the one moment that makes the change read as story.
- Words flip black → white late in the green turn (p .86–.89), after the field is dark → avoids grey-on-green; leaves one short crossfade moment (open point for Rohit).
- Button stays glow green on white (with a 12 % ink hairline) rather than the site's emerald CTA → the offer section below already puts the same glow button on pale green; one button through the whole hero.
- Loop fix is structural (cancel on stop, one owner), not a speed clamp → the brief asked for the root cause; a clamp would hide a loop count that keeps growing.
- Heading scale stepped down site-wide instead of per section → one scale, hero loudest, matches "consistent hierarchy"; no section's content or layout changed.
- Headless-only evidence for the tab case is stated as such in the tracker and report → never claim a test that was not seen.
- Commits made, push left to the owner → the morning handoff recorded push as the owner's call; nothing has changed that.

## Files touched
- Pass 3 (12 Dec): `hero-c/{section.js,section.css,run.js}`, `src/pages/home.js`, `founder/{section.js,section.css}`, `hero-lab/tools/{cover-check,seam-check,timing-check,resource-timing}.mjs`, `film.mjs`, `walk.mjs`, `REFINEMENT-2026-12-12.md`, `LAUNCH-TRACKER.md`, evidence folders above.
- `clients/the-aipreneurs/design/hero-lab/full-site/preview/src/sections/hero-c/run.js`: loop ownership, room colours, header hand-off, film loop pause.
- `…/hero-c/section.css`: colours on `--c-*` variables, watermark, vignette, spacing.
- `…/src/styles/tokens.css`, `type.css`: rhythm tokens, heading scale, line-heights.
- `…/src/sections/{pillars,process,cases,faq,read-more,galaxy}/section.css`: heads on `--head-gap`, card pad, ghosts, FAQ rows, phone cards.
- `hero-lab/tools/loops.mjs`, `walk.mjs`, `sheet.mjs`, `pairs.mjs` (new); `film.mjs` (+ `full`); `stage-final.sh` (project argument).
- `hero-lab/REFINEMENT-2026-12-11.md` (new report); `hero-lab/shots/{before,after,qa,live}/`, `hero-lab/rec/full-*.mp4`.
- `LAUNCH-TRACKER.md`: evening update note, §2a state line, refinement row, limits.
- `CLAUDE.md`: session-continuity block (added by the handoff hook earlier today).

## Environment / setup notes
- Branch `main`; last commit addd54b "Hero C: Scroll cursor disc over the hero…"; 5 commits ahead of `origin/main` (0ffdcde, bd25e47, e4d15be), not pushed. `git status`: only `HANDOFF.md` / `.claude/handoff-meta.json` (this refresh) and the untracked duplicate `clients/the-aipreneurs/intake/GPT_BRIEF (1).md` (byte-identical to `gpt/imports/unidentified-7dc08e21.md`, safe to delete).
- Local preview: `vite build` from `hero-lab/full-site/preview` (uses the agency repo's `node_modules`), then `node hero-lab/tools/serve.mjs full-site/preview/dist 4520`. The Vite dev server does not work here (SSR prerender fails on gsap's default import); build + static serve is the way. A serve.mjs on 4520 may still be running from this session.
- Media: `full-site/preview/public/` is git-ignored; `stage-final.sh` copies it from the live site's folder (read only) when missing.
- Ship: `sh hero-lab/tools/stage-final.sh the-aipreneurs-hero-c-v2` then `vercel deploy --prod --yes --scope articlect --cwd hero-lab/deploy/the-aipreneurs-hero-c-v2` (Vercel CLI logged in as sarthak-artilect; `.vercel/` is git-ignored). Repo git email set 11 Dec; keep it or Vercel blocks the upload.
- Screenshots/recordings use the Mac's Chrome through Playwright (`CHROMIUM` env overrides); `ffmpeg` on PATH for recordings. Node 26: `timeout` is not on this shell.

## Next steps (ordered)
1. Owner opens https://the-aipreneurs-hero-c-v2.vercel.app in a real browser, leaves the tab, comes back, scrolls the hero; checks a phone; then sends v2 to Rohit (or v1 and v2 side by side).
2. Rohit approves or sends back: D3 plus R6, R8 to R10 wording, and the crossfade moment (keep or flip the words earlier).
3. After approval: port the hero (and the rhythm tokens, if wanted) into the green site in its own repo and session (`../the-aipreneurs-revamp`), through its review loop; commit the green folder first (D7); align R4 and R7.
4. Real iPhone and Android, Safari, Firefox before go-live.
5. Owner answers D1, D2, D4 to D8; decides whether to push the five commits; then the rest of the sprint in `LAUNCH-TRACKER.md` §6.

## Open questions / blockers
- **Rohit's approval** of Version C (now the refined v2). Not approved.
- Wording for Rohit: "built to sell more" (no-revenue-promises rule), the Converse human handoff, the first-screen line, the Today line.
- Crossfade moment at p ≈ .85–.87 in the white-to-green turn (dark words on mid green for a few per cent of scroll): keep, or flip the words earlier at the cost of white on light green.
- The tab-switch bug was reproduced by simulation (hide+show with no frame between), not in a real hidden tab; one look in a real browser closes that.
- The full-site copy has not been through the site's review loop and is not the production build; the film section still says "Stay three steps ahead.".
- Three commits not pushed; two Vercel review projects now exist (v1 and v2), both noindex.
- Rohit's original reference images were never found on this machine.
- D1, D2, D4 to D8 unanswered.

## Agency site (Development Engine) — history
## State
| Stage | Status |
|---|---|
| 0 Intake | ✅ repo Sarthak-artilect/the-aipreneurs-site (private) |
| 1 Brief | ✅ BRIEF.md complete; source/ by dev-brief-analyst; missing.md |
| 2 Scaffold | ✅ single page `home`, primary action book (WhatsApp stand-in) |
| 3–5 | ✅ CONVERSION-PLAN, research (service-fit, seo-aeo-geo-plan, ai-services-agency-references), DESIGN-DIRECTION r2 + COPY r2 |
| Owner gate | ✅ approved 2026-10-28: concept B Three Lanes · marigold #FFB224 · H1 "Find out where AI fits your brand." · lane checks confirmed · add-to-plan ON · human node = Rohit |
| 6 Build loop | ✅ home launch-ready: r0 critic 31/40 · CRO 18/20 (★#5) · facts pass → r1 critic 34/40 · CRO 20/20 · facts pass. Then hand fixes: law-6 node before card, chapter heads unlinked |
| 7 Launch pack | ✅ Lighthouse preview mobile 95 / desktop 100 (audit/lighthouse/SUMMARY.md) · audit/after/ shots · PRESENTATION.md · IMPLEMENTATION.md · MEASUREMENT §2 final · LAUNCH-CHECKLIST partly ticked. **No staging URL yet** (no Vercel access in the cloud run) |

## Owner still owes
Calendar booking link · Rohit (and team) photos · sample action plan · reply time · privacy/legal (name, GSTIN) · proof pass (which LIVE portfolio projects, client naming) · socials.

## Open issues (from the last review round, not yet fixed)
| Sev | Issue | Fix |
|---|---|---|
| MED | Only hero + Three Lanes are prerendered; header and every section after are client-rendered (SEO, mobile TBT 230 ms) | Prerender all sections in vite.config.js like three-lanes |
| MED | Three Lanes, 390 px: stage caption H2 sits under the sticky ask bar during the drop | Fade `.lanes__cap` in at dropEnd on phones, or hold the sticky bar until the stage sticks |
| MED | Three Lanes, 1440 px: left caption scrolls under the header pill at the end of the hold | Desktop exit `hold.to(cap, {opacity:0, y:-16}, 0.92)` |
| MED | Chapter checks lack a visible tap affordance; chapter animation sets "reviewing" by itself | 44 px rows, ring → mint "in your plan", drop the auto "reviewing" in chapters |
| LOW | Hero lanes end state shows all six "found" words at once | Show the word only on the active check, or move all to "in your plan" |
| LOW | a11y `heading-order`: plan card h3 before the section h2 | Reorder or make the card title a `p` |
| — | robots.txt, sitemap.xml, 404, OG image G7, GTM + consent | Production step 2–3 in IMPLEMENTATION.md |

## Later tracks
- Generated stills/loops from the DD shot list: produce LOCALLY (Magnific / Nano Banana), not in the cloud run.
- SEO-PAGES side track (22 phase-1 pages, Astro on Cloudflare): research/seo-aeo-geo-plan.md + engine library/seo/SEO-PAGES.md.

## Gotchas
- source/collections.json must be an array with product_handles (analyst wrote an object once; fixed).
- Engine workflows use relative paths: run them from this folder, never from Development-Engine.
- After Run B, fast-forward main locally from any claude/* branch.

## Round 2 (2026-10-28, local)
- Run B (cloud): home passed r1 — critic 34/40, CRO 20/20, facts pass; launch pack written (head f6302bf).
- Owner: host = **Cloudflare Pages**; round 2 = make it futuristic.
- Media r2 (Magnific, 1,375 credits, 20,060 left): 5 chapter stills + hero field + OG base (Nano Banana Pro), glow loop 5 s (Kling 2.5). Commit 3c9af58.
- Wired (6b08605) → review: critic 32/40 (2 HIGH), CRO 20/20, facts pass → fix round (2f91ce3): plan glow contained, hero alive at first paint, picks on all 11 CTAs, CTA handover, Rohit named on the call. Lighthouse mobile 98 / desktop 100, LCP = H1. Fix round NOT re-scored (max 2 rounds reached).
- Next options: Cloudflare staging (noindex) · SEO-PAGES phase 1 · owner confirms promise lines C19/C20/C21/C34/C35 + sends sample plan, photos, calendar link.
