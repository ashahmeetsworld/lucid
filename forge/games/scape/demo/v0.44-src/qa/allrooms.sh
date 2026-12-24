# every room, in Dungeon Mode and in the story, on one build: allrooms.sh build "listidx…" "mine jump titles|…" "shrine jump titles|…"
B=$1; cd /tmp/r9; for i in $2; do timeout 90 node dm.js $B list $i /tmp/r9/al$i 2>&1 | sed "s/^/list $i: /"; done &
( IFS='|'; for t in $3; do timeout 90 node dm.js $B jump "$t" /tmp/r9/aj 2>&1 | grep frame | sed "s/^/$t: /"; done; for t in $4; do timeout 100 node story.js $B "$t" /tmp/r9/as 2>&1 | grep -E "frame|after" | sed "s/^/$t: /"; done ) &
wait
