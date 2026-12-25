import sys,numpy as np,soundfile as sf
from PIL import Image,ImageDraw
rows=sys.argv[2:];parts=['s1','s2','s3','tell','heavy','q','much'];W,H=230,100
im=Image.new('L',(W*7+60,H*len(rows)),0);d=ImageDraw.Draw(im)
for r,v in enumerate(rows):
  d.text((2,r*H+40),v,fill=255)
  for c,p in enumerate(parts):
    y,sr=sf.read(f'out/{v}_{p}.wav');m=y.mean(1);n=2048;h=int(3.4*sr/W);m=np.pad(m,(n//2,n))
    F=np.array([np.abs(np.fft.rfft(m[i:i+n]*np.hanning(n))) for i in range(0,len(m)-n,h)][:W]).T
    fr=np.geomspace(50,12000,H)[::-1];A=F[(fr*n/sr).astype(int)];A=np.clip((20*np.log10(A+1e-6)+45)/75*255,0,255).astype(np.uint8)
    im.paste(Image.fromarray(A),(60+c*W,r*H));d.line((60+c*W,r*H,60+c*W,r*H+H),fill=90)
im.save(sys.argv[1])
