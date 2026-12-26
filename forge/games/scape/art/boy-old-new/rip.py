from PIL import Image
import string
D=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/src-pictures/'
def rip(f,box,K):
    S=Image.open(D+f).convert('RGB');best=None
    bg=S.getpixel((box[0],box[1]))
    for ox in range(K):
        for oy in range(K):
            n=(box[2]-box[0])//K;m=(box[3]-box[1])//K
            a=S.crop((box[0]+ox,box[1]+oy,box[0]+ox+n*K,box[1]+oy+m*K));s=a.resize((n,m),0)
            e=sum(p!=q for p,q in zip(a.tobytes(),s.resize(a.size,0).tobytes()))
            if best is None or e<best[0]:best=(e,s)
    s=best[1].convert('RGBA');p=s.load()
    for y in range(s.height):
        for x in range(s.width):
            c=p[x,y][:3]
            if sum(abs(a-b) for a,b in zip(c,bg))<9 or (abs(c[0]-205)<4 and abs(c[1]-194)<5 and abs(c[2]-170)<6):p[x,y]=(0,0,0,0)
    s=s.crop(s.getbbox());return best[0],s
if __name__=='__main__':
    for f,box in(('three-plain-v1.1.png',(130,215,440,650)),('six-more-v1.2.png',(130,205,440,640))):
        for K in(10,12,14):
            e,s=rip(f,box,K);print(f,K,e,s.size)
            if K==14:
                m={}
                for y in range(16,s.height):
                    print('%2d'%y,''.join('.' if s.getpixel((x,y))[3]==0 else m.setdefault('%02x%02x%02x'%s.getpixel((x,y))[:3],string.ascii_letters[len(m)]) for x in range(s.width)))
                print(m)
