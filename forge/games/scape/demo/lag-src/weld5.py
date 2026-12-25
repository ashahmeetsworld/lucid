# weld LAG FIX 5 (Kindlewick's ground, stored) onto any build: python3 weld5.py <in.html> <out.html> [stamp]
import os, sys, base64
H = os.path.dirname(os.path.abspath(__file__)); s = open(sys.argv[1], encoding='utf-8').read()
assert 'LAG FIX 5' not in s
stamp = sys.argv[3] if len(sys.argv) > 3 else open(H + '/kwground/stamp.txt').read().strip()
a = "window.__slot = {SLOT, slotKey, slotCur, slotUse, slotFilled, slotLabel, ev: s => eval(s)};\n"
assert s.count(a) == 1
s = s.replace(a, a + open(H + '/kwground.js', encoding='utf-8').read().replace('__STAMP__', stamp).replace('__BANKS__', open(H + '/kwground/twg.json').read()))
i = s.index('<script', s.index('<body')); t = ''.join('<script type="text/plain" id="kwb-%s">%s</script>\n' % (k, base64.b64encode(open(H + '/kwground/%s.webp' % k, 'rb').read()).decode()) for k in ('day', 'night'))
open(sys.argv[2], 'w', encoding='utf-8').write(s[:i] + t + s[i:])
