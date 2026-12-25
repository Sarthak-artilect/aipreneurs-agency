# Audit: Home (`/`)

Sources: `audit/before/home-desktop.png`, `home-mobile.png` · `source/content/home.md` · `source/pages.json` · `source/navigation.json` · `audit/lighthouse/live-home-*.json` · `source/current-tokens.json`. Captured 2026-10-26.

Severity: **Critical** = loses sales or trust today · **High** = clear conversion or brand cost · **Medium** = worth fixing in the redesign · **Low** = polish.

## 1. Purpose

The home page has to answer three things in the first two screens: who Underneat is for (Indian women, Indian heat, Indian body proportions), what to buy first (shapewear and bras, sorted by need), and why to trust it (ratings, founder, policies). Today it shows a campaign banner, a category rail, a bestseller rail, a solution-area rail, an Airflow+ rail, three trust icons and a 1,900-word SEO block.

## 2. Content and voice

| # | Issue | Sev. | Fix |
|---|---|---|---|
| H-C1 | The brand's strongest positioning ("Fits are tested against Indian body proportions", "hold up through a full day in Indian heat and humidity", "sizing runs from XS to plus size") is buried inside the collapsed "Read more" SEO text (`content/home.md`). Nothing above the fold says it. | High | Lift two or three of these lines, verbatim, into the hero and a short "built for here" band. Keep the long SEO copy, but below the fold. |
| H-C2 | Section titles don't explain themselves: "Join the Under Club", "Under Club Stars", "Stars". The first-time visitor has to work out that these mean categories and bestsellers. | Medium | Keep the club wordplay as a small eyebrow, and make the heading plain: "Shop by category", "Bestsellers". |
| H-C3 | The founder (Kusha Kapila, per `pages__our-founders.md`) appears on the home page only as the nav item "Kusha's Top Picks". Her story ("Struggling to find shapewear that truly fit the Indian woman's lifestyle, climate, and body diversity") is the brand's best origin line and sits two clicks deep. | High | Add a short founder band with the verbatim line and a link to `/pages/our-founders`. Use a photo only if the client supplies one (`[needs client input]`). |
| H-C4 | The hero is a campaign slogan ("In my pink era") for one product. It says nothing about the brand to a first-time visitor. | Medium | Pair the campaign with a brand line, or rotate it behind a brand-first hero. |
| H-C5 | The "Why People Choose" band repeats claims ("Certified quality", "Loved by 1 Million+ Happy Customers") with no detail. "Certified" by whom isn't stated anywhere in `source/`. | Medium | Quote the claims as the brand's own words, and ask the client what the certification is (added to the open questions). Don't add new claims. |
| H-C6 | Product names are cut off on cards ("Minimizer Bra for Heavy Bust - Wired Non-…"). The SEO-style long titles in `products.json` don't fit a card. | Medium | Show a short display name on cards (the part before " - "), keep the full title on the PDP. |

## 3. Visual design

| # | Issue | Sev. | Fix |
|---|---|---|---|
| H-V1 | The look reads as a stock Shopify theme: Montserrat everywhere (`current-tokens.json`: 1 font face), 11 px uppercase buttons, equal-weight rails stacked one after another. There's no single focal moment after the hero. | High | One display face plus one text face, a deliberate type scale, and one signature moment per page (see DESIGN-DIRECTION). |
| H-V2 | The brand has its own palette: cocoa `#5e3023` (most-used colour, 59 uses), coral `#ef6f4d`, cream `#fff9ee`, blush `#fff4f2`, plus the skin-tone product colours (Beige, Black, Brown). It's applied inconsistently, and the body text is grey `rgb(92 92 92)`. | Medium | Build the token set from these sampled colours; body text in cocoa, not grey. |
| H-V3 | The photography is strong and varied (real Indian women, several body sizes and skin tones: `contact-sheet.jpg`, the "Stars" rail), but it's shown small and identical in every rail. | High | Give the on-body photos room: one large image per need (Bust, Tummy, Waist, Hip), not four equal tiles. |
| H-V4 | The four "Shop by Solution Area" tiles are cropped torsos with no faces, on mixed backgrounds (`home-desktop.png`). This is the brand's best navigation idea, but it's presented as an afterthought. | High | Make Solution Area the home page's core section (see SUMMARY fix 2). Crop at the shoulder or show the full figure, never mid-face. |
| H-V5 | The desktop footer has a large decorative swirl and lots of empty space; the mobile footer is a long list. | Low | Compact four-column footer; accordion on mobile. |

## 4. UX and conversion

