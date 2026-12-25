import json,sys
R=[x for i in range(4) for x in json.load(open(f'r{i}.json'))];json.dump(R,open('rated.json','w'))
roles=sys.argv[1].split(',')
for r in roles:
  print('##',r)
  for x in sorted([x for x in R if x['role']==r],key=lambda x:x['q']):
    print(x['f'][4:].split('_')[0],x['q'][:14],'|',x['title'][:46],'|',x['len'],'c%d lo%.2f ton%.2f atk%.2f sus%.2f'%(x['cent'],x['low'],x['ton'],x['atk'],x['sust']),'|',' '.join(f"{a[:14]}:{b}" for a,b in x['top'][:3]))
