# Viralfind: conversion spec

> Status: draft, 2026-11-29. The auditor fills §1–3 and the "Live site" and "Facts" columns of §4 (stage 3). The art director fills "In the new page" and §5 (stage 5). The builder builds every row; the CRO reviewer checks every row, every round.
> Rules and the full element list: `library/conversion/PAGE-ESSENTIALS.md`, `library/conversion/PATTERNS.md`. Checklist: `engine/templates/CRO-CHECKLIST.md`.
> This spec says **what** each page carries. **Where** each thing sits, in which order and how large, is the product manager's `SELL-PLAN.md`, written from the category playbook (`library/pm/categories/`).

**Goal.** The preview works as a **store that converts** on a phone, not only as a concept. This is the bar we pitch.

**Hard rules**
- Facts come only from `source/`. A missing fact is a visible `[needs client input]` tag and a line in §2.
- Nothing invented: no reviews, ratings, counts, stock, countdowns, "bestseller" badges or urgency.
- Policies stay honest and sit near the buy action, including a no-returns or final-sale rule.
- The approved design is not redesigned for conversion. CRO elements are built in the same visual language.
- The preview is a mock store: the bag drawer works; Checkout shows "not in this preview".

## 1. Verified facts to use

| Fact (verbatim or a short form) | Source file |
|---|---|
| Shipping: | |
| Dispatch or delivery time: | |
| Returns / exchange / cancel: | |
| Payment methods (COD only if stated): | |
| Contact (WhatsApp, email, phone): | |
| Ratings and review counts shown on the live site: | |
| Founder, press, social reach (with the date seen): | |
| Offers that exist (bundles, subscription, wallet, gifting): | |

## 2. Not available: placeholders and client questions

- 

## 3. Live-site baseline

`node engine/tools/cro-probe.js <slug> --live` → `audit/cro-probe/*-live.json`. Scores use the 20-point checklist.

| Page | CRO /20 | ★ items failed | Buy button on a phone | Sticky CTA | Pop-up in 8 s | Elements missing · partial |
|---|---|---|---|---|---|---|
| Home | | | | | | |
| Collection | | | | | | |
| Product | | | | | | |

**The three numbers for the pitch:**
1. 
2. 
3. 

## 4. Must-have elements

Status: ✅ have · ◐ partial · ✗ missing. Every row from `PAGE-ESSENTIALS.md` gets a line. A row may be dropped only with a reason.

### Every page
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| S1 | Announcement bar | | | |
| S2 | Header: search, account, bag | | | |
| S3 | Bag drawer | | | |
| S4 | Search | | | |
| S5 | Contact path | | | |
| S6 | Footer: policies, contact, payment marks | | | |
| S7 | Sticky phone bar | | | |
| S8 | Page title and description | | | |
| S9 | Events | | | |
| S10 | Honest links | | | |

### Home
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| H1 | Hero: product, category in live text, CTA, proof | | | |
| H2 | Trust strip under the hero | | | |
| H3 | Shop by category / which one is mine | | | |
| H4 | Product rail with quick add | | | |
| H5 | What makes it different | | | |
| H6 | Proof block | | | |
| H7 | Offers that exist | | | |
| H8 | Founder or story | | | |
| H9 | FAQ | | | |
| H10 | Email or WhatsApp capture | | | |
| H11 | Closing CTA | | | |

### Collection
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| C1 | H1, count, one-line description | | | |
| C2 | Filters and sort | | | |
| C3 | Product cards | | | |
| C4 | First card in the first phone screen | | | |
| C5 | Trust strip | | | |
| C6 | Help choosing | | | |
| C7 | Bundles | | | |
| C8 | Next step | | | |
| C9 | Recently viewed | | | |

### Product
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| P1 | Breadcrumb | | | |
| P2 | Gallery with zoom | | | |
| P3 | Title | | | |
| P4 | Rating linked to reviews | | | |
| P5 | Price, per-unit price, offer | | | |
| P6 | Variant picker, size guide | | | |
| P7 | Quantity | | | |
| P8 | Add to bag + Buy now | | | |
| P9 | P3–P8 in the first phone screen | | | |
| P10 | Policy line under the button | | | |
| P11 | Delivery: pincode, dispatch, fee, COD | | | |
| P12 | Payment marks | | | |
| P13 | Highlights | | | |
| P14 | Description and details | | | |
| P15 | Reviews block | | | |
| P16 | Product FAQ | | | |
| P17 | Cross-sell and bundles | | | |
| P18 | Sticky buy bar on phones | | | |
| P19 | Share, recently viewed, help | | | |

### Category add-ons
| Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|
| | | | |

## 5. First phone screen (390 × 844), per page

| Page | What (live text) | For whom | Proof | Primary CTA (wording) | What must be inside 844 px |
|---|---|---|---|---|---|
| Home | | | | | |
| Collection | | | | | |
| Product | | | | | |

## 6. Ship bar

Design rubric ≥ 32/40 with no dimension below 3 · **CRO ≥ 17/20 with every ★ item met** · phone motion gate PASS · fact check pass · at most one placeholder line per component above the footer · Lighthouse mobile ≥ 85.
