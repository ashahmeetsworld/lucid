# usage: python3 topicks.py toy.html out.html 'light=2·L1b,heavy=...' [launch=2·K3:mix]
import json,re,sys
h=open(sys.argv[1]).read();page=open('/home/user/st/index.html').read()
D=json.loads(re.search(r'const D=(\{.*?\});\nconst MO',page,re.S).group(1));ALL={x['id']:(m,x) for m,v in D.items() for x in v}
picks={}
for kv in sys.argv[3].split(','):
  k,v=kv.split('=');mix=v.endswith(':mix');v=v.replace(':mix','')
  m,x=ALL[v];a=x['d'] if (mix and x.get('old')) else x['a'];picks[k]=(v,a.split(',',1)[1])
P={k:b for k,(v,b) in picks.items()}
# extra events reuse the picks
for k,src,_ in [('counter','heavy',0),('block','light',0),('ko','launch',0),('frenzy','special',0)]:
  if k not in P and src in P:P[k]=P[src]
i=h.index('SFXDATA=');j=h.index('\n',i)
h=h[:i]+'SFXDATA='+json.dumps({'P':P})+';'+h[j:] if h[j-1]!=';' else h[:i]+'SFXDATA='+json.dumps({'P':P})+';'+h[j:]
h=h.replace("take:'C',muted:false","take:'P',muted:false").replace("NAMES:{A:'DUST',B:'GLOW',C:'WARP'}","NAMES:{P:'YOUR PICKS'}")
h=re.sub(r"SFX\.muted=true;\{const v=settings\.sfx;if\(v==='A'\|\|v==='B'\|\|v==='C'\)SFX\.take=v;\}","SFX.muted=settings.sfx==='off';SFX.take='P';",h)
h=h.replace("if(e.code==='Digit1')SFX.setTake('A');else if(e.code==='Digit2')SFX.setTake('B');else if(e.code==='Digit3')SFX.setTake('C');else if(e.code==='KeyM')SFX.mute();","if(e.code==='KeyM')SFX.mute();")
open(sys.argv[2],'w').write(h);print({k:v for k,(v,_) in picks.items()},len(h)//1024,'KB')
