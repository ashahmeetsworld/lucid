# Puts the page together: template + old round list + sprite sheets -> index.html (sounds are files beside it)
import json,os
h=os.path.expanduser('~/');t=open(h+'pgsrc/tpl.html').read()
s=json.load(open('/home/user/forge/forge/games/fatal-frenzy/design/move-sets-v1.0/spr.json'));s={k:s[k] for k in 'rush grap ass anch boun ward hex echo'.split()}
j=lambda x:json.dumps(x,ensure_ascii=False).replace('<','\\u003c')
import glob,shutil,re
shutil.rmtree(h+'site',ignore_errors=True);os.makedirs(h+'site/p');PK={}
for f in sorted(glob.glob(h+'pg/s/*.mp3')+glob.glob(h+'pg/o/*.mp3')):
  r=f[len(h+'pg/'):];g='old' if r[0]=='o' else r[2:].split('_')[0];q=h+f'site/p/{g}.mp3';o=os.path.getsize(q) if os.path.exists(q) else 0;b=open(f,'rb').read();open(q,'ab').write(b);PK[r]=[g,o,len(b)]
t=t.replace('/*PK*/',json.dumps(PK,separators=(',',':')));t=t.replace('/*OLD*/',j(json.load(open(h+'old.json')))).replace('/*SPR*/',j(s));open(h+'site/index.html','w').write(t);print(len(t)//1024,'KB')
