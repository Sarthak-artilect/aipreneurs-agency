# Aipreneurs Agency — the game

> The goal: make the agency successful. This file is the one-page picture; brand detail lives in `brands/`.
> Facts about the agency come from `clients/the-aipreneurs/source/brand.json`; decisions are dated and owned.

## What the agency is
| | |
|---|---|
| Brand on the site | The AiPreneurs (sister of The AiPreneurs School: same owners; the School teaches, the agency sells services) |
| Sells to | D2C brands. India first, open to UAE / US / UK |
| Services | Automate · Converse · Build · Grow · Create (store/website development, performance marketing, workflow automation, WhatsApp/email/chatbot/AI-call agents, AI content, apps, video ads, custom workflows) |
| Front door | Free 30-minute call; the visitor leaves with an action plan of what to fix or automate first |
| Pricing | On request, for every service |
| Team lines | Rohit Khatri: Senior PM at Microsoft (Xbox) · Sarthak: team from a ₹200 Cr+ D2C brand (brand unnamed) |

## How we have been winning work (until 2026-12-08)
```
pick a D2C brand → /revamp (Revamp Engine) → preview site + deck → cold email
```
- 13 brands went through this as cold outreach; 5 more (Viralfind, Pique, Rohit's and Sarthak's sites) were built directly. Table: `brands/BRANDS.md`.
- Decks exist for 3 brands (Kritika Khurana Jewels, Sarkar, Only What's Needed); copies in `brands/<slug>/deck/`.

## The problem (owner + Rohit, 2026-12-08)
| Finding | Meaning |
|---|---|
| Rohit: the sites are fancy, but none of them sells | Final versions are not approved, so nothing has been sent as finished work |
| The Revamp Engine revamps every site the same way | Only the `/revamp` command was used: one recipe for every brand |
| Many parallel sessions on the Revamp Engine | High token use, scattered context |

## The new way (owner decision, 2026-12-08)
| Rule | What it means |
|---|---|
| One brand at a time, 1-on-1 | Each brand gets its own thinking: who buys, what makes them buy, what the site must change. No shared recipe |
| Sell first, fancy second | The test for every page is "does it sell", Rohit's bar |
| The agency runs from this folder | `brands/` is the map; each brand's code stays in its own repo until its 1-on-1 decides otherwise |
| Think with ChatGPT, build with Claude | `/gpt` writes a context file → owner pastes it into ChatGPT → ChatGPT's brief comes back into `gpt/` → `/gpt import` checks it → owner approves → Claude implements |

## Open questions (first topics for ChatGPT)
1. What makes a revamp *sell* for a D2C brand, per category (jewellery, perfume, food, footwear, lingerie, beauty, home, travel stays)?
2. How to judge "sells" before Rohit sees it: a checklist both of us trust.
3. Which brand to take 1-on-1 first, and in what order after that.
4. What the outreach should carry: full site, one page, a deck, or a short video.
5. The agency's own site: the built concept was dropped on 2026-10-31; what should it be now?
