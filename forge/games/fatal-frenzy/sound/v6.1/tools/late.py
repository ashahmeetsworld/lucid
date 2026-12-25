import json,numpy as np,subprocess
from engine import env,kw
f='/tmp/v61/out/fight-glow.mp4';x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,'f4').astype(float)
for w,e in(('kw',env(kw(x),4)),('raw',env(x,4))):print(w,' '.join('%d%s:%.1f'%(t*60,n[0],20*np.log10(e[int(t*48000)+1440:int(t*48000)+9600].max()/e[int(t*48000)-100:int(t*48000)+900].max())) for t,n in json.load(open('/tmp/v61/fight.json')) if n in('solid','heavy','light')))
