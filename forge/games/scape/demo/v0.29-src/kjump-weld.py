import json, os, sys
S='/tmp/season/saves/'
NAMES={4:'Visiting Hour',5:'The Tree on the Line',6:'The Night Bus',7:'The Arrow Tree',8:'The Humming Dark',9:'The Cut',10:'Rain',11:'Outlander Law',12:'The Lighthouse',13:'The Wax Carts',14:'Lantern Night',15:'The Grey Orchard',16:'The Old One',17:'Under the Square',18:'Bad Papers',19:'Daylight',20:'The Port',21:'Across Anyway'}
src={4:'false-seed.json',5:'start-ep5.json',6:'start-ep6.json',7:'false-after-ep4-6.json'}
for n in range(8,22): src[n]='false-after-ep%d.json'%(n-1)
maxep=int(sys.argv[1]); new=[]
for n in range(4,maxep+1):
  f=S+src[n]
  if not os.path.exists(f): print('missing',n,f); continue
  d=json.load(open(f)); assert d and d.get('v')==13, (n,'bad save')
  d['why']='jump'; new.append([n,NAMES[n],json.dumps(d)])
mod=open('/tmp/qa30/kjump.js.tpl').read().replace('__NEWJUMPS__', json.dumps(new))
open('/tmp/qa30/kjump.js','w').write(mod)
base='/home/user/lucid/forge/games/scape/demo/v0.29-src/FINAL.html'
s=open(base,encoding='utf-8').read(); assert 'kjump.js' not in s
L=s.split('\n'); i=next(k for k,l in enumerate(L) if l.startswith('window.__folk35 = '))
L.insert(i+1, mod.rstrip('\n'))
t='\n'.join(L).replace('<div class="tagline">Act 1 · demo v0.35.1</div>','<div class="tagline">Act 1 · demo v0.35.2</div>')
assert 'demo v0.35.2' in t
open('/tmp/qa30/J.html','w',encoding='utf-8').write(t); print('welded eps', [x[0] for x in new])
