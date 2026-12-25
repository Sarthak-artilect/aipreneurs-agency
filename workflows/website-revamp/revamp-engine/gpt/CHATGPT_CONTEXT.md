```gpt-context-meta
{
 "schema": "chatgpt-context/1",
 "kind": "context",
 "id": "ctx-20261209T065411Z-c303d1",
 "project_id": "revamp-engine",
 "title": "Revamp Engine",
 "workspace": "AI-Workspace",
 "scope": "01_Projects/Revamp-Engine",
 "type": "engine",
 "confidentiality": "internal",
 "redaction_profile": "internal",
 "generated": "2026-12-09T12:24:11+05:30",
 "handoff_snapshot": "snap-20261209T065352Z-4e7ebf",
 "handoff_meta_state": "consistent",
 "fingerprints": {
  "files": {
   "HANDOFF.md": {
    "sha256": "59c4a1d6f7b5c3f4",
    "bytes": 26132
   },
   "CLAUDE.md": {
    "sha256": "a8651e3b67ae3ed0",
    "bytes": 6346
   },
   "README.md": {
    "sha256": "bdd0d60f79123d8a",
    "bytes": 5684
   },
   "WORKFLOW.md": {
    "sha256": "f51149e6f8d84b2a",
    "bytes": 23181
   },
   "LEARNINGS.md": {
    "sha256": "7a4365a0ba5fed58",
    "bytes": 92425
   },
   "library/pm/README.md": {
    "sha256": "1306c272c9e36c20",
    "bytes": 4834
   },
   "library/README.md": {
    "sha256": "40ffcd5e68d17047",
    "bytes": 2930
   }
  },
  "git_head": "947f26a",
  "handoff_sha256": "59c4a1d6f7b5c3f4"
 },
 "based_on_context": null,
 "topic": null,
 "word_target": 1500,
 "tool": "gpt-bridge 3b.2",
 "published": "2026-12-09T12:25:03+05:30",
 "words": 1430,
 "redactions": {},
 "approved_by_flag": false,
 "export_policy": "allowed"
}
```

# Project context: Revamp Engine (`revamp-engine`)
_Generated 2026-12-09T12:24:11+05:30 · id `ctx-20261209T065411Z-c303d1` · based on handoff snapshot `snap-20261209T065352Z-4e7ebf` · this file is a sanitized export, not the project's authoritative state_

## 1. Project objective and success criteria
The reusable engine behind a website-revamp service: brand URL → crawl → PM brief → audit and research → sell plan → design direction and motion plan → an animated working preview that sells → pitch. It also builds new sites from an idea plus reference sites. Each brand runs in its own sibling folder and private repo created by the engine; this folder holds no brand work.
Success is judged per page by fixed gates: design rubric ≥ 32/40 with no dimension under 3, CRO ≥ 17/20 with every ★ item met and no must-have element missing, a sell probe with no failed check, mobile motion parity, a fact check, the product manager's acceptance, and the owner's review. Facts are never invented. Agents are pinned to model tiers (balanced profile) so results do not depend on the session's model.

## 2. Current verified state
A full brand run (stages 0–7) used 0.5–1B tokens: $335–416 at today's API list prices as it ran, $197–235 if re-priced on the balanced tiers (three brands with fully local runs; measured 4 Dec from local session logs, deduped by message id).
Build ≈ 51% of API spend, the three checks ≈ 29%. These are pre-4A.1/4A.2 numbers: the baseline for the next real build.
Engine state unchanged since 8 Dec: 4A.1 (learnings index) and 4A.2 (page package, shared evidence, floor) applied and uncommitted; the owner closed essential engine setup; new ideas go to `proposals/BACKLOG.md`.

## 3. Relevant architecture
- Stages 0–9 in `WORKFLOW.md`; stage 6 is the build loop, run by the workflow revamp-loop.js (a script with no file or process access: it can only start agents).
- Agents (twelve pinned in `engine/models.json`, plus revamp-evidence pinned to sonnet in its own file): PM, growth lead, art director, motion director, critic, pitch critic on the strong model; builder, pitch writer, auditor, researcher, CRO reviewer, fact checker on the fast one.
- Probes (deterministic): `engine/tools/snap.js`, `engine/tools/sell-probe.js` (sell path against `library/pm/gates.json`), `engine/tools/cro-probe.js`, `engine/tools/motion-parity.js`. Each builds and serves the preview itself; URL modes are read-only and do not gate.
- 4A.2: `engine/tools/page-package.js` (per-page slice of plan, direction and conversion spec, shared parts by line range and hash); `engine/tools/evidence.js` (one verified probe run per page state, reused by reviewers and the PM only while every hash matches); the revamp-evidence agent reports those scripts verbatim; a failed probe costs one fix round (the floor); workflow argument evidence false restores the old loop.
- 4A.1: `engine/tools/learnings-index.js` generates `LEARNINGS-INDEX.md`; sessions read the index, then only the sections for their stage.
- `engine/tools/new-brand.js` creates brand folders (no handoff archive, metadata or machine-local settings copied).
- Cost profile per full brand (4 Dec, pre-4A): builder 50–65% of tokens; orchestration chat 7–25%; cache re-reads are 97% of tokens but about 45% of dollars, cache writes about 29%, output about 26%.

