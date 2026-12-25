# CC0 foley from Freesound: search by the thing itself, best rated first
import re,json,subprocess,urllib.parse,html,os
from concurrent.futures import ThreadPoolExecutor
Q={'crunch':['celery crunch','celery break','walnut crack','nut cracking shell','dry pasta break','cabbage twist','carrot snap','wood splitting','branch break','bamboo break','ice crush','bone snap','lobster shell','apple bite crunch','egg shell crush','wicker creak crack','frozen lettuce','leather twist creak'],
'crackle':['embers crackling','fire crackle close','fireplace crackle','ice cracking water','ice cubes cracking','lake ice crack','fine gravel','gravel crumble','rock crumble debris','vinyl crackle','dry leaves crush','burning wood pops','popping candy','sand pour','small stones falling','glacier ice'],
'deep':['heavy leather hit','dirt thud','snow crunch step','big rock drop','earth impact','log drop','tree crack','ice boom','frozen lake boom','clay hit'],
'glow':['wine glass rim','glass harp','singing bowl soft','bowed cymbal','bowed vibraphone','bowed glass','rubbed glass','crystal bowl','bowed metal soft','waterphone soft'],
'breath':['breath in','inhale deep','air suck in','wind gust soft','air rush','cloth swoosh soft','fire ignite soft','gas flame whoosh','flame whoosh torch','wind through trees short']}
def go(j):
  r,q,p=j;__import__('time').sleep(3);d='0 TO 60' if r in('room',) else '0 TO 25'
  u='https://freesound.org/search/?'+urllib.parse.urlencode({'q':q,'f':f'license:"Creative Commons 0" duration:[{d}]','s':'Rating highest first','page':p})
  h=subprocess.run(['curl','-s','--max-time','40',u],capture_output=True,text=True).stdout;o=[]
  for b in re.findall(r'<div[^>]*data-mp3="[^>]*>',h):
    g=lambda k:(re.search(k+r'="([^"]*)"',b) or [0,''])[1];o.append(dict(role=r,q=q,mp3=g('data-mp3').replace('-lq.mp3','-hq.mp3'),title=html.unescape(g('data-title')),dur=g('data-duration')))
  return o
os.chdir(os.path.expanduser('~/v6'));C={}
with ThreadPoolExecutor(1) as e:
  for l in e.map(go,[(r,q,p) for r,qs in Q.items() for q in qs for p in(1,)]):
    for x in l:
      if x['mp3'].startswith('https://cdn.freesound.org/'):C.setdefault(x['mp3'],x)
def dl(x):
  x['f']=os.path.abspath('mp3/'+x['mp3'].split('/')[-1])
  if not os.path.exists(x['f']):subprocess.run(['curl','-sf','--max-time','40','-r','0-700000','-o',x['f'],x['mp3']])
with ThreadPoolExecutor(12) as e:list(e.map(dl,C.values()))
L=[x for x in C.values() if os.path.exists(x['f'])]
json.dump(L,open('all.json','w'));from collections import Counter;print(len(C),len(L),Counter(x['role'] for x in L))
