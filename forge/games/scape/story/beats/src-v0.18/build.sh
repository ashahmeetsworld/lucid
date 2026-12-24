#!/usr/bin/env bash
# Rebuild the story beats booklet after editing data.py.
# Needs: python3 + Pillow, node + playwright (chromium). Output lands in ../build/
set -e
cd "$(dirname "$0")"
mkdir -p ../build/shots ../build/img
cp -n pixelify.woff2 ../build/ 2>/dev/null || true
S=/mnt/project-files/scape/story/beats/build/img; [ -d $S ] && cp -n $S/* ../build/img/ 2>/dev/null || true   # older pictures: a fresh machine doesn't have them
[ -f ../build/img/map_full.jpg ] || python3 prep_images.py
python3 prep18.py
python3 make_html.py
python3 make_md.py
python3 check_words.py
# stop if any picture is missing (they print as empty boxes, and nothing else notices)
M=$(grep -oE 'img/[A-Za-z0-9_./-]+' ../build/story-beats-v0.18.html | sort -u | while read -r f; do [ -f "../build/$f" ] || echo "$f"; done); [ -z "$M" ] || { echo "MISSING PICTURES:" $M; exit 1; }
NODE_PATH="${NODE_PATH:-$(npm root -g)}" node render.js all
python3 contact.py
# publish next to src-v0.18 (the beats folder). Pictures of the live game: ../shots/README.md
echo built
