import sys,numpy as np
from PIL import Image
for v in 'ABC':
    im=Image.open(f'/tmp/w/out/raw-{v}.png').convert('RGB').resize((320,180),Image.BOX)
    a=np.asarray(im,float)
    a+=np.random.default_rng(1).normal(0,3,a.shape[:2]+(1,))
    im=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).quantize(40,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.FLOYDSTEINBERG).convert('RGB')
    im.save(f'/tmp/w/out/v3-{v}-native.png'); im.resize((1280,720),Image.NEAREST).save(f'/tmp/w/out/v3-{v}-x4.png')
