from nine import *
os.chdir('/tmp/boy/r8')
def rang(k):return Image.blend(crew('ranger').convert('RGBA'),lift('ranger'),k)
W=1500;o=Image.new('RGBA',(W,1010),BG);d=ImageDraw.Draw(o)
d.text((60,42),'The party, one colour each',font=ft(48,'Bold'),fill=INK);d.text((62,104),'v1.5 draft. Ranger now halfway between his old green and the bright one.',font=ft(26),fill=MUT)
b3=cut(P[2][2]().img())
for n,z in enumerate(['breaker',None,'mender','ranger','striker','controller','trickster']):
    cx=150+n*202;by=460;shadow(d,cx,by-4,17,7)
    if z is None:pl(o,b3,cx,by,7)
    else:put(o,rang(.5) if z=='ranger' else lift(z) if z in('mender','controller') else crew(z),cx,by,7)
d.text((60,540),'The Ranger up close',font=ft(36,'Bold'),fill=INK)
for n,(k,t) in enumerate([(0,'before'),(.5,'halfway (new)'),(1,'the bright one')]):
    cx=320+n*430;by=920;shadow(d,cx,by-5,17,10);put(o,rang(k),cx,by,10);d.text((cx,by+20),t,font=ft(28,'Bold'),fill=INK if n==1 else MUT,anchor='ma')
o.convert('RGB').save('party-colours-v1.5.png')
