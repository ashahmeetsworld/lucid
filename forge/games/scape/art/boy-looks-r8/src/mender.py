from place import *
def half(n,k=.5):
    i=Image.blend(crew(n).convert('RGBA'),lift(n).convert('RGBA'),k);return i.crop(i.getbbox())
W=1560;h=232;o=Image.new('RGBA',(W,640+5*h+20),BG);d=ImageDraw.Draw(o)
d.text((60,36),'The Mender, halfway',font=ft(48,'Bold'),fill=INK);d.text((62,96),'v1.7 draft',font=ft(26),fill=MUT)
for n,(k,t) in enumerate([(0,'before'),(.5,'halfway (new)'),(1,'the yellow one')]):
    cx=330+n*450;by=480;shadow(d,cx,by-5,17,10);u=up(half('mender',k),10);o.alpha_composite(u,(cx-u.width//2+10,by-u.height));d.text((cx,by+20),t,font=ft(28,'Bold'),fill=INK if n==1 else MUT,anchor='ma')
d.text((60,575),'Your shortlist, with the halfway Mender',font=ft(36,'Bold'),fill=INK)
for r,b_ in enumerate((2,3,5,6,8)):
    y=640+r*h;by=y+206
    if r%2==0:d.rectangle((0,y,W,y+h),fill=(224,215,193))
    d.text((44,by-120),str(b_),font=ft(52,'Bold'),fill=INK)
    for n,z in enumerate(['breaker',b_-1,'mender','ranger','striker','controller','trickster']):
        cx=190+n*200;i,c=(half('mender'),None) if z=='mender' else who(z);shadow(d,cx,by-3,17,5);u=up(i,5)
        o.alpha_composite(u,(cx-(c*5 if c else u.width//2+OFF[z]*5),by-u.height))
o.convert('RGB').save('mender-halfway-v1.7.png')
