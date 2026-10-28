# Mobbin — real shipped UI (screens, flows, website sections)

**What it is:** a library of screenshots and recordings from real apps and websites, tagged by screen pattern, flow, UI element, site section, style and category.
**Our use:** a reality check for ecommerce UX (PDP, collection, cart, nav, search, reviews), and a search engine for "how do premium brands lay out section X". It does **not** cover motion libraries or tokens.
**Fetched:** 2026-10-26 · `catalog.json` · robots.txt allows `*`. No login was used.

## Access map

| Layer | Public (no login) | Gated |
|---|---|---|
| Taxonomy (names + URLs of every pattern, flow, element, section, style, category) | ✅ all of it, via the sitemap | — |
| Explore landing page per tag | ✅ H1, blurb and a **teaser grid of about 40–60 examples** (product name + tags) | Everything after the teaser: "Log in or join for free to continue browsing" |
| Flows (ordered journeys: add-to-cart, checkout…) | ❌ only the title is visible | **Pro** |
| Search, Deep Search, collections (more than 3) | ❌ | Free account: 3 collections, limited apps. **Pro** ($10–15 a month): full access |
| Full-res screens and section videos | ❌ | Pro |
| Mobbin MCP (`search_screens`, `search_flows`, `search_sections`) | ❌ | **Pro** (OAuth, 60 requests a minute) |
| REST API | ❌ | **Team** plan |

What we captured: **66 public landing pages → 3,533 teaser examples** (product name, pattern tags, style tags, capture date), plus the full taxonomy (**1,488 tag pages**). We saved no images. They are Mobbin's captures of other companies' products, so we link to them only.

## Taxonomy, ecommerce slice (full lists are in `catalog.json → taxonomy`)

| Need | Mobbin pages (web screens · UI elements · site sections) |
|---|---|
| **PDP** | screens/`product-detail`, `web-product-configurator` · sections/`product-page`, `ecommerce-product-page-design-inspiration`, `product-gallery`, `add-to-cart-button` |
| **Collection / PLP** | screens/`shop-storefront`, `browse-discover`, `filter-sort` · sections/`product-listing-page`, `category-page-design`, `ecommerce-filters`, `store` · elements/`filter-panel-ui`, `grid-list` |
| **Cart / checkout** | screens/`shopping-cart-ui`, `checkout`, `order-confirmation` · sections/`shopping-cart-page`, `checkout-page` · elements/`drawer`, `checkout-card` |
| **Nav** | elements/`top-navigation-bar`, `navigation-menu`, `breadcrumbs`, `drawer` · sections/`navigation-section`, `mega-menu-examples`, `footer-section` |
| **Search** | screens/`search` · sections/`search-results-page`, `best-faceted-search-examples` · elements/`search-bar` |
| **Size guide** | No dedicated tag. Use elements/`modal-ui`, `drawer`, `table`, `accordion` and search "size guide" (Pro) |
| **Reviews** | screens/`reviews-ratings` · sections/`review-pages`, `testimonial-examples` · elements/`rating-control` |
| **Brand story** | sections/`about-us-for-ecommerce-website`, `our-story-website-page`, `showcase-section` |
| **Flows (Pro)** | flows/`adding-to-cart-bag`, `purchasing-ordering`, `searching-finding`, `filtering-sorting`, `saving-to-collection`, `reviewing-rating` |
| **Styles worth browsing** | styles/`luxury-website-design`, `luxury-design`, `editorial-design`, `scroll-effects`, `kinetic-typography`, `typography-animation`, `motion-website`, `minimal`, `premium-web-design` |
| **Industry** | categories/`jewelry-website-design`, `fashion-designer-website`, `top-trending-cosmetics-websites`, `ecommerce-website`, `storefront-design`, `lifestyle`, `website-revamp` |

## Products that recur in the public ecommerce teasers (worth a look on their live sites)

| Lens | Products |
|---|---|
| Luxury / fashion retail | FARFETCH, SSENSE, Selfridges, HODINKEE, Rains, Becane, Shupatto, KÖPPEN |
| Editorial commerce | Kinfolk, The New Yorker (store), In Common With, Shopify Editions, Zellerfeld |
| DTC brand stores | Glossier, Seed, Hims, Oura Ring, Daylight, Yellowbird, BAGGU, Graza, Kalstore, SOTF |
| Big-retail UX benchmark | Nike, adidas, IKEA, Etsy, Shop (Shopify), Depop |

## How to use it in our pipeline (manual, needs Sarthak's login)

| Step | Who | Action |
|---|---|---|
| 4 Research | Sarthak (logged in) | For the brand's industry, open `categories/<industry>` and 2–3 `styles/` pages. Save about 10 references to a collection named after the brand slug. |
| 6 Section layouts | Art director | Use the public `catalog.json` to pick candidate products per section. Sarthak then opens the logged-in `sections/<section>` page and screenshots 3–5 references into `clients/<slug>/research/mobbin/`. Screenshots are internal only and never ship. |
| 6 UX sanity | Art director | Check PDP, cart drawer and filters against `screens/product-detail`, `shopping-cart-ui` and `filter-sort`: the order of price, variant, CTA and trust items. |
| Optional | — | With a Pro plan, connect the Mobbin MCP (`https://api.mobbin.com/mcp`) and run `search_sections` from a subagent. Results are image-heavy, so keep them out of the main thread. |

**Rules:** a reference only shows that a product shipped a pattern, not that the pattern converts. Never copy layouts, text or assets one-to-one; adapt them to the brand's Two-Skies-style direction.
