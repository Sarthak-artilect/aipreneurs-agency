# Pique

| | |
|---|---|
| Group | Direct (not cold email) |
| Website | https://usepique.io |
| What they sell | Creator conversion platform (Instagram comment-to-DM automation, SaaS); unlaunched (source/brand.json) |
| Status | Final site not approved by Rohit: "fancy, but does not sell" (owner, 2026-12-08). Next: 1-on-1 rework, sell-first. |
| Preview | not found in the brand files |
| Code | `../../../pique-revamp/` · repo `Sarthak-artilect/pique-revamp` · last commit 2026-11-16 · 15 uncommitted |
| Deck | none built |
| Brand docs | `../../../pique-revamp/clients/pique/`: CLOUD-BRIEF.md, IMPLEMENTATION.md, PITCH.md |

## Site structure (preview build)
Page type: saas-landing · 1 page(s)

| Page | Route |
|---|---|
| home | `/` |

## Last handoff: `pique-revamp/HANDOFF.md` (verbatim)
> Last updated: 2026-11-16 · Resume with `/revamp pique`
- 1. Owner review of the preview (`npm run dev -- pique`). Polish candidates from critic R2: MED lit-green hard seam under hero; MED "Lead captured" fires before Snapshot lands (move to ~0.72); LOWs: phone banner fade over status bar, desktop
- 2. Stage 7 pitch pack.
- 2b. Engine bugs found: shoot.js/motion-parity overflow compares to innerWidth (should be scrollWidth vs 390); parity area metric undercounts sticky stages; `playInView finishOnLeave`, `scrollBeats`, `scrambleText`, SSR hero prerender plugin
- 3. Stage 9 later: copy research to engine `library/research/saas-creator-tools.md`; engine lessons: crawler 403 path, non-store (SaaS landing) brands need a home-only `new-client` mode.

## 1-on-1 plan (fill in during this brand's session)
- Who buys, and what makes them buy:
- Why the current preview does not sell:
- What the site must change (ranked):
- Rohit's verdict:
- Decision log:
