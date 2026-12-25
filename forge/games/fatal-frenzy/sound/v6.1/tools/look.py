# decode a finished file and describe it: onset v contact, balance, where the energy sits
import sys,json,subprocess,numpy as np
from scipy import signal as S
SR=48000
def dec(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-vn','-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,'f4').astype(float)
def env(x,ms):n=int(SR*ms/1000);return np.sqrt(np.convolve(x*x,np.ones(n)/n,'same')+1e-12)
def bal(y):
  F,P=S.welch(y,SR,nperseg=min(8192,len(y)));T=P.sum();return ' '.join(f'{k}:{100*P[(F>=a)&(F<b)].sum()/T:.0f}' for k,(a,b) in {'<150':(0,150),'150-900':(150,900),'.9-2.5k':(900,2500),'2.5-5k':(2500,5000),'>5k':(5000,24000)}.items())
def crunchy(x,p):
  "how many separate little breaks in the first 180 ms, and how much of the energy comes after the first 25 ms. a thwack is 1-2 and under a quarter"
  y=S.sosfilt(S.butter(2,[500,6000],'bp',fs=SR,output='sos'),x[p-240:p+int(.18*SR)]);e=20*np.log10(env(y,1.5));e=S.savgol_filter(e,49,2);pk,_=S.find_peaks(e,height=e.max()-22,prominence=3,distance=int(.006*SR))
  z=x[p-240:p+int(.18*SR)]**2;return len(pk),z[int(.03*SR):].sum()/z.sum()
if __name__=='__main__':
  for f in sys.argv[2:]:
    x=dec(f);v=env(x,3);d=20*np.log10(v);print(f.split('/')[-1],'all',bal(x))
    for t,w in json.load(open(sys.argv[1]))[:int(1e9)]:
      p=int(t*SR);s=v[p-int(.03*SR):p+int(.09*SR)];r=s[96:]-s[:-96];on=(r.argmax()+48)/48-30
      pre=d[max(0,p-int(.05*SR)):p-int(.004*SR)].max();z=x[p:p+int(.35*SR)]
      print(f'  {t*60:6.1f} {w:9s} attack {on:+5.1f} ms  loudest {s.argmax()/48-30:+5.1f} ms  {d[p:p+4800].max():5.1f} dB  over what leads in {d[p:p+4800].max()-pre:4.1f} | {bal(z)} | breaks %d, after the first edge %.0f%% | at 100/200/400ms'%((lambda c:(c[0],100*c[1]))(crunchy(x,p))),' '.join('%d'%d[min(len(d)-1,p+int(q*SR))-200:p+int(q*SR)+200].max() for q in(.1,.2,.4)))
