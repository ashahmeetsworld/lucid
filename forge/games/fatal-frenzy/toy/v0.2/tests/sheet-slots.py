import json,sys,itertools,math
D=json.load(open(sys.argv[1]))
F=['su','ac','re','reach','top','h','kx','ky','move','push']
sc={'su':3,'ac':3,'re':4,'reach':20,'top':30,'h':25,'kx':0.4,'ky':0.4,'move':25,'push':25}
SL=list(next(iter(D.values())).keys())
for sl in SL:
  pairs=sorted((round(math.sqrt(sum((D[a][sl][f]-D[b][sl][f])**2/sc[f]**2 for f in F)),2),a,b) for a,b in itertools.combinations(D,2))
  print(sl.ljust(7),' '.join(f"{k}:{D[k][sl]['mv']}" for k in D))
  print('        closest',[p for p in pairs if p[0]<1.2][:5])
