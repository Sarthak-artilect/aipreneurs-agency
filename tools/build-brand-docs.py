#!/usr/bin/env python3
"""Build the per-brand context files and the brand index from what is actually on disk (deterministic, no AI text).

For every brands/<slug>/ it reads BRAND.md (the status card) and the folders sync-knowledge.py filled, then writes
README.md, CONTEXT.md, STATUS.md, feedback/README.md, decisions/README.md, competitors/README.md (when empty),
revamp/README.md and revamp/screenshots/README.md. Then brands/INDEX.md and sales/pipeline/PIPELINE.md.
Anything the sources do not hold is written as "missing". Re-run after every sync.

  python3 tools/build-brand-docs.py [--urls tools/url-check.txt]
"""
import argparse, json, re, subprocess, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BR = ROOT / 'brands'
GROUPS = {'cold': 'Prospect (cold outreach, no contact recorded)', 'direct': 'Direct'}
RELATION = {  # from brands/BRANDS.md and AGENCY.md; the owner can correct these in BRAND.md
    'artilect': 'Internal: Artilect Designs is the owners\' own company site', 'artilect-ai': 'Internal: Artilect AI (artilect.ai), separate from Artilect Designs', 'viralfind': 'Internal product (own)',
    'pique': 'Partner product (usepique.io)', 'rohitkhatri': 'Personal brand of the co-founder', 'sarthak-dhama': 'Personal brand of the owner',
    'sarthak-work': 'Internal tool (owner\'s work dashboard)'}
CATEGORY = {  # the category the revamp work treated the brand as; "What they sell" in BRAND.md is the source where present
    'kritika-khurana-jewels': 'Jewellery', 'sarkar': 'Ecommerce store', 'onlywhatsneeded': 'Clean-label protein / nutrition', 'silwer': 'Silver jewellery',
    'borngood': 'Home-care / cleaning', 'exclusivelane': 'Home decor and handicrafts', 'midnightangelsbypc': 'Fashion / lingerie', 'mishmashnaturals': 'Natural beauty',
    'pureflow': 'Fitness / kinesiology tape', 'recode': 'Beauty / cosmetics', 'underneat': 'Lingerie and shapewear', 'bnbme': 'Holiday-home stays (Dubai)',
    'artilect': 'Architecture rendering studio', 'artilect-ai': 'AI and technology services (B2B)', 'viralfind': 'AI tool / product', 'pique': 'SaaS tool', 'rohitkhatri': 'Personal brand (product leader)',
    'sarthak-dhama': 'Personal brand', 'sarthak-work': 'Internal dashboard'}

def card(slug):
    f = BR / slug / 'BRAND.md'
    if not f.exists(): return {}, ''
    t = f.read_text(); d = {}
    for m in re.finditer(r'^\| *([^|]*?) *\| *(.*?) *\|$', t, re.M):
        k, v = m.group(1).strip(), m.group(2).strip()
        if k in ('', '---') or v == '---' or k == 'Page' or k == 'Route': continue
        if k: d[k] = v
        elif 'Code' in d: d['Code'] += ' · ' + v
    return d, t

def section(t, title):
    m = re.search(r'^## ' + re.escape(title) + r'.*?$\n(.*?)(?=^## |\Z)', t, re.M | re.S)
    return m.group(1).strip() if m else ''

def plan_fields(t):
    sec = section(t, '1-on-1 plan'); out = {}
    for line in sec.splitlines():
        m = re.match(r'^- (.+?):\s*(.*)$', line)
        if m: out[m.group(1)] = m.group(2).strip()
    return out

def count(p, exts=('.md',)):
    return sum(1 for f in p.rglob('*') if f.is_file() and f.suffix in exts) if p.exists() else 0

def files(p, exts, limit=12):
    return sorted([f for f in p.rglob('*') if f.is_file() and f.suffix in exts], key=lambda f: str(f))[:limit] if p.exists() else []

def rel(p, frm): return Path('../' * 0) / p.relative_to(frm)

def urls_status(path):
    st = {}
    if path and Path(path).exists():
        for line in Path(path).read_text().splitlines():
            parts = line.split()
            if len(parts) == 2: st[parts[1].rstrip('/')] = parts[0]
    return st

