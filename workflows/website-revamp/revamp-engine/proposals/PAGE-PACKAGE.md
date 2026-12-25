# Page execution package: proposal (Phase 4A.1, not implemented)

> Status: **proposal only**, 2026-12-08. Nothing here is built. It needs its own owner approval as a separate batch, and should follow the first real-task baseline (`proposals/REAL-TASK-BENCHMARK.md`) so that any saving can be measured.

## The duplication today

`.claude/workflows/revamp-loop.js` gives each agent only the slug, the page and the round. For every page and every round, the builder, the critic, the fact-checker, the CRO reviewer and then the PM each rediscover the same sources on their own: the sell plan, the direction, the conversion spec, the facts, the screenshots and the probe output. That is up to five reads of the same material per round, across two fix rounds and one PM correction.

## Proposal: one generated package per page

`engine/tools/page-package.js <slug> <page>` writes `design/packages/<page>.json` and a short `.md` view of it.

| Part | Taken from (approved sources only) |
|---|---|
| Page objective, sections in selling order, sizes, gate numbers | `design/SELL-PLAN.json` (status `approved`) + `library/pm/gates.json` |
| Design rules for this page | the approved design direction, this page's part only |
| Conversion must-haves | `design/CRO-SPEC.md` + the ★ items of `engine/templates/CRO-CHECKLIST.md` for this page type |
| Motion moments and their phone versions | the motion plan + `library/motion/MOBILE-PARITY.md` budgets |
| Source facts | the `source/` records the plan cites, plus the open placeholders in `missing.md` |
| Acceptance criteria | copied by code from the gates: design ≥ 32/40, CRO ≥ 17/20 with every ★ met, `sell-probe.js` with no ✗, motion parity, facts, PM acceptance |
| Fingerprints | sha256 of every input file + the generator version |

Rules:
- **Generated, never edited.** If an input changes, the package is stale. Then either regenerate it or have agents read the sources directly, the same fallback as `LEARNINGS-INDEX.md`.
- **Approved inputs only.** A plan or direction that is not `approved` makes the generator refuse.
- **The package routes; the gates decide.** Agents read the package first and go to the sources for detail. The probe scripts and rubrics stay the judges.

## Shared evidence, independent judgement

- **Shared (objective, versioned):** `snap.js` screenshots (1440 / 390 / 390 reduced motion), the output of `sell-probe`, `cro-probe` and `motion-parity`, and the source facts. These are kept under `audit/evidence/<page>/r<round>/` with a manifest of hashes. Where several reviewers run the same probe today, it runs once per round.
- **Not shared before each reviewer finishes:** other reviewers' scores, notes or verdicts. The loop collects all three verdicts first, then the fix brief combines them, as it does today.

## Measuring it

Use the protocol in `REAL-TASK-BENCHMARK.md`: one real authorised task as the baseline, a later comparable task with packages, then compare tokens per accepted page *and* the quality columns. The 30% reduction is a hypothesis until those two measurements exist.

## Risks and how they are handled

| Risk | Handling |
|---|---|
| Stale package | Fingerprints + fallback to the sources |
| Compression drops a rule | Acceptance criteria are copied by code from `gates.json` and the checklists, with a coverage test |
| Reviewers anchor on each other | No judgements in the package or the evidence folder |
| Workflow change breaks a run | Separate batch with fixture tests of `revamp-loop.js`; agents keep their source fallback |

**Size of the later batch:** one generator, one evidence-manifest helper, and prompt changes in `revamp-loop.js` and the five agents involved (builder, critic, fact-checker, CRO reviewer, PM). None of it is part of 4A.1.
