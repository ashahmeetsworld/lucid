#!/bin/bash
cd /tmp/r3; P=9303; run(){ echo "=== $1 $(date +%T)"; T=200 ./run.sh $P; }
(cat init.txt lib.txt full/e6a.txt) | run e6a
for f in ${@:-e6b e6c e6d e6e e6f e7b e7e e7f e8a e8b e8c e8d e8e e8z}; do run $f < full/$f.txt; done; echo ALLDONE
