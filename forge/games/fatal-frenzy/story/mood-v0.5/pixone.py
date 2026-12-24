import numpy as np
from PIL import Image
PAL="05060d 0a0d1c 111832 1a2348 26306a 3a4a8f 5a6bc0 9fb2ff 062126 0b3a40 12606a 1c8f99 2cc6cf 6ff3f5 c9fffd ffffff 3a2410 8a5418 e0962e ffd27a ff3fa8 b04cff ffe75a ff3040 0c0d12 16181f 23262f 343846 0d1a2a 15304a 1f4a66"
pal=np.array([[int(h[i:i+2],16) for i in (0,2,4)] for h in PAL.split()],float)
im=np.asarray(Image.open('/tmp/w/out/one-raw.png').convert('RGB').resize((384,216),Image.BOX),float)
B=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16-0.5
h,w,_=im.shape;yy,xx=np.mgrid[0:h,0:w]
a=im+B[yy%4,xx%4][:,:,None]*18
d=((a[:,:,None,:]-pal[None,None])**2).sum(-1)
out=pal[d.argmin(-1)].astype(np.uint8)
Image.fromarray(out).save('/tmp/w/out/one-native.png')
Image.fromarray(out).resize((1536,864),Image.NEAREST).save('/tmp/w/out/one-x4.png')
