import re,json,subprocess,urllib.parse,html,sys
from concurrent.futures import ThreadPoolExecutor
S=('0 TO 20',{
'rush':['paper','page turn','kalimba','pizzicato','boing spring','flutter','cards','thumb piano','wood block soft'],
'grap':['rope','leather','mattress','cello','contrabass','gong','timpani','body impact','taiko','steel resonance','tam tam'],
'ass':['silk cloth','fabric','wine glass','glass harmonica','violin','whip air','bowed','swish','crotales','triangle bowed'],
'anch':['underwater','bubbles','chain','plunge','water impact','sonar water','barrel water','whale','tuba','dripping'],
'boun':['upright bass','double bass','contrabass pizzicato','door thud','cloth','finger snap','felt piano','piano low','leather glove','vinyl','curtain'],
'ward':['frozen','ice lake','ice','stone','glacier','icicle','rock slide','singing ice','slab'],
'hex':['music box','bowed cymbal','choir','theremin','whisper','waterphone bow','vocal pad','celesta','ghost','prepared piano'],
'echo':['rhodes','electric piano','vibraphone','tape','vocal ooh','harp','harmonics','marimba','wurlitzer','reel tape']})
A=('0 TO 200',{'arena':['skyscraper wind','scaffold','steel cable','building creak','lift','hotel','crowd murmur','street night','power line','wind chimes distant','geiger','drone','abyss','cavern','wind howl','market','bridge','tension drone','bowed metal','subway distant','sizzle','breathing pad']})
E=('0 TO 15',{'event':['crack','crumble','collapse','rubble','plaster','wood snap','splinter','rip','suction','gasp','heartbeat slow','boom','sub drop','exhale','ascending shimmer','reverse cymbal']})
jobs=[(d,r,q,p) for d,m in (S,A,E) for r,qs in m.items() for q in qs for p in (1,2)]
def go(j):
  d,r,q,p=j;f=f'license:"Creative Commons 0" duration:[{d}]'
  u='https://freesound.org/search/?'+urllib.parse.urlencode({'q':q,'f':f,'s':'Rating highest first','page':p})
  h=subprocess.run(['curl','-s','--max-time','40',u],capture_output=True,text=True).stdout;o=[]
  for b in re.findall(r'<div[^>]*data-mp3="[^>]*>',h):
    g=lambda k:(re.search(k+r'="([^"]*)"',b) or [0,''])[1]
    o.append(dict(role=r,q=q,mp3=g('data-mp3').replace('-lq.mp3','-hq.mp3'),title=html.unescape(g('data-title')),dur=g('data-duration')))
  return o
out={}
with ThreadPoolExecutor(4) as ex:
  for l in ex.map(go,jobs):
    for x in l: out.setdefault((x['role'],x['mp3']),x)
o=list(out.values());json.dump(o,open('/root/fs/c2.json','w') if False else open(__import__('os').path.expanduser('~/fs/c2.json'),'w'))
from collections import Counter;print(len(jobs),len(o),Counter(x['role'] for x in o),o[:2])
