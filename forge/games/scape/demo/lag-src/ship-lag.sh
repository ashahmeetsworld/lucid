#!/bin/bash
# ship2.sh NEWVER "note" weldscript... : lock, weld on the newest build, check side by side, ship, unlock on every exit
set -e; cd /home/user/lucid; L=/mnt/project-files/scape/build/SHIP.lock; V=$1; NOTE=$2; shift 2
[ -e $L ] && { echo LOCKED; cat $L; exit 1; }; echo "ranch thread v$V $(date -u)" > $L; trap "rm -f $L" EXIT
git fetch -q origin forge; git merge -q --no-edit origin/forge; N=$(ls forge/platform/builds/scape | sort -V | tail -1); echo "on $N"
[ -e forge/platform/builds/scape/$V ] && { echo "VERSION $V ALREADY TAKEN, pick the next"; exit 1; }
I=forge/platform/builds/scape/$N/index.html; mkdir -p /tmp/p2/bld/$V; F=/tmp/p2/bld/$V/index.html; cp $I /tmp/p2/w0.html; for w in "$@"; do python3 $w /tmp/p2/w0.html /tmp/p2/w1.html $V; mv /tmp/p2/w1.html /tmp/p2/w0.html; done
sed "s/${N//./\\.}/$V/" /tmp/p2/w0.html > $F; cmp -s $F $I && { echo SAME; exit 1; }
export NODE_PATH=$(npm root -g); cd /tmp/p2; node play/jumps.js $F 0 1 > j.log 2>&1 & J=$!; (cd /tmp/p2/cat && timeout 90 node cq.js $F) > cq.log 2>&1 & C=$!
cd /tmp/p2; node gl2.js $V || { echo SAVES FAILED; exit 1; }; wait $C; cat cq.log; wait $J; tail -1 j.log; grep -Eq "ok (6[5-9]|[7-9][0-9]) errs 0" j.log || { echo JUMPS FAILED; exit 1; }
cd /home/user/lucid; git add forge/games/scape/demo; git commit -qm "Scape v$V sources

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01FfPBR6Bv9G1nbhBcUmgiUn" || true
python3 forge/platform/ship.py scape $V $F "Act 1 demo v$V: $NOTE" 2>&1 | tail -2; TZ=Australia/Melbourne date +%H:%M
