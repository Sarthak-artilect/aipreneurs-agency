# The product manager's library

What `revamp-pm` reads before it decides anything. The engine used to give every brand the same page recipe; this folder is why it no longer does. It holds the judgement in files, so the engine decides the same way whichever model runs it.

| File | What it is | Read by |
|---|---|---|
| `PM-MINDSET.md` | How a D2C product manager thinks: the metric tree, operating principles, the seven questions, decision rules, scoring, how to brief and review, when to ask the senior, anti-patterns | PM, senior |
| `READING-LIST.md` | The books and research behind it, one page-level rule each, and where the sources disagree | PM (when a rule is challenged) |
| `categories/<id>.md` | One playbook per category: the shopper, what sells it, page blueprints in selling order, first phone screens, proof ladder, objections, order-value levers, motion that helps or hurts, benchmark stores | PM, auditor, researcher, art director, CRO reviewer |
| `gates.json` | The numbers a page must meet, by page type and category. Enforced by `engine/tools/pm-check.js` (the plan) and `engine/tools/sell-probe.js` (the built page) | both tools, PM, senior |
| `TRAFFIC-AND-LANDING.md` | What a paid or social click does in its first seconds and screens, which page it should land on, what motion costs | PM, motion director, senior |
| `SELL-PATH-EVIDENCE.md` | The best-sourced facts in one sheet, for when someone wants a longer animated opening | PM, senior |
| `INDIA-D2C.md` | What an Indian shopper needs to see: COD, UPI, pincode, price display, trust | PM, auditor |
| `NEW-SITE.md` | Building with nothing to crawl: the brief, the cold start, learning from a competitor without copying | PM (mode `new`) |
| `examples/` | A worked sell plan that passed the check (`sell-plan-recode.md` and `.json`): the shape and depth to aim for, never content to copy | PM (mode `plan`) |
| `evidence/` | Measurements that set the gate numbers: our own previews against their live sites, and the category's best stores | whoever changes a gate |

## Picking the playbook

Pick by what the shopper is deciding, not by the brand's own label. When two fit, take the one that matches the product the ads sell, and name the other in `openQuestions`.

| The brand sells | Playbook id | Store types it usually is |
|---|---|---|
| Clothing, sleepwear, loungewear, innerwear, lingerie, shapewear, activewear | `apparel-fashion` | mid-catalogue, wide-catalogue |
| Shoes of any kind | `footwear` | small-range, mid-catalogue |
| Jewellery, watches, small accessories | `jewellery-accessories` | small-range, mid-catalogue |
| Makeup, skincare, kids' and baby personal care | `beauty-cosmetics` | mid-catalogue |
| Perfume, attar, body mist | `fragrance` | small-range, mid-catalogue |
| Packaged food, protein, supplements | `food-supplements` | small-range |
| Cleaners, detergents, household consumables | `home-care-consumables` | small-range, mid-catalogue |
| One hero product or a tiny range that solves one problem (strips, tape, a device, a sleep or posture aid) | `wellness-single-hero` | single-hero |
| Handicrafts, home decor, kitchen and dining, gifts: hundreds of products or more | `gifting-home-decor` | wide-catalogue |
| A brand-new product or small range with no reviews yet | `d2c-launch` (with the category playbook beside it) | single-hero, small-range |
| An app, software or AI tool: the action is a sign-up, a download, a waitlist or a demo | `app-saas-landing` | landing |
| A service or agency: the action is an enquiry, a call or a WhatsApp message | `service-lead-gen` | landing |

**Store type** comes from the product count: 1–3 `single-hero`, 4–20 `small-range`, 21–200 `mid-catalogue`, over 200 `wide-catalogue`; a site with no catalogue is `landing`. The gate numbers differ by store type inside a category where the playbook says so.

**No playbook fits.** Take the closest, set `confidence` to `low`, and ask the senior. After the brand ships, write the new playbook from `categories/_TEMPLATE.md` (WORKFLOW stage 9) so the next brand in that category starts ahead.

## Changing a gate number

A number in `gates.json` changes only with evidence: a measurement added to `evidence/`, or a source added to the playbook. A single brand that needs a different number sets it in its own `design/SELL-PLAN.json`: tighter with a reason, looser only with the senior's recorded answer.

## Keeping it current

- Every brand: the researcher measures the category's stores with `sell-probe.js --url` and adds them to the playbook's benchmark table (§10) with the date.
- A playbook whose benchmark table is older than 90 days gets re-measured before it is trusted.
- An owner review that contradicts a playbook is a finding: record it in `LEARNINGS.md` and in the playbook's "Never" or "What sells" table.
