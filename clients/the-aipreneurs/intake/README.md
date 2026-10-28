# Drop folder — The AiPreneurs

Put whatever exists here, then run `node engine/tools/intake.js the-aipreneurs`. Nothing here is required; intake lists what is still missing.

| Folder | Put here | Becomes |
|---|---|---|
| `brand/` | logo files (name them `logo*.svg` / `logo*.png`), brand kit PDF, fonts you own | `source/assets/web/brand/`, tokens |
| `photos/` | hero, people, place, lifestyle photos | `source/assets/web/brand/` |
| `products/` | product or service images; name them `<handle>-1.jpg`, `<handle>-2.jpg` | product galleries |
| `products.csv` (here, at the top) | `handle,title,category,price,price_max,compare_at,description,images,collections,options` — `images` and `collections` are `|`-separated | `source/products.json`, `collections.json` |
| `proof/` | review screenshots, press, certificates, client logos (evidence for every claim) | `source/proof/` |
| `docs/` | about text, policies, decks, notes (md, txt, pdf, docx) | `source/docs/`, read by the brief analyst |

Videos stay local (git-ignored). Never put anything here the brand does not own.
