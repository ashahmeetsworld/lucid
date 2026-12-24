#!/bin/bash
# up.sh [ports]: (re)start my drivers on the current build
cd /tmp/r7; for q in "$@"; do P=$(pgrep -f "drv.js /tmp/r7/.* $q$"); [ -n "$P" ] && kill -9 $P; done; sleep 1; for q in "$@"; do setsid nohup node drv.js /tmp/r7/b42.html $q > d$q.log 2>&1 & done; sleep 2; pgrep -fc drv.js
