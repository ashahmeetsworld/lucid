import numpy as np
from PIL import Image
for v in 'ABC':
    im=Image.open(f'/tmp/w/out/raw5-{v}.png').convert('RGB').resize((320,180),Image.BOX)
    im=im.quantize(96,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.FLOYDSTEINBERG).convert('RGB')
    im.save(f'/tmp/w/out/v5-{v}-native.png'); im.resize((1280,720),Image.NEAREST).save(f'/tmp/w/out/v5-{v}-x4.png')
ims=[Image.open(f'/tmp/w/out/v5-{v}-x4.png').resize((640,360),Image.NEAREST) for v in 'ABC']
c=Image.new('RGB',(640,1080));[c.paste(im,(0,i*360)) for i,im in enumerate(ims)];c.save('/tmp/w/out/check5.png')
