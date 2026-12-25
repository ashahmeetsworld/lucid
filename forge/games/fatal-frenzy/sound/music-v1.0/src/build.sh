#!/bin/bash
# build.sh <workdir>: draw every track, check its loops, play it through the real player, measure it
cd "$(dirname "$0")"; W=$1; mkdir -p $W/ride
one(){ python3 render.py $W/out/$1 $1 | grep -v rms; python3 check.py $W/out $1; node ride.js $W/out $W/ride $1; }
(one menu; one breaks) & one sinks & one splits & wait
