# bnbme Revamp

Concept redesign of https://bnbmehomes.com: crawl → audit → design direction → animated working preview → pitch. Private repo; the brand owns its images and copy.

Start or resume a session with `/revamp bnbme`. Workflow: `WORKFLOW.md`. Current state: `HANDOFF.md`.

```bash
npm ci && npx playwright install chromium
npm run dev -- bnbme                 # live preview
npm run build -- bnbme               # static build
node engine/tools/snap.js bnbme home # screenshots 1440 / 390 / 390 reduced-motion
```
