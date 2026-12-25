# add.py live-version new-version out mods... : put new modules on top of the live build
import sys
v,nv,out=sys.argv[1:4]; R='/home/user/lucid/forge/'; s=open(f'{R}platform/builds/scape/{v}/index.html').read(); i=s.index('// v0.19 · SOUND, FIRST PASS (s19.js)'); j=s.rfind('\n// ===',0,i)
for m in sys.argv[4:]:
    t=open(f'{R}games/scape/demo/v0.83-src/{m}').read(); assert t.strip()[:60] not in s
    s=s[:j]+f'\n// ==== {m} ===='+t+s[j:]; j=s.rfind('\n// ===',0,s.index('// v0.19 · SOUND, FIRST PASS (s19.js)'))
assert s.count('demo v'+v+'</div>')==1; open(out,'w').write(s.replace('demo v'+v+'</div>','demo v'+nv+'</div>'))
