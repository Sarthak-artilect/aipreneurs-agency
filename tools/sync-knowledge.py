#!/usr/bin/env python3
"""Sync the public knowledge repo from the local workspace (deterministic; no network).

Copies the TEXT of every brand's revamp work (docs, research, audits, outreach kits, preview source) from its own
folder under ../ into brands/<slug>/..., the agency site's history into agency/website/, the Revamp Engine and
Development Engine docs into workflows/, and the GPT bridge files into collaboration/briefs/.

What never crosses: node_modules, dist, .git, .vercel, .env*, raster images, video, audio, font binaries,
scraped third-party media and site captures (research/twt, meta-ads, reverse, captures, award), screenshots of other brands' sites, Lighthouse dumps,
and for prospect brands (cold outreach) the crawled copy of their own site (source/content, products.json,
collections.json). Every skipped file is counted by reason in tools/sync-manifest.json.

  python3 tools/sync-knowledge.py --dry-run     # report only
  python3 tools/sync-knowledge.py               # sync (replaces the managed folders)
"""
import pathlib
import argparse, json, os, shutil, sys, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent          # the agency repo
WS = ROOT.parent                                        # AI-Workspace/01_Projects

TEXT = {'.md', '.html', '.htm', '.css', '.js', '.mjs', '.cjs', '.ts', '.txt', '.csv', '.yml', '.yaml', '.sh', '.py', '.toml', '.xml'}
SIZE_LIMIT = {'.json': 300_000, '.html': 1_500_000, '.htm': 1_500_000, '.svg': 200_000, '.pdf': 8_000_000, '.csv': 500_000, '.txt': 200_000}
PDF_OK_IN = ('pitch', 'outreach', 'deck', 'pitch-deck')
MEDIA = {'.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.mp4', '.mov', '.webm', '.mp3', '.wav', '.m4a', '.otf', '.ttf', '.woff', '.woff2', '.eot', '.ico', '.psd', '.ai', '.zip', '.heic'}
SKIP_DIRS = {'kk-001-deck', 'node_modules', 'dist', '.git', '.vercel', '.cache', 'preview-shots', 'lighthouse', 'twt', 'meta-ads', 'img', 'slides', 'shots', 'originals', 'media', 'fonts', 'video', 'videos', 'frames', 'rec',
             'reverse', 'captures', 'captures-v2', 'award', 'capture'}  # the last four: raw captures of other companies' websites (third-party material, tens of MB of text)
SKIP_FILES = {'.DS_Store', 'package-lock.json', 'pnpm-lock.yaml', 'yarn.lock', '.env', '.env.local', '.env.production'}

# brand slug -> (group, [ (source folder relative to WS, client folder name or None) ... ])
BRANDS = {
    'kritika-khurana-jewels': ('cold', [('KK-revamp', 'kritika-khurana-jewels'), ('KK-revamp-outreach', None)]),
    'sarkar': ('cold', [('sarkar-revamp', 'sarkar')]),
    'onlywhatsneeded': ('cold', [('onlywhatsneeded-revamp', 'onlywhatsneeded')]),
    'silwer': ('cold', [('silwer-revamp', 'silwer')]),
    'borngood': ('cold', [('borngood-revamp', 'borngood')]),
    'exclusivelane': ('cold', [('exclusivelane-revamp', 'exclusivelane')]),
    'midnightangelsbypc': ('cold', [('midnightangelsbypc-revamp', 'midnightangelsbypc')]),
    'mishmashnaturals': ('cold', [('mishmashnaturals-revamp', 'mishmashnaturals')]),
    'pureflow': ('cold', [('pureflow-revamp', 'pureflow')]),
    'recode': ('cold', [('recode-revamp', 'recode')]),
    'underneat': ('cold', [('Underneat-revamp', 'underneat'), ('KK-revamp', 'underneat')]),
    'bnbme': ('cold', [('bnbme-revamp', 'bnbme')]),
    'artilect': ('direct', [('artilect-revamp', 'artilect')]),
    # root docs only: the build, its pictures and its private evidence stay local (no clients/ folder there)
    'artilect-ai': ('direct', [('artilect-ai-revamp', 'artilect-ai')]),
    'viralfind': ('direct', [('viralfind-revamp', 'viralfind'), ('viralfind-site', 'viralfind')]),
    'pique': ('direct', [('pique-revamp', 'pique')]),
    'rohitkhatri': ('direct', [('rohitkhatri-revamp', 'rohitkhatri')]),
    'sarthak-dhama': ('direct', [('sarthak-dhama-site', 'sarthak-dhama')]),
    'sarthak-work': ('direct', [('sarthak-work-revamp', 'sarthak-work'), ('sarthak-work-site', None)]),
}
# inside a client folder: subfolder -> destination under brands/<slug>/
CLIENT_MAP = {'research': 'research', 'audit': 'website-audit', 'source': 'original-website', 'design': 'design-references',
              'pitch': 'pitch-deck', 'outreach': 'outreach', 'preview': 'revamp/source', 'import': 'original-website/import'}
