# Revamp Engine: future improvements (not scheduled)

> Opened 8 Dec 2026 at the close of the engine setup (Phases 4A.1 and 4A.2). The setup is closed: these are optional,
> and none starts an implementation phase on its own. Each needs the owner's go, ideally with a measurement behind it
> (`REAL-TASK-BENCHMARK.md`). The page-package proposal (`PAGE-PACKAGE.md`) was implemented in 4A.2 with revision 1.

| # | Item | Why it waits | Trigger to pick it up |
|---|---|---|---|
| 1 | **Selective re-review (P3).** After a fix, re-run only the reviewers whose findings were fixed. | Deferred by the owner: all three reviewers re-run in full after every fix. | Two real builds show re-reviews that never change a verdict. |
| 2 | **Build once, serve once for the probes.** One vite build and one server shared by snap, sell-probe, cro-probe and motion-parity. | Their URL modes are read-only and do not gate (no bag click, no exit 1); a gating `--base` mode is needed in each, and `cro-probe.js` carries another session's uncommitted edit. | Probe wall-clock time becomes the bottleneck of a real build. |
| 3 | **Register `revamp-evidence` in `engine/models.json`** so profiles can move it (for example to a smaller model in `lean`). | `models.json` carries another session's uncommitted edits; the agent is pinned to sonnet in its own file, and `models.js` leaves unlisted agents alone. | Once that edit is committed. |
| 4 | **`SELL-PLAN.md` → `SELL-PLAN.json` wording** in the agent definitions (about ten places; the file is JSON). | Agents find the file today; the 4A.2 loop prompts already say `.json`. | Next edit of those definitions. |
| 5 | **Brand `.gitignore` for generated outputs** (`clients/*/audit/evidence/`, `clients/*/design/packages/`). | Logs are already ignored (`*.log`); the manifests and packages are small and harmless in a brand repo. Commit or ignore is the owner's call. | The first brand repo where the churn is noticed. |
| 6 | **Split long evidence runs.** A run longer than the Bash tool's 10-minute limit is cut off; the loop then falls back to reviewers running their own probes. | Typical runs are a few minutes. | A real run that hits the limit. |
| 7 | **Cloud run check (CLOUD-BRIEF B1)** of the 4A.2 loop. | Checked by design only: same node, vite and Playwright as the probes; untested in the cloud. | The next cloud Run B. |
| 8 | **First real run of `evidence.js` on a real brand build.** It reads the probes' report shapes as their code writes them today; only stubs exercised it. | No real brand build was allowed in 4A.2. | The next real brand build (it is also the token measurement). |
| 9 | **GPT Bridge defects GB-1…GB-5.** | Tracked separately: `00_System/MAINTENANCE-BACKLOG.md`. | Next bridge maintenance. |
