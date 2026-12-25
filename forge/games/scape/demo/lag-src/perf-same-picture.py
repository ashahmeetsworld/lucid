import sys,glob,re
from PIL import Image,ImageChops
a,b=sys.argv[1:3]
for f in sorted(glob.glob(f'/tmp/w/p_{a}_*.png')):
  g=f.replace(f'p_{a}_',f'p_{b}_');A=Image.open(f).convert('RGB');B=Image.open(g).convert('RGB')
  if A.size!=B.size:print(f,'SIZE',A.size,B.size);continue
  d=ImageChops.difference(A,B);h=d.convert('L').histogram();print(f.split('_',2)[2],'max',max(e[1] for e in d.getextrema()),'px>3:',sum(h[4:]),'px>12:',sum(h[13:]),d.getbbox())
