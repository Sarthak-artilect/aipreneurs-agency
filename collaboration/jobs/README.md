# Job queue (ChatGPT → Claude)

The private Google Drive folder **Workflow Jobs (private)** is the incoming job queue since 2026-12-29: https://drive.google.com/drive/folders/1OIxdaICEj72cXjBznaIXJk50u-12r88O

New jobs go there only. The old public **Workflow** folder holds reference material. Until the owner has moved the earlier job files, if a named job is not in the private folder, fetch it by its Drive file id (ids do not change on a move) or look in the old folder: https://drive.google.com/drive/folders/1eXgD491qeIM2N9l7VKM7Oyg24RFrPx_r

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
| SD-001 | Sarthak Dhama | 2026-12-29 (Drive modified 06:36 UTC) | `../tasks/SD-001-result.md` · REVIEW_READY, superseded by SD-003 |
| SD-002 | Sarthak Dhama | 2026-12-29 (Drive modified 06:45 UTC) | `../tasks/SD-002-result.md` · PARTIAL, superseded by SD-003 |
| SD-003 | Sarthak Dhama | 2026-12-29 (pasted into the session; no Drive id) | `../tasks/SD-003-result.md` · REVIEW_READY (round 8: Level One final polish; real two-person Lichess game still to be played by people; round 7: automatic discovery, agency frame that scrolls, Off the Clock, My Path copy, Story Time subtitles integrated, After Hours console + Midnight Run, the owner's jazz; Story Time closed) (supersedes SD-001 and SD-002; 8,094 credits, 75 in round 8) |
| ART-AI-001 | Artilect AI | 2026-12-29 (Drive modified 08:44 UTC) | `../tasks/ART-AI-001-result.md` · run inside ART-AI-002, which overrides its service visuals |
| ART-AI-002 | Artilect AI | 2026-12-29 (Drive modified 08:56 UTC) | `../tasks/ART-AI-002-result.md` · REVIEW_READY (local build, nothing deployed) |
| ART-AI-003 | Artilect AI | 2026-12-29 (Drive modified 11:40 UTC; it was in the old Workflow folder) | `../tasks/ART-AI-003-result.md` · REVIEW_READY (local build; navigation score 30/40, below target) |
| ART-AI-004 | Artilect AI | 2026-12-29 (pasted by the owner, no Drive id) | `../tasks/ART-AI-004-result.md` · REVIEW_READY on https://artilect-ai-revamp.vercel.app |
