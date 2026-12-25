# weld lag fix 2 onto any build that already has lag fix 1: python3 weld2.py <in.html> <out.html>
import sys
s=open(sys.argv[1],encoding='utf-8').read()
assert 'LAG FIX' in s and 'LAG FIX 2' not in s
n=s.count("if (WL_CC.size > 72) WL_CC.delete"); assert n>=1
s=s.replace("if (WL_CC.size > 72) WL_CC.delete","if (WL_CC.size > 150) WL_CC.delete")
a="window.__slot = {SLOT, slotKey, slotCur, slotUse, slotFilled, slotLabel, ev: s => eval(s)};\n"
assert s.count(a)==1
s=s.replace(a,a+open(__file__.replace('weld2.py','lagfix2.js')).read())
open(sys.argv[2],'w',encoding='utf-8').write(s)
