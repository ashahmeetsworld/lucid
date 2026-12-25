from mender import *
# main, light shade, mid shade, deep shade, line  (old colours -> new, per person)
OLD={'mender':[[(246,220,196)],[(230,192,166),(220,174,148)],[(204,158,134),(208,160,136),(196,146,122)],[(122,74,58)]],
'ranger':[[(230,207,182)],[(217,188,162),(207,171,144)],[(180,138,114)],[]],
'striker':[[(220,190,152)],[(202,166,128)],[(178,140,106),(174,138,106),(190,152,116),(166,130,98)],[]]}
OLD['controller']=OLD['mender']
NEW={'mender':['f3cfa8','e0b088','cc936c','7a4836'],'ranger':['d9ab84','c79470','a87252','6a3f2c'],'striker':['d6ab74','c2935e','a4774a','5e4020'],'controller':['f9e2d4','efcdc4','dba8a2','80505a']}
hx=lambda h:tuple(int(h[i:i+2],16) for i in(0,2,4))
def base(z):return (half('mender') if z=='mender' else who(z)[0]).convert('RGBA')
def skin(z):
    i=base(z);p=i.load()
    m={c:hx(NEW[z][n]) for n,l in enumerate(OLD[z]) for c in l}
    for y in range(i.height):
        for x in range(i.width):
            q=p[x,y]
            if q[3] and q[:3] in m:p[x,y]=m[q[:3]]+(q[3],)
    return i
if __name__=='__main__':
    M=['mender','ranger','striker','controller'];N=['Mender','Ranger','Hustler','Witch'];WHY=['warm peach','weathered, out in all weather','golden, city lights','palest, a bit rosy']
    W=1560;h=232;o=Image.new('RGBA',(W,1010+5*h+20),BG);d=ImageDraw.Draw(o)
    d.text((60,36),'Skin tones for the middle four',font=ft(48,'Bold'),fill=INK);d.text((62,96),'v1.8 draft',font=ft(26),fill=MUT)
    for r,f in enumerate((base,skin)):
        by=430+r*390;d.text((44,by-150),('before','new')[r],font=ft(28,'Bold'),fill=INK if r else MUT)
        for n,z in enumerate(M):
            cx=320+n*330;shadow(d,cx,by-5,17,9);u=up(f(z),9);o.alpha_composite(u,(cx-(u.width//2+OFF[z]*9),by-u.height))
            if r:d.text((cx,by+18),N[n],font=ft(28,'Bold'),fill=INK,anchor='ma');d.text((cx,by+54),WHY[n],font=ft(21),fill=MUT,anchor='ma')
    d.text((60,935),'Everyone together, with your five boys',font=ft(36,'Bold'),fill=INK)
    for r,b_ in enumerate((2,3,5,6,8)):
        y=1010+r*h;by=y+206
        if r%2==0:d.rectangle((0,y,W,y+h),fill=(224,215,193))
        d.text((44,by-120),str(b_),font=ft(52,'Bold'),fill=INK)
        for n,z in enumerate(['breaker',b_-1]+M+['trickster']):
            cx=190+n*200;i,c=(skin(z),None) if z in M else who(z);shadow(d,cx,by-3,17,5);u=up(i,5)
            o.alpha_composite(u,(cx-(c*5 if c else u.width//2+OFF[z]*5),by-u.height))
    o.convert('RGB').save('skin-tones-v1.8.png')
