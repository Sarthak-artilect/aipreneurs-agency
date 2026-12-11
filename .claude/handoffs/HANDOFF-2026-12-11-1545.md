# Session Handoff — Aipreneurs Agency
> Last updated: 2026-12-11 15:45 local · Handed off by /handoff
> Resume with: `/syncup` in this directory

<!-- resume-card v1 -->
**Project:** Aipreneurs Agency (`aipreneurs-agency`) · **Updated:** 2026-12-11 15:45 +05:30 · **Snapshot:** snap-20261211T101541Z-0903c6
**Task:** P0 hero: finish Version C as one polished prototype for Rohit's approval · **Workstream:** launch sprint 10 to 17 Dec
**Verified state:** `hero-lab/c-final/index.html` built on the original C (untouched). Review page published private: https://claude.ai/artifact/Tov8ioeKL666cVsiUNjw6x
**Verified state (cont.):** `LAUNCH-TRACKER.md` section 2a updated. Hero NOT approved by Rohit. Nothing committed, pushed or deployed. Green site untouched.
**Next 3:** 1. Rohit approves or sends back the final review (R6, R8 to R10) 2. Port it into the green site's own repo 3. Real-phone check
**Blockers:** Rohit's approval
**Decisions pending (owner):** D1, D2, D4 to D8 from the launch review · whether to commit and push the hero lab (about 17 MB)
**Key files:** `clients/the-aipreneurs/design/hero-lab/c-final/index.html`, `clients/the-aipreneurs/design/hero-lab/final-review.html`, `LAUNCH-TRACKER.md`
**Verification:** `node tools/check.mjs` on c-final, 4 sizes × 7 stops + reduced motion: 0 errors, 0 sideways, 0 text under 14 px; `tools/pace.mjs` 60 fps
**More:** see "## State right now" and "## Open questions / blockers" below
<!-- /resume-card -->

## What this work is about
The goal is to launch The AiPreneurs agency site and start client acquisition inside the sprint of 10 to 17 Dec 2026. The hero is the P0. On 10 Dec three working heroes (A, B, C) went out for a pick. On 11 Dec the owner chose Version C only ("The line") and asked for one finished prototype, "Version C, final review", to put in front of Rohit: same idea, look and scroll, with final wording, a stronger by-hand-to-on story and a better closing logo. The hero decision is what is holding the launch.

