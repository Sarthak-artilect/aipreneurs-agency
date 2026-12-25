# The AiPreneurs Revamp

Concept redesign of https://www.theaipreneurs.com: crawl → audit → design direction → animated working preview → pitch. Private repo; the brand owns its images and copy.

Start or resume a session with `/revamp the-aipreneurs`. Workflow: `WORKFLOW.md`. Current state: `HANDOFF.md`.

```bash
npm ci && npx playwright install chromium
npm run dev -- the-aipreneurs                 # live preview
npm run build -- the-aipreneurs               # static build
node engine/tools/snap.js the-aipreneurs home # screenshots 1440 / 390 / 390 reduced-motion
```
