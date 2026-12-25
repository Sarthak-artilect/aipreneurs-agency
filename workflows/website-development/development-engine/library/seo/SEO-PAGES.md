# SEO-PAGES side track (SEO + AEO + GEO page sets)

Optional track for sites that need search pages beyond the main site: service pages, service × city/market pages, answer pages. Runs after stage 1 (facts) in parallel with stages 3–5, and ships before or with go-live. These pages may stay out of the main nav, but they must be reachable through HTML links (footer index, hub, HTML sitemap). Never only through `sitemap.xml`.

First written for the-aipreneurs-site (2026-10-28). The full research with sources is in that site's `research/seo-aeo-geo-plan.md`; copy the generic parts here at stage 9.

## Laws (2026)
- **Doorway / scaled-content risk.** Google's spam policy names city pages that only swap the city name as doorway abuse. A city/market page exists only if it carries **≥3 true, sourced, page-specific facts**. Otherwise cut it.
- **No implied presence.** Never imply an office, team, rating, client count or award that the client's `source/` doesn't hold. Online-only businesses don't get a Google Business Profile.
- **Schema.** Use Organization (`sameAs`), Service (`areaServed`), BreadcrumbList, and visible FAQ (FAQ rich results ended in May 2026; visible Q&A still helps answer engines). No LocalBusiness without a real address. No rating/review schema without real reviews.
- **AEO/GEO.** ChatGPT and Copilot draw heavily on Bing, so set up Bing Webmaster Tools and IndexNow. llms.txt has no measured effect. Third-party listings (Clutch, Sortlist, Reddit, LinkedIn) and real reviews are the main lever for "best X agency" answers.
- **Never build the full service × city grid.** Phase 1 is capped at about 25 pages. Phase 2 is chosen from Search Console data.

## Stages
| **S0 Fit** | Brief, `source/` | `seo/fit.md`: markets, services, is local intent real? Does a GBP qualify? | Owner confirms base location and in-person truth | Fit approved |
| **S1 Demand map** | Service and market lists, Keyword Planner/Trends/GSC export (if any) | `seo/demand.csv`: query, page, demand, competition, intent. Estimates labelled `est`. | Every row has a data source or the `est` label | ≤40 candidate pages ranked |
| **S2 Fact budget** | `source/`, public cited sources | `seo/facts/{page}.json`: unique true facts per page, each with a source | **≥3 page-specific facts per city/market page.** Pages that fail are cut. | Each surviving page has a fact budget |
| **S3 Architecture** | S1 + S2 | `seo/sitemap.md`: URL tree, phase tags, link map (parent/children/siblings), footer and HTML-sitemap entries | No orphans. Max 3 clicks from `/`. Phase 1 capped at **~25 pages**. | Owner approves the tree |
| **S4 Templates** | Design tokens, conversion plan | Astro layouts per page type, JSON-LD builders, title/meta rules | Schema validates. No LocalBusiness without an address. No rating schema without real reviews. | Template renders with a sample page |
| **S5 Draft** | Templates + fact budgets | Page content (Markdown/JSON) with short answers, FAQ, CTA | Copywriter cites the fact ID for every claim | All phase-1 pages drafted |
| **S6 Gate: thin / doorway / facts** | Drafts | `seo/gate-report.md` | **Blocks publish if:** (a) body similarity to any sibling is >60% (shingle/Jaccard); (b) <3 page-specific facts; (c) any claim lacks a source ID; (d) it implies an office, team, rating, client count or award that `source/` doesn't hold; (e) it has no primary CTA above the fold; (f) the body is <300 words of unique text; (g) the page isn't reachable via HTML links | 0 blocking issues |
| **S7 Ship & index** | Built pages | Deploy, sitemap.xml, robots.txt (search and AI bots allowed), GSC + Bing submitted, IndexNow ping | Lighthouse SEO ≥95, LCP <2.5 s on mobile (India throttle), all text in initial HTML | URLs show as "Discovered" in both consoles |
| **S8 Off-site** | Entity sheet | Profiles, sameAs, 90-day plan (4c) | The same entity text everywhere. Reviews must be real and verified. | Day-30 checklist done |
| **S9 Measure & prune** | GSC, Bing, GA4, prompt panel | `seo/report-{month}.md` | Pages with 0 impressions at 90 days get improved, merged or `noindex`ed | Phase-2 list chosen from data |

Gate S6 should be a script (`engine/tools/seo-gate.js`) and a fact-checker agent run, not a manual read.

---

Gate S6 should become a script (`engine/tools/seo-gate.js`, not written yet) plus a `dev-fact-checker` run.
