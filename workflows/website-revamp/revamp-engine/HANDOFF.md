# Session Handoff — Revamp Engine
> Last updated: 2026-12-09 12:25 local · Handed off by /handoff (cost-per-brand block added; the 4A.2, 4A.1 and outreach sections below are unchanged)
> Resume with: `/syncup` in this directory

<!-- resume-card v1 -->
**Project:** Revamp Engine (`revamp-engine`) · **Updated:** 2026-12-09 12:25 +05:30 · **Snapshot:** snap-20261209T065352Z-4e7ebf
**Task:** Measured tokens and Claude API cost per brand (an answer only; no repo file changed) · **Workstream:** engine efficiency / productizing
**Verified state:** A full brand run (stages 0–7) used 0.5–1B tokens: $335–416 at today's API prices as it ran, $197–235 on balanced tiers.
Those are Silwer, ExclusiveLane, Mishmash. Build ≈ 51% of spend, the 3 checks ≈ 29%. These are pre-4A.1/4A.2 numbers: the baseline for the next build.
Engine state unchanged from the 8 Dec card: 4A.1 + 4A.2 applied, uncommitted; essential setup CLOSED (owner); new ideas → `proposals/BACKLOG.md`.
**Next 3:** 1. Next real brand build: run `revamp-loop`, measure per `proposals/REAL-TASK-BENCHMARK.md` against the cost baseline below
2. Commit 4A.1+4A.2 by path when the owner says 3. Outreach: his picks on A/B/C; Sarkar post-sale pass once the sale has ended (his go)
**Blockers:** none for the engine · outreach thread: see "## Open questions / blockers"
**Decisions pending (owner):** commit (by path) · lean-tool cost work only on request · GPT Bridge GB-1…5 · outreach A/B/C · Sarkar post-sale pass
**Key files:** `proposals/REAL-TASK-BENCHMARK.md`, `.claude/workflows/revamp-loop.js`, `engine/models.json`, `proposals/BACKLOG.md`
**Verification:** transcript scan (25 sessions + 724 agent logs, deduped by message id) → 8.23B tokens ≈ $4,599 API-equivalent, 24 Oct–4 Dec · tests not run
**More:** see "## Token cost per brand (measured 2026-12-04)" and "## Phase 4A.2 · builder and execution optimization (2026-12-08)" below
<!-- /resume-card -->

