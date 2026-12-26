import sys;sys.path[:0]=['/tmp/og11']
import j as J
from place import *
from acts import fr,C_
os.chdir('/tmp/og11')
D=J.SET[3][2]
def sheet(L,out):
    K=7;W=2700;RH=400;o=Image.new('RGBA',(W,len(L)*RH+70),BG);d=ImageDraw.Draw(o)
    for x,t in((330,'10'),(570,'15'),(810,'20')):d.text((x,28),t,font=ft(44,'Bold'),fill=INK,anchor='mt')
    d.text((1130,34),'20, with everyone',font=ft(32),fill=MUT)
    for r,(n,name,jm,pt) in enumerate(L):
        y=70+r*RH;by=y+345
        if r%2==0:d.rectangle((0,y,W,y+RH),fill=(224,215,193))
        d.text((50,by-190),n,font=ft(80,'Bold'),fill=INK);d.text((52,by-92),name,font=ft(32),fill=MUT)
        M=(D[0],jm,J.NV2,J.WS,D[4],pt)
        for x,q in [(330,0),(570,1),(810,2),(1130,2)]+[(1130+225*(k+1),z) for k,z in enumerate(C_)]:
            shadow(d,x,by-4,17,K)
            if isinstance(q,int):
                i=J.F4[q](M).img();b=i.getbbox();u=up(i.crop((0,b[1],44,b[3])),K);o.alpha_composite(u,(x-20*K,by-u.height))
            else:
                i=fr(q);i=i.crop(i.getbbox());u=up(i,K);o.alpha_composite(u,(x-u.width//2+OFF[q]*K,by-u.height))
    o.convert('RGB').save(out)
if __name__=='__main__':
    sheet([('1','Mint',J.MI,None),('2','Rust',J.RU,None),('3','Orange',J.OG,None),('4','Yellow',J.YL,None),('5','Plum',J.PL,None)],'five-jumpers-v0.1.png')
