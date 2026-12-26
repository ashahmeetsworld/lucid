# The slung jumper, slimmer: thin strap, short sleeves off a small knot, most of the tee showing.
from sling import make
# A: two short sleeves, small knot
A=make({16:'    hij',17:'    jhij',18:'     jhij',19:'      jhhij',20:'      il jiij',21:'      hh  jilj l',22:'      jj   jj  j'})
# B: two sleeves side by side off the knot, longer
B=make({16:'    hij',17:'    jhij',18:'     jhij',19:'      jhhij',20:'      iljiiij',21:'      il iljjj l',22:'      hh hh    j',23:'      jj jj'})
# C: one sleeve
C=make({16:'    hij',17:'    jhij',18:'     jhij',19:'      jhhij',20:'      jiljiij',21:'       il jjij l',22:'       hh      j',23:'       jj'})
# D, picked: between the plain strap and the clunky one. Knot low, two small sleeves at his hip
D=make({16:'    hij',17:'    jhij',18:'     jhij',19:'      jhij',20:'       jhhij    l',21:'       iljiij   j',22:'       hh hhj',23:'       jj jj'})
# the same for number 5, its crimson running down the underside
DR=make({16:'    hij',17:'    mhlj',18:'     mhlj',19:'      mhlj',20:'       mhilj    l',21:'       lmjilm   m',22:'       hh hhm',23:'       jj jj'})
boy=D
if __name__=='__main__':
    from PIL import Image
    MIX=['4a1220','8e2232','c04a3a','e0734f','ffb891'];JM=['12262a','183d44','1d4e58','24606c','6a8e8d']
    hx=lambda s:tuple(int(s[k:k+2],16) for k in(0,2,4))
    o=Image.new('RGB',(1600,1160),(224,215,193))
    for n,i in enumerate((A,B,D,DR)):
        for r,R in enumerate((JM,MIX)):
            m={hx(a):hx(b) for a,b in zip(JM,R)};z=i.copy()
            z.putdata([m.get(p[:3],p[:3])+(p[3],) if p[3] else p for p in z.getdata()])
            u=z.resize((380,540),0);o.paste(u,(10+n*400,10+r*575),u)
    o.save('/tmp/bp/t.png')
