# All three ages turning on the spot, eight ways. 15 comes from turn-slim.py; 17 and 20 are drawn here from their approved fronts.
# run: PYTHONPATH=/tmp/tn python3 -W ignore turn-ages.py   (needs turn-slim.py there as turn4.py)
import stub,sys,os
import turn4 as T
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D)
from PIL import Image,ImageDraw,ImageFont
from ages import recol,hx,JM,SO,TS,PU,S20
from seventeen import A as S17
CRIM=('d8443f','9c2c33');CW,CH_=30,36
HR=['2a1710','462c1d','5a3824','6e452c','85573a','9c7c62']
L=dict(zip('o12345',HR));L.update(dict(zip('samdeuKkM',('643421','ab6f4d','c08860','d8a57a','e8bd92','bd865c','1c1216','2a1a18','7a4630'))))
L.update(dict(zip('nNbP',('181d2a','222c43','2b3856','35456a'))));L.update({'O':SO[0],'R':SO[1],'w':'dcdad7','c':'ccd0d8','g':'a7aab1','f':'808287'})
CR=['524e45','8e8676','b9af9a','e2d6bc','ebdec4'];SKIN={L[k] for k in 'samdeu'}
def grid(i):return {(x,y):'%02x%02x%02x'%i.getpixel((x,y))[:3] for y in range(i.height) for x in range(i.width) if i.getpixel((x,y))[3]}
def rows(M,r0,R,x0=0,pal=L):
    for j,r in enumerate(R):
        for i,c in enumerate(r):
            if c not in ' .':M[x0+i,r0+j]=pal[c]
P={17:dict(im=S17,neck=15,c=9,mir=18,crown=9,nape=14,ey=((7,12),11),mo=((8,9),14),fr=((4,13),(10,13),(13,14)),
  side=['o323323u3333332221o','.o2e3u233333332221o','..sdKddu233333221o.','.sedkdddma3333221o.','..sedddaddm233321o.','...sMMddddms2221o..','....sddddmmsooo....','......saddmas......']),
 20:dict(im=S20,neck=13,c=8,mir=15,crown=5,nape=12,ey=((6,11),9),mo=((7,8),12),fr=((3,11),(6,11),(9,11),(12,11),(12,12)),
  side=['o333233333332221o.','o3oo32333333321o..','ooeooo333333321o..','.sddddd2333331o...','.sdKdddm233331o...','sedkdddma33331o...','.sedddaddm2331o...','..sMMddddm222o....','..sddddddmsoo.....','....sddddmas......','.....saddmas......'])}
def bodyside(M,a,q):
    """q -1 faces left. f counts from his chest to his back"""
    p=P[a];J=JM if a==17 else CR;top=17 if a==17 else 16;hem=23 if a==17 else 24;c=p['c']
    pal=dict(L);pal.update(dict(zip('ABCDE',J)))
    X=lambda i:c-4+i if q<0 else c+3-i
    def row(y,s):
        for i,ch in enumerate(s):
            if ch!='.':M[X(i),y]=pal[ch]
    row(top,'.EOORRB.' if q<0 else '.BRROOE.')
    for y in range(top+1,hem):
        row(y,'ADAEDABA' if q<0 else 'ABACDAEA')
        if a==20 and y in(19,20):
            for i in(1,3,4,6):M[X(i),y]=JM[3] if X(i)<c else JM[2]
    row(hem,'AAAEDAAA' if q<0 else 'AAACDAAA')
    y=hem+1
    row(y,'.nsdmsn.' if q<0 else '.nsmdsn.');row(y+1,'.nbssNn.')
    if a==20:row(y+2,'.nPbNn..');y+=1
    row(y+2,'.nOORn..' if q<0 else '.nROOn..');row(y+3,'wccgff..' if q<0 else 'ggcccw..');row(y+4,'.fffff..')
HOOD={'front':{16:(3,'AE........BA')},                  # only its edge shows beside his neck
 'back':{15:(5,'.AAAAAA.'),16:(4,'AEDDDCCBBA'),17:(4,'EDAAAAAACB'),18:(4,'ADDDDCCCBA'),19:(5,'ADDDCCBA'),20:(6,'AAAAAA')},
 'side':{15:(5,'AAA'),16:(4,'ADDCA'),17:(4,'EDDCBA'),18:(6,'DCBA'),19:(6,'CBA'),20:(7,'A')}}
