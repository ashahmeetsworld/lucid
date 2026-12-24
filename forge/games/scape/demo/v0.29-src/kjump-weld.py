import json, os, sys
S='/tmp/season/saves/'
NAMES={4:'Visiting Hour',5:'The Tree on the Line',6:'The Night Bus',7:'The Arrow Tree',8:'The Humming Dark',9:'The Cut',10:'Rain',11:'Outlander Law',12:'The Lighthouse',13:'The Wax Carts',14:'Lantern Night',15:'The Grey Orchard',16:'The Old One',17:'Under the Square',18:'Bad Papers',19:'Daylight',20:'The Port',21:'Across Anyway'}
src={4:'false-seed.json',5:'start-ep5.json',6:'start-ep6.json',7:'false-after-ep4-6.json'}
for n in range(8,22): src[n]='false-after-ep%d.json'%(n-1)
maxep=int(sys.argv[1]); new=[]
SKIP={10,18,19,20}   # the bot couldn't finish the episode before these on v0.35 (9, 17, 18, 19): their starts aren't trustworthy
for n in range(4,maxep+1):
  if n in SKIP: continue
  f=S+src[n]
  if not os.path.exists(f): print('missing',n,f); continue
  d=json.load(open(f)); assert d and d.get('v')==13, (n,'bad save')
  if 13 <= n and 'measure38' not in d.get('items', []):   # ep 12's bot run missed the keeper's last step: give its outcome (item + lit tower)
    d.setdefault('items', []).append('measure38'); s17 = d['story'].setdefault('s17', {}); s17['lh24'] = True; s17.setdefault('e38', {}).update({'measure': 1, 'done': 1}); print('ep', n, 'given ep12 outcome')
  POS={6:('wild',2014,3650,19.4),7:('wild',2020,3640,None),8:('wild',2640,1530,None),9:('wild',900,3010,None),10:('wild',3640,1770,None),11:('wild',4062,2560,None),12:('wild',4740,2200,None),13:('wild',4600,1655,None),14:('wild',4700,760,None),15:('wild',5470,1090,None),18:('wild',4480,760,None),19:('under1',92,110,None)}
  if n in POS:
    sc,x,y,h=POS[n]; d['scene']=sc; d['x']=x; d['y']=y
    if h is not None: d['hour']=h
  d['ep35']='Episode %d · %s'%(n,NAMES[n])
  d['why']='jump'; new.append([n,NAMES[n],json.dumps(d)])
mod=open('/tmp/qa30/kjump.js.tpl').read().replace('__NEWJUMPS__', json.dumps(new))
open('/tmp/qa30/kjump.js','w').write(mod)
base='/tmp/qa30/base351.html'
s=open(base,encoding='utf-8').read(); assert 'kjump.js' not in s
L=s.split('\n'); i=next(k for k,l in enumerate(L) if l.startswith('window.__folk35 = '))
L.insert(i+1, mod.rstrip('\n'))
t='\n'.join(L).replace('<div class="tagline">Act 1 · demo v0.35.1</div>','<div class="tagline">Act 1 · demo v0.35.3</div>')
assert 'demo v0.35.3' in t
open('/tmp/qa30/J.html','w',encoding='utf-8').write(t); print('welded eps', [x[0] for x in new])
