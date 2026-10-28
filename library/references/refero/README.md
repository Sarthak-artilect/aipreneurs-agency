# Refero Styles (styles.refero.design): palettes + type systems from real sites

**What it is:** Refero's style library. It extracts the colour palette and type pairing from real, shipped websites and groups them into collections.
**Our use:** step 5 (direction/tokens). It is a sanity check that a proposed palette or type pair already exists on a credible live site, and a source of "near neighbours" when building `tokens.css`.

## Status: not crawled (on purpose)

| Check | Result |
|---|---|
| robots.txt | `Disallow: /` for **anthropic-ai, Claude-Web, ClaudeBot** (and GPTBot, CCBot, PerplexityBot…) |
| Other agents | Allowed, except `/api/`, `/extract/`, `/playground/` |
| What we did | Fetched robots.txt only. **No style pages, no sitemap, no API.** |
| `catalog.json` | Holds the robots summary and an **empty `styles[]` with a schema for manual capture** |

The brief says to respect robots.txt, and this one names our agent, so Refero is **manual-only** for us.

## How to use it manually (5 minutes per brand)

| # | Who | Action |
|---|---|---|
| 1 | Sarthak | Open styles.refero.design in a browser and search the brand's category (jewellery, fashion, beauty, editorial). |
| 2 | Sarthak | Pick **3–5 styles** that match the mood words in `DESIGN-DIRECTION.md`. |
| 3 | Sarthak | Paste each into `catalog.json → styles[]` using the schema: hexes with roles, display/body fonts, URL. |
| 4 | Art director | Map them to our tokens (below). Never copy a palette 1:1. Shift it toward the brand's own colours from its crawled source. |

## Token-mapping recipe (Refero style → our `tokens.css`)

| Refero gives | Our token | Rule |
|---|---|---|
| Background / paper | `--bg` | Keep warm-vs-cool consistent with the brand photography |
| Secondary surface | `--surface` | 3–6% luminance off `--bg` |
| Primary text | `--ink` | Contrast with `--bg` of at least 7:1 for body text |
| Muted text | `--ink-muted` | At least 4.5:1 |
| Hairlines | `--line` | About 12–18% ink on bg |
| Accent / brand | `--accent` | **One** accent. Comes from the brand's logo or packaging, not from Refero. |
| Display font | `--font-display` | Check the licence (Google Fonts or Fontshare first). Note any paid foundry font as a client question in `missing.md`. |
| Body font | `--font-body` | Must cover the brand's languages (e.g. Devanagari for Indian brands, if needed) |

Free alternatives if a Refero site uses a paid face: look for a Google Fonts or Fontshare face with the same skeleton (high-contrast didone, humanist sans, grotesk, etc.).