## State right now
- Done this session (2026-12-11):
  - **Version C, final review:** `clients/the-aipreneurs/design/hero-lab/c-final/index.html`. Built from `hero-lab/c/index.html`, which is untouched (sha256 `ceea8dd3…` before and after).
    - Words: headline kept; Build, Automate, Converse headings as the owner gave them; stage name as a tag ("01 Build") that matches the gate's label. New first-screen line, new Ahead line "One connected business, built to sell more." The unsourced "free working demo" is gone.
    - Story: each gate names what is manual ("Store · Manual", "Orders · Manual", "Replies · Manual") and then switches to "01 Build · On" in one clock-driven move (green runs tail to tip, flash, glow, line draws out). Work brakes for a manual gate and glides after a live one; each live gate stamps a chevron with a small press.
    - Logo: gates close up one after another, one pass of light, and work passes behind the mark unseen, leaving it stamped.
    - Foot: "Free · 30 min · opens WhatsApp" under the button; on phones the chapter tag and scroll hint share a row.
  - **Review page:** `hero-lab/final-review.html`, published private as "AiPreneurs hero: Version C final review" (https://claude.ai/artifact/Tov8ioeKL666cVsiUNjw6x, 28 files): live viewer (final and original, phone and desktop sizes), 2 recordings, 14 stage screenshots, wording table, before and after, checks, open points.
  - **Recordings and stills:** `hero-lab/rec/c-final-desk.mp4`, `c-final-phone.mp4` (37 s each); `hero-lab/shots/cf-*.jpg` (16).
  - **Checks passed (Chrome on this Mac):** 1440×900, 1280×620, 390×844, 320×568 at 7 scroll stops, plus reduced motion; scroll down, back and reload half-way; keyboard focus; 60 fps at phone size, also at 4× CPU slowdown. Hosted artifact opened in Chrome: page, viewer and scroll all work there.
  - **WhatsApp route:** the prototype's number matches `clients/the-aipreneurs/source/brand.json` and the green site's `client.json`; `wa.me` resolves. No message sent.
  - `LAUNCH-TRACKER.md`: 11 Dec note, D3 and A4 rewritten, section 2a items, R1 to R6 updated with the owner's decisions, new R8 to R10, limits.
  - Earlier the same session (10 Dec, see the archived handoff): launch review and tracker, hero lab with A, B, C and the comparison page (https://claude.ai/artifact/8S53Q2XfZ3mTvDJkMnYaS4), a `/gpt` consult about the hero (`gpt/snapshots/cons-20261210T114201Z-6f7b83.md`).
  - **Wording change after the owner's first look (11 Dec):** "By hand" replaced by "Manual" everywhere on screen (Today tag, gate labels, Today supporting line). Stills and both recordings retaken, checks re-run (same pass), artifact republished and opened in Chrome.
  - **Boxes drawn as order parcels (11 Dec, owner request):** tape strip and address label on each, no words or numbers; the smallest boxes were widened to 62 px so the chevron stamp clears the tape. Stills and both recordings retaken, checks and frame pace re-run (same pass, 60 fps), artifact republished.
  - **Public link on the owner's Vercel (11 Dec, owner request):** https://the-aipreneurs-hero-c.vercel.app, new project `the-aipreneurs-hero-c` in team Articlect, noindex header. Standalone final hero plus the still of the next section. Checked on the live URL at 4 sizes and reduced motion: same pass. The live site's project `the-aipreneurs-green` was not touched.
- In progress / half-done: nothing half-built.
- Not started yet: the build pass into the green site, real-phone testing, every other launch blocker (A1 to A3, A5 to A8, packages, outreach).
- Not tested: real iPhones and Android phones, Safari, Firefox, screen readers, whether anyone answers on WhatsApp.

## Key decisions made (and why)
- Owner, 11 Dec: Version C only; keep the black and green look, type, layout, parcels, three gates, scroll and the logo ending; no new directions, no more reference research. Reason given: the hero decision is delaying the launch.
- Owner, 11 Dec: headline stays "We put AI to work for growing brands."; scroll-driven motion is accepted for this hero (it sets aside November's "on a clock, never on scroll" here only); the button is the free growth audit over WhatsApp.
- Owner, 11 Dec, on seeing the final: "By hand doesn't look good"; chose "Manual" from four options (Manual · Off/On · Waiting · change the look). Do not bring "by hand" back on screen.
- Owner, 11 Dec: "the boxes which are coming should feel like they are orders"; chose parcels with no words over one caption or the word "ORDER" on every box (the word would not fit at 14 px on the small boxes).
- The final lives in `c-final/` and the original in `c/` is never edited → the owner's "preserve a separate copy" is met by leaving the baseline alone.
- The switch is clock-driven, triggered by scroll → it lands as one clean move at any scroll speed, and reverses when scrolling back.
- A gate further down the line speeds up past four waiting → the queue shows the next thing still manual without jamming back through a gate that is already on.
- Work is hidden behind the finished logo → the mark reads as the logo, not as three gates with parcels in the gaps.
- Two of the owner's supporting lines were edited and flagged, not silently changed: "We automate…" (agency voice) and the human handoff on Converse (voice rule in `source/content/voice.md`: always show the human step).
- "The same team, three steps ahead." was replaced: it was already listed as turned down in November, and the owner described Ahead as a connected business.
- No numbers anywhere in the scene (COPY.md bans figures in visuals; the owner bans invented results).
- Commit and push still left to the owner: the lab is about 17 MB with video.

## Files touched
- New this block: `clients/the-aipreneurs/design/hero-lab/c-final/index.html`, `hero-lab/final-review.html`, `hero-lab/rec/c-final-desk.mp4`, `hero-lab/rec/c-final-phone.mp4`, `hero-lab/shots/cf-*.jpg`.
- Changed this block: `hero-lab/tools/film.mjs` (a `c-final` walk-through added), `LAUNCH-TRACKER.md`, `HANDOFF.md`, `.claude/handoff-meta.json` (by the handoff script).
- From 10 Dec, still uncommitted: the rest of `hero-lab/`, `gpt/` consult files (git-excluded), archived handoffs.
- Not by this session: `M CLAUDE.md`, `?? clients/the-aipreneurs/intake/GPT_BRIEF (1).md`, `?? .claude/handoffs/HANDOFF-2026-12-08-1445.md`.
- Nothing in `../the-aipreneurs-revamp/`, any brand folder, `clients/the-aipreneurs/source/` or `intake/` was modified.

## Environment / setup notes
- Git (2026-12-11 14:51): branch `main`, last commit 00ad886 "Agency hub: brand map (18 brands, cards, decks), AGENCY.md, handoff card". Uncommitted: `M .claude/handoff-meta.json`, `M CLAUDE.md`, `M HANDOFF.md`, `?? LAUNCH-TRACKER.md`, `?? clients/the-aipreneurs/design/hero-lab/`, two archived handoffs, the intake brief.
- Local preview: from `clients/the-aipreneurs/design/hero-lab/` run `node tools/serve.mjs . 4520`, then http://127.0.0.1:4520/c-final/ (final), `/final-review.html` (review page), `/c/` (original). A server started in this session may no longer be running.
- Re-record: `node tools/film.mjs rec c-final <desk|phone>` (one at a time). Re-check: `KINDS=desk,phone,small,laptop node tools/check.mjs <outDir> <name> http://127.0.0.1:4520/c-final/ '<json steps>'`; add `REDUCED=1` for reduced motion. Scroll stops are shares of `#hero` height minus `#stage` height.
- Tools need the repo's `node_modules` (playwright, sharp) and the installed Chrome; ffmpeg is at `~/.local/bin/ffmpeg`. Node v26: Playwright close calls can hang (see the memory note).
- Republish the review page: artifact tool `publish_files`, slug `d91a9022-7cd4-49dc-8c46-ee5837558ef1`, with the last version id as `base_version` (live version after the parcel change `1796983355-521a`); `final-review.html` goes up as `index.html`.
- In `c-final/index.html` the story's timing is four lines near the top of the script: `BEAT`, `ON`, `CAM`, `LOCK` (shares of the scroll). The words are plain HTML above it.
- Redeploy the public hero link after any change to `c-final/`: `sh tools/stage-final.sh` in `hero-lab/`, then `vercel deploy --prod --yes --scope articlect --cwd deploy/the-aipreneurs-hero-c` (the folder holds the project link in `.vercel/`, git-ignored).
- gh: push as Sarthak-artilect (one-off token helper), never AIPRENEURS07.

## Next steps (ordered)
1. Rohit opens the final review and approves it or sends it back; settle R6 and R8 to R10 in `LAUNCH-TRACKER.md` section 2a (Today line, "built to sell more", human handoff, first-screen line).
2. After approval: port the hero into the green site in its own repo and session (`../the-aipreneurs-revamp`), through its review loop; commit the green folder first (D7); align the live hero button wording (R4) and Rohit's credential line (R7).
3. Check on a real iPhone and Android phone, Safari and Firefox, before go-live.
4. Owner answers D1, D2, D4 to D8; then the rest of the sprint in `LAUNCH-TRACKER.md` section 6.
5. If the owner wants the lab in git: decide whether `hero-lab/rec/` and `hero-lab/research/shots/` are committed or ignored, then commit and push.

## Open questions / blockers
- **Rohit's approval** of Version C, final review. The hero is not approved.
- Wording for Rohit: "built to sell more" against the no-revenue-promises rule (softer option: "ready to grow"); the human handoff on the Converse line; the new first-screen line; the Today line.
- Short screens: at 1280 × 620 the headline steps down to 44 px and the gates to about half size; at 320 px wide the stage headings are 20 px. Passing, not yet judged by Rohit.
- Rohit's original desktop and mobile reference images were never found on this machine.
- D1, D2, D4 to D8 from the launch review are unanswered.
- The full ChatGPT context (`gpt/CHATGPT_CONTEXT.md`, 8 Dec) is stale; refresh with `/gpt` only if the owner wants it.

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
