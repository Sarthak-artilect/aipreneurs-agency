# Real-task benchmark protocol

> Agreed 2026-12-08 (Phase 4A.1). Run it on the **next brand task the owner authorises anyway**. Never run a build only to test. Tokens alone prove nothing: always record the quality columns next to them.

## Steps

1. Pause other sessions where you can. `--bench-end` counts every new API call on this machine after the marker, in any project. Keep only the task's own sessions, using `bench.sessions_involved` and the per-project figures in the JSON.
2. Before the task, in the session that runs it: `python3 -I ~/.claude/scripts/usage-scan.py --bench-start <label>`. The label is `<slug>-<stages>-<YYYYMMDD>`, for example `acme-s3-5-20261215`.
3. Run the task normally, with every gate in place.
4. After it: `python3 -I ~/.claude/scripts/usage-scan.py --bench-end <label> --json`.
5. Record one row in the brand folder at `audit/benchmark/<label>.md`. Brand names stay in the brand folder; only anonymised numbers go back to the engine at stage 9.

## The row

| Group | Fields |
|---|---|
| Task | label, stages run, pages, model profile (`balanced`), engine commit (`ENGINE.json`) |
| Usage (`usage-scan`) | input, cache creation, cache read and output tokens; API calls (main / subagent); compactions; wall time |
| Quality | design score per page (/40); CRO per page (/20, every ★ met y/n); `sell-probe` ✗ count; motion parity pass; fact-check issues |
| Effort | review rounds per page; PM corrections; pages rebuilt; owner change requests |
| Outcome | owner acceptance: accepted / changes requested / rejected |

## Comparison rules

- Compare only like with like: the same stages, the same store type and the same model profile. Otherwise describe the numbers and claim no saving.
- Report **tokens per accepted page** next to the quality and effort columns. Fewer tokens with more rework or lower scores is not a saving.
- Measured file-size reductions (for example, 4A.1's mandatory reading) are not token savings and are never reported as such.

## Known limits

- Cloud runs (Run B at claude.ai/code) leave no local transcript. Record their usage separately where it is visible, or mark it as a gap.
- Thinking is counted inside output tokens and cannot be separated.
- One run is one sample. Treat the first comparison as a direction, not a result.
