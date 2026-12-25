# weld12.py <in.html> <out.html> [new version]: ks12.js (quail, rabbits and butterflies past the first haven) right after ks10.js; an older ks12 is taken out first
import sys,re
a,out=sys.argv[1:3];s=open(a).read();E='\n// ==== ks10 end ====\n';H='\n// ==== ks12.js ====';Z='\n// ==== ks12 end ====\n';assert s.count(E)==1
if H in s:s=s[:s.index(H)]+s[s.index(Z)+len(Z):]
s=s.replace(E,E+H+open('/home/user/lucid/forge/games/scape/demo/v0.83-src/ks12.js').read()+Z)
if len(sys.argv)>3:
 m=re.findall(r'demo v0\.99[.\d]*</div>',s);assert len(m)==1;s=s.replace(m[0],f'demo v{sys.argv[3]}</div>')
open(out,'w').write(s)