ROOT_DOCS = ('HANDOFF.md', 'LEARNINGS.md', 'README.md', 'CLAUDE.md', 'WORKFLOW.md', 'ENGINE.json', 'PROMPT.md')
PROSPECT_PRIVATE = ('original-website/content', 'original-website/products.json', 'original-website/collections.json', 'original-website/import')

EXTRA = [  # (source relative to WS, destination relative to ROOT, client folder or None, group)
    ('the-aipreneurs-revamp', 'agency/website/revamp-history', 'the-aipreneurs', 'direct'),
    ('the-aipreneurs-revamp', 'agency/website/revamp-history/green', 'the-aipreneurs-green', 'direct'),
    ('Revamp-Engine', 'workflows/website-revamp/revamp-engine', None, 'direct'),
    ('Development-Engine', 'workflows/website-development/development-engine', None, 'direct'),
]

skipped = {}
def skip(reason, n=1): skipped[reason] = skipped.get(reason, 0) + n

def allowed(src: Path, rel_dest: str, group: str):
    name = src.name; ext = src.suffix.lower()
    if name in SKIP_FILES or name.startswith('.env'): skip('env / lock / system file'); return False
    if ext in MEDIA: skip('image, video, audio or font binary'); return False
    if ext == '.pdf':
        if not any(p in rel_dest for p in PDF_OK_IN): skip('pdf outside pitch/outreach'); return False
    elif ext not in TEXT and ext not in SIZE_LIMIT: skip('other binary or unknown type'); return False
    lim = SIZE_LIMIT.get(ext, 2_000_000)
    try: sz = src.stat().st_size
    except OSError: skip('unreadable'); return False
    if sz > lim: skip('over size limit (%s)' % ext); return False
    if group == 'cold' and any(('/' + p + '/') in ('/' + rel_dest + '/') for p in PROSPECT_PRIVATE):
        skip("prospect's own site copy (content, products, collections)"); return False
    return True

HOME = str(pathlib.Path.home())
REDACT = [(HOME + '/Desktop/AI-Workspace', '<workspace>'), (HOME, '<home>')]
def place(src: Path, dest: Path):
    """copy one file; text files get the owner's machine paths replaced (the copy only, never the source)"""
    dest.parent.mkdir(parents=True, exist_ok=True)
    if src.suffix.lower() in TEXT or src.suffix.lower() in ('.json', '.svg'):
        try:
            t = src.read_text(encoding='utf-8')
            for a, b in REDACT: t = t.replace(a, b)
            dest.write_text(t, encoding='utf-8'); return
        except UnicodeDecodeError: pass
    shutil.copy2(src, dest)

def copy_tree(src: Path, dest_rel: str, group: str, dry: bool, out: dict):
    """copy text files from src into ROOT/dest_rel, honouring the rules; counts into out."""
    if not src.exists(): return
    for dirpath, dirnames, filenames in os.walk(src):
        dirnames[:] = sorted(d for d in dirnames if d not in SKIP_DIRS and not d.startswith('.'))
        if any(part in SKIP_DIRS for part in Path(dirpath).relative_to(src).parts): continue
        for fn in sorted(filenames):
            f = Path(dirpath) / fn
            rel = str(Path(dest_rel) / f.relative_to(src))
            if not allowed(f, rel, group): continue
            out['files'] += 1; out['bytes'] += f.stat().st_size
            if not dry:
                place(f, ROOT / rel)

def managed_dirs_for_brand(slug):
    return [ROOT / 'brands' / slug / d for d in ('research', 'website-audit', 'original-website', 'design-references', 'pitch-deck', 'outreach', 'revamp')]

