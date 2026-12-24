#!/bin/bash
# par.sh a1 a2 : each snippet on its own browser from 7201 up
cd /tmp/r8; q=${Q:-7201}; for s in "$@"; do T=${T:-110} ./go1.sh $q $s.txt > o$s.txt 2>&1 & q=$((q+1)); done; wait; for s in "$@"; do echo "== $s"; cut -c1-3000 o$s.txt | tail -${N:-14}; done
