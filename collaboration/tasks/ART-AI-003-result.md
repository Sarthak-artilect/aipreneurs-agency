# ART-AI-003 result: artilect.ai, original services restored and five visuals rebuilt

| | |
|---|---|
| Job | `collaboration/jobs/ART-AI-003.md` (found in the old Workflow folder, not the private jobs folder) |
| Run | 2026-12-29, correction pass on the V1 of ART-AI-002, same folder `artilect-ai-revamp` |
| Status | **REVIEW_READY** (local build), with one score below target: home + services navigation 30/40 |
| Deployed / sent / spent | nothing / nothing / 0 |

## 1. Original services: original, 002, now
No page had been deleted in 002. The services looked removed: the header named only the new offer, the new page never mentioned them, and their three pictures were gone.

| Original service | Page | Original site | 002 | Now |
|---|---|---|---|---|
| **Smart Vision** | `smart-vision.html` | menu, home, services | kept, not in header | header, menu, home, services, new page |
| Covid solutions | `ai-wizards-covid-solution.html` | parent page only | parent page only | home, services, new page |
| Smart Retail | `ai-wizard-retail.html` | parent page only | parent page only | home, services, new page |
| Smart F&B | `smart-F-B.html` | parent page only | parent page only | home, services, new page |
| Smart Healthcare | `smart-healthcare.html` | parent page only | parent page only | home, services, new page |
| AI-Driven Marketing and Advertising | `ai-driven-marketing.html` | parent page only | parent page only | home, services, new page |
| Smart Warehouse and other Industries | `ai-warehouse-solutions.html` | parent page only | parent page only | home, services, new page |
| **AI Tools for Project Management** | `ai-tools-for-project-management.html` | menu, home, services | kept, not in header | header, menu, home, services, new page |
| IRIS vision for Site Inspections & HSE | `iris-vision-for-site-inspections-hse.html` | parent page only | parent page only | home, services, new page |
| Drone Based Survey | `drone-based-survey.html` | parent page only | parent page only | home, services, new page |
| AI-powered Project Management Software | `ai-powered-project-management-software.html` | parent page only | parent page only | home, services, new page |
| **Futuristic Design and Innovation Lab** | `futuristic-design-and-innovation-lab.html` | menu, home, services | kept, not in header | header, menu, home, services, new page |
| Store of Future Design Concept | `store-of-future-design-concept.html` | parent page only | parent page only | home, services, new page |
| Modernizing Existing Stores | `modernizing-existing-stores.html` | parent page only | parent page only | home, services, new page |
| 3D BIM for Integrated Design Approach | `bim.html` | parent page only | parent page only | home, services, new page |
| Hyper 3D Rendering and CAD | `hyper-3d.html` | parent page only | parent page only | home, services, new page |

The three original pictures (eye, tablet, headset) are back on the services page and on the new page. Home keeps the demos.

## 2. Causes and lessons
| What went wrong | Rule now |
|---|---|
| We checked files and addresses, not what a visitor notices | A service counts as kept only when its name is visible in the header, home, services and any new overview; a test checks the pages and links |
| Pictures looked good but did not explain the service | Every service picture shows input → action → output |
| A bottle was used to sell to architecture and fit-out businesses | Examples come from the customer's own world first |

## 3. Sections on /ai-services.html
| Section | 002 | Now | Label on the page | Source |
|---|---|---|---|---|
| 01 Content | bottle in three formats | one café direction and five materials → four views | Self-initiated concept | own invented café, AI-generated |
| 02 Websites | | **not changed** (its picture of this site's home was retaken because the header changed) | Real captures | own sites |
| 03 Support | chat widget | person on the phone → voice agent → CRM ticket → support team | Illustrative demo | made-up call; stock photo, CC0 according to Openverse |
| 04 Custom tools | plan and table | floor plan and door schedule → quantities → a person accepts → real CSV download | Working demo | own drawing tool on a sample villa |
| 05 Data | table of payments | cost against budget: figures, chart, trades, one decision | Sample data | made up |
| 06 Documents ("Project management" cover) | | **not changed** | Our own documents | own documents |
| 07 Automation | eight-stage list | email → details → purchase list → your approval → supplier message; headline and button in the owner's words | Simulation | made up |

Service order, headlines (except 07), typography, globe, typing, enquiry form and all original pages stay. On phones each picture now comes before the details, in all seven sections.

## 4. Tests
| Gate | Target | Result |
|---|---|---|
| Design critic, /ai-services.html | 32/40, none below 3 | **32/40** (28 before the fixes) |
| Design critic, home + services navigation | 32/40, none below 3 | **30/40, below target** (28 → 29 → 30); no must-fix left |
| Conversion, changed pages | 17/20 | **17/20** before the last fixes; not scored again |
| Facts | pass | **pass** (10 wording items found first, all corrected) |
| Behaviour, keyboard, form, reduced motion, accessibility rules | 0 failures | 61 of 61 |
| 22 pages at 1440, 1280, 768, 390, 320 | 0 problems | 0 problems, 623 links |
| Lighthouse, phone | | home 90, services 91, Technology & AI Services 85 |

The navigation score stays down because the three original pictures explain less than the demos and appear twice. After that score the pictures were aligned to the page edges; not scored again.

**Picture-only check (internal, not user testing; the reviewer had already seen the headings):** 03, 05 and 07 clear; 01 clear for architecture but narrower than "content"; 04 clear on the job, "custom" needs the text.

## 5. Evidence and review path
Local on the owner's machine, nothing hosted: before/after boards (original, 002, now) for desktop and phone, and five short loops, in `artilect-ai-revamp/evidence/art-ai-003/`. Review: `cd site && python3 -m http.server 4802` in that folder, then open http://localhost:4802. Commit `e407e3b`, tag `art-ai-003` (local repository, no remote).

## 6. Blockers and decisions for the owner
| # | Decision |
|---|---|
| 1 | Approve, or list changes |
| 2 | Hosted noindex review link: yes or no |
| 3 | Services page pictures: keep the three originals (now) or show the demos there too |
| 4 | Support photo: free licence, but no model release on file; keep or replace before launch |
| 5 | Still open from ART-AI-002: older claims, licences, Zepth / IRIS, one client proof |

**Not tested:** Safari, Firefox, a real phone, a screen reader, actually sending a message.
