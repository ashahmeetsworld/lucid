import sys;sys.path[:0]=['/tmp/og11']
import body,newj
from newj import *
NV=R_('2f3c64');FR=R_('bd5c5c');TN=J.TN;ST=R_('8f8a80')
def four(jm,pt,shoe,tee):
    keep=J.WS;d0=newj.D
    M=(tee,jm,pt,shoe,D[4],None)
    J.WS=shoe;newj.D=(tee,)+tuple(d0[1:])
    r=(drop(J.F4[0](M).img(),(5,)),drop(J.F4[1](M).img(),(5,24,28)),drop(slim(J.cut(M)).img(),(5,30)),n20(jm,pt))
    J.WS=keep;newj.D=d0
    return r
HW=D[0];WS=J.WS;RDS=J.RD
BR_=R_('b02a3a');TE_=R_('24606c');TP=R_('24545f')
L=[('Red','navy pants',BR_,J.NV2,WS,HW),('Navy','tan pants',NV,TN,WS,HW),('Deep teal','tan pants',TE_,TN,WS,HW),
   ('Red','deep teal pants',BR_,TP,WS,HW),('Deep teal','navy pants, red shoes',TE_,J.NV2,RDS,HW),('Deep teal, red tee','navy pants',TE_,J.NV2,WS,BR_)]
if __name__=='__main__':
    K=7;W=3060;RH=370;o=Image.new('RGBA',(W,len(L)*RH+100),BG);d=ImageDraw.Draw(o)
    for x,t in((480,'10'),(700,'15'),(920,'20, cut off'),(1160,'20, new')):d.text((x,34),t,font=ft(38,'Bold'),fill=INK,anchor='mt')
    d.text((1390,38),'with everyone',font=ft(32),fill=MUT)
    for r,(name,sub,jm,pt,sh,tee) in enumerate(L):
        y=100+r*RH;b=y+325
        if r%2==0:d.rectangle((0,y,W,y+RH),fill=(224,215,193))
        d.text((50,b-205),str(r+1),font=ft(76,'Bold'),fill=INK);d.text((52,b-108),name,font=ft(34,'Bold'),fill=INK);d.text((52,b-62),sub,font=ft(28),fill=MUT)
        a=four(jm,pt,sh,tee)
        for x,i in zip((480,700,920,1160,1460),a+(a[2],)):put(o,d,i,x,b,K)
        for k,z in enumerate(F.C_):put(o,d,fri(z),1460+235*(k+1),b,K,OFF[z])
    o.convert('RGB').save('your-three-colours-v0.1.png')
