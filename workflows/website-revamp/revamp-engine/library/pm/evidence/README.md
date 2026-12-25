# Evidence behind the gate numbers

Measurements that the numbers in `../gates.json` rest on. Add to this folder before changing a gate.

| File | What it is |
|---|---|
| `2026-11-26-shipped-previews.md` | All 11 previews the engine had shipped, each against its live site, three pages each: the audit that led to the PM layer |
| `2026-11-26-benchmarks.md` | Home pages of stores that sell in each category, measured the same way |
| `2026-11-26/shipped-previews.json` | The numbers, re-judgeable with `engine/tools/pm-gates.js` |
| `2026-11-26/audits/<slug>.md` | The PM agent's audit per brand: verdict, the comparison, five fixes ranked by score, a proposed home order |
| `2026-11-26/audits/<slug>.compare.md` | Live against new, judged with the gates as they stand |
| `2026-11-26/filmstrips/` | The first screens of every home page, live and new (1 s, 3 s, then one tile per phone screen) |

How to add a run: `node engine/tools/sell-probe.js --url <name>-home=<url> --category <id> --out <folder>`, then a dated table here with what it says and what it does not.