| # | Issue | Sev. | Fix |
|---|---|---|---|
| H-U1 | **Navigation is inconsistent.** The header (`navigation.json`) mixes collection links (`/collections/bestsellers`) with *search-result* links (`/search?q=Shapewear&type=product`, `/search?q=Bodysuit…`, `/search?q=Minimizer+Bra…`). Search pages have no SEO value, no curated order and no filters. The mega menu also contains review links (`#nector-reviews`) and four "VIEW PRODUCT" links. | Critical | Point every menu item to a real collection (`/collections/shapewear`, `/collections/bodysuit`, `/collections/minimizer-bras`, `/collections/backless-bra`). Group the menu by need (Bust/Tummy/Waist/Hip) and by type. |
| H-U2 | The solution-area collections exist (`collections.json`: Bust 23, Tummy 12, Waist 16, HIP 11, Butt 10), but "Butt" isn't in the home tiles and "HIP" is written in capitals. | Medium | Five tiles with consistent names, each with the real product count. |
| H-U3 | Both product rails use "Quick Buy" buttons, but there's no size information on the card. For shapewear, size is the main purchase worry. | High | Show the size range on the card ("S–3XL", from `products.json` options) and link "Find your size" next to it. |
| H-U4 | Trust signals are thin above the fold: only the announcement bar ("Loved by 1 Million+ Happy Customers"). Ratings exist (e.g. "4.7 (2708)") but only on cards. Return rules, free-shipping threshold and COD aren't mentioned on home at all. | High | A slim trust strip under the hero with verbatim policy facts: "Free shipping on all orders above ₹999" and "COD is available for eligible orders" (`pages__shipping-policy.md`). |
| H-U5 | "Find Your Fit" (`pages__find-your-fit.md`) is a real fit quiz, but it asks for a phone number before showing the result. | High | Show the size first, then offer to save it by WhatsApp. (Client decision: this is also a lead-capture tool.) |
| H-U6 | Mobile: the hero is a slider with five dots and no visible text CTA other than a small "Shop now" pill. Rails cut off the third card. Tap targets fail Lighthouse `target-size` on desktop. | Medium | A static first slide with a full-width CTA; rails with scroll-snap and a visible "see all". 44 px minimum tap targets. |
| H-U7 | An "Underwoman" AI chat widget and a floating coral button sit over content on every page. | Low | Keep one floating action (chat or WhatsApp), not both. |

## 5. Technical SEO (from `source/pages.json`)

| Item | Value | Sev. | Fix |
|---|---|---|---|
| Title | "Lingerie: Buy Lingerie for Women Online in India \| UNDERNEAT" (60 chars) | Low | Fine. Consider leading with the brand's differentiator ("Shapewear & lingerie for Indian bodies and weather"). |
| Meta description | 143 chars, generic ("comfortable, stylish lingerie") | Low | Mention shapewear, XS to plus size and Indian weather. |
| H1 | "Lingerie for Women Online" — hidden-looking, not the visible hero message | Medium | Make the visible hero headline the H1. |
| Heading structure | 13 H2s, many of them SEO paragraphs ("Shop Lingerie Online at Best Prices"); "Stars" is an H2 | Low | Keep the SEO block, but use H2s for real sections. |
| Structured data | Organization, WebSite only | Medium | Add `ItemList` for the bestseller rail; keep Organization with `sameAs` (Instagram, YouTube, LinkedIn from `footer_nav`). |
| OG image | `WhatsApp_Image_2025-06-14_at_12.19.01_PM.jpg`, the same on home and collection | Medium | A designed 1200×630 share image per page type. |
| Image alt | 0 images missing alt on the page, but every banner's alt is just "UNDERNEAT" (Lighthouse `image-redundant-alt`). `products.json` has `alt: null` on all 953 product images. | Medium | Descriptive alt per image: product, colour, view ("Strapless Butt Lifting Bodysuit in Beige, side view"). |
| Canonical | `https://underneat.in/` ✔ | — | — |

## 6. Performance (Lighthouse 12.8.2, `live-home-*.json`)

| Metric | Mobile | Desktop |
|---|---|---|
| Performance | **71** | 69 |
| Accessibility | 86 | 78 |
| Best practices | 100 | **56** |
| LCP | **5.8 s** | 2.4 s |
| Speed index | 4.9 s | 4.2 s |
| Page weight | 1,959 KiB | 9,634 KiB |
| DOM size | 2,599 elements | 2,718 |

| # | Issue | Sev. | Fix |
|---|---|---|---|
| H-P1 | Mobile LCP is 5.8 s. The LCP element is the hero banner image (`Website_Banner_95.avif`) in a slider. | High | One preloaded, correctly sized hero image (`fetchpriority="high"`); the other slides load lazily after interaction. Target LCP < 2.5 s. |
| H-P2 | Desktop loads 9.6 MB, with ~1.1 MB of unused JavaScript. Third parties: Google Tag Manager (1.2 MB, 258 ms blocking), shipway.com, gokwik.co, moengage.com, bigatom.ai, Facebook, JSDelivr. | High | Audit the app stack with the client; load marketing tags after interaction. |
| H-P3 | Console errors on every page: `Identifier 'Modal' has already been declared`, `Cannot read properties of undefined (reading 'initialised')` (`live-summary.md`). Best-practices score 56 on desktop. | High | Two apps or theme files both define `Modal`. Remove the duplicate script include. |
| H-P4 | `meta viewport` disables zoom (`user-scalable=no` or `maximum-scale<5`). Accessibility failure on all pages. | High | Remove the zoom restriction. |
| H-P5 | Accessibility: colour-contrast failures, links and buttons without names (icon-only buttons). | Medium | Contrast ≥ 4.5:1, `aria-label` on icon buttons. |
| H-P6 | 303 KiB of oversized images on mobile (`uses-responsive-images`). | Medium | Correct `sizes` attributes on rail images. |
