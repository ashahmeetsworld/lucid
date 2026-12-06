#!/bin/bash
# recall.sh dur.json [loop.json] -> renders each page at its duration (+loop frames), 4 at a time
python3 -c "
import json;d=json.load(open('$1'));lp=json.load(open('${2:-/dev/null}')) if '${2}' else {}
[print(k,v,lp.get(k,0)) for k,v in d.items()]" | xargs -P 4 -n 3 node rec.js
