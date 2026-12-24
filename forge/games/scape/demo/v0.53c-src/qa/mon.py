import sys,glob
from PIL import Image
d,o,c=sys.argv[1],sys.argv[2],int(sys.argv[3]) if len(sys.argv)>3 else 3
f=sorted(glob.glob(d+'/*.png'));w,h=(640,360) if c>2 else (960,540)
S=Image.new('RGB',(w*c,h*-(-len(f)//c)))
for i,a in enumerate(f):S.paste(Image.open(a).convert('RGB').resize((w,h)),(w*(i%c),h*(i//c)))
S.save(o,quality=88)
