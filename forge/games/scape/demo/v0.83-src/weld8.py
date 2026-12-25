# weld8.py <live version> <out.html>: ks8.js on top of a build that has ks7.js, plus the one-line lamp patch
import sys,re
v,out=sys.argv[1:];R='/home/user/lucid/forge/';s=open(f'{R}platform/builds/scape/{v}/index.html').read();K='// v0.19 · SOUND, FIRST PASS (s19.js)';j=s.rfind('\n// ===',0,s.index(K));t=open(R+'games/scape/demo/v0.83-src/ks8.js').read();assert 'ks8.js' not in s and 'ks7.js' in s
a="const lamp1Quiet = () => scene === 'ambush' || (typeof CARRY === 'object' && CARRY.on) || (!!story.dogGone && !story.called);";assert s.count(a)==1;j-=len(a)-len("const lamp1Quiet = () => scene === 'ambush';");s=s.replace(a,"const lamp1Quiet = () => scene === 'ambush';")
s=s[:j]+'\n// ==== ks8.js ===='+t+s[j:];m=re.findall(r'demo v0\.99[.\d]*</div>',s);assert len(m)==1;n='0.99.'+str(int(v.split('.')[2])+1);open(out,'w').write(s.replace(m[0],f'demo v{n}</div>'));print(n)
