import sys
from PIL import Image,ImageDraw
d,o,cols=sys.argv[1],sys.argv[2],int(sys.argv[3]);ids=[int(x) for x in sys.argv[4:]];w,h=426,240
s=Image.new('RGB',(w*cols,h*((len(ids)+cols-1)//cols)))
for i,n in enumerate(ids):
  im=Image.open(f'{d}/f/{n:04d}.jpg').resize((w,h));ImageDraw.Draw(im).text((6,h-16),str(n),fill='white');s.paste(im,(i%cols*w,i//cols*h))
s.save(o,quality=85)