def turn(a,d,hood=False):
    p=P[a];F=grid(p['im']);c=p['c'];neck=p['neck'];M={}
    hood=hood and a==17;jp=dict(zip('ABCDE',JM))
    if d in(0,4,5):
        M=dict(F)
        if d:
            s=-1 if d==4 else 1;(e1,e2),ey=p['ey'];(m1,m2),my=p['mo']
            base=lambda x:L['d'] if x<c+2 else L['m']
            eye=[M[e1,ey],M[e1,ey+1]];mc=M[m1,my]
            for x in(e1,e2):
                for j in(0,1):M[x,ey+j]=base(x)
            for x in(m1,m2):M[x,my]=base(x)
            for q in p['fr']:M[q]=base(q[0])
            for x in((e1-2,e2-3) if s<0 else (e1+2,e2+1)):
                for j in(0,1):M[x,ey+j]=eye[j]
            for x in(m1,m2):M[x+2*s,my]=mc
            for x in((e1-2,e2-1) if s<0 else (e1,e2+1)):
                if M.get((x,ey+2)) in SKIN and M[x,ey+2]!=L['s']:M[x,ey+2]=L['a']
            # the far ear goes under his hair
            if a==17:rows(M,9,['22','22','22','21','2o'] if s<0 else ['33','33','33','33','o3'],13 if s<0 else 3)
            else:rows(M,7,['2','21','21','1o','o'] if s<0 else ['3','33','33','o3','.o'],13 if s<0 else 2 if False else 1)
        if hood:
            for y,(x,r) in HOOD['front'].items():rows(M,y,[r],x,jp)
        return M
    top=17 if a==17 else 16
    if d in(1,6,7):
        for (x,y),v in F.items():
            if y>=top:M[x,y]=v
        J=JM if a==17 else CR
        for x in range(c-3,c+3):
            if M.get((x,top)) in SO:M[x,top]=J[3 if x<c else 2]
        K={(p['mir']-x,y) for (x,y) in F if y<=p['nape']}
        for x,y in K:
            ed=any((x+i,y+j) not in K for i,j in((1,0),(-1,0),(0,-1)))
            lit=y<p['crown']-1 and x<c and((x-2,y) not in K or(x-1,y-2) not in K)
            M[x,y]=HR[0] if ed else HR[5] if lit and x<4 else HR[4] if y<p['crown']-2 and x<c else HR[3 if x<c+3 else 2 if x<c+6 else 1]
        n=p['nape']
        for x in range(c-9,c+10):
            if (x,n) in K:M[x,n]=HR[0] if (x-c)%3 or (x-1,n) not in K or (x+1,n) not in K else HR[2]
        for x,y,k in((c-3,n-5,3),(c+1,n-7,3),(c+4,n-5,2),(c-1,n-3,1)):
            for i in range(k):M[x,y+i]=HR[2 if x<c+3 else 1]
        for y in range(n+1,top):
            for x in range(c-4,c+4):M[x,y]=L['s'] if x in(c-4,c+3) else L['d'] if x<c else L['m']
        if d!=1:                                          # a sliver of cheek
            xs=sorted(x for x,y in K if y==n-3);x0,x1=xs[0],xs[-1]
            for y in range(n-4,n):
                u,v=(x0,x0+1) if d==6 else (x1,x1-1)
                if (u,y) in K:M[u,y]=L['s'];M[v,y]=L['e' if d==6 else 'm']
        if hood:
            for y,(x,r) in HOOD['back'].items():rows(M,y,[r],x,jp)
        return M
    q=-1 if d==2 else 1;bodyside(M,a,q)
    for (x,y),v in F.items():
        if y<p['crown']:M[x,y]=v
    for j,r in enumerate(p['side']):
        for i,ch in enumerate(r):
            if ch=='.':continue
            x,y=(i if q<0 else p['mir']-i),p['crown']+j
            if q>0:
                if ch in '123':ch='4' if x<4 else '3' if x<c+3 else '2' if x<c+6 else '1'
                elif ch=='d' and x>c+2:ch='m'
                elif ch=='e':ch='m'
                elif ch=='m':ch='d'
            M[x,y]=L[ch]
    if hood:
        for y,(f,r) in HOOD['side'].items():
            for i,ch in enumerate(r):
                x=c-4+f+i if q<0 else c+3-f-i
                M[x,y]=jp[ch if q<0 else {'B':'E','C':'D'}.get(ch,ch)]
    return M
def sleeves(M,d,slant=False):
    """20's baseball tee: coloured sleeves and shoulder line on a cream body. slant: the seam runs down from the collar to the underarm"""
    M=dict(M);c=P[20]['c'];side=d in(2,3)
    arm=(lambda x:c-2<=x<=c+1) if side else (lambda x:x<=c-5 or x>=c+4)
    for y in(19,20):
        for x in range(c-9,c+10):
            if M.get((x,y)) in JM:M[x,y]=M[x,18]
    for (x,y),v in list(M.items()):
        if 16<=y<=26 and v in CR and (arm(x) or y==16 or slant and not side and (y==17 and x in(c-4,c-3,c+2,c+3) or y==18 and x in(c-4,c+3))):M[x,y]=JM[CR.index(v)]
    return M