## 4. Significant decisions and rationale
- **Judgement in files, not in a lint.** Repeated deck reviews had one cause (written from the auditor's chair, not the founder's); narrow checks let it return. The pitch brain is read first; the critic is a fresh reader who sees the pictures before the words.
- **Measure on the day.** Live stores change between audit and pitch; every claim is measured when the deck is built, and a build older than three days fails.
- **Read the frames, not only the numbers.** A probe number was contradicted by the captured frame; the claim was dropped.
- **A gain needs both sides, and the preview can lose.** Where the preview is weaker than the live store, the measure is not used and the weakness is written down.
- **One fix page per problem, upright**, so each phone image stays readable on a founder's phone.
- **Cost baseline taken before the efficiency work**, so the next real build can be compared stage by stage (cloud runs are not in local logs and are excluded).
- **A tool offered to others must run on API keys at API prices**; the owner's flat-fee plan covers only the owner's own work.

## 5. Current blockers
- None for the engine.
- Outreach: the owner's picks on deck-structure options A, B, C (B needs a real, nameable case before it can be true).
- One brand deck waits on the owner's phone read; another cannot be sent until its preview is refreshed after a seasonal sale.
- Two older outreach assets show outdated numbers (a rendered video and a live audit page).

## 6. Previously attempted approaches
- Reading the whole learnings log at every start (replaced in 4A.1 by a generated index; −55.6% instructed startup bytes, file size not tokens).
- Running every agent on the strong model in older brands: re-pricing those runs on the balanced tiers cuts the API-equivalent cost by about 40%.
- A first brief import was rejected by the bridge for its ID format; the template gap is logged as a bridge defect (GB-1).
- Tests caught two defects in the evidence tool before release (a stale report passing as fresh; a run lock never released); both fixed.

## 7. Upcoming priorities
1. Next real brand build: run `revamp-loop` as is and measure per `proposals/REAL-TASK-BENCHMARK.md` against the cost baseline above.
2. Commit 4A.1 + 4A.2 by path when the owner says.
3. Outreach: the owner's picks on A/B/C; one brand's post-sale refresh once its sale ends.

## 8. Pending owner decisions
commit (by path) · lean-tool cost work only on request · GPT Bridge GB-1…5 · outreach A/B/C · one brand's post-sale pass

## 9. Questions requiring independent review
1. What should the first real-task measurement record so that the package, evidence reuse and floor can each be judged on their own, and compared with the 4 Dec per-stage cost baseline?
2. Given that the builder is 50–65% of tokens, mostly cache re-reads of long conversations with screenshots, which change would cut cost most without lowering the design gate: a fresh builder per fix round, smaller or fewer screenshots, or fewer rounds?
3. If the engine were offered as a tool to others, which stages could move to a cheaper model or to batch processing without weakening any gate, and what evidence would show it is safe?
4. Are there failure modes where verified-but-stale evidence could still reach a reviewer?
5. Is stopping at the round cap when the floor still fails (no reviewer or PM verdict on that state) the right report for the owner?

## 10. Conflicting or stale information
- Several agent definitions still name the sell plan with a .md extension; the file is JSON (backlog item 4; agents find it today).
- `LEARNINGS.md` line 3 still says to read it before starting a brand, while sessions now read it through the generated index (kept intact by decision).
- The cost numbers exclude cloud runs, so brands with cloud stages undercount; the handoff's outreach sections (4–7 Dec) are older than its resume card.

## 11. Export limitations
- raw transcripts, memory, settings and credentials (never exported)
- every file outside the export allowlist: clients/**, library/references/**, library/benchmarks/**, library/pitch/evidence/**, outreach/**, engine/templates/outreach/agency.json
- redaction profile `internal`: emails, phone numbers, home paths, IPs and URL tokens are masked

## 12. Safe source references
- `HANDOFF.md` — sha256 59c4a1d6f7b5c3f4, 26132 bytes
- `CLAUDE.md` — sha256 a8651e3b67ae3ed0, 6346 bytes
- `README.md` — sha256 bdd0d60f79123d8a, 5684 bytes
- `WORKFLOW.md` — sha256 f51149e6f8d84b2a, 23181 bytes
- `LEARNINGS.md` — sha256 7a4365a0ba5fed58, 92425 bytes
- `library/pm/README.md` — sha256 1306c272c9e36c20, 4834 bytes
- `library/README.md` — sha256 40ffcd5e68d17047, 2930 bytes
- git HEAD `947f26a`

## 13. How to answer
Return one markdown document that starts with a fenced `gpt-brief-meta` block holding `{"schema": "gpt-brief/1", "brief_id": "brief-<topic>-<yyyymmdd>", "project_id": "revamp-engine", "context_id": "ctx-20261209T065411Z-c303d1"}`. `brief_id` must be `brief-` followed by 6 to 60 letters, digits or hyphens, new for every brief. Then the sections, each as a `## ` heading: Discussion summary, Recommendations, Owner-approved decisions, Implementation tasks, Acceptance criteria, Assumptions, Risks and open questions. Write each recommendation and each task as one numbered item (a numbered list line or a `### ` heading; sub-points nested under it); tasks may also be rows of a markdown table; put file paths in backticks. The owner saves your reply as `gpt/GPT_BRIEF.md`; `/gpt import` validates it and files it as `gpt/imports/<brief_id>.md` with the ledger `gpt/imports/ledger.json`. State the evidence or mark 'assumption'. Proposals only: no commands to execute, no file contents to paste blindly. The owner approves before anything is implemented.
