# Intake for the Viralfind revamp (version 2)

The "live site" is the owner-approved corrected version 5 of the landing page (https://viralfind-preview.vercel.app, private, noindex), built in `01_Projects/viralfind-site` on 2026-12-01 after the co-founder Rohit rejected v4 on six points. This revamp is version 2: the full engine pass on that page, with a futuristic look (motionsites / v0 register) that stays at or above Rohit's own draft.

| What | Where | Use |
|---|---|---|
| The facts (18 public Reels, 14 creators, our observations, plans, founder, MCP, marks) | `../facts/*.json` | The only source of numbers and claims. `samples.json` views and usual are in thousands; outlier = views ÷ usual |
| The owner's brief and decisions | `BRIEF-v5.md` | Every decision row since 2026-11-26, including Rohit's six points and Sarthak's pick |
| Rohit's six points and the measured gap | `OWNER-REVIEW-2026-12-01.md` | The look floor: anything below it will be rejected again |
| The v5 design direction and sell plan | `DESIGN-DIRECTION.md`, `SELL-PLAN.md`, `MEASUREMENT.md` | What v5 is, section by section, and its measured numbers |
| Rohit's own draft V13.5.1 | `drafts/rohit-v13.5.1.html` | His look system (open it in a browser; 860 KB, images embedded). Fictional samples inside: never copy its numbers |
| The v5 preview code | `v5-preview/` | Reference implementation of the seven-screen demo, the data library (`src/lib/samples.js`) and the covers (`img/`). Reuse the data and the screens; the look is to be redesigned |

Rules carried over: never name Sandcastles; no GST or tax figures; no demo disclaimers on the private review; the creators' permissions and the owner's facts (contact, company, policies, credits) are open before any public launch.
