import sys;sys.path[:0]=['/tmp/og11']
from body import *
from rang import slim
def own(jm,rows,sl=1):
    s=J.cut((D[0],jm,J.NV2,J.WS,D[4],None))
    if sl:s=slim(s)
    return drop(s.img(),rows)
if __name__=='__main__':
    r=F.fr('ranger');r=r.crop(r.getbbox());K=16;W=2000;o=Image.new('RGBA',(W,720),BG);d=ImageDraw.Draw(o)
    a,b,_=trio(J.RU,(5,),(5,24,28))
    for x,i,q in zip((260,750,1240,1740),(a,b,own(J.RU,(5,30)),r),('10','15','20','The Ranger at 20')):
        d.text((x,40),q,font=ft(42,'Bold'),fill=INK,anchor='mt');shadow(d,x,644,17,K);u=up(i,K);o.alpha_composite(u,(x-u.width//2-(K if i is r else 0),650-u.height))
    o.convert('RGB').save('himself-again-v0.3.png')
