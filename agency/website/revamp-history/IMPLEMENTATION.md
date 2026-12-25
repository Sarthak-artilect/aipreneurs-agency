# The AiPreneurs — implementation and launch

How to take the concept preview live as a static site on **Cloudflare Pages**. The preview is plain HTML, CSS and JS built by Vite: no server, no database, no CMS. Two pages: Home (`/`) and Contact (`/contact/`).

## 1. What gets deployed

| Item | Value |
|---|---|
| Source | `clients/the-aipreneurs/preview/` in `Sarthak-artilect/the-aipreneurs-revamp`, branch `main` |
| Build command | `npm ci && npm run build -- the-aipreneurs` (run from the repo root) |
| Output folder | `clients/the-aipreneurs/preview/dist` |
| Node version | 22 (set `NODE_VERSION=22` in Pages settings) |
| Weight | Hero stills, loop, pillar stills, reel and galaxy video live in `public/media/`; Pages serves them from its CDN. No file is over Pages' 25 MB limit |

## 2. Cloudflare Pages setup

1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**. Pick `Sarthak-artilect/the-aipreneurs-revamp`, branch `main`.
2. Framework preset: **None**. Build command and output folder from the table above. Root directory: repo root (leave blank).
3. Environment variable: `NODE_VERSION = 22`.
4. Save and deploy. The site appears at `<project>.pages.dev`. Every push to `main` redeploys; other branches get preview URLs.
5. Keep the `*.pages.dev` address `noindex` for good (step 5 below adds the header), so Google never indexes a duplicate of the real domain.

## 3. Domain and redirect (theaipreneurs.com currently redirects to the School)

Today `theaipreneurs.com` forwards visitors to the AiPreneurs School site. At launch the agency site takes the domain back, and the School keeps its own address (`theaipreneurs.school`).

| Step | Where | What |
|---|---|---|
| 1 | Wherever the redirect is set today (registrar forwarding, Cloudflare Page Rule / Redirect Rule, or a Shopify domain setting) | **Find it and note it before changing anything.** Check: registrar dashboard, Cloudflare → Rules → Redirect Rules / Page Rules, and Shopify → Settings → Domains on the School store |
| 2 | DNS | If the domain is not on Cloudflare yet, add it to Cloudflare (free plan) and switch the nameservers at the registrar. Email for `tech@theaipreneurs.com` must keep working: copy every `MX`, `TXT` (SPF, DKIM, DMARC) record across before the switch |
| 3 | Pages → project → **Custom domains** | Add `theaipreneurs.com` and `www.theaipreneurs.com`. Cloudflare creates the records and the SSL certificate |
| 4 | Remove the old redirect | Delete the forwarding rule from step 1 **at the same moment** you add the custom domain, so there is no gap |
| 5 | `www` → apex | Cloudflare → Rules → Redirect Rules: `www.theaipreneurs.com/*` → `https://theaipreneurs.com/$1`, 301 |
| 6 | School links | Anyone who had the old redirect bookmarked now lands on the agency site. The agency site already names and links the School in the work section; if the School needs a direct path, add a redirect `theaipreneurs.com/school` → `https://www.theaipreneurs.school/` (302 until it proves useful) |
| 7 | Check | `curl -I https://theaipreneurs.com` returns 200 from Cloudflare; `curl -I https://www.theaipreneurs.com` returns 301 to the apex; email still arrives |

## 4. Launch checklist: robots and noindex

The preview is private by design: every page carries `<meta name="robots" content="noindex,nofollow">`. At launch, and only on the real domain:

| # | Do | File |
|---|---|---|
| 1 | Remove the `noindex,nofollow` meta from both pages | `preview/index.html`, `preview/contact/index.html` |
| 2 | Add `public/robots.txt`: `User-agent: *` / `Allow: /` / `Sitemap: https://theaipreneurs.com/sitemap.xml` | `preview/public/robots.txt` |
| 3 | Add `public/sitemap.xml` with `/` and `/contact/` | `preview/public/sitemap.xml` |
| 4 | Canonical URLs, Open Graph and JSON-LD already use `https://theaipreneurs.com/…` (written at build time from `src/lib/seo.js`). If the domain changes, change it there once | `preview/src/lib/seo.js` |
| 5 | Keep `*.pages.dev` out of Google: add `public/_headers` with `https://:project.pages.dev/*` → `X-Robots-Tag: noindex` | `preview/public/_headers` |
| 6 | Search Console: add the domain property, submit the sitemap, request indexing of `/` | Google Search Console |
| 7 | Re-run Lighthouse and `node engine/tools/motion-parity.js the-aipreneurs home contact --out <dir> home=https://theaipreneurs.com/ contact=https://theaipreneurs.com/contact/` on the live URL | `audit/lighthouse/live-*.json` |

SEO on the preview scores low only because of steps 1–2; nothing else needs to change.

## 5. Calendar link swap

Every "Book a free audit" button opens WhatsApp with a prefilled message until the calendar exists (owner decision, 2026-10-31). When the booking link arrives:

1. Put the link in **one place**: `cta.bookingUrl` in `preview/src/lib/brand.js` (now `null`). Every "Book a free audit" button reads `bookHref()`, and the prerendered HTML is regenerated from it at build time. The contact page's three-question form posts to WhatsApp by design; decide whether it should hand off to the calendar instead, then rebuild and search `dist/` for `wa.me` to confirm only the intended WhatsApp links remain.
2. Keep WhatsApp as the secondary option ("Prefer WhatsApp?") on Contact and in the footer.
3. Open the link in the same tab on phones (Instagram's in-app browser handles that best).
4. Build, deploy, click every button on a phone once.

## 6. Contact form

The contact page's three-question form has no backend (`formEndpoint: null` in `client.json`): it opens WhatsApp with the answers prefilled. To receive submissions directly, pick one: Cloudflare Pages Function + email (Resend / Mailchannels), or a form service (Formspree, Basin). Set the endpoint, keep the WhatsApp fallback.

## 7. Analytics (optional, before launch)

Cloudflare Web Analytics (free, no cookie banner needed) can be switched on in the Pages project. GA4, Meta pixel and Google Ads tags need IDs from the owner (gap M9) and a consent decision.

## 8. What the owner still has to supply

| # | Item | Blocks | Now on the site |
|---|---|---|---|
| 1 | **Calendar booking link** (Calendly, Cal.com or Google) | Primary button destination | WhatsApp prefill |
| 2 | **Rohit's approval** of the cut-out portrait, plus a high-res original | Founder section | Cut-out marked "to approve" in its file name |
| 3 | **Domain access**: registrar login or Cloudflare account, and where the School redirect lives | Going live | Preview only |
| 4 | GSTIN and any legal suffix for THEAIPRENEURS | Footer legal line | Name only, no GSTIN |
| 5 | Privacy policy and terms (or approval of a drafted version) | Footer links, form consent line | Short privacy line |
| 6 | Reply time after booking, and who replies | Contact page promise | Not stated |
| 7 | Agency social links beyond Rohit's Instagram (LinkedIn, agency Instagram) | Footer, `sameAs` in schema | Rohit's Instagram only |
| 8 | Real client results the owner is happy to publish (with permission) | Proof; the site shows none today by design | Anonymous "a D2C brand" plate and the School |
| 9 | Analytics IDs (GA4, Meta, Google Ads) and Search Console access | Measurement | None |
| 10 | Form endpoint choice (section 6) | Direct form submissions | WhatsApp/email handoff |

## 9. Go-live order

1. Owner supplies items 1, 2, 3 (minimum).
2. Swap the calendar link (section 5), approve Rohit's portrait.
3. Deploy to Pages, check `*.pages.dev` on a phone.
4. Domain switch (section 3), same session as the redirect removal.
5. Robots/noindex steps (section 4), deploy again.
6. Live Lighthouse + motion parity, Search Console.
