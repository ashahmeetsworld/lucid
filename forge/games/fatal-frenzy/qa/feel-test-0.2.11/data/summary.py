import json,statistics as st,collections as C
med=lambda a:round(st.median(a),2) if a else None
for g in('new','mash','comp','edge','exp'):
  D=json.load(open(f'./feel-{g}.json'));by=C.defaultdict(list)
  for m in D:by[(m['cast'],m['R']['level'])].append(m)
  print('==',g)
  for k,ms in by.items():
    P=[m['P'][0] for m in ms];R=[m['R'] for m in ms]
    ty=C.Counter();[ty.update(p['ko']) for p in P]
    print(k,'n',len(ms),'win',sum(r['winner']==0 for r in R),'sec',med([r['sec'] for r in R]),'lead',med([r['lead'] for r in R]),'hits',med([p['hits'] for p in P]),'press',med([p['press'] for p in P]),'dead%S/O/B',[round(100*sum(p[x] for p in P)/sum(p['press'] for p in P)) for x in('deadStun','deadOwn','deadBlank')],'noCtl%',med([100*p['noCtl']/r['sec'] for p,r in zip(P,R)]),'stuckMax',med([p['stuckMax'] for p in P]),max(p['stuckMax'] for p in P),'quietMax',med([p['quietMax'] for p in P]),'top',med([p['topShare'] for p in P]),'same',max(p['sameMax'] for p in P),'nMv',med([p['nMoves'] for p in P]),'fz',med([p['fz'] for p in P]),'1stfz',med([p['fzFirst'] for p in P if p['fzFirst']]),'fins',sum(p['fins'] for p in P),'saves',med([p['saves'] for p in P]),'deaths',dict(ty),'drift%',med([r['driftPct'] for r in R]),'winBehind',med([r['winnerBehind'] or 0 for r in R]))
D=json.load(open('./feel-couch.json'))
print('== couch');R=[m['R'] for m in D]
for f in('sec','lead','intr','brk','brkRec','brkFin','brkOut','blocks','driftPct','driftMax','winnerBehind','hits'):print(f,med([r[f] or 0 for r in R]),min(r[f] or 0 for r in R),max(r[f] or 0 for r in R))
ty=C.Counter();[ty.update(r['types']) for r in R];print(ty)
W=C.Counter();T=C.defaultdict(list);F=C.Counter()
for m in D:
  for i,p in enumerate(m['P']):
    if m['R']['winner']==i:W[p['pol']]+=1;F[p['kind']]+=1
    for x in('watch','noCtl','stuckMax','quietMax','hits','fz','fins','kos','saves'):T[p['pol'],x].append(p[x])
print('winners',W,F);[print(k,med(v),max(v)) for k,v in sorted(T.items())]
print('SD',sum(r['sd'] for r in R),'arc',[ (med([r['arc'][i][0] for r in R if len(r['arc'])>i and r['arc'][i]]),med([r['arc'][i][1] for r in R if len(r['arc'])>i and r['arc'][i]])) for i in range(9)])
allk=[(k,m) for m in D for k in m['R']['koList']]
h=[k for k,m in allk if k[3]=='healthy'];print('healthy',len(h),'of',len(allk),'hp>=50',sum(k[4]>=50 for k in h),'nohit3s',sum(k[6] is None or k[6]>3 for k in h),'med hp',med([k[4] for k in h]))
late=[k for k,m in allk];
print('first out -> end', med([m['R']['sec']-min([k[0] for k in m['R']['koList'] if True][-99:]) for m in D]))
