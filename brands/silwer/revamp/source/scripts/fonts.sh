#!/usr/bin/env bash
# Rebuilds public/fonts (DESIGN-DIRECTION §4 performance budget: two families, self-hosted, ≈ 69 KB budget).
# Archivo: instanced to wdth 100–125 / wght 600–700, Latin + ₹ + arrows (35.3 KB).
# Atkinson Hyperlegible Next: instanced to wght 400–700, the same subset (18.6 KB; it has ₹, it has no →).
# The Mono is dropped (no ₹, no →): numbers are Archivo tabular-nums (--mono in tokens.css).
# Needs Python with fonttools + brotli:  python3 -m venv .fontvenv && .fontvenv/bin/pip install fonttools brotli
# Usage: PY=path/to/python bash scripts/fonts.sh   (run from clients/silwer/preview)
set -euo pipefail
PY=${PY:-python3}
TMP=$(mktemp -d)
curl -sL -o "$TMP/archivo.ttf" "https://github.com/google/fonts/raw/main/ofl/archivo/Archivo%5Bwdth,wght%5D.ttf"
curl -sL -o "$TMP/atkinson.ttf" "https://github.com/google/fonts/raw/main/ofl/atkinsonhyperlegiblenext/AtkinsonHyperlegibleNext%5Bwght%5D.ttf"
$PY -m fontTools.varLib.instancer "$TMP/archivo.ttf" wdth=100:125 wght=600:700 -o "$TMP/archivo-inst.ttf" -q
$PY -m fontTools.varLib.instancer "$TMP/atkinson.ttf" wght=400:700 -o "$TMP/atkinson-inst.ttf" -q
UNI="U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2009,U+200A,U+2010-2014,U+2018-201A,U+201C-201E,U+2022,U+2026,U+2032,U+2033,U+20B9,U+2122,U+2190-2193,U+2212,U+2215,U+00D7"
FEAT='kern,liga,calt,tnum,lnum,case,ccmp,locl,mark,mkmk'
$PY -m fontTools.subset "$TMP/archivo-inst.ttf" --unicodes="$UNI" --layout-features="$FEAT" --flavor=woff2 --no-hinting --output-file=public/fonts/archivo-silwer.woff2
$PY -m fontTools.subset "$TMP/atkinson-inst.ttf" --unicodes="$UNI" --layout-features="$FEAT" --flavor=woff2 --no-hinting --output-file=public/fonts/atkinson-next-silwer.woff2
ls -la public/fonts
# Metric-matched fallbacks (tokens.css "Archivo Fallback" / "Atkinson Fallback") were computed against Arial / Arial Bold
# from hmtx widths of a sample line: Archivo wdth 112 wght 700 → size-adjust 113.2 %, ascent 77.6 %, descent 18.6 %;
# Atkinson Next 400 → size-adjust 97.8 %, ascent 100.6 %, descent 32.3 %.
