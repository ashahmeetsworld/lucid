import json,re
R=json.load(open('/home/user/fs/rated5.json'))
def ok(x): return x['click']<0.35 and x['harsh']<0.3
def T(x,*w): return any(k in x['title'].lower() for k in w)
ROLES={
 'swing':  (lambda x: ok(x) and x['eff']<0.5 and x['on']<=2 and (x['whoosh']>0.2 or T(x,'swish','whoosh','swoosh','woosh')) and not T(x,'impact','hit','punch'), lambda x: x['whoosh']+0.5*x['air']-x['harsh']-0.3*x['eff']),
 'hitlight':(lambda x: ok(x) and x['eff']<0.35 and x['on']<=2 and (x['thump']>0.15 or T(x,'thud','punch','hit','pillow','impact','tap')), lambda x: x['thump']+0.4*x['lo']-x['harsh']-x['click']),
 'hitheavy':(lambda x: ok(x) and 0.15<x['eff']<0.9 and x['on']<=2 and x['lo']>0.3 and (x['thump']>0.15 or T(x,'thud','punch','hit','impact','body')), lambda x: x['thump']+x['lo']-x['harsh']),
 'energy': (lambda x: ok(x) and x['on']<=4 and (x['bell']>0.1 or x['glass']>0.1 or T(x,'chime','crystal','shimmer','sparkle','bowl','bell','glass')) and x['harsh']<0.2, lambda x: x['bell']+x['glass']+0.5*x['air']-2*x['harsh']),
 'breath': (lambda x: ok(x) and x['att']>0.15 and x['eff']<1.2 and (x['whoosh']>0.1 or T(x,'breath','whoosh','swell','reverse')), lambda x: x['whoosh']+x['att']-x['harsh']),
 'step':   (lambda x: ok(x) and T(x,'footstep','step','land','cloth') and x['eff']<0.4, lambda x: -x['harsh']-x['click']+0.3*x['air']),
}
P={}
for r,(f,s) in ROLES.items():
  c=sorted([x for x in R if f(x)],key=s,reverse=True);P[r]=c
  print('==',r,len(c))
  for x in c[:12]: print('  ',x['title'][:40].ljust(40),'eff',x['eff'],'att',x['att'],'cl',x['click'],'harsh',x['harsh'],'air',x['air'],'lo',x['lo'],'wh',round(x['whoosh'],2),'th',round(x['thump'],2),'bl',round(x['bell'],2),'gl',round(x['glass'],2),'on',x['on'])
json.dump({r:[x['k'] for x in v[:20]] for r,v in P.items()},open('/home/user/fs/roles5.json','w'))
