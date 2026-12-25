import json,os,re,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.expanduser('~/fs'));C={};import collections;Q=collections.Counter()
for f in('c.json','c2.json'):
  if os.path.exists(f):
    for x in json.load(open(f)):
      Q[x['q']]+=1
      if x['mp3'].startswith('https://cdn.freesound.org/') and Q[x['q']]<=16: C.setdefault(x['mp3'],x)
def g(x):
  x['f']='mp3/'+x['mp3'].split('/')[-1]
  if not os.path.exists(x['f']): subprocess.run(['curl','-sf','--max-time','60']+(['-r','0-900000'] if x['role']=='arena' else [])+['-o',x['f'],x['mp3']])
with ThreadPoolExecutor(24) as e:list(e.map(g,C.values()))
L=[x for x in C.values() if os.path.exists(x['f'])];json.dump(L,open('all.json','w'));print(len(C),len(L))
