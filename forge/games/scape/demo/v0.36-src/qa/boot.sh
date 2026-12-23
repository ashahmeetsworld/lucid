#!/bin/bash
cd /tmp/r1/t; echo 'setTimeout(async () => { await ctx.browser().close(); }, 10); setTimeout(() => S.pid(), 10); ' > /dev/null
PID=$(pgrep -f "^node drv.js .* $2\$"); if [ -n "$PID" ]; then kill $PID; for i in $(seq 40); do kill -0 $PID 2>/dev/null || break; sleep .25; done; kill -9 $PID 2>/dev/null; fi
(node drv.js $1 $2 > d$2.log 2>&1 &)
for i in $(seq 40); do grep -q up d$2.log 2>/dev/null && break; sleep .25; done
sed '1d' a.txt | cat - h.txt | ./run.sh $2
