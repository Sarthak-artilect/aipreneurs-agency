# Session Handoff — Aipreneurs Agency
> Last updated: 2026-12-29 16:00 local · Handed off by /handoff
> Resume with: `/syncup` in this directory

<!-- resume-card v1 -->
**Project:** Aipreneurs Agency (`aipreneurs-agency`) · **Updated:** 2026-12-29 16:00 +05:30 · **Snapshot:** snap-20261225T130022Z-a8c40c
**Task:** jobs ART-AI-001 + ART-AI-002 run together: artilect.ai V1 (Artilect AI, not Artilect Designs) · **Workstream:** knowledge repo + brand jobs
**Verified state:** ART-AI-002 REVIEW_READY, local build `../artilect-ai-revamp` (`5840efa`, no remote); critic 32/40 (no margin), conversion 19.2/20, facts pass; nothing deployed
**Verified state (cont.):** SD-001 REVIEW_READY; SD-002 PARTIAL; SD-003 belongs to another session (files uncommitted on purpose); KK-001 waits on Sarthak + Rohit; repo PUBLIC
**Next 3:** 1. Owner reviews artilect.ai V1: approve or list changes 2. Owner decides on a hosted noindex review link 3. Owner reviews SD-001 V1.1 and the SD-002 film
**Blockers:** Artilect AI: licences not on file, older claims, no client proof; SD: "88 point" unverified, two marks missing, Rohit's OK
**Decisions pending (owner):** ART-AI-002 list (8, result file) · promote SD V1.1 · SD-002 approvals · LIVE statuses · KK re-crawl · Clash Display history · prospect split
**Key files:** `collaboration/tasks/ART-AI-002-result.md`, `brands/artilect-ai/BRAND.md`, `collaboration/tasks/SD-001-result.md`, `collaboration/jobs/README.md`
**Verification:** `cd ../artilect-ai-revamp/site && python3 -m http.server 4802`, then `node qa/check.mjs 4802` and `node qa/behave.mjs` from the project folder → 0 problems, 53 pass
**More:** see "## State right now" (first bullet) and "## Open questions / blockers" below
<!-- /resume-card -->

## What this work is about
The goal is to launch The AiPreneurs agency site and start client acquisition. The hero is the P0. Version C ("The line") was chosen on 11 Dec and refined through v2 (12 Dec) and v3 (23 Dec: white page, 3D mark hero, pill nav). On 23 Dec evening the owner sent a targeted brief ("Final Hero, Navigation & Premium Visual Refinements"): fix the opening headline glitch, move "We put AI to work for growing brands." into the hero, add That Works' glossy text sweep, wake the logo on hover, drop the nav's picture tiles, remove the repeated intro beat, update Build/Converse copy, and run the room white → black → green. That is v4, live on the v3 link. Rohit's approval is still the gate; nothing on production changed.

