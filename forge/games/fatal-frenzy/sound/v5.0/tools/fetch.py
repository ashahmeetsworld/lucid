# CC0 foley from Freesound: search by the thing itself, best rated first
import re,json,subprocess,urllib.parse,html,os
from concurrent.futures import ThreadPoolExecutor
Q={'punch':['punch','body punch','boxing punch','punching bag','punch flesh','fist hit'],'slap':['slap skin','face slap','chest slap','body slap'],'meat':['meat hit','meat slap','raw steak hit','flesh hit','watermelon hit'],
'crunch':['celery','bone crunch','bone break','celery snap','cabbage crunch','walnut crack'],'thud':['body fall','body thud','bodyfall wood','mattress hit','heavy thud','thump floor','sandbag drop','sack drop'],
'boot':['boots wood','heavy footstep wood','footstep wood single','boot stomp','footsteps wooden floor boots','stomp wood','shoe scuff','foot slide','shoe squeak wood','dress shoes wood'],
'cloth':['coat flap','jacket movement','cloth movement','coat rustle','fabric whip','cloth grab','leather jacket movement','sheet flap'],
'whoosh':['whoosh low','whoosh heavy','whoosh soft','swing whoosh','punch whoosh','arm swing','swoosh deep','whoosh fast'],
'stomp':['ground slam','concrete impact','wood impact heavy','floor slam','impact deep','slam wood','stage thump','wood crack impact'],
'grab':['leather grab','jacket grab','cloth grip','body grab','leather glove'],
'energy':['electric hum','transformer hum','plasma','energy charge','tesla coil','magnetic','force field','rumble earthquake','energy whoosh','air suction','reverse suck','vacuum tube','aura','fire whoosh','thunder rumble soft'],
'room':['ballroom room tone','large hall ambience','theatre empty','hall room tone','night city distant interior']}
def go(j):
  r,q,p=j;d='0 TO 60' if r in('room',) else '0 TO 25'
  u='https://freesound.org/search/?'+urllib.parse.urlencode({'q':q,'f':f'license:"Creative Commons 0" duration:[{d}]','s':'Rating highest first','page':p})
  h=subprocess.run(['curl','-s','--max-time','40',u],capture_output=True,text=True).stdout;o=[]
  for b in re.findall(r'<div[^>]*data-mp3="[^>]*>',h):
    g=lambda k:(re.search(k+r'="([^"]*)"',b) or [0,''])[1];o.append(dict(role=r,q=q,mp3=g('data-mp3').replace('-lq.mp3','-hq.mp3'),title=html.unescape(g('data-title')),dur=g('data-duration')))
  return o
os.chdir(os.path.expanduser('~/v5'));C={}
with ThreadPoolExecutor(6) as e:
  for l in e.map(go,[(r,q,p) for r,qs in Q.items() for q in qs for p in(1,2)]):
    for x in l:
      if x['mp3'].startswith('https://cdn.freesound.org/'):C.setdefault(x['mp3'],x)
def dl(x):
  x['f']=os.path.abspath('mp3/'+x['mp3'].split('/')[-1])
  if not os.path.exists(x['f']):subprocess.run(['curl','-sf','--max-time','40','-r','0-700000','-o',x['f'],x['mp3']])
with ThreadPoolExecutor(24) as e:list(e.map(dl,C.values()))
L=[x for x in C.values() if os.path.exists(x['f'])]
seen={x['f'].split('/')[-1] for x in L}
for x in json.load(open('/root/fs/all.json')):
  if re.search('punch|body|fall|thud|slap|meat|cloth|coat|jacket|boot|foot|step|leather|stomp|crunch|bone|whoosh|swoosh|swish',x['title'].lower()) and x['f'].split('/')[-1] not in seen:L.append(dict(role='old',q=x['q'],mp3=x['mp3'],title=x['title'],dur=x['dur'],f='/root/fs/'+x['f']))
json.dump(L,open('all.json','w'));from collections import Counter;print(len(C),len(L),Counter(x['role'] for x in L))
