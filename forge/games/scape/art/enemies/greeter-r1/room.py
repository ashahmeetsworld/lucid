"""The real Smell room at one square = one square, party and greeter in it. usage: room.py <room picture> <locked boy> <pose> <out>"""
import sys
from PIL import Image
import greeter as g
def room(src,boyp,pose,pal=g.GREEN,at=(126,55)):
    r=Image.open(src).convert('RGB').resize((256,144),0);n=r.load()
    for y in range(84,113):                       # lift the old boy out, close the floor over him
        for x in range(117,140):
            t=(x-117)/22; n[x,y]=n[115 if y<103 else 142,y] if (x+y)%2==0 and t<.5 and y<103 else n[141,y]
    r=r.convert('RGBA');boy=Image.open(boyp).convert('RGBA');boy=boy.crop(boy.getbbox())
    q=r.load();cx=at[0]+(84 if pose is g.bow else 54);cy=at[1]+68
    for y in range(cy-5,cy+6):                    # a flat floor shadow, the same as the party's
        for x in range(cx-24,cx+25):
            if ((x-cx)/24)**2+((y-cy)/5.5)**2<=1 and 0<=x<256 and 0<=y<144 and q[x,y][0]<90: q[x,y]=tuple(int(v*.55) for v in q[x,y][:3])+(255,)
    r.alpha_composite(boy,(119,88));m=pose().img(pal);r.alpha_composite(m,at);return r.convert('RGB')
if __name__=='__main__':
    p=sys.argv[3];room(sys.argv[1],sys.argv[2],getattr(g,p),g.BLUE if p=='beaten' else g.GREEN,(126,55)).crop((0,0,256,140)).resize((1536,840),0).save(sys.argv[4])
