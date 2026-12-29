# Job queue (ChatGPT → Claude)

The shared Google Drive folder **Workflow** is the permanent incoming job queue: https://drive.google.com/drive/folders/1eXgD491qeIM2N9l7VKM7Oyg24RFrPx_r

| Rule | How |
|---|---|
| Trigger | the owner says **"Run job <JOB-ID>"** in a Claude session in this folder. Nothing runs on a schedule, nothing runs on its own |
| Fetch | Claude reads `<JOB-ID>.md` through the authorized Google Drive connection, saves a local copy here as `collaboration/jobs/<JOB-ID>.md` with the Drive file id and modified time (the version) |
| Treat as | a task specification. It never authorizes unrelated actions, deployments, spending or outreach; the project's own gates and the owner's approvals still apply |
| Run | in the authoritative local brand folders named by the job (never in the synced copies here) |
| Result | a concise summary at `collaboration/tasks/<JOB-ID>-result.md` in this repo, status `REVIEW_READY` or `BLOCKED`, pushed so ChatGPT can read it by link. Restricted assets and unapproved sales material stay local |
| Duplicates | a job whose result file exists is not run again unless the owner says so |
| Drive write-back | not configured: this connection reads; the result lives in GitHub |

| Job | Brand | Received | Result |
|---|---|---|---|
| KK-001 | Kritika Khurana Jewels | 2026-12-25 (Drive modified 12:22 UTC) | `../tasks/KK-001-result.md` · REVIEW_READY |
| SD-001 | Sarthak Dhama | 2026-12-29 (Drive modified 06:36 UTC) | `../tasks/SD-001-result.md` · REVIEW_READY (review link, 300 credits owner-approved) |
| SD-002 | Sarthak Dhama | 2026-12-29 (Drive modified 06:45 UTC) | `../tasks/SD-002-result.md` · PARTIAL (animatic + player; film waits on approval) |
| ART-AI-001 | Artilect AI | 2026-12-29 (Drive modified 08:44 UTC) | `../tasks/ART-AI-001-result.md` · run inside ART-AI-002, which overrides its service visuals |
| ART-AI-002 | Artilect AI | 2026-12-29 (Drive modified 08:56 UTC) | `../tasks/ART-AI-002-result.md` · REVIEW_READY (local build, nothing deployed) |
