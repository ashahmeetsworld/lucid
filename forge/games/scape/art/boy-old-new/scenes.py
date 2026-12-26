# Him with the party in real places. Act 1 places are the live build (v0.99.54); the havens are the Act 2 mock-ups.
# run: PYTHONPATH=/tmp/tn python3 -W ignore scenes.py
import os,sys
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from cloth import boy,SETS
from sheet import party
from ages import hx
D=os.path.dirname(os.path.abspath(__file__));HV='/mnt/project-files/scape/build/act2-havens/shots-'
P=[party(q) for q in range(6)];OFF=[2,-1,0,-1,-3,3]
m={hx(a):hx(b) for a,b in zip(['8070aa','4f4378','3f3562','2f284b','1e1930'],['4a7a84','1e4a54','1e3a43','182d35','111d23'])}
for x in range(P[5].width):
    for y in range(P[5].height):
        q=P[5].getpixel((x,y))
        if q[3] and q[:3] in m:P[5].putpixel((x,y),m[q[:3]]+(255,))
act1=lambda n:Image.open(D+'/scenes/%s-n.png'%n).convert('RGBA')
def hv(n):i=Image.open(HV+n+'.png').convert('RGBA');return i.resize((i.width//4,i.height//4),0)
# picture, crop, him, party (Ranger Witch Hustler Mender Breaker Trickster), light, lamps
R,Wi,Hu,Me,Br,Tr=range(6)
PL={'ranch':('Morning at the ranch',lambda:act1('ranch'),(100,85,300,195),(145,148),[(R,122,140),(Wi,200,143),(Hu,226,152),(Me,190,172),(Br,250,172),(Tr,274,152)],None,[]),
 'haven':('The first haven',lambda:act1('haven'),(150,75,350,185),(240,154),[(R,212,160),(Wi,184,152),(Hu,264,150),(Me,210,124),(Br,290,152),(Tr,320,156)],None,[]),
 'dusk':('The trailer, late afternoon',lambda:act1('dusk'),(140,70,340,190),(240,151),[(R,212,160),(Wi,264,164),(Hu,180,150),(Me,290,172),(Br,188,180),(Tr,320,166)],(1,.93,.86),[]),
 'night':('The trailer, at night',lambda:act1('night'),(140,70,340,190),(240,151),[(R,212,160),(Wi,264,164),(Hu,180,150),(Me,290,172),(Br,188,180),(Tr,320,166)],(.55,.55,.80),[(240,145,42)]),
 'fire':('Round the fire, up in the cliffs',lambda:act1('fire'),(90,25,290,145),(240,125),[(R,210,122),(Wi,216,92),(Hu,160,72),(Me,130,96),(Br,232,78),(Tr,180,122)],(.42,.42,.50),[(180,82,62),(240,118,34)]),
 'city':('In the city, in the rain',lambda:hv('city/3-avenue'),(236,100,396,210),(318,199),[(R,290,205),(Wi,344,203),(Hu,262,196),(Br,374,184),(Tr,376,206)],(.88,.86,1),[]),
 'house':('The Heart haven, great house',lambda:hv('heart/3-great-house'),(236,95,396,205),(318,198),[(R,290,196),(Wi,344,200),(Me,262,188),(Br,374,184),(Tr,374,203)],None,[]),
 'boards':('The Throat, notice boards',lambda:hv('throat/4-notice-boards'),(236,108,396,218),(314,194),[(R,288,204),(Wi,340,206),(Hu,284,170),(Br,368,206),(Me,344,170)],(1,.95,.88),[]),
 'terrace':('The Throat, the terrace',lambda:hv('throat/7-terrace-echo'),(222,150,382,260),(320,234),[(R,294,242),(Wi,304,206),(Me,268,228),(Br,274,198),(Tr,250,250)],None,[]),
 'fire2':('Round the fire, up in the cliffs',lambda:act1('fire'),(118,32,278,142),(240,125),[(R,208,124),(Wi,216,92),(Me,150,122),(Br,240,82),(Tr,180,122)],(.42,.42,.50),[(180,82,62),(240,118,34)])}
# the boy already standing in each picture, covered with the ground beside him
FIX={'city':((305,163,333,202),36),'house':((305,163,333,202),40),'boards':((301,159,329,199),36),'terrace':((306,199,335,239),-40)}
def lit(i,x,y,t,L):
    if not t:return i
    a=np.array(i).astype(float);k=np.array(t,float)
    f=max([max(0,1-((x-u)**2+((y-v)*1.3)**2)**.5/(r*2.1))**.7 for u,v,r in L]+[0]);k=k*(1-f)+np.array((1.02,.90,.72))*f
    a[...,:3]=np.clip(a[...,:3]*k,0,255);return Image.fromarray(a.astype('uint8'),'RGBA')
_bg={}
def scene(n,b,a):
    t,f,crop,(hx_,hy),pp,tint,L=PL[n]
    if n not in _bg:
        g=_bg[n]=f()
        if n not in FIX:return scene(n,b,a)
        (x0,y0,x1,y1),k=FIX[n];mk=Image.new('L',(x1-x0,y1-y0),0);ImageDraw.Draw(mk).rounded_rectangle((2,2,x1-x0-3,y1-y0-3),5,fill=255)
        g.paste(g.crop((x0+k,y0,x1+k,y1)),(x0,y0),mk)
    o=_bg[n].copy();c={15:9,17:9,20:8}[a]
    W=[(y,P[q],x-P[q].width//2-OFF[q],x) for q,x,y in pp]+[(hy,b,hx_-c,hx_)]
    for y,i,px,x in sorted(W,key=lambda z:z[0]):
        s=Image.new('RGBA',o.size);ImageDraw.Draw(s).ellipse((x-10,y-3,x+9,y+2),fill=(8,14,24,85));o.alpha_composite(s);o.alpha_composite(lit(i,x,y,tint,L),(px,y-i.height+1))
    return o.crop(crop)
if __name__=='__main__':
    ft=lambda z,b=0:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);INK=(46,34,44);MUT=(118,104,98)
    def page(places,cols,a,K,out,title):
        ims=[[scene(n,boy(f,k,a),a).convert('RGB') for _,f,k in cols] for n in places];G=30;w=ims[0][0].width*K
        H=150+sum(r[0].height*K+80 for r in ims);W=len(cols)*(w+G)+G;o=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(o)
        for n,(t,_,_) in enumerate(cols):d.text((G+n*(w+G),50),t,font=ft(50,1),fill=INK)
        y=150
        for n,r in zip(places,ims):
            for g,i in enumerate(r):o.paste(i.resize((i.width*K,i.height*K),0),(G+g*(w+G),y))
            d.text((G,y+r[0].height*K+14),PL[n][0],font=ft(34),fill=MUT);y+=r[0].height*K+80
        o.save(D+'/'+out);print(out,o.size)
    page(['ranch','haven','dusk','night','fire'],[('15, purple','3B','purple'),('15, red-orange','3B','red')],15,6,'scenes-15-v0.1.png','')
    C=[('%s  %s'%(s[0],s[1]),s[3],s[4]) for s in SETS]
    page(['city','house','fire2'],C,17,4,'scenes-17-v0.1.png','')
    page(['boards','terrace','fire2'],C,20,4,'scenes-20-v0.1.png','')
