import sys,subprocess,numpy as np,json
f=sys.argv[1]; sr=16000
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2)
m=a.mean(1); n=len(m)//sr; print('secs',n)
r=np.sqrt((m[:n*sr].reshape(n,sr)**2).mean(1)); db=20*np.log10(r+1e-9); pk=np.abs(m[:n*sr].reshape(n,sr)).max(1)
S=np.abs(np.fft.rfft(m[:n*sr].reshape(n,sr)*np.hanning(sr),axis=1)); fr=np.fft.rfftfreq(sr,1/sr); c=(S*fr).sum(1)/(S.sum(1)+1e-9)
for i in range(0,n,int(sys.argv[2]) if len(sys.argv)>2 else 10):
    j=slice(i,i+10); print(f'{i:5d}s rms {db[j].mean():6.1f} max {db[j].max():6.1f} peak {pk[j].max():.3f} centroid {c[j].mean():5.0f}')
