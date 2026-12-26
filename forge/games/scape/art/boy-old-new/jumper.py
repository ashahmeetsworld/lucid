# The slung jumper drawn so it reads as a JUMPER: sleeves for the strap, a knot on his chest, ribbed cuffs hanging loose.
from sling import make,S1
# A: knot on his chest, two sleeves hang from it with pale cuffs, one longer; the ribbed hem shows at his hip
J1=make({16:'   jhhij',17:'   jhhiij',18:'     jhhiij',19:'      jhhiiij',20:'     jiijjiljj  l',21:'     jil jhhhj  lh',22:'    jhhh  jjj   jj',23:'     jjj'})
# B: sleeves split wider so more tee shows
J2=make({16:'   jhhij',17:'   jhhiij',18:'     jhhiij',19:'     jihhiij',20:'     jil jiiij  l',21:'     jil  jilj  lh',22:'    jhhh jhhhj  jj',23:'     jjj  jjj'})
# C: even sleeves
J3=make({16:'   jhhij',17:'   jhhiij',18:'     jhhiij',19:'      jhhiiij',20:'     jiijjiiij  l',21:'     jil jilj   lh',22:'     hhh hhhj   jj',23:'     jjj jjj'})
# the same drawing with the deep shades carried round to the front, for number 5
J2R=make({16:'   jhilj',17:'   jhillj',18:'     jhilmj',19:'     jlhillj',20:'     jlm jilmj  l',21:'     jlm  jlmj  mh',22:'    jhhi jhhij  jj',23:'     jjj  jjj'})
boy=J2
if __name__=='__main__':
    from PIL import Image
    PU=['1e1930','2f284b','3f3562','4f4378','8070aa'];CR=['3a1018','741d2a','9c2c33','c2423d','e57b66'];JM=['12262a','183d44','1d4e58','24606c','6a8e8d']
    hx=lambda s:tuple(int(s[k:k+2],16) for k in(0,2,4))
    o=Image.new('RGB',(1600,1160),(224,215,193))
    for n,i in enumerate((S1,J1,J2,J3)):
        for r,R in enumerate((JM,CR)):
            m={hx(a):hx(b) for a,b in zip(JM,R)};z=i.copy()
            z.putdata([m.get(p[:3],p[:3])+(p[3],) if p[3] else p for p in z.getdata()])
            u=z.resize((380,540),0);o.paste(u,(10+n*400,10+r*575),u)
    o.save('/tmp/bp/t.png')
