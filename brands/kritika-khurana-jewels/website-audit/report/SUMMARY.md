# Kritika Khurana Jewels: audit summary

Pages audited 2026-11-11: home `/` (`home.md`), collection `/collections/luna` (`collection.md`), product `/products/medusa` (`product.md`). Evidence: `audit/before/live-*.jpg`, `audit/lighthouse/live-*.json` + `live-summary.md`, `research/meta-ads/raw/pixel.json`, `source/`. Platform: Shopify, Prestige theme (11.4.0) customised by Evolve Digital. Anything not measured is marked UNKNOWN.

## For the founder (plain English)

1. Your pieces and photography look like a fashion label. The product is not the problem.
2. On a phone, the home page downloads about **40 MB** (a full-HD video), and the main picture takes **10.7 s** to show (good is under 2.5 s).
3. Within 6 seconds, every page puts up a full-screen "leave your details" box, before the shopper has seen a single piece. Every ad click lands on it.
4. The first screen of the home page has no words and no button, so a new visitor doesn't know what you sell or where to tap.
5. Your best promises (free shipping in India, handcrafted in India, free repairs for 6 months) are hidden in policy pages or at the bottom of product pages.
6. There are no reviews, ratings or customer photos anywhere, so nothing on the page shows that other women bought and loved a piece.
7. On a phone, "Add to cart" sits almost two screens down on the product page.
8. Your Meta pixel works (page views and product views reach Meta), but there is no Google Analytics, so you can't see where shoppers drop off outside Meta.
9. Most fixes are about order, loading and saying things clearly; they don't need new products or a new brand.

## Headline numbers (Lighthouse 13.6.0, mobile / desktop)

| Page | Performance | LCP | Accessibility | SEO |
|---|---|---|---|---|
| Home | **47** / 69 | **10.7 s** / 3.8 s | 94 / 94 | 85 / 85 |
| Collection (Luna) | 62 / 77 | **12.0 s** ¹ / 3.1 s | 97 / 97 | 92 / 92 |
| Product (Medusa) | 70 / **92** | 5.0 s / 0.8 s | 95 / 99 | 100 / 100 |

¹ Lighthouse measured the email popup as the largest element. CLS is 0 to 0.002 everywhere, so nothing jumps around while the page loads. Best practices: 73–77 (third-party cookies, console network errors).

## Tracking (for the Meta ads pitch)

