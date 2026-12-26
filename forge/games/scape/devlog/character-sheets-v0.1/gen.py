"""the characters half: finding the boy, his jumper, his colours, the party"""
from layout import *
import glob
S='src/'
T=sorted(glob.glob(S+'tries/*.png'));T=T+[S+'him-10.png']
grid=''.join(row([spr(f,4,f.endswith('him-10.png')) for f in T[r*12:r*12+12]],between=True,width=1700) for r in range(6))
def cut(sheet,cw,ch,cells,name):
    """lift frames off a game sheet onto one transparent strip per row"""
    im=Image.open(S+sheet).convert('RGBA');o=Image.new('RGBA',(cw*len(cells[0]),ch*len(cells)))
    for r,c in enumerate(cells):
        for x,(q,d) in enumerate(c):o.paste(im.crop((q*cw,d*ch,q*cw+cw,d*ch+ch)),(x*cw,r*ch))
    o=o.crop((0,o.getbbox()[1],o.width,o.getbbox()[3]));o.save(S+name);return S+name
wk=cut('walk10.png',26,31,[[(f,d) for d in(0,5,3,7,1,6,2,4)] for f in(0,2,3,5)],'walk-strip.png')
pu=Image.open(S+'punch10.png').convert('RGBA');mo=Image.open(S+'moves10.png').convert('RGBA');fo=Image.new('RGBA',(44*9,42*4))
for r,d in enumerate((0,3,1,2)):
    for x,(im,w,h,ox,oy,q) in enumerate([(pu,38,38,19,34,q) for q in(0,1,2,4,5)]+[(mo,44,42,22,35,q) for q in(0,2,3,5)]):fo.paste(im.crop((q*w,d*h,q*w+w,d*h+h)),(x*44+22-ox,r*42+35-oy))
fo=fo.crop(fo.getbbox());fo.save(S+'fight-strip.png')
col=[f'{S}c{n:02d}-15.png' for n in(0,1,2,3,4,5,6,8,9,10,7,11,12,13,14,15,16,17)]
C_=[('him-20',('24606c','e2d6bc')),('p-ranger',('628444','9a4430')),('p-controller',('672230','2a3456')),('p-striker',('2a4ab0','f4cc50')),('p-mender',('e4c97b','8ab08a')),('p-breaker',('b02a3a','3a7a66')),('p-trickster-new',('4f4378','e070a8'))]
party=[f'<div>{spr(S+f+".png",8)}<div class="sw">'+''.join(f'<i style="background:#{c}"></i>' for c in q)+'</div></div>' for f,q in C_]
three=[spr(f'{S}him-{a}.png',18) for a in(10,15,20)]
P=[cover(S+'cover.png',11,'Finding the boy.',50,20),
 page('Seventy-two boys.',f'<div style="height:26px"></div>{grid}',gap=6,glow=(1900,1000)),
 page('One jumper.',row(three,150),'Tied at ten. Worn at fifteen. A new one at twenty.'),
 page('The jumper, eighteen ways.',row([spr(f,7) for f in col[:9]],between=True,width=1680)+'<div style="height:30px"></div>'+row([spr(f,7,'c07' in f) for f in col[9:]],between=True,width=1680),glow=(1900,1000)),
 page('The last few pixels.',row([spr(f'{S}{n}-15.png',12,n=='him') for n in('plain','button','laces','tips','him')],70)),
 page('Everyone gets a colour.',row(party,24),glow=(1900,900)),
 page('Same coat, new purple.',row([spr(S+'p-trickster.png',18),spr(S+'p-trickster-new.png',18,True)],200)),
 page('How he walks.',spr(wk,6),glow=(1700,1000)),
 page('How he fights.',spr(S+'fight-strip.png',4),glow=(1900,1000)),
 bleed(S+'place-0.png',11,'',50,50),bleed(S+'place-1.png',11,'',50,100),bleed(S+'place-2.png',11,'',50,60),
 page('',row([spr(f'{S}him-{a}.png',20) for a in(10,15,20)],160)+'<div style="height:20px"></div><h1 style="font-size:120px">That\'s him.</h1>').replace('</body>',WM%f'right:{M}px;bottom:{M-30}px'+'</body>')]
save(P)
