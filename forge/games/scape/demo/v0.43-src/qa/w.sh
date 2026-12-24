#!/bin/bash
# w.sh: weld and restart my drivers
cd /home/user/lucid/forge/games/scape/demo/v0.43-src; for f in kr8*.js; do node --check $f || exit 1; done
python3 weld.py /home/user/lucid/forge/platform/builds/scape/0.42/index.html /tmp/r8/b43.html 0.43 /tmp/r8/art || exit 1
cd /tmp/r8; for q in ${@:-7201 7202}; do [ -f pid$q ] && { kill $(cat pid$q); sleep .5; kill -9 $(cat pid$q); } 2>/dev/null; done; sleep 1
for q in ${@:-7201 7202}; do nohup node drv.js /tmp/r8/b43.html $q > d$q.log 2>&1 & echo $! > pid$q; done; sleep 3