def sync_brand(slug, group, sources, dry, manifest):
    out = {'files': 0, 'bytes': 0, 'sources': []}
    if not dry:
        for d in managed_dirs_for_brand(slug):
            if d.exists(): shutil.rmtree(d)
    for folder, client in sources:
        base = WS / folder
        if not base.exists(): out['sources'].append({'folder': folder, 'missing': True}); continue
        out['sources'].append({'folder': folder, 'client': client})
        # repo-level docs of that revamp repo
        for doc in ROOT_DOCS:
            f = base / doc
            if f.exists() and allowed(f, 'revamp/repo-docs/' + doc, group):
                out['files'] += 1; out['bytes'] += f.stat().st_size
                if not dry:
                    place(f, ROOT / 'brands' / slug / 'revamp' / 'repo-docs' / (folder + '--' + doc))
        if client is None:
            # a kit folder (KK-revamp-outreach, sarthak-work-site): everything text goes to outreach/<folder>
            copy_tree(base, f'brands/{slug}/outreach/{folder}', group, dry, out); continue
        cdir = base / 'clients' / client
        if not cdir.exists(): continue
        for sub, dest in CLIENT_MAP.items():
            copy_tree(cdir / sub, f'brands/{slug}/{dest}', group, dry, out)
        # client-level docs (PITCH.md, IMPLEMENTATION.md, client.json ...)
        for f in sorted(cdir.iterdir()):
            if f.is_file() and allowed(f, f'brands/{slug}/revamp/' + f.name, group):
                out['files'] += 1; out['bytes'] += f.stat().st_size
                if not dry:
                    place(f, ROOT / 'brands' / slug / 'revamp' / f.name)
    manifest['brands'][slug] = out

def sync_extra(folder, dest, client, group, dry, manifest):
    out = {'files': 0, 'bytes': 0}
    base = WS / folder
    if not dry and (ROOT / dest).exists(): shutil.rmtree(ROOT / dest)
    if client:
        cdir = base / 'clients' / client
        for sub, sub_dest in CLIENT_MAP.items():
            copy_tree(cdir / sub, f'{dest}/{sub_dest}', group, dry, out)
        for f in sorted(cdir.iterdir()) if cdir.exists() else []:
            if f.is_file() and allowed(f, f'{dest}/' + f.name, group):
                out['files'] += 1; out['bytes'] += f.stat().st_size
                if not dry:
                    place(f, ROOT / dest / f.name)
        for doc in ROOT_DOCS:
            f = base / doc
            if f.exists() and allowed(f, dest + '/repo-docs/' + doc, group):
                out['files'] += 1; out['bytes'] += f.stat().st_size
                if not dry:
                    place(f, ROOT / dest / 'repo-docs' / doc)
    else:
        copy_tree(base, dest, group, dry, out)
    manifest['extra'][dest] = out

def sync_gpt(dry, manifest):
    out = {'files': 0, 'bytes': 0}
    src = ROOT / 'gpt'; dest = ROOT / 'collaboration' / 'briefs' / 'gpt-bridge'
    if not dry and dest.exists(): shutil.rmtree(dest)
    for sub in ('imports', 'snapshots'):
        for f in sorted((src / sub).glob('*')) if (src / sub).exists() else []:
            if f.is_file() and f.suffix in ('.md', '.json'):
                out['files'] += 1; out['bytes'] += f.stat().st_size
                if not dry: place(f, dest / sub / f.name)
    for name in ('CHATGPT_CONTEXT.md', 'manifest.json'):
        f = src / name
        if f.exists():
            out['files'] += 1; out['bytes'] += f.stat().st_size
            if not dry: place(f, dest / name)
    manifest['extra']['collaboration/briefs/gpt-bridge'] = out

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--dry-run', action='store_true'); ap.add_argument('--only', help='one brand slug')
    a = ap.parse_args()
    manifest = {'generated': time.strftime('%Y-%m-%dT%H:%M:%S%z'), 'dry_run': a.dry_run, 'brands': {}, 'extra': {}, 'skipped_by_reason': {}}
    for slug, (group, sources) in BRANDS.items():
        if a.only and slug != a.only: continue
        sync_brand(slug, group, sources, a.dry_run, manifest)
    if not a.only:
        for folder, dest, client, group in EXTRA: sync_extra(folder, dest, client, group, a.dry_run, manifest)
        sync_gpt(a.dry_run, manifest)
    manifest['skipped_by_reason'] = skipped
    tot_f = sum(b['files'] for b in manifest['brands'].values()) + sum(e['files'] for e in manifest['extra'].values())
    tot_b = sum(b['bytes'] for b in manifest['brands'].values()) + sum(e['bytes'] for e in manifest['extra'].values())
    manifest['total'] = {'files': tot_f, 'bytes': tot_b}
    if not a.dry_run: (ROOT / 'tools' / 'sync-manifest.json').write_text(json.dumps(manifest, indent=1))
    for slug, b in manifest['brands'].items(): print(f"{slug:26s} {b['files']:5d} files {b['bytes']/1048576:6.1f} MB")
    for dest, e in manifest['extra'].items(): print(f"{dest:60s} {e['files']:5d} files {e['bytes']/1048576:6.1f} MB")
    print(f"TOTAL {tot_f} files {tot_b/1048576:.1f} MB; skipped: {json.dumps(skipped)}")

if __name__ == '__main__': main()
