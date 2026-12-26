import re,base64,io,json
from PIL import Image
def dec(b):return Image.open(io.BytesIO(base64.b64decode(b+b'='*(-len(b)%4)))).convert('RGBA')
main=open('src/main.js','rb').read()
meta={}
for k in (b'hero',b'heroPunch',b'heroMoves'):
    i=main.find(b'"%s": {'%k);j=main.find(b'}',i);t=main[i+len(k)+4:j+1];d=json.loads(t)
    meta[k.decode()]={a:v for a,v in d.items() if not isinstance(v,str)};
    for a,v in d.items():
        if isinstance(v,str) and v.startswith('data'):im=dec(v.split(',')[1].encode());im.save(f'img/{k.decode()}-{a}.png');print(k,a,im.size)
    print(meta[k.decode()],i)
m=re.search(rb'kneelboy:"([^"]+)"',main);im=dec(m[1]);im.save('img/kneelboy.png');print('kneel',im.size)
for n in('dngSrc','heaSrc','smlSrc'):
    t=open(f'src/{n}.html','rb').read();m=re.search(rb'"hero": "data:image/png;base64,([^"]+)"',t);im=dec(m[1]);im.save(f'img/{n}.png');print(n,im.size)
t=open('src/cityA2Src.html','rb').read();m=re.search(rb'"boy":"data:image/webp;base64,([^"]+)"',t);im=dec(m[1]);im.save('img/city.png');print('city',im.size)
import hashlib
for n in('dngSrc','heaSrc','smlSrc'):print(n,hashlib.md5(Image.open(f'img/{n}.png').tobytes()).hexdigest())
def sh(l,out,k):
    ims=[Image.open(f'img/{x}.png') for x in l];W=sum(i.width*k+10 for i in ims);H=max(i.height for i in ims)*k
    o=Image.new('RGBA',(W,H),(110,130,110,255));x=0
    for i in ims:o.alpha_composite(i.resize((i.width*k,i.height*k),0),(x,0));x+=i.width*k+10
    o.save(out)
sh(['hero-day','heroPunch-day','heroMoves-day'],'v1.png',3);sh(['kneelboy','city'],'v2.png',4)
