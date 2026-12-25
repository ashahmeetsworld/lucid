# weld9.py <live version or in.html> <out.html> [new version]: ks5.js (supper) + ks9.js on top of any build that has ks8.js (re-weld: an older ks9 is taken out first)
import sys,re
v,out=sys.argv[1:3];R='/home/user/lucid/forge/';s=open(v if v.endswith('.html') else f'{R}platform/builds/scape/{v}/index.html').read();K='// v0.19 · SOUND, FIRST PASS (s19.js)';H='\n// ==== ks9.js ====';E='\n// ==== ks9 end ====\n';assert 'ks8.js' in s
if H in s:s=s[:s.index(H)]+s[s.index(E)+len(E):]
j=s.rfind('\n// ===',0,s.index(K));D=R+'games/scape/demo/v0.83-src/';s=s[:j]+H+('' if 'SUP85' in s else '\n'+open(D+'ks5.js').read())+open(D+'ks9.js').read()+E+s[j:]
m=re.findall(r'demo v0\.99[.\d]*</div>',s);assert len(m)==1;p=re.search(r'v([.\d]+)',m[0])[1].split('.');n=sys.argv[3] if len(sys.argv)>3 else '.'.join(p[:2]+[str(int((p+['0'])[2])+1)]);open(out,'w').write(s.replace(m[0],f'demo v{n}</div>'));print(n)
