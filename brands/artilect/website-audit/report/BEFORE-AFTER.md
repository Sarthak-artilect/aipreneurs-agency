# Artilect homepage: before and after

Same machine, local production builds. Lighthouse on localhost; re-run on a deployed URL before quoting it externally.

Final frames: `../after/final-sheet.jpg`. Before: `../before/home-desktop-sheet.jpg`.

| Measure | Before | After |
|---|---|---:|
| Services named and linked in the first screen | 0 of 3 | 3 of 3 |
| Scroll to reach all three services, 1440 | 914 px | 0 px |
| Scroll to reach all three services, 390 | 1,554 px | 0 px |
| Third service on home | AI in 6 places, Sustainability in 3 | Sustainability. AI remains only in JSON-LD |
| Page length, 390 | 16,296 px | 9,149 px |
| Lighthouse mobile performance | 77 | 83 and 93 (two runs) |
| Mobile LCP | 5.7 s | 3.1 and 4.4 s (two runs) |
| Lighthouse desktop performance | 96 | 98 and 99 (two runs) |
| Accessibility, mobile / desktop | 100 / 96 | 100 / 96 |
| Page weight, mobile | not recorded (hero film about 18 MB after idle) | 850 KiB |
| Motion parity gate | PASS, ratio 1.45 | PASS, ratio 0.92 |
| Long frames at 4× slowdown | 0 % | 0 % |
| CLS | 0 | 0 |
| Critic score | not scored | 32/40 (R1 26, R2 31) |

## Journey

| # | Owner brief | Before | After |
|---|---|---|---|
| 1 | Brand and positioning | Generic H1 over a daylight film | Frame 0: the real plan, studio's own line |
| 2 | What the company does | Prose, mentions AI | One sentence naming all three |
| 3 | Three services | Text cards at 671 px | Scroll stage: one room moves plan → render → built → thread |
| 4 | Approach | Interior only | Six phases across all three services |
| 5 | Projects | Three separate blocks, 20 tiles + 4 films | Work: lead, built rail, render + film rail |
| 6 | Trust | Scattered across 3 places | One ledger |
| 7 | Enquiry | Two closers in a row | One close |


## v2 (current, after the owner rejected v1 at -1/10)

Final frames: `../after-v2/final-sheet-desktop.jpg`, `../after-v2/final-sheet-phone.jpg`.

| Measure | Before | v1, rejected | v2 |
|---|---|---|---:|
| On-screen image L mean | .38 to .58 | .07 to .29 | .38 and up |
| Hero | Film | Blueprint | Film |
| Services named in first screen | 0 of 3 | 3 of 3 | 3 of 3 |
| Page length, 390 | 16,296 px | 9,149 px | 13,001 px |
| Lighthouse mobile performance | 77 | 83, 93 | 75, 76 |
| Mobile LCP | 5.7 s | 3.1, 4.4 s | 6.9 s |
| Lighthouse desktop performance | 96 | 98, 99 | 95, 96 |
| Parity gate | PASS | PASS | PASS |
| Fresh critic | not scored | 32/40, owner -1/10 | 31/40, 7/10 |
