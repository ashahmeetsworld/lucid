# weld lag fix F (the soft grass edge round the ranch, the first haven and the stones, stored): python3 weldF.py <in.html> <out.html>
import os, sys
H = os.path.dirname(os.path.abspath(__file__)); s = open(sys.argv[1], encoding='utf-8').read()
assert 'LAG FIX F' not in s
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a); s = s.replace(a, b)
rep("function seamFeatherBuild(k) {", """// LAG FIX F: the first look at each window painted every ground piece round it in one go (0.7 to 2.5 s, walking up to the haven).
// The edge never changes, so it is stored (bake-feather.js takes it again if the ground or a window's picture ever changes).
const FTH = {}; { const src = """ + open(H + '/feather.json').read() + """; for (const k in src) { const i = new Image(); i.src = 'data:image/png;base64,' + src[k]; i.decode().then(() => { FTH[k] = i; }).catch(() => {}); } }
function seamFeatherBuild(k) { const im = FTH[k]; if (!im) return seamFeatherPaint(k); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const q = c.getContext('2d', {willReadFrequently: true}); q.drawImage(im, 0, 0); return q.getImageData(0, 0, c.width, c.height); }
function seamFeatherPaint(k) {""")
open(sys.argv[2], 'w', encoding='utf-8').write(s)
