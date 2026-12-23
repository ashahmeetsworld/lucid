#!/bin/bash
# bg.sh <port> f1 f2 ...: run snippets one after another in the background; progress in log<port>.txt
cd /tmp/r1/t; P=$1; shift; ( for f in "$@"; do echo "== $f" >> log$P.txt; T=900 ./run.sh $P < $f.txt | grep -E "ERR" >> log$P.txt; done; echo "== DONE" >> log$P.txt ) > /dev/null 2>&1 &
