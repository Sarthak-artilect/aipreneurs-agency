# [Category] Web References: {{NAME}} pitch

Researched {{DATE}}. N references (brands, plus any adjacent-category or tech-demo sites, labelled as such).

**How each claim was checked**
- **Award / feature claims** come from the brand's Awwwards (or similar) page: studio, date, tags, highlighted elements. Exact on-screen behaviour is **unverified unless marked as seen in the fetched site's content or HTML**.
- **Live check** = HTTP status from curl on the research date, plus a fetch of the content where the site allows it. Sites that block bots (403) are marked, and only their award page counts as verified.
- **Prices** come from the store's Shopify `/products.json` feed (first variant) or from the page.

---

## How the category sells (measured)

`node engine/tools/sell-probe.js --url <store>-home=<url> <store>-collection=<url> <store>-product=<url> --category <id> --out clients/<slug>/research/sell-benchmarks` on a 390 × 844 phone, read-only. One screen = 844 px. Start from the `benchmarks` block of `library/pm/categories/<id>.md`.

| Store | Country | Home: first product at screen | 4th product at screen | Products in first 3 screens | Longest stretch with nothing to buy | Scroll held | Home length | Product page, first screen holds |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |
| **{{NAME}}, live site** | | | | | | | | |

- **Every winner does:**
- **None of them does:**
- **The number {{NAME}} should beat:**

---

## At a glance (the look)

| # | Brand | Country | Tier | Signature move | Home | Coll. | PDP | Live |
|---|---|---|---|---|:-:|:-:|:-:|:-:|
| 1 | | | | | ● | | | ✔ |

Price-peer flag: name the references closest to the client's price band (at least 2).

---

## Reference cards

### 1. Brand: project or page name
- **URL:** · country · tier and price range
- **Award:** source, date, studio, stack.
- **Moves worth learning:** (1) … (2) … (3) …
- **Informs:** which client pages.
- **Source:** award URL, plus the live-check result.

### Considered and excluded
| Site | Why excluded |
|---|---|

---

## Synthesis: recurring patterns

| # | Pattern | Seen in | Client fit on mobile |
|---|---|---|---|
| 1 | | | ✅ / ⚠️ / ❌ with a reason |

**Verdict:** where the "ahead of the market" feel should come from for this client, and what to leave out (weight, phones, Indian 4G, cost). For each move, where it can live without costing the sale: in a hero that already shows a product, its price and a button; beside the product grid; or below the first products.