| Check | Finding |
|---|---|
| Meta Pixel | **Present.** ID `1083520017831859`, installed through the Shopify Facebook & Instagram app (not hand-coded) |
| Events seen | Home: PageView. Product: PageView + **ViewContent**. AddToCart / Purchase: not tested (we did not add to cart) |
| Conversions API (server-side) | UNKNOWN (not visible from the browser) |
| GA4 / GTM / Google Ads | **None found** |
| Other | Microsoft Clarity (session recording) installed; one unidentified Shopify app pixel; one custom pixel (contents not visible) |
| Apps loading scripts | EcomSend popup (~275 KiB), an AI chat widget on Azure ("brandagent", up to 410 KiB), Meta (~220 KiB), Clarity, Shop Pay |
| Cookie banner | None (Shopify reports it isn't required for India) |

## Top 10 fixes

| # | Fix | Cites | Impact | Effort |
|---|---|---|---|---|
| 1 | Replace the 31 MB 1080p hero video on phones with a ≤3 MB rendition or a still image; preload the poster with `fetchpriority="high"` + alt | H-1 | ●●●●● | ● |
| 2 | Stop the popup on first view: trigger after 30 s, 50 % scroll or exit intent; never on product pages from ads; ask for one field | H-2, C-2, P-1 | ●●●●● | ● |
| 3 | Product page on phone: name + price → Add to cart → trust line, description into an accordion; confirm the sticky add-to-cart bar | P-2 | ●●●●● | ●● |
| 4 | Trust line everywhere: "Free shipping across India · Handcrafted in India · Free repairs for 6 months"; announcement bar carries free shipping | H-4, C-4, P-4, P-5 | ●●●● | ● |
| 5 | Collect and show reviews with photos (reviews app + post-purchase WhatsApp ask); add `aggregateRating` | H-5, P-3 | ●●●● | ●● (needs buyers) |
| 6 | Hero with live text and a button (one brand line + "Shop New Arrivals"); content H1 | H-3, H-8 | ●●●● | ● |
| 7 | Add GA4 (Shopify Google & YouTube app) and check Meta AddToCart / InitiateCheckout / Purchase + Conversions API before spending on ads | `pixel.json` | ●●●● | ● |
| 8 | Give Luna and Solaris a story: H1, 2-line intro, banner; type and tone filters | C-1, C-3, H-6 | ●●● | ●● (copy from client) |
| 9 | Trim scripts: load the AI chat widget and EcomSend on idle/interaction (or drop the widget); 224–383 KiB unused JS per page | H-7, P-8 | ●●● | ●● |
| 10 | SEO hygiene: titles with category words, written meta descriptions (home and Luna have none), alt text for all 114 product images (all empty in Shopify), https OG images | H-8, H-9, C-5, P-6, P-7 | ●●● | ●● |

Impact ● = small, ●●●●● = large (judged from the evidence; no traffic or sales data available, so conversion lift is UNKNOWN). Effort ● = hours, ●●● = days.

## Sitewide issues

| ID | Severity | Issue | Evidence | Fix |
|---|---|---|---|---|
| S-1 | High | The two policy pages contradict each other on exchanges for damaged items (one allows an exchange, the other says no exchanges at all) | `source/missing.md` | Client decides; publish one policy and quote it on PDPs |
| S-2 | Medium | Policy promises that sell (free standard shipping in India) are never shown outside the policy page; prepaid-only and final-sale terms are also invisible before checkout | `pages__shipping-delivery.md`, `pages__shipping-policy.md` | Show them on PDP and in the bar; state "Prepaid · UPI, cards, net banking" near the CTA |
| S-3 | Medium | No About / Our Story page; the Founder's Note is the only brand story | `missing.md` | A short About page from the Founder's Note + studio and artisan photos **[needs client]** |
| S-4 | Low | "Kritika Khurana Label" (vendor, schema brand) vs "Kritika Khurana Jewels" (site) | product JSON-LD | One brand name in vendor and schema |
| S-5 | Low | Currency menu offers "United States (INR ₹)" | footer | Remove, or enable USD via Shopify Markets |
| S-6 | Low | "Jewelry" (announcement bar) vs "jewellery" (everywhere else) | `content/announcement-bar.md` | Use "jewellery" |

## What to keep (the redesign must preserve these)

| Keep | Why | Where |
|---|---|---|
| Editorial model photography and still-life shots | Already premium; it is the brand | `live-*-desktop.jpg`, `source/contact-sheet.jpg` |
| Founder's Note in Kritika's own voice ("pieces that feel collected rather than simply bought") | The only brand story, and a good one | `content/home.md` |
| Handcrafted in India · Free repairs for 6 months · gift-wrapped signature box with pouch | Real trust promises; just move them up | `content/products__medusa.md` |
| Handmade-variation note and care guide | Sets expectations honestly | PDP accordions |
| Clean black-and-white type and calm layout | Matches a fashion-led label | all pages |
| WhatsApp button on every page | Indian shoppers ask before buying | `kk-wa` link |
| Quick "+" add on cards; Buy it now on PDP | Short path to checkout | collection, PDP |
| Fast product page on desktop (92) and zero layout shift everywhere | Don't lose this in the rebuild | `live-summary.md` |
| Meta Pixel with ViewContent via the official Shopify app | Ad tracking foundation already works | `pixel.json` |

## Benchmark (home pages, checked 2026-11-11 at 390 px; Lighthouse mobile, one run each)

| | **KK (now)** | **Mejuri** · mejuri.com (redirected to /world/en/) | **Missoma** · missoma.com | **Outhouse** · outhouse-jewellery.com |
|---|---|---|---|---|
| Perf / LCP (mobile) | **47 / 10.7 s** | 28 / 31.3 s | 23 / 19.3 s | 31 / 22.4 s |
| TBT / CLS | 500 ms / 0 | 32,580 ms / 0.002 | 12,340 ms / 0.108 | 9,890 ms / 0.044 |
| Page weight | 40,890 KiB | 10,835 KiB | 16,979 KiB | 7,177 KiB |
| Accessibility / SEO | 94 / 85 | 85 / 92 | 81 / 92 | 84 / 92 |
| Promise in the first screen | None ("Welcome to Jewelry La La Land") | "In Store Sunday." | "Free Delivery £100+", "90-Day Returns", "Get Ahead With Gifts / Shop Most Gifted" | "Our icons are now ready to ship in 48-96 hours" |
| Storytelling | Founder's Note only | Sustainability report, certifications and partnerships | Gifting-led; sustainability page | Founders named (sisters Kaabia and Sasha Grewal); "handcrafted at our atelier by master artisans" |
| Product pages / reviews | No reviews; CTA 1.8 screens down | UNKNOWN (PDPs not audited) | UNKNOWN (PDPs not audited) | UNKNOWN (PDPs not audited) |
| Popup on arrival | Full-screen email + phone in 6 s | None seen | Cookie banner (UK) | None seen with text |

Benchmark reports: `audit/lighthouse/bench-{mejuri,missoma,outhouse}-mobile.json`.

**Takeaways:** (1) Speed is not where the big brands win. They are as slow or slower on a phone, and KK's product page is quicker than all three home pages. The pitch is "fix the 40 MB home page and keep your fast PDP", not "be like Mejuri". (2) Missoma and Outhouse put a concrete promise (shipping speed, delivery, returns) in the first line a shopper reads; KK uses that line for a greeting. (3) Outhouse tells a founder-and-atelier story in plain words on home; KK has the same raw material (founder, handcrafted in India) but only in a single quote. (4) None of the three threw a data-capture popup at a first-time phone visitor in our check.
