#!/usr/bin/env bash
# Rebuild the story beats booklet after editing data.py.
# Needs: python3 + Pillow, node + playwright (chromium). Output lands in ../build/
set -e
cd "$(dirname "$0")"
mkdir -p ../build/shots ../build/img
cp -n pixelify.woff2 ../build/ 2>/dev/null || true
[ -f ../build/img/map_full.jpg ] || python3 prep_images.py
python3 make_html.py
python3 make_md.py
python3 check_words.py
NODE_PATH="${NODE_PATH:-$(npm root -g)}" node render.js all
python3 contact.py
# publish next to src-v0.5.1 (the beats folder)
cp ../build/story-beats-v0.5.1.pdf ../build/story-beats-v0.5.1.md ../build/story-beats-v0.5.1-contact.png ..
