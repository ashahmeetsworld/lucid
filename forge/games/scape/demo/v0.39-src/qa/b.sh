#!/bin/bash
# weld + syntax check of the main script
cd /home/user/lucid/forge/games/scape/demo/v0.39-src && python3 weld.py /tmp/r4/base.html /tmp/r4/r4.html 0.39 && python3 - <<'P'
import re
h=open('/tmp/r4/r4.html',encoding='utf-8').read()
s=max((m.group(1) for m in re.finditer(r'<script>(.*?)</script>',h,re.S) if 'function wlChunkDay' in m.group(1)),key=len)
open('/tmp/r4/t/main.js','w').write(s)
P
node --check /tmp/r4/t/main.js 2>&1 | cut -c1-200 | head -6
