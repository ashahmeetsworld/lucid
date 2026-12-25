# weld lag fix 3 (haven edge, no screen copies) onto any build: python3 weld3.py <in.html> <out.html>
import os, sys
s = open(sys.argv[1], encoding='utf-8').read()
assert 'LAG FIX 3' not in s
a = "window.__slot = {SLOT, slotKey, slotCur, slotUse, slotFilled, slotLabel, ev: s => eval(s)};\n"
assert s.count(a) == 1
s = s.replace(a, a + open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lagfix3.js'), encoding='utf-8').read())
open(sys.argv[2], 'w', encoding='utf-8').write(s)
