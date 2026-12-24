#!/bin/bash
# up.sh [ports]: (re)start my drivers on the current build
cd /tmp/r6; for q in "$@"; do P=$(pgrep -f "drv.js /tmp/r6/.* $q$"); [ -n "$P" ] && kill -9 $P; done; sleep 1; for q in "$@"; do nohup node drv.js /tmp/r6/b41.html $q > d$q.log 2>&1 & done; sleep 2; pgrep -fc drv.js
