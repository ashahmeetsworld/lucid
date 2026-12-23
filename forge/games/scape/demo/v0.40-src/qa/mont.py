import sys
from PIL import Image
out,cols,*n=sys.argv[1:]; cols=int(cols); I=[Image.open(f'/tmp/r5/shots/{q}.png').convert('RGB') for q in n]; w,h=I[0].size; s=.7 if cols>2 else 1; w2,h2=int(w*s),int(h*s)
M=Image.new('RGB',(w2*cols,h2*((len(I)+cols-1)//cols)))
for i,q in enumerate(I): M.paste(q.resize((w2,h2)),(i%cols*w2,i//cols*h2))
M.save(f'/tmp/r5/shots/{out}.jpg',quality=88)
