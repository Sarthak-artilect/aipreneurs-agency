# Handoff — PureFlow Revamp

_Last updated: 2026-11-26 (PM sell-path pass committed: f4b51de). Stages 0–7 were finished 2026-11-16 (pitch pack committed); the run sheet below is history._

## UPDATE 2026-11-26: PM sell-path pass (home only), PM accepted
Owner: "the live site sells better; in ours the product pictures do not come."

| Measure (phone, sell-probe) | Before | After |
|---|---|---|
| Products with pictures in the first 3 screens | 1 (live 6) | 9 |
| 4th different product | 3.7 screens | 1.6 |
| Longest stretch with nothing to buy | 2.5 screens | 0 |
| Scroll held by the hero | 1 screen | 0 |
| Pictures painted on arrival | rail cards blank until swiped | 18 of 18 |
| Lighthouse mobile home | — | 98 (LCP 2.1 s) |

- Cause of the missing pictures: the range rail kept off-screen cards at opacity 0 until swiped. Now a 2/4-column grid, reveal off; finder tiles carry packshots (senior's answer).
- Plan and brief: `clients/pureflow/design/SELL-PLAN.md`, `design/PM-PASS-BRIEF.md`. CRO 19.5/20, motion-parity PASS, facts pass.
- **Open for the owner:** the one-tap adds use the 10-pack (₹749); he may want the 30-pack (₹1,399) as the default. The "Feel the Flow" strip on the pouch picture.
- **Not done:** `pureflow-revamp-preview.vercel.app` still shows the old build; redeploy only on Sarthak's yes. PITCH.md, BEFORE-AFTER.md and the `audit/after/home-*` shots were updated to the new home; the old hero scroll frames (`audit/after/hero-*-0…100.png`) are kept but no longer linked.

## Where we are
**Stages 0–5 done and the direction is APPROVED (2026-11-15). Next: Run B (build loop + pitch pack) — step 5 below.**

| Stage | State | Proof |
|---|---|---|
| 0–3 Intake, crawl, scaffold, audit | ✅ | commits 7e294c1 → 69cc393 |
| 4 Research | ✅ | `research/breathing-sleep-aids-references.md` (13 live-checked) · 9a42f3d |
| 5 Direction + motion plan | ✅ | `design/DESIGN-DIRECTION.md` "Wide Open" · 7fe7963, 8ce590e |
| Owner gate | ✅ approved | decisions at the top of `DESIGN-DIRECTION.md`: concept A; shop page "Breathe · Sleep · Recover"; logo as black tile; pouch badge framed out |
| 6 Build loop (local) | ✅ all three pages ship-ready: home 33/40 · collection 32/40 · product 33/40; CRO 20/20 each; facts pass; parity pass; Lighthouse mobile 96 / 99 / 100 | home 6880624, collection 268f577, product a7d5eac + polish |
| 7 Pitch pack | ✅ `PITCH.md`, `audit/report/BEFORE-AFTER.md`, `SHOPIFY-IMPLEMENTATION.md` (~60 dev-days ± 30 %), `audit/after/` (hero frames re-shot from the final build) | desktop Lighthouse 100 / 100 / 100 |
| 8 Owner review + refine | 🔜 Sarthak reviews; open: keep "Feel the Flow" strip on the pouch or move it beside | |
| 8 Owner review · 9 Feed back to the engine | | |

**Home after 2 fix rounds:** design 29/40 (no dimension < 3; bar 32) · CRO 20/20, every ★ met (live 10.5) · facts pass after the lead's fix 5ea98ed · motion parity pass · Lighthouse mobile 97, LCP 2.48 s. Critic's open items: hero caption band reads as a redaction bar (make it a strip-shaped label with the pack line, no wider than the pouch); no second "wow" below the hero (chapter bands should open onto full-bleed photos); finder and range repeat the same cards; card images crop the pouches (use contain); source labels visible under quotes. Sarthak chose an extra round (A). **Round 3 result: design 33/40 (all dims ≥ 4), CRO 20/20, facts pass, parity pass, Lighthouse mobile 98 / LCP 2.1 s → ship-ready (6880624).** Polish before pitch: hero 15–35 % crossfade (old CTA and rising chip overlap); phone frame 0 hides FLOW; empty cyan before the PERFORM/RECOVER photo opens; PERFORM phone crop shows a third-party T-shirt print. Open owner question: the cyan "Feel the Flow" strip is drawn on the pouch (covers the badge); keep it, or a tag beside the pouch.

Open notes for the build (from the motion director): three font families (Archivo, Figtree, Martian Mono; Martian Mono has no ₹ sign, fallback Figtree); new helpers `axisScrub` and `countUp` to build in the preview; phone line-up uses a 3-card snap rail; chip-to-sticky-bar hand-off must switch in one frame.

## Run sheet

### Rules for the lead session (every step)
1. **Work only in** `<workspace>/01_Projects/pureflow-revamp`. Never write into `Revamp-Engine` or another `*-revamp` folder. `gh` account: Sarthak-artilect.
2. **Agents start in the wrong folder.** Every agent brief must give the absolute brand path and say: start each Bash command with `cd <brand path> &&`, use absolute paths with Read and Write.
3. **Agents do not commit.** The lead verifies, then commits and pushes after each step.
4. **Every agent reads `clients/pureflow/design/OWNER-BRIEF.md` first.** It holds the owner's rules and the banned claims. Put that sentence in every brief.
5. **Verify before you relay.** An agent's report is a claim. Check its numbers and citations against the files (steps below say which) before committing or showing Sarthak. The stage 3 audit found three errors in the lead's own notes this way.
6. **If an agent says a file write was blocked,** it returns the content as text. Check it against the evidence, save it from the lead session, and tell Sarthak in one line that you did (this happened once: `audit/report/SUMMARY.md`).
7. **Do not touch the live site** beyond what is done: no re-crawl, no curl (it returns 429 from this machine), no cart or form actions.
8. **To Sarthak: visual and short.** Tables and option choices. Questions from him are questions: answer, change nothing until he says to act.

### Step 1 — Close stage 4 (research)
| If | Do |
|---|---|
| The research agent reports back | Go to the checks below |
| `clients/pureflow/research/*.md` exists but no report arrived | Read the file and run the checks below |
| No file and no report after a reasonable wait | Start `revamp-researcher` again with the brief in the appendix |

Checks before committing:
- The file has **at least 8 award-level or featured references, each marked live-checked with a date and URL**; anything not loaded is listed as "not verified". Category leaders are in a separate table. Every pattern has a phone-fit rating.
- The verdict is not "clarity, not spectacle" alone.
- `client.json` → `"research"` points to the file, and nothing else in `client.json` changed (`git diff clients/pureflow/client.json`).
- Open two of the reference URLs yourself and confirm the move described is really there.

Then commit `Stage 4: category research` and push.

### Step 2 — Stage 5a: art director
Start `revamp-art-director` with the brief in the appendix (fill in the research path). One agent, not three.

Checks before committing (read the files, do not rely on the report):
| Check | How |
|---|---|
| All 7 parts present, status still `draft` | Read `design/DESIGN-DIRECTION.md` |
| 3 concepts, each with premise, evidence, hero moment, palette, risk; 1 picked, 2 rejected with reasons | §1 |
| Every evidence line cites a file that exists and says what is claimed | Spot-check 5 citations with grep |
| The concept is not KK's day/night flip in another colour | Compare with `library/directions/kk-two-skies.md` |
| Bright: the page background is light; cyan is a surface, not a glow on black | §2 tokens |
| Fonts are Google Fonts and not Inter or Space Grotesk | §2 |
| The hero moment is driven by scroll, covers a large area, is sketched at 390 px first, and does not delay the price or the button | §4 |
| No banned claim appears | Run the grep below this table and read each hit |
| Every row of CRO-SPEC §4 has "In the new page" filled, or a written reason | Read `design/CRO-SPEC.md` |
| CRO-SPEC §5 filled; the product row has name, price, pack picker, Add to bag and a policy line inside 844 px | §5 |
| By eye: clearly a step up from the live site, and as bold as KK | Look at `audit/before/home-desktop.png`, `audit/before/home-mobile.png` and `library/benchmarks/kk/home-desktop.jpg`, then reread the hero description |

```bash
cd <workspace>/01_Projects/pureflow-revamp/clients/pureflow && grep -n -i -E "47 ?%|#1|only|millions|80,000|free shipping|money-back|4\.8" design/DESIGN-DIRECTION.md design/CRO-SPEC.md
```

If a check fails, send the agent one specific correction (SendMessage) rather than rewriting the file yourself. Then commit `Stage 5a: design direction (draft)` and push.

### Step 3 — Stage 5b: motion director
Start `revamp-motion-director` with the brief in the appendix.

Checks before committing:
| Check | How |
|---|---|
| Every moment has: technique, tool, cost, reduced-motion state, **phone translation** | §3–4 of `DESIGN-DIRECTION.md` |
| The opening plays on a timer; nothing loops or drifts at rest; effects fire on scroll, hover or tap | §3–4 |
| A large-area check: the signature moment changes a big share of the screen, on a phone too | §4 |
| A pixel budget for any canvas or WebGL; no `shadowBlur` on a large canvas; pixel ratio capped | §4 budget |
| No moment needs generated video or images. Any such idea is listed as an option with its credit cost and a no-cost fallback | §3–4 |
| Status still `draft`; the concept and tokens from step 2 unchanged | `git diff` |

Commit `Stage 5b: motion plan (draft)` and push.

### Step 4 — Owner gate (stop here and ask)
Show Sarthak, in this order, visual-first:
1. **The 3 concepts** in one table: name, one-line premise, the hero moment in one line, palette, risk, and which one the art director picked and why.
2. **The live conversion baseline** in one table (already measured):

| Page | CRO /20 | Measured on a phone |
|---|---|---|
| Home | 10.5 | Headline is the logo with no words; "Shop Now" starts at 814 px of an 844 px screen |
| Collection | 12 | Headline reads "Home page" |
| Product | 8 | Add to cart 1.7 screens down; no sticky bar for the 18 screens below |

   plus the count of must-haves missing per page (home 5, collection 4, product 6, shell 1).
3. **The owner decisions** the art director returned (expect about 3).
4. Ask with short options: approve the picked concept · pick another of the three · change something. Do not build anything before his answer.

After approval: set the status line in `DESIGN-DIRECTION.md` to `approved` with the date and his decisions, commit, push.

### Step 5 — Launch Run B (build loop + pitch pack)
Tell him exactly this, or offer to run it locally:
| | |
|---|---|
| Where | **claude.ai/code** (only sessions started there use the cloud credits) |
| Repo · branch | `Sarthak-artilect/pureflow-revamp` · `main` |
| Setup script | `npm ci && npx playwright install --with-deps chromium` |
| Prompt | the "Run B" block in `clients/pureflow/CLOUD-BRIEF.md` (it starts with step B0: read `design/OWNER-BRIEF.md`) |

Before the cloud run: `source/assets/originals/` is gitignored, so the cloud only has `source/assets/web/`. If the approved direction needs cut-outs of the pouches, make them locally first with `engine/tools/cutout.js` and commit them.
After it: `git fetch`, fast-forward `main` from any `claude/*` branch, then stage 8 with `/revamp pureflow`.

## Facts already settled (do not re-derive)
| | |
|---|---|
| Slug | `pureflow` (brand name), not `pureflowtape` |
| Platform | Shopify, free Refresh theme 15.4.1 |
| Catalogue | 9 products, 6 collections (3 are giveaway pages), no ₹0 items; strips and tape ₹699–₹3,299 |
| Collection page | `frontpage`: the full catalogue; live title "Home page" |
| Product page | `pureflow-nasal-strips` (Pro Nasal Strips): 20 images, 8 variants, "5012 reviews" |
| Live Lighthouse, mobile (± 5) | home 43 · collection 42 · product 26; LCP 14.6 s · 4.2 s · 11.5 s |
| Live CRO /20 | home 10.5 · collection 12 · product 8 |
| Phone product page | about 20 screens long (16,713 px in the probe) |
| Banned claims | `design/OWNER-BRIEF.md` §2 |

## Gotchas
- `ENGINE.json` says engine commit `9f46c1f`, but the engine was copied from the working tree, which already had the uncommitted conversion layer. This folder has the layer.
- The store rate limits plain HTTP requests from this machine. Browser tools (shoot, Lighthouse, cro-probe) worked.
- `shoot.js`: the phone product shot wraps after 16,380 px, so the footer is missing from `product-mobile*.png`.
- `cro-probe.js`: it matches "Add to cart", not "Choose options", and its price text picks the struck compare-at price ("Rs.999"). Positions are right; read the JSON before quoting.
- Lighthouse: every live run warned that the page loaded too slowly to finish. Scores are single runs.
- Use `PLAYWRIGHT_SKIP_BROWSER_GC=1` with Playwright tools on this machine; Lighthouse needs system Chrome (`CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`).
- The Pro strips rating "4.8/5" was read from a screenshot, not from `source/`: client to confirm before it is a headline number.

## For stage 9 (engine feedback, not done)
- A subagent could not write a file named `SUMMARY.md` (the harness returned "Subagents should return findings as text"). The auditor's definition asks for exactly that file: rename it or have the lead save it.
- `shoot.js` should detect a wrapped long capture; `cro-probe.js` should match "Choose options" and prefer the sale price.
- The lead's first structured-data check was wrong because `pages.json` stores type names, not `@type` objects.
- This is the first brand through the conversion layer: review `design/CRO-SPEC.md` and the probe JSON for anything the auditor prompt got wrong.

---

## Appendix: agent briefs (send as written; `<BRAND>` = `<workspace>/01_Projects/pureflow-revamp`)

### Researcher (only if step 1 needs a re-run)
```
Client slug: pureflow. Stage 4 of the revamp workflow for PureFlow (pureflowtape.com).

Where to work: the brand folder is <BRAND>. Every relative path is relative to it. Start every Bash command with
`cd <BRAND> && ...` and use absolute paths with Read and Write. Never write into 01_Projects/Revamp-Engine or any
other *-revamp folder.

Read first: clients/pureflow/design/OWNER-BRIEF.md, clients/pureflow/CLOUD-BRIEF.md ("Brand notes"),
clients/pureflow/source/crawl-summary.json, source/contact-sheet.jpg, source/content/home.md.

The brand: nasal strips (Pro, classic, Junior), mouth tape and a newer sleep range; ₹699–₹3,299 core; India; Shopify.
Two audiences in its own copy: sleep (snoring, blocked nose) and sport (gym, Hyrox). Black pouches on flat cyan.
A registered medical device, so references that sell on measured proof matter more than lifestyle mood.

Task: write clients/pureflow/research/<category>-references.md (for example breathing-sleep-aids), then set "research"
in clients/pureflow/client.json to that file's path relative to clients/pureflow/, changing nothing else.

The bar: at least 8 award-level or featured forward-looking sites (Awwwards, FWA, CSSDA, Godly, recent.design),
each live-checked by you, with the specific move worth learning. Category leaders (direct competitors and adjacent
sleep, recovery and performance brands, including Indian ones) go in a separate UX and conversion table. A verdict
of "clarity, not spectacle" alone is not allowed. Rate every pattern for phone fit.

Honesty: a site you could not load is listed as "not verified" with the reason, never described from memory or
search snippets. Date and URL for every reference. Do not fetch pureflowtape.com.

Do not commit or push. Do not touch audit/, design/ or preview/. If a file write is blocked, return the content as text.

Return: the file path, live-verified count against not-verified count, the 5 most transferable moves with phone-fit
ratings, and the 3 category leaders that set the conversion bar with what each does on its product page.
```

### Art director
```
Client slug: pureflow. Stage 5 of the revamp workflow for PureFlow (pureflowtape.com: nasal strips, mouth tape and
sleep products; "As seen on Shark Tank India Season 5").

Where to work: the brand folder is <BRAND>. Every relative path in your instructions is relative to it. Start every
Bash command with `cd <BRAND> && ...` and use absolute paths with Read and Write. Never write into
01_Projects/Revamp-Engine or any other *-revamp folder.

Read FIRST, before your usual list: clients/pureflow/design/OWNER-BRIEF.md. It holds the owner's standing rules
(bright not dark, calm until touched, scroll drives the big moment, readable first, no paid media), the claims that
may and may not appear, and what the lead saw in the brand's data. Its section 3 is evidence to weigh, not the
concept: find the hinge yourself. Then: audit/report/SUMMARY.md (keep-list, top 10 fixes), source/missing.md (hand
notes AND audit notes), design/CRO-SPEC.md, and the research file <RESEARCH PATH>.

Task: write clients/pureflow/design/DESIGN-DIRECTION.md (all 7 parts, status draft) and rubric rows 1–2 in
design/RUBRIC.md. Give every must-have row in design/CRO-SPEC.md section 4 a section ("In the new page"), and fill
its section 5 (the first phone screen of each page at 390 x 844).

Hard requirements for this brand:
- Three concepts, each argued from files in source/, each with a hero moment sketched at 390 px first. Pick one.
- The live site is black; the new one is bright. Cyan is a light surface. Do not darken the brand's photos.
- The hero moment is a transformation the visitor drives with scroll over a large area of the screen. The opening may
  play by itself; nothing loops at rest. It runs beside the buying path and never delays the price or the button.
- Not KK's day-to-night flip in another colour (library/directions/kk-two-skies.md).
- Many gallery images are infographics with baked-in text, and the nine symptom photos are AI-generated: say which
  images each section uses, by file name, and which are unusable.
- Do not plan around generated video or images. If one would help, list it as an option with a no-cost fallback.
- Product page first phone screen: name, review count, price, pack picker, Add to bag and one policy line inside
  844 px. One primary button. Subscription is a choice in the picker, not a second button.
- The catalogue page needs a real name; argue it from the brand's words.
- No claim from OWNER-BRIEF section 2 "never use". Missing facts are visible [needs client input] placeholders.

Do not commit or push; the lead commits. Leave the status line as draft. If a file write is blocked, return the
content as text and say so.

Return (read by the lead, not the owner): the three concepts, each as name, one-line premise, three evidence points
with their files, hero moment, palette, risk; which you picked and why; how each page's first phone screen changes
against the live baseline (home 10.5, collection 12, product 8 out of 20); the 3 decisions the owner must make;
and anything you could not place or source.
```

### Motion director
```
Client slug: pureflow. Stage 5b of the revamp workflow for PureFlow.

Where to work: the brand folder is <BRAND>. Start every Bash command with `cd <BRAND> && ...` and use absolute paths
with Read and Write. Never write into 01_Projects/Revamp-Engine or any other *-revamp folder.

Read FIRST: clients/pureflow/design/OWNER-BRIEF.md (owner rules), then clients/pureflow/design/DESIGN-DIRECTION.md
(drafted by the art director), design/CRO-SPEC.md section 5, library/motion/MOBILE-PARITY.md and
library/motion/RECIPES.md.

Task: complete sections 3 and 4 of clients/pureflow/design/DESIGN-DIRECTION.md with the motion plan and the
performance budget. Keep the status line as draft. Do not change the concept, tokens or page plans.

Hard requirements:
- Every moment: technique, tool, cost, reduced-motion state and a phone translation with the same feel.
- The opening plays on a timer, never waiting for a scroll. After it nothing moves at rest: no loops, no drifting
  decoration. Effects fire on scroll, hover or tap.
- The signature moment changes a large share of the screen on desktop and on a phone. State the share.
- It never delays or covers the price, the pack picker, Add to bag or the sticky bar.
- Budget for the owner's real screens: 2x at 1470 x 840 and 1920 x 1080 (one monitor runs at 30 Hz). Give any canvas
  or WebGL a pixel budget (about 3 MP desktop, 1.4 MP phone), cap pixel ratio, no shadowBlur on a large canvas,
  stop loops off-screen.
- No moment may depend on generated video or images. List any such idea as an option with its credit cost and a
  no-cost fallback from the brand's own photos and footage.
- Text stays readable during motion: 14 px minimum, nothing under the header or the sticky bar.

Do not commit or push. If a file write is blocked, return the content as text and say so.

Return: each moment in one line (what moves, driven by what, phone version), the budget numbers, any optional paid
asset with its cost, and any moment you judge at risk on a phone.
```
