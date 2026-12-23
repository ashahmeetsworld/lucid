#!/bin/bash
# weld + syntax check of the main script
cd /home/user/lucid/forge/games/scape/demo/v0.38-src && python3 weld.py /tmp/r3/base.html /tmp/r3/r3.html 0.38 && python3 - <<'P'
import re
h=open('/tmp/r3/r3.html',encoding='utf-8').read()
s=max((m.group(1) for m in re.finditer(r'<script>(.*?)</script>',h,re.S) if 'function wlChunkDay' in m.group(1)),key=len)
open('/tmp/r3/t/main.js','w').write(s)
P
node --check /tmp/r3/t/main.js 2>&1 | cut -c1-200 | head -6
