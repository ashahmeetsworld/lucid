# weld lag fix 4 (no filters on the main picture; pixel-read scratch canvases kept off the graphics card): python3 weld4.py <in.html> <out.html>
import os, sys
s = open(sys.argv[1], encoding='utf-8').read()
assert 'LAG FIX 4' not in s
for a in ["const hg = hc.getContext('2d');", "const pg = pc.getContext('2d');", "const mg = mc.getContext('2d');", "tcg = tcv.getContext('2d');", "FK_G = FK_CV.getContext('2d');"]:
    assert s.count(a) == 1, a
    s = s.replace(a, a.replace("('2d')", "('2d', {willReadFrequently: true})"))   # rampSprite reads these back every frame at night
a = "window.__slot = {SLOT, slotKey, slotCur, slotUse, slotFilled, slotLabel, ev: s => eval(s)};\n"
assert s.count(a) == 1
s = s.replace(a, a + open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lagfix4.js'), encoding='utf-8').read())
open(sys.argv[2], 'w', encoding='utf-8').write(s)
