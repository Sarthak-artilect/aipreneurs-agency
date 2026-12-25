# Keeping this repository in sync

The owner's local workspace is the source of truth. This repository is a one-way, deterministic copy of its publishable text plus generated documentation. Nothing here is edited by hand inside synced folders; edit the local source, re-run the scripts, commit.

## The two scripts
| Script | Does | Writes |
|---|---|---|
| `tools/sync-knowledge.py` | copies text files from the local brand folders, the two engines and the GPT bridge into `brands/<slug>/…`, `agency/website/revamp-history/`, `workflows/…`, `collaboration/briefs/gpt-bridge/`; skips media, fonts, lock and env files, oversized JSON/TXT, third-party captures and prospect catalogue data; redacts home paths | the managed folders (deleted and recreated each run) and `tools/sync-manifest.json` |
| `tools/build-brand-docs.py` | reads every `brands/<slug>/BRAND.md` card, the synced folders and `tools/url-check.txt` | `brands/<slug>/{README,CONTEXT,STATUS}.md`, the `feedback/`, `decisions/`, `competitors/`, `revamp/` READMEs, `brands/INDEX.md`, `sales/pipeline/PIPELINE.md` |

Hand-written files (never generated): `README.md`, `CONTEXT.md`, `AGENTS.md`, `STATUS.md`, `CHANGELOG.md`, `AGENCY.md`, `brands/<slug>/BRAND.md`, everything under `collaboration/decisions/`, `collaboration/tasks/`, `agency/`, `research/`, `sales/*/README.md`, `workflows/*/README.md`.

## After every work block
```bash
cd <this repo>
python3 tools/sync-knowledge.py              # 1. refresh copies from the local workspace
for u in $(grep -oh 'https://[^ |)]*' brands/*/BRAND.md | sort -u); do
  printf '%s %s\n' "$(curl -s -o /dev/null -w '%{http_code}' -L --max-time 20 "$u")" "$u"
done > tools/url-check.txt                   # 2. re-check deployment URLs ("code url", -h: no file names)
python3 tools/build-brand-docs.py            # 3. regenerate brand docs, INDEX, PIPELINE
# 4. by hand: BRAND.md cards, LAUNCH-TRACKER.md, STATUS.md, CHANGELOG.md, then /handoff (HANDOFF.md)
git add -A && git commit -m "<what changed>"
T=$(gh auth token --user Sarthak-artilect)   # 5. push as Sarthak-artilect, never another account
git push "https://Sarthak-artilect:${T}@github.com/Sarthak-artilect/aipreneurs-agency.git" main
```

## Rules
- Never overwrite a hand-written file with a generated one; the scripts only touch the paths listed above.
- Before pushing, scan the diff for secrets and personal data (the sync run reports counts; `CHANGELOG.md` lists what is excluded and why).
- A brand's code changes only in that brand's own session and repo; the copy here follows on the next sync.
- A changed exclusion rule is a changelog entry.
- `gpt/` stays git-excluded locally; its publishable part is the synced copy in `collaboration/briefs/gpt-bridge/`.
- ChatGPT reads this repository through public links; it cannot write to it.
