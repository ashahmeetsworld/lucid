import json,glob,numpy as np
R=sorted([x for f in 'abcd' for x in json.load(open(f'g{f}.json'))],key=lambda x:x['id'])
for x in R:print(x['id'].ljust(12),x['len'],'lo%.2f mi%.2f hi%.3f pk%.2f tpk%.2f t20 %.2f wet%.2f sd%.2f'%(x['low'],x['mid'],x['hi'],x['peak'],x['tpk'],x['t20'],x['wet'],x['side']),'FLAG' if x['flag'] else '',' '.join(f'{a[:12]}:{b}' for a,b in x['top'][:2]))
