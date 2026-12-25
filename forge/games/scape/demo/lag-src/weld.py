# weld the lag fix onto any build: python3 weld.py <in.html> <out.html>
import sys
s=open(sys.argv[1],encoding='utf-8').read()
s=s.replace("WL_CDAY.size > 140) WL_CDAY.delete","WL_CDAY.size > 420) WL_CDAY.delete")
a="window.__slot = {SLOT, slotKey, slotCur, slotUse, slotFilled, slotLabel, ev: s => eval(s)};\n"
assert s.count(a)==1 and 'LAG FIX' not in s
s=s.replace(a,a+open(__file__.replace('weld.py','lagfix.js')).read())
open(sys.argv[2],'w',encoding='utf-8').write(s)
