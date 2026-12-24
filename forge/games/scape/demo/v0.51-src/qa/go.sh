#!/bin/bash
# go.sh build outname chain...
export NODE_PATH=$(npm root -g) READ=${READ:-500}; cd /tmp/p2/play
B=$1; O=$2; shift 2; for c in "$@"; do (nohup node run.js $B /tmp/p2/$O $c > /tmp/p2/$O-$c.log 2>&1 &); done
