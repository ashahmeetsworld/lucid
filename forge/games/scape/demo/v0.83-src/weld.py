#!/usr/bin/env python3
# weld.py base.html out.html ver : adds ks1.js to the end of the game's own scope (just before the s19 marker), looks only
import re,sys,os
b,o,v=sys.argv[1:4]; s=open(b).read(); D=os.path.dirname(os.path.abspath(__file__)); js=''.join(open(os.path.join(D,f)).read() for f in os.environ.get('MODS','ks1.js ks2.js ks3.js ks4.js ks5.js ks6.js').split())
assert 'KS83' not in s, 'already welded'
i=s.index('glimDraw50(')
MARK='\n// '+'='*117+'\n// v0.19 · SOUND, FIRST PASS (s19.js)'
assert s.count(MARK)==1; j=s.index(MARK); assert j>i
s=s[:j]+'\n// ==== v0.83 ks1.js ====\n'+js+s[j:]
s,n=re.subn(r'demo v0\.\d+(?=</div>)','demo v'+v,s,count=1); assert n==1
open(o,'w').write(s)
