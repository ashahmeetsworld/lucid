import json,statistics as st
from collections import Counter
md=lambda v:round(st.median(v),1) if v else None
for d in('keys','pad'):
  for l in('normal','easy'):
    R=json.load(open(f'child-{d}-{l}.json'));n=len(R)
    M=[m for r in R for m in r['matches']]
    g=lambda k:[r[k] for r in R if r[k] is not None]
    print(d,l,'n',n)
    print('  fightAt med',md(g('fightAt')),'max',max(g('fightAt')),'reached',len(g('fightAt')))
    fr=[r['firstMove']-r['fightAt'] for r in R if r['firstMove'] and r['fightAt']];print('  first move after fight',md(fr))
    fh=[r['firstHit']-r['fightAt'] for r in R if r['firstHit'] and r['fightAt'] and r['firstHit']>=r['fightAt']];print('  first hit after fight',md(fh),max(fh),'never',n-len(fh))
    print('  dead presses %',round(100*sum(r['dead'] for r in R)/sum(r['press'] for r in R)),'poke dead %',round(100*sum(r['pokeDead'] for r in R)/sum(r['poke'] for r in R)))
    print('  fz ready',len(g('fzReady')),'popped',len(g('fzPop')),'delay',md([r['fzPop']-r['fzReady'] for r in R if r['fzPop'] and r['fzReady'] and r['fzPop']>=r['fzReady']]))
    print('  menu s',md(g('inMenu')),'paused',md(g('paused')),'tut',sum(r['inTut']>0 for r in R),'paused count med',md([sum(1 for x in r['route'] if x[1]=='pause') for r in R]))
    print('  first screen after title',Counter(next((x[1] for x in r['route'][1:]),'-') for r in R),'settings ever',sum(any(x[1]=='settings' for x in r['route']) for r in R))
    print('  matches',len(M),'won',sum(m['won'] for m in M),'len',md([m['len'] for m in M]),'0 finished',sum(not r['matches'] for r in R))
    af=[]
    lost=0;tot=0
    for r in R:
      for i,x in enumerate(r['route']):
        if x[1]=='play' and i+1<len(r['route']):
          if r['route'][i+1][1]=='pause' and i+2<len(r['route']):
            tot+=1;lost+= any(y[1] in('title',) for y in r['route'][i+2:i+3])
        if x[1]=='results':
          nx=[y for y in r['route'][i+1:] if y[1].startswith('play')]
          af.append((nx[0][0]-x[0]) if nx else None)
    print('  back to fight after results',md([a for a in af if a is not None]),'never',af.count(None),'of',len(af),'| pauses',tot,'quit from pause',lost)
    k=Counter(v for r in R for v in set(r['know'].values()));print('  learned',dict(k))
