#!/bin/bash
cd /tmp/r4
for a in "$@"; do q=${a%% *}; pkill -9 -f "drv.js /tmp/r4/r4.html $q"; done; sleep 1
for a in "$@"; do q=${a%% *}; (setsid nohup node drv.js /tmp/r4/r4.html $q > t/d$q.log 2>&1 &); done; sleep 2
for a in "$@"; do q=${a%% *}; f=${a##* }; : > t/log$q.txt; (T=300 setsid ./run.sh $q < $f.txt > o_$f.txt 2>&1 &); done
