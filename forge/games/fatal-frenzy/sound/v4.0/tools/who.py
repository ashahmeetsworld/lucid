import json,numpy as np
R=[x for f in 'abcd' for x in json.load(open(f'g{f}.json'))]
def vec(x):return np.r_[np.array(x['emb'])/ (np.linalg.norm(x['emb'])+1e-9),np.array([x['low'],x['mid'],x['hi']*3,x['t20']*.5])*.5]
P={x['id']:vec(x) for x in R}
fs='rush grap ass anch boun ward hex echo'.split()
for k in 'ABC':
  ids=[(f,p) for f in fs for p in ('s1','s2','s3','heavy','q')];ok=0;conf={}
  for f,p in ids:
    v=P[f'{f}{k}_{p}'];sc={g:np.linalg.norm(v-np.mean([P[f'{g}{k}_{q}'] for q in ('s1','s2','s3','heavy','q') if not(g==f and q==p)],0)) for g in fs};b=min(sc,key=sc.get);ok+=b==f
    if b!=f:conf[(f,b)]=conf.get((f,b),0)+1
  print(k,ok,'/',len(ids),conf)
