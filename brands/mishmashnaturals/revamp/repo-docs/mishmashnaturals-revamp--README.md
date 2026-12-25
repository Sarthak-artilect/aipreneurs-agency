# Mishmash Naturals Revamp

Concept redesign of https://www.mishmashnaturals.com: crawl → audit → design direction → animated working preview → pitch. Private repo; the brand owns its images and copy.

Start or resume a session with `/revamp mishmashnaturals`. Workflow: `WORKFLOW.md`. Current state: `HANDOFF.md`.

```bash
npm ci && npx playwright install chromium
npm run dev -- mishmashnaturals                 # live preview
npm run build -- mishmashnaturals               # static build
node engine/tools/snap.js mishmashnaturals home # screenshots 1440 / 390 / 390 reduced-motion
```