## Token cost per brand (measured 2026-12-04)
- **Why:** Sarthak asked what one brand costs in tokens if the engine became a tool, both on his Claude Code plan ("here") and on the Claude API. Answer only; nothing in any repo changed.
- **Method:** a script read `~/.claude/projects/<engine dir>/*.jsonl` and every `subagents/**/*.jsonl` (25 sessions, 724 agent logs; KK-revamp's 2 sessions too), summed `message.usage` per model deduped by message id, and attributed each session to its brand from path mentions in tool calls (each brand had its own session). Priced at today's list prices per MTok: Opus 5.5 $4 in / $20 out, Sonnet 5.5 $2 / $10, Fable 5.2 $8 / $40; cache reads $0.20 / $0.10 / $0.20; cache writes 1.25× (5 min) or 2× (1 h) the input price. The scripts lived in the session scratchpad (`tokens/scan.py`, `cost.py`, `stage.py`) and may be gone; `/efficiency` is now the standing tool.
- **Per brand:**

| Run | Tokens | API $ as run | API $ balanced (opus decides, sonnet builds/checks) |
|---|---|---|---|
| Mishmash (0–7) | 981M | 399 | 235 |
| ExclusiveLane (0–7) | 905M | 416 | 230 |
| Silwer (0–7) | 776M | 335 | 197 |
| bnbme (0–6 + review; already balanced) | 469M | 253 | 213 |
| PureFlow / Born Good / MidNight / Recode | 391 / 350 / 234 / 144M | 194 / 167 / 121 / 78 | 116 / 97 / 71 / 49 |
| Viralfind v2 (new site) | 546M | 333 | 246 |
| PM pass on 4 brands, 26 Nov (incl. engine work) | 508M | 275 | 188 |

- **Where it goes (Silwer):** build 51% · checks (critic, CRO, facts) 29% · main chat 9% · audit + research 5% · design + motion 4%. The builder is 50–65% of tokens in every pre-PM brand. By token type: cache re-reads are 97% of tokens but 45% of dollars; cache writes 29%; output 26%.
- **Here vs API:** the plan is flat-fee, so a brand costs quota, not dollars (bnbme waited for the 1 Dec weekly Sonnet reset). 24 Oct–4 Dec: 8.23B tokens ≈ $4,600 API-equivalent across all engine-folder sessions plus KK. A tool launched for other people cannot run on the subscription; it needs an API key at API prices.
- **Lean-tool levers (target ~$60–100 per brand; a goal, not measured):** balanced tiers everywhere (−40%); a fresh builder each round with smaller screenshots; fact-check on Haiku 5.5; fewer fix rounds; code-driven stages instead of a chat orchestrator (main chat is 7–25%); 5-minute cache inside agent loops.
- **Caveats:** cloud runs (claude.ai/code) are not on this laptop, so Recode, PureFlow, Born Good and MidNight undercount; sessions include owner-review fixes and some engine work; the outreach kit is not included (the one pitch session, which also rebuilt the deck builder, was $224).
- **Same session, earlier (26–27 Nov):** PM pass on PureFlow, Recode, MidNight and Sarkar, all PM-accepted, committed, pushed and redeployed (Sarkar's link still on October prices by his choice). Sarkar's post-sale pass (re-crawl, launch row, Shop All +3, redeploy, re-pitch) waits for the sale to end: `../sarkar-revamp/HANDOFF.md`, memory `sarkar-revamp`.

## Phase 4A.2 · builder and execution optimization (2026-12-08)
- **Why:** the builder read three whole design files for every page, and each reviewer and the PM re-ran the same probes. The ChatGPT brief `brief-builder-4a2-20261208` was approved with Claude's four revisions. Done: P1 package, P2 shared evidence, P4 section-scoped fix briefs, P5 deterministic floor, P6 PM reuse. P3 (selective re-review) is deferred: all three reviewers re-run in full after every fix.
- **Done (uncommitted):**
  - `engine/tools/page-package.js` (new): `<slug> <page> --write|--check|--print`. Exit codes: fresh 0 · stale 1 · invalid 2 · absent 3 · no sources 4. It copies only the page's own part and points to the shared parts (tokens and typography, motion, shell, facts) by line range and sha. It names the CRO rows that nothing places.
  - `engine/tools/evidence.js` (new): `run|verify <slug> <page>` and `fingerprint <slug>`. One manifest per page state at `clients/<slug>/audit/evidence/<page>.json`. The probes run in their normal preview mode. There is no shared server, because the probes' URL modes are read-only and do not gate.
  - `.claude/agents/revamp-evidence.md` (new; sonnet, set in its own file and not listed in `models.json`). It has two modes, package and evidence, and reports the scripts' JSON verbatim. It never judges.
  - `.claude/workflows/revamp-loop.js`: Package → Build → Evidence (accepted only when complete and self-consistent) → floor (a probe failure costs one fix round from the same maxRounds; at the cap the loop stops and reports) → 3 reviewers → fix brief grouped by section → PM (reuses the verified evidence, re-verified after the PM fix). `args.evidence: false` runs the old loop call for call.
  - Agent definitions (builder, critic, fact-checker, cro-reviewer, pm): additive "shared evidence" sections. Each verifies with the sha it was given; otherwise it runs its own probes as before. The builder ends with `evidence.js run`.
  - `engine/tools/new-brand.js`: no longer copies `.claude/handoffs`, `handoff-meta.json`, `HANDOFF.next.md` or `settings.local.json`. Only bare MCP tool grants are carried into a new brand. The engine's file held 11 grants for other brands' websites and 2 generic grants; it held no credentials.
  - `WORKFLOW.md`: the stage-6 row. `LEARNINGS.md`: one appended entry. `LEARNINGS-INDEX.md`: regenerated (28 sections, fresh). `proposals/BACKLOG.md` (new): 9 future items, none scheduled.
- **Verified unchanged:** `passes()` byte-identical. Every gate holds: design ≥ 32/40 with no dimension under 3, CRO ≥ 17/20 with every ★ item, must-haves, sell path, mobile parity, facts, PM acceptance and owner gates. Also unchanged: maxRounds and the single PM round, `cro-probe.js` and `models.json` (another session's edits, byte-identical), and the balanced profile. 20 brand folders were stat-checked and none was touched, Viralfind included.
- **Sizes:** the five agent definitions grew by about 4.0 KB in total (builder 9,336 → 10,906 B), which every call to them loads. No token saving is claimed; measure on the next real brand build.
- **Limits:**
  - The workflow cannot run scripts, so verification is done by a narrow agent running a deterministic script, cross-checked by each reviewer's own verify.
  - `evidence.js` has only run against stub probes; the first real build validates it.
  - An evidence run longer than 10 minutes (the Bash tool limit) falls back to the old probe runs.
  - Cloud is checked by design only.
  - The git baseline captured at the start was truncated; it was rebuilt from the 4A.1 final run (noted in the backup).
- **Backup / rollback:** `<home>/.claude/backups/revamp-4a2-20261208-1714/`. `rollback.py` is a dry run until `--apply`. It skips any file changed since 4A.2 unless `--force`, reverses only the 4A.2 text in `WORKFLOW.md` and `LEARNINGS.md`, and was sandbox-tested byte-identical. The quick switch is `args.evidence: false`. Report: `<home>/Desktop/REVAMP_PHASE_4A2_RESULT.md`.
- **Git:** `main` at `947f26a`, unchanged. 40 status lines: the 31 from before 4A.2, all preserved, plus 9 from 4A.2 (6 modified, 3 new). Commit by path only.

## Phase 4A.1 · token efficiency foundation (2026-12-08)
- **Why:** every session was told to read all of `LEARNINGS.md` (90 KB, an append-only log) before working. The ChatGPT brief `brief-revamp-efficiency-4a1-20261208` was validated, then approved by the owner with Claude's revisions R1–R7: a deterministic index instead of the full read. Nothing else changes.
- **Done (uncommitted):**
  - `engine/tools/learnings-index.js` (new): `--check` gives fresh 0 · stale 1 · invalid 2 · absent 3 · no source 4. `--write` is deterministic and atomic; `--print` is a dry run. Each row routes by stage, domains, gist, files and line range; per-section hashes name what changed.
  - `LEARNINGS-INDEX.md` (new, generated, 11,751 B). Never edit it; regenerate it after any change to `LEARNINGS.md`.
  - `CLAUDE.md`: "Read first" is now index-first, with a full-read fallback. "Improving the engine" adds `--write`. The continuity block gains a card-first line.
  - `<home>/.claude/commands/revamp.md` (global; no other installed copy exists): step 1 is index-first through the engine's script (`--check --root <folder>`). A stale index in the engine → `--write`. Stale, absent or invalid in a brand folder → read its full `LEARNINGS.md` and never write there. Stage 9 and status mode point at the index.
  - `engine/tools/new-brand.js`: copies `LEARNINGS-INDEX.md` and regenerates it in the new folder. If that fails, the brand is still created, with a warning.
  - `proposals/PAGE-PACKAGE.md` (proposal only) and `proposals/REAL-TASK-BENCHMARK.md` (the protocol for the next real task).
  - Universal backlog, outside this repo: `AI-Workspace/00_System/MAINTENANCE-BACKLOG.md` (GPT Bridge GB-1…GB-5; not part of 4A.1).
- **Verified unchanged:** `LEARNINGS.md` and `WORKFLOW.md` (byte-identical to backup); gates, thresholds and owner gates in `CLAUDE.md` and `/revamp`; `engine/models.json` (balanced, 12 agents pinned); every existing brand folder (18 checked, none touched; KK and Viralfind not even read).
- **Measured (file bytes, not tokens):** instructed startup reading 133,728 → 59,388 B (−55.6%); with the handoff read card-first, → 47,633 B (−64.4%). Auto-loaded files grew: `CLAUDE.md` 5,900 → 6,346 and `/revamp` 8,958 → 10,077. This is below the provisional ~70% because the index is richer (11.8 KB rather than ~4 KB), since routing quality was required. A build-loop session that opens every section listed for stage 6 reads about 95 KB, against 120 KB before (both without the handoff).
- **Decisions:** the index is generated, never hand-kept; `LEARNINGS.md` stays authoritative; `WORKFLOW.md` is still read in full; legacy brands are not migrated; no artificial benchmark; the 30% per-page target is a hypothesis until a real-task benchmark exists.
- **Backup / rollback:** `<home>/.claude/backups/revamp-4a1-20261208-1603/`. `rollback.py` is a dry run by default (`--apply` to act; sandbox-tested byte-identical); `measure.py` re-measures. Report: `<home>/Desktop/REVAMP_PHASE_4A1_RESULT.md`.
- **Git:** branch `main`, HEAD `947f26a` (unchanged). Status: the 26 earlier entries from other sessions, all preserved, plus `M engine/tools/new-brand.js` and `?? LEARNINGS-INDEX.md`, `?? engine/tools/learnings-index.js`, `?? proposals/`. Commit by path only.
- **Known limits:** line 3 of `LEARNINGS.md` still says "Read before starting a brand" (the file is kept intact by decision). Domain routing is keyword-based, so the index tells readers to open any section they are unsure about. Cloud runs are not in local usage data.

## What this work is about
The **outreach thread** (stage 8b): what a founder receives from us cold. Across 29 Nov to 4 Dec this session built the pitch brain (`library/pitch/`), rebuilt the deck builder to it, produced KK deck v5 and a Sarkar draft, and then ran two research passes Sarthak asked for: what other agencies send cold (3 Dec) and the ideal narrative structure of a pitch deck (4 Dec). Both are on pages for him; neither has been acted on.

Other threads share this repo and are **not** covered here: Viralfind and the engine fixes of 30 Nov (`.claude/handoffs/HANDOFF-2026-12-01-2000.md`, archived today), the PM layer and the four-brand pass (`HANDOFF-2026-11-26-2231.md`), bnbme and brand fidelity (committed by another session, `947f26a`). Brand state lives in each `../<slug>-revamp/HANDOFF.md`.

## State right now
- **Done this session, outreach thread (all uncommitted):**
  - **Pitch brain** `library/pitch/`: `PITCH-MINDSET.md` (twelve laws, claim ladder, tests, anti-patterns), `SLIDE-PLAYBOOK.md`, `RUBRIC.md` (17 of 20, every ★ at 2), `READING-LIST.md`, `README.md`, `evidence/2026-11-29-kk-deck-v4-review.md`, `research/` (three sheets: 29 Nov sources, 3 Dec outreach examples, 4 Dec deck structures).
  - **Deck builder rebuilt** (`engine/tools/outreach.js`, `deck.css`, `storyboard.css`, `outreach-film.js shots`, the brief template): upright 1080 × 1350, seven pages (cover · hook · proof · one fix page per problem · ask), one `problems` array feeds every page, `measuredOn` required and a build fails after three days, `deck.stake` and `deck.proof` required, zoomed strips (`zoom`, `fix.zoom`) for fixes made of words, live-moment captures (`problems[].capture`), `slides/phone/` copies, email 50 to 100 words.
  - **Agents and commands:** `revamp-pitch-critic` (new, read-only, opus tier), `revamp-pitch-writer` (reads the brain, measures on the day, writes `SPINE.md` and `MEASURED.md`), `/revamp-outreach` (channel step, review step, evidence step). Pointers in `CLAUDE.md`, `WORKFLOW.md`, `README.md`, `library/README.md`, `engine/templates/outreach/README.md`.
  - **KK deck v5**: kit at `../KK-revamp-outreach/` (permanent; KK-revamp itself untouched). Critic 11 → 16 of 20 across two rounds; the third build is not re-scored. PDF: `~/Downloads/Kritika Khurana Jewels - Your pages, rebuilt for mobile - The AiPreneurs (v5).pdf`. He opened it on the Mac on 30 Nov; no phone read reported, no verdict.
  - **Sarkar deck v1**: kit at `../sarkar-revamp/clients/sarkar/outreach/` (untracked there). Critic 14 → 16. Blocked by its own `MEASURED.md`: the hosted preview prints 967 reviews (live 1,193) and October prices beside sale prices. PDF in Downloads, named "draft, not for sending yet".
  - **Research page 1 (3 Dec):** how agencies reach out cold, 34 examples opened: https://claude.ai/artifact/UT2wq2ywpbbxsQzE43RVqB · sheet `library/pitch/research/2026-12-03-outreach-examples.md`.
  - **Research page 2 (4 Dec):** ideal deck structure, 16 frameworks: https://claude.ai/artifact/898q7S5YyEw58bSbGkzorc · sheet `library/pitch/research/2026-12-04-deck-structures.md`. Verdict: pages 2 and 4–6 of our deck match the recommended order; the cover, page 3 and the ask have gaps, offered to him as options A, B, C (below).
  - Earlier page for him: the diagnosis of deck v4, https://claude.ai/artifact/JBNyTPj5TcWqj1rLsa4C2H.
- **In progress / half-done:** nothing half-written.
- **Not started:** options A, B, C from the structure research (his call); the audit page and video storyboard have not been reviewed against the laws; a script that compares what the preview prints (prices, review counts) with `MEASURED.md`; the KK rendered video in the content engine still shows "1,504 px"; the live KK audit page is one build behind.

## Key decisions made (and why)
- **Judgement in files, not in a lint.** Three reviews of one deck had one cause (written from the auditor's chair); narrow checks let it return. The brain is what the writer reads first; the critic is a fresh reader who sees the pictures before the words. Memory `fix-the-class`.
- **Measure on the day.** Both live stores had changed since their audits; two claims in the deck sent on 26 Nov were false by the 29th. Every claim is measured when the deck is built, kept in `MEASURED.md`, and a build older than three days fails.
- **Read the frames, not only the numbers.** The probe said "first buy button 1.2 screens down"; the frame showed a fixed Add-to-cart bar. The claim was dropped before it reached a page.
- **A gain needs both sides, and the preview can lose.** KK's preview home shows its first piece later than the live store; that measure is not used and the weakness is written down.
- **One fix page per problem, upright.** Three pairs on one wide slide make each phone about 54 px on a founder's phone. One pair per page, zoomed strips for fixes made of words.
- **The KK deck itself was not patched on the day of the review** (his instruction: find where we lag, build a brain); it was rebuilt once the builder followed the brain.
- **Research, don't opine.** Both research passes ran as subagents with a brief that demanded every link opened and evidence against each assumption; numbers are reported as printed and flagged as vendor claims where they are.
- **Nothing is sent or published from here.** Both PDFs are drafts in Downloads; the artifacts are private to him.
- His preferences, unchanged: visual and short, option choices, never the question dialog, Vercel links for previews, nothing sent without his yes.

## Files touched (this session, uncommitted)
- New: `library/pitch/` (eight files), `.claude/agents/revamp-pitch-critic.md`, `engine/templates/outreach/storyboard.css`, `../KK-revamp-outreach/` (whole kit), `../sarkar-revamp/clients/sarkar/outreach/` (whole kit).
- Changed: `engine/tools/outreach.js`, `engine/tools/outreach-film.js`, `engine/templates/outreach/{README.md,deck.css,outreach.json}`, `engine/models.json`, `.claude/agents/revamp-pitch-writer.md`, `.claude/commands/revamp-outreach.md`, `CLAUDE.md`, `WORKFLOW.md`, `README.md`, `library/README.md`, `LEARNINGS.md` (entries 29 Nov and 29 Nov evening), `HANDOFF.md`.
- Not mine, also uncommitted (Viralfind session): `engine/tools/cro-probe.js`, `engine/starter/preview/src/lib/data.js`, the Viralfind entries in `LEARNINGS.md`.
- Outside the repo: memory `founder-deck-structure`, `fix-the-class`, `sarkar-revamp`, `MEMORY.md`; three private artifacts (links above); two PDFs in `~/Downloads`.
- `KK-revamp` was only read (` M CLAUDE.md`, `?? HANDOFF.md` are older).

## Environment / setup notes
- Git snapshot 2026-12-09 12:25: `main` at `947f26a`, level with `origin/main`; 41 status lines (23 modified, 1 deleted, 17 untracked), none from this block. Commit by path only.
- Branch `main`, level with `origin/main`; last commit `947f26a Brand fidelity …` (another session). Repo https://github.com/Sarthak-artilect/revamp-engine (private); gh account Sarthak-artilect.
- `git status --porcelain`: 16 modified, 6 untracked (`.claude/agents/revamp-pitch-critic.md`, three archived handoffs, `engine/templates/outreach/storyboard.css`, `library/pitch/`, `odos.png` which is old and unrelated). **Commit by path, never `git add -A`**: three sessions' changes share this tree.
- Build a kit: from the brand folder, `node ../Revamp-Engine/engine/tools/sell-probe.js <slug> --live --out clients/<slug>/outreach/probe --no-gate` and `--base <preview>`, then `outreach-film.js <slug> shots --url <preview>`, then `outreach.js <slug>`. KK uses `--out ../KK-revamp-outreach` from `../KK-revamp`. `ffmpeg`/`ffprobe` in `~/.local/bin`; Playwright through installed Chrome.
- The critic: `revamp-pitch-critic` is a registered agent type; give it the kit folder and the brain's path; it reads `slides/phone/` itself.
- Scratch helpers (ruler, contact sheet, page capture) lived in the session scratchpad and may be gone; `LEARNINGS.md` records what they did.
- Vercel CLI logged in as sarthak-artilect, team `articlect`; nothing was deployed by this session.

## Next steps (ordered)
1. **His answers** on the structure research: options A (quieter cover with the first finding), B (a true similar-store story on page 3), C (restate the three changes on the ask page). Implement only what he picks: brief template + `outreach.js` + `SLIDE-PLAYBOOK.md`, then rebuild KK and run the critic.
2. **His phone read** of the KK v5 PDF in the app it would go through; then channel, recipient for Sarkar (Bhuvan Bam or the iPlix team), email sender (Sarthak) vs the deck's person (Rohit), whether the KK cover keeps "Luna".
3. **Sarkar after the sale**, one pass: re-crawl, redeploy with live prices and review counts, `shots`, rebuild, critic (memory `sarkar-revamp`).
4. Commit the outreach thread by path when he says so (the file list above).
5. Engine follow-ups from the brain, when quiet: a preview-vs-measured number check; the audit page and video storyboard reviewed against the laws; `library/pitch/README.md` "Still open" has the list.
6. Other threads: `.claude/handoffs/HANDOFF-2026-12-01-2000.md` (Viralfind, cro-probe, data.js, playbook follow-ups) and the brand handoffs.

## Open questions / blockers
- Options A, B, C (above). B needs a real, nameable case before it can be true.
- KK v5: no verdict yet from his phone read.
- Sarkar: cannot be sent until the preview is refreshed after Black Friday.
- From 24 Nov, still open: the rendered KK video shows "1,504 px" on screen; the live audit page shows the 11 Nov findings, two of which are no longer true.

## UPDATE 2026-12-04 15:40 · Only What's Needed deck, story mode

- **His ask:** a deck for OWN in his own order and voice (after Divya's review and the structure research): cover · what's inside · what your website is missing · what we reviewed and built · why it matters · today beside the new experience · let's talk. Positioning: the audit and the enhanced experience; the three pages as examples; consultative tone. His headlines and page 5/7 copy are his call.
- **Built:** `engine/tools/outreach.js` gained **story mode** (`story` array in the brief; pictures and pairs still from `problems`; page types cover / index / findings / built / impact / pairs / ask; documented in `engine/templates/outreach/README.md` and `SLIDE-PLAYBOOK.md`). Kit at `../onlywhatsneeded-revamp/clients/onlywhatsneeded/outreach/` (untracked there): `outreach.json`, `MEASURED.md` (4 Dec, with "What changed since October" and "Corrections after the pitch review"), `SPINE.md`, `probe/`, `img/`, `deck.pdf`. PDF copy: `~/Downloads/Only Whats Needed - Your digital presence, enhanced - The AiPreneurs (v1).pdf`.
- **Measured 4 Dec:** the October "product page cut off" claim is no longer true; the live whey page carries the price in its fixed bar on screen one; Shop All has a category rail now; Lighthouse product LCP 11.4 / 11.9 s (throttled), preview 2.4 s; home varies 3.6 to 20 s.
- **Critic:** round 1 at 5/20, round 2 at 7/20, both with ★2, ★3, 7, 8 marked "his call" (his positioning and headlines fail the swap test and the problem-first order by design). What was ours is fixed: every page-3 line, the email and the video pass the truth test; page 6 pairs are zoomed strips of the lines that changed. Not re-scored after the last fixes (two rounds is the rubric's cap).
- **Open, his call:** the preview still shows October prices (Yeast ₹2,299 vs ₹2099 live) on pages 4 and 6; whether page 7 gets a question or a "today's prices go back in" line; channel; his phone read.
- **Engine findings from this deck:** story findings attach pictures by index (first three items); strips are capped at 172 px so three pairs fit one page, which keeps the proving text at 5 to 8 px on a phone (the hook deck's one-pair-per-page avoids this); no check compares a claim with its picture.
- **v2 (16:30, after his look review):** "not premium, typography and hierarchy not readable, assets weak, page 5 irrelevant, page 6 unclear what we sell". Story mode redesigned: eyebrow + display headline + short light body; cover with the new home page washed behind and the new home phone bleeding off the foot; centred numbered index; findings as cards; numbered gains; a new `offer` page type; the washed new look behind pages 2, 5, 6, 7 (`background: <page>`). Page 5 rewritten as four gains for OWN (Found · Chosen faster · Bought with confidence · Ads that land); page 6 as the offer (Presentation · Discovery · Mobile first · Speed, "three pages already built"). The before/after pairs page is gone from OWN (kept in the builder). PDF: `~/Downloads/Only Whats Needed - Your digital presence, enhanced - The AiPreneurs (v2).pdf`. Not re-scored by the critic. Waiting on his verdict.
- **v2.1 (17:00):** his review of v2: cover phone empty in the PDF (fixed: clip wrapper inside the page; `deck.css`), cover intro hard to read (lede black, heavier wash). PDF re-copied to Downloads. Still open: the October prices in the preview, the critic rescore.
- **7 Dec 14:15:** cover phone enlarged to the paragraph line (400 × 712 clip, lede 515 px); body font switched to Inter engine-wide; OWN rebuilt and the Downloads PDF refreshed. The build now flags the 4 Dec measurement as 3 days old: `sell-probe.js --live` and a Lighthouse run are needed again before this deck is sent.

