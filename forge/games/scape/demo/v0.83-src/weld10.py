# weld10.py <in.html> <out.html> [new version]: ks10.js (the dog leads the rest of days 2 and 3) right after ks9.js; an older ks10 is taken out first
import sys,re
a,out=sys.argv[1:3];s=open(a).read();E='\n// ==== ks9 end ====\n';H='\n// ==== ks10.js ====';Z='\n// ==== ks10 end ====\n';assert s.count(E)==1
if H in s:s=s[:s.index(H)]+s[s.index(Z)+len(Z):]
s=s.replace(E,E+H+open('/home/user/lucid/forge/games/scape/demo/v0.83-src/ks10.js').read()+Z)
if len(sys.argv)>3:
 m=re.findall(r'demo v0\.99[.\d]*</div>',s);assert len(m)==1;s=s.replace(m[0],f'demo v{sys.argv[3]}</div>')
open(out,'w').write(s)
