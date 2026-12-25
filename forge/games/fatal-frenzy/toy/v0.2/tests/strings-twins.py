# Closest pairs of strings from tests/strings-audit.js output: python3 tests/strings-twins.py audit.json
# A string is its moves' shape: hits, wind-up, rhythm (gaps), travel, where the rival goes (push, lift), who moves first.
import json,sys,itertools,math
d=json.load(open(sys.argv[1]))
def vec(x):
    g=x['gaps']+[0]*6
    return [min(x['n'],8)/2, x['first']/4, *(min(v,30)/4 for v in g[:4]), x['dur']/10, abs(x['adx'])/60, x['tdx']/40, x['tup']/30, max(-40,min(40,x['adv'] or 0))/8]
def dist(a,b):return sum(abs(p-q) for p,q in zip(vec(a),vec(b)))
rows=[(k,n,x) for k,v in d.items() for n,x in v.items() if x['n']>0 and not n.startswith('air')]
air=[(k,n,x) for k,v in d.items() for n,x in v.items() if x['n']>0 and n.startswith('air')]
cross=sorted(((dist(a[2],b[2]),a,b) for a,b in itertools.combinations(rows,2) if a[0]!=b[0] and a[1]==b[1]),key=lambda z:z[0])
own=sorted(((dist(a[2],b[2]),a,b) for a,b in itertools.combinations(rows,2) if a[0]==b[0] and a[2]['mv'].split('>')[-1]!=b[2]['mv'].split('>')[-1]),key=lambda z:z[0])
same_mv=[(a[0],b[0],a[1],a[2]['mv']) for a,b in itertools.combinations(rows+air,2) if a[0]!=b[0] and a[1]==b[1] and a[2]['mv']==b[2]['mv']]
print('SAME MOVE NAME on two fighters:',len(same_mv));[print(' ',*s) for s in same_mv[:60]]
print('\nCLOSEST, same input, two fighters');[print(f'  {z:5.2f} {a[1]:20s} {a[0]}:{a[2]["mv"]}  ~  {b[0]}:{b[2]["mv"]}') for z,a,b in cross[:30]]
print('\nCLOSEST inside one fighter (different end move)');[print(f'  {z:5.2f} {a[0]:5s} {a[1]} ({a[2]["mv"]})  ~  {b[1]} ({b[2]["mv"]})') for z,a,b in own[:20]]