def url_cell(u, st):
    if not u: return 'missing'
    code = st.get(u.rstrip('/'))
    tag = '' if code is None else (' ✅' if code == '200' else f' ⚠️ {code}')
    return f'[{u.replace("https://", "")}]({u}){tag}'

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--urls', default=str(ROOT / 'tools' / 'url-check.txt')); a = ap.parse_args()
    st = urls_status(a.urls)
    manifest = json.loads((ROOT / 'tools' / 'sync-manifest.json').read_text()) if (ROOT / 'tools' / 'sync-manifest.json').exists() else {'brands': {}}
    import importlib.util
    spec = importlib.util.spec_from_file_location('sk', ROOT / 'tools' / 'sync-knowledge.py'); sk = importlib.util.module_from_spec(spec); spec.loader.exec_module(sk)
    rows = []; today = time.strftime('%Y-%m-%d')
    for slug, (group, sources) in sk.BRANDS.items():
        b = BR / slug; b.mkdir(exist_ok=True)
        c, t = card(slug); plan = plan_fields(t)
        name = (t.splitlines()[0].lstrip('# ').strip() if t else slug)
        website = re.search(r'https?://\S+', c.get('Website', '') or '')
        website = website.group(0).rstrip('·') if website else ''
        previews = re.findall(r'https?://[^\s·)]+', c.get('Preview', '') or '')
        decks = sorted((b / 'deck').glob('*.pdf')) if (b / 'deck').exists() else []
        research_n = count(b / 'research', ('.md',)); audit_n = count(b / 'website-audit', ('.md', '.html')); design_n = count(b / 'design-references', ('.md',))
        outreach = b / 'outreach'; email = list(outreach.rglob('email.md')) if outreach.exists() else []
        src = b / 'revamp' / 'source'; src_n = count(src, ('.js', '.mjs', '.css', '.html', '.json', '.ts'))
        comp = [f for f in files(b / 'research', ('.md',), 50) if re.search(r'competit|benchmark|reference|teardown', f.name, re.I)]
        handoff_next = [l for l in section(t, 'Last handoff').splitlines() if l.startswith('- ')]
        relation = RELATION.get(slug, GROUPS[group])
        status_line = c.get('Status', 'missing')
        preview_cells = ' · '.join(url_cell(u, st) for u in previews) if previews else 'missing (local build only)'
        # README
        lines = [f'# {name}', '', f'> Context card built {today} by `tools/build-brand-docs.py` from `BRAND.md` and the synced folders. Facts only; "missing" means the workspace holds nothing on it.', '',
                 '| | |', '|---|---|',
                 f'| Business category | {CATEGORY.get(slug, "missing")} |',
                 f'| Official website | {url_cell(website, st)} |',
                 f'| Relationship with the agency | {relation} |',
                 f'| What they sell (card) | {c.get("What they sell", "missing")} |',
                 f'| Revamp preview | {preview_cells} |',
                 f'| Current status | {status_line} |',
                 f'| Code (local folder · repo) | {c.get("Code", "missing")} |', '']
        lines += ['## Existing work completed', '']
        done = []
        if src_n: done.append(f'- Revamp preview source: `revamp/source/` ({src_n} files; media and fonts not copied, see `revamp/README.md`)')
        if audit_n: done.append(f'- Website audit: `website-audit/` ({audit_n} reports and pages)')
        if research_n: done.append(f'- Research: `research/` ({research_n} notes)')
        if design_n: done.append(f'- Design direction: `design-references/` ({design_n} documents)')
        if decks: done.append('- Pitch deck(s): ' + ' · '.join(f'`deck/{d.name}`' for d in decks))
        if email: done.append('- Outreach kit drafted: `outreach/` (email, audit page, deck, storyboard, video script). **Nothing recorded as sent.**')
        if (b / 'pitch-deck').exists(): done.append('- Pitch pack sources: `pitch-deck/`')
        lines += (done or ['- missing: no revamp folders found for this brand']) + ['']
        lines += ['## Research already conducted', ''] + ([f'- `{f.relative_to(b)}`' for f in files(b / 'research', ('.md',))] or ['- missing']) + ['']
        lines += ['## Competitor research', ''] + ([f'- `{f.relative_to(b)}`' for f in comp] or ['- missing: no competitor file in this brand\'s research; the only agency-wide note is `../../research/competitors-2026-10-31.md`']) + ['']
        lines += ['## Identified website and business problems', '']
        rep = files(b / 'website-audit' / 'report', ('.md',)) or files(b / 'website-audit', ('.md',), 6)
        lines += ([f'- see `{f.relative_to(b)}`' for f in rep] or ['- missing: no audit report copied']) + [f'- Why the current preview does not sell (1-on-1 plan): {plan.get("Why the current preview does not sell") or "missing (not filled yet)"}', '']
        lines += ['## Previous design decisions', ''] + ([f'- `{f.relative_to(b)}`' for f in files(b / 'design-references', ('.md',))] or ['- missing']) + ['- Agency-wide decisions: `../../collaboration/decisions/DECISIONS.md`', '']
        lines += ['## Feedback received', '', f'- Rohit (co-founder), 2026-12-08, about every revamp: "fancy, but does not sell". Final versions not approved.', f'- Rohit\'s verdict on this brand (1-on-1 plan): {plan.get("Rohit\'s verdict") or "missing (not filled yet)"}', '- Client feedback: missing (no contact recorded)', '']
        lines += ['## Current status', '', f'- {status_line}', f'- Last handoff of the brand repo: see `BRAND.md` ("Last handoff") and `revamp/repo-docs/`', '']
        missing = []
        if not research_n: missing.append('brand-specific research')
        if not comp: missing.append('competitor research')
        if not audit_n: missing.append('website audit report')
        if not decks: missing.append('pitch deck')
        if not email: missing.append('outreach kit')
        if not previews: missing.append('deployed preview link')
        if not plan.get('Who buys, and what makes them buy'): missing.append('1-on-1 plan (who buys, why the preview does not sell, what must change)')
        lines += ['## Missing deliverables', ''] + ([f'- {m}' for m in missing] or ['- none recorded']) + ['']
        lines += ['## Next recommended action', ''] + ([f'- {l[2:]}' for l in handoff_next[:3]] if handoff_next else []) + ['- Owner decision 2026-12-08: 1-on-1 rework, sell-first, starting with independent brand-specific research (see `../../collaboration/decisions/NEXT-PHASE-brand-specific-research.md`)', '']
        lines += ['## Files', '', '- `BRAND.md` (status card) · `CONTEXT.md` (folder map) · `STATUS.md`', '- `research/` · `competitors/` · `website-audit/` · `original-website/` · `revamp/` · `design-references/` · `feedback/` · `deck/` + `pitch-deck/` · `outreach/` · `decisions/`', '']
        (b / 'README.md').write_text('\n'.join(lines))
        # CONTEXT.md: folder map with counts
        ctx = [f'# {name}: context map', '', f'Built {today}. Read `README.md` first, then only the folder the task needs.', '', '| Folder | What is in it | Files |', '|---|---|---|']
        for folder, what in [('research', 'brand research notes (text only)'), ('competitors', 'competitor research (empty = missing)'), ('website-audit', 'audit reports and pages of the current site and of the preview'),
                             ('original-website', 'crawl of the current site: pages, navigation, gaps (for prospects: no copy, products or collections)'), ('revamp/source', 'preview source code (no media, fonts or dist)'),
                             ('revamp/repo-docs', 'the revamp repo\'s own README, HANDOFF, LEARNINGS, CLAUDE.md'), ('design-references', 'design direction, rubric, measurement'), ('deck', 'pitch deck PDFs, dated'),
                             ('pitch-deck', 'pitch pack sources'), ('outreach', 'outreach kit: email, audit page, deck html, storyboard, video script'), ('feedback', 'feedback received'), ('decisions', 'dated decisions for this brand')]:
            p = b / folder; n = sum(1 for f in p.rglob('*') if f.is_file()) if p.exists() else 0
            ctx.append(f'| `{folder}/` | {what} | {n if n else "missing"} |')
        src_rel = ' · '.join(f'`../../../{s[0]}/`' for s in sources)
        ctx += ['', f'Source of truth on the owner\'s machine: {src_rel} (synced by `tools/sync-knowledge.py`; the local folders stay authoritative).', '']
        (b / 'CONTEXT.md').write_text('\n'.join(ctx))
        # STATUS.md
        sts = [f'# {name}: status', '', f'| | |', '|---|---|', f'| Updated | {today} |', f'| Relationship | {relation} |', f'| Status | {status_line} |',
               f'| Live site | {url_cell(website, st)} |', f'| Revamp preview | {preview_cells} |', f'| Research | {"yes, " + str(research_n) + " notes" if research_n else "missing"} |',
               f'| Competitor research | {"yes" if comp else "missing"} |', f'| Audit | {"yes" if audit_n else "missing"} |', f'| Design direction | {"yes" if design_n else "missing"} |',
               f'| Pitch deck | {str(len(decks)) + " PDF(s)" if decks else "none built"} |', f'| Outreach | {"kit drafted, nothing recorded as sent" if email else "not started"} |',
               f'| Rohit\'s approval | not approved (2026-12-08 verdict on all revamps) |', f'| Next | 1-on-1 sell-first rework after brand-specific research |', '']
        (b / 'STATUS.md').write_text('\n'.join(sts))
        for folder, text in [('feedback', f'# Feedback: {name}\n\n- 2026-12-08, Rohit Khatri (co-founder), on all revamps: "fancy, but does not sell". Not approved.\n- Client / brand feedback: missing (no contact recorded).\n- Rohit\'s verdict on this brand: {plan.get("Rohit\'s verdict") or "missing"}\n'),
                             ('decisions', f'# Decisions: {name}\n\n- 2026-12-08 (owner): one brand at a time, 1-on-1, sell first. This brand\'s code stays in its own repo until its 1-on-1 decides otherwise.\n- Decision log from the card: {plan.get("Decision log") or "missing (empty)"}\n- Agency-wide: `../../../collaboration/decisions/DECISIONS.md`\n')]:
            (b / folder).mkdir(exist_ok=True); (b / folder / 'README.md').write_text(text)
        if not (b / 'competitors').exists() or not any((b / 'competitors').iterdir()):
            (b / 'competitors').mkdir(exist_ok=True); (b / 'competitors' / 'README.md').write_text(f'# Competitors: {name}\n\n' + ('Competitor-flavoured notes live in `../research/`:\n' + '\n'.join(f'- `../{f.relative_to(b)}`' for f in comp) if comp else 'Missing. No competitor research exists for this brand yet; it is the first step of the next phase (`../../../collaboration/decisions/NEXT-PHASE-brand-specific-research.md`).') + '\n')
        (b / 'revamp').mkdir(exist_ok=True)
        (b / 'revamp' / 'README.md').write_text(f'# Revamp: {name}\n\n- Preview: {preview_cells}\n- `source/`: the preview\'s source as synced from the local repo (Vite + vanilla JS). Media, fonts, `public/`, `dist/` and for prospects the crawled copy of their site are not in this public repo, so it is for reading, not building. Build it from the local folder named in `../CONTEXT.md`.\n- `repo-docs/`: the revamp repo\'s README, WORKFLOW, HANDOFF, LEARNINGS and CLAUDE.md as they were at the last sync.\n- Screenshots: see `screenshots/README.md`.\n')
        (b / 'revamp' / 'screenshots').mkdir(exist_ok=True)
        (b / 'revamp' / 'screenshots' / 'README.md').write_text(f'# Screenshots: {name}\n\nNot copied into the public repo: the preview and audit screenshots show the brand\'s own product photography (third-party material) and weigh hundreds of MB per brand. Look at the deployed preview instead: {preview_cells}. The originals stay in the local repo under `clients/<brand>/audit/`.\n')
        rows.append({'slug': slug, 'name': name, 'group': group, 'relation': relation, 'category': CATEGORY.get(slug, 'missing'), 'website': website, 'previews': previews,
                     'research': 'yes' if research_n else 'missing', 'design': 'direction + preview' if (design_n and previews) else ('direction' if design_n else ('preview' if previews else 'missing')),
                     'deck': f'{len(decks)} PDF' if decks else 'none', 'outreach': 'kit drafted, not sent' if email else 'not started', 'next': (handoff_next[0][2:] if handoff_next else '1-on-1 sell-first rework')[:110]})
    # INDEX.md
    idx = ['# Brand index', '', f'> The entry point for any brand discussion. Built {today} by `tools/build-brand-docs.py` from the brand cards and the synced folders; re-run after a sync. Statuses are what the workspace records, not estimates.', '',
           '**Standing facts (owner + Rohit, 2026-12-08):** every revamp so far was built by one recipe (`/revamp`); Rohit\'s verdict on the finals is "fancy, but does not sell"; no final is approved; **no cold email is recorded as sent**. Next phase: one brand at a time, brand-specific research first (`../collaboration/decisions/NEXT-PHASE-brand-specific-research.md`).', '',
           '## Prospects (cold outreach, no contact recorded)', '',
           '| Brand | Category | Relationship | Live site | Revamp preview | Research | Design | Deck | Outreach | Next action | Context |', '|---|---|---|---|---|---|---|---|---|---|---|']
    def row(r):
        pv = ' · '.join(url_cell(u, st) for u in r['previews']) if r['previews'] else 'local only'
        return f"| {r['name']} | {r['category']} | {r['relation']} | {url_cell(r['website'], st)} | {pv} | {r['research']} | {r['design']} | {r['deck']} | {r['outreach']} | {r['next']} | [{r['slug']}]({r['slug']}/README.md) |"
    idx += [row(r) for r in rows if r['group'] == 'cold']
    idx += ['', '## Direct: own, partner and personal brands', '', '| Brand | Category | Relationship | Live site | Revamp preview | Research | Design | Deck | Outreach | Next action | Context |', '|---|---|---|---|---|---|---|---|---|---|---|']
    idx += [row(r) for r in rows if r['group'] == 'direct']
    idx += ['', '## The agency\'s own site', '', '| Version | Link | State |', '|---|---|---|',
            '| v3/v4 review copy (white homepage, 3D mark, Version C hero with the rush) | [the-aipreneurs-v3.vercel.app](https://the-aipreneurs-v3.vercel.app) | review link, noindex, waiting for Rohit |',
            '| v2 review copy | [the-aipreneurs-hero-c-v2.vercel.app](https://the-aipreneurs-hero-c-v2.vercel.app) | kept as shown |',
            '| v1 review copy | [the-aipreneurs-hero-c.vercel.app](https://the-aipreneurs-hero-c.vercel.app) | kept as shown |',
            '| Green revamp preview | [the-aipreneurs-green.vercel.app](https://the-aipreneurs-green.vercel.app) | base of the review copies |',
            '| Earlier revamp preview | [the-aipreneurs-preview.vercel.app](https://the-aipreneurs-preview.vercel.app) | history |', '',
            'URL marks: ✅ answered 200 at the last check (`tools/url-check.txt`); ⚠️ with a code = did not. "000" means the check could not connect from the owner\'s machine, not that the site is down.', '']
    (BR / 'INDEX.md').write_text('\n'.join(idx))
    # pipeline
    pl = ['# Pipeline', '', f'Built {today} from the brand index. One truth: nothing has been sent to any prospect yet; every revamp waits for the 1-on-1 sell-first rework.', '',
          '| Stage | Brands |', '|---|---|',
          '| Outreach kit drafted (email, deck, audit page, video script), not sent | ' + ', '.join(r['name'] for r in rows if r['group'] == 'cold' and r['outreach'].startswith('kit')) + ' |',
          '| Revamp preview deployed, no kit | ' + ', '.join(r['name'] for r in rows if r['group'] == 'cold' and r['previews'] and not r['outreach'].startswith('kit')) + ' |',
          '| Revamp built locally only | ' + ', '.join(r['name'] for r in rows if r['group'] == 'cold' and not r['previews']) + ' |',
          '| Direct (own, partner, personal) | ' + ', '.join(r['name'] for r in rows if r['group'] == 'direct') + ' |', '',
          'Contacted / replied / call booked / proposal / won / lost: **none recorded** in the workspace.', '']
    (ROOT / 'sales' / 'pipeline').mkdir(parents=True, exist_ok=True); (ROOT / 'sales' / 'pipeline' / 'PIPELINE.md').write_text('\n'.join(pl))
    print(f'brands: {len(rows)}; index rows cold={sum(r["group"]=="cold" for r in rows)} direct={sum(r["group"]=="direct" for r in rows)}')

if __name__ == '__main__': main()
