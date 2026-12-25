import json,numpy as np
from look import dec
for f,j in(('light','hits/light'),('heavy','hits/heavy'),('finisher','hits/finisher'),('fight','fight')):
  for k in('raw','glow'):
    x=dec(f'/tmp/v61/out/{f}-{k}.mp4');o=[]
    for t,w in json.load(open(f'/tmp/v61/{j}.json')):
      p=int(t*48000);e=[10*np.log10((x[p+i*800:p+i*800+800]**2).mean()+1e-9) for i in range(12)];o.append(f"{t*60:.0f}{w[0]} {10*np.log10((x[p:p+9600]**2).mean()+1e-9):.1f}"+(f" [{' '.join('%d'%q for q in e)}]" if f!='fight' and len(o)==0 else ''))
    print(f,k,' '.join(o))
