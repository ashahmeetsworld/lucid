import sys;sys.path[:0]=['/tmp/og11']
from newj import *
import swap as S
R,RD_,RL=[tuple(int(s[k:k+2],16) for k in(0,2,4))+(255,) for s in('d8603a','b14e2f','e48e6b')]
jm=R_('24606c');B=[i.convert('RGBA') for i in (*ages(jm,J.NV2)[:2],n20(jm,J.NV2))]
# (x, y, colour) for 10, 15, 20
AC={'collar':([(6,16,R),(7,16,R),(8,16,R),(9,16,RD_)],[(7,17,R),(8,17,R),(9,17,RD_),(10,17,RD_)],[(6,16,R),(7,16,R),(8,16,R),(9,16,RD_)]),
 'button':([(9,19,R),(9,20,RD_)],[(11,18,R),(11,19,RD_)],[(10,17,R),(10,18,RD_)]),
 'laces':([(6,25,R),(12,25,R)],[(6,27,R),(12,27,R)],[(5,29,R),(11,29,R)]),
 'socks':([(5,24,R),(6,24,RD_),(10,24,R),(11,24,RD_)],[(5,26,R),(6,26,RD_),(10,26,R),(11,26,RD_)],[(4,28,R),(5,28,R),(6,28,RD_),(9,28,R),(10,28,R),(11,28,RD_)])}
def acc(k):
    o=[]
    for q,i in enumerate(B):
        i=i.copy()
        if k:
            for x,y,c in AC[k][q]:i.putpixel((x,y),c)
        o.append(i)
    return o
if __name__=='__main__':
    V=[('0','No accent','as he is now',None),('1','Tee collar','same tee, all his life','collar'),('2','One button','moves to the new jumper','button'),('3','Shoelaces','one dot on each shoe','laces'),('4','Socks','just showing','socks')]
    K=11;W=2700;RH=470;o=Image.new('RGBA',(W,5*RH+80),BG);d=ImageDraw.Draw(o)
    for x,t in((650,'10'),(980,'15'),(1310,'20')):d.text((x,28),t,font=ft(42,'Bold'),fill=INK,anchor='mt')
    d.text((1560,34),'smaller, with the party',font=ft(32),fill=MUT)
    for r,(n,a,s,k) in enumerate(V):
        y=80+r*RH;b=y+420;I=acc(k)
        if r%2==0:d.rectangle((0,y,W,y+RH),fill=(224,215,193))
        d.text((60,b-250),n,font=ft(90,'Bold'),fill=INK);d.text((62,b-140),a,font=ft(38,'Bold'),fill=INK);d.text((62,b-88),s,font=ft(28),fill=MUT)
        for x,i in zip((650,980,1310),I):put(o,d,i,x,b,K)
        put(o,d,I[2],1610,b-60,5)
        for q,z in enumerate(F.C_):put(o,d,S.trk('deep') if z=='trickster' else fri(z),1610+160*(q+1),b-60,5,OFF[z])
    o.convert('RGB').save('rust-accent-v0.1.png')
