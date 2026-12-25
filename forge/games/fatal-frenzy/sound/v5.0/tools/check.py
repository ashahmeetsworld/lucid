import sys,json,numpy as np,subprocess
from scipy import signal as S
f=sys.argv[1];SR=48000
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-vn','-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,'f4').astype(float)
def env(x,ms):
  n=int(SR*ms/1000);return np.sqrt(np.convolve(x*x,np.ones(n)/n,'same')+1e-12)
A=S.lfilter(*S.butter(2,38,'hp',fs=SR),x);w0=2*np.pi*1680/SR;Ag=10**.1;al=np.sin(w0)/1.42;c0=np.cos(w0);r=2*np.sqrt(Ag)*al;K=S.lfilter(np.array([Ag*((Ag+1)+(Ag-1)*c0+r),-2*Ag*((Ag-1)+(Ag+1)*c0),Ag*((Ag+1)+(Ag-1)*c0-r)]),np.array([(Ag+1)-(Ag-1)*c0+r,2*((Ag-1)-(Ag+1)*c0),(Ag+1)-(Ag-1)*c0-r]),A)
v=env(x,4);M=json.load(open('/tmp/v5/marks.json'))['marks']
print('samples',len(x)/SR)
for fr,w in M:
  if w=='step':continue
  t=fr/60;a=int((t-.09)*SR);b=int((t+.09)*SR);w1=v[a:b];p=w1.argmax()
  # steepest rise in dB over 6 ms near the peak
  d=20*np.log10(w1);e2=env(x,4)[a:b];r=e2[192:]-e2[:-192];c=r[int(.03*SR):int(.14*SR)];j=c.argmax()+int(.03*SR)+96
  before=d[int(.02*SR):int(.075*SR)].mean()
  print(f'{fr:4d} {w:14s} attack {1000*(j/SR-.09):+5.0f} ms  peak {1000*(p/SR-.09):+5.0f} ms  {d.max():5.1f} dB  rise {d.max()-before:4.1f}  felt loudness {10*np.log10((K[int(t*SR)-480:int(t*SR)+9600]**2).mean()):5.1f}')
F,P=S.welch(x,SR,nperseg=8192);tot=P.sum()
print({k:round(100*P[(F>=a)&(F<b)].sum()/tot,1) for k,(a,b) in dict(sub=(0,80),low=(80,300),lowmid=(300,800),mid=(800,2000),harsh=(2000,5000),air=(5000,20000)).items()})
h=np.sqrt(S.sosfiltfilt(S.butter(3,[2000,5000],'bp',fs=SR,output='sos'),x)**2)
