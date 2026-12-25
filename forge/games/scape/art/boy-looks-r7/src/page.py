import sys,os;sys.path[:0]=['/tmp/boy/r7','/tmp/boy','/tmp/boy/r5','/tmp/boy/r4'];os.chdir('/tmp/boy')
from boards import *
import coat
import numpy as np
os.chdir('/tmp/boy/r7')
P='/mnt/project-files/scape/';OL=P+'art/outlands-v3/shots/';H=P+'build/act2-havens/'
def nat(f,k):
    i=Image.open(f).convert('RGBA');return i.resize((round(i.width/k),round(i.height/k)),0)
N=(.50,.53,.82);D=(.62,.62,.92)
# scene, scale, feet, tint
SC={'ranch':(OL+'ranch-11.png',3,(312,215),None),'ranchn':(OL+'ranch-22.png',3,(312,215),N),'cliffn':(OL+'cliffs-22.png',3,(212,146),D),'stones':(OL+'stones-11.png',3,(212,150),None),
 'city':(H+'shots-city/3-avenue.png',4,(318,200),(.86,.84,1)),'market':(H+'shots-city/4-market.png',4,(250,205),(.92,.86,.95)),'heart':(H+'shots-heart/2-hill-lane.png',4,(318,270),None),'throat':(H+'shots-throat/2-ledge.png',4,(315,264),(.97,.92,.9))}
im_={k:nat(v[0],v[1]) for k,v in SC.items()}
def tint(i,t):
    if not t:return i
    a=np.array(i).astype(float)
    for c in range(3):a[...,c]*=t[c]
    return Image.fromarray(a.astype('uint8'),'RGBA')
def place(k,s,w,h,dy=0):
    x,y=SC[k][2];b=im_[k].copy()
    sd=Image.new('RGBA',b.size);ImageDraw.Draw(sd).ellipse((x-10,y-3,x+9,y+2),fill=(10,10,20,90));b.alpha_composite(sd)
    s=tint(s,SC[k][3]);b.alpha_composite(s,(x-s.width//2,y-s.height+1))
    x0=min(max(0,x-w//2),b.width-w);y0=min(max(0,y-h//2-12+dy),b.height-h);return b.crop((x0,y0,x0+w,y0+h))
def contrast(k,c,a):
    x,y=SC[k][2];bg=np.array(im_[k].convert('RGB'))[max(0,y-40):y+14,x-34:x+34].reshape(-1,3)
    m=np.array(tint(trim(coat.draw(a,'front',c).img()),SC[k][3]));m=m[m.shape[0]//2:];p=m[m[...,3]>0][:,:3]
    L=lab
    A,B=L(p.astype(float)),L(bg.astype(float));A=A[A[:,0]>np.percentile(A[:,0],45)]
    return float(np.mean(np.linalg.norm(A[:,None]-B[None,::4],axis=2)))
def lab(q):
    q=q/255.;q=np.where(q>.04045,((q+.055)/1.055)**2.4,q/12.92)
    x=q@np.array([[.4124,.2126,.0193],[.3576,.7152,.1192],[.1805,.0722,.9505]])/np.array([.9505,1,1.089])
    f=np.where(x>.008856,np.cbrt(x),7.787*x+16/116);return np.stack([116*f[:,1]-16,500*(f[:,0]-f[:,1]),200*(f[:,1]-f[:,2])],1)
SETS=[('Gold, blue, red',('saffron','indigo','madder')),('Off-white, blue, red',('bone','indigo','madder')),('Rust, blue, gold',('madder','indigo','saffron')),('Mint, cream, blue',('mint','blue','cream'))]
TS=[('ranch',10),('ranchn',10),('cliffn',10),('city',15),('heart',15),('throat',20)]
if __name__=='__main__':
    for n,c in SETS:
        v=[contrast(k,c,a) for k,a in TS];print(n,[round(q) for q in v],'worst',round(min(v)),'avg',round(sum(v)/6))
    W=1900;o=Image.new('RGBA',(W,2300),BG);d=ImageDraw.Draw(o)
    d.text((60,44),'One coat. It never grows. He does.',font=ft(54,'Bold'),fill=INK);d.text((62,114),'Draft v0.9. Nana made it, the way her people always made them. To him it is just his coat.',font=ft(29),fill=MUT)
    T=[(10,'Too big for him','Sleeves over his hands, hem at his shoes.','Not a lost kid. Just a small one.'),(15,'Hidden underneath','It is too small now. He wears a city jacket','over it, and keeps it on underneath.'),(20,'Made into his own','New cloth sewn on under the old.','You can see where the boy stopped.')]
    for i,(a,t,s1,s2) in enumerate(T):
        cx=310+i*620;by=720;shadow(d,cx,by-4,19,12);put(o,trim(coat.draw(a).img()),cx,by,12)
        for v,dx in(('side',228),('back',228)):
            q=trim(coat.draw(a,v).img());put(o,q,cx+dx,by-(0 if v=='back' else 210),4)
        d.text((cx,by+34),f'{a}. {t}',font=ft(38,'Bold'),fill=INK,anchor='ma')
        d.text((cx,by+88),s1,font=ft(27),fill=MUT,anchor='ma');d.text((cx,by+124),s2,font=ft(27),fill=MUT,anchor='ma')
    y=920
    for i,(k,a) in enumerate((('ranch',10),('city',15),('heart',20))):
        c=up(place(k,trim(coat.draw(a).img()),145,100),4);o.paste(c,(60+i*600,y))
    d.text((60,y+440),'Colour test on real places in the game',font=ft(42,'Bold'),fill=INK)
    for i,(n,c) in enumerate(SETS):
        x=60+i*452;d.text((x,y+510),n,font=ft(28,'SemiBold'),fill=INK)
        for j,(k,a) in enumerate(TS):
            q=up(place(k,trim(coat.draw(a,'front',c).img()),35,50),4);o.paste(q,(x+j%3*142,y+556+j//3*204))
    o.crop((0,0,W,y+990)).convert('RGB').save('one-coat-v0.9.png')
