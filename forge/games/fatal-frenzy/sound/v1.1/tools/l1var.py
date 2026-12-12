import numpy as np,soundfile as sf,librosa,subprocess,base64,json
from scipy.signal import butter,sosfilt
y,sr=librosa.load('/home/user/fs/mp3/339437_2908654-hq.mp3',sr=44100,mono=True)
y=y[:int(0.9*sr)]
def lp(x,f,o=4):return sosfilt(butter(o,f,'low',fs=sr,output='sos'),x)
def env_soft(x,ms):n=int(ms/1000*sr);e=np.ones(len(x));e[:n]=np.sin(np.linspace(0,np.pi/2,n))**2;return x*e
def sub(x,f0=48,dur=0.6):
    t=np.arange(int(dur*sr))/sr;f=f0*(1+1.2*np.exp(-t*25));ph=2*np.pi*np.cumsum(f)/sr
    s=np.sin(ph)*np.exp(-t*5.5);s=np.pad(s,(0,max(0,len(x)-len(s))))[:len(x)];return s
V={}
V['a']=env_soft(lp(y,180),12)                       # low-passed, 12 ms soft attack
V['b']=env_soft(lp(y,140)+0.8*sub(y,50),18)         # plus a sine sub tail
V['c']=env_soft(lp(y,110)+1.1*sub(y,44,0.8),28)     # deepest, slowest attack, longest sub
out=[]
for k,x in V.items():
    f=int(0.08*sr);x[-f:]*=np.linspace(1,0,f)
    x*=10**(-18/20)/(np.sqrt(np.mean(x**2))+1e-9);pk=np.abs(x).max()
    if pk>0.89:x*=0.89/pk
    w=f'clips/L1{k}.wav';sf.write(w,x,sr);subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-b:a','128k',f'clips/L1{k}.mp3'],check=True)
    out.append({'id':'L1'+k,'t':{'a':'L1 subbier: low-passed, soft attack','b':'L1 + sine sub tail, softer','c':'L1 deepest: long sub, slow attack'}[k],'src':'339437','rev':False,'len':round(len(x)/sr,2),'a':'data:audio/mpeg;base64,'+base64.b64encode(open(f'clips/L1{k}.mp3','rb').read()).decode()})
D=json.load(open('data.json'));L=[x for x in D['light'] if not x['id'].startswith('L1')or x['id']=='L1']
i=[x['id'] for x in L].index('L1');D['light']=L[:i+1]+out+L[i+1:]
json.dump(D,open('data.json','w'))
t=open('tpl.html').read().replace('v1.2','v1.3')
# pre-pick L1b for light if nothing saved
open('tpl.html','w').write(t);open('index.html','w').write(t.replace('__DATA__',open('data.json').read()))
for k,x in V.items():
    S=np.abs(np.fft.rfft(x));fr=np.fft.rfftfreq(len(x),1/sr);print(k,'sub<80Hz share',round((S[fr<80]**2).sum()/(S**2).sum(),2))
S=np.abs(np.fft.rfft(y));fr=np.fft.rfftfreq(len(y),1/sr);print('orig',round((S[fr<80]**2).sum()/(S**2).sum(),2))
