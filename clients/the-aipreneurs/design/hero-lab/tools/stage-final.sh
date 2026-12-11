#!/bin/sh
# Builds the review copy of the full agency site with the Version C final hero (full-site/) and packs it for Vercel:
# deploy/<project>/ (the folder name is the Vercel project name; its link lives in .vercel/, git-ignored).
#   sh tools/stage-final.sh [project]      default the-aipreneurs-hero-c (the 11 Dec review link)
#   vercel deploy --prod --yes --scope articlect --cwd deploy/<project>
# 2026-12-11, refinement pass: the-aipreneurs-hero-c-v2 is the new review link; the-aipreneurs-hero-c stays as Rohit saw it.
# A separate Vercel project: it never touches the live site's project (the-aipreneurs-green) or its source folder.
# Vercel reads the last commit's author: it blocks the upload when that email matches no Git account it knows
# (11 Dec: a machine-local email). This repo's git email is set since then; keep it set.
# full-site/ is a copy of ../../../../../the-aipreneurs-revamp/clients/the-aipreneurs-green (preview + client.json + the four
# source JSON files it imports), with one new section, src/sections/hero-c, and one changed line in src/pages/home.js.
set -e
cd "$(dirname "$0")/.."
ROOT="$(cd ../../../.. && pwd)"            # the agency repo: its node_modules has vite, gsap and lenis
OUT=deploy/${1:-the-aipreneurs-hero-c}
LIVE="$ROOT/../the-aipreneurs-revamp/clients/the-aipreneurs-green/preview/public"   # read only: media, fonts, images
[ -d full-site/preview/public/media ] || { mkdir -p full-site/preview/public && cp -R "$LIVE/." full-site/preview/public/; }
(cd full-site/preview && node "$ROOT/node_modules/vite/bin/vite.js" build --logLevel warn)
mkdir -p "$OUT"
find "$OUT" -mindepth 1 -maxdepth 1 ! -name .vercel ! -name .gitignore -exec rm -rf {} +
cp -R full-site/preview/dist/. "$OUT/"
cat > "$OUT/vercel.json" <<'JSON'
{
  "trailingSlash": true,
  "headers": [
    { "source": "/(.*)", "headers": [ { "key": "X-Robots-Tag", "value": "noindex, nofollow" } ] },
    { "source": "/fonts/(.*)", "headers": [ { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" } ] }
  ]
}
JSON
ls "$OUT"; du -sh "$OUT" | cut -f1
