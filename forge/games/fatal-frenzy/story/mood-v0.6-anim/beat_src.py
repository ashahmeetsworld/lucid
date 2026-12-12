import numpy as np
from PIL import Image
N=90; W,H=1536,864
rng=np.random.default_rng(3)
beat=46
def env(f,at,dur):  # decay envelope after a hit
    d=(f-at)%N
    return max(0.0,1-d/dur) if d<dur else 0.0
frames=[]
for f in range(N):
    im=np.asarray(Image.open(f'/tmp/w/out/SRC_{f:03d}.png').convert('RGB')).copy()
    # zoom 4% so shake never shows the edge
    big=np.asarray(Image.fromarray(im).resize((int(W*1.04)//4*4,int(H*1.04)//4*4),Image.NEAREST))
    e=env(f,beat,10)
    small=0.35*env(f,18,4)+0.35*env(f,72,4)
    sh=e**1.5*24+small*4
    dx=int(round(rng.uniform(-1,1)*sh/4))*4; dy=int(round(rng.uniform(-1,1)*sh/4))*4
    ox=(big.shape[1]-W)//2+dx; oy=(big.shape[0]-H)//2+dy
    fr=big[oy:oy+H,ox:ox+W].astype(np.int16)
    # rgb split: red left, blue right, in pixel steps
    sp=int(round((e*20+small*12)/4))*4
    if sp:
        r=np.roll(fr[:,:,0],-sp,axis=1); b=np.roll(fr[:,:,2],sp,axis=1)
        fr=np.stack([r,fr[:,:,1],b],-1)
    # one-beat invert
    if f==beat:
        lum=(fr[:,:,0]*0.3+fr[:,:,1]*0.59+fr[:,:,2]*0.11)
        fr=np.clip(fr+(255-2*lum)[:,:,None],0,255)  # invert brightness, keep the blue hue
    # brief brightness kick right after the beat
    if 0<(f-beat)<4: fr=np.clip(fr*(1+0.25*e),0,255)
    frames.append(Image.fromarray(fr.astype(np.uint8)))
for i,fr in enumerate(frames): fr.save(f'/tmp/w/out/f4_{i:03d}.png')
frames[beat].resize((768,432)).save('/tmp/w/out/beat-inv.png'); frames[beat+2].resize((768,432)).save('/tmp/w/out/beat-split.png')
small=[fr.resize((768,432),Image.NEAREST).convert('P',palette=Image.ADAPTIVE,colors=255) for fr in frames]
small[0].save('/tmp/w/out/abyss-beat.gif',save_all=True,append_images=small[1:],duration=83,loop=0)
