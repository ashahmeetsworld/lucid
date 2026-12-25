import sys,numpy as np,soundfile as sf
for p in sys.argv[1:]:
  y,sr=sf.read(p);m=y.mean(1) if y.ndim>1 else y;S=np.abs(np.fft.rfft(m))**2;f=np.fft.rfftfreq(len(m),1/sr)
  d=lambda a,b:10*np.log10(S[(f>=a)&(f<b)].sum()/S.sum()+1e-9);print(p.split('/')[-1][:-4].ljust(24),'lo %5.1f mid %5.1f pres(2-5k) %5.1f air(5-12k) %5.1f'%(d(20,200),d(200,2000),d(2000,5000),d(5000,12000)))
