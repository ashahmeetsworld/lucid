#!/bin/bash
# go1.sh <port> <file>: helper + snippet
cd /tmp/r8; (cat pre.txt; echo; cat $2) > f$1.txt; T=${T:-1500} ./run.sh $1 < f$1.txt