def cell(a,d,st,slant=False):
    """foot on column 15, bottom row 34"""
    kind,S=st;J=JM if kind=='2' else PU if kind=='3' else RED[a]
    o=Image.new('RGBA',(CW,CH_))
    if a==15:o.alpha_composite(T.cell(RW if kind=='R' else T.W,d,0),(2,5));return recol(o,J,S)
    M=turn(a,d);h=P[a]['im'].height
    if a==20:M=sleeves(M,d,slant)
    for (x,y),v in M.items():o.putpixel((x-P[a]['c']+15,y+35-h),hx(v)+(255,))
    return recol(o,J,S)
from him import J as HJ
RED={15:HJ['B'],17:HJ['A'],20:HJ['4']}      # the red deepens as he grows
RW=Image.open('/tmp/tn/red-walk.png').convert('RGBA')      # turn-slim.py writes it with RED=1
SETS=[('RED','teal accent',('R',TS)),('2','crimson accent',('2',CRIM)),('3','teal accent',('3',TS)),('3 B','crimson accent',('3',CRIM))]
if __name__=='__main__':
    # the fronts must still be the approved ones
    for a in(17,20):assert turn(a,0)==grid(P[a]['im'])
    FN='/usr/share/fonts/opentype/inter/Inter-%s.otf';ft=lambda z,b=0:ImageFont.truetype(FN%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);AL=(222,212,188);SHD=(206,196,174);INK=(46,34,44);MUT=(118,104,98)
    def put(o,d,im,cx,b,K):
        d.ellipse((cx-9*K,b-2*K,cx+9*K,b+K),fill=SHD);o.alpha_composite(im.resize((CW*K,CH_*K),0),(cx-15*K,b-35*K))
    K=8;W=2640;RH=400;o=Image.new('RGBA',(W,len(SETS)*RH+70),BG);d=ImageDraw.Draw(o)
    for n,(t,s,st) in enumerate(SETS):
        Y=70+n*RH
        if n%2:d.rectangle((0,Y,W,Y+RH),fill=AL)
        d.text((40,Y+130),t,font=ft(84,1),fill=INK);d.text((42,Y+235),s,font=ft(30),fill=MUT)
        for g,a in enumerate((15,17,20)):
            for k,dd in enumerate((0,3,1)):put(o,d,cell(a,dd,st),400+g*760+k*220,Y+340,K)
            if not n:d.text((620+g*760,22),str(a),font=ft(48,1),fill=INK,anchor='mt')
    o.convert('RGB').save(D+'/all-colours-turning-v0.2.png')
    Fr=[];K=7
    for dd in(0,5,3,7,1,6,2,4):
        o=Image.new('RGBA',(960,len(SETS)*290+50),BG);d=ImageDraw.Draw(o)
        for n,(t,s,st) in enumerate(SETS):
            Y=50+n*290
            if n%2:d.rectangle((0,Y,960,Y+290),fill=AL)
            d.text((30,Y+110),t,font=ft(56,1),fill=INK)
            for g,a in enumerate((15,17,20)):
                put(o,d,cell(a,dd,st),290+g*250,Y+262,K)
                if not n:d.text((290+g*250,14),str(a),font=ft(32,1),fill=MUT,anchor='mt')
        Fr.append(o.convert('RGB'))
    st=Image.new('RGB',(960,Fr[0].height*8))
    for n,f in enumerate(Fr):st.paste(f,(0,Fr[0].height*n))
    pal=st.quantize(255);Q=[f.quantize(palette=pal,dither=0) for f in Fr]
    Q[0].save(D+'/all-colours-turning-v0.2.gif',save_all=True,append_images=Q[1:],duration=420,loop=0)
    b=Image.new('RGBA',(8*CW*8,2*CH_*8),(224,215,193,255))
    for r,a in enumerate((17,20)):
        for d_ in range(8):b.alpha_composite(cell(a,d_,SETS[0][2]).resize((CW*8,CH_*8),0),(d_*CW*8,r*CH_*8))
    b.save('/tmp/bp/ta.png')
    K=12;o=Image.new('RGBA',(2640,1960),BG);d=ImageDraw.Draw(o)          # 20 up close, both seams
    for n,(t,s,st) in enumerate(SETS):
        Y=70+n*470
        if n%2:d.rectangle((0,Y,2640,Y+470),fill=AL)
        d.text((40,Y+190),t,font=ft(84,1),fill=INK)
        for g in(0,1):
            for k,dd in enumerate((0,3,1)):put(o,d,cell(20,dd,st,bool(g)),500+g*1130+k*330,Y+425,K)
            if not n:d.text((830+g*1130,18),('A  top line','B  top line + slanted seam')[g],font=ft(44,1),fill=INK,anchor='mt')
    o.convert('RGB').save(D+'/twenty-baseball-tee-v0.1.png')
