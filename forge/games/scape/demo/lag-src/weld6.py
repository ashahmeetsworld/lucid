# weld LAG FIX 6 (the harbour ground, stored) onto any build: python3 weld6.py <in.html> <out.html>
import os, sys, base64
H = os.path.dirname(os.path.abspath(__file__)); s = open(sys.argv[1], encoding='utf-8').read()
assert 'LAG FIX 6' not in s
a = "window.__slot = {SLOT, slotKey, slotCur, slotUse, slotFilled, slotLabel, ev: s => eval(s)};\n"
assert s.count(a) == 1
s = s.replace(a, a + open(H + '/portground.js', encoding='utf-8').read())
b = 'const rdt = Math.min(.05, (now - last) / 1000); last = now;'
assert s.count(b) == 1
s = s.replace(b, 'const rdt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = now;')  # a clock that steps back must never run time backwards: negative time crashed the drawing
i = s.index('<script', s.index('<body')); t = ''.join('<script type="text/plain" id="pgb-%s">%s</script>\n' % (k, base64.b64encode(open(H + '/kwground/port-%s.webp' % k, 'rb').read()).decode()) for k in ('day', 'night'))
open(sys.argv[2], 'w', encoding='utf-8').write(s[:i] + t + s[i:])
