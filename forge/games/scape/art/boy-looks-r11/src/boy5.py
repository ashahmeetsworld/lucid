import sys;sys.path[:0]=['/tmp/og11']
from accent import *
TIP=[[(5,26,R),(6,26,R),(7,26,RD_),(11,26,R),(12,26,R),(13,26,RD_)],[(5,28,R),(6,28,R),(7,28,RD_),(11,28,R),(12,28,R),(13,28,RD_)],[(4,30,R),(5,30,R),(6,30,RD_),(10,30,R),(11,30,R),(12,30,RD_)]]
def boy(socks=True,tips=True):
    o=[i.copy() for i in B]
    for q in range(3):
        L=(AC['collar'][q] if q else [])+(AC['socks'][q] if socks else [])+(TIP[q] if tips else [])
        for x,y,c in L:o[q].putpixel((x,y),c)
    return o
if __name__=='__main__':
    W=2780;RH=600;o=Image.new('RGBA',(W,3*RH+80),BG);d=ImageDraw.Draw(o)
    for x,t in((680,'10'),(1080,'15'),(1480,'20')):d.text((x,28),t,font=ft(42,'Bold'),fill=INK,anchor='mt')
    d.text((1820,34),'smaller, by act',font=ft(32),fill=MUT)
    for r,(n,a,k) in enumerate((('A','Shoe tips',(False,True)),('B','Tips + socks',(True,True)),('C','Socks',(True,False)))):
        y=80+r*RH;b=y+530;I=boy(*k)
        if r%2==0:d.rectangle((0,y,W,y+RH),fill=(224,215,193))
        d.text((60,b-300),n,font=ft(100,'Bold'),fill=INK);d.text((62,b-170),a,font=ft(40,'Bold'),fill=INK)
        for x,i in zip((680,1080,1480),I):put(o,d,i,x,b,14)
        for i,yy,L in((I[0],b-350,F.C_[:2]),(I[1],b-175,F.C_[:4]),(I[2],b,F.C_)):
            put(o,d,i,1850,yy,4)
            for q,z in enumerate(L):put(o,d,S.trk('deep') if z=='trickster' else fri(z),1850+130*(q+1),yy,4,OFF[z])
    o.convert('RGB').save('shoe-tips-v0.1.png')
