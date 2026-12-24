#!/bin/bash
# nopre.sh <port> <file>: snippet with helpers but no reboot
cd /tmp/r6; (sed 1d pre.txt; echo; cat $2) > f$1.txt; T=${T:-110} ./run.sh $1 < f$1.txt
