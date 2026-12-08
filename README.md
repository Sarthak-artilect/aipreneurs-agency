# Aipreneurs Agency

The agency's home: `AGENCY.md` (the game) · `brands/BRANDS.md` (every brand, its deck and site structure) · `clients/the-aipreneurs/` (the agency's own site) · `gpt/` (ChatGPT context). Private repo.

Resume with `/syncup` in this folder. Current state: `HANDOFF.md`. Agency site workflow: `WORKFLOW.md`. Brief: `clients/the-aipreneurs/BRIEF.md`.

Agency site commands:

```bash
npm ci && npx playwright install chromium
node engine/tools/intake.js the-aipreneurs    # after dropping files into clients/the-aipreneurs/intake/
npm run dev -- the-aipreneurs                 # live preview
npm run build -- the-aipreneurs               # static build
node engine/tools/snap.js the-aipreneurs home # screenshots 1440 / 390 / 390 reduced-motion
```
