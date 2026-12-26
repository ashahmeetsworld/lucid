# Old boy and new boy with the party around them. Real sprites only, all at one pixel size.
from PIL import Image, ImageDraw, ImageFont
import os, glob
H=os.path.dirname(os.path.abspath(__file__))
S=Image.open(H+'/../boy-looks-r11/swap-colours-v0.1.png').convert('RGB')
def party(q):  # row C: the approved colours, one sprite pixel = 8
    cx=330+400*(q+1); box=(cx-200,980,cx+200,1400); best=None
    c=S.crop(box); bg=S.getpixel((60,990))
    for ox in range(8):
        a=c.crop((ox,1,ox+392,1+416)); s=a.resize((49,52),Image.NEAREST)
        e=sum(x!=y for x,y in zip(a.tobytes(),s.resize((392,416),Image.NEAREST).tobytes()))
        if best is None or e<best[0]: best=(e,s)
    s=best[1].convert('RGBA'); p=s.load(); sh=(206,194,170)
    for y in range(52):
        for x in range(49):
            if p[x,y][:3]==bg or max(abs(a-b) for a,b in zip(p[x,y][:3],SH))<3: p[x,y]=(0,0,0,0)
    return s.crop(s.getbbox())
b=S.crop((1130,1330,1200,1346)); SH=S.getpixel((330,1349))
def small(f,k): i=Image.open(f).convert('RGBA'); return i.resize((i.width//k,i.height//k),Image.NEAREST)
old=small(H+'/old-boy.png',8); new=Image.open(H+'/../boy-looks-r11/teal-boy-15.png').convert('RGBA')
P=[party(q) for q in range(6)]
if __name__=='__main__':
    print(SH,[i.size for i in P],old.size,new.size)
    K=12; BG=(232,224,206); INK=(46,34,44); MUT=(118,104,98)
    f=lambda z,w: ImageFont.truetype(FB if w else FR,z)
    FB='/usr/share/fonts/opentype/inter/Inter-Bold.otf'; FR='/usr/share/fonts/opentype/inter/Inter-Regular.otf'
    L=[(P[0],'Ranger',0),(P[1],'Witch',0),(P[2],'Hustler',0),(old,'OLD',5),(new,'NEW',5),(P[3],'Mender',0),(P[4],'Breaker',0),(P[5],'Trickster',0)]
    gap=7; W=(sum(i.width for i,_,_ in L)+gap*7+2*10)*K; HH=760
    o=Image.new('RGBA',(W,HH),BG); d=ImageDraw.Draw(o); x=10*K
    for i,n,dn in L:
        b=510+dn*K; big=dn>0; w=i.width*K
        d.ellipse((x+w//2-9*K,b-2*K,x+w//2+9*K,b+K),fill=(206,196,174))
        o.alpha_composite(i.resize((w,i.height*K),Image.NEAREST),(x,b-i.height*K))
        d.text((x+w//2,630),n,font=f(54 if big else 36,big),fill=INK if big else MUT,anchor='mt')
        x+=w+gap*K
    o.convert('RGB').save(H+'/old-and-new-boy-with-the-party-v0.1.png'); print(o.size)
