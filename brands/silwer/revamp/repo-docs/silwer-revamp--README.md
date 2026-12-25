# Silwer Revamp

Concept redesign of https://silwer.in: crawl → audit → design direction → animated working preview → pitch. Private repo; the brand owns its images and copy.

Start or resume a session with `/revamp silwer`. Workflow: `WORKFLOW.md`. Current state: `HANDOFF.md`.

```bash
npm ci && npx playwright install chromium
npm run dev -- silwer                 # live preview
npm run build -- silwer               # static build
node engine/tools/snap.js silwer home # screenshots 1440 / 390 / 390 reduced-motion
```
