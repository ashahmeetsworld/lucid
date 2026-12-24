import sys,glob; from PIL import Image
for k in sys.argv[1:]:
    F=sorted(glob.glob(f'/tmp/r8/shots/{k}*.png')); F=F[::max(1,(len(F)+11)//12)][:12]; r=(len(F)+2)//3; c=Image.new('RGB',(1920,360*r))
    for i,f in enumerate(F): c.paste(Image.open(f).convert('RGB').resize((640,360)),(i%3*640,i//3*360))
    c.save(f'/tmp/r8/m_{k}.png'); print(k,len(F))
