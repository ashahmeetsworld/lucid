import sys,glob
from PIL import Image
out,c=sys.argv[1],int(sys.argv[2]); fs=[]
for q in sys.argv[3:]: fs+=sorted(glob.glob(f'/tmp/r7/shots/{q}.png'))
w=1920//c if c>2 else 960; ims=[Image.open(f).convert('RGB').resize((w,w*9//16),Image.LANCZOS if c>2 else 0) for f in fs]; h=w*9//16
o=Image.new('RGB',(w*c,h*-(-len(ims)//c)))
for k,i in enumerate(ims): o.paste(i,((k%c)*w,k//c*h))
o.save(f'/tmp/r7/{out}.jpg',quality=88); print([f.split('/')[-1][:-4] for f in fs])
