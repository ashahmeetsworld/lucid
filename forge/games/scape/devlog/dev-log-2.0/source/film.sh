#!/bin/bash
# retry a clip until its check passes (max 6)
for i in 1 2 3 4 5 6; do node clip2.js $1 2>&1 | grep -v STUCK | tail -1 | grep -q OK && { echo "$1 ok on try $i"; exit 0; }; done; echo "$1 FAILED"
