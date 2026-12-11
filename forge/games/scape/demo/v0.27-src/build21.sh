#!/bin/bash
# Scape v0.21 build: pre21 (move the world onto the new land) -> make_r21 -> menu (dungeon + sound) -> smoke
set -e; cd /tmp/v21
rm -rf work && mkdir work && python3 pre21.py src work && cp make_r21.py src/w21.js src/a21.js src/o22.js src/m23.js src/e23.js src/d23.js src/g23.js src/r24.js src/k25.js src/k26.js src/k27.js work/ && cat src/w21a.js >> work/world17a.js
(cd work && python3 make_r21.py /tmp/v21/OUT.html | grep -E "SKIPPED|ok /tmp")
python3 /tmp/v21/nolig.py
python3 /tmp/v20/menu_dng.py OUT.html PAGE.html "${1:-Scape · Act 1 (demo v0.27 wip)}" | tail -1
node err.js /tmp/v21/OUT.html 2>&1 | head -8
