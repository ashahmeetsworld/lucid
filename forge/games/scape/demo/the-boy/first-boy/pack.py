"""THE BOY at 15 (Ashah's lock, 26 Dec 2026, 9:21pm: the first boy, jacket in the new red-orange).
sheets/ = the first boy's own day drawings, lifted out of build 0.99.51. Every colour is swapped for the one it has in the approved
picture (art/boy-old-new/locked-15-boots.png), worked out square by square from his standing frame. Writes ../boys.json.   python3 pack.py"""
import base64,io,json,os
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))
S={k:Image.open(f'{D}/sheets/{k}-day.png').convert('RGBA') for k in('walk','punch','moves','kneel')}
L=Image.open(D+'/../../../art/boy-old-new/locked-15-boots.png').convert('RGBA')
M={(194,171,133):(211,199,172),(91,73,59):(92,82,68)}                  # two shades only the punches use: tee in shadow, and its edge
for y in range(27):
    for x in range(16):
        a=S['walk'].getpixel((x,y+1));b=L.getpixel((x+1,y));assert (a[3]>0)==(b[3]>0)
        if a[3]:assert M.setdefault(a[:3],b[:3])==b[:3]
W=S['walk']                                                            # walking diagonally, his face had stray marks on every bob: use the clean face
for d in(4,5):
    for c in(1,2,4):
        W.paste((0,0,0,0),(c*16,d*28,c*16+16,d*28+17));W.paste(W.crop((0,d*28,16,d*28+16)),(c*16,d*28+1))
def swap(i):
    p=i.load()
    for y in range(i.height):
        for x in range(i.width):
            if p[x,y][3]:p[x,y]=M[p[x,y][:3]]+(p[x,y][3],)
    return i
hx=lambda h:tuple(int(h[i:i+2],16) for i in(0,2,4))
PANTS={hx(a):hx(b) for a,b in zip('62788f 4a5c6e 455464 374350 36424f 2b333e 242830'.split(),'35456a 2b3856 2b3856 222c43 222c43 181d2a 181d2a'.split())}
NAVY=set(PANTS.values());TOP,SOLE,GAP=hx('4b2f21'),hx('2d1a11'),hx('2e1f1e')
CELL=dict(walk=(16,28),punch=(32,34),moves=(40,40),kneel=(32,28))
def dress(i,k,socks):
    """navy pants and white shoes, as at 17 and 20 (Ashah, 26 Dec 9:26pm); socks = the purple ones too"""
    w,h=CELL[k]
    for cy in range(0,i.height,h):
        for cx in range(0,i.width,w):
            c=i.crop((cx,cy,cx+w,cy+h));g={(x,y):c.getpixel((x,y))[:3] for x in range(w) for y in range(h) if c.getpixel((x,y))[3]};o={}
            boot={q for q,v in g.items() if v in(TOP,SOLE)};N=lambda x,y:((x+1,y),(x-1,y),(x,y+1),(x,y-1))
            gap={q for q,v in g.items() if v==GAP and any(n in boot for n in N(*q))}
            gap|={q for q,v in g.items() if v==GAP and any(n in gap for n in N(*q))}
            for q in[q for q in gap if (q[0],q[1]+1) not in g]:i.putpixel((cx+q[0],cy+q[1]),(0,0,0,0));gap.discard(q);del g[q]   # daylight between his feet, as at 17
            for q,v in g.items():
                if v in PANTS:o[q]=PANTS[v]
                elif v==TOP:o[q]=hx('dcdad7') if g.get((q[0]-1,q[1]))!=TOP else hx('a7aab1') if g.get((q[0]+1,q[1]))!=TOP else hx('ccd0d8')
                elif v==SOLE:o[q]=hx('808287')
                elif q in gap:o[q]=hx('4b4c4f')
            if socks:
                for (x,y),v in g.items():
                    if v in PANTS and PANTS[v]!=hx('181d2a') and (x,y+1) in boot:o[x,y]=hx('8070aa') if PANTS[v]!=hx('222c43') else hx('4f4378')
            for (x,y),v in o.items():i.putpixel((cx+x,cy+y),v+(255,))
    return i
def png(i):b=io.BytesIO();i.save(b,'PNG',optimize=True);return base64.b64encode(b.getvalue()).decode()
if __name__=='__main__':
    old=json.load(open(D+'/../boys.json'));os.makedirs(D+'/out',exist_ok=True);B={}
    for k,i in S.items():dress(swap(i),k,True).save(f'{D}/out/{k}.png');B[k]=png(i)
    B.update(pants=['#181d2a','#222c43','#2b3856','#35456a','#757c8c'],shoe=['#4b4c4f','#808287','#a7aab1','#ccd0d8','#dcdad7'],
             skin=['#643421','#ab6f4d','#c08860','#d8a57a','#e8bd92'],sleeve=['#7b1e2c','#ca4f42','#ec8b72','#a63435'])
    json.dump(dict(boy=B,light=old['light'],geo=dict(walk=[16,28,8,27],punch=[32,34,16,31],moves=[40,40,20,33],kneel=[32,28,20,27])),open(D+'/../boys.json','w'),separators=(',',':'))
    o=Image.new('RGBA',(1900,2000),(120,150,110,255))
    for k,x,y,z in(('walk',0,0,6),('punch',600,0,6),('kneel',0,1400,6)):o.alpha_composite(S[k].resize((S[k].width*z,S[k].height*z),0),(x,y))
    o.crop((0,0,1800,1650)).convert('RGB').save('/tmp/ob/o.png');S['moves'].resize((1440,1920),0).save('/tmp/ob/o2.png')