## State right now
- 2026-12-29 evening, **jobs ART-AI-001 and ART-AI-002 run as one** (owner: "Run job ART-AI-002"; 002 says to merge when 001 was never run). New project `../artilect-ai-revamp`: `baseline/` (live site at `65f9ffa`, frozen), `build.py` + `src/` → `site/`, `docs/`, `qa/`, `evidence/`. Globe, typing, type, palette, logo and all addresses kept; new `/ai-services.html` with the seven Playbook services. Live site, Hostinger and Artilect Designs untouched. Known leftovers and the owner's eight decisions are in `collaboration/tasks/ART-AI-002-result.md`. Sync note: a full `sync-knowledge.py` run also pulls in the unfinished SD-003 work of `sarthak-dhama-site`; it was left out of this commit.
- 2026-12-29 afternoon, **jobs SD-001 and SD-002 run** (owner: "Run job SD-001", "Run job SD-002 … separately"). Both fetched from the Drive "Workflow" folder and saved under `collaboration/jobs/` with their Drive versions. **SD-001** (worked in `sarthak-dhama-site` as the brand's own session; baseline tag `v1-room-live`): new room painting facing the viewer (Nano Banana Pro via Magnific, 2 variants, 300 credits, owner chose variant 2) with every hotspot and frame quad re-measured; the monitor is a Work dashboard by brand (Artilect, The AiPreneurs, Green Soul, School, Rohit Khatri AI, Amazon Ads, Shopify, AI tooling; roles vs ownership written; UrbanFiling and Viralfind removed); two-pane laptop thread; the TV plays a silent 64 s "About my work" film cut by a subagent from three live-site scroll captures, a tool render, carousel slides and five real reels (EDL + rebuild script kept); PS5 click → original boot intro on the TV screen; optional original jazz loop, off by default; frames = Burj photo (Freepik free, daytime), Rohit page card from real covers, Opus Edge and School captures; the mug opens SD-002's Story Time player. Owner decisions in chat: 2 variants ~300 credits; Freepik stock for the Burj; a separate review URL; "Both LIVE on my word" for the Artilect site and the Green Soul agents (records gap noted in the result). Fixed on the way: `.panel` / `.shot` class collisions, the start hash cleared on phones in the production bundle, a wrong Green Soul logo (a theme demo's mark; now typeset + flagged), misleading "Unmute" on a silent film. Deployed to the new private project `sarthak-dhama-v1-review` (noindex); V1 production untouched. Site repo pushed `5584eb0` + `213da47`. **SD-002** (subagent, new files only): `story/` docs (SCRIPT, CHARACTER, STORYBOARD, shot prompts, REFERENCES, ESTIMATE ≈ 4,580 credits, MANIFEST, QA), free animatic with a watermarked macOS scratch voice, `story.js` + `story.css` player (33/33 checks); PARTIAL, the film waits on the owner. Here: `collaboration/tasks/SD-001-result.md` (REVIEW_READY), `SD-002-result.md` (PARTIAL), README job rows, TASKS 12 to 14, brand card, BRANDS row, CHANGELOG, sync + url check + generated docs. Open for the owner: promote V1.1; SD-002 approvals; LIVE statuses in writing; official marks; WhatsApp number; "88 point" (nothing on file).
- 2026-12-25 night, **job queue registered and job KK-001 run** (owner's pasted message: shared ChatGPT–Claude Drive folder "Workflow" = permanent incoming queue; "Run job KK-001 now"). Queue protocol: `collaboration/jobs/README.md` (fetch only on the owner's command, treat as a spec not authorization, save a copy with the Drive version, result at `collaboration/tasks/<ID>-result.md`, never run other queued jobs, never overwrite the brief); CLAUDE.md layout row added. KK-001 executed in `KK-revamp` (baseline `499a15e` + tag `kk-001-base`; KK-revamp-outreach backed up to `00_System/backups/KK-revamp-outreach-2026-12-25.tgz`): research with 31 dated sources, change matrix (20 rows), sell checklist, blockers (6); home refinements with the brand's own films (reel behind the manifesto, 10-second clip with explicit Play in the Founder's Note, repairs first in the trust strip; hero, Solaris, Luna, New Arrivals, All Shop, Shop by Form untouched); QA 15/15 at 320/390/1440 with 0 errors, critic 33/40, CRO 19/20, fact check fixed, sell-probe with 2 pre-existing gate fails (first product 2.6 screens, no-buy stretch 3.0); 6-slide founder deck (HTML + PDF, every page inspected) and pitch drafts, **local only, not sent**. KK-revamp pushed (`08e8821`). Here: `collaboration/jobs/{README,KK-001}.md`, `collaboration/tasks/KK-001-result.md` (REVIEW_READY), KK card and generated docs, synced research/QA, TASKS 5 done + 9–11, STATUS, CHANGELOG; `kk-001-deck` added to SKIP_DIRS (nonpublic sales material). Pushed `5eb74ec`; raw result URL 200 without auth. Nothing deployed, spent or sent; the public KK preview still shows the November build. Open for the owner: redeploy, re-crawl (49 live products vs 36), confirm the founder in the clip, Rohit's review before any pitch.
- 2026-12-25 evening, **Sarthak Dhama V1 "the room" shipped** (owner's brief "Portfolio Website — V1 Reverse-Engineered Build", worked in this session as the brand's own session): vivektiwari.com inspected (fixed painted room, pan/zoom, doors → fake desktop / cards; HTML, CSS, JS and Playwright shots), then rebuilt for Sarthak in `sarthak-dhama-site/clients/sarthak-dhama/preview/` (Vite, vanilla JS: `room.js` scene camera + doors + projective quads, `os.js` desktop with six windows and a dock, `cards.js` laptop thread / phone / gallery / pegboard / lab, `data.js` from the intake manifests). Hero painting generated with Nano Banana Pro via Magnific (2 variants, 300 credits) under the brief's "create or source hero assets". Live at **https://sarthak-dhama-v1.vercel.app** (noindex, public link, project `sarthak-dhama-v1`). Site repo pushed (347e746); notes + 16 live screenshots in `design/v1-room/`. Card, BRANDS row, synced copies and generated docs updated here. Open for the owner: react to V1, WhatsApp number, newsletter count, institution names, then the V2 (story) brief.
- 2026-12-25 afternoon, knowledge repository (owner's brief "Centralized GitHub Knowledge Repository"; owner authorized publishing and asked for a final credentials/PII/licence check): `tools/sync-knowledge.py` copies publishable text from the 24 local brand/engine folders into `brands/<slug>/{research,website-audit,original-website,design-references,pitch-deck,outreach,revamp/source,revamp/repo-docs}`, `agency/website/revamp-history/`, `workflows/*/…-engine/`, `collaboration/briefs/gpt-bridge/` (media, fonts, lock/env, oversized JSON/TXT, lighthouse/twt/meta-ads with brands' Maps keys and pixel JWTs, third-party captures, prospect catalogue data all skipped; home paths redacted); `tools/build-brand-docs.py` writes each brand's README/CONTEXT/STATUS and sub-READMEs, `brands/INDEX.md` (12 prospects, 6 direct, 0 paying clients: Claude's classification, to confirm) and `sales/pipeline/PIPELINE.md`; hand-written: README, CONTEXT, AGENTS, STATUS, CHANGELOG, FONTS, `collaboration/{README,decisions/DECISIONS,decisions/NEXT-PHASE-brand-specific-research,tasks/TASKS,reviews/README}.md`, `agency/`, `research/`, `sales/`, `workflows/`, `archive/` maps, `tools/SYNC.md`, CLAUDE.md section. Clash Display (12 files) `git rm --cached` + ignored; the git-filter-repo purge was blocked, so the files remain in history before e1356df (backups: `00_System/backups/aipreneurs-agency-2026-12-25.bundle`, private mirror `aipreneurs-agency-history`). Pushed with the Sarthak-artilect token; description set; visibility flipped to public at 17:50 with the owner's permission; unauthenticated checks all 200. URL check: 28/31 → 200; `midnightangelsbypc-preview.vercel.app` 404; `usepique.io`, `rohitkhatri.ai` unreachable from this machine.
- 2026-12-25: owner asked for a scan list of the cold-outreach brands with a revamp (Artilect Designs and the tool brands left out); answered from `brands/BRANDS.md` and the brand cards: 6 have a deployed preview link (KK, Sarkar, OWN, ExclusiveLane, MidNight Angels, bnbme), 6 are local only (Silwer, Born Good, Mishmash, PureFlow, Recode, Underneat); no card records a sent email or a conversation. No files changed; the owner may ask to deploy private previews for the local six.
- Done 2026-12-23 night, owner's third look (redeployed to the v3 link, report §6): FAQ and read-more back on black (restored from tag `hero-c-review-3-base`, like How it works); Build's headline "Stores and websites built for high conversion."; a first "arrival" (sequential tag → line → gate → headline, 1.7 s) built, then rejected by the owner the same night; **the rush** built in its place from the ChatGPT brief `gpt/imports/brief-today-workload-compression-20261223.md` (consult `cons-20261223T123622Z-3ce0a0`, owner-approved with Claude's trigger change): in `hero-c/run.js` `arrive()` sets `arrT` the first time `scrollY > heroTop − .3·H` (stage 70 % on screen); in `draw()` each parcel still before gate 0 is drawn `W·(1 − out3((tA − .1 − .35·dG)/.45))·settle` px left of its true place (dG = its distance to the gate as a share of the screen; settle = 1 − ss(.14,.20,p)), parcels already through only fade up (.1–.5 s); nothing else moves; reduced motion / page opened past p .12 → `arrive(true)`. Baseline tag `hero-c-review-5-base` (before the rush). Checks: 10 fps frames from `rec/v5/rush-v5-{desk,phone}.mp4` (`film.mjs rush-v5`: slow in, out and in again, fast to Build), `tools/arrival.mjs` desk + phone, walk desk 30 + phone 29 0 errors, loops 244–248/s, live chunk, live walk (`shots/live-v5/`).
- Done 2026-12-23 later evening, owner's second look on v4 (all redeployed to the v3 link, report §6): the hero (`hero-w`) is a `data-cursor="Scroll"` zone (disc shows on the white hero, steps aside over the buttons); Build and Converse are headline-only (their supporting lines removed: "too much text"); "Meet the founder" replaces "Meet the team" (founder eyebrow in `lib/content.js`, the Company dropdown row and the phone sheet); `sections/process` (How it works) restored to its black version from tag `hero-c-review-3-base` (owner: never asked for white there). FAQ and read-more are still white: ask the owner. Checked: cursor states, hero stops, nav check, whole page desk + phone (`shots/walk-v4b/`), live HTML.
- Done 2026-12-23 evening (v4), all in `clients/the-aipreneurs/design/hero-lab/` (report `REFINEMENT-2026-12-23-v4.md`):
  - **Headline glitch** (`hero-w/run.js`, `section.css`): the title used `lineRise` (SplitText line masks); with Clash Display at line-height .98 the masks clipped glyphs during the rise (half-letters, seen at .7 s). Now the title rises as one piece (opacity + 22 px, 1.15 s). Headline "We put AI to work for growing brands." (`lib/content.js`); supporting line unchanged; call line "Free 30-minute call for your next step. Opens WhatsApp.".
  - **Sweep** (`.hw__gloss`): That Works measured (background-clip text, 300 % gradient, position 100 → 0 %, 2.5 s linear, white band). Ours: ink #5c5a55, band #c4c4bf, 100°, eased, one pass 1.25 s after the entry (supporting line 2.1 s, call line .95 s later over 1.9 s), again on wake (≥ 4 s apart), none with reduced motion.
  - **Logo wake** (`hero-w/logo3d.js`): three meshes; `wake()` switches the chevrons on in turn (.16 s apart, .9 s each, emissive #05a862 peak .42, 11-unit step forward); `pointerenter` (mouse) or `pointerdown` (touch) on the mark; lean kept; still unchanged.
  - **Nav** (`header/`): tiles and their art gone (founder photo too); rows in two columns; "All services" row added; `.nav__panelIn { align-items: start }` so the panel height follows the group (247 / 227 / 208); phone sheet dedupes the group link.
  - **Version C** (`hero-c/`): opening beat removed; `progress()` maps scroll onto [.07, 1] so every internal mark holds; section 410vh (was 440); beats Today (+ "Orders, replies and store updates are still manual."), Build "Ecommerce built for higher conversions." + line, Automate, Converse "Better conversations. More opportunities to convert." + line, Ahead unchanged; room `paper = 1 − ss(.19, .27, p)` (white → black as Build begins), field at .79 as before.
  - **Checks**: headline frames .3–4.6 s; wake frames; local walk desk + phone (`shots/walk-v4/`), reduced (`shots/walk-v4-reduced/`), nav (`shots/qa-v4/`), hero stops (`shots/qa-v4/v4-desk-*.jpg`), loops; **live** walk (`shots/live-v4/`) + loops after redeploy. Recordings `rec/v4/{gloss-v4,logo-v4,v4,nav-v3}-desk.mp4`, `v4-phone.mp4`, `nav-v3-phone.mp4` (`film.mjs v4 | gloss-v4 | logo-v4 | nav-v3`).
  - Deployed: `sh tools/stage-final.sh the-aipreneurs-v3` + `vercel deploy --prod --yes --scope articlect --cwd deploy/the-aipreneurs-v3` (same project, same URL).
- Earlier 2026-12-23: v3 (white homepage, 3D mark, pill nav, new link) and the v2 live walk; see `REFINEMENT-2026-12-23.md` and `.claude/handoffs/HANDOFF-2026-12-23-1605.md`.
- Not started yet: the review loop on the full-site copy (critic, fact check, conversion review), the port into the green site, real-phone testing, every other launch blocker (A1 to A3, A5 to A8, packages, outreach).
- Not tested: real iPhones and Android phones, Safari, Firefox, screen readers, a real hidden tab in a real browser, whether anyone answers on WhatsApp.

## Key decisions made (and why)
- Same link redeployed (not a fourth project) → the brief says "work directly on the latest implementation"; tag `hero-c-review-4-base` keeps v3 recoverable.
- Title without line masks → the mask is the glitch; a whole-block rise is as premium and cannot clip.
- Sweep once, our ink and a grey band, not That Works' white → readability on white; the brief bans text vanishing and loops.
- Logo wake = the gates' switch-on, not a new effect → the brief asks to reuse the second section's interaction logic.
- Founder photo removed from the Company dropdown → consistency across the three groups; the row list reads cleanly without it.
- Scroll remap [.07, 1] instead of retuning every mark → removes the opening's distance with zero risk to the tuned story timings.
- "Opens WhatsApp" kept on the call line → the booking route is WhatsApp (D2); the owner's rule on honest CTAs.
- Commits made, push left to the owner → unchanged.

## Files touched
- v4: `hero-w/{section.js,section.css,run.js,logo3d.js}`, `header/{section.js,section.css}`, `hero-c/{section.js,section.css,run.js}`, `lib/content.js`, tools `film.mjs` (v4 branches), `REFINEMENT-2026-12-23-v4.md`, `LAUNCH-TRACKER.md`, evidence `shots/{walk-v4,walk-v4-reduced,qa-v4,live-v4}/`, `rec/v4/`.

## Environment / setup notes
- Branch `main`; 14 commits ahead of `origin/main`, not pushed (owner's call). Stray untracked `clients/the-aipreneurs/intake/GPT_BRIEF (1).md` left alone.
- Dev: from `hero-lab/full-site/preview`, `node ../../../../../../node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4520 --strictPort` (127.0.0.1, not localhost). Build: `sh hero-lab/tools/stage-final.sh the-aipreneurs-v3`.
- Media: `full-site/preview/public/` is git-ignored except the force-added `img/mark-3d.png`.
- Ship: `vercel deploy --prod --yes --scope articlect --cwd hero-lab/deploy/the-aipreneurs-v3` (CLI as sarthak-artilect; repo git email set).
- Playwright scripts use the Mac's Chrome; run them one at a time; put scratch scripts inside `hero-lab/tools/` (playwright resolves from the repo). zsh: `${=var}` to split words in a `for`. `ffmpeg` on PATH.

## Next steps (ordered)
1. Owner opens https://the-aipreneurs-v3.vercel.app on desktop and phone: scroll once from the top (the rush), hover the mark, scroll to Ahead and back.
2. Owner sends the link to Rohit; approve or send back. On approval: `gpt-bridge.py set-status --brief-id brief-today-workload-compression-20261223 --status applied` is already set; push the commits.
3. Port into the green site's repo through its review loop (critic, fact check, conversion review), then real-phone testing.
4. Still open: one CTA label site-wide; D1, D2, D4 to D8.

## Open questions / blockers
- **Clash Display in history**: purge needs the owner present (history rewrite + force push; the private mirror keeps the old history).
- **Rohit's approval** of v4 (with the rush). Not approved.
- CTA label: hero, offer and nav vs the sticky bar and form ("Book a free audit", `lib/brand.js`). Pick one.
- Seventeen commits not pushed; three Vercel review projects (v1, v2, v3), all noindex.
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
