#!/bin/bash
# Scape v0.21 build: pre21 (move the world onto the new land) -> make_r21 -> menu (dungeon + sound) -> smoke
set -e; cd /tmp/v21
rm -rf work && mkdir work && python3 pre21.py src work && cp make_r21.py src/w21.js src/a21.js src/o22.js src/m23.js src/e23.js src/d23.js src/g23.js src/r24.js src/k25.js src/k26.js src/k27.js src/k28.js src/k29.js src/k30.js src/k31.js src/k32.js src/k33.js src/k34.js src/k35.js src/k36.js src/k37.js src/k38.js src/kfix29.js src/k40.js src/k41.js src/k42.js src/k43.js src/k44.js src/k45.js src/k46.js src/k47.js src/k48.js src/kw2sq.js src/kw2nt.js work/ && cat src/w21a.js >> work/world17a.js && python3 -c "import sys; p='work/k27.js'; t=open(p).read(); j=open('/tmp/v21/jumps.json').read() if __import__('os').path.exists('/tmp/v21/jumps.json') else '[]'; open(p,'w').write(t.replace('__JUMPS__', j, 1))"
(cd work && python3 make_r21.py /tmp/v21/OUT.html | grep -E "SKIPPED|ok /tmp")
sed -i "s/^const SAVE_KEY = 'scape.save.v013', OLD_SAVE_KEYS = /let SAVE_KEY = 'scape.save.v013'; const OLD_SAVE_KEYS = /" /tmp/v21/OUT.html
python3 /tmp/v21/nolig.py
python3 /tmp/v20/menu_dng.py OUT.html PAGE.html "${1:-Scape · Act 1 (demo v0.27 wip)}" | tail -1
node err.js /tmp/v21/OUT.html 2>&1 | head -8
