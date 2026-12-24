import json,re
page=open('index.html').read()
D=json.loads(re.search(r'const D=(\{.*?\});\nconst MO',page,re.S).group(1));ALL={x['id']:(m,x) for m,v in D.items() for x in v}
N=json.load(open('data9.json'))
CUT={'C2','L1','L4','W3','H3'}
out={m:[] for m in ['swing','light','heavy','special','launch','charge','invert','finisher']}
anch={'light':'2·L2','heavy':'H2','special':'S2','launch':'2·K3:mix','charge':'C2','invert':'2·I1','finisher':'F3'}
for m,v in anch.items():
  mix=v.endswith(':mix');v=v.replace(':mix','');_,x=ALL[v];a=x['d'] if (mix and x.get('old')) else x['a']
  out[m].append({'id':v,'t':'Your pick last round, untouched'+(' (mixed)' if mix else ''),'len':x['len'],'a':a,'anchor':1})
for m,v in N.items():
  for x in v:
    if x['id'] in CUT:continue
    y=dict(x);y['id']='3·'+x['id'];out[m].append(y)
print({m:[x['id'] for x in v] for m,v in out.items()})
tpl=open('tpl9.html').read()
h=tpl.replace('/*DATA*/',json.dumps(out).replace('<','\\u003c'))
open('index9.html','w').write(h);print(len(h)//1024,'KB')
