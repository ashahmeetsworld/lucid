#!/bin/bash
cd /tmp/r3; P=${1}; shift; run(){ echo "=== $1 $(date +%T)"; T=200 ./run.sh $P; }
(cat init.txt lib.txt full/$1.txt) | run $1; shift
for f in $@; do run $f < full/$f.txt; done; echo ALLDONE
