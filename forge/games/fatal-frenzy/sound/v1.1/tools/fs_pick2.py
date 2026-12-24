import json,re
R=json.load(open('fs/ear.json'))
BAD=re.compile(r'loop|bpm|music|song|beat\b|ok dann|voice|vocal|piano|guitar|8 bars|saloon|hat|snare|clap|level up',re.I)
R=[r for r in R if not BAD.search(r['title'])]
def base(r):
    s=2*min(r['wet'],0.3)/0.3+1.5*(r['low']+r['lowmid'])-4*max(0,r['air']-0.05)-1.5*max(0,r['flat']-0.2)*5
    if r['high']>0.35 and r['dur']<0.7: s-=3
    if 600<r['cent']<3500: s+=0.5
    return s
M={'light':lambda r:0.15<=r['dur']<=1.0 and r['rise']<0.3,
   'heavy':lambda r:0.4<=r['dur']<=2.2 and r['low']+r['lowmid']>0.45 and r['rise']<0.35,
   'special':lambda r:0.2<=r['dur']<=1.8 and r['flat']<0.15 and 900<r['cent']<4500 and r['rise']<0.4,
   'launch':lambda r:1.0<=r['dur']<=4.1 and r['low']>0.25 and r['rise']<0.3,
   'charge':lambda r:r['rise']>0.5 and r['dur']>=0.8,
   'invert':lambda r:r['rise']>0.4 and 0.3<=r['dur']<=2.5,
   'finisher':lambda r:r['dur']>=2.0 and r['low']+r['lowmid']>0.55 and r['rise']<0.4}
used=set();P={}
for m,fn in M.items():
    c=[r for r in R if fn(r) and r['fn'] not in used];c.sort(key=base,reverse=True);P[m]=c[:7 if m!='invert' else 4]
    for r in P[m]:used.add(r['fn'])
# reversed swells: wet tails of other heavy/finisher sounds played backwards = "inverted beats"
rev=[r for r in R if r['fn'] not in used and r['wet']>0.35 and r['tail']>0.6 and r['low']+r['lowmid']>0.5 and r['dur']>=1.0]
rev.sort(key=base,reverse=True)
for r in rev[:4]:
    r=dict(r);r['reverse']=True;P['invert'].append(r);used.add(r['fn'])
for m,v in P.items(): print(m,[(r['title'][:26],'R' if r.get('reverse') else '') for r in v])
json.dump(P,open('fs/picks2.json','w'),indent=0)
