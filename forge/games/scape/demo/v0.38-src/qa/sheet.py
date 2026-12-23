import sys
from PIL import Image
fs=sys.argv[2:]; o=Image.new('RGB',(1600,450*((len(fs)+1)//2)))
for i,f in enumerate(fs): o.paste(Image.open(f'/tmp/r3/shots/{f}').convert('RGB').resize((800,450)),((i%2)*800,(i//2)*450))
o.save('/tmp/r3/shots/'+sys.argv[1],quality=85)
