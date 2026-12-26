# The pick, 26 Dec 9:03pm: 3 B. Purple with crimson collar and socks, baseball tee with the slanted seam at 20. Trickster in her teal coat.
# run: PYTHONPATH=/tmp/tn python3 -W ignore final.py
import importlib.util as U,sys,os
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D)
s=U.spec_from_file_location('ta',D+'/turn-ages.py');A=U.module_from_spec(s);s.loader.exec_module(A)
from PIL import Image,ImageDraw,ImageFont
from sheet import party
from ages import hx
ST=('3',A.CRIM);him=lambda a,d=0:A.cell(a,d,ST,True)
def tealcoat(i):
    m={hx(a):hx(b) for a,b in zip(['8070aa','4f4378','3f3562','2f284b','1e1930'],['4a7a84','1e4a54','1e3a43','182d35','111d23'])};i=i.copy();p=i.load()
    for y in range(i.height):
        for x in range(i.width):
            if p[x,y][3] and p[x,y][:3] in m:p[x,y]=m[p[x,y][:3]]+(255,)
    return i
if __name__=='__main__':
    ft=lambda z,b=0:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);AL=(222,212,188);SHD=(206,196,174);MUT=(118,104,98)
    P=[party(q) for q in range(6)];P[5]=tealcoat(P[5])
    o=Image.new('RGBA',(2640,1690),BG);d=ImageDraw.Draw(o);d.rectangle((0,980,2640,1690),fill=AL);K=17
    def put(o,d,i,cx,b,K,foot=None):
        d.ellipse((cx-9*K,b-2*K,cx+9*K,b+K),fill=SHD);f=foot if foot is not None else i.width//2
        o.alpha_composite(i.resize((i.width*K,i.height*K),0),(cx-f*K,b-i.height*K))
    for n,a in enumerate((15,17,20)):
        i=him(a).crop((0,0,30,35))
        for k,dd in enumerate((0,3,1)):put(o,d,i if not k else him(a,dd).crop((0,0,30,35)),(300+n*880) if not k else 560+n*880+(k-1)*170,(800,800,800)[k],K if not k else 8,15)
        d.text((300+n*880,850),str(a),font=ft(60,1),fill=MUT,anchor='mt')
    L=[(P[0],None),(P[1],None),(P[2],None)]+[(him(a).crop((0,0,30,35)),15) for a in(15,17,20)]+[(P[3],None),(P[4],None),(P[5],None)]
    L=[(i.crop(i.getbbox()),) for i,_ in L];g=(2640-sum(i.width for i,in L)*10)//10;x=g
    for i,in L:put(o,d,i,x+i.width//2*10,1560,10);x+=i.width*10+g
    o.convert('RGB').save(D+'/him-v1.0.png')
    Fr=[];K=12
    for dd in(0,5,3,7,1,6,2,4):
        f=Image.new('RGBA',(1080,520),BG);d=ImageDraw.Draw(f)
        for n,a in enumerate((15,17,20)):
            put(f,d,him(a,dd).crop((0,0,30,35)),190+n*350,455,K,15)
        Fr.append(f.convert('RGB'))
    pal=Image.new('RGB',(1080,520*8));[pal.paste(f,(0,520*n)) for n,f in enumerate(Fr)];pal=pal.quantize(255)
    Q=[f.quantize(palette=pal,dither=0) for f in Fr];Q[0].save(D+'/him-turning-v1.0.gif',save_all=True,append_images=Q[1:],duration=420,loop=0)
    for a in(15,17,20):i=him(a);i.crop(i.getbbox()).save(D+'/him-%d.png'%a)      # real size, one pixel each
