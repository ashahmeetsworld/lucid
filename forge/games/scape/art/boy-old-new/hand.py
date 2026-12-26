# The short sleeve with his hand back: his arm hangs in front, the sleeve comes out from behind it.
from sleeve import boy as _b
P={'i':'24606c','j':'12262a','l':'1d4e58','k':'c08860','f':'643421','q':'181d2a','m':'183d44'}
def put(i,R):
    i=i.copy()
    for y,x0,r in R:
        for n,c in enumerate(r):
            if c==' ':continue
            i.putpixel((x0+n,y),(0,0,0,0) if c=='.' else tuple(int(P[c][k:k+2],16) for k in(0,2,4))+(255,))
    return i
A=put(_b,[(21,13,'lkflj'),(22,13,'qkfjj'),(23,14,'ff')])
B=put(_b,[(20,13,'jkflj'),(21,13,'jkfilj'),(22,13,'qkfjjj'),(23,14,'ff')])
D=put(_b,[(20,13,'jkf'),(21,13,'jkfij'),(22,13,'qkflj'),(23,14,'ff')])
boy=D
if __name__=='__main__':
    from PIL import Image
    o=Image.new('RGB',(1600,560),(224,215,193))
    for n,i in enumerate((_b,A,B,D)):
        u=i.resize((380,540),0);o.paste(u,(10+n*400,10),u)
    o.save('/tmp/bp/t.png')
