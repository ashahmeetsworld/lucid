#!/bin/bash
# weld and check only; running browsers keep their loaded page
V=/home/user/lucid/forge/games/scape/demo/v0.42-src; cd /tmp/r7; for f in $V/kr7?.js; do node --check $f || exit 1; done
python3 $V/weld.py b41.html b42n.html 0.42 art && mv b42n.html b42.html && timeout 50 node lt.js
