# The jumper slung crossways, like the old boy's satchel strap: over one shoulder, across his chest, the bulk on his back.
from hand import boy as _b
P={'a':'59564e','b':'f8edd6','c':'f6ecd6','d':'c9c1af','e':'9a9486','f':'643421','g':'e8bd92','h':'6a8e8d','i':'24606c','j':'12262a','k':'c08860','l':'1d4e58','m':'183d44','n':'35456a','o':'2b3856','p':'222c43','q':'181d2a','r':'d8603a','s':'b14e2f'}
BASE={16:'...abbcdddddeea....',17:'..ababccccddeaea...',18:'..acabccccddeaaa...',19:'..fgabccccddeakf...',20:'..fgabccccddeakf...',21:'..fgaaaaaaaaaakf...',22:'..fgqnopqqnopqkf...',23:'..ffqnopqqnopqff...',24:'....qrspqqrspq.....'}
def make(over):
    i=_b.copy()
    for y in range(16,25):
        r=list(BASE[y]);o=over.get(y,'')
        for x,c in enumerate(o):
            if c not in ' ':r[x]=c
        for x,c in enumerate(r):i.putpixel((x,y),(0,0,0,0) if c=='.' else tuple(int(P[c][k:k+2],16) for k in(0,2,4))+(255,))
    return i
# plain strap
S1=make({16:'    hij',17:'    jhiij',18:'     jhiij',19:'       jhiij',20:'        jjiilj  l',21:'          jilj  lj',22:'           jj   jj'})
# strap with a knot on his chest and one loose end
S2=make({16:'    hij',17:'    jhiij',18:'     jhhij',19:'      jhiijij',20:'       jijjiij  l',21:'       jlj jlj  lj',22:'        j   j   jj'})
# wider, soft like cloth
S3=make({16:'    hiij',17:'    hhiiij',18:'    jjhiiij',19:'      jjhiiij',20:'        jjiiil  lj',21:'          jjil  llj',22:'            jj  jj'})
boy=S1
if __name__=='__main__':
    from PIL import Image
    o=Image.new('RGB',(1600,560),(224,215,193))
    for n,i in enumerate((_b,S1,S2,S3)):
        u=i.resize((380,540),0);o.paste(u,(10+n*400,10),u)
    o.save('/tmp/bp/t.png')
