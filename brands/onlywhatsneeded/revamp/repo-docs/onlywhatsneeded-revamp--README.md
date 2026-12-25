# Only What's Needed Revamp

Concept redesign of https://onlywhatsneeded.in: crawl → audit → design direction → animated working preview → pitch. Private repo; the brand owns its images and copy.

Start or resume a session with `/revamp onlywhatsneeded`. Workflow: `WORKFLOW.md`. Current state: `HANDOFF.md`.

```bash
npm ci && npx playwright install chromium
npm run dev -- onlywhatsneeded                 # live preview
npm run build -- onlywhatsneeded               # static build
node engine/tools/snap.js onlywhatsneeded home # screenshots 1440 / 390 / 390 reduced-motion
```
