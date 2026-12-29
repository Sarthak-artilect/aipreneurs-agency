# ART-AI-004 result: floating navigation and a new support picture

| | |
|---|---|
| Job | `collaboration/jobs/ART-AI-004.md` (pasted by the owner, no Drive id) |
| Run | 2026-12-29, focused pass on the build of ART-AI-003, same folder `artilect-ai-revamp` |
| Status | **REVIEW_READY** on https://artilect-ai-revamp.vercel.app |
| Deployed / sent / spent | review link only, on the owner's word (2026-12-29); live site untouched / nothing / 0 |

## 1. Review preview
**https://artilect-ai-revamp.vercel.app** (support section: `/ai-services.html#support`). Hidden from search engines, open to anyone with the link. All 22 pages match the tested local build; checked in Chrome at desktop and phone width.

## 2. What changed
| Area | Before | Now |
|---|---|---|
| Header | full-width strip, two-line labels, menu button off to the side | compact floating bar in translucent glass, one-line labels, menu button inside |
| Header while scrolling | dark strip over white sections | dark on dark sections, light on light ones |
| Phone header | three loose pieces | one bar: logo, Let's Talk, menu |
| "Smarter support. Less manual work." picture | stock photo of a man on the phone | live call → AI understands → customer, order and ticket in the CRM → answered, approved, solved |

The support story finishes 4.5 seconds after it starts and is labelled "Illustrative demo": the call, customer and order are made up.

## 3. Copy changes
| Place | Change |
|---|---|
| Header | "AI Tools for Project Management" → "Project Management"; "Futuristic Design and Innovation Lab" → "Futuristic Design"; "Technology & AI Services" → "AI Services". Full names stay in the menu and on the pages |
| Support caption | "A made-up call, customer and order. No real system is connected." |
| Support headline and text | unchanged |

## 4. Tests
| Gate | Target | Result |
|---|---|---|
| Design critic, support section | 32/40, none below 3 | **33/40** (31 first) |
| Design critic, navigation | 32/40, none below 3 | **32/40**, exactly on target (31 before the last fix) |
| Behaviour, keyboard, form, reduced motion, accessibility rules | 0 failures | 67 of 67 |
| 22 pages at 1440, 1280, 768, 390, 320 | 0 problems | 0 problems, 623 links |
| Original services | none missing | all 16 still in place |
| Lighthouse, phone | | home 89 (was 90), Technology & AI Services 84 (was 85), measured before the last logo fix |

**Not tested:** Safari, Firefox, a real phone, a screen reader, actually sending a message.

## 5. Evidence
Local, in `artilect-ai-revamp/evidence/art-ai-004/`: `nav.jpg` and `support.jpg` (before and after, desktop and phone) and two short loops. Tag `art-ai-004` (local repository, no remote).

## 6. Blockers and decisions for the owner
| # | Decision |
|---|---|
| 1 | Approve, or list changes |
| 2 | Hosted review link: done |
| 3 | One service has three names: "Project Management" in the bar, "AI Tools" in the desktop menu, "AI Tools for Project Management" in the phone menu. Keep, or use one |
| 4 | Still open from ART-AI-003: pictures on the services page; older claims, licences, Zepth / IRIS, one client proof |

The question about the support photo's model release is closed: the photo is no longer used.

**Seen, not touched:** opening the menu writes a harmless error to the browser console; the earlier build does the same.
