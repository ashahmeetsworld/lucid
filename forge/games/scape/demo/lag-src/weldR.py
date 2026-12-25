# weld the slow-moment recorder (F9): python3 weldR.py <in.html> <out.html> <version>. Goes after the last module, so it times the finished update and draw.
import os, sys
H = os.path.dirname(os.path.abspath(__file__)); ver = sys.argv[3]; s = open(sys.argv[1], encoding='utf-8').read()
i = s.find('// ===== SLOW-MOMENT RECORDER')   # an older recorder in the build: take it out first
if i >= 0: z = 'window.__slow = {list: () => L, text}; }, 0);\n'; s = s[:i] + s[s.index(z, i) + len(z):]
assert 'SLOW-MOMENT RECORDER' not in s
a = "window.__slot = {SLOT, slotKey, slotCur, slotUse, slotFilled, slotLabel, ev: s => eval(s)};\n"; assert s.count(a) == 1
open(sys.argv[2], 'w', encoding='utf-8').write(s.replace(a, a + open(H + '/lagrec.js', encoding='utf-8').read().replace('__VER__', ver)))
