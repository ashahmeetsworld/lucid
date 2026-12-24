#!/bin/bash
# all.sh a,b c,d e : each argument = one browser's queue of snippets
cd /tmp/r8; p=7101; for q in "$@"; do ( for s in ${q//,/ }; do ./go1.sh $p t$s.txt > o$s.txt 2>&1; done ) & p=$((p+1)); done; wait; for q in "$@"; do for s in ${q//,/ }; do echo "== $s"; grep -v '##' o$s.txt | cut -c1-300 | tail -14; done; done
