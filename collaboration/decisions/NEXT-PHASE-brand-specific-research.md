# Next phase: brand-specific research before any further revamp

Status: **defined, not started** (owner's instruction, 2026-12-25). This file records the problem and the requirement so the next session can start from it. It contains no new research.

## The problem, as found on 2026-12-08
| Finding | Evidence |
|---|---|
| Every revamp used the same recipe | only the `/revamp` command (Revamp Engine) was used on all 12 prospects: crawl → concept → preview → deck → cold email (`workflows/website-revamp/`) |
| The outcome did not sell | Rohit's review of the revamped sites: "fancy, but none of them sells"; no final version was approved, nothing was sent as finished work |
| Brands differ, the sites did not | jewellery, perfume, food, footwear, lingerie, beauty, home decor, travel stays, consumer tech, personal brands all got the same structure and motion vocabulary |

## Why one recipe cannot sell across categories
Each category has a different buying decision, so the page that sells must differ in:
- **who buys and why**: gifting vs self-purchase (jewellery), ritual vs problem (beauty, food), trust vs discovery (travel stays, consumer tech);
- **the proof that converts**: hallmark and returns (jewellery), ingredients and certification (food, beauty), fit and size guidance (lingerie, footwear), reviews and photos of real stays (travel), case numbers (B2B/AI services);
- **the price anchor and the offer**: entry price, bundles, subscriptions, EMI, free trial;
- **the first action**: add to cart, WhatsApp, book, request a quote, download;
- **the objections**: authenticity, delivery time, skin safety, sizing, cancellation;
- **the visual language that signals the category's quality tier**: a luxury jeweller and a tape brand cannot share a motion system.

## What the next phase must do, in order
1. Owner picks the **first 1-on-1 brand** (open decision in `CONTEXT.md`).
2. **Independent research for that brand only**: its buyers, its category's leaders, what makes those sites sell, the brand's own data (catalogue, reviews, photos). Research first, no design before research.
3. A **sell checklist** both the owner and Rohit trust, written before the first page is judged (open question 2 in `AGENCY.md`).
4. Only then: one page, one concept, through the gates (sell-probe, fact-checker, critic ≥ 32/40, conversion reviewer).
5. Record what was learnt in that brand's `decisions/` and `feedback/`, and in `LEARNINGS.md`.

## What is already in this repository to start from
| Need | Where |
|---|---|
| Each brand's original site facts, audit, revamp source and deck | `brands/<slug>/` |
| The per-brand questions ChatGPT should answer first | `AGENCY.md` → "Open questions" |
| The Revamp Engine's pitch rubric and sell-probe | `workflows/website-revamp/revamp-engine/library/pitch/`, `engine/tools/sell-probe.js` |
| The conversion checklist | `workflows/website-development/development-engine/engine/templates/CRO-CHECKLIST.md` |

Do not start items 2 to 5 until the owner has made decision 1.
