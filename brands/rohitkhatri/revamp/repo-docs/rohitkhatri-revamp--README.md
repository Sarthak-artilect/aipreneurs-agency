# Rohit Khatri Revamp

Concept redesign of https://rohitkhatri.ai: crawl → audit → design direction → animated working preview → pitch. Private repo; the brand owns its images and copy.

Start or resume a session with `/revamp rohitkhatri`. Workflow: `WORKFLOW.md`. Current state: `HANDOFF.md`.

```bash
npm ci && npx playwright install chromium
npm run dev -- rohitkhatri                 # live preview
npm run build -- rohitkhatri               # static build
node engine/tools/snap.js rohitkhatri home # screenshots 1440 / 390 / 390 reduced-motion
```
