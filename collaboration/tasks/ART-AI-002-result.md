# ART-AI-002 result: artilect.ai V1, run together with ART-AI-001

| | |
|---|---|
| Job | `collaboration/jobs/ART-AI-002.md`, merged with `ART-AI-001.md` (never run on its own; 002 overrides only its service visuals) |
| Run | 2026-12-29, in the brand's own folder `artilect-ai-revamp` (new, separate from Artilect Designs) |
| Status | **REVIEW_READY** (local build) |
| Reviewers | design critic, conversion reviewer, fact checker; two fix rounds, the maximum |
| Deployed / sent / spent | nothing / nothing / 0 |

## Results
| Gate | Target | Result |
|---|---|---|
| Design critic | 32/40, none below 3 | **32/40, no margin** (27 → 30 → 32) |
| Conversion | 17/20 | **19.2/20** (12.0 → 17.3 → 19.2) |
| Facts | pass | **pass** after corrections |
| All 22 pages at five widths | 0 problems | 0 problems, 584 links |
| Behaviour, keyboard, form, accessibility | 0 failures | 53 of 53 |

| Phone, Lighthouse lab | Live site today | V1 |
|---|---|---|
| Home | 71 | **90** |
| Smart Vision | 61 | **92** |
| Project management | 59 | **92** |
| Contact | 78 | **92** |
| Technology & AI Services | new page | **85** |

Home page weight on a phone: 9.5 MB → 2.9 MB. Main picture: 23.7 s → 3.5 s (simulated slow phone). SEO stays at 69 because the site is set to noindex; V1 keeps that.

## What changed
| Kept | Fixed | Added |
|---|---|---|
| Globe film, typing effect, typefaces, colours, logo, all 21 pages and their addresses | Clipped typing, swapped pictures and icons on home, misspelt banner, menu covering text on phones, missing form labels, slow loading | `/ai-services.html` with the seven Playbook services, each with a working or real example |
| Service texts (grammar slips corrected) | Invented names, ages and moods removed from the Smart Vision picture | Smart Vision detection sequence, drawing-check register, plan-to-room steps |
| Contact details | Form needs a first name plus email or phone; it still sends nothing by itself | Service carried into the form, next step on every page, enquiry events (not connected to any tool) |

## Section to reference
| V1 section | Reference | Borrowed |
|---|---|---|
| Smart Vision, Design Lab | Palantir AIP | numbered steps drive one large view, ending in a decision |
| Project management | Palantir AIP, Linear | record, issue, next step in one panel |
| Websites | Vercel Previews | own site as the main picture, desktop with phone |
| Support, custom tools, automation | Palantir AIP, Linear | one task, its status, the person who decides |
| Services list, closing, contact | Linear | plain headline, thin rules, one action |
| Home hero | Artilect | unchanged |

The Palantir workflow deep link opened, but its picture carousel did not draw in our capture.

## Decisions for the owner
| # | Decision |
|---|---|
| 1 | Approve V1 or list changes |
| 2 | A hosted, noindex review link for phones and for Rohit: yes or no |
| 3 | Older claims still on the site: gender, age, mood, face recognition, number plates, Covid, healthcare: keep, qualify or remove |
| 4 | Home sentence "Upgrade your retail space…" undersells the wider offer: keep or rewrite |
| 5 | Licences not on file: Square721 BT font, stock pictures, globe film |
| 6 | Relationship with the products Zepth and IRIS named on the site |
| 7 | One client name, result or quote that may be shown beside the enquiry button |
| 8 | Playbook v02 is still a preview; the page uses its service names and texts |

## Known and not fixed (two rounds used)
Smart Vision on a laptop: the final count lands just below the first screen. Smart Vision on phones: small detection labels. Project management on a laptop: main button just below the first screen.

## Not tested
Safari, Firefox, a real phone, a screen reader, actually sending a WhatsApp or email message.

## Where things are
Local on the owner's machine, not published: build, before and after pictures, hero recording, claims register, asset manifest, QA report, route list, migration and rollback checklist (`artilect-ai-revamp/README.md` lists the commands). Playbook source: `Message-Spine-v2.md` v2.0. Commit: `5840efa` (local repository, no remote).

Not run again unless the owner says so.
