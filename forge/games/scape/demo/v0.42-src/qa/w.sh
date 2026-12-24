#!/bin/bash
V=/home/user/lucid/forge/games/scape/demo/v0.42-src; cd /tmp/r7; for f in $V/kr7?.js; do node --check $f || exit 1; done
python3 $V/weld.py b41.html b42.html 0.42 art && timeout 50 node lt.js && ./up.sh 7101 7102 7103
