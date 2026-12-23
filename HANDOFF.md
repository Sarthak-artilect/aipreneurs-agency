# Session Handoff — Aipreneurs Agency
> Last updated: 2026-12-23 16:55 local · Handed off by /handoff
> Resume with: `/syncup` in this directory

<!-- resume-card v1 -->
**Project:** Aipreneurs Agency (`aipreneurs-agency`) · **Updated:** 2026-12-23 16:55 +05:30 · **Snapshot:** snap-20261223T112257Z-3605ca
**Task:** v3 built on the owner's 23 Dec brief: white homepage, live 3D green mark hero, pill nav with dropdowns, Version C on white, film and proofs out · **Workstream:** hero P0
**Verified state:** https://the-aipreneurs-v3.vercel.app live (Vercel project `the-aipreneurs-v3`, noindex). Walk desk 30 + phone 29, 0 errors; loop 244–248/s over 12 tab switches; nav check green.
**Verified state (cont.):** v2 https://the-aipreneurs-hero-c-v2.vercel.app also walked today (29 + 29, clean). v1 and production untouched. Hero NOT approved by Rohit.
**Verified state (git):** `main`, commit 7d724a5 (v3 code) + this handoff commit; 12 ahead of origin, not pushed. Tags `hero-c-review-1`, `-2`, `hero-c-review-3-base` (= v2's code before v3).
**Next 3:** 1. Owner opens v3 on desktop and a phone, picks the headline and one CTA label 2. Sends v3 to Rohit; approve or send back 3. Port into the green site's repo through its review loop
**Blockers:** Rohit's approval
**Decisions pending (owner):** headline (content.js candidate vs the brief's line) · one CTA label site-wide · push the 12 commits · D1, D2, D4 to D8
**Key files:** `clients/the-aipreneurs/design/hero-lab/REFINEMENT-2026-12-23.md`, `clients/the-aipreneurs/design/hero-lab/full-site/preview/src/sections/hero-w/logo3d.js`, `LAUNCH-TRACKER.md`
**Verification:** live: `node tools/walk.mjs shots/live-v3 live <v3 url>` → 0 errors; `node tools/loops.mjs <v3 url> desk` → 244–248/s steady; `node tools/nav-check.mjs` → errs []
**More:** see "## State right now" and "## Open questions / blockers" below
<!-- /resume-card -->

## What this work is about
The goal is to launch The AiPreneurs agency site and start client acquisition. The hero is the P0. Version C ("The line") was chosen on 11 Dec, refined on 11 and 12 Dec (v2 link). On 23 Dec the owner sent a new brief ("Premium White Homepage, Hero & Navigation Refinement", reference thatworks.agency) and asked for a new website version on a new link for the complete landing page. That is v3, live at https://the-aipreneurs-v3.vercel.app. Rohit's approval is still the gate; nothing on production changed.

## State right now
- Done 2026-12-23 (v3), all in `clients/the-aipreneurs/design/hero-lab/` (report `REFINEMENT-2026-12-23.md`, commit 7d724a5):
  - **Section 1, white hero** (`src/sections/hero-w/`): glass pill nav, the green mark large and centred on a soft white wash, h1 "Your next stage of growth, built with AI." (candidate; the brief's "Helping brands unlock their next stage of growth." is one line in `lib/content.js`), "Better ecommerce. Intelligent automation. AI-powered customer experiences.", "Book a free 30-minute call" + "See services", "Free · 30 min · opens WhatsApp".
  - **The logo** (`hero-w/logo3d.js`): live three.js 0.186 scene (installed in the agency repo), the brand's three chevrons from `hero-d/mark.js` extruded (depth 20, bevel 3.2), vertex gradient #004a30 → #007049 → #05a862, physical material with clear coat, room environment .38, key/fill/rim lights, contact shadow; rest tilt so depth reads when still; leans toward a fine pointer, rests on phones; one start/stop rAF loop (IO, visibilitychange, pageshow). A 190 KB PNG still of the rest pose (`public/img/mark-3d.png`, force-added to git since `public/` is ignored; made by `tools/logo-still.mjs`) paints first and stays without WebGL or with reduced motion. No paid generation.
  - **Nav** (`sections/header/`, rewritten): pill max 880 px, Services (five pillars) / Our Work (five cases + reel) / Company (team, how it works, FAQ, contact, the School external) with one panel growing out of the pill (tile + rows, opaque when open); hover 70 ms open / 160 ms grace, click toggle, Enter / ArrowDown / Arrow keys / Escape / Tab-out, closes 90 px from where it opened, pointerdown outside; phone sheet with `<details>` groups. Scheme follows the room (paper on white, night over reel/cases/galaxy); `--header-h` 84 (72 phone).
  - **Version C on white** (`hero-c/`): `paper = 1` from the first frame; beats simplified (Today headline only; "Stores built to sell." / "Less manual work. More time to grow." / "Better customer conversations."; Ahead "More sales. Higher profit. Lower costs." + "The outcomes we build toward: a more connected, efficient business."); the film is gone (markup, CSS, `film()`); a white offer section `#offer` follows; header scheme set only while the stage is under the header.
  - **Page** (`src/pages/home.js`): hero-w → hero-c → founder (proof pills removed, dark cover hidden) → pillars → process → reel → cases → FAQ → read-more → galaxy → form → footer. Tokens flipped to paper defaults (`tokens.css`: `--bg #fff`, `--ink #0a0a0a`, `--surface`, `--shadow-soft`); process / FAQ / read-more on paper; `[data-scheme="night"]` restores the dark set. `vite.config.js`: top-level `ssr.noExternal` for gsap, lenis, three (dev prerender crashed without it).
  - **Checks**: local walk desk + phone and reduced motion (`shots/walk-v3/`, `walk-v3-reduced/`), nav check (`shots/qa-v3/`), loops; **live** walk (`shots/live-v3/`) and loops on the v3 URL. Recordings `rec/v3/{v3,nav-v3}-{desk,phone}.mp4` (`film.mjs v3`, `nav-v3`).
  - Deployed: `sh tools/stage-final.sh the-aipreneurs-v3` + `vercel deploy --prod --yes --scope articlect --cwd deploy/the-aipreneurs-v3`. The production alias is public (200); only the per-deployment URL sits behind Vercel authentication.
- Earlier 2026-12-23: the open gap from 12 Dec closed: the v2 link walked on a normal connection, desk 29 + phone 29, 0 errors (`shots/live-r3/`).
- Not started yet: the review loop on the full-site copy (critic, fact check, conversion review), the port into the green site, real-phone testing, every other launch blocker (A1 to A3, A5 to A8, packages, outreach).
- Not tested: real iPhones and Android phones, Safari, Firefox, screen readers, a real hidden tab in a real browser, whether anyone answers on WhatsApp.
- History of 11 and 12 Dec (Version C passes 1 to 3, the loop fix, the cover on and off, the colour pass): `.claude/handoffs/HANDOFF-2026-12-12-1708.md` and `REFINEMENT-2026-12-11.md`, `REFINEMENT-2026-12-12.md`.

## Key decisions made (and why)
- New Vercel project for v3 instead of redeploying v2 → the owner asked for a new link; v2 stays as Rohit may still be looking at it. Tag `hero-c-review-3-base` marks v2's code.
- Live three.js logo + PNG still, not a generated image → exact brand geometry, pointer response as the brief asks, zero generation cost, same mark on phones; the still protects first paint.
- That Works adapted, not copied → its pill/dropdown structure and white-first hierarchy informed the nav and hero; the colours, type, mark and content are the brand's own.
- White from the first frame of Version C → the brief wants a white-first page; the black Today room would have broken it. The green Ahead field stays as the closing beat.
- Film removed, founder straight after the offer → the brief; the founder's dark cover is hidden so paper hands to paper.
- Headline left as a one-line swap, CTA label split left visible → both are the owner's call; the report names them.
- Commits made, push left to the owner → unchanged from the earlier handoffs.

## Files touched
- v3: `hero-w/{section.js,section.css,run.js,logo3d.js}` (new), `header/{section.js,section.css}`, `hero-c/{section.js,section.css,run.js}`, `founder/`, `process/`, `faq/`, `read-more/` (css + js scheme), `src/pages/home.js`, `src/lib/{brand,content}.js`, `src/styles/{tokens,base}.css`, `index.html`, `vite.config.js`, `public/img/mark-3d.png`, root `package.json` / `package-lock.json` (three), tools `logo-still.mjs`, `nav-check.mjs` (new), `film.mjs`, `walk.mjs`, `REFINEMENT-2026-12-23.md`, `LAUNCH-TRACKER.md` (note, §2a state, row), evidence folders above.

## Environment / setup notes
- Branch `main`; 12 commits ahead of `origin/main`, not pushed (owner's call). `git status` otherwise clean but for the stray `clients/the-aipreneurs/intake/GPT_BRIEF (1).md` (untracked, left alone).
- Dev: from `hero-lab/full-site/preview`, `node ../../../../../../node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4520 --strictPort` (bind to 127.0.0.1; the default binds IPv6 only). Build: `vite build` there, or `sh hero-lab/tools/stage-final.sh <project>`.
- Media: `full-site/preview/public/` is git-ignored except the force-added `img/mark-3d.png`; `stage-final.sh` copies the rest from the live site's folder when missing.
- Ship v3: `sh hero-lab/tools/stage-final.sh the-aipreneurs-v3` then `vercel deploy --prod --yes --scope articlect --cwd hero-lab/deploy/the-aipreneurs-v3` (Vercel CLI as sarthak-artilect; repo git email set; Vercel blocks an unknown commit author).
- Screenshots/recordings use the Mac's Chrome through Playwright; run them one at a time (two Chrome launches at once failed). `ffmpeg` on PATH. Node 26: `timeout` is not on this shell; zsh does not split `$var` in `for` loops.

## Next steps (ordered)
1. Owner opens https://the-aipreneurs-v3.vercel.app on desktop (hover the nav, move the pointer over the mark, scroll the whole page) and on a phone; picks the headline and one CTA label; then sends v3 to Rohit.
2. Rohit approves or sends back (D3; R8 "More sales. Higher profit. Lower costs." as a promise).
3. After approval: run the review loop (critic, fact check, conversion) on the full-site copy, then port into the green site in its own repo and session (`../the-aipreneurs-revamp`).
4. Real iPhone and Android, Safari, Firefox before go-live.
5. Owner answers D1, D2, D4 to D8; decides whether to push; then the rest of the sprint in `LAUNCH-TRACKER.md` §6.

## Open questions / blockers
- **Rohit's approval** of v3. Not approved.
- Headline: "Your next stage of growth, built with AI." (in the build) or the brief's "Helping brands unlock their next stage of growth.".
- CTA label: hero and offer "Book a free 30-minute call", nav "Book a call", sticky bar and form "Book a free audit" (`lib/brand.js`). Pick one.
- Nav tiles use existing art (green mark, surface tile, founder photo); no new photography.
- three.js chunk 565 KB raw, lazy after `load`; the still covers the wait.
- Twelve commits not pushed; three Vercel review projects exist (v1, v2, v3), all noindex.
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
