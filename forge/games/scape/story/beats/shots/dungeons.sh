#!/bin/bash
# The two dungeons, played start to finish by the rounds' own test players, a picture the first time each move is seen.
# dungeons.sh <game.html> <out folder>      (the dungeon pages are taken out of the live build, never from source)
set -e; F=$(realpath "$1"); mkdir -p "$2"; O=$(realpath "$2"); D=$(cd "$(dirname "$0")/../../../dungeon" && pwd); export NODE_PATH=${NODE_PATH:-$(npm root -g)}
python3 - "$F" "$O" <<'P'
import base64, re, sys
h = open(sys.argv[1]).read()
for k, n in (('heaSrc', 'mine'), ('smlSrc', 'shrine')):
    i = re.search(r'<script[^>]*id="?%s"?[^>]*>' % k, h); open(f'{sys.argv[2]}/{n}.html', 'wb').write(base64.b64decode(h[i.end():h.index('</script>', i.end())].strip()))
P
node "$D/d2-hearing/keys/bot3.js" "$O/mine.html" all "$O/mine" & node "$D/d3-smell/keys/bots.js" "$O/shrine.html" all "$O/shrine" & wait
