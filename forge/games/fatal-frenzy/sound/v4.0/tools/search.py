import re,json,subprocess,urllib.parse,html,sys
from concurrent.futures import ThreadPoolExecutor
S=('0 TO 9',{
'rush':['newspaper','paper flutter','page flip','book riffle pages','cards riffle','paper whip','kalimba note','pizzicato violin','elastic band pluck','spring door stopper','quick breath'],
'grap':['rope creak','rope tension stretch','leather creak','mattress hit','body fall soft','cello low note','bowed double bass','gong soft','metal resonance low','timpani soft'],
'ass':['silk','fabric swish fast','wine glass rub','violin harmonic','inhale breath','sword air thin','glass bow','crystal glass resonance'],
'anch':['underwater impact','water plunge','bubbles deep','chain underwater','wet chain','foghorn','water drop cave','splash low','hydrophone','boat hull'],
'boun':['double bass pluck','upright bass note','door close soft heavy','cloth snap','finger snap reverb','felt piano note','rope whip','velvet curtain','low piano note'],
'ward':['frozen lake','ice crack','stone slide','stone drop heavy','ice break','snow step','glass creak','rock impact low','marble'],
'hex':['waterphone','music box note','toy piano','kalimba reverse','choir ah','whisper breath','vocal ah female','detuned bell soft','spooky glass'],
'echo':['rhodes note','electric piano chord','vibraphone note','tape rewind','cassette','vocal ooh','harp note','guitar harmonic','tape flutter']})
A=('10 TO 180',{
'arena':['wind high building','wind scaffolding','wind cables','city night distant','rooftop city ambience','deep drone','dark ambient drone','old building ambience','elevator machine room','empty hall room tone','chandelier','ship creak ambience','rain city night','market night ambience','neon hum','tram cable','ice crackle hydrophone','hydrophone underwater ambience','low rumble earth','fire crackle low','glass harmonica','singing wires','cave ambience','electromagnetic field','pad warm']})
E=('0 TO 12',{'event':['ice sheet crack','wood crack break','concrete crumble','building collapse','rubble fall','glass shatter soft','deep water drop','riser breath','gust wind','heartbeat','crackle electric soft','metal cable snap','wood creak heavy','sub boom soft','shimmer']})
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
o=list(out.values());json.dump(o,open('/root/fs/c.json','w') if False else open(__import__('os').path.expanduser('~/fs/c.json'),'w'))
from collections import Counter;print(len(jobs),len(o),Counter(x['role'] for x in o),o[:2])
